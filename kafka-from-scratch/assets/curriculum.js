/* The bilingual curriculum: every lesson's text, model, scenes, Docker steps and checkpoint.
   This file is the content source; lesson pages and notes are generated from it by
   scripts/build.mjs and verified by scripts/check.mjs. No runtime dependency or network request.
   B(en, es) pairs the two languages; the helpers below give each lesson the same shape. */
window.KAFKA_COURSE = (() => {
  const B = (en, es) => ({ en, es });
  const units = [
    B('Start here', 'Antes de empezar'),
    B('The foundations', 'Los cimientos'),
    B('Moving events', 'Mover eventos'),
    B('A resilient cluster', 'Un clúster resistente'),
    B('Time & guarantees', 'Tiempo y garantías'),
    B('Connecting systems', 'Conectar sistemas'),
    B('The Kafka Streams library', 'La biblioteca Kafka Streams'),
    B('In production', 'En producción'),
    B('Putting it together', 'Todo junto'),
  ];
  const lessons = [];
  // First lesson of each unit.
  const unitStarts = [0, 1, 5, 11, 15, 20, 24, 28, 34];
  const unitOf = (id) => unitStarts.filter((first) => id >= first).length - 1;
  const add = (slug, title, intro, visual, frames, experiment, quiz, lab, source) =>
    lessons.push({ id: lessons.length, unit: unitOf(lessons.length), slug, title, intro, visual, frames, experiment, quiz, lab, source });
  // A scene tells one part of the story of the lesson. Its text is a list of beats, M(en, es, what
  // moves): the model of the scene plays them in order and the text marks the one being shown. What
  // moves is go (a token [label, from, to, color]), add (drawings [kind, ...arguments]), mark
  // (objects of the model) and at (the place the bubble talks about); KafkaVisuals.beats reads it.
  const M = (en, es, moves = {}) => ({ en, es, ...moves });
  const F = (title, text, rule) =>
    Array.isArray(text)
      ? { title, text: B(text.map((b) => b.en).join(' '), text.map((b) => b.es).join(' ')), rule, beats: text }
      : { title, text, rule };
  // why: for each option, why it is wrong (B) or null for the right one.
const Q = (question, options, correct, explanation, why) => ({ question, options, correct, explanation, why });
  // A lab step: what to do, the command, and what to observe after it, in each place it shows: the
  // terminal (T), the live viewer (V) or the console of lesson 30 (W). A bare B is the terminal.
  const T = (en, es) => ({ where: 'terminal', en, es });
  const V = (en, es) => ({ where: 'visor', en, es });
  const W = (en, es) => ({ where: 'console', en, es });
  const S = (title, text, command, ...observe) => ({ title, text, command, observe: observe.map((o) => (o.where ? o : T(o.en, o.es))) });
  const run = (s) => 'docker compose run --rm lab ' + s;
  // What prepare N leaves in the viewer: labN with its partitions, and the topics that go with it.
  const THREE = [4, 5, 7, 8, 11, 25, 27, 29, 30, 33, 34, 35];
  const WITH = { 14: ['lab14-numbers', 'lab14-dlq'], 17: ['lab17-effects'], 19: ['lab19-output'], 22: ['lab22-dlq'], 24: ['lab24-counts', 'lab24-paid'], 25: ['lab25-customers', 'lab25-enriched', 'lab25-totals'], 26: ['lab26-windows', 'lab26-other-grace'], 27: ['lab27-sums', 'lab27-dlq'], 34: ['lab34-output'] };
  const prepared = (n) => {
    const p = THREE.includes(n) ? 3 : 1, id = String(n).padStart(2, '0'), w = WITH[n] || [];
    const more = (and) => w.slice(0, -1).join(', ') + (w.length > 1 ? and : '') + w.slice(-1);
    return V(
      `Under lesson ${id}, lab${n} with ${p === 1 ? 'one partition' : p + ' partitions'}, each with its leader and three replicas in the ISR, and no records yet${w.length ? `; under it, ${more(' and ')}` : ''}.`,
      `Bajo la lección ${id}, lab${n} con ${p === 1 ? 'una partición' : p + ' particiones'}, cada una con su líder y tres réplicas en el ISR, y todavía sin mensajes${w.length ? `; debajo, ${more(' y ')}` : ''}.`,
    );
  };
  // Every lab starts from zero: the first line removes everything the course left in Docker, with its
  // data, the services of every profile included; then the cluster starts empty.
  const FRESH = 'docker compose --profile "*" down --volumes --remove-orphans\ndocker compose up -d --wait';
  const VISOR = 'docker compose up -d visor';
  const prep = (n) =>
    S(
      B('Start from zero and prepare this lab', 'Arrancá de cero y prepará este laboratorio'),
      B('In a terminal, enter the extracted labs folder. The first line removes everything the course left in Docker, earlier lessons included: containers, network and data. Then the cluster and the viewer start empty, and preparation creates this lesson’s topics.', 'En una terminal, entrá a la carpeta labs descomprimida. La primera línea borra todo lo que el curso dejó en Docker, lecciones anteriores incluidas: contenedores, red y datos. Después el clúster y el visor arrancan vacíos, y la preparación crea los tópicos de esta lección.'),
      FRESH + '\n' + VISOR + '\n' + run('prepare ' + n),
      B('Compose removes the containers, the network and the volumes of the course; then three healthy brokers, the viewer started and READY. Run lesson 00 first if the lab image has not been built.', 'Compose borra los contenedores, la red y los volúmenes del curso; después, tres brokers saludables, el visor arrancado y READY. Hacé primero la lección 00 si todavía no construiste la imagen del laboratorio.'),
      prepared(n),
    );
  const tool = (name, args) => 'docker compose exec kafka1 /opt/kafka/bin/' + name + ' --bootstrap-server kafka1:9092 ' + args;
  const http = (args) => 'docker compose run --rm http -s ' + args;
  const putJson = (file, connector) => http('-X PUT -H Content-Type:application/json --data "@/connect/' + file + '" http://workers:8083/connectors/' + connector + '/config');

  // 00 Before you start
  add(
    'before-you-start',
    B('Before you start', 'Antes de empezar'),
    B('See the idea, test it, name its limit.', 'Mirá la idea, probala y nombrá su límite.'),
    'course-map',
    [
      F(
        B('Two places, two kinds of evidence', 'Dos lugares, dos tipos de evidencia'),
        [
          M('Everything on the left happens in your browser: the model and its scenes simulate a mechanism, and moving a shape here contacts no broker.', 'Todo lo de la izquierda pasa en tu navegador: el modelo y sus escenas simulan un mecanismo, y mover una figura acá no contacta ningún broker.', { mark: ['browser'], at: 'browser' }),
          M('Everything on the right happens in Docker: the lab runs three real Kafka brokers, and each command you type reaches them.', 'Todo lo de la derecha pasa en Docker: el laboratorio corre tres brokers de Kafka reales, y cada comando que escribís les llega.', { go: [B('your command', 'tu comando'), [640, 245], 'docker'], mark: ['docker'] }),
          M('So every claim says where it was shown, and the limit within which it holds: “exactly once” always says exactly once of what.', 'Por eso cada afirmación dice dónde se mostró, y el límite dentro del cual vale: «exactly-once» siempre dice exactly-once de qué.', { at: [380, 234] }),
        ],
        B('The diagram teaches; the experiment tests.', 'El diagrama enseña; el experimento prueba.'),
      ),
      F(
        B('Follow the learning cycle', 'Seguí el circuito'),
        [
          M('You start in the model: you predict what will change, then move it to see whether you were right.', 'Empezás en el modelo: predecís qué va a cambiar, y lo movés para ver si acertaste.', { go: [B('you', 'vos'), 'browser', 'cycle0', 'green'] }),
          M('Then you state the rule, and the limit within which it holds.', 'Después formulás la regla, y el límite dentro del cual vale.', { go: [B('you', 'vos'), 'cycle0', 'cycle1', 'green'] }),
          M('The experiment runs on real Kafka, in Docker, from your terminal: you compare what it prints with what you predicted.', 'El experimento corre sobre Kafka real, en Docker, desde tu terminal: comparás lo que imprime con lo que predijiste.', { go: [B('you', 'vos'), 'cycle1', 'docker', 'green'], mark: ['cycle2'] }),
          M('Last, three questions ask you to explain it. Progress stays in this browser, and marking the lab done is your word: no question can tell whether a command ran.', 'Al final, tres preguntas te piden explicarlo. El avance queda en este navegador, y marcar el lab como hecho es tu palabra: ninguna pregunta puede saber si corrió un comando.', { go: [B('you', 'vos'), 'docker', 'cycle3', 'green'] }),
        ],
        B('Build intuition, state the rule, experiment, then check your understanding.', 'Construí intuición, formulá la regla, experimentá y comprobá qué entendiste.'),
      ),
      F(
        B('Choose a path and prepare your machine', 'Elegí un camino y prepará tu máquina'),
        [
          M('The whole course goes from lesson 00 to lesson 35, in order.', 'El curso completo va de la lección 00 a la 35, en orden.', { at: [140, 389] }),
          M('You can also study one unit. If you know the basics, start at Time and guarantees, lesson 15, or at The Kafka Streams library, lesson 24.', 'También podés estudiar una unidad. Si conocés lo básico, empezá en Tiempo y garantías, la lección 15, o en La biblioteca Kafka Streams, la 24.', { at: [610, 389] }),
          M('Every route uses the same kit, in Docker: bring Docker Engine 25 or newer, for its start_interval health checks, a terminal and free memory for three brokers. Java and Maven run in containers.', 'Todos los caminos usan el mismo kit, en Docker: necesitás Docker Engine 25 o superior, por sus health checks con start_interval, una terminal y memoria libre para tres brokers. Java y Maven corren en contenedores.', { go: [B('kit', 'kit'), [380, 445], 'docker'] }),
        ],
        B('Choose your route; every lab starts from the same kit.', 'Elegí tu recorrido; todos los labs parten del mismo kit.'),
      ),
    ],
    B('Select the browser and Docker planes. Move through the scenes, then move the cycle marker: which parts simulate and which require your terminal?', 'Seleccioná los planos del navegador y Docker. Avanzá las escenas y mové el señalador del circuito: ¿qué partes simulan y cuáles necesitan tu terminal?'),
    [
      Q(
        B('A diagram shows an experiment succeeding. What does that establish?', 'Un diagrama muestra un experimento que sale bien. ¿Qué demuestra?'),
        [B('That your local Kafka cluster passed the same experiment for real', 'Que tu clúster local de Kafka pasó de verdad el mismo experimento'), B('The mechanism being illustrated, within the stated assumptions', 'El mecanismo ilustrado, dentro de los supuestos declarados'), B('That the guarantee holds for every external effect of the system', 'Que la garantía vale para cualquier efecto externo del sistema')],
        1,
        B('A diagram explains a model. Run the lab to test the mechanism on real Kafka, and name what that experiment does not prove.', 'Un diagrama explica un modelo. Ejecutá el lab para probar el mecanismo en Kafka real y nombrá lo que ese experimento no demuestra.'),
        [B('A diagram runs in the browser, with no broker behind it. Only the lab puts the claim to the test on your cluster.', 'Un diagrama corre en el navegador, sin ningún broker detrás. Solo el lab pone a prueba la afirmación en tu clúster.'), null, B('An experiment shows one case under stated assumptions. External effects, like an email or a payment, are outside what it shows.', 'Un experimento muestra un caso bajo supuestos declarados. Los efectos externos, como un mail o un pago, quedan fuera de lo que muestra.')],
      ),
      Q(
        B('Which topics does the command prepare N delete and create again?', '¿Qué tópicos borra y vuelve a crear el comando prepare N?'),
        [B('Only that lesson’s practice topics', 'Solo los tópicos de práctica de esa lección'), B('All topics in the course cluster', 'Todos los tópicos del clúster del curso'), B('Only topics that no consumer has read yet', 'Solo los tópicos que ningún consumidor leyó todavía')],
        0,
        B('prepare N resets only that lesson’s practice topics and known inactive groups; stop its consumers first. Clearing everything is the job of the first line of each lab, down --volumes. Lesson 00 prepares lab0, its own topic, to show how every lesson starts.', 'prepare N reinicia solo los tópicos de práctica y grupos inactivos conocidos de esa lección; detené antes sus consumidores. Borrar todo es tarea de la primera línea de cada laboratorio, down --volumes. La lección 00 prepara lab0, su propio tópico, para mostrar cómo empieza cada lección.'),
        [null, B('Resetting the whole cluster would wipe the work of other lessons. Clearing everything is the job of down --volumes, not of prepare.', 'Reiniciar todo el clúster borraría el trabajo de otras lecciones. Limpiar todo es tarea de down --volumes, no de prepare.'), B('Whether a consumer read a topic does not matter to prepare. It works by lesson, not by reading history.', 'A prepare no le importa si un consumidor leyó un tópico. Trabaja por lección, no por historial de lectura.')],
      ),
      Q(
        B('What does marking a lab as done mean?', '¿Qué significa marcar un laboratorio como hecho?'),
        [B('The lab client verified that every command of the lab ran', 'Que el cliente del lab verificó que corrió cada comando'), B('You declare that you ran and understood it; nothing checks it', 'Que declarás que lo ejecutaste y entendiste; nada lo comprueba'), B('The checkpoint proved that the lab ran without errors', 'Que el control probó que el lab corrió sin errores')],
        1,
        B('The mark is your declaration: checkpoint answers do not detect Docker runs, and nothing checks the lab. It is kept in your browser, and on the course server too if you sign in.', 'La marca es tu declaración: las respuestas al control no detectan ejecuciones de Docker y nada comprueba el lab. Se guarda en tu navegador, y también en el servidor del curso si entrás.'),
        [B('The commands run in your terminal, out of the page’s sight. The page has no way to watch them.', 'Los comandos corren en tu terminal, fuera de la vista de la página. La página no tiene forma de verlos.'), null, B('The checkpoint asks about ideas; it never touches your cluster. Answering it says nothing about the lab.', 'El control pregunta por ideas; nunca toca tu clúster. Contestarlo no dice nada del lab.')],
      ),
    ],
    [
      S(
        B('Check Docker', 'Verificá Docker'),
        B('Start Docker with Linux containers. Check Compose, then use docker version to read the Engine version under Server. The kit uses start_interval, which requires Compose 2.20.2 or newer and Engine 25 or newer.', 'Arrancá Docker con contenedores Linux. Verificá Compose y usá docker version para leer la versión del Engine en Server. El kit usa start_interval, que requiere Compose 2.20.2 o superior y Engine 25 o superior.'),
        'docker compose version\ndocker version',
        B('Compose v2, at least 2.20.2, and a Server Engine version of 25 or newer. Compose version alone does not report the Engine; if Server is missing, check that Docker is running.', 'Compose v2, al menos 2.20.2, y una versión de Engine en Server de 25 o superior. La versión de Compose sola no informa la del Engine; si falta Server, comprobá que Docker esté funcionando.'),
      ),
      S(
        B('Get the lab kit', 'Conseguí el kit'),
        B('Use “Download labs” in the course. Extract the ZIP, open a terminal in the extracted directory, then enter labs. That folder contains compose.yaml and the complete client source.', 'Usá «Descargar labs» en el curso. Descomprimí el ZIP, abrí una terminal en el directorio descomprimido y entrá a labs. Esa carpeta contiene compose.yaml y el código completo del cliente.'),
        'cd labs',
        B('Your terminal is in the extracted labs folder, beside compose.yaml.', 'Tu terminal está en la carpeta labs descomprimida, junto a compose.yaml.'),
      ),
      S(
        B('Start the cluster from zero', 'Levantá el clúster de cero'),
        B('Run from labs. Every lab of the course starts like this. The first line removes everything the course left in Docker, with its data; the first time there is nothing to remove. The second starts the services and waits for their health checks. The first run downloads images and takes longer; keep the terminal open until the command finishes.', 'Ejecutá desde labs. Todos los laboratorios del curso arrancan así. La primera línea borra todo lo que el curso dejó en Docker, con sus datos; la primera vez no hay nada que borrar. La segunda levanta los servicios y espera sus health checks. La primera vez descarga imágenes y tarda más; mantené la terminal abierta hasta que termine el comando.'),
        FRESH,
        B('kafka1, kafka2 and kafka3 are healthy. These are three real Kafka brokers.', 'kafka1, kafka2 y kafka3 están healthy. Son tres brokers de Kafka reales.'),
      ),
      S(
        B('Build and try the client', 'Construí y probá el cliente'),
        B('Run the supplied client’s help command. On first use, Compose builds the missing lab image from the included Dockerfile; that downloads build dependencies. Java and Maven stay in containers. This command lists the experiments without creating topics.', 'Ejecutá la ayuda del cliente incluido. En el primer uso, Compose construye la imagen lab faltante con el Dockerfile incluido; eso descarga dependencias de compilación. Java y Maven quedan en contenedores. Este comando enumera los experimentos sin crear tópicos.'),
        run('help'),
        B('“Kafka course lab / Laboratorio Kafka” and a “Commands:” list including cluster, prepare N and seed N. Help checks the client starts; it does not test a broker connection.', '«Kafka course lab / Laboratorio Kafka» y una lista «Commands:» con cluster, prepare N y seed N. La ayuda comprueba que el cliente arranca; no prueba una conexión al broker.'),
      ),
      S(
        B('Prepare this lesson’s topic', 'Prepará el tópico de esta lección'),
        B('Every lesson starts by preparing its own topic, labN, where N is the number of the lesson; its other commands carry the same N. This lesson’s topic is lab0. Preparation deletes and creates again only the topics of its lesson.', 'Cada lección empieza preparando su propio tópico, labN, donde N es el número de la lección; sus otros comandos llevan el mismo N. El tópico de esta lección es lab0. La preparación borra y vuelve a crear solo los tópicos de su lección.'),
        run('prepare 0'),
        B('READY lab0 partitions=1 replicas=3, and that only this lesson’s Kafka data was reset. This command does reach the brokers.', 'READY lab0 partitions=1 replicas=3, y que solo se reiniciaron los datos de Kafka de esta lección. Este comando sí llega a los brokers.'),
      ),
    ],
    'docker',
  );

  // 01 Your first Kafka cluster
  add(
    'start',
    B('Your first Kafka cluster', 'Tu primer clúster de Kafka'),
    B('A small, real system. A safe place to ask “what if?”', 'Un sistema chico y real. Un lugar para probar «¿qué pasa si…?».'),
    'first-cluster',
    [
      F(
        B('Give every piece a job', 'Dale un trabajo a cada pieza'),
        [
          M(
            'A producer writes an event: here it sends order-42 to kafka1.',
            'Un productor escribe un evento: acá manda order-42 a kafka1.',
            { go: ['order-42', 'producer', 'node0'] },
          ),
          M(
            'The broker stores it in its log, on a named volume: a container that restarts finds its data there.',
            'El broker lo guarda en su log, en un volumen con nombre: un contenedor que se reinicia encuentra ahí sus datos.',
            { go: ['order-42', 'node0', 'vol0', 'green'] },
          ),
          M(
            'A consumer, here the lab client, reads it from the broker. Docker runs each of these programs in a container, made from an image.',
            'Un consumidor, acá el cliente del lab, lo lee del broker. Docker corre cada uno de estos programas en un contenedor, hecho a partir de una imagen.',
            { go: ['order-42', 'node0', 'client', 'purple'] },
          ),
        ],
        B('A container is a running program. An image is its recipe.', 'Un contenedor es un programa en ejecución. Una imagen es su receta.'),
      ),
      F(
        B('Connect from the right place', 'Conectate desde el lugar correcto'),
        [
          M(
            'Your computer is outside the Docker network. A producer there connects to localhost:19092, the port that kafka1 publishes on your machine.',
            'Tu computadora está afuera de la red de Docker. Un productor ahí se conecta a localhost:19092, el puerto que kafka1 publica en tu máquina.',
            { go: ['localhost:19092', 'producer', 'node0'] },
          ),
          M(
            'The lab client lives inside the network, so it reaches the same broker by name: kafka1:9092. Inside a container, localhost would be the container itself.',
            'El cliente del lab vive adentro de la red, así que llega al mismo broker por nombre: kafka1:9092. Adentro de un contenedor, localhost sería el contenedor mismo.',
            { go: ['kafka1:9092', 'client', 'node0', 'green'] },
          ),
          M(
            'That first address only finds the cluster, the bootstrap. The broker answers with the address of each broker, the one in advertised.listeners, and the client connects to those next. If it cannot reach them, the first contact works and the next one fails.',
            'Esa primera dirección solo encuentra el clúster, el bootstrap. El broker responde con la dirección de cada broker, la de advertised.listeners, y el cliente se conecta a esas después. Si no puede llegar a ellas, el primer contacto anda y el siguiente falla.',
            { go: [B('metadata', 'metadatos'), 'node0', 'client', 'blue'], mark: ['node1', 'node2'] },
          ),
        ],
        B('localhost inside a container means that container.', 'localhost dentro de un contenedor es ese mismo contenedor.'),
      ),
      F(
        B('Make the experiment repeatable', 'Hacé que el experimento se pueda repetir'),
        [
          M(
            'The three nodes run Kafka 4.4.0 and are brokers and controllers at once: they copy partitions among themselves and agree on the metadata of the cluster. Two of three make a majority, so one can fail.',
            'Los tres nodos corren Kafka 4.4.0 y son brokers y controladores a la vez: se copian particiones entre ellos y se ponen de acuerdo en los metadatos del clúster. Dos de tres hacen mayoría, así que puede caer uno.',
            { go: [B('copy', 'copia'), 'node0', 'node2', 'blue'], mark: ['node1'] },
          ),
          M(
            'Combining both roles keeps the lab small; in production the controllers usually run apart.',
            'Juntar los dos roles achica el laboratorio; en producción los controladores suelen correr aparte.',
            { mark: ['node0', 'node1', 'node2'], at: 'node2' },
          ),
          M(
            'The metadata is a log too, __cluster_metadata: which topics and partitions there are, who leads each one, the configurations, the permissions (ACLs) and the quotas. Your records are not in it, and neither are the offsets of the consumer groups, which are in the topic __consumer_offsets.',
            'Los metadatos también son un log, __cluster_metadata: qué tópicos y particiones hay, quién lidera cada una, las configuraciones, los permisos (ACLs) y las cuotas. Ahí no están tus mensajes, ni los offsets de los consumer groups, que están en el tópico __consumer_offsets.',
            { mark: ['node0', 'node1', 'node2'], at: 'node0' },
          ),
          M(
            'Each node writes to its own named volume, so stopping the lab erases nothing. Every sample in it is fictional.',
            'Cada nodo escribe en su propio volumen con nombre, así que detener el laboratorio no borra nada. Todos sus datos de ejemplo son ficticios.',
            { go: ['kafka3-data', 'node2', 'vol2', 'purple'] },
          ),
        ],
        B('Browser diagrams simulate. Docker labs run real Kafka.', 'Los diagramas simulan. Los laboratorios de Docker ejecutan Kafka real.'),
      ),
    ],
    B('Select a node to inspect its role. Advance the scene to trace a connection.', 'Seleccioná un nodo para ver su función. Avanzá la escena para seguir una conexión.'),
    [
      Q(
        B('A client runs inside Docker. Which address does it use?', 'Un cliente corre dentro de Docker. ¿Qué dirección usa?'),
        [B('localhost:19092', 'localhost:19092'), B('localhost:9092', 'localhost:9092'), B('kafka1:9092', 'kafka1:9092')],
        2,
        B('The internal listener advertises names on the Docker network. The published host port is for clients outside that network.', 'El listener interno anuncia nombres de la red de Docker. El puerto publicado es para clientes fuera de esa red.'),
        [B('Inside a container, localhost is the container itself. Port 19092 is published for clients on your machine, outside Docker.', 'Dentro de un contenedor, localhost es el propio contenedor. El puerto 19092 se publica para los clientes de tu máquina, fuera de Docker.'), B('Inside a container, localhost points back to that same container, where no broker listens.', 'Dentro de un contenedor, localhost apunta a ese mismo contenedor, donde no escucha ningún broker.'), null],
      ),
      Q(
        B('You run docker compose stop and later up -d --wait. What happens to the records in the course topics?', 'Ejecutás docker compose stop y más tarde up -d --wait. ¿Qué pasa con los mensajes de los tópicos del curso?'),
        [B('They are kept: broker data lives in named volumes', 'Se conservan: los datos del broker viven en volúmenes con nombre'), B('They are deleted when the containers stop running', 'Se borran cuando los contenedores dejan de correr'), B('They are kept only if a consumer was still running', 'Se conservan solo si todavía había un consumidor funcionando')],
        0,
        B('stop ends the processes; the named volumes survive until you deliberately run down --volumes.', 'stop termina los procesos; los volúmenes con nombre sobreviven hasta que ejecutes down --volumes a propósito.'),
        [null, B('Stopping a container ends its processes, not its storage. Look at where the broker writes its data.', 'Detener un contenedor termina sus procesos, no su almacenamiento. Mirá dónde escribe el broker sus datos.'), B('Consumers do not hold the data; the brokers do. Whether anyone was reading changes nothing about what is stored.', 'Los consumidores no guardan los datos; los guardan los brokers. Que alguien estuviera leyendo no cambia nada de lo almacenado.')],
      ),
      Q(
        B('Why does the course run three nodes with both broker and controller roles?', '¿Por qué el curso usa tres nodos con los roles de broker y controlador juntos?'),
        [B('To keep the lab small; production usually isolates controllers', 'Para achicar el lab; en producción los controladores suelen ir aparte'), B('Because KRaft requires every broker to be a controller', 'Porque KRaft exige que todo broker sea controlador'), B('Because a controller cannot run unless it is also a broker of the cluster', 'Porque un controlador no puede correr si no es también un broker del clúster')],
        0,
        B('Combined roles are a teaching shortcut. Dedicated controllers isolate metadata work from data traffic and failures.', 'Los roles combinados son un atajo didáctico. Los controladores dedicados aíslan el trabajo de metadatos del tráfico de datos y de las fallas.'),
        [null, B('KRaft lets a node be a broker, a controller or both. Only a few nodes need the controller role.', 'KRaft permite que un nodo sea broker, controlador o las dos cosas. Solo unos pocos nodos necesitan el rol de controlador.'), B('Dedicated controllers, with no broker role, are a supported layout.', 'Los controladores dedicados, sin rol de broker, son una disposición soportada.')],
      ),
    ],
    [
      S(
        B('Get the lab kit', 'Conseguí el kit'),
        B('Use “Download labs” above. Extract the ZIP. Open a terminal in its labs folder. Install Docker Desktop (Windows/macOS) or Docker Engine with Compose v2 (Linux), then start Docker. Allow about 8 GB of Docker memory; optional services need more. First use requires internet to download images.', 'Usá «Descargar labs» arriba. Descomprimí el ZIP y abrí una terminal en su carpeta labs. Instalá Docker Desktop (Windows/macOS) o Docker Engine con Compose v2 (Linux) y arrancá Docker. Asignale unos 8 GB de memoria; los servicios opcionales necesitan más. La primera vez necesitás internet para descargar imágenes.'),
        'docker version\ndocker compose version',
        B('A Server version and Compose v2. If Server is missing, start Docker.', 'Una versión de Server y Compose v2. Si falta Server, arrancá Docker.'),
      ),
      S(
        B('Build the client once', 'Construí el cliente una vez'),
        B('The supplied Java client exposes small, readable experiments. Its entire source is included. No Java installation is needed on your computer.', 'El cliente Java incluido permite ejecutar experimentos chicos y legibles. Viene con todo su código. No necesitás instalar Java en tu computadora.'),
        'docker compose build lab',
        B('The image kafka-course-lab:3.6.0 is built. The first build downloads Maven dependencies.', 'Se construye kafka-course-lab:3.6.0. La primera compilación descarga dependencias de Maven.'),
      ),
      S(
        B('Start three nodes', 'Levantá tres nodos'),
        B('Run from the labs folder. Like every lab, it starts from zero: the first line removes everything the course left in Docker, lab0 of lesson 00 included. The second creates only the course’s named Docker project. Ports 19092, 29092 and 39092 must be free.', 'Ejecutá desde labs. Como todo laboratorio, arranca de cero: la primera línea borra todo lo que el curso dejó en Docker, lab0 de la lección 00 incluido. La segunda crea únicamente el proyecto Docker del curso. Los puertos 19092, 29092 y 39092 tienen que estar libres.'),
        FRESH,
        B('kafka1, kafka2 and kafka3 are healthy. On a slow machine, rerun after a minute.', 'kafka1, kafka2 y kafka3 están saludables. Si la máquina es lenta, volvé a ejecutar después de un minuto.'),
      ),
      S(
        B('Ask Kafka who is there', 'Preguntale a Kafka quién está'),
        B('The client requests metadata from the broker. It connects through Docker’s internal network.', 'El cliente le pide metadatos al broker. Se conecta por la red interna de Docker.'),
        run('cluster'),
        B('Three broker IDs: 1, 2 and 3. This is your first real response from Kafka.', 'Tres IDs de broker: 1, 2 y 3. Es tu primera respuesta real de Kafka.'),
      ),
      S(
        B('Open the live viewer', 'Abrí el visor en vivo'),
        B('The viewer is a page that reads the cluster every half second and draws brokers, topics, partitions, records and groups as the lessons change them. It only reads: the lab commands print the same with it open. Leave it open in a browser tab for the rest of the course.', 'El visor es una página que lee el clúster cada medio segundo y dibuja brokers, tópicos, particiones, registros y grupos a medida que las lecciones los cambian. Solo lee: los comandos del lab imprimen lo mismo con el visor abierto. Dejalo abierto en una pestaña durante el resto del curso.'),
        'docker compose up -d visor',
        T(
          'Compose starts the container of the viewer in the background and gives the terminal back. Port 18090 must be free.',
          'Compose arranca el contenedor del visor en segundo plano y te devuelve la terminal. El puerto 18090 tiene que estar libre.',
        ),
        V(
          'Open http://localhost:18090: three brokers, the active controller and no topics yet: the cluster started empty.',
          'Abrí http://localhost:18090: tres brokers, el controlador activo y todavía ningún tópico: el clúster arrancó vacío.',
        ),
      ),
      S(
        B('Prepare this lesson’s topic', 'Prepará el tópico de esta lección'),
        B('With the viewer open, prepare lab1, the topic of this lesson, and watch it appear.', 'Con el visor abierto, prepará lab1, el tópico de esta lección, y miralo aparecer.'),
        run('prepare 1'),
        T(
          'READY lab1 partitions=1 replicas=3, and that only the Kafka data of this lesson was reset.',
          'READY lab1 partitions=1 replicas=3, y que solo se reiniciaron los datos de Kafka de esta lección.',
        ),
        V(
          'lab1 appears under lesson 01, with one partition, its leader and three replicas in the ISR; the feed says that lab1 was created.',
          'lab1 aparece bajo la lección 01, con una partición, su líder y tres réplicas en el ISR; el registro dice que se creó lab1.',
        ),
      ),
      S(
        B('Pause safely', 'Pausá sin perder datos'),
        B('To take a break in the middle of a lab, stop the brokers; volumes keep the data, and up -d --wait brings the same cluster back. The first step of the next lab removes everything anyway and starts from zero.', 'Para hacer una pausa en medio de un laboratorio, detené los brokers; los volúmenes conservan los datos, y up -d --wait trae de vuelta el mismo clúster. El primer paso del próximo laboratorio igual borra todo y arranca de cero.'),
        'docker compose stop\ndocker compose up -d --wait',
        T(
          'Compose stops kafka1, kafka2 and kafka3, then starts them and waits until they are healthy: the same cluster returns, with its data. The viewer, in a profile of its own, keeps running.',
          'Compose detiene kafka1, kafka2 y kafka3, después los arranca y espera a que estén saludables: vuelve el mismo clúster, con sus datos. El visor, que está en un perfil propio, sigue funcionando.',
        ),
        V(
          'While the brokers are stopped, the viewer says that the cluster does not answer; when they are back, it draws them again, with lab1. If it still says so a minute later, restart it with docker compose restart visor: the brokers can come back on other addresses of the Docker network.',
          'Mientras los brokers están detenidos, el visor dice que el clúster no responde; cuando vuelven, los dibuja de nuevo, con lab1. Si un minuto después lo sigue diciendo, reinicialo con docker compose restart visor: los brokers pueden volver con otras direcciones de la red de Docker.',
        ),
      ),
    ],
    'quickstart',
  );

  // 02 An event is a fact
  add(
    'event-log',
    B('An event is a fact', 'Un evento es un hecho'),
    B('Keep what happened. Let each reader decide what to do.', 'Guardá lo que pasó. Dejá que cada lector decida qué hacer.'),
    'event-log',
    [
      F(
        B('Write the past tense', 'Escribí en pasado'),
        [
          M(
            'The café takes an order and writes down the fact, OrderPlaced. It goes at the end of P0 and gets the next offset: 4.',
            'El café toma un pedido y anota el hecho, OrderPlaced. Va al final de P0 y recibe el offset siguiente: 4.',
            { go: ['OrderPlaced', 'cafe', [517.5, 145.5]], add: [['rec', 488, 124, 'E5', '4', 'orange']] },
          ),
          M(
            'It is in the past tense: it says what already happened, to which order and when. ShipOrder, instead, would be a command asking someone to act.',
            'Está en pasado: dice qué ya pasó, a qué pedido y cuándo. ShipOrder, en cambio, sería un comando que le pide a alguien que actúe.',
            { at: [517.5, 145.5] },
          ),
          M(
            'The café publishes it once. Billing reads it and reacts on its own.',
            'El café lo publica una sola vez. La caja lo lee y reacciona por su cuenta.',
            { go: ['E5', [517.5, 145.5], 'billing', 'purple'] },
          ),
          M(
            'The kitchen reads the same record, at its own pace. The café does not need to know who reads.',
            'La cocina lee el mismo mensaje, a su ritmo. El café no necesita saber quién lee.',
            { go: ['E5', [517.5, 145.5], 'kitchen', 'purple'] },
          ),
        ],
        B('A useful event says what happened, to which entity, and when.', 'Un evento útil dice qué pasó, a qué entidad y cuándo.'),
      ),
      F(
        B('Append; do not overwrite', 'Agregá; no sobrescribas'),
        [
          M(
            'P0 is an ordered log: the next order, E6, goes at the end with offset 5, and nothing before it moves.',
            'P0 es un log ordenado: el pedido siguiente, E6, va al final con el offset 5, y nada de lo anterior se mueve.',
            { go: ['E6', 'cafe', [586.5, 145.5]], add: [['rec', 557, 124, 'E6', '5', 'orange']] },
          ),
          M(
            'Billing reads at its own pace: its position moves from offset 1 to 3, one record after another.',
            'La caja lee a su ritmo: su posición pasa del offset 1 al 3, un mensaje tras otro.',
            { go: [B('billing', 'caja'), [310.5, 198], [448.5, 198], 'purple'] },
          ),
          M(
            'Reading copies the records; it does not take them. All six are still in P0.',
            'Leer copia los mensajes; no se los lleva. Los seis siguen en P0.',
            { mark: ['p0'], at: [450, 145] },
          ),
          M(
            'The kitchen, already at offset 4, reads the same history at another speed. Consuming and deleting are separate decisions: a record goes by age, by size or by key, as its topic says, and never because someone has read it.',
            'La cocina, que ya está en el offset 4, lee la misma historia a otra velocidad. Consumir y borrar son decisiones distintas: un mensaje se va por edad, por tamaño o por clave, como diga su tópico, y nunca porque alguien lo leyó.',
            { go: [B('kitchen', 'cocina'), [517.5, 198], [586.5, 198], 'purple'] },
          ),
        ],
        B('Reading a record does not delete it. How long it stays is decided separately.', 'Leer un mensaje no lo borra. Cuánto tiempo queda se decide aparte.'),
      ),
      F(
        B('Replay has a boundary', 'El replay tiene un límite'),
        [
          M(
            'A new reader can start at the first record still retained and replay the whole history from there.',
            'Un lector nuevo puede empezar en el primer mensaje todavía retenido y repasar toda la historia desde ahí.',
            { go: [B('new reader', 'lector nuevo'), [150, 240], [241.5, 198], 'purple'] },
          ),
          M(
            'What retention already deleted is gone: if it deleted E1, a replay starts at E2.',
            'Lo que la retention ya borró no está: si borró E1, un repaso empieza en E2.',
            { go: [B('new reader', 'lector nuevo'), [241.5, 198], [310.5, 198], 'purple'], add: [['gone', 212, 124, 59, 43]] },
          ),
          M(
            'Say E3 is a payment. Replaying it must not charge the customer again: the log lets you reread history, but external effects need their own deduplication.',
            'Supongamos que E3 es un cobro. Repasarlo no tiene que cobrarle otra vez al cliente: el log permite releer la historia, pero los efectos externos necesitan su propia deduplicación.',
            { go: ['E3', 'e3', 'payments', 'red'] },
          ),
        ],
        B('You can reread history, but what you already did with it, such as a charge, is not undone.', 'Podés releer la historia, pero lo que ya hiciste con ella, como un cobro, no se deshace.'),
      ),
    ],
    B('Append an order, then move the reader. Notice that reading leaves the log intact.', 'Agregá un pedido y mové el lector. Fijate que leer deja el log intacto.'),
    [
      Q(
        B('What happens to a record after a consumer reads it?', '¿Qué pasa con un mensaje después de que un consumidor lo lee?'),
        [B('It stays until the cleanup policy removes it', 'Queda hasta que la política de limpieza lo elimine'), B('It is deleted as soon as the group commits its offset', 'Se borra apenas el grupo confirma su offset'), B('It moves to another topic for the consumers that remain', 'Se mueve a otro tópico para los consumidores que quedan')],
        0,
        B('The broker cleans data according to retention and compaction policies, independently of an ordinary consumer reading it.', 'El broker limpia según las políticas de retention y compaction, independientemente de que un consumidor común lo lea.'),
        [null, B('A commit only records where one group is. Other groups may still need the record, so reading never removes it.', 'Un commit solo registra dónde está un grupo. Otros grupos pueden necesitar el mensaje, así que leerlo nunca lo borra.'), B('Kafka does not move records after they are read. Each group keeps its own position over the same log.', 'Kafka no mueve los mensajes después de leerlos. Cada grupo lleva su propia posición sobre el mismo log.')],
      ),
      Q(
        B('Which of these names is an event, in the sense this lesson uses?', '¿Cuál de estos nombres es un evento, en el sentido que usa esta lección?'),
        [B('ShipOrder', 'ShipOrder'), B('GetOrderStatus', 'GetOrderStatus'), B('OrderPlaced', 'OrderPlaced')],
        2,
        B('An event states a fact in the past tense. ShipOrder is a command; GetOrderStatus is a query.', 'Un evento afirma un hecho en pasado. ShipOrder es un comando; GetOrderStatus es una consulta.'),
        [B('ShipOrder asks for something to happen: it is a command. An event states a fact that already happened.', 'ShipOrder pide que algo pase: es un comando. Un evento enuncia un hecho que ya pasó.'), B('GetOrderStatus asks a question: it is a query. An event states a fact that already happened.', 'GetOrderStatus hace una pregunta: es una consulta. Un evento enuncia un hecho que ya pasó.'), null],
      ),
      Q(
        B('A new consumer group starts reading a topic from the beginning. What can it see?', 'Un consumer group nuevo empieza a leer un tópico desde el principio. ¿Qué puede ver?'),
        [B('Every record ever written, since the topic was created', 'Todos los mensajes escritos desde que se creó el tópico'), B('Only the records still retained; what retention removed is gone', 'Solo los mensajes todavía retenidos; lo que la retention borró ya no está'), B('Only the records written after the group was created, nothing older', 'Solo los mensajes escritos después de crear el grupo, nada anterior')],
        1,
        B('Replay reaches back to the earliest retained offset, not to the first record ever written.', 'El replay llega hasta el primer offset retenido, no hasta el primer mensaje que se escribió.'),
        [B('Retention removes old segments, whatever any group has read. Reading from the beginning starts at what is left.', 'La retention borra segments viejos, haya leído lo que haya leído cada grupo. Leer desde el principio es empezar por lo que queda.'), null, B('That happens to a group without an offset only when the reset is latest. Reading from the beginning reaches older records too.', 'Eso le pasa a un grupo sin offset solo cuando el reset es latest. Leer desde el principio también alcanza mensajes más viejos.')],
      ),
    ],
    [
      prep(2),
      S(
        B('Append three facts', 'Agregá tres hechos'),
        B('Produce three fictional café orders with stable keys.', 'Publicá tres pedidos ficticios del café con claves estables.'),
        run('seed 2'),
        T(
          'Three ACK lines, all in partition 0, with offsets 0, 1 and 2 and the keys order-1, order-2 and order-1.',
          'Tres líneas ACK, todas en la partición 0, con los offsets 0, 1 y 2 y las claves order-1, order-2 y order-1.',
        ),
        V(
          'lab2 now holds three records in P0, offsets 0 to 2, and the feed says that lab2 received them. Hover a record to see its key and value.',
          'lab2 ahora tiene tres mensajes en P0, offsets 0 a 2, y el registro dice que lab2 los recibió. Pasá el mouse por un mensaje para ver su clave y su valor.',
        ),
      ),
      S(
        B('Read the log', 'Leé el log'),
        B('This reader directly assigns partitions and starts at the earliest retained offset. It does not store a group checkpoint.', 'Este lector se asigna las particiones y empieza en el primer offset retenido. No guarda un checkpoint de grupo.'),
        run('read 2'),
        T(
          'One line per record, with partition, offset, timestamp, key, value and headers, and RECORDS 3 at the end.',
          'Una línea por mensaje, con partición, offset, timestamp, clave, valor y headers, y RECORDS 3 al final.',
        ),
        V(
          'Nothing changes: read takes the partitions itself and joins no group, so no group appears and no bookmark is saved.',
          'No cambia nada: read toma las particiones por su cuenta y no entra en ningún grupo, así que no aparece ningún grupo ni se guarda ningún señalador.',
        ),
      ),
      S(
        B('Read it again', 'Volvé a leerlo'),
        B('Run the identical command. Compare the offsets.', 'Ejecutá el mismo comando. Compará los offsets.'),
        run('read 2'),
        B('The same records and offsets. Reading did not delete anything.', 'Los mismos mensajes y offsets. Leer no borró nada.'),
        V(
          'lab2 still has the same three records, offsets 0 to 2: reading took nothing away.',
          'lab2 sigue con los mismos tres mensajes, offsets 0 a 2: leer no se llevó nada.',
        ),
      ),
    ],
    'design',
  );

  // 03 Inside a record
  add(
    'record',
    B('Inside a record', 'Adentro de un mensaje'),
    B('Key, value, timestamp, headers. Four different jobs.', 'Clave, valor, timestamp y headers. Cuatro trabajos distintos.'),
    'inside-record',
    [
      F(
        B('The envelope and the payload', 'El sobre y el contenido'),
        [
          M(
            'Here is one record of the café: order-42. Its key names the entity the fact is about.',
            'Este es un mensaje del café: order-42. Su clave nombra la entidad de la que habla el hecho.',
            { mark: ['key'], at: 'key' },
          ),
          M(
            'The value holds the fact itself: OrderPlaced, for 120.',
            'El valor tiene el hecho mismo: OrderPlaced, por 120.',
            { mark: ['value'], at: 'value' },
          ),
          M(
            'Kafka keeps both as bytes, with no format of its own: the key.serializer and value.serializer of the producer make those bytes, and the deserializers of the consumer have to read the same format.',
            'Kafka guarda los dos como bytes, sin un formato propio: el key.serializer y el value.serializer del productor arman esos bytes, y los deserializers del consumidor tienen que leer el mismo formato.',
            { go: ['bytes', 'value', 'broker', 'green'] },
          ),
          M(
            'Another record can carry the same key: a key does not make a record unique.',
            'Otro mensaje puede llevar la misma clave: la clave no hace único a un mensaje.',
            { go: ['order-42', 'producer', 'key', 'purple'] },
          ),
        ],
        B('Two records can have the same key: writing the second does not touch the first.', 'Dos mensajes pueden tener la misma clave: escribir el segundo no toca al primero.'),
      ),
      F(
        B('Context travels with the fact', 'El contexto viaja con el hecho'),
        [
          M(
            'Headers travel beside the fact: here a trace-id, to follow the order across services. They do not choose the partition.',
            'Los headers viajan al lado del hecho: acá un trace-id, para seguir el pedido entre servicios. No eligen la partición.',
            { mark: ['headers'], at: 'headers' },
          ),
          M(
            'The timestamp says when, but by which clock? By default it is the time the producer created the record: CreateTime.',
            'El timestamp dice cuándo, pero ¿según qué reloj? Por defecto es la hora en que el productor creó el mensaje: CreateTime.',
            { go: ['CreateTime', 'producer', 'timestamp'] },
          ),
          M(
            'The topic setting message.timestamp.type can make it the time the broker appended it, LogAppendTime. And the time of the fact, inside the value, can be a third clock.',
            'La configuración del tópico message.timestamp.type puede hacer que sea la hora en que el broker lo agregó, LogAppendTime. Y la hora del hecho, adentro del valor, puede ser un tercer reloj.',
            { go: ['LogAppendTime', 'broker', 'timestamp', 'blue'], mark: ['value'] },
          ),
        ],
        B('Always say which time a timestamp gives: when it happened, when it was sent or when it arrived.', 'Decí siempre qué hora da un timestamp: cuándo pasó, cuándo se mandó o cuándo llegó.'),
      ),
      F(
        B('The address arrives later', 'La dirección llega después'),
        [
          M(
            'The record has no position until the broker appends it. Then it gets one: topic orders, partition 0, offset 7.',
            'El mensaje no tiene posición hasta que el broker lo agrega. Ahí recibe una: tópico orders, partición 0, offset 7.',
            { go: [B('append', 'agregar'), 'broker', 'address', 'green'] },
          ),
          M(
            'Topic, partition and offset name a place in the log, not the business fact: the same OrderPlaced, sent again, lands at another offset.',
            'Tópico, partición y offset nombran un lugar del log, no el hecho de negocio: el mismo OrderPlaced, enviado otra vez, cae en otro offset.',
            { go: ['order-42', 'producer', 'broker', 'red'], add: [['text', 377, 420, B('the same fact again: offset 9', 'el mismo hecho otra vez: offset 9'), 13, 'red']] },
          ),
          M(
            'So when deduplicating business facts matters, the record carries its own event ID, inside the value.',
            'Por eso, cuando importa deduplicar hechos de negocio, el mensaje lleva su propio ID de evento, adentro del valor.',
            { mark: ['value'], at: 'value' },
          ),
        ],
        B('If you need to recognize a repeated fact, give it an event ID.', 'Si necesitás reconocer un hecho repetido, ponele un ID de evento.'),
      ),
    ],
    B('Select each field to inspect its purpose. Change the key and the type of timestamp, and advance to reveal the broker-assigned address.', 'Seleccioná cada campo para ver su función. Cambiá la clave y el tipo de timestamp, y avanzá para revelar la dirección asignada por el broker.'),
    [
      Q(
        B('Can two records have the same key?', '¿Dos mensajes pueden tener la misma clave?'),
        [B('No; the broker rejects the second record with that key', 'No; el broker rechaza el segundo mensaje con esa clave'), B('Only if their values differ, so that each one is unique', 'Solo si sus valores difieren, así cada uno es único'), B('Yes; a key can identify an entity across many events', 'Sí; puede identificar una entidad a lo largo de varios eventos')],
        2,
        B('Keys guide partitioning and compaction. They do not reject duplicate writes.', 'Las claves orientan el particionado y la compaction. No rechazan escrituras duplicadas.'),
        [B('A key is not a primary key. The broker appends every record, whatever its key.', 'Una clave no es una clave primaria. El broker agrega cada mensaje, sea cual sea su clave.'), B('The broker never compares values. Two identical records are simply two records.', 'El broker nunca compara valores. Dos mensajes idénticos son, simplemente, dos mensajes.'), null],
      ),
      Q(
        B('Where does the offset of a record come from?', '¿De dónde sale el offset de un mensaje?'),
        [B('The producer chooses it before sending, and the broker checks it', 'Lo elige el productor antes de enviar, y el broker lo verifica'), B('It is derived from the record timestamp, in milliseconds', 'Se deriva del timestamp del mensaje, en milisegundos'), B('The broker assigns it when it appends the record to a partition', 'Lo asigna el broker al agregar el mensaje a una partición')],
        2,
        B('The address arrives after the append. That is why the same fact can be republished at another position.', 'La dirección llega después de agregar. Por eso el mismo hecho puede publicarse otra vez en otra posición.'),
        [B('The producer cannot know where the log ends when its record arrives. The position is decided where the record is written.', 'El productor no puede saber dónde termina el log cuando llega su mensaje. La posición se decide donde se escribe el mensaje.'), B('Timestamps can repeat and even go backwards; offsets cannot. An offset counts positions, not time.', 'Los timestamps pueden repetirse y hasta ir para atrás; los offsets no. Un offset cuenta posiciones, no tiempo.'), null],
      ),
      Q(
        B('You must recognize the same business fact published twice at different positions. What identifies it?', 'Tenés que reconocer el mismo hecho de negocio publicado dos veces en posiciones distintas. ¿Qué lo identifica?'),
        [B('Its topic, partition and offset, which never change', 'Su tópico, partición y offset, que nunca cambian'), B('An event ID inside the record, chosen by the application', 'Un ID de evento dentro del mensaje, elegido por la aplicación'), B('The broker timestamp, which is the same for both copies', 'El timestamp del broker, que es el mismo en las dos copias')],
        1,
        B('Topic, partition and offset identify a log position. Business identity has to travel inside the record.', 'Tópico, partición y offset identifican una posición del log. La identidad de negocio tiene que viajar dentro del mensaje.'),
        [B('Those coordinates do not change, but each copy has its own. Two publications of one fact sit at two different offsets.', 'Esas coordenadas no cambian, pero cada copia tiene las suyas. Dos publicaciones del mismo hecho quedan en dos offsets distintos.'), null, B('Each copy is written at its own moment, so each one gets its own timestamp. Time cannot tell a duplicate from a new fact.', 'Cada copia se escribe en su propio momento, así que cada una tiene su timestamp. El tiempo no distingue un duplicado de un hecho nuevo.')],
      ),
    ],
    [
      prep(3),
      S(
        B('Send an envelope', 'Mandá un sobre'),
        B('Write three orders. The producer attaches event-type and trace-id headers to each one.', 'Escribí tres pedidos. El productor le agrega a cada uno los headers event-type y trace-id.'),
        run('seed 3'),
        T(
          'Three ACK lines, in partition 0, offsets 0 to 2.',
          'Tres líneas ACK, en la partición 0, offsets 0 a 2.',
        ),
        V(
          'lab3 receives three records in P0, offsets 0 to 2.',
          'lab3 recibe tres mensajes en P0, offsets 0 a 2.',
        ),
      ),
      S(
        B('Inspect every field', 'Inspeccioná cada campo'),
        B('Read the key, value, headers, timestamp, partition and offset together.', 'Leé juntos clave, valor, headers, timestamp, partición y offset.'),
        run('read 3'),
        T(
          'Each record prints its key, its JSON value and, apart, its headers: event-type=OrderPlaced and trace-id=course-demo.',
          'Cada mensaje imprime su clave, su valor JSON y, aparte, sus headers: event-type=OrderPlaced y trace-id=course-demo.',
        ),
        V(
          'Hover a record of lab3: the viewer shows its key, value, timestamp and headers, the same fields the terminal printed.',
          'Pasá el mouse por un mensaje de lab3: el visor muestra su clave, su valor, su timestamp y sus headers, los mismos campos que imprimió la terminal.',
        ),
      ),
      S(
        B('Repeat the business key', 'Repetí la clave de negocio'),
        B('Write the same three orders again, then read.', 'Escribí otra vez los mismos tres pedidos y leé.'),
        run('seed 3') + '\n' + run('read 3'),
        T(
          'Three more ACK lines, offsets 3 to 5, then RECORDS 6: the repeated keys did not overwrite the earlier records.',
          'Tres líneas ACK más, offsets 3 a 5, y después RECORDS 6: las claves repetidas no pisaron los mensajes anteriores.',
        ),
        V(
          'lab3 grows to six records in P0, offsets 0 to 5: order-1 appears four times, each with its own offset.',
          'lab3 crece a seis mensajes en P0, offsets 0 a 5: order-1 aparece cuatro veces, cada una con su propio offset.',
        ),
      ),
    ],
    'concepts',
  );

  // 04 One topic, many logs
  add(
    'partitions',
    B('One topic, many logs', 'Un tópico, varios logs'),
    B('A partition is the unit of order and parallel work.', 'La partición es la unidad de orden y trabajo paralelo.'),
    'topic-partitions',
    [
      F(
        B('Name the stream', 'Dale un nombre al flujo'),
        [
          M(
            'orders is the topic of the café: one name, divided here into three partitions, P0, P1 and P2. Each one is a log of its own.',
            'orders es el tópico del café: un nombre, dividido acá en tres particiones, P0, P1 y P2. Cada una es un log propio.',
            { mark: ['lane0', 'lane1', 'lane2'], at: [365, 222] },
          ),
          M(
            'A record with key order-1 goes to P1 and gets the next offset of P1: 4.',
            'Un mensaje con clave order-1 va a P1 y recibe el offset siguiente de P1: 4.',
            { go: ['order-1', 'cafe', [487.5, 222.5]], add: [['rec', 458, 201, 'order-1', '4', 'orange']] },
          ),
          M(
            'One with key order-2 goes to P0, and gets offset 4 there too: each partition counts its own offsets.',
            'Uno con clave order-2 va a P0, y también recibe ahí el offset 4: cada partición cuenta sus propios offsets.',
            { go: ['order-2', 'cafe', [487.5, 142.5]], add: [['rec', 458, 121, 'order-2', '4', 'orange']] },
          ),
          M(
            'So an offset means something only with its partition: P0 offset 4 and P1 offset 4 are two different records.',
            'Así que un offset significa algo solo junto con su partición: P0 offset 4 y P1 offset 4 son dos mensajes distintos.',
            { mark: ['lane0', 'lane1'], at: [487.5, 182] },
          ),
        ],
        B('An offset only has meaning inside its partition.', 'Un offset solo tiene sentido dentro de su partición.'),
      ),
      F(
        B('Scale by splitting work', 'Escalá repartiendo el trabajo'),
        [
          M(
            'Each partition has a leader, and the leaders can live on different brokers: here P0 on broker 1, P1 on broker 2 and P2 on broker 3.',
            'Cada partición tiene un líder, y los líderes pueden vivir en brokers distintos: acá P0 en el broker 1, P1 en el 2 y P2 en el 3.',
            { mark: ['broker0', 'broker1', 'broker2'], at: 'broker1' },
          ),
          M(
            'So producers and consumers can work on the three partitions at the same time, each with a different broker.',
            'Así que productores y consumidores pueden trabajar en las tres particiones a la vez, cada una con un broker distinto.',
            { go: [B('in parallel', 'en paralelo'), 'cafe', 'broker1'] },
          ),
          M(
            'But each partition is also files, metadata, and replicas to copy and to recover after a failure: more partitions mean more of all that, and more time when their leaders change. Choose them for the members that will read at once, with some room to grow, and not thousands just in case.',
            'Pero cada partición también son archivos, metadatos, y réplicas que copiar y recuperar después de una falla: más particiones son más de todo eso, y más tiempo cuando cambian sus líderes. Elegilas según los miembros que van a leer a la vez, con algo de margen, y no miles por las dudas.',
            { mark: ['lane0', 'lane1', 'lane2'], at: [380, 440] },
          ),
        ],
        B('Partition count is a design choice, not a free speed dial.', 'La cantidad de particiones es una decisión de diseño, no velocidad gratis.'),
      ),
      F(
        B('Do not invent a global order', 'No inventes un orden global'),
        [
          M(
            'Inside P0 the order is the order of its offsets, 0, 1, 2, 3: every reader sees them that way.',
            'Adentro de P0 el orden es el de sus offsets, 0, 1, 2, 3: todo lector los ve así.',
            { go: [B('reader', 'lector'), 'p0-0', 'p0-3', 'purple'] },
          ),
          M(
            'Across partitions there is no order: P0 offset 3 is neither before nor after P1 offset 2, and a reader can get them either way.',
            'Entre particiones no hay orden: P0 offset 3 no está antes ni después de P1 offset 2, y un lector los puede recibir de cualquier manera.',
            { mark: ['p0-3', 'p1-2'], at: [355, 182] },
          ),
          M(
            'If two events must stay in order, they must share a partition: give them the same key, like order-1, which always goes to P1.',
            'Si dos eventos tienen que mantener su orden, tienen que compartir una partición: dales la misma clave, como order-1, que siempre va a P1.',
            { go: ['order-1', 'cafe', [487.5, 222.5]], add: [['rec', 458, 201, 'order-1', '4', 'orange']] },
          ),
        ],
        B('Partition 0 offset 8 is not “before” partition 1 offset 3.', 'El offset 8 de la partición 0 no es «anterior» al 3 de la partición 1.'),
      ),
    ],
    B('Change the partition count. Each lane counts its own offsets, and each one has a leader of its own.', 'Cambiá la cantidad de particiones. Cada carril cuenta sus propios offsets, y cada uno tiene su propio líder.'),
    [
      Q(
        B('Which ordering is guaranteed by a partitioned log?', '¿Qué orden garantiza un log particionado?'),
        [B('One total order for the topic', 'Un orden total para el tópico'), B('Order by the customer’s clock', 'El orden del reloj del cliente'), B('Order within each partition', 'El orden dentro de cada partición')],
        2,
        B('The partition is the ordering boundary. Timestamps do not create cross-partition ordering.', 'La partición es el límite del orden. Los timestamps no crean un orden entre particiones.'),
        [B('Partitions are written in parallel, with no shared counter. Nothing orders a record in P0 against one in P1.', 'Las particiones se escriben en paralelo, sin un contador común. Nada ordena un mensaje de P0 respecto de uno de P1.'), B('Kafka never looks at a client’s clock to order records. Order comes from the position in the log.', 'Kafka nunca mira el reloj de un cliente para ordenar mensajes. El orden sale de la posición en el log.'), null],
      ),
      Q(
        B('Offset 4 exists in partition 0 and offset 4 exists in partition 1. Are they the same record?', 'El offset 4 existe en la partición 0 y en la partición 1. ¿Son el mismo mensaje?'),
        [B('Yes: offsets are unique across all the partitions of a topic', 'Sí: los offsets son únicos entre todas las particiones del tópico'), B('No: an offset only has meaning inside its partition', 'No: un offset solo tiene sentido dentro de su partición'), B('Only if both records share the same key and value', 'Solo si los dos mensajes tienen la misma clave y valor')],
        1,
        B('Each partition counts its own offsets from zero. Two partitions have two independent sequences.', 'Cada partición cuenta sus offsets desde cero. Dos particiones son dos secuencias independientes.'),
        [B('Each partition counts from zero on its own. The same number appears in every partition.', 'Cada partición cuenta desde cero por su cuenta. El mismo número aparece en todas las particiones.'), null, B('Equal contents do not make two positions one. Each partition is a separate log with its own numbering.', 'Que el contenido sea igual no hace de dos posiciones una. Cada partición es un log aparte, con su propia numeración.')],
      ),
      Q(
        B('What does adding partitions buy, and what does it cost?', '¿Qué se gana agregando particiones, y qué cuesta?'),
        [B('A total order across the whole topic, with no extra cost of any kind', 'Un orden total en todo el tópico, sin ningún costo extra para nadie'), B('More parallelism, at the cost of more metadata, files and recovery work', 'Más paralelismo, a costa de más metadatos, archivos y trabajo de recuperación'), B('More copies of each record, so the data survive more broker failures', 'Más copias de cada mensaje, así los datos resisten más fallas de broker')],
        1,
        B('Partitions divide work; replicas copy it. Neither creates an order across partitions.', 'Las particiones reparten trabajo; las réplicas lo copian. Ninguna crea un orden entre particiones.'),
        [B('More partitions are more independent logs: less total order, not more. And each one has a cost.', 'Más particiones son más logs independientes: menos orden total, no más. Y cada una tiene un costo.'), null, B('Copies come from the replication factor, not from the partition count. A new partition holds other records, not copies.', 'Las copias salen del replication factor, no de la cantidad de particiones. Una partición nueva guarda otros mensajes, no copias.')],
      ),
    ],
    [
      prep(4),
      S(
        B('Inspect the topic', 'Inspeccioná el tópico'),
        B('Preparation created a topic with three partitions and three replicas per partition.', 'La preparación creó un tópico con tres particiones y tres réplicas por partición.'),
        run('describe 4'),
        B('Partitions 0, 1 and 2, each with a leader and an ISR list.', 'Particiones 0, 1 y 2, cada una con líder y lista de ISR.'),
        V(
          'The same in the viewer: lab4 has P0, P1 and P2, each with its leader and three replicas in the ISR, and the leaders are spread over the brokers. Click a partition for the detail.',
          'Lo mismo en el visor: lab4 tiene P0, P1 y P2, cada una con su líder y tres réplicas en el ISR, y los líderes están repartidos entre los brokers. Hacé clic en una partición para ver el detalle.',
        ),
      ),
      S(
        B('Write to all lanes', 'Escribí en todos los carriles'),
        B('Write six orders. This lesson chooses each partition on purpose, to make the addresses obvious.', 'Escribí seis pedidos. Esta lección elige cada partición a propósito, para que se vean las direcciones.'),
        run('seed 4'),
        T(
          'Six ACK lines: offsets 0 and 1 in each of the partitions 0, 1 and 2.',
          'Seis líneas ACK: los offsets 0 y 1 en cada una de las particiones 0, 1 y 2.',
        ),
        V(
          'Two records in each partition of lab4: P0, P1 and P2 each hold their own offsets 0 and 1.',
          'Dos mensajes en cada partición de lab4: P0, P1 y P2 tienen cada una sus propios offsets 0 y 1.',
        ),
      ),
      S(
        B('Compare addresses', 'Compará las direcciones'),
        B('Read and group the output mentally by partition.', 'Leé y agrupá mentalmente la salida por partición.'),
        run('read 4'),
        B('Offset 0 occurs in three partitions. The display order is not a total event order.', 'El offset 0 aparece en tres particiones. El orden de la pantalla no es un orden total de eventos.'),
        V(
          'Nothing changes: still two records per partition, each partition counting its offsets from 0.',
          'No cambia nada: siguen dos mensajes por partición, y cada partición cuenta sus offsets desde 0.',
        ),
      ),
    ],
    'design',
  );

  // 05 Keys choose a lane
  add(
    'keys-order',
    B('Keys choose a lane', 'Las claves eligen un carril'),
    B('Keep related facts together without creating a hot spot.', 'Juntá los hechos relacionados sin concentrar toda la carga.'),
    'key-partition',
    [
      F(
        B('Hash the serialized key', 'Calculá el hash de la clave serializada'),
        [
          M(
            'The producer takes the key, order-42, and serializes it: as text, its UTF-8 bytes.',
            'El productor toma la clave, order-42, y la serializa: como texto, sus bytes UTF-8.',
            { mark: ['key'], at: 'key' },
          ),
          M(
            'It hashes those bytes with Murmur2, keeps the value positive and takes it modulo the partition count, 3. Here that gives 0.',
            'Procesa esos bytes con Murmur2, deja el valor positivo y le aplica el módulo de la cantidad de particiones, 3. Acá da 0.',
            { go: ['order-42', 'key', 'hash'], mark: ['hash'] },
          ),
          M(
            'So the record goes to P0, after the other records of order-42.',
            'Así que el mensaje va a P0, después de los otros mensajes de order-42.',
            { go: ['order-42', 'hash', [497.5, 206.5]], add: [['rec', 468, 185, 'order-42', '4', 'orange']], mark: ['k0-0', 'k0-2'] },
          ),
          M(
            'The same bytes and the same count always give the same partition: every event of order-42 lands in P0, in the order it was sent.',
            'Los mismos bytes y la misma cantidad dan siempre la misma partición: cada evento de order-42 cae en P0, en el orden en que se envió.',
            { go: ['order-42', 'key', [566.5, 206.5]], add: [['rec', 537, 185, 'order-42', '5', 'orange']] },
          ),
        ],
        B('Same key bytes + same partition count = same partition.', 'Mismos bytes de clave + misma cantidad de particiones = misma partición.'),
      ),
      F(
        B('Choose the ordering boundary', 'Elegí el límite del orden'),
        [
          M(
            'The key decides what stays in order. With the order as key, each order keeps its events together, and the orders spread over the partitions: order-1 goes to P1.',
            'La clave decide qué queda en orden. Con el pedido como clave, cada pedido junta sus eventos, y los pedidos se reparten entre las particiones: order-1 va a P1.',
            { go: ['order-1', 'hash', [428.5, 286.5]], add: [['rec', 399, 265, 'order-1', '3', 'orange']], mark: ['k1-0', 'k1-1'] },
          ),
          M(
            'With the store as key, a whole store stays together: all of store-1 lands in P2, and one busy store can overload its partition, a hot spot.',
            'Con la tienda como clave, una tienda entera queda junta: todo store-1 cae en P2, y una tienda con mucho movimiento puede sobrecargar su partición, un punto caliente.',
            { go: ['store-1', 'hash', [290.5, 366.5]], add: [['rec', 261, 345, 'store-1', '1', 'orange'], ['text', 540, 372, B('hot spot', 'punto caliente'), 13, 'red']], mark: ['k2-0'] },
          ),
          M(
            'With no key, the producer sticks to one partition until it has sent about batch.size bytes, then moves to another: the load spreads, but nothing keeps an order.',
            'Sin clave, el productor se queda en una partición hasta mandar unos batch.size bytes, y después pasa a otra: la carga se reparte, pero nada mantiene un orden.',
            { go: [B('no key', 'sin clave'), 'hash', [497.5, 206.5]] },
          ),
          M(
            'And when none of that fits, partitioner.class sets a rule of your own.',
            'Y cuando nada de eso sirve, partitioner.class define una regla propia.',
            { mark: ['hash'], at: 'hash' },
          ),
        ],
        B('Choose the smallest entity whose events need ordering.', 'Elegí la entidad más chica cuyos eventos necesiten orden.'),
      ),
      F(
        B('Adding lanes can move keys', 'Agregar carriles puede mover claves'),
        [
          M(
            'With 3 partitions, order-1 goes to P1.',
            'Con 3 particiones, order-1 va a P1.',
            { go: ['order-1', 'hash', [428.5, 274.5]], add: [['rec', 399, 253, 'order-1', '3', 'orange']], mark: ['k1-0', 'k1-1'] },
          ),
          M(
            'Add a fourth partition and the modulo changes: Murmur2 modulo 4 now sends order-1 to P2.',
            'Agregá una cuarta partición y cambia el módulo: Murmur2 módulo 4 ahora manda order-1 a P2.',
            { go: ['order-1', 'hash', [290.5, 342.5]], add: [['rec', 261, 321, 'order-1', '1', 'orange']], mark: ['lane3', 'hash'] },
          ),
          M(
            'The records already written stay where they were: the history of order-1 is now split between P1 and P2, and nothing keeps their order across both. Changing it safely can take a new topic and a planned cutover.',
            'Los mensajes ya escritos quedan donde estaban: la historia de order-1 ahora está partida entre P1 y P2, y nada mantiene su orden entre las dos. Cambiarlo sin riesgo puede llevar un tópico nuevo y un pasaje planificado.',
            { mark: ['k1-0', 'k1-1'], at: [360, 300] },
          ),
        ],
        B('If you add partitions, the records that were already there do not move.', 'Si agregás particiones, los mensajes que ya estaban no se mueven.'),
      ),
    ],
    B('Type a key and change the partition count. This uses the Java producer’s real Murmur2 calculation.', 'Escribí una clave y cambiá la cantidad de particiones. Se usa el cálculo Murmur2 real del productor Java.'),
    [
      Q(
        B('You add partitions. What happens to existing records?', 'Agregás particiones. ¿Qué pasa con los mensajes existentes?'),
        [B('They stay in their original partitions, with their offsets', 'Quedan en sus particiones originales, con sus offsets'), B('They are rehashed and moved to the partitions their keys now map to', 'Se recalcula su hash y se mueven a las particiones que ahora les tocan'), B('They lose their offsets and are numbered again', 'Pierden sus offsets y se numeran de nuevo')],
        0,
        B('Only subsequent partition choices use the new count. Old data does not move to preserve key ordering for you.', 'Solo las nuevas decisiones de particionado usan la cantidad nueva. Kafka no mueve los datos viejos para conservarte el orden por clave.'),
        [null, B('Kafka never moves records between partitions. Only new records follow the new mapping.', 'Kafka nunca mueve mensajes entre particiones. Solo los mensajes nuevos siguen el reparto nuevo.'), B('An offset is fixed when a record is appended and never changes. Adding partitions does not touch the existing logs.', 'Un offset queda fijo cuando se agrega el mensaje y no cambia nunca. Agregar particiones no toca los logs existentes.')],
      ),
      Q(
        B('Two records with the same key, the same partition count and the same partitioner. Where do they go?', 'Dos mensajes con la misma clave, la misma cantidad de particiones y el mismo partitioner. ¿A dónde van?'),
        [B('To the same partition', 'A la misma partición'), B('To consecutive partitions, round-robin', 'A particiones consecutivas, round-robin'), B('To whichever partition has fewer records', 'A la partición que tenga menos mensajes')],
        0,
        B('Same key bytes, same count, same hash, same modulo. The partitioner does not look at load.', 'Mismos bytes de clave, misma cantidad, mismo hash, mismo módulo. El partitioner no mira la carga.'),
        [null, B('Round robin is for records without a key. With a key, the partitioner hashes it, and the same input gives the same output.', 'El round robin es para mensajes sin clave. Con clave, el partitioner le aplica un hash, y la misma entrada da la misma salida.'), B('For keyed records, the default partitioner never checks partition sizes. It only hashes the key.', 'Para mensajes con clave, el partitioner por defecto nunca mira el tamaño de las particiones. Solo calcula el hash de la clave.')],
      ),
      Q(
        B('You want all the events of one order to stay ordered, and you also want to spread load. Which key?', 'Querés que todos los eventos de un pedido mantengan su orden, y también repartir la carga. ¿Qué clave?'),
        [B('The store ID: it groups more events of one place under a single key', 'El ID del local: agrupa más eventos de un mismo lugar bajo una clave'), B('A null key: the client spreads those records best of all', 'Una clave nula: el cliente reparte mejor esos mensajes'), B('The order ID: the smallest entity whose events need ordering', 'El ID del pedido: la entidad más chica cuyos eventos necesitan orden')],
        2,
        B('A larger entity concentrates load on one partition; a null key gives up ordering altogether.', 'Una entidad más grande concentra la carga en una partición; una clave nula renuncia al orden.'),
        [B('A busy store would pile all its events into one partition. A wider key than needed concentrates load.', 'Una tienda con mucho movimiento amontonaría todos sus eventos en una partición. Una clave más amplia de lo necesario concentra la carga.'), B('A null key spreads load, but the events of one order could land in different partitions and lose their order.', 'Una clave nula reparte la carga, pero los eventos de un pedido podrían caer en particiones distintas y perder su orden.'), null],
      ),
    ],
    [
      prep(5),
      S(
        B('Observe key routing', 'Observá el ruteo por clave'),
        B('Write three orders. The default Java partitioner routes repeated order keys.', 'Escribí tres pedidos. El partitioner Java por defecto distribuye claves de pedido repetidas.'),
        run('seed 5') + '\n' + run('read 5'),
        T(
          'The two order-1 records go to the same partition, and order-2 to another; read lists them partition by partition, and RECORDS 3.',
          'Los dos mensajes order-1 van a la misma partición, y order-2 a otra; read los lista partición por partición, y RECORDS 3.',
        ),
        V(
          'lab5: P1 holds the two order-1 records and P0 the order-2 record; P2 stays empty.',
          'lab5: P1 tiene los dos mensajes order-1 y P0 el mensaje order-2; P2 queda vacía.',
        ),
      ),
      S(
        B('Add a partition', 'Agregá una partición'),
        B('Increase this lesson topic from three to four partitions.', 'Aumentá de tres a cuatro las particiones del tópico de esta lección.'),
        run('expand 5 4'),
        T(
          'EXPANDED: the topic now has 4 partitions.',
          'EXPANDED: el tópico ahora tiene 4 particiones.',
        ),
        V(
          'lab5 now has four partitions: the new P3 is empty, and the feed says that lab5 went from 3 to 4 partitions.',
          'lab5 ahora tiene cuatro particiones: la nueva P3 está vacía, y el registro dice que lab5 pasó de 3 a 4 particiones.',
        ),
      ),
      S(
        B('Send the same keys again', 'Mandá las mismas claves otra vez'),
        B('Write the same three orders again. Compare new and earlier records; some keys may move.', 'Escribí otra vez los mismos tres pedidos. Compará los mensajes nuevos con los anteriores; algunas claves pueden cambiar de partición.'),
        run('seed 5') + '\n' + run('read 5'),
        B('Earlier records remain where they were. The partitioner has not migrated them.', 'Los mensajes anteriores siguen donde estaban. El partitioner no los migró.'),
        V(
          'With four partitions the same keys go elsewhere: the new order-1 records land in P2 and order-2 in P3, while the old ones stay in P1 and P0.',
          'Con cuatro particiones las mismas claves van a otro lado: los nuevos order-1 caen en P2 y order-2 en P3, mientras los viejos quedan en P1 y P0.',
        ),
      ),
    ],
    'producer',
  );

  // 06 The producer’s waiting room
  add(
    'producer',
    B('The producer’s waiting room', 'La sala de espera del productor'),
    B('Batching, compression, acknowledgments and timeouts.', 'Batches, compresión, confirmaciones y tiempos de espera.'),
    'producer-inside',
    [
      F(
        B('Collect a batch', 'Armá un batch'),
        [
          M(
            'The kitchen app calls send() with an order. The record goes into the buffer of the producer, in the batch of its partition, and send() returns at once.',
            'La app de la cocina llama a send() con un pedido. El mensaje entra al buffer del productor, en el batch de su partición, y send() vuelve enseguida.',
            { go: ['E3', 'send', [329, 167]], add: [['card', 309, 152, 40, 30, 'E3', '', 'orange']] },
          ),
          M(
            'The buffer has a limit, buffer.memory: when it is full, send() blocks for up to max.block.ms and then fails with a TimeoutException.',
            'El buffer tiene un límite, buffer.memory: cuando se llena, send() se bloquea hasta max.block.ms y después falla con una TimeoutException.',
            { mark: ['batch', 'batch1', 'send'], at: 'batch' },
          ),
          M(
            'The batch of a partition grows until it reaches batch.size or linger.ms passes. Then the I/O thread sends it to the leader in one request.',
            'El batch de una partición crece hasta llegar a batch.size o hasta que pasa linger.ms. Ahí el hilo de E/S lo manda al líder en un solo pedido.',
            { go: [B('batch', 'batch'), 'batch', 'broker'] },
          ),
          M(
            'Until the broker answers, the record is only on its way: a send() that returned is not an acknowledgment.',
            'Hasta que el broker responde, el mensaje solo está en camino: un send() que volvió no es una confirmación.',
            { mark: ['broker'], at: 'broker' },
          ),
        ],
        B('When send() returns, the record has not necessarily arrived.', 'Que send() vuelva no quiere decir que el mensaje haya llegado.'),
      ),
      F(
        B('Compress the whole batch', 'Comprimí el batch entero'),
        [
          M(
            'Before sending, the producer compresses the whole batch with compression.type: none, gzip, snappy, lz4 or zstd.',
            'Antes de enviar, el productor comprime el batch entero con compression.type: none, gzip, snappy, lz4 o zstd.',
            { mark: ['batch'], at: 'batch' },
          ),
          M(
            'The broker stores the batch compressed, as it came, and the consumer decompresses it when it reads.',
            'El broker guarda el batch comprimido, tal como llegó, y el consumidor lo descomprime al leer.',
            { go: [B('compressed', 'comprimido'), 'batch', 'broker'] },
          ),
          M(
            'A fuller batch, with a higher batch.size and linger.ms, compresses better, but waiting to fill it adds latency. Move the slider: fewer requests, longer waits. Measure with your own events and a latency target.',
            'Un batch más lleno, con batch.size y linger.ms más altos, comprime mejor, pero esperar a llenarlo suma latencia. Mové el control: menos pedidos, más espera. Medí con tus eventos y una meta de latencia.',
            { mark: ['batch', 'batch1'], at: [380, 410] },
          ),
          M(
            'To have numbers from your own cluster there is kafka-producer-perf-test.sh. It sends as many records as you say, of the size you say, and tells how many go per second and with what latency. Change one option at a time.',
            'Para tener números de tu propio clúster está kafka-producer-perf-test.sh. Manda tantos mensajes como le digas, del tamaño que le digas, y dice cuántos salen por segundo y con qué latencia. Cambiá una opción por vez.',
            { mark: ['broker'], at: 'broker' },
          ),
        ],
        B('Sending more per second is not enough: look also at how long each record waits.', 'Mandar más por segundo no alcanza: fijate también cuánto espera cada mensaje.'),
      ),
      F(
        B('Handle success and failure', 'Atendé tanto el éxito como el error'),
        [
          M(
            'The broker answers. With acks=all it does so once the in-sync replicas have the batch.',
            'El broker responde. Con acks=all lo hace cuando las réplicas in-sync tienen el batch.',
            { go: ['ack', 'broker', 'send', 'green'] },
          ),
          M(
            'Your code learns the answer of the broker through the Future or a callback: stored, or an exception.',
            'Tu código conoce el resultado por el Future o por un callback: éxito, o una excepción.',
            { mark: ['send'], at: 'send' },
          ),
          M(
            'delivery.timeout.ms bounds the whole attempt. A timeout can leave the outcome unknown: the write may have reached Kafka anyway.',
            'delivery.timeout.ms acota todo el intento. Un timeout puede dejar el resultado sin saber: la escritura puede haber llegado igual a Kafka.',
            { go: ['timeout', 'broker', 'send', 'red'], add: [['cross', 529, 168]] },
          ),
          M(
            'So sending again can write the record twice: a retry needs a plan for duplicates.',
            'Así que volver a enviar puede escribir el mensaje dos veces: un reintento necesita un plan para los duplicados.',
            { go: ['E3', 'send', [375, 167], 'red'], add: [['card', 309, 152, 40, 30, 'E3', '', 'orange'], ['card', 355, 152, 40, 30, 'E3', '', 'red']] },
          ),
        ],
        B('If you send again, the record may end up there twice: decide beforehand what to do with the repeat.', 'Si volvés a enviar, el mensaje puede quedar dos veces: decidí antes qué hacer con el repetido.'),
      ),
    ],
    B('Adjust the batch size and watch requests versus records. This is a model, not a benchmark.', 'Ajustá el tamaño del batch y compará pedidos de red con mensajes. Es un modelo, no un benchmark.'),
    [
      Q(
        B('send() returned without an immediate error. What does that guarantee?', '¿Qué garantiza que send() devuelva sin error inmediato?'),
        [B('That the record is already replicated to every in-sync replica', 'Que el mensaje ya está replicado en todas las réplicas in-sync'), B('That the consumer has already received and processed it', 'Que el consumidor ya lo recibió y lo procesó'), B('Only that the asynchronous send was accepted; inspect completion', 'Solo que se aceptó el envío asíncrono; hay que mirar su finalización')],
        2,
        B('The returned future or callback carries the broker result. Buffering is not durable delivery.', 'El future o callback trae el resultado del broker. Estar en un buffer no es entrega durable.'),
        [B('send() returns before the batch even leaves the client. Replication is reported later, on completion.', 'send() vuelve antes de que el batch salga del cliente. La replicación se informa después, al completarse.'), B('The producer never hears from consumers. Even a successful acknowledgment speaks only about the brokers.', 'El productor nunca recibe noticias de los consumidores. Incluso una confirmación exitosa habla solo de los brokers.'), null],
      ),
      Q(
        B('Which two settings decide how full a batch gets before it is sent?', '¿Qué dos configuraciones deciden cuánto se llena un batch antes del envío?'),
        [B('batch.size and linger.ms', 'batch.size y linger.ms'), B('acks and retries', 'acks y retries'), B('max.poll.records and fetch.min.bytes', 'max.poll.records y fetch.min.bytes')],
        0,
        B('batch.size bounds the bytes per batch; linger.ms is how long the producer waits for more records. The other pairs belong to acknowledgment and to the consumer.', 'batch.size acota los bytes por batch; linger.ms es cuánto espera el productor a que lleguen más mensajes. Los otros pares son de la confirmación y del consumidor.'),
        [null, B('Those decide when a write counts and how a failure is retried, not how full a batch gets before it is sent.', 'Esas deciden cuándo cuenta una escritura y cómo se reintenta un fallo, no cuánto se llena un batch antes de enviarlo.'), B('Those are consumer settings: they shape reading, not the batches a producer sends.', 'Esas son configuraciones del consumidor: dan forma a la lectura, no a los batches que envía un productor.')],
      ),
      Q(
        B('A send fails after delivery.timeout.ms. What do you know about that record?', 'Un envío falla después de delivery.timeout.ms. ¿Qué sabés de ese mensaje?'),
        [B('It was certainly not written, so retrying it is always safe', 'Seguro no se escribió, así que reintentarlo siempre es seguro'), B('It was written exactly once, so a retry would duplicate it', 'Se escribió exactamente una vez, así que un reintento lo duplicaría'), B('The outcome is uncertain: it may or may not have reached Kafka', 'El resultado es incierto: pudo haber llegado a Kafka o no')],
        2,
        B('A timeout is the absence of an answer, not a negative answer. The retry strategy has to live with duplicates.', 'Un timeout es la ausencia de respuesta, no una respuesta negativa. La estrategia de reintento tiene que convivir con duplicados.'),
        [B('The timeout can expire after the broker wrote the record and before the answer arrived. A retry may duplicate it.', 'El timeout puede vencer después de que el broker escribió el mensaje y antes de que llegara la respuesta. Un reintento puede duplicarlo.'), B('A failure says nothing certain about the write. The record may be in the log, or not at all.', 'Un fallo no dice nada seguro de la escritura. El mensaje puede estar en el log, o no estar.'), null],
      ),
    ],
    [
      prep(6),
      S(
        B('Measure small batches', 'Medí batches chicos'),
        B('Send 2,000 synthetic records with linger 0 and small batches.', 'Mandá 2.000 mensajes sintéticos con linger 0 y batches chicos.'),
        run('benchmark 6 0 1024'),
        T(
          'ACKNOWLEDGED 2000 with the elapsed milliseconds, then metrics of the producer: a small batch-size-avg and a few records per request. Save the result.',
          'ACKNOWLEDGED 2000 con los milisegundos que tardó, y después métricas del productor: un batch-size-avg chico y pocos mensajes por pedido. Guardá el resultado.',
        ),
        V(
          'lab6 receives 2000 records in its only partition; the viewer keeps the last fifty.',
          'lab6 recibe 2000 mensajes en su única partición; el visor muestra los últimos cincuenta.',
        ),
      ),
      S(
        B('Allow batching', 'Permití armar batches'),
        B('Send the same workload with a short linger and larger batch size.', 'Mandá la misma carga con una espera corta y batches más grandes.'),
        run('benchmark 6 20 65536'),
        B('Compare batch-size-avg and records-per-request-avg. Results depend on your machine.', 'Compará batch-size-avg y records-per-request-avg. Los resultados dependen de tu máquina.'),
        V(
          'Another 2000 records: P0 of lab6 now ends at offset 4000.',
          'Otros 2000 mensajes: la P0 de lab6 ahora termina en el offset 4000.',
        ),
      ),
      S(
        B('Account for all records', 'Contá todos los mensajes'),
        B('Inspect end offsets after both runs. A benchmark that loses records is misleading.', 'Inspeccioná los offsets finales tras las dos corridas. Un benchmark que pierde mensajes engaña.'),
        run('offsets 6'),
        T(
          'P0 beginning=0 end=4000: all 4000 records of the two runs, on the freshly prepared topic.',
          'P0 beginning=0 end=4000: los 4000 mensajes de las dos corridas, en el tópico recién preparado.',
        ),
        V(
          'lab6 shows P0 from 0 to 4000, the same numbers that offsets printed.',
          'lab6 muestra P0 de 0 a 4000, los mismos números que imprimió offsets.',
        ),
      ),
    ],
    'producer',
  );

  // 07 The producer in Java
  add(
    'producer-java',
    B('The producer in Java', 'El productor en Java'),
    B('One record, one send, three ways to learn what the broker answered.', 'Un mensaje, un envío y tres formas de saber qué contestó el broker.'),
    'java-producer',
    [
      F(
        B('Configure once, share it', 'Configuralo una vez y compartilo'),
        [
          M(
            'The application creates one KafkaProducer. Three settings are required: bootstrap.servers, key.serializer and value.serializer. They have no default, and without one of them it fails with a ConfigException. The rest has one, such as acks=all.',
            'La aplicación crea un KafkaProducer. Hay tres configuraciones obligatorias: bootstrap.servers, key.serializer y value.serializer. No tienen valor por defecto, y si falta una falla con una ConfigException. Las demás tienen uno, como acks=all.',
            { mark: ['producer'], at: 'producer' },
          ),
          M(
            'Each send takes a ProducerRecord: topic and value, and if you want, key, partition, timestamp and headers.',
            'Cada envío lleva un ProducerRecord: tópico y valor, y si querés, clave, partición, timestamp y headers.',
            { go: ['order-42', 'record', 'producer'] },
          ),
          M(
            'The producer is thread safe, and the consumer is not: every thread of the application shares that one instance, which is usually faster than several producers.',
            'El productor es seguro entre hilos, y el consumidor no: todos los hilos de la aplicación comparten esa única instancia, que suele ser más rápido que varios productores.',
            { go: [B('thread 2', 'hilo 2'), 'thread2', 'producer'], mark: ['thread1', 'thread2'] },
          ),
        ],
        B('One producer per application, not one per record.', 'Un productor por aplicación, no uno por mensaje.'),
      ),
      F(
        B('Three ways to send', 'Tres formas de enviar'),
        [
          M(
            'send() puts the record in the buffer and returns a Future at once. Code that ignores it never learns of a failure. If it knows nothing of the topic, for example because it does not exist, send() waits first: up to max.block.ms, 60 seconds by default, and then a TimeoutException.',
            'send() deja el mensaje en el buffer y devuelve un Future enseguida. El código que lo ignora nunca se entera de una falla. Si no sabe nada del tópico, por ejemplo porque no existe, send() espera antes: hasta max.block.ms, 60 segundos por defecto, y después una TimeoutException.',
            { go: ['order-42', 'producer', 'buffer'], mark: ['future'] },
          ),
          M(
            'Call get() on that Future and the thread waits, blocked, until the broker answers: a synchronous send.',
            'Llamá a get() sobre ese Future y el hilo espera, bloqueado, hasta que el broker responde: un envío sincrónico.',
            { go: ['get()', 'thread1', 'future', 'blue'], mark: ['thread1'] },
          ),
          M(
            'Pass a callback instead and the answer arrives later, on the I/O thread of the producer: keep it short, or it delays every other send.',
            'Si en cambio pasás un callback, la respuesta llega después, en el hilo de E/S del productor: que sea corto, o demora todos los otros envíos.',
            { go: ['callback', 'broker', 'callback', 'green'] },
          ),
        ],
        B('Send and carry on; wait for the answer only when you need it to continue.', 'Enviá y seguí; esperá la respuesta solo cuando la necesites para continuar.'),
      ),
      F(
        B('Read the answer, then close', 'Leé la respuesta y después cerrá'),
        [
          M(
            'On success the answer is a RecordMetadata: the topic, partition and offset of the record.',
            'Si sale bien, la respuesta es un RecordMetadata: el tópico, la partición y el offset del mensaje.',
            { go: ['P0 · offset 7', 'broker', 'meta', 'green'] },
          ),
          M(
            'On failure it is an exception, for the Future or the callback to handle. If the brokers do not answer within delivery.timeout.ms, 2 minutes by default, it is a TimeoutException.',
            'Si falla, es una excepción, que tienen que manejar el Future o el callback. Si los brokers no contestan dentro de delivery.timeout.ms, 2 minutos por defecto, es una TimeoutException.',
            { go: [B('exception', 'excepción'), 'broker', 'callback', 'red'] },
          ),
          M(
            'flush() waits until every buffered record has its answer. close() waits too, and frees the buffer and the I/O thread: without it, records still in the buffer can be lost.',
            'flush() espera hasta que cada mensaje del buffer tenga su respuesta. close() también espera, y libera el buffer y el hilo de E/S: sin él, se pueden perder mensajes que seguían en el buffer.',
            { mark: ['buffer'], at: 'buffer' },
          ),
        ],
        B('A send ends when the answer of the broker arrives, not when send() returns.', 'Un envío termina cuando llega la respuesta del broker, no cuando send() vuelve.'),
      ),
      F(
        B('Before the record leaves', 'Antes de que salga el mensaje'),
        [
          M(
            'send() does several things before the record leaves. First come the interceptors, the classes in interceptor.classes that implement ProducerInterceptor: each one gets the record, and can return it with one more header. That way forty services add a header and nobody touches the code that sends.',
            'send() hace varias cosas antes de que salga el mensaje. Primero van los interceptors, las clases de interceptor.classes que implementan ProducerInterceptor: cada uno recibe el mensaje, y lo puede devolver con un header más. Así cuarenta servicios suman un header y nadie toca el código que envía.',
            { go: [B('record', 'mensaje'), [74, 214], [198, 214]], mark: ['bsend', 'iaudit', 'itracing', 'nint'], at: 'nint' },
          ),
          M(
            'They run in the order of the list. With Audit,Tracing, Audit writes the headers in a log before Tracing adds its own: the new one never shows there.',
            'Corren en el orden de la lista. Con Audit,Tracing, Audit anota los headers en un log antes de que Tracing agregue el suyo: el nuevo no aparece nunca ahí.',
            { go: [B('record', 'mensaje'), [198, 214], [321, 214]], mark: ['iaudit', 'itracing'], at: 'itracing' },
          ),
          M(
            'Then the key and the value turn into bytes, and the partitioner chooses the partition. If the ProducerRecord already names one, nobody asks the partitioner: the key is stored with the record, and decides nothing.',
            'Después la clave y el valor pasan a bytes, y el partitioner elige la partición. Si el ProducerRecord ya nombra una, nadie le pregunta al partitioner: la clave se guarda con el mensaje, y no decide nada.',
            { go: [B('record', 'mensaje'), [321, 214], [568, 214]], mark: ['iser', 'ipart', 'npart'], at: 'npart' },
          ),
        ],
        B('What every record needs goes in an interceptor; a partition that you name wins over the key.', 'Lo que necesitan todos los mensajes va en un interceptor; una partición que nombrás vos le gana a la clave.'),
      ),
    ],
    B('Select each piece: the shared KafkaProducer, the ProducerRecord, the Future, the callback and the RecordMetadata, and say what each one is for.', 'Seleccioná cada pieza: el KafkaProducer compartido, el ProducerRecord, el Future, el callback y el RecordMetadata, y decí para qué sirve cada una.'),
    [
      Q(
        B('Your code calls send() and ignores the Future it returns. The broker rejects the record. What does your code see?', 'Tu código llama a send() e ignora el Future que devuelve. El broker rechaza el mensaje. ¿Qué ve tu código?'),
        [B('Nothing: the failure is only in the Future and the callback', 'Nada: la falla solo está en el Future y en el callback'), B('An exception thrown at once by that same call to send() in your code', 'Una excepción lanzada enseguida por esa misma llamada a send() en tu código'), B('The producer closes itself and the next send() fails', 'El productor se cierra solo y el próximo send() falla')],
        0,
        B('send() returned before the broker answered. The result travels in the Future and the callback; ignore both and a failed record goes unnoticed.', 'send() volvió antes de que el broker respondiera. El resultado viaja en el Future y en el callback; si ignorás los dos, un mensaje fallido pasa inadvertido.'),
        [null, B('send() is asynchronous: the broker answers after the call has returned. Its errors cannot be thrown from that call.', 'send() es asíncrono: el broker contesta después de que la llamada volvió. Sus errores no pueden lanzarse desde esa llamada.'), B('A rejected record fails that send only. The producer keeps running and keeps sending.', 'Un mensaje rechazado hace fallar solo ese envío. El productor sigue andando y sigue enviando.')],
      ),
      Q(
        B('Where does a send callback run?', '¿Dónde corre el callback de un envío?'),
        [B('On the thread that called send()', 'En el hilo que llamó a send()'), B('On a broker, before it acknowledges', 'En un broker, antes de confirmar'), B('On the producer’s I/O thread', 'En el hilo de I/O del productor')],
        2,
        B('The I/O thread runs the callbacks. A slow callback delays the sending of the other records.', 'El hilo de I/O corre los callbacks. Un callback lento demora el envío de los demás mensajes.'),
        [B('That thread has long moved on when the answer arrives. The callback runs where responses are handled.', 'Ese hilo ya siguió de largo cuando llega la respuesta. El callback corre donde se procesan las respuestas.'), B('A callback is code of your application; brokers never run client code.', 'Un callback es código de tu aplicación; los brokers nunca corren código de los clientes.'), null],
      ),
      Q(
        B('Four threads need to produce. How many KafkaProducer instances?', 'Cuatro hilos necesitan producir. ¿Cuántas instancias de KafkaProducer?'),
        [B('Four: one per thread, since it is not thread safe', 'Cuatro: una por hilo, porque no es thread safe'), B('Eight: one per thread and per partition', 'Ocho: una por hilo y por partición'), B('One, shared: the producer is thread safe', 'Una, compartida: el productor es thread safe')],
        2,
        B('Sharing one instance across threads is generally faster than having several.', 'Compartir una instancia entre hilos suele ser más rápido que tener varias.'),
        [B('That rule belongs to the consumer, not to the producer. Check what the documentation says about sharing a KafkaProducer.', 'Esa regla es del consumidor, no del productor. Fijate qué dice la documentación sobre compartir un KafkaProducer.'), B('One producer already writes to every partition of every topic. Partitions never call for extra producers.', 'Un productor ya escribe en todas las particiones de todos los tópicos. Las particiones nunca piden productores extra.'), null],
      ),
    ],
    [
      prep(7),
      S(
        B('Send three ways', 'Enviá de tres formas'),
        B('send-modes sends three records: one ignoring the result, one waiting on get() and one with a callback. Its code is sendModes() in src/main/java/course/Producing.java.', 'send-modes manda tres mensajes: uno ignorando el resultado, uno esperando con get() y uno con callback. El código es sendModes() en src/main/java/course/Producing.java.'),
        run('send-modes 7'),
        B('SYNC names thread main. ASYNC names kafka-producer-network-thread: the callback ran on the I/O thread, after RETURNED.', 'SYNC nombra el hilo main. ASYNC nombra kafka-producer-network-thread: el callback corrió en el hilo de I/O, después de RETURNED.'),
        V(
          'lab7 receives three records: order-2 and order-3 in P0, and in P1 order-1, the fire-and-forget send, which arrived too.',
          'lab7 recibe tres mensajes: order-2 y order-3 en P0, y en P1 order-1, el envío sin esperar, que también llegó.',
        ),
      ),
      S(
        B('Count what arrived', 'Contá lo que llegó'),
        B('Read the topic. The record whose result was ignored is there too; the program just never checked.', 'Leé el tópico. El mensaje cuyo resultado se ignoró también está; el programa nunca lo comprobó.'),
        run('read 7'),
        B('RECORDS 3, order-1 included.', 'RECORDS 3, con order-1 incluido.'),
        V(
          'Nothing changes: the same three records, order-1 in P1.',
          'No cambia nada: los mismos tres mensajes, order-1 en P1.',
        ),
      ),
      S(
        B('Send many, wait once', 'Enviá muchos y esperá una vez'),
        B('benchmark calls send() 2,000 times without waiting, keeps every Future and then waits for all of them: asynchronous sends with every result checked.', 'benchmark llama a send() 2.000 veces sin esperar, guarda cada Future y después los espera a todos: envíos asincrónicos con todos los resultados comprobados.'),
        run('benchmark 7 20 65536'),
        B('ACKNOWLEDGED 2000 and record-error-total=0.0.', 'ACKNOWLEDGED 2000 y record-error-total=0.0.'),
        V(
          'lab7 receives 2000 more records, spread over P0, P1 and P2 by their keys; the viewer keeps the last fifty of each partition.',
          'lab7 recibe 2000 mensajes más, repartidos entre P0, P1 y P2 según sus claves; el visor muestra los últimos cincuenta de cada partición.',
        ),
      ),
    ],
    'producerApi',
  );

  // 08 One stream, independent teams
  add(
    'consumer-groups',
    B('One stream, independent teams', 'Un flujo, equipos independientes'),
    B('Share the work within a group. Share the history across groups.', 'Repartí trabajo dentro del grupo. Compartí historia entre grupos.'),
    'consumer-groups',
    [
      F(
        B('Give an application a group ID', 'Dale un ID de grupo a la aplicación'),
        [
          M(
            'The kitchen runs two consumers with the same group.id, kitchen: together they are one subscriber of orders.',
            'La cocina corre dos consumidores con el mismo group.id, kitchen: juntos son un solo suscriptor de orders.',
            { mark: ['member0', 'member1'], at: 'member1' },
          ),
          M(
            'Inside the group each partition has one owner at a time: P0 goes to consumer 1.',
            'Adentro del grupo cada partición tiene un solo dueño a la vez: P0 va al consumidor 1.',
            { go: ['P0', 'lane0', 'member0', 'blue'] },
          ),
          M(
            'A member can own several partitions: consumer 1 also takes P2, and consumer 2 takes P1. No partition has two owners in the group.',
            'Un miembro puede tener varias particiones: el consumidor 1 también toma P2, y el consumidor 2 toma P1. Ninguna partición tiene dos dueños en el grupo.',
            { go: ['P2', 'lane2', 'member0', 'blue'], mark: ['lane1', 'member1'] },
          ),
        ],
        B('For Kafka, the one that subscribes is the whole group, not each consumer.', 'Para Kafka, el que se suscribe es el grupo entero, no cada consumidor.'),
      ),
      F(
        B('Parallelism has a ceiling', 'El paralelismo tiene un techo'),
        [
          M(
            'Three partitions keep at most three members busy: a third consumer of kitchen takes P2.',
            'Tres particiones mantienen ocupados como mucho a tres miembros: un tercer consumidor de kitchen toma P2.',
            { go: ['P2', 'lane2', 'member2', 'blue'] },
          ),
          M(
            'A fourth member joins and waits with nothing to read: there is no partition left for it.',
            'Entra un cuarto miembro y espera sin nada para leer: no queda ninguna partición para él.',
            { mark: ['member3'], at: 'member3' },
          ),
          M(
            'What a member does after poll(), with threads of its own, is another matter: there, order and commits need careful design.',
            'Lo que un miembro hace después de poll(), con hilos propios, es otro tema: ahí el orden y los commits necesitan un diseño cuidadoso.',
            { mark: ['member0'], at: 'member0' },
          ),
        ],
        B('With more consumers than partitions, the extra ones have nothing to read.', 'Con más consumidores que particiones, los que sobran no tienen nada para leer.'),
      ),
      F(
        B('Let another team join', 'Sumá otro equipo'),
        [
          M(
            'Billing reads the same orders with another group.id: billing.',
            'La caja lee los mismos pedidos con otro group.id: billing.',
            { go: [B('billing', 'caja'), 'lane0', 'billing', 'purple'], mark: ['billing'] },
          ),
          M(
            'Each group gets an assignment of its own and keeps its own bookmark in each partition: billing reads every retained order, at its own pace.',
            'Cada grupo recibe su propia asignación y guarda su propio señalador en cada partición: la caja lee todos los pedidos retenidos, a su ritmo.',
            { go: [B('billing', 'caja'), 'lane2', 'billing', 'purple'] },
          ),
          M(
            'Neither group takes events away from the other: kitchen keeps reading its partitions as before.',
            'Ningún grupo le saca eventos al otro: kitchen sigue leyendo sus particiones como antes.',
            { go: [B('kitchen', 'cocina'), 'lane1', 'member1', 'purple'] },
          ),
        ],
        B('Same group: divide work. Different groups: independent reads.', 'Mismo grupo: reparten trabajo. Grupos distintos: lecturas independientes.'),
      ),
    ],
    B('Add consumers to a three-partition topic. Watch when a member becomes idle.', 'Agregá consumidores a un tópico de tres particiones. Fijate cuándo queda uno sin trabajo.'),
    [
      Q(
        B('Five consumers in one group read three partitions. How many can have assignments?', 'Cinco consumidores de un grupo leen tres particiones. ¿Cuántos pueden tener asignaciones?'),
        [B('All five read every record', 'Los cinco leen todos los mensajes'), B('At most three', 'Como máximo tres'), B('Exactly one', 'Exactamente uno')],
        1,
        B('Ordinary consumer groups assign whole partitions. The extra members remain idle until the assignment changes.', 'Los grupos comunes asignan particiones enteras. Los miembros extra quedan libres hasta que cambie la asignación.'),
        [B('Within one group, records are shared out, not copied to each member.', 'Dentro de un grupo, los mensajes se reparten, no se copian a cada miembro.'), null, B('A group spreads its partitions among its members; one member alone would waste the others.', 'Un grupo reparte sus particiones entre sus miembros; un solo miembro desperdiciaría a los demás.')],
      ),
      Q(
        B('Kitchen and billing both need every order. How do they subscribe?', 'Cocina y caja necesitan todos los pedidos. ¿Cómo se suscriben?'),
        [B('Each with its own group.id, so each reads the whole retained history', 'Cada una con su propio group.id, así cada una lee toda la historia retenida'), B('Both with the same group.id, so they share the work of reading every order', 'Las dos con el mismo group.id, así comparten el trabajo de leer cada pedido'), B('One group, with two partitions assigned to each application', 'Un solo grupo, con dos particiones para cada aplicación')],
        0,
        B('Same group divides work; different groups read independently. Two applications that both need everything are two groups.', 'Mismo grupo reparte trabajo; grupos distintos leen por separado. Dos aplicaciones que necesitan todo son dos grupos.'),
        [null, B('Sharing a group splits the orders: each one would reach only one of the two applications.', 'Compartir un grupo divide los pedidos: cada uno llegaría a una sola de las dos aplicaciones.'), B('Inside one group a partition has one owner, so the two applications would see different orders.', 'Dentro de un grupo una partición tiene un solo dueño, así que las dos aplicaciones verían pedidos distintos.')],
      ),
      Q(
        B('Within one ordinary group, how many members can read the same partition at the same time?', 'Dentro de un grupo común, ¿cuántos miembros pueden leer la misma partición al mismo tiempo?'),
        [B('As many as the replication factor', 'Tantos como el replication factor'), B('Any number, taking turns', 'Cualquier cantidad, por turnos'), B('At most one', 'Como máximo uno')],
        2,
        B('Whole-partition assignment is what keeps per-partition order inside a group. Share groups change this rule, with other guarantees.', 'La asignación de particiones enteras es lo que conserva el orden por partición dentro del grupo. Los share groups cambian esta regla, con otras garantías.'),
        [B('Replicas are copies kept by brokers; they say nothing about how many consumers read.', 'Las réplicas son copias que guardan los brokers; no dicen nada de cuántos consumidores leen.'), B('A group does not rotate a partition among its members. The assignment keeps it with one member until the next rebalance.', 'Un grupo no rota una partición entre sus miembros. La asignación la deja en un miembro hasta el próximo rebalance.'), null],
      ),
    ],
    [
      prep(8),
      S(
        B('Populate the lanes', 'Cargá los carriles'),
        B('Write six orders, two on each of the three partitions.', 'Escribí seis pedidos, dos en cada una de las tres particiones.'),
        run('seed 8'),
        T(
          'Six ACK lines: offsets 0 and 1 in each of the partitions 0, 1 and 2.',
          'Seis líneas ACK: los offsets 0 y 1 en cada una de las particiones 0, 1 y 2.',
        ),
        V(
          'Two records in each partition of lab8.',
          'Dos mensajes en cada partición de lab8.',
        ),
      ),
      S(
        B('Start team A', 'Arrancá el equipo A'),
        B('This command does not end on its own: it is a member of the group kitchen that reads the records and keeps waiting for new ones until you press Ctrl+C. Keep this terminal running. Open a second terminal in the same labs folder and run the same command: the first one prints REVOKED and a new ASSIGNED, the second one its own ASSIGNED, and the three partitions end up split between the two members. Stop both with Ctrl+C when done: each member leaves the group before it closes.', 'Este comando no termina solo: es un miembro del grupo kitchen que lee los mensajes y se queda esperando los nuevos hasta que apretes Ctrl+C. Dejá esta terminal funcionando. Abrí otra en la misma carpeta labs y ejecutá el mismo comando: la primera imprime REVOKED y un ASSIGNED nuevo, la segunda su propio ASSIGNED, y las tres particiones quedan repartidas entre los dos miembros. Al terminar, detené ambas con Ctrl+C: cada miembro sale del grupo antes de cerrarse.'),
        run('watch 8 kitchen'),
        B('The two members divide the three partitions after a rebalance.', 'Los dos miembros se reparten las tres particiones después del rebalance.'),
        V(
          'The group kitchen appears. With one member it owns P0, P1 and P2; when the second terminal joins, the feed says that the partitions were shared out again among 2 consumers. kitchen saves its bookmark at 2 in each partition it read.',
          'Aparece el grupo kitchen. Con un miembro tiene P0, P1 y P2; cuando entra la segunda terminal, el registro dice que se volvieron a repartir las particiones entre 2 consumidores. kitchen guarda su señalador en 2 en cada partición que leyó.',
        ),
      ),
      S(
        B('Start an independent team', 'Arrancá un equipo independiente'),
        B('In a third terminal use a different group ID: billing reads the three partitions by itself and takes none from kitchen. It does not end on its own either; stop it with Ctrl+C after observing records.', 'En una tercera terminal usá otro ID de grupo: billing lee solo las tres particiones y no le saca ninguna a kitchen. Tampoco termina solo; detenelo con Ctrl+C después de ver los mensajes.'),
        run('watch 8 billing'),
        B('Billing reads every partition independently of kitchen.', 'Billing lee todas las particiones independientemente de kitchen.'),
        V(
          'The group billing appears beside kitchen, with its own assignment of P0, P1 and P2 and its own bookmarks, also at 2. Nothing of kitchen changes.',
          'Aparece el grupo billing al lado de kitchen, con su propia asignación de P0, P1 y P2 y sus propios señaladores, también en 2. Nada de kitchen cambia.',
        ),
      ),
    ],
    'consumer',
  );

  // 09 A bookmark, not a receipt
  add(
    'offsets',
    B('A bookmark, not a receipt', 'Un señalador, no un recibo'),
    B('Position, committed offset and lag are different measurements.', 'Posición, committed offset y lag son medidas distintas.'),
    'offset-lag',
    [
      F(
        B('Track the next record', 'Seguí el próximo mensaje'),
        [
          M(
            'The kitchen consumer calls poll() and gets E1, E2 and E3. Its position, kept in memory, moves to 3: the next offset it will fetch.',
            'El consumidor de la cocina llama a poll() y recibe E1, E2 y E3. Su posición, en memoria, pasa a 3: el próximo offset que va a pedir.',
            { go: [B('position', 'posición'), [71.5, 188], [278.5, 188], 'purple'] },
          ),
          M(
            'Then it commits: commitSync() saves offset 3 for its group and partition, in the internal topic __consumer_offsets.',
            'Después confirma: commitSync() guarda el offset 3 para su grupo y su partición, en el tópico interno __consumer_offsets.',
            { go: ['commit 3', [278.5, 242], 'offsets', 'green'] },
          ),
          M(
            'Commit 3 means resume at 3, not that E3 is done: after processing offset 2, a consumer commits 3, the next one. With several threads, commit up to the first one that is missing: with 50, 51 and 53 done, that is 52.',
            'Commit 3 significa seguí en 3, no que E3 está terminado: después de procesar el offset 2, un consumidor confirma 3, el siguiente. Con varios hilos, confirmá hasta el primero que falta: con 50, 51 y 53 terminados, es el 52.',
            { mark: ['r2', 'r3'], at: [278.5, 142.5] },
          ),
          M(
            'With enable.auto.commit=true, the default, nobody calls commit: poll() does it, every auto.commit.interval.ms, 5 seconds, with what the poll before it gave you. If you crash in the middle of a round, you read that round again.',
            'Con enable.auto.commit=true, el valor por defecto, nadie llama a commit: lo hace poll(), cada auto.commit.interval.ms, 5 segundos, con lo que te dio el poll anterior. Si te caés en medio de una vuelta, esa vuelta se lee otra vez.',
            { mark: ['offsets'], at: 'offsets' },
          ),
        ],
        B('You commit the next offset to read: if you finished 2, you commit 3.', 'Se confirma el próximo offset a leer: si terminaste el 2, confirmás 3.'),
      ),
      F(
        B('Measure distance', 'Medí la distancia'),
        [
          M(
            'Lag is the distance from the bookmark to the end of the log. Here the log ends at 6 and the group committed 3: its lag is 3.',
            'El lag es la distancia del señalador al final del log. Acá el log termina en 6 y el grupo confirmó 3: su lag es 3.',
            { go: ['lag 3', [278.5, 300], [485.5, 300], 'blue'] },
          ),
          M(
            'It counts offsets, not seconds: a lag of 3 can be a second of work or an hour, depending on how fast the group drains it. For the delay in time, compare the timestamp of each record with the moment when its work ends.',
            'Cuenta offsets, no segundos: un lag de 3 puede ser un segundo de trabajo o una hora, según qué tan rápido lo baje el grupo. Para la demora en tiempo, compará el timestamp de cada mensaje con el momento en que termina su trabajo.',
            { at: [650, 250] },
          ),
          M(
            'Nor is it always a count of records: compaction can remove a record, like E5, while its offset still counts. A low lag can coexist with wrong business results.',
            'Tampoco es siempre una cuenta de mensajes: la compaction puede borrar un mensaje, como E5, y su offset sigue contando. Un lag bajo puede convivir con resultados de negocio equivocados.',
            { add: [['gone', 318, 121, 59, 43]], at: [347.5, 142.5] },
          ),
        ],
        B('A low lag says you are up to date, not that the work is right.', 'Un lag bajo dice que estás al día, no que el trabajo esté bien.'),
      ),
      F(
        B('Reset with intention', 'Reiniciá la posición con intención'),
        [
          M(
            'A new group has no committed offset to resume from, so auto.offset.reset decides: earliest starts at the first retained record, latest at the end.',
            'Un grupo nuevo no tiene un committed offset desde donde seguir, así que decide auto.offset.reset: earliest empieza en el primer mensaje retenido, latest al final.',
            { go: [B('new group', 'grupo nuevo'), 'offsets', [71.5, 188], 'purple'] },
          ),
          M(
            'A group with a valid bookmark ignores that setting: every time it starts, it resumes at its committed offset.',
            'Un grupo con un señalador válido ignora esa configuración: cada vez que arranca, sigue en su committed offset.',
            { go: [B('restart', 'reinicio'), 'offsets', [278.5, 188], 'green'] },
          ),
          M(
            'To replay on purpose, stop the members of the group and reset its offsets with kafka-consumer-groups.sh, for example to the earliest.',
            'Para repasar a propósito, detené los miembros del grupo y reiniciá sus offsets con kafka-consumer-groups.sh, por ejemplo al más antiguo.',
            { go: ['reset', [278.5, 242], [71.5, 242], 'blue'] },
          ),
        ],
        B('earliest counts only for a group with no bookmark; one that has it carries on from there.', 'earliest vale solo para un grupo sin señalador; el que ya tiene uno sigue desde ahí.'),
      ),
      F(
        B('Go back to an hour', 'Volvé a una hora'),
        [
          M(
            'Four calls give four numbers. beginningOffsets() and endOffsets() belong to the log: where it begins, and where it ends today. position() is the next one that this consumer will read, and committed(), the one where its group would start again.',
            'Cuatro llamadas dan cuatro números. beginningOffsets() y endOffsets() son del log: dónde empieza, y dónde termina hoy. position() es el próximo que va a leer este consumidor, y committed(), aquel desde donde seguiría su grupo.',
            { mark: ['hours', 'four'], at: [347.5, 142] },
          ),
          M(
            'A bug spoiled everything since 14:00. To go back, stop the group and use kafka-consumer-groups.sh with --reset-offsets and --to-datetime. In your code, offsetsForTimes() gives the first offset from that hour on, and seek() goes there.',
            'Un error arruinó todo desde las 14:00. Para volver, detené el grupo y usá kafka-consumer-groups.sh con --reset-offsets y --to-datetime. En tu código, offsetsForTimes() da el primer offset desde esa hora, y seek() va ahí.',
            { go: ['14:00', [347.5, 98], [209.5, 98], 'blue'], mark: ['h2', 'ntool', 'ncode'], at: 'ncode' },
          ),
          M(
            'A bookmark also expires. When a group has had no members for 7 days, the value of offsets.retention.minutes, its offsets are deleted, even if the records are still in the topic.',
            'Un señalador también vence. Cuando un grupo lleva 7 días sin miembros, el valor de offsets.retention.minutes, sus offsets se borran, aunque los mensajes sigan en el tópico.',
            { mark: ['nlost'], at: 'nlost' },
          ),
          M(
            'Then auto.offset.reset decides. With none, poll() throws an exception and someone chooses. It suits you when starting in the wrong place costs more than stopping.',
            'Entonces decide auto.offset.reset. Con none, poll() lanza una excepción y alguien elige. Te sirve cuando arrancar en el lugar equivocado cuesta más que parar.',
            { mark: ['nlost'], at: 'nlost' },
          ),
        ],
        B('To go back, ask for an hour; with none, nobody chooses for you.', 'Para volver, pedí una hora; con none, nadie elige por vos.'),
      ),
    ],
    B('Move the position, then commit it. Compare the two markers and the lag.', 'Mové la posición y después confirmala. Compará los dos marcadores y el lag.'),
    [
      Q(
        B('You processed offsets 0, 1 and 2. What offset should you commit?', 'Procesaste los offsets 0, 1 y 2. ¿Qué offset confirmás?'),
        [B('2', '2'), B('3', '3'), B('Either 2 or 3; both resume correctly', '2 o 3; los dos retoman bien')],
        1,
        B('A committed offset identifies the next record to resume from. Committing 2 would replay record 2.', 'El committed offset identifica el próximo mensaje desde el que retomar. Confirmar 2 haría releer el mensaje 2.'),
        [B('The committed offset is the next one to read, not the last one done. Committing 2 makes a restart process 2 again.', 'El committed offset es el próximo a leer, no el último procesado. Confirmar 2 hace que un reinicio procese 2 otra vez.'), null, B('They resume at different places: with one of them, a record is processed a second time.', 'Retoman en lugares distintos: con uno de los dos, un mensaje se procesa por segunda vez.')],
      ),
      Q(
        B('What does lag measure for an ordinary consumer group?', '¿Qué mide el lag de un consumer group común?'),
        [B('The seconds that went by since the group last committed', 'Los segundos que pasaron desde el último commit del grupo'), B('The exact number of business events that are still waiting to be processed', 'La cantidad exacta de eventos de negocio que todavía esperan ser procesados'), B('The distance in offsets between the log end and the committed position', 'La distancia en offsets entre el final del log y la posición confirmada')],
        2,
        B('Lag counts offsets, and offsets can have gaps from compaction or transaction markers. It is not time and not business completion.', 'El lag cuenta offsets, y los offsets pueden tener huecos por compaction o transaction markers. No es tiempo ni trabajo de negocio terminado.'),
        [B('Lag is counted in offsets, not in time. A group can commit often and still be far behind.', 'El lag se cuenta en offsets, no en tiempo. Un grupo puede confirmar seguido y seguir muy atrasado.'), B('Offsets also count things that are no business events, such as transaction markers or duplicates. Lag is a distance, not a count of pending work.', 'Los offsets también cuentan cosas que no son eventos de negocio, como transaction markers o duplicados. El lag es una distancia, no una cuenta del trabajo pendiente.'), null],
      ),
      Q(
        B('A group has valid committed offsets and auto.offset.reset=earliest. On restart it...', 'Un grupo tiene committed offsets válidos y auto.offset.reset=earliest. Al reiniciar...'),
        [B('Starts again from offset 0, because earliest always means the beginning', 'Empieza otra vez desde el offset 0, porque earliest siempre es el principio'), B('Skips to the latest offset and ignores the one the group committed', 'Salta al último offset y deja de lado el offset que confirmó el grupo'), B('Resumes from its committed offset; earliest applies only without one', 'Retoma desde su committed offset; earliest se aplica solo si no tiene uno')],
        2,
        B('The reset policy answers "where do I start when there is no bookmark". A valid bookmark wins.', 'La política de reset contesta "dónde empiezo cuando no hay señalador". Un señalador válido manda.'),
        [B('auto.offset.reset only applies when the group has no valid offset. A committed offset always wins.', 'auto.offset.reset solo se aplica cuando el grupo no tiene un offset válido. Un committed offset siempre gana.'), B('Nothing makes a group ignore a valid commit, and earliest points the other way anyway.', 'Nada hace que un grupo ignore un commit válido, y earliest además apunta para el otro lado.'), null],
      ),
    ],
    [
      prep(9),
      S(
        B('Create a backlog', 'Creá trabajo pendiente'),
        B('Write three orders, so that the group has something to read.', 'Escribí tres pedidos, para que el grupo tenga qué leer.'),
        run('seed 9'),
        T(
          'Three ACK lines in partition 0, offsets 0 to 2.',
          'Tres líneas ACK en la partición 0, offsets 0 a 2.',
        ),
        V(
          'lab9 receives three records in P0, offsets 0 to 2.',
          'lab9 recibe tres mensajes en P0, offsets 0 a 2.',
        ),
      ),
      S(
        B('Process and commit', 'Procesá y confirmá'),
        B('The client processes a bounded batch and synchronously commits its next position.', 'El cliente procesa un batch acotado y confirma sincrónicamente su próxima posición.'),
        run('consume 9 bookmarks'),
        T(
          'The three records, then PROCESSED 3 and the committed next position: offset 3.',
          'Los tres mensajes, y después PROCESSED 3 y la próxima posición confirmada: el offset 3.',
        ),
        V(
          'The group bookmarks appears, and the feed says that it saved its bookmark in lab9: P0 → 3. The consumer already left, so the group shows no members.',
          'Aparece el grupo bookmarks, y el registro dice que guardó su señalador en lab9: P0 → 3. El consumidor ya se fue, así que el grupo no muestra miembros.',
        ),
      ),
      S(
        B('Restart the same group', 'Reiniciá el mismo grupo'),
        B('Run again and inspect lag.', 'Ejecutá otra vez e inspeccioná el lag.'),
        run('consume 9 bookmarks') + '\n' + run('lag 9 bookmarks'),
        B('No old records; lag 0. earliest did not override the commit.', 'No relee mensajes anteriores; lag 0. earliest no reemplazó el commit.'),
        V(
          'The bookmark of bookmarks stays at 3, with lag 0; the feed shows the member coming and going, and no new bookmark.',
          'El señalador de bookmarks queda en 3, con lag 0; el registro muestra al miembro que entra y sale, y ningún señalador nuevo.',
        ),
      ),
      S(
        B('Replay deliberately', 'Releé a propósito'),
        B('The group must be stopped. Reset only this lab group, then read again.', 'El grupo tiene que estar detenido. Reiniciá solo este grupo de laboratorio y volvé a leer.'),
        run('reset 9 bookmarks') + '\n' + run('consume 9 bookmarks'),
        T(
          'RESET bookmarks with offset 0, then the same three records and PROCESSED 3.',
          'RESET bookmarks con el offset 0, y después los mismos tres mensajes y PROCESSED 3.',
        ),
        V(
          'The feed shows the bookmark of bookmarks going from 3 to 0 and, after the new run, from 0 back to 3.',
          'El registro muestra el señalador de bookmarks pasando de 3 a 0 y, después de la nueva corrida, de 0 otra vez a 3.',
        ),
      ),
    ],
    'consumer',
  );

  // 10 The consumer loop
  add(
    'consumer-loop',
    B('The consumer loop', 'El ciclo del consumidor'),
    B('Subscribe, poll, process, commit. One thread, back in time.', 'Suscribirse, hacer poll, procesar y confirmar. Un solo hilo, y de vuelta a tiempo.'),
    'consumer-loop',
    [
      F(
        B('Subscribe, then loop', 'Suscribite y entrá al ciclo'),
        [
          M(
            'The kitchen creates one KafkaConsumer. Three settings are required, because they have no default: bootstrap.servers, key.deserializer and value.deserializer. To use subscribe(), or to commit, it also needs a group.id.',
            'La cocina crea un KafkaConsumer. Hay tres configuraciones obligatorias, porque no tienen valor por defecto: bootstrap.servers, key.deserializer y value.deserializer. Para usar subscribe(), o para confirmar, necesita además un group.id.',
            { mark: ['thread'], at: 'thread' },
          ),
          M(
            'The kitchen consumer subscribes to orders with subscribe(), and the group assigns it partitions. With assign() it would name them itself, with no balancing; the two do not mix.',
            'El consumidor de la cocina se suscribe a orders con subscribe(), y el grupo le asigna particiones. Con assign() las nombraría él mismo, sin reparto; las dos formas no se mezclan.',
            { go: ['subscribe()', 'subscribe', 'p0', 'blue'] },
          ),
          M(
            'Then the loop. poll() returns up to max.poll.records records; fetch.min.bytes lets the broker wait until it has enough to send.',
            'Después el bucle. poll() devuelve hasta max.poll.records mensajes; fetch.min.bytes deja que el broker espere hasta tener suficiente para mandar.',
            { go: [B('3 records', '3 mensajes'), [140.5, 142.5], 'poll', 'purple'] },
          ),
          M(
            'The consumer processes them, and only then commits the next position: 3.',
            'El consumidor los procesa, y recién ahí confirma la posición siguiente: 3.',
            { go: ['commit 3', 'commit', 'offsets', 'green'], mark: ['process'] },
          ),
          M(
            'And around again: poll, process, commit. If the group moves partitions, its callbacks, such as onPartitionsRevoked(), run inside poll().',
            'Y otra vuelta: poll, procesar, commit. Si el grupo mueve particiones, sus callbacks, como onPartitionsRevoked(), corren adentro de poll().',
            { go: ['poll()', 'commit', 'poll', 'purple'] },
          ),
        ],
        B('poll, process, commit: in that order.', 'poll, procesar, confirmar: en ese orden.'),
      ),
      F(
        B('One thread, back in time', 'Un solo hilo, y de vuelta a tiempo'),
        [
          M(
            'One thread owns the consumer: KafkaConsumer is not thread safe.',
            'Un solo hilo es dueño del consumidor: KafkaConsumer no es seguro entre hilos.',
            { mark: ['thread'], at: 'thread' },
          ),
          M(
            'Another thread may only call wakeup(): a poll() that is waiting throws WakeupException, the loop ends and the consumer calls close().',
            'Otro hilo solo puede llamar a wakeup(): un poll() que está esperando lanza WakeupException, el bucle termina y el consumidor llama a close().',
            { go: ['wakeup()', 'other', 'poll', 'blue'] },
          ),
          M(
            'If processing takes longer than max.poll.interval.ms between two polls, the consumer leaves the group and loses its partitions: slow looks like dead. Its metric time-between-poll-max warns you before, and a lower max.poll.records gives it less work between polls.',
            'Si procesar tarda más que max.poll.interval.ms entre dos polls, el consumidor sale del grupo y pierde sus particiones: lento parece muerto. Su métrica time-between-poll-max te avisa antes, y un max.poll.records más bajo le da menos trabajo entre polls.',
            { add: [['cross', 245, 297], ['text', 245, 445, B('max.poll.interval.ms passed', 'pasó max.poll.interval.ms'), 13, 'red']], mark: ['process'], at: 'process' },
          ),
          M(
            'To stop reading one partition for a while, call pause() and go on with poll(): the member stays in the group. resume() takes it up again.',
            'Para dejar de leer una partición por un rato, llamá a pause() y seguí con poll(): el miembro se queda en el grupo. resume() la retoma.',
            { mark: ['poll'], at: 'poll' },
          ),
        ],
        B('Slow processing looks like a dead consumer.', 'Un procesamiento lento se ve igual que un consumidor muerto.'),
      ),
      F(
        B('Commit and seek on purpose', 'Confirmá y hacé seek a propósito'),
        [
          M(
            'After processing E1 to E3, commitSync() saves 3 and waits until the commit succeeds or fails for good.',
            'Después de procesar de E1 a E3, commitSync() guarda 3 y espera hasta que el commit sale bien o falla sin remedio.',
            { go: ['commitSync 3', 'commit', 'offsets', 'green'] },
          ),
          M(
            'commitAsync() returns at once; if it fails, its callback hears about it, or nobody does. A later commit usually covers it, and the last one has none after it: use commitAsync() in the loop and commitSync() before close().',
            'commitAsync() vuelve enseguida; si falla, se entera su callback, o nadie. Un commit posterior suele cubrirlo, y el último no tiene ninguno después: usá commitAsync() en el bucle y commitSync() antes de close().',
            { go: ['commitAsync', 'commit', 'offsets', 'green'] },
          ),
          M(
            'seek() moves the position, here back to 1, so the next poll() reads from there. By itself it commits nothing.',
            'seek() mueve la posición, acá de vuelta a 1, así que el próximo poll() lee desde ahí. Por sí solo no confirma nada.',
            { go: ['seek(1)', [278.5, 188], [140.5, 188], 'purple'] },
          ),
        ],
        B('Use commitSync() when you need to know that it was committed, and commitAsync() when the next commit can cover it.', 'Usá commitSync() cuando necesitás saber que quedó confirmado, y commitAsync() cuando el próximo commit lo puede cubrir.'),
      ),
      F(
        B('How much a fetch brings, and from where', 'Cuánto trae un fetch, y de dónde'),
        [
          M(
            'A quiet topic gets a few small records, and each fetch brings almost nothing. With a higher fetch.min.bytes, the broker waits until it has enough, or until fetch.max.wait.ms, 500 ms by default: fewer fetches, and fuller.',
            'A un tópico tranquilo le llegan pocos mensajes chicos, y cada fetch no trae casi nada. Con un fetch.min.bytes más alto, el broker espera hasta tener suficiente, o hasta fetch.max.wait.ms, 500 ms por defecto: menos pedidos, y más llenos.',
            { mark: ['nmin', 'zleader'], at: 'nmin' },
          ),
          M(
            'max.partition.fetch.bytes, 1 MB by default, limits what comes from each partition. It is not a wall: if the first batch is larger, the broker sends it whole, or the consumer could never go on. What you do need is memory to receive it.',
            'max.partition.fetch.bytes, 1 MB por defecto, limita lo que viene de cada partición. No es una pared: si el primer batch es más grande, el broker lo manda entero, o el consumidor no podría seguir nunca. Lo que sí hace falta es memoria para recibirlo.',
            { mark: ['nmax'], at: 'nmax' },
          ),
          M(
            'By default a consumer reads from the leader, even if it is in another zone and that traffic costs money. With client.rack it says where it is, and with RackAwareReplicaSelector in replica.selector.class the brokers send it to the copy in its zone. Both are needed.',
            'Por defecto un consumidor lee del líder, aunque esté en otra zona y ese tráfico cueste plata. Con client.rack dice dónde está, y con RackAwareReplicaSelector en replica.selector.class los brokers lo mandan a la copia de su zona. Hacen falta las dos.',
            { go: ['P0', [479, 196], [651, 196], 'purple'], mark: ['zfollower', 'zconsumer', 'nrack'], at: 'nrack' },
          ),
        ],
        B('Fewer and fuller fetches cost a little waiting.', 'Menos pedidos, y más llenos, cuestan un poco de espera.'),
      ),
    ],
    B('Move the position, then commit it. Each move is a poll; the commit is what a restart reads.', 'Mové la posición y después confirmala. Cada movimiento es un poll; el commit es lo que lee un reinicio.'),
    [
      Q(
        B('Two threads call poll() on the same KafkaConsumer. What is true?', 'Dos hilos llaman a poll() sobre el mismo KafkaConsumer. ¿Qué es cierto?'),
        [B('They split the partitions between them', 'Se reparten las particiones entre los dos'), B('Reading becomes twice as fast, one thread per partition', 'La lectura es el doble de rápida, un hilo por partición'), B('It is an error: the consumer is not thread safe', 'Es un error: el consumidor no es thread safe')],
        2,
        B('One thread owns a consumer. To read in parallel, add consumers to the group. wakeup() is the only call that is safe from another thread.', 'Un consumidor es de un solo hilo. Para leer en paralelo, sumá consumidores al grupo. wakeup() es la única llamada segura desde otro hilo.'),
        [B('Partitions are split among the consumers of a group, not among the threads of one consumer.', 'Las particiones se reparten entre los consumidores de un grupo, no entre los hilos de un consumidor.'), B('One KafkaConsumer holds one connection state and one position per partition; a second thread adds no capacity.', 'Un KafkaConsumer tiene un solo estado de conexión y una posición por partición; un segundo hilo no agrega capacidad.'), null],
      ),
      Q(
        B('Processing one batch takes longer than max.poll.interval.ms. What happens?', 'Procesar un batch tarda más que max.poll.interval.ms. ¿Qué pasa?'),
        [B('The consumer leaves the group and its partitions are reassigned', 'El consumidor sale del grupo y sus particiones se reasignan'), B('Nothing: heartbeats keep the member in the group', 'Nada: los heartbeats mantienen al miembro en el grupo'), B('The broker deletes the batch and the consumer moves on to the next one', 'El broker borra el batch y el consumidor sigue con el próximo')],
        0,
        B('Heartbeats show the process is alive, not that it advances. Ask for less work per poll with max.poll.records, or allow a longer interval.', 'Los heartbeats muestran que el proceso vive, no que avanza. Pedí menos trabajo por poll con max.poll.records, o permití un intervalo más largo.'),
        [null, B('Heartbeats prove the process is alive, not that it polls. The time between polls is checked separately.', 'Los heartbeats prueban que el proceso está vivo, no que hace poll. El tiempo entre polls se controla aparte.'), B('Brokers never delete records because a consumer is slow. The records stay in the log, whatever happens to the consumer.', 'Los brokers nunca borran mensajes porque un consumidor sea lento. Los mensajes siguen en el log, pase lo que pase con el consumidor.')],
      ),
      Q(
        B('What does seek(partition, 0) do to the committed offset of the group?', '¿Qué le hace seek(partición, 0) al committed offset del grupo?'),
        [B('Nothing, until a commit stores a new offset', 'Nada, hasta que un commit guarde un offset nuevo'), B('It sets the committed offset to 0 at once, for the whole group', 'Pone el committed offset en 0 enseguida, para todo el grupo'), B('It deletes it, so the group starts over', 'Lo borra, así el grupo empieza de nuevo')],
        0,
        B('seek() only changes the position this consumer will fetch from next. The bookmark is what a commit stores.', 'seek() solo cambia la posición desde la que este consumidor va a leer. El señalador es lo que guarda un commit.'),
        [null, B('seek moves the position of this consumer, in its memory. The offset stored for the group is another thing.', 'seek mueve la posición de este consumidor, en su memoria. El offset guardado para el grupo es otra cosa.'), B('seek never touches stored offsets; deleting them is a separate admin operation.', 'seek nunca toca los offsets guardados; borrarlos es otra operación de administración.')],
      ),
    ],
    [
      prep(10),
      S(
        B('Create a backlog', 'Creá trabajo pendiente'),
        B('Write three orders. The loop you are about to run is consume() in src/main/java/course/Consuming.java.', 'Escribí tres pedidos. El ciclo que vas a correr es consume() en src/main/java/course/Consuming.java.'),
        run('seed 10'),
        B('Three ACK lines, all in partition 0.', 'Tres líneas ACK, todas en la partición 0.'),
        V(
          'lab10 receives three records in P0, offsets 0 to 2.',
          'lab10 recibe tres mensajes en P0, offsets 0 a 2.',
        ),
      ),
      S(
        B('Subscribe, poll, commit', 'Suscribite, hacé poll y confirmá'),
        B('consume subscribes as group loop, polls to the end of the log and calls commitSync(). Run it twice.', 'consume se suscribe como grupo loop, hace poll hasta el final del log y llama a commitSync(). Correlo dos veces.'),
        run('consume 10 loop') + '\n' + run('consume 10 loop'),
        B('PROCESSED 3 with committed offset 3, then PROCESSED 0: the second run started at the bookmark.', 'PROCESSED 3 con committed offset 3 y después PROCESSED 0: la segunda corrida arrancó en el señalador.'),
        V(
          'The group loop saves its bookmark in lab10: P0 → 3. The second run commits nothing new.',
          'El grupo loop guarda su señalador en lab10: P0 → 3. La segunda corrida no confirma nada nuevo.',
        ),
      ),
      S(
        B('Assign and seek', 'Asigná y hacé seek'),
        B('seek uses assign() and seek() instead of subscribe(): it reads partition 0 from offset 1, joins no group and commits nothing. Then look at the lag of loop.', 'seek usa assign() y seek() en vez de subscribe(): lee la partición 0 desde el offset 1, no entra a ningún grupo y no confirma nada. Después mirá el lag de loop.'),
        run('seek 10 1') + '\n' + run('lag 10 loop'),
        B('Two records, offsets 1 and 2. The lag of loop is still 0: no bookmark moved.', 'Dos mensajes, offsets 1 y 2. El lag de loop sigue en 0: ningún señalador se movió.'),
        V(
          'Nothing changes: seek joins no group, and the bookmark of loop stays at 3.',
          'No cambia nada: seek no entra en ningún grupo, y el señalador de loop queda en 3.',
        ),
      ),
      S(
        B('Stop a loop with wakeup', 'Detené un ciclo con wakeup'),
        B('watch polls until you stop it. Press Ctrl+C: a shutdown hook calls wakeup(), poll() throws WakeupException, the loop ends and close() leaves the group.', 'watch hace poll hasta que lo detengas. Apretá Ctrl+C: un shutdown hook llama a wakeup(), poll() lanza WakeupException, el ciclo termina y close() sale del grupo.'),
        run('watch 10 loop'),
        B('ASSIGNED [lab10-0]. After Ctrl+C: REVOKED [lab10-0] and STOPPED by wakeup().', 'ASSIGNED [lab10-0]. Después de Ctrl+C: REVOKED [lab10-0] y STOPPED by wakeup().'),
        V(
          'loop has one member while watch runs. After Ctrl+C the feed says that loop has no consumers left and that its bookmarks stay saved.',
          'loop tiene un miembro mientras corre watch. Después de Ctrl+C el registro dice que loop se quedó sin consumidores y que sus señaladores siguen guardados.',
        ),
      ),
    ],
    'consumerApi',
  );

  // 11 When the team changes
  add(
    'rebalances',
    B('When the team changes', 'Cuando cambia el equipo'),
    B('Membership, assignment, heartbeats and processing time.', 'Miembros, asignación, heartbeats y tiempo de procesamiento.'),
    'team-change',
    [
      F(
        B('Join, leave, reassign', 'Entrar, salir, reasignar'),
        [
          M(
            'kitchen has two consumers: consumer 1 owns P0 and P2, consumer 2 owns P1.',
            'kitchen tiene dos consumidores: el consumidor 1 tiene P0 y P2, el consumidor 2 tiene P1.',
            { mark: ['member0', 'member1'], at: 'member0' },
          ),
          M(
            'A third consumer joins. The group coordinator, a broker, starts a rebalance to share the partitions again.',
            'Entra un tercer consumidor. El coordinador del grupo, un broker, empieza un rebalance para repartir las particiones de nuevo.',
            { go: [B('joins', 'entra'), 'member2', 'coordinator', 'blue'], mark: ['member2'] },
          ),
          M(
            'partition.assignment.strategy decides who gets what: range goes topic by topic, round robin deals in turn, sticky keeps what it can. Here P2 moves to the new member. Its old owner can still commit in onPartitionsRevoked(), just before it lets go.',
            'partition.assignment.strategy decide quién recibe qué: range va tópico por tópico, round robin reparte por turno, sticky conserva lo que puede. Acá P2 pasa al miembro nuevo. El dueño anterior todavía puede confirmar en onPartitionsRevoked(), justo antes de soltarla.',
            { go: ['P2', 'lane2', 'member2', 'blue'] },
          ),
          M(
            'With cooperative sticky, the members keep reading the partitions that do not move, while only P2 changes owner.',
            'Con cooperative sticky, los miembros siguen leyendo las particiones que no se mueven, mientras solo P2 cambia de dueño.',
            { mark: ['lane0', 'lane1', 'member0', 'member1'], at: 'member0' },
          ),
          M(
            'Other things start a rebalance too. A member that leaves: with close(), at once; if it dies, when its session.timeout.ms runs out. One that takes longer than max.poll.interval.ms. And partitions added to the topic, which need an owner. Adding a broker does not.',
            'Hay otras cosas que disparan un rebalance. Un miembro que se va: con close(), enseguida; si se muere, cuando se agota su session.timeout.ms. Uno que tarda más que max.poll.interval.ms. Y agregar particiones al tópico, porque necesitan un dueño. Sumar un broker, no.',
            { mark: ['coordinator'], at: 'coordinator' },
          ),
        ],
        B('Your program can keep running and still lose a partition.', 'Tu programa puede seguir andando y aun así perder una partición.'),
      ),
      F(
        B('Alive is not the same as progressing', 'Estar vivo no es avanzar'),
        [
          M(
            'Each member sends a heartbeat every heartbeat.interval.ms to the coordinator: it says the member is still there.',
            'Cada miembro manda un heartbeat cada heartbeat.interval.ms al coordinador: dice que el miembro sigue ahí.',
            { go: ['heartbeat', 'member0', 'coordinator', 'blue'] },
          ),
          M(
            'If none arrives within session.timeout.ms, the coordinator removes the member, and its partitions go to the others: P1 passes to consumer 1.',
            'Si no llega ninguno dentro de session.timeout.ms, el coordinador saca al miembro, y sus particiones pasan a los demás: P1 va al consumidor 1.',
            { go: ['P1', 'lane1', 'member0', 'blue'], mark: ['member1'] },
          ),
          M(
            'Being alive is not enough: a member that takes longer than max.poll.interval.ms between two polls also loses its partitions.',
            'Estar vivo no alcanza: un miembro que tarda más que max.poll.interval.ms entre dos polls también pierde sus particiones.',
            { mark: ['member0'], at: 'member0' },
          ),
          M(
            'With group.instance.id the member is static: if it restarts within the session timeout, it gets its partitions back with no rebalance.',
            'Con group.instance.id el miembro es estático: si se reinicia dentro del timeout de sesión, recupera sus particiones sin rebalance.',
            { go: [B('back', 'vuelve'), [748, 205], 'member1', 'blue'] },
          ),
        ],
        B('Do not take too long between one poll and the next, and be ready to let go of a partition.', 'No tardes demasiado entre un poll y el siguiente, y preparate para soltar una partición.'),
      ),
      F(
        B('Know which protocol you run', 'Sabé qué protocolo usás'),
        [
          M(
            'This lab uses the classic protocol: one member, the group leader, computes the assignment, and the coordinator hands it to the others. It is usually the first one that joined.',
            'Este laboratorio usa el protocolo clásico: un miembro, el líder del grupo, calcula la asignación, y el coordinador se la pasa a los demás. Suele ser el primero que entró.',
            { go: [B('assignment', 'asignación'), 'member0', 'coordinator', 'blue'] },
          ),
          M(
            'Kafka 4.x also has the consumer protocol, where the broker computes the assignment itself. Clients opt in with group.protocol=consumer.',
            'Kafka 4.x también tiene el protocolo consumer, donde el broker calcula él mismo la asignación. Los clientes lo eligen con group.protocol=consumer.',
            { go: [B('assignment', 'asignación'), 'coordinator', 'member1', 'blue'] },
          ),
          M(
            'Classic cooperative assignment is a separate mechanism: check the versions of clients and brokers before changing protocols.',
            'La asignación cooperativa del protocolo clásico es otro mecanismo: revisá las versiones de clientes y brokers antes de cambiar de protocolo.',
            { mark: ['coordinator'], at: 'coordinator' },
          ),
        ],
        B('Before you change the protocol, check that your clients and your brokers have it.', 'Antes de cambiar de protocolo, fijate que tus clientes y tus brokers lo tengan.'),
      ),
      F(
        B('How they are dealt, and how they move', 'Cómo se reparten, y cómo se mueven'),
        [
          M(
            'RangeAssignor, the first of the default list, deals each topic apart: it divides its partitions among the members, and what is left over goes to the first ones. It does not remember what it dealt before. With three members and four topics of one partition each, the first has all four, and the other two have none.',
            'RangeAssignor, el primero de la lista por defecto, reparte cada tópico por separado: divide sus particiones entre los miembros, y lo que sobra va a los primeros. No se acuerda de lo que ya repartió. Con tres miembros y cuatro tópicos de una partición cada uno, el primero se queda con las cuatro, y los otros dos con ninguna.',
            { mark: ['range'], at: 'range' },
          ),
          M(
            'RoundRobinAssignor and the sticky ones look at all the partitions together, so each member has something to do. With other numbers, two topics of three partitions and two members: Range gives 4 and 2, and the others 3 and 3.',
            'RoundRobinAssignor y los sticky miran todas las particiones juntas, así que cada miembro tiene algo que hacer. Con otros números, dos tópicos de tres particiones y dos miembros: Range da 4 y 2, y los demás 3 y 3.',
            { mark: ['robin'], at: 'robin' },
          ),
          M(
            'With CooperativeStickyAssignor you see two rebalances in a row, and nothing is wrong. In the first one, the owner lets the partition go; in the second one, the new member gets it. The rest goes on reading.',
            'Con CooperativeStickyAssignor ves dos rebalances seguidos, y no pasa nada malo. En el primero, el dueño suelta la partición; en el segundo, la recibe el miembro nuevo. Lo demás se sigue leyendo.',
            { go: ['P2', [203, 406], [557, 406], 'blue'], mark: ['round1', 'round2'], at: 'round2' },
          ),
        ],
        B('Many small topics need an assignor that looks at them all together.', 'Muchos tópicos chicos necesitan un asignador que los mire todos juntos.'),
      ),
    ],
    B('Add or remove a member and watch partitions move. The model deals them in turn; a sticky assignor keeps more of them in place.', 'Agregá o quitá un miembro y mirá cómo se mueven las particiones. El modelo las reparte por turno; un asignador sticky deja más en su lugar.'),
    [
      Q(
        B('A consumer processes one batch for too long. What can happen?', 'Un consumidor tarda demasiado en procesar un batch. ¿Qué puede pasar?'),
        [B('Kafka adds partitions automatically', 'Kafka agrega particiones automáticamente'), B('Its records are deleted from the partition', 'Se borran sus mensajes de la partición'), B('Its assignment can be revoked', 'Puede perder su asignación')],
        2,
        B('Exceeding max.poll.interval.ms can remove a member from active ownership. Work and offset commits must account for that.', 'Superar max.poll.interval.ms puede quitarle la asignación. El procesamiento y los commits tienen que contemplarlo.'),
        [B('The partition count only changes when someone changes it. A slow consumer never triggers that.', 'La cantidad de particiones solo cambia si alguien la cambia. Un consumidor lento nunca lo provoca.'), B('Records stay in the log whatever a consumer does. What a slow consumer puts at risk is its place in the group.', 'Los mensajes siguen en el log haga lo que haga un consumidor. Lo que arriesga un consumidor lento es su lugar en el grupo.'), null],
      ),
      Q(
        B('Who tracks membership and triggers a rebalance for a consumer group?', '¿Quién lleva la lista de miembros y dispara el rebalance de un grupo?'),
        [B('The producer that writes the topic', 'El productor que escribe el tópico'), B('The group coordinator, a broker', 'El coordinador del grupo, que es un broker'), B('The consumer with the lowest member ID', 'El consumidor con el ID de miembro más bajo')],
        1,
        B('Each group has a coordinator broker. Members heartbeat to it and it drives reassignment.', 'Cada grupo tiene un broker coordinador. Los miembros le mandan heartbeats y él conduce la reasignación.'),
        [B('Producers know nothing about consumer groups; they only write.', 'Los productores no saben nada de los consumer groups; solo escriben.'), null, B('In the classic protocol one member computes the assignment, but it neither tracks membership nor starts the rebalance.', 'En el protocolo clásico un miembro calcula la asignación, pero no lleva la membresía ni dispara el rebalance.')],
      ),
      Q(
        B('The lab sets group.protocol=classic. What does the newer protocol (group.protocol=consumer) change?', 'El laboratorio fija group.protocol=classic. ¿Qué cambia el protocolo nuevo (group.protocol=consumer)?'),
        [B('Several members of one group can read the same partition at once', 'Varios miembros de un grupo pueden leer la misma partición a la vez'), B('Assignment moves to the server side; clients opt in explicitly', 'La asignación pasa al servidor; los clientes la eligen a propósito'), B('Offsets stop being committed to Kafka and move to the client', 'Los offsets dejan de confirmarse en Kafka y pasan al cliente')],
        1,
        B('The server-side protocol reduces disruptive rebalances. Sharing a partition is what share groups do, a different model.', 'El protocolo del lado del servidor reduce los rebalances disruptivos. Compartir una partición es lo que hacen los share groups, otro modelo.'),
        [B('The new protocol keeps one owner per partition inside a group. That rule did not change.', 'El protocolo nuevo mantiene un solo dueño por partición dentro de un grupo. Esa regla no cambió.'), null, B('Both protocols commit offsets to Kafka, in __consumer_offsets. The change is about membership and assignment.', 'Los dos protocolos confirman offsets en Kafka, en __consumer_offsets. El cambio es sobre membresía y asignación.')],
      ),
    ],
    [
      prep(11),
      S(
        B('Start member one', 'Arrancá el primer miembro'),
        B('Leave it running in terminal A: like every watch, it does not end until Ctrl+C.', 'Dejalo funcionando en la terminal A: como todo watch, no termina hasta Ctrl+C.'),
        run('watch 11 team'),
        B('One member is assigned all three partitions.', 'Un miembro recibe las tres particiones.'),
        V(
          'The group team appears with one member, which owns P0, P1 and P2 of lab11.',
          'Aparece el grupo team con un miembro, que tiene P0, P1 y P2 de lab11.',
        ),
      ),
      S(
        B('Add member two', 'Agregá el segundo miembro'),
        B('In terminal B run the same command. In terminal C write six orders.', 'En la terminal B ejecutá el mismo comando. En la C escribí seis pedidos.'),
        run('watch 11 team') + '\n' + '# Terminal C' + '\n' + run('seed 11'),
        B('Assignment callbacks report redistribution; events are divided between the members.', 'Los callbacks informan la redistribución; los miembros se reparten los eventos.'),
        V(
          'When B joins, the feed shows team going to PreparingRebalance and back to Stable, now shared out among 2 consumers. The six records arrive, two per partition, and team saves its bookmark at 2 in each partition.',
          'Cuando entra B, el registro muestra a team pasando a PreparingRebalance y volviendo a Stable, ahora repartido entre 2 consumidores. Llegan los seis mensajes, dos por partición, y team guarda su señalador en 2 en cada partición.',
        ),
      ),
      S(
        B('Remove a member', 'Quitá un miembro'),
        B('Press Ctrl+C in terminal B. Observe A, then stop A too.', 'Presioná Ctrl+C en B. Observá A y después detené A también.'),
        run('describe-group team'),
        B('A eventually owns all three partitions again. The group command reports membership while A is running.', 'A vuelve a tener las tres particiones. El comando informa los miembros mientras A sigue funcionando.'),
        V(
          'When B stops, the feed says that the partitions of team were shared out again among 1 consumer. When A stops too, team has no consumers left, and its bookmarks stay saved.',
          'Cuando se detiene B, el registro dice que las particiones de team se volvieron a repartir entre 1 consumidor. Cuando se detiene también A, team se queda sin consumidores, y sus señaladores siguen guardados.',
        ),
      ),
    ],
    'rebalance',
  );

  // 12 Copies that follow a leader
  add(
    'replication',
    B('Copies that follow a leader', 'Copias que siguen a un líder'),
    B('A partition can survive the loss of a broker.', 'Una partición puede sobrevivir a la caída de un broker.'),
    'replica-set',
    [
      F(
        B('One leader per partition', 'Un líder por partición'),
        [
          M(
            'orders P0 has three copies, on three brokers: a replication factor of 3 means three copies of one partition, not three partitions.',
            'orders P0 tiene tres copias, en tres brokers: un replication factor de 3 son tres copias de una partición, no tres particiones.',
            { mark: ['replica0', 'replica1', 'replica2'], at: 'replica1' },
          ),
          M(
            'One copy is the leader, on Broker 1: the writes of the café go to it.',
            'Una copia es el líder, en el Broker 1: las escrituras del café van a él.',
            { go: ['E5', 'cafe', [597.5, 148.5]], add: [['rec', 568, 127, 'E5', '4', 'orange']] },
          ),
          M(
            'The followers fetch from the leader and append the same records, in the same order. Partitioning divided the work; replication copies it.',
            'Los followers le piden al líder y agregan los mismos mensajes, en el mismo orden. Particionar dividió el trabajo; replicar lo copia.',
            { go: ['E5', [597.5, 148.5], [597.5, 240.5], 'green'], add: [['rec', 568, 219, 'E5', '4', 'green']], mark: ['replica2'] },
          ),
        ],
        B('Partitioning divides work; replication copies it.', 'Particionar reparte trabajo; replicar lo copia.'),
      ),
      F(
        B('Track the in-sync replicas', 'Seguí las réplicas in-sync'),
        [
          M(
            'Broker 3 copies E5 too. A follower that keeps up stays in the ISR, the set of in-sync replicas.',
            'El Broker 3 también copia E5. Un follower que acompaña queda en el ISR, el conjunto de réplicas in-sync.',
            { go: ['E5', [597.5, 148.5], [597.5, 332.5], 'green'], add: [['rec', 568, 311, 'E5', '4', 'green']] },
          ),
          M(
            'A record is committed once every member of the ISR has it, and consumers only receive committed records: the high watermark marks that limit.',
            'Un mensaje queda confirmado cuando lo tiene cada miembro del ISR, y los consumidores solo reciben mensajes confirmados: el high watermark marca ese límite.',
            { go: ['high watermark', [563, 104], [632, 104], 'blue'], at: [632, 230] },
          ),
          M(
            'A follower that stops, or that falls behind for longer than replica.lag.time.max.ms, 30 seconds by default, leaves the ISR: here, Broker 3. If it is alive it goes on copying, and comes back when it catches up.',
            'Un follower que se detiene, o que queda atrasado más de replica.lag.time.max.ms, 30 segundos por defecto, sale del ISR: acá, el Broker 3. Si está vivo sigue copiando, y vuelve cuando se pone al día.',
            { add: [['cross', 244, 332]], mark: ['broker2'], at: 'broker2' },
          ),
          M(
            'And where the copies live decides which failures you survive: three copies on one laptop share the fate of that laptop.',
            'Y dónde viven las copias decide qué fallas sobrevivís: tres copias en una sola laptop comparten la suerte de esa laptop.',
            { mark: ['replica0', 'replica1', 'replica2'], at: [380, 420] },
          ),
          M(
            'In a cluster with several zones, broker.rack tells Kafka in which one each broker is. It then puts the copies in as many zones as it can, and a whole zone can fail. Without it, two copies may share a zone.',
            'En un clúster con varias zonas, broker.rack le dice a Kafka en cuál está cada broker. Así reparte las copias en todas las zonas que puede, y puede caer una zona entera. Sin eso, dos copias pueden compartir zona.',
            { mark: ['broker0', 'broker1', 'broker2'], at: 'broker1' },
          ),
        ],
        B('Three copies on one laptop still share one laptop’s fate.', 'Tres copias en una laptop comparten el destino de esa laptop.'),
      ),
      F(
        B('Promote an eligible replica', 'Promové una réplica elegible'),
        [
          M(
            'Broker 1, the leader, fails.',
            'Se cae el Broker 1, el líder.',
            { add: [['cross', 244, 148]], mark: ['broker0'], at: 'broker0' },
          ),
          M(
            'The controller elects a new leader from the ISR: Broker 2.',
            'El controlador elige un líder nuevo dentro del ISR: el Broker 2.',
            { go: [B('leader', 'líder'), 'broker0', 'broker1', 'blue'], mark: ['controller'] },
          ),
          M(
            'Whoever writes to a broker that no longer leads gets an error. The clients refresh their metadata and retry against Broker 2: failover is a protocol, not an instant switch.',
            'El que escribe en un broker que ya no lidera recibe un error. Los clientes actualizan sus metadatos y reintentan contra el Broker 2: el cambio de líder es un protocolo, no un interruptor instantáneo.',
            { go: ['E6', 'cafe', [666.5, 240.5]], add: [['rec', 637, 219, 'E6', '5', 'orange']] },
          ),
          M(
            'If no in-sync replica were left, the partition would wait: with unclean.leader.election.enable=false, the default, Kafka never promotes a replica that fell behind, because that could lose committed records.',
            'Si no quedara ninguna réplica in-sync, la partición esperaría: con unclean.leader.election.enable=false, el valor por defecto, Kafka nunca asciende a una réplica atrasada, porque podría perder mensajes confirmados.',
            { mark: ['broker2'], at: 'broker2' },
          ),
        ],
        B('Changing the leader takes a moment: meanwhile, the clients try again.', 'Cambiar de líder lleva un momento: mientras tanto, los clientes vuelven a probar.'),
      ),
      F(
        B('Share the work among the brokers', 'Repartí el trabajo entre los brokers'),
        [
          M(
            'Broker 3 comes back after a restart. It catches up and returns to the ISR, but it leads nothing: the others took its partitions, and all the writes go to them.',
            'El Broker 3 vuelve después de un reinicio. Se pone al día y entra otra vez en el ISR, pero no lidera nada: los otros tomaron sus particiones, y todas las escrituras van a ellos.',
            { mark: ['b3'], at: 'b3' },
          ),
          M(
            'The first replica of the list of each partition is its preferred leader. A preferred leader election gives it the lead back. Kafka looks every five minutes, and does it on its own.',
            'La primera réplica de la lista de cada partición es su preferred leader. Una elección de preferred leader le devuelve el liderazgo. Kafka mira cada cinco minutos, y la hace por su cuenta.',
            { go: [B('leader of P2', 'líder de P2'), 'b1', [511, 109], 'blue'], mark: ['b1', 'b3', 'pref'], at: 'pref' },
          ),
          M(
            'Now Broker 4 joins, because the disks are full. It starts empty, and it stays empty: the partitions that exist do not move on their own.',
            'Ahora entra el Broker 4, porque los discos están llenos. Empieza vacío, y sigue vacío: las particiones que ya existen no se mueven solas.',
            { mark: ['b4'], at: 'b4' },
          ),
          M(
            'kafka-reassign-partitions.sh moves them. You say which partitions go to which brokers, and the new replica copies the whole log before the old one goes.',
            'kafka-reassign-partitions.sh las mueve. Vos decís qué particiones van a qué brokers, y la réplica nueva copia todo el log antes de que se vaya la vieja.',
            { go: [B('copy of P5', 'copia de P5'), 'b1', [655, 150], 'green'], mark: ['b1', 'b4', 'move'], at: 'move' },
          ),
        ],
        B('The leads go back on their own; the partitions stay where they are until you move them.', 'Los liderazgos vuelven solos; las particiones se quedan donde están hasta que las movés.'),
      ),
    ],
    B('Fail one broker. Observe the leader and the surviving copies. Restore it before failing another.', 'Hacé caer un broker. Observá el líder y las copias restantes. Recuperalo antes de hacer caer otro.'),
    [
      Q(
        B('Replication factor 3 means…', 'Replication factor 3 significa…'),
        [B('Three copies of each partition', 'Tres copias de cada partición'), B('Three independent consumer groups', 'Tres grupos independientes'), B('Three total-order streams', 'Tres flujos con orden total')],
        0,
        B('Replicas are copies of a partition. They do not increase that partition’s consumer parallelism.', 'Las réplicas son copias de una partición. No aumentan su paralelismo de consumo.'),
        [null, B('Replication is about brokers keeping copies; any number of groups can read any topic.', 'La replicación trata de brokers que guardan copias; cualquier cantidad de grupos puede leer cualquier tópico.'), B('Replicas copy the same partition in the same order; they add no new order.', 'Las réplicas copian la misma partición en el mismo orden; no agregan ningún orden nuevo.')],
      ),
      Q(
        B('A follower stops keeping up with the leader. What happens to it?', 'Un follower deja de seguirle el ritmo al líder. ¿Qué le pasa?'),
        [B('It becomes leader to relieve the load', 'Pasa a ser líder para aliviar la carga'), B('It leaves the ISR until it catches up', 'Sale del ISR hasta que se pone al día'), B('The partition stops accepting writes at once', 'La partición deja de aceptar escrituras de inmediato')],
        1,
        B('The ISR is the set of replicas considered in sync. Leaving it does not stop writes by itself; min.insync.replicas decides that.', 'El ISR es el conjunto de réplicas consideradas in-sync. Salir de él no detiene escrituras por sí solo; eso lo decide min.insync.replicas.'),
        [B('A lagging follower is the worst choice for leader: it misses records. Leaders come from replicas that are in sync.', 'Un follower atrasado es la peor opción para líder: le faltan mensajes. Los líderes salen de las réplicas in-sync.'), null, B('Writes go on at the leader; whether acks=all still succeeds depends on how many replicas remain in sync.', 'Las escrituras siguen en el líder; que acks=all todavía funcione depende de cuántas réplicas sigan in-sync.')],
      ),
      Q(
        B('Three replicas in three containers on one laptop. Which failure can they survive?', 'Tres réplicas en tres contenedores de una misma laptop. ¿Qué falla soportan?'),
        [B('Any failure, because there are three copies', 'Cualquier falla, porque hay tres copias'), B('One container stopping; not the laptop itself', 'Que se detenga un contenedor; no la laptop'), B('Only a disk failure, not a process failure', 'Solo una falla de disco, no de proceso')],
        1,
        B('Copies protect against the failure domains they do not share. Three copies on one machine share that machine.', 'Las copias protegen contra los dominios de falla que no comparten. Tres copias en una máquina comparten esa máquina.'),
        [B('Three copies on one machine share the fate of that machine. A power cut takes all three.', 'Tres copias en una máquina comparten la suerte de esa máquina. Un corte de luz se lleva las tres.'), null, B('Stopping one container is precisely a process failure, and the lab shows the cluster survives it.', 'Detener un contenedor es justamente una falla de proceso, y el lab muestra que el clúster la sobrevive.')],
      ),
    ],
    [
      prep(12),
      S(
        B('Locate the leader', 'Ubicá al líder'),
        B('Write three orders and look at where they live. This lab assigns the single partition replicas in order 1,2,3. Check the actual leader before the failure.', 'Escribí tres pedidos y mirá dónde viven. El laboratorio asigna las réplicas de la única partición en orden 1,2,3. Verificá el líder real antes de la falla.'),
        run('seed 12') + '\n' + run('describe 12'),
        T(
          'Three ACK lines, then the partition with leader kafka1 (id: 1), replicas 1, 2 and 3, and all three in the ISR.',
          'Tres líneas ACK, y después la partición con líder kafka1 (id: 1), réplicas 1, 2 y 3, y las tres en el ISR.',
        ),
        V(
          'lab12 receives three records in P0; its leader is broker 1, and the three replicas are in the ISR.',
          'lab12 recibe tres mensajes en P0; su líder es el broker 1, y las tres réplicas están en el ISR.',
        ),
      ),
      S(
        B('Stop broker 1', 'Detené el broker 1'),
        B('Stop only this course service. The remaining two controllers still form a majority.', 'Detené solo este servicio del curso. Los otros dos controladores conservan la mayoría.'),
        'docker compose stop kafka1' + '\n' + run('describe 12'),
        T(
          'A surviving broker is now the leader, and the ISR shrinks to the two that are running. While it looks for the stopped broker, the client can print a warning with UnknownHostException; that is expected.',
          'Ahora el líder es un broker que sigue vivo, y el ISR se achica a los dos que están corriendo. Mientras busca al broker detenido, el cliente puede imprimir una advertencia con UnknownHostException; es lo esperado.',
        ),
        V(
          'The feed says that the leader of lab12 P0 moved from B1 to another broker and that the ISR lost broker 1; the same happens to every partition that kafka1 led. Soon broker 1 is drawn as stopped.',
          'El registro dice que el líder de lab12 P0 pasó de B1 a otro broker y que el ISR perdió al broker 1; lo mismo pasa con cada partición que lideraba kafka1. Enseguida el broker 1 aparece detenido.',
        ),
      ),
      S(
        B('Read, then restore', 'Leé y recuperá'),
        B('Use the surviving brokers to read, then bring the original node back.', 'Leé mediante los brokers sobrevivientes y después recuperá el nodo original.'),
        run('read 12') + '\n' + 'docker compose up -d --wait' + '\n' + run('describe 12'),
        B('Records remain readable. After catch-up, ISR contains all three again.', 'Los mensajes se pueden leer. Después de ponerse al día, el ISR vuelve a tener tres miembros.'),
        V(
          'The three records are still in lab12. When kafka1 is back, the feed shows broker 1 back in the ISR of each partition; the leader stays, for now, on the broker it moved to.',
          'Los tres mensajes siguen en lab12. Cuando vuelve kafka1, el registro muestra al broker 1 de nuevo en el ISR de cada partición; el líder se queda, por ahora, en el broker al que pasó.',
        ),
      ),
    ],
    'design',
  );

  // 13 What does “saved” mean?
  add(
    'durability',
    B('What does “saved” mean?', '¿Qué significa «guardado»?'),
    B('acks, minimum ISR and the price of staying available.', 'acks, min ISR y el costo de seguir disponible.'),
    'acks-isr',
    [
      F(
        B('Choose the acknowledgment', 'Elegí la confirmación'),
        [
          M(
            'With acks=0 the producer waits for no answer: E5 leaves, and nobody confirms it. It fits only what can be lost, such as a reading every second.',
            'Con acks=0 el productor no espera ninguna respuesta: E5 sale, y nadie lo confirma. Sirve solo para lo que se puede perder, como una medición por segundo.',
            { go: ['acks=0', 'producer', 'broker0', 'red'] },
          ),
          M(
            'With acks=1 the leader answers as soon as it writes E5, before the followers copy it.',
            'Con acks=1 el líder responde apenas escribe E5, antes de que lo copien los followers.',
            { go: ['acks=1', 'broker0', 'producer', 'green'], mark: ['broker0'] },
          ),
          M(
            'With acks=all the leader answers once the in-sync replicas required by the protocol have it.',
            'Con acks=all el líder responde cuando lo tienen las réplicas in-sync que exige el protocolo.',
            { go: ['acks=all', 'broker0', 'producer', 'green'], mark: ['broker1', 'broker2'] },
          ),
          M(
            'None of them means a consumer processed the event: an acknowledgment is about storage, not a business receipt.',
            'Ninguna significa que un consumidor procesó el evento: una confirmación habla del almacenamiento, no es un recibo de negocio.',
            { mark: ['result'], at: 'result' },
          ),
        ],
        B('An acknowledgment talks about storing the record, not about anyone using it.', 'Una confirmación habla de guardar el mensaje, no de que alguien lo haya usado.'),
      ),
      F(
        B('Set a floor for safe writes', 'Fijá un piso para las escrituras'),
        [
          M(
            'The topic sets min.insync.replicas=2: with acks=all, a write needs at least two copies in the ISR.',
            'El tópico fija min.insync.replicas=2: con acks=all, una escritura necesita al menos dos copias en el ISR.',
            { mark: ['config'], at: 'config' },
          ),
          M(
            'Broker 3 stops and leaves the ISR. Two copies are left, which is enough: writes with acks=all go on.',
            'El Broker 3 se detiene y sale del ISR. Quedan dos copias, que alcanzan: las escrituras con acks=all siguen.',
            { go: ['E6', 'producer', 'broker0'], mark: ['broker2'] },
          ),
          M(
            'If Broker 2 stops too, one copy is left: a write with acks=all fails with NotEnoughReplicasException.',
            'Si también se detiene el Broker 2, queda una copia: una escritura con acks=all falla con NotEnoughReplicasException.',
            { go: ['E7', 'producer', 'broker0', 'red'], add: [['cross', 478, 240], ['card', 550, 290, 190, 70, 'NotEnoughReplicas', B('refused, and visible', 'rechazada, y visible'), 'red']] },
          ),
          M(
            'With acks=1 that floor does not apply: the leader alone would accept the write.',
            'Con acks=1 ese piso no se aplica: el líder solo aceptaría la escritura.',
            { add: [['card', 550, 290, 190, 70, B('accepted', 'aceptada'), B('acks=1: the leader alone', 'acks=1: solo el líder'), 'orange']], mark: ['broker0'], at: 'result' },
          ),
        ],
        B('acks=all waits for the copies that are up to date; min.insync.replicas says how many there have to be at least.', 'acks=all espera a las copias que están al día; min.insync.replicas dice cuántas tiene que haber como mínimo.'),
      ),
      F(
        B('Prefer an explicit failure', 'Preferí un error explícito'),
        [
          M(
            'Three copies and a minimum of two: the partition keeps accepting writes after it loses one replica.',
            'Tres copias y un mínimo de dos: la partición sigue aceptando escrituras después de perder una réplica.',
            { go: ['E6', 'producer', 'broker0'], mark: ['broker0', 'broker1'] },
          ),
          M(
            'With two lost it refuses them: the error is visible, and nothing gets acknowledged that only one copy holds.',
            'Con dos perdidas las rechaza: el error se ve, y no se confirma nada que tenga una sola copia.',
            { go: ['E7', 'producer', 'broker0', 'red'], add: [['cross', 478, 240], ['card', 550, 290, 190, 70, 'NotEnoughReplicas', B('refused, and visible', 'rechazada, y visible'), 'red']] },
          ),
          M(
            'That protects the durability you chose, but it is not a backup: recovering still takes copies of its own and tested procedures.',
            'Eso protege la durabilidad que elegiste, pero no es un respaldo: recuperar sigue necesitando copias propias y procedimientos probados.',
            { mark: ['config'], at: [380, 430] },
          ),
        ],
        B('An error you can see is better than believing something is safe when it can be lost.', 'Es mejor un error a la vista que creer guardado algo que se puede perder.'),
      ),
    ],
    B('Change the ISR size and acks. See whether the modeled write is accepted.', 'Cambiá el tamaño del ISR y acks. Mirá si el modelo acepta la escritura.'),
    [
      Q(
        B('ISR has one member, min ISR is 2, acks=all. What happens?', 'El ISR tiene un miembro, el mínimo es 2 y acks=all. ¿Qué pasa?'),
        [B('The write succeeds on the one copy that is left', 'La escritura funciona con la única copia que queda'), B('The write succeeds as soon as the leader has it', 'La escritura funciona apenas la recibe el líder'), B('The write is rejected or retries until timeout', 'La escritura se rechaza o reintenta hasta el timeout')],
        2,
        B('The current ISR cannot meet the configured minimum. The producer must handle the error.', 'El ISR actual no alcanza el mínimo configurado. El productor tiene que manejar el error.'),
        [B('min.insync.replicas=2 is a floor for acks=all writes: one in-sync copy is below it.', 'min.insync.replicas=2 es un piso para las escrituras con acks=all: una sola copia in-sync queda por debajo.'), B('That is acks=1. With acks=all, the leader waits for the in-sync replicas, and checks that there are enough.', 'Eso es acks=1. Con acks=all, el líder espera a las réplicas in-sync, y controla que haya suficientes.'), null],
      ),
      Q(
        B('acks=1, min.insync.replicas=2 and the ISR has one member. What happens to the write?', 'acks=1, min.insync.replicas=2 y el ISR tiene un miembro. ¿Qué pasa con la escritura?'),
        [B('It is accepted: with acks=1 only the leader has to acknowledge', 'Se acepta: con acks=1 solo tiene que confirmar el líder'), B('It is rejected with NotEnoughReplicas, the same as with acks=all', 'Se rechaza con NotEnoughReplicas, lo mismo que con acks=all'), B('It waits until a second replica joins the ISR again', 'Espera a que una segunda réplica vuelva a entrar al ISR')],
        0,
        B('min.insync.replicas is enforced for acks=all writes. With acks=1 the setting does not protect the write.', 'min.insync.replicas se aplica a las escrituras con acks=all. Con acks=1 la configuración no protege la escritura.'),
        [null, B('min.insync.replicas only applies to writes with acks=all. The other acks settings ignore it.', 'min.insync.replicas solo se aplica a las escrituras con acks=all. Las otras configuraciones de acks lo ignoran.'), B('Nothing in acks=1 waits for followers.', 'Nada en acks=1 espera a los followers.')],
      ),
      Q(
        B('What does a successful acks=all acknowledgment tell you?', '¿Qué te dice una confirmación exitosa con acks=all?'),
        [B('A consumer of the topic already processed and committed the record', 'Un consumidor del tópico ya procesó y confirmó el mensaje'), B('The required in-sync replicas stored the record', 'Las réplicas in-sync requeridas guardaron el mensaje'), B('The record can never be lost now, whatever happens next', 'El mensaje ya no puede perderse, pase lo que pase después')],
        1,
        B('It is a storage guarantee bounded by the ISR and the minimum you configured. Not a business receipt, not an absolute.', 'Es una garantía de almacenamiento acotada por el ISR y el mínimo que configuraste. No es un recibo de negocio ni un absoluto.'),
        [B('The acknowledgment comes from brokers, maybe before any consumer has even read the record.', 'La confirmación viene de los brokers, tal vez antes de que algún consumidor haya leído el mensaje.'), null, B('Losing every in-sync replica, or a disk with a write not yet flushed, can still lose it. The guarantee has conditions.', 'Perder todas las réplicas in-sync, o un disco con una escritura todavía sin bajar, puede perderlo igual. La garantía tiene condiciones.')],
      ),
    ],
    [
      prep(13),
      S(
        B('Write with all replicas', 'Escribí con todas las réplicas'),
        B('Write three orders. The topic requires min ISR 3 to demonstrate a failure while keeping controller quorum.', 'Escribí tres pedidos. El tópico exige min ISR 3 para mostrar una falla sin perder el quórum de controladores.'),
        run('seed 13'),
        T(
          'Three ACK lines: with three replicas in the ISR, the write meets min.insync.replicas=3.',
          'Tres líneas ACK: con tres réplicas en el ISR, la escritura cumple min.insync.replicas=3.',
        ),
        V(
          'lab13 receives three records in P0; the ISR has the three brokers.',
          'lab13 recibe tres mensajes en P0; el ISR tiene los tres brokers.',
        ),
      ),
      S(
        B('Lose one replica', 'Perdé una réplica'),
        B('Stop kafka3. Wait until describe shows only two ISR members.', 'Detené kafka3. Esperá hasta que describe muestre solo dos miembros en el ISR.'),
        'docker compose stop kafka3' + '\n' + run('describe 13'),
        T(
          'Two replicas in the ISR, while min.insync.replicas stays at 3. While it looks for the stopped broker, the client can print a warning with UnknownHostException; that is expected.',
          'Dos réplicas en el ISR, mientras min.insync.replicas sigue en 3. Mientras busca al broker detenido, el cliente puede imprimir una advertencia con UnknownHostException; es lo esperado.',
        ),
        V(
          'The feed says that the ISR of lab13 P0 lost broker 3, and soon broker 3 is drawn as stopped.',
          'El registro dice que el ISR de lab13 P0 perdió al broker 3, y enseguida el broker 3 aparece detenido.',
        ),
      ),
      S(
        B('Observe the refusal', 'Observá el rechazo'),
        B('Try to write three orders. This failure is intentional. The client uses a bounded delivery timeout.', 'Intentá escribir tres pedidos. Esta falla es intencional. El cliente tiene un timeout de entrega acotado.'),
        run('seed 13'),
        B('A NotEnoughReplicas error or delivery timeout, not a successful acknowledgment.', 'Un error NotEnoughReplicas o un timeout de entrega, sin confirmación exitosa.'),
        V(
          'No record arrives: P0 of lab13 still ends at offset 3.',
          'No llega ningún mensaje: la P0 de lab13 sigue terminando en el offset 3.',
        ),
      ),
      S(
        B('Restore the contract', 'Recuperá las condiciones'),
        B('Bring the third replica back and, once all three are in the ISR, write three orders again.', 'Recuperá la tercera réplica y, cuando las tres estén en el ISR, escribí otra vez tres pedidos.'),
        'docker compose up -d --wait' + '\n' + run('describe 13') + '\n' + run('seed 13'),
        T(
          'Once kafka3 is back in the ISR, three ACK lines, offsets 3 to 5: writes succeed again.',
          'Cuando kafka3 vuelve al ISR, tres líneas ACK, offsets 3 a 5: las escrituras vuelven a funcionar.',
        ),
        V(
          'Broker 3 comes back, the feed shows it back in the ISR, and lab13 receives three records, offsets 3 to 5.',
          'Vuelve el broker 3, el registro lo muestra de nuevo en el ISR, y lab13 recibe tres mensajes, offsets 3 a 5.',
        ),
      ),
    ],
    'producer',
  );

  // 14 Retry or give up
  add(
    'errors-retries',
    B('Retry or give up', 'Reintentar o rendirse'),
    B('Some failures pass if you wait. Others never will.', 'Algunas fallas pasan si esperás. Otras no van a pasar nunca.'),
    'errors-dlq',
    [
      F(
        B('Transient or permanent', 'Transitoria o permanente'),
        [
          M(
            'The kitchen app sends E42 while its partition is electing a new leader. That error, NotLeaderOrFollowerException, is retriable: trying again later can work. NetworkException and NotEnoughReplicasException are too.',
            'La app de la cocina manda E42 mientras su partición elige un líder nuevo. Ese error, NotLeaderOrFollowerException, es retriable: probar más tarde puede funcionar. NetworkException y NotEnoughReplicasException también lo son.',
            { go: ['E42', 'app', 'producer'], add: [['text', 475, 100, B('retriable: leader election', 'retriable: elección de líder'), 12, 'blue']], mark: ['leader'] },
          ),
          M(
            'The producer retries by itself, until delivery.timeout.ms runs out. This time E42 reaches the log.',
            'El productor reintenta solo, hasta que se agota delivery.timeout.ms. Esta vez E42 llega al log.',
            { go: [B('E42 · retry', 'E42 · reintento'), 'producer', [438.5, 256.5]], add: [['rec', 409, 235, 'E42', '3', 'orange']] },
          ),
          M(
            'Other errors never improve: a record that is too large, RecordTooLargeException; a missing permission, TopicAuthorizationException; or a value that cannot be serialized. The producer does not retry them, and the error reaches your callback at once.',
            'Otros errores nunca mejoran: un mensaje demasiado grande, RecordTooLargeException; un permiso que falta, TopicAuthorizationException; o un valor que no se puede serializar. El productor no los reintenta, y el error llega enseguida a tu callback.',
            { go: [B('permanent', 'permanente'), 'producer', 'callback', 'red'], add: [['cross', 374, 144]] },
          ),
        ],
        B('Retrying a permanent error only repeats it.', 'Reintentar un error permanente solo lo repite.'),
      ),
      F(
        B('Too large, in two places', 'Demasiado grande, en dos lugares'),
        [
          M(
            'A record bigger than max.request.size never leaves the producer: it refuses it before sending anything.',
            'Un mensaje más grande que max.request.size nunca sale del productor: lo rechaza antes de mandar nada.',
            { go: ['2 MB', 'app', 'producer', 'red'], add: [['cross', 174, 144]] },
          ),
          M(
            'If the producer lets it through, the broker refuses a batch bigger than the max.message.bytes of the topic.',
            'Si el productor lo deja pasar, el broker rechaza un batch más grande que el max.message.bytes del tópico.',
            { go: [B('batch', 'batch'), 'producer', 'leader', 'red'], add: [['cross', 475, 200]] },
          ),
          M(
            'Both limits are about one megabyte by default, and both answer RecordTooLargeException: raise one without the other and the failure only moves.',
            'Los dos límites son de alrededor de un megabyte por defecto, y los dos responden RecordTooLargeException: si subís uno sin el otro, la falla solo se muda.',
            { mark: ['producer', 'leader'], at: [380, 340] },
          ),
        ],
        B('Look at both limits before raising either.', 'Mirá los dos límites antes de subir cualquiera.'),
      ),
      F(
        B('A record nobody can read', 'Un mensaje que nadie puede leer'),
        [
          M(
            'Now the other side: the kitchen consumer polls the log and meets a record it cannot deserialize.',
            'Ahora el otro lado: el consumidor de la cocina lee el log y encuentra un mensaje que no puede deserializar.',
            { go: ['not-a-number', [369.5, 256.5], 'consumer', 'red'] },
          ),
          M(
            'poll() throws RecordDeserializationException, with the partition and the offset, and the position stays on that record: every later poll() fails the same way.',
            'poll() lanza RecordDeserializationException, con la partición y el offset, y la posición queda en ese mensaje: cada poll() siguiente falla igual.',
            { add: [['text', 250, 345, B('poll(): same error, same offset', 'poll(): mismo error, mismo offset'), 13, 'red']], mark: ['consumer'], at: 'consumer' },
          ),
          M(
            'The consumer has to decide: stop, or seek to the next offset. A record it skips is usually copied first to a dead letter topic.',
            'El consumidor tiene que decidir: detenerse, o hacer seek al offset siguiente. Un mensaje que saltea se suele copiar antes a un dead letter topic.',
            { go: ['not-a-number', 'consumer', 'dlq'], mark: ['dlq'] },
          ),
        ],
        B('One bad record blocks its partition until you decide.', 'Un mensaje malo bloquea su partición hasta que decidas.'),
      ),
    ],
    B('Make the record bigger than max.request.size, 1 MB by default. Watch what reaches the callback: RecordTooLarge, a permanent error that no retry fixes.', 'Hacé el mensaje más grande que max.request.size, 1 MB por omisión. Mirá qué le llega al callback: RecordTooLarge, un error permanente que ningún reintento arregla.'),
    [
      Q(
        B('A send fails with NotEnoughReplicasException. What does the producer do by default?', 'Un envío falla con NotEnoughReplicasException. ¿Qué hace el productor por defecto?'),
        [B('It retries until delivery.timeout.ms expires', 'Reintenta hasta que vence delivery.timeout.ms'), B('It fails the send at once and reports the error', 'Falla el envío enseguida e informa el error'), B('It writes the record to another topic instead', 'Escribe el mensaje en otro tópico en su lugar')],
        0,
        B('It is a retriable error: the replicas may come back. Your callback sees a failure only when the delivery timeout passes. Tune that timeout, not retries.', 'Es un retriable error: las réplicas pueden volver. Tu callback ve la falla recién cuando pasa el delivery timeout. Ajustá ese tiempo, no retries.'),
        [null, B('NotEnoughReplicas is a retriable error: the ISR may grow back. The producer does not give up on the first one.', 'NotEnoughReplicas es un retriable error: el ISR puede volver a crecer. El productor no se rinde con el primero.'), B('A producer never changes topics by itself. Any fallback topic would be a decision of your code.', 'Un productor nunca cambia de tópico por su cuenta. Cualquier tópico alternativo sería una decisión de tu código.')],
      ),
      Q(
        B('A record weighs 2 MB. You raise max.request.size to 3 MB and nothing else. What happens?', 'Un mensaje pesa 2 MB. Subís max.request.size a 3 MB y nada más. ¿Qué pasa?'),
        [B('It is accepted, since the producer limit allows it', 'Se acepta, porque el límite del productor lo permite'), B('The broker refuses it: the topic limit is still about 1 MB', 'El broker lo rechaza: el límite del tópico sigue cerca de 1 MB'), B('The producer splits it into two records of about 1 MB each', 'El productor lo parte en dos mensajes de cerca de 1 MB cada uno')],
        1,
        B('max.message.bytes on the topic is a separate limit. The answer is still RecordTooLargeException, now from the broker.', 'max.message.bytes del tópico es otro límite. La respuesta sigue siendo RecordTooLargeException, ahora desde el broker.'),
        [B('The producer limit is only the first check on the way to the log.', 'El límite del productor es solo el primer control en el camino al log.'), null, B('Kafka never splits a record. Splitting a large payload is a decision of the application.', 'Kafka nunca divide un mensaje. Dividir un contenido grande es una decisión de la aplicación.')],
      ),
      Q(
        B('poll() throws RecordDeserializationException at offset 7 and the code just calls poll() again. What happens?', 'poll() lanza RecordDeserializationException en el offset 7 y el código simplemente vuelve a llamar a poll(). ¿Qué pasa?'),
        [B('The consumer skips the record by itself', 'El consumidor saltea el mensaje solo'), B('The broker deletes the record that cannot be read', 'El broker borra el mensaje que no se puede leer'), B('The same exception, at offset 7, every time', 'La misma excepción, en el offset 7, todas las veces')],
        2,
        B('The position does not move past a record that failed. seek(partition, 8) is the explicit way to continue.', 'La posición no pasa de un mensaje que falló. seek(partición, 8) es la forma explícita de seguir.'),
        [B('Nothing moves the position past a record that cannot be read, unless your code does it.', 'Nada mueve la posición más allá de un mensaje que no se puede leer, salvo que lo haga tu código.'), B('The broker never inspects values; deserialization happens in the client. The record stays as it is.', 'El broker nunca inspecciona los valores; la deserialización pasa en el cliente. El mensaje queda como está.'), null],
      ),
    ],
    [
      prep(14),
      S(
        B('Fail three sends', 'Hacé fallar tres envíos'),
        B('send-errors writes to a topic that does not exist, sends a record over the producer limit and one over the topic limit. Its code is sendErrors() in src/main/java/course/Errors.java.', 'send-errors escribe en un tópico que no existe, manda un mensaje mayor que el límite del productor y otro mayor que el límite del tópico. El código es sendErrors() en src/main/java/course/Errors.java.'),
        run('send-errors 14'),
        B('MISSING-TOPIC: TimeoutException, retriable=true, after five seconds of warnings, one per metadata retry. CLIENT-LIMIT and BROKER-LIMIT: RecordTooLargeException, retriable=false, within milliseconds. NORMAL: ACK.', 'MISSING-TOPIC: TimeoutException, retriable=true, después de cinco segundos de avisos, uno por cada reintento de metadata. CLIENT-LIMIT y BROKER-LIMIT: RecordTooLargeException, retriable=false, en milisegundos. NORMAL: ACK.'),
        V(
          'Only the NORMAL send arrives: lab14 receives one record. lab14-missing never appears, because this cluster does not create topics by itself.',
          'Solo llega el envío NORMAL: lab14 recibe un mensaje. lab14-missing nunca aparece, porque este clúster no crea tópicos por su cuenta.',
        ),
      ),
      S(
        B('Write a record that cannot be read', 'Escribí un mensaje que no se puede leer'),
        B('Three Integer values go to lab14-numbers and, third in the log, a text.', 'Tres valores Integer van a lab14-numbers y, tercero en el log, un texto.'),
        run('poison-seed 14'),
        B('Four ACK lines, offsets 0 to 3.', 'Cuatro líneas ACK, offsets 0 a 3.'),
        V(
          'lab14-numbers receives four records, offsets 0 to 3; hover offset 2 to see its value, not-a-number.',
          'lab14-numbers recibe cuatro mensajes, offsets 0 a 3; pasá el mouse por el offset 2 para ver su valor, not-a-number.',
        ),
      ),
      S(
        B('Meet the poison pill', 'Encontrate con el mensaje envenenado'),
        B('poison reads Integers. At the bad record it shows that the next poll() fails again, copies the raw bytes to lab14-dlq and seeks past it.', 'poison lee Integers. En el mensaje malo muestra que el siguiente poll() vuelve a fallar, copia los bytes crudos a lab14-dlq y hace seek al siguiente.'),
        run('poison 14'),
        B('READ 10 and 20, POISON at offset 2, STUCK at the same offset, SKIPPED, READ 40 and DONE read=3 sum=70 skipped=1. The client also logs each failure as ERROR.', 'READ 10 y 20, POISON en el offset 2, STUCK en el mismo offset, SKIPPED, READ 40 y DONE read=3 sum=70 skipped=1. El cliente además registra cada falla como ERROR.'),
        V(
          'lab14-dlq receives one record: the copy of the one that could not be read.',
          'lab14-dlq recibe un mensaje: la copia del que no se pudo leer.',
        ),
      ),
      S(
        B('Read the dead letter topic', 'Leé el dead letter topic'),
        B('The skipped record was kept, and here it is read as text.', 'El mensaje salteado quedó guardado, y acá se lee como texto.'),
        run('read-topic lab14-dlq'),
        B('One record with value=not-a-number.', 'Un mensaje con value=not-a-number.'),
        V(
          'Nothing changes: lab14-dlq keeps its one record.',
          'No cambia nada: lab14-dlq conserva su único mensaje.',
        ),
      ),
    ],
    'producer',
  );

  // 15 History has a horizon
  add(
    'retention',
    B('History has a horizon', 'La historia tiene un horizonte'),
    B('Segments, retention time and the earliest readable offset.', 'Segments, tiempo de retention y primer offset legible.'),
    'retention-segments',
    [
      F(
        B('Write in segments', 'Escribí en segments'),
        [
          M(
            'Each new record goes into the active segment, at the end of the log: here E6 joins 3, 4 and 5.',
            'Cada mensaje nuevo entra al active segment, al final del log: acá E6 se suma a 3, 4 y 5.',
            { go: ['E6', [740, 100], [485.5, 160.5]], add: [['rec', 456, 139, 'E6', '6', 'orange']] },
          ),
          M(
            'When the active segment fills up or ages, it rolls: it closes, and a new one begins. 0, 1 and 2 already form a closed segment.',
            'Cuando el active segment se llena o envejece, rota: se cierra, y empieza uno nuevo. 0, 1 y 2 ya forman un segment cerrado.',
            { mark: ['active'], at: 'active' },
          ),
          M(
            'A segment is a few files, called by its first offset: .log has the records; .index says where each offset is; .timeindex, from which offset a time starts; and .txnindex, which transactions were aborted. That is how a broker finds an offset without reading them all.',
            'Un segment son unos pocos archivos, con el nombre de su primer offset: .log tiene los mensajes; .index dice dónde está cada offset; .timeindex, desde qué offset empieza una hora; y .txnindex, qué transacciones se abortaron. Así un broker encuentra un offset sin leerlos todos.',
            { mark: ['closed', 'active'], at: 'closed' },
          ),
          M(
            'Retention goes by time, retention.ms, or by size, retention.bytes, which counts per partition. It deletes whole segments, not single records: by time, when the newest record of the segment expires. The active one keeps getting new records, so it is the last to go.',
            'La retention va por tiempo, retention.ms, o por tamaño, retention.bytes, que cuenta por partición. Borra segments enteros, no mensajes sueltos: por tiempo, cuando vence el mensaje más nuevo del segment. El activo sigue recibiendo mensajes, así que es el último en irse.',
            { mark: ['closed'], at: 'closed' },
          ),
        ],
        B('Kafka deletes whole segments, not record by record.', 'Kafka borra segments enteros, no mensaje por mensaje.'),
      ),
      F(
        B('Let the beginning move', 'Dejá que el comienzo avance'),
        [
          M(
            'The closed segment gets older than retention.ms, and Kafka deletes it whole: E0, E1 and E2 go.',
            'El segment cerrado pasa a ser más viejo que retention.ms, y Kafka lo borra entero: se van E0, E1 y E2.',
            { add: [['gone', 42, 139, 59, 43], ['gone', 111, 139, 59, 43], ['gone', 180, 139, 59, 43]], mark: ['closed'], at: 'closed' },
          ),
          M(
            'The beginning of the log moves to 3. Offsets 3, 4 and 5 keep their numbers: offsets never restart.',
            'El comienzo del log pasa a 3. Los offsets 3, 4 y 5 conservan sus números: los offsets nunca vuelven a empezar.',
            { go: [B('start 3', 'inicio 3'), [71.5, 206], [278.5, 206], 'blue'] },
          ),
          M(
            'A slow group whose bookmark pointed at 1 finds it gone: auto.offset.reset, or a decision of yours, says where it goes on. Retention did not wait for it.',
            'Un grupo lento cuyo señalador apuntaba a 1 lo encuentra borrado: auto.offset.reset, o una decisión tuya, dice dónde sigue. La retention no lo esperó.',
            { go: [B('slow group', 'grupo lento'), [140.5, 252], [278.5, 252], 'red'] },
          ),
        ],
        B('Kafka deletes what is old even if you have not read it yet.', 'Kafka borra lo viejo aunque todavía no lo hayas leído.'),
      ),
      F(
        B('Budget recovery time', 'Presupuestá tiempo para recuperarte'),
        [
          M(
            'Plan retention from the outage you want to survive. First, how long a consumer can be down: say, a weekend.',
            'Planificá la retention a partir del corte que querés sobrevivir. Primero, cuánto puede estar caído un consumidor: digamos, un fin de semana.',
            { add: [['pill', 40, 344, 194, B('outage · 2 days', 'corte · 2 días'), 'amber']], at: [137, 358] },
          ),
          M(
            'Then, how long until someone notices.',
            'Después, cuánto tarda alguien en darse cuenta.',
            { add: [['pill', 236, 344, 95, B('detection', 'detección'), 'amber']], at: [283, 358] },
          ),
          M(
            'And how long it takes to catch up, with room to grow. By default a topic keeps seven days, retention.ms, with no size limit, retention.bytes=-1: set both per topic so that the whole plan fits before the history disappears.',
            'Y cuánto lleva ponerse al día, con margen para crecer. Por defecto un tópico guarda siete días, retention.ms, sin límite de tamaño, retention.bytes=-1: fijá los dos por tópico para que todo el plan entre antes de que la historia desaparezca.',
            { add: [['pill', 333, 344, 95, B('catch-up', 'ponerse al día'), 'amber']], at: [380, 358] },
          ),
        ],
        B('You have to fix the problem and catch up before Kafka deletes what you have not read.', 'Tenés que arreglar el problema y ponerte al día antes de que Kafka borre lo que te falta leer.'),
      ),
      F(
        B('Keep more than the disk holds', 'Guardá más de lo que entra en el disco'),
        [
          M(
            'The broker has a value for the topics that say nothing: log.retention.ms, minutes or hours. If there are several, the smallest unit rules. A topic with its own retention.ms does not look at them.',
            'El broker tiene un valor para los tópicos que no dicen nada: log.retention.ms, minutes u hours. Si hay varios, manda la unidad más chica. Un tópico con su propio retention.ms no los mira.',
            { go: [B('no value', 'sin valor'), 'rtopic', [316, 146], 'blue'], mark: ['rbroker', 'rtopic'], at: 'rbroker' },
          ),
          M(
            'Two years do not fit in the disk. With tiered storage, remote.storage.enable=true, the closed segments are copied to a cheaper place, such as S3. The disk keeps those of local.retention.ms, and retention.ms is the total.',
            'Dos años no entran en el disco. Con tiered storage, remote.storage.enable=true, los segments cerrados se copian a un lugar más barato, como S3. El disco guarda los de local.retention.ms, y retention.ms es el total.',
            { go: ['segment', 'disk', [414, 212]], mark: ['disk', 'remote'], at: 'remote' },
          ),
          M(
            'The consumer changes nothing. It asks for an offset as always, and the broker brings it from wherever it is. What is far away takes longer.',
            'El consumidor no cambia nada. Pide un offset como siempre, y el broker lo trae de donde esté. Lo que está lejos tarda más.',
            { go: ['offset 12', 'remote', [336, 286], 'green'], also: [['offset 12', [336, 286], [316, 358], 'purple', 1]], mark: ['disk', 'remote', 'reader'], at: 'reader' },
          ),
          M(
            'The beginning can also be moved by hand: kafka-delete-records.sh deletes all that is before the offset you give it.',
            'El comienzo también se puede mover a mano: kafka-delete-records.sh borra todo lo anterior al offset que le des.',
            { mark: ['cut', 'disk'], at: 'cut' },
          ),
        ],
        B('The topic says for how long; tiered storage, where.', 'El tópico dice cuánto tiempo; tiered storage, dónde.'),
      ),
    ],
    B('Lower the retention below the age of the closed segment. It is deleted whole, the log start moves, and the surviving offsets keep their numbers.', 'Bajá la retention por debajo de la edad del segment cerrado. Se borra entero, el inicio del log se mueve y los offsets restantes conservan su número.'),
    [
      Q(
        B('A record was deleted by retention. Can resetting to earliest restore it?', 'La retention borró un mensaje. ¿Resetear a earliest lo recupera?'),
        [B('Yes, earliest means offset zero forever', 'Sí, earliest siempre es el offset cero'), B('Only with a new group ID, which reads from zero', 'Solo con otro ID de grupo, que lee desde cero'), B('No, earliest means the first retained offset', 'No, earliest es el primer offset retenido')],
        2,
        B('Resetting changes the reader position. It cannot recreate data the broker has removed.', 'Resetear cambia la posición del lector. No recrea datos que el broker eliminó.'),
        [B('earliest points to the oldest offset still in the log, and retention moves that point forward.', 'earliest apunta al offset más viejo que sigue en el log, y la retention corre ese punto hacia adelante.'), B('Any group reads what the log still has. A new group cannot reach deleted segments.', 'Cualquier grupo lee lo que el log todavía tiene. Un grupo nuevo no puede alcanzar segments borrados.'), null],
      ),
      Q(
        B('Which unit does time retention delete?', '¿Qué unidad borra la retention por tiempo?'),
        [B('Whole log segments, once they are eligible', 'Segments enteros del log, cuando quedan habilitados'), B('Individual records, as each one expires', 'Mensajes individuales, a medida que vence cada uno'), B('The whole partition at once, with all its segments', 'La partición entera de una vez, con todos sus segments')],
        0,
        B('Kafka works on segments. A record is deleted when its segment is, which is why the beginning moves in jumps.', 'Kafka trabaja con segments. Un mensaje se borra cuando se borra su segment; por eso el comienzo avanza a saltos.'),
        [null, B('Retention works on files, not on records. A record can outlive its retention time while its segment is still active.', 'La retention trabaja sobre archivos, no sobre mensajes. Un mensaje puede pasar su tiempo de retention mientras su segment siga activo.'), B('Retention trims the oldest end of the log; the partition and its newer data stay.', 'La retention recorta el extremo más viejo del log; la partición y sus datos más nuevos se quedan.')],
      ),
      Q(
        B('Old segments were deleted. What happens to the offsets of the surviving records?', 'Se borraron segments viejos. ¿Qué pasa con los offsets de los mensajes que quedan?'),
        [B('They keep their numbers; only the earliest offset advances', 'Conservan su número; solo avanza el primer offset'), B('They are renumbered from zero to keep them contiguous', 'Se renumeran desde cero para que queden seguidos'), B('They shift down by as many places as records were deleted', 'Bajan tantos lugares como mensajes se borraron')],
        0,
        B('Offsets are stable addresses. A committed bookmark stays meaningful even after retention runs.', 'Los offsets son direcciones estables. Un señalador confirmado sigue teniendo sentido después de la retention.'),
        [null, B('Offsets are never rewritten; consumers rely on them as stable positions. Gaps at the start are normal.', 'Los offsets nunca se reescriben; los consumidores dependen de ellos como posiciones estables. Los huecos al principio son normales.'), B('Shifting them would break every committed offset. An offset, once assigned, belongs to its record.', 'Correrlos rompería cada committed offset. Un offset, una vez asignado, le pertenece a su mensaje.')],
      ),
    ],
    [
      prep(15),
      S(
        B('Create short-lived history', 'Creá historia de vida corta'),
        B('Write three orders. The topic uses retention.ms=10000 and segment.ms=1000. The lab broker checks retention every 5 seconds.', 'Escribí tres pedidos. El tópico usa retention.ms=10000 y segment.ms=1000. El broker del laboratorio revisa la retention cada 5 segundos.'),
        run('seed 15') + '\n' + run('offsets 15'),
        B('Beginning 0, end 3 on a fresh topic.', 'Inicio 0, fin 3 en un tópico nuevo.'),
        V(
          'lab15 receives three records in P0, offsets 0 to 2.',
          'lab15 recibe tres mensajes en P0, offsets 0 a 2.',
        ),
      ),
      S(
        B('Roll the segment', 'Rotá el segment'),
        B('Wait at least 2 seconds, then write three more orders so the previous segment can close.', 'Esperá al menos 2 segundos y escribí tres pedidos más, para que pueda cerrarse el segment anterior.'),
        run('seed 15'),
        B('New records have higher offsets.', 'Los mensajes nuevos tienen offsets mayores.'),
        V(
          'Three more records arrive, offsets 3 to 5.',
          'Llegan tres mensajes más, offsets 3 a 5.',
        ),
      ),
      S(
        B('Observe cleanup', 'Observá la limpieza'),
        B('Wait 20 to 40 seconds and inspect. Cleanup is asynchronous; repeat if the beginning has not advanced.', 'Esperá entre 20 y 40 segundos e inspeccioná. La limpieza es asíncrona; repetí si el inicio todavía no avanzó.'),
        run('offsets 15') + '\n' + run('read 15'),
        B('The beginning eventually moves above zero. No offset renumbering occurs.', 'El inicio termina avanzando más allá de cero. No se renumeran offsets.'),
        V(
          'After a while the feed says that the beginning of lab15 P0 moved from 0 to 3: the first segment was deleted whole. The records that remain keep their offsets. Later the beginning can move again, as each closed segment expires.',
          'Al rato el registro dice que el comienzo de lab15 P0 pasó de 0 a 3: el primer segment se borró entero. Los mensajes que quedan conservan sus offsets. Después el comienzo puede volver a moverse, a medida que vence cada segment cerrado.',
        ),
      ),
    ],
    'topic',
  );

  // 16 Keep the latest known value
  add(
    'compaction',
    B('Keep the latest known value', 'Conservá el último valor conocido'),
    B('A log can also rebuild a table.', 'Un log también puede reconstruir una tabla.'),
    'compaction-table',
    [
      F(
        B('Interpret keys as rows', 'Interpretá las claves como filas'),
        [
          M(
            'Read this log as changes to a table, where each key is a row. A=10 sets row A to 10.',
            'Leé este log como cambios a una tabla, donde cada clave es una fila. A=10 pone la fila A en 10.',
            { go: ['A=10', 'c0', 'table', 'purple'] },
          ),
          M(
            'B=20 sets row B, and A=30 replaces A=10: applying the changes in partition order rebuilds the current state.',
            'B=20 pone la fila B, y A=30 reemplaza a A=10: aplicar los cambios en el orden de la partición reconstruye el estado actual.',
            { go: ['A=30', 'c2', 'table', 'purple'], mark: ['c1'] },
          ),
          M(
            'Nothing is cleaned when a record is written: the older values are still in the log, until the cleaner runs, later.',
            'Nada se limpia al escribir un mensaje: los valores viejos siguen en el log, hasta que corre el limpiador, más tarde.',
            { mark: ['c0', 'cleaner'], at: 'cleaner' },
          ),
          M(
            'A service that keeps the table in memory reads to the end offsets that it saw when it started, and only then answers. A null value takes the row out.',
            'Un servicio que tiene la tabla en memoria lee hasta los offsets finales que vio al arrancar, y recién entonces contesta. Un valor null saca la fila.',
            { mark: ['table'], at: 'table' },
          ),
        ],
        B('The old value does not disappear when you write the new one: the cleaner takes it out, later.', 'El valor viejo no desaparece al escribir el nuevo: lo saca el limpiador, más tarde.'),
      ),
      F(
        B('Leave a deletion marker', 'Dejá una marca de borrado'),
        [
          M(
            'To delete B, the producer writes a tombstone: key B, value null.',
            'Para borrar B, el productor escribe un tombstone: clave B, valor null.',
            { go: ['B=null', [740, 100], 'c3'] },
          ),
          M(
            'A table rebuilt from the log removes row B when it reaches the tombstone.',
            'Una tabla reconstruida desde el log borra la fila B cuando llega al tombstone.',
            { go: ['B=null', 'c3', 'table', 'purple'] },
          ),
          M(
            'The tombstone itself stays for delete.retention.ms, so that every reader sees the delete, and then the cleaner removes it too. The text "null" is not a null value.',
            'El tombstone mismo queda durante delete.retention.ms, para que todo lector vea el borrado, y después el limpiador también lo saca. El texto "null" no es un valor null.',
            { mark: ['c3'], at: 'c3' },
          ),
        ],
        B('A tombstone stays for a while, to give readers time to see the deletion.', 'Un tombstone queda un tiempo, para que los lectores lleguen a ver el borrado.'),
      ),
      F(
        B('Keep the addresses stable', 'Conservá las direcciones'),
        [
          M(
            'The cleaner copies the log without the older value of each key: A=10 and B=20 go.',
            'El limpiador copia el log sin el valor viejo de cada clave: se van A=10 y B=20.',
            { go: [B('cleaner', 'limpiador'), 'cleaner', 'p0', 'blue'], add: [['gone', 42, 139, 59, 43], ['gone', 111, 139, 59, 43]] },
          ),
          M(
            'A=30 keeps offset 2 and B=null offset 3: compaction leaves gaps, but never renumbers or reorders what survives.',
            'A=30 conserva el offset 2 y B=null el 3: la compaction deja huecos, pero nunca renumera ni reordena lo que sobrevive.',
            { mark: ['c2', 'c3'], at: 'c2' },
          ),
          M(
            'With cleanup.policy=compact,delete, retention also deletes old segments, even the latest value of a key: the log is a change history with a time limit.',
            'Con cleanup.policy=compact,delete, la retention también borra segments viejos, incluso el último valor de una clave: el log es una historia de cambios con límite de tiempo.',
            { add: [['gone', 180, 139, 59, 43]], mark: ['c3'], at: [210, 160] },
          ),
          M(
            'The cleaner does not run at once. It waits until at least half of the log is dirty, min.cleanable.dirty.ratio=0.5, and it never touches the active segment. In a topic with few records, a lower segment.ms closes it earlier.',
            'El limpiador no corre enseguida. Espera a que al menos la mitad del log esté sucia, min.cleanable.dirty.ratio=0.5, y nunca toca el active segment. En un tópico con pocos mensajes, un segment.ms más bajo lo cierra antes.',
            { mark: ['cleaner'], at: 'cleaner' },
          ),
        ],
        B('Cleaning leaves gaps, but no record changes its offset or its order.', 'La limpieza deja huecos, pero ningún mensaje cambia de offset ni de orden.'),
      ),
    ],
    B('Run the cleaner and watch which records survive, with their offsets.', 'Corré el limpiador y mirá qué mensajes sobreviven, con sus offsets.'),
    [
      Q(
        B('Which value represents a tombstone?', '¿Qué valor representa un tombstone?'),
        [B('The JSON text {"deleted":true}', 'El texto JSON {"deleted":true}'), B('A null value with a non-null key', 'Un valor nulo con clave no nula'), B('An empty string on any key', 'Un texto vacío con cualquier clave')],
        1,
        B('Null is a protocol-level missing value, not a JSON string or a conventional deleted field.', 'Null es un valor ausente a nivel de protocolo, no un texto JSON ni un campo deleted convencional.'),
        [B('To Kafka that JSON is an ordinary value; the cleaner never reads JSON. A tombstone is recognized without parsing anything.', 'Para Kafka ese JSON es un valor común; el limpiador nunca lee JSON. Un tombstone se reconoce sin interpretar nada.'), null, B('An empty string is still a value, of zero characters.', 'Un string vacío sigue siendo un valor, de cero caracteres.')],
      ),
      Q(
        B('When does compaction remove an older value for a key?', '¿Cuándo elimina la compaction un valor anterior de una clave?'),
        [B('At write time, as soon as the newer value for the key arrives', 'Al escribir, apenas llega el valor nuevo de esa clave al broker'), B('When a consumer of the topic reads past it', 'Cuando un consumidor del tópico lo lee y lo pasa de largo'), B('Asynchronously, when the cleaner runs over closed segments', 'De forma asíncrona, cuando el limpiador recorre segments cerrados')],
        2,
        B('Compaction is cleanup, not an upsert. Until it runs, a reader applying the log in order still gets the right table.', 'La compaction es limpieza, no un upsert. Hasta que corra, un lector que aplica el log en orden igual obtiene la tabla correcta.'),
        [B('Writes only append. Older values stay until a later pass, in the background.', 'Las escrituras solo agregan. Los valores viejos quedan hasta una pasada posterior, en segundo plano.'), B('Reading never changes the log. Compaction knows nothing about consumers.', 'Leer nunca cambia el log. La compaction no sabe nada de los consumidores.'), null],
      ),
      Q(
        B('cleanup.policy=compact,delete. Can the latest value of a key disappear?', 'cleanup.policy=compact,delete. ¿Puede desaparecer el último valor de una clave?'),
        [B('Yes: retention can delete segments, including a key’s latest value', 'Sí: la retention puede borrar segments, incluso el último valor de una clave'), B('No: compaction always preserves the latest value', 'No: la compaction siempre conserva el último valor'), B('Only if that latest value is a tombstone; never in any other case', 'Solo si ese último valor es un tombstone; en ningún otro caso puede pasar')],
        0,
        B('With both policies, time or size retention still applies to segments. Compaction alone keeps the latest value; the combination does not promise it.', 'Con las dos políticas, la retention por tiempo o tamaño sigue aplicando a los segments. La compaction sola conserva el último valor; la combinación no lo promete.'),
        [null, B('With delete in the policy too, retention by time or size removes whole segments, whatever they hold.', 'Con delete también en la política, la retention por tiempo o tamaño borra segments enteros, tengan lo que tengan.'), B('A tombstone is one way for a key to go, but not the only one once delete is in the policy.', 'Un tombstone es una forma de que una clave se vaya, pero no la única cuando delete está en la política.')],
      ),
    ],
    [
      prep(16),
      S(
        B('Write a changing table', 'Escribí una tabla que cambia'),
        B('Write A=10, B=20, A=30, then a tombstone for B.', 'Escribí A=10, B=20, A=30 y después un tombstone para B.'),
        run('compact-seed 16'),
        B('Four ACK lines. The last one is the tombstone for B: its value is null, which read prints as <null> in the next steps.', 'Cuatro líneas ACK. La última es el tombstone de B: su valor es nulo, y read lo muestra como <null> en los pasos siguientes.'),
        V(
          'lab16 receives four records, offsets 0 to 3, with keys A, B, A and B. Hover offset 3: key B and value null, the tombstone.',
          'lab16 recibe cuatro mensajes, offsets 0 a 3, con claves A, B, A y B. Pasá el mouse por el offset 3: clave B y valor null, el tombstone.',
        ),
      ),
      S(
        B('Rebuild the table', 'Reconstruí la tabla'),
        B('Apply all retained records in order to an in-memory map.', 'Aplicá todos los mensajes retenidos en orden a un mapa en memoria.'),
        run('table 16'),
        B('A=30; B is absent, even before the cleaner runs.', 'A=30; B no está, incluso antes de que corra la limpieza.'),
        V(
          'Nothing changes: rebuilding the table only reads, and lab16 still ends at offset 4.',
          'No cambia nada: reconstruir la tabla solo lee, y lab16 sigue terminando en el offset 4.',
        ),
      ),
      S(
        B('Observe asynchronous cleanup', 'Observá la limpieza asíncrona'),
        B('After 2 seconds, append another A value to roll the segment. Inspect again after 30 to 60 seconds. Cleaner timing is not a correctness condition.', 'Después de 2 segundos, agregá otro valor de A para rotar el segment. Inspeccioná tras 30 a 60 segundos. El momento de la limpieza no define la corrección.'),
        run('put 16 A 40') + '\n' + run('read 16'),
        B('Older versions may disappear after cleaning. Surviving offsets are unchanged. The reconstructed table still has the latest A.', 'Las versiones viejas pueden desaparecer tras la limpieza. Los offsets restantes no cambian. La tabla sigue teniendo el último A.'),
        V(
          'lab16 receives one more record, key A at offset 4. Compaction does not move the beginning of the partition: P0 still starts at 0, even after the cleaner removes older versions.',
          'lab16 recibe un mensaje más, clave A en el offset 4. La compaction no mueve el comienzo de la partición: P0 sigue empezando en 0, aunque el limpiador borre versiones viejas.',
        ),
      ),
    ],
    'design',
  );

  // 17 The crash between two actions
  add(
    'delivery',
    B('The crash between two actions', 'La caída entre dos acciones'),
    B('Process, commit, crash. The order changes the guarantee.', 'Procesar, confirmar, caer. El orden cambia la garantía.'),
    'crash-timeline',
    [
      F(
        B('Commit before the effect', 'Confirmá antes del efecto'),
        [
          M(
            'The kitchen consumer reads E1 and commits first: the group will resume after E1.',
            'El consumidor de la cocina lee E1 y confirma primero: el grupo va a seguir después de E1.',
            { go: ['commit 1', 'first', [630, 188], 'green'], mark: ['r0', 'first', 'offsets'] },
          ),
          M(
            'It crashes before applying the effect: the order of E1 is never cooked.',
            'Se cae antes de aplicar el efecto: el pedido de E1 nunca se cocina.',
            { mark: ['gap', 'second'], at: 'gap' },
          ),
          M(
            'After the restart it resumes after E1, as the bookmark says.',
            'Después del reinicio sigue después de E1, como dice el señalador.',
            { go: ['offset 1', [630, 188], [135, 412], 'purple'], mark: ['resume', 'r1'], at: 'resume' },
          ),
          M(
            'E1 was processed zero times: that is at most once.',
            'E1 se procesó cero veces: eso es at-most-once, como máximo una vez.',
            { mark: ['r0', 'next', 'result'], at: 'result' },
          ),
        ],
        B('If you commit before you do the work, a crash can lose it.', 'Si confirmás antes de hacer el trabajo, una caída lo puede perder.'),
      ),
      F(
        B('Commit after the effect', 'Confirmá después del efecto'),
        [
          M(
            'Now the other order: the consumer cooks E1 first.',
            'Ahora el otro orden: el consumidor cocina E1 primero.',
            { go: [B('cook E1', 'cocinar E1'), 'consumer', [135, 292]], mark: ['r0', 'first'] },
          ),
          M(
            'It crashes before committing.',
            'Se cae antes de confirmar.',
            { mark: ['gap', 'second'], at: 'gap' },
          ),
          M(
            'After the restart nothing was committed past E1, so the group reads E1 again and cooks it twice: at least once. Duplicates have to be safe.',
            'Después del reinicio no se confirmó nada después de E1, así que el grupo vuelve a leer E1 y lo cocina dos veces: eso es at-least-once, al menos una vez. Los duplicados tienen que ser seguros.',
            { go: ['offset 0', [630, 188], [135, 412], 'purple'], mark: ['r0', 'resume', 'next', 'result'], at: 'result' },
          ),
          M(
            'Auto-commit does not change that: committing the offset and writing the effect are two separate transactions.',
            'El auto-commit no cambia eso: confirmar el offset y escribir el efecto son dos transacciones separadas.',
            { mark: ['first', 'second'], at: 'second' },
          ),
        ],
        B('If you commit after you do the work, a crash can repeat it.', 'Si confirmás después de hacer el trabajo, una caída lo puede repetir.'),
      ),
      F(
        B('Plan for poison events', 'Prepará un plan para los eventos venenosos'),
        [
          M(
            'Some event fails every time: E7 cannot be applied, however often it is retried.',
            'Algún evento falla siempre: E7 no se puede aplicar, por más que se reintente.',
            { go: ['E7', 'r1', [135, 292], 'red'], mark: ['r1', 'first'] },
          ),
          M(
            'After a bounded number of retries, the consumer publishes E7 to a dead letter topic, with the error, and only then commits: the two steps have to be coordinated.',
            'Después de una cantidad acotada de reintentos, el consumidor publica E7 en un dead letter topic, con el error, y recién ahí confirma: los dos pasos tienen que estar coordinados.',
            { go: ['E7', [360, 292], [605, 296]], mark: ['publish', 'dlq', 'commit', 'offsets'] },
          ),
          M(
            'Skipping E7 lets the next events of the same order pass it: that breaks the order of the entity. Decide it on purpose, and give the dead letter topic an owner and a way to replay.',
            'Saltear E7 deja que los eventos siguientes del mismo pedido lo pasen: eso rompe el orden de la entidad. Decidilo a propósito, y dale al dead letter topic un dueño y una forma de reprocesarlo.',
            { go: ['E8', 'r2', [360, 412], 'purple'], mark: ['r2', 'next', 'result'], at: 'result' },
          ),
        ],
        B('A dead letter topic does not fix anything on its own: someone has to look at it and process it again.', 'Un dead letter topic no arregla nada solo: alguien lo tiene que mirar y volver a procesar.'),
      ),
    ],
    B('Switch between a crash and no crash, and in the third scene between the dead letter topic and retrying without end. Compare what the restart reads and how many times E1 is cooked.', 'Alterná entre con caída y sin caída, y en la tercera escena entre el dead letter topic y reintentar sin fin. Compará qué lee el reinicio y cuántas veces se cocina E1.'),
    [
      Q(
        B('An effect succeeds, then the process crashes before committing. What is the risk?', 'El efecto funciona y el proceso cae antes de confirmar. ¿Cuál es el riesgo?'),
        [B('Kafka deletes the input record to avoid repeating it', 'Kafka borra el mensaje de entrada para no repetirlo'), B('The broker rolls back the external effect', 'El broker revierte el efecto externo'), B('The input may be processed again', 'La entrada puede procesarse otra vez')],
        2,
        B('The durable bookmark still points before that record. The external effect is outside Kafka’s offset transaction.', 'El señalador durable sigue antes del mensaje. El efecto externo está fuera de la transacción de offsets de Kafka.'),
        [B('Kafka never deletes a record because of what a consumer did. The record waits at the position that was not committed.', 'Kafka nunca borra un mensaje por lo que hizo un consumidor. El mensaje espera en la posición que no se confirmó.'), B('The broker cannot see or undo effects outside Kafka, like an email or a payment.', 'El broker no puede ver ni deshacer efectos fuera de Kafka, como un mail o un pago.'), null],
      ),
      Q(
        B('The application commits the offset and then crashes before applying the effect. The restart...', 'La aplicación confirma el offset y después cae antes de aplicar el efecto. El reinicio...'),
        [B('Skips that record: at-most-once', 'Saltea ese mensaje: at-most-once'), B('Repeats the effect: at-least-once', 'Repite el efecto: at-least-once'), B('Blocks until the effect is confirmed', 'Se bloquea hasta confirmar el efecto')],
        0,
        B('The bookmark already points past the record, so nobody comes back for it. Committing first trades duplicates for loss.', 'El señalador ya apunta después del mensaje, así que nadie vuelve por él. Confirmar primero cambia duplicados por pérdida.'),
        [null, B('The commit already moved past the record, so the restart never sees it again.', 'El commit ya pasó el mensaje, así que el reinicio no lo vuelve a ver.'), B('Kafka knows nothing about your effect, so it has nothing to wait for.', 'Kafka no sabe nada de tu efecto, así que no tiene nada que esperar.')],
      ),
      Q(
        B('Why is a dead letter topic not a complete answer to poison events?', '¿Por qué un dead letter topic no es una respuesta completa a los eventos venenosos?'),
        [B('Kafka cannot write to two different topics from one and the same application', 'Kafka no puede escribir en dos tópicos distintos desde una misma aplicación a la vez'), B('Dead letter topics are not retained, so their events are lost a while after they arrive', 'Los dead letter topics no se retienen, así que sus eventos se pierden al rato de llegar'), B('Skipping it can break per-key order, and someone must own and replay that topic', 'Saltearlo puede romper el orden por clave, y alguien tiene que cuidar y reprocesar ese tópico')],
        2,
        B('The mechanism is easy; the policy is the work: what to skip, who looks, how it comes back.', 'El mecanismo es fácil; la política es el trabajo: qué se saltea, quién lo mira, cómo vuelve.'),
        [B('One producer can write to any number of topics. The limits of a dead letter topic lie elsewhere.', 'Un productor puede escribir en cualquier cantidad de tópicos. Los límites de un dead letter topic están en otro lado.'), B('A dead letter topic is a topic like any other, with the retention you give it.', 'Un dead letter topic es un tópico como cualquier otro, con la retention que le des.'), null],
      ),
    ],
    [
      prep(17),
      S(
        B('Publish the input', 'Publicá la entrada'),
        B('Write three orders, the input of this lab. Each event has an event ID to make duplicates recognizable.', 'Escribí tres pedidos, la entrada de este laboratorio. Cada evento tiene un ID para poder reconocer duplicados.'),
        run('seed 17'),
        B('Three ACK lines in partition 0, offsets 0 to 2: the events E1, E2 and E3.', 'Tres líneas ACK en la partición 0, offsets 0 a 2: los eventos E1, E2 y E3.'),
        V(
          'lab17 receives three records in P0, offsets 0 to 2.',
          'lab17 recibe tres mensajes en P0, offsets 0 a 2.',
        ),
      ),
      S(
        B('Fail after the effect', 'Fallá después del efecto'),
        B('The client writes the first effect to a separate effects topic, then exits without committing the input. A nonzero exit is intentional.', 'El cliente escribe el primer efecto en otro tópico de efectos y sale sin confirmar la entrada. La salida con error es intencional.'),
        run('delivery crash'),
        B('EFFECT WRITTEN, followed by an intentional failure.', 'EFFECT WRITTEN, seguido de una falla intencional.'),
        V(
          'The group delivery-demo appears with one member, and lab17-effects receives one record. When the client fails, delivery-demo is left with no consumers and without a bookmark in lab17.',
          'Aparece el grupo delivery-demo con un miembro, y lab17-effects recibe un mensaje. Cuando el cliente falla, delivery-demo se queda sin consumidores y sin señalador en lab17.',
        ),
      ),
      S(
        B('Restart and inspect', 'Reiniciá e inspeccioná'),
        B('Run without the injected crash, then compare three things: the input events, the effects and the position of the group. Before you run it, answer the question.', 'Ejecutá sin la caída inyectada y compará tres cosas: los eventos de entrada, los efectos y la posición del grupo. Antes de correrlo, contestá la pregunta.'),
        run('delivery resume') + '\n' + run('read 17') + '\n' + run('read-topic lab17-effects') + '\n' + run('lag 17 delivery-demo'),
        B('read 17: three input events, RECORDS 3. read-topic lab17-effects: four effects, RECORDS 4, with E1 twice. lag: committed=3 end=3 lag=0, so the position alone does not show the duplicate. At-least-once delivery needs duplicate handling.', 'read 17: tres eventos de entrada, RECORDS 3. read-topic lab17-effects: cuatro efectos, RECORDS 4, con E1 dos veces. lag: committed=3 end=3 lag=0, así que la posición sola no muestra el duplicado. La entrega at-least-once necesita manejar duplicados.'),
        V(
          'delivery-demo comes back with one member, lab17-effects receives three more records, four in all, with order-1 at offsets 0 and 1, and the group saves its bookmark at 3 in lab17 before it is left with no consumers.',
          'delivery-demo vuelve con un miembro, lab17-effects recibe tres mensajes más, cuatro en total, con order-1 en los offsets 0 y 1, y el grupo guarda su señalador en 3 en lab17 antes de quedarse sin consumidores.',
        ),
      ),
    ],
    'design',
  );

  // 18 Two different kinds of duplicate
  add(
    'idempotence',
    B('Two different kinds of duplicate', 'Dos clases distintas de duplicado'),
    B('A network retry is not a repeated business request.', 'Reintentar en la red no es lo mismo que repetir un pedido de negocio.'),
    'idempotent-producer',
    [
      F(
        B('Make producer retries safe', 'Hacé seguros los reintentos del productor'),
        [
          M(
            'The idempotent producer numbers what it sends: a producer ID, and sequence number 0 for E42.',
            'El productor idempotente numera lo que manda: un producer ID, y el sequence number 0 para E42.',
            { go: ['E42 · seq 0', 'app', 'sequence'] },
          ),
          M(
            'The broker stores it, but its answer is lost on the way back, so the producer retries the same batch, with the same sequence number.',
            'El broker lo guarda, pero su respuesta se pierde en el camino, así que el productor reintenta el mismo batch, con el mismo sequence number.',
            { go: ['E42 · seq 0', 'sequence', 'broker'], add: [['arrow', 420, 170, 382, 170, 'green', true], ['cross', 400, 170]] },
          ),
          M(
            'The broker already has sequence number 0 from this producer: it keeps one copy and answers as if it were new.',
            'El broker ya tiene el sequence number 0 de este productor: guarda una sola copia y responde como si fuera nueva.',
            { go: [B('retry · seq 0', 'reintento · seq 0'), 'sequence', 'broker'], mark: ['r2'], at: 'stored' },
          ),
          M(
            'enable.idempotence is on by default. It needs acks=all, retries above 0 and at most 5 requests in flight per connection; without it, a retry can even reorder records. If you have to turn it off, max.in.flight.requests.per.connection=1 keeps the order: one request at a time.',
            'enable.idempotence está activo por defecto. Necesita acks=all, retries mayor que 0 y como mucho 5 pedidos en vuelo por conexión; sin él, un reintento puede hasta desordenar mensajes. Si lo tenés que apagar, max.in.flight.requests.per.connection=1 conserva el orden: un pedido por vez.',
            { mark: ['sequence'], at: 'sequence' },
          ),
        ],
        B('Write enable.idempotence=true even though it is on by default: then a setting that contradicts it fails, instead of turning it off in silence.', 'Escribí enable.idempotence=true aunque venga activo: así, un ajuste que lo contradiga falla, en vez de apagarlo en silencio.'),
      ),
      F(
        B('Two send calls are two writes', 'Dos llamadas a send son dos escrituras'),
        [
          M(
            'Now the application itself calls send() again, with the same key and value. For the producer that is a new record, with sequence number 1.',
            'Ahora es la aplicación la que llama otra vez a send(), con la misma clave y el mismo valor. Para el productor es un mensaje nuevo, con sequence number 1.',
            { go: ['E42 · seq 1', 'app', 'sequence', 'red'] },
          ),
          M(
            'The broker stores it: the log now has two copies of the same business event.',
            'El broker lo guarda: el log ahora tiene dos copias del mismo evento de negocio.',
            { go: ['E42 · seq 1', 'broker', 'r3', 'red'], mark: ['r2', 'r3'] },
          ),
          M(
            'The same happens when an application restarts and sends a request again: the idempotence of the producer covers only its own retries.',
            'Lo mismo pasa cuando una aplicación se reinicia y vuelve a mandar un pedido: la idempotencia del productor cubre solo sus propios reintentos.',
            { mark: ['app'], at: [380, 360] },
          ),
        ],
        B('The producer recognizes its own retry, not your repeated order.', 'El productor reconoce su propio reintento, no tu pedido repetido.'),
      ),
      F(
        B('Choose a business identity', 'Elegí una identidad de negocio'),
        [
          M(
            'So the event carries an ID of its own, E42, chosen by the business and not by the producer.',
            'Por eso el evento lleva un ID propio, E42, elegido por el negocio y no por el productor.',
            { mark: ['app'], at: 'app' },
          ),
          M(
            'An idempotent sink saves that ID together with its effect, in one database transaction: both are written, or neither is.',
            'Un sink idempotente guarda ese ID junto con su efecto, en una sola transacción de la base: se escriben los dos, o ninguno.',
            { go: [B('E42 + effect', 'E42 + efecto'), 'sink', 'db', 'green'] },
          ),
          M(
            'When the copy of E42 arrives, a unique constraint on that ID rejects it, and the effect is not applied twice. A set in memory would forget it all on a restart.',
            'Cuando llega la copia de E42, una restricción única sobre ese ID la rechaza, y el efecto no se aplica dos veces. Un conjunto en memoria lo olvidaría todo al reiniciar.',
            { go: [B('E42 again', 'E42 otra vez'), 'sink', 'db', 'red'], add: [['cross', 440, 370]], at: 'db' },
          ),
        ],
        B('Write down the ID and do the work in the same database transaction: both, or neither.', 'Anotá el ID y hacé el trabajo en la misma transacción de base de datos: los dos, o ninguno.'),
      ),
    ],
    B('Switch between a transport retry and a second application send. Compare the stored records.', 'Alterná entre un reintento de transporte y otro envío de la aplicación. Compará lo almacenado.'),
    [
      Q(
        B('With idempotence enabled, you call send() twice with the same value. How many records?', 'Con idempotencia activada, llamás dos veces a send() con el mismo valor. ¿Cuántos mensajes?'),
        [B('Two logical records', 'Dos mensajes lógicos'), B('Always one: the second is a duplicate', 'Siempre uno: el segundo es un duplicado'), B('Zero; duplicate keys are rejected', 'Cero; se rechazan claves repetidas')],
        0,
        B('Idempotence recognizes protocol retries, not the semantic equality of two application sends.', 'La idempotencia reconoce reintentos del protocolo, no la igualdad semántica de dos envíos de la aplicación.'),
        [null, B('Idempotence spots retries of one batch, not equal values sent twice.', 'La idempotencia detecta reintentos de un mismo batch, no valores iguales enviados dos veces.'), B('Keys are never unique in Kafka, with idempotence or without it.', 'En Kafka las claves nunca son únicas, con idempotencia o sin ella.')],
      ),
      Q(
        B('What does the idempotent producer use to recognize a retried batch?', '¿Qué usa el productor idempotente para reconocer un batch reintentado?'),
        [B('The record key, compared with the last one written', 'La clave del mensaje, comparada con la última escrita'), B('A producer ID and sequence numbers', 'Un producer ID y sequence numbers'), B('The event ID inside the value', 'El ID de evento dentro del valor')],
        1,
        B('The broker tracks sequence numbers per producer and partition. It never looks inside your payload.', 'El broker lleva los sequence numbers por productor y partición. Nunca mira dentro de tu contenido.'),
        [B('Many records share a key on purpose; a key cannot tell a retry from a new event.', 'Muchos mensajes comparten clave a propósito; una clave no distingue un reintento de un evento nuevo.'), null, B('The broker never reads values. Recognizing retries uses data that the producer adds to each batch.', 'El broker nunca lee los valores. Reconocer reintentos usa datos que el productor agrega a cada batch.')],
      ),
      Q(
        B('An idempotent sink must...', 'Un sink idempotente tiene que...'),
        [B('Record the event ID and apply the effect in one atomic transaction', 'Guardar el ID del evento y aplicar el efecto en una misma transacción atómica'), B('Keep a set of the IDs it has already seen, in the memory of the process', 'Mantener en la memoria del proceso un set con los IDs que ya vio antes'), B('Rely on the sequence numbers of the idempotent producer', 'Confiar en los sequence numbers del productor idempotente')],
        0,
        B('If the deduplication record and the effect can succeed separately, a crash between them reopens the duplicate.', 'Si el registro de deduplicación y el efecto pueden funcionar por separado, una caída entre ambos reabre el duplicado.'),
        [null, B('A restart empties that set, and two instances keep two sets. The record of what was done must outlive the process.', 'Un reinicio vacía ese conjunto, y dos instancias llevan dos conjuntos. El registro de lo hecho tiene que sobrevivir al proceso.'), B('Those only cover retries between one producer and the broker. A sink sees redeliveries that the producer never knew about.', 'Esos solo cubren reintentos entre un productor y el broker. Un sink ve reentregas que el productor nunca conoció.')],
      ),
    ],
    [
      prep(18),
      S(
        B('Send the same event twice', 'Mandá el mismo evento dos veces'),
        B('The sample uses enable.idempotence=true and two separate send calls.', 'La muestra usa enable.idempotence=true y dos llamadas separadas a send.'),
        run('duplicate 18'),
        B('Two acknowledgments with different offsets.', 'Dos confirmaciones con offsets distintos.'),
        V(
          'lab18 receives two records, offsets 0 and 1, both with key order-42.',
          'lab18 recibe dos mensajes, offsets 0 y 1, los dos con clave order-42.',
        ),
      ),
      S(
        B('Read the evidence', 'Leé la evidencia'),
        B('Inspect both records and their identical event ID.', 'Inspeccioná ambos mensajes y su ID de evento idéntico.'),
        run('read 18'),
        B('Two copies of the same business event.', 'Dos copias del mismo evento de negocio.'),
        V(
          'Hover the two records: the same key, order-42, and the same value, event-E42, at different offsets.',
          'Pasá el mouse por los dos mensajes: la misma clave, order-42, y el mismo valor, event-E42, en offsets distintos.',
        ),
      ),
      S(
        B('Demonstrate application deduplication', 'Probá deduplicar en la aplicación'),
        B('The client builds a transient set of event IDs. This illustrates the decision; it is not a durable sink implementation.', 'El cliente arma un set transitorio de IDs. Ilustra la decisión; no implementa un sink durable.'),
        run('dedup 18'),
        B('One APPLY and one SKIP: the second copy has an ID that was already in the set.', 'Un APPLY y un SKIP: la segunda copia trae un ID que ya estaba en el set.'),
        V(
          'Nothing changes: the deduplication happens in the memory of the client.',
          'No cambia nada: la deduplicación pasa en la memoria del cliente.',
        ),
      ),
    ],
    'producer',
  );

  // 19 Make the boundary atomic
  add(
    'transactions',
    B('Make the boundary atomic', 'Hacé atómico el límite'),
    B('Output records and input offsets can commit together.', 'Los mensajes de salida y offsets de entrada pueden confirmarse juntos.'),
    'exactly-once',
    [
      F(
        B('Begin, write, commit or abort', 'Abrir, escribir, confirmar o abortar'),
        [
          M(
            'When it starts, the kitchen processor calls initTransactions(), once. Then it begins a transaction and writes E1 to two partitions of its output: they become visible together, or not at all.',
            'Al arrancar, el procesador de la cocina llama a initTransactions(), una sola vez. Después empieza una transacción y escribe E1 en dos particiones de su salida: se vuelven visibles juntas, o ninguna.',
            { go: ['E1', 'tx', 'output'], mark: ['output1'] },
          ),
          M(
            'Each instance has its own transactional.id, and has the same one after it restarts. If an old copy with the same ID wakes up, the broker fences it off, and its writes are refused with ProducerFencedException.',
            'Cada instancia tiene su propio transactional.id, y tiene el mismo después de reiniciar. Si se despierta una copia vieja con el mismo ID, el broker la deja afuera, y sus escrituras se rechazan con ProducerFencedException.',
            { go: [B('old instance', 'instancia vieja'), [370, 440], 'tx', 'red'], add: [['cross', 370, 218]], mark: ['coordinator'] },
          ),
          M(
            'If a transaction aborts, its records stay on disk, but read_committed consumers skip them: being there is not being visible. Each commit or abort also writes a marker, which takes an offset: a jump from 202 to 204 is not a lost record.',
            'Si una transacción se aborta, sus mensajes quedan en disco, pero los consumidores read_committed los saltean: estar no es ser visible. Cada commit o abort escribe además una marca, que ocupa un offset: un salto de 202 a 204 no es un mensaje perdido.',
            { mark: ['output', 'output1', 'reader'], at: 'reader' },
          ),
          M(
            'If your code fails halfway, call abortTransaction(). The consumer has already moved on in memory, so take it back with seek() to the last committed offsets, and read again.',
            'Si tu código falla a la mitad, llamá a abortTransaction(). El consumidor ya avanzó en memoria, así que llevalo de vuelta con seek() a los últimos committed offsets, y leé otra vez.',
            { go: ['seek()', 'tx', 'input', 'purple'], mark: ['tx', 'input'] },
          ),
        ],
        B('A record can be in the log and not count: its transaction was cancelled.', 'Un mensaje puede estar en el log y no contar: su transacción se canceló.'),
      ),
      F(
        B('Commit progress with output', 'Confirmá avance junto con salida'),
        [
          M(
            'The processor reads E1 from the input and calls beginTransaction(). The auto-commit of the input is off: enable.auto.commit=false.',
            'El procesador lee E1 de la entrada y llama a beginTransaction(). El auto-commit de la entrada está apagado: enable.auto.commit=false.',
            { go: ['E1', 'input', 'tx', 'purple'] },
          ),
          M(
            'It writes its output with send(). Readers with isolation.level=read_committed do not see it yet; those with the default, read_uncommitted, do.',
            'Escribe su salida con send(). Los lectores con isolation.level=read_committed todavía no la ven; los que usan el valor por defecto, read_uncommitted, sí.',
            { go: [B('output', 'salida'), 'tx', 'output1'] },
          ),
          M(
            'With sendOffsetsToTransaction it also writes the next input offset, 1, with the metadata of the group, as the bookmark of the group.',
            'Con sendOffsetsToTransaction también escribe el offset de entrada siguiente, 1, con los metadatos del grupo, como señalador del grupo.',
            { go: ['next = 1', 'tx', 'offsets', 'green'] },
          ),
          M(
            'commitTransaction() makes the output and the bookmark visible together; an abort discards both. That whole read, process and write protocol is what makes the processing exactly once. Kafka Streams does it for you with processing.guarantee=exactly_once_v2; the default is at_least_once. The older value, exactly_once, was removed in Kafka 4: an application that still has it does not start.',
            'commitTransaction() hace visibles juntos la salida y el señalador; un abort descarta los dos. Todo ese protocolo de leer, procesar y escribir es lo que hace que el procesamiento sea exactly-once. Kafka Streams lo hace por vos con processing.guarantee=exactly_once_v2; por defecto es at_least_once. El valor viejo, exactly_once, se sacó en Kafka 4: una aplicación que todavía lo tiene no arranca.',
            { go: ['commit', 'tx', 'coordinator', 'blue'], mark: ['output', 'offsets'] },
          ),
        ],
        B('The output and the bookmark are committed together: that way each record counts only once.', 'La salida y el señalador se confirman juntos: así cada mensaje cuenta una sola vez.'),
      ),
      F(
        B('Name what is outside', 'Nombrá lo que queda afuera'),
        [
          M(
            'Now suppose the processor also sends an email for each order.',
            'Ahora supongamos que el procesador también manda un email por cada pedido.',
            { go: ['email', 'tx', 'email', 'red'] },
          ),
          M(
            'If the transaction aborts, the email has already left: Kafka transactions cover Kafka records and offsets, not an email, a payment API or a database.',
            'Si la transacción se aborta, el email ya salió: las transacciones de Kafka cubren mensajes y offsets de Kafka, no un email, una API de pagos ni una base de datos.',
            { add: [['cross', 232, 370]], mark: ['email'], at: 'email' },
          ),
          M(
            'And read_committed readers wait behind open transactions, at the last stable offset: a long transaction shows up as lag and latency. Exactly once always names its boundary.',
            'Y los lectores read_committed esperan detrás de las transacciones abiertas, en el last stable offset: una transacción larga se ve como lag y latencia. Exactly-once siempre nombra su límite.',
            { mark: ['reader'], at: 'reader' },
          ),
        ],
        B('When someone says “exactly once”, ask: up to where?', 'Cuando alguien diga «exactly-once», preguntá: ¿hasta dónde?'),
      ),
    ],
    B('Commit or abort a batch. Toggle the isolation level to compare what readers can see.', 'Confirmá o abortá un batch. Alterná el isolation level para comparar qué ven los lectores.'),
    [
      Q(
        B('What can a Kafka transaction atomically include?', '¿Qué puede incluir atómicamente una transacción de Kafka?'),
        [B('Any external payment automatically', 'Cualquier pago externo automáticamente'), B('Kafka output records and consumer offsets', 'Mensajes de salida Kafka y offsets de consumo'), B('All the HTTP calls that the application makes', 'Todas las llamadas HTTP que hace la aplicación')],
        1,
        B('External effects require a separate coordination pattern. Kafka’s atomic boundary covers Kafka records and transactional offset commits.', 'Los efectos externos necesitan otro patrón de coordinación. El límite atómico de Kafka cubre mensajes Kafka y commits transaccionales de offsets.'),
        [B('A Kafka transaction ends at the edge of Kafka; a payment system does not join it.', 'Una transacción de Kafka termina en el borde de Kafka; un sistema de pagos no se suma.'), null, B('An HTTP call happens the moment it is made; an abort cannot take it back.', 'Una llamada HTTP sucede en el momento en que se hace; un abort no puede deshacerla.')],
      ),
      Q(
        B('A read_committed consumer reaches an open transaction. What does it see?', 'Un consumidor read_committed llega a una transacción abierta. ¿Qué ve?'),
        [B('The uncommitted records, each one flagged as still pending', 'Los mensajes sin confirmar, cada uno marcado como todavía pendiente'), B('Only the records of the transactions that were aborted before', 'Solo los mensajes de las transacciones que se abortaron antes'), B('It waits at the last stable offset until the transaction ends', 'Espera en el last stable offset hasta que termine la transacción')],
        2,
        B('That waiting is why read_committed can show more apparent lag and latency than read_uncommitted.', 'Esa espera es la razón por la que read_committed puede mostrar más lag aparente y latencia que read_uncommitted.'),
        [B('read_committed never hands out records whose outcome is unknown; there is no pending flag.', 'read_committed nunca entrega mensajes cuyo resultado no se conoce; no hay ninguna marca de pendiente.'), B('Aborted records are exactly what read_committed filters out.', 'Los mensajes abortados son justamente lo que read_committed filtra.'), null],
      ),
      Q(
        B('What does a stable transactional.id give you across restarts?', '¿Qué te da un transactional.id estable entre reinicios?'),
        [B('Automatic deduplication of business requests', 'Deduplicación automática de pedidos de negocio'), B('Exactly-once delivery to any external system that it calls', 'Entrega exactly-once a cualquier sistema externo que llame'), B('Fencing: an older instance with the same ID is rejected', 'Fencing: una instancia anterior con el mismo ID queda rechazada')],
        2,
        B('Fencing protects the Kafka boundary from a zombie writer. Business deduplication and external effects remain your design.', 'El fencing protege el límite de Kafka de un escritor zombi. La deduplicación de negocio y los efectos externos siguen siendo tu diseño.'),
        [B('A transactional.id identifies a producer, not a business request. Two requests for the same thing are still two.', 'Un transactional.id identifica a un productor, no a un pedido de negocio. Dos pedidos por lo mismo siguen siendo dos.'), B('Transactions cover Kafka writes and offsets only. External systems need idempotency of their own.', 'Las transacciones cubren solo escrituras y offsets de Kafka. Los sistemas externos necesitan su propia idempotencia.'), null],
      ),
    ],
    [
      prep(19),
      S(
        B('Commit and abort', 'Confirmá y abortá'),
        B('One transaction writes COMMITTED, another writes ABORTED then aborts.', 'Una transacción escribe COMMITTED; otra escribe ABORTED y aborta.'),
        run('transactions 19'),
        B('Both writes reach the log; only one transaction commits.', 'Las dos escrituras llegan al log; solo una transacción confirma.'),
        V(
          'lab19 receives two records, offsets 0 and 2, and P0 ends at 4: each transaction also wrote a control record, at 1 and at 3.',
          'lab19 recibe dos mensajes, offsets 0 y 2, y P0 termina en 4: cada transacción escribió además un control record, en 1 y en 3.',
        ),
      ),
      S(
        B('Compare isolation', 'Compará el isolation level'),
        B('Read first without transaction filtering, then with read_committed. Before you run them, answer the question.', 'Leé primero sin filtrar transacciones y después con read_committed. Antes de correrlos, contestá la pregunta.'),
        run('read 19 read_uncommitted') + '\n' + run('read 19 read_committed'),
        B('Uncommitted sees both values. Committed sees only COMMITTED. Offsets may have gaps from control records.', 'Uncommitted ve ambos valores. Committed solo ve COMMITTED. Puede haber huecos de offsets por control records.'),
        V(
          'Nothing changes: reading, with either isolation level, does not write.',
          'No cambia nada: leer, con cualquiera de los dos isolation levels, no escribe.',
        ),
      ),
      S(
        B('Process atomically', 'Procesá atómicamente'),
        B('Write three orders to lab19, the input of the processor. Then run the transactional processor twice: it commits its output and its input offsets together.', 'Escribí tres pedidos en lab19, la entrada del procesador. Después ejecutá dos veces el procesador transaccional: confirma juntos la salida y los offsets de entrada.'),
        run('seed 19') + '\n' + run('eos 19') + '\n' + run('eos 19'),
        B('The second run emits no new output for already committed input. Inspect the source to see sendOffsetsToTransaction.', 'La segunda corrida no genera salida nueva para entradas ya confirmadas. Mirá sendOffsetsToTransaction en el código.'),
        V(
          'lab19 receives three records, offsets 4 to 6. The group eos-19 appears with one member, lab19-output receives four records, offsets 0 to 3, and eos-19 saves its bookmark at 7 in lab19, in the same transaction. The second run adds nothing to lab19-output.',
          'lab19 recibe tres mensajes, offsets 4 a 6. Aparece el grupo eos-19 con un miembro, lab19-output recibe cuatro mensajes, offsets 0 a 3, y eos-19 guarda su señalador en 7 en lab19, en la misma transacción. La segunda corrida no agrega nada a lab19-output.',
        ),
      ),
    ],
    'transactions',
  );

  // 20 A contract that can evolve
  add(
    'schemas',
    B('A contract that can evolve', 'Un contrato que puede evolucionar'),
    B('Bytes need an agreed meaning.', 'Los bytes necesitan un significado acordado.'),
    'schema-registry',
    [
      F(
        B('Separate storage from meaning', 'Separá almacenamiento de significado'),
        [
          M(
            'The writer sends an order as bytes. The broker stores them as they come, and checks none of its fields.',
            'El escritor manda un pedido como bytes. El broker los guarda tal como llegan, y no revisa ninguno de sus campos.',
            { go: ['bytes', 'writer', 'kafka'], mark: ['kafka'] },
          ),
          M(
            'What those bytes mean is the job of a schema: the contract that writer and reader share, with the fields there are and the type of each one.',
            'Qué significan esos bytes es el trabajo de un schema: el contrato que comparten el escritor y el lector, con los campos que hay y el tipo de cada uno.',
            { mark: ['writer', 'reader'], at: [380, 200] },
          ),
          M(
            'Here the bytes are written with Avro, a format that follows the schema: it writes only the values, without the names of the fields. So the bytes alone say nothing: to read them you need the schema. Protobuf and JSON Schema are the other two usual options.',
            'Acá los bytes se escriben con Avro, un formato que sigue el schema: escribe solo los valores, sin los nombres de los campos. Por eso los bytes solos no dicen nada: para leerlos hace falta el schema. Protobuf y JSON Schema son las otras dos opciones habituales.',
            { mark: ['writer', 'reader'], at: 'writer' },
          ),
          M(
            'A schema registry keeps the versions of each schema under a name, the subject: by default the topic plus -value or -key, like orders-value. It checks each new version against a compatibility rule. It is a separate service, not the broker.',
            'Un schema registry guarda las versiones de cada schema bajo un nombre, el subject: por defecto el tópico más -value o -key, como orders-value. Revisa cada versión nueva contra una regla de compatibilidad. Es un servicio aparte, no el broker.',
            { go: ['v1', 'writer', 'registry', 'blue'], mark: ['registry'] },
          ),
        ],
        B('The schema registry is a separate service: the broker does not look at what the records say.', 'El schema registry es un servicio aparte: el broker no mira qué dicen los mensajes.'),
      ),
      F(
        B('Ask who may have to read whose data', 'Preguntá quién puede llegar a leer qué'),
        [
          M(
            'v1 of the order has one field, amount. v2 adds another, currency, with a default value: "EUR". For a while there will be programs with v1 and with v2, and records of both in the topic.',
            'La v1 del pedido tiene un solo campo, amount. La v2 agrega otro, currency, con un valor por defecto: "EUR". Por un tiempo va a haber programas con v1 y con v2, y mensajes de las dos en el tópico.',
            { mark: ['versions'], at: 'versions' },
          ),
          M(
            'Backward compatibility looks back: can a program with the new schema read the records that were written with the old one? Here it can: an old record has no currency, and the reader fills it in with "EUR".',
            'La backward compatibility mira para atrás: ¿un programa con el schema nuevo puede leer los mensajes que se escribieron con el viejo? Acá puede: un mensaje viejo no tiene currency, y el lector lo completa con "EUR".',
            { go: ['{ amount }', 'kafka', 'reader', 'purple'], mark: ['reader'] },
          ),
          M(
            'Forward compatibility looks ahead: can a program that is still on the old schema read the records written with the new one? Here it can: it does not know currency, and ignores it.',
            'La forward compatibility mira para adelante: ¿un programa que sigue con el schema viejo puede leer los mensajes escritos con el nuevo? Acá puede: no conoce currency, y lo ignora.',
            { go: [B('v2 data', 'datos v2'), 'writer', 'kafka'], mark: ['writer'] },
          ),
          M(
            'Full compatibility asks for both. And the transitive modes, such as BACKWARD_TRANSITIVE, compare with every earlier version, not only the last one: that matters to whoever reads a topic from its beginning.',
            'La full compatibility pide las dos. Y los modos transitivos, como BACKWARD_TRANSITIVE, comparan con todas las versiones anteriores, no solo con la última: eso le importa a quien lee un tópico desde el principio.',
            { mark: ['check'], at: 'check' },
          ),
          M(
            'The registry does not know who reads the topic. It compares two schemas, before there is a single record with the new one: it says who could read what. With BACKWARD, update the readers first; with FORWARD, the writers.',
            'El registry no sabe quién lee el tópico. Compara dos schemas, antes de que haya un solo mensaje con el nuevo: dice quién podría leer qué. Con BACKWARD, actualizá primero a los lectores; con FORWARD, a los escritores.',
            { mark: ['registry'], at: 'registry' },
          ),
        ],
        B('Before you change a schema, ask who may one day have to read what: a new program the old records, or an old program the new ones.', 'Antes de cambiar un schema, preguntá quién puede llegar a tener que leer qué: un programa nuevo los mensajes viejos, o un programa viejo los nuevos.'),
      ),
      F(
        B('Evolve deliberately', 'Evolucioná a propósito'),
        [
          M(
            'Adding a field with a default is the safe change: the new reader takes the default in the old records, and the old reader ignores a field it does not know.',
            'Agregar un campo con valor por defecto es el cambio seguro: el lector nuevo toma ese valor en los mensajes viejos, y el lector viejo ignora un campo que no conoce.',
            { mark: ['reader'], at: 'reader' },
          ),
          M(
            'Changing amount from string to int breaks reading in both directions: Avro does not turn one into the other. The check answers INCOMPATIBLE before anything is written. Not every change of type fails: in Avro, an int can be read as a long.',
            'Cambiar amount de string a int rompe la lectura en los dos sentidos: Avro no convierte uno en el otro. La verificación responde INCOMPATIBLE antes de que se escriba nada. No todo cambio de tipo falla: en Avro, un int se puede leer como long.',
            { go: ['amount: int', 'writer', 'registry', 'red'], add: [['card', 540, 330, 200, 70, 'BACKWARD', 'INCOMPATIBLE', 'red']] },
          ),
          M(
            'How does the reader know which schema a value was written with? The serializer puts the schema ID in front of each value. The deserializer asks the registry for the schema with that ID, and only then can it read. Protobuf and JSON Schema travel the same way, but each format has compatibility rules of its own.',
            '¿Cómo sabe el lector con qué schema se escribió un valor? El serializer pone el schema ID delante de cada valor. El deserializer le pide al registry el schema de ese ID, y recién ahí puede leer. Protobuf y JSON Schema viajan igual, pero cada formato tiene sus propias reglas de compatibilidad.',
            { go: [B('schema ID + value', 'schema ID + valor'), 'writer', 'reader'], mark: ['wire'] },
          ),
          M(
            'In Protobuf the bytes carry the number of each field, and not its name. In string discount = 4; the 4 is no value: it is which field that is. If someone deletes it and gives the 4 to coupon, an old record with a discount is read as a coupon, with no error. So a number that was used is never given to another field: it is marked with reserved 4;',
            'En Protobuf los bytes llevan el número de cada campo, y no su nombre. En string discount = 4; el 4 no es un valor: es cuál campo es. Si alguien lo borra y le da el 4 a coupon, un mensaje viejo con un descuento se lee como un cupón, y sin ningún error. Por eso un número que se usó no se le da nunca a otro campo: se marca con reserved 4;',
            { mark: ['writer', 'reader'], at: 'reader' },
          ),
          M(
            'A compatible change can still change what the data means. If amount goes from euros to cents, every check passes and every total is wrong. The check compares schemas, and does not run your consumer: for that, a test reads saved bytes of each old version.',
            'Un cambio compatible igual puede cambiar lo que significan los datos. Si amount pasa de euros a centavos, todas las verificaciones pasan y todos los totales están mal. La verificación compara schemas, y no corre tu consumidor: para eso, una prueba lee bytes guardados de cada versión vieja.',
            { mark: ['reader'], at: 'reader' },
          ),
        ],
        B('A compatible change of the schema does not mean that everyone still understands the same thing.', 'Un cambio compatible del schema no quiere decir que todos sigan entendiendo lo mismo.'),
      ),
      F(
        B('The registry, day by day', 'El registry, día a día'),
        [
          M(
            'A client asks for each schema only once, with GET /schemas/ids, and keeps it in memory. If the registry goes down, whoever was already running goes on reading, and whoever has just started cannot. The registry keeps them in a Kafka topic, _schemas.',
            'Un cliente pide cada schema una sola vez, con GET /schemas/ids, y lo guarda en memoria. Si el registry se cae, el que ya estaba andando sigue leyendo, y el que recién arranca no puede. El registry los guarda en un tópico de Kafka, _schemas.',
            { mark: ['sreg', 'rest'], at: 'sreg' },
          ),
          M(
            'By default a producer registers the schema that it brings, so the first deploy changes the contract and nobody reviews it. With auto.register.schemas=false it only looks for it, and if it is not there, the send fails. The deployment pipeline registers it, the CI/CD process that builds and deploys, such as Jenkins. After the review, POST /compatibility tries it out and stores nothing; then POST /subjects/orders-value/versions registers it, and only then is the application deployed.',
            'Por defecto un productor registra el schema que trae, así que el primer deploy cambia el contrato sin que nadie lo revise. Con auto.register.schemas=false solo lo busca, y si no está, el envío falla. Lo registra el pipeline de despliegue, el proceso de CI/CD que compila y despliega, como Jenkins. Después de la revisión, POST /compatibility lo prueba y no guarda nada; después POST /subjects/orders-value/versions lo registra, y recién ahí se despliega la aplicación.',
            { mark: ['sauto', 'rest'], at: 'sauto' },
          ),
          M(
            'One subject can have a rule of its own, and it wins over the global one. That way only orders-value goes to FORWARD, and the others stay as they were.',
            'Un subject puede tener una regla propia, y le gana a la global. Así solo orders-value pasa a FORWARD, y los demás quedan como estaban.',
            { mark: ['sreg'], at: 'sreg' },
          ),
          M(
            'A topic can carry several types of event. With RecordNameStrategy or TopicRecordNameStrategy, the name of the type goes into the subject, and each one evolves on its own. And if five schemas need the same Money, a schema reference points to only one.',
            'Un tópico puede llevar varios tipos de evento. Con RecordNameStrategy o TopicRecordNameStrategy, el nombre del tipo entra en el subject, y cada uno evoluciona por su cuenta. Y si cinco schemas necesitan el mismo Money, una schema reference apunta a uno solo.',
            { mark: ['snames', 'srefs'], at: 'snames' },
          ),
          M(
            'When it reads, the Avro deserializer gives you a GenericRecord, where you ask for the fields by name. With specific.avro.reader=true it gives you the class that your build generated.',
            'Al leer, el deserializer de Avro te da un GenericRecord, donde pedís los campos por su nombre. Con specific.avro.reader=true te da la clase que generó tu build.',
            { mark: ['sspec'], at: 'sspec' },
          ),
        ],
        B('Let the deployment pipeline register the schemas, and not the first producer that brings them.', 'Que los schemas los registre el pipeline de despliegue, y no el primer productor que los trae.'),
      ),
    ],
    B('From scene 2 on, choose the change of v2 and the compatibility rule, and say why before you look. Currency with a default passes all three. Without the default it passes only FORWARD: a new reader has nothing to put in the old records. Removing amount passes only BACKWARD: the new reader ignores it, but the old one needs it, and v1 gives it no default. From string to int passes none.', 'Desde la escena 2, elegí el cambio de v2 y la regla de compatibilidad, y decí por qué antes de mirar. Currency con valor por defecto pasa las tres. Sin ese valor pasa solo FORWARD: un lector nuevo no tiene qué poner en los mensajes viejos. Quitar amount pasa solo BACKWARD: el lector nuevo lo ignora, pero el viejo lo necesita, y la v1 no le da un valor por defecto. De string a int no pasa ninguna.'),
    [
      Q(
        B('Backward compatibility asks whether…', 'La backward compatibility pregunta si…'),
        [B('The old reader can read new data', 'El lector viejo puede leer datos nuevos'), B('The new reader can read old data', 'El lector nuevo puede leer datos viejos'), B('The broker can parse JSON', 'El broker puede interpretar JSON')],
        1,
        B('Backward: new reader, old writer data. The lab asks the checker that comes with Avro, so it needs no schema registry.', 'Backward: lector nuevo, datos del escritor viejo. El laboratorio le pregunta al verificador que viene con Avro, así que no necesita un schema registry.'),
        [B('That is the other direction, called forward compatibility.', 'Esa es la otra dirección, que se llama forward compatibility.'), null, B('Compatibility is about the readers and writers of a schema; the broker parses no values.', 'La compatibilidad trata de lectores y escritores de un schema; el broker no interpreta valores.')],
      ),
      Q(
        B('You add a field with a default to an Avro schema. Can the new reader read old data?', 'Agregás un campo con valor por defecto a un schema de Avro. ¿El lector nuevo puede leer datos viejos?'),
        [B('Yes: the default fills the field that old data lack', 'Sí: el valor por defecto completa el campo que no tienen los datos viejos'), B('No: any new field breaks compatibility with old data', 'No: cualquier campo nuevo rompe la compatibilidad con los datos viejos'), B('Only if the registry is in FORWARD compatibility mode', 'Solo si el schema registry está en modo de forward compatibility')],
        0,
        B('That is the classic safe evolution. Removing the default, or changing a type, is where it breaks.', 'Esa es la evolución segura clásica. Sacar el valor por defecto, o cambiar un tipo, es donde se rompe.'),
        [null, B('A new field breaks old data only when the reader has no value to put there.', 'Un campo nuevo rompe los datos viejos solo cuando el lector no tiene qué valor poner ahí.'), B('The registry mode only decides which changes it accepts; reading old data depends on the schemas themselves.', 'El modo del schema registry solo decide qué cambios acepta; leer datos viejos depende de los propios schemas.')],
      ),
      Q(
        B('You produce bytes that do not match the schema straight to a topic. What does the broker do?', 'Publicás bytes que no cumplen el schema directo en un tópico. ¿Qué hace el broker?'),
        [B('It stores them: the checks live in serializers and consumers', 'Los guarda: los controles viven en los serializers y los consumidores'), B('It rejects them with a schema error before writing', 'Los rechaza con un error de schema antes de escribir'), B('It converts them to the schema registered for that topic first', 'Los convierte primero al schema que está registrado para el tópico')],
        0,
        B('The broker stores bytes. A schema registry and validating serializers are ecosystem components, not the broker.', 'El broker guarda bytes. Un schema registry y serializers que validan son componentes del ecosistema, no el broker.'),
        [null, B('A broker never looks up a schema before writing; to it, a value is bytes.', 'Un broker nunca consulta un schema antes de escribir; para él, un valor son bytes.'), B('A broker never rewrites the bytes it receives; converting them would need the schema, which it does not use.', 'Un broker nunca reescribe los bytes que recibe; convertirlos requeriría el schema, que no usa.')],
      ),
    ],
    [
      prep(20),
      S(
        B('Check the compatible change', 'Verificá el cambio compatible'),
        B('Avro comes with a checker. The client asks it whether a program with v2, which adds currency with a default, can read data written with v1. The two schemas are in the code of the kit.', 'Avro viene con un verificador. El cliente le pregunta si un programa con la v2, que agrega currency con un valor por defecto, puede leer datos escritos con la v1. Los dos schemas están en el código del kit.'),
        run('schema compatible'),
        B('COMPATIBLE. A schema registry in BACKWARD mode asks this same question before it accepts a version.', 'COMPATIBLE. Un schema registry en modo BACKWARD hace esta misma pregunta antes de aceptar una versión.'),
        V(
          'Nothing changes: the check runs in the client, without the cluster.',
          'No cambia nada: la verificación corre en el cliente, sin el clúster.',
        ),
      ),
      S(
        B('Break the contract', 'Rompé el contrato'),
        B('Now v2 changes the type of amount: from a string to a record, which in Avro is a value with fields of its own and has nothing to do with a Kafka record.', 'Ahora la v2 cambia el tipo de amount: de string a record, que en Avro es un valor con campos propios y no tiene nada que ver con un mensaje de Kafka.'),
        run('schema incompatible'),
        B('INCOMPATIBLE, with the reason: the types do not match.', 'INCOMPATIBLE, con el motivo: los tipos no coinciden.'),
        V(
          'Nothing changes either: the incompatible schema never reaches Kafka.',
          'Tampoco cambia nada: el schema incompatible nunca llega a Kafka.',
        ),
      ),
      S(
        B('Prove the broker is not the validator', 'Probá que el broker no valida'),
        B('Write a plain text, not-avro, to lab20, without going through any Avro serializer. Nobody checks it.', 'Escribí un texto común, not-avro, en lab20, sin pasar por ningún serializer de Avro. Nadie lo revisa.'),
        run('put 20 order-1 not-avro') + '\n' + run('read 20'),
        B('Kafka stores the value. Contract enforcement belongs in serializers, consumers and your governance.', 'Kafka guarda el valor. El contrato se hace cumplir en serializers, consumidores y tus controles.'),
        V(
          'lab20 receives one record; hover it to see its value, not-avro, stored as it came.',
          'lab20 recibe un mensaje; pasá el mouse para ver su valor, not-avro, guardado como llegó.',
        ),
      ),
    ],
    'schema',
  );

  // 21 Move data without a custom loop
  add(
    'connect',
    B('Kafka Connect: move data without programming', 'Kafka Connect: mové datos sin programar'),
    B('Kafka Connect copies data between Kafka and other systems. You configure it, and it does the copying.', 'Kafka Connect copia datos entre Kafka y otros sistemas. Vos lo configurás, y él copia.'),
    'connect-standalone',
    [
      F(
        B('A program already written, in four pieces', 'Un programa ya escrito, en cuatro piezas'),
        [
          M(
            'The café has orders in a text file, and it wants them in a topic. You could write a program that reads the file and produces them, and then another one for each system that comes up.',
            'El café tiene pedidos en un archivo de texto, y los quiere en un tópico. Podrías escribir un programa que lea el archivo y los produzca, y después otro por cada sistema que aparezca.',
            { mark: ['file', 'lab21'], at: 'file' },
          ),
          M(
            'Kafka Connect is that program, already written. It comes with Kafka, and you give it a configuration, not code. It runs in a process of its own, apart from the brokers: a Connect worker. Someone starts it, someone stops it, and it can crash.',
            'Kafka Connect es ese programa, ya escrito. Viene con Kafka, y vos le das una configuración, no código. Corre en un proceso propio, aparte de los brokers: un Connect worker. Alguien lo arranca, alguien lo detiene, y se puede caer.',
            { mark: ['worker'], look: ['worker'], at: [370, 330] },
          ),
          M(
            'The connector is not another process. It is a configuration with a name, and this one says: read this file and write it to lab21. Running in the Connect worker, it decides how to split the work and creates the tasks. A single file gives one task.',
            'El connector no es otro proceso. Es una configuración con un nombre, y esta dice: leé este archivo y escribilo en lab21. Corriendo en el Connect worker, decide cómo repartir el trabajo y crea las tareas. Un solo archivo da una tarea.',
            { go: [B('creates', 'crea'), 'connector', 'task', 'blue'], mark: ['connector'], at: 'connector' },
          ),
          M(
            'The task is the one that moves data. Task 0 reads a new line of the file, and the converter turns it into bytes for Kafka. There is one converter for the key, one for the value and one for the headers, header.converter. JsonConverter wraps each record in an object with schema and payload, unless schemas.enable is false: a sink that needs the type of each field needs that schema. For Avro it is AvroConverter, made by Confluent, and it also needs value.converter.schema.registry.url.',
            'La tarea es la que mueve los datos. La tarea 0 lee una línea nueva del archivo, y el converter la transforma en bytes para Kafka. Hay un converter para la clave, uno para el valor y uno para los headers, header.converter. JsonConverter envuelve cada mensaje en un objeto con schema y payload, salvo que schemas.enable sea false: un sink que necesita el tipo de cada campo necesita ese schema. Para Avro es AvroConverter, que es de Confluent, y necesita además value.converter.schema.registry.url.',
            { go: ['line 1', 'file', 'task'], mark: ['converter'] },
          ),
          M(
            'The record lands in lab21: this connector is a source, which imports. A sink exports, the other way. MirrorMaker 2, which copies topics between clusters, is built on Connect too.',
            'El mensaje cae en lab21: este connector es un source, que importa. Un sink exporta, en el sentido contrario. MirrorMaker 2, que copia tópicos entre clústeres, también está hecho sobre Connect.',
            { go: [B('record', 'mensaje'), 'converter', [700.5, 249.5]], add: [['rec', 671, 228, 'line 1', '1', 'orange']] },
          ),
        ],
        B('The Connect worker is the process, the connector says what to copy, and its tasks copy it.', 'El Connect worker es el proceso, el connector dice qué copiar, y sus tareas lo copian.'),
      ),
      F(
        B('Keep coordination durable', 'Hacé durable la coordinación'),
        [
          M(
            'A source has to remember how far it read the file: its source offset.',
            'Un source tiene que recordar hasta dónde leyó el archivo: su source offset.',
            { go: ['line 1', 'task', 'offsets', 'blue'] },
          ),
          M(
            'Distributed Connect workers keep it in internal Kafka topics, with the configurations and the statuses of the connectors. Standalone mode, the one of this lab, keeps it in a local file, offset.storage.file.filename.',
            'Los Connect workers distribuidos lo guardan en tópicos internos de Kafka, con las configuraciones y los estados de los connectors. El modo standalone, el de este laboratorio, lo guarda en un archivo local, offset.storage.file.filename.',
            { mark: ['offsets'], at: 'offsets' },
          ),
          M(
            'In a distributed cluster, exactly.once.source.support=enabled, in every Connect worker, writes the records and their source offset in one transaction. If the connector supports it, a crash repeats nothing.',
            'En un clúster distribuido, exactly.once.source.support=enabled, en todos los Connect workers, escribe los mensajes y su source offset en una sola transacción. Si el connector lo admite, una caída no repite nada.',
            { go: [B('one transaction', 'una transacción'), 'offsets', 'lab21', 'blue'], mark: ['task'] },
          ),
          M(
            'A sink, instead, tracks its progress as the offsets of a consumer group, in __consumer_offsets: the position in the source and the offset in Kafka are two different coordinates.',
            'Un sink, en cambio, registra su avance como los offsets de un consumer group, en __consumer_offsets: la posición en el source y el offset en Kafka son dos coordenadas distintas.',
            { go: [B('group offset', 'offset de grupo'), 'lab21', [620, 412], 'purple'], add: [['text', 620, 432, B('a sink: offsets of a consumer group', 'un sink: offsets de un grupo'), 12, 'purple']] },
          ),
        ],
        B('How far you read the file and which offset the record got in Kafka are two different numbers.', 'Hasta dónde leíste el archivo y qué offset recibió el mensaje en Kafka son dos números distintos.'),
      ),
      F(
        B('Inspect the tasks too', 'Inspeccioná también las tareas'),
        [
          M(
            'The connector says RUNNING.',
            'El connector dice RUNNING.',
            { mark: ['connector'], at: 'connector' },
          ),
          M(
            'But task 0 failed on a line it could not convert. The connector stays RUNNING while its task is FAILED.',
            'Pero la tarea 0 falló en una línea que no pudo convertir. El connector sigue en RUNNING mientras su tarea está en FAILED.',
            { go: ['line 2', 'file', 'task', 'red'], add: [['card', 190, 214, 160, 70, B('Task 0', 'Tarea 0'), 'FAILED', 'red'], ['cross', 334, 230]] },
          ),
          M(
            'So check the tasks too, with GET /connectors/{name}/status: their state, their error traces, the progress in the source, and whether records really arrive in lab21.',
            'Así que mirá también las tareas, con GET /connectors/{name}/status: su estado, sus trazas de error, el avance del source, y si de verdad llegan mensajes a lab21.',
            { mark: ['task', 'connector'], at: 'task' },
          ),
        ],
        B('A green connector is not proof that records are moving.', 'Un connector en verde no prueba que estén pasando mensajes.'),
      ),
      F(
        B('A sink goes the other way', 'Un sink va al revés'),
        [
          M(
            'The task of a sink reads a topic and writes to another system. It reads as a consumer group, called connect- and the name of the connector. With another name it is another group, and it starts from the beginning. To load it all again with the same name: PUT /stop, DELETE /offsets and PUT /resume.',
            'La tarea de un sink lee un tópico y escribe en otro sistema. Lee como un consumer group, que se llama connect- más el nombre del connector. Con otro nombre es otro grupo, y empieza desde el principio. Para cargar todo de nuevo con el mismo nombre: PUT /stop, DELETE /offsets y PUT /resume.',
            { go: ['orders', 'src', [270, 132], 'purple'], mark: ['src', 'stask'], at: 'stask' },
          ),
          M(
            'It writes in batches, and commits after that. If it crashes in between, it writes those 200 rows again. With an upsert by key, the table stays the same.',
            'Escribe en lotes, y después confirma. Si se cae en el medio, escribe otra vez esas 200 filas. Con un upsert por clave, la tabla queda igual.',
            { go: [B('200 rows', '200 filas'), 'stask', [535, 132]], mark: ['stask', 'sdb', 'supsert'], at: 'supsert' },
          ),
          M(
            'If its lag grows, look at put-batch-avg-time-ms: how long the other system takes to accept a batch. If it goes up, the slow one is the database, and not Kafka.',
            'Si su lag crece, mirá put-batch-avg-time-ms: cuánto tarda el otro sistema en aceptar un lote. Si sube, la lenta es la base, y no Kafka.',
            { mark: ['sslow', 'sdb'], at: 'sslow' },
          ),
          M(
            'If the database can take more, raise tasks.max, up to the number of partitions. Each partition goes to one task only, so the order of a key is kept. A higher consumer.override.max.poll.records makes each batch larger.',
            'Si la base puede recibir más, subí tasks.max, hasta la cantidad de particiones. Cada partición va a una sola tarea, así que el orden de una clave se conserva. Un consumer.override.max.poll.records más alto agranda cada lote.',
            { mark: ['stasks', 'src'], at: 'stasks' },
          ),
        ],
        B('A sink can write the same thing twice: the other system has to stand it.', 'Un sink puede escribir lo mismo dos veces: el otro sistema lo tiene que soportar.'),
      ),
    ],
    B('Select the Connect worker, the connector, the task and the converter, one by one. Then fail the task and compare its state with the state of the connector.', 'Seleccioná el Connect worker, el connector, la tarea y el converter, de a uno. Después hacé fallar la tarea y compará su estado con el del connector.'),
    [
      Q(
        B('The connector status is RUNNING. Is the pipeline healthy?', 'El connector dice RUNNING. ¿La integración está sana?'),
        [B('Always: RUNNING means that records are flowing through it', 'Siempre: RUNNING quiere decir que pasan mensajes'), B('Not necessarily; inspect tasks and data progress', 'No necesariamente; revisá tareas y avance'), B('Only if the cluster has a single Connect worker', 'Solo si el clúster tiene un único Connect worker')],
        1,
        B('Connector lifecycle and task execution have separate status. Real data progress is the end-to-end check.', 'El ciclo de vida del connector y la ejecución de tareas tienen estados separados. El avance real verifica el flujo completo.'),
        [B('A connector can be RUNNING while a task failed or no new data arrive. Status is not throughput.', 'Un connector puede estar RUNNING mientras una tarea falló o no llegan datos nuevos. El estado no es el caudal.'), null, B('The number of Connect workers does not change what RUNNING means. The question is the same with one or with ten.', 'La cantidad de Connect workers no cambia lo que significa RUNNING. La pregunta es la misma con uno o con diez.')],
      ),
      Q(
        B('Where does a distributed Connect cluster keep connector configurations and source progress?', '¿Dónde guarda un clúster Connect distribuido las configuraciones de connectors y el avance de los sources?'),
        [B('In a local file on each Connect worker', 'En un archivo local de cada Connect worker'), B('In the consumer group of the sink', 'En el consumer group del sink'), B('In internal Kafka topics', 'En tópicos internos de Kafka')],
        2,
        B('Standalone mode uses local files, which is what this lab runs. Distributed Connect workers coordinate through Kafka itself.', 'El modo standalone usa archivos locales, que es lo que corre este laboratorio. Los Connect workers distribuidos se coordinan a través del propio Kafka.'),
        [B('That is standalone mode. Distributed Connect workers must share their state, so a local file would not do.', 'Ese es el modo standalone. Los Connect workers distribuidos tienen que compartir su estado, así que un archivo local no sirve.'), B('The group of a sink only holds its read offsets. Configurations and source progress need a shared store.', 'El grupo de un sink guarda solo sus offsets de lectura. Las configuraciones y el avance de los sources necesitan un almacén compartido.'), null],
      ),
      Q(
        B('What does a converter do?', '¿Qué hace un converter?'),
        [B('Splits a connector into tasks that run on the Connect workers', 'Divide un connector en tareas que corren en los Connect workers'), B('Translates between Connect’s data representation and Kafka bytes', 'Traduce entre la representación de datos de Connect y los bytes de Kafka'), B('Reads lines from the source file and sends each one as a record', 'Lee líneas del archivo de origen y manda cada una como un mensaje')],
        1,
        B('Connect worker, connector, task and converter are four roles. Mixing them up is the usual reason to look for a failure in the wrong place.', 'Connect worker, connector, tarea y converter son cuatro funciones. Confundirlas es el motivo habitual de buscar una falla en el lugar equivocado.'),
        [B('The connector itself decides its tasks. A converter works on each record, not on the division of work.', 'El propio connector decide sus tareas. Un converter trabaja sobre cada mensaje, no sobre el reparto del trabajo.'), null, B('Reading the source is the job of the task. The converter only deals with the format of each record.', 'Leer el source es trabajo de la tarea. El converter solo se ocupa del formato de cada mensaje.')],
      ),
    ],
    [
      prep(21),
      S(
        B('Start a Connect worker with one connector', 'Arrancá un Connect worker con un connector'),
        B('This command starts a container with a Connect worker: a process that stays running. When it starts, it reads the file below, and that is the connector: read input.txt and write each line to lab21. The Docker volume of the container keeps input.txt and how far it was read, so after a restart it goes on from there.', 'Este comando levanta un contenedor con un Connect worker: un proceso que queda andando. Al arrancar lee el archivo de abajo, y eso es el connector: leé input.txt y escribí cada línea en lab21. El volumen de Docker del contenedor guarda input.txt y hasta dónde se leyó, así que después de un reinicio sigue desde ahí.'),
        'docker compose --profile connect up -d connect',
        B('The container of the Connect worker starts. Its REST API listens on port 8083, inside the Docker network.', 'Arranca el contenedor del Connect worker. Su API REST escucha en el puerto 8083, adentro de la red de Docker.'),
        V(
          'Nothing changes yet in lab21: input.txt is empty, so the task has nothing to read.',
          'Todavía no cambia nada en lab21: input.txt está vacío, así que la tarea no tiene nada para leer.',
        ),
      ),
      S(
        B('Append a line', 'Agregá una línea'),
        B('Append a line to input.txt, the file that the connector names. append.sh, a small script of the kit, does only that: it plays the part of another system that writes to the file. The task sees the new line and writes it to lab21.', 'Agregá una línea a input.txt, el archivo que nombra el connector. append.sh, un script chico del kit, hace solo eso: hace de otro sistema que escribe en el archivo. La tarea ve la línea nueva y la escribe en lab21.'),
        'docker compose exec connect sh /course/connect/append.sh',
        B('One line appended. A moment later the task writes it to lab21.', 'Se agregó una línea. Un momento después la tarea la escribe en lab21.'),
        V(
          'lab21 receives one record, with no key: the line, written by the task.',
          'lab21 recibe un mensaje, sin clave: la línea, escrita por la tarea.',
        ),
      ),
      S(
        B('Inspect task and data', 'Inspeccioná tarea y datos'),
        B('Ask the Connect worker, through its REST API, for the state of the connector and of its task. Then read lab21.', 'Preguntale al Connect worker, por su API REST, el estado del connector y el de su tarea. Después leé lab21.'),
        run('connect-status') + '\n' + run('read 21'),
        B('Two states, one of the connector and one of its task, both RUNNING, and the line as a record of lab21. If the Connect worker is still starting, repeat after a few seconds.', 'Dos estados, uno del connector y uno de su tarea, los dos RUNNING, y la línea como un mensaje de lab21. Si el Connect worker todavía está arrancando, repetí después de unos segundos.'),
      ),
      S(
        B('Stop the Connect worker', 'Detené el Connect worker'),
        B('Release memory before continuing. The connector and its task stop with their Connect worker; how far the file was read stays in the volume.', 'Liberá memoria antes de seguir. El connector y su tarea se detienen con su Connect worker; hasta dónde se leyó el archivo queda en el volumen.'),
        'docker compose --profile connect stop connect',
        B('The Connect worker stops; Kafka stays up.', 'El Connect worker se detiene; Kafka sigue funcionando.'),
        V(
          'The three brokers stay up, and lab21 keeps its record.',
          'Los tres brokers siguen arriba, y lab21 conserva su mensaje.',
        ),
      ),
    ],
    'connect',
  );

  // 22 Configure and deploy a connector
  add(
    'connect-deploy',
    B('Kafka Connect: configure and deploy a connector', 'Kafka Connect: configurá y desplegá un connector'),
    B('Distributed Connect workers, a REST API, and a plan for the record that fails.', 'Connect workers distribuidos, una API REST y un plan para el mensaje que falla.'),
    'connect-distributed',
    [
      F(
        B('Many Connect workers, one cluster', 'Varios Connect workers, un clúster'),
        [
          M(
            'In distributed mode, Connect workers with the same group.id form one Connect cluster: here a second one joins.',
            'En modo distribuido, los Connect workers con el mismo group.id forman un clúster de Connect: acá se suma un segundo.',
            { go: [B('joins', 'entra'), [748, 110], 'worker2', 'blue'], mark: ['worker2'] },
          ),
          M(
            'They keep the configurations, the source offsets and the statuses of the connectors in three Kafka topics. The three are compacted, and the one of the configurations has a single partition.',
            'Guardan las configuraciones, los source offsets y los estados de los connectors en tres tópicos de Kafka. Los tres son compactados, y el de las configuraciones tiene una sola partición.',
            { go: [B('state', 'estado'), 'connector', 'internal', 'green'], mark: ['internal'] },
          ),
          M(
            'They share the connectors and their tasks among themselves. If a Connect worker dies, the connectors still exist, and another Connect worker takes over the tasks.',
            'Se reparten los connectors y sus tareas. Si un Connect worker se cae, los connectors siguen existiendo, y otro Connect worker toma las tareas.',
            { go: [B('Task 0', 'Tarea 0'), 'task', 'worker2', 'blue'] },
          ),
          M(
            'They wait a while first, in case it comes back: scheduled.rebalance.max.delay.ms, five minutes by default. Until then, its tasks run nowhere.',
            'Antes esperan un rato, por si vuelve: scheduled.rebalance.max.delay.ms, cinco minutos por defecto. Hasta entonces, sus tareas no corren en ningún lado.',
            { mark: ['worker1', 'worker2'], at: 'worker2' },
          ),
          M(
            'A connector is no longer a local file: its configuration goes to the REST API of the cluster.',
            'Un connector ya no es un archivo local: su configuración va a la API REST del clúster.',
            { go: ['PUT /config', 'rest', 'connector', 'blue'] },
          ),
        ],
        B('Standalone keeps its state in files; distributed keeps it in Kafka.', 'Standalone guarda su estado en archivos; distribuido lo guarda en Kafka.'),
      ),
      F(
        B('A connector is a configuration', 'Un connector es una configuración'),
        [
          M(
            'PUT /connectors/orders-file/config creates the connector, or updates it; connector.class chooses the plugin. If it was running, its tasks restart with the new configuration and go on from where they were.',
            'PUT /connectors/orders-file/config crea el connector, o lo actualiza; connector.class elige el plugin. Si ya corría, sus tareas se reinician con la configuración nueva y siguen desde donde estaban.',
            { go: ['PUT', 'rest', 'connector', 'blue'] },
          ),
          M(
            'tasks.max is only a ceiling: this file connector creates a single task.',
            'tasks.max es solo un techo: este connector de archivo crea una sola tarea.',
            { mark: ['task'], at: 'task' },
          ),
          M(
            'Each line goes through the SMTs, small changes to one record at a time, in order: HoistField wraps it in a field, line, and InsertField adds another, origin. Other SMTs: RegexRouter changes the topic by a regular expression, ReplaceField drops or renames fields, and MaskField hides a value.',
            'Cada línea pasa por los SMT, cambios chicos de a un mensaje por vez, en orden: HoistField la envuelve en un campo, line, e InsertField agrega otro, origin. Otros SMT: RegexRouter cambia el tópico según una expresión regular, ReplaceField saca o renombra campos, y MaskField tapa un valor.',
            { go: ['{ line, origin }', 'task', 'converter'], mark: ['smt'] },
          ),
          M(
            'The order is the one of the list, transforms=wrap,tag: the second one sees what the first one left. A predicate, such as RecordIsTombstone, applies an SMT to some records only, and with negate=true, to all the others.',
            'El orden es el de la lista, transforms=wrap,tag: el segundo ve lo que dejó el primero. Un predicado, como RecordIsTombstone, aplica un SMT solo a algunos mensajes, y con negate=true, a todos los demás.',
            { mark: ['smt'], at: 'smt' },
          ),
          M(
            'Then the converter, set in the configuration of this connector, turns the record into bytes for Kafka.',
            'Después el converter, definido en la configuración de este connector, transforma el mensaje en bytes para Kafka.',
            { go: [B('record', 'mensaje'), 'converter', 'topic'] },
          ),
        ],
        B('tasks.max is a maximum: the connector may create fewer tasks.', 'tasks.max es un máximo: el connector puede crear menos tareas.'),
      ),
      F(
        B('Decide what a failed record does', 'Decidí qué hace un mensaje que falla'),
        [
          M(
            'Now a sink reads a topic, and one record cannot be converted: not-json.',
            'Ahora un sink lee un tópico, y un mensaje no se puede convertir: not-json.',
            { go: ['not-json', 'topic', 'sinktask', 'red'] },
          ),
          M(
            'By default errors.tolerance is none: the first record like that fails the task, which stays FAILED until someone restarts it.',
            'Por defecto errors.tolerance es none: el primer mensaje así hace fallar la tarea, que queda en FAILED hasta que alguien la reinicia.',
            { add: [['card', 410, 212, 298, 56, B('Sink task 0', 'Tarea 0 del sink'), 'FAILED', 'red'], ['cross', 690, 240]], at: 'sinktask' },
          ),
          M(
            'With errors.tolerance=all the task skips the record and goes on. In a sink, errors.deadletterqueue.topic.name also copies each skipped record to a topic, so nothing is lost in silence. Try it before production: send a record that cannot be converted, and look for it there.',
            'Con errors.tolerance=all la tarea saltea el mensaje y sigue. En un sink, errors.deadletterqueue.topic.name además copia cada mensaje salteado a un tópico, así nada se pierde en silencio. Probalo antes de producción: mandá un mensaje que no se pueda convertir y buscalo ahí.',
            { go: ['not-json', 'sinktask', 'dlq'], add: [['card', 410, 212, 298, 56, B('Sink task 0', 'Tarea 0 del sink'), 'RUNNING', 'purple']], mark: ['dlq'] },
          ),
          M(
            'With errors.deadletterqueue.context.headers.enable=true, each copy also says why it failed, in its headers.',
            'Con errors.deadletterqueue.context.headers.enable=true, cada copia dice además por qué falló, en sus headers.',
            { mark: ['dlq'], at: 'dlq' },
          ),
          M(
            'Some errors go away on their own, such as a Schema Registry that takes a moment to answer. errors.retry.timeout says for how long to try again. By default it is 0: no retry.',
            'Algunos errores se van solos, como un Schema Registry que tarda un momento en contestar. errors.retry.timeout dice durante cuánto tiempo probar otra vez. Por defecto es 0: no reintenta.',
            { mark: ['sinktask'], at: 'sinktask' },
          ),
        ],
        B('Tolerating errors without a dead letter topic loses records in silence.', 'Tolerar errores sin un dead letter topic pierde mensajes en silencio.'),
      ),
      F(
        B('Whose setting is it?', '¿De quién es cada opción?'),
        [
          M(
            'Each Connect worker has a file. It has the group.id and the names of the three topics: config.storage.topic, offset.storage.topic and status.storage.topic. Another cluster on the same Kafka needs others. With ACLs, its user reads and writes those topics, and reads its group.',
            'Cada Connect worker tiene un archivo. Ahí están el group.id y los nombres de los tres tópicos: config.storage.topic, offset.storage.topic y status.storage.topic. Otro clúster en el mismo Kafka necesita otros. Con ACL, su usuario lee y escribe esos tópicos, y lee su grupo.',
            { mark: ['wcluster'], at: 'wcluster' },
          ),
          M(
            'plugin.path says where the plugins are, and each plugin has to be in every Connect worker. To change its version with no outage: copy it to all of them, restart one, check its tasks, and go on with the next.',
            'plugin.path dice dónde están los plugins, y cada plugin tiene que estar en todos los Connect workers. Para cambiar su versión sin cortes: copialo en todos, reiniciá uno, mirá sus tareas, y seguí con el próximo.',
            { mark: ['wplugin', 'wnext'], at: 'wplugin' },
          ),
          M(
            'What is of one connector goes in its configuration. topics.regex takes every topic that matches, the future ones too. consumer.override.max.poll.records changes the consumer of that sink, and of no other.',
            'Lo que es de un connector va en su configuración. topics.regex toma todos los tópicos que coinciden, también los futuros. consumer.override.max.poll.records cambia el consumidor de ese sink, y de ningún otro.',
            { mark: ['ctopics', 'cover'], at: 'cover' },
          ),
          M(
            'A password does not go there: whoever can call the REST API would read it. A config provider leaves a reference, and each Connect worker reads the value from its place.',
            'Una contraseña no va ahí: la leería quien pueda llamar a la API REST. Un config provider deja una referencia, y cada Connect worker lee el valor de su lugar.',
            { mark: ['csecret'], at: 'csecret' },
          ),
          M(
            'Before you deploy it, PUT /connector-plugins/{class}/config/validate tries the configuration out, says what is wrong and creates nothing.',
            'Antes de desplegarla, PUT /connector-plugins/{class}/config/validate prueba la configuración, dice qué está mal y no crea nada.',
            { mark: ['validate', 'cfile'], at: 'validate' },
          ),
        ],
        B('What is of the whole cluster goes in the Connect worker; what is of one job, in its connector.', 'Lo de todo el clúster va en el Connect worker; lo de un trabajo, en su connector.'),
      ),
    ],
    B('Select the Connect workers, the connector, the task and the converter, one by one. Then fail the task and compare its state with the state of the connector: the REST API reports those same two states.', 'Seleccioná los Connect workers, el connector, la tarea y el converter, de a uno. Después hacé fallar la tarea y compará su estado con el del connector: la API REST informa esos mismos dos estados.'),
    [
      Q(
        B('A Connect worker of a distributed Connect cluster dies. What happens to its tasks?', 'Muere un Connect worker de un clúster distribuido de Connect. ¿Qué pasa con sus tareas?'),
        [B('The remaining Connect workers take them over', 'Los Connect workers que quedan se hacen cargo'), B('They wait until that Connect worker comes back', 'Esperan a que ese Connect worker vuelva'), B('Their source offsets are lost', 'Se pierden sus source offsets')],
        0,
        B('Configuration, offsets and status live in Kafka topics, so another Connect worker continues from the stored position.', 'Configuración, posiciones y estado viven en tópicos de Kafka: otro Connect worker sigue desde la posición guardada.'),
        [null, B('Waiting for one Connect worker would turn a distributed cluster into a single point of failure.', 'Esperar a un Connect worker convertiría a un clúster distribuido en un punto único de falla.'), B('Source offsets live in a Kafka topic, not in the Connect worker, so they outlive it.', 'Los source offsets viven en un tópico de Kafka, no en el Connect worker, así que lo sobreviven.')],
      ),
      Q(
        B('A connector has tasks.max=4 and reads one file. How many tasks run?', 'Un connector tiene tasks.max=4 y lee un archivo. ¿Cuántas tareas corren?'),
        [B('One: the connector decides how far its work can be split', 'Una: el connector decide cuánto se puede dividir su trabajo'), B('Four, always: tasks.max is the number of tasks that run', 'Cuatro, siempre: tasks.max es la cantidad de tareas que corren'), B('None until there are four files to read', 'Ninguna hasta que haya cuatro archivos para leer')],
        0,
        B('tasks.max is a ceiling. A source that cannot be split creates a single task.', 'tasks.max es un techo. Un source que no se puede dividir crea una sola tarea.'),
        [null, B('tasks.max is a ceiling, not a target. Four tasks cannot read one file in parallel.', 'tasks.max es un techo, no una meta. Cuatro tareas no pueden leer un archivo en paralelo.'), B('A connector starts with the work it has; tasks.max never waits to be filled.', 'Un connector arranca con el trabajo que tiene; tasks.max nunca espera a llenarse.')],
      ),
      Q(
        B('A sink task is FAILED because of one malformed record. You add errors.tolerance=all and nothing else. What changes?', 'Una tarea sink está FAILED por un mensaje mal formado. Agregás errors.tolerance=all y nada más. ¿Qué cambia?'),
        [B('The record is retried again and again until it is valid', 'El mensaje se reintenta una y otra vez hasta que sea válido'), B('The Connect worker deletes the record from its topic', 'El Connect worker borra el mensaje de su tópico'), B('The task skips such records and nothing keeps them', 'La tarea saltea esos mensajes y nada los guarda')],
        2,
        B('The record stays in its topic, but the sink never delivers it. A dead letter topic keeps a copy with the reason.', 'El mensaje sigue en su tópico, pero el sink nunca lo entrega. Un dead letter topic guarda una copia con el motivo.'),
        [B('A malformed record never becomes valid by retrying. Tolerance is about moving past it.', 'Un mensaje mal formado nunca se vuelve válido reintentando. La tolerancia trata de pasarlo de largo.'), B('Connect never deletes records from a Kafka topic; the record stays in the topic it came from.', 'Connect nunca borra mensajes de un tópico de Kafka; el mensaje sigue en el tópico del que vino.'), null],
      ),
    ],
    [
      prep(22),
      S(
        B('Start a distributed Connect worker', 'Levantá un Connect worker distribuido'),
        B('Start the Connect worker and ask its REST API which plugins it has. The request retries while the Connect worker starts.', 'Levantá el Connect worker y preguntale a su API REST qué plugins tiene. El pedido reintenta mientras el Connect worker arranca.'),
        'docker compose --profile connect up -d workers\n' + http('--retry 20 --retry-connrefused --retry-delay 3 http://workers:8083/connector-plugins'),
        B('A JSON list with FileStreamSourceConnector, FileStreamSinkConnector and the three MirrorMaker connectors.', 'Una lista JSON con FileStreamSourceConnector, FileStreamSinkConnector y los tres connectors de MirrorMaker.'),
        V(
          'The Connect worker keeps its state in Kafka: course-connect-status receives records.',
          'El Connect worker guarda su estado en Kafka: course-connect-status recibe mensajes.',
        ),
      ),
      S(
        B('Create a connector over REST', 'Creá un connector por REST'),
        B('PUT sends connect/requests/file-source.json as the configuration of orders-file: a file source with two transforms. Then ask for its status.', 'PUT manda connect/requests/file-source.json como configuración de orders-file: un file source con dos transforms. Después pedí su estado.'),
        putJson('file-source.json', 'orders-file') + '\n' + http('http://workers:8083/connectors/orders-file/status'),
        B('The stored configuration, then state RUNNING for the connector and for task 0. Repeat the status call if the task is not listed yet.', 'La configuración guardada y después estado RUNNING para el connector y para la tarea 0. Repetí el pedido de estado si la tarea todavía no aparece.'),
        V(
          'course-connect-configs receives the configuration of orders-file, and course-connect-status its state.',
          'course-connect-configs recibe la configuración de orders-file, y course-connect-status su estado.',
        ),
      ),
      S(
        B('Send a line through the transforms', 'Mandá una línea por las transforms'),
        B('Append a line to the file the connector watches, then read the topic.', 'Agregá una línea al archivo que mira el connector y después leé el tópico.'),
        'docker compose exec workers sh /course/connect/append-orders.sh\n' + run('read 22'),
        B('A record whose value is JSON with line and origin: the work of the two transforms and the JSON converter.', 'Un mensaje cuyo valor es JSON con line y origin: el trabajo de las dos transforms y del converter JSON.'),
        V(
          'lab22 receives one record, with no key; hover it to see its value, JSON with line and origin.',
          'lab22 recibe un mensaje, sin clave; pasá el mouse para ver su valor, un JSON con line y origin.',
        ),
      ),
      S(
        B('Pause and resume', 'Pausá y reanudá'),
        B('Pause the connector, look at its status and resume it.', 'Pausá el connector, mirá su estado y reanudalo.'),
        http('-X PUT http://workers:8083/connectors/orders-file/pause') + '\n' + http('http://workers:8083/connectors/orders-file/status') + '\n' + http('-X PUT http://workers:8083/connectors/orders-file/resume'),
        B('Pause and resume print nothing. Between them the status says PAUSED for the connector and its task.', 'Pausar y reanudar no imprimen nada. Entre los dos, el estado dice PAUSED para el connector y su tarea.'),
        V(
          'course-connect-status receives the change to PAUSED and back to RUNNING; lab22 does not change.',
          'course-connect-status recibe el cambio a PAUSED y de vuelta a RUNNING; lab22 no cambia.',
        ),
      ),
      S(
        B('Break a sink with one record', 'Rompé un sink con un mensaje'),
        B('Create a sink that expects JSON and tolerates no errors. Then write a value that is not JSON and ask for the status after a few seconds.', 'Creá un sink que espera JSON y no tolera errores. Después escribí un valor que no es JSON y pedí el estado a los pocos segundos.'),
        putJson('file-sink.json', 'orders-sink') + '\n' + run('put 22 order-1 not-json') + '\n' + http('http://workers:8083/connectors/orders-sink/status'),
        B('The connector says RUNNING and its task 0 says FAILED, with a trace that starts with Tolerance exceeded in error handler.', 'El connector dice RUNNING y su tarea 0 dice FAILED, con una traza que empieza con Tolerance exceeded in error handler.'),
        V(
          'lab22 receives not-json at offset 1. The group connect-orders-sink, of the sink, appears with one member; when its task fails it has no members, and its bookmark stays at 1.',
          'lab22 recibe not-json en el offset 1. Aparece el grupo connect-orders-sink, del sink, con un miembro; cuando su tarea falla se queda sin miembros, y su señalador sigue en 1.',
        ),
      ),
      S(
        B('Tolerate, and keep the record', 'Tolerá, y guardá el mensaje'),
        B('Update the sink with errors.tolerance=all and a dead letter topic; the new configuration restarts its task. Read the dead letter topic and stop the Connect worker.', 'Actualizá el sink con errors.tolerance=all y un dead letter topic; la configuración nueva reinicia su tarea. Leé el dead letter topic y detené el Connect worker.'),
        putJson('file-sink-tolerant.json', 'orders-sink') + '\n' + run('dlq 22') + '\n' + 'docker compose --profile connect stop workers',
        B('DLQ shows value=not-json with its topic, partition, offset, the stage VALUE_CONVERTER and DataException. Run dlq again if it prints RECORDS 0.', 'DLQ muestra value=not-json con su tópico, partición, offset, la etapa VALUE_CONVERTER y DataException. Corré dlq otra vez si imprime RECORDS 0.'),
        V(
          'connect-orders-sink comes back with one member and moves its bookmark to 2, and lab22-dlq receives the record not-json. When the Connect workers stop, the group has no members.',
          'connect-orders-sink vuelve con un miembro y mueve su señalador a 2, y lab22-dlq recibe el mensaje not-json. Cuando se detienen los Connect workers, el grupo se queda sin miembros.',
        ),
      ),
    ],
    'connect',
  );

  // 23 From a database to an event
  add(
    'cdc-outbox',
    B('From a database to an event', 'De una base de datos a un evento'),
    B('CDC captures changes. An outbox gives them business intent.', 'CDC captura cambios. Un outbox les da intención de negocio.'),
    'outbox-cdc',
    [
      F(
        B('Capture the database’s log', 'Capturá el log de la base'),
        [
          M(
            'The café saves order-42 in PostgreSQL. The database writes every committed change to its transaction log.',
            'El café guarda order-42 en PostgreSQL. La base escribe cada cambio confirmado en su log de transacciones.',
            { go: ['order-42', 'cafe', 'order'], mark: ['wal'] },
          ),
          M(
            'A CDC connector, a source of Kafka Connect, reads that log: first a snapshot of the table, then every change, and writes them to topics.',
            'Un connector de CDC, un source de Kafka Connect, lee ese log: primero una foto de la tabla, después cada cambio, y los escribe en tópicos.',
            { go: [B('change', 'cambio'), 'wal', 'relay', 'purple'] },
          ),
          M(
            'Another kind of connector asks the table every minute for the rows with a higher ID. It is simpler, but it sees only new rows. The log also has the updates and the deletions, and a deletion brings a null value after it, for compaction.',
            'Otro tipo de connector le pide a la tabla, cada minuto, las filas con un ID más alto. Es más simple, pero ve solo filas nuevas. El log tiene también los cambios y los borrados, y un borrado trae después un valor null, para la compaction.',
            { mark: ['order', 'wal'], at: 'wal' },
          ),
          M(
            'But an insert, an update or a delete is a fact of the database, not always a well designed business event: a changed status column is not an OrderAccepted.',
            'Pero un insert, un update o un delete es un hecho de la base, no siempre un evento de negocio bien diseñado: una columna de estado que cambió no es un OrderAccepted.',
            { go: [B('change', 'cambio'), 'relay', [551.5, 330.5]], add: [['rec', 522, 309, 'UPDATE', '0', 'orange']], at: [551.5, 330.5] },
          ),
        ],
        B('A change in a table is not always a business event.', 'Un cambio en una tabla no siempre es un evento del negocio.'),
      ),
      F(
        B('Avoid the dual-write gap', 'Evitá el hueco de la doble escritura'),
        [
          M(
            'Writing the row and then publishing to Kafka leaves a window: a crash in between saves the order and loses its event.',
            'Escribir la fila y después publicar en Kafka deja una ventana: una caída en el medio guarda el pedido y pierde su evento.',
            { go: ['E42', 'order', 'topic', 'red'], add: [['cross', 495, 250]] },
          ),
          M(
            'With an outbox, one database transaction writes the order row and its event row: both, or neither.',
            'Con un outbox, una sola transacción de la base escribe la fila del pedido y la fila de su evento: las dos, o ninguna.',
            { mark: ['order', 'outbox'], at: 'outbox' },
          ),
          M(
            'Later a relay, or a CDC connector, reads the pending rows of the outbox.',
            'Más tarde un relay, o un connector de CDC, lee las filas pendientes del outbox.',
            { go: ['event-42', 'outbox', 'relay', 'purple'] },
          ),
          M(
            'It publishes E42, and then marks the row as sent.',
            'Publica E42, y después marca la fila como enviada.',
            { go: ['E42', 'relay', [551.5, 330.5]], add: [['rec', 522, 309, 'E42', '0', 'orange']] },
          ),
        ],
        B('The order and its event are saved together, but the event can be sent twice.', 'El pedido y su evento se guardan juntos, pero el evento se puede mandar dos veces.'),
      ),
      F(
        B('Preserve identity across retries', 'Conservá la identidad al reintentar'),
        [
          M(
            'The relay publishes E42 and crashes before marking the row as sent.',
            'El relay publica E42 y se cae antes de marcar la fila como enviada.',
            { go: ['E42', 'relay', [551.5, 330.5]], add: [['rec', 522, 309, 'E42', '0', 'orange'], ['cross', 720, 202]] },
          ),
          M(
            'When it restarts, the row is still pending, so it publishes E42 again: an atomic creation does not mean a relay without duplicates.',
            'Cuando vuelve, la fila sigue pendiente, así que publica E42 otra vez: una creación atómica no significa un relay sin duplicados.',
            { go: ['E42', 'relay', [620.5, 330.5], 'red'], add: [['rec', 591, 309, 'E42', '1', 'red']], mark: ['outbox'] },
          ),
          M(
            'Both copies carry the same event ID, so consumers can drop the second. This lab uses PostgreSQL and a small polling relay, to make the crash visible; it is not a Debezium deployment.',
            'Las dos copias llevan el mismo ID de evento, así que los consumidores pueden descartar la segunda. Este laboratorio usa PostgreSQL y un relay chico que consulta la tabla, para que la caída se vea; no es un despliegue de Debezium.',
            { go: ['E42', [620.5, 330.5], 'consumer', 'purple'], at: 'consumer' },
          ),
        ],
        B('The outbox keeps the event from getting lost; recognizing the repeats is up to you.', 'El outbox evita que el evento se pierda; reconocer los repetidos te toca a vos.'),
      ),
    ],
    B('Crash the relay after it publishes and before it marks the row as sent. The row stays pending, so the event goes out again, with the same ID.', 'Hacé caer el relay después de publicar y antes de marcar la fila como enviada. La fila queda pendiente, así que el evento sale otra vez, con el mismo ID.'),
    [
      Q(
        B('What must be in one database transaction for an outbox?', '¿Qué tiene que estar en una misma transacción de base para un outbox?'),
        [B('The business change and the outbox row', 'El cambio de negocio y la fila de outbox'), B('Every consumer downstream of the topic', 'Todos los consumidores que siguen al tópico'), B('The Kafka broker’s entire log', 'El log completo del broker Kafka')],
        0,
        B('The database commits both rows together. Publication is a separate, retryable stage that can produce duplicates.', 'La base confirma ambas filas juntas. La publicación es otra etapa, retriable y capaz de duplicar.'),
        [null, B('Consumers are not part of a database transaction; they read later, from Kafka.', 'Los consumidores no forman parte de una transacción de la base; leen después, desde Kafka.'), B('The outbox exists precisely so that Kafka stays out of the database transaction.', 'El outbox existe justamente para que Kafka quede fuera de la transacción de la base.')],
      ),
      Q(
        B('Why does writing a row and then publishing to Kafka need an outbox?', '¿Por qué escribir una fila y después publicar en Kafka necesita un outbox?'),
        [B('Kafka cannot be called from inside a transaction of the database', 'Kafka no se puede llamar desde adentro de una transacción de la base de datos'), B('A crash between the two writes loses one of them; the outbox makes it atomic', 'Una caída entre las dos escrituras pierde una de ellas; el outbox lo vuelve atómico'), B('To make publishing faster, by writing to Kafka in batches from the table', 'Para publicar más rápido, escribiendo en Kafka en batches desde la tabla')],
        1,
        B('The dual-write gap is a crash window. The outbox closes it by making the event a row in the same transaction.', 'El hueco de la doble escritura es una ventana de falla. El outbox lo cierra haciendo del evento una fila de la misma transacción.'),
        [B('Kafka can be called; the trouble is that it does not commit or roll back together with the database.', 'Kafka se puede llamar; el problema es que no confirma ni deshace junto con la base.'), null, B('An outbox adds a step; it is about not losing a write, not about speed.', 'Un outbox agrega un paso; se trata de no perder una escritura, no de velocidad.')],
      ),
      Q(
        B('The relay crashed after Kafka acknowledged and before marking the row sent. What happens next?', 'El relay cayó después de la confirmación de Kafka y antes de marcar la fila como enviada. ¿Qué pasa después?'),
        [B('Kafka notices the duplicate and deletes the first copy of the event', 'Kafka se da cuenta del duplicado y borra la primera copia del evento'), B('The retry publishes the event again; consumers deduplicate by event ID', 'El reintento vuelve a publicarlo; los consumidores deduplican por ID de evento'), B('The database rolls back the order, so the event was never published', 'La base revierte el pedido, así que el evento nunca se publicó')],
        1,
        B('An outbox solves atomic creation; delivery is still at-least-once and needs a policy on the reading side.', 'El outbox resuelve la creación atómica; la entrega sigue siendo at-least-once y necesita una política del lado que lee.'),
        [B('Kafka never deletes a record for being a duplicate. Duplicates are handled by whoever reads.', 'Kafka nunca borra un mensaje por ser un duplicado. Los duplicados los maneja quien lee.'), null, B('The order was committed long before the relay ran; a relay crash cannot undo it.', 'El pedido se confirmó mucho antes de que corriera el relay; una caída del relay no puede deshacerlo.')],
      ),
    ],
    [
      prep(23),
      S(
        B('Start PostgreSQL', 'Arrancá PostgreSQL'),
        B('The optional database has sample-only credentials and no published host port.', 'La base opcional usa credenciales de ejemplo y no publica un puerto hacia tu computadora.'),
        'docker compose --profile database up -d --wait postgres',
        B('PostgreSQL becomes healthy.', 'PostgreSQL queda saludable.'),
        V(
          'Nothing changes: PostgreSQL is not part of the cluster.',
          'No cambia nada: PostgreSQL no es parte del clúster.',
        ),
      ),
      S(
        B('Commit the order and outbox', 'Confirmá pedido y outbox'),
        B('The Java client uses one database transaction. Kafka is not called in this step.', 'El cliente Java usa una transacción de base. Este paso no llama a Kafka.'),
        run('outbox create'),
        B('One order and one event row commit together. A repeated run uses the same stable demo ID safely.', 'Se confirman juntos un pedido y una fila de evento. Repetir usa de forma segura el mismo ID de demo.'),
        V(
          'Nothing changes in lab23: the order and its event are in PostgreSQL, not yet in Kafka.',
          'No cambia nada en lab23: el pedido y su evento están en PostgreSQL, todavía no en Kafka.',
        ),
      ),
      S(
        B('Publish, then crash', 'Publicá y caé'),
        B('The relay writes to Kafka and fails before marking the row sent. The nonzero exit is intentional.', 'El relay escribe en Kafka y falla antes de marcar la fila como enviada. La salida con error es intencional.'),
        run('outbox crash'),
        B('The event is in Kafka and still pending in the outbox.', 'El evento está en Kafka y sigue pendiente en el outbox.'),
        V(
          'lab23 receives one record, key order-42, although the outbox row is still pending.',
          'lab23 recibe un mensaje, clave order-42, aunque la fila del outbox sigue pendiente.',
        ),
      ),
      S(
        B('Retry and inspect', 'Reintentá e inspeccioná'),
        B('Retry the relay and inspect stable event IDs. Stop PostgreSQL when done.', 'Reintentá el relay e inspeccioná los IDs estables. Al terminar, detené PostgreSQL.'),
        run('outbox relay') + '\n' + run('read 23') + '\n' + 'docker compose --profile database stop postgres',
        B('Two copies can share one event ID.', 'Dos copias pueden compartir un ID.'),
        V(
          'lab23 receives the same event again, at offset 1; hover both records: the same eventId, outbox-E42.',
          'lab23 recibe otra vez el mismo evento, en el offset 1; pasá el mouse por los dos mensajes: el mismo eventId, outbox-E42.',
        ),
      ),
    ],
    'cdc',
  );

  // 24 A stream becomes a table
  add(
    'streams',
    B('A stream becomes a table', 'Un stream se convierte en tabla'),
    B('Kafka Streams is a library inside your application.', 'Kafka Streams es una biblioteca dentro de tu aplicación.'),
    'streams-topology',
    [
      F(
        B('Describe a topology', 'Describí una topología'),
        [
          M(
            'The café wants to know how many events each order has. Here they come, one after another, of the orders A, A and B: a KStream. To count them, something has to remember the ones before.',
            'El café quiere saber cuántos eventos tiene cada pedido. Acá llegan, uno tras otro, de los pedidos A, A y B: un KStream. Para contarlos, algo se tiene que acordar de los anteriores.',
            { mark: ['s0', 's1', 's2'], at: 's1' },
          ),
          M(
            'Your Java application does it, with Kafka Streams inside. You write the steps that each record goes through, and that chain of steps is the topology. In Java: a StreamsBuilder, its build(), a KafkaStreams with that topology, and start(). The broker runs none of them.',
            'Lo hace tu aplicación Java, con Kafka Streams adentro. Vos escribís los pasos por los que pasa cada mensaje, y esa cadena de pasos es la topología. En Java: un StreamsBuilder, su build(), un KafkaStreams con esa topología, y start(). El broker no ejecuta ninguno.',
            { go: ['A', 's1', 'op1', 'purple'], mark: ['op1', 'op2', 'op3'] },
          ),
          M(
            'Some steps look at a record and forget it: they are stateless. filter() lets some go by; mapValues() changes the value, and selectKey(), the key; peek() looks and lets the record go on, and foreach() ends there; split() with branch() makes several streams out of one. count() does remember: it reads the count of that key from the state store, adds one and saves it again: A → 2.',
            'Algunos pasos miran un mensaje y lo olvidan: son los que no tienen estado. filter() deja pasar algunos; mapValues() cambia el valor, y selectKey(), la clave; peek() mira y deja seguir el mensaje, y foreach() termina ahí; split() con branch() hace varios streams de uno. count() sí se acuerda: lee del state store la cuenta de esa clave, suma uno y la vuelve a guardar: A → 2.',
            { go: ['A → 2', 'op2', 'store', 'green'], mark: ['store'] },
          ),
          M(
            'In your code that table is called KTable. It is not another copy: the data stays in the state store. What comes out is each change: toStream() turns it into an event, and to() writes it to a topic. And any topic can be read both ways: stream() gives you every change, and table(), the last value of each key. A small table that every instance needs whole, such as the names of the countries, is a GlobalKTable.',
            'En tu código, esa tabla se llama KTable. No es otra copia: los datos siguen en el state store. Lo que sale es cada cambio: toStream() lo convierte en un evento, y to() lo escribe en un tópico. Y cualquier tópico se puede leer de las dos formas: stream() te da cada cambio, y table(), el último valor de cada clave. Una tabla chica que cada instancia necesita entera, como los nombres de los países, es una GlobalKTable.',
            { go: ['A → 2', 'op2', 'op3', 'blue'], mark: ['table', 'out'] },
          ),
          M(
            'Topics hold bytes. The Serdes, a serializer with its deserializer, say how to turn into bytes, and back, each key and each value that the topology reads or writes.',
            'Los tópicos guardan bytes. Los Serdes, un serializer con su deserializer, dicen cómo pasar a bytes, y de vuelta, cada clave y cada valor que la topología lee o escribe.',
            { mark: ['serdes'], at: 'serdes' },
          ),
        ],
        B('Kafka Streams runs inside your application: there is no extra server.', 'Kafka Streams corre adentro de tu aplicación: no hay un servidor más.'),
      ),
      F(
        B('Back up local state', 'Respaldá el estado local'),
        [
          M(
            'The count lives in a local state store, on the disk of the instance.',
            'La cuenta vive en un state store local, en el disco de la instancia.',
            { mark: ['store'], at: 'store' },
          ),
          M(
            'Every change of the store is also written to a changelog topic, in Kafka.',
            'Cada cambio del store también se escribe en un tópico changelog, en Kafka.',
            { go: ['A → 2', 'store', 'changelog', 'green'] },
          ),
          M(
            'If the instance loses its disk, a task rebuilds the store by reading the changelog, and goes on counting where it was.',
            'Si la instancia pierde su disco, una tarea reconstruye el store leyendo el changelog, y sigue contando donde estaba.',
            { go: [B('restore', 'restaurar'), 'changelog', 'store', 'purple'] },
          ),
          M(
            'application.id names the group of the application and prefixes its internal topics, like course-count-24-order-counts-changelog. It creates those; its input and its output have to exist before it starts. In a cluster with ACLs, the application needs READ on that group, and to create, read and write the topics that start with that name.',
            'application.id le da nombre al grupo de la aplicación y prefijo a sus tópicos internos, como course-count-24-order-counts-changelog. Esos los crea ella; su entrada y su salida tienen que existir antes de que arranque. En un clúster con ACLs, la aplicación necesita READ sobre ese grupo, y crear, leer y escribir los tópicos que empiezan con ese nombre.',
            { mark: ['changelog'], at: 'changelog' },
          ),
          M(
            'Give a name to your stores and your repartition topics. Without one, Kafka Streams numbers them by their place in the topology: with a new step in the middle, the numbers change, and the counts start from zero.',
            'Ponele nombre a tus stores y a tus repartition topics. Sin nombre, Kafka Streams los numera según su lugar en la topología: con un paso nuevo en el medio, los números cambian y las cuentas arrancan de cero.',
            { mark: ['store', 'changelog'], at: 'store' },
          ),
        ],
        B('The count lives on your machine; if you lose it, it is rebuilt from the changelog.', 'La cuenta vive en tu máquina; si la perdés, se rehace desde el changelog.'),
      ),
      F(
        B('Changing keys changes the plan', 'Cambiar claves cambia el plan'),
        [
          M(
            'Now the café wants to count by customer. The key of each order is the order, and the key chose its partition: the two orders of c1, o1 and o3, are in different ones.',
            'Ahora el café quiere contar por cliente. La clave de cada pedido es el pedido, y la clave eligió su partición: los dos pedidos de c1, o1 y o3, están en particiones distintas.',
            { mark: ['o1', 'o3'], at: 'ordersP1' },
          ),
          M(
            'selectKey makes the customer the key, but it does not move the record. Each instance reads only its partition, so A would count one order of c1, B would count one, and nobody would say two.',
            'selectKey le pone como clave el cliente, pero no mueve el mensaje. Cada instancia lee solo su partición, así que A contaría un pedido de c1, B contaría uno, y nadie diría dos.',
            { go: ['c1', 'o1', 'selectA', 'purple'], also: [['c1', 'o3', 'selectB', 'purple']], show: [['card', 200, 192, 130, 46, 'c1 → 1', B('A would count', 'contaría A'), 'red'], ['card', 200, 372, 130, 46, 'c1 → 1', B('B would count', 'contaría B'), 'red']], mark: ['selectA', 'selectB'] },
          ),
          M(
            'So, before grouping, Kafka Streams writes them again, in a topic of its own: the repartition topic. The same key always goes to the same partition, so the two of c1 end up together.',
            'Por eso, antes de agrupar, Kafka Streams los escribe de nuevo, en un tópico propio: el repartition topic. La misma clave va siempre a la misma partición, así que los dos de c1 quedan juntos.',
            { go: ['c1', 'selectA', 'c1o1', 'orange'], also: [['c1', 'selectB', 'c1o3', 'orange'], ['c2', 'selectB', 'c2o2', 'orange']], mark: ['keyedP1', 'keyedP2'] },
          ),
          M(
            'Now a single instance reads all the orders of c1, and it counts two. The price is one more trip: each order is written and read once more.',
            'Ahora una sola instancia lee todos los pedidos de c1, y cuenta dos. El precio es una vuelta más: cada pedido se escribe y se lee otra vez.',
            { go: ['c1 · c1', 'keyedP2', 'countB', 'purple'], also: [['c1 → 2', 'countB', 'totalB', 'green', 1]], mark: ['totalB'] },
          ),
          M(
            'It is needed only when you change the key and then group or join. groupByKey with the key that the record already had does not need it, and neither do filter or mapValues, which do not touch the key. groupBy always goes through that topic, even if it gives back the same key: Kafka Streams cannot know.',
            'Hace falta solo cuando cambiás la clave y después agrupás o hacés un join. groupByKey con la clave que el mensaje ya tenía no lo necesita, y tampoco filter ni mapValues, que no tocan la clave. groupBy pasa siempre por ese tópico, aunque devuelva la misma clave: Kafka Streams no lo puede saber.',
            { look: ['selectA', 'keyedP1'], mark: ['selectA', 'selectB', 'keyedP1', 'keyedP2'], at: 'keyedP2' },
          ),
        ],
        B('Do not look only at the counts: look also at the topics that Kafka Streams created on its own.', 'No mires solo los conteos: mirá también los tópicos que Kafka Streams creó por su cuenta.'),
      ),
      F(
        B('When the DSL is not enough', 'Cuando el DSL no alcanza'),
        [
          M(
            'filter, count and join solve the usual. If for each record you have to look in a store and choose where it goes, write a Processor: process() gets one record at a time, with a context and its stores. It goes inside the same topology.',
            'filter, count y join resuelven lo habitual. Si por cada mensaje tenés que mirar un store y elegir adónde va, escribí un Processor: process() recibe un mensaje por vez, con un contexto y sus stores. Va adentro de la misma topología.',
            { go: ['o1', [75, 96], [410, 96], 'purple'], mark: ['pin', 'pproc', 'pstore', 'pout1', 'pout2'], at: 'pstore' },
          ),
          M(
            'A punctuator does something every so often, such as a reminder every ten minutes. With STREAM_TIME, time moves only when records come in. With WALL_CLOCK_TIME it goes by the clock, even if nothing comes in.',
            'Un punctuator hace algo cada tanto, como un recordatorio cada diez minutos. Con STREAM_TIME, el tiempo se mueve solo cuando entran mensajes. Con WALL_CLOCK_TIME va por el reloj, aunque no entre nada.',
            { mark: ['pclock'], at: 'pclock' },
          ),
          M(
            'Inside there are several clients, and a prefix says which one you mean. consumer.max.poll.records changes the consumer and not the producer. main.consumer. is the one that reads the input, and restore.consumer., the one that rebuilds the stores.',
            'Adentro hay varios clientes, y un prefijo dice cuál. consumer.max.poll.records cambia el consumidor y no el productor. main.consumer. es el que lee la entrada, y restore.consumer., el que rehace los stores.',
            { mark: ['pprefix'], at: 'pprefix' },
          ),
          M(
            'To process the input again from the beginning, stop every instance. Two things go back to zero, in any order. In the cluster, kafka-streams-application-reset.sh takes the offsets back and deletes the internal topics. On the disk of each instance, cleanUp(), which your code calls before start(). If the old state stays, the new counts are added on top of it. With group.protocol=streams, it is kafka-streams-groups.sh that resets the group.',
            'Para procesar la entrada otra vez desde el principio, detené todas las instancias. Dos cosas vuelven a cero, en cualquier orden. En el clúster, kafka-streams-application-reset.sh lleva los offsets al comienzo y borra los tópicos internos. En el disco de cada instancia, cleanUp(), que tu código llama antes de start(). Si el estado viejo queda, las cuentas nuevas se suman encima. Con group.protocol=streams, el grupo se resetea con kafka-streams-groups.sh.',
            { mark: ['preset'], at: 'preset' },
          ),
        ],
        B('Go down to the Processor API only in the step that needs it.', 'Bajá a la Processor API solo en el paso que la necesita.'),
      ),
      F(
        B('Objects inside, bytes outside', 'Adentro objetos, afuera bytes'),
        [
          M(
            'Your code works with objects, and topics and state stores keep bytes. A Serde translates both ways: its serializer turns an object into bytes, and its deserializer, bytes into an object. The name is made of those two words.',
            'Tu código trabaja con objetos, y los tópicos y los state stores guardan bytes. Un Serde traduce para los dos lados: su serializer pasa un objeto a bytes, y su deserializer, los bytes a un objeto. El nombre sale de esas dos palabras.',
            { mark: ['serde'], at: 'serde' },
          ),
          M(
            'It works each time a record crosses the edge of your program: when it reads a topic, when it saves in a store or goes through a repartition topic, and when it writes. If you do not say which one, it uses the default: default.key.serde and default.value.serde.',
            'Trabaja cada vez que un mensaje cruza el borde de tu programa: cuando lee un tópico, cuando guarda en un store o pasa por un repartition topic, y cuando escribe. Si no decís cuál, usa el de por defecto: default.key.serde y default.value.serde.',
            { go: ['20.5', 'sbytes', 'smap', 'purple'], mark: ['sbytes', 'sstore', 'stotal'], at: 'smap' },
          ),
          M(
            'Here the sales are text, and the default is String. mapValues() turns each text into a Double. Nothing fails yet: the number is still in memory, and no Serde was needed.',
            'Acá las ventas son texto, y el de por defecto es String. mapValues() convierte cada texto en un Double. Todavía no falla nada: el número sigue en la memoria, y no hizo falta ningún Serde.',
            { mark: ['smap'], at: 'smap' },
          ),
          M(
            'Then reduce() has to save the sum in its store. Nobody told it that the type changed, so it takes the default: a String serializer that gets a Double. There it fails, with a ClassCastException.',
            'Después reduce() tiene que guardar la suma en su store. Nadie le dijo que el tipo cambió, así que toma el de por defecto: un serializer de String que recibe un Double. Ahí falla, con una ClassCastException.',
            { go: ['20.5', 'sreduce', 'sstore', 'red'], show: [['cross', 380, 262]], mark: ['sreduce', 'sstore'], at: 'sreduce' },
          ),
          M(
            'Say the Serde where the new type crosses: Consumed to read, Grouped to group, Materialized for the store and Produced to write. With Grouped.with(Serdes.String(), Serdes.Double()), the sales of 20.5 and 10 give 30.5.',
            'Decí el Serde donde cruza el tipo nuevo: Consumed para leer, Grouped para agrupar, Materialized para el store y Produced para escribir. Con Grouped.with(Serdes.String(), Serdes.Double()), las ventas de 20.5 y 10 dan 30.5.',
            { go: ['20.5', 'sreduce', 'sstore', 'green'], mark: ['sfix', 'sstore'], at: 'sfix' },
          ),
        ],
        B('If a step changes the type, tell the next one that saves it which Serde to use.', 'Si un paso cambia el tipo, decile al próximo que lo guarda qué Serde usar.'),
      ),
    ],
    B('Apply events to a keyed count and rebuild the state from its changelog.', 'Aplicá eventos a un conteo por clave y reconstruí el estado desde su changelog.'),
    [
      Q(
        B('How does a stateful Streams task recover lost local state?', '¿Cómo recupera una tarea Streams el estado local perdido?'),
        [B('From its changelog, when configured for logging', 'Desde su changelog, si tiene logging configurado'), B('From the input topic, by reprocessing everything from offset 0', 'Desde el tópico de entrada, reprocesando todo desde el offset 0'), B('It cannot recover; the state is lost for good', 'No puede recuperarlo; el estado se pierde para siempre')],
        0,
        B('Changelog topics back the state store. Restore time depends on retained state size and available resources.', 'Los tópicos changelog respaldan el store. El tiempo de restauración depende del estado retenido y los recursos disponibles.'),
        [null, B('The input may no longer hold everything, and replaying it all would be slow. The state has a log of its own.', 'La entrada puede no tener ya todo, y reprocesarla entera sería lento. El estado tiene un log propio.'), B('Local state is a cache of something kept in Kafka; losing the disk is not losing the state.', 'El estado local es una caché de algo que se guarda en Kafka; perder el disco no es perder el estado.')],
      ),
      Q(
        B('Where does Kafka Streams run?', '¿Dónde corre Kafka Streams?'),
        [B('As a separate service on the broker', 'Como un servicio aparte en el broker'), B('Inside the Connect workers of the cluster', 'Dentro de los Connect workers del clúster'), B('Inside your application process, as a library', 'Dentro del proceso de tu aplicación, como biblioteca')],
        2,
        B('No cluster to install: the topology, its tasks and their local stores live in your JVM.', 'No hay clúster que instalar: la topología, sus tareas y sus stores locales viven en tu JVM.'),
        [B('Brokers run no user processing. Kafka Streams is not a cluster you deploy.', 'Los brokers no corren procesamiento de usuario. Kafka Streams no es un clúster que se despliega.'), B('Connect runs connectors, a different framework. Streams needs no cluster besides Kafka.', 'Connect corre connectors, que es otro framework. Streams no necesita ningún clúster además de Kafka.'), null],
      ),
      Q(
        B('You change the key before groupByKey. What may the topology need?', 'Cambiás la clave antes de groupByKey. ¿Qué puede necesitar la topología?'),
        [B('A repartition topic', 'Un repartition topic'), B('A second application.id', 'Un segundo application.id'), B('A larger replication factor', 'Un replication factor mayor')],
        0,
        B('A new key does not move a record: it stays in the partition that the old one chose. So, before grouping, Kafka Streams writes it again in a repartition topic, where those of one key are together. With the original key, or after filter or mapValues, it is not needed.', 'Una clave nueva no mueve un mensaje: sigue en la partición que eligió la anterior. Por eso, antes de agrupar, Kafka Streams lo escribe de nuevo en un repartition topic, donde los de una misma clave están juntos. Con la clave original, o después de filter o mapValues, no hace falta.'),
        [null, B('One application can change keys many times. The issue is that records with the new key sit in the wrong partitions.', 'Una aplicación puede cambiar la clave muchas veces. El problema es que los mensajes con la clave nueva están en particiones equivocadas.'), B('Replication adds copies, not a new placement by key. Grouping needs the records of one key together.', 'La replicación agrega copias, no una ubicación nueva por clave. Agrupar necesita juntos los mensajes de una misma clave.')],
      ),
    ],
    [
      prep(24),
      S(
        B('Run the topology', 'Ejecutá la topología'),
        B('Keep the process in terminal A: a Streams application does not end on its own, it runs until Ctrl+C. It counts events per key and writes updates to lab24-counts.', 'Dejá el proceso en la terminal A: una aplicación de Streams no termina sola, corre hasta Ctrl+C. Cuenta eventos por clave y escribe actualizaciones en lab24-counts.'),
        run('streams 24'),
        B('Topology description and eventually RUNNING.', 'Descripción de topología y, después, RUNNING.'),
        V(
          'The group course-count-24 appears with one member, and a new topic, course-count-24-order-counts-changelog: the changelog of the store.',
          'Aparece el grupo course-count-24 con un miembro, y un tópico nuevo, course-count-24-order-counts-changelog: el changelog del store.',
        ),
      ),
      S(
        B('Feed and inspect', 'Alimentá e inspeccioná'),
        B('In terminal B write three orders and read the output. Cache is disabled for visible updates.', 'En B escribí tres pedidos y leé la salida. La caché está desactivada para que se vean las actualizaciones.'),
        run('seed 24') + '\n' + run('read-topic lab24-counts read_committed'),
        B('Counts increase for repeated keys. Stop A with Ctrl+C.', 'Los conteos aumentan para claves repetidas. Detené A con Ctrl+C.'),
        V(
          'lab24 receives three records, and lab24-counts three counts; hover them: order-1 with 1, order-2 with 1 and order-1 with 2. The changelog receives the same three, and course-count-24 saves its bookmark at 3.',
          'lab24 recibe tres mensajes, y lab24-counts tres conteos; pasá el mouse: order-1 con 1, order-2 con 1 y order-1 con 2. El changelog recibe los mismos tres, y course-count-24 guarda su señalador en 3.',
        ),
      ),
      S(
        B('Restore in a fresh container', 'Restaurá en un contenedor nuevo'),
        B('Run the topology again. Its temporary local state is gone, but its Kafka changelog remains. Then run seed 24 again from B.', 'Ejecutá otra vez la topología. Su estado local temporal ya no está, pero el changelog sigue en Kafka. Después corré otra vez seed 24 desde B.'),
        run('streams 24'),
        B('Counts continue after restoration instead of restarting at zero. Stop the process when done.', 'Los conteos continúan tras restaurar, sin empezar de cero. Al terminar, detené el proceso.'),
        V(
          'When the new container starts, the feed shows course-count-24 rebalancing and back to Stable. After seed 24 from B, lab24-counts receives three more counts, which continue: order-1 with 3, order-2 with 2 and order-1 with 4.',
          'Cuando arranca el contenedor nuevo, el registro muestra a course-count-24 rebalanceando y de vuelta en Stable. Después de publicar desde B, lab24-counts recibe tres conteos más, que continúan: order-1 con 3, order-2 con 2 y order-1 con 4.',
        ),
      ),
      S(
        B('Let only what is paid go on', 'Dejá pasar solo lo pagado'),
        B('Now a topology that remembers nothing. filter() lets a record go on only if its value starts with PAID, and mapValues() keeps the amount. Run it in terminal A and look at what it prints: there is no store in it.', 'Ahora, una topología que no se acuerda de nada. filter() deja pasar un mensaje solo si su valor empieza con PAID, y mapValues() se queda con el monto. Corrila en la terminal A y mirá lo que imprime: no tiene ningún store.'),
        run('paid 24'),
        B('The description of the topology, with KSTREAM-FILTER and KSTREAM-MAPVALUES and stores: [] in both, and then RUNNING.', 'La descripción de la topología, con KSTREAM-FILTER y KSTREAM-MAPVALUES y stores: [] en las dos, y después RUNNING.'),
        V(
          'The group course-paid-24 appears, and no new topic does: with nothing to remember there is no changelog, and with the same key there is no repartition topic.',
          'Aparece el grupo course-paid-24, y ningún tópico nuevo: sin nada que recordar no hay changelog, y con la misma clave no hay repartition topic.',
        ),
      ),
      S(
        B('Write one paid order and one pending', 'Escribí un pedido pagado y uno pendiente'),
        B('In terminal B write an order that is paid and another that is not, and read what came out.', 'En la terminal B escribí un pedido pagado y otro que no lo está, y leé lo que salió.'),
        run('put 24 order-3 PAID:150') + '\n' + run('put 24 order-4 PENDING:80') + '\n' + run('read-topic lab24-paid read_committed'),
        B('One record: order-3 with 150. The pending order did not go on, and neither did those of seed 24, which do not start with PAID. Stop A with Ctrl+C.', 'Un solo mensaje: order-3 con 150. El pedido pendiente no pasó, y tampoco los de seed 24, que no empiezan con PAID. Detené A con Ctrl+C.'),
        V(
          'lab24 receives two records and lab24-paid only one, order-3 with 150. course-paid-24 has no lag: it read them all, and let one go on.',
          'lab24 recibe dos mensajes y lab24-paid uno solo, order-3 con 150. course-paid-24 no tiene lag: los leyó todos, y dejó pasar uno.',
        ),
      ),
    ],
    'streams',
  );

  // 25 State, aggregations and joins
  add(
    'streams-state',
    B('State, aggregations and joins', 'Estado, agregaciones y joins'),
    B('Reduce many records to one answer. Enrich a stream with a table.', 'Reducí muchos mensajes a una respuesta. Enriquecé un stream con una tabla.'),
    'streams-stateful',
    [
      F(
        B('Aggregate into a store', 'Agregá en un store'),
        [
          M(
            'The café wants to know how much each customer has spent. Each order says who spent and how much, but its key is the order: the two of c1 can be in different partitions, and in different instances.',
            'El café quiere saber cuánto gastó cada cliente. Cada pedido dice quién gastó y cuánto, pero su clave es el pedido: los dos de c1 pueden estar en particiones distintas, y en instancias distintas.',
            { mark: ['so0', 'so2'], at: [180, 193] },
          ),
          M(
            'First it brings them together. groupBy makes the customer their key, and Kafka Streams writes them to a repartition topic. There, all those of c1 are in one partition, and a single instance reads them.',
            'Primero los junta. groupBy les pone como clave el cliente, y Kafka Streams los escribe en un repartition topic. Ahí todos los de c1 están en una partición, y los lee una sola instancia.',
            { go: ['c1 · 100', 'group', 're0', 'orange'], mark: ['re0', 're2'] },
          ),
          M(
            'Then it adds. aggregate starts at 0, which is its initializer: c1 goes to 100, and then to 300. Each new total goes out to the topic of totals.',
            'Después suma. aggregate arranca en 0, que es su initializer: c1 pasa a 100, y después a 300. Cada total nuevo sale al tópico de totales.',
            { go: ['c1 · 200', 're2', 'agg', 'purple'], mark: ['totals'] },
          ),
          M(
            'The totals stay in a state store, on the disk of your application: aggregate reads the one of c1 there and saves the new one. Each change also goes to a changelog, in case another machine has to rebuild it.',
            'Los totales quedan en un state store, en el disco de tu aplicación: aggregate lee ahí el de c1 y guarda el nuevo. Cada cambio va también a un changelog, por si otra máquina lo tiene que rehacer.',
            { go: ['100', 'store', 'agg', 'purple'], also: [['c1 → 300', 'agg', 'store', 'green', 1], ['c1 → 300', 'store', 'changelog', 'green', 2]], mark: ['store'] },
          ),
          M(
            'count and reduce are shorter versions: count only counts, and reduce gives back the type it receives. Here text comes in and a number goes out, so it takes aggregate, and the Serde of that number.',
            'count y reduce son versiones más cortas: count solo cuenta, y reduce devuelve el tipo que recibe. Acá entra texto y sale un número, así que hace falta aggregate, y el Serde de ese número.',
            { go: ['c1:200', 're2', 'agg', 'purple'], also: [['300', 'agg', 'totals', 'orange', 1]], mark: ['agg'] },
          ),
        ],
        B('Adding up by another key costs one more trip through Kafka.', 'Sumar por otra clave cuesta una vuelta más por Kafka.'),
      ),
      F(
        B('Three joins, three rules', 'Tres joins, tres reglas'),
        [
          M(
            'The order says c1, and you want it to say Ana. A join completes a record with another one: here, each order looks up its customer in a table, and a new order comes out, with the name.',
            'El pedido dice c1, y vos querés que diga Ana. Un join completa un mensaje con otro: acá, cada pedido busca a su cliente en una tabla, y sale un pedido nuevo, con el nombre.',
            { go: ['o1 · c1', 'bo0', 'join2', 'purple'], also: [['c1?', 'join2', 'table2', 'blue', 1], ['Ana', 'table2', 'join2', 'purple', 2]], mark: ['join2', 'table2'] },
          ),
          M(
            'It is the rule of grouping again: what has to meet has to be read by the same instance. So the two topics need the same key, the same number of partitions and the same partitioner: that is co-partitioning.',
            'Es otra vez la regla de agrupar: lo que se tiene que juntar lo tiene que leer la misma instancia. Por eso los dos tópicos necesitan la misma clave, la misma cantidad de particiones y el mismo partitioner: eso es co-partitioning.',
            { go: ['o1 · c1', 'orders2', 'join2', 'purple'], also: [['c1 · Ana', 'customers2', 'table2', 'purple']], mark: ['orders2', 'customers2'] },
          ),
          M(
            'Only an order triggers the lookup. If Ana changes her name, the table is updated and nothing comes out.',
            'Solo un pedido dispara la búsqueda. Si Ana cambia de nombre, la tabla se actualiza y no sale nada.',
            { go: ['c1 · Anita', 'customers2', 'table2', 'purple'], show: [['patch', 430, 262, 122, 17, 'KTable: c1 → Anita', 'green'], ['patch', 226, 262, 126, 17, B('nothing comes out', 'no sale nada'), 'ink']], mark: ['table2'], look: ['table2', 'join2'] },
          ),
          M(
            'With a GlobalKTable, each instance keeps the whole table, which fills itself from its topic. It is for small data that hardly changes, like the names of the countries: the join says which key to look up, and needs no co-partitioning. It takes more disk. It is the one of the lab. Two tables can also join by a field of the value, with a foreign-key join.',
            'Con una GlobalKTable, cada instancia guarda la tabla entera, que se llena sola desde su tópico. Es para datos chicos que casi no cambian, como los nombres de los países: el join dice qué clave buscar, y no necesita co-partitioning. Ocupa más disco. Es la del laboratorio. Dos tablas también se pueden unir por un campo del valor, con un foreign-key join.',
            { go: ['c1 · c2', 'allCustomers', 'globalA', 'purple'], also: [['c1 · c2', 'allCustomers', 'globalB', 'purple']], mark: ['globalA', 'globalB'], at: 'byGlobal' },
          ),
          M(
            'An order and its payment are two streams. A stream does not remember, so they join only inside a window of time, and they need co-partitioning. That is why the countries are not a stream: a country is written once, and a visit three days later would find nothing.',
            'Un pedido y su pago son dos streams. Un stream no se acuerda, así que se unen solo adentro de una ventana de tiempo, y necesitan co-partitioning. Por eso los países no son un stream: un país se escribe una vez, y una visita de tres días después no encontraría nada.',
            { mark: ['order1', 'pay1'], look: ['order1', 'pay1', 'pay2'], show: [['arrow', 474, 366, 525, 366, 'purple'], ['cross', 697, 366]], at: 'byWindow' },
          ),
        ],
        B('If the table changes later, the results that already came out are not corrected.', 'Si la tabla cambia después, los resultados que ya salieron no se corrigen.'),
      ),
      F(
        B('Ask the application', 'Preguntale a la aplicación'),
        [
          M(
            'A web page wants the total of c2 right now. It is already in the state store, so your own code reads it there, with no output topic and no database. That is an interactive query.',
            'Una página web quiere el total de c2 ahora. Ya está en el state store, así que tu propio código lo lee ahí, sin un tópico de salida y sin una base de datos. Eso es una interactive query.',
            { go: ['c2?', 'code', 'store', 'blue'], also: [['50', 'store', 'code', 'purple', 1]] },
          ),
          M(
            'It is read only: the state store changes only through the topology, here aggregate.',
            'Es de solo lectura: el state store cambia solo a través de la topología, acá aggregate.',
            { go: ['c2 · 50', 'q0', 'agg', 'purple'], also: [['c2 → 50', 'agg', 'store', 'green', 1]], mark: ['store', 'agg'], at: 'agg' },
          ),
          M(
            'Now it wants the total of c1. Instance A does not have it: the orders of c1 are in P2, which instance B reads, so the total is there.',
            'Ahora quiere el total de c1. La instancia A no lo tiene: los pedidos de c1 están en P2, que la lee la instancia B, así que el total está ahí.',
            { go: ['c1?', 'code', 'store', 'blue'], also: [[B('not here', 'acá no está'), 'store', 'code', 'ink', 1]], mark: ['lane2', 'storeB'], look: ['lane2', 'storeB'] },
          ),
          M(
            'Kafka Streams tells you which instance holds a key. The call from one instance to the other, over HTTP for example, is code that you write.',
            'Kafka Streams te dice qué instancia tiene una clave. La llamada de una instancia a la otra, por HTTP por ejemplo, es código que escribís vos.',
            { go: ['c1?', 'code', 'codeB', 'blue'], also: [['c1?', 'codeB', 'storeB', 'blue', 1], ['300', 'storeB', 'codeB', 'purple', 2], ['300', 'codeB', 'code', 'blue', 3]], mark: ['storeB'] },
          ),
        ],
        B('Each instance answers only for its own partitions, not for the whole application.', 'Cada instancia contesta solo por sus particiones, no por toda la aplicación.'),
      ),
      F(
        B('Look after the store', 'Cuidá el store'),
        [
          M(
            'c1 buys five times in one second, and only the last total goes out. The cache joined the changes of that key before sending them on. With statestore.cache.max.bytes=0 every change goes out, and there is more traffic.',
            'c1 compra cinco veces en un segundo, y sale solo el último total. El cache juntó los cambios de esa clave antes de mandarlos. Con statestore.cache.max.bytes=0 sale cada cambio, y hay más tráfico.',
            { go: ['c1 → 300', [340, 90], [615, 90], 'orange'], mark: ['cagg', 'ccache', 'cout'], at: 'ccache' },
          ),
          M(
            'Others read the current total in the output topic. Create it with cleanup.policy=compact, so that the last one of each customer stays, however old it is. With delete, whoever does not buy for a while would disappear. To take a key out of the store and of the topic, write it with a null value.',
            'Otros leen el total actual en el tópico de salida. Crealo con cleanup.policy=compact, así queda el último de cada cliente, por viejo que sea. Con delete, el que no compra por un tiempo desaparecería. Para sacar una clave del store y del tópico, escribila con un valor null.',
            { mark: ['cout'], at: 'cout' },
          ),
          M(
            'all() and range() return an iterator, which holds memory outside the heap of Java until you close it. If each record opens one and nobody closes it, the process runs out of memory. try-with-resources closes it on its own.',
            'all() y range() devuelven un iterador, que ocupa memoria afuera del heap de Java hasta que lo cerrás. Si cada mensaje abre uno y nadie lo cierra, el proceso se queda sin memoria. try-with-resources lo cierra solo.',
            { mark: ['cstore', 'citer'], at: 'citer' },
          ),
          M(
            'The store of a window has to keep it while late records can still come in: its size plus the grace period. One hour with 15 minutes of grace needs at least 1 h 15 min, or the application does not start.',
            'El store de una ventana la tiene que guardar mientras todavía puedan entrar mensajes tarde: su tamaño más el grace period. Una hora con 15 minutos de grace necesita al menos 1 h 15 min, o la aplicación no arranca.',
            { mark: ['cret'], at: 'cret' },
          ),
          M(
            'If a new version stores other fields, the store and its changelog are still full of the old values. Either the new Serde can read them, or the store gets another name and is built again.',
            'Si una versión nueva guarda otros campos, el store y su changelog siguen llenos de los valores viejos. O el Serde nuevo los puede leer, o el store lleva otro nombre y se arma de nuevo.',
            { mark: ['cstore', 'cnew'], at: 'cnew' },
          ),
        ],
        B('The store lives longer than each version of your code.', 'El store vive más que cada versión de tu código.'),
      ),
    ],
    B('In the first scene, select the state store, the repartition topic and the changelog. If you lose the machine of the application, what is lost, and what is used to rebuild it?', 'En la primera escena, seleccioná el state store, el repartition topic y el changelog. Si perdés la máquina de la aplicación, ¿qué se pierde, y con qué se rehace?'),
    [
      Q(
        B('Amounts arrive as text and you need a numeric total per customer. Which operator fits?', 'Los montos llegan como texto y necesitás un total numérico por cliente. ¿Qué operador sirve?'),
        [B('reduce, because it adds the values that arrive', 'reduce, porque suma los valores que llegan'), B('filter, because it drops the records that are text', 'filter, porque descarta los mensajes que son texto'), B('aggregate, because its result can have another type', 'aggregate, porque su resultado puede tener otro tipo')],
        2,
        B('reduce returns the same type it receives. aggregate starts from an initializer of the type you want.', 'reduce devuelve el mismo tipo que recibe. aggregate arranca de un initializer del tipo que querés.'),
        [B('reduce keeps the type of its input: text in, text out. A numeric total needs a result of another type.', 'reduce mantiene el tipo de su entrada: entra texto, sale texto. Un total numérico necesita un resultado de otro tipo.'), B('Every amount arrives as text, so filtering would drop them all; and filter never adds anything up.', 'Todos los montos llegan como texto, así que filtrar los descartaría a todos; y filter nunca suma nada.'), null],
      ),
      Q(
        B('Orders are joined with a table of customers. A customer changes name. What happens to the orders already joined?', 'Los pedidos se unen con una tabla de clientes. Un cliente cambia de nombre. ¿Qué pasa con los pedidos ya unidos?'),
        [B('They are emitted again with the new name', 'Se emiten otra vez con el nombre nuevo'), B('Nothing: only a new order triggers the join', 'Nada: solo un pedido nuevo dispara el join'), B('The application stops until the table is consistent', 'La aplicación se detiene hasta que la tabla sea consistente')],
        1,
        B('In a stream to table join the table side only updates the lookup state. Results already written stay as they are.', 'En un join de stream con tabla, el lado de la tabla solo actualiza el estado de consulta. Los resultados ya escritos quedan como están.'),
        [B('A stream-table join is triggered from the stream side. A table update does not revisit past orders.', 'Un join entre stream y tabla se dispara del lado del stream. Una actualización de la tabla no revisa los pedidos pasados.'), null, B('Tables change all the time; that is their nature. Streams never waits for one to settle.', 'Las tablas cambian todo el tiempo; es su naturaleza. Streams nunca espera a que una se asiente.')],
      ),
      Q(
        B('Why does a join with a GlobalKTable need no co-partitioning?', '¿Por qué un join con una GlobalKTable no necesita co-partitioning?'),
        [B('Its topic always has one partition', 'Su tópico siempre tiene una partición'), B('The brokers perform the join', 'El join lo hacen los brokers'), B('Every instance holds the whole table', 'Cada instancia tiene toda la tabla')],
        2,
        B('That is also why the lookup key can come from the value. The price: every instance reads and stores the entire topic.', 'Por eso mismo la clave de búsqueda puede salir del valor. El precio: cada instancia lee y guarda todo el tópico.'),
        [B('The topic of a GlobalKTable can have any number of partitions. What matters is where the table is loaded.', 'El tópico de una GlobalKTable puede tener cualquier cantidad de particiones. Lo que importa es dónde se carga la tabla.'), B('Brokers never run joins; joins happen in the application.', 'Los brokers nunca hacen joins; los joins pasan en la aplicación.'), null],
      ),
    ],
    [
      prep(25),
      S(
        B('Write customers and orders', 'Escribí clientes y pedidos'),
        B('Two customers go to lab25-customers. Four orders go to lab25 with the value customer:amount. The last order names c3, a customer that does not exist yet.', 'Dos clientes van a lab25-customers. Cuatro pedidos van a lab25 con el valor cliente:monto. El último pedido nombra a c3, un cliente que todavía no existe.'),
        run('join-seed 25'),
        B('Six ACK lines.', 'Seis líneas ACK.'),
        V(
          'lab25-customers receives two records, c1 and c2, and lab25 four orders, spread over its three partitions by key.',
          'lab25-customers recibe dos mensajes, c1 y c2, y lab25 cuatro pedidos, repartidos por clave en sus tres particiones.',
        ),
      ),
      S(
        B('Run the topology', 'Corré la topología'),
        B('Leave it running in terminal A; it does not end until Ctrl+C. Its topology is joinsTopology() in src/main/java/course/Streaming.java: a join against a GlobalKTable, and an aggregate. joins() starts it and queries its own store every second.', 'Dejala corriendo en la terminal A; no termina hasta Ctrl+C. Su topología es joinsTopology() en src/main/java/course/Streaming.java: un join contra una GlobalKTable y un aggregate. joins() la arranca y consulta su propio store cada segundo.'),
        run('joins 25'),
        B('The topology with its repartition topic, RUNNING, and QUERY spend-by-customer {c1=300, c2=50, c3=70}. Warnings about the new repartition topic may print first.', 'La topología con su repartition topic, RUNNING y QUERY spend-by-customer {c1=300, c2=50, c3=70}. Antes pueden aparecer avisos por el repartition topic recién creado.'),
        V(
          'The group course-joins-25 appears with one member, and two new topics: course-joins-25-by-customer-repartition and course-joins-25-spend-by-customer-changelog. lab25-enriched receives three records and lab25-totals four, and course-joins-25 saves its bookmarks in lab25.',
          'Aparece el grupo course-joins-25 con un miembro, y dos tópicos nuevos: course-joins-25-by-customer-repartition y course-joins-25-spend-by-customer-changelog. lab25-enriched recibe tres mensajes y lab25-totals cuatro, y course-joins-25 guarda sus señaladores en lab25.',
        ),
      ),
      S(
        B('Read both outputs', 'Leé las dos salidas'),
        B('In terminal B, read the joined orders and the totals.', 'En la terminal B, leé los pedidos unidos y los totales.'),
        run('read-topic lab25-enriched read_committed') + '\n' + run('read-topic lab25-totals read_committed'),
        T(
          'Three joined orders: the inner join dropped the order of c3. Four totals: c1 appears twice, first with the total of the order that was processed first, 100 or 200, and then 300.',
          'Tres pedidos unidos: el inner join descartó el pedido de c3. Cuatro totales: c1 aparece dos veces, primero con el total del pedido que se procesó primero, 100 o 200, y después 300.',
        ),
      ),
      S(
        B('Update the table, then the stream', 'Actualizá la tabla y después el stream'),
        B('Still in terminal B: c3 gets a name and, three seconds later, a new order. Watch terminal A, read the joined orders again and stop terminal A with Ctrl+C.', 'Todavía en la terminal B: c3 recibe un nombre y, tres segundos después, un pedido nuevo. Mirá la terminal A, volvé a leer los pedidos unidos y detené la terminal A con Ctrl+C.'),
        run('join-seed 25 more') + '\n' + run('read-topic lab25-enriched read_committed'),
        B('QUERY now shows c3=100. One new joined order, Caro ordered 30; the earlier order of c3 was not joined again.', 'QUERY ahora muestra c3=100. Un pedido unido nuevo, Caro ordered 30; el pedido anterior de c3 no se volvió a unir.'),
        V(
          'lab25-customers receives c3 and lab25 the order o5; lab25-enriched receives one record, Caro ordered 30, and lab25-totals the new total of c3.',
          'lab25-customers recibe c3 y lab25 el pedido o5; lab25-enriched recibe un mensaje, Caro ordered 30, y lab25-totals el total nuevo de c3.',
        ),
      ),
    ],
    'windows',
  );

  // 26 Windows: a count for each stretch of time
  // The five orders of the lab, in the order they arrive: the second each one happened in. With a grace
  // period, walk() says what each one does to its window, and story() tells it over the third scene of
  // 'windows-grace'. The model draws the end of it and wipes it before it tells it, so that it can be
  // told with whatever grace period the reader chose.
  const FIVE = (() => {
    const orders = [1, 12, 4, 30, 2];
    const name = (w) => `[${10 * w}, ${10 * w + 10})`;
    const x = (seconds) => 40 + 17 * seconds;
    const row = (i) => 252 + 33 * i;
    // Where an order is drawn: inside its window, also when it happens at its first second.
    const spot = (seconds) => Math.max(x(seconds), x(10 * Math.floor(seconds / 10)) + 16);
    // For each order: its window, stream time after it, whether it counts, the count, the windows it closes.
    const walk = (grace) => {
      let time = 0;
      const counts = [0, 0, 0, 0], closed = [false, false, false, false];
      return orders.map((at) => {
        const w = Math.floor(at / 10), late = at < time;
        time = Math.max(time, at);
        const closes = [0, 1, 2, 3].filter((i) => !closed[i] && 10 * i + 10 + grace <= time);
        closes.forEach((i) => (closed[i] = true));
        const counted = !closed[w];
        if (counted) counts[w]++;
        return { at, w, late, time, counted, count: counts[w], closes: closes.filter((i) => counts[i] > 0), counts: [...counts], closed: [...closed] };
      });
    };
    const says = (r) =>
      !r.counted
        ? B(`late: ${name(r.w)} is closed, not counted`, `tarde: ${name(r.w)} ya cerró, no se cuenta`)
        : r.late
          ? B(`late, but it gets in: ${name(r.w)} counts ${r.count}`, `tarde, pero entra: ${name(r.w)} cuenta ${r.count}`)
          : B(`${name(r.w)} counts ${r.count}${r.closes.length ? `; ${r.closes.length === 1 ? 'one closes' : 'two close'}` : ''}`, `${name(r.w)} cuenta ${r.count}${r.closes.length ? `; ${r.closes.length === 1 ? 'una se cierra' : 'dos se cierran'}` : ''}`);
    const holds = (r, w) =>
      !r.counts[w]
        ? B('no orders', 'sin pedidos')
        : B(`count ${r.counts[w]}${r.closed[w] ? ' · closed' : ''}`, `conteo ${r.counts[w]}${r.closed[w] ? ' · cerrada' : ''}`);
    const comesOut = (r) => (r.counted ? `A · ${name(r.w)} → ${r.count}` : B('nothing', 'nada'));
    const color = (r) => (r.counted ? (r.late ? 'purple' : 'green') : 'red');
    const story = (grace) => {
      const all = walk(grace), last = 10 + grace;
      // The end of the scene, wiped: what the windows count, the orders in them, stream time, the results and the output.
      const wipe = [
        ...[0, 1, 2, 3].flatMap((w) => [['patch', x(10 * w) + 8, 124, 154, 36, '']]),
        ['patch', 20, 189, 720, 35, ''],
        ...all.flatMap((_, i) => [['patch', 116, row(i) + 2, 312, 25, ''], ['patch', 452, row(i) + 2, 290, 25, '']]),
      ];
      const state = (r) => [
        ...[0, 1, 2, 3].filter((w) => r.counts[w]).map((w) => ['patch', x(10 * w) + 8, 124, 154, 18, holds(r, w)]),
        ['patch', 20, 189, 720, 35, ''],
        ['text', x(r.time), 203, '▲', 12, 'blue'],
        ['text', x(r.time), 219, `stream time ${r.time} s`, 12, 'blue'],
      ];
      const line = (i) => {
        const r = all[i];
        return [
          ['text', 136, row(i) + 19, String(r.time), 12, 'blue'],
          ['text', 182, row(i) + 19, says(r), 12, color(r), 'start'],
          r.counted ? ['dot', spot(r.at), 153, 6, 'orange'] : ['text', spot(r.at) + (r.at < 4 ? 8 : 0), 159, '✕', 17, 'red'],
        ];
      };
      const token = (i, color) => [`${orders[i]} s`, 'row' + i, [spot(orders[i]), 153], color];
      const third = all[2], fifth = all[4];
      const outputs = all.filter((r) => r.counted).length;
      return [
        M(
          `The order of second 1 arrives and [0, 10) counts 1. Then the one of second 12: [10, 20) counts 1, and stream time is 12. ${grace ? `The stretch [0, 10) is over, but its window does not close yet: it waits ${grace} seconds more, the grace period.` : 'The stretch [0, 10) is over and, with no grace period, its window closes right there.'}`,
          `Llega el pedido del segundo 1 y [0, 10) cuenta 1. Después, el del segundo 12: [10, 20) cuenta 1, y el stream time queda en 12. ${grace ? `El tramo [0, 10) ya terminó, pero su ventana todavía no cierra: espera ${grace} segundos más, el grace period.` : 'El tramo [0, 10) ya terminó y, sin grace period, su ventana se cierra ahí mismo.'}`,
          { go: token(0), also: [[...token(1), 1]], add: [...wipe, ...state(all[1]), ...line(0), ...line(1)], mark: ['row0', 'row1', 'w0', 'w1', ...(grace ? ['wait'] : [])], at: 'row1' },
        ),
        M(
          third.counted
            ? `Third comes the one of second 4. It is late, but it gets in: [0, 10) closes when stream time reaches ${last}, and it is at 12. Now it counts 2.`
            : 'Third comes the one of second 4. It is late, and its window already closed: it is not counted, although it is only a few seconds behind.',
          third.counted
            ? `Tercero llega el del segundo 4. Es tardío, pero entra: [0, 10) cierra cuando el stream time llega a ${last}, y está en 12. Ahora cuenta 2.`
            : 'Tercero llega el del segundo 4. Es tardío, y su ventana ya cerró: no se cuenta, aunque se atrasó unos pocos segundos.',
          { go: token(2, third.counted ? 'orange' : 'red'), add: [...state(third), ...line(2)], mark: ['row2', 'w0', ...(grace ? ['wait'] : [])], at: 'row2' },
        ),
        M(
          `The one of second 30 takes stream time to 30. ${grace === 25 ? 'The first window still waits, until 35: none closes yet.' : grace ? 'The first two windows close: they take no more orders.' : 'The window [10, 20) closes too.'}`,
          `El del segundo 30 lleva el stream time a 30. ${grace === 25 ? 'La primera ventana sigue esperando, hasta 35: todavía no cierra ninguna.' : grace ? 'Las dos primeras ventanas se cierran: ya no aceptan pedidos.' : 'También se cierra la ventana [10, 20).'}`,
          { go: token(3), also: [['stream time', [x(12), 180], [x(30), 180], 'blue', 1]], add: [...state(all[3]), ...line(3)], mark: ['row3', 'w0', 'w1', 'w3'], at: 'row3' },
        ),
        M(
          fifth.counted
            ? 'Last comes the one of second 2. With so much grace, its window is still open: [0, 10) counts 3.'
            : `Last comes the one of second 2. Its window closed at ${last}, so it is not counted: [0, 10) stays at ${fifth.count}.`,
          fifth.counted
            ? 'Al final llega el del segundo 2. Con tanto margen, su ventana sigue abierta: [0, 10) cuenta 3.'
            : `Al final llega el del segundo 2. Su ventana cerró a los ${last}, así que no se cuenta: [0, 10) queda en ${fifth.count}.`,
          { go: token(4, fifth.counted ? 'orange' : 'red'), add: [...state(fifth), ...line(4)], mark: ['row4', 'w0'], at: 'row4' },
        ),
        M(
          `What comes out? In this lab, a new count for each order that got in: ${outputs} in all. ${grace ? `That of [0, 10) comes out ${third.counted && fifth.counted ? 'three times' : 'twice'}, each one correcting the one before.` : 'Two orders were lost.'} If you only want the last one, suppress(Suppressed.untilWindowCloses(...)) keeps it until the window closes.`,
          `¿Qué sale? En este laboratorio, un conteo nuevo por cada pedido que entró: ${outputs} en total. ${grace ? `El de [0, 10) sale ${third.counted && fifth.counted ? 'tres veces' : 'dos veces'}, y cada uno corrige al anterior.` : 'Se perdieron dos pedidos.'} Si querés solo el último, suppress(Suppressed.untilWindowCloses(...)) lo guarda hasta que la ventana cierra.`,
          {
            go: ['→', 'row0', [440, row(0) + 14], 'purple'],
            also: [1, 2, 3, 4].filter((i) => all[i].counted).map((i, k) => ['→', 'row' + i, [440, row(i) + 14], 'purple', k + 1]),
            add: all.map((r, i) => ['text', 466, row(i) + 19, comesOut(r), 12, r.counted ? 'ink' : 'muted', 'start']),
            mark: ['out'],
            at: 'out',
          },
        ),
      ];
    };
    return { orders, name, x, row, spot, walk, says, holds, comesOut, color, story };
  })();
  add(
    'time-windows',
    B('Windows: a count for each stretch of time', 'Ventanas: contar por tramos de tiempo'),
    B('How many orders in each hour, and what to do with the one that arrives late.', 'Cuántos pedidos en cada hora, y qué hacer con el que llega tarde.'),
    'windows-grace',
    [
      F(
        B('What a window is for', 'Para qué sirve una ventana'),
        [
          M(
            'A topic never ends. If you count its orders with a single counter, the number only goes up: 10, 80, 4000. It does not tell you whether today was a good day.',
            'Un tópico no termina nunca. Si contás sus pedidos con un solo contador, el número solo sube: 10, 80, 4000. No te dice si hoy vendiste mucho o poco.',
            { go: [B('one more order', 'un pedido más'), [330, 128], [590, 128]], show: [['patch', 640, 106, 72, 24, '11', 'green', 16]], mark: ['total'] },
          ),
          M(
            'A window is a stretch of time with a count of its own. The same orders, shared out by the hour they happened in: 3, then 1, then 4, then 2.',
            'Una ventana es un tramo de tiempo con su propio conteo. Los mismos pedidos, repartidos según la hora en que pasaron: 3, después 1, después 4, después 2.',
            { go: ['3', [92, 136], [92, 208]], also: [['1', [236, 136], [236, 208], 'orange', 0], ['4', [380, 136], [380, 208], 'orange', 0], ['2', [524, 136], [524, 208], 'orange', 0]], mark: ['h0', 'h1', 'h2', 'h3'], at: 'h1' },
          ),
          M(
            'Now the number answers a question. It is good for measuring by period, for noticing something odd, such as three rejected payments in a minute, and for matching two events that go together, such as an order and its payment.',
            'Ahora el número contesta una pregunta. Sirve para medir por período, para notar algo raro, como tres pagos rechazados en un minuto, y para juntar dos eventos que van de a dos, como un pedido y su pago.',
            { mark: ['use0', 'use1', 'use2'], at: 'use1' },
          ),
          M(
            'And the application does not have to keep everything forever: once a window is old enough, its count can be deleted from the state store.',
            'Y la aplicación no tiene que guardar todo para siempre: cuando una ventana ya es vieja, su conteo se puede borrar del state store.',
            { mark: ['h0'], show: [['gone', 28, 218, 128, 66]], at: 'h0' },
          ),
        ],
        B('A total that only grows says little; a count for each stretch of time answers a question.', 'Un total que solo crece dice poco; un conteo por cada tramo de tiempo contesta una pregunta.'),
      ),
      F(
        B('When it happened, and when it arrived', 'Cuándo pasó y cuándo llegó'),
        [
          M(
            'From here on the windows are ten seconds long, so that you can see them close. Each order brings its own time, its timestamp, and that time chooses the window: 1 s goes to [0, 10) and 12 s to [10, 20). If the good time is in a field of the value, a TimestampExtractor takes it from there.',
            'De acá en más las ventanas son de diez segundos, para poder verlas cerrar. Cada pedido trae su propia hora, su timestamp, y esa hora elige la ventana: 1 s va a [0, 10) y 12 s, a [10, 20). Si la hora buena está en un campo del valor, un TimestampExtractor la saca de ahí.',
            { mark: ['w0', 'w1'], look: ['e1', 'e12'], at: 'w1' },
          ),
          M(
            'One order is taken on a tablet with no wifi. The tablet writes down the time, 4 s, but it cannot send it yet. Meanwhile, those of 1 s and 12 s arrive.',
            'Un pedido se toma en una tablet sin wifi. La tablet anota la hora, 4 s, pero todavía no lo puede mandar. Mientras tanto, llegan los de 1 s y 12 s.',
            { go: ['1 s', 'e1', 'a0'], also: [['12 s', 'e12', 'a1', 'orange', 1]], mark: ['tablet', 'e4'], show: [['patch', 390, 331, 57, 39, '']], at: 'tablet' },
          ),
          M(
            'The wifi comes back and the order of 4 s arrives third. So there are two orders: that in which things happened, above, and that in which they arrived, below.',
            'Vuelve el wifi y el pedido de 4 s llega tercero. Por eso hay dos órdenes: aquel en que las cosas pasaron, arriba, y aquel en que llegaron, abajo.',
            { go: ['4 s', 'e4', 'a2'], mark: ['a2'], at: 'a2' },
          ),
          M(
            'Kafka Streams compares each timestamp with the highest one it has seen, which is stream time: here, 12. The one of 4 s is late because a newer one went by before it.',
            'Kafka Streams compara cada timestamp con el más alto que ya vio, que es el stream time: acá, 12. El de 4 s llega tarde porque antes pasó uno más nuevo.',
            { go: ['12 s', 'a1', 'time', 'blue'], mark: ['time', 'a2'], at: 'time' },
          ),
          M(
            'The clock on the wall does not count. If no new orders come in, stream time stays still and no window closes, however long you wait.',
            'El reloj de la pared no cuenta. Si no entran pedidos nuevos, el stream time queda quieto y no se cierra ninguna ventana, por más que esperes.',
            { mark: ['time'], at: 'time' },
          ),
        ],
        B('An order is late when a newer one arrived before it, whatever the clock on the wall says.', 'Un pedido llega tarde cuando antes llegó otro más nuevo, diga lo que diga el reloj de la pared.'),
      ),
      F(
        B('Five orders, one by one', 'Cinco pedidos, uno por uno'),
        FIVE.story(5),
        B('The longer you wait for the late ones, the more complete the count, and the later you have it.', 'Cuanto más esperás a los que llegan tarde, más completo es el conteo, y más tarde lo tenés.'),
      ),
      F(
        B('Other windows', 'Otras ventanas'),
        [
          M(
            'Those of the five orders are tumbling windows: all the same size, one after the other, and each order falls in only one. They are the ones for a report, such as sales by the hour.',
            'Las de los cinco pedidos son ventanas tumbling: todas del mismo tamaño, una atrás de la otra, y cada pedido cae en una sola. Son las de un informe, como las ventas por hora.',
            { mark: ['tumbling'], look: ['t0', 't1', 't2', 't3'], at: 'tumbling' },
          ),
          M(
            'Hopping windows are also of a fixed size, but they overlap: the last 10 minutes, looked at every 5. One order falls in two of them.',
            'Las hopping también son de tamaño fijo, pero se superponen: los últimos 10 minutos, mirados cada 5. Un mismo pedido cae en dos.',
            { go: [B('order', 'pedido'), [336, 126], [336, 200]], also: [[B('order', 'pedido'), [336, 200], [336, 234], 'orange', 1]], mark: ['hopping'], at: 'hopping' },
          ),
          M(
            'Session windows have no fixed size: they gather what happens close together, and close after a silence. A visit to the web page is one: it begins with the first click and ends when the customer stops.',
            'Las de sesión no tienen tamaño fijo: juntan lo que pasa seguido, y cierran después de un silencio. Una visita a la página web es una: empieza con el primer clic y termina cuando el cliente deja de tocar.',
            { mark: ['session'], look: ['s0', 's1', 's2'], at: 'session' },
          ),
          M(
            'A join of two streams also uses a window. An order and its payment join if they have the same key and are at most 10 minutes apart. That of o2 comes 16 minutes later: it does not join. Both inputs need co-partitioning.',
            'Un join de dos streams también usa una ventana. Un pedido y su pago se unen si tienen la misma clave y están a 10 minutos como mucho. El de o2 llega 16 minutos después: no se une. Las dos entradas necesitan co-partitioning.',
            { go: ['o1', [276, 373], [348, 373], 'purple'], also: [['o2', [516, 373], [708, 373], 'red', 1]], show: [['cross', 612, 404]], mark: ['join'], at: 'join' },
          ),
          M(
            'Without that limit, the application would have to keep every order forever, in case its payment came one day.',
            'Sin ese límite, la aplicación tendría que guardar todos los pedidos para siempre, por si algún día llega su pago.',
            { mark: ['join'], at: 'join' },
          ),
        ],
        B('Choose the window by the question: a period, the last few minutes, a visit, or two events that go together.', 'Elegí la ventana por la pregunta: un período, los últimos minutos, una visita o dos eventos que van juntos.'),
      ),
      F(
        B('Two failures close together', 'Dos fallas que pasan cerca'),
        [
          M(
            'You want an alert when two failures are 10 seconds apart or less. A tumbling window cuts by the clock. One failure at second 8 and another at 13 are 5 seconds apart, but the cut at 10 leaves one on each side.',
            'Querés un aviso cuando dos fallas están a 10 segundos o menos. Una ventana tumbling corta según el reloj. Una falla en el segundo 8 y otra en el 13 están a 5 segundos, pero el corte del 10 deja una de cada lado.',
            { mark: ['cuts'], look: ['k0', 'k1'], at: 'cuts' },
          ),
          M(
            'With hopping windows of 10 seconds, a new one each second, those two are found, and others are not. The ones at 0.9 and 10.5 are 9.6 apart, and no window has both. They are only sure up to the size less the advance: 9 seconds. With an advance of one millisecond none is lost, but each failure falls in 10,000 windows.',
            'Con ventanas hopping de 10 segundos, una nueva cada segundo, esas dos aparecen, y otras no. Las de 0,9 y 10,5 están a 9,6, y ninguna ventana tiene a las dos. Son seguras solo hasta el tamaño menos el avance: 9 segundos. Con un avance de un milisegundo no se pierde ninguna, pero cada falla cae en 10.000 ventanas.',
            { mark: ['hops'], look: ['h0', 'h1'], at: 'hops' },
          ),
          M(
            'A session joins too much. Failures at 0, 8 and 16 make a single session, because no silence reaches 10 seconds, and the first and the last are 16 apart.',
            'Una sesión junta de más. Las fallas en 0, 8 y 16 son una sola sesión, porque ningún silencio llega a 10 segundos, y la primera y la última están a 16.',
            { mark: ['chain'], look: ['c0'], at: 'chain' },
          ),
          M(
            'A sliding window comes out of the records, and not out of the clock. With SlidingWindows.ofTimeDifferenceWithNoGrace() and 10 seconds, two failures are in the same window if at most 10 seconds go between them, both ends included. A new window appears only when a record comes in or goes out.',
            'Una ventana sliding sale de los mensajes, y no del reloj. Con SlidingWindows.ofTimeDifferenceWithNoGrace() y 10 segundos, dos fallas están en la misma ventana si entre ellas hay 10 segundos como mucho, con los dos bordes incluidos. Una ventana nueva aparece solo cuando un mensaje entra o sale.',
            { mark: ['slides'], look: ['l0', 'l1'], at: 'slides' },
          ),
        ],
        B('"Every 5 minutes" asks for hopping windows; "at most 10 seconds apart", for sliding ones.', '"Cada 5 minutos" pide ventanas hopping; "a 10 segundos como mucho", ventanas sliding.'),
      ),
    ],
    B('In scene 3, change the grace period to 0 and to 25 seconds. Which orders are lost, and which ones get in?', 'En la escena 3, cambiá el grace period a 0 y a 25 segundos. ¿Qué pedidos se pierden, y cuáles entran?'),
    [
      Q(
        B('Does waiting a minute on the clock on the wall move stream time forward?', '¿Esperar un minuto del reloj de la pared hace avanzar el stream time?'),
        [B('Yes, stream time follows the clock on the wall', 'Sí, el stream time sigue al reloj de la pared'), B('No, only the timestamps of the records move it', 'No, solo lo mueven los timestamps de los mensajes'), B('Only if the consumer keeps polling in that minute', 'Solo si el consumidor sigue haciendo poll en ese minuto')],
        1,
        B('Stream time is the highest timestamp seen so far. With no new records it does not change, and no window closes, however long you wait.', 'El stream time es el timestamp más alto visto hasta ahora. Sin mensajes nuevos no cambia, y no se cierra ninguna ventana, por más que esperes.'),
        [B('Stream time ignores the clock on the wall. With no new records, it stays where it was.', 'El stream time ignora el reloj de la pared. Sin mensajes nuevos, se queda donde estaba.'), null, B('A poll with no records brings no timestamps, so nothing moves stream time.', 'Un poll sin mensajes no trae timestamps, así que nada mueve el stream time.')],
      ),
      Q(
        B('Window [0, 10 s) with 5 s grace. Stream time is 12 s and a record with t = 4 s arrives.', 'Ventana [0, 10 s) con 5 s de grace period. El stream time es 12 s y llega un mensaje con t = 4 s.'),
        [B('It is accepted and updates the window', 'Se acepta y actualiza la ventana'), B('It is dropped as late, after the window end', 'Se descarta por tardío, después del fin de la ventana'), B('It opens a new window that starts at 4 s', 'Abre una ventana nueva que empieza en 4 s')],
        0,
        B('The window closes at 10 + 5 = 15 s of stream time. At 12 s it is still open.', 'La ventana cierra a los 10 + 5 = 15 s de stream time. A los 12 s sigue abierta.'),
        [null, B('Past the end of the window is not yet closed: the grace period keeps it open until 15 s, and stream time is 12 s.', 'Pasado el final de la ventana no quiere decir cerrada: el grace period la mantiene abierta hasta 15 s, y el stream time es 12 s.'), B('Tumbling windows are fixed in advance, aligned to their size. A record goes to the window that contains its timestamp.', 'Las ventanas tumbling están fijadas de antemano, alineadas a su tamaño. Un mensaje va a la ventana que contiene su timestamp.')],
      ),
      Q(
        B('A stream-stream join needs...', 'Un join entre dos streams necesita...'),
        [B('Only matching keys, no matter when the two records arrive', 'Solo claves coincidentes, sin importar cuándo llegan los dos mensajes'), B('A table on one of the two sides, always kept up to date', 'Una tabla de uno de los dos lados, que se mantiene siempre al día'), B('Matching keys within a time window, with co-partitioned inputs', 'Claves iguales dentro de una ventana de tiempo, con co-partitioning de las entradas')],
        2,
        B('Without a window the state to hold is unbounded. Without co-partitioning the matching records may never meet in the same task.', 'Sin ventana, el estado a guardar no tiene límite. Sin co-partitioning, los mensajes que coinciden pueden no encontrarse nunca en la misma tarea.'),
        [B('Two endless streams cannot be joined over all time; the join needs a time limit.', 'Dos streams sin fin no se pueden juntar sobre todo el tiempo; el join necesita un límite de tiempo.'), B('With a table it would be a stream-table join. Here both sides are streams.', 'Con una tabla sería un join entre stream y tabla. Acá los dos lados son streams.'), null],
      ),
    ],
    [
      prep(26),
      S(
        B('Start a count for each window', 'Arrancá un conteo por ventana'),
        B('In terminal A, run an application that counts the orders of each key in windows of 10 seconds, with a grace period of 5. It keeps running until Ctrl+C.', 'En la terminal A, corré una aplicación que cuenta los pedidos de cada clave en ventanas de 10 segundos, con un grace period de 5. Sigue corriendo hasta Ctrl+C.'),
        run('windows 26'),
        B('The topology becomes RUNNING.', 'La topología queda RUNNING.'),
        V(
          'The group course-window-26 appears with one member, and a new topic, course-window-26-window-counts-changelog.',
          'Aparece el grupo course-window-26 con un miembro, y un tópico nuevo, course-window-26-window-counts-changelog.',
        ),
      ),
      S(
        B('Write down what you expect, and send the five orders', 'Anotá qué esperás y mandá los cinco pedidos'),
        B('They arrive in the order t=1s, 12s, 4s, 30s, 2s. Before you run it, write down how many each window will count. Then, in terminal B:', 'Llegan en el orden t=1s, 12s, 4s, 30s, 2s. Antes de correrlo, anotá cuántos va a contar cada ventana. Después, en la terminal B:'),
        run('window-seed 26'),
        B('Under each order, its window, and the key that its count will have in lab26-windows. That key carries the start and the end of the window in milliseconds since 1970, which is how Kafka writes a time.', 'Debajo de cada pedido, su ventana, y la clave que va a tener su conteo en lab26-windows. Esa clave lleva el comienzo y el fin de la ventana en milisegundos desde 1970, que es como Kafka escribe una hora.'),
        V(
          'lab26 receives five records, and lab26-windows four counts; hover their keys: A with the start and the end of its window. The last record, too late, adds no count.',
          'lab26 recibe cinco mensajes, y lab26-windows cuatro conteos; pasá el mouse por sus claves: A con el comienzo y el fin de su ventana. El último mensaje, que llegó tarde, no suma ningún conteo.',
        ),
      ),
      S(
        B('Compare with what you wrote down', 'Compará con lo que anotaste'),
        B('Read the counts. There is one for each order that got in, so the first window appears twice. Then stop A with Ctrl+C.', 'Leé los conteos. Hay uno por cada pedido que entró, así que la primera ventana aparece dos veces. Después cortá A con Ctrl+C.'),
        run('read-topic lab26-windows read_committed'),
        B('RECORDS 4. The first window reaches 2 with the order of second 4; that of second 2, which came too late, does not make it 3.', 'RECORDS 4. La primera ventana llega a 2 con el pedido del segundo 4; el del segundo 2, que llegó demasiado tarde, no la lleva a 3.'),
      ),
      S(
        B('Wait longer: 25 seconds of grace', 'Esperá más: 25 segundos de grace period'),
        B('In A, start the same application with a grace period of 25. It is another group, so it reads the same five orders from the beginning, and it writes its counts to lab26-other-grace. When it says RUNNING, read them in B. Then stop A.', 'En A, arrancá la misma aplicación con un grace period de 25. Es otro grupo, así que lee los mismos cinco pedidos desde el principio, y escribe sus conteos en lab26-other-grace. Cuando diga RUNNING, leelos en B. Después cortá A.'),
        run('windows 26 25') + '\n' + run('read-topic lab26-other-grace read_committed'),
        B('RECORDS 5: now the first window reaches 3. The orders are the same; what changed is how long you were willing to wait. Try 0 too: it adds three more counts, and both late orders are lost.', 'RECORDS 5: ahora la primera ventana llega a 3. Los pedidos son los mismos; lo que cambió es cuánto estabas dispuesto a esperar. Probá también con 0: suma tres conteos más, y se pierden los dos pedidos tardíos.'),
        V(
          'A second group, course-window-26-grace-25, and five counts in lab26-other-grace.',
          'Un segundo grupo, course-window-26-grace-25, y cinco conteos en lab26-other-grace.',
        ),
      ),
    ],
    'windows',
  );

  // 27 Streams from the inside
  add(
    'streams-internals',
    B('Streams from the inside', 'Streams por dentro'),
    B('Tasks, threads, standby copies, and what happens to a bad record.', 'Tareas, hilos, copias standby y qué pasa con un mensaje malo.'),
    'streams-scaling',
    [
      F(
        B('Partitions become tasks', 'Las particiones se vuelven tareas'),
        [
          M(
            'The input has three partitions, so Kafka Streams creates three tasks: 0_0, 0_1 and 0_2. Each task owns its partition and its state store.',
            'La entrada tiene tres particiones, así que Kafka Streams crea tres tareas: 0_0, 0_1 y 0_2. Cada tarea es dueña de su partición y de su state store.',
            { mark: ['task0', 'store0', 'task1', 'store1', 'task2', 'store2'], at: 'task1' },
          ),
          M(
            'If the same topology also read a topic with two partitions, the tasks would still be three, as many as the topic with more. Task 0_0 reads partition 0 of both, 0_1 reads partition 1 of both, and 0_2 reads only the larger one. A join is another matter: both topics need the same number of partitions.',
            'Si la misma topología leyera también un tópico de dos particiones, las tareas seguirían siendo tres, tantas como las del tópico que tiene más. La tarea 0_0 lee la partición 0 de los dos, la 0_1 la partición 1 de los dos, y la 0_2 solo la del más grande. Un join es otra cosa: los dos tópicos necesitan la misma cantidad de particiones.',
            { mark: ['task0', 'task1', 'task2'], at: 'task2' },
          ),
          M(
            'Stream threads run the tasks; num.stream.threads sets how many each instance has. Here each strip is a thread: thread 1 runs 0_0 and 0_2, and thread 2 runs 0_1.',
            'Los hilos de Streams corren las tareas; num.stream.threads dice cuántos tiene cada instancia. Acá cada franja es un hilo: el hilo 1 corre 0_0 y 0_2, y el hilo 2 corre 0_1.',
            { mark: ['thread0', 'thread1'], at: 'thread0' },
          ),
          M(
            'More threads or more instances share those same three tasks and never create new ones: a fourth thread would have nothing to do.',
            'Más hilos o más instancias se reparten esas mismas tres tareas y nunca crean nuevas: un cuarto hilo no tendría nada que hacer.',
            { add: [['card', 34, 366, 692, 46, B('Thread 4 · no task', 'Hilo 4 · sin tarea'), '', 'red']], at: [380, 389] },
          ),
          M(
            'Its internal topics have as many partitions as the tasks that use them. A -repartition only passes records on. A -changelog is compacted: it keeps the last value of each key, and whoever deletes it deletes the state.',
            'Sus tópicos internos tienen tantas particiones como las tareas que los usan. Un -repartition solo pasa mensajes. Un -changelog es compactado: guarda el último valor de cada clave, y quien lo borra, borra el estado.',
            { mark: ['store0', 'store1', 'store2'], at: 'store1' },
          ),
        ],
        B('The partitions set how much can run at the same time; more threads do not raise it.', 'Las particiones ponen el máximo que puede correr a la vez; más hilos no lo suben.'),
      ),
      F(
        B('Keep a warm copy', 'Tené una copia lista'),
        [
          M(
            'A second instance joins, and task 0_2 is going to move to it.',
            'Entra una segunda instancia, y la tarea 0_2 va a pasar a ella.',
            { go: ['0_2', 'thread0', 'task2', 'blue'], mark: ['task2'] },
          ),
          M(
            'There its store has to be rebuilt, by replaying the changelog topic, and that takes time: until it ends, the state of the client is REBALANCING. If the disk of state.dir is still there after a restart, there is hardly anything to replay.',
            'Ahí su store se tiene que reconstruir, repasando el tópico changelog, y eso lleva tiempo: hasta que termina, el estado del cliente es REBALANCING. Si el disco de state.dir sigue ahí después de un reinicio, no hay casi nada que repasar.',
            { go: [B('restore', 'restaurar'), 'changelog', 'store2', 'green'], mark: ['store2'] },
          ),
          M(
            'Meanwhile nobody stops: the first instance goes on with the task, and B copies the state, as a warmup replica. Every 10 minutes, by default, a rebalance asks whether it is ready.',
            'Mientras tanto nadie para: la primera instancia sigue con la tarea, y B copia el estado, como warmup replica. Cada 10 minutos, por defecto, un rebalance pregunta si ya está lista.',
            { mark: ['instA', 'store2'], at: 'store2' },
          ),
          M(
            'With num.standby.replicas=1, B was already keeping an up to date copy of that store, a standby, so the move is quick: Streams prefers the instance that holds the standby.',
            'Con num.standby.replicas=1, B ya tenía una copia al día de ese store, un standby, así que el cambio es rápido: Streams prefiere la instancia que tiene el standby.',
            { mark: ['store2'], at: 'store2' },
          ),
          M(
            'And what had been read since the last commit? With processing.guarantee=at_least_once, the default, it is read again, and it can count twice. With exactly_once_v2, the offset, the state and the output are committed in one transaction, so it counts once. Those are the only two values: an application that still has exactly_once, from before Kafka 4, does not start.',
            '¿Y lo que se había leído desde el último commit? Con processing.guarantee=at_least_once, el valor por defecto, se lee otra vez, y puede contar dos veces. Con exactly_once_v2, el offset, el estado y la salida se confirman en una sola transacción, así que cuenta una vez. Son los dos únicos valores: una aplicación que todavía tiene exactly_once, de antes de Kafka 4, no arranca.',
            { mark: ['store2'], at: 'store2' },
          ),
        ],
        B('A copy kept ready uses disk and network, and in return you recover faster.', 'Una copia siempre lista ocupa disco y red, y a cambio te recuperás más rápido.'),
      ),
      F(
        B('Decide what a bad record does', 'Decidí qué hace un mensaje malo'),
        [
          M(
            'A record in P0 cannot be read: not-a-number, where a number should be.',
            'Un mensaje de P0 no se puede leer: not-a-number, donde debería haber un número.',
            { go: ['not-a-number', 'g0-1', 'task0', 'red'] },
          ),
          M(
            'deserialization.exception.handler decides: by default the application stops; LogAndContinueExceptionHandler skips the record and goes on.',
            'Decide deserialization.exception.handler: por defecto la aplicación se detiene; LogAndContinueExceptionHandler saltea el mensaje y sigue.',
            { add: [['cross', 131, 272]], at: 'task0' },
          ),
          M(
            'processing.exception.handler and production.exception.handler cover your own code and the writes. errors.dead.letter.queue.topic.name copies the bad record to a topic, so skipping it leaves a trace.',
            'processing.exception.handler y production.exception.handler cubren tu propio código y las escrituras. errors.dead.letter.queue.topic.name copia el mensaje malo a un tópico, así saltearlo deja un rastro.',
            { go: ['not-a-number', 'task0', 'dlq'], mark: ['dlq'] },
          ),
          M(
            'dropped-records-total counts the skipped ones. If nobody looks at it, you lose data and nobody finds out.',
            'dropped-records-total cuenta los salteados. Si nadie la mira, perdés datos y nadie se entera.',
            { mark: ['task0'], at: 'task0' },
          ),
          M(
            'An exception that none of them covers kills its thread. An uncaught exception handler that answers REPLACE_THREAD starts another one. And a process that is up does not say that it works: with all its threads dead, alive-stream-threads is 0 and the state of the client is ERROR. That is what a health check has to look at.',
            'Una excepción que ninguno de ellos cubre mata a su hilo. Un uncaught exception handler que contesta REPLACE_THREAD arranca otro. Y que el proceso esté prendido no dice que trabaje: con todos sus hilos muertos, alive-stream-threads vale 0 y el estado del cliente es ERROR. Eso es lo que tiene que mirar un health check.',
            { mark: ['instA', 'instB'], at: 'instB' },
          ),
        ],
        B('Skipping a record is a decision: keep it somewhere, so that you can look at it later.', 'Saltear un mensaje es una decisión: guardalo en algún lado, para poder mirarlo después.'),
      ),
    ],
    B('In the first scene, change the number of stream threads. Three partitions make three tasks: a fourth thread has nothing to do.', 'En la primera escena, cambiá la cantidad de hilos. Tres particiones hacen tres tareas: un cuarto hilo no tiene nada que hacer.'),
    [
      Q(
        B('A Streams application reads one topic with three partitions and runs four instances with one thread each. How many instances process records?', 'Una aplicación Streams lee un tópico con tres particiones y corre cuatro instancias con un hilo cada una. ¿Cuántas instancias procesan mensajes?'),
        [B('Four: the tasks are split further', 'Cuatro: las tareas se subdividen'), B('Three: there are only three tasks', 'Tres: hay solo tres tareas'), B('One: the others wait as backups', 'Una: las demás esperan como respaldo')],
        1,
        B('The input partitions fix the number of tasks. The fourth instance has no active task; it can hold standby copies if they are configured.', 'Las particiones de entrada fijan la cantidad de tareas. La cuarta instancia no tiene tarea activa; puede guardar copias standby si están configuradas.'),
        [B('A task is the unit of work, one per input partition; it is never split.', 'Una tarea es la unidad de trabajo, una por partición de entrada; nunca se divide.'), null, B('Tasks are spread over the instances, not all given to one.', 'Las tareas se reparten entre las instancias, no se le dan todas a una.')],
      ),
      Q(
        B('What does num.standby.replicas=1 buy?', '¿Qué se gana con num.standby.replicas=1?'),
        [B('A faster takeover: another instance already has the store', 'Un relevo más rápido: otra instancia ya tiene el store'), B('Twice the processing capacity for the same input', 'El doble de capacidad de procesamiento para la misma entrada'), B('A second copy of the input topic, kept on another broker', 'Una segunda copia del tópico de entrada, en otro broker')],
        0,
        B('Without a standby the new owner has to replay the changelog before it can process.', 'Sin standby, el nuevo dueño tiene que releer el changelog antes de poder procesar.'),
        [null, B('A standby processes no input; it only follows a changelog.', 'Un standby no procesa entrada; solo sigue un changelog.'), B('Standbys copy a state store, not a topic; copies of a topic come from replication.', 'Los standbys copian un state store, no un tópico; las copias de un tópico salen de la replicación.')],
      ),
      Q(
        B('An exception escapes a stream thread. What can the uncaught exception handler choose?', 'Una excepción se escapa de un stream thread. ¿Qué puede elegir el uncaught exception handler?'),
        [B('Only write a log line and let the thread die', 'Solo escribir una línea de log y dejar morir el hilo'), B('Send the record back to the broker so that it is read again', 'Devolverle el mensaje al broker para que se vuelva a leer'), B('Replace the thread or shut down the client or the application', 'Reemplazar el hilo, o apagar el cliente o la aplicación entera')],
        2,
        B('The three answers are REPLACE_THREAD, SHUTDOWN_CLIENT and SHUTDOWN_APPLICATION. Replacing the thread retries the same record, so it only helps when the failure is transient.', 'Las tres respuestas son REPLACE_THREAD, SHUTDOWN_CLIENT y SHUTDOWN_APPLICATION. Reemplazar el hilo reintenta el mismo mensaje: solo sirve si la falla es pasajera.'),
        [B('The handler returns a decision, not just a log line. Letting the thread die quietly is not one of its choices.', 'El handler devuelve una decisión, no solo una línea de log. Dejar morir el hilo en silencio no es una de sus opciones.'), B('Records are never sent back; after a restart they are read again from the committed offsets.', 'Los mensajes nunca se devuelven; después de un reinicio se leen de nuevo desde los committed offsets.'), null],
      ),
    ],
    [
      prep(27),
      S(
        B('Fill three partitions', 'Llená tres particiones'),
        B('Six readings with Long values, two for each partition.', 'Seis lecturas con valores Long, dos por partición.'),
        run('task-seed 27'),
        B('Six ACK lines over partitions 0, 1 and 2.', 'Seis líneas ACK repartidas en las particiones 0, 1 y 2.'),
        V(
          'lab27 receives six records, two in each partition.',
          'lab27 recibe seis mensajes, dos en cada partición.',
        ),
      ),
      S(
        B('One instance, two threads', 'Una instancia, dos hilos'),
        B('In terminal A, run the application with two stream threads; it runs until Ctrl+C. Its code is tasks() in src/main/java/course/Streaming.java.', 'En la terminal A, corré la aplicación con dos stream threads; corre hasta Ctrl+C. El código es tasks() en src/main/java/course/Streaming.java.'),
        run('tasks 27 2'),
        B('Two THREAD lines share the tasks 0_0, 0_1 and 0_2. No standby yet: there is no other instance.', 'Dos líneas THREAD se reparten las tareas 0_0, 0_1 y 0_2. Todavía sin standby: no hay otra instancia.'),
        V(
          'The group course-tasks-27 appears with two members, one per thread, and a new topic, course-tasks-27-sum-by-sensor-changelog; lab27-sums receives the sums.',
          'Aparece el grupo course-tasks-27 con dos miembros, uno por hilo, y un tópico nuevo, course-tasks-27-sum-by-sensor-changelog; lab27-sums recibe las sumas.',
        ),
      ),
      S(
        B('Add a second instance', 'Sumá una segunda instancia'),
        B('In terminal B, run the same application with one thread and wait about twenty seconds. Watch both terminals.', 'En la terminal B, corré la misma aplicación con un hilo y esperá unos veinte segundos. Mirá las dos terminales.'),
        run('tasks 27 1'),
        B('B first holds only standby tasks while it copies the stores, then becomes active for one task. Each instance keeps standbys of tasks that are active on the other.', 'B primero tiene solo tareas standby mientras copia los stores y después queda activa en una tarea. Cada instancia guarda standbys de tareas que están activas en la otra.'),
        V(
          'course-tasks-27 rebalances and comes back to Stable with three members: the two threads of A and the one of B.',
          'course-tasks-27 rebalancea y vuelve a Stable con tres miembros: los dos hilos de A y el de B.',
        ),
      ),
      S(
        B('Send a bad record', 'Mandá un mensaje malo'),
        B('In terminal C, write a text value where a Long is expected, then read the dead letter topic. When done, stop terminals A and B with Ctrl+C.', 'En la terminal C, escribí un valor de texto donde se espera un Long y después leé el dead letter topic. Al terminar, detené las terminales A y B con Ctrl+C.'),
        run('put 27 sensor-0 not-a-number') + '\n' + run('dlq 27'),
        B('Both instances keep running. DLQ shows the record with SerializationException and its topic, partition and offset.', 'Las dos instancias siguen corriendo. DLQ muestra el mensaje con SerializationException y su tópico, partición y offset.'),
        V(
          'lab27 receives not-a-number in P0, lab27-dlq receives its copy, and course-tasks-27 moves its bookmark in P0 to 3: the bad record was skipped. lab27-sums does not change.',
          'lab27 recibe not-a-number en P0, lab27-dlq recibe su copia, y course-tasks-27 mueve su señalador en P0 a 3: el mensaje malo se salteó. lab27-sums no cambia.',
        ),
      ),
    ],
    'streamsArch',
  );

  // 28 Identity, permission, privacy
  add(
    'security',
    B('Identity, permission, privacy', 'Identidad, permiso, privacidad'),
    B('Authentication, authorization and encryption answer different questions.', 'Autenticación, autorización y cifrado responden preguntas distintas.'),
    'security-acl',
    [
      F(
        B('Know who is connecting', 'Sabé quién se conecta'),
        [
          M(
            'cashier, the application that takes the orders, connects and authenticates with SASL, with a mechanism such as SCRAM or OAuth: now the cluster knows who is asking.',
            'cashier, la aplicación que toma los pedidos, se conecta y se autentica con SASL, con un mecanismo como SCRAM u OAuth: ahora el clúster sabe quién pide.',
            { go: ['User:cashier', 'cashier', 'authn', 'blue'], mark: ['authn'] },
          ),
          M(
            'TLS is a separate layer: it encrypts the connection, and it can also authenticate a client by its certificate.',
            'TLS es otra capa: cifra la conexión, y también puede autenticar a un cliente por su certificado.',
            { mark: ['cashier'], at: [380, 330] },
          ),
          M(
            'A password sent over a plaintext connection travels in clear: authenticating is not keeping secrets.',
            'Una contraseña enviada por una conexión sin cifrar viaja en claro: autenticarse no es guardar secretos.',
            { go: [B('password', 'contraseña'), 'cashier', 'authn', 'red'], add: [['text', 100, 199, B('in clear', 'en claro'), 12, 'red']] },
          ),
        ],
        B('Authentication asks “who are you?”', 'La autenticación pregunta «¿quién sos?».'),
      ),
      F(
        B('Grant the smallest useful permission', 'Otorgá el permiso mínimo útil'),
        [
          M(
            'The ACL gives cashier WRITE on the topic orders: its write is allowed.',
            'La ACL le da a cashier WRITE sobre el tópico orders: su escritura se permite.',
            { go: ['WRITE', 'acl', 'topic', 'green'], mark: ['acltable'] },
          ),
          M(
            'kitchen, the application that prepares the orders, has READ on the topic and on its consumer group: it can read them.',
            'kitchen, la aplicación que prepara los pedidos, tiene READ sobre el tópico y sobre su consumer group: puede leerlos.',
            { go: ['READ', 'topic', 'kitchen', 'purple'], show: [['card', 20, 304, 370, 56, B('read allowed', 'lectura permitida'), B('kitchen has READ on orders and on its group', 'kitchen tiene READ sobre orders y sobre su grupo'), 'green']], mark: ['acltable'] },
          ),
          M(
            'But kitchen has no WRITE. If it tries to write an order, the broker rejects it with TopicAuthorizationException, although its password is right.',
            'Pero kitchen no tiene WRITE. Si intenta escribir un pedido, el broker lo rechaza con TopicAuthorizationException, aunque su contraseña sea correcta.',
            { go: ['WRITE', 'kitchen', 'acl', 'red'], add: [['cross', 582, 190], ['card', 20, 304, 370, 56, 'TopicAuthorizationException', B('kitchen is known, but may not write', 'kitchen es conocido, pero no puede escribir'), 'red']] },
          ),
          M(
            'Each permission names an operation on a resource: read a topic, write a topic, use a group. Give each principal the smallest set it needs. With --resource-pattern-type prefixed, one ACL covers every topic whose name starts the same way, the future ones too.',
            'Cada permiso nombra una operación sobre un recurso: leer un tópico, escribir un tópico, usar un grupo. Dale a cada principal el conjunto más chico que necesite. Con --resource-pattern-type prefixed, una sola ACL cubre todos los tópicos cuyo nombre empieza igual, también los futuros.',
            { mark: ['acltable'], at: 'acltable' },
          ),
        ],
        B('Authorization asks “what may you do?”', 'La autorización pregunta «¿qué podés hacer?».'),
      ),
      F(
        B('Configure the client to match', 'Configurá el cliente a juego'),
        [
          M(
            'The client says which side it speaks with security.protocol: PLAINTEXT, SSL, SASL_PLAINTEXT or SASL_SSL.',
            'El cliente dice qué lado habla con security.protocol: PLAINTEXT, SSL, SASL_PLAINTEXT o SASL_SSL.',
            { go: ['security.protocol', 'config', 'authn', 'blue'] },
          ),
          M(
            'SASL adds sasl.mechanism and the credentials; TLS adds a truststore to verify the broker and, for mutual TLS, a keystore.',
            'SASL agrega sasl.mechanism y las credenciales; TLS agrega un truststore para verificar al broker y, para TLS mutuo, un keystore.',
            { mark: ['config'], at: 'config' },
          ),
          M(
            'This lab uses SASL_PLAINTEXT with public demo credentials and no TLS. Production needs TLS, managed secrets, rotation and least privilege, audited.',
            'Este laboratorio usa SASL_PLAINTEXT con credenciales de demo públicas y sin TLS. En producción hacen falta TLS, secretos gestionados, rotación y mínimo privilegio, auditado.',
            { mark: ['authn'], at: [577, 420] },
          ),
        ],
        B('In production, encrypt the connection, keep and change the passwords safely, and give each one only the permissions it uses.', 'En producción, cifrá la conexión, guardá y cambiá las contraseñas de forma segura, y dale a cada uno solo los permisos que usa.'),
      ),
      F(
        B('TLS, with nobody left outside', 'TLS, sin dejar a nadie afuera'),
        [
          M(
            'The broker shows its certificate. The truststore of the client says whether to believe it. And its name has to be the one that the client called: with an IP address that is not in it, the connection fails.',
            'El broker muestra su certificado. El truststore del cliente dice si le cree. Y su nombre tiene que ser el que llamó el cliente: con una dirección IP que no está ahí, la conexión falla.',
            { go: [B('certificate', 'certificado'), 'tbroker', [270, 124], 'green'], mark: ['tbroker', 'tclient'], at: 'tclient' },
          ),
          M(
            'With ssl.client.auth=required, the broker asks the client for its own too: it is in its keystore. That is mutual TLS. By default the value is none, and the broker does not ask.',
            'Con ssl.client.auth=required, el broker también le pide el suyo al cliente: está en su keystore. Eso es TLS mutuo. Por defecto el valor es none, y el broker no lo pide.',
            { go: [B('certificate', 'certificado'), 'tclient', [490, 170], 'orange'], mark: ['tbroker', 'tclient'], at: 'tbroker' },
          ),
          M(
            'To go from PLAINTEXT to TLS with no outage: open a second port in the brokers, one by one; move the clients to it; move the traffic between the brokers; and close the old port last.',
            'Para pasar de PLAINTEXT a TLS sin cortes: abrí un segundo puerto en los brokers, uno por uno; pasá los clientes; pasá el tráfico entre los brokers; y cerrá el puerto viejo al final.',
            { mark: ['p1', 'p2', 'p3', 'p4'], at: 'p4' },
          ),
          M(
            'It has a cost. With no TLS, the broker sends what is in the page cache straight to the network: zero-copy. With TLS it has to encrypt it first, and that takes processor.',
            'Tiene un costo. Sin TLS, el broker manda lo que está en el page cache directo a la red: zero-copy. Con TLS primero lo tiene que cifrar, y eso lleva procesador.',
            { mark: ['zero'], at: 'zero' },
          ),
        ],
        B('Open the new door first, and close the old one last.', 'Abrí primero la puerta nueva, y cerrá la vieja al final.'),
      ),
    ],
    B('Try the three requests: cashier writes, kitchen reads, kitchen writes. In the three the identity is valid; only the permission changes.', 'Probá los tres pedidos: cashier escribe, kitchen lee, kitchen escribe. En los tres la identidad es válida; lo único que cambia es el permiso.'),
    [
      Q(
        B('A client is authenticated. Does that guarantee it can write any topic?', 'Un cliente está autenticado. ¿Eso garantiza que pueda escribir cualquier tópico?'),
        [B('Yes; a known client may write any topic', 'Sí; un cliente conocido puede escribir en cualquier tópico'), B('Only for topics it has already read from', 'Solo en los tópicos de los que ya leyó'), B('No; authorization is a separate check', 'No; la autorización es otra verificación')],
        2,
        B('A valid identity still needs permission for each requested resource and operation.', 'Una identidad válida igual necesita permiso para cada recurso y operación.'),
        [B('Knowing who a client is still says nothing about what it may do.', 'Saber quién es un cliente todavía no dice nada de qué puede hacer.'), B('Kafka grants by ACL, not by history. Reading a topic gives no right to write it.', 'Kafka otorga por ACL, no por historial. Leer un tópico no da derecho a escribirlo.'), null],
      ),
      Q(
        B('What does SASL/PLAIN on a plaintext listener give you, and what does it not?', '¿Qué te da SASL/PLAIN en un listener sin cifrar, y qué no?'),
        [B('Both authentication and encryption of the traffic', 'Autenticación y también cifrado del tráfico'), B('Authorization for every topic of the cluster', 'Autorización sobre todos los tópicos del clúster'), B('Authentication, but credentials travel unencrypted', 'Autenticación, pero las credenciales viajan sin cifrar')],
        2,
        B('Who you are, what you may do and who can read the wire are three separate questions. Only TLS answers the third.', 'Quién sos, qué podés hacer y quién puede leer el cable son tres preguntas distintas. Solo TLS contesta la tercera.'),
        [B('PLAIN means the mechanism sends credentials as they are. Encryption would come from TLS, which is absent here.', 'PLAIN quiere decir que el mecanismo manda las credenciales tal cual. El cifrado vendría de TLS, que acá no está.'), B('SASL says who you are; what you may touch is decided by ACLs.', 'SASL dice quién sos; qué podés tocar lo deciden las ACL.'), null],
      ),
      Q(
        B('A principal has READ on a topic and no WRITE. It tries to produce.', 'Un principal tiene READ sobre un tópico y no tiene WRITE. Intenta publicar.'),
        [B('TopicAuthorizationException', 'TopicAuthorizationException'), B('The write succeeds: READ implies WRITE', 'La escritura funciona: READ implica WRITE'), B('The broker creates the missing ACL automatically', 'El broker crea la ACL que falta automáticamente')],
        0,
        B('Permissions are per operation and resource. In this lab the client also turns off idempotence so the denial shows at the topic check.', 'Los permisos son por operación y recurso. En este laboratorio el cliente además desactiva la idempotencia para que el rechazo aparezca en el control del tópico.'),
        [null, B('Kafka operations are granted one by one. READ gives no WRITE.', 'Las operaciones de Kafka se otorgan una por una. READ no da WRITE.'), B('A broker never grants permissions on its own; an administrator has to add the ACL.', 'Un broker nunca otorga permisos por su cuenta; un administrador tiene que agregar la ACL.')],
      ),
    ],
    [
      prep(28),
      S(
        B('Start the ACL sandbox', 'Arrancá el entorno de ACL'),
        B('This is a separate single-node broker with no host port. Demo credentials are intentionally public.', 'Es otro broker de un solo nodo, sin puerto publicado. Las credenciales de demo son públicas a propósito.'),
        'docker compose --profile security up -d --wait secure',
        B('The secure service is healthy. It uses authentication plus ACLs, without TLS in this isolated demo.', 'El servicio secure está saludable. Usa autenticación y ACL, sin TLS en esta demo aislada.'),
        V(
          'Under the three brokers there is a new box, secure. It is another broker, not a part of the cluster, and it has no permissions yet.',
          'Debajo de los tres brokers aparece un recuadro nuevo, secure. Es otro broker, no parte del clúster, y todavía no tiene permisos.',
        ),
      ),
      S(
        B('Apply least privilege', 'Aplicá mínimo privilegio'),
        B('The administrator creates a topic and gives each application only what it needs: cashier, which takes the orders, may write them; kitchen, which prepares them, may read them.', 'El administrador crea un tópico y le da a cada aplicación solo lo que necesita: cashier, que toma los pedidos, puede escribirlos; kitchen, que los prepara, puede leerlos.'),
        run('acl setup'),
        B('Three lines, one per permission: WRITE for User:cashier on the topic, and READ for User:kitchen on the topic and on its consumer group.', 'Tres líneas, una por permiso: WRITE para User:cashier sobre el tópico, y READ para User:kitchen sobre el tópico y sobre su consumer group.'),
        V(
          'The box secure lists the same three permissions: who, what it may do and on what. lab28-secured keeps 0 records.',
          'El recuadro secure muestra los mismos tres permisos: quién, qué puede hacer y sobre qué. lab28-secured guarda 0 mensajes.',
        ),
      ),
      S(
        B('Compare authorized and denied', 'Compará permitido y denegado'),
        B('cashier writes an order and kitchen reads it. Then kitchen tries to write one, and that last command has to fail. The client disables producer idempotence for this test on purpose: an idempotent producer first requests a producer id, and that request is authorized by IDEMPOTENT_WRITE on the cluster or WRITE on some topic, so kitchen would fail earlier with ClusterAuthorizationException instead of reaching the topic permission check.', 'cashier escribe un pedido y kitchen lo lee. Después kitchen intenta escribir uno, y ese último comando tiene que fallar. El cliente desactiva la idempotencia del productor en esta prueba a propósito: un productor idempotente primero pide un producer ID, y ese pedido se autoriza con IDEMPOTENT_WRITE sobre el clúster o WRITE sobre algún tópico, así que kitchen fallaría antes con ClusterAuthorizationException en vez de llegar al control de permisos del tópico.'),
        run('acl write cashier') + '\n' + run('acl read kitchen') + '\n' + run('acl write kitchen'),
        B('The write of cashier prints ACK. The read of kitchen prints order-42 and RECORDS 1. The write of kitchen ends with TopicAuthorizationException: its password is right, but it has no permission to write.', 'La escritura de cashier imprime ACK. La lectura de kitchen imprime order-42 y RECORDS 1. La escritura de kitchen termina con TopicAuthorizationException: su contraseña es correcta, pero no tiene permiso para escribir.'),
        V(
          'In the box secure, lab28-secured keeps 1 record, the one of cashier: the rejected write added nothing. lab28 stays empty, because it is in the other cluster.',
          'En el recuadro secure, lab28-secured guarda 1 mensaje, el de cashier: la escritura rechazada no agregó nada. lab28 sigue vacío, porque está en el otro clúster.',
        ),
      ),
      S(
        B('Stop the sandbox', 'Detené el entorno'),
        B('Release its resources. The main course cluster remains running.', 'Liberá sus recursos. El clúster principal sigue funcionando.'),
        'docker compose --profile security stop secure',
        B('The optional broker stops.', 'El broker opcional se detiene.'),
        V('The box secure disappears; the three brokers stay the same.', 'El recuadro secure desaparece; los tres brokers siguen igual.'),
      ),
    ],
    'security',
  );

  // 29 Observe the system, not one light
  add(
    'operations',
    B('Observe the system, not one light', 'Observá el sistema, no una luz'),
    B('Use metrics, logs and a business-level probe together.', 'Combiná métricas, logs y una prueba de negocio.'),
    'operations-metrics',
    [
      F(
        B('Start with a user-visible question', 'Empezá con una pregunta visible para el usuario'),
        [
          M(
            'Start with what a customer would ask: did order-42 reach the kitchen within our target, say two seconds?',
            'Empezá por lo que preguntaría un cliente: ¿order-42 llegó a la cocina dentro de nuestra meta, digamos dos segundos?',
            { go: ['order-42', 'producer', 'consumer'], mark: ['probe'] },
          ),
          M(
            'Measure that end to end, with a probe that sends a known order and times its arrival. An uptime check says only that a process is running.',
            'Medilo de punta a punta, con una sonda que manda un pedido conocido y mide cuándo llega. Un chequeo de que el proceso está arriba solo dice eso.',
            { add: [['text', 380, 176, B('probe: sent 10:42:03 · arrived 10:42:04', 'sonda: enviado 10:42:03 · llegó 10:42:04'), 12, 'green']], mark: ['probe'], at: 'probe' },
          ),
          M(
            'Then use the metrics of brokers and clients to explain the result.',
            'Después usá las métricas de brokers y clientes para explicar el resultado.',
            { mark: ['producer', 'topic', 'consumer'], at: 'topic' },
          ),
        ],
        B('A broker that is up does not mean that the records arrive.', 'Que un broker esté prendido no quiere decir que los mensajes lleguen.'),
      ),
      F(
        B('Look at pressure and replication', 'Mirá presión y replicación'),
        [
          M(
            'Producers write 1000 events per second and consumers read 800: the difference stays in the log, and the lag grows by 200 each second.',
            'Los productores escriben 1000 eventos por segundo y los consumidores leen 800: la diferencia queda en el log, y el lag crece 200 por segundo.',
            { go: ['1000/s', 'producer', 'topic'], at: [380, 410] },
          ),
          M(
            'Clients expose their metrics over JMX. On a producer, watch record-error-rate, record-retry-rate and request-latency-avg.',
            'Los clientes exponen sus métricas por JMX. En un productor, mirá record-error-rate, record-retry-rate y request-latency-avg.',
            { mark: ['producer'], at: 'producer' },
          ),
          M(
            'On a consumer, records-lag-max, rebalance-rate-per-hour and time-between-poll-avg.',
            'En un consumidor, records-lag-max, rebalance-rate-per-hour y time-between-poll-avg.',
            { mark: ['consumer'], at: 'consumer' },
          ),
          M(
            'On the brokers, under-replicated and offline partitions say whether the copies are healthy. A trend with a symptom tells you more than one threshold: sound the alarm when the lag keeps growing for a while, and not when it passes a number.',
            'En los brokers, las particiones subreplicadas y fuera de línea dicen si las copias están sanas. Una tendencia con un síntoma dice más que un umbral: que suene la alarma cuando el lag crece durante un rato, y no cuando pasa un número.',
            { mark: ['topic'], at: 'topic' },
          ),
          M(
            'Not every line of the log is a problem. A client closes a connection that has been idle for 9 minutes, connections.max.idle.ms, and opens it again when it needs it.',
            'No toda línea del log es un problema. Un cliente cierra una conexión que lleva 9 minutos sin uso, connections.max.idle.ms, y la abre de nuevo cuando la necesita.',
            { mark: ['producer'], at: 'producer' },
          ),
        ],
        B('A number that keeps rising, together with something that goes wrong, says more than a lone alarm.', 'Un número que no para de subir, junto con algo que anda mal, dice más que una alarma suelta.'),
      ),
      F(
        B('Diagnose before scaling', 'Diagnosticá antes de escalar'),
        [
          M(
            'The lag keeps growing. Adding consumers is the first idea, but first find what is slow. It can be a slow dependency, like the database of the kitchen; a hot partition that gets most of the keys; or records that keep failing.',
            'El lag sigue creciendo. Sumar consumidores es la primera idea, pero primero buscá qué está lento. Puede ser una dependencia lenta, como la base de la cocina; una partición caliente que recibe la mayoría de las claves; o mensajes que fallan una y otra vez.',
            { mark: ['dep', 'hot', 'fail'], at: 'hot' },
          ),
          M(
            'Two metrics of the consumer say whether the slow one is it or Kafka. fetch-latency-avg is how long Kafka takes to answer. poll-idle-ratio-avg is the part of the time that poll() spends waiting: near 0, nearly all of it goes to its own work.',
            'Dos métricas del consumidor dicen si el lento es él o es Kafka. fetch-latency-avg es cuánto tarda Kafka en contestar. poll-idle-ratio-avg es la parte del tiempo que poll() pasa esperando: cerca de 0, casi todo se va en su propio trabajo.',
            { mark: ['consumer'], at: 'consumer' },
          ),
          M(
            'There are two lags. The LAG of the command counts from the last commit; records-lag-max, from what the consumer has read. With 100 orders a second, a kitchen that reads them at once and commits once a minute shows a LAG that climbs to 6000 and drops to 0, over and over, and a records-lag-max near 0. The first says what a crash would repeat; the second, what is left to read.',
            'Hay dos lags. El LAG del comando cuenta desde el último commit; records-lag-max, desde lo que el consumidor leyó. Con 100 pedidos por segundo, una cocina que los lee al instante y confirma una vez por minuto muestra un LAG que sube a 6000 y cae a 0, una y otra vez, y un records-lag-max cerca de 0. El primero dice qué se repetiría en una caída; el segundo, qué falta leer.',
            { show: [['card', 20, 100, 150, 56, 'LAG 3000', B('from the last commit', 'desde el último commit'), 'red'], ['card', 590, 100, 150, 56, B('left to read: 0', 'falta leer: 0'), 'records-lag-max', 'green']], mark: ['topic', 'consumer'], at: 'consumer' },
          ),
          M(
            'More consumers do not fix one hot partition or a failing database: find the constrained resource before adding consumers.',
            'Más consumidores no arreglan una partición caliente ni una base que falla: encontrá el recurso que limita antes de sumar consumidores.',
            { go: [B('more consumers', 'más consumidores'), [748, 160], 'consumer', 'red'], mark: ['hot', 'dep'] },
          ),
          M(
            'Look at the group too, with --describe --state. Stable: its members read. PreparingRebalance: it waits for all of them to join again. Empty: no members, but its offsets are kept. Dead: nothing is left. If it stops several times an hour, rebalance-rate-per-hour says how often and rebalance-latency-avg, for how long.',
            'Mirá también el grupo, con --describe --state. Stable: sus miembros leen. PreparingRebalance: espera a que se sumen todos de nuevo. Empty: sin miembros, pero sus offsets siguen. Dead: no queda nada. Si se frena varias veces por hora, rebalance-rate-per-hour dice cada cuánto y rebalance-latency-avg, cuánto dura.',
            { mark: ['consumer'], at: 'consumer' },
          ),
        ],
        B('Before you add consumers, find what is slow.', 'Antes de agregar consumidores, encontrá qué está lento.'),
      ),
      F(
        B('What each metric says', 'Qué dice cada métrica'),
        [
          M(
            'UnderReplicatedPartitions should be 0. If it goes up to 25 and stays there, nobody complains yet, but some copies fell behind: a broker that is down, a slow disk or the network. One more failure, and writes can stop.',
            'UnderReplicatedPartitions tendría que estar en 0. Si sube a 25 y se queda ahí, todavía no se queja nadie, pero hay copias atrasadas: un broker caído, un disco lento o la red. Una falla más, y se pueden cortar las escrituras.',
            { mark: ['murp'], at: 'murp' },
          ),
          M(
            'UnderMinIsrPartitionCount counts the partitions that already refuse acks=all, with NotEnoughReplicasException. OfflinePartitionsCount, those with no leader: nobody reads or writes there. And ActiveControllerCount adds up to 1 in the whole cluster.',
            'UnderMinIsrPartitionCount cuenta las particiones que ya rechazan acks=all, con NotEnoughReplicasException. OfflinePartitionsCount, las que no tienen líder: ahí nadie lee ni escribe. Y ActiveControllerCount suma 1 en todo el clúster.',
            { mark: ['mmin', 'moff', 'mctl'], at: 'moff' },
          ),
          M(
            'In a producer, compare two. If request-latency-avg is steady and record-queue-time-avg goes up, the time goes in its own memory, before the batches leave. The cause can be a high linger.ms, more records than it manages to send, or a quota. bufferpool-wait-ratio says whether send() waits for room, and batch-size-avg, whether the batches leave full.',
            'En un productor, compará dos. Si request-latency-avg está estable y record-queue-time-avg sube, el tiempo se va en su propia memoria, antes de que salgan los batches. La causa puede ser un linger.ms alto, más mensajes de los que llega a mandar, o una cuota. bufferpool-wait-ratio dice si send() espera lugar, y batch-size-avg, si los batches salen llenos.',
            { mark: ['mqueue', 'mpool'], at: 'mqueue' },
          ),
          M(
            'In a consumer, commit-latency-avg is how long the coordinator takes with a commit. Kafka Streams shows only a part of its metrics: those of each step and each store need metrics.recording.level=debug.',
            'En un consumidor, commit-latency-avg es cuánto tarda el coordinador con un commit. Kafka Streams muestra solo una parte de sus métricas: las de cada paso y cada store necesitan metrics.recording.level=debug.',
            { mark: ['mcommit', 'mdebug'], at: 'mcommit' },
          ),
          M(
            'A lag always belongs to a group that reads a topic: two groups have two lags in the same topic, and "the lag of the topic" is a short way to say it when only one reads it. If the data arrives an hour late, two groups read along the way: that of Kafka Streams, named by its application.id, in the first topic, and that of the sink, connect- plus its name, in the second one. The slow one has the lag. The source reads nothing from Kafka: if nobody has lag, the delay is there.',
            'Un lag es siempre de un grupo que lee un tópico: dos grupos tienen dos lags en el mismo tópico, y "el lag del tópico" es una forma corta de decirlo cuando lo lee uno solo. Si los datos llegan una hora tarde, en el camino leen dos grupos: el de Kafka Streams, que se llama como su application.id, en el primer tópico, y el del sink, connect- más su nombre, en el segundo. El lento es el que tiene el lag. El source no lee nada de Kafka: si nadie tiene lag, la demora está ahí.',
            { mark: ['chsource', 'chstreams', 'chsink'], at: 'chstreams' },
          ),
        ],
        B('The metrics of the brokers say how much margin is left; those of the clients, where the time goes.', 'Las métricas de los brokers dicen cuánto margen queda; las de los clientes, dónde se va el tiempo.'),
      ),
    ],
    B('Adjust the production and consumption rates. Watch whether the backlog grows or drains.', 'Ajustá las tasas de producción y consumo. Mirá si el trabajo pendiente crece o baja.'),
    [
      Q(
        B('Lag grows on one partition while other partitions are idle. First suspect?', 'El lag crece en una partición y las otras están libres. ¿Qué sospechás primero?'),
        [B('Skewed keys or a partition-specific bottleneck', 'Claves desbalanceadas o un cuello de botella de esa partición'), B('Not enough consumer groups reading that topic in parallel', 'Faltan consumer groups que lean ese tópico en paralelo'), B('The replication factor of the topic is too low', 'El replication factor del tópico es bajo')],
        0,
        B('Partition-level evidence matters. More idle consumers cannot split ownership of one ordinary-group partition.', 'Importa la evidencia por partición. Más consumidores libres no dividen la propiedad de una partición en un grupo común.'),
        [null, B('More groups are more readers of everything, not help for one partition.', 'Más grupos son más lectores de todo, no ayuda para una partición.'), B('Replication affects durability, not how fast a group drains one partition.', 'La replicación afecta la durabilidad, no lo rápido que un grupo vacía una partición.')],
      ),
      Q(
        B('Which of these is the best starting point for an alert?', '¿Cuál de estas preguntas es el mejor punto de partida para una alerta?'),
        [B('Is the consumer process running?', '¿Está corriendo el proceso consumidor?'), B('Are the orders reaching the kitchen within our target?', '¿Los pedidos llegan a la cocina dentro de nuestra meta?'), B('Is the lag of the kitchen above zero at this moment?', '¿El lag de la cocina es mayor que cero en este momento?')],
        1,
        B('Start from what the customer notices: orders that arrive late. Then the metrics and the logs explain why.', 'Partí de lo que nota el cliente: los pedidos que llegan tarde. Después, las métricas y los logs explican por qué.'),
        [B('A process can be running and still stuck. Running is not the same as doing its job.', 'Un proceso puede estar corriendo y aun así trabado. Correr no es lo mismo que hacer su trabajo.'), null, B('A lag above zero is normal while orders keep coming in, and it does not say whether any of them arrives late.', 'Un lag mayor que cero es normal mientras siguen entrando pedidos, y no dice si alguno llega tarde.')],
      ),
      Q(
        B('Lag grows on every partition and the consumer waits on a slow database. Adding consumers will...', 'El lag crece en todas las particiones y el consumidor espera a una base lenta. Agregar consumidores va a...'),
        [B('Not help: the constrained resource is the database', 'No ayudar: el recurso limitado es la base'), B('Drain the backlog in proportion to the consumers added', 'Bajar el pendiente en proporción a los consumidores sumados'), B('Reduce the lag on the busiest partition', 'Reducir el lag de la partición más cargada')],
        0,
        B('Find the constraint before scaling. More consumers waiting on the same dependency wait together.', 'Encontrá el límite antes de escalar. Más consumidores esperando a la misma dependencia esperan juntos.'),
        [null, B('More consumers only help when consumers are the limit. Here every one of them would wait on the same database.', 'Más consumidores solo ayudan cuando el límite son ellos. Acá todos esperarían a la misma base.'), B('A partition has one owner in the group; extra members cannot share it, and the database stays slow.', 'Una partición tiene un solo dueño en el grupo; los miembros extra no pueden compartirla, y la base sigue lenta.')],
      ),
    ],
    [
      prep(29),
      S(
        B('Leave a group behind', 'Dejá un grupo atrasado'),
        B('Write three orders and put the bookmark of the group ops at the beginning, as if it had read nothing yet.', 'Escribí tres pedidos y poné el señalador del grupo ops al principio, como si todavía no hubiera leído nada.'),
        run('seed 29') + '\n' + run('reset 29 ops'),
        B('Three ACK lines, one order in partition 0 and two in partition 1. Then RESET ops, with offset 0 in the three partitions: the group has the three orders ahead of it.', 'Tres líneas ACK, un pedido en la partición 0 y dos en la partición 1. Después RESET ops, con offset 0 en las tres particiones: el grupo tiene los tres pedidos por delante.'),
        V(
          'lab29 receives three records, order-1 twice in the same partition, and the group ops appears with no members and its bookmarks at 0 in the three partitions.',
          'lab29 recibe tres mensajes, order-1 dos veces en la misma partición, y aparece el grupo ops sin miembros y con sus señaladores en 0 en las tres particiones.',
        ),
      ),
      S(
        B('See how much is left to read', 'Mirá cuánto falta leer'),
        B('Ask how many orders the group ops still has to read. The command reads none of them and moves nothing: it only looks.', 'Preguntá cuántos pedidos le falta leer al grupo ops. El comando no lee ninguno ni mueve nada: solo mira.'),
        run('lag 29 ops'),
        B('One line per partition. committed is how far the group got, end is where the partition ends, and lag is the difference, what is left to read: 1 in P0, 2 in P1 and 0 in P2, which are the three orders. They are messages and not seconds: the number does not say how long they have been waiting.', 'Una línea por partición. committed es hasta dónde llegó el grupo, end es dónde termina la partición, y lag es la diferencia, lo que falta leer: 1 en P0, 2 en P1 y 0 en P2, que son los tres pedidos. Son mensajes y no segundos: el número no dice cuánto hace que esperan.'),
        V(
          'Nothing changes, because the command only looks. The group ops, among the groups that read lab29, shows the same numbers, and Total lag: 3.',
          'No cambia nada, porque el comando solo mira. El grupo ops, entre los grupos que leen lab29, muestra los mismos números, y Lag total: 3.',
        ),
      ),
      S(
        B('Let the group catch up, and check it', 'Poné el grupo al día y comprobalo'),
        B('The group reads what it has pending and commits. Then ask for its lag again.', 'El grupo lee lo que tiene pendiente y confirma. Después volvé a preguntar por su lag.'),
        run('consume 29 ops') + '\n' + run('lag 29 ops'),
        B('First the three orders, one per line, and PROCESSED 3. Then the same three lines of before, now with committed equal to end and lag=0: the ends did not move, the bookmarks reached them.', 'Primero los tres pedidos, uno por línea, y PROCESSED 3. Después las mismas tres líneas de antes, ahora con committed igual a end y lag=0: los finales no se movieron, los señaladores los alcanzaron.'),
        V(
          'ops appears with one member and, when it finishes, moves each bookmark to the end of its partition.',
          'ops aparece con un miembro y, cuando termina, mueve cada señalador al final de su partición.',
        ),
      ),
      S(
        B('Look at broker logs', 'Mirá los logs del broker'),
        B('Read the last 40 lines that the broker kafka1 wrote. Not every warning is a problem.', 'Leé las últimas 40 líneas que escribió el broker kafka1. No toda advertencia es un problema.'),
        'docker compose logs --tail 40 kafka1',
        B('Lines with a time, a level such as INFO or WARN, and what happened. If kafka1 coordinates the group ops, its last lines tell how your consumer joined it, read and left. If ops is not there, look in kafka2 and kafka3.', 'Líneas con una hora, un nivel como INFO o WARN, y lo que pasó. Si kafka1 coordina el grupo ops, sus últimas líneas cuentan cómo tu consumidor entró, leyó y se fue. Si ops no aparece, buscá en kafka2 y en kafka3.'),
      ),
    ],
    'monitoring',
  );

  // 30 Kafbat UI: looking is not touching
  add(
    'admin-console',
    B('Kafbat UI: looking is not touching', 'Kafbat UI: mirar no es tocar'),
    B('A team console shows the cluster; permissions decide what can change.', 'Una consola de equipo muestra el clúster; los permisos deciden qué puede cambiar.'),
    'admin-ui',
    [
      F(
        B('A console for the whole team', 'Una consola para todo el equipo'),
        [
          M(
            'The team opens Kafbat UI in a browser: one shared screen with brokers, topics, partitions, consumer groups with their lag, and the messages.',
            'El equipo abre Kafbat UI en un navegador: una pantalla compartida con brokers, tópicos, particiones, consumer groups con su lag, y los mensajes.',
            { go: [B('the team', 'el equipo'), 'browser', 'console', 'purple'] },
          ),
          M(
            'The console reads the cluster with the same Admin and consumer APIs as the command-line tools.',
            'La consola lee el clúster con las mismas APIs de Admin y de consumidor que las herramientas de línea de comandos.',
            { go: [B('read', 'leer'), 'console', 'cluster', 'purple'] },
          ),
          M(
            'It adds a screen, not new information: every number it shows comes from the same offsets and metadata you can read yourself. Kafbat UI is open source, under Apache 2.0.',
            'Agrega una pantalla, no información nueva: cada número que muestra sale de los mismos offsets y metadatos que podés leer vos. Kafbat UI es de código abierto, con licencia Apache 2.0.',
            { mark: ['cluster'], at: 'console' },
          ),
        ],
        B('A console shows the cluster; it does not replace knowing what each number means.', 'Una consola muestra el clúster; no reemplaza saber qué significa cada número.'),
      ),
      F(
        B('Read-only is a console setting', 'Solo lectura es una opción de la consola'),
        [
          M(
            'With KAFKA_CLUSTERS_0_READONLY=true, a delete from the browser stops at the console: it refuses its own write actions.',
            'Con KAFKA_CLUSTERS_0_READONLY=true, un borrado desde el navegador se frena en la consola: rechaza sus propias acciones de escritura.',
            { go: [B('delete', 'borrar'), 'browser', 'console', 'red'], add: [['cross', 214, 170]] },
          ),
          M(
            'The broker never sees that setting.',
            'El broker nunca ve esa configuración.',
            { mark: ['cluster'], at: 'cluster' },
          ),
          M(
            'A script with the same credentials goes around the console and writes. What protects the cluster is authentication plus ACLs on the broker, as in lesson 28.',
            'Un script con las mismas credenciales pasa por fuera de la consola y escribe. Lo que protege al clúster es la autenticación más las ACL del broker, como en la lección 28.',
            { go: [B('write', 'escribir'), 'script', 'cluster'] },
          ),
        ],
        B('A read-only console does not protect the cluster: the permissions that count are in the broker.', 'Una consola de solo lectura no protege al clúster: los permisos que valen están en el broker.'),
      ),
      F(
        B('The same lag through another window', 'El mismo lag por otra ventana'),
        [
          M(
            'The console computes lag like the command line: the end of the log minus the committed offset of the group, per partition, added up for a total.',
            'La consola calcula el lag como la línea de comandos: el final del log menos el committed offset del grupo, por partición, y los suma para un total.',
            { go: ['lag 6', 'cluster', 'console', 'blue'], mark: ['lag'] },
          ),
          M(
            'It shows a snapshot that refreshes, so between refreshes it can be a little behind.',
            'Muestra una foto que se actualiza, así que entre una actualización y otra puede estar un poco atrasada.',
            { mark: ['console'], at: 'console' },
          ),
          M(
            'Browsing messages joins no group and commits nothing: looking moves no bookmark. Both tools agree because both read the same offsets.',
            'Mirar mensajes no entra en ningún grupo ni confirma nada: mirar no mueve ningún señalador. Las dos herramientas coinciden porque las dos leen los mismos offsets.',
            { go: [B('browse', 'mirar'), 'browser', 'cluster', 'purple'] },
          ),
        ],
        B('Two tools agree because they read the same offsets, not because one checks the other.', 'Dos herramientas coinciden porque leen los mismos offsets, no porque una verifique a la otra.'),
      ),
    ],
    B('Switch the request from looking to changing and see where it stops. Then follow the other path: a client with the same credentials that never passes through the console.', 'Cambiá el pedido de mirar a modificar y mirá dónde se frena. Después seguí el otro camino: un cliente con las mismas credenciales que nunca pasa por la consola.'),
    [
      Q(
        B('The team console runs with READONLY=true. What stops a script that uses the console’s credentials from deleting a topic?', 'La consola del equipo corre con READONLY=true. ¿Qué impide que un script con las credenciales de la consola borre un tópico?'),
        [B('The read-only setting, which the broker enforces for those credentials', 'La opción de solo lectura, que el broker aplica a esas credenciales'), B('Nothing, unless the broker denies it with ACLs for that principal', 'Nada, salvo que el broker se lo niegue con ACL para ese principal'), B('The console, which intercepts every connection to the cluster', 'La consola, que intercepta toda conexión al clúster')],
        1,
        B('Read-only lives in the console and filters only the console’s own actions. Authorization is the broker’s job: give the console’s principal read and describe permissions only.', 'El solo lectura vive en la consola y filtra solo sus propias acciones. Autorizar es tarea del broker: dale al principal de la consola solo permisos de lectura y descripción.'),
        [B('READONLY is a setting of the console’s own interface. The broker never hears of it.', 'READONLY es una configuración de la propia interfaz de la consola. El broker nunca se entera.'), null, B('A script with the same credentials connects to the brokers directly, not through the console.', 'Un script con las mismas credenciales se conecta directo a los brokers, no a través de la consola.')],
      ),
      Q(
        B('The console shows total lag 6 for a group; kafka-consumer-groups.sh --describe shows 2, 2 and 2. What does that mean?', 'La consola muestra lag total 6 para un grupo; kafka-consumer-groups.sh --describe muestra 2, 2 y 2. ¿Qué significa?'),
        [B('The group is six seconds behind the end of the log, on average', 'El grupo está seis segundos atrás del final del log, en promedio'), B('One of them is wrong: lag must be the same number in both', 'Una de las dos está mal: el lag tiene que ser el mismo número en ambas'), B('Both read the same offsets; the console adds the three partitions', 'Las dos leen los mismos offsets; la consola suma las tres particiones')],
        2,
        B('Lag is counted per partition, in offsets. The total is a sum, and neither tool measures time.', 'El lag se cuenta por partición y en offsets. El total es una suma, y ninguna de las dos mide tiempo.'),
        [B('Lag is counted in offsets, not in seconds. Neither view shows time.', 'El lag se cuenta en offsets, no en segundos. Ninguna de las dos vistas muestra tiempo.'), B('Look at the numbers: 2, 2 and 2 against 6. Check how each view groups the partitions.', 'Mirá los números: 2, 2 y 2 contra 6. Fijate cómo agrupa las particiones cada vista.'), null],
      ),
      Q(
        B('You look at the messages of lab30 in Kafbat UI. What happens to the committed offsets of the group kitchen?', 'Mirás los mensajes de lab30 en Kafbat UI. ¿Qué pasa con los committed offsets del grupo kitchen?'),
        [B('They stay the same: browsing joins no group and commits nothing', 'Quedan iguales: mirar no se une a ningún grupo ni confirma nada'), B('They move to the end, because Kafbat UI has read the messages', 'Avanzan al final, porque Kafbat UI ya leyó los mensajes'), B('They go back to the beginning, so the group can read again', 'Vuelven al principio, así el grupo puede leer otra vez')],
        0,
        B('Only a member of a group commits that group’s offsets. Reading to inspect is not consuming on behalf of a team.', 'Solo un miembro del grupo confirma sus offsets. Leer para inspeccionar no es consumir en nombre de un equipo.'),
        [null, B('Offsets only move when a group commits. Ask whether browsing is done by a group at all.', 'Los offsets solo se mueven cuando un grupo confirma. Preguntate si navegar lo hace un grupo.'), B('Nothing resets the offsets of a group except a commit or an explicit reset. Browsing is neither.', 'Nada reinicia los offsets de un grupo salvo un commit o un reset explícito. Navegar no es ninguna de las dos cosas.')],
      ),
    ],
    [
      prep(30),
      S(
        B('Leave a group behind', 'Dejá un grupo atrasado'),
        B('Write six orders, two per partition, and place the bookmark of the group kitchen at the beginning without consuming anything.', 'Escribí seis pedidos, dos por partición, y poné el señalador del grupo kitchen al principio sin consumir nada.'),
        run('seed 30') + '\n' + run('reset 30 kitchen'),
        B('Six ACK lines across partitions 0, 1 and 2, then RESET kitchen with offset 0 on each partition.', 'Seis líneas ACK en las particiones 0, 1 y 2, y después RESET kitchen con offset 0 en cada partición.'),
        V(
          'lab30 receives six records, two per partition, and the group kitchen appears with no members and its bookmarks at 0.',
          'lab30 recibe seis mensajes, dos por partición, y aparece el grupo kitchen sin miembros y con sus señaladores en 0.',
        ),
      ),
      S(
        B('Open the console in read-only mode', 'Abrí la consola en solo lectura'),
        B('Start Kafbat UI, an optional service of this kit, and open http://localhost:18081. The first start downloads its image.', 'Levantá Kafbat UI, un servicio opcional de este kit, y abrí http://localhost:18081. El primer arranque descarga su imagen.'),
        'docker compose up -d kafbat',
        T(
          'Compose starts the kafbat container; the first time, it downloads its image first.',
          'Compose levanta el contenedor kafbat; la primera vez, antes descarga su imagen.',
        ),
        W(
          'The cluster course is online with three brokers. In Topics there is no button to add a topic and Delete selected topics is disabled; in lab30, Produce Message is disabled. The console is read-only.',
          'El clúster course aparece en línea con tres brokers. En Topics no está el botón para agregar un tópico y Delete selected topics está deshabilitado; en lab30, Produce Message también. La consola está en solo lectura.',
        ),
      ),
      S(
        B('Compare the lag through two windows', 'Compará el lag por dos ventanas'),
        B('In the console, open Consumers, then kitchen, and expand lab30. Then ask the broker with the Kafka command-line tool.', 'En la consola, abrí Consumers, después kitchen, y desplegá lab30. Después preguntale al broker con la herramienta de línea de comandos de Kafka.'),
        'docker compose exec kafka1 /opt/kafka/bin/kafka-consumer-groups.sh --bootstrap-server kafka1:9092 --describe --group kitchen',
        T(
          'The tool says the group has no active members and shows LAG 2 on partitions 0, 1 and 2, with CURRENT-OFFSET 0 and LOG-END-OFFSET 2.',
          'La herramienta dice que el grupo no tiene miembros activos y muestra LAG 2 en las particiones 0, 1 y 2, con CURRENT-OFFSET 0 y LOG-END-OFFSET 2.',
        ),
        V(
          'The viewer agrees: kitchen has no members, and in each partition its bookmark is at 0 and the end at 2.',
          'El visor coincide: kitchen no tiene miembros, y en cada partición su señalador está en 0 y el final en 2.',
        ),
        W(
          'The console shows the group kitchen EMPTY, with total lag 6.',
          'La consola muestra el grupo kitchen en EMPTY, con lag total 6.',
        ),
      ),
      S(
        B('Look, then check that nothing changed', 'Mirá y comprobá que nada cambió'),
        B('In the console, open Topics, then lab30, then Messages, and read the six records. Then list the groups and stop the console.', 'En la consola, abrí Topics, después lab30 y después Messages, y leé los seis registros. Después listá los grupos y detené la consola.'),
        'docker compose exec kafka1 /opt/kafka/bin/kafka-consumer-groups.sh --bootstrap-server kafka1:9092 --list\ndocker compose stop kafbat',
        T(
          'The list has only kitchen, the group you created: Kafbat UI added none.',
          'La lista tiene solo kitchen, el grupo que creaste: Kafbat UI no agregó ninguno.',
        ),
        V(
          'No group moved: kitchen keeps its bookmarks at 0 while you browse.',
          'Ningún grupo avanzó: kitchen conserva sus señaladores en 0 mientras mirás.',
        ),
        W(
          'lab30 shows its six records: reading them in the console does not consume them.',
          'lab30 muestra sus seis mensajes: leerlos en la consola no los consume.',
        ),
      ),
    ],
    'kafbat',
  );

  // 31 Admin API and command line
  add(
    'admin-cli',
    B('Admin API and command line', 'Admin API y línea de comandos'),
    B('The same cluster operations, from a terminal or from code.', 'Las mismas operaciones del clúster, desde una terminal o desde código.'),
    'admin-scripts',
    [
      F(
        B('One script per resource', 'Un script por recurso'),
        [
          M(
            'Kafka ships its scripts in the bin folder of each broker. kafka-topics.sh creates, describes, changes and deletes topics; with --create --if-not-exists it does not fail if the topic is already there.',
            'Kafka trae sus scripts en la carpeta bin de cada broker. kafka-topics.sh crea, describe, cambia y borra tópicos; con --create --if-not-exists no falla si el tópico ya está.',
            { go: ['kafka-topics.sh', 'topics', 'node0', 'blue'] },
          ),
          M(
            'With --describe it also answers two questions about health: --under-replicated-partitions shows those with a copy that fell behind, and --unavailable-partitions, those with no leader. If nothing comes out, all is well.',
            'Con --describe contesta además dos preguntas sobre la salud: --under-replicated-partitions muestra las que tienen una copia atrasada, y --unavailable-partitions, las que no tienen líder. Si no sale nada, está todo bien.',
            { mark: ['topics'], at: 'topics' },
          ),
          M(
            'kafka-configs.sh reads and changes configuration, kafka-consumer-groups.sh shows lag and resets offsets, and kafka-acls.sh manages permissions.',
            'kafka-configs.sh lee y cambia configuración, kafka-consumer-groups.sh muestra el lag y reinicia offsets, y kafka-acls.sh maneja permisos.',
            { go: ['kafka-configs.sh', 'configs', 'node0', 'blue'], mark: ['groups', 'acls'] },
          ),
          M(
            'All of them take --bootstrap-server: the address of one broker is enough to reach the whole cluster.',
            'Todos reciben --bootstrap-server: la dirección de un broker alcanza para llegar a todo el clúster.',
            { go: [B('the cluster', 'el clúster'), 'node0', 'node2', 'green'], mark: ['node1'] },
          ),
        ],
        B('The address of one broker is enough to reach the whole cluster.', 'Con la dirección de un broker alcanza para llegar a todo el clúster.'),
      ),
      F(
        B('Console clients for a quick look', 'Clientes de consola para mirar rápido'),
        [
          M(
            'kafka-console-producer.sh sends each line you type as a record; with parse.key=true and key.separator=:, order-1:created goes with the key order-1.',
            'kafka-console-producer.sh manda cada línea que escribís como un mensaje; con parse.key=true y key.separator=:, order-1:created va con la clave order-1.',
            { go: ['order-1:created', 'cprod', 'node0'] },
          ),
          M(
            'kafka-console-consumer.sh prints what the topic holds. --group names its group, and --from-beginning starts at the oldest record when that group has no bookmark yet.',
            'kafka-console-consumer.sh imprime lo que tiene el tópico. --group nombra su grupo, y --from-beginning empieza en el mensaje más viejo cuando ese grupo todavía no tiene señalador.',
            { go: ['order-1 created', 'node0', 'output', 'purple'] },
          ),
          M(
            'Keys are hidden by default; print.key shows them. These clients are for looking and testing, not for running a system.',
            'Las claves no se muestran por defecto; print.key las muestra. Estos clientes son para mirar y probar, no para correr un sistema.',
            { mark: ['output', 'ccons'], at: 'output' },
          ),
        ],
        B('Console clients are for looking and testing, not for running a system.', 'Los clientes de consola son para mirar y probar, no para operar un sistema.'),
      ),
      F(
        B('The same operations from Java', 'Las mismas operaciones desde Java'),
        [
          M(
            'Admin is the Java client for the same work: createTopics, describeTopics, createPartitions, alterConsumerGroupOffsets and more.',
            'Admin es el cliente Java para el mismo trabajo: createTopics, describeTopics, createPartitions, alterConsumerGroupOffsets y más.',
            { go: ['createTopics', 'client', 'node0', 'blue'] },
          ),
          M(
            'Each call returns futures. After createTopics succeeds, it can take a few seconds until every broker knows the new topic.',
            'Cada llamada devuelve futures. Después de que createTopics sale bien, pueden pasar unos segundos hasta que todos los brokers conozcan el tópico nuevo.',
            { go: [B('metadata', 'metadatos'), 'node0', 'node2', 'blue'], mark: ['node1'] },
          ),
          M(
            'Partitions can be added, never removed. Scripts are for people; Admin is for programs.',
            'Las particiones se pueden agregar, nunca quitar. Los scripts son para personas; Admin es para programas.',
            { go: ['createPartitions', 'client', 'node0', 'blue'] },
          ),
        ],
        B('Scripts for people; Admin for programs.', 'Scripts para personas; Admin para programas.'),
      ),
      F(
        B('Change a cluster that is running', 'Cambiá un clúster que está andando'),
        [
          M(
            'kafka-configs.sh changes an option in all the brokers at once, with --entity-type brokers and --entity-default. For the options that can change while they run, such as message.max.bytes, no restart is needed.',
            'kafka-configs.sh cambia una opción en todos los brokers a la vez, con --entity-type brokers y --entity-default. Para las opciones que se pueden cambiar en marcha, como message.max.bytes, no hace falta reiniciar.',
            { mark: ['c1', 'r1'], at: 'r1' },
          ),
          M(
            'The same script sets a quota, such as producer_byte_rate. For a user, it holds back every application that comes in with that user. For a client.id, only that application, as here. For both, that application with that user. Whoever goes over gets no error: the broker makes it wait, and its throttle time goes up.',
            'El mismo script fija una cuota, como producer_byte_rate. Para un usuario, frena a todas las aplicaciones que entran con ese usuario. Para un client.id, solo a esa aplicación, como acá. Para los dos, a esa aplicación con ese usuario. El que se pasa no recibe un error: el broker lo hace esperar, y sube su throttle time.',
            { mark: ['c2', 'r2'], at: 'r2' },
          ),
          M(
            'auto.create.topics.enable is true by default. With a typo, the broker creates an empty topic with that name, and nobody gets an error. In production it is usually turned off.',
            'auto.create.topics.enable es true por defecto. Con un error de tipeo, el broker crea un tópico vacío con ese nombre, y nadie recibe un error. En producción se suele apagar.',
            { mark: ['c3', 'r3'], at: 'r3' },
          ),
          M(
            'Deleting a topic also deletes the offsets that its groups had. If you create it again with the same name, it is another topic, from offset 0, and auto.offset.reset says where each group starts.',
            'Borrar un tópico borra también los offsets que tenían sus grupos. Si lo creás de nuevo con el mismo nombre, es otro tópico, desde el offset 0, y auto.offset.reset dice dónde empieza cada grupo.',
            { mark: ['c4', 'r4'], at: 'r4' },
          ),
        ],
        B('An option can be changed back; a topic that was deleted does not come back.', 'Una opción se puede volver a cambiar; un tópico borrado no vuelve.'),
      ),
    ],
    B('Select a node to inspect its role. Every tool in this lesson starts by connecting to one of them.', 'Seleccioná un nodo para ver su función. Todas las herramientas de esta lección empiezan conectándose a uno de ellos.'),
    [
      Q(
        B('kafka-console-consumer.sh with a new group prints nothing, yet the topic has records. Why?', 'kafka-console-consumer.sh con un grupo nuevo no imprime nada, pero el tópico tiene mensajes. ¿Por qué?'),
        [B('Console tools cannot read records that have a key set', 'Las herramientas de consola no leen mensajes con clave'), B('The topic needs more partitions for a new group', 'Al tópico le faltan particiones para un grupo nuevo'), B('Without --from-beginning it starts at the end and waits', 'Sin --from-beginning arranca al final y espera')],
        2,
        B('With no bookmark, the console consumer starts at the latest offset. --from-beginning makes it start at the earliest one.', 'Sin señalador, el consumidor de consola arranca en el último offset. --from-beginning lo hace arrancar en el primero.'),
        [B('Console tools read any record; printing the key is just an option.', 'Las herramientas de consola leen cualquier mensaje; imprimir la clave es solo una opción.'), B('Any group can read a topic of any size. The partition count is not the issue.', 'Cualquier grupo puede leer un tópico de cualquier tamaño. La cantidad de particiones no es el problema.'), null],
      ),
      Q(
        B('A topic must go from three partitions to two. What does Kafka offer?', 'Un tópico tiene que pasar de tres particiones a dos. ¿Qué ofrece Kafka?'),
        [B('An alter command that removes the last partition of the topic', 'Un comando alter que quita la última partición del tópico'), B('It happens by itself when a partition is empty', 'Pasa solo cuando una partición queda vacía'), B('Nothing direct: create a new topic and move the traffic', 'Nada directo: creá un tópico nuevo y pasá el tráfico')],
        2,
        B('The partition count only grows. Fewer partitions means a new topic and a planned migration.', 'La cantidad de particiones solo crece. Menos particiones implica un tópico nuevo y una migración planificada.'),
        [B('kafka-topics.sh --alter can only add partitions. Removing one would drop its records and break the mapping of keys.', 'kafka-topics.sh --alter solo puede agregar particiones. Sacar una perdería sus mensajes y rompería el reparto de las claves.'), B('Kafka never shrinks a topic on its own, empty partitions included.', 'Kafka nunca achica un tópico por su cuenta, ni con particiones vacías.'), null],
      ),
      Q(
        B('Admin.createTopics() completed without error. What can you rely on?', 'Admin.createTopics() terminó sin error. ¿Con qué podés contar?'),
        [B('Every running producer already has the new metadata in hand', 'Todos los productores en ejecución ya tienen la metadata nueva'), B('It was created; some brokers may need seconds to know it', 'Se creó; algunos brokers pueden tardar segundos en conocerlo'), B('The topic already holds the records of the lesson', 'El tópico ya tiene los mensajes de la lección')],
        1,
        B('Creation spreads through the cluster. For a moment, listing or describing topics may not show the new one.', 'La creación se propaga por el clúster. Por un momento, listar o describir tópicos puede no mostrar el nuevo.'),
        [B('Producers refresh metadata on their own schedule; creating a topic does not push it to them.', 'Los productores refrescan los metadatos a su propio ritmo; crear un tópico no se los empuja.'), null, B('A new topic is empty until someone writes to it.', 'Un tópico nuevo está vacío hasta que alguien escribe en él.')],
      ),
    ],
    [
      S(
        B('Create a topic with the Kafka script', 'Creá un tópico con el script de Kafka'),
        B('In a terminal, enter the extracted labs folder. Like every lab, it starts from zero: the first line removes everything the course left in Docker, then the cluster and the viewer start empty. This lesson runs Kafka’s own scripts inside broker kafka1 and creates its own topic, lab31, with them, so prepare 31 only checks that it is not there.', 'En una terminal, entrá a la carpeta labs descomprimida. Como todo laboratorio, arranca de cero: la primera línea borra todo lo que el curso dejó en Docker, y después el clúster y el visor arrancan vacíos. Esta lección corre los scripts de Kafka dentro del broker kafka1 y crea con ellos su propio tópico, lab31, así que prepare 31 solo comprueba que no esté.'),
        FRESH + '\n' + VISOR + '\n' + run('prepare 31') + '\n' + tool('kafka-topics.sh', '--create --if-not-exists --topic lab31 --partitions 3 --replication-factor 3'),
        B('Compose removes the course containers, network and volumes; then three healthy brokers, the viewer started, READY lab31 does not exist now and Created topic lab31.', 'Compose borra los contenedores, la red y los volúmenes del curso; después, tres brokers saludables, el visor arrancado, READY lab31 does not exist now y Created topic lab31.'),
        V(
          'lab31 appears under lesson 31, with three partitions, each with its leader and three replicas in the ISR.',
          'lab31 aparece bajo la lección 31, con tres particiones, cada una con su líder y tres réplicas en el ISR.',
        ),
      ),
      S(
        B('Describe it', 'Describilo'),
        B('Ask where each partition lives.', 'Preguntá dónde vive cada partición.'),
        tool('kafka-topics.sh', '--describe --topic lab31'),
        B('PartitionCount: 3, ReplicationFactor: 3, and one line per partition with Leader, Replicas and Isr.', 'PartitionCount: 3, ReplicationFactor: 3 y una línea por partición con Leader, Replicas e Isr.'),
        V(
          'The viewer draws the same leaders and replicas that the description lists.',
          'El visor dibuja los mismos líderes y réplicas que lista la descripción.',
        ),
      ),
      S(
        B('Write and read from the console', 'Escribí y leé desde la consola'),
        B('The console producer receives three lines and splits key from value at the colon. The console consumer reads them as group cli-readers and prints the keys.', 'El productor de consola recibe tres líneas y separa clave y valor en los dos puntos. El consumidor de consola las lee como grupo cli-readers e imprime las claves.'),
        'docker compose exec -T kafka1 sh -c "printf \'order-1:created\\norder-1:paid\\norder-2:created\\n\' | /opt/kafka/bin/kafka-console-producer.sh --bootstrap-server kafka1:9092 --topic lab31 --reader-property parse.key=true --reader-property key.separator=:"\n' + tool('kafka-console-consumer.sh', '--topic lab31 --group cli-readers --from-beginning --max-messages 3 --formatter-property print.key=true'),
        B('A notice about the group protocol, three lines of key and value, and Processed a total of 3 messages. order-1 keeps its order; the order between partitions is not fixed.', 'Un aviso sobre el protocolo de grupos, tres líneas de clave y valor, y Processed a total of 3 messages. order-1 mantiene su orden; el orden entre particiones no es fijo.'),
        V(
          'lab31 receives three records, the two of order-1 in the same partition, and the group cli-readers appears with no members and its bookmarks at the end of each partition.',
          'lab31 recibe tres mensajes, los dos de order-1 en la misma partición, y aparece el grupo cli-readers sin miembros y con sus señaladores al final de cada partición.',
        ),
      ),
      S(
        B('Inspect the group, then rewind it', 'Mirá el grupo y después rebobinalo'),
        B('Describe shows bookmark, log end and lag for each partition. The reset moves the bookmarks of the stopped group back to the earliest offset.', 'Describe muestra señalador, final del log y lag de cada partición. El reset lleva los señaladores del grupo detenido al primer offset.'),
        tool('kafka-consumer-groups.sh', '--describe --group cli-readers') + '\n' + tool('kafka-consumer-groups.sh', '--group cli-readers --topic lab31 --reset-offsets --to-earliest --execute'),
        B('No active members and LAG 0 in every row. Then NEW-OFFSET 0 for the three partitions.', 'Sin miembros activos y LAG 0 en todas las filas. Después NEW-OFFSET 0 en las tres particiones.'),
        V(
          'The bookmarks of cli-readers go back to 0 in the three partitions.',
          'Los señaladores de cli-readers vuelven a 0 en las tres particiones.',
        ),
      ),
      S(
        B('Change one topic setting', 'Cambiá una configuración del tópico'),
        B('Set a retention of one hour on this topic only, then read it back.', 'Poné una retention de una hora solo en este tópico y después leela.'),
        tool('kafka-configs.sh', '--entity-type topics --entity-name lab31 --alter --add-config retention.ms=3600000') + '\n' + tool('kafka-configs.sh', '--entity-type topics --entity-name lab31 --describe'),
        B('Completed updating config for topic lab31, then retention.ms=3600000 among its dynamic configs.', 'Completed updating config for topic lab31 y después retention.ms=3600000 entre sus configuraciones dinámicas.'),
      ),
      S(
        B('The same from Java, then clean up', 'Lo mismo desde Java, y limpiá'),
        B('cluster calls Admin.describeCluster(). Its code is in src/main/java/course/Topics.java, next to createTopics and createPartitions. Then delete the group and the topic.', 'cluster llama a Admin.describeCluster(). El código está en src/main/java/course/Topics.java, junto a createTopics y createPartitions. Después borrá el grupo y el tópico.'),
        run('cluster') + '\n' + tool('kafka-consumer-groups.sh', '--delete --group cli-readers') + '\n' + tool('kafka-topics.sh', '--delete --topic lab31'),
        B('CLUSTER and BROKERS with three nodes. Then the group deletion is reported as successful and the topic delete prints nothing.', 'CLUSTER y BROKERS con tres nodos. Después se informa que el grupo se borró y el borrado del tópico no imprime nada.'),
        V(
          'cli-readers and lab31 disappear from the viewer.',
          'cli-readers y lab31 desaparecen del visor.',
        ),
      ),
    ],
    'operations',
  );

  // 32 Test without a cluster
  add(
    'testing',
    B('Test without a cluster', 'Probar sin clúster'),
    B('Mocks for the clients, a driver for the topology, and what they cannot tell you.', 'Mocks para los clientes, un driver para la topología, y lo que no te pueden decir.'),
    'testing-layers',
    [
      F(
        B('Mock the clients', 'Simulá los clientes'),
        [
          M(
            'A unit test adds a third place to check an idea: your own code, with no cluster at all. A mock takes the place of what your code depends on, and never of what you want to test.',
            'Un test unitario suma un tercer lugar para probar una idea: tu propio código, sin ningún clúster. Un mock reemplaza lo que tu código necesita, y nunca lo que querés probar.',
            { mark: ['code'], at: 'code' },
          ),
          M(
            'MockProducer takes the place of the real producer, with the same interface: what your code sends stays in history(), and with autoComplete=false the test decides when each send completes, completeNext(), or fails, errorNext(). It also follows the transactions: transactionCommitted() says whether your code committed.',
            'MockProducer ocupa el lugar del productor real, con la misma interfaz: lo que manda tu código queda en history(), y con autoComplete=false el test decide cuándo cada envío termina, completeNext(), o falla, errorNext(). También sigue las transacciones: transactionCommitted() dice si tu código confirmó.',
            { go: ['send()', 'code', 'mockp'], mark: ['mockp'] },
          ),
          M(
            'On a MockConsumer the test assigns partitions, sets the beginning offsets and adds records with addRecord(): those are what poll() gives back. Your code only has to accept the Producer and Consumer interfaces. With rebalance(), the test takes partitions away and your listener is called.',
            'En un MockConsumer el test asigna particiones, fija los offsets iniciales y agrega mensajes con addRecord(): esos son los que devuelve poll(). Tu código solo tiene que aceptar las interfaces Producer y Consumer. Con rebalance(), el test le saca particiones y se llama a tu listener.',
            { go: [B('records', 'mensajes'), 'mockc', 'code', 'purple'], mark: ['mockc'] },
          ),
        ],
        B('If your code asks for any Producer, and not for KafkaProducer, the test can give it a simulated one.', 'Si tu código pide un Producer cualquiera, y no un KafkaProducer, el test le puede dar uno simulado.'),
      ),
      F(
        B('Drive the topology', 'Manejá la topología'),
        [
          M(
            'TopologyTestDriver runs a Kafka Streams topology with no broker: the test pipes records into a TestInputTopic with pipeInput(), one at a time, and when it returns the output is ready. createInputTopic() asks for serializers: they have to be those of the data that the topology expects.',
            'TopologyTestDriver corre una topología de Kafka Streams sin broker: el test mete mensajes en un TestInputTopic con pipeInput(), de a uno, y cuando vuelve la salida ya está lista. createInputTopic() pide serializers: tienen que ser los de los datos que espera la topología.',
            { go: ['o1', 'tin', 'topo'] },
          ),
          M(
            'The topology processes them, and the test reads what comes out of a TestOutputTopic; it can also open a state store by its name, with getKeyValueStore().',
            'La topología los procesa, y el test lee lo que sale de un TestOutputTopic; también puede abrir un state store por su nombre, con getKeyValueStore().',
            { go: ['c1 → 300', 'topo', 'tout', 'purple'] },
          ),
          M(
            'Time moves only when the test advances it: advanceWallClockTime() fires the punctuators that go by the clock. The driver comes in the kafka-streams-test-utils artifact, and runs the same topology with the same Serdes.',
            'El tiempo se mueve solo cuando el test lo adelanta: advanceWallClockTime() dispara los punctuators que van por el reloj. El driver viene en el artefacto kafka-streams-test-utils, y corre la misma topología con los mismos Serdes.',
            { mark: ['topo'], at: 'topo' },
          ),
        ],
        B('The test runs the same topology as production, with no cluster.', 'El test corre la misma topología que producción, sin ningún clúster.'),
      ),
      F(
        B('Know what a mock cannot tell you', 'Sabé qué no te dice un mock'),
        [
          M(
            'A mock answers what the test told it to answer. Replicas, the group coordinator and the network live on the right, in a real cluster.',
            'Un mock responde lo que el test le dijo que responda. Las réplicas, el coordinador del grupo y la red viven a la derecha, en un clúster real.',
            { mark: ['docker'], at: 'docker' },
          ),
          M(
            'So use the lightest one that can show it: MockProducer to see what your code sends, MockConsumer to test your poll() loop, and TopologyTestDriver to run your topology, which is the real one and not a mock. Rebalances, timeouts, authorization and delivery under failure need a real broker, for example with Testcontainers.',
            'Así que usá lo más liviano que lo pueda mostrar: MockProducer para ver qué manda tu código, MockConsumer para probar tu bucle de poll(), y TopologyTestDriver para correr tu topología, que es la de verdad y no un mock. Los rebalances, los timeouts, la autorización y la entrega cuando algo falla necesitan un broker real, por ejemplo con Testcontainers.',
            { mark: ['coord', 'net'], at: 'net' },
          ),
          M(
            'Here the driver shows that a bad record is skipped, but not its copy in the dead letter topic: the lab on the cluster shows that part.',
            'Acá el driver muestra que un mensaje malo se saltea, pero no su copia en el dead letter topic: esa parte la muestra el laboratorio sobre el clúster.',
            { go: ['lab27-dlq', 'topo', 'dlq'], mark: ['dlq'] },
          ),
        ],
        B('Unit tests for your logic; a real broker for the behavior of Kafka.', 'Tests unitarios para tu lógica; un broker real para el comportamiento de Kafka.'),
      ),
      F(
        B('Your own pieces, and a real broker', 'Tus propias piezas, y un broker real'),
        [
          M(
            'The Avro serializers need a registry. With an address that starts with mock://, they use one in memory, shared by those that give the same name, and there is no server to start. Writing with your serializer and reading with your deserializer shows only that the two agree, for the objects that you tried.',
            'Los serializers de Avro necesitan un registry. Con una dirección que empieza con mock://, usan uno en memoria, que comparten los que dan el mismo nombre, y no hay ningún servidor que levantar. Escribir con tu serializer y leer con tu deserializer muestra solo que los dos coinciden, con los objetos que probaste.',
            { mark: ['umock'], at: 'umock' },
          ),
          M(
            'A Processor is tested on its own with MockProcessorContext: it keeps what the Processor forwards and the punctuators that it schedules, and the test can fire them.',
            'Un Processor se prueba solo, con MockProcessorContext: guarda lo que el Processor pasa al siguiente y los punctuators que programa, y el test los puede disparar.',
            { mark: ['uctx'], at: 'uctx' },
          ),
          M(
            'An SMT is a class: configure it, call apply() with a record, and look at what comes back. In a connector of your own, test how taskConfigs() splits the work, and what poll() returns.',
            'Un SMT es una clase: configuralo, llamá a apply() con un mensaje, y mirá qué devuelve. En un connector propio, probá cómo reparte el trabajo taskConfigs(), y qué devuelve poll().',
            { mark: ['usmt', 'uconn'], at: 'uconn' },
          ),
          M(
            'To show exactly once you need a failure. Stop the program halfway through a transaction, read the output with read_committed, and compare it with that of a run with no failures. If nothing fails, a program that repeats would pass too.',
            'Para mostrar exactly-once hace falta una falla. Cortá el programa a la mitad de una transacción, leé la salida con read_committed, y comparala con la de una corrida sin fallas. Si no falla nada, también pasaría un programa que repite.',
            { mark: ['uonce'], at: 'uonce' },
          ),
          M(
            'Two builds at the same time read each other’s records. Give the topics and the groups of each run a name of their own, or start a broker for each.',
            'Dos builds a la vez leen uno los mensajes del otro. Dales a los tópicos y a los grupos de cada corrida un nombre propio, o levantá un broker para cada una.',
            { mark: ['utwo'], at: 'utwo' },
          ),
        ],
        B('A test that never stops halfway does not prove exactly once.', 'Una prueba que nunca se corta a la mitad no prueba exactly-once.'),
      ),
    ],
    B('Select each piece: on the left, what the test controls; on the right, what only a real cluster shows.', 'Seleccioná cada pieza: a la izquierda, lo que controla el test; a la derecha, lo que solo muestra un clúster real.'),
    [
      Q(
        B('Your method takes a KafkaProducer parameter. What must change before a MockProducer can be passed to it?', 'Tu método recibe un parámetro KafkaProducer. ¿Qué tiene que cambiar para poder pasarle un MockProducer?'),
        [B('Nothing: MockProducer extends KafkaProducer, so it already fits', 'Nada: MockProducer extiende KafkaProducer, así que ya encaja'), B('The parameter type: Producer, the interface both implement', 'El tipo del parámetro: Producer, la interfaz que implementan los dos'), B('The broker address, so it points to no cluster', 'La dirección del broker, para que no apunte a ningún clúster')],
        1,
        B('MockProducer implements Producer; it is not a KafkaProducer. The same holds for MockConsumer and Consumer.', 'MockProducer implementa Producer; no es un KafkaProducer. Lo mismo vale para MockConsumer y Consumer.'),
        [B('MockProducer does not extend KafkaProducer; the two are siblings, not parent and child.', 'MockProducer no extiende KafkaProducer; los dos son hermanos, no padre e hijo.'), null, B('A mock never connects anywhere. The problem is the Java type that the method accepts.', 'Un mock nunca se conecta a nada. El problema es el tipo de Java que acepta el método.')],
      ),
      Q(
        B('What does TopologyTestDriver need from the cluster?', '¿Qué necesita TopologyTestDriver del clúster?'),
        [B('One broker for the changelog topics', 'Un broker para los tópicos changelog'), B('The input topics, created beforehand in a cluster', 'Los tópicos de entrada, creados de antemano en un clúster'), B('Nothing: it runs the topology inside the test', 'Nada: corre la topología dentro del test')],
        2,
        B('The driver simulates the runtime: it feeds the records you pipe in, captures the output and exposes the state stores.', 'El driver simula el entorno de ejecución: procesa los mensajes que le pasás, captura la salida y expone los state stores.'),
        [B('The driver keeps its stores and changelogs in memory; no broker takes part.', 'El driver guarda sus stores y changelogs en memoria; no participa ningún broker.'), B('The input topics of the driver are objects in the test, not topics in a cluster.', 'Los tópicos de entrada del driver son objetos del test, no tópicos de un clúster.'), null],
      ),
      Q(
        B('Which of these needs a real broker to be tested?', '¿Cuál de estas cosas necesita un broker real para probarse?'),
        [B('That a consumer group rebalances when a member leaves', 'Que un grupo consumidor rebalancea cuando sale un miembro'), B('That a join drops an order without a customer', 'Que un join descarta un pedido sin cliente'), B('That send() puts the right key in the record it builds', 'Que send() pone la clave correcta en el mensaje que arma')],
        0,
        B('A rebalance is the work of the group coordinator, which lives in a broker. The other two are your own logic.', 'Un rebalance es trabajo del group coordinator, que vive en un broker. Las otras dos cosas son lógica tuya.'),
        [null, B('The logic of a join is logic of the topology, and the test driver runs topologies without a cluster.', 'La lógica de un join es lógica de la topología, y el driver de pruebas corre topologías sin clúster.'), B('MockProducer records what you send; checking the key needs no cluster.', 'MockProducer registra lo que enviás; controlar la clave no necesita clúster.')],
      ),
    ],
    [
      S(
        B('Run every test with no network', 'Corré todos los tests sin red'),
        B('In a terminal, enter the extracted labs folder. Like every lab, it starts from zero: the first line removes everything the course left in Docker, the cluster included. The tests do not need it: the tests service runs Maven in a container that has no network. The first run builds its image.', 'En una terminal, entrá a la carpeta labs descomprimida. Como todo laboratorio, arranca de cero: la primera línea borra todo lo que el curso dejó en Docker, el clúster incluido. Los tests no lo necesitan: el servicio tests corre Maven en un contenedor sin red. La primera corrida construye su imagen.'),
        'docker compose --profile "*" down --volumes --remove-orphans\ndocker compose run --rm tests',
        B('Seven PASS lines, Tests run: 6, Failures: 0 and BUILD SUCCESS.', 'Siete líneas PASS, Tests run: 6, Failures: 0 y BUILD SUCCESS.'),
        V(
          'Nothing changes: the tests run with no broker.',
          'No cambia nada: los tests corren sin broker.',
        ),
      ),
      S(
        B('Read the producer tests', 'Leé los tests del productor'),
        B('Open src/test/java/course/ProducerTest.java. The first test reads history(); the second fails a send with errorNext(). Run only that class.', 'Abrí src/test/java/course/ProducerTest.java. El primer test lee history(); el segundo hace fallar un envío con errorNext(). Corré solo esa clase.'),
        'docker compose run --rm tests -Dtest=ProducerTest',
        B('Two PASS lines and the ACK line that Kafka.send() prints, this time with no broker behind it.', 'Dos líneas PASS y la línea ACK que imprime Kafka.send(), esta vez sin ningún broker detrás.'),
      ),
      S(
        B('Read the consumer test', 'Leé el test del consumidor'),
        B('Open ConsumerTest.java: the test plays the broker. It says which partitions and offsets exist and adds three records on the first poll().', 'Abrí ConsumerTest.java: el test hace de broker. Dice qué particiones y offsets existen y agrega tres mensajes en el primer poll().'),
        'docker compose run --rm tests -Dtest=ConsumerTest',
        B('One PASS line: snapshot() read 3 records and stopped at the end offset.', 'Una línea PASS: snapshot() leyó 3 mensajes y se detuvo en el log end offset.'),
      ),
      S(
        B('Read the topology tests', 'Leé los tests de topología'),
        B('Open TopologyTest.java: three topologies of the Streams lessons, fed record by record, with the store of one of them read at the end.', 'Abrí TopologyTest.java: tres topologías de las lecciones de Streams, alimentadas mensaje por mensaje, con el store de una de ellas leído al final.'),
        'docker compose run --rm tests -Dtest=TopologyTest',
        B('Four PASS lines: the paid order, the join, the store and the skipped record.', 'Cuatro líneas PASS: el pedido pagado, el join, el store y el mensaje salteado.'),
      ),
      S(
        B('Send with the tested code to the cluster', 'Enviá al clúster con el código probado'),
        B('ProducerTest checked Kafka.send() against a MockProducer. seed calls the same method against the three brokers: start the cluster and the viewer, prepare lab32, write three records and read them back.', 'ProducerTest comprobó Kafka.send() contra un MockProducer. seed llama al mismo método contra los tres brokers: levantá el clúster y el visor, prepará lab32, escribí tres mensajes y volvé a leerlos.'),
        'docker compose up -d --wait\n' + VISOR + '\n' + run('prepare 32') + '\n' + run('seed 32') + '\n' + run('read 32'),
        B('Three healthy brokers, the viewer started, READY lab32, three ACK lines like the one the test printed, now with a broker behind them, and RECORDS 3.', 'Tres brokers saludables, el visor arrancado, READY lab32, tres líneas ACK como la que imprimió el test, ahora con un broker detrás, y RECORDS 3.'),
        V(
          'lab32 appears under lesson 32 and receives three records, offsets 0 to 2.',
          'lab32 aparece bajo la lección 32 y recibe tres mensajes, offsets 0 a 2.',
        ),
      ),
    ],
    'testing',
  );

  // 33 Deploy a client application
  add(
    'deploy-clients',
    B('Deploy a client application', 'Desplegá una aplicación cliente'),
    B('One image, several instances, restarts that nobody notices.', 'Una imagen, varias instancias y reinicios que nadie nota.'),
    'deploy-instances',
    [
      F(
        B('One image, many environments', 'Una imagen, muchos entornos'),
        [
          M(
            'The kitchen app is built once, as one image.',
            'La app de la cocina se construye una vez, como una imagen.',
            { mark: ['image'], at: 'image' },
          ),
          M(
            'Each instance gets its settings when it starts, from environment variables: bootstrap.servers says where the cluster is.',
            'Cada instancia recibe su configuración al arrancar, de variables de entorno: bootstrap.servers dice dónde está el clúster.',
            { go: ['bootstrap.servers', 'env', 'member0', 'blue'], mark: ['env'] },
          ),
          M(
            'client.id is a name the brokers attach to each request and each metric, so every instance should carry its own: kitchen-1, kitchen-2.',
            'client.id es un nombre que los brokers ponen en cada pedido y cada métrica, así que cada instancia tendría que llevar el suyo: kitchen-1, kitchen-2.',
            { go: ['client.id kitchen-2', 'env', 'member1', 'blue'] },
          ),
          M(
            'The version of its Kafka library matters too. A client and a broker agree on the versions of each request, so they need not be equal. But Kafka 4 took away the oldest ones: a Java client older than 2.1 can no longer connect.',
            'También importa la versión de su biblioteca de Kafka. Un cliente y un broker se ponen de acuerdo en la versión de cada pedido, así que no tienen que ser iguales. Pero Kafka 4 sacó las más viejas: un cliente Java anterior a 2.1 ya no puede conectarse.',
            { mark: ['image'], at: 'image' },
          ),
        ],
        B('Build once; configure at start.', 'Construí una vez; configurá al arrancar.'),
      ),
      F(
        B('Instances are group members', 'Las instancias son miembros del grupo'),
        [
          M(
            'Scaling out is starting more instances with the same group.id, or the same application.id in Kafka Streams: they find each other and share the partitions.',
            'Escalar es arrancar más instancias con el mismo group.id, o el mismo application.id en Kafka Streams: se encuentran y se reparten las particiones.',
            { go: ['P1', 'lane1', 'member1', 'blue'] },
          ),
          M(
            'A third instance takes P2.',
            'Una tercera instancia toma P2.',
            { go: ['P2', 'lane2', 'member2', 'blue'] },
          ),
          M(
            'A fourth waits with nothing assigned: the partition count is the ceiling, and the extra instance is only spare capacity. When an instance stops, its partitions go to the others.',
            'Una cuarta espera sin nada asignado: la cantidad de particiones es el techo, y la instancia de más es solo capacidad de reserva. Cuando una instancia se detiene, sus particiones pasan a las demás.',
            { mark: ['member3'], at: 'member3' },
          ),
        ],
        B('One instance per partition is the ceiling; any more are a reserve.', 'Una instancia por partición es el techo; las que agregues después son reserva.'),
      ),
      F(
        B('Restart without a rebalance', 'Reiniciá sin rebalance'),
        [
          M(
            'A dynamic member that restarts moves partitions twice: away when it leaves, and back when it returns.',
            'Un miembro dinámico que se reinicia mueve particiones dos veces: se van cuando sale, y vuelven cuando regresa.',
            { go: ['P0', 'member0', 'member1', 'red'] },
          ),
          M(
            'With group.instance.id the member is static: back within session.timeout.ms, it keeps its partitions and nobody else notices.',
            'Con group.instance.id el miembro es estático: si vuelve dentro de session.timeout.ms, conserva sus particiones y nadie más se entera.',
            { go: [B('back', 'vuelve'), [748, 147], 'member0', 'blue'] },
          ),
          M(
            'Stop it with a signal and let close() finish within the grace period. A Streams instance that keeps its state directory restores only what it missed.',
            'Detenela con una señal y dejá que close() termine dentro del período de gracia. Una instancia de Streams que conserva su directorio de estado restaura solo lo que se perdió.',
            { mark: ['member0'], at: 'member0' },
          ),
        ],
        B('An instance with a fixed name that comes back in time keeps its partitions, as after a pause.', 'Una instancia con nombre fijo que vuelve a tiempo conserva sus particiones, como después de una pausa.'),
      ),
    ],
    B('Add consumers to a three-partition topic. Watch when a member becomes idle: that is an instance you deployed and do not need.', 'Agregá consumidores a un tópico de tres particiones. Mirá cuándo un miembro queda sin trabajo: es una instancia que desplegaste y no necesitás.'),
    [
      Q(
        B('A topic has three partitions and you deploy five instances of the same group. What do the last two do?', 'Un tópico tiene tres particiones y desplegás cinco instancias del mismo grupo. ¿Qué hacen las dos últimas?'),
        [B('They read the same partitions as the others', 'Leen las mismas particiones que las otras'), B('They wait with no partition, ready to take over', 'Esperan sin partición, listas para tomar el relevo'), B('They fail to start until a partition is added', 'No arrancan hasta que se agregue una partición')],
        1,
        B('In a consumer group a partition has one owner. Extra members are spare capacity until someone leaves.', 'En un grupo consumidor una partición tiene un solo dueño. Los miembros de más son reserva hasta que alguien salga.'),
        [B('Within one group a partition has one owner. Two members never share it.', 'Dentro de un grupo una partición tiene un solo dueño. Dos miembros nunca la comparten.'), null, B('Extra members join the group normally; Kafka never refuses them for lack of partitions.', 'Los miembros extra se unen al grupo normalmente; Kafka nunca los rechaza por falta de particiones.')],
      ),
      Q(
        B('A static member restarts and is back in ten seconds, with session.timeout.ms at 45 seconds. What do the other members see?', 'Un miembro estático se reinicia y vuelve en diez segundos, con session.timeout.ms en 45 segundos. ¿Qué ven los otros miembros?'),
        [B('Two rebalances, one for the exit and one for the return', 'Dos rebalances, uno por la salida y otro por la vuelta'), B('Nothing: no rebalance happens', 'Nada: no hay rebalance'), B('Its partitions, until it returns', 'Sus particiones, hasta que vuelva')],
        1,
        B('The group keeps the place of a static member until its session expires. Its partitions simply wait for it.', 'El grupo le guarda el lugar a un miembro estático hasta que vence su sesión. Sus particiones simplemente lo esperan.'),
        [B('Static membership exists to avoid that: within the session timeout, the group keeps the member’s place.', 'La membresía estática existe para evitar eso: dentro del session timeout, el grupo le guarda el lugar al miembro.'), null, B('Its partitions stay assigned to it while it is away; no one else picks them up in ten seconds.', 'Sus particiones siguen asignadas a él mientras no está; nadie más las toma en diez segundos.')],
      ),
      Q(
        B('Why give each instance its own client.id?', '¿Para qué darle a cada instancia su propio client.id?'),
        [B('Because two clients with the same client.id cannot connect to one cluster', 'Porque dos clientes con el mismo client.id no pueden conectarse al mismo clúster'), B('To tell instances apart in broker logs, metrics and group listings', 'Para distinguirlas en los logs del broker, las métricas y los listados de grupos'), B('Because it decides which partitions the instance gets', 'Porque decide qué particiones recibe la instancia')],
        1,
        B('client.id is a label for tracing requests. It does not have to be unique and it plays no part in the assignment.', 'client.id es una etiqueta para rastrear pedidos. No tiene que ser único y no interviene en la asignación.'),
        [B('Kafka accepts repeated client.id values; it is a label, not an identity check.', 'Kafka acepta valores de client.id repetidos; es una etiqueta, no un control de identidad.'), null, B('The assignment comes from the group protocol; client.id plays no part in it.', 'La asignación sale del protocolo del grupo; client.id no participa.')],
      ),
    ],
    [
      prep(33),
      S(
        B('Deploy two instances', 'Desplegá dos instancias'),
        B('The service worker of the kit plays the kitchen app: the lab image running watch, configured only by its environment in compose.yaml. It is a consumer, and has nothing to do with a Connect worker. Start two instances and read their logs.', 'El servicio worker del kit hace de app de la cocina: la imagen del laboratorio corriendo watch, configurada solo por su entorno en compose.yaml. Es un consumidor, y no tiene nada que ver con un Connect worker. Levantá dos instancias y leé sus logs.'),
        'docker compose --profile deploy up -d --scale worker=2 worker\ndocker compose --profile deploy logs worker',
        B('Between the two they are ASSIGNED the three partitions of lab33. The first one printed REVOKED when the second arrived.', 'Entre las dos tienen ASSIGNED las tres particiones de lab33. La primera imprimió REVOKED cuando llegó la segunda.'),
        V(
          'The group workers appears with one member, then rebalances and comes back to Stable with two, which share out the three partitions of lab33.',
          'Aparece el grupo workers con un miembro, después rebalancea y vuelve a Stable con dos, que se reparten las tres particiones de lab33.',
        ),
      ),
      S(
        B('Scale past the partitions', 'Escalá más allá de las particiones'),
        B('Go to four instances and list the members of the group with the Kafka script.', 'Pasá a cuatro instancias y listá los miembros del grupo con el script de Kafka.'),
        'docker compose --profile deploy up -d --scale worker=4 worker\n' + tool('kafka-consumer-groups.sh', '--describe --group workers --members'),
        B('Four members, each with its own GROUP-INSTANCE-ID and CLIENT-ID. Three have one partition and one has none. Repeat the listing if the group is still rebalancing.', 'Cuatro miembros, cada uno con su GROUP-INSTANCE-ID y su CLIENT-ID. Tres tienen una partición y uno no tiene ninguna. Repetí el listado si el grupo todavía está rebalanceando.'),
        V(
          'workers rebalances again and comes back to Stable with four members; one of them has no partition.',
          'workers vuelve a rebalancear y regresa a Stable con cuatro miembros; uno de ellos no tiene partición.',
        ),
      ),
      S(
        B('Restart one instance', 'Reiniciá una instancia'),
        B('Restart the first container and read the last lines of every instance. The members are static, so the group waits for it.', 'Reiniciá el primer contenedor y leé las últimas líneas de todas las instancias. Los miembros son estáticos: el grupo lo espera.'),
        'docker restart kafka-from-scratch-worker-1\ndocker compose --profile deploy logs --tail 4 worker',
        B('worker-1 prints STOPPED by wakeup() and then ASSIGNED with exactly what it had before, one partition or none. The other instances print nothing new: there was no rebalance.', 'worker-1 imprime STOPPED by wakeup() y después ASSIGNED con exactamente lo que tenía antes, una partición o ninguna. Las otras instancias no imprimen nada nuevo: no hubo rebalance.'),
        V(
          'workers keeps its four members and does not go through PreparingRebalance: the restarted instance comes back with its static membership before its session expires.',
          'workers conserva sus cuatro miembros y no pasa por PreparingRebalance: la instancia reiniciada vuelve con su pertenencia estática antes de que venza su sesión.',
        ),
      ),
      S(
        B('Remove the deployment', 'Quitá el despliegue'),
        B('Stop and remove the four instances. Static members stay listed until their session expires, about 45 seconds.', 'Detené y quitá las cuatro instancias. Los miembros estáticos siguen listados hasta que vence su sesión, unos 45 segundos.'),
        'docker compose --profile deploy rm -sf worker',
        B('Four containers removed.', 'Cuatro contenedores quitados.'),
        V(
          'At first nothing changes: a static member leaves without notice, so workers keeps its members until their sessions expire; then it has no members.',
          'Al principio no cambia nada: un miembro estático se va sin avisar, así que workers conserva sus miembros hasta que vencen sus sesiones; después se queda sin miembros.',
        ),
      ),
    ],
    'consumer',
  );

  // 34 Ship an order. Survive a failure.
  add(
    'capstone',
    B('Ship an order. Survive a failure.', 'Entregá un pedido. Sobreviví a una falla.'),
    B('Bring the pieces together and defend your choices.', 'Juntá las piezas y defendé tus decisiones.'),
    'capstone-pipeline',
    [
      F(
        B('Start from a contract', 'Empezá por un contrato'),
        [
          M(
            'The contract of the café: every accepted order becomes exactly one ready-for-kitchen event in Kafka.',
            'El contrato del café: cada pedido aceptado se convierte en exactamente un evento listo para la cocina en Kafka.',
            { go: ['order-42', 'input', 'output'], mark: ['contract'] },
          ),
          M(
            'The order ID is the key, so the events of each order keep their order. Input and output have three partitions and three replicas each.',
            'El ID del pedido es la clave, así que los eventos de cada pedido mantienen su orden. La entrada y la salida tienen tres particiones y tres réplicas cada una.',
            { mark: ['input', 'output'], at: 'input' },
          ),
          M(
            'What the kitchen does with the event, cooking or printing a ticket, stays outside the Kafka transaction. State these boundaries before writing code.',
            'Lo que la cocina hace con el evento, cocinar o imprimir una comanda, queda fuera de la transacción de Kafka. Fijá estos límites antes de escribir código.',
            { go: [B('kitchen', 'cocina'), 'output', 'kitchen', 'purple'], mark: ['kitchen'] },
          ),
        ],
        B('Before you program, write down what you promise: the order, what cannot be lost, and how far it goes.', 'Antes de programar, escribí qué prometés: el orden, lo que no se puede perder y hasta dónde llega.'),
      ),
      F(
        B('Inject a failure with a prediction', 'Inyectá una falla con una predicción'),
        [
          M(
            'Predict first: if the processor writes its output and aborts before committing the progress of the input, what will a read_committed reader see?',
            'Predecí primero: si el procesador escribe su salida y aborta antes de confirmar el avance de la entrada, ¿qué va a ver un lector read_committed?',
            { mark: ['tx'], at: 'tx' },
          ),
          M(
            'The processor reads E1, writes its output inside the transaction, and aborts.',
            'El procesador lee E1, escribe su salida adentro de la transacción, y aborta.',
            { go: ['E1', 'tx', 'output'], add: [['cross', 564, 155]] },
          ),
          M(
            'The read_committed reader sees none of it, and the bookmark did not move: when the processor restarts, it reads E1 again.',
            'El lector read_committed no ve nada de eso, y el señalador no se movió: cuando el procesador vuelve, lee E1 otra vez.',
            { go: ['E1', 'input', 'tx', 'purple'], mark: ['commit'] },
          ),
          M(
            'Then stop one broker, read the output again and look at the ISR: the committed output has to be there still.',
            'Después detené un broker, volvé a leer la salida y mirá el ISR: los resultados confirmados tienen que seguir ahí.',
            { mark: ['output', 'brokers'], at: 'brokers' },
          ),
        ],
        B('Before you break something, say what you expect to see.', 'Antes de romper algo, decí qué esperás ver.'),
      ),
      F(
        B('Explain what the result proves', 'Explicá qué prueba el resultado'),
        [
          M(
            'Check one committed output per input event ID: six orders in, six ready-for-kitchen events out.',
            'Comprobá una salida confirmada por cada ID de evento de entrada: seis pedidos entran, seis eventos listos para la cocina salen.',
            { go: ['6 → 6', 'input', 'output', 'green'], mark: ['checks'] },
          ),
          M(
            'Check that the group has no lag left, and that everything still reads after a broker failed.',
            'Comprobá que al grupo no le queda lag, y que todo se sigue leyendo después de que falló un broker.',
            { go: ['lag 0', 'commit', 'tx', 'blue'] },
          ),
          M(
            'That proves the Kafka boundary you stated, on this lab. It does not prove exactly once for the kitchen, production capacity or disaster recovery: name the guarantee and its limit.',
            'Eso prueba el límite de Kafka que fijaste, en este laboratorio. No prueba exactly-once para la cocina, ni capacidad de producción, ni recuperación ante desastres: nombrá la garantía y su límite.',
            { mark: ['checks'], at: 'checks' },
          ),
        ],
        B('A good design says what it guarantees, and also what it does not.', 'Un buen diseño dice qué garantiza, y también qué no.'),
      ),
    ],
    B('Trace one order through input, transaction and output. Inject an abort and watch committed visibility.', 'Seguí un pedido por entrada, transacción y salida. Inyectá un aborto y mirá qué queda visible.'),
    [
      Q(
        B('The Kafka output is exactly once. Is an external kitchen API automatically exactly once too?', 'La salida Kafka es exactly-once. ¿La API externa de cocina también lo es automáticamente?'),
        [B('Yes, the guarantee crosses every API that the processor calls', 'Sí, la garantía cruza cualquier API que llame el procesador'), B('No; that effect needs its own idempotency or coordination', 'No; ese efecto necesita idempotencia o coordinación propia'), B('Only if the API is called inside the Kafka transaction', 'Solo si la API se llama dentro de la transacción Kafka')],
        1,
        B('Kafka’s transaction includes Kafka writes and input offsets. A downstream API is another transaction boundary.', 'La transacción Kafka incluye escrituras Kafka y offsets de entrada. Una API posterior pertenece a otro límite transaccional.'),
        [B('The guarantee of Kafka covers Kafka writes and offsets. An HTTP call is outside that boundary.', 'La garantía de Kafka cubre escrituras y offsets de Kafka. Una llamada HTTP queda fuera de ese límite.'), null, B('Calling an API inside a transaction does not let an abort take that call back.', 'Llamar una API dentro de una transacción no hace que un abort pueda deshacer esa llamada.')],
      ),
      Q(
        B('The processor writes its output and aborts before committing the input offsets. read_committed shows...', 'El procesador escribe su salida y aborta antes de confirmar los offsets de entrada. read_committed muestra...'),
        [B('None of that run’s output', 'Nada de la salida de esa corrida'), B('The output, marked as aborted', 'La salida, marcada como abortada'), B('Half of the output', 'La mitad de la salida')],
        0,
        B('Aborted records can exist on disk, but a read_committed reader never sees them. The input stays unconsumed for the next run.', 'Los mensajes abortados pueden existir en disco, pero un lector read_committed nunca los ve. La entrada queda sin consumir para la próxima corrida.'),
        [null, B('read_committed never passes aborted records to the application, flagged or not.', 'read_committed nunca le pasa mensajes abortados a la aplicación, marcados o no.'), B('A transaction is all or nothing; a read_committed reader never sees part of one.', 'Una transacción es todo o nada; un lector read_committed nunca ve una parte.')],
      ),
      Q(
        B('One broker stops and verify still passes. What did that prove?', 'Un broker se detiene y verify sigue pasando. ¿Qué probó eso?'),
        [B('The whole system survives any outage, whatever its size', 'Todo el sistema sobrevive a cualquier caída, sea del tamaño que sea'), B('Committed data and availability survive one broker loss here', 'Los datos confirmados y la disponibilidad resisten perder un broker acá'), B('Exactly-once delivery to the kitchen API as well, in this lab', 'Entrega exactly-once también a la API de cocina, en este lab')],
        1,
        B('Name both the guarantee and its limit: three replicas, min ISR 2, one failure, this topology, this laptop.', 'Nombrá la garantía y su límite: tres réplicas, min ISR 2, una falla, esta topología, esta laptop.'),
        [B('One broker on one laptop is one failure in one place. It says nothing about larger outages.', 'Un broker en una laptop es una falla en un lugar. No dice nada de cortes más grandes.'), null, B('The kitchen API sits outside Kafka. Stopping a broker tests the cluster, not that call.', 'La API de la cocina está fuera de Kafka. Detener un broker pone a prueba el clúster, no esa llamada.')],
      ),
    ],
    [
      prep(34),
      S(
        B('Publish a known workload', 'Publicá una carga conocida'),
        B('Send six orders with stable event IDs. Record the expected total before running the processor.', 'Mandá seis pedidos con IDs estables. Anotá el total esperado antes de correr el procesador.'),
        run('seed 34'),
        B('Six acknowledged input records.', 'Seis mensajes de entrada confirmados.'),
        V(
          'lab34 receives six records, two in each partition.',
          'lab34 recibe seis mensajes, dos en cada partición.',
        ),
      ),
      S(
        B('Abort after producing output', 'Abortá después de producir salida'),
        B('The processor writes inside a transaction, then aborts without committing input offsets.', 'El procesador escribe dentro de una transacción y aborta sin confirmar offsets de entrada.'),
        run('eos 34 abort') + '\n' + run('read-topic lab34-output read_committed'),
        B('Zero committed output records from the aborted run.', 'Cero mensajes de salida confirmados de la corrida abortada.'),
        V(
          'The group eos-34 appears with one member, and lab34-output receives six records that the viewer draws although the transaction was aborted: it reads without isolation. eos-34 saves no bookmark in lab34.',
          'Aparece el grupo eos-34 con un miembro, y lab34-output recibe seis mensajes que el visor dibuja aunque la transacción se abortó: lee sin aislamiento. eos-34 no guarda ningún señalador en lab34.',
        ),
      ),
      S(
        B('Recover and repeat', 'Recuperá y repetí'),
        B('Run normally twice. The second run should find no remaining input.', 'Ejecutá normalmente dos veces. La segunda no debería encontrar entrada pendiente.'),
        run('eos 34') + '\n' + run('eos 34') + '\n' + run('verify 34'),
        B('PASS: six unique committed outputs and zero lag.', 'PASS: seis salidas únicas confirmadas y lag cero.'),
        V(
          'eos-34 comes back, lab34-output receives six more records, and eos-34 saves its bookmarks at 2 in each partition of lab34, in the same transaction. The second run adds nothing.',
          'eos-34 vuelve, lab34-output recibe seis mensajes más, y eos-34 guarda sus señaladores en 2 en cada partición de lab34, en la misma transacción. La segunda corrida no agrega nada.',
        ),
      ),
      S(
        B('Lose one broker', 'Perdé un broker'),
        B('Stop kafka1 and verify through the surviving brokers. Then restore it.', 'Detené kafka1 y verificá desde los sobrevivientes. Después recuperalo.'),
        'docker compose stop kafka1' + '\n' + run('verify 34') + '\n' + 'docker compose up -d --wait',
        T(
          'While it looks for the stopped broker, the client prints warnings with UnknownHostException; then the same PASS: the six committed outputs remain readable. All services are restored afterward.',
          'Mientras busca al broker detenido, el cliente imprime advertencias con UnknownHostException; después, el mismo PASS: las seis salidas confirmadas se siguen leyendo. Al final se restauran todos los servicios.',
        ),
        V(
          'Broker 1 is drawn as stopped, and the partitions it led get a new leader. When it is back, the feed shows it back in the ISR of each partition.',
          'El broker 1 aparece detenido, y las particiones que lideraba pasan a otro líder. Cuando vuelve, el registro lo muestra de nuevo en el ISR de cada partición.',
        ),
      ),
      S(
        B('Defend the design', 'Defendé el diseño'),
        B('Answer these six questions as if you were in front of your team, and only then open each answer. The two commands give you the evidence.', 'Contestá estas seis preguntas como si estuvieras frente a tu equipo, y recién después abrí cada respuesta. Los dos comandos te dan la evidencia.'),
        run('describe 34') + '\n' + run('lag 34 eos-34'),
        B('describe: three partitions, each with its leader, its three replicas and its ISR, and min.insync.replicas=2. lag: committed=2 end=2 lag=0 in each partition.', 'describe: tres particiones, cada una con su líder, sus tres réplicas y su ISR, y min.insync.replicas=2. lag: committed=2 end=2 lag=0 en cada partición.'),
      ),
      // The case: no guide for the fix, and its solution is not published in the lesson (docs/TEACHING.md).
      S(
        B('The case: one sale, two kitchen tickets', 'El caso: una venta, dos tickets de cocina'),
        B('The café calls: the kitchen printed two tickets for one sale, and the owner wants to refund the customer. Step 4 proved that Kafka holds exactly one ready-for-kitchen event for each event that came in: six in, six out. Before you run anything, write down what you would look at before authorizing the refund. Then start the kitchen, a small service outside Kafka, and repeat the failure: its consumer prints the first ticket and stops before it saves its bookmark, and the restart reads from the same place.', 'Llaman del café: la cocina imprimió dos tickets para una sola venta, y el dueño quiere devolverle la plata al cliente. El paso 4 probó que Kafka tiene exactamente un evento listo para cocina por cada evento que entró: seis y seis. Antes de correr nada, anotá qué mirarías antes de autorizar la devolución. Después levantá la cocina, un servicio chico que está fuera de Kafka, y repetí la falla: su consumidor imprime el primer ticket y se detiene antes de guardar su señalador, y el reinicio lee desde el mismo lugar.'),
        'docker compose --profile case up -d kitchen' + '\n' + run('tickets crash') + '\n' + run('tickets resume') + '\n' + run('tickets list'),
        B('crash prints one ticket and an intentional failure; resume prints six more. list shows seven tickets for six events: the first event has two.', 'crash imprime un ticket y una falla intencional; resume imprime seis más. list muestra siete tickets para seis eventos: el primer evento tiene dos.'),
        V(
          'The group tickets-34 appears with one member. When crash fails, it is left with no consumers and without a bookmark in lab34-output. resume brings it back with one member, and it saves its bookmarks at the end of each partition, 6, 10 and 0, before it is left with no consumers. The tickets are not in Kafka, so the viewer does not show them.',
          'Aparece el grupo tickets-34 con un miembro. Cuando crash falla, se queda sin consumidores y sin señalador en lab34-output. resume lo trae de vuelta con un miembro, y guarda sus señaladores al final de cada partición, en 6, 10 y 0, antes de quedarse sin consumidores. Los tickets no están en Kafka, así que el visor no los muestra.',
        ),
      ),
      S(
        B('The fix is yours', 'El arreglo es tuyo'),
        B('Open case/KitchenApi.java in the labs folder: a little over a hundred lines of plain Java. Decide what identifies a ticket that was already printed, and make checking and printing one single step. There are no more instructions. Each time you save the file, create the kitchen again; it starts empty.', 'Abrí case/KitchenApi.java en la carpeta labs: poco más de cien líneas de Java, sin bibliotecas. Decidí qué identifica un ticket que ya se imprimió, y hacé que comprobarlo e imprimir sean un solo paso. No hay más instrucciones. Cada vez que guardes el archivo, volvé a crear la cocina; arranca vacía.'),
        'docker compose --profile case up -d --force-recreate kitchen' + '\n' + 'docker compose logs kitchen',
        B('KITCHEN READY on 8080. If the file does not compile, the log shows the error of the compiler and its line.', 'KITCHEN READY on 8080. Si el archivo no compila, el log muestra el error del compilador y su línea.'),
      ),
      S(
        B('Let the kit check it', 'Que lo compruebe el kit'),
        B('The kit repeats the crash and the restart, sends again an event the kitchen already printed, and sends a new one eight times at once. It does not read your code: it counts tickets. If it fails, the line says what it saw; go back to step 8.', 'El kit repite la caída y el reinicio, manda de nuevo un evento que la cocina ya imprimió, y manda ocho veces a la vez uno nuevo. No lee tu código: cuenta tickets. Si falla, la línea dice qué vio; volvé al paso 8.'),
        run('tickets verify'),
        B('PASS: six tickets for six events, the retry of E1 got ticket 1 again, 8 simultaneous requests got one ticket, zero lag.', 'PASS: six tickets for six events, the retry of E1 got ticket 1 again, 8 simultaneous requests got one ticket, zero lag.'),
      ),
      S(
        B('Before the refund', 'Antes de devolver la plata'),
        B('Answer these three questions, and only then open each answer. Then stop the kitchen. Mark the lab as done when you can explain each one.', 'Contestá estas tres preguntas, y recién después abrí cada respuesta. Después detené la cocina. Marcá el laboratorio como hecho cuando puedas explicar cada una.'),
        'docker compose --profile case rm -sf kitchen',
        B('Compose stops the container of the kitchen and removes it, with the tickets it had in memory.', 'Compose detiene el contenedor de la cocina y lo borra, con los tickets que tenía en memoria.'),
      ),
    ],
    'transactions',
  );

  // 35 Read and write with Spring
  add(
    'spring-java',
    B('Read and write with Spring', 'Leé y escribí con Spring'),
    B('A complete Java application. The same Kafka concepts.', 'Una aplicación Java completa. Los mismos conceptos de Kafka.'),
    'spring-app',
    [
      F(
        B('Write with KafkaTemplate', 'Escribí con KafkaTemplate'),
        [
          M(
            'POST /orders/order-42 arrives with a JSON event, and the controller hands it to OrderProducer.',
            'Llega POST /orders/order-42 con un evento JSON, y el controlador se lo pasa a OrderProducer.',
            { go: ['POST', 'client', 'http'] },
          ),
          M(
            'OrderProducer calls KafkaTemplate.send(topic, orderId, event): the key is the order ID, and JacksonJsonSerializer turns the Java record into bytes.',
            'OrderProducer llama a KafkaTemplate.send(topic, orderId, event): la clave es el ID del pedido, y JacksonJsonSerializer convierte el record de Java en bytes.',
            { go: ['order-42', 'http', 'template'] },
          ),
          M(
            'The broker stores it in lab35 and acknowledges, with partition and offset; only then does the controller answer 202. That confirms storage, under acks=all, not that the kitchen did anything.',
            'El broker lo guarda en lab35 y confirma, con partición y offset; recién ahí el controlador responde 202. Eso confirma el almacenamiento, con acks=all, no que la cocina haya hecho algo.',
            { go: ['order-42', 'template', 'topic'], mark: ['http'] },
          ),
        ],
        B('A send that goes well says the record was stored, not that the kitchen did anything.', 'Un envío que sale bien dice que el mensaje quedó guardado, no que la cocina haya hecho algo.'),
      ),
      F(
        B('Read with @KafkaListener', 'Leé con @KafkaListener'),
        [
          M(
            'Spring polls for the group spring-kitchen, and OrderConsumer receives a ConsumerRecord<String, OrderPlaced>.',
            'Spring hace el poll para el grupo spring-kitchen, y OrderConsumer recibe un ConsumerRecord<String, OrderPlaced>.',
            { go: ['order-42', 'topic', 'listener', 'purple'] },
          ),
          M(
            'Auto-commit is off and AckMode is RECORD: when the listener returns normally, the container commits the next offset.',
            'El auto-commit está apagado y AckMode es RECORD: cuando el listener termina bien, el contenedor confirma el offset siguiente.',
            { go: ['commit', 'listener', 'commit', 'green'] },
          ),
          M(
            'A crash after the effect and before that commit repeats the effect. And earliest applies only when the group has no valid committed position.',
            'Una caída después del efecto y antes de ese commit repite el efecto. Y earliest se aplica solo cuando el grupo no tiene una posición confirmada válida.',
            { add: [['cross', 490, 315]], at: 'listener' },
          ),
        ],
        B('If the application crashes before it commits, the record is processed again.', 'Si la aplicación se cae antes de confirmar, el mensaje se procesa de nuevo.'),
      ),
      F(
        B('Connect code to guarantees', 'Conectá código y garantías'),
        [
          M(
            'KafkaConfig declares the topic as a NewTopic: three partitions, three replicas and a minimum ISR of 2.',
            'KafkaConfig declara el tópico como un NewTopic: tres particiones, tres réplicas y un min ISR de 2.',
            { mark: ['config', 'topic'], at: 'config' },
          ),
          M(
            'A second HTTP request with the same event is a new send: lab35 gets a second record, at another offset.',
            'Un segundo pedido HTTP con el mismo evento es un envío nuevo: lab35 recibe un segundo mensaje, en otro offset.',
            { go: [B('order-42 again', 'order-42 otra vez'), 'client', 'topic', 'red'] },
          ),
          M(
            'The /received list in memory is only for watching. If the listener fails, this example stops it without committing the failed record. Spring simplifies the code; it does not change the boundaries of Kafka.',
            'La lista /received en memoria es solo para mirar. Si el listener falla, este ejemplo lo detiene sin confirmar el mensaje que falló. Spring simplifica el código; no cambia los límites de Kafka.',
            { add: [['cross', 490, 315]], mark: ['listener'], at: 'listener' },
          ),
        ],
        B('Spring saves you code; Kafka still works the same way.', 'Spring te ahorra código; Kafka sigue funcionando igual.'),
      ),
      F(
        B('Put Spring, Kafka Streams and Kafka Connect together', 'Juntá Spring, Kafka Streams y Kafka Connect'),
        [
          M(
            'Spring is the base of your application, and the lab runs only this part: KafkaTemplate writes order-42 to orders.',
            'Spring es la base de tu aplicación, y el laboratorio corre solo esta parte: KafkaTemplate escribe order-42 en orders.',
            { go: ['order-42', 'write', 'orders'], mark: ['app'] },
          ),
          M(
            'Kafka Connect is another process. You do not program it, you configure it: here a source connector copies a table of customers to a topic.',
            'Kafka Connect es otro proceso. No lo programás, lo configurás: acá un source connector copia una tabla de clientes a un tópico.',
            { go: ['Ana', 'db', 'connector', 'purple'], also: [['Ana', 'connector', 'customers', 'orange', 1]], mark: ['worker'] },
          ),
          M(
            'Kafka Streams is a library: it runs inside your application. @EnableKafkaStreams turns it on, and a @Bean with the StreamsBuilder says what to do: here, join each order with its customer and add up.',
            'Kafka Streams es una librería: corre adentro de tu aplicación. @EnableKafkaStreams la activa, y un @Bean con el StreamsBuilder dice qué hacer: acá, unir cada pedido con su cliente y sumar.',
            { go: ['order-42', 'orders', [92, 230], 'purple'], also: [['Ana', 'customers', [222, 230], 'purple'], ['Ana → 300', 'streams', 'totals', 'orange', 1]], mark: ['streams'], at: 'streams' },
          ),
          M(
            '@KafkaListener receives the total and, for example, sends an email. No piece calls another: they meet in the topics, so you can add Connect without touching the code.',
            '@KafkaListener recibe el total y, por ejemplo, manda un correo. Ninguna pieza llama a otra: se encuentran en los tópicos, así que podés sumar Connect sin tocar el código.',
            { go: ['Ana → 300', 'totals', 'listen', 'purple'], mark: ['customers', 'totals'] },
          ),
          M(
            'What they do share is the format. The JsonConverter of Connect wraps each value in schema and payload, unless schemas.enable is false. And its records do not name a Java class: you tell the deserializer of Spring.',
            'Lo que sí comparten es el formato. El JsonConverter de Connect envuelve cada valor en schema y payload, salvo que schemas.enable sea false. Y sus mensajes no nombran una clase de Java: se la decís vos al deserializer de Spring.',
            { show: [['card', 300, 346, 440, 52, 'schemas.enable=false', 'spring.json.value.default.type=...', 'orange']], mark: ['connector', 'customers', 'streams'], look: ['connector', 'customers', 'streams'] },
          ),
        ],
        B('To handle records one by one, Spring. To combine them or add them up, Kafka Streams. To bring data in or take it out, Kafka Connect.', 'Para atender los mensajes de a uno, Spring. Para combinarlos o sumarlos, Kafka Streams. Para traer datos o llevarlos, Kafka Connect.'),
      ),
    ],
    B('Select each Java component to see its code. Switch between a broker acknowledgment and a completed listener.', 'Seleccioná cada componente Java para ver su código. Alterná entre confirmación del broker y retorno del listener.'),
    [
      Q(
        B('KafkaTemplate.send succeeds. What does this prove?', 'KafkaTemplate.send funciona. ¿Qué prueba?'),
        [B('Every consumer of the topic processed the event', 'Todos los consumidores del tópico procesaron el evento'), B('The broker acknowledged the write under the producer settings', 'El broker confirmó la escritura según la configuración del productor'), B('The business event can never be duplicated downstream from here', 'El evento de negocio ya no puede duplicarse más adelante en ningún caso')],
        1,
        B('The producer future describes the write. Consumer processing and business deduplication are separate concerns.', 'El future del productor describe la escritura. Procesamiento y deduplicación de negocio son responsabilidades distintas.'),
        [B('The producer gets its answer from the broker, not from consumers.', 'El productor recibe su respuesta del broker, no de los consumidores.'), null, B('A retry or a reprocessing further on can still duplicate it; the send says nothing about that.', 'Un reintento o un reprocesamiento más adelante todavía puede duplicarlo; el envío no dice nada de eso.')],
      ),
      Q(
        B('With enable-auto-commit=false and AckMode.RECORD, when is the next offset committed?', 'Con enable-auto-commit=false y AckMode.RECORD, ¿cuándo se confirma el próximo offset?'),
        [B('After the listener returns normally for that record', 'Después de que el listener retorna normalmente para ese mensaje'), B('Before the listener runs, as soon as the record arrives with poll', 'Antes de que corra el listener, apenas el mensaje llega con poll'), B('Every five seconds, by the broker on its own', 'Cada cinco segundos, por el broker solo')],
        0,
        B('The container commits per record on a normal return. A crash between the effect and that commit can repeat the effect.', 'El contenedor confirma por mensaje cuando el retorno es normal. Una caída entre el efecto y ese commit puede repetir el efecto.'),
        [null, B('Committing before processing would lose the record if the listener fails.', 'Confirmar antes de procesar perdería el mensaje si el listener falla.'), B('That resembles auto-commit, which is off here. And commits always come from the client, never from the broker.', 'Eso se parece al autocommit, que acá está apagado. Y los commits siempre salen del cliente, nunca del broker.')],
      ),
      Q(
        B('The listener throws. What does this example do?', 'El listener lanza una excepción. ¿Qué hace este ejemplo?'),
        [B('Skips the record and commits its offset anyway', 'Saltea el mensaje y confirma su offset igual'), B('Stops the listener and leaves the failed record uncommitted', 'Detiene el listener y deja el mensaje fallido sin confirmar'), B('Sends the record to a dead letter topic automatically and goes on', 'Manda el mensaje a un dead letter topic automáticamente y sigue')],
        1,
        B('CommonContainerStoppingErrorHandler makes the failure visible and keeps the bookmark honest. Retries and a DLT are a separate design decision.', 'CommonContainerStoppingErrorHandler hace visible la falla y mantiene honesto el señalador. Reintentos y DLT son otra decisión de diseño.'),
        [B('Committing a failed record would lose it silently, and nothing in this example does that.', 'Confirmar un mensaje fallido lo perdería en silencio, y nada en este ejemplo hace eso.'), null, B('A dead letter topic needs a recoverer set up on purpose; nothing sends records there by default.', 'Un dead letter topic necesita un recoverer configurado a propósito; nada manda mensajes ahí por defecto.')],
      ),
    ],
    [
      S(
        B('Build and start the example', 'Construí y arrancá el ejemplo'),
        B('Finish lesson 00 first. From labs, like every lab, start from zero: the first line removes everything the course left in Docker, then the cluster and the viewer start empty. Prepare lab35, the topic of this lesson, with the three partitions that the project’s NewTopic bean declares; prepare also clears the group spring-kitchen of an earlier run, and refuses while the app is running. Then build the included Spring Boot 4.2.1 / Java 21 project and start it beside the cluster.', 'Hacé primero la lección 00. Desde labs, como en todo laboratorio, arrancá de cero: la primera línea borra todo lo que el curso dejó en Docker, y después el clúster y el visor arrancan vacíos. Prepará lab35, el tópico de esta lección, con las tres particiones que declara el bean NewTopic del proyecto; prepare además limpia el grupo spring-kitchen de una corrida anterior, y se niega mientras la app está corriendo. Después construí el proyecto incluido de Spring Boot 4.2.1 / Java 21 y levantalo junto al clúster.'),
        FRESH + '\n' + VISOR + '\n' + run('prepare 35') + '\ndocker compose --profile spring up -d --build --wait spring',
        B('Compose removes the course containers, network and volumes; then the brokers and the viewer start, READY lab35 partitions=3 replicas=3, and spring is healthy. HTTP is available at localhost:18080; Docker clients use spring:8080.', 'Compose borra los contenedores, la red y los volúmenes del curso; después arrancan los brokers y el visor, READY lab35 partitions=3 replicas=3, y spring está saludable. HTTP está en localhost:18080; los clientes Docker usan spring:8080.'),
        V(
          'lab35 appears under lesson 35 with three partitions, and the group spring-kitchen appears with one member: the listener of the application, which takes the three partitions.',
          'lab35 aparece bajo la lección 35 con tres particiones, y aparece el grupo spring-kitchen con un miembro: el listener de la aplicación, que toma las tres particiones.',
        ),
      ),
      S(
        B('Publish a JSON event', 'Publicá un evento JSON'),
        B('The included request file avoids shell-specific quoting. The path supplies the key order-42. Open spring/src/main/java/course/spring/OrderProducer.java to follow KafkaTemplate.send.', 'El archivo de pedido incluido evita problemas de comillas entre terminales. La ruta aporta la clave order-42. Abrí spring/src/main/java/course/spring/OrderProducer.java para seguir KafkaTemplate.send.'),
        'docker compose run --rm http --fail-with-body -i -X POST http://spring:8080/orders/order-42 -H Content-Type:application/json --data-binary "@/requests/order.json"',
        B('HTTP 202 and JSON with topic lab35, partition, offset and eventId evt-spring-42.', 'HTTP 202 y JSON con topic lab35, partition, offset y eventId evt-spring-42.'),
        V(
          'lab35 receives one record, key order-42, and spring-kitchen saves its bookmark at 1 in that partition.',
          'lab35 recibe un mensaje, clave order-42, y spring-kitchen guarda su señalador en 1 en esa partición.',
        ),
      ),
      S(
        B('Observe the listener', 'Observá el listener'),
        B('Read the bounded in-memory observation list and application logs. If the list is empty, retry after a second. OrderConsumer.java shows @KafkaListener and the consumed key, event and offset.', 'Leé la lista acotada en memoria y los logs. Si está vacía, reintentá tras un segundo. OrderConsumer.java muestra @KafkaListener y la clave, evento y offset consumidos.'),
        'docker compose run --rm http --fail-with-body http://spring:8080/received\ndocker compose logs --tail 15 spring',
        B('The event appears with key order-42. Logs contain RECEIVED and its partition/offset.', 'Aparece el evento con clave order-42. Los logs muestran RECEIVED y su partición/offset.'),
      ),
      S(
        B('Send the same request twice', 'Repetí el mismo pedido'),
        B('Submit the same event again. Idempotent production handles transport retries; it does not deduplicate two HTTP requests. Compare offsets in the observation list.', 'Mandá el mismo evento otra vez. La producción idempotente maneja reintentos de transporte; no deduplica dos pedidos HTTP. Compará los offsets de la lista.'),
        'docker compose run --rm http --fail-with-body -X POST http://spring:8080/orders/order-42 -H Content-Type:application/json --data-binary "@/requests/order.json"\ndocker compose run --rm http --fail-with-body http://spring:8080/received',
        B('After the listener catches up, two entries share the event ID and key but have different offsets.', 'Cuando el listener se pone al día, dos entradas comparten ID y clave pero tienen offsets distintos.'),
        V(
          'lab35 receives the same event again, in the same partition at the next offset, and spring-kitchen moves its bookmark to 2.',
          'lab35 recibe otra vez el mismo evento, en la misma partición y en el offset siguiente, y spring-kitchen mueve su señalador a 2.',
        ),
      ),
      S(
        B('Inspect committed progress', 'Inspeccioná el avance confirmado'),
        B('Wait until the populated partition has lag zero before the next step. Inspect application.yml: group-id, auto-offset-reset, enable-auto-commit and ack-mode.', 'Esperá lag cero en la partición con datos antes del siguiente paso. Mirá application.yml: group-id, auto-offset-reset, enable-auto-commit y ack-mode.'),
        'docker compose exec kafka1 /opt/kafka/bin/kafka-consumer-groups.sh --bootstrap-server kafka1:9092 --group spring-kitchen --describe',
        B('The populated partition has LAG 0. Empty partitions can show “-” (no committed offset). CURRENT-OFFSET is the next record to consume.', 'La partición con datos tiene LAG 0. Las vacías pueden mostrar «-» (sin committed offset). CURRENT-OFFSET es el próximo mensaje a consumir.'),
        V(
          'The viewer agrees: spring-kitchen has its bookmark at the end of the partition with records, and none in the other two.',
          'El visor coincide: spring-kitchen tiene su señalador al final de la partición con mensajes, y ninguno en las otras dos.',
        ),
      ),
      S(
        B('Restart the application', 'Reiniciá la aplicación'),
        B('The in-memory observation list clears, but the group’s committed offsets stay in Kafka. earliest does not rewind a group that already has valid offsets.', 'La lista en memoria se vacía, pero los offsets del grupo quedan en Kafka. earliest no rebobina un grupo que ya tiene offsets válidos.'),
        'docker compose restart spring\ndocker compose --profile spring up -d --wait spring\ndocker compose run --rm http --fail-with-body http://spring:8080/received',
        B('The list is [] after the restart: previously committed records are not replayed. Publish a new event to see the listener resume.', 'La lista queda []: los mensajes ya confirmados no se releen. Publicá un evento nuevo para ver que el listener sigue activo.'),
        V(
          'spring-kitchen is left with no members while the application restarts, and comes back with one; its bookmarks do not move.',
          'spring-kitchen se queda sin miembros mientras la aplicación se reinicia, y vuelve con uno; sus señaladores no se mueven.',
        ),
      ),
      S(
        B('Stop and read the source', 'Detené y recorré el código'),
        B('Stop the application when done. The complete project and a bilingual source walkthrough are in labs/spring/README.md. Design durable business deduplication before adding payments or another external effect.', 'Al terminar, detené la aplicación. El proyecto completo y el recorrido bilingüe del código están en labs/spring/README.md. Diseñá deduplicación durable antes de agregar pagos u otro efecto externo.'),
        'docker compose --profile spring stop spring',
        B('The app stops; topic data and committed group offsets remain in the course broker volumes.', 'La app se detiene; los datos del tópico y committed offsets quedan en los volúmenes del curso.'),
        V(
          'spring-kitchen is left with no members, and keeps its bookmark.',
          'spring-kitchen se queda sin miembros, y conserva su señalador.',
        ),
      ),
    ],
    'spring',
  );

  /* Frequently asked questions: the doubts that come up while doing the labs, each answered in a
     few sentences that point to the lesson that teaches it. An entry: question, answer, and an
     optional command to copy. */
  const faq = [
    {
      question: B('What does a key identify, and what is it physically for?', '¿Qué identifica una clave y para qué sirve físicamente?'),
      answer: B(
        'A key names what an event is about, such as order-42; Kafka does not take it as a unique ID, so many records can carry the same key. It travels inside the record, stored as bytes in the log, and Kafka uses it in two places. The default partitioner hashes it to choose the partition, so every record with the same key lands in the same partition and keeps its order there. Compaction keeps only the last record of each key. Records without a key are spread across the partitions, with no order between them.',
        'Una clave nombra de qué trata un evento, por ejemplo order-42; Kafka no la toma como un ID único, así que muchos mensajes pueden llevar la misma clave. Viaja adentro del mensaje, guardada como bytes en el log, y Kafka la usa en dos lugares. El partitioner por defecto calcula su hash para elegir la partición, así que todos los mensajes con la misma clave caen en la misma partición y ahí conservan su orden. La compaction guarda solo el último mensaje de cada clave. Los mensajes sin clave se reparten entre las particiones, sin orden entre ellos.',
      ),
      see: ['record', 'keys-order', 'compaction'],
    },
    {
      question: B('If any application can read a topic, what are the permissions for?', 'Si a un tópico lo puede leer cualquier aplicación, ¿para qué están los permisos?'),
      answer: B(
        'They are two different things. That many can read means that the producer does not need to know them: a new reader is added without changing anything in the producer or in the other readers. That does not make all of them authorized. The orders carry names, addresses and amounts, and someone decides which applications may see them. With authorization turned on, adding a reader is creating its identity and giving it READ on the topic and on its consumer group. Without it, whoever reaches the cluster reads and writes everything.',
        'Son dos cosas distintas. Que puedan leer muchos quiere decir que el productor no necesita conocerlos: se suma un lector nuevo sin cambiar nada en el productor ni en los demás lectores. Eso no los hace a todos autorizados. Los pedidos llevan nombres, direcciones e importes, y alguien decide qué aplicaciones los pueden ver. Con la autorización activada, sumar un lector es crear su identidad y darle READ sobre el tópico y sobre su consumer group. Sin ella, cualquiera que llegue al clúster lee y escribe todo.',
      ),
      see: ['security', 'consumer-groups'],
    },
    {
      question: B('Many records carry order-42. How do I know what each one is for?', 'Muchos mensajes llevan order-42. ¿Cómo sé para qué es cada uno?'),
      answer: B(
        'From their content: Kafka stores and delivers them in order, but it does not interpret them. The value, or a header such as an event type, says whether the record is OrderPlaced, OrderPaid or OrderShipped, and the consumer decides what each one does: add data, replace a state or start something. The one place where Kafka itself gives the key a meaning is compaction, which keeps the last record of each key as its current value.',
        'Por su contenido: Kafka los guarda y los entrega en orden, pero no los interpreta. El valor, o un header como el tipo de evento, dice si el mensaje es OrderPlaced, OrderPaid u OrderShipped, y el consumidor decide qué hace cada uno: agregar datos, reemplazar un estado o disparar algo. El único lugar donde Kafka mismo le da un significado a la clave es la compaction, que guarda el último mensaje de cada clave como su valor actual.',
      ),
      see: ['record', 'compaction'],
    },
    {
      question: B('What is the leader of a partition?', '¿Qué es el líder de una partición?'),
      answer: B(
        'Each partition has a replica on several brokers, and one of them is its leader: producers write to it and, by default, consumers read from it. The other replicas, the followers, copy from the leader; the ones that are up to date form the ISR. When the broker of the leader fails, the controller makes one of the replicas in the ISR the new leader. Each partition has its own leader, and the leaders of different partitions are usually on different brokers, which spreads the work.',
        'Cada partición tiene una réplica en varios brokers, y una de ellas es su líder: los productores le escriben a ella y, por defecto, los consumidores leen de ella. Las otras réplicas, los followers, copian del líder; las que están al día forman el ISR. Cuando se cae el broker del líder, el controlador hace líder a una de las réplicas del ISR. Cada partición tiene su propio líder, y los líderes de particiones distintas suelen estar en brokers distintos, lo que reparte el trabajo.',
      ),
      see: ['partitions', 'replication'],
    },
    {
      question: B('Inside a group, what does it mean that each partition has one owner?', 'Adentro de un grupo, ¿qué quiere decir que cada partición tiene un solo dueño?'),
      answer: B(
        'The owner of a partition is the member of the group that has it assigned: of all the consumers with that group.id, only that one reads it. That is how the group splits the work without two members processing the same record, and how each partition keeps its order, because one reader goes through it from start to end. A member can own several partitions; a partition never has two owners in the same group, so a group with more members than partitions leaves some of them idle. Another group reads the same partition with an owner of its own. When a member joins, leaves or fails, the group rebalances and a partition can change owner: the new one starts at the offset that the group committed.',
        'El dueño de una partición es el miembro del grupo que la tiene asignada: de todos los consumidores con ese group.id, solo ese la lee. Así el grupo se reparte el trabajo sin que dos miembros procesen el mismo mensaje, y cada partición conserva su orden, porque la recorre un solo lector de principio a fin. Un miembro puede ser dueño de varias particiones; una partición nunca tiene dos dueños en el mismo grupo, así que un grupo con más miembros que particiones deja a algunos sin trabajo. Otro grupo lee la misma partición con un dueño propio. Cuando un miembro entra, sale o cae, el grupo se rebalancea y una partición puede cambiar de dueño: el nuevo empieza en el offset que el grupo confirmó.',
      ),
      see: ['consumer-groups', 'rebalances'],
    },
    {
      question: B('The viewer shows my topic under another lesson. Why?', 'El visor muestra mi tópico bajo otra lección. ¿Por qué?'),
      answer: B(
        'The viewer that is running comes from an earlier kit, which numbered the topics differently: each viewer knows the lessons of its own kit. The first step of every lab removes what an earlier kit left, containers and data, and starts the viewer of the current kit; if the kit you extracted is not the current one, download it again from the course.',
        'El visor que está corriendo viene de un kit anterior, que numeraba los tópicos de otra forma: cada visor conoce las lecciones de su propio kit. El primer paso de cada laboratorio borra lo que dejó un kit anterior, contenedores y datos, y arranca el visor del kit actual; si el kit que descomprimiste no es el actual, volvé a descargarlo desde el curso.',
      ),
    },
    {
      question: B('prepare says it cannot resolve kafka1. What is wrong?', 'prepare dice que no puede resolver kafka1. ¿Qué pasa?'),
      answer: B(
        'The brokers are not running. The lab client runs in a container that looks for kafka1, kafka2 and kafka3 on the network of the course, and those names exist only while the cluster is up. The first step of every lab starts them before prepare; if you stopped them, this brings them back:',
        'Los brokers no están corriendo. El cliente del laboratorio corre en un contenedor que busca a kafka1, kafka2 y kafka3 en la red del curso, y esos nombres existen solo mientras el clúster está levantado. El primer paso de cada laboratorio los levanta antes de prepare; si los detuviste, esto los trae de vuelta:',
      ),
      command: 'docker compose up -d --wait',
    },
    {
      question: B('Does a lab keep what the previous one left?', '¿Un laboratorio conserva lo que dejó el anterior?'),
      answer: B(
        'No. The first step of every lab removes everything the course left in Docker, the services of every profile and the data of earlier lessons included, and starts the cluster and the viewer empty. Each lab depends only on its own steps, so you can repeat one or jump to another. To take a break in the middle of a lab, docker compose stop keeps the data.',
        'No. El primer paso de cada laboratorio borra todo lo que el curso dejó en Docker, los servicios de todos los perfiles y los datos de lecciones anteriores incluidos, y arranca el clúster y el visor vacíos. Cada laboratorio depende solo de sus propios pasos, así que podés repetir uno o saltar a otro. Para hacer una pausa en medio de un laboratorio, docker compose stop conserva los datos.',
      ),
    },
    {
      question: B('How do I erase everything the course left on my computer?', '¿Cómo borro todo lo que el curso dejó en mi computadora?'),
      answer: B(
        'From the labs folder, these three commands remove the containers of every profile, the network, the volumes with all the data and the images of the course, those of earlier kits included; then delete the folder you extracted. The kit guide, labs/README.md, says what Docker keeps because other projects may share it.',
        'Desde la carpeta labs, estos tres comandos borran los contenedores de todos los perfiles, la red, los volúmenes con todos los datos y las imágenes del curso, los de kits anteriores incluidos; después borrá la carpeta que descomprimiste. La guía del kit, labs/README.md, dice qué conserva Docker porque otros proyectos pueden compartirlo.',
      ),
      command: 'docker compose --profile "*" down --volumes --remove-orphans --rmi all\ndocker volume prune --all --force --filter label=com.docker.compose.project=kafka-from-scratch\ndocker image prune --all --force --filter label=com.docker.compose.project=kafka-from-scratch',
    },
    {
      question: B('Where is my progress saved?', '¿Dónde se guarda mi progreso?'),
      answer: B(
        'In your browser, always: which labs you marked as done and which checkpoints you passed. On the published site you can also sign in with GitHub, from the Prumathe home page, and then the same progress is kept on the server of the course, so you find it in any browser. Signing in is optional, and the same panel erases what the server keeps.',
        'En tu navegador, siempre: qué laboratorios marcaste como hechos y qué controles pasaste. En el sitio publicado también podés entrar con GitHub, desde la portada de Prumathe, y entonces el mismo progreso se guarda en el servidor del curso, así lo encontrás en cualquier navegador. Entrar es opcional, y el mismo panel borra lo que guarda el servidor.',
      ),
    },
  ];

  // What each lesson is for: the need it answers, before any term of its own. It goes beside the title.
  const purposes = {
    'before-you-start': B(
      'So that you know what you are looking at: what the page draws is an explanation, and what runs in your terminal is real Kafka. With that clear, you can check every lesson for yourself.',
      'Para que sepas qué estás mirando: lo que la página dibuja es una explicación, y lo que corre en tu terminal es Kafka de verdad. Con eso claro, podés comprobar cada lección por tu cuenta.',
    ),
    start: B(
      'To have a real Kafka on your machine and break it without bothering anyone. On the way, you get past a typical stumble of the first day: connecting to the wrong address.',
      'Para tener un Kafka de verdad en tu máquina y romperlo sin molestar a nadie. De paso, resolvés un tropiezo típico del primer día: conectarse a la dirección equivocada.',
    ),
    'event-log': B(
      'An order matters to the kitchen, to billing and, tomorrow, to someone else. If what happened stays written and reading does not erase it, each one uses it in its own way, without asking whoever wrote it for anything.',
      'Un pedido les interesa a la cocina, a la caja y mañana a alguien más. Si lo que pasó queda escrito y leerlo no lo borra, cada uno lo usa a su manera, sin pedirle nada a quien lo escribió.',
    ),
    record: B(
      'Everything that travels through Kafka has the same shape. Knowing what goes in the key, in the value and in the headers lets you build good records, and tells you where to look when one arrives wrong.',
      'Todo lo que viaja por Kafka tiene la misma forma. Saber qué va en la clave, en el valor y en los headers te deja armar buenos mensajes, y te dice dónde mirar cuando uno llega mal.',
    ),
    partitions: B(
      'To share out a topic among several machines and several readers when one is not enough. In exchange you lose the order between partitions, and it is better to know that before you choose how many.',
      'Para repartir un tópico entre varias máquinas y varios lectores cuando con uno no alcanza. A cambio perdés el orden entre particiones, y conviene saberlo antes de elegir cuántas.',
    ),
    'keys-order': B(
      'An order is created, paid and cancelled: read in another order, the result is another one. The key keeps the records of the same order, or of the same customer, together and in sequence.',
      'Un pedido se crea, se paga y se cancela: leído en otro orden, el resultado es otro. La clave mantiene juntos, y en orden, los mensajes de un mismo pedido o de un mismo cliente.',
    ),
    producer: B(
      'To understand why a send takes time, why sending many together pays off, and when a record is really stored. With that, you choose between waiting less and sending more per trip.',
      'Para entender por qué un envío tarda, por qué rinde más mandar muchos juntos y cuándo un mensaje está guardado de verdad. Con eso elegís entre esperar menos y mandar más por viaje.',
    ),
    'producer-java': B(
      'It is the code your application writes to Kafka with: configuring it, sending, finding out about the errors, and closing it without losing what was still to be sent.',
      'Es el código con el que tu aplicación escribe en Kafka: configurarlo, enviar, enterarte de los errores y cerrarlo sin perder lo que faltaba mandar.',
    ),
    'consumer-groups': B(
      'One program may not read everything in time, and other teams want the same data too. A group shares out the work among its members; another group reads everything on its own.',
      'Un solo programa puede no llegar a leer todo a tiempo, y además otros equipos quieren los mismos datos. Un grupo reparte el trabajo entre sus miembros; otro grupo lee todo por su lado.',
    ),
    offsets: B(
      'If your program restarts, where does it carry on from? The committed offset says so, and the lag shows how much it has left. It is one of the first things to look at when an order does not arrive.',
      'Si tu programa se reinicia, ¿por dónde sigue? El committed offset lo dice, y el lag muestra cuánto le falta. Es de lo primero que se mira cuando un pedido no llega.',
    ),
    'consumer-loop': B(
      'It is the loop that runs inside every program that reads from Kafka. If you know it, you understand why a slow one loses its partitions, or why the same thing is processed twice.',
      'Es el ciclo que corre adentro de todo programa que lee de Kafka. Si lo conocés, entendés por qué uno lento pierde sus particiones, o por qué algo se procesa dos veces.',
    ),
    rebalances: B(
      'In production, programs restart, crash and are added. This lesson explains what happens to the work of each one at that moment, and how to have shorter pauses and fewer repeats.',
      'En producción los programas se reinician, se caen y se suman. Esta lección explica qué pasa con el trabajo de cada uno en ese momento, y cómo tener menos pausas y menos repetidos.',
    ),
    replication: B(
      'Machines break. With copies on several brokers, losing one does not erase the orders or stop the whole system: another copy takes its place.',
      'Las máquinas se rompen. Con copias en varios brokers, la caída de uno no borra los pedidos ni frena todo el sistema: otra copia toma su lugar.',
    ),
    durability: B(
      'To decide what you prefer when something fails: rejecting an order, or risking losing it after having said that it was stored. It takes two settings, chosen together.',
      'Para decidir qué preferís cuando algo falla: rechazar un pedido, o arriesgarte a perderlo después de haber dicho que estaba guardado. Son dos ajustes, y se eligen juntos.',
    ),
    'errors-retries': B(
      'Something will fail: the network, a permission, a badly written record. Knowing which failures go away on their own saves you from retrying forever, and from giving up too soon.',
      'Algo va a fallar: la red, un permiso, un mensaje mal escrito. Saber cuáles fallas se pasan solas te evita reintentar para siempre, y también rendirte demasiado pronto.',
    ),
    retention: B(
      'A disk is not infinite, and a program that was down needs time to catch up. The retention decides how much history you keep and, with it, how long an outage can last without missing records.',
      'El disco no es infinito, y un programa que estuvo caído necesita tiempo para ponerse al día. La retention decide cuánta historia guardás y, con eso, cuánto puede durar un corte sin perder mensajes.',
    ),
    compaction: B(
      'Sometimes the whole history does not matter, only how each thing is now: the address of each customer, the price of each product. That way, a new program reads that, and not years of changes.',
      'A veces no importa toda la historia, sino cómo está cada cosa ahora: la dirección de cada cliente, el precio de cada producto. Así, un programa nuevo lee eso, y no años de cambios.',
    ),
    delivery: B(
      'To choose what can go wrong if your program crashes halfway: losing an order, or doing it twice. If you do not choose it, the order of the lines of your code does.',
      'Para elegir qué puede salir mal si tu programa se cae a mitad de camino: perder un pedido, o hacerlo dos veces. Si no lo elegís vos, lo elige el orden de las líneas de tu código.',
    ),
    idempotence: B(
      'A repeated order can be a repeated charge. Here you see which duplicates Kafka avoids on its own, and which ones you have to recognize.',
      'Un pedido repetido puede ser un cobro repetido. Acá ves qué duplicados evita Kafka por su cuenta, y cuáles tenés que reconocer vos.',
    ),
    transactions: B(
      'For a program that reads from Kafka and writes to Kafka: if it crashes, its result and its progress are both kept, or neither is. It covers only Kafka: an email sent before the crash is not undone, and may be sent again.',
      'Para un programa que lee de Kafka y escribe en Kafka: si se cae, quedan guardados su resultado y su avance, o ninguno de los dos. Cubre solo Kafka: un email que salió antes de la caída no se deshace, y puede mandarse otra vez.',
    ),
    schemas: B(
      'The team that writes and the one that reads are often different, and they change at different times. A schema, with its rules, tells you which change would break whoever has not been updated yet.',
      'El equipo que escribe y el que lee suelen ser distintos, y cambian en momentos distintos. Un schema, con sus reglas, te avisa qué cambio rompería al que todavía no se actualizó.',
    ),
    connect: B(
      'Often the data is already somewhere else: a database, a file, another system. Kafka Connect brings it into Kafka, or takes it out, without you writing and maintaining that program.',
      'Muchas veces los datos ya están en otro lado: una base, un archivo, otro sistema. Kafka Connect los trae a Kafka, o los lleva, sin que tengas que escribir y mantener ese programa.',
    ),
    'connect-deploy': B(
      'To go from a trial to something that holds up: several Connect workers, in case one goes down, and a decision already made about the record that cannot be copied.',
      'Para pasar de una prueba a algo que aguante: varios Connect workers, por si uno se cae, y una decisión ya tomada sobre el mensaje que no se puede copiar.',
    ),
    'cdc-outbox': B(
      'You save the order in your database and tell Kafka. If the program crashes in between, the order exists and nobody heard of it. This lesson closes that gap.',
      'Guardás el pedido en tu base y le avisás a Kafka. Si el programa se cae en el medio, el pedido existe y nadie se enteró. Esta lección cierra ese hueco.',
    ),
    streams: B(
      'To have the results ready as the data arrives: how many orders there are, how much each customer spent. Without Kafka Streams, you would write by hand the count, its copy and its recovery.',
      'Para tener los resultados hechos a medida que llegan los datos: cuántos pedidos van, cuánto gastó cada cliente. Sin Kafka Streams, escribirías a mano la cuenta, su copia y su recuperación.',
    ),
    'streams-state': B(
      'One order alone says little. Added to the others of that customer, or joined with their name, it gives you something that a screen can show at that moment.',
      'Un pedido suelto dice poco. Sumado a los otros de ese cliente, o unido con su nombre, te da algo que una pantalla puede mostrar en el momento.',
    ),
    'time-windows': B(
      'A total since the beginning does not tell you whether today was a good day. Windows count by stretches: orders in each hour, payments rejected in a minute, or an order with its payment, if it comes in time.',
      'Un total desde siempre no te dice si hoy vendiste mucho o poco. Las ventanas cuentan por tramos: pedidos por hora, pagos rechazados en un minuto, o un pedido con su pago, si llega a tiempo.',
    ),
    'streams-internals': B(
      'To know how many instances of your application are of any use, what makes it come back sooner after a crash, and what it does with a record it cannot read.',
      'Para saber cuántas instancias de tu aplicación sirven de algo, qué la hace volver antes después de una caída, y qué hace con un mensaje que no puede leer.',
    ),
    security: B(
      'So that each application reads and writes only the topics it has permission for: the kitchen may read the orders, not write them. And so that nobody can spy on them in transit. Without this, whoever gets in can do anything.',
      'Para que cada aplicación lea y escriba solo en los tópicos para los que tiene permiso: la cocina puede leer los pedidos, no escribirlos. Y para que nadie los espíe en la red. Sin esto, quien entre puede hacer cualquier cosa.',
    ),
    operations: B(
      'To find out about a problem before the customer does, and to look for its cause instead of adding machines blindly.',
      'Para enterarte de un problema antes que el cliente, y para buscar su causa en vez de agregar máquinas a ciegas.',
    ),
    'admin-console': B(
      'To look at topics, records and groups without commands, with the whole team seeing the same. Read-only is not a permission: whoever reaches the brokers another way can still write.',
      'Para mirar tópicos, mensajes y grupos sin comandos, con todo el equipo viendo lo mismo. Solo lectura no es un permiso: quien llegue a los brokers por otro lado puede escribir igual.',
    ),
    'admin-cli': B(
      'It is what you will use to create a topic, to see why a group does not move forward or to give a permission. And it is what there is when you have no console at hand.',
      'Es lo que vas a usar para crear un tópico, ver por qué un grupo no avanza o dar un permiso. Y es lo que hay cuando no tenés una consola a mano.',
    ),
    testing: B(
      'To know in seconds, and without Docker, whether your logic is right. That test cannot show a rebalance, a permission or a broker that falls: those are tried against a real broker.',
      'Para saber en segundos, y sin Docker, si tu lógica está bien. Esa prueba no muestra un rebalance, un permiso ni la caída de un broker: eso se prueba contra un broker de verdad.',
    ),
    'deploy-clients': B(
      'To take your application to production: running more copies when there is more work, and restarting one without the whole group sharing out the partitions again.',
      'Para llevar tu aplicación a producción: correr más copias cuando hay más trabajo, y reiniciar una sin que todo el grupo se vuelva a repartir las particiones.',
    ),
    capstone: B(
      'To check that you can put it all together: deciding what a system guarantees, breaking it on purpose, and explaining why it held, or why it did not.',
      'Para comprobar que podés juntar todo: decidir qué garantiza un sistema, romperlo a propósito, y explicar por qué aguantó, o por qué no.',
    ),
    'spring-java': B(
      'If your team uses Spring, this is how Kafka looks in everyday code. It lets you recognize, behind each annotation, what you have already learned.',
      'Si tu equipo usa Spring, así se ve Kafka en el código de todos los días. Te deja reconocer, detrás de cada anotación, lo que ya aprendiste.',
    ),
  };
  for (const l of lessons) l.purpose = purposes[l.slug];

  // The takeaway of each lesson: its scenes and its lab in two to four sentences, in plain words
  // and with the words of the glossary. It closes the lab.
  const takeaways = {
    'before-you-start': B(
      'The drawing on the page shows you the idea; the terminal tests it, against real brokers. Before each command, say what you expect to see: where you are wrong is what you still have to understand.',
      'El dibujo de la página te muestra la idea; la terminal la pone a prueba, contra brokers de verdad. Antes de cada comando, decí qué esperás ver: donde te equivoques está lo que te falta entender.',
    ),
    start: B(
      'Kafka is several programs, the brokers, that keep what they are sent. The address depends on where you stand: from your machine it is localhost:19092; from another container, kafka1:9092. Stopping the cluster does not erase the data; deleting its volumes does.',
      'Kafka son varios programas, los brokers, que guardan lo que les mandan. La dirección depende de dónde estés parado: desde tu máquina es localhost:19092; desde otro contenedor, kafka1:9092. Detener el clúster no borra los datos; borrar sus volúmenes, sí.',
    ),
    'event-log': B(
      'In Kafka, reading takes nothing out: the event stays, and someone else can read it later. Rereading is safe for Kafka, but not for what you do as you read: if you charge a card, rereading charges it again.',
      'En Kafka, leer no saca nada: el evento queda, y otro lo puede leer después. Releer es seguro para Kafka, pero no para lo que hacés al leer: si cobrás una tarjeta, releer la cobra otra vez.',
    ),
    record: B(
      'A record carries a key, a value and notes on the side, the headers. Two records can have the same key, and even the same content. If you need to recognize a repeated fact, give it an event ID yourself.',
      'Un mensaje lleva una clave, un valor y notas al costado, los headers. Dos mensajes pueden tener la misma clave, y hasta el mismo contenido. Si necesitás reconocer un hecho repetido, ponele vos un ID de evento.',
    ),
    partitions: B(
      'A topic is divided into partitions, to share out the work. Kafka keeps the order inside each partition, not between one and another. If two events have to be read in order, they have to go to the same one.',
      'Un tópico se divide en particiones, para repartir el trabajo. Kafka respeta el orden adentro de cada partición, no entre una y otra. Si dos eventos se tienen que leer en orden, tienen que ir a la misma.',
    ),
    'keys-order': B(
      'The key decides which partition each record goes to: same key, same partition, and so in order. Choose the number of partitions well from the start: if you add some later, a key may begin to land in another one, and its history is split.',
      'La clave decide a qué partición va cada mensaje: misma clave, misma partición, y por eso en orden. Elegí bien la cantidad de particiones desde el principio: si después agregás, una clave puede empezar a caer en otra, y su historia queda partida.',
    ),
    producer: B(
      'The producer does not send records one by one: it gathers them in batches, like a delivery that waits to fill the truck. Waiting a little longer usually sends more per trip, and each record takes longer to leave. Calling send() leaves the parcel at the depot: it is delivered when the acknowledgment comes.',
      'El productor no manda los mensajes de a uno: los junta en batches, como un reparto que espera a llenar el camión. Esperar un poco más suele mandar más por viaje, y cada mensaje tarda más en salir. Llamar a send() es dejar el paquete en el depósito: está entregado cuando llega la confirmación.',
    ),
    'producer-java': B(
      'Create one producer and use it in the whole application. Always look at what the broker answered to each send: if you ignore it, an error goes by and nobody finds out. And close it at the end: what had not left yet can be lost.',
      'Creá un solo productor y usalo en toda la aplicación. Mirá siempre el resultado de cada envío: si lo ignorás, un error pasa sin que nadie se entere. Y cerralo al terminar: lo que todavía no había salido se puede perder.',
    ),
    'consumer-groups': B(
      'The consumers of one group share out the partitions; two different groups read everything, each on its own. Having more consumers than partitions is no use: the extra ones sit waiting.',
      'Los consumidores de un mismo grupo se reparten las particiones; dos grupos distintos leen todo, cada uno por su lado. No sirve tener más consumidores que particiones: los que sobran quedan esperando.',
    ),
    offsets: B(
      'The committed offset is a bookmark: it says where to carry on, not that the work was done well. Lag is how many positions are left to the end. A lag of zero says the group is up to date, and nothing about its results.',
      'El committed offset es un señalador: dice por dónde seguir, no que el trabajo esté bien hecho. El lag es cuántas posiciones faltan para llegar al final. Un lag de cero dice que el grupo está al día, y nada sobre sus resultados.',
    ),
    'consumer-loop': B(
      'A consumer always repeats the same thing: it asks for records, processes them, and only then commits. If it takes too long between one poll and the next, the group takes it for dead and takes its partitions away. So process fast, or ask for fewer at a time.',
      'Un consumidor repite siempre lo mismo: pide mensajes, los procesa y recién ahí confirma. Si tarda demasiado entre un poll y el siguiente, el grupo lo da por muerto y le saca sus particiones. Así que procesá rápido, o pedí menos por vez.',
    ),
    rebalances: B(
      'When a consumer comes in or leaves, the group shares out the partitions again: that is a rebalance. A partition that was yours can go to someone else at any time, so commit what you already did before you let it go.',
      'Cuando entra o sale un consumidor, el grupo vuelve a repartir las particiones: eso es un rebalance. Una partición que era tuya puede pasar a otro en cualquier momento, así que confirmá lo que ya hiciste antes de soltarla.',
    ),
    replication: B(
      'Each partition has copies on several brokers: one is the leader and the others follow it. If the leader fails, a copy that was up to date takes its place. The copies cover you when a machine breaks, as long as they are on different machines.',
      'Cada partición tiene copias en varios brokers: una es el líder y las otras lo siguen. Si se cae el líder, toma su lugar una copia que estaba al día. Las copias te cubren si se rompe una máquina, siempre que estén en máquinas distintas.',
    ),
    durability: B(
      'You choose when a record counts as stored: acks=all waits for the copies that are up to date, and min.insync.replicas says how many there have to be at least. If there are not enough, Kafka rejects the write. It is a nuisance, but better than believing something is safe when it can be lost.',
      'Vos elegís cuándo dar un mensaje por guardado: acks=all espera a las copias que están al día, y min.insync.replicas dice cuántas tiene que haber como mínimo. Si no alcanzan, Kafka rechaza la escritura. Es molesto, pero mejor que creer guardado algo que se puede perder.',
    ),
    'errors-retries': B(
      'Some errors go away if you try again, and others never will. The producer retries the first kind on its own; the second kind has to be handled by your code. And on the reading side, a record nobody can read stops its partition until you decide what to do with it.',
      'Hay errores que se van si probás de nuevo, y otros que no se van nunca. Los primeros los reintenta solo el productor; de los segundos se tiene que ocupar tu código. Y del lado que lee, un mensaje ilegible frena su partición hasta que decidas qué hacer con él.',
    ),
    retention: B(
      'Kafka does not keep everything forever: past a certain time or size, it deletes the oldest part, whether anyone read it or not. Choose the retention with your worst outage in mind: the time to notice it, to fix it and to catch up.',
      'Kafka no guarda todo para siempre: pasado cierto tiempo o tamaño, borra lo más viejo, lo haya leído alguien o no. Elegí la retention pensando en tu peor corte: lo que tardás en darte cuenta, en arreglarlo y en ponerte al día.',
    ),
    compaction: B(
      'With compaction, Kafka keeps at least the last value of each key and removes the earlier ones over time. The cleaning runs later, not as you write, so for a while you still see old values. To delete a key you send it with a null value: a tombstone.',
      'Con compaction, Kafka conserva al menos el último valor de cada clave, y con el tiempo va sacando los anteriores. La limpieza corre después, no al escribir, así que por un rato seguís viendo valores viejos. Para borrar una clave se la manda con valor null: un tombstone.',
    ),
    delivery: B(
      'Doing the work and committing the offset are two steps, and the program can crash in between. If you commit first, you can lose work; if you commit after, you can repeat it. The second is usually better, with work that does no harm when it is repeated.',
      'Hacer el trabajo y confirmar el offset son dos pasos, y el programa se puede caer en el medio. Si confirmás antes, podés perder trabajo; si confirmás después, podés repetirlo. Suele convenir lo segundo, con un trabajo que no haga daño si se repite.',
    ),
    idempotence: B(
      'An idempotent producer is not enough. Each event needs an event ID that belongs to the business, and whoever consumes it has to check it.',
      'Que el productor sea idempotente no alcanza. Cada evento necesita un ID propio del negocio, y el que lo consume tiene que chequearlo.',
    ),
    transactions: B(
      'A transaction makes several writes to Kafka count all together, or not at all. To skip the ones that were cancelled, the reader has to ask for read_committed. It only covers what happens inside Kafka: an email you already sent does not come back.',
      'Una transacción hace que varias escrituras en Kafka cuenten todas juntas, o ninguna. Para saltear las que se cancelaron, el que lee tiene que pedir read_committed. Solo cubre lo que pasa adentro de Kafka: un email que ya mandaste no vuelve.',
    ),
    schemas: B(
      'The broker stores bytes and does not look at what they say. The agreement about which fields there are is the schema, and the programs that write and read enforce it. Before you change it, ask who may one day have to read what: a new program the old records, or an old one the new.',
      'El broker guarda bytes y no mira qué dicen. El acuerdo sobre qué campos hay es el schema, y lo hacen cumplir los programas que escriben y leen. Antes de cambiarlo, preguntá quién puede llegar a leer qué: un programa nuevo los mensajes viejos, o uno viejo los nuevos.',
    ),
    connect: B(
      'Kafka Connect copies data between Kafka and other systems with configuration, and no program to write. The Connect worker is the process, the connector says what to copy, and its tasks copy it. A connector that says RUNNING is not enough: one of its tasks may have failed. Look at the tasks.',
      'Kafka Connect copia datos entre Kafka y otros sistemas con configuración, sin escribir un programa. El Connect worker es el proceso, el connector dice qué copiar, y sus tareas lo copian. Que el connector diga RUNNING no alcanza: una de sus tareas puede haber fallado. Mirá las tareas.',
    ),
    'connect-deploy': B(
      'A connector is a configuration that you send to a Connect worker. By default, a single record that cannot be converted stops its task. You can tell it to skip it, and a sink can keep it in a dead letter topic; without that, you lose it and never find out.',
      'Un connector es una configuración que le mandás a un Connect worker. Por defecto, un solo mensaje que no se puede convertir frena su tarea. Podés decirle que lo saltee, y un sink lo puede guardar en un dead letter topic; sin eso, lo perdés y no te enterás.',
    ),
    'cdc-outbox': B(
      'Saving to the database and telling Kafka are two steps: if you crash in between, Kafka never hears of it. The outbox solves it by writing the event in the same database, together with the order, to send it later. It can go out twice, so whoever receives it has to recognize the event ID.',
      'Guardar en la base y avisarle a Kafka son dos pasos: si te caés en el medio, Kafka no se entera nunca. El outbox lo resuelve anotando el evento en la misma base, junto con el pedido, para mandarlo después. Puede salir dos veces, así que quien lo recibe tiene que reconocer el ID de evento.',
    ),
    streams: B(
      'Kafka Streams is a library: it runs inside your application, not in the brokers. The counts it keeps are stored on your machine and in Kafka too, in a changelog. That is why, if the machine breaks, another one carries on counting where it was.',
      'Kafka Streams es una librería: corre adentro de tu aplicación, no en los brokers. Las cuentas que lleva quedan en tu máquina y también en Kafka, en un changelog. Por eso, si la máquina se rompe, otra sigue contando desde donde estaba.',
    ),
    'streams-state': B(
      'To add up or count per customer, the application keeps one value per key and updates it as records arrive. When it joins an order with its customer, it uses what it knows of the customer at that moment: if that changes later, the orders already joined are not corrected.',
      'Para sumar o contar por cliente, la aplicación guarda un valor por clave y lo actualiza a medida que llegan mensajes. Cuando une un pedido con su cliente, usa lo que sabe del cliente en ese momento: si después cambia, los pedidos ya unidos no se corrigen.',
    ),
    'time-windows': B(
      'A window is a stretch of time with a count of its own: so you ask how many orders there were in that hour, not since the beginning. The stretch is chosen by the time the order happened. If it arrives late, it gets in while the window is open; waiting longer counts more, and delays the final result.',
      'Una ventana es un tramo de tiempo con su propio conteo: así preguntás cuántos pedidos hubo en esa hora, y no cuántos desde siempre. El tramo se elige por la hora en que pasó el pedido. Si llega tarde, entra mientras la ventana siga abierta; esperar más cuenta más, y demora el resultado final.',
    ),
    'streams-internals': B(
      'The work is shared out by the partitions of the input: here three partitions give three tasks, and more threads do not create more. A copy kept ready lets another instance take over quickly. And if you decide to skip a bad record, keep it somewhere.',
      'El trabajo se reparte según las particiones de la entrada: acá tres particiones dan tres tareas, y poner más hilos no crea otras. Una copia siempre lista deja que otra instancia siga enseguida. Y si decidís saltear un mensaje malo, guardalo en algún lado.',
    ),
    security: B(
      'Knowing who you are and knowing what you may do are two different checks. With the right password, the broker can still refuse your write. Give each application only the permissions it uses, and in production encrypt the connection with TLS.',
      'Saber quién sos y saber qué te dejan hacer son dos controles distintos. Con la contraseña correcta, el broker igual te puede rechazar una escritura. Dale a cada aplicación solo los permisos que usa, y en producción cifrá la conexión con TLS.',
    ),
    operations: B(
      'Brokers that are up do not tell you that orders arrive. Measure what matters to the user: how long an order takes from end to end. And if the lag grows, look first for what is slow: more consumers do not fix a stuck database.',
      'Que los brokers estén prendidos no te dice que los pedidos lleguen. Medí lo que le importa al usuario: cuánto tarda un pedido de punta a punta. Y si crece el lag, buscá primero qué está lento: sumar consumidores no arregla una base de datos trabada.',
    ),
    'admin-console': B(
      'The console is a comfortable way to look at Kafka, and looking moves no bookmark. Making it read-only stops whoever comes in through the console, not a program that goes straight to the cluster. The permissions that really protect are in the brokers.',
      'La consola es una forma cómoda de mirar Kafka, y mirar no mueve ningún señalador. Ponerla en solo lectura frena a quien entra por la consola, no a un programa que va directo al clúster. Los permisos que protegen de verdad están en los brokers.',
    ),
    'admin-cli': B(
      'Kafka comes with a script for each thing: topics, configuration, groups and permissions. Use them to look and to fix by hand; when a program has to do it, use Admin from Java. Careful with two things: rewinding a group makes it read again, and partitions can be added but never removed.',
      'Kafka trae un script para cada cosa: tópicos, configuración, grupos y permisos. Usalos para mirar y para arreglar a mano; cuando lo tiene que hacer un programa, usá Admin desde Java. Cuidado con dos cosas: rebobinar un grupo lo hace leer de nuevo, y las particiones se agregan pero nunca se sacan.',
    ),
    testing: B(
      'You can test the logic of your code in seconds and without a cluster, with simulated clients. But a simulated client answers what you told it to answer. Crashes, timeouts and permissions are tested against a real broker.',
      'La lógica de tu código se puede probar en segundos y sin un clúster, con clientes simulados. Pero un cliente simulado contesta lo que vos le dijiste que conteste. Las caídas, las esperas y los permisos se prueban contra un broker de verdad.',
    ),
    'deploy-clients': B(
      'For more capacity, start more copies of the application with the same group: they share out the partitions on their own. Once there is one per partition, the rest are only a reserve. And if each copy has a fixed name, restarting it quickly does not cause a rebalance.',
      'Para tener más capacidad, arrancá más copias de la aplicación con el mismo grupo: se reparten las particiones solas. Cuando ya hay una por partición, las demás son solo reserva. Y si cada copia tiene un nombre fijo, reiniciarla rápido no provoca un rebalance.',
    ),
    capstone: B(
      'Before you program, write down what you promise and how far it goes: one event per order, inside Kafka. Break it on purpose and check that the promise holds. What is left outside Kafka, such as the kitchen ticket, needs its own way to recognize repeats.',
      'Antes de programar, escribí qué prometés y hasta dónde llega: un evento por pedido, adentro de Kafka. Rompelo a propósito y comprobá que la promesa se cumple. Lo que queda afuera de Kafka, como el ticket de la cocina, necesita su propia forma de reconocer los repetidos.',
    ),
    'spring-java': B(
      'Spring saves you code, not problems: underneath it is the same Kafka. A send that goes well says the record was stored, not that anyone used it. And if the application crashes before it commits the offset, the record is processed again: be ready for it.',
      'Spring te ahorra código, no problemas: por debajo es el mismo Kafka. Un envío que sale bien dice que el mensaje quedó guardado, no que alguien lo haya usado. Y si la aplicación se cae antes de confirmar el offset, el mensaje se procesa de nuevo: preparate para eso.',
    ),
  };
  for (const l of lessons) l.takeaway = takeaways[l.slug];

  // Why each step of a lab is done, in one or two sentences: the reason and not what the command does,
  // which is in its text. One per step, in the order of the lab.
  const whys = {
    'before-you-start': [
      B(
        'The brokers of this course run in Docker, so you install nothing else on your computer. An old version fails later, with an error that does not mention the version.',
        'Los brokers de este curso corren en Docker, así que no instalás nada más en tu computadora. Una versión vieja falla más adelante, con un error que no nombra la versión.',
      ),
      B(
        'Every command of the course looks for compose.yaml in the folder where you are. In another folder, Compose answers that there is no configuration file.',
        'Todos los comandos del curso buscan compose.yaml en la carpeta en la que estás parado. En otra carpeta, Compose contesta que no hay archivo de configuración.',
      ),
      B(
        'Starting empty gives you the results that the lesson describes, whatever you did before. And --wait gives the terminal back only when the brokers can answer.',
        'Arrancar vacío te da los resultados que describe la lección, hayas hecho lo que hayas hecho antes. Y --wait devuelve la terminal recién cuando los brokers pueden contestar.',
      ),
      B(
        'If something goes wrong in the build, you find out here, with a command that does not need Kafka. The next one already needs both things.',
        'Si algo sale mal en la construcción, te enterás acá, con un comando que no necesita Kafka. El siguiente ya necesita las dos cosas.',
      ),
      B(
        'It is the first command that goes all the way: your terminal, the client and the brokers. If it says READY, every lab of the course can run on this computer.',
        'Es el primer comando que hace el camino entero: tu terminal, el cliente y los brokers. Si dice READY, todos los laboratorios del curso pueden correr en esta computadora.',
      ),
    ],
    start: [
      B(
        'Three brokers need memory, and without a Server version no other command works. It is better to see it now than in the middle of a lab.',
        'Tres brokers necesitan memoria, y sin una versión de Server no funciona ningún otro comando. Es mejor verlo ahora que en la mitad de un laboratorio.',
      ),
      B(
        'The client is a Java program. Building it once leaves its image ready, and from here on each command starts in moments and not in minutes.',
        'El cliente es un programa en Java. Construirlo una vez deja lista su imagen, y desde acá cada comando arranca en un momento y no en minutos.',
      ),
      B(
        'With three brokers you can lose one and see another take its place, which is a good part of what Kafka is for. With a single one there would be nobody to do it.',
        'Con tres brokers podés perder uno y ver cómo otro toma su lugar, que es buena parte de para qué sirve Kafka. Con uno solo no habría quien lo haga.',
      ),
      B(
        'That three containers are running does not prove that they form a cluster. Here Kafka itself names its three brokers.',
        'Que haya tres contenedores corriendo no prueba que formen un clúster. Acá es Kafka mismo el que nombra a sus tres brokers.',
      ),
      B(
        'The terminal shows what a command answers, and the viewer shows what changes inside Kafka. With both in sight, each lab is easier to follow.',
        'La terminal muestra lo que contesta un comando, y el visor muestra lo que cambia adentro de Kafka. Con los dos a la vista, cada laboratorio se sigue mejor.',
      ),
      B(
        'To check that the two windows look at the same cluster: you act in the terminal, and the topic appears in the viewer.',
        'Para comprobar que las dos ventanas miran el mismo clúster: actuás en la terminal, y el tópico aparece en el visor.',
      ),
      B(
        'To see that the data lives in the volumes and not in the containers: the brokers go away and come back, and lab1 is still there.',
        'Para ver que los datos viven en los volúmenes y no en los contenedores: los brokers se van y vuelven, y lab1 sigue ahí.',
      ),
    ],
    'event-log': [
      B(
        'In a log that has just been created, the first record gets offset 0, and you can follow every number from there.',
        'En un log recién creado, el primer mensaje recibe el offset 0, y podés seguir todos los números desde ahí.',
      ),
      B(
        'Two of the three events are about order-1. You need a repeated key to see that Kafka keeps both and does not update the first one.',
        'Dos de los tres eventos son de order-1. Hace falta una clave repetida para ver que Kafka guarda los dos y no actualiza el primero.',
      ),
      B(
        'To see with your own eyes what a log holds: each event, in the order in which it arrived, with its number.',
        'Para ver con tus propios ojos qué hay en un log: cada evento, en el orden en que llegó, con su número.',
      ),
      B(
        'In many queues, what was read is gone. Repeating the read shows that here it is not, and that is why many applications can read the same events.',
        'En muchas colas, lo que se leyó desaparece. Repetir la lectura muestra que acá no, y por eso muchas aplicaciones pueden leer los mismos eventos.',
      ),
    ],
    record: [
      B(
        'With an empty topic, the records you are going to inspect are only the three you write.',
        'Con un tópico vacío, los mensajes que vas a inspeccionar son solo los tres que escribas.',
      ),
      B(
        'A record is more than its value. These carry headers too, so that the next step has every part of the envelope to show.',
        'Un mensaje es más que su valor. Estos llevan también headers, así el próximo paso tiene todas las partes del sobre para mostrar.',
      ),
      B(
        'Each field answers a different question: the key, what it is about; the timestamp, when; the headers, what kind of event it is without opening the value.',
        'Cada campo contesta una pregunta distinta: la clave, de qué se trata; el timestamp, cuándo; los headers, qué clase de evento es sin abrir el valor.',
      ),
      B(
        'It is natural to expect the same key to replace the earlier value, as in a table. This step shows that it does not: Kafka adds.',
        'Es natural esperar que la misma clave reemplace el valor anterior, como en una tabla. Este paso muestra que no: Kafka agrega.',
      ),
    ],
    partitions: [
      B(
        'Three empty partitions, so that each one starts counting from 0 and you can compare them.',
        'Tres particiones vacías, así cada una empieza a contar desde 0 y las podés comparar.',
      ),
      B(
        'Before writing, look at what a topic is made of: three separate logs, each with its leader. The topic is the name they share; the data lives in the partitions.',
        'Antes de escribir, mirá de qué está hecho un tópico: tres logs separados, cada uno con su líder. El tópico es el nombre que comparten; los datos viven en las particiones.',
      ),
      B(
        'Writing to the three on purpose lets you see that each one numbers its own records, without having to think yet about who chooses the partition.',
        'Escribir en las tres a propósito te deja ver que cada una numera sus propios mensajes, sin tener que pensar todavía en quién elige la partición.',
      ),
      B(
        'An offset alone does not identify a record: there are three with offset 0. You need the partition too, and between partitions there is no order.',
        'Un offset solo no identifica un mensaje: hay tres con offset 0. Hace falta también la partición, y entre particiones no hay orden.',
      ),
    ],
    'keys-order': [
      B(
        'Where each key goes depends on how many partitions there are, so the topic starts with a known number, three, and with no records.',
        'A dónde va cada clave depende de cuántas particiones hay, así que el tópico arranca con una cantidad conocida, tres, y sin mensajes.',
      ),
      B(
        'This is the rule that gives order in Kafka: same key, same partition. That is why the two events of order-1 can be read one after the other.',
        'Esta es la regla que da orden en Kafka: misma clave, misma partición. Por eso los dos eventos de order-1 se pueden leer uno detrás del otro.',
      ),
      B(
        'When a topic falls short, partitions are added. You do it here to find out what it costs, before you have to do it in production.',
        'Cuando un tópico queda chico, se le agregan particiones. Lo hacés acá para saber qué cuesta, antes de tener que hacerlo en producción.',
      ),
      B(
        'The partition comes from the key and from how many partitions there are. When that number changes, a key can start going to another one, and its history is split in two.',
        'La partición sale de la clave y de cuántas particiones hay. Cuando esa cantidad cambia, una clave puede empezar a ir a otra, y su historia queda partida en dos.',
      ),
    ],
    producer: [
      B(
        'The two measurements share a topic of their own that starts empty, so that at the end the count adds up.',
        'Las dos mediciones comparten un tópico propio que arranca vacío, así al final la cuenta cierra.',
      ),
      B(
        'You need a starting point to compare with. With batches this small the producer makes many trips to the broker, and each trip has its cost.',
        'Hace falta un punto de partida para comparar. Con batches tan chicos el productor hace muchos viajes al broker, y cada viaje tiene su costo.',
      ),
      B(
        'They are the same records, with permission to wait up to 20 ms to fill a bigger batch. Comparing the two runs shows what that wait gives you.',
        'Son los mismos mensajes, con permiso para esperar hasta 20 ms y llenar un batch más grande. Comparar las dos corridas muestra qué te da esa espera.',
      ),
      B(
        'A faster run is worth nothing if records were lost on the way. Counting them is what makes the comparison honest.',
        'Una corrida más rápida no vale nada si se perdieron mensajes en el camino. Contarlos es lo que hace honesta la comparación.',
      ),
    ],
    'producer-java': [
      B(
        'With an empty topic, at the end you can count exactly what the program sent.',
        'Con un tópico vacío, al final podés contar exactamente lo que mandó el programa.',
      ),
      B(
        'In the code the three ways look alike. They differ in when you find out that something failed: never, right away or a little later.',
        'En el código las tres maneras se parecen. Se distinguen en cuándo te enterás de que algo falló: nunca, en el momento o un poco después.',
      ),
      B(
        'This time the record whose result was ignored arrived too, but the program does not know it. If it had failed, nobody would have noticed.',
        'Esta vez el mensaje cuyo resultado se ignoró también llegó, pero el programa no lo sabe. Si hubiera fallado, nadie se habría dado cuenta.',
      ),
      B(
        'Waiting for each record before sending the next is safe and slow. This is the usual way out: send them all, and check every result at the end.',
        'Esperar cada mensaje antes de mandar el siguiente es seguro y lento. Esta es la salida habitual: mandarlos todos, y revisar cada resultado al final.',
      ),
    ],
    'consumer-groups': [
      B(
        'Three partitions and no group yet, so that you can see from the start who gets each one.',
        'Tres particiones y todavía ningún grupo, así ves desde el principio quién se queda con cada una.',
      ),
      B(
        'Two records in each partition, so that whoever gets a partition has something to print.',
        'Dos mensajes en cada partición, así el que reciba una partición tiene algo para imprimir.',
      ),
      B(
        'This is how work is shared out in Kafka: you start another copy of the same program, and nobody tells it what to read. The group divides the partitions by itself.',
        'Así se reparte el trabajo en Kafka: arrancás otra copia del mismo programa, y nadie le dice qué leer. El grupo se divide las particiones solo.',
      ),
      B(
        'The kitchen and billing need the same orders, and neither should take them from the other. A different group ID is enough for each to read everything.',
        'La cocina y la facturación necesitan los mismos pedidos, y ninguna se los tiene que sacar a la otra. Con un group ID distinto alcanza para que cada una lea todo.',
      ),
    ],
    offsets: [
      B(
        'A topic and a group with no history, so that the bookmark is born in this lab.',
        'Un tópico y un grupo sin historia, así el señalador nace en este laboratorio.',
      ),
      B(
        'A bookmark only makes sense when there is something to read. These three records are the work that the group has pending.',
        'Un señalador solo tiene sentido cuando hay algo para leer. Estos tres mensajes son el trabajo que el grupo tiene pendiente.',
      ),
      B(
        'The commit is how the group says how far it got. Look at the number: it is 3, the next one it will read, and not 2, the last one it read.',
        'Con el commit el grupo dice hasta dónde llegó. Mirá el número: es 3, el próximo que va a leer, y no 2, el último que leyó.',
      ),
      B(
        'It is what happens each time an application restarts. The bookmark is kept in Kafka and not in the program, and that is why it goes on without repeating.',
        'Es lo que pasa cada vez que una aplicación se reinicia. El señalador se guarda en Kafka y no en el programa, y por eso sigue sin repetir.',
      ),
      B(
        'Sometimes you do want to repeat: a bug was fixed, and the orders have to be processed again. The records are still there; all you move is the bookmark.',
        'A veces sí querés repetir: se corrigió un error, y hay que procesar de nuevo los pedidos. Los mensajes siguen ahí; lo único que movés es el señalador.',
      ),
    ],
    'consumer-loop': [
      B(
        'With no records and no group, the only thing that changes between the two runs that follow is the bookmark.',
        'Sin mensajes y sin grupo, lo único que cambia entre las dos corridas que siguen es el señalador.',
      ),
      B(
        'The loop needs something to find. With its code open beside the terminal, you can match each line it prints with the line that does it.',
        'El ciclo necesita algo para encontrar. Con su código abierto al lado de la terminal, podés unir cada línea que imprime con la línea que lo hace.',
      ),
      B(
        'Subscribing, polling and committing is what every consumer does. Running it twice shows what the commit is for: the second time there is nothing left to do.',
        'Suscribirse, hacer poll y confirmar es lo que hace todo consumidor. Correrlo dos veces muestra para qué está el commit: la segunda vez no queda nada por hacer.',
      ),
      B(
        'When you investigate a problem you want to read old records without disturbing the application. Here you choose where to read, and the bookmark of loop does not move.',
        'Cuando investigás un problema querés leer mensajes viejos sin molestar a la aplicación. Acá elegís desde dónde leer, y el señalador de loop no se mueve.',
      ),
      B(
        'A consumer that is cut off leaves its partitions without a reader until the group notices. One that says goodbye gives them back at once.',
        'Un consumidor que se corta deja sus particiones sin lector hasta que el grupo se da cuenta. Uno que se despide las devuelve enseguida.',
      ),
    ],
    rebalances: [
      B(
        'A group that does not exist yet, so that every rebalance you see is one you caused.',
        'Un grupo que todavía no existe, así cada rebalance que veas es uno que provocaste vos.',
      ),
      B(
        'With a single member there is no doubt: it has the three partitions. It is the picture to compare the next ones with.',
        'Con un solo miembro no hay duda: tiene las tres particiones. Es la foto con la que vas a comparar las siguientes.',
      ),
      B(
        'In production you add copies when work piles up. This shows what happens each time: the partitions change hands, and the group has to agree again.',
        'En producción sumás copias cuando se junta trabajo. Esto muestra qué pasa cada vez: las particiones cambian de mano, y el grupo se tiene que volver a poner de acuerdo.',
      ),
      B(
        'The same happens when a copy crashes or is deployed again: what it had goes back to the others, and no partition is left without a reader.',
        'Lo mismo pasa cuando una copia se cae o se vuelve a desplegar: lo que tenía vuelve a las demás, y ninguna partición queda sin lector.',
      ),
    ],
    replication: [
      B(
        'The three replicas have to start equal and in sync. Otherwise, the failure that comes next would prove nothing.',
        'Las tres réplicas tienen que arrancar iguales y al día. Si no, la falla que viene después no probaría nada.',
      ),
      B(
        'You are going to stop the leader. First you need to know which broker it is, and that there are copies ready to replace it.',
        'Vas a parar al líder. Primero necesitás saber qué broker es, y que hay copias listas para reemplazarlo.',
      ),
      B(
        'This is what replicas are for: a machine goes down and another one takes over, without anybody asking it to. The ISR says which copies still count.',
        'Para esto están las réplicas: una máquina se cae y otra toma su lugar, sin que nadie se lo pida. El ISR dice qué copias siguen contando.',
      ),
      B(
        'A new leader is not enough: what matters is that the orders are still there. And you bring the broker back to see that it catches up by itself.',
        'Que haya un líder nuevo no alcanza: lo que importa es que los pedidos sigan ahí. Y volvés a levantar el broker para ver que se pone al día solo.',
      ),
    ],
    durability: [
      B(
        'This topic asks for three replicas in sync before it accepts a write. It is a strict rule, chosen so that you can see what happens when it is not met.',
        'Este tópico pide tres réplicas al día para aceptar una escritura. Es una regla estricta, elegida para que veas qué pasa cuando no se cumple.',
      ),
      B(
        'First with everything in order. If the write works now, the refusal that comes later is due to the missing replica and to nothing else.',
        'Primero con todo en orden. Si la escritura funciona ahora, el rechazo que viene después se debe a la réplica que falta y a nada más.',
      ),
      B(
        'Two copies of each record are still alive, but the rule asked for three. Now Kafka has to choose: accept with fewer copies, or refuse.',
        'Todavía quedan vivas dos copias de cada mensaje, pero la regla pedía tres. Ahora Kafka tiene que elegir: aceptar con menos copias, o rechazar.',
      ),
      B(
        'It looks like a failure, and it is a promise being kept: Kafka prefers to say no rather than to say it is saved with fewer copies than you asked for.',
        'Parece una falla, y es una promesa que se cumple: Kafka prefiere decir que no antes que decir que está guardado con menos copias de las que pediste.',
      ),
      B(
        'The refusal lasted exactly as long as the problem. Nobody changed the configuration: the replica came back, and writes went on.',
        'El rechazo duró exactamente lo que duró el problema. Nadie cambió la configuración: volvió la réplica, y se pudo seguir escribiendo.',
      ),
    ],
    'errors-retries': [
      B(
        'You will put bad records in these topics on purpose. Since they start empty, you will know which ones are yours.',
        'En estos tópicos vas a poner mensajes malos a propósito. Como arrancan vacíos, vas a saber cuáles son los tuyos.',
      ),
      B(
        'Not every error is treated the same: with some, trying again helps; with others, it never will. The exception tells you which, and your code has to look at it.',
        'No todos los errores se tratan igual: con algunos, volver a intentar sirve; con otros, no va a servir nunca. La excepción te dice cuál es, y tu código la tiene que mirar.',
      ),
      B(
        'Sooner or later somebody writes in the wrong format to the wrong topic. You put the bad record there yourself, so that you know exactly where it is.',
        'Tarde o temprano alguien escribe con el formato equivocado en el tópico equivocado. El mensaje malo lo ponés vos, así sabés exactamente dónde está.',
      ),
      B(
        'A single bad record can stop a consumer for good: it fails, starts again and finds the same one. You have to decide what to do with it before it arrives.',
        'Un solo mensaje malo puede frenar a un consumidor para siempre: falla, arranca de nuevo y encuentra el mismo. Hay que decidir qué hacer con él antes de que llegue.',
      ),
      B(
        'Skipping a record without leaving a trace would be losing it. The copy lets somebody look at it later, and decide.',
        'Saltear un mensaje sin dejar rastro sería perderlo. La copia deja que alguien lo mire después, y decida.',
      ),
    ],
    retention: [
      B(
        'This topic keeps its records for 10 seconds. With the seven days that Kafka uses by default, you would not see the cleanup in this lab.',
        'Este tópico guarda sus mensajes 10 segundos. Con los siete días que Kafka usa por defecto, no verías la limpieza en este laboratorio.',
      ),
      B(
        'Write down where the log begins: that is the number that is going to move.',
        'Anotá dónde empieza el log: ese es el número que se va a mover.',
      ),
      B(
        'Kafka does not delete records one by one, but whole segments, and only once they are closed. Writing again is what closes the old one.',
        'Kafka no borra los mensajes de a uno, sino segments enteros, y recién cuando están cerrados. Volver a escribir es lo que cierra el viejo.',
      ),
      B(
        'If a consumer is down for longer than the retention, what it had not read is gone. This is how it looks from outside: the beginning of the log moves forward.',
        'Si un consumidor está caído más tiempo que la retention, lo que no había leído ya no está. Así se ve desde afuera: el principio del log avanza.',
      ),
    ],
    compaction: [
      B(
        'This topic is cleaned in another way: by key and not by age. That is why it needs a preparation of its own.',
        'Este tópico se limpia de otra manera: por clave y no por antigüedad. Por eso necesita una preparación propia.',
      ),
      B(
        'A changes its value and B is deleted. They are the two cases that compaction has to solve: keep the last value, and forget a key.',
        'A cambia de valor y B se borra. Son los dos casos que la compaction tiene que resolver: quedarse con el último valor, y olvidar una clave.',
      ),
      B(
        'It is what a program does when it starts: it reads the log and ends up with the current value of each key. The old values only make it read more.',
        'Es lo que hace un programa cuando arranca: lee el log y termina con el valor actual de cada clave. Los valores viejos solo le hacen leer más.',
      ),
      B(
        'The cleanup changes how much there is to read, and not the result. That is why your program must not depend on when it happens.',
        'La limpieza cambia cuánto hay para leer, y no el resultado. Por eso tu programa no tiene que depender de cuándo pasa.',
      ),
    ],
    delivery: [
      B(
        'The input, the effects and the bookmark start from zero, so that at the end you can count what was repeated.',
        'La entrada, los efectos y el señalador arrancan de cero, así al final podés contar qué se repitió.',
      ),
      B(
        'Each event has an ID of its own. Without it, at the end you could not tell a repeated effect from a new one.',
        'Cada evento tiene un ID propio. Sin él, al final no podrías distinguir un efecto repetido de uno nuevo.',
      ),
      B(
        'It is the worst possible moment: the work is done, and it has not been noted down yet. Sooner or later a real program stops right there.',
        'Es el peor momento posible: el trabajo está hecho, y todavía no quedó anotado. Tarde o temprano un programa real se corta justo ahí.',
      ),
      B(
        'For the group everything went well, and there is one effect too many. That is why the position of a group is not enough to know what was done.',
        'Para el grupo salió todo bien, y sobra un efecto. Por eso la posición de un grupo no alcanza para saber qué se hizo.',
      ),
    ],
    idempotence: [
      B(
        'With an empty topic, the two records you are going to see are the same event sent twice, and not the remains of another test.',
        'Con un tópico vacío, los dos mensajes que vas a ver son el mismo evento enviado dos veces, y no restos de otra prueba.',
      ),
      B(
        'It is easy to think that an idempotent producer avoids every duplicate. This puts it to the test with a common case: the program that sends twice.',
        'Es fácil pensar que un productor idempotente evita todo duplicado. Esto lo pone a prueba con un caso común: el programa que envía dos veces.',
      ),
      B(
        'The offsets say that they are two records, and the event ID says that they are the same fact. Kafka only takes care of the first.',
        'Los offsets dicen que son dos mensajes, y el ID del evento dice que son el mismo hecho. Kafka solo se ocupa de lo primero.',
      ),
      B(
        'If Kafka does not detect the repeated event, whoever applies it has to. The ID is what makes it possible to recognize it.',
        'Si Kafka no detecta el evento repetido, lo tiene que detectar quien lo aplica. El ID es lo que permite reconocerlo.',
      ),
    ],
    transactions: [
      B(
        'An empty input and an empty output, to see exactly what each transaction leaves.',
        'Una entrada y una salida vacías, para ver exactamente qué deja cada transacción.',
      ),
      B(
        'You need one of each kind to compare. Both get written to the log: aborting does not erase what was written, it marks it.',
        'Hace falta una de cada clase para comparar. Las dos quedan escritas en el log: abortar no borra lo escrito, lo marca.',
      ),
      B(
        'The same log gives two answers, according to what the reader asks for. A consumer that does not ask for read_committed also reads what was aborted.',
        'El mismo log da dos respuestas, según lo que pida el lector. Un consumidor que no pide read_committed lee también lo que se abortó.',
      ),
      B(
        'The output and the bookmark are saved together, or neither is. That is why the second time there is nothing left to do, and no result comes out twice.',
        'La salida y el señalador se guardan juntos, o no se guarda ninguno. Por eso la segunda vez no queda nada por hacer, y ningún resultado sale dos veces.',
      ),
    ],
    schemas: [
      B(
        'The last step writes to lab20. With the topic empty, there is no doubt about which value got in without following the contract.',
        'El último paso escribe en lab20. Con el tópico vacío, no hay duda de qué valor entró sin cumplir el contrato.',
      ),
      B(
        'Before you deploy a new version, you want to know whether it can read what is already written. Asking takes a moment; finding out in production costs much more.',
        'Antes de desplegar una versión nueva, querés saber si puede leer lo que ya está escrito. Preguntarlo lleva un momento; enterarse en producción cuesta mucho más.',
      ),
      B(
        'You also need to see the check say no. It is better for it to stop the change than for a consumer to discover it with real orders.',
        'También hace falta ver que el control diga que no. Es mejor que frene él el cambio, y no que lo descubra un consumidor con pedidos de verdad.',
      ),
      B(
        'It is easy to believe that Kafka looks after the contract. It does not: it stores bytes. If nobody checks before writing, nobody does.',
        'Es fácil creer que Kafka cuida el contrato. No lo hace: guarda bytes. Si nadie controla antes de escribir, no controla nadie.',
      ),
    ],
    connect: [
      B(
        'lab21 starts empty, so whatever appears in it was put there by Connect, and not by a program of yours.',
        'lab21 arranca vacío, así que lo que aparezca ahí lo puso Connect, y no un programa tuyo.',
      ),
      B(
        'Moving data from one system to another is almost always the same work. Connect has it already done: you only say from where to where, in a configuration.',
        'Mover datos de un sistema a otro es casi siempre el mismo trabajo. Connect ya lo tiene hecho: vos solo decís de dónde a dónde, en una configuración.',
      ),
      B(
        'The other system knows nothing about Kafka: it only writes to its file. That is what is useful about Connect, that nobody has to change it.',
        'El otro sistema no sabe nada de Kafka: solo escribe en su archivo. Eso es lo útil de Connect, que nadie lo tiene que cambiar.',
      ),
      B(
        'That the container is running does not say that the data arrives. You look at the state of the task, which is the one that does the work, and at the data.',
        'Que el contenedor esté corriendo no dice que los datos lleguen. Mirás el estado de la tarea, que es la que trabaja, y los datos.',
      ),
      B(
        'It takes up memory that the next labs need. And it shows that stopping it loses nothing: when it starts again, it does not copy the file from the beginning.',
        'Ocupa memoria que necesitan los próximos laboratorios. Y muestra que detenerlo no pierde nada: cuando vuelve a arrancar, no copia el archivo desde el principio.',
      ),
    ],
    'connect-deploy': [
      B(
        'In this lab you break a connector on purpose. With topics that hold nothing else, it is clear which record did it.',
        'En este laboratorio rompés un connector a propósito. Con tópicos que no tienen nada más, queda claro qué mensaje lo hizo.',
      ),
      B(
        'In production, the Connect worker is always on and connectors are added to it. Before adding one, you check that the plugin it needs is there.',
        'En producción, el Connect worker está siempre prendido y se le van sumando connectors. Antes de sumar uno, revisás que tenga el plugin que necesita.',
      ),
      B(
        'Over REST you add a connector without restarting anything or touching the others. And the same call serves to create it and to change it later.',
        'Por REST sumás un connector sin reiniciar nada ni tocar los otros. Y la misma llamada sirve para crearlo y para cambiarlo después.',
      ),
      B(
        'Small changes on the way, such as adding where each record came from, do not need a program. This is where you see that two transforms are enough.',
        'Los cambios chicos en el camino, como agregar de dónde vino cada mensaje, no necesitan un programa. Acá se ve que alcanza con dos transforms.',
      ),
      B(
        'When the system on the other side is under maintenance, you want to stop one connector without deleting it and without losing how far it got.',
        'Cuando el sistema del otro lado está en mantenimiento, querés detener un connector sin borrarlo y sin perder hasta dónde llegó.',
      ),
      B(
        'It is a confusing failure: the connector says RUNNING and nothing moves. You cause it to learn to look at the task, and to read why it stopped.',
        'Es una falla que confunde: el connector dice RUNNING y no se mueve nada. La provocás para aprender a mirar la tarea, y a leer por qué se detuvo.',
      ),
      B(
        'One bad record should not stop all the others. But skipping it without keeping it would be losing it in silence: that is why the two settings go together.',
        'Un mensaje malo no debería frenar a todos los demás. Pero saltearlo sin guardarlo sería perderlo en silencio: por eso las dos opciones van juntas.',
      ),
    ],
    'cdc-outbox': [
      B(
        'lab23 starts empty, so what appears in it is only what the relay publishes.',
        'lab23 arranca vacío, así que lo que aparezca ahí es solo lo que publica el relay.',
      ),
      B(
        'The problem of this lesson appears when there are two systems, a database and Kafka. To see it, you need a real database.',
        'El problema de esta lección aparece cuando hay dos sistemas, una base de datos y Kafka. Para verlo hace falta una base de datos de verdad.',
      ),
      B(
        'The order and the note that it has to be published are saved together. If the program crashed right now, the note would still be in the database.',
        'El pedido y la nota de que hay que publicarlo se guardan juntos. Si el programa se cayera ahora, la nota seguiría en la base.',
      ),
      B(
        'This is the gap that remains: the event was published, and nobody noted it down. The relay cannot know, so it will publish it again.',
        'Este es el hueco que queda: el evento se publicó, y nadie lo anotó. El relay no lo puede saber, así que lo va a publicar otra vez.',
      ),
      B(
        'Retrying is the right thing to do, and its price is a repeated event. It is better than a lost one, as long as the reader recognizes the ID.',
        'Reintentar es lo correcto, y su precio es un evento repetido. Es mejor que uno perdido, siempre que el lector reconozca el ID.',
      ),
    ],
    streams: [
      B(
        'The counts start from zero, so that you can check the totals by hand with three orders.',
        'Los conteos arrancan de cero, así podés comprobar los totales a mano con tres pedidos.',
      ),
      B(
        'This is not a query that ends: it is a program that keeps the count up to date. That is why you leave it running, and write from another terminal.',
        'Esto no es una consulta que termina: es un programa que mantiene el conteo al día. Por eso lo dejás corriendo, y escribís desde otra terminal.',
      ),
      B(
        'To see the table move with the stream: each order that arrives changes a total, and each change is one more record in the output.',
        'Para ver que la tabla se mueve con el stream: cada pedido que llega cambia un total, y cada cambio es un mensaje más en la salida.',
      ),
      B(
        'The count lives on the disk of the program, and that disk can be lost. This step loses it, to show that Kafka Streams builds it again from Kafka.',
        'El conteo vive en el disco del programa, y ese disco se puede perder. Este paso lo pierde, para mostrar que Kafka Streams lo vuelve a armar desde Kafka.',
      ),
      B(
        'Not everything needs memory. To decide whether an order goes on, it is enough to look at it: this topology has nothing to store, and nothing to restore.',
        'No todo necesita memoria. Para decidir si un pedido sigue, alcanza con mirarlo: esta topología no tiene nada que guardar, ni nada que reconstruir.',
      ),
      B(
        'With one of each you see the two answers of the filter. The pending one is not an error: it simply does not go on.',
        'Con uno de cada uno ves las dos respuestas del filtro. El pendiente no es un error: simplemente no sigue.',
      ),
    ],
    'streams-state': [
      B(
        'The totals are added up from what the topics hold. Starting empty, you can work them out by hand and compare.',
        'Los totales se suman a partir de lo que hay en los tópicos. Si arrancás vacío, los podés calcular a mano y comparar.',
      ),
      B(
        'The orders carry only the number of the customer; the name is in another topic, and they have to be joined. The order of c3 is there to see what happens when the name is missing.',
        'Los pedidos llevan solo el número del cliente; el nombre está en otro tópico, y hay que unirlos. El pedido de c3 está para ver qué pasa cuando falta el nombre.',
      ),
      B(
        'The same program joins, adds up and answers questions, with no other database. The answer to QUERY comes from its own disk.',
        'El mismo programa une, suma y contesta preguntas, sin otra base de datos. La respuesta a QUERY sale de su propio disco.',
      ),
      B(
        'The two outputs tell different things: one, which orders found their customer; the other, how each total changed. The order that is missing shows what an inner join leaves out.',
        'Las dos salidas cuentan cosas distintas: una, qué pedidos encontraron a su cliente; la otra, cómo cambió cada total. El pedido que falta muestra lo que deja afuera un inner join.',
      ),
      B(
        'You would expect the old order to be completed when its customer appears. It is not: the join happens when the order arrives, and this step shows it.',
        'Uno esperaría que el pedido viejo se complete cuando aparece su cliente. No pasa: el join ocurre cuando llega el pedido, y este paso lo muestra.',
      ),
    ],
    'time-windows': [
      B(
        'Windows go by the time that each order carries. With an empty topic, the only times are those of the five orders you are going to send.',
        'Las ventanas se guían por la hora que lleva cada pedido. Con un tópico vacío, las únicas horas son las de los cinco pedidos que vas a mandar.',
      ),
      B(
        '"How many orders?" has no answer until you say in which stretch of time. The grace period adds a second decision: how long to wait for the late ones.',
        '«¿Cuántos pedidos?» no tiene respuesta hasta que decís en qué tramo de tiempo. El grace period agrega una segunda decisión: cuánto esperar a los que llegan tarde.',
      ),
      B(
        'Writing it down first is how you find out whether you understood it: two of the five orders arrive late, and they do not end the same way.',
        'Anotarlo antes es la forma de saber si lo entendiste: dos de los cinco pedidos llegan tarde, y no terminan igual.',
      ),
      B(
        'The order of second 2 existed and is in no count. Nothing failed: that was the rule you chose, and that is why the grace period is a decision and not a detail.',
        'El pedido del segundo 2 existió y no está en ningún conteo. No falló nada: esa era la regla que elegiste, y por eso el grace period es una decisión y no un detalle.',
      ),
      B(
        'It is the other side of that decision. Waiting longer counts one more order, and in exchange each window takes longer to close.',
        'Es la otra cara de esa decisión. Esperar más cuenta un pedido más, y a cambio cada ventana tarda más en cerrarse.',
      ),
    ],
    'streams-internals': [
      B(
        'Three partitions will be three tasks. With the topics empty, each sum starts from zero.',
        'Tres particiones van a ser tres tareas. Con los tópicos vacíos, cada suma arranca de cero.',
      ),
      B(
        'Every task needs something to do, so that you can see which thread does it. Two records per partition are enough.',
        'Cada tarea necesita algo para hacer, así ves qué hilo lo hace. Con dos mensajes por partición alcanza.',
      ),
      B(
        'To see how the work is divided: the tasks are three because the partitions are three, and the threads only share them out. A fourth thread would have nothing to do.',
        'Para ver cómo se divide el trabajo: las tareas son tres porque las particiones son tres, y los hilos solo se las reparten. Un cuarto hilo no tendría nada que hacer.',
      ),
      B(
        'When an instance stops, another one needs its stores. A standby already has the copy made: here you see it being prepared before it is needed.',
        'Cuando una instancia se detiene, otra necesita sus stores. Un standby ya tiene hecha la copia: acá ves cómo se prepara antes de que haga falta.',
      ),
      B(
        'A value that cannot be read could stop the application each time it starts. Here you see the other way out: it is set aside, and the rest goes on.',
        'Un valor que no se puede leer podría frenar la aplicación cada vez que arranca. Acá ves la otra salida: se deja aparte, y lo demás sigue.',
      ),
    ],
    security: [
      B(
        'The usual cluster, without security, stays up so that you can compare: whoever reaches it can read and write everything.',
        'El clúster de siempre, sin seguridad, queda levantado para que compares: quien llega a él puede leer y escribir todo.',
      ),
      B(
        'Turning on security changes how every client connects. In a separate broker you can try it without touching the rest.',
        'Activar la seguridad cambia cómo se conecta cada cliente. En un broker aparte lo podés probar sin tocar lo demás.',
      ),
      B(
        'A permission that is not needed is an open door. With only its own, if somebody steals the password of kitchen, they cannot make up orders.',
        'Un permiso que no hace falta es una puerta abierta. Si kitchen tiene solo el suyo, quien le robe la contraseña no puede inventar pedidos.',
      ),
      B(
        'You know that a permission works when it says no. That is why, besides the two things that have to work, you try the one that must not.',
        'Sabés que un permiso funciona cuando dice que no. Por eso, además de las dos cosas que tienen que andar, probás la que no tiene que andar.',
      ),
      B(
        'Only this lesson needs it, and it takes up memory. Its permissions are not those of the three brokers, so stopping it changes nothing for them.',
        'Solo lo necesita esta lección, y ocupa memoria. Sus permisos no son los de los tres brokers, así que detenerlo no les cambia nada.',
      ),
    ],
    operations: [
      B(
        'The group does not exist yet. That way, the numbers of the next steps come only from the three orders you are going to write.',
        'El grupo todavía no existe. Así, los números de los próximos pasos salen solo de los tres pedidos que vas a escribir.',
      ),
      B(
        'To learn to read the lag you need a group that is behind. Here you cause the delay yourself, so you know how big it is: three orders.',
        'Para aprender a leer el lag hace falta un grupo atrasado. Acá el atraso lo provocás vos, así que sabés de cuánto es: tres pedidos.',
      ),
      B(
        'It is one of the first questions when orders take too long: is the group up to date, or is work piling up? The lag answers it, partition by partition.',
        'Es una de las primeras preguntas cuando los pedidos tardan: ¿el grupo está al día, o se está juntando trabajo? El lag la contesta, partición por partición.',
      ),
      B(
        'Lag 0 says that the group moved its bookmark, and not that it did its work well: a consumer that skipped every order would also reach 0. That is why you also look at what it printed.',
        'Lag 0 dice que el grupo movió su señalador, y no que hizo bien su trabajo: un consumidor que salteara todos los pedidos también llegaría a 0. Por eso mirás también lo que imprimió.',
      ),
      B(
        'When a number looks wrong, the next question is what happened, and the logs tell it. If you know how they look on a good day, the strange line stands out on a bad one.',
        'Cuando un número se ve mal, la pregunta que sigue es qué pasó, y eso lo cuentan los logs. Si sabés cómo se ven un día bueno, en uno malo la línea rara salta a la vista.',
      ),
    ],
    'admin-console': [
      B(
        'Kafbat UI shows whatever is in the cluster. If you start empty, everything you see in it is from this lab.',
        'Kafbat UI muestra lo que haya en el clúster. Si arrancás vacío, todo lo que veas ahí es de este laboratorio.',
      ),
      B(
        'You are going to look at the same group from two places. Since you caused its delay, six orders, you know what both have to say.',
        'Vas a mirar el mismo grupo desde dos lugares. Como el atraso lo provocaste vos, seis pedidos, sabés qué tienen que decir los dos.',
      ),
      B(
        'A console is for the whole team, and one wrong click can delete a topic. In read-only mode you can look without that fear.',
        'Una consola es para todo el equipo, y un clic equivocado puede borrar un tópico. En modo solo lectura podés mirar sin ese miedo.',
      ),
      B(
        'A screen deserves trust after you compare it with the source. If Kafbat UI and Kafka’s own tool give the same number, you know what the screen is telling you.',
        'Una pantalla merece confianza después de compararla con la fuente. Si Kafbat UI y la herramienta de Kafka dan el mismo número, sabés qué te está diciendo la pantalla.',
      ),
      B(
        'It is a common doubt: does looking at messages in a console take them away from the application? The list of groups answers it.',
        'Es una duda común: ¿mirar los mensajes en una consola se los saca a la aplicación? La lista de grupos la contesta.',
      ),
    ],
    'admin-cli': [
      B(
        'These scripts come with Kafka, and the client of this course does not. When you have to look at another cluster, they are what you will find there.',
        'Estos scripts vienen con Kafka, y el cliente de este curso no. Cuando tengas que mirar otro clúster, son lo que vas a encontrar ahí.',
      ),
      B(
        'It is the command for the bad days: it says who leads each partition, and whether any replica has fallen behind.',
        'Es el comando de los días malos: dice quién lidera cada partición, y si alguna réplica quedó atrasada.',
      ),
      B(
        'To try out a topic without writing a program. The keys are set on purpose: without them you could not check that order-1 keeps its order.',
        'Para probar un tópico sin escribir un programa. Las claves se ponen a propósito: sin ellas no podrías comprobar que order-1 conserva su orden.',
      ),
      B(
        'They are the questions you already asked with the client of the course, now with the tool of any cluster. And the reset is how a group reads again from the beginning.',
        'Son las preguntas que ya hiciste con el cliente del curso, ahora con la herramienta de cualquier clúster. Y el reset es la forma de que un grupo vuelva a leer desde el principio.',
      ),
      B(
        'One topic can need another rule than the rest, and it changes without restarting anything. Reading it back is how you confirm that it was saved.',
        'Un tópico puede necesitar otra regla que los demás, y se cambia sin reiniciar nada. Volver a leerla es la forma de confirmar que quedó guardada.',
      ),
      B(
        'What the scripts do, your program can do too, because both use the Admin API. And deleting what you created leaves the cluster as it was.',
        'Lo que hacen los scripts lo puede hacer también tu programa, porque los dos usan la Admin API. Y borrar lo que creaste deja el clúster como estaba.',
      ),
    ],
    testing: [
      B(
        'With no network there is no broker to talk to. If the tests pass, what they prove is your logic, and not the state of a cluster.',
        'Sin red no hay broker con quien hablar. Si los tests pasan, lo que prueban es tu lógica, y no el estado de un clúster.',
      ),
      B(
        'A failed send is hard to cause with a real broker. With a MockProducer it is one line, and you can test what your code does when it happens.',
        'Un envío que falla es difícil de provocar con un broker real. Con un MockProducer es una línea, y podés probar qué hace tu código cuando pasa.',
      ),
      B(
        'The risk of a loop is that it never ends, or that it ends too soon. Here the test decides what there is to read, and checks where the loop stops.',
        'El riesgo de un ciclo es que no termine nunca, o que termine antes de tiempo. Acá el test decide qué hay para leer, y comprueba dónde se detiene el ciclo.',
      ),
      B(
        'In a topology, records go in and records come out. TopologyTestDriver lets you check that without starting Kafka, and without waiting.',
        'En una topología entran mensajes y salen mensajes. TopologyTestDriver te deja comprobarlo sin levantar Kafka, y sin esperar.',
      ),
      B(
        'A test with a simulated broker says that your code does what you expect. Only a real broker says that Kafka accepts it. You need both.',
        'Un test con un broker simulado dice que tu código hace lo que esperás. Solo un broker real dice que Kafka lo acepta. Hacen falta los dos.',
      ),
    ],
    'deploy-clients': [
      B(
        'Three partitions and a group with no members. From there you can count what each instance gets.',
        'Tres particiones y un grupo sin miembros. Desde ahí podés contar qué recibe cada instancia.',
      ),
      B(
        'This is how an application is deployed: the same image several times, and only its environment changes. You check that the instances share out the work by themselves.',
        'Así se despliega una aplicación: la misma imagen varias veces, y lo único que cambia es su entorno. Comprobás que las instancias se reparten el trabajo solas.',
      ),
      B(
        'Adding instances helps up to a point, and that point is the number of partitions. The fourth one shows it: it runs, takes up memory and reads nothing.',
        'Sumar instancias ayuda hasta un punto, y ese punto es la cantidad de particiones. La cuarta lo muestra: corre, ocupa memoria y no lee nada.',
      ),
      B(
        'Each new version restarts the instances one by one. With static members, a quick restart does not move the partitions of all the others.',
        'Cada versión nueva reinicia las instancias una por una. Con miembros estáticos, un reinicio rápido no mueve las particiones de todas las demás.',
      ),
      B(
        'To see the other side of static members: the group waits for them in case they come back, and meanwhile nobody reads what they had.',
        'Para ver la otra cara de los miembros estáticos: el grupo los espera por si vuelven, y mientras tanto nadie lee lo que tenían.',
      ),
    ],
    capstone: [
      B(
        'In this lab you count every record, up to the last one. Nothing from before can get in.',
        'En este laboratorio contás todos los mensajes, hasta el último. No puede entrar nada de antes.',
      ),
      B(
        'The expected total, written down before, is what turns the next steps into a test. Without it, any number would look right.',
        'El total esperado, anotado antes, es lo que convierte los próximos pasos en una prueba. Sin él, cualquier número parecería bueno.',
      ),
      B(
        'The most delicate failure is the one halfway through: the output is already written, and the input is not noted down. A reader of read_committed must not see it.',
        'La falla más delicada es la que pasa a mitad de camino: la salida ya está escrita, y la entrada no está anotada. Un lector con read_committed no la tiene que ver.',
      ),
      B(
        'Recovering well is not only that the result comes out: it has to come out once. Running it again is how you find out.',
        'Recuperarse bien no es solo que el resultado salga: tiene que salir una vez. Correrlo de nuevo es la forma de saberlo.',
      ),
      B(
        'This time what fails is a machine, and not the program. It is another guarantee, that of the replicas, and it has to be tested apart.',
        'Esta vez lo que falla es una máquina, y no el programa. Es otra garantía, la de las réplicas, y hay que probarla aparte.',
      ),
      B(
        'If you can explain each setting with something you saw, you can defend it before your team, and you will notice when it is not the right one.',
        'Si podés explicar cada opción con algo que viste, la podés defender ante tu equipo, y te vas a dar cuenta cuando no sea la correcta.',
      ),
      B(
        'Kafka did its part, and the customer still has a problem. It is easy to believe that its guarantee reaches the printer of the kitchen: this case shows where it ends.',
        'Kafka hizo su parte, y el cliente igual tiene un problema. Es fácil creer que su garantía llega hasta la impresora de la cocina: este caso muestra dónde termina.',
      ),
      B(
        'What identifies something already done is a decision of every system, and nobody gives it to you written down. Here you can get it wrong at no cost.',
        'Qué identifica algo que ya se hizo es una decisión de cada sistema, y nadie te la da escrita. Acá te podés equivocar sin costo.',
      ),
      B(
        'A fix that works once can fail when two requests arrive at the same time. The kit tries precisely what is hard to try by hand.',
        'Un arreglo que anda una vez puede fallar cuando llegan dos pedidos al mismo tiempo. El kit prueba justo lo que cuesta probar a mano.',
      ),
      B(
        'Before giving money back, you have to know what each piece of evidence proves and what it does not. That is the work here, and not the command.',
        'Antes de devolver plata, hay que saber qué prueba cada evidencia y qué no. Ese es el trabajo acá, y no el comando.',
      ),
    ],
    'spring-java': [
      B(
        'The lab starts with the topic as the code declares it and with a group that has no history. That way, what you see comes from the application.',
        'El laboratorio arranca con el tópico como lo declara el código y con un grupo sin historia. Así, lo que ves sale de la aplicación.',
      ),
      B(
        'This is how many events are born: somebody calls your API, and your service publishes. The 202 arrives after Kafka has stored the event, and it is good to know what it promises.',
        'Así nacen muchos eventos: alguien llama a tu API, y tu servicio publica. El 202 llega después de que Kafka guardó el evento, y conviene saber qué promete.',
      ),
      B(
        'The 202 said that the event was stored. That somebody has read it is another fact, and it is checked on the side of the listener.',
        'El 202 dijo que el evento quedó guardado. Que alguien lo haya leído es otro hecho, y se comprueba del lado del listener.',
      ),
      B(
        'A customer presses the button twice, or the network retries. For Kafka they are two events: avoiding the second one is up to your application.',
        'Un cliente aprieta el botón dos veces, o la red reintenta. Para Kafka son dos eventos: evitar el segundo le toca a tu aplicación.',
      ),
      B(
        'The list in memory is only for watching; the bookmark in Kafka is what counts. If it were not up to date, the next step would confuse you.',
        'La lista en memoria es solo para mirar; lo que cuenta es el señalador en Kafka. Si no estuviera al día, el próximo paso te confundiría.',
      ),
      B(
        'Every deployment restarts the application. You want to be sure that it goes on from where it was, and does not process everything again.',
        'Cada despliegue reinicia la aplicación. Querés estar seguro de que sigue desde donde estaba, y no procesa todo de nuevo.',
      ),
      B(
        'After seeing it work, its code is easier to read: each thing you saw has its line, and the README takes you through them.',
        'Después de verla andar, su código se lee mejor: cada cosa que viste tiene su línea, y el README te lleva por ellas.',
      ),
    ],
  };
  for (const l of lessons) l.lab.forEach((s, i) => (s.why = whys[l.slug]?.[i]));

  // What each seed command loads in each lab, for the words of the step that name it: [step, those
  // words, what it writes and what for].
  const seeds = {
    'event-log': [
      [
        2,
        B('three fictional café orders', 'tres pedidos ficticios del café'),
        B('Three orders in lab2: order-1 for 100, order-2 for 120 and order-1 for 140. You will read them twice, to see that reading takes nothing out.', 'Tres pedidos en lab2: order-1 por 100, order-2 por 120 y order-1 por 140. Los vas a leer dos veces, para ver que leer no saca nada.'),
      ],
    ],
    record: [
      [
        2,
        B('three orders', 'tres pedidos'),
        B('Three orders in lab3: order-1 for 100, order-2 for 120 and order-1 for 140. They carry every field of a record, for you to look at one by one.', 'Tres pedidos en lab3: order-1 por 100, order-2 por 120 y order-1 por 140. Llevan todos los campos de un mensaje, para que los mires uno por uno.'),
      ],
      [
        4,
        B('the same three orders', 'los mismos tres pedidos'),
        B('The same keys, values and event IDs as before, as six records in all: Kafka does not notice that they are repeated.', 'Las mismas claves, valores e IDs de evento de antes, ahora seis mensajes en total: Kafka no se da cuenta de que están repetidos.'),
      ],
    ],
    partitions: [
      [
        3,
        B('six orders', 'seis pedidos'),
        B('Six orders in lab4, with the keys order-0, order-1 and order-2: two on each partition. With something in all of them, you can see that each one counts its own offsets.', 'Seis pedidos en lab4, con las claves order-0, order-1 y order-2: dos en cada partición. Con algo en todas, se ve que cada una cuenta sus propios offsets.'),
      ],
    ],
    'keys-order': [
      [
        2,
        B('three orders', 'tres pedidos'),
        B('Three orders in lab5: order-1 for 100, order-2 for 120 and order-1 for 140. order-1 is there twice, to see both go to the same partition.', 'Tres pedidos en lab5: order-1 por 100, order-2 por 120 y order-1 por 140. order-1 está dos veces, para ver que las dos van a la misma partición.'),
      ],
      [
        4,
        B('the same three orders', 'los mismos tres pedidos'),
        B('The same keys as before, now with four partitions: you can compare where each one goes.', 'Las mismas claves de antes, ahora con cuatro particiones: podés comparar adónde va cada una.'),
      ],
    ],
    'consumer-groups': [
      [
        2,
        B('six orders', 'seis pedidos'),
        B('Six orders in lab8, with the keys order-0, order-1 and order-2: two on each partition. That way each member of the group has something to read.', 'Seis pedidos en lab8, con las claves order-0, order-1 y order-2: dos en cada partición. Así cada miembro del grupo tiene algo para leer.'),
      ],
    ],
    offsets: [
      [
        2,
        B('three orders', 'tres pedidos'),
        B('Three orders in lab9: order-1 for 100, order-2 for 120 and order-1 for 140. They are the work left to do: the group starts three records behind.', 'Tres pedidos en lab9: order-1 por 100, order-2 por 120 y order-1 por 140. Son el trabajo pendiente: el grupo arranca tres mensajes atrás.'),
      ],
    ],
    'consumer-loop': [
      [
        2,
        B('three orders', 'tres pedidos'),
        B('Three orders in lab10: order-1 for 100, order-2 for 120 and order-1 for 140. They are what the loop is going to read.', 'Tres pedidos en lab10: order-1 por 100, order-2 por 120 y order-1 por 140. Son lo que va a leer el ciclo.'),
      ],
    ],
    rebalances: [
      [
        3,
        B('six orders', 'seis pedidos'),
        B('Six orders in lab11, with the keys order-0, order-1 and order-2: two on each partition. With two members reading, you see which one gets each record.', 'Seis pedidos en lab11, con las claves order-0, order-1 y order-2: dos en cada partición. Con dos miembros leyendo, se ve cuál recibe cada mensaje.'),
      ],
    ],
    replication: [
      [
        2,
        B('three orders', 'tres pedidos'),
        B('Three orders in lab12: order-1 for 100, order-2 for 120 and order-1 for 140. They are the data that has to survive when broker 1 stops.', 'Tres pedidos en lab12: order-1 por 100, order-2 por 120 y order-1 por 140. Son los datos que tienen que sobrevivir cuando se detenga el broker 1.'),
      ],
    ],
    durability: [
      [
        2,
        B('three orders', 'tres pedidos'),
        B('Three orders in lab13: order-1 for 100, order-2 for 120 and order-1 for 140. With the three brokers up, they get in without trouble: it is the case to compare with.', 'Tres pedidos en lab13: order-1 por 100, order-2 por 120 y order-1 por 140. Con los tres brokers andando entran sin problema: es el caso para comparar.'),
      ],
      [
        4,
        B('three orders', 'tres pedidos'),
        B('The same three orders as before. Now one replica is missing, so none of them gets in.', 'Los mismos tres pedidos de antes. Ahora falta una réplica, así que no entra ninguno.'),
      ],
      [
        5,
        B('three orders', 'tres pedidos'),
        B('The same three orders once more. With the third replica back, they get in at offsets 3 to 5.', 'Los mismos tres pedidos una vez más. Con la tercera réplica de vuelta, entran en los offsets 3 a 5.'),
      ],
    ],
    'errors-retries': [
      [
        3,
        B('Three Integer values', 'Tres valores Integer'),
        B('10, 20 and 40, and between 20 and 40 the text not-a-number. The reader expects numbers, so it is going to get stuck there.', '10, 20 y 40, y entre 20 y 40 el texto not-a-number. El lector espera números, así que se va a trabar ahí.'),
      ],
    ],
    retention: [
      [
        2,
        B('three orders', 'tres pedidos'),
        B('Three orders in lab15: order-1 for 100, order-2 for 120 and order-1 for 140. They are the history that Kafka is going to delete on its own in a few seconds.', 'Tres pedidos en lab15: order-1 por 100, order-2 por 120 y order-1 por 140. Son la historia que Kafka va a borrar sola en unos segundos.'),
      ],
      [
        3,
        B('three more orders', 'tres pedidos más'),
        B('The same three orders, at offsets 3 to 5. They are here only to make Kafka open a new segment and close the first one.', 'Los mismos tres pedidos, en los offsets 3 a 5. Están solo para que Kafka abra un segment nuevo y cierre el primero.'),
      ],
    ],
    compaction: [
      [
        2,
        B('A=10, B=20, A=30', 'A=10, B=20, A=30'),
        B('Four records in lab16, as changes to a table: A is worth 10 and then 30, B is worth 20, and at the end a null deletes B. What has to be left is A=30.', 'Cuatro mensajes en lab16, como cambios de una tabla: A vale 10 y después 30, B vale 20, y al final un null borra B. Tiene que quedar A=30.'),
      ],
    ],
    delivery: [
      [
        2,
        B('three orders', 'tres pedidos'),
        B('Three orders in lab17: order-1 for 100, order-2 for 120 and order-1 for 140. Each one has to be processed: count the effects at the end, and compare them with these three.', 'Tres pedidos en lab17: order-1 por 100, order-2 por 120 y order-1 por 140. Cada uno se tiene que procesar: contá los efectos al final, y comparalos con estos tres.'),
      ],
    ],
    transactions: [
      [
        4,
        B('three orders', 'tres pedidos'),
        B('Three orders in lab19: order-1 for 100, order-2 for 120 and order-1 for 140. They go in after the two records of step 2, and the processor is going to read them all except the aborted one: four records in the output, not three.', 'Tres pedidos en lab19: order-1 por 100, order-2 por 120 y order-1 por 140. Entran después de los dos mensajes del paso 2, y el procesador va a leer todos menos el abortado: cuatro mensajes en la salida, no tres.'),
      ],
    ],
    streams: [
      [
        3,
        B('three orders', 'tres pedidos'),
        B('Three orders in lab24: order-1 for 100, order-2 for 120 and order-1 for 140. order-1 is there twice, so its count goes up to 2.', 'Tres pedidos en lab24: order-1 por 100, order-2 por 120 y order-1 por 140. order-1 está dos veces, así que su cuenta llega a 2.'),
      ],
      [
        4,
        B('seed 24', 'seed 24'),
        B('The same three orders again. If the state was restored, order-1 goes on from 2 and does not start at 1.', 'Otra vez los mismos tres pedidos. Si el estado se recuperó, order-1 sigue desde 2 y no arranca en 1.'),
      ],
    ],
    'streams-state': [
      [
        2,
        B('Two customers', 'Dos clientes'),
        B('The customers are c1, Ana, and c2, Beto. The orders: c1 for 100, c2 for 50, c1 for 200 and c3 for 70. c3 is missing on purpose, to see what happens with its order.', 'Los clientes son c1, Ana, y c2, Beto. Los pedidos: c1 por 100, c2 por 50, c1 por 200 y c3 por 70. c3 falta a propósito, para ver qué pasa con su pedido.'),
      ],
      [
        5,
        B('a new order', 'un pedido nuevo'),
        B('c3 is now called Caro, and buys for 30. The old order of c3 is not written again: you will see that it does not come out by itself.', 'c3 ahora se llama Caro, y compra por 30. El pedido viejo de c3 no se vuelve a escribir: vas a ver que no sale solo.'),
      ],
    ],
    'time-windows': [
      [
        3,
        B('t=1s, 12s, 4s, 30s, 2s', 't=1s, 12s, 4s, 30s, 2s'),
        B('Five orders in lab26 with key A. The time of each one is chosen and out of order on purpose, to see which one arrives in time and which one arrives too late.', 'Cinco pedidos en lab26 con clave A. La hora de cada uno está elegida, y desordenada a propósito, para ver cuál llega a tiempo y cuál llega demasiado tarde.'),
      ],
    ],
    'streams-internals': [
      [
        2,
        B('Six readings', 'Seis lecturas'),
        B('Six readings of three sensors in lab27, two on each partition. With something in all three, each task has work.', 'Seis lecturas de tres sensores en lab27, dos en cada partición. Con algo en las tres, cada tarea tiene trabajo.'),
      ],
    ],
    operations: [
      [
        2,
        B('three orders', 'tres pedidos'),
        B('Three orders in lab29: order-1 for 100, order-2 for 120 and order-1 for 140. The group is left at the beginning, so there is lag to look at.', 'Tres pedidos en lab29: order-1 por 100, order-2 por 120 y order-1 por 140. El grupo queda al principio, así que hay lag para mirar.'),
      ],
    ],
    'admin-console': [
      [
        2,
        B('six orders', 'seis pedidos'),
        B('Six orders in lab30, with the keys order-0, order-1 and order-2: two on each partition. The group kitchen is left behind on purpose, to compare what each tool says of it.', 'Seis pedidos en lab30, con las claves order-0, order-1 y order-2: dos en cada partición. El grupo kitchen queda atrasado a propósito, para comparar qué dice de él cada herramienta.'),
      ],
    ],
    testing: [
      [
        5,
        B('write three records', 'escribí tres mensajes'),
        B('Three orders in lab32: order-1 for 100, order-2 for 120 and order-1 for 140. They go through the same method that the test checked with a simulated producer.', 'Tres pedidos en lab32: order-1 por 100, order-2 por 120 y order-1 por 140. Pasan por el mismo método que el test comprobó con un productor simulado.'),
      ],
    ],
    capstone: [
      [
        2,
        B('six orders', 'seis pedidos'),
        B('Six orders in lab34, with the keys order-0, order-1 and order-2: two on each partition. Their event IDs go from E1 to E6: at the end there has to be one output for each one, no more and no less.', 'Seis pedidos en lab34, con las claves order-0, order-1 y order-2: dos en cada partición. Sus IDs de evento van de E1 a E6: al final tiene que haber una salida por cada uno, ni más ni menos.'),
      ],
    ],
  };
  for (const [slug, list] of Object.entries(seeds)) for (const [n, words, note] of list) lessons.find((l) => l.slug === slug).lab[n - 1].seed = { words, note };

  // The evidence on the disk of a broker for what a step says: [step, [service, file or folder], the
  // command that shows it, what to look at]. The suite evidence of test-labs.mjs runs every command.
  const evidence = {
    'event-log': [
      [
        2,
        ['kafka1', '/var/lib/kafka/data/lab2-0/00000000000000000000.log'],
        'docker compose exec kafka1 /opt/kafka/bin/kafka-dump-log.sh --print-data-log --files /var/lib/kafka/data/lab2-0/00000000000000000000.log',
        B('The records are in a file on the disk of each broker. kafka-dump-log.sh, a script of Kafka, reads it: look at the lines that start with | offset, one for each order. After reading the topic, run it again: the file is the same.', 'Los mensajes están en un archivo, en el disco de cada broker. kafka-dump-log.sh, un script de Kafka, lo lee: mirá las líneas que empiezan con | offset, una por cada pedido. Después de leer el tópico, corrélo otra vez: el archivo es el mismo.'),
      ],
    ],
    record: [
      [
        4,
        ['kafka1', '/var/lib/kafka/data/lab3-0/00000000000000000000.log'],
        'docker compose exec kafka1 /opt/kafka/bin/kafka-dump-log.sh --print-data-log --files /var/lib/kafka/data/lab3-0/00000000000000000000.log',
        B('eventId E1 is there twice, at offsets 0 and 3: two records on the disk, with the same key and the same content.', 'eventId E1 está dos veces, en los offsets 0 y 3: dos mensajes en el disco, con la misma clave y el mismo contenido.'),
      ],
    ],
    partitions: [
      [
        3,
        ['kafka1', '/var/lib/kafka/data/lab4-0'],
        'docker compose exec kafka1 sh -c "ls -d /var/lib/kafka/data/lab4-*"',
        B('One folder for each partition: lab4-0, lab4-1 and lab4-2. Each one has its own log file. The topic itself is only the name they share.', 'Una carpeta por cada partición: lab4-0, lab4-1 y lab4-2. Cada una tiene su propio archivo de log. El tópico es solo el nombre que comparten.'),
      ],
    ],
    'keys-order': [
      [
        4,
        ['kafka1', '/var/lib/kafka/data/lab5-1/00000000000000000000.log'],
        'docker compose exec kafka1 /opt/kafka/bin/kafka-dump-log.sh --print-data-log --files /var/lib/kafka/data/lab5-1/00000000000000000000.log,/var/lib/kafka/data/lab5-2/00000000000000000000.log',
        B('The command reads two files. In lab5-1 are the two order-1 of before; in lab5-2, the two new ones. Nobody moved the old ones.', 'El comando lee dos archivos. En lab5-1 están los dos order-1 de antes; en lab5-2, los dos nuevos. Nadie movió los viejos.'),
      ],
    ],
    producer: [
      [
        2,
        ['kafka1', '/var/lib/kafka/data/lab6-0/00000000000000000000.log'],
        'docker compose exec kafka1 sh -c "/opt/kafka/bin/kafka-dump-log.sh --files /var/lib/kafka/data/lab6-0/00000000000000000000.log | tail -n 1"',
        B('The line describes the last batch: count says how many records travel in it. With these settings they are few. compresscodec says how it was compressed.', 'La línea describe el último batch: count dice cuántos mensajes van adentro. Con esta configuración son pocos. compresscodec dice cómo se comprimió.'),
      ],
      [
        3,
        ['kafka1', '/var/lib/kafka/data/lab6-0/00000000000000000000.log'],
        'docker compose exec kafka1 sh -c "/opt/kafka/bin/kafka-dump-log.sh --files /var/lib/kafka/data/lab6-0/00000000000000000000.log | tail -n 1"',
        B('The same command as in the step before. Compare count: now each batch carries many more records.', 'El mismo comando del paso anterior. Compará count: ahora cada batch lleva muchos más mensajes.'),
      ],
    ],
    offsets: [
      [
        3,
        ['kafka1', '/var/lib/kafka/data/__consumer_offsets-19/00000000000000000000.log'],
        'docker compose exec kafka1 sh -c "/opt/kafka/bin/kafka-dump-log.sh --offsets-decoder --files /var/lib/kafka/data/__consumer_offsets-19/00000000000000000000.log | grep commitTimestamp"',
        B('The bookmark is a record too, in the internal topic __consumer_offsets. The key says whose it is, group bookmarks, topic lab9, partition 0; the value, offset 3, the next one to read. This group goes to partition 19 of the 50 of that topic, because of its name.', 'El señalador también es un mensaje, en el tópico interno __consumer_offsets. La clave dice de quién es, grupo bookmarks, tópico lab9, partición 0; el valor, offset 3, el próximo a leer. A este grupo le toca la partición 19 de las 50 de ese tópico, por su nombre.'),
      ],
    ],
    replication: [
      [
        2,
        ['kafka3', '/var/lib/kafka/data/lab12-0/00000000000000000000.log'],
        'docker compose exec kafka3 /opt/kafka/bin/kafka-dump-log.sh --print-data-log --files /var/lib/kafka/data/lab12-0/00000000000000000000.log',
        B('This is kafka3, not the leader, and it has the same three records with the same offsets. Change kafka3 for kafka2 in the command: they are there too.', 'Este es kafka3, no el líder, y tiene los mismos tres mensajes con los mismos offsets. Cambiá kafka3 por kafka2 en el comando: también están.'),
      ],
    ],
    durability: [
      [
        4,
        ['kafka1', '/var/lib/kafka/data/lab13-0/00000000000000000000.log'],
        'docker compose exec kafka1 /opt/kafka/bin/kafka-dump-log.sh --print-data-log --files /var/lib/kafka/data/lab13-0/00000000000000000000.log',
        B('The last offset is still 2. The refused records did not get to the disk, not even to that of the leader.', 'El último offset sigue siendo el 2. Los mensajes rechazados no llegaron al disco, ni siquiera al del líder.'),
      ],
    ],
    'errors-retries': [
      [
        4,
        ['kafka1', '/var/lib/kafka/data/lab14-numbers-0/00000000000000000000.log'],
        'docker compose exec kafka1 /opt/kafka/bin/kafka-dump-log.sh --print-data-log --files /var/lib/kafka/data/lab14-numbers-0/00000000000000000000.log',
        B('At offset 2 is still not-a-number. Skipping it moved the reader; the record did not move. The other three are numbers saved as bytes, so they cannot be read here as text.', 'En el offset 2 sigue estando not-a-number. Saltearlo movió al lector; el mensaje no se movió. Los otros tres son números guardados como bytes, así que acá no se leen como texto.'),
      ],
    ],
    retention: [
      [
        3,
        ['kafka1', '/var/lib/kafka/data/lab15-0'],
        'docker compose exec kafka1 ls /var/lib/kafka/data/lab15-0',
        B('Run it right away. There are two files that end in .log: two segments. The name of each one is its first offset: 0 for the closed one and 3 for the new one.', 'Corrélo enseguida. Hay dos archivos que terminan en .log: dos segments. El nombre de cada uno es su primer offset: 0 el cerrado y 3 el nuevo.'),
      ],
      [
        4,
        ['kafka1', '/var/lib/kafka/data/lab15-0'],
        'docker compose exec kafka1 ls /var/lib/kafka/data/lab15-0',
        B('The file whose name is all zeros is gone, with its three records inside: Kafka deleted it whole.', 'El archivo que se llama todo ceros ya no está, y se llevó sus tres mensajes: Kafka lo borró entero.'),
      ],
    ],
    compaction: [
      [
        4,
        ['kafka1', '/var/lib/kafka/data/lab16-0/00000000000000000000.log'],
        'docker compose exec kafka1 /opt/kafka/bin/kafka-dump-log.sh --print-data-log --files /var/lib/kafka/data/lab16-0/00000000000000000000.log',
        B('Once the cleaner has run, offsets 0 and 1 are gone from the closed segment. A=30 is still at offset 2, and at 3 is the tombstone of B, with valueSize -1: there is no value.', 'Cuando ya pasó la limpieza, en el segment cerrado no están los offsets 0 y 1. A=30 sigue en el offset 2, y en el 3 está el tombstone de B, con valueSize -1: no hay valor.'),
      ],
    ],
    delivery: [
      [
        4,
        ['kafka1', '/var/lib/kafka/data/lab17-effects-0/00000000000000000000.log'],
        'docker compose exec kafka1 /opt/kafka/bin/kafka-dump-log.sh --print-data-log --files /var/lib/kafka/data/lab17-effects-0/00000000000000000000.log',
        B('eventId E1 is at offsets 0 and 1: the effect of before the crash and the one of the restart. Nothing marks the second one as a repeat.', 'eventId E1 está en los offsets 0 y 1: el efecto de antes de la caída y el del reinicio. Nada marca al segundo como repetido.'),
      ],
    ],
    idempotence: [
      [
        2,
        ['kafka1', '/var/lib/kafka/data/lab18-0/00000000000000000000.log'],
        'docker compose exec kafka1 /opt/kafka/bin/kafka-dump-log.sh --print-data-log --files /var/lib/kafka/data/lab18-0/00000000000000000000.log',
        B('The two records have the same producerId, but sequence 0 and sequence 1. They are two sends, not one retry: that is why the leader stored both.', 'Los dos mensajes tienen el mismo producerId, pero sequence 0 y sequence 1. Son dos envíos, no un reintento: por eso el líder guardó los dos.'),
      ],
    ],
    transactions: [
      [
        2,
        ['kafka1', '/var/lib/kafka/data/lab19-0/00000000000000000000.log'],
        'docker compose exec kafka1 /opt/kafka/bin/kafka-dump-log.sh --print-data-log --files /var/lib/kafka/data/lab19-0/00000000000000000000.log',
        B('Offsets 1 and 3 say isControl: true, with endTxnMarker COMMIT and ABORT. They are the control records. A consumer never receives them, whatever its isolation.level. ABORTED is still there, at offset 2: what cancels it is the marker that follows.', 'Los offsets 1 y 3 dicen isControl: true, con endTxnMarker COMMIT y ABORT. Son los control records. Un consumidor nunca los recibe, tenga el isolation.level que tenga. ABORTED sigue ahí, en el offset 2: lo que lo anula es la marca que viene después.'),
      ],
      [
        4,
        ['kafka1', '/var/lib/kafka/data/__consumer_offsets-28/00000000000000000000.log'],
        'docker compose exec kafka1 sh -c "/opt/kafka/bin/kafka-dump-log.sh --offsets-decoder --files /var/lib/kafka/data/__consumer_offsets-28/00000000000000000000.log | grep -e commitTimestamp -e endTxnMarker"',
        B('Two lines: the bookmark of eos-19, with offset 7, and a COMMIT right after it. The bookmark was written inside the transaction, like the output. If you look at the file of lab19-output-0, it ends with a COMMIT too.', 'Dos líneas: el señalador de eos-19, con offset 7, y un COMMIT justo después. El señalador se escribió adentro de la transacción, igual que la salida. Si mirás el archivo de lab19-output-0, también termina con un COMMIT.'),
      ],
    ],
    schemas: [
      [
        4,
        ['kafka1', '/var/lib/kafka/data/lab20-0/00000000000000000000.log'],
        'docker compose exec kafka1 /opt/kafka/bin/kafka-dump-log.sh --print-data-log --files /var/lib/kafka/data/lab20-0/00000000000000000000.log',
        B('The payload is not-avro, as it was sent. The broker stored the bytes without looking at what they were.', 'El payload es not-avro, tal como se mandó. El broker guardó los bytes sin mirar qué eran.'),
      ],
    ],
    'cdc-outbox': [
      [
        5,
        ['kafka1', '/var/lib/kafka/data/lab23-0/00000000000000000000.log'],
        'docker compose exec kafka1 /opt/kafka/bin/kafka-dump-log.sh --print-data-log --files /var/lib/kafka/data/lab23-0/00000000000000000000.log',
        B('Two records with the same eventId, outbox-E42: the one of before the crash and the one of the retry. The ID is what lets the reader drop one.', 'Dos mensajes con el mismo eventId, outbox-E42: el de antes de la caída y el del reintento. El ID es lo que le permite al lector descartar uno.'),
      ],
    ],
    streams: [
      [
        3,
        ['kafka1', '/var/lib/kafka/data/course-count-24-order-counts-changelog-0'],
        'docker compose exec kafka1 sh -c "ls -d /var/lib/kafka/data/*24-*"',
        B('Besides lab24-0 and lab24-counts-0 there is a folder that nobody created by hand: course-count-24-order-counts-changelog-0. It is the changelog, the copy of the state in Kafka.', 'Además de lab24-0 y lab24-counts-0 hay una carpeta que nadie creó a mano: course-count-24-order-counts-changelog-0. Es el changelog, la copia del estado en Kafka.'),
      ],
    ],
    security: [
      [
        3,
        ['secure', '/var/lib/kafka/data/__cluster_metadata-0/00000000000000000000.log'],
        'docker compose exec secure sh -c "/opt/kafka/bin/kafka-dump-log.sh --cluster-metadata-decoder --files /var/lib/kafka/data/__cluster_metadata-0/00000000000000000000.log | grep ACCESS_CONTROL"',
        B('The permissions are records too, in the log of the metadata of the cluster. Each line is one: principal says who, resourceName says on what, and there is one for each operation allowed.', 'Los permisos también son mensajes, en el log de los metadatos del clúster. Cada línea es uno: principal dice quién, resourceName dice sobre qué, y hay uno por cada operación permitida.'),
      ],
    ],
    capstone: [
      [
        3,
        ['kafka1', '/var/lib/kafka/data/lab34-output-0/00000000000000000000.log'],
        'docker compose exec kafka1 /opt/kafka/bin/kafka-dump-log.sh --print-data-log --files /var/lib/kafka/data/lab34-output-0/00000000000000000000.log',
        B('The output of the aborted run is on the disk, and after it there is a control record with endTxnMarker ABORT. That is why read_committed says 0 records.', 'La salida de la corrida abortada está en el disco, y detrás hay un control record con endTxnMarker ABORT. Por eso read_committed dice 0 mensajes.'),
      ],
    ],
  };
  for (const [slug, list] of Object.entries(evidence)) for (const [n, [service, file], command, look] of list) lessons.find((l) => l.slug === slug).lab[n - 1].evidence = { service, file, command, look };

  // The questions of a step: each one with its answer, which stays closed until it is asked for, and
  // the lessons that explain it. [step, question, answer, lessons].
  const asks = {
    delivery: [
      [
        4,
        B('Three events went in. How many effects will there be?', 'Entraron tres eventos. ¿Cuántos efectos va a haber?'),
        B('Four. Before the crash the processor had already written the effect of E1, but it had not saved its bookmark. When it comes back it starts from the same place, so it does E1 again, and then E2 and E3. Nothing was lost, and one effect is there twice: that is at-least-once.', 'Cuatro. Antes de la caída el procesador ya había escrito el efecto de E1, pero no había guardado su señalador. Cuando vuelve arranca del mismo lugar, así que hace E1 otra vez, y después E2 y E3. No se perdió nada, y hay un efecto de más: eso es at-least-once.'),
        ['delivery', 'consumer-loop'],
      ],
    ],
    idempotence: [
      [
        4,
        B('The IDs already seen are in the memory of the program. What happens if it restarts?', 'Los IDs ya vistos están en la memoria del programa. ¿Qué pasa si se reinicia?'),
        B('It forgets them all. If a copy of E42 arrives after the restart, the program takes it for new and applies it again. That is why in production the IDs are kept in something that survives a restart, such as a table of the database.', 'Se los olvida todos. Si después del reinicio llega una copia de E42, el programa la toma por nueva y la aplica otra vez. Por eso en producción los IDs se guardan en algo que sobreviva al reinicio, como una tabla de la base.'),
        ['delivery'],
      ],
      [
        4,
        B('Why do the ID and the effect have to be saved in one single step?', '¿Por qué el ID y el efecto se tienen que guardar en un solo paso?'),
        B('Because the program can crash between the two. If the effect was saved and the ID was not, the event is applied twice. If the ID was saved and the effect was not, it is never applied. In one transaction of the database, either both are saved or neither is.', 'Porque el programa se puede caer entre los dos. Si se guardó el efecto y no el ID, el evento se aplica dos veces. Si se guardó el ID y no el efecto, no se aplica nunca. En una sola transacción de la base, o se guardan los dos o no se guarda ninguno.'),
        ['delivery', 'cdc-outbox'],
      ],
    ],
    transactions: [
      [
        3,
        B('One transaction committed and the other aborted. What will each reader print?', 'Una transacción se confirmó y la otra se abortó. ¿Qué va a imprimir cada lector?'),
        B('read_uncommitted prints both, because both are written in the log: aborting does not erase. read_committed prints only COMMITTED: the mark at the end of the other transaction tells it to skip it. Each mark takes an offset too, and that is why the numbers may jump.', 'read_uncommitted imprime los dos, porque los dos están escritos en el log: abortar no borra. read_committed imprime solo COMMITTED: la marca del final de la otra transacción le dice que la saltee. Cada marca ocupa también un offset, y por eso los números pueden saltar.'),
        ['transactions'],
      ],
    ],
    'cdc-outbox': [
      [
        5,
        B('The topic has two copies of the same event. How does a reader apply it only once?', 'El tópico tiene dos copias del mismo evento. ¿Cómo hace un lector para aplicarlo una sola vez?'),
        B('With the event ID. Before applying an event it looks for its ID among the ones already applied, and if it is there it skips it. It saves the ID together with the effect, in one transaction of its own database. A reader that does this is an idempotent consumer.', 'Con el ID del evento. Antes de aplicar un evento busca su ID entre los ya aplicados y, si está, lo saltea. Guarda el ID junto con el efecto, en una sola transacción de su propia base. Un lector que hace esto es un consumidor idempotente.'),
        ['idempotence'],
      ],
    ],
    capstone: [
      [
        6,
        B('Why is the order the key?', '¿Por qué la clave es el pedido?'),
        B('Because Kafka keeps the order only inside a partition, and the same key always goes to the same partition. With the order as the key, what happens to one order is read in the order in which it happened. Without a key, its payment could be read before it was placed.', 'Porque Kafka conserva el orden solo adentro de una partición, y la misma clave va siempre a la misma partición. Con el pedido como clave, lo que le pasa a un pedido se lee en el orden en que pasó. Sin clave, su pago se podría leer antes que el pedido.'),
        ['keys-order'],
      ],
      [
        6,
        B('Why three replicas?', '¿Por qué tres réplicas?'),
        B('To lose a broker and go on. With three copies, when one falls there are two left, and with two you can keep reading and also writing with min ISR 2. With only two copies, one failure would already stop the writes. In step 5 you stopped kafka1 and the results were still there.', 'Para perder un broker y seguir. Con tres copias, cuando cae una quedan dos, y con dos se puede seguir leyendo y también escribiendo con min ISR 2. Con solo dos copias, una falla ya frenaría las escrituras. En el paso 5 detuviste kafka1 y los resultados seguían ahí.'),
        ['replication'],
      ],
      [
        6,
        B('Why min ISR 2?', '¿Por qué min ISR 2?'),
        B('So that an acknowledged record is always on at least two brokers. With acks=all, if only one replica is up to date, the leader rejects the write: the producer gets an error, and not a confirmation that the next failure could erase. The cost is that sometimes you cannot write.', 'Para que un mensaje confirmado esté siempre en dos brokers por lo menos. Con acks=all, si queda una sola réplica al día, el líder rechaza la escritura: el productor recibe un error, y no una confirmación que la próxima falla podría borrar. El costo es que a veces no se puede escribir.'),
        ['durability'],
      ],
      [
        6,
        B('Why does the reader ask for read_committed?', '¿Por qué el lector pide read_committed?'),
        B('Because the run of step 3 was aborted, but its six outputs are still written in the log. A reader without read_committed would hand them to the kitchen as if they were good. The default is read_uncommitted, so each reader has to ask for it.', 'Porque la corrida del paso 3 se abortó, pero sus seis salidas siguen escritas en el log. Un lector sin read_committed se las daría a la cocina como si fueran buenas. El valor por defecto es read_uncommitted, así que cada lector lo tiene que pedir.'),
        ['transactions'],
      ],
      [
        6,
        B('The kitchen is outside Kafka. What happens if it takes too long to answer?', 'La cocina está fuera de Kafka. ¿Qué pasa si tarda demasiado en contestar?'),
        B('You do not know whether it printed the ticket: a timeout says that the answer did not arrive, not that the work was not done. If you do not try again, the order can be lost; if you do, it can be printed twice. The transaction of Kafka does not reach the kitchen, so it does not solve it. Steps 7 to 9 are this problem.', 'No sabés si imprimió el ticket: un timeout dice que no llegó la respuesta, no que el trabajo no se hizo. Si no volvés a intentar, el pedido se puede perder; si volvés, se puede imprimir dos veces. La transacción de Kafka no llega hasta la cocina, así que no lo resuelve. Los pasos 7 a 9 son este problema.'),
        ['delivery', 'idempotence'],
      ],
      [
        6,
        B('What would you put an alert on?', '¿Sobre qué pondrías una alerta?'),
        B('On two things that the commands of this step show. The lag of the group, if it keeps growing instead of going up and down: the processor stopped or cannot keep up. And the ISR: with fewer than three replicas there is less protection, and with fewer than two nobody can write. A single number says little; what matters is where it is going.', 'Sobre dos cosas que muestran los comandos de este paso. El lag del grupo, si crece sin parar en vez de subir y bajar: el procesador se detuvo o no da abasto. Y el ISR: con menos de tres réplicas hay menos protección, y con menos de dos no se puede escribir. Un número suelto dice poco; importa hacia dónde va.'),
        ['operations', 'durability'],
      ],
      [
        10,
        B('Do two tickets prove two charges?', '¿Dos tickets prueban dos cobros?'),
        B('No. The charge is another effect, with its own record: the sale may have been charged once and printed twice. Before giving money back, you look at the record of payments.', 'No. El cobro es otro efecto, con su propio registro: la venta se pudo cobrar una vez e imprimir dos. Antes de devolver plata se mira el registro de pagos.'),
        ['delivery'],
      ],
      [
        10,
        B('Would your fix avoid two tickets if the till sent the same sale twice, as two different events?', '¿Tu arreglo evitaría dos tickets si la caja mandara la misma venta dos veces, como dos eventos distintos?'),
        B('No. Two different event IDs are two events for the kitchen, and it cannot know that they are the same sale. That duplicate is fixed where the event is born: the till has to give the same ID to the same sale.', 'No. Dos IDs de evento distintos son dos eventos para la cocina, y no puede saber que son la misma venta. Ese duplicado se arregla donde nace el evento: la caja le tiene que dar el mismo ID a la misma venta.'),
        ['idempotence'],
      ],
      [
        10,
        B('What does the kitchen remember after it restarts?', '¿Qué recuerda la cocina después de reiniciarse?'),
        B('Nothing: in this lab its tickets live in memory. A real service keeps the event ID and its effect together, in one transaction of its own database, and that way it also recognizes what it did before it restarted.', 'Nada: en este laboratorio sus tickets viven en memoria. Un servicio real guarda el ID del evento y su efecto juntos, en una transacción de su propia base, y así reconoce también lo que hizo antes de reiniciarse.'),
        ['cdc-outbox'],
      ],
    ],
  };
  for (const [slug, list] of Object.entries(asks))
    for (const [n, question, answer, see] of list) {
      const s = lessons.find((l) => l.slug === slug).lab[n - 1];
      (s.asks ??= []).push({ question, answer, see });
    }

  // The file of the kit that a step shows, from assets/code.js: [lesson, step, its key].
  for (const [slug, n, key] of [['connect', 2, 'file:source.properties']]) lessons.find((l) => l.slug === slug).lab[n - 1].shows = key;

  // Kafka Streams is another subject: how to program an application. The lesson before it says so, and
  // the ones of its unit lead to the page that introduces it, what-kafka-streams-is.html.
  const bySlug = (slug) => lessons.find((l) => l.slug === slug);
  for (const slug of ['streams', 'streams-state', 'time-windows', 'streams-internals']) bySlug(slug).primer = true;
  bySlug('cdc-outbox').bridge = B(
    'Here the subject changes. Up to now the course was about Kafka itself; the next four lessons are about Kafka Streams, a library to program applications that process events. Before you go on, read',
    'Acá cambia el tema. Hasta ahora el curso trató de Kafka en sí; las próximas cuatro lecciones tratan de Kafka Streams, una biblioteca para programar aplicaciones que procesan eventos. Antes de seguir, leé',
  );

  // version is the course; kit is the lab kit, and it rises only when something under labs/ changes.
  return { version: '2.46.0', kit: '3.6.0', kafka: '4.4.0', date: '2026-12-21', units, lessons, faq, five: FIVE, B };
})();

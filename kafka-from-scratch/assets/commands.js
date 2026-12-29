/* What each part of a lab command does, and a drawing of what the command connects: your terminal,
   Docker Compose, the container that runs it and the cluster. explain(line) reads one line of a
   lab step. The texts follow compose.yaml, the lab client in labs/src/main/java/course/ and the
   references of Docker Compose, curl and the Kafka scripts; the drawings use assets/figures.js. */
window.KAFKA_COMMANDS = (() => {
  const B = (en, es) => ({ en, es });
  const F = window.KAFKA_FIGURES;

  // Words split as a shell would, keeping quoted text together.
  const words = (line) => line.match(/"[^"]*"|'[^']*'|\S+/g) || [];
  const unquote = (w) => w.replace(/^["']|["']$/g, '');

  // ------------------------------------------------------------------ Docker and Compose

  const COMPOSE = B(
    'Docker Compose. It reads compose.yaml, in this folder, and acts on the services it declares, all in one project, kafka-from-scratch, with its own network and volumes.',
    'Docker Compose. Lee compose.yaml, en esta carpeta, y actúa sobre los servicios que declara, todos en un proyecto, kafka-from-scratch, con su propia red y sus volúmenes.',
  );
  const VERBS = {
    run: B('Starts a new container of the service to run one command; the container ends when the command ends. It does not publish the ports of the service.', 'Arranca un contenedor nuevo del servicio para ejecutar un comando; el contenedor termina cuando termina el comando. No publica los puertos del servicio.'),
    exec: B('Runs a command inside the container of the service that is already running, without starting another one.', 'Ejecuta un comando adentro del contenedor del servicio que ya está corriendo, sin arrancar otro.'),
    up: B('Creates and starts the containers of the services named, or, with none named, of the services outside a profile: the three brokers. A container that is running and did not change stays as it is; one whose configuration or image changed is created again, with its volumes.', 'Crea y arranca los contenedores de los servicios que se nombran o, si no se nombra ninguno, de los servicios que no están en un perfil: los tres brokers. Un contenedor que está corriendo y no cambió queda como está; uno cuya configuración o imagen cambió se vuelve a crear, con sus volúmenes.'),
    stop: B('Stops the containers without removing them: their volumes keep the data, and up starts them again. With no service named, it stops the brokers; the viewer, in a profile of its own, keeps running.', 'Detiene los contenedores sin borrarlos: sus volúmenes conservan los datos, y up los vuelve a arrancar. Si no se nombra ningún servicio, detiene los brokers; el visor, que está en un perfil propio, sigue corriendo.'),
    restart: B('Restarts the containers of the service.', 'Reinicia los contenedores del servicio.'),
    logs: B('Shows what the containers of the service wrote to their output.', 'Muestra lo que los contenedores del servicio escribieron en su salida.'),
    build: B('Builds the image of the service from its Dockerfile.', 'Construye la imagen del servicio con su Dockerfile.'),
    rm: B('Removes the containers of the service.', 'Borra los contenedores del servicio.'),
    down: B('Stops and removes the containers of the project and its network. The volumes, with the data of the brokers, stay unless --volumes is given.', 'Detiene y borra los contenedores del proyecto y su red. Los volúmenes, con los datos de los brokers, quedan salvo que se agregue --volumes.'),
    version: B('Prints the version of Docker Compose.', 'Imprime la versión de Docker Compose.'),
  };
  const SERVICES = {
    lab: B('The service lab: a container of the image kafka-course-lab, the Java client of the course, which finds the brokers at kafka1:9092, kafka2:9092 and kafka3:9092.', 'El servicio lab: un contenedor de la imagen kafka-course-lab, el cliente Java del curso, que encuentra a los brokers en kafka1:9092, kafka2:9092 y kafka3:9092.'),
    kafka1: B('kafka1, one of the three Kafka nodes, broker and controller, with its data in the volume kafka1-data.', 'kafka1, uno de los tres nodos de Kafka, broker y controlador, con sus datos en el volumen kafka1-data.'),
    kafka2: B('kafka2, one of the three Kafka nodes, with its data in the volume kafka2-data.', 'kafka2, uno de los tres nodos de Kafka, con sus datos en el volumen kafka2-data.'),
    kafka3: B('kafka3, one of the three Kafka nodes, with its data in the volume kafka3-data.', 'kafka3, uno de los tres nodos de Kafka, con sus datos en el volumen kafka3-data.'),
    tests: B('The service tests: Maven running the unit tests of the lab client, in a container with no network at all: it cannot reach the cluster.', 'El servicio tests: Maven corriendo los tests unitarios del cliente del laboratorio, en un contenedor sin ninguna red: no puede llegar al clúster.'),
    http: B('The service http: curl in a container on the network of the project, so it reaches spring:8080 and workers:8083 by name. The request files are mounted at /requests and /connect.', 'El servicio http: curl en un contenedor de la red del proyecto, así que llega a spring:8080 y a workers:8083 por nombre. Los archivos de pedido están montados en /requests y /connect.'),
    visor: B('The service visor: the lab image running the live viewer, published at http://localhost:18090. It only reads the cluster.', 'El servicio visor: la imagen del laboratorio corriendo el visor en vivo, publicado en http://localhost:18090. Solo lee el clúster.'),
    kafbat: B('The service kafbat: Kafbat UI, a team console in read-only mode, published at http://localhost:18081.', 'El servicio kafbat: Kafbat UI, una consola de equipo en modo de solo lectura, publicada en http://localhost:18081.'),
    spring: B('The service spring: the Spring Boot app of the course, at http://localhost:18080 from your computer and at spring:8080 inside the network.', 'El servicio spring: la app Spring Boot del curso, en http://localhost:18080 desde tu computadora y en spring:8080 adentro de la red.'),
    connect: B('The service connect: a Connect worker in standalone mode, with a connector that reads a file.', 'El servicio connect: un Connect worker en modo standalone, con un connector que lee un archivo.'),
    workers: B('The service workers: a Connect worker in distributed mode, managed through its REST API at workers:8083.', 'El servicio workers: un Connect worker en modo distribuido, que se maneja con su API REST en workers:8083.'),
    postgres: B('The service postgres: the PostgreSQL database of the outbox.', 'El servicio postgres: la base PostgreSQL del outbox.'),
    secure: B('The service secure: a separate one-node broker with SASL/PLAIN and ACLs, apart from the cluster of the course.', 'El servicio secure: un broker aparte, de un solo nodo, con SASL/PLAIN y ACL, separado del clúster del curso.'),
    kitchen: B('The service kitchen: a small HTTP service outside Kafka, at kitchen:8080 inside the network, with no port published. It runs case/KitchenApi.java straight from the source, compiling it each time it starts, and keeps its tickets in memory.', 'El servicio kitchen: un servicio HTTP chico fuera de Kafka, en kitchen:8080 adentro de la red, sin ningún puerto publicado. Corre case/KitchenApi.java directo desde el fuente, que compila cada vez que arranca, y guarda sus tickets en memoria.'),
    worker: B('The service worker: the lab image running watch 33 workers, one consumer of the group workers per instance. It is not a Connect worker.', 'El servicio worker: la imagen del laboratorio corriendo watch 33 workers, un consumidor del grupo workers por instancia. No es un Connect worker.'),
  };
  const PROFILES = {
    spring: 'spring', connect: 'connect', database: 'postgres', deploy: 'worker', security: 'secure', case: 'kitchen',
  };
  const flag = {
    '--rm': B('Removes the container when the command ends, so no stopped container is left behind.', 'Borra el contenedor cuando termina el comando, así no queda ningún contenedor detenido.'),
    '-d@run': B('Runs the container in the background and prints its ID: the terminal stays free.', 'Corre el contenedor en segundo plano e imprime su ID: la terminal queda libre.'),
    '-d@up': B('Detached: starts the containers in the background and gives the terminal back.', 'En segundo plano: arranca los contenedores y te devuelve la terminal.'),
    '--wait': B('Waits until the services are running or, when they have a health check, healthy. The brokers pass theirs when kafka-topics.sh gets an answer.', 'Espera a que los servicios estén corriendo o, si tienen un health check, saludables. Los brokers pasan el suyo cuando kafka-topics.sh recibe una respuesta.'),
    '--force-recreate': B('Creates the container again even if its configuration did not change: the new one reads the file as it is now and starts with nothing in memory.', 'Vuelve a crear el contenedor aunque su configuración no haya cambiado: el nuevo lee el archivo como está ahora y arranca sin nada en memoria.'),
    '--build': B('Builds the image again before starting, so a change in its source is included.', 'Vuelve a construir la imagen antes de arrancar, así entra cualquier cambio en su código.'),
    '-T': B('Allocates no terminal (TTY) inside the container: the command reads the text that comes through the pipe.', 'No asigna una terminal (TTY) adentro del contenedor: el comando lee el texto que llega por el pipe.'),
    '--volumes': B('Also removes the named volumes of the project: the data of the three brokers and of the optional services. The next up starts an empty cluster.', 'Borra también los volúmenes con nombre del proyecto: los datos de los tres brokers y de los servicios opcionales. El próximo up arranca un clúster vacío.'),
    '--remove-orphans': B('Also removes containers of the project whose service is no longer in compose.yaml, such as those of an earlier kit.', 'Borra también los contenedores del proyecto cuyo servicio ya no está en compose.yaml, como los de un kit anterior.'),
    '-sf': B('-s stops the containers first if they are running; -f removes them without asking.', '-s detiene primero los contenedores si están corriendo; -f los borra sin preguntar.'),
  };

  // ------------------------------------------------------------------ the lab client

  const COMPANIONS = { 14: ', lab14-numbers and lab14-dlq', 17: ' and lab17-effects', 19: ' and lab19-output', 22: ' and lab22-dlq', 24: ', lab24-counts and lab24-paid', 25: ', lab25-customers, lab25-enriched and lab25-totals', 26: ', lab26-windows and lab26-other-grace', 27: ', lab27-sums and lab27-dlq', 34: ' and lab34-output' };
  const number = (n) => B(`The number of this lesson: the command works on lab${n}${COMPANIONS[n] || ''}.`, `El número de esta lección: el comando trabaja sobre lab${n}${(COMPANIONS[n] || '').replace(' and ', ' y ').replace(', and ', ' y ')}.`);
  const EXPLICIT = [4, 8, 11, 30, 34];
  const group = (g) => B(`The consumer group ${g}: its bookmarks, the committed offsets, are saved in Kafka.`, `El consumer group ${g}: sus señaladores, los committed offsets, se guardan en Kafka.`);
  const ISOLATION = {
    read_committed: B('read_committed: it reads only records of committed transactions.', 'read_committed: lee solo mensajes de transacciones confirmadas.'),
    read_uncommitted: B('read_uncommitted: the default; it also reads records of open or aborted transactions.', 'read_uncommitted: el valor por defecto; lee también mensajes de transacciones abiertas o abortadas.'),
  };
  // Each command of the client: what it does, and what each argument after it means.
  const LAB = {
    help: () => [B('help: lists the commands of the client. It does not connect to Kafka.', 'help: lista los comandos del cliente. No se conecta a Kafka.')],
    cluster: () => [B('cluster: asks the brokers for the ID of the cluster and the list of its brokers, with Admin.describeCluster().', 'cluster: les pide a los brokers el ID del clúster y la lista de sus brokers, con Admin.describeCluster().')],
    prepare: ([n]) => [
      Number(n) === 31
        ? B('prepare: deletes lab31 and the group cli-readers if they exist, and creates nothing: this lesson creates its topic with kafka-topics.sh.', 'prepare: borra lab31 y el grupo cli-readers si existen, y no crea nada: esta lección crea su tópico con kafka-topics.sh.')
        : B('prepare: deletes and creates again the topics of the lesson, with the configuration the lesson needs, and deletes the idle groups the lesson uses. It refuses while one of those groups has members.', 'prepare: borra y vuelve a crear los tópicos de la lección, con la configuración que la lección necesita, y borra los grupos inactivos que la lección usa. Se niega mientras alguno de esos grupos tenga miembros.'),
      number(n),
    ],
    seed: ([n]) => [
      EXPLICIT.includes(Number(n))
        ? B('seed: writes six fictional café orders, two to each partition, choosing the partition of each one, and prints an ACK line per record with its partition and offset.', 'seed: escribe seis pedidos ficticios del café, dos en cada partición, eligiendo la partición de cada uno, e imprime una línea ACK por mensaje con su partición y su offset.')
        : B('seed: writes three fictional café orders with the keys order-1, order-2 and order-1, lets the partitioner place them by key, and prints an ACK line per record with its partition and offset.', 'seed: escribe tres pedidos ficticios del café con las claves order-1, order-2 y order-1, deja que el partitioner los ubique por clave, e imprime una línea ACK por mensaje con su partición y su offset.'),
      number(n),
    ],
    read: ([n, iso]) => [B('read: reads the topic from the first retained offset up to the end it saw when it started, taking every partition itself, and prints each record; it joins no group, so it saves no bookmark.', 'read: lee el tópico desde el primer offset retenido hasta el final que vio al empezar, tomando todas las particiones, e imprime cada mensaje; no entra en ningún grupo, así que no guarda ningún señalador.'), number(n), ...(iso ? [ISOLATION[iso]] : [])],
    'read-topic': ([name, iso]) => [B('read-topic: the same as read, for a topic named in full.', 'read-topic: lo mismo que read, para un tópico nombrado completo.'), B(`${name}: the topic to read, one of this lesson.`, `${name}: el tópico que se lee, uno de esta lección.`), ...(iso ? [ISOLATION[iso]] : [])],
    describe: ([n]) => [B('describe: prints each partition with its leader, its replicas and its in-sync replicas (ISR), and four settings of the topic: min.insync.replicas, cleanup.policy, retention.ms and segment.ms.', 'describe: imprime cada partición con su líder, sus réplicas y sus réplicas in-sync (ISR), y cuatro configuraciones del tópico: min.insync.replicas, cleanup.policy, retention.ms y segment.ms.'), number(n)],
    put: ([n, k, v]) => [B('put: writes one record with the key and the value that follow.', 'put: escribe un mensaje con la clave y el valor que siguen.'), number(n), B(`${k}: the key of the record.`, `${k}: la clave del mensaje.`), B(`${v}: its value.`, `${v}: su valor.`)],
    'send-modes': ([n]) => [B('send-modes: sends with the three ways of using send(): without waiting, waiting with get(), and with a callback. Each line names the thread that learned the result.', 'send-modes: envía con las tres formas de usar send(): sin esperar, esperando con get() y con un callback. Cada línea nombra el hilo que se enteró del resultado.'), number(n)],
    offsets: ([n]) => [B('offsets: prints, for each partition, its first retained offset (beginning) and its end offset (end).', 'offsets: imprime, para cada partición, su primer offset retenido (beginning) y su log end offset (end).'), number(n)],
    expand: ([n, c]) => [B('expand: raises the number of partitions of the topic. A topic can only gain partitions.', 'expand: sube la cantidad de particiones del tópico. Un tópico solo puede ganar particiones.'), number(n), B(`${c}: the new number of partitions.`, `${c}: la nueva cantidad de particiones.`)],
    consume: ([n, g]) => [B('consume: reads as a member of the group, processes what the group has not seen yet and commits the next positions.', 'consume: lee como miembro del grupo, procesa lo que el grupo todavía no vio y confirma las posiciones siguientes.'), number(n), group(g)],
    seek: ([n, o]) => [B('seek: reads partition 0 from the offset that follows, with assign() and seek(). It joins no group, so no bookmark moves.', 'seek: lee la partición 0 desde el offset que sigue, con assign() y seek(). No entra en ningún grupo, así que ningún señalador se mueve.'), number(n), B(`${o}: the offset to start from.`, `${o}: el offset desde el que empieza.`)],
    watch: ([n, g]) => [B('watch: stays as a member of the group and prints its assignments and its records until you press Ctrl+C.', 'watch: queda como miembro del grupo e imprime sus asignaciones y sus mensajes hasta que apretás Ctrl+C.'), number(n), group(g)],
    reset: ([n, g]) => [B('reset: moves the bookmarks of the idle group back to the beginning of each partition.', 'reset: lleva los señaladores del grupo inactivo al principio de cada partición.'), number(n), group(g)],
    lag: ([n, g]) => [B('lag: prints, for each partition, the position the group committed, the end offset and the difference between them, the lag.', 'lag: imprime, para cada partición, la posición que confirmó el grupo, el log end offset y la diferencia entre los dos, el lag.'), number(n), group(g)],
    'describe-group': ([g]) => [B('describe-group: prints the state of the group, its members and the partitions of each one.', 'describe-group: imprime el estado del grupo, sus miembros y las particiones de cada uno.'), group(g)],
    benchmark: ([n, l, s]) => [B('benchmark: writes 2,000 records with the linger.ms and the batch.size that follow, and prints the batching metrics of the producer.', 'benchmark: escribe 2000 mensajes con el linger.ms y el batch.size que siguen, e imprime las métricas de batches del productor.'), number(n), B(`${l}: linger.ms, the milliseconds the producer may wait to fill a batch.`, `${l}: linger.ms, los milisegundos que el productor puede esperar para llenar un batch.`), B(`${s}: batch.size, the most bytes of one batch for one partition.`, `${s}: batch.size, la mayor cantidad de bytes de un batch para una partición.`)],
    'compact-seed': ([n]) => [B('compact-seed: writes a table that changes: A=10, B=20, A=30, and a tombstone for B, a record with a null value.', 'compact-seed: escribe una tabla que cambia: A=10, B=20, A=30, y un tombstone para B, un mensaje con valor null.'), number(n)],
    table: ([n]) => [B('table: rebuilds the table from the log: the latest value of each key, without the keys that a tombstone removed.', 'table: reconstruye la tabla desde el log: el último valor de cada clave, sin las claves que borró un tombstone.'), number(n)],
    delivery: ([m]) => [m === 'crash'
      ? B('delivery crash: writes an effect to lab17-effects for the first input record and exits on purpose before it commits any input offset.', 'delivery crash: escribe un efecto en lab17-effects para el primer mensaje de entrada y termina a propósito antes de confirmar ningún offset de entrada.')
      : B('delivery resume: processes the input again from the last committed offsets, writing one effect per record, and commits.', 'delivery resume: vuelve a procesar la entrada desde los últimos committed offsets, escribiendo un efecto por mensaje, y confirma.')],
    duplicate: ([n]) => [B('duplicate: two separate sends of the same key and value: two records.', 'duplicate: dos envíos separados de la misma clave y el mismo valor: dos mensajes.'), number(n)],
    dedup: ([n]) => [B('dedup: reads the topic and applies each event ID once, keeping the IDs seen in memory: a copy already applied prints SKIP.', 'dedup: lee el tópico y aplica cada ID de evento una sola vez, guardando en memoria los ID vistos: una copia ya aplicada imprime SKIP.'), number(n)],
    transactions: ([n]) => [B('transactions: one transaction that commits and one that is written to the log and then aborted.', 'transactions: una transacción que se confirma y otra que se escribe en el log y después se aborta.'), number(n)],
    eos: ([n, a]) => [B('eos: read-process-write in a transaction: the output records and the next input offsets commit together.', 'eos: leer, procesar y escribir en una transacción: los mensajes de salida y los offsets de entrada siguientes se confirman juntos.'), number(n), ...(a === 'abort' ? [B('abort: aborts that transaction instead: outputs and offsets are discarded together.', 'abort: en cambio aborta esa transacción: salidas y offsets se descartan juntos.')] : [])],
    verify: ([n]) => [B('verify: checks the result of the capstone: six inputs, one committed output per input, and no lag left for the group.', 'verify: comprueba el resultado del cierre: seis entradas, una salida confirmada por entrada y ningún lag pendiente para el grupo.'), number(n)],
    tickets: ([m]) => [({
      crash: B('tickets crash: a consumer of the group tickets-34 reads the committed events of lab34-output, asks the kitchen for the ticket of the first one and exits on purpose before it commits its position.', 'tickets crash: un consumidor del grupo tickets-34 lee los eventos confirmados de lab34-output, le pide a la cocina el ticket del primero y termina a propósito antes de confirmar su posición.'),
      resume: B('tickets resume: the same group reads again from its last committed position, asks for one ticket per event, and commits at the end.', 'tickets resume: el mismo grupo vuelve a leer desde su última posición confirmada, pide un ticket por evento y confirma al final.'),
      list: B('tickets list: prints the tickets of the kitchen, one per line, and the events that have more than one. It does not connect to Kafka.', 'tickets list: imprime los tickets de la cocina, uno por línea, y los eventos que tienen más de uno. No se conecta a Kafka.'),
      verify: B('tickets verify: empties the kitchen, returns the group tickets-34 to the beginning, repeats the crash and the restart, and checks the tickets from outside. It prints PASS, or FAIL with what it saw.', 'tickets verify: vacía la cocina, lleva el grupo tickets-34 al principio, repite la caída y el reinicio, y comprueba los tickets desde afuera. Imprime PASS, o FAIL con lo que vio.'),
    })[m]],
    schema: ([m]) => [B(`schema ${m}: checks a reader schema against a writer schema with Avro’s own compatibility checker; no registry server is involved.`, `schema ${m}: compara un schema de lectura con uno de escritura con el verificador de compatibilidad de Avro; no participa ningún servidor de registro.`)],
    'connect-status': () => [B('connect-status: asks the REST API of the standalone Connect worker for the state of its connector and its task.', 'connect-status: le pregunta a la API REST del Connect worker standalone el estado de su connector y de su tarea.')],
    outbox: ([m]) => [({
      create: B('outbox create: writes the order row and its outbox row in one database transaction.', 'outbox create: escribe la fila del pedido y su fila de outbox en una sola transacción de la base.'),
      crash: B('outbox crash: publishes the pending rows to lab23 and fails on purpose before marking them as sent.', 'outbox crash: publica las filas pendientes en lab23 y falla a propósito antes de marcarlas como enviadas.'),
      relay: B('outbox relay: publishes the pending rows to lab23 and marks them as sent.', 'outbox relay: publica las filas pendientes en lab23 y las marca como enviadas.'),
    })[m]],
    streams: ([n]) => [B('streams: runs a Kafka Streams topology inside the container, a count per key written to lab24-counts, until you press Ctrl+C.', 'streams: corre una topología de Kafka Streams adentro del contenedor, una cuenta por clave que escribe en lab24-counts, hasta que apretás Ctrl+C.'), number(n)],
    paid: ([n]) => [B('paid: runs the topology that lets only the paid orders go on, with filter(), and keeps their amount, with mapValues(), until you press Ctrl+C. It writes to lab24-paid.', 'paid: corre la topología que deja pasar solo los pedidos pagados, con filter(), y se queda con su monto, con mapValues(), hasta que apretás Ctrl+C. Escribe en lab24-paid.'), number(n)],
    windows: ([n, grace]) => [
      grace
        ? B('windows: counts the orders of each key in windows of 10 seconds, until you press Ctrl+C. With a grace period other than 5, it is another group and writes to lab26-other-grace.', 'windows: cuenta los pedidos de cada clave en ventanas de 10 segundos, hasta que apretás Ctrl+C. Con un grace period distinto de 5 es otro grupo, y escribe en lab26-other-grace.')
        : B('windows: counts the orders of each key in windows of 10 seconds, with a grace period of 5, until you press Ctrl+C. It writes to lab26-windows.', 'windows: cuenta los pedidos de cada clave en ventanas de 10 segundos, con un grace period de 5, hasta que apretás Ctrl+C. Escribe en lab26-windows.'),
      number(n),
      ...(grace ? [B(`${grace}: the grace period, in seconds. You can try any other.`, `${grace}: el grace period, en segundos. Podés probar cualquier otro.`)] : []),
    ],
    'window-seed': ([n]) => [B('window-seed: writes five orders with chosen timestamps, at 1, 12, 4, 30 and 2 seconds, to one partition, and says which window each one falls in.', 'window-seed: escribe cinco pedidos con timestamps elegidos, a los 1, 12, 4, 30 y 2 segundos, en una partición, y dice en qué ventana cae cada uno.'), number(n)],
    'join-seed': ([n, more]) => [B('join-seed: writes two customers to lab25-customers and four orders to lab25; the last order names a customer that does not exist yet.', 'join-seed: escribe dos clientes en lab25-customers y cuatro pedidos en lab25; el último pedido nombra a un cliente que todavía no existe.'), number(n), ...(more ? [B('more: gives that customer a name and, three seconds later, sends a new order of it.', 'more: le pone nombre a ese cliente y, tres segundos después, envía un pedido nuevo suyo.')] : [])],
    joins: ([n]) => [B('joins: runs the topology that joins each order with the name of its customer from a GlobalKTable and adds up the amounts of each customer, until you press Ctrl+C.', 'joins: corre la topología que une cada pedido con el nombre de su cliente desde una GlobalKTable y suma los montos de cada cliente, hasta que apretás Ctrl+C.'), number(n)],
    'task-seed': ([n]) => [B('task-seed: writes six records with Long values, two to each partition.', 'task-seed: escribe seis mensajes con valores Long, dos en cada partición.'), number(n)],
    tasks: ([n, t]) => [B('tasks: runs a sum per key over the three partitions, three tasks shared by the stream threads of this instance, until you press Ctrl+C.', 'tasks: corre una suma por clave sobre las tres particiones, tres tareas repartidas entre los hilos de esta instancia, hasta que apretás Ctrl+C.'), number(n), B(`${t}: the number of stream threads of this instance.`, `${t}: la cantidad de hilos de esta instancia.`)],
    dlq: ([n]) => [B('dlq: reads the dead letter topic of the lesson and prints each record that was skipped, with what its headers say about the failure.', 'dlq: lee el dead letter topic de la lección e imprime cada mensaje salteado, con lo que sus headers dicen de la falla.'), number(n)],
    'send-errors': ([n]) => [B('send-errors: three sends that fail on purpose, to a topic that does not exist and with records too large for the client and for the broker, and one that works.', 'send-errors: tres envíos que fallan a propósito, a un tópico que no existe y con mensajes demasiado grandes para el cliente y para el broker, y uno que funciona.'), number(n)],
    'poison-seed': ([n]) => [B('poison-seed: writes three Integers to lab14-numbers and, third in the log, a text that is not an Integer.', 'poison-seed: escribe tres Integer en lab14-numbers y, tercero en el log, un texto que no es un Integer.'), number(n)],
    poison: ([n]) => [B('poison: reads Integers from lab14-numbers; at the record it cannot read it shows the failure, copies its bytes to lab14-dlq and seeks past it.', 'poison: lee Integer de lab14-numbers; en el mensaje que no puede leer muestra la falla, copia sus bytes a lab14-dlq y salta más allá con seek.'), number(n)],
    acl: ([m, who]) => [
      B('acl: works on the topic lab28-secured of the separate broker secure, which asks for an identity and checks its permissions.', 'acl: trabaja sobre el tópico lab28-secured del broker aparte secure, que pide una identidad y revisa sus permisos.'),
      ({
        setup: B('setup: the administrator creates the topic and gives WRITE to cashier and READ to kitchen.', 'setup: el administrador crea el tópico y le da WRITE a cashier y READ a kitchen.'),
        write: B('write: writes one order.', 'write: escribe un pedido.'),
        read: B('read: reads the topic as a member of its consumer group, up to the end.', 'read: lee el tópico como miembro de su consumer group, hasta el final.'),
      })[m],
      ...(who
        ? [
            ({
              cashier: B('cashier: the identity it connects with. It may write, not read.', 'cashier: la identidad con la que se conecta. Puede escribir, no leer.'),
              kitchen: B('kitchen: the identity it connects with. It may read, not write.', 'kitchen: la identidad con la que se conecta. Puede leer, no escribir.'),
            })[who],
          ]
        : []),
    ],
  };

  // ------------------------------------------------------------------ Kafka scripts and curl

  const SCRIPTS = {
    'kafka-topics.sh': B('kafka-topics.sh, the script of Kafka that creates, describes, lists and deletes topics. It comes inside the broker image.', 'kafka-topics.sh, el script de Kafka que crea, describe, lista y borra tópicos. Viene adentro de la imagen del broker.'),
    'kafka-console-producer.sh': B('kafka-console-producer.sh, the script that writes one record for each line it reads.', 'kafka-console-producer.sh, el script que escribe un mensaje por cada línea que lee.'),
    'kafka-console-consumer.sh': B('kafka-console-consumer.sh, the script that reads records and prints them.', 'kafka-console-consumer.sh, el script que lee mensajes y los imprime.'),
    'kafka-consumer-groups.sh': B('kafka-consumer-groups.sh, the script that lists, describes, resets and deletes consumer groups.', 'kafka-consumer-groups.sh, el script que lista, describe, reinicia y borra consumer groups.'),
    'kafka-configs.sh': B('kafka-configs.sh, the script that reads and changes the configuration of a topic, a broker or a client.', 'kafka-configs.sh, el script que lee y cambia la configuración de un tópico, un broker o un cliente.'),
  };
  const OPTIONS = {
    '--bootstrap-server': (v) => B(`${v}: the address where the script finds the cluster, kafka1 on the network of the project.`, `${v}: la dirección donde el script encuentra el clúster, kafka1 en la red del proyecto.`),
    '--create': () => B('Creates the topic.', 'Crea el tópico.'),
    '--if-not-exists': () => B('Does nothing, without an error, if the topic already exists.', 'No hace nada, sin error, si el tópico ya existe.'),
    '--topic': (v) => B(`The topic: ${v}.`, `El tópico: ${v}.`),
    '--partitions': (v) => B(`${v} partitions.`, `${v} particiones.`),
    '--replication-factor': (v) => B(`${v} copies of each partition, on different brokers.`, `${v} copias de cada partición, en brokers distintos.`),
    '--describe': () => B('Describes it.', 'Lo describe.'),
    '--delete': () => B('Deletes it.', 'Lo borra.'),
    '--list': () => B('Lists them.', 'Los lista.'),
    '--group': (v) => B(`The consumer group ${v}.`, `El consumer group ${v}.`),
    '--from-beginning': () => B('Starts at the first retained offset when the group has no bookmark yet.', 'Empieza en el primer offset retenido cuando el grupo todavía no tiene señalador.'),
    '--max-messages': (v) => B(`Stops after ${v} records.`, `Termina después de ${v} mensajes.`),
    '--formatter-property': (v) => B(`${v}: also prints the key of each record.`, `${v}: imprime también la clave de cada mensaje.`),
    '--reader-property': (v) => (v.startsWith('parse.key') ? B(`${v}: each line carries a key.`, `${v}: cada línea trae una clave.`) : B(`${v} makes the colon separate the key from the value.`, `${v} hace que los dos puntos separen la clave del valor.`)),
    '--reset-offsets': () => B('Moves the bookmarks of the group, which must have no members.', 'Mueve los señaladores del grupo, que no tiene que tener miembros.'),
    '--to-earliest': () => B('To the first retained offset of each partition.', 'Al primer offset retenido de cada partición.'),
    '--execute': () => B('Applies the change; without it, the script only shows what it would do.', 'Aplica el cambio; sin esto, el script solo muestra lo que haría.'),
    '--entity-type': (v) => B(`The kind of thing to configure: ${v}.`, `El tipo de cosa que se configura: ${v}.`),
    '--entity-name': (v) => B(`Its name: ${v}.`, `Su nombre: ${v}.`),
    '--alter': () => B('Changes the configuration.', 'Cambia la configuración.'),
    '--add-config': (v) => B(`Sets ${v} on this topic only.`, `Define ${v} solo en este tópico.`),
    '--members': () => B('Lists the members of the group with their partitions.', 'Lista los miembros del grupo con sus particiones.'),
  };
  const CURL = {
    '--fail-with-body': () => B('Ends with an error when the HTTP status is 400 or more, and still prints the body of the answer.', 'Termina con error cuando el estado HTTP es 400 o más, y aun así imprime el cuerpo de la respuesta.'),
    '-i': () => B('Also prints the status line and the headers of the answer.', 'Imprime también la línea de estado y los encabezados de la respuesta.'),
    '-s': () => B('Silent: no progress meter.', 'Silencioso: sin la barra de progreso.'),
    '-X': (v) => B(`The HTTP method: ${v}.`, `El método HTTP: ${v}.`),
    '-H': (v) => B(`Sends the header ${v}.`, `Envía el encabezado ${v}.`),
    '--data-binary': (v) => B(`Sends the file ${unquote(v).slice(1)} as the body of the request, exactly as it is. The @ means "the content of this file".`, `Envía el archivo ${unquote(v).slice(1)} como cuerpo del pedido, tal como está. La @ quiere decir «el contenido de este archivo».`),
    '--data': (v) => B(`Sends the file ${unquote(v).slice(1)} as the body of the request. The @ means "the content of this file".`, `Envía el archivo ${unquote(v).slice(1)} como cuerpo del pedido. La @ quiere decir «el contenido de este archivo».`),
    '--retry': (v) => B(`Tries again up to ${v} times if the request fails.`, `Vuelve a intentar hasta ${v} veces si el pedido falla.`),
    '--retry-connrefused': () => B('Also tries again when the connection is refused, while the Connect worker is still starting.', 'También vuelve a intentar cuando se rechaza la conexión, mientras el Connect worker todavía arranca.'),
    '--retry-delay': (v) => B(`Waits ${v} seconds between tries.`, `Espera ${v} segundos entre intentos.`),
  };
  const url = (u) => {
    const m = /^http:\/\/(\w+):(\d+)(\/.*)$/.exec(u);
    if (!m) return B(`The address: ${u}.`, `La dirección: ${u}.`);
    const [, host, port, p] = m;
    const what = host === 'spring'
      ? (p === '/received' ? B('the list of what the listener received', 'la lista de lo que recibió el listener') : B(`the endpoint that publishes an order; ${p.split('/').pop()} is its key`, `el endpoint que publica un pedido; ${p.split('/').pop()} es su clave`))
      : p.endsWith('/config') ? B(`the configuration of the connector ${p.split('/')[2]}; PUT creates it or changes it`, `la configuración del connector ${p.split('/')[2]}; PUT lo crea o lo cambia`)
        : p.endsWith('/status') ? B(`the state of the connector ${p.split('/')[2]} and its task`, `el estado del connector ${p.split('/')[2]} y de su tarea`)
          : p.endsWith('/pause') || p.endsWith('/resume') ? B(`${p.endsWith('/pause') ? 'pauses' : 'resumes'} the connector ${p.split('/')[2]}`, `${p.endsWith('/pause') ? 'pausa' : 'reanuda'} el connector ${p.split('/')[2]}`)
            : B('the list of connector plugins that the Connect worker has', 'la lista de plugins de connectors que tiene el Connect worker');
    return B(`${u}: the service ${host}, port ${port}, inside the network; ${p} is ${what.en}.`, `${u}: el servicio ${host}, puerto ${port}, adentro de la red; ${p} es ${what.es}.`);
  };

  // ------------------------------------------------------------------ reading a line

  // Options that take the next word as their value.
  const WITH_VALUE = new Set(['--bootstrap-server', '--topic', '--partitions', '--replication-factor', '--group', '--max-messages', '--formatter-property', '--reader-property', '--entity-type', '--entity-name', '--add-config', '-X', '-H', '--data-binary', '--data', '--retry', '--retry-delay']);
  const pairs = (ws, dict) => {
    const out = [];
    for (let i = 0; i < ws.length; i++) {
      const w = ws[i];
      if (WITH_VALUE.has(w) && dict[w]) {
        out.push({ text: w + ' ' + ws[i + 1], about: dict[w](ws[i + 1]) });
        i++;
      } else if (dict[w]) out.push({ text: w, about: dict[w]() });
      else if (/^https?:/.test(w)) out.push({ text: w, about: url(w) });
      else out.push({ text: w, about: B('An argument of the command.', 'Un argumento del comando.') });
    }
    return out;
  };

  function explain(line) {
    const text = line.trim();
    if (!text) return null;
    if (text.startsWith('#')) {
      const who = text.replace(/^#\s*/, '');
      return { line: text, scene: { kind: 'note' }, parts: [{ text, about: B(`A comment, not a command: what follows runs in another terminal, ${who.replace(/^Terminal /, 'terminal ')}, while the first one keeps running.`, `Un comentario, no un comando: lo que sigue se ejecuta en otra terminal, ${who.replace(/^Terminal /, 'la terminal ')}, mientras la primera sigue corriendo.`) }] };
    }
    if (text === 'cd labs') return { line: text, scene: { kind: 'local' }, parts: [{ text: 'cd labs', about: B('Moves your terminal into the folder labs, where compose.yaml is. Every other command of the course runs from there.', 'Lleva tu terminal a la carpeta labs, donde está compose.yaml. Todos los demás comandos del curso se ejecutan desde ahí.') }] };
    const ws = words(text);
    if (ws[0] !== 'docker') return null;
    if (ws[1] === 'version') return { line: text, scene: { kind: 'local' }, parts: [{ text: 'docker version', about: B('Prints the version of the Docker client and, under Server, of the Docker Engine it talks to. Without Server, Docker is not running.', 'Imprime la versión del cliente de Docker y, debajo de Server, la del Docker Engine con el que habla. Sin Server, Docker no está funcionando.') }] };
    if (ws[1] === 'restart') return { line: text, scene: { kind: 'restart', service: 'worker', docker: true }, parts: [{ text: 'docker restart', about: B('Restarts one container, named in full: Docker stops it and starts it again.', 'Reinicia un contenedor, nombrado completo: Docker lo detiene y lo vuelve a arrancar.') }, { text: ws[2], about: B(`${ws[2]}: the name Compose gave to one instance of the service worker: project, service and number.`, `${ws[2]}: el nombre que Compose le dio a una instancia del servicio worker: proyecto, servicio y número.`) }] };
    if (ws[1] !== 'compose') return null;
    const parts = [{ text: 'docker compose', about: COMPOSE }];
    let i = 2;
    while (ws[i] === '--profile') {
      const p = ws[i + 1];
      if (unquote(p) === '*') parts.push({ text: '--profile ' + p, about: B('Enables every profile, so the command also reaches the services that are left out by default: the viewer, Kafbat UI, Connect, PostgreSQL, the security broker, the Spring app, the client instances and the kitchen. The quotes keep the shell from reading the asterisk as file names.', 'Habilita todos los perfiles, así el comando alcanza también a los servicios que quedan afuera por defecto: el visor, Kafbat UI, Connect, PostgreSQL, el broker de seguridad, la app de Spring, las instancias cliente y la cocina. Las comillas evitan que la terminal lea el asterisco como nombres de archivo.') });
      else parts.push({ text: '--profile ' + p, about: B(`Enables the profile ${p}: the services in it, like ${PROFILES[p] || p}, are left out until the profile is enabled or the service is named.`, `Habilita el perfil ${p}: sus servicios, como ${PROFILES[p] || p}, quedan afuera hasta que se habilita el perfil o se nombra el servicio.`) });
      i += 2;
    }
    const verb = ws[i++];
    if (verb === 'version') return { line: text, scene: { kind: 'local' }, parts: [{ text: 'docker compose version', about: VERBS.version }] };
    parts.push({ text: verb, about: VERBS[verb] || B('A command of Docker Compose.', 'Un comando de Docker Compose.') });
    const flags = [];
    let name = '';
    for (; i < ws.length && ws[i].startsWith('-'); i++) {
      const f = ws[i];
      if (f === '--name') {
        name = ws[++i];
        parts.push({ text: '--name ' + name, about: B(`Names the container ${name}, to stop it or read its logs later.`, `Le pone ${name} de nombre al contenedor, para detenerlo o leer sus logs después.`) });
      } else if (f === '--scale') {
        const v = ws[++i];
        parts.push({ text: '--scale ' + v, about: B(`Runs ${v.split('=')[1]} instances of the service ${v.split('=')[0]}.`, `Corre ${v.split('=')[1]} instancias del servicio ${v.split('=')[0]}.`) });
      } else if (f === '--rmi') {
        const v = ws[++i];
        parts.push({ text: '--rmi ' + v, about: B('Also removes the images of the services: the ones built for the course and the ones downloaded for Kafka and the optional services. The next up downloads and builds them again.', 'Borra también las imágenes de los servicios: las construidas para el curso y las descargadas para Kafka y los servicios opcionales. El próximo up las vuelve a descargar y a construir.') });
      } else if (f === '--tail') {
        const v = ws[++i];
        parts.push({ text: '--tail ' + v, about: B(`Shows only the last ${v} lines of each container.`, `Muestra solo las últimas ${v} líneas de cada contenedor.`) });
      } else parts.push({ text: f, about: flag[f + '@' + verb] || flag[f] || B('An option of the command.', 'Una opción del comando.') });
      flags.push(f);
    }
    const service = ws[i] && SERVICES[ws[i]] ? ws[i++] : '';
    if (service) parts.push({ text: service, about: SERVICES[service] });
    const rest = ws.slice(i);
    const scene = { kind: verb, service, rm: flags.includes('--rm'), detached: flags.includes('-d'), wait: flags.includes('--wait'), volumes: flags.includes('--volumes'), rmi: flags.includes('--rmi'), name };
    if (verb === 'run' && (service === 'lab' || (name && rest[0] && LAB[rest[0]]))) {
      const cmd = rest[0];
      const args = rest.slice(1);
      const texts = LAB[cmd] ? LAB[cmd](args) : [B('A command of the lab client.', 'Un comando del cliente del laboratorio.')];
      parts.push({ text: cmd, about: texts[0] });
      args.forEach((a, k) => { if (texts[k + 1]) parts.push({ text: a, about: texts[k + 1] }); });
      scene.program = rest.join(' ');
      scene.topic = /^\d+$/.test(args[0] || '') ? 'lab' + args[0] : (args[0] || '').startsWith('lab') ? args[0] : '';
      scene.secure = cmd === 'acl';
      scene.connect = cmd === 'connect-status';
      scene.postgres = cmd === 'outbox';
      scene.local = cmd === 'help' || cmd === 'schema';
      scene.kitchen = cmd === 'tickets' ? args[0] : '';
    } else if (verb === 'run' && service === 'tests') {
      rest.forEach((a) => parts.push({ text: a, about: B(`A Maven option: run only the test class ${a.split('=')[1]}.`, `Una opción de Maven: corré solo la clase de test ${a.split('=')[1]}.`) }));
      scene.program = rest.length ? rest.join(' ') : 'mvn test';
    } else if (verb === 'run' && service === 'http') {
      parts.push(...pairs(rest, CURL));
      scene.target = (rest.find((x) => /^http:/.test(x)) || '').replace(/^http:\/\/(\w+:\d+).*/, '$1');
      scene.program = 'curl';
    } else if (verb === 'exec' && rest[0] && rest[0].startsWith('/opt/kafka/bin/')) {
      const script = rest[0].split('/').pop();
      parts.push({ text: rest[0], about: SCRIPTS[script] || B('A script of Kafka.', 'Un script de Kafka.') });
      parts.push(...pairs(rest.slice(1), OPTIONS));
      scene.program = script;
      scene.topic = (rest[rest.indexOf('--topic') + 1] || rest[rest.indexOf('--entity-name') + 1] || '');
    } else if (verb === 'exec' && rest[0] === 'sh' && rest[1] === '-c') {
      const inner = unquote(rest[2]);
      const [left, right] = inner.split(' | ');
      parts.push({ text: 'sh -c', about: B('Runs the text in quotes with the shell of the container: what is left of the pipe | writes, and what is right of it reads.', 'Ejecuta el texto entre comillas con la shell del contenedor: lo que está a la izquierda del pipe | escribe, y lo que está a la derecha lee.') });
      parts.push({ text: left, about: B(`printf writes ${left.split('\\n').length - 1} lines, one record each, with the key before the colon.`, `printf escribe ${left.split('\\n').length - 1} líneas, un mensaje cada una, con la clave antes de los dos puntos.`) });
      const rw = words(right);
      parts.push({ text: rw[0], about: SCRIPTS[rw[0].split('/').pop()] });
      parts.push(...pairs(rw.slice(1), OPTIONS));
      scene.program = 'kafka-console-producer.sh';
      scene.topic = rw[rw.indexOf('--topic') + 1];
    } else if (verb === 'exec' && rest[0] === 'sh') {
      const file = rest[1].split('/').pop();
      parts.push({ text: rest.join(' '), about: file === 'append.sh'
        ? B('Runs the script append.sh inside connect: it adds one line to /data/input.txt, the file that the source connector reads and sends to lab21.', 'Ejecuta el script append.sh adentro de connect: agrega una línea a /data/input.txt, el archivo que el source connector lee y envía a lab21.')
        : B('Runs the script append-orders.sh inside workers: it adds one line to /data/orders.txt, the file that the connector orders-file reads and sends to lab22.', 'Ejecuta el script append-orders.sh adentro de workers: agrega una línea a /data/orders.txt, el archivo que el connector orders-file lee y envía a lab22.') });
      scene.program = file;
      scene.topic = file === 'append.sh' ? 'lab21' : 'lab22';
    } else {
      rest.forEach((a) => parts.push({ text: a, about: SERVICES[a] || B('An argument of the command.', 'Un argumento del comando.') }));
      if (!service && rest[0] && SERVICES[rest[0]]) scene.service = rest[0];
    }
    return { line: text, scene, parts };
  }

  // ------------------------------------------------------------------ the drawing

  // Four columns, left to right: your terminal, Docker Compose, the container that runs the command
  // and the cluster. Each kind of command fills them in its own way. 480 wide: the width of the
  // lab column, so the text is drawn at its own size.
  function figure(scene, line) {
    const W = 480, H = 132;
    const short = (s, max) => (s.length > max ? s.slice(0, max - 1) + '…' : s);
    const draw = (t) => {
      const s = [];
      const CX = 204, CW = 142, KX = 356, KW = 118;
      const mid = KX + KW / 2;
      const term = () => s.push(F.box(6, 40, 80, 48, [t('Your', 'Tu'), t('terminal', 'terminal')]));
      const compose = (sub) => s.push(F.box(100, 40, 92, 48, [scene.docker ? 'Docker' : 'Docker Compose', [sub, 'gl-s gl-m']]));
      const container = (lines, cls) => s.push(F.box(CX, 30, CW, 68, lines, cls));
      const under = (text, cls = 'gl-s') => s.push(F.label(mid, 128, text, cls, 'middle'));
      const side = (lines, cls) => s.push(F.box(KX, 40, KW, 48, lines, cls));
      const cluster = (state = [], cls = '') => {
        s.push(F.box(KX, 14, KW, 100, [], 'gl-frame'));
        s.push(F.label(mid, 28, t('cluster', 'clúster'), 'gl-s', 'middle'));
        ['kafka1', 'kafka2', 'kafka3'].forEach((b, k) => s.push(F.box(KX + 12, 36 + k * 25, KW - 24, 20, [[b, 'gl-m']], state[k] || cls)));
      };
      const k = scene.kind;
      if (k === 'note') {
        s.push(F.box(6, 40, 150, 48, [t('Terminal A', 'Terminal A'), [t('keeps running', 'sigue corriendo'), 'gl-s']]));
        s.push(F.box(176, 40, 150, 48, [t('Terminal C', 'Terminal C'), [t('runs what follows', 'ejecuta lo que sigue'), 'gl-s']], 'gl-hot'));
        s.push(F.label(340, 68, t('both in the folder labs', 'las dos en la carpeta labs'), 'gl-s'));
        return F.svg(W, H, s.join(''));
      }
      if (k === 'local') {
        term();
        s.push(F.arrow(86, 64, 120, 64));
        s.push(F.box(120, 40, 160, 48, ['Docker Engine', [t('answers on this machine', 'responde en esta máquina'), 'gl-s']]));
        s.push(F.label(296, 68, t('no container, no Kafka', 'ningún contenedor, nada de Kafka'), 'gl-s'));
        return F.svg(W, H, s.join(''));
      }
      term();
      s.push(F.arrow(86, 64, 100, 64));
      const toCluster = (cls = '') => s.push(F.arrow(CX + CW, 64, KX + 12, 64, cls));
      const toSide = (cls = '') => s.push(F.arrow(CX + CW, 64, KX, 64, cls));
      if (k === 'run') {
        compose(scene.rm ? 'run --rm' : scene.detached ? 'run -d' : 'run');
        s.push(F.arrow(192, 64, CX, 64));
        container([[t('new container', 'contenedor nuevo'), 'gl-s'], [scene.service || 'lab', 'gl-b gl-m'], [short(scene.program || '', 25), 'gl-s gl-m'], [scene.rm ? t('removed at the end', 'se borra al final') : t('stays until stopped', 'queda hasta que lo detenés'), 'gl-s']], scene.rm ? 'gl-next' : 'gl-hot');
        if (scene.service === 'tests') {
          cluster([], 'gl-dim');
          s.push(F.label(351, 68, '✕', 'gl-x', 'middle'));
          under(t('no network', 'sin red'));
        } else if (scene.service === 'http') {
          toSide();
          side([[scene.target || 'spring:8080', 'gl-b gl-m'], [t('by name, in the network', 'por nombre, en la red'), 'gl-s']], 'gl-hot');
        } else if (scene.local) {
          cluster([], 'gl-dim');
          under(t('not contacted', 'no se contacta'));
        } else if (scene.secure) {
          toSide('gl-warn');
          side([['secure:9092', 'gl-b gl-m'], [t('the separate broker', 'el broker aparte'), 'gl-s']], 'gl-warn');
        } else if (scene.connect || scene.postgres) {
          toSide();
          side([[scene.connect ? 'connect:8083' : 'postgres:5432', 'gl-b gl-m'], [scene.connect ? t('REST API of Connect', 'API REST de Connect') : t('then lab23', 'después lab23'), 'gl-s']], 'gl-hot');
        } else if (scene.kitchen === 'list') {
          toSide();
          side([['kitchen:8080', 'gl-b gl-m'], [t('outside Kafka', 'fuera de Kafka'), 'gl-s']], 'gl-hot');
        } else if (scene.kitchen) {
          toCluster();
          cluster();
          under(t('then kitchen:8080', 'después kitchen:8080'));
        } else {
          toCluster();
          cluster();
          under(scene.topic ? t(`topic ${scene.topic}`, `tópico ${scene.topic}`) : 'kafka1:9092', 'gl-s gl-m');
        }
      } else if (k === 'exec') {
        compose('exec');
        s.push(F.arrow(192, 64, CX, 64));
        const svc = scene.service || 'kafka1';
        container([[t('running container', 'contenedor que ya corre'), 'gl-s'], [svc, 'gl-b gl-m'], [short(scene.program || '', 25), 'gl-s gl-m']], 'gl-hot');
        toCluster();
        cluster(svc === 'kafka1' ? ['gl-key'] : []);
        under(scene.topic ? t(`topic ${scene.topic}`, `tópico ${scene.topic}`) : 'kafka1:9092', 'gl-s gl-m');
      } else if (k === 'up') {
        compose(['up', scene.detached ? '-d' : '', scene.wait ? '--wait' : ''].filter(Boolean).join(' '));
        if (!scene.service) {
          s.push(F.arrow(192, 64, KX + 12, 64));
          s.push(F.label(280, 56, t('creates and starts', 'crea y arranca'), 'gl-s', 'middle'));
          if (scene.wait) s.push(F.label(280, 82, t('waits until healthy', 'espera que estén saludables'), 'gl-s', 'middle'));
          cluster(['gl-hot', 'gl-hot', 'gl-hot']);
          under(t('data in its volumes', 'datos en sus volúmenes'));
        } else {
          s.push(F.arrow(192, 64, CX, 64));
          const port = { visor: 'localhost:18090', kafbat: 'localhost:18081', spring: 'localhost:18080' }[scene.service];
          container([[t('starts', 'arranca'), 'gl-s'], [scene.service, 'gl-b gl-m'], [port || t('in the background', 'en segundo plano'), 'gl-s gl-m'], [t('stays until stopped', 'queda hasta que lo detenés'), 'gl-s']], 'gl-hot');
          if (scene.service === 'kitchen') {
            cluster([], 'gl-dim');
            under(t('not contacted', 'no se contacta'));
            return F.svg(W, H, s.join(''));
          }
          toCluster('gl-plain');
          cluster();
          under(port ? t('open it in your browser', 'abrilo en tu navegador') : t('it talks to the cluster', 'habla con el clúster'));
        }
      } else if (k === 'down') {
        compose('down');
        s.push(F.arrow(192, 64, KX + 12, 64, 'gl-warn'));
        s.push(F.label(280, 56, t('removes', 'borra'), 'gl-s', 'middle'));
        cluster(['gl-gone', 'gl-gone', 'gl-gone']);
        under(scene.volumes ? (scene.rmi ? t('and its volumes and images', 'y sus volúmenes e imágenes') : t('and its volumes: no data left', 'y sus volúmenes: sin datos')) : t('volumes keep the data', 'los volúmenes quedan'));
      } else if (k === 'stop' || k === 'restart' || k === 'rm') {
        compose(k === 'rm' ? 'rm -sf' : k);
        const svc = scene.service;
        if (/^kafka[123]$/.test(svc) || !svc) {
          s.push(F.arrow(192, 64, KX + 12, 64, 'gl-warn'));
          s.push(F.label(280, 56, k === 'stop' ? t('stops', 'detiene') : t('restarts', 'reinicia'), 'gl-s', 'middle'));
          const n = svc ? Number(svc.slice(-1)) - 1 : -1;
          cluster([0, 1, 2].map((x) => (n < 0 || x === n ? 'gl-gone' : '')));
          under(t('volumes keep the data', 'los volúmenes quedan'));
        } else {
          s.push(F.arrow(192, 64, CX, 64, 'gl-warn'));
          container([[svc, 'gl-b gl-m'], [k === 'stop' ? t('stopped, not removed', 'detenido, no borrado') : k === 'rm' ? t('stopped and removed', 'detenido y borrado') : t('stopped and started again', 'detenido y vuelto a arrancar'), 'gl-s']], k === 'restart' ? 'gl-hot' : 'gl-gone');
          cluster();
        }
      } else if (k === 'logs') {
        compose('logs');
        container([[scene.service, 'gl-b gl-m'], [t('what it printed', 'lo que imprimió'), 'gl-s']], 'gl-hot');
        s.push(F.arrow(CX, 64, 192, 64));
        cluster();
      } else if (k === 'build') {
        compose('build');
        s.push(F.arrow(192, 64, CX, 64));
        container([['Dockerfile', 'gl-m'], [t('compiles with Maven', 'compila con Maven'), 'gl-s'], [t('inside a container', 'adentro de un contenedor'), 'gl-s']], '');
        toSide();
        side([[t('image', 'imagen'), 'gl-s'], ['kafka-course-lab', 'gl-b gl-m']], 'gl-hot');
      } else {
        compose(k);
        cluster();
      }
      return F.svg(W, H, s.join(''));
    };
    return { en: draw((en) => en), es: draw((en, es) => es) };
  }

  // ------------------------------------------------------------------ one comment per line

  /* What each line of a step is for, in a few words: the comment the page writes over it. It says
     what the line does and not what it is going to print, because the step may ask for a prediction. */
  const orders = (n) => (EXPLICIT.includes(Number(n)) ? B('six orders', 'seis pedidos') : B('three orders', 'tres pedidos'));
  const committed = (iso) => (iso === 'read_committed' ? B(', only what was committed', ', solo lo confirmado') : iso ? B(', committed or not', ', confirmado o no') : B('', ''));
  const BAD = { 'not-avro': B('text that is not Avro', 'un texto que no es Avro'), 'not-json': B('text that is not JSON', 'un texto que no es JSON'), 'not-a-number': B('a value that is not a number', 'un valor que no es un número') };
  const NOTE = {
    help: () => B('List what the lab client can do', 'Listá lo que sabe hacer el cliente del laboratorio'),
    cluster: () => B('Ask the brokers for the ID of the cluster and who is in it', 'Preguntales a los brokers el ID del clúster y quiénes lo forman'),
    prepare: ([n]) => (Number(n) === 31 ? B('Leave this lesson with no topic: you will create it', 'Dejá esta lección sin tópico: lo vas a crear vos') : B('Create the topics of this lesson, empty', 'Creá los tópicos de esta lección, vacíos')),
    seed: ([n]) => B(`Write ${orders(n).en} to lab${n}`, `Escribí ${orders(n).es} en lab${n}`),
    read: ([n, iso]) => B(`Read lab${n} from the beginning, with no group${committed(iso).en}`, `Leé lab${n} desde el principio, sin grupo${committed(iso).es}`),
    'read-topic': ([name, iso]) => B(`Read ${name} from the beginning${committed(iso).en}`, `Leé ${name} desde el principio${committed(iso).es}`),
    describe: () => B('See the leader, the replicas and the ISR of each partition', 'Mirá el líder, las réplicas y el ISR de cada partición'),
    put: ([n, k, v]) => (BAD[v] ? B(`Write ${BAD[v].en}, with the key ${k}`, `Escribí ${BAD[v].es}, con la clave ${k}`) : B(`Write one record: key ${k}, value ${v}`, `Escribí un mensaje: clave ${k}, valor ${v}`)),
    'send-modes': () => B('Send in the three ways that send() allows', 'Mandá mensajes de las tres formas que permite send()'),
    offsets: () => B('See where each partition begins and where it ends', 'Mirá dónde empieza y dónde termina cada partición'),
    expand: ([n, c]) => B(`Take lab${n} to ${c} partitions`, `Llevá lab${n} a ${c} particiones`),
    consume: ([, g]) => B(`Read as the group ${g}, from its bookmark on`, `Leé como el grupo ${g}, desde su señalador`),
    seek: ([, o]) => B(`Read partition 0 from offset ${o}, with no group`, `Leé la partición 0 desde el offset ${o}, sin grupo`),
    watch: ([, g]) => B(`Join the group ${g} and keep reading, until Ctrl+C`, `Entrá al grupo ${g} y quedate leyendo, hasta Ctrl+C`),
    reset: ([, g]) => B(`Take the bookmarks of the group ${g} back to the beginning`, `Llevá los señaladores del grupo ${g} al principio`),
    lag: ([, g]) => B(`See how much the group ${g} has left to read`, `Mirá cuánto le falta leer al grupo ${g}`),
    'describe-group': ([g]) => B(`See the members of the group ${g} and the partitions of each one`, `Mirá los miembros del grupo ${g} y las particiones de cada uno`),
    benchmark: ([, l, s]) => (l === '0' ? B(`Send 2,000 records without waiting to fill the batch (up to ${s} bytes)`, `Mandá 2000 mensajes sin esperar a llenar el batch (hasta ${s} bytes)`) : B(`Send 2,000 records, waiting up to ${l} ms to fill the batch (up to ${s} bytes)`, `Mandá 2000 mensajes, esperando hasta ${l} ms para llenar el batch (hasta ${s} bytes)`)),
    'compact-seed': ([n]) => B(`Write changes of two keys to lab${n}, and a delete`, `Escribí cambios de dos claves en lab${n}, y un borrado`),
    table: () => B('Rebuild the table from the log', 'Reconstruí la tabla a partir del log'),
    delivery: ([m]) => (m === 'crash' ? B('Process, and crash on purpose before saving the bookmark', 'Procesá, y caete a propósito antes de guardar el señalador') : B('Start the processor again, with no crash this time', 'Volvé a arrancar el procesador, esta vez sin caída')),
    duplicate: () => B('Send the same event twice, with two calls to send()', 'Mandá el mismo evento dos veces, con dos llamadas a send()'),
    dedup: () => B('Read and apply each event ID only once', 'Leé y aplicá cada ID de evento una sola vez'),
    transactions: () => B('Commit one transaction and abort another', 'Confirmá una transacción y abortá otra'),
    eos: ([, a]) => (a === 'abort' ? B('Process in a transaction, and abort it when the output is already written', 'Procesá en una transacción, y abortala con la salida ya escrita') : B('Process in a transaction: the output and the bookmark commit together', 'Procesá en una transacción: la salida y el señalador se confirman juntos')),
    verify: () => B('Check it: one committed output per input, and nothing left to read', 'Comprobalo: una salida confirmada por entrada, y nada pendiente'),
    tickets: ([m]) => ({
      crash: B('Ask the kitchen for the first ticket, and crash before saving the bookmark', 'Pedile a la cocina el primer ticket, y caete antes de guardar el señalador'),
      resume: B('Start again from the same bookmark', 'Arrancá de nuevo desde el mismo señalador'),
      list: B('See the tickets the kitchen printed', 'Mirá los tickets que imprimió la cocina'),
      verify: B('Test your kitchen: a crash, a repeated event and eight requests at once', 'Probá tu cocina: una caída, un evento repetido y ocho pedidos a la vez'),
    })[m],
    schema: ([m]) => (m === 'compatible' ? B('Compare the schema with a version that adds a field with a default', 'Compará el schema con una versión que suma un campo con valor por defecto') : B('Compare the schema with a version that changes the type of amount', 'Compará el schema con una versión que cambia el tipo de amount')),
    'connect-status': () => B('Ask the Connect worker for the state of its connector', 'Preguntale al Connect worker el estado de su connector'),
    outbox: ([m]) => ({
      create: B('Save the order and its pending event in one transaction of the database', 'Guardá el pedido y su evento pendiente en una sola transacción de la base'),
      crash: B('Publish the event, and crash before marking it as sent', 'Publicá el evento, y caete antes de marcarlo como enviado'),
      relay: B('Publish what is still pending and mark it as sent', 'Publicá lo que sigue pendiente y marcalo como enviado'),
    })[m],
    streams: () => B('Run the Streams application that counts per key, until Ctrl+C', 'Corré la aplicación de Streams que cuenta por clave, hasta Ctrl+C'),
    paid: () => B('Run the one that lets only the paid orders through, until Ctrl+C', 'Corré la que deja pasar solo los pedidos pagados, hasta Ctrl+C'),
    windows: ([, grace]) => B(`Count per key in windows of 10 seconds, waiting ${grace || 5} more for the late ones, until Ctrl+C`, `Contá por clave en ventanas de 10 segundos, esperando ${grace || 5} más a los que llegan tarde, hasta Ctrl+C`),
    'window-seed': () => B('Write five orders with chosen times, some of them late', 'Escribí cinco pedidos con horas elegidas, algunos tarde'),
    'join-seed': ([, more]) => (more ? B('Write the missing customer and, after it, another order of the same customer', 'Escribí el cliente que faltaba y, después, otro pedido suyo') : B('Write two customers and four orders', 'Escribí dos clientes y cuatro pedidos')),
    joins: () => B('Run the application that adds the name and sums per customer, until Ctrl+C', 'Corré la aplicación que agrega el nombre y suma por cliente, hasta Ctrl+C'),
    'task-seed': () => B('Write six numbers, two to each partition', 'Escribí seis números, dos en cada partición'),
    tasks: ([, t]) => (t === '1' ? B('Run the same sum with one thread, until Ctrl+C', 'Corré la misma suma con un hilo, hasta Ctrl+C') : B(`Run a sum per key with ${t} threads, until Ctrl+C`, `Corré una suma por clave con ${t} hilos, hasta Ctrl+C`)),
    dlq: ([n]) => B(`Read lab${n}-dlq: each skipped record, and why it failed`, `Leé lab${n}-dlq: cada mensaje salteado, y por qué falló`),
    'send-errors': () => B('Three sends that fail on purpose, and one that works', 'Tres envíos que fallan a propósito, y uno que anda'),
    'poison-seed': () => B('Write three numbers and, in between, a text that is not one', 'Escribí tres números y, en el medio, un texto que no lo es'),
    poison: () => B('Read numbers; copy the one it cannot read to lab14-dlq and go on', 'Leé números; el que no se puede leer se copia a lab14-dlq, y sigue'),
    acl: ([m, who]) => (m === 'setup' ? B('Create the topic, and let cashier write and kitchen read', 'Creá el tópico, y dejá que cashier escriba y kitchen lea') : m === 'write' ? B(`Try to write as ${who}`, `Intentá escribir como ${who}`) : B(`Try to read as ${who}`, `Intentá leer como ${who}`)),
  };
  // The lines that are not commands of the lab client, whole.
  const KAFKA_BIN = 'docker compose exec kafka1 /opt/kafka/bin/';
  const LINE = {
    'docker compose version': B('Check that Compose is installed', 'Comprobá que Compose está instalado'),
    'docker version': B('Check that Docker is running: the part Server has to answer', 'Comprobá que Docker está corriendo: tiene que contestar la parte Server'),
    'cd labs': B('Enter the folder of the kit', 'Entrá a la carpeta del kit'),
    'docker compose --profile "*" down --volumes --remove-orphans': B('Erase what the course left in Docker: containers, network and data', 'Borrá lo que el curso dejó en Docker: contenedores, red y datos'),
    'docker compose up -d --wait': B('Start the three brokers and wait until they are ready', 'Levantá los tres brokers y esperá a que estén listos'),
    'docker compose build lab': B('Build the image of the lab client', 'Construí la imagen del cliente del laboratorio'),
    'docker compose up -d visor': B('Start the live viewer, at localhost:18090', 'Levantá el visor en vivo, en localhost:18090'),
    'docker compose stop': B('Stop the three brokers, without erasing their data', 'Detené los tres brokers, sin borrar sus datos'),
    'docker compose stop kafka1': B('Make a broker fail: stop kafka1', 'Hacé fallar un broker: detené kafka1'),
    'docker compose stop kafka3': B('Make a broker fail: stop kafka3', 'Hacé fallar un broker: detené kafka3'),
    'docker compose --profile connect up -d connect': B('Start a Connect worker with its connector, which reads a file', 'Levantá un Connect worker con su connector, que lee un archivo'),
    'docker compose exec connect sh /course/connect/append.sh': B('Add a line to the file that the connector reads', 'Agregá una línea al archivo que lee el connector'),
    'docker compose --profile connect stop connect': B('Stop the Connect worker', 'Detené el Connect worker'),
    'docker compose --profile connect up -d workers': B('Start a Connect worker in distributed mode, with no connector yet', 'Levantá un Connect worker en modo distribuido, todavía sin connectors'),
    'docker compose run --rm http -s --retry 20 --retry-connrefused --retry-delay 3 http://workers:8083/connector-plugins': B('Wait until it answers, and ask which connectors it can run', 'Esperá a que conteste, y preguntale qué connectors puede correr'),
    'docker compose run --rm http -s -X PUT -H Content-Type:application/json --data "@/connect/file-source.json" http://workers:8083/connectors/orders-file/config': B('Create the connector orders-file, which takes a file to the topic', 'Creá el connector orders-file, que lleva un archivo al tópico'),
    'docker compose run --rm http -s http://workers:8083/connectors/orders-file/status': B('Ask for the state of orders-file and its task', 'Preguntá el estado de orders-file y de su tarea'),
    'docker compose exec workers sh /course/connect/append-orders.sh': B('Add a line to the file that orders-file reads', 'Agregá una línea al archivo que lee orders-file'),
    'docker compose run --rm http -s -X PUT http://workers:8083/connectors/orders-file/pause': B('Pause orders-file', 'Pausá orders-file'),
    'docker compose run --rm http -s -X PUT http://workers:8083/connectors/orders-file/resume': B('Let it go on', 'Dejá que siga'),
    'docker compose run --rm http -s -X PUT -H Content-Type:application/json --data "@/connect/file-sink.json" http://workers:8083/connectors/orders-sink/config': B('Create the connector orders-sink, which takes the topic to a file', 'Creá el connector orders-sink, que lleva el tópico a un archivo'),
    'docker compose run --rm http -s http://workers:8083/connectors/orders-sink/status': B('Ask for the state of orders-sink and its task', 'Preguntá el estado de orders-sink y de su tarea'),
    'docker compose run --rm http -s -X PUT -H Content-Type:application/json --data "@/connect/file-sink-tolerant.json" http://workers:8083/connectors/orders-sink/config': B('Change orders-sink: what it cannot read goes to a dead letter topic', 'Cambiá orders-sink: lo que no puede leer va a un dead letter topic'),
    'docker compose --profile connect stop workers': B('Stop the Connect worker', 'Detené el Connect worker'),
    'docker compose --profile database up -d --wait postgres': B('Start the database and wait until it is ready', 'Levantá la base de datos y esperá a que esté lista'),
    'docker compose --profile database stop postgres': B('Stop the database', 'Detené la base de datos'),
    'docker compose --profile security up -d --wait secure': B('Start a separate broker, which asks for a user and checks permissions', 'Levantá un broker aparte, que pide usuario y revisa permisos'),
    'docker compose --profile security stop secure': B('Stop that broker', 'Detené ese broker'),
    'docker compose logs --tail 40 kafka1': B('See the last 40 lines that kafka1 wrote', 'Mirá las últimas 40 líneas que escribió kafka1'),
    'docker compose up -d kafbat': B('Start Kafbat UI, at localhost:18081', 'Levantá Kafbat UI, en localhost:18081'),
    'docker compose stop kafbat': B('Stop Kafbat UI', 'Detené Kafbat UI'),
    [KAFKA_BIN + 'kafka-consumer-groups.sh --bootstrap-server kafka1:9092 --describe --group kitchen']: B('Ask Kafka itself for the lag of the group kitchen', 'Preguntale a Kafka mismo el lag del grupo kitchen'),
    [KAFKA_BIN + 'kafka-consumer-groups.sh --bootstrap-server kafka1:9092 --list']: B('List every group of the cluster', 'Listá todos los grupos del clúster'),
    [KAFKA_BIN + 'kafka-topics.sh --bootstrap-server kafka1:9092 --create --if-not-exists --topic lab31 --partitions 3 --replication-factor 3']: B('Create lab31, with three partitions and three copies of each', 'Creá lab31, con tres particiones y tres copias de cada una'),
    [KAFKA_BIN + 'kafka-topics.sh --bootstrap-server kafka1:9092 --describe --topic lab31']: B('See the leader, the replicas and the ISR of each partition', 'Mirá el líder, las réplicas y el ISR de cada partición'),
    [KAFKA_BIN + 'kafka-console-consumer.sh --bootstrap-server kafka1:9092 --topic lab31 --group cli-readers --from-beginning --max-messages 3 --formatter-property print.key=true']: B('Read three records as the group cli-readers, showing the key', 'Leé tres mensajes como el grupo cli-readers, mostrando la clave'),
    [KAFKA_BIN + 'kafka-consumer-groups.sh --bootstrap-server kafka1:9092 --describe --group cli-readers']: B('See how far the group cli-readers read', 'Mirá hasta dónde leyó el grupo cli-readers'),
    [KAFKA_BIN + 'kafka-consumer-groups.sh --bootstrap-server kafka1:9092 --group cli-readers --topic lab31 --reset-offsets --to-earliest --execute']: B('Take its bookmarks back to the beginning', 'Llevá sus señaladores al principio'),
    [KAFKA_BIN + 'kafka-configs.sh --bootstrap-server kafka1:9092 --entity-type topics --entity-name lab31 --alter --add-config retention.ms=3600000']: B('Keep the records of lab31 for one hour, and only of lab31', 'Guardá los mensajes de lab31 durante una hora, y solo los de lab31'),
    [KAFKA_BIN + 'kafka-configs.sh --bootstrap-server kafka1:9092 --entity-type topics --entity-name lab31 --describe']: B('See the settings that lab31 has of its own', 'Mirá las opciones propias de lab31'),
    [KAFKA_BIN + 'kafka-consumer-groups.sh --bootstrap-server kafka1:9092 --delete --group cli-readers']: B('Delete the group, with its bookmarks', 'Borrá el grupo, con sus señaladores'),
    [KAFKA_BIN + 'kafka-topics.sh --bootstrap-server kafka1:9092 --delete --topic lab31']: B('Delete the topic, with its records', 'Borrá el tópico, con sus mensajes'),
    'docker compose run --rm tests': B('Run all the unit tests, with no cluster', 'Corré todos los tests unitarios, sin clúster'),
    'docker compose run --rm tests -Dtest=ProducerTest': B('Only the ones of the producer', 'Solo los del productor'),
    'docker compose run --rm tests -Dtest=ConsumerTest': B('Only the ones of the consumer', 'Solo los del consumidor'),
    'docker compose run --rm tests -Dtest=TopologyTest': B('Only the ones of the topology of Streams', 'Solo los de la topología de Streams'),
    'docker compose --profile deploy up -d --scale worker=2 worker': B('Start two instances of the same application', 'Levantá dos instancias de la misma aplicación'),
    'docker compose --profile deploy logs worker': B('See which partitions each instance got', 'Mirá qué particiones le tocaron a cada instancia'),
    'docker compose --profile deploy up -d --scale worker=4 worker': B('Go up to four instances', 'Subí a cuatro instancias'),
    [KAFKA_BIN + 'kafka-consumer-groups.sh --bootstrap-server kafka1:9092 --describe --group workers --members']: B('See how many partitions each member has', 'Mirá cuántas particiones tiene cada miembro'),
    'docker restart kafka-from-scratch-worker-1': B('Restart one of the four instances', 'Reiniciá una de las cuatro instancias'),
    'docker compose --profile deploy logs --tail 4 worker': B('See the last lines of each instance', 'Mirá las últimas líneas de cada instancia'),
    'docker compose --profile deploy rm -sf worker': B('Stop and remove the four instances', 'Detené y borrá las cuatro instancias'),
    'docker compose --profile case up -d kitchen': B('Start the kitchen, a service outside Kafka', 'Levantá la cocina, un servicio fuera de Kafka'),
    'docker compose --profile case up -d --force-recreate kitchen': B('Create the kitchen again, with your change', 'Creá de nuevo la cocina, con tu cambio'),
    'docker compose logs kitchen': B('See whether it compiled and started', 'Mirá si compiló y arrancó'),
    'docker compose --profile case rm -sf kitchen': B('Stop and remove the kitchen', 'Detené y borrá la cocina'),
    'docker compose --profile spring up -d --build --wait spring': B('Build the Spring application, start it and wait until it is ready', 'Construí la aplicación Spring, levantala y esperá a que esté lista'),
    'docker compose run --rm http --fail-with-body -i -X POST http://spring:8080/orders/order-42 -H Content-Type:application/json --data-binary "@/requests/order.json"': B('Send an order to the application, by HTTP', 'Mandale un pedido a la aplicación, por HTTP'),
    'docker compose run --rm http --fail-with-body -X POST http://spring:8080/orders/order-42 -H Content-Type:application/json --data-binary "@/requests/order.json"': B('Send the same order again', 'Mandá otra vez el mismo pedido'),
    'docker compose run --rm http --fail-with-body http://spring:8080/received': B('Ask it for the list of what its listener received', 'Pedile la lista de lo que recibió su listener'),
    'docker compose logs --tail 15 spring': B('See the last lines that the application wrote', 'Mirá las últimas líneas que escribió la aplicación'),
    [KAFKA_BIN + 'kafka-consumer-groups.sh --bootstrap-server kafka1:9092 --group spring-kitchen --describe']: B('See how far the group of the application read', 'Mirá hasta dónde leyó el grupo de la aplicación'),
    'docker compose restart spring': B('Restart the application', 'Reiniciá la aplicación'),
    'docker compose --profile spring up -d --wait spring': B('Wait until it is ready again', 'Esperá a que vuelva a estar lista'),
    'docker compose --profile spring stop spring': B('Stop the application', 'Detené la aplicación'),
  };
  const AGAIN = B('The same command, once more', 'El mismo comando, una vez más');
  function noteOf(line) {
    const lab = /^docker compose run --rm lab (\S+)(.*)$/.exec(line);
    if (lab) return NOTE[lab[1]] ? NOTE[lab[1]](lab[2].trim().split(/\s+/).filter(Boolean)) : null;
    if (line.includes('kafka-console-producer.sh')) return B('Write three records, one per line, with the key before the colon', 'Escribí tres mensajes, uno por línea, con la clave antes de los dos puntos');
    return LINE[line] || null;
  }
  // The comment of each line of a step; null for a line that already is a comment, such as "# Terminal C".
  function notes(command) {
    const lines = command.split('\n').map((l) => l.trim());
    return lines.map((l, i) => (l.startsWith('#') ? null : lines.indexOf(l) < i ? AGAIN : noteOf(l)));
  }

  // Every line of a step, read and drawn.
  function explainCommand(command) {
    return command.split('\n').map(explain).filter(Boolean).map((x) => ({ ...x, figure: figure(x.scene, x.line) }));
  }

  return { explain, explainCommand, notes, figure, B };
})();

# Docker lab kit / Kit de laboratorio Docker

Run all commands from this folder. The course uses **Apache Kafka 4.4.0**. Do not silently replace the pin with `latest`; client defaults and CLI options are version sensitive.

Ejecutá los comandos desde esta carpeta. El curso usa **Apache Kafka 4.4.0**. No cambies silenciosamente la versión por `latest`: los valores por defecto de los clientes y las opciones de la CLI dependen de la versión.

## First run / Primera ejecución

Course kit 3.6.0. Lesson 00, Before you start, walks through this setup step by step with the expected output of each command; this is the short version for the kit on its own.

Kit del curso 3.6.0. La lección 00, Antes de empezar, recorre esta puesta a punto paso a paso con la salida esperada de cada comando; esta es la versión corta para usar el kit solo.

Coming from an earlier kit: the first step of every lab erases the containers and the data that an earlier kit left, so its practice topics, numbered for other lessons, and a cluster created before Kafka 4.4, which keeps the feature levels it was created with, are gone when the lab starts. Only the volumes of the two services this kit no longer has, `mirror` and `share`, stay; the cleanup at the end of this guide removes them with the rest.

Si venís de un kit anterior: el primer paso de cada laboratorio borra los contenedores y los datos que dejó un kit anterior, así que sus tópicos de práctica, numerados para otras lecciones, y un clúster creado antes de Kafka 4.4, que conserva los niveles de función con los que se creó, ya no están cuando el laboratorio arranca. Solo quedan los volúmenes de los dos servicios que este kit ya no tiene, `mirror` y `share`; la limpieza del final de esta guía los borra con el resto.

```sh
docker compose version
docker version
docker compose up -d --wait
docker compose run --rm lab help
```

Expect Compose v2.20.2 or newer, a Server Engine of 25 or newer, three healthy brokers with IDs 1, 2 and 3, and the client's command list. Docker must use Linux containers; the health checks use `start_interval`. Reserve roughly 8 GB for Docker and more for optional services. The first run downloads official images and Maven dependencies; later runs reuse them. The brokers run as root inside their containers so the named volumes never raise permission questions; that is a teaching shortcut, not a production setting.

Esperá Compose v2.20.2 o superior, un Engine 25 o superior en Server, tres brokers saludables con IDs 1, 2 y 3 y la lista de comandos del cliente. Docker tiene que usar contenedores Linux; los health checks usan `start_interval`. Reservá unos 8 GB y más para servicios opcionales. La primera ejecución descarga imágenes y dependencias de Maven; las siguientes las reutilizan. Los brokers corren como root dentro de sus contenedores para que los volúmenes con nombre nunca den problemas de permisos; es un atajo didáctico, no una configuración de producción.

## Addresses / Direcciones

| Caller / Desde dónde | Bootstrap |
|---|---|
| Lab container / Contenedor lab | `kafka1:9092,kafka2:9092,kafka3:9092` |
| Host computer / Tu computadora | `localhost:19092,localhost:29092,localhost:39092` |

Host ports bind to `127.0.0.1`. The live viewer uses port 18090, the Kafbat UI console port 18081 and the optional Spring HTTP app port 18080; other optional services have no published ports. Bootstrap discovers metadata; advertised listeners must then be reachable from the client. The three main nodes combine broker and controller roles for teaching. Their data is in named volumes. Do not use the Compose configuration as a production deployment.

Los puertos de host se ligan a `127.0.0.1`. El visor en vivo usa el puerto 18090, la consola Kafbat UI el 18081 y la app HTTP opcional de Spring el 18080; los demás servicios opcionales no publican puertos. Bootstrap descubre metadatos; después el cliente necesita llegar a los listeners anunciados. Los nodos combinan roles para enseñar y guardan datos en volúmenes con nombre. Esta configuración no es un despliegue productivo.

## Live viewer / Visor en vivo

```sh
docker compose up -d visor
```

Open http://localhost:18090. The viewer is a page that reads the three-broker cluster every half second and draws brokers, the active controller, topics, partitions with their replicas and in-sync replicas, the last fifty records of each partition, in a row that scrolls sideways, and the bookmark of each consumer group, plus a feed of what changed. While the `secure` broker of lesson 28 is running, a box of its own lists its permissions. Its list names each lesson first, in the order of the course, with the topics of that lesson under it, and the lab of each lesson opens it on its own topic (`http://localhost:18090/?topic=lab2`). Hovering a record shows its key, value, timestamp and headers; clicking any object explains, right under it, what it is, what it is for and which lesson commands act on it, and a broker or a replica also marks what lives on that broker. It runs from the same `kafka-course-lab` image, with no other dependency, and it only reads: Admin API calls that describe and list, and a consumer without `group.id` assigned by hand, so it creates no topic or group and commits no offset. The separate broker of the security lesson does not appear in it. Stop it with `docker compose stop visor`.

Abrí http://localhost:18090. El visor es una página que lee el clúster de tres brokers cada medio segundo y dibuja los brokers, el controlador activo, los tópicos, las particiones con sus réplicas y su ISR, los últimos cincuenta registros de cada partición, en una fila que se desplaza hacia el costado, y el señalador de cada grupo de consumidores, más un registro de lo que cambió. Mientras el broker `secure` de la lección 28 está levantado, un recuadro aparte muestra sus permisos. Su lista nombra primero cada lección, en el orden del curso, con los tópicos de esa lección debajo, y el laboratorio de cada lección lo abre en su propio tópico (`http://localhost:18090/?topic=lab2`). Al pasar el mouse por un registro muestra su clave, su valor, su timestamp y sus encabezados; al hacer clic en cualquier objeto explica, ahí abajo, qué es, para qué sirve y qué comandos de las lecciones actúan sobre él, y un broker o una réplica marcan además lo que vive en ese broker. Corre con la misma imagen `kafka-course-lab`, sin otra dependencia, y solo lee: llamadas de la Admin API que describen y listan, y un consumidor sin `group.id` asignado a mano, así que no crea tópicos ni grupos ni guarda offsets. El broker aparte de la lección de seguridad no aparece. Se detiene con `docker compose stop visor`.

## Lesson numbers / Números de lección

Lessons run from **00 to 35**, and each one uses its own number: lesson N prepares its topic `labN` with `prepare N`, and its other commands carry the same N. Lesson 00 only creates `lab0`, to show the convention. Lesson 31 creates `lab31` with Kafka's own script, so `prepare 31` only deletes it. Lesson 32 runs its tests without a cluster and then sends to `lab32` with the code it tested. Lesson 35 uses a separate [complete Spring Boot project](spring/README.md), with `KafkaTemplate` and `@KafkaListener`, on `lab35`, which `prepare 35` creates with the three partitions that the project's `NewTopic` declares. Copy the commands printed on the page.

Las lecciones van de **00 a 35**, y cada una usa su propio número: la lección N prepara su tópico `labN` con `prepare N`, y sus otros comandos llevan el mismo N. La lección 00 solo crea `lab0`, para mostrar la convención. La lección 31 crea `lab31` con el script de Kafka, así que `prepare 31` solo lo borra. La lección 32 corre sus tests sin clúster y después envía a `lab32` con el código que probó. La lección 35 usa un [proyecto Spring Boot completo](spring/README.md), con `KafkaTemplate` y `@KafkaListener`, sobre `lab35`, que `prepare 35` crea con las tres particiones que declara el `NewTopic` del proyecto. Copiá los comandos de la página.

Every lab starts from zero. Its first step removes everything the course left in Docker, the services of every profile and the data of earlier lessons included, then starts the cluster and the viewer empty and prepares the topics of its lesson:

```sh
docker compose --profile "*" down --volumes --remove-orphans
docker compose up -d --wait
docker compose up -d visor
docker compose run --rm lab prepare N
```

Cada laboratorio arranca de cero. Su primer paso borra todo lo que el curso dejó en Docker, los servicios de todos los perfiles y los datos de lecciones anteriores incluidos; después levanta el clúster y el visor vacíos y prepara los tópicos de su lección, con los mismos comandos.

`prepare N` deletes and recreates only `labN`, its `labN-*` outputs, and that lesson’s Streams internal topics where applicable. It resets the lesson’s known inactive groups and refuses to reset them while active. Stop all `watch`, `streams` and `windows` commands before preparing again. Preparation does not erase optional database volumes or Connect files. Repeating `outbox create` explicitly resets the one demo event’s sent flag.

`prepare N` borra y recrea solo `labN`, sus salidas `labN-*` y los tópicos internos de Streams de esa lección. Reinicia grupos conocidos inactivos y rechaza hacerlo si siguen activos. Detené `watch`, `streams` y `windows` antes. No borra volúmenes de la base ni archivos de Connect. Repetir `outbox create` reinicia explícitamente la marca de envío del único evento de demo.

## Optional services / Servicios opcionales

| Profile / Perfil | Purpose / Uso | Memory hint / Memoria orientativa |
|---|---|---|
| `connect` | FileStreamSource in standalone mode, and a distributed worker with its REST API / FileStreamSource en modo standalone, y un worker distribuido con su API REST | +0.5 GB each / cada uno |
| `database` | PostgreSQL transactional outbox with a polling relay / Outbox transaccional con relay por polling | +0.5 GB |
| `security` | Separate SASL/PLAIN + ACL broker / Broker separado para autenticación y permisos | +1 GB |
| `kafbat` | Kafbat UI team console in read-only mode at http://localhost:18081 (lesson 30) / Consola de equipo Kafbat UI en solo lectura en http://localhost:18081 (lección 30) | +0.4 GB |
| `tests` | Unit tests of the lab client, in a container with no network / Tests unitarios del cliente del laboratorio, en un contenedor sin red | Maven, for a few seconds / Maven, unos segundos |
| `deploy` | The watch command as a service that scales / El comando watch como servicio que escala | one JVM per instance / una JVM por instancia |
| `case` | The kitchen of the case in lesson 34, a small HTTP service outside Kafka / La cocina del caso de la lección 34, un servicio HTTP chico fuera de Kafka | one JVM / una JVM |

Start only the profile the lesson requests, then stop it afterward. In the ACL lab, SASL/PLAIN is deliberately restricted to the internal Docker network with public demo passwords; there is **no TLS**. Production requires encrypted listeners and managed secrets. The outbox exercise is **not Debezium**. The schema exercise uses real Avro compatibility checking without a registry server. These boundaries are also explicit in the lessons.

Levantá solo el perfil que pida la lección y detenelo después. En ACL, SASL/PLAIN queda dentro de la red Docker con contraseñas públicas de demo; **no hay TLS**. Producción necesita listeners cifrados y secretos administrados. El outbox **no usa Debezium**. El ejercicio de esquemas usa validación Avro real sin servidor de registro. Las lecciones también explicitan estos límites.

## The case of lesson 34 / El caso de la lección 34

`case/KitchenApi.java` is the one file of the kit that a lesson asks you to change: the kitchen of the café, a single Java file without dependencies that prints a ticket for each request it gets. The service `kitchen` runs it straight from the source with the Maven image of the build, reads the folder without writing to it and publishes no port; its tickets live in memory. After saving the file, create the container again:

`case/KitchenApi.java` es el único archivo del kit que una lección te pide cambiar: la cocina del café, un solo archivo Java sin dependencias que imprime un ticket por cada pedido que recibe. El servicio `kitchen` lo corre directo desde el fuente con la imagen de Maven de la compilación, lee la carpeta sin escribir en ella y no publica ningún puerto; sus tickets viven en memoria. Después de guardar el archivo, volvé a crear el contenedor:

```sh
docker compose --profile case up -d --force-recreate kitchen
docker compose logs kitchen
```

| Command / Comando | What it does / Qué hace |
|---|---|
| `docker compose run --rm lab tickets crash` | The group `tickets-34` reads `lab34-output`, gets the ticket of the first event and fails on purpose before it commits its position / El grupo `tickets-34` lee `lab34-output`, recibe el ticket del primer evento y falla a propósito antes de confirmar su posición |
| `docker compose run --rm lab tickets resume` | The same group reads from its position, asks for one ticket per event and commits / El mismo grupo lee desde su posición, pide un ticket por evento y confirma |
| `docker compose run --rm lab tickets list` | The tickets of the kitchen and the events that have more than one / Los tickets de la cocina y los eventos que tienen más de uno |
| `docker compose run --rm lab tickets verify` | Empties the kitchen, repeats the crash and the restart and checks the tickets: PASS, or FAIL with what it saw and a nonzero status / Vacía la cocina, repite la caída y el reinicio y comprueba los tickets: PASS, o FAIL con lo que vio y un código de salida distinto de cero |

`verify` needs the six committed events that steps 1 to 4 of the lesson leave in `lab34-output`. `KITCHEN_URL` changes the address where the lab client looks for the kitchen, and `KITCHEN_DIR`, the folder that the service mounts. To go back to the file as it came, take it from the ZIP again.

`verify` necesita los seis eventos confirmados que los pasos 1 a 4 de la lección dejan en `lab34-output`. `KITCHEN_URL` cambia la dirección donde el cliente del laboratorio busca la cocina, y `KITCHEN_DIR`, la carpeta que monta el servicio. Para volver al archivo como vino, sacalo otra vez del ZIP.

## Useful native Kafka commands / Comandos nativos útiles

```sh
docker compose exec kafka1 /opt/kafka/bin/kafka-topics.sh --bootstrap-server kafka1:9092 --list
docker compose exec kafka1 /opt/kafka/bin/kafka-topics.sh --bootstrap-server kafka1:9092 --describe --topic lab4
docker compose exec kafka1 /opt/kafka/bin/kafka-consumer-groups.sh --bootstrap-server kafka1:9092 --describe --group bookmarks
docker compose exec kafka1 /opt/kafka/bin/kafka-metadata-quorum.sh --bootstrap-server kafka1:9092 describe --status
docker compose logs --tail 60 kafka1
```

The client source is in `src/main/java/course/`: `Lab.java` dispatches each command, and each experiment lives in the class named after its subject (`Topics`, `Producing`, `Consuming`, `Transactions`, `Tickets`, `Integrations`, `Streaming`, `Errors`, `Security`), with the shared settings in `Kafka.java`. `Dockerfile` builds it inside a JDK image and runs the packaged JAR inside a JRE image. No host Java is required. The client waits for acknowledgments, bounds snapshots, checks transaction outcomes and fails with a nonzero status when its expectation is not met. `read` assigns partitions directly and reads a snapshot without committing a group bookmark; `consume` uses group subscription and commits processed progress.

El código del cliente está en `src/main/java/course/`: `Lab.java` deriva cada comando, y cada experimento vive en la clase que lleva el nombre de su tema (`Topics`, `Producing`, `Consuming`, `Transactions`, `Tickets`, `Integrations`, `Streaming`, `Errors`, `Security`), con la configuración compartida en `Kafka.java`. El Dockerfile compila con un JDK y ejecuta con un JRE. `read` se asigna particiones y lee una instantánea sin confirmar avance de grupo; `consume` se suscribe con grupo y confirma el avance procesado.

## Troubleshooting / Si algo falla

| Symptom / Síntoma | Action / Qué hacer |
|---|---|
| Cannot connect to Docker / No conecta a Docker | Start Docker Desktop or the engine; check the Server section of `docker version` / Arrancá Docker y verificá Server |
| Port already allocated / Puerto ocupado | Stop the conflicting local service, or consistently change published ports and advertised HOST listeners / Liberá el puerto o ajustá ambos valores |
| `UnknownHostException kafka1` from your host / Desde el host | Use host bootstrap ports, not Docker hostnames / Usá puertos del host |
| Broker startup or a command times out / Timeout | Inspect `docker compose ps` and logs; check memory, then repeat after all brokers are healthy / Revisá estado, logs y memoria |
| `NotEnoughReplicas` in durability lab / En durabilidad | Expected while min ISR 3 has only two live replicas; restore kafka3 and wait for ISR catch-up / Es esperado; recuperá kafka3 y esperá |
| Topic exists or group active / Tópico existente o grupo activo | Stop prior consumers, then rerun that lesson’s preparation / Detené consumidores y repetí la preparación |
| Streams produces no output / Streams no produce salida | Wait for RUNNING, seed from a second terminal, inspect process logs and internal topics / Esperá RUNNING y publicá desde otra terminal |
| Native dependency fails on your architecture / Falla nativa | Check upstream ARM support for RocksDB/images. Use a compatible Linux x86 runtime if needed / Verificá soporte ARM o usá Linux x86 |
| `The kitchen does not answer` / La cocina no contesta | Start it with `docker compose --profile case up -d kitchen`; if it stopped, `docker compose logs kitchen` shows the compiler error / Levantala con ese comando; si se detuvo, sus logs muestran el error del compilador |
| `INTENTIONAL CRASH` / Caída intencional | Follow the next recovery step; this is the experiment / Seguí el paso de recuperación |
| Retention/compaction did not happen yet / Todavía no limpió | Cleanup is asynchronous. Roll the active segment, wait and inspect again / Rotá el segmento, esperá y volvé a mirar |
| Maven TLS trust error / Error de confianza TLS | Use the included Docker build. On a managed network, configure the approved CA in the build environment; do not disable certificate verification / Usá Docker y configurá la CA aprobada sin desactivar validación |

## Cleanup / Limpieza

Stop every service of the course without deleting data / Detené todos los servicios del curso sin borrar datos:

```sh
docker compose --profile "*" stop
```

**When you finish the course**, erase everything it left in Docker: the containers of every profile, the network, the volumes with all the data, those of earlier kits included, and the images, those built for the course in any kit and those downloaded for its services / **Cuando termines el curso**, borrá todo lo que dejó en Docker: los contenedores de todos los perfiles, la red, los volúmenes con todos los datos, los de kits anteriores incluidos, y las imágenes, las construidas para el curso en cualquier kit y las descargadas para sus servicios:

```sh
docker compose --profile "*" down --volumes --remove-orphans --rmi all
docker volume prune --all --force --filter label=com.docker.compose.project=kafka-from-scratch
docker image prune --all --force --filter label=com.docker.compose.project=kafka-from-scratch
```

Then delete the folder you extracted. Docker keeps two things that other projects may share: the base image `eclipse-temurin:21-jre`, which `docker image rm` removes by name, and its build cache, which `docker builder prune` empties for every project on the machine. The first command does remove `maven:3.9.9-eclipse-temurin-21`, the image of the builds, because the kitchen of lesson 34 runs on it; a project that shares it downloads it again.

Después borrá la carpeta que descomprimiste. Docker conserva dos cosas que otros proyectos pueden compartir: la imagen base `eclipse-temurin:21-jre`, que `docker image rm` borra por nombre, y su caché de compilación, que `docker builder prune` vacía para todos los proyectos de la máquina. El primer comando sí borra `maven:3.9.9-eclipse-temurin-21`, la imagen de las compilaciones, porque la cocina de la lección 34 corre sobre ella; un proyecto que la comparta la vuelve a descargar.

Never substitute a system-wide prune command for the three above: the two `prune` lines reach only what carries the label of this Compose project.

No reemplaces los tres comandos de arriba por una limpieza global de Docker: las dos líneas `prune` alcanzan solo lo que lleva la etiqueta de este proyecto Compose.

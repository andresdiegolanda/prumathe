# Kafka from scratch / Kafka desde cero

A standalone visual course in **English and Rioplatense Spanish**. Open `index.html` in a browser. No server, account, CDN, framework or installation is needed to explore the lessons.

Un curso visual independiente en **inglés y español rioplatense**. Abrí `index.html` en un navegador. No necesitás servidor, cuenta, CDN, framework ni instalación para recorrer las lecciones.

## What is included / Qué incluye

- 36 individual HTML lessons in 9 ordered units; 125 visual teaching scenes.
- A big picture (button on the home page and in the header of every lesson, where it opens on the journey that explains it): every piece of the course on one scene, from the producer to every group that reads, with 17 journeys and 115 stops that a dot follows (publish and read, keys and partitions, finding the leader, groups, offsets, rebalances, a broker failure, a lost acknowledgment, retention, compaction, at-least-once, transactions, a record that cannot be read, the outbox, Streams, mirroring, and a line of a file inside Kafka Connect), a card for every area and every piece, and a text version. The orders topic draws its partitions with their leader, their followers and their segments, each record with its offset and key, and one record opened with its value, timestamp and headers; the records that retention or compaction delete stay drawn, faded and crossed out; the producer, the groups and the group coordinator show what they do or keep. Each partition, each record and the table of the group coordinator have a card of their own. Each stop names its lesson and, when there is one, the lab command of that lesson that shows it. Ten magnifiers open a piece and show how it works inside, step by step: the producer, a partition on disk, compaction, replication, the KRaft controllers, the group coordinator, the Spring listener, the transaction coordinator, Kafka Connect and Kafka Streams; 52 stops of the journeys open one by themselves.
- A big picture of Kafka Streams, from the header of lessons 24 to 27: the topics, two instances of an application and the code of each function, with 7 journeys and 55 stops in which the topics and the tables fill up; and "The journey of a datum", two images of what happens to an order, from the topic to the total on a web page and to the order with a name.
- Ten patterns, from the home page and the header of every lesson: how the pieces are put together to solve a problem. Topics per entity, per type and as a table; a group that shares the work and groups that read everything; the outbox, the idempotent consumer, retries with a dead letter topic; a view of your own and the saga. Each one says what problem it solves, when to use it, when not and what it costs, and is told in 29 journeys and 152 stops: without the pattern, with it, and what it does not solve.
- An eight minute “What Kafka is” page: why Kafka and not a database, what it is, which problems it solves and which ones a database or a message queue does, where it came from, where it fits and where it does not, with its sources.
- A discussion per lesson, in its own tab: threads on GitHub Discussions, loaded only when you open them on the published site; reading is open, posting needs a GitHub account.
- Interactive SVG models, clickable objects, keyboard navigation and an expandable canvas. Each lesson draws its own model, with every object its story names, in one visual language: orange writes, green stores, purple reads, blue coordinates, red fails. Each lesson tells a story over its model, scene by scene: the text of a scene is a few beats, and the model plays them, with a token that moves, what each beat adds or marks, and a bubble that says what happens, while the text marks the beat on screen. Arriving at a scene shows its first beat, Next and Previous move from beat to beat, and a click on a beat shows it. The controls of a model change its data, and the ones with two states show both, with the current one filled; the first scene of lessons 05 and 12 and the last two of lesson 13 are told over those changes, and in the others playing a scene starts from its own drawing, with a button that brings the changes back.
- 36 Docker activities with 178 individually paginated steps, why each one is done, copyable commands, each line under a comment that says what it is for, and what to observe, in the terminal and in the live viewer. Lesson N uses lab N: its topic is labN, and its commands carry its number. Each line of a command is explained part by part, with a drawing of what it connects: your terminal, Docker Compose, the container that runs it and the cluster.
- A live viewer at http://localhost:18090 (lesson 01): brokers, topics, partitions, records and consumer groups drawn as the lessons change them, with what each object is and the commands that act on it. Each lab opens it on the topic of its lesson. In lesson 28 it also shows the permissions of the separate broker. It only reads the cluster.
- 108 checkpoint questions, three per lesson, where neither the position nor the length of an option gives the answer away; a wrong option says why it is wrong and invites another try, and the right one gives the explanation; a visual glossary of 183 terms, 131 of them with a figure of their own, with the metrics of Kafka and the functions of Kafka Streams among them, linked from every text of the course and of the big picture: a summary when you point at a term or reach it with Tab, its card when you click it. In the two big pictures, an open card lights the pieces that draw its term, and links to the other picture when that one draws it better. The lessons open the whole glossary with G.
- Frequently asked questions, from the doubts that come up in the labs: the FAQ button or the key F.
- Four skins: Classic, Dark, Reading (each lesson as one scrolling page with larger type) and Projector (for a classroom screen). The choice is kept on the browser and travels in the page address.
- A language button that preserves the current lesson, scene, lab step and model state.
- Progress in the browser: completing a lab is a learner declaration, not automatic Docker detection. On the published site, signing in with GitHub from the Prumathe home page also keeps it on the server, to find it in any browser.
- Thirty posters to print, in A2 or A3, with the big picture, its parts and the default values, in the colors of the course: from the home page and from Go deeper, in English and in Spanish.
- Twelve videos of two to four minutes, from the home page, each one a scenario from beginning to end: two about the log and its topics, three about producers and consumers, two about Kafka Connect, one about the lag, two about Kafka Streams and two about tests. The voice is in Spanish, with subtitles in both languages.
- Complete text notes in both languages, a downloadable lab ZIP and the complete Java source.
- An isolated three-node KRaft cluster plus optional Connect in standalone and distributed mode, PostgreSQL, ACL, Kafbat UI and Spring Boot services, unit tests that need no cluster and a client that scales.
- Static Cloudflare Pages output and a GitHub validation workflow.

El panorama, desde el botón de la portada y desde el encabezado de cada lección, donde se abre en el recorrido que la explica, pone todas las piezas del curso en una escena, con una ficha por zona y por pieza, y la recorre con 17 recorridos y 115 paradas. El tópico de pedidos dibuja sus particiones con su líder, sus followers y sus segments, cada mensaje con su offset y su clave, y un mensaje abierto con su valor, su timestamp y sus headers; los mensajes que borran la retention o la compaction quedan dibujados, apagados y tachados; el productor, los grupos y el group coordinator muestran lo que hacen o guardan. Cada partición, cada mensaje y la tabla del group coordinator tienen su propia ficha. Cada parada nombra su lección y, cuando hay uno, el comando de esa lección que la muestra. Las palabras de sus textos que están en el glosario del curso, 183 términos y 131 con figura propia, muestran un resumen al pasar el mouse y su ficha al hacer clic, que resalta en el dibujo las piezas de ese término; las lecciones abren el mismo glosario con G. Diez lupas abren una pieza y muestran cómo funciona por dentro, paso a paso: el productor, una partición en disco, la compaction, la replicación, los controladores KRaft, el group coordinator, el listener de Spring, el transaction coordinator, Kafka Connect y Kafka Streams; 52 paradas de los recorridos abren una por su cuenta.

Kafka Streams tiene su propio panorama, desde el encabezado de las lecciones 24 a 27: los tópicos, dos instancias de una aplicación y el código de cada función, con 7 recorridos y 55 paradas en los que los tópicos y las tablas se van llenando; y "El viaje de un dato", dos imágenes de lo que le pasa a un pedido, desde el tópico hasta el total en una página web y hasta el pedido con nombre.

Los patrones, desde la portada y desde el encabezado de cada lección, muestran cómo se combinan las piezas para resolver un problema. Son diez: tópicos por entidad, por tipo y como tabla; un grupo que se reparte el trabajo y grupos que leen todo; el outbox, el consumidor idempotente y los reintentos con un dead letter topic; una vista propia y la saga. Cada uno dice qué problema resuelve, cuándo conviene, cuándo no y qué cuesta, y se cuenta en 29 recorridos y 152 paradas: sin el patrón, con él, y qué no resuelve.

Cada lección dibuja su propio modelo, con cada objeto que nombra su historia, en un solo lenguaje visual: naranja escribe, verde guarda, violeta lee, azul coordina, rojo falla. Cada lección cuenta una historia sobre su modelo, escena por escena: el texto de una escena son unos pocos pasos, y el modelo los reproduce, con una ficha que se mueve, lo que cada paso agrega o marca y una burbuja que dice qué pasa, mientras el texto marca el paso que se ve. Llegar a una escena muestra su primer paso, Siguiente y Anterior pasan de un paso a otro, y un clic en un paso lo muestra. Los controles de un modelo cambian sus datos, y los de dos estados muestran los dos, con el actual marcado; la primera escena de las lecciones 05 y 12 y las dos últimas de la 13 se cuentan sobre esos cambios, y en las demás reproducir una escena arranca de su propio dibujo, con un botón que trae los cambios de vuelta. Cada laboratorio dice qué observar en la terminal y en el visor, y la lección N usa el laboratorio N: su tópico es labN y sus comandos llevan su número. Cada línea de un comando lleva arriba un comentario que dice para qué es, y se explica parte por parte, con un dibujo de lo que conecta: tu terminal, Docker Compose, el contenedor que lo ejecuta y el clúster. Las palabras del glosario muestran su resumen al pasar el puntero o llegar con Tab, y su ficha con un clic, en todos los textos del curso. Treinta pósters para imprimir, en A2 o A3, tienen el panorama, sus partes y los valores por defecto en los colores del curso, en español y en inglés: se bajan desde la portada y desde Profundizá. Las preguntas frecuentes, con las dudas que aparecen en los laboratorios, se abren con el botón Preguntas o la tecla F. En los controles, ni la posición ni el largo de una opción delatan la respuesta; una opción incorrecta dice por qué no es e invita a probar otra, y la correcta da la explicación. El progreso queda en el navegador; en el sitio publicado, entrar con GitHub desde la portada de Prumathe lo guarda también en el servidor.

Los videos, desde la portada, son doce, de dos a cuatro minutos, y cada uno sigue un escenario de punta a punta: dos sobre el log y sus tópicos, tres sobre productores y consumidores, dos sobre Kafka Connect, uno sobre el lag, dos sobre Kafka Streams y dos sobre pruebas. La voz está en español, con subtítulos en los dos idiomas.

Cada lección combina modelo visual, explicación, laboratorio y control. El español usa voseo rioplatense. Los términos de configuración y las salidas de Kafka se conservan tal como aparecen en las herramientas reales.

## Start learning / Empezá

1. Open `index.html` / Abrí `index.html`.
2. Choose EN or ES, and a skin if you want one / Elegí EN o ES, y una apariencia si querés.
3. New to Kafka? Read [What Kafka is](what-kafka-is.html?lang=en) first. Then start with [lesson 00, Before you start](lessons/before-you-start.html?lang=en) / ¿Nuevo en Kafka? Leé primero [Qué es Kafka](what-kafka-is.html?lang=es). Después empezá por la [lección 00, Antes de empezar](lessons/before-you-start.html?lang=es).
   Lessons 24 to 27 are about Kafka Streams; [What Kafka Streams is](what-kafka-streams-is.html?lang=en) introduces them. / Las lecciones 24 a 27 tratan de Kafka Streams; las presenta [Qué es Kafka Streams](what-kafka-streams-is.html?lang=es).
4. Predict the outcome, manipulate the visual model, then run the Docker activity / Predecí el resultado, probá el modelo y después ejecutá la actividad Docker.
5. Explain your checkpoint answers aloud / Explicá en voz alta tus respuestas al control.

In the Classic, Dark and Projector skins the workspace fits the screen and does not scroll; on narrow screens, use the Visual / Explanation switch. The Reading skin turns each lesson into a scrolling page: model, the scenes, every lab step, the checkpoint and the references, in reading order. Reduced-motion preferences are respected.

En Clásico, Oscuro y Proyector el espacio de trabajo entra en la pantalla y no se desplaza; en pantallas angostas, alterná entre Modelo visual y Explicación. Lectura convierte cada lección en una página que se desplaza: modelo, las escenas, todos los pasos del laboratorio, el control y las referencias, en orden de lectura. Se respeta la preferencia de movimiento reducido.

## Run the labs / Ejecutá los laboratorios

Prerequisites: Docker Desktop or Docker Engine 25 or newer with Compose v2.20.2 or newer, Linux containers, roughly 8 GB available to Docker for the main lab (allow more for optional services), several GB of free disk and internet for the first image and dependency downloads. No host Java or Maven installation is required. Native ARM and x86 support depends on the pinned upstream images; the executed validation used Linux x86 containers on Windows Docker Desktop.

Requisitos: Docker Desktop o Docker Engine 25 o posterior con Compose v2.20.2 o superior, contenedores Linux, unos 8 GB disponibles para Docker en el laboratorio principal (reservá más para los opcionales), varios GB de disco e internet para la primera descarga. No necesitás instalar Java ni Maven en el host. La validación ejecutada usó contenedores Linux x86 en Docker Desktop para Windows.

```sh
docker compose version
docker version
cd labs
docker compose up -d --wait
docker compose run --rm lab help
```

Lesson 00 covers setup and prepares lab0, its own topic. Each later lab provides its own commands, all with the number of its lesson, and starts from zero: its first step removes everything the course left in Docker, earlier lessons and optional services included, then starts the cluster and the viewer empty and prepares that lesson's topics. Later lessons can be run independently after lesson 00; conceptual prerequisites still follow the course order.

La lección 00 cubre la puesta a punto y prepara lab0, su propio tópico. Cada lab posterior trae sus comandos, todos con el número de su lección, y arranca de cero: su primer paso borra todo lo que el curso dejó en Docker, lecciones anteriores y servicios opcionales incluidos, y después levanta el clúster y el visor vacíos y prepara los tópicos de esa lección. Después de la lección 00 podés ejecutar cualquier laboratorio por separado; los prerrequisitos conceptuales siguen el orden del curso.

```sh
# Pause without deleting data / Pausá sin borrar datos
docker compose --profile "*" stop

# Resume the main cluster / Retomá el clúster principal
docker compose up -d --wait
```

See [the lab guide](labs/README.md) for troubleshooting, resource boundaries and the cleanup that erases everything the course left in Docker. All examples are fictional. These configurations teach mechanisms; they are not production deployment templates.

The complete [Spring Boot example](labs/spring/README.md) accompanies [lesson 35](lessons/spring-java.html): `KafkaTemplate`, `@KafkaListener`, typed JSON events, group offsets and repeatable HTTP requests.

El [ejemplo completo de Spring Boot](labs/spring/README.md) acompaña la [lección 35](lessons/spring-java.html): publicación, consumo, JSON tipado, offsets y pedidos HTTP repetibles.

## Learning sequence / Secuencia

| Unit / Unidad | Lessons / Lecciones | Outcome / Resultado |
|---|---|---|
| 0. Start here / Antes de empezar | 00 | Distinguish simulation from execution and prepare the lab / Distinguir simulación de ejecución y preparar el lab |
| 1. Foundations / Cimientos | 01 to 04 | Run a cluster; distinguish records, topics, partitions and offsets / Levantar un clúster y distinguir sus piezas |
| 2. Moving events / Mover eventos | 05 to 10 | Choose keys; explain batching, groups and bookmarks; send, poll and commit with the Java clients / Elegir claves; explicar lotes, grupos y señaladores; enviar, hacer poll y confirmar con los clientes Java |
| 3. Resilience / Resistencia | 11 to 14 | Observe rebalances, replication and ISR; tell a retriable error from a permanent one / Observar rebalanceo, réplicas e ISR; distinguir un error reintentable de uno permanente |
| 4. Time and guarantees / Tiempo y garantías | 15 to 19 | Explain cleanup, replay, duplicate effects, idempotence and transactions / Explicar limpieza, replay, duplicados, idempotencia y transacciones |
| 5. Connecting systems / Conectar sistemas | 20 to 23 | Evolve contracts; run and configure connectors; use an outbox / Evolucionar contratos, correr y configurar conectores y usar un outbox |
| 6. The Kafka Streams library / La biblioteca Kafka Streams | 24 to 27 | Restore state, aggregate and join, handle late events, read tasks and threads / Restaurar estado, agregar y unir, manejar tardíos, leer tareas e hilos |
| 7. In production / En producción | 28 to 33 | Enforce ACLs, observe lag, use a console and the Kafka scripts, test without a cluster, deploy instances / Aplicar ACL, observar lag, usar una consola y los scripts de Kafka, probar sin clúster y desplegar instancias |
| 8. Putting it together / Todo junto | 34 to 35 | Survive an incident end to end; publish and consume with Spring / Resolver una falla de punta a punta; publicar y consumir con Spring |

Allow several sessions. Repeat experiments and write down predictions rather than racing through the pages. Completion is not a professional certification.

Reservá varias sesiones. Repetí experimentos y anotá predicciones en vez de correr por las páginas. Completar el curso no equivale a una certificación profesional.

## Versions / Versiones

Course 2.45.0, lab kit 3.6.0. The course pins **Apache Kafka 4.4.0** (brokers and clients) and **Spring Boot 4.2.1** on Java 21, and its text describes those versions. Kafka 4.4 is the current line, released on 22 October 2026. The whole course is reviewed against a newer baseline as a deliberate step, never by changing the pin in silence. Open-source support for the Spring Boot 4.2 line ends on 31 December 2027, according to [spring.io](https://spring.io/projects/spring-boot#support), consulted on 21 December 2026. The console of lesson 30, **Kafbat UI v1.5.0** (20 April 2026, the latest release when this version was prepared), is pinned by digest.

Curso 2.45.0, kit de laboratorio 3.6.0. El curso fija **Apache Kafka 4.4.0** (brokers y clientes) y **Spring Boot 4.2.1** sobre Java 21, y su texto describe esas versiones. Kafka 4.4 es la línea actual, publicada el 22 de octubre de 2026. La revisión de todo el curso contra una base más nueva es un paso deliberado, nunca un cambio silencioso de la versión fijada. El soporte open source de la línea 4.2 de Spring Boot termina el 31 de diciembre de 2027, según [spring.io](https://spring.io/projects/spring-boot#support), consultado el 21 de diciembre de 2026. La consola de la lección 30, **Kafbat UI v1.5.0** (20 de abril de 2026, la última versión publicada al preparar esta), está fijada por digest.

## Develop and publish / Editá y publicá

Node.js 18+ is only needed for maintenance and packaging. The course needs no server: on the published site, an optional one keeps the progress of the learners who sign in.

Node.js 18+ solo se usa para mantenimiento y empaquetado. El curso no necesita servidor: en el sitio publicado, uno opcional guarda el progreso de quienes entran con GitHub.

```sh
npm run build
npm run check
npm run preview
```

Preview: `http://127.0.0.1:4173`. `build` regenerates all lesson shells, bilingual notes, lab ZIP and `dist/`. Keep `assets/curriculum.js` as the curriculum source; lesson HTML is generated. No `npm install` is needed.

La vista previa abre en `http://127.0.0.1:4173`. `build` regenera páginas, apuntes bilingües, ZIP y `dist/`. La fuente del programa está en `assets/curriculum.js`. No hace falta `npm install`.

`npm run release` also creates `release/kafka-from-scratch.zip` (the complete portable course and source) and `release/cloudflare-pages.zip` (the deployable static website). Archives exclude caches, build targets and local test evidence.

`npm run release` también crea `release/kafka-from-scratch.zip` (curso portátil completo y código) y `release/cloudflare-pages.zip` (sitio estático publicable). Los archivos excluyen cachés, compilados y evidencia local de pruebas.

See [deployment instructions](docs/DEPLOYMENT.md), [teaching and maintenance notes](docs/TEACHING.md) (including how skins work and the version checklist), and [validation evidence](docs/VALIDATION.md).

## Folder independence / Independencia

Copy this entire folder to any location. All runtime paths are relative, with one exception: `404.html`, which the host serves for any missing address and therefore links to the site root. `dist/`, `release/` and `labs/**/target/` are generated local artifacts excluded from Git.

Copiá esta carpeta completa a cualquier ubicación. Todas las rutas de ejecución son relativas, con una excepción: `404.html`, que el servidor entrega para cualquier dirección inexistente y por eso enlaza a la raíz del sitio. `dist/`, `release/` y `labs/**/target/` son resultados locales excluidos de Git.

## License / Licencia

Course code and content by Andrés Landa, MIT license (see `LICENSE`). Apache Kafka, Apache Avro, PostgreSQL, Spring and the included dependencies retain their own licenses and trademarks. This is an independent educational project, not an Apache Software Foundation product.

Código y contenido del curso por Andrés Landa, licencia MIT (ver `LICENSE`). Apache Kafka, Apache Avro, PostgreSQL, Spring y las dependencias incluidas conservan sus propias licencias y marcas. Es un proyecto educativo independiente, no un producto de la Apache Software Foundation.

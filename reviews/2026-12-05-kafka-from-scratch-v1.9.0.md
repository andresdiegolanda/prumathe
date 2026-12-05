# Revisión de Kafka 1.9.0 contra el temario del examen de Kafka Developer

Fecha: 2026-12-05. Carpeta: [`kafka-from-scratch/`](../kafka-from-scratch/), la versión publicada (curso 1.9.0, kit 1.9.0). Esta revisión no mide si el curso es correcto, que ya tiene sus revisiones: mide si alcanza como base de conceptos para preparar después el examen Confluent Certified Developer for Apache Kafka. El criterio es doble: todo concepto que el examen pregunta tiene que estar, y lo que el examen no pregunta se reduce o sale. No corrige nada: termina en una propuesta de índice.

Cada hallazgo dice cómo se estableció: **[LEÍDO]**, al leer el archivo citado; **[EJECUTADO]**, al correr algo en esta revisión; **[FUENTE]**, contrastado con la documentación oficial; **[NO VERIFICADO]**, sin confirmar, con el motivo.

## Veredicto

[LEÍDO] El curso cubre bien lo que el examen llama fundamentos y las garantías de entrega: registro, particiones, claves, grupos, offsets, replicación, durabilidad, retención, compactación, idempotencia y transacciones. Le falta entera una de las seis secciones del examen (pruebas de aplicaciones) y cubre a medias Connect, Streams y observabilidad. La causa es de formato: los laboratorios corren comandos ya hechos, así que el curso nunca muestra el cliente Java, la Admin API ni las herramientas de línea de comandos, que el temario nombra una por una. Y dedica seis lecciones a temas que el temario no pide o excluye. Con nueve lecciones nuevas, cinco que salen, dieciséis que cambian una escena y una decisión sobre Spring, el curso queda alineado sin dejar de ser un curso de conceptos.

## Qué se revisó

- [FUENTE] El temario oficial de Confluent, de abril de 2025: seis secciones con su peso, 20 conocimientos, 18 tareas y seis exclusiones. Para fijar el nivel de detalle dentro de cada área, los índices de tres cursos que el propio temario recomienda: Apache Kafka 101, Kafka Connect 101 y Kafka Streams 101.
- [LEÍDO] Las 31 lecciones en inglés: 93 escenas, 93 preguntas con su explicación y 140 pasos de laboratorio; el glosario de 46 términos, el README y TEACHING. El español no se releyó: tiene el mismo contenido.
- [EJECUTADO] La presencia de 106 términos del examen, lección por lección, sobre el texto del curso; y qué partes de la API de Kafka usa el código del kit.
- [NO VERIFICADO] Qué pregunta el examen en concreto: sus preguntas no son públicas. "Lo que se pregunta" se toma del temario, que avisa que sus ejemplos no son una lista completa.

## Cobertura por sección

| Sección del examen | Peso | Lecciones | Estado |
| --- | --- | --- | --- |
| 1. Fundamentals | 23 % | 01 a 05, 10, 11, 13, 14 | Cubierta; faltan detalles |
| 2. Application Development | 28 % | 06 a 09, 15 a 18, 23 | Parcial: las garantías sí; el cliente Java, su ajuste, los errores, la compresión, la Admin API y el cliente seguro, no |
| 3. Kafka Streams | 12 % | 21, 22 | Parcial |
| 4. Kafka Connect | 15 % | 19, 20 | Parcial |
| 5. Application Testing | 8 % | ninguna | Ausente |
| 6. Application Observability | 13 % | 24, 08 | Parcial |

## Lo que falta

Cada punto cita el temario [FUENTE] y dice qué tiene hoy el curso [EJECUTADO].

1. **"Test Apache Kafka client applications"** (sección 5). Nada: ni `MockProducer`, ni `MockConsumer`, ni `TopologyTestDriver`, ni cuándo hace falta un broker real.
2. **"Fluency in programming languages such as Java"**. Ninguna lección muestra código del cliente: no aparecen `ProducerRecord`, `poll()`, `commitSync` ni `commitAsync`. El código del kit sí los usa (`Producing.java`, `Consuming.java`), pero el lector solo corre comandos ya hechos.
3. **"Work with Apache Kafka from the command line"** y **"Understand the Admin API"**. Tres herramientas nativas en todo el curso (`kafka-consumer-groups.sh`, `kafka-metadata-quorum.sh`, `kafka-features.sh`); nunca `kafka-topics.sh`, los clientes de consola, `kafka-configs.sh` ni `kafka-acls.sh`. La Admin API se nombra una vez, de pasada, en la lección 25.
4. **"Error handling (retryable v. non-retryable)"**. Sin clasificación. El curso nombra dos excepciones (`TopicAuthorizationException` y `ClusterAuthorizationException`) y el error `NotEnoughReplicas`.
5. **"Understand compression"**. La palabra aparece dos veces en la 06 y dos en la 26; nunca `compression.type`, un códec ni dónde se comprime y se descomprime.
6. **"Client configuration and tuning (batching and parallelism)"**. Están `batch.size`, `linger.ms`, `acks` y `delivery.timeout.ms`. Faltan `buffer.memory`, `max.block.ms` y `max.in.flight.requests.per.connection`; del consumidor, `fetch.min.bytes` y `max.poll.records` solo aparecen como opción incorrecta de una pregunta. Faltan las estrategias de asignación, la membresía estática, `session.timeout.ms` y `heartbeat.interval.ms`.
7. **"Connect to a secured Apache Kafka cluster"** y **"Data security (encryption)"**. La 23 explica autenticación, autorización y cifrado como ideas, pero no la configuración del cliente: `security.protocol`, el mecanismo SASL, truststore y keystore.
8. **"Configure and deploy connectors"**. La 19 corre un conector de archivo en modo standalone. Faltan la configuración de un conector (`connector.class`, `tasks.max`, conversores por conector), el modo distribuido en la práctica, la API REST para crear y pausar, las transformaciones (SMT) y la tolerancia a errores con su cola de mensajes muertos: todos son módulos de Kafka Connect 101.
9. **"Write Apache Kafka streams applications"**. La 21 y la 22 dan topología, KStream y KTable, estado con changelog, repartición, ventanas tumbling, gracia y joins. Faltan, de los módulos de Kafka Streams 101: las operaciones sin estado por nombre, las agregaciones (`aggregate`, `reduce`), GlobalKTable, las ventanas hopping y de sesión, los Serdes, el manejo de errores, hilos y tareas con réplicas standby, y las consultas interactivas.
10. **"Serialization formats (Avro, JSON, Proto)"** y **"Understand serialization and deserialization (SerDe)"**. Avro y JSON, sí; Protobuf, nunca. El registro de esquemas aparece como idea: no dice cómo viaja el identificador del esquema en el mensaje, qué es un subject ni quién se actualiza primero en cada modo de compatibilidad.
11. **"Deploy Apache Kafka clients"** y **"Deploy applications including KStreams for example: Docker/Kubernetes"**. Nada: el curso usa Docker para su laboratorio, pero no trata cómo se despliega una aplicación cliente.
12. **"Application metrics"** y **"Monitor applications"**. La 24 enseña a razonar y lista métricas del broker; del cliente solo aparecen `batch-size-avg` y `records-per-request-avg`, en la 06. Nunca JMX.
13. **Detalles de fundamentos.** High watermark está en el glosario y no en una lección; la elección de líder unclean, los tipos de timestamp por nombre y el tamaño máximo de mensaje no aparecen.

## Lo que sobra

[FUENTE] El temario excluye "Administer and deploy Kafka", "Infrastructure provisioning", "Networking", "System specific connectors", "Plugins and extensions" y los componentes de Confluent (RBAC, ksqlDB, CFK). [LEÍDO] Contra eso:

- **12, KRaft.** El cuórum de controladores, el log de metadatos y `kafka-metadata-quorum.sh` son administración del clúster. Alcanza una escena dentro de replicación: quién elige al líder.
- **25, la consola.** Kafbat UI es una herramienta de terceros.
- **26, escalado.** Estimar almacenamiento y reasignar réplicas son aprovisionamiento y administración. La clave caliente, que sí importa, ya está en la 05 y en la 24.
- **27, espejado.** MirrorMaker 2, RPO y RTO son recuperación entre clústeres.
- **28, share groups.** El temario no los nombra y es anterior a que salieran de vista previa. [NO VERIFICADO] Si el examen ya los pregunta. La 07 ya los menciona en una explicación; eso alcanza.
- **30, Spring.** El temario pide el cliente en Java, Python o C# y no nombra Spring. Es la lección que más pesa de las que sobran (unidad propia y un proyecto completo en el kit) y la que más le sirve al lector al que apunta Prumathe: por eso queda como decisión.
- **Menores.** Los listeners anunciados de la 01, el almacenamiento por niveles de la 13, la lista de métricas de salud del broker de la 24 y el protocolo nuevo de grupos como escena entera de la 09.

## Propuesta de índice

**Quedan como están (9):** 00, 02, 04, 07, 11, 14, 15, 17 y 29.

**Salen (5):** 12, 25, 26, 27 y 28. **Decisión (1):** 30.

**Cambian una escena o una pregunta (16):**

| Lección | Entra | Sale |
| --- | --- | --- |
| 01 primer clúster | bootstrap y metadatos vistos desde el cliente | detalle de listeners anunciados |
| 03 registro | tipos de timestamp por nombre; serializador y deserializador como configuración del cliente | |
| 05 claves | clave nula y particionador sticky; particionador propio; clave caliente | |
| 06 productor | compresión: `compression.type`, códecs, dónde se comprime; `buffer.memory` y `max.block.ms` | |
| 08 offsets | `__consumer_offsets`; commit automático, `commitSync` y `commitAsync` | |
| 09 rebalanceos | estrategias de asignación, rebalanceo cooperativo, membresía estática, `session.timeout.ms` | el protocolo nuevo queda en una frase |
| 10 replicación | el controlador, high watermark, elección de líder unclean | |
| 13 retención | | almacenamiento por niveles |
| 16 idempotencia | `max.in.flight.requests.per.connection` y el orden bajo reintentos | |
| 18 esquemas | subject, identificador del esquema en el mensaje, Protobuf y JSON Schema, quién se actualiza primero | |
| 19 Connect | MirrorMaker 2 en una frase | |
| 20 CDC y outbox | CDC como conector fuente: foto inicial y después el log | |
| 21 Streams | operaciones sin estado por nombre; Serdes | |
| 22 ventanas | hopping, sliding y sesión | los joins pasan a la lección nueva de estado |
| 23 seguridad | la configuración del cliente: `security.protocol`, SASL, truststore, mTLS; cifrado en tránsito y en reposo | |
| 24 operación | métricas del cliente por nombre y JMX | lista de métricas del broker |

**Nuevas (9):**

| Lección | Cubre | Punto que cierra | Laboratorio |
| --- | --- | --- | --- |
| El productor en Java | `ProducerRecord`, `send` con futuro y con callback, `flush`, `close` | 2 | lee `Producing.java` del kit y corre lo que ya existe |
| El ciclo del consumidor en Java | `subscribe` y `assign`, `poll`, commit, `seek`, revocación, un hilo por consumidor, cierre; `fetch.min.bytes`, `max.poll.records` | 2, 6 | lee `Consuming.java` |
| Reintentar o rendirse | errores reintentables y no reintentables en productor y consumidor; mensaje demasiado grande; mensaje envenenado | 4, 13 | comando nuevo que provoca uno de cada tipo |
| Admin API y línea de comandos | crear, describir y alterar con `Admin`; `kafka-topics.sh`, clientes de consola, `kafka-consumer-groups.sh`, `kafka-configs.sh`, `kafka-acls.sh` | 3 | herramientas del broker, sin código nuevo |
| Configurar y desplegar un conector | modo distribuido, API REST, `tasks.max`, conversores, SMT, tolerancia a errores | 8 | Connect distribuido en el kit |
| Estado, agregaciones y joins | `aggregate`, `reduce`, GlobalKTable, joins, consultas interactivas | 9 | comando nuevo de Streams |
| Streams por dentro | tareas, hilos, réplicas standby, manejo de errores | 9 | comando nuevo de Streams |
| Probar sin clúster | `MockProducer`, `MockConsumer`, `TopologyTestDriver`; cuándo hace falta un broker | 1 | módulo de pruebas en el kit |
| Desplegar una aplicación cliente | configuración por entorno, cierre ordenado, instancias y particiones, reinicios, estado de Streams | 11 | con el propio `compose.yaml` |

El curso pasa de 31 lecciones a 35 si Spring queda, o a 34 si sale. El glosario pierde KRaft, cuórum, RPO y RTO y share group, y gana los términos de las lecciones nuevas. El kit pierde los servicios de la consola, el espejo y el broker de share groups.

## Vigencia

[FUENTE] El curso fija Kafka 4.1.2. La página de descargas de Apache Kafka lista como mantenidas 4.4.0, 4.3.2 y 4.2.2, y 4.1.2 entre las archivadas. El temario no fija una versión. Una reestructura que vuelve a correr todas las suites es el momento de pasar a una línea mantenida.

## Prioridad

Primero, tres decisiones: qué pasa con Spring, si share groups sale del todo, y si la versión de Kafka se mueve en esta misma pasada. Después, en orden de costo: las cinco bajas y los dieciséis cambios de escena, que no tocan el kit; las tres lecciones nuevas que se apoyan en lo que el kit ya tiene (productor, consumidor, Admin y línea de comandos); y las seis que piden trabajo en el kit, con sus suites. Cada lección nueva son tres escenas, tres preguntas y sus pasos en los dos idiomas, un modelo visual, sus paradas en el panorama y su entrada en VALIDATION.

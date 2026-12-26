# Versiones y fuentes

Revisiones citadas: [Kafka](../../reviews/2026-10-17-kafka-from-scratch-v1.0.0.md), [Docker y Kubernetes](../../reviews/2026-10-18-docker-kubernetes-from-scratch-v1.0.0.md) y [GitHub](../../reviews/2026-10-18-github-from-scratch-v1.0.0.md), todas sobre la 1.0.0 de cada curso.

### Fijar versiones, sí; fijar algo vencido, no

Al fijar una versión se mira su fin de soporte y cuál es la línea vigente. Si se fija algo que vence pronto, se dice con la fecha.

Origen: Docker y Kubernetes fijaba Kubernetes 1.34, con fin de vida nueve días después de la revisión, y una imagen de Python de catorce meses (§5.1 y §5.2); Kafka usaba Spring Boot 3.5.16, la última versión open source de una línea cuyo soporte open source ya había terminado (§5.2).
Control: en cada revisión, la fecha de fin de soporte de cada versión fijada, con su fuente.

### Lo que el curso dice de un producto vale para su versión, y lo aclara

Si algo cambió después de la versión fijada, la lección lo dice en una frase: lo que vale en la versión del curso y desde cuándo es distinto.

Origen: Kafka enseñaba los share groups como preview, que lo son en 4.1 (la versión del curso), cuando desde 4.2 son production-ready (§5.1).
Control: en cada revisión, las novedades de las versiones posteriores a la fijada.

### Las dependencias de los ejemplos y de los workflows también vencen

Origen: las actions de los workflows y de un ejemplo del curso de GitHub corrían sobre Node 20, ya retirado de los runners (GitHub §4.1, Docker y Kubernetes §5.3).
Control: en cada versión del curso, revisar las versiones de los workflows y de los ejemplos.

### La versión del curso se declara en un lugar y el resto se controla

Un archivo la declara (con la fecha y las versiones de producto) y la interfaz y los apuntes la leen de ahí. Los archivos que no pueden leerla (`package.json`, etiquetas de imagen, `pom.xml`) se controlan con `check.mjs`, y la lista de lugares queda en el `docs/TEACHING.md` del curso.

Origen: en Kafka, la versión y la fecha vivían en cinco lugares escritos a mano (§4.3 y §7.4).
Control: `check.mjs`.

### Cada lección enlaza la fuente que trata su tema

Una fuente por lección, la más afín, y todas las URL abiertas antes de publicar; las redirigidas se reemplazan por su destino.

Origen: lecciones de Docker y Kubernetes enlazadas a páginas que no trataban su tema (§4.13) y una URL redirigida en GitHub (§4.9).
Control: abrir todas las URL de `reference.js` en cada revisión.

### Una decisión técnica sin explicar se explica o se cambia

Origen: en Kafka, compilar para Java 17 dentro de una imagen de Java 21 y los brokers como root, sin una línea que dijera por qué (§5.3 y §4.9).
Control: revisión de lectura de Dockerfile, compose y build.

### Si el framework va una revisión atrás del protocolo, se practica con el framework y se mira la vigente en el cable

Cuando la especificación vigente todavía no está en el framework del público, las prácticas usan la revisión que el framework implementa, lo dicen, y una lección compara las dos en el cable con un servidor que hable la vigente.

Origen: LLMs, RAG y MCP 1.0.0: MCP 2026-07-28 vigente, Spring AI 2.0.1 en 2025-11-25; la lección 21 compara las dos con un servidor del SDK de TypeScript v2.
Control: la lección de revisiones y la revisión de versiones de cada entrega.

### El kit tiene su propia versión, y sube solo cuando cambia

La versión del curso cuenta lo que ve quien cursa; la del kit, lo que corre en su máquina. Si la etiqueta de una imagen sigue a la versión del curso, cada versión tiene que aclarar que el kit no cambió, y lo que una suite probó queda dicho sobre una etiqueta que ya no existe.

Origen: de la 1.7.0 a la 1.9.0 de Kafka, las etiquetas `kafka-course-lab` y `kafka-course-spring` subieron tres veces sin que cambiara el kit, y cada entrada de VALIDATION tuvo que aclararlo; lo mismo pasó con la etiqueta del visor en Docker y Kubernetes y en LLMs, RAG y MCP ([CHANGELOG](../../CHANGELOG.md), 2026-11-19).
Control: el `check.mjs` del curso compara las etiquetas de imagen y el README del kit con `kit` de `assets/curriculum.js`. Que el kit no cambie sin subir su versión todavía se revisa a mano (card en el [`tablero.md`](../../tablero.md)).

### Un paso que habilita una función deja de valer cuando la función viene activada

Al subir la versión del producto, los pasos que encienden algo que antes era optativo se corren primero: lo que era habilitar puede volverse un pedido inválido. El paso pasa a mostrar el estado, y la lección dice desde qué versión cambió.

Origen: Kafka 1.11.0. Con Kafka 4.4.0, `kafka-features.sh upgrade --feature share.version=1` falla porque un clúster nuevo ya arranca en el nivel 2 y el pedido es bajar de nivel; fue el único de los 140 pasos que cambió ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: la suite `integrations`, que ahora lee el nivel en vez de pedirlo.

### Una versión se cambia por su texto completo, no por el número suelto

Al subir una versión se reemplaza el texto que la nombra entero (`kafka-course-lab:1.12.0`, `kit: '1.12.0'`), nunca el número solo: otra dependencia puede tener el mismo número. Después se lee el diff línea por línea.

Origen: Kafka, kit 1.13.0. El kit llegó a 1.12.0, el mismo número que Avro en `labs/pom.xml`; el reemplazo del número suelto subió también Avro. Se vio en el diff antes de construir la imagen.
Control: el diff de la subida de versión; `npm run check` compara las etiquetas del kit, no las dependencias.

### Un nombre se escribe como lo escribe la fuente oficial

Un estado, una configuración o una operación se nombra como lo nombra la documentación oficial, no como aparece en el código del producto ni como se recuerda. Si la documentación no lo nombra, el dibujo lo describe con palabras en lugar de inventarle un nombre.

Origen: Kafka 2.5.0. La maqueta de la lupa de transacciones usó los nombres de estado del código del coordinador (Ongoing, PrepareCommit, CompleteCommit); KIP-98, el diseño publicado, escribe PREPARE_COMMIT y COMMITTED, y no nombra el estado de una transacción abierta. La lupa usa los nombres de KIP-98 y describe el resto ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: la entrada de VALIDATION de cada versión nombra la fuente de los datos que agrega; el contraste de cada nombre con su fuente es revisión.

### El temario de un examen se lee en su página oficial, con un navegador, y se guarda con dirección y día

Los datos de un examen (preguntas, tiempo, nota, temas y objetivos) salen de la página de quien lo toma y se guardan en el curso con su dirección y el día de lectura. Si la página solo se arma en un navegador, se abre en uno y se copia el texto de cada tema; lo que no dice ese día se anota como no confirmado, nada se completa de memoria, y se relee antes de cada publicación.

Origen: java-developer-certification 0.1.0. La página del examen de Oracle arma la ficha con JavaScript y despliega cada tema con un clic: un pedido sin navegador devuelve una página vacía, y la dirección anterior del examen estaba en mantenimiento. El precio, el idioma, el peso de cada tema y la política de reintentos no figuraban ese día ([VALIDATION](../../java-developer-certification/docs/VALIDATION.md)).
Control: `assets/exam.js` lleva `source` y `read`, y el `check.mjs` del curso falla si una lección nombra un objetivo que el temario no tiene o si un objetivo queda sin lección.

### Lo que cambió después empieza por lo que desmiente a la lección

Cuando el curso fija una línea vieja, cada lección se relee contra las notas de versión preguntando qué línea de su texto, de su laboratorio o de sus preguntas da otro resultado hoy. Eso va primero; una novedad que no toca lo enseñado no va. Cada dato lleva una fuente que lo dice, también el de la versión en que cambió.

Origen: Spring desde cero 1.0.0. La lección 16 enseña que un ciclo con setters arranca y contaba una novedad ajena, sin decir que Spring Boot 2.6 lo prohíbe; la 51 no decía que su tercera pregunta tiene hoy otra respuesta. Siete lecciones citaban una página que no decía el dato o desde cuándo ([revisión](../../reviews/2026-12-26-spring-from-scratch-v1.0.0.md)).
Control: revisión: por cada lección, la fuente abierta y cada frase buscada en ella.

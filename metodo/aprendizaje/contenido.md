# Contenido y didáctica

Revisiones citadas: [Kafka](../../reviews/2026-10-17-kafka-from-scratch-v1.0.0.md), [Docker y Kubernetes](../../reviews/2026-10-18-docker-kubernetes-from-scratch-v1.0.0.md) y [GitHub](../../reviews/2026-10-18-github-from-scratch-v1.0.0.md), todas sobre la 1.0.0 de cada curso.

### Cada lección repite el mismo ciclo y cada escena nombra su límite

Modelo, predicción, experimento real, explicación y control, igual en todas las lecciones, para que quien cursa sepa qué hacer sin instrucciones nuevas. Cada escena cierra con una regla que dice qué no implica lo que se vio ("aceptación de API no es convergencia", "readiness no es liveness").

Origen: las tres revisiones lo señalan como lo que sostiene a cada curso (Kafka §1, Docker y Kubernetes §6.1, GitHub §6.1).
Control: revisión de lectura.

### Una lección 00 separa la puesta a punto del primer concepto

La 00 presenta el método y deja la máquina lista sin crear nada de práctica; la 01 ya enseña. El avance guardado se indexa por slug, no por posición, para que insertar una lección no reasigne el progreso de nadie.

Origen: Kafka 1.2.0 agregó la 00 después de publicado y tuvo que migrar las claves numéricas del avance a slugs y desplazar los 46 índices del glosario ([CHANGELOG](../../CHANGELOG.md), 2026-10-18).
Control: `check.mjs` verifica la unidad de cada lección y la numeración generada; después de insertar una lección, revisar los índices del glosario.

### Lo que identifica una lección va por slug, nunca por posición

Avance guardado, migraciones, unidades, glosario y cualquier tabla que relacione algo con una lección: por slug o con un dato declarado, no calculado por posición. Insertar una lección en el medio mueve todos los números que siguen. Vale también para una frase que manda a otra lección: el número sale de una tabla por slug, no se escribe a mano.

Origen: Kafka 1.6.0 insertó la lección 25 y encontró tres cosas atadas a posiciones: las unidades se calculaban de a cuatro, la migración del avance de la 1.1 calculaba el slug por posición (con la inserción habría acreditado lecciones equivocadas) y el glosario y la tabla del visor usaban números ([CHANGELOG](../../CHANGELOG.md), 2026-10-20). Kafka 2.0.0 renumeró el curso y una frase del visor siguió mandando a la lección 09 por los rebalanceos, que habían pasado a la 11: el reemplazo buscaba el número entre paréntesis y esa frase lo llevaba después de una coma ([CHANGELOG](../../CHANGELOG.md), 2026-12-06). Esa misma renumeración actualizó las paradas del panorama y no sus 34 fichas de zonas, piezas y elementos, que quedaron mandando a otras lecciones: la de las réplicas seguidoras, al ciclo del consumidor; Kafka 2.2.0 las corrigió y pasó el panorama a slugs ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: `check.mjs` verifica el tamaño de cada unidad, compara con el currículo la tabla del visor y la de las lecciones que sus frases citan, y falla si una frase del visor nombra una lección por número; el de Kafka falla también si el panorama nombra una lección por número. Después de insertar, revisar los índices del glosario y recorrer las lecciones movidas.

### Una página "Qué es" de cinco minutos, fuera de la numeración

Qué es, de dónde salió (línea de tiempo con fechas contrastadas), dónde encaja según la documentación oficial, dónde no según el criterio del curso (dicho como criterio), cinco preguntas para decidir y las fuentes. Se llega desde la portada, la ayuda y la lección 00, y abre los apuntes.

Origen: Kafka 1.3.0; Docker y Kubernetes 1.2.0 y GitHub 1.2.0 repitieron el patrón.
Control: `check.mjs` exige cada cadena en los dos idiomas, los hitos, las columnas de la tabla y fuentes https.

### Tres preguntas por lección, con distractores que son errores reales

La primera nombra la distinción central; las otras dos la prueban desde otro ángulo (una configuración, una falla, un número). Un distractor tiene que poder defenderlo alguien que leyó mal la lección, nunca un chiste. La explicación aparece acierte o no.

Origen: Kafka tenía un control por lección y distractores que no distraían, como "From the browser cache"; con dos opciones reales la recuperación es casi nula (Kafka §6.2).
Control: revisión de lectura de cada distractor.

### La posición de la respuesta correcta no sigue un patrón

Ni fija ni rotando: una rotación se descubre y se responde sin leer.

Origen: Docker y Kubernetes rotaba la respuesta correcta con período tres en las 25 lecciones (§4.10).
Control: el `check.mjs` de Docker y Kubernetes rechaza un patrón; llevar ese control a cada curso nuevo.

### Un concepto, un nombre, en todo el curso

Cada concepto tiene un solo nombre en español desde la primera lección hasta el glosario. Si en la práctica se dice en inglés (merge, fetch, readiness, tag, label, scheduling, healthy), queda en inglés. Nunca la misma palabra en español para dos conceptos.

Origen: "etiqueta" para tag y para label, "disponibilidad" para readiness y availability, "integrar" y "merge" alternando a mitad del curso (Docker y Kubernetes §4.11, GitHub §4.5 y §4.6). Kafka 2.4.0, al armar un glosario común para las lecciones y el panorama, encontró que el panorama decía heartbeat, gracia, tiempo del flujo, bloquea y log end offset donde las lecciones dicen latido, tolerancia, hora del flujo, exclusión y offset final; el panorama pasó a los nombres de las lecciones.
Control: el glosario se arma antes que las lecciones, y cada término se revisa contra él.

### Los nombres del código no se traducen

Eventos, propiedades, clases y salidas quedan como los imprime la herramienta, también en español.

Origen: la lección 02 de Kafka en español traducía `OrderPlaced` mientras el laboratorio lo imprimía en inglés (Kafka §4.4).
Control: revisión de lectura contra las salidas del laboratorio.

### Lo esperado tiene que verse en la salida real

Cada paso dice qué va a observar quien cursa, y eso tiene que estar en lo que el comando imprime, no en lo que hace por dentro.

Origen: un caso en cada curso: un `<null>` que el comando no imprime (Kafka §4.1), un servicio que `docker compose config` omite por su perfil (Docker y Kubernetes §4.6), un README con 09:00 que ninguna actividad había creado (GitHub §4.3).
Control: la suite compara cada salida esperada con la real; lo que no se puede comparar se ejecuta a mano y se mira.

### Las actividades encadenadas se recorren enteras y en orden

Si una actividad depende del estado que dejó otra, se recorre la cadena completa: un paso no puede pedir observar algo que otro ya resolvió, y lo que una lección deja abierto se cierra en alguna.

Origen: GitHub pedía ver un bloqueo en un PR que la lección anterior dejaba en verde, y acumulaba PR abiertos sobre la misma línea (§4.4 y §6.5).
Control: un recorrido completo, en orden, antes de publicar.

### Ningún concepto se usa antes de presentarlo

Origen: Docker y Kubernetes usaba el Service una lección antes de presentarlo (§6.4).
Control: revisión de lectura en orden.

### Cada práctica deja evidencia nueva y cierra lo que abre

Una práctica que repite la demostración de otra no agrega nada; un objeto que se crea se usa y se observa.

Origen: Docker y Kubernetes repetía en imágenes la demostración de la lección 01 y en la integradora la de la 16, y creaba un Secret que ningún Pod consumía (§6.2 y §6.3).
Control: revisión de lectura de las prácticas, una contra otra.

### Cuando un laboratorio se aparta de lo que enseña, lo dice

Si una práctica desactiva algo que el curso recomienda, o elige una configuración distinta, el texto del paso explica por qué; esa razón suele ser contenido en sí misma.

Origen: Kafka desactivaba la idempotencia en la lección de ACL sin decirlo, mientras otras lecciones enseñaban a dejarla activada (§6.8).
Control: revisión de lectura del código del laboratorio contra el texto.

### La integradora es una revisión de un sistema, no un comando exitoso

Pide justificar decisiones con la salida como prueba: qué se eligió, qué límite tiene, qué pasa con los efectos externos.

Origen: la integradora de Kafka (su `docs/TEACHING.md`) y la de Docker y Kubernetes, que repetía una práctica en vez de pedir evidencia nueva (§6.2).
Control: rúbrica de la integradora.

### Lo que requiere una cuenta tiene alternativa, y la evidencia se distingue

Tres clases de evidencia, separadas en el texto: modelo ilustrativo, experimento local con aserciones, y actividad en el servicio (con un caso de estudio si no hay cuenta o función). El avance es una declaración de quien cursa, no una detección.

Origen: GitHub 1.0.0, donde seis actividades dependen de una cuenta y de su plan (§6.1 y su `docs/TEACHING.md`).
Control: revisión de lectura; nada se presenta como ejecutado sin aserción.

### No se publican tiempos estimados sin medirlos

Origen: criterio del curso de GitHub; la medición de tiempos por lección sigue como card del [`tablero.md`](../../tablero.md).
Control: revisión de lectura.

### Un modelo chico se muestra como es

Sus respuestas repiten reglas del prompt, mezclan idiomas y a veces afirman acciones que no ocurrieron. El texto lo presenta como dato medido y enseña a juzgar con el registro de llamadas y los resultados, no con la respuesta. Una mitigación que falla en la medición se cuenta como falló.

Origen: LLMs, RAG y MCP 1.0.0, lecciones 18 (el juez y los controles), 19 (la regla que no alcanzó), 24 (un cierre afirmado que no ocurrió) y 25.
Control: revisión de lectura contra los logs de medición.

### Cada credencial se cuenta con su lugar y su reloj

Un token, una clave o una cookie se explican diciendo quién los emite, dónde esperan en cada momento y cuándo dejan de servir. Lo que pasa antes de la app también cuenta: en un equipo unido a la identidad corporativa, el inicio de sesión del sistema ya consiguió una credencial antes de que el usuario abra nada.

Origen: Microsoft Entra 1.2.0, lección 10 y recorridos L, M y N del panorama; cada token, clave y cookie del panorama tiene su lista de dónde está, momento a momento ([CHANGELOG](../../CHANGELOG.md), 2026-11-14).
Control: `check.mjs` valida cada entrada de esa lista; que cada elemento la tenga se revisa a mano.

### El índice se contrasta con lo que el lector va a rendir, término por término

Si el curso va a servir de base para una certificación, se baja el temario oficial y se cuenta, lección por lección, qué nombres del temario aparecen en el texto. Lo que el temario pide entra; lo que no pide se reduce o sale.

Origen: Kafka 1.9.0. El curso cubría los conceptos pero casi no nombraba configuraciones, excepciones ni herramientas, y una sección entera del examen no tenía lección ([revisión](../../reviews/2026-12-05-kafka-from-scratch-v1.9.0.md)).
Control: revisión contra el temario, con el conteo de términos por lección.

### Un comando ya hecho enseña el efecto y esconde la API

Cuando todos los pasos del laboratorio llaman a un cliente propio, el lector ve qué pasa pero no qué se escribe. Alguna lección tiene que mostrar el código y las herramientas nativas que ese cliente envuelve.

Origen: Kafka 1.9.0. Sus 140 pasos corren comandos propios; ninguna lección mostraba `ProducerRecord`, `poll()` ni `kafka-topics.sh`, aunque el código del kit los usa ([revisión](../../reviews/2026-12-05-kafka-from-scratch-v1.9.0.md)).
Control: revisión, contando las herramientas nativas y las clases de la API que nombran las lecciones.

### Un dibujo que resume el curso explica lo que dibuja

Cada cosa que el panorama dibuja dice a la vista qué es y tiene su ficha. Un carril con un rótulo de dos letras o un casillero vacío no le enseñan nada a quien todavía no sabe qué es una partición o un mensaje. Lo que una pieza muestra adentro (las particiones, los mensajes con su offset y su clave, los offsets confirmados) es contenido, no decoración, y el primer recorrido define cada término la primera vez que aparece.

Origen: Kafka 2.1.1. El tópico de pedidos era tres carriles rotulados P0, P1 y P2 con casilleros sin nombre, y ninguna ficha decía qué era cada cosa. Kafka 2.2.0 dibuja cada partición con su líder y sus seguidoras, cada mensaje con su offset y su clave y un mensaje abierto con su valor, su timestamp y sus cabeceras, con una ficha para cada una de esas cosas ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: la validación del motor exige cada ficha completa en los dos idiomas; que el dibujo alcance para aprender lo básico se revisa leyéndolo sin abrir una lección.

### Lo que un recorrido cuenta que cambia, el dibujo lo muestra cambiando

Si una parada dice que algo se borra, se mueve o se reemplaza en lo que el dibujo muestra, el dibujo cambia en esa parada. Cada mecanismo tiene su propio recorrido, sin mezclarlo con otro. Antes de dar el panorama por completo, se listan los mecanismos que las lecciones enseñan y se busca el recorrido de cada uno.

Origen: Kafka 2.2.0. La retención estaba en el panorama, en un recorrido que también contaba la compactación, pero solo en palabras: el tópico dibujado seguía igual, y al recorrerlo se la buscó como un escenario que faltaba. Kafka 2.3.0 le da un recorrido a cada una, con los segmentos y los mensajes borrados en el dibujo, y suma los mecanismos que no tenían recorrido: encontrar al líder, los cambios de un grupo, el reintento idempotente y un mensaje que no se puede leer ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: la pasada de navegador cuenta, en cada parada, los mensajes borrados que muestra el dibujo; la lista de mecanismos contra recorridos es revisión.

### Una parada muestra un comando de su propia lección

El comando que una parada del panorama ofrece para probarla está en la lección que nombra, porque quien sigue el enlace busca ahí ese paso.

Origen: Kafka 2.2.0. Tres paradas nombraban una lección y mostraban el comando de otra, aunque el `docs/TEACHING.md` del curso dice que cada parada da el comando de su lección. El mismo control encontró casos en Docker y Kubernetes, Microsoft Entra y GitHub, que tienen su card en [`tablero.md`](../../tablero.md).
Control: el `check.mjs` de Kafka falla si una parada muestra un comando que su lección no da.

### Todo lo que nombra el panorama se explica a un paso

Cada concepto y cada configuración que nombra un texto del panorama está en el glosario del curso, que es uno solo para las lecciones y el panorama, con el nombre que usan las lecciones; la palabra se enlaza con un resumen al pasar el mouse y su ficha con un clic. Un concepto que se entiende mejor dibujado tiene su figura en el glosario.

Origen: Kafka 2.3.0. La parada que rutea el pedido decía murmur2 y módulo 3 sin explicarlos, y las lecciones tenían un glosario de 42 términos que el panorama no usaba y que nombraba distinto algunas cosas. Kafka 2.4.0 armó un glosario común de 106 términos, 69 con figura, y el panorama pasó a los nombres de las lecciones ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: la validación del motor exige cada término completo en los dos idiomas y ninguna palabra de dos términos; el `check.mjs` de Kafka exige que la parada del particionador enlace sus términos y cuenta los términos que nombran las paradas. Que no quede un concepto sin término es revisión: se leen los textos del panorama buscando cada palabra que alguien que llega no conoce.

### Cómo funciona una pieza por dentro va en una lupa, no en la escena

La escena muestra qué es cada pieza y qué guarda; el mecanismo de adentro, paso a paso, va en una lupa al lado de la pieza, que se abre desde su botón o desde las paradas que lo cuentan. Cargar la escena con el detalle de cada pieza la vuelve ilegible, y una caja sola no explica un mecanismo.

Origen: Kafka 2.5.0. El coordinador de transacciones y las réplicas eran una caja con un nombre: los recorridos decían qué pasaba ahí, pero no cómo. Nueve lupas, con 43 pasos, mostraron por dentro el productor, una partición en disco, la compactación, la replicación, los controladores, el coordinador de grupos, el listener, el coordinador de transacciones y Kafka Streams ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: el `check.mjs` de Kafka exige que alguna parada abra cada lupa; qué pieza la necesita es revisión del panorama.

### Una lupa cuenta lo mismo que el recorrido que la abre

Los pasos de una lupa que abre un recorrido usan los números y la historia de ese recorrido: los mismos brokers, los mismos offsets, el mismo grupo. Si la lupa cuenta otra cosa, quien llega desde la parada lee dos versiones de lo mismo. Un dato que la documentación oficial no dice no entra en un paso, aunque parezca razonable.

Origen: Kafka 2.5.0. En el primer dibujo de la replicación, una seguidora se atrasaba y salía del ISR antes de que cayera el líder, y el ISR quedaba en una réplica, mientras el recorrido de un broker que cae dice que baja a dos; los pasos se reordenaron. El paso del commit decía que un coordinador nuevo termina un commit ya preparado, y KIP-98 no lo dice: salió ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: la pasada de navegador abre cada lupa desde las paradas que la nombran; que cuente lo mismo que su recorrido, y que cada dato tenga fuente, es revisión.

### El número que ve quien cursa es el mismo en todos lados

La lección, su laboratorio, su tópico y sus comandos llevan el mismo número. Un desfase, como la lección 3 con el laboratorio 2, obliga a traducir en cada paso y confunde aunque esté documentado; se evita con un laboratorio trivial en las lecciones que no tenían uno, y una renumeración sube la versión mayor del kit.

Origen: Kafka 2.6.0 y kit 3.0.0. Desde la 1.6.0 una lección insertada tomaba el siguiente tópico libre: ninguna lección usaba el número de su laboratorio, y cinco no tenían uno numerado ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: `npm run check` exige que la lección N prepare labN, que cada comando numerado lleve N y que cada tópico labN que nombra sea suyo.

### El texto de una escena cuenta lo que se mueve en su modelo

Una escena es un tramo de la historia de la lección: su texto son pocos pasos, y cada uno dice lo que quien lee ve moverse en el modelo y qué significa. Un modelo que solo muestra y un texto que solo cuenta dejan a quien lee la tarea de unirlos, y una animación aparte, con su propio texto, cuenta otra historia.

Origen: Kafka 2.7.0. Hasta la 2.6.0 cada escena era un párrafo al lado de un modelo que cambiaba poco, y la animación de cada modelo tenía su propio texto, que no seguía a las escenas; las 108 escenas pasaron a contarse en pasos ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: `npm run check` exige pasos en cada escena, que cada paso mueva o marque algo en el modelo y que cada lugar que nombra exista en el dibujo de su escena; que el texto cuente lo que se ve es revisión.

### Cada lección dibuja su propio modelo, con un lenguaje visual único

El modelo de una lección se dibuja para su historia: está todo lo que nombran sus pasos, rotulado, y cada escena parte del estado en que la dejó la anterior. Los colores y los personajes dicen lo mismo en todo el curso, así quien lee aprende a leer el dibujo una sola vez. Un modelo compartido entre lecciones obliga a contar con objetos que no están.

Origen: Kafka 2.7.0. Las 36 lecciones compartían 27 modelos y muchos pasos nombraban objetos que no estaban en su dibujo; cada lección pasó a tener el suyo, con naranja que escribe, verde que guarda, violeta que lee, azul que coordina y rojo que falla ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: `npm run check` falla si dos lecciones comparten un modelo, si una figura o un texto sale del dibujo o si un objeto tiene el mismo nombre dos veces en una escena; que el dibujo sirva a la historia es revisión.

### Las opciones de un control no delatan la respuesta

La opción correcta no puede reconocerse sin leer: ni por su posición, que se reparte entre las tres en todo el curso, ni por su largo, porque los distractores se escriben tan largos y tan concretos como ella y la correcta lleva solo lo que necesita. Quien escribe una pregunta tiende a poner la correcta primero y a matizarla hasta que es la más larga; quien cursa aprende ese patrón antes que el tema.

Origen: Kafka 2.8.0, haciendo los laboratorios: la correcta era la primera opción en 83 de las 108 preguntas y la más larga en 81 ([CHANGELOG](../../CHANGELOG.md), 2026-12-08).
Control: `check.mjs` de Kafka falla si una posición tiene menos de un cuarto de las preguntas, si la correcta es la más larga en más de la mitad o si mide más de 1,3 veces la más larga de las otras.

### La opción correcta tampoco es siempre la más corta

Cuando se corrige que la correcta sea la más larga, se cae fácil en el otro patrón: la correcta queda en lo justo y las incorrectas llevan todas su motivo. Quien elige siempre la más corta gana lo mismo que antes ganaba con la más larga. Se miden las dos cosas, y alcanza con acortar una incorrecta en parte de las preguntas.

Origen: Spring desde cero 1.0.0. La correcta era la más larga en 12 de 174 preguntas y la más corta en 108, en inglés; en la 1.1.0, en 15 y en 55 ([VALIDATION](../../spring-from-scratch/docs/VALIDATION.md)).
Control: el `check.mjs` de Spring falla si la correcta es la más larga o la más corta en más de cuatro de cada diez, en cada idioma.

### Un término que se rinde en inglés queda en inglés, con su español una sola vez

Si el examen o la documentación del tema están solo en inglés, traducir un término obliga a aprenderlo dos veces, y el nombre que hay que reconocer es el que el curso esconde. Queda en inglés en los textos, los dibujos y las pistas, y su resumen en el glosario termina con su español. La lista se decide antes de escribir: cambiarla después toca todas las lecciones.

Origen: Kafka 2.18.0, y Spring desde cero 1.1.0, que traducía property, profile, propagation y auto-configuration en más de cuatrocientos lugares ([CHANGELOG](../../CHANGELOG.md), 2026-12-26).
Control: la lista del `docs/TEACHING.md` del curso; en Spring, los nombres salen de `src/vocabulary.js`, y una palabra que no enlaza al glosario se ve en la lectura.

### El lugar de la correcta se reparte también adentro de cada lección

Un reparto parejo en el total puede dejar una lección con las tres correctas en el mismo lugar, y quien cursa lo descubre en la segunda pregunta. Se controlan el total y cada lección, y el reparto se decide antes de escribir: cambiarlo después toca la fuente, las devoluciones y el control a la vez.

Origen: Spring desde cero 1.0.0. El total daba 58, 58 y 58, y seis lecciones tenían las tres iguales ([revisión](../../reviews/2026-12-26-spring-from-scratch-v1.0.0.md)).
Control: `rightPlaces`, en [`scripts/lib.mjs`](../../spring-from-scratch/scripts/lib.mjs) del curso, nunca da tres lugares iguales a una lección, y su `check.mjs` falla si la fuente pone otro; el reparto por unidad se mira a mano.

### Una regla se escribe con el caso en que deja de valer

Antes de cerrar una regla se busca qué la rompe y se prueba: otra configuración, otro tipo y, sobre todo, la capa de arriba que usa todo el mundo. Lo que un framework hace solo puede ser lo contrario de lo que hace con su herramienta de arranque encima, y quien cursa va a encontrarse con la segunda.

Origen: Spring desde cero 1.0.0. Fue el patrón más repetido de sus hallazgos graves: una clave sin definir no frena el arranque, salvo con Spring Boot; un bean con interfaz recibe un proxy del JDK, salvo con Spring Boot; sin la base de datos la aplicación arranca igual, salvo que haya un pool de conexiones ([revisión](../../reviews/2026-12-26-spring-from-scratch-v1.0.0.md)).
Control: revisión, con una prueba propia por cada regla de "Para llevarte".

### Nada de lo que está al lado de una predicción la contesta

Lo que un paso produce no está en el dibujo antes de ese paso: ni la fila escrita, ni el mensaje de error, ni el final. Al lado de un paso del laboratorio se mira además todo lo que se ve junto a su pregunta: el dibujo, el título de la escena y el del propio paso.

Origen: Spring desde cero 1.0.0. En la lección 29, el paso preguntaba si la fila iba a seguir estando, y el dibujo de al lado ya la mostraba tachada. Pasaba también en la 25, la 30 y la 54, y varias escenas más empezaban terminadas ([revisión](../../reviews/2026-12-26-spring-from-scratch-v1.0.0.md)).
Control: revisión de la captura de cada paso del laboratorio, leyendo primero su pregunta.

### Un cambio que se invita a hacer va en el paso que lo cubre

Una invitación a cambiar una línea muestra un resultado. Si un paso posterior pide predecir ese resultado, quien hizo el cambio ya lo sabe, y el paso repite la demostración. La invitación va en ese paso, después de su predicción, o se cambia por otra.

Origen: Spring desde cero 1.0.0. Pasaba en cinco de las nueve primeras lecciones, y al corregir otras unidades apareció en la 11, la 13, la 16, la 18, la 21, la 29, la 30 y la 36 ([revisión](../../reviews/2026-12-26-spring-from-scratch-v1.0.0.md)).
Control: revisión: por cada cambio propuesto, se leen las predicciones de los pasos que siguen.

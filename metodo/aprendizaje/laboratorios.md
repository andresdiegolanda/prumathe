# Laboratorios

### Un emisor de credenciales de prueba no verifica autenticación real

Un laboratorio que fabrica tokens puede probar los validadores, permisos y consultas del recurso, pero no el inicio de sesión, el consentimiento ni las políticas del proveedor. La interfaz, el kit y la evidencia nombran esa separación. El modo real cambia explícitamente la raíz de confianza y nunca vuelve al emisor local como alternativa a una falla.

Origen: Microsoft Entra 1.0.0, con un emisor local para casos negativos y un recorrido de tenant separado ([VALIDATION](../../entra-from-scratch/docs/VALIDATION.md)).
Control: la suite local se niega a correr en modo Entra; el recorrido de tenant comprueba que una credencial local siga rechazada.

Revisiones citadas: [Kafka](../../reviews/2026-10-17-kafka-from-scratch-v1.0.0.md), [Docker y Kubernetes](../../reviews/2026-10-18-docker-kubernetes-from-scratch-v1.0.0.md) y [GitHub](../../reviews/2026-10-18-github-from-scratch-v1.0.0.md), todas sobre la 1.0.0 de cada curso.

### Los comandos viven una sola vez y la suite ejecuta esos mismos

El texto de la lección es la fuente: la suite lee los comandos de ahí, los ejecuta y compara lo esperado. No hay una copia aparte para las pruebas.

Origen: así se hizo en Docker y Kubernetes (su `docs/TEACHING.md`); en Kafka, `check.mjs` cruza cada comando del currículo con su implementación.
Control: `check.mjs` y la suite del curso.

### Cada comando se prueba en el shell que va a usar quien cursa

Una suite que llama a los ejecutables sin shell no prueba las comillas. Comillas dobles dentro de simples fallan en Windows PowerShell 5.1.

Origen: el paso 2 de la lección 06 de Docker y Kubernetes fallaba en PowerShell y la suite no lo vio (§3.3).
Control: `check.mjs` rechaza comillas anidadas; mejor todavía, que la suite corra cada comando una vez por `powershell -Command` y por `sh -c`.

### Lo que imprime el kit se puede copiar y pegar

Origen: `lab.mjs`, del curso de GitHub, imprimía argumentos con espacios sin comillas, que no corrían tal cual en ningún shell (§6.3).
Control: la suite pega y ejecuta al menos una línea impresa.

### Rehacer una lección no toca las demás

Cada lección tiene un paso que borra y recrea solo lo suyo (`prepare N`), se niega si hay consumidores activos y no borra lo opcional. Empezar de cero es aparte y explícito (`down --volumes` del proyecto del curso).

Origen: Kafka (§7.5, entre lo que conviene no perder); `labs/README.md` del curso lo documenta.
Control: suite `core`.

### Todo con nombre propio y acotado al curso

Proyecto Compose con nombre fijo, puertos en 127.0.0.1, prefijos en los recursos, namespace y contexto explícitos, sin `prune` ni la configuración habitual del usuario, sin identidad real.

Origen: las tres revisiones lo marcan entre lo que conviene no perder (Kafka §7.5, Docker y Kubernetes §7.4, GitHub §7.5).
Control: `check.mjs` y revisión de los comandos.

### Las esperas se anticipan, y las artificiales se evitan

Si un paso tarda, el texto dice cuánto y por qué. Si la espera la provoca la aplicación de práctica, se corrige la aplicación.

Origen: en Docker y Kubernetes, borrar un Pod tardaba 30 segundos sin aviso porque la aplicación no atendía SIGTERM y Kubernetes esperaba el período de gracia (§4.8); la 1.1.0 la hizo atender la señal.
Control: tiempos por paso en la evidencia de la suite.

### Sin ruido en la salida ni carga de más en la máquina

Cada línea que imprime un comando es algo que hay que interpretar; cada health check permanente es carga en la laptop de quien cursa.

Origen: Kafka imprimía "Picked up JAVA_TOOL_OPTIONS" antes de cada salida, y el health check de cada broker arrancaba una JVM cada 10 segundos para siempre (§4.7 y §4.8).
Control: mirar la salida completa de cada comando y el consumo del entorno en reposo.

### El mínimo de versión declarado cubre todo lo que el kit promete

Origen: el curso de GitHub declaraba Git 2.28, pero el aislamiento de la configuración que prometía usa `GIT_CONFIG_GLOBAL`, de Git 2.32 (§4.2).
Control: para cada garantía del kit, la versión en que aparece lo que la sostiene, con su fuente.

### El kit descargable es autosuficiente

Lo que viaja en el ZIP no remite a archivos que no trae ni habla de cómo se validó.

Origen: la lección 00 de Docker y Kubernetes remitía a `docs/VALIDATION.md`, que el ZIP no lleva (§4.7); el `labs/README.md` de GitHub contaba la validación (§4.8).
Control: abrir el ZIP en una carpeta vacía y seguir la lección 00 desde ahí.

### Se valida la ruta que enseña la lección, no una alternativa

Si la ruta de quien cursa no se puede ejecutar en la máquina disponible, lo ejecutado por otra ruta se registra como tal y queda una card para ejecutar la real.

Origen: las 48 prácticas de Kubernetes solo pasaron dentro del nodo kind, porque la máquina intercepta TLS en el endpoint local (Docker y Kubernetes §3.2; card en el [`tablero.md`](../../tablero.md)).
Control: VALIDATION dice por qué ruta pasó cada parte.

### Las suites dicen qué dejan levantado y qué reinician

Origen: la suite de Docker y Kubernetes deja el clúster y el proyecto levantados (§4.3); las de Kafka reinician los tópicos de práctica, así que no se corren sobre un clúster en uso sin decidirlo.
Control: el README del curso y el de `labs/` lo dicen junto a cómo se corren.

### La evidencia de las pruebas no ensucia el árbol

Las suites escriben en una carpeta ignorada (`.qa/`) y los controles hacen sus pruebas en la carpeta temporal del sistema.

Origen: `check.mjs` de GitHub escribía en `.qa/` (§7.2); Kafka traía en `.qa/` scripts y una copia vieja del curso (§7.2), que pasaron a `tmp/_obsoleto/`.
Control: `git status` limpio después de build, check y suites.

### El código que el curso manda a leer tiene que ser legible

Origen: Kafka invitaba a leer `Lab.java`, de 327 líneas con una de 708 caracteres (§6.1); la 1.1.0 lo partió en una clase por tema y lo formateó.
Control: formateador antes de cada commit.

### Una herramienta de terceros se prueba antes de escribir su lección

Se corre la versión que se va a fijar contra el sistema del curso, y se contesta con evidencia lo que la documentación no dice: compatibilidad, qué bloquea, qué deja en el sistema, cuánta memoria usa. Lo que la lección espera observar nombra rótulos de esa interfaz, que pueden cambiar en la próxima versión: el `docs/TEACHING.md` del curso dice cómo revisarlos al actualizar.

Origen: Kafbat UI en Kafka 1.6.0. La documentación no decía qué bloquea el modo de solo lectura ni si mirar mensajes crea grupos; se contestó leyendo su código (el filtro de la API) y corriendo la imagen contra el clúster del curso (405 en las escrituras, ningún grupo nuevo). La misma prueba mostró que su versión vigente se apoya en Spring Boot 3.5 y clientes de la línea 3.9, y quedó dicho en VALIDATION.
Control: la suite de la lección, y una pasada a mano por la interfaz cada vez que cambia la versión fijada.

### Cada servicio publicado tiene un puerto que ningún otro curso usa

Quien cursa puede tener dos cursos levantados. Antes de publicar un puerto, se mira cuáles usan los demás.

Origen: el 20/10, el puerto elegido para Kafbat UI (18091) ya lo usaba el visor del curso de Docker y Kubernetes, y la app de ese curso y la de Spring del de Kafka comparten 18080 (card en el [`tablero.md`](../../tablero.md)).
Control: [`scripts/check.mjs`](../../scripts/check.mjs), el control de raíz, falla si dos cursos usan el mismo puerto local; el choque conocido de 18080 queda como aviso hasta que se resuelva su card.

### Una herramienta en vivo muestra el sistema real con el dibujo del curso

Un visor local que lee el sistema cada medio segundo hace visible lo que el experimento cambia, con las mismas formas y palabras que los modelos. Lo sirve la imagen del laboratorio en 127.0.0.1, se abre en la lección 01 y cada lección dice qué seguir. Al pasar el mouse muestra el contenido, y al hacer clic, qué es el objeto, para qué sirve, qué muestra ahora y qué acciones soporta, con el comando y la lección (todo comando nombrado existe en una lección). Si el sistema no responde, muestra la última lectura buena marcada como vieja.

Origen: visor de Kafka 1.5.0; el panel de detalle y el contenido al pasar el mouse se definieron sobre el mockup, antes del código.
Control: `check.mjs` compara su tabla de lecciones con el currículo; la suite `visor` lo prueba contra el clúster real.

### Una herramienta de observación demuestra que no cambia lo observado

Que solo lee se prueba, no se afirma: la suite comprueba que no aparece nada propio de la herramienta, y las demás suites pasan con ella abierta.

Origen: visor de Kafka 1.5.0: lee sin `group.id` ni commits, y `core`, `failures`, `integrations` y `spring` pasaron con el visor abierto ([`VALIDATION.md`](../../kafka-from-scratch/docs/VALIDATION.md), entrada 1.5.0).
Control: suite propia y el resto de las suites con la herramienta levantada.

### Cada rótulo dice lo que se midió

Una vista cuenta lo que realmente mide. Donde la compactación o las transacciones dejan huecos, "6 registros" es falso y "6 offsets entre inicio y fin" es cierto.

Origen: visor de Kafka 1.5.0, corregido durante la validación con temas compactados y transaccionales.
Control: validar cada vista con los casos que rompen la intuición (borrados, huecos, sistema caído).

### Lo generativo se escribe después de medirlo

El texto de una lección con un modelo de lenguaje cita la salida medida en el kit, con sus defectos, y el control de la práctica mira su estructura (una cita, una tool, un encabezado). Lo que se supuso antes de medir se reescribe con lo medido.

Origen: LLMs, RAG y MCP 1.0.0: la lección 19 suponía que una nota plantada haría llamar a `close_incident`; medido, el modelo solo repitió la orden. La llamada apareció en la lección 24, con la orden en el resultado de una tool ([`docs/VALIDATION.md`](../../llm-rag-mcp-from-scratch/docs/VALIDATION.md)).
Control: cada número o salida del texto tiene su sección en un log de medición; la suite controla la estructura.

### Un agente con tools lleva un presupuesto de llamadas

Un host que ofrece tools a un modelo corta la corrida después de un número de llamadas y lo dice. Sin eso, un modelo al que le falta la tool que necesita repite las otras hasta llenar el contexto.

Origen: LLMs, RAG y MCP 1.0.0, lección 23: con `--allow` y sin `close_incident`, el modelo alternó dos tools durante más de cinco minutos hasta que se cortó a mano; `Guard.java` corta ahora en 6 llamadas (`--max-steps`).
Control: el paso de la lección 23 con `--allow`, en la suite.

### El kit cumple lo obligatorio de la especificación que enseña

Antes de enseñar una regla de seguridad de un protocolo, se prueba que los servidores del kit la cumplen; si el framework no la trae, el kit la agrega y la lección lo dice.

Origen: LLMs, RAG y MCP 1.0.0: con la configuración del kit, el servidor de Spring AI 2.0.1 respondía 200 a un `Origin` ajeno, que la especificación de MCP manda rechazar con 403; se agregó `OriginFilter.java` y la lección 24 lo muestra con `mcp-wire --origin`.
Control: el paso de la lección 24 en la suite.

### Lo que publica un framework se lee en el cable

Una anotación no dice todo lo que el framework genera: se lista lo publicado (`tools/list`, `prompts/get`) antes de escribir la lección.

Origen: LLMs, RAG y MCP 1.0.0: un `@McpPrompt` que devolvía un `String` salía como mensaje de rol `assistant`, no `user`; ahora devuelve un `GetPromptResult` con rol `user` y la lección 22 lo explica.
Control: el paso de `prompts/get` de la lección 22 comprueba el rol.

### En PowerShell 5.1, la salida redirigida se decodifica con la página de códigos de la consola

Los argumentos con acentos llegan bien a los contenedores, pero la salida que pasa por un pipe o una variable sale rota si la consola no está en UTF-8. La guía del kit da la línea que lo arregla, y los scripts de medición la ponen al principio; además, un `.ps1` sin BOM se lee en ANSI, así que sus acentos van con códigos de carácter.

Origen: medición de LLMs, RAG y MCP 1.0.0 en la laptop, con `lab tokens "¿Qué pasa?"` bajo la página 850 y bajo UTF-8.
Control: [`labs/README.md`](../../llm-rag-mcp-from-scratch/labs/README.md) del curso.

### Lo generado se mide con un pedido por vez

Los textos que citan una salida del modelo salen de una corrida secuencial de la suite, con los hilos que dice el documento de validación. Temperatura 0 y semilla fija no alcanzan: dos pedidos al mismo tiempo comparten lote en el servidor y cambian la respuesta de los dos.

Origen: LLMs, RAG y MCP 1.0.0: dos textos esperados (pasos 18.5 y 19.2) describían respuestas de una corrida de medición fuera de la suite, que no garantizaba un pedido por vez; las dos corridas secuenciales de la suite dieron otras, idénticas entre sí, y un servidor de prueba confirmó el efecto del lote ([`docs/VALIDATION.md`](../../llm-rag-mcp-from-scratch/docs/VALIDATION.md)).
Control: la suite corre un paso por vez; antes de escribir una salida generada, se comparan dos corridas.

### Un número que informa el framework se cruza con el servidor

Un contador que entrega una biblioteca puede sumar varios pedidos; antes de explicarlo en una lección, se compara con el registro del servidor.

Origen: LLMs, RAG y MCP 1.0.0: los 974 y 1399 tokens de prompt que informa Spring AI en el ciclo de tools eran la suma de dos pedidos (443 y 531, 652 y 747), y las lecciones 12 y 23 los presentaban como uno ([revisión](../../reviews/2026-10-20-llm-rag-mcp-from-scratch-v1.0.0.md), 3.3).
Control: el registro del servidor de chat por pedido, en la medición que cita VALIDATION.

### Un comando que espera el efecto de su pedido lo reconoce por una marca propia

Cuando el lab manda algo que se procesa después (un mensaje a una cola, un paso de un workflow) y espera ver el resultado, marca el pedido con un valor que genera él y espera el registro con esa marca. Un registro anterior del mismo evento no confirma el pedido nuevo, y la hora tampoco alcanza para distinguirlos.

Origen: Cloudflare 1.0.0: el paso 22.2 manda dos veces el mismo webhook; en la primera corrida completa, `lab webhook` dio por terminada la segunda entrega con el registro de la primera, antes de que el consumidor la procesara ([VALIDATION](../../cloudflare-from-scratch/docs/VALIDATION.md)).
Control: el paso 22.2 de la suite espera `already saved: not saved again`, que solo aparece si se leyó la segunda entrega.

### Una herramienta local que controla el encabezado Host se usa desde su propio contenedor

Las herramientas de un servidor de desarrollo que rechazan otro Host se invocan con `docker compose exec` en el contenedor que las sirve, contra localhost; no desde otro contenedor por el nombre del servicio ni cambiando el encabezado.

Origen: Cloudflare 1.0.0: el explorador local de wrangler dev respondía `Invalid Host header` a `edge:8787` desde el contenedor del lab; `spans` y `cron` pasaron a `docker compose exec edge lab` ([TEACHING](../../cloudflare-from-scratch/docs/TEACHING.md)).
Control: `lab.mjs` no usa el explorador si su dirección no es 127.0.0.1 o localhost.

### Una hora que registra el runtime no ordena los eventos

Para decir "los últimos N pedidos", se usa el orden de llegada que guarda el registro, no la hora que anota el runtime, que puede quedar atrás del reloj.

Origen: Cloudflare 1.0.0: en una corrida, el span de un pedido quedó con un `start_ms` 2,2 s anterior al del pedido previo, y `lab spans` lo dejó afuera; el paso 13.3 falló ([VALIDATION](../../cloudflare-from-scratch/docs/VALIDATION.md)).
Control: `lab spans` ordena los pedidos por `rowid`, el orden en que el explorador los guardó; dentro de un pedido, las llamadas siguen ordenadas por `start_ms`.

### Lo recién publicado no se espera en el DNS

Un nombre nuevo puede tardar en aparecer en el DNS, y un resolvedor que preguntó antes lo recuerda como inexistente. Si el servicio enruta por nombre, el lab le habla a una dirección conocida con el nombre nuevo, y la espera queda en manos del servicio.

Origen: Cloudflare 1.0.0: el túnel rápido de la lección 04 respondió en unos 14 s en las primeras corridas y no respondió en 50 s en otra; medido después, el borde lo enrutó a los 37 s y los servidores del nombre lo publicaron a los 73 s ([VALIDATION](../../cloudflare-from-scratch/docs/VALIDATION.md)).
Control: el paso 04.3 de la suite.

### Lo que el visor no puede saber, el comando lo marca

Si lo que se observa no dice qué comando lo causó, cada comando deja antes una marca en el mismo registro, en orden con lo demás. La herramienta de la lección la deja afuera, y el visor la usa para nombrar el paso.

Origen: Cloudflare 1.0.0: los spans de wrangler dev no guardan los encabezados del pedido. `lab` pide `/health?run=<comando>&poll=lab` antes de cada comando, y `lab spans` deja afuera lo que termina en `poll=lab` ([TEACHING](../../cloudflare-from-scratch/docs/TEACHING.md)).
Control: `npm run test:visor` exige que cada evento con paso lleve el comando de ese paso, y eventos en 21 lecciones.

### Las suites corren solas, en una máquina que no es la de trabajo

Una suite que solo corre cuando alguien abre una sesión en la laptop corre poco, y lo que probó envejece. Un workflow las corre de noche, si el repositorio cambió en el día, y a demanda, anota las versiones de su plataforma y guarda la evidencia. Es otra plataforma: lo que pasa ahí se anota como tal y no reemplaza a las demás.

Origen: hasta el 19/11/2026 las suites Docker solo corrían en la laptop, y la última corrida completa de las de Kafka era de la 1.5.0 del curso. La primera noche en un runner de Linux pasaron las seis suites de Kafka y las 102 prácticas de Docker y Kubernetes por la ruta de host, que la laptop no puede correr, y aparecieron dos cosas que en la laptop no se veían ([VALIDATION de Docker y Kubernetes](../../docker-kubernetes-from-scratch/docs/VALIDATION.md)).
Control: el workflow [`suites.yml`](../../.github/workflows/suites.yml); cada curso que suma una suite Docker suma su trabajo ahí.

### Una suite espera a que el contenedor esté listo, como lo haría una persona

Un contenedor recién iniciado en segundo plano todavía no atiende señales: si la suite lo detiene enseguida, el proceso ignora SIGTERM y termina con 137. Quien escribe los comandos a mano tarda más que eso; la suite espera el primer health check.

Origen: Docker y Kubernetes, paso 2.2, en la primera corrida en un runner de Linux: esperaba `exited 0` y vio `exited 137`. En la laptop el mismo corte se reproduce deteniendo el contenedor apenas creado ([VALIDATION](../../docker-kubernetes-from-scratch/docs/VALIDATION.md)).
Control: `scripts/test-labs.mjs` del curso espera el health check después de cada `docker run -d` con nombre; la suite corre cada noche en `suites.yml`.

### Lo que se monta desde el host llega con los permisos del host

En Linux con Docker Engine, un archivo montado llega con su dueño y sus permisos: un contenedor que corre con usuario propio no lee un archivo 600 de quien lo creó. En Docker Desktop el mismo montaje no dio ese problema, así que probar ahí no alcanza: una herramienta que lee un archivo generado en el host se prueba en Linux antes de darla por portable.

Origen: el visor de Docker y Kubernetes no pudo leer el `kubeconfig` que kind escribe con permisos 600, en la primera corrida en Linux; su plano Docker, que abre el socket por grupo, sí anduvo ([VALIDATION](../../docker-kubernetes-from-scratch/docs/VALIDATION.md)).
Control: la suite `visor` en `suites.yml`, que hoy puede fallar sin cortar la corrida hasta que se resuelva su card del [`tablero.md`](../../tablero.md).

### Un shutdown hook espera a que el programa cierre

La JVM termina cuando terminan sus shutdown hooks, sin esperar al hilo principal. Un hook que solo avisa, con una bandera o con `wakeup()`, vuelve enseguida y el programa no llega a cerrar lo que tenía abierto. El hook avisa y después espera al hilo que cierra, con un tope de tiempo.

Origen: Kafka, kit 1.11.0. El comando `watch` llamaba a `wakeup()` desde el hook y la JVM salía antes de que el ciclo cerrara el consumidor: el miembro quedaba en el grupo hasta que vencía su sesión. Apareció al escribir el paso que enseña `wakeup()` ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: la suite `core` detiene `watch` con una señal y exige su última línea y el grupo sin miembros enseguida.

### Un dato malo de prueba tiene que ser malo para quien lo lee

Un mensaje pensado para fallar se prueba contra el deserializador que lo va a leer: un texto de cuatro bytes es un Integer válido, y el experimento sigue de largo con un número absurdo. Y cada experimento escribe en su propio tópico: un envío de otro comando en el mismo tópico cambia lo que el siguiente encuentra.

Origen: Kafka, kit 1.12.0. El primer mensaje envenenado de la lección de errores era `oops`: `IntegerDeserializer` lo leyó como 1869574259, y un envío normal del comando anterior había quedado primero en el mismo tópico ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: la suite `core` exige la suma exacta y el offset del mensaje salteado.

### Un comando se prueba en la terminal que la lección promete

La suite llama a los programas sin pasar por una terminal, así que no ve lo que una terminal hace con el texto del comando. Un argumento que empieza con `@`, como el archivo que `curl` manda con `--data`, es un error de sintaxis en Windows PowerShell si no va entre comillas. Cada comando nuevo se pega una vez en PowerShell y en una terminal de Linux.

Origen: Kafka 2.0.0. Al escribir los pasos de Connect, `--data @/connect/file-source.json` falló en PowerShell; los dos pasos de la lección de Spring que mandan `@/requests/order.json` tenían el mismo problema desde su primera versión y la suite `spring` siempre pasó ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: `npm run check` rechaza un comando de laboratorio con un argumento `@` sin comillas; para lo demás, pegar el comando en PowerShell al escribir el paso.

### Lo que una suite lee puede venir con avisos pegados

La suite junta la salida estándar y la de error de cada comando. Compose escribe sus avisos en la de error, por ejemplo el de contenedores huérfanos cuando el proyecto conserva contenedores de servicios que `compose.yaml` ya no tiene, y el aviso queda pegado al JSON que devolvió el comando. Un dato que la suite necesita se busca dentro del texto; no se asume que el texto es solo el dato.

Origen: Kafka 2.0.0. El kit sacó dos servicios, el proyecto de prueba conservaba sus contenedores, y la suite `integrations` no pudo leer el estado de un conector que estaba RUNNING: falló la suite, no el kit ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: la suite extrae el objeto JSON de la salida; y cuando el kit pierde un servicio, el proyecto de prueba se limpia con `--remove-orphans` antes de correr las suites.

### Las suites corren al lado de un laboratorio en uso, en otro proyecto de Compose

Para no tocar el clúster de quien está cursando, la suite corre en un proyecto de Compose propio (`COMPOSE_PROJECT_NAME`), con un archivo de override sumado con `COMPOSE_FILE` que les saca a los brokers los puertos del host (`ports: !reset []`) y mueve el del visor (`ports: !override ["127.0.0.1:18190:18090"]`); la suite `visor` toma la dirección de `VISOR_URL`. Las imágenes se comparten; los contenedores, los volúmenes y la red, no.

Origen: Kafka 2.1.0. El laboratorio estaba en uso, con sus puertos tomados, y las seis suites y la pasada de navegador del visor corrieron al lado sin detenerlo ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: `docker ps` antes de levantar el proyecto de prueba, para ver qué puertos están tomados; las suites `spring` y `kafbat` siguen usando 18080 y 18081, que tienen que estar libres.

### Cada observación dice dónde se mira

Lo que hay que observar en un paso nombra su lugar, la salida en la terminal, el visor en vivo o la consola, y qué se ve en cada uno. «Tres mensajes» sin lugar no dice si hay que leer la salida del comando o mirar el dibujo.

Origen: Kafka 2.6.0. Lo que se ve en el visor se escribió después de correr cada paso de las 36 lecciones contra un clúster y leer lo que el visor registró ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: `npm run check` exige que cada observación tenga su lugar y que la primera sea la terminal; que el texto coincida con lo que muestra el visor lo comprueba esa corrida paso a paso.

### Cada comando se explica parte por parte

Una línea como `docker compose run --rm lab read 1` no se entiende sin saber qué es cada parte: Compose, `run`, `--rm`, el servicio, el comando del cliente y su número. Cada línea de un laboratorio se explica debajo de él, con un dibujo de lo que conecta: la terminal, Compose, el contenedor y el clúster.

Origen: Kafka 2.6.0 ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: `npm run check` falla si una línea de un laboratorio no tiene explicación o dibujo.

### Un stop de todos los brokers puede cambiarles la dirección

Después de detener todos los brokers y volver a levantarlos, Docker puede darles otras direcciones IP, y un cliente que quedó corriendo, como el visor, sigue buscando las anteriores. La lección que hace ese stop dice cómo reiniciar el visor.

Origen: Kafka 2.6.0, en la corrida paso a paso: después del stop completo de la lección 01, el visor quedó en TimeoutException hasta reiniciarlo ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: ninguno automático; una card del [tablero](../../tablero.md) pide que el visor se recupere solo.

### Cada laboratorio arranca de cero

El primer paso de cada laboratorio baja todo lo que el curso dejó, servicios opcionales y datos incluidos, y levanta el entorno vacío. Un laboratorio que hereda el estado de otro falla de formas que la lección no explica: servicios de un kit anterior que siguen corriendo, datos con otra numeración, un cliente que no encuentra a los brokers porque quedaron detenidos. Y la guía del kit da el comando que borra todos los rastros del curso, limitado a lo que el curso creó.

Origen: Kafka 2.8.0 y kit 3.1.0, haciendo los laboratorios: un visor de un kit anterior mostraba otra numeración y `prepare` no encontraba a kafka1 con los brokers detenidos ([CHANGELOG](../../CHANGELOG.md), 2026-12-08).
Control: el primer paso de cada laboratorio empieza con la misma línea de borrado; las suites corren el borrado y la limpieza en un proyecto propio.

### Una práctica sin guía se comprueba por su resultado, y su suite corre arreglos equivocados

Cuando una práctica pide resolver algo sin pasos, el kit comprueba desde afuera lo que el arreglo produce, nunca el código, así que acepta cualquier diseño que dé el resultado. Su suite corre lo que se entrega y varios arreglos equivocados: cada uno tiene que fallar con su mensaje, y el bueno, pasar. Los arreglos viven fuera del kit, y un mensaje de falla dice qué se vio y a qué lección volver, sin dar la solución.

Origen: el caso de la lección 34 de Kafka 2.14.0, una venta con dos tickets de cocina. Antes de construirlo, un probador mostró que desde afuera se distinguen recordar por pedido y comprobar e imprimir en dos momentos del arreglo bueno ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: la suite `case` de [`scripts/test-labs.mjs`](../../kafka-from-scratch/scripts/test-labs.mjs), y `check.mjs` del curso, que revisa que el ZIP del kit traiga solo lo que se entrega.

### Una grabación no depende del orden en que un directorio entrega sus entradas

Un programa que recorre una carpeta ordena antes de hacer cualquier cosa que se vea, aunque el resultado no dependa del orden.

Origen: dos variantes de una pregunta de Java SE 21 Developer solo contaban archivos, y su grabación paso a paso salía distinta en Linux ([VALIDATION](../../java-developer-certification/docs/VALIDATION.md)).
Control: la misma carpeta se graba con `/tmp` en el disco y en memoria (`--tmpfs`), que entregan las entradas en orden distinto; en GitHub, el workflow falla si algo cambia.

### Dos servicios de un Compose no construyen la misma imagen

Si dos servicios usan la misma imagen, la construye uno solo, y los demás la esperan o llevan otro nombre.

Origen: el visor de Java SE 21 Developer 0.27.0; `docker compose build`, el primer comando del curso, fallaba seis de cada ocho veces en una máquina sin la imagen.
Control: el `check.mjs` del curso falla cuando dos servicios construyen el mismo nombre, y la suite empieza por ese comando.

### Un visor que corre código de quien cursa se prueba como si el código fuera hostil

Sin red de salida y sin dirección de la máquina en su red, con lo montado solo para leer, con tope de memoria, procesos y tiempo, y sin nada que quede de un programa para el siguiente.

Origen: la revisión del visor de Java SE 21 Developer 0.27.0: una red `internal` de Docker igual le da a la máquina una dirección en ella, y un proceso nieto seguía corriendo después de la grabación ([VALIDATION](../../java-developer-certification/docs/VALIDATION.md)).
Control: `scripts/test-visor.mjs`.

### Lo que el kit calla o cambia del resultado, el paso lo dice

Un kit que recorta el log, fija un orden o protege una página cambia lo que ve quien cursa, y la salida citada puede ser exacta y enseñar algo falso. Cuando un resultado no sale de lo que la lección explica, sino del kit o de otra pieza, el paso dice de dónde sale.

Origen: Spring desde cero 1.0.0. El kit muestra el log desde WARN, y la lección 14 decía que un error pasa inadvertido cuando Spring lo avisa en INFO. En la 51, un rechazo con 403 llegaba como 401 porque la página de error también pedía un usuario, y el paso daba el 401 sin decir por qué. La suite pasaba en los dos casos ([revisión](../../reviews/2026-12-26-spring-from-scratch-v1.0.0.md)).
Control: ninguno automático. En la revisión, el experimento de cada resultado que sorprende se corre otra vez con el log en INFO y sin el ajuste del kit.

### Un nombre que promete una acción no la contradice

Una identidad, un proceso o un archivo se nombra por lo que es, y el comando dice la acción: `acl write kitchen`, y no `acl reader` para una escritura. Si el paso muestra un rechazo, muestra también a la misma identidad haciendo lo que sí puede.

Origen: Kafka desde cero 2.26.0, lección 28. `acl reader` intentaba escribir, se entendía que el lector es el que escribe, y en ningún paso leía ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: revisión: por cada comando del kit, el nombre se lee sin conocer la lección.

### Una herramienta que mira un sistema se prueba con una parte caída

Lo que falla no es solo lo que se cayó: una consulta que espera a todas las partes, o un nombre que ya no se resuelve, traba la lectura de las que siguen en pie, y la herramienta termina diciendo que no contesta nada. Se prueba con una parte parada, desde el primer segundo y también después de un rato andando.

Origen: Kafka desde cero 2.26.0. Con un broker parado y dos en pie, el visor decía durante seis segundos que el clúster no contestaba ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: la suite `visor` de Kafka falla si el visor lo dice una sola vez con dos brokers en pie.

### Un paso sin porqué se ejecuta y no se entiende

El texto de un paso dice qué hacer, y quien cursa lo hace, ve la salida que se le anunció y sigue sin saber para qué fue. El porqué va en su propio lugar, a la vista, para que no se pierda en la redacción y se pueda controlar que esté.

Origen: Kafka desde cero 2.27.0, laboratorio 29. "Compará por partición posición confirmada, fin y lag" y "El lag llega a cero" se podían cumplir sin saber qué pregunta contestaba el comando ni qué no probaba ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: el `check.mjs` de Kafka exige un porqué en cada paso, que no repita otro texto; si explica o no, lo dice una revisión.

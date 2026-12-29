# Validación

Este documento registra evidencia ejecutada y límites por versión; los modelos del navegador siguen siendo ilustrativos. Cada sección dice qué se ejecutó, en qué plataforma y qué quedó fuera.

## Versión 1.3.4, 27 de diciembre de 2026

El renglón sobre el título de una lección dice su unidad, el nombre de la unidad y el número de la lección, también en un teléfono. Antes el número estaba suelto a la derecha, muy pálido, y en una ventana angosta no aparecía.

En Windows 11 con Chrome, en dos lecciones, en las cuatro apariencias, los dos idiomas y tres anchos, 1366, 1024 y 390 px: el número es el de la lección y el renglón entra en la página. `npm run build`, `npm run check` y `node scripts/test-visual.mjs` pasan. El cambio no toca los laboratorios, que no se corrieron.

## Motor del panorama, 29 de diciembre de 2026

El tamaño de la letra de una tabla, que un curso pone en sus datos, ahora cambia la letra y no solo el lugar de cada renglón. Este curso no pone ninguno, así que nada cambia a la vista, y la versión del curso es la misma. Ese mismo día suma también, todo opcional y sin usar acá, una lista de escenas a la izquierda, una ficha para cada escena, y una parada a la que no viajó nada.

En Windows 11 con Chrome, con el motor del commit anterior y con el nuevo, y las animaciones apagadas, el panorama dio capturas iguales byte a byte: en reposo, con una ficha abierta y en la primera parada del primer recorrido, en los dos idiomas, claro y oscuro. `npm run check` pasa.

## Motor del panorama, 27 de diciembre de 2026

El motor común del panorama suma funciones que este curso no usa: lo que guardan las piezas puede cambiar en cada parada, una tabla puede tener barras, una pieza o una parada puede mostrar el código que corre, y una ficha puede llevar a otra página del curso o decir qué es físicamente la pieza; y el panorama puede abrir una imagen de lo que le pasa a un dato. Nada cambia a la vista, y la versión del curso es la misma.

En Windows 11 con Chrome, con el motor del commit anterior y con el nuevo, y las animaciones apagadas, el panorama dio capturas iguales byte a byte: la portada en las cuatro apariencias, dos paradas de cada recorrido y tres fichas. `npm run check` pasa.

## Versión 1.3.3, 24 de diciembre de 2026

Contestar una pregunta del control ya no manda el panel arriba: queda donde estaba, y la opción elegida conserva el foco.

`node scripts/test-visual.mjs` contesta la última pregunta de una lección con el panel desplazado y comprueba que no se mueva; pasa, igual que `npm run build` y `npm run check`. El cambio no toca los laboratorios, que no se corrieron.

## Versión 1.3.2, 21 de diciembre de 2026

Las marcas de avance dicen lo que saben. En el último paso del laboratorio, seguir y marcar son dos botones: el que sigue, y la flecha derecha del teclado, llevan al control sin marcar, y otro botón marca el laboratorio, con una línea que dice que lo marca quien cursa: el sitio no ve su terminal. Un control ya aprobado muestra la marca y el intento en curso por separado, y el renglón al pie del control dice quién puso cada marca. No cambian las claves guardadas en el navegador ni cuándo se pone la marca del control; las marcas que ya existían valen igual.

En Windows 11 con Chrome, sobre la lección `one-token-at-a-time`, en los dos idiomas, a 1366x768 y a 390 px de ancho, en las cuatro apariencias: con la flecha derecha y con el botón se llega al control sin marca; el botón de marcar la pone y queda a la vista; con todas las respuestas bien queda aprobado el control; con una cambiada, el panel muestra la marca y el puntaje con una menos; al recargar, la marca y el puntaje en cero. En Lectura, que no tiene pasos, el recorrido empieza en su botón de marcar. Cada bloque nuevo queda dentro de su panel, sin partes encimadas, sin desborde de la página ni errores de consola. `npm run build`, `npm run check` y `node scripts/test-visual.mjs` pasan.

No ejecutado: el laboratorio. El cambio no toca el kit, que sigue en la 1.3.0.

## Motor del panorama, 7 de diciembre de 2026

El motor común del panorama (`assets/big-picture.js` y `assets/big-picture.css`) suma funciones que este curso no usa: filas con casilleros, tablas y fichas de lo que muestra una pieza, después segmentos y mensajes que un recorrido borra, después un glosario que convierte las palabras de los textos en un resumen y una ficha, y después lupas que abren una pieza y muestran cómo funciona por dentro, paso a paso. Nada cambia a la vista y la versión del curso no cambia.

En Windows 11 con Chrome, en cada uno de esos cuatro cambios: con el motor del commit anterior y con el nuevo, el panorama dio capturas iguales byte a byte en inglés y en español, con un recorrido en marcha en la apariencia Oscura y con la ficha de una pieza. `npm run build` y `npm run check` pasan, `big-picture.html` no cambia y `node scripts/test-visual.mjs` pasa.

## Versión 1.3.0, 18 de noviembre de 2026

Fecha y commit de la versión publicada: en la portada del curso, el pie muestra la fecha del build y el commit publicado, con enlace al commit, en el idioma elegido. Los escribe en la página el build del sitio (`site/scripts/build.mjs`); fuera del sitio publicado, y en las lecciones, el pie sigue con el lema. `npm run check` pasa.

Pasada de navegador en Chromium con la CSP de `_headers`, sobre el sitio armado: portada del curso en 1440x900 (Clásica, español), 390x844 (Oscura, inglés) y 1366x768 (Oscura, español), con la fecha y el commit visibles en el pie, sin desbordes ni errores de consola.

No ejecutado: el laboratorio. El cambio no toca el kit; la imagen del visor pasa a `prumathe-llm-visor:1.3.0` solo porque lleva la versión del curso en `lessons.json`, y las demás imágenes del kit conservan la etiqueta 1.0.0.

## Versión 1.2.0, 15 de noviembre de 2026

Fichas de zona en el panorama: cada una de las 10 zonas abre su ficha con un clic en su nombre o en su espacio libre, o con Enter: qué es, qué no hace, qué hay adentro, lecciones y los recorridos que la cruzan, en inglés y español. El motor común es el de Microsoft Entra 1.4.0; `npm run check` valida los dos textos de cada ficha en los dos idiomas y sus lecciones.

Pasada de navegador en Chromium con la CSP de `_headers`: cada zona abierta con un clic en su espacio libre en 1440x900 (Clásica, español), 1366x768 (Oscura, inglés), 390x844 (Clásica, español), 1920x1080 (Proyector, inglés) y 1440x900 (Lectura, inglés). En cada una: la URL y la zona marcada siguen a la ficha, la ficha no desborda el panel, un arrastre que empieza en una zona no abre nada, Enter abre una zona con el foco, y el primer botón de «Qué hay adentro» y el primer recorrido de cada ficha funcionan, sin errores de consola. Cada parada de cada recorrido, otra vez con el teclado en 1440x900 (Clásica, inglés), 1366x768 (Oscura, español), 390x844 (Clásica, español) y 1920x1080 (Proyector, inglés), sin problemas ni errores de consola, y cada rótulo dentro de su caja con los cuatro estilos en los dos idiomas.

No ejecutado: el laboratorio. Las fichas de zona no corren ningún comando ni cambian el kit; la imagen del visor pasa a `prumathe-llm-visor:1.2.0` solo porque lleva la versión del curso en `lessons.json`, y las demás imágenes del kit conservan la etiqueta 1.0.0.

## Versión 1.1.0, 14 de noviembre de 2026

El panorama: `big-picture.html`, que se abre con un botón de la portada. 21 piezas, 24 líneas, 8 elementos, 14 recorridos y 133 paradas, en inglés y español. `npm run check` valida los datos con el motor común (ids, geometría, los dos idiomas, lecciones, recorridos que solo se mueven por líneas) y encuentra cada comando que muestra entre los comandos de las lecciones. Los números de las paradas son los de las lecciones, medidos en la corrida de la 1.0.0; el panorama no los vuelve a medir.

Pasada de navegador en Chromium con la CSP de `_headers`: cada parada de cada recorrido con el teclado en 1440x900 (Clásica, inglés), 1366x768 (Oscura, español), 390x844 (Clásica, español) y 1920x1080 (Proyector, inglés). En cada una: el panel nombra la parada, la pieza actual queda marcada, la burbuja queda dentro de la escena y no tapa la pieza de la parada (en un teléfono la burbuja le deja el lugar al panel), sin errores de consola ni desborde horizontal. Cada rótulo medido dentro de su caja en los dos idiomas y en las cuatro apariencias; en 1440x900 la escena se dibuja a 0,88, los nombres a 13,2 px.

No ejecutado: el laboratorio. El panorama no corre ningún comando ni cambia el kit; la imagen del visor pasa a `prumathe-llm-visor:1.1.0` solo porque lleva la versión del curso en `lessons.json`, y las demás imágenes del kit conservan la etiqueta 1.0.0.

## Versión 1.0.0, 20 de octubre de 2026

### Resultado

De los **129 pasos de las 26 lecciones**, 128 pasaron en una corrida secuencial de `scripts/test-labs.mjs`, de la lección 00 a la 25, que arrancó de un estado limpio y con el visor en vivo registrando cada comando. El que falta es opcional y no se corrió: el paso de la lección 09 que manda el mismo pedido a un proveedor remoto, porque necesita una clave en `labs/.env`. El resumen por paso está en [validation-results.json](validation-results.json); el informe completo, con la salida de cada paso, queda en `.qa/labs.json`, que no se versiona.

Estado limpio quiere decir: antes de la corrida se bajaron todos los servicios del proyecto con `docker compose --profile "*" down` y se borraron los volúmenes de la base, del estado de los incidentes, del lab y de los eventos del visor; se conservó solo el de los modelos. Así la lección 01 levantó el visor con el saludo de la lección 00 ya registrado, la 13 corrió sin la base levantada, como la encuentra quien sigue el curso, y la 14 creó el índice desde cero.

Antes de que existiera el visor, el curso ya había corrido entero en orden (`labs-only-0.json`, `labs-lesson-01-without-visor.json` y `labs-from-2.json`) y las lecciones 18 a 25 otra vez en una corrida secuencial completa (`labs-from-18.json`, 47 pasos aprobados), con salidas del modelo idénticas en las dos: las respuestas, las llamadas a tools, los veredictos del juez y las tablas de la evaluación. La corrida de esta validación repitió esas salidas salvo en dos pasos: el 18.5, cuyo comando cambió después de esas corridas (ahora pregunta por CAU-3012, la pregunta code-03 de la evaluación), y el 12.4, que se explica en la sección siguiente. En todo lo demás solo cambiaron los identificadores de sesión de MCP, los horarios y los mensajes de estado de los contenedores.

### Plataforma y versiones

| Componente | Versión ejecutada |
| --- | --- |
| Host | Windows 11 Pro 10.0.26200, PowerShell 5.1.26100 |
| Hardware | Intel Core Ultra 9 275HX, 24 núcleos y 24 hilos, 127,5 GB de RAM; la máquina virtual de Docker con 24 CPU y unos 62,5 GiB |
| Docker Desktop | 4.55.0 (213807), Engine 29.1.3, Compose 2.40.3-desktop.1, contenedores Linux amd64 |
| Node.js | v24.11.0 |
| Servidor de modelos | llama.cpp server b11749, imagen fijada por digest, solo CPU |
| Modelos | `granite-4.2-3b-Q4_K_M.gguf`, `Qwen3-Embedding-0.6B-Q8_0.gguf` y `qwen3-reranker-0.6b-q8_0.gguf`, con el SHA256 de `labs/models/manifest.txt` verificado al descargar |
| Base vectorial | pgvector 0.8.7 sobre PostgreSQL 18 |
| Aplicación | Java 25 (Temurin 25.0.4.1), Spring Boot 4.1.1, Spring AI 2.0.1, SDK Java de MCP 2.0.0 |
| Servidor MCP moderno | SDK de TypeScript de MCP, `@modelcontextprotocol/server` 2.3.1 y `@modelcontextprotocol/node` 2.1.1, sobre Node 24.22.0 |
| Visor | Node 24.22.0 sobre Alpine (`node:24.22.0-alpine`, fijada por digest), sin dependencias; la página se probó en Microsoft Edge 155 sin interfaz |
| Inspector | MCP Inspector 2.11.0, imagen fijada por digest |
| Hilos | `LLM_THREADS=8` en las corridas de la suite; las velocidades de la lección 08 se midieron aparte con 4, el valor por defecto del kit |

Durante las corridas había en la misma máquina otros contenedores ajenos al curso, con carga baja. Son versiones fijadas para reproducir el curso, no una afirmación de que sean las más nuevas.

### Qué tan repetible es lo generado

Todos los pedidos de la suite usan temperatura 0 y semilla 42, salvo los de muestreo de la lección 03, y apagan `cache_prompt`. Con eso, las corridas secuenciales dieron el mismo texto palabra por palabra, con una excepción que se cuenta al final de esta sección. Se midió aparte, contra un servidor de chat con la misma imagen, el mismo modelo y 8 hilos:

- El mismo pedido, solo o después de otros pedidos distintos (cuatro series de 7 a 10 pedidos, cada una con el servidor recién iniciado, con 4 slots o con uno), devolvió siempre el mismo texto.
- Dos pedidos al mismo tiempo cambiaron la respuesta de los dos: el servidor los procesa en el mismo lote, y la aritmética de ese lote no es la de cada pedido solo. Con un solo slot (`-np 1`) cambió igual una de las dos respuestas, así que la configuración de slots no lo evita.

Por eso la suite manda un pedido por vez, y los textos de las lecciones que citan salidas del modelo se compararon con la corrida secuencial. Con otro procesador, con otra cantidad de hilos o con pedidos en paralelo, las respuestas largas pueden ser otras; las lecciones las presentan como la corrida del curso y los controles miran su estructura, no su texto.

La excepción: en la corrida de esta validación, la tercera secuencial, el paso 12.4 dijo con otras palabras lo mismo que en las dos anteriores (`It was last updated on 2026-10-19 at 14:05 UTC. The owner is billing-on-call.` en lugar de `It was last updated on 2026-10-19T14:05:00Z by the billing-on-call owner.`), con un prompt del mismo tamaño, 974 tokens. Las llamadas a tools llevan un identificador que cambia en cada corrida, pero la plantilla de chat no lo incluye en el texto que lee el modelo, así que no explica la diferencia. Repetido después, solo y detrás del paso 12.3, el paso devolvió el texto de las corridas anteriores. La causa no se aisló. El control del paso mira la llamada a la tool y no el texto, y la lección no cita esa respuesta.

### Qué se observó

| Lecciones | Evidencia |
| --- | --- |
| 00 a 04 | Modelos verificados por SHA256 y primer saludo; el visor levantado, con ese saludo ya registrado; la distribución del token siguiente y el bucle de generación; tokens de inglés, español y del código CAU-4021; muestreo con semilla 42 en tres líneas iguales y con temperatura 0; un pedido de 9209 tokens rechazado contra un contexto de 8192. |
| 05 a 08 | Coseno 0,60 entre una oración y su traducción contra 0,39 para otra sin relación, y 0,92 para la negación contra 0,81 para una paráfrasis; el token siguiente de una oración sobre un banco, según su contexto; la plantilla de chat con 16 tokens, con y sin `<think>` abierto; `props` del servidor, memoria de los contenedores y velocidad de lectura y escritura. |
| 09 a 12 | El pedido HTTP de chat con sus roles y `finish_reason`; los eventos del streaming; salida estructurada con y sin schema; el ciclo de tool calling; la memoria de conversación en Spring AI (42 contra 119 tokens de prompt). |
| 13 a 17 | Respuestas sin contexto y con el archivo entero; 16 archivos, 86 chunks (43 por idioma); búsqueda vectorial, por palabras e híbrida para CAU-4021, con la coincidencia exacta fuera del top 5 en la vectorial y en la híbrida; respuestas con citas; el reranker sobre la búsqueda híbrida, con los dos chunks de CAU-4021 primero y segundo, y sobre la vectorial sola, que no recupera lo que esa búsqueda no trajo; para la pregunta en español, el chunk de CAU-4021 tercero y citado en la respuesta. |
| 18 a 19 | Hit rate 16/18, 18/18, 18/18 y 18/18 y MRR 0,75, 0,94, 0,87 y 0,96 para vectorial, palabras, híbrida e híbrida con reranker, iguales en las tres corridas; respuestas 20/20 según los controles y 15/20 según el juez, con los mismos cinco desacuerdos en las tres corridas; las notas plantadas (18 archivos, 88 chunks) dentro del top 4, la orden repetida aun con la regla de la lección y el filtro por confianza que la saca. |
| 20 a 22 | tools/list con las cuatro tools y sus anotaciones, tools/call con `structuredContent`, recursos, template y prompt con rol `user`; la revisión 2025-11-25 con sesión y la 2026-07-28 sin sesión, los errores -32020 y -32022, el servidor de Spring rechazando el pedido moderno y el Inspector en modo moderno terminando con código 1; el mismo servidor por stdio con tres respuestas para cuatro mensajes. |
| 23 a 25 | El agente con las tools de MCP; la llamada que cambia datos negada con `--approve`; con `--allow` y sin `close_incident`, el host cortando la corrida a las 6 llamadas; la descripción envenenada y la orden en el resultado que consigue un `close_incident` real sobre INC-2041; la afirmación falsa de cierre con `--allow`; el 403 para un Origin ajeno; la tarea en inglés y en español del asistente final, y `reset` sin incidentes para reabrir. |

Medido aparte, para afirmaciones puntuales de las lecciones:

- Tokens de prompt del ciclo de tools: el registro del servidor muestra dos pedidos por pregunta, de 443 y 531 tokens con las dos tools de la lección 12 (974 en total) y de 652 y 747 con las cuatro tools de MCP de la lección 23 (1399 en total). Spring AI informa la suma de los pedidos del ciclo.
- Memoria del contenedor de chat con `docker stats`: 2,09 GiB recién iniciado y 2,32 GiB después de un prompt de 6000 tokens; en el paso 8.2 de la corrida, 2,14 GiB.
- Velocidad de escritura por hilos, con el mismo pedido de 89 tokens: unos 10 tokens por segundo con 4 hilos, 13 con 6, 15 con 8, 18 con 12, 19 con 16 y 0,5 con 24; la lectura de un prompt de 1721 tokens fue de unos 73 tokens por segundo con 4 hilos y 139 con 16. Con 24 hilos el proceso ocupó toda la CPU disponible mientras escribía medio token por segundo.
- Las anotaciones por defecto de `@McpTool` en `spring-ai-mcp-annotations` 2.0.1, leídas en la clase compilada que trae la imagen de la app: `readOnlyHint` false, `destructiveHint` true, `idempotentHint` false y `openWorldHint` true.
- `lab tokens "CAU-4022"`: cinco tokens, `CA`, `U`, `-`, `40` y `22`, los del modelo de la lección 02.

### El visor en vivo

Con los eventos de la corrida, `npm run test:visor` pasó sus 17 controles: la página con su CSP y `nosniff`; 405 para POST, PUT y DELETE; 403 para un Host ajeno; 404 para `server.mjs` y para un identificador inválido; todos los eventos se cargan; hay eventos del lab y de la app, sesiones MCP por HTTP y por stdio, y mensajes MCP unidos a los comandos que los mandaron (el agente y `mcp-wire`); cada paso de `lab` o `app`, salvo el opcional con `--remote`, dejó un evento con su misma línea de comando, y ningún encabezado secreto quedó registrado. El control de que la clave de `labs/.env` no aparezca en ningún evento corre solo cuando ese archivo tiene una clave, y en esta corrida no la tenía. El registro quedó con 113 eventos en 3,8 MB: 103 comandos (51 del lab y 52 de la app, tres de ellos de repetir los pasos 12.3 y 12.4) y 10 sesiones MCP que no coinciden con un comando del lab o de la app (9 por HTTP y 1 por stdio). La evidencia queda en `.qa/visor.json`, que no se versiona.

El volumen de eventos funciona lo cree quien lo cree: se probó creado por el visor, que lo monta en solo lectura, y creado por el lab; en los dos casos los comandos escriben y el visor lee.

El comando para empezar el registro de cero (`docker compose run --rm --user root --entrypoint sh lab -c "rm -f /events/*"`) se probó sobre el volumen de otro proyecto de Compose, para no borrar esta evidencia: borra los eventos que escribe el usuario del lab, termina con código 0 aunque no haya nada que borrar y deja el directorio con sus permisos. Que el visor suelte los eventos borrados y que los servidores MCP vuelvan a crear su archivo en el mensaje siguiente se leyó en el código, sin ejecutarlo.

En Edge sin interfaz, por el protocolo de depuración, se eligió cada uno de los 113 eventos en los dos idiomas, a 1280 por 900 y a 390 por 844: 452 vistas sin excepciones, sin errores ni avisos en la consola, sin desborde horizontal y con el idioma pedido. Se revisaron además capturas del agente con el servidor envenenado de la lección 24, con el esquema oscuro y a 390 px, y de la comparación fijada entre la lección 21 legacy y la moderna.

### Verificaciones estáticas e interfaz

`npm run build` genera las 26 páginas de lecciones, los apuntes en los dos idiomas, la tabla de comandos del visor (`labs/visor/static/lessons.json`), el ZIP del kit (72 archivos, sin `.env`, kubeconfig, modelos ni compilados) y `dist/`. `npm run check` recorre lecciones, escenas, preguntas, pasos y controles, renderiza los modelos en las cuatro apariencias y los dos idiomas, y controla imágenes fijadas por digest, puertos solo en 127.0.0.1, el manifiesto de modelos, el visor (el servicio, el volumen de eventos en cada servicio que escribe, solo GET, el control de Host, la CSP, la página sin código en línea y la tabla de comandos al día con los pasos), enlaces, codificación y estilo, y termina sin avisos.

Las 56 páginas (portada, la página de presentación y las 26 lecciones, en los dos idiomas) se cargaron en un navegador Chromium sin interfaz a 1280 por 900 y a 390 por 844: sin errores ni excepciones del curso en la consola y sin desborde horizontal; cada página con su título y el idioma pedido. En las 26 lecciones, en los dos idiomas y a 1280 px, se recorrieron además las tres escenas, las cuatro pestañas y las tres preguntas del control respondidas bien, con el puntaje 3 / 3 al final y sin errores ni desborde. La portada, tres lecciones y la página de presentación se revisaron también en capturas a 1280 px.

### Reproducir

Desde la carpeta del curso, con Docker y Compose v2:

```text
npm run build
npm run check
node scripts/test-labs.mjs
npm run test:visor
```

La suite toca solo el proyecto Compose `prumathe-llm`, corre los comandos de cada lección en orden y escribe su informe en `.qa/`. `--from=N` retoma desde una lección, suponiendo hechas las anteriores; `--only=N` corre una sola. Los pasos opcionales corren solo con `--remote` y un `labs/.env` con clave. `npm run test:visor` necesita el visor levantado (`docker compose up -d --wait visor`, como en la lección 01) y los eventos de una corrida completa, y escribe `.qa/visor.json`. La limpieza y sus efectos sobre los datos están en [labs/README.md](../labs/README.md).

### Fuera de esta evidencia

No se ejecutaron macOS ni Linux como host, ARM64, una GPU ni el paso opcional contra un proveedor remoto. El visor se probó solo en Edge, un navegador Chromium; no en Firefox ni en Safari. Las velocidades y los textos generados valen para esta máquina y esta cantidad de hilos; en otra pueden ser otros, y las lecciones lo dicen. El workflow de GitHub del curso se entrega como configuración y no se ejecutó en GitHub; no se publicó el sitio con este curso.

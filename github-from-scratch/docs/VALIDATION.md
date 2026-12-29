# Evidencia de validación

## Versión 1.8.2, 27/12/2026

El renglón sobre el título de una lección dice su unidad, el nombre de la unidad y el número de la lección, también en un teléfono. Antes el número estaba suelto a la derecha, muy pálido, y en una ventana angosta no aparecía.

En Windows 11 con Chrome, en dos lecciones, en las cuatro apariencias, los dos idiomas y tres anchos, 1366, 1024 y 390 px: el número es el de la lección y el renglón entra en la página. `npm run build`, `npm run check` y `node scripts/test-visual.mjs` pasan. El cambio no toca las actividades, que no se corrieron.

## Motor del panorama, 29/12/2026

El tamaño de la letra de una tabla, que un curso pone en sus datos, ahora cambia la letra y no solo el lugar de cada renglón. Este curso no pone ninguno, así que nada cambia a la vista, y la versión del curso es la misma. Ese mismo día suma también, todo opcional y sin usar acá, una lista de escenas a la izquierda, una ficha para cada escena, y una parada a la que no viajó nada.

En Windows 11 con Chrome, con el motor del commit anterior y con el nuevo, y las animaciones apagadas, el panorama dio capturas iguales byte a byte: en reposo, con una ficha abierta y en la primera parada del primer recorrido, en los dos idiomas, claro y oscuro. `npm run check` pasa.

## Motor del panorama, 27/12/2026

El motor común del panorama suma funciones que este curso no usa: lo que guardan las piezas puede cambiar en cada parada, una tabla puede tener barras, una pieza o una parada puede mostrar el código que corre, y una ficha puede llevar a otra página del curso o decir qué es físicamente la pieza; y el panorama puede abrir una imagen de lo que le pasa a un dato. Nada cambia a la vista, y la versión del curso es la misma.

En Windows 11 con Chrome, con el motor del commit anterior y con el nuevo, y las animaciones apagadas, el panorama dio capturas iguales byte a byte: la portada en las cuatro apariencias, dos paradas de cada recorrido y tres fichas. `npm run check` pasa.

## Versión 1.8.1, 24/12/2026

Contestar una pregunta del control ya no manda el panel arriba: queda donde estaba, y la opción elegida conserva el foco. El foro publicado tenía un marco gris alrededor, porque la política de contenido no deja entrar la hoja de estilos de giscus; el curso lleva ahora esas reglas en su `assets/course.css`, y la política no cambia.

`node scripts/test-visual.mjs` contesta la última pregunta de una lección con el panel desplazado y comprueba que no se mueva; pasa, igual que `npm run build` y `npm run check`. El cambio no toca las actividades, que no se corrieron.

## Versión 1.8.0, 24/12/2026

La discusión de cada lección deja de ser la última tarjeta de Profundizá y pasa a su propia pestaña, la última de la fila. El hilo se carga al abrirla, sin otro botón; en Lectura, que muestra todo en una página, es una sección al final y espera su botón. Dos líneas de texto llevan a ella: abajo del último paso de la actividad y abajo del control, recién cuando cada pregunta tiene una respuesta. En un teléfono las cinco pestañas no entraban con sus números: ahí se van los números, queda el ✓ de un control aprobado, y la fila se desplaza si hace falta. Con el foro apagado en `assets/forum.js` no hay pestaña ni líneas.

En Windows 11 con Chrome, sobre la lección `commits`: servida desde localhost, el widget de giscus carga al abrir la pestaña y no antes, sin errores de consola; el final de la fila de pestañas se midió a 390 y a 360 px, en los dos idiomas, en Clásica, Oscura y Proyector. `node scripts/test-visual.mjs` suma el recorrido de la discusión (la pestaña, las dos líneas, el teléfono y Lectura) y pasa, igual que `npm run build` y `npm run check`.

No ejecutado: entrar con una cuenta de GitHub y publicar en el hilo, otros navegadores y un lector de pantalla. Tampoco los experimentos ni las actividades de GitHub: el cambio no toca el kit.

## Versión 1.7.2, 21/12/2026

Las marcas de avance dicen lo que saben. En el último paso de la actividad, seguir y marcar son dos botones: el que sigue, y la flecha derecha del teclado, llevan al control sin marcar, y otro botón marca la actividad, con una línea que dice que la marca quien cursa: el sitio no ve su terminal ni su cuenta de GitHub. Un control ya aprobado muestra la marca y el intento en curso por separado, y el renglón al pie del control dice quién puso cada marca. No cambian las claves guardadas en el navegador ni cuándo se pone la marca del control; las marcas que ya existían valen igual.

En Windows 11 con Chrome, sobre la lección `commits`, en los dos idiomas, a 1366x768 y a 390 px de ancho, en las cuatro apariencias: con la flecha derecha y con el botón se llega al control sin marca; el botón de marcar la pone y queda a la vista; con todas las respuestas bien queda aprobado el control; con una cambiada, el panel muestra la marca y el puntaje con una menos; al recargar, la marca y el puntaje en cero. En Lectura, que no tiene pasos, el recorrido empieza en su botón de marcar. Cada bloque nuevo queda dentro de su panel, sin partes encimadas, sin desborde de la página ni errores de consola. `npm run build`, `npm run check` y `node scripts/test-visual.mjs` pasan.

No ejecutado: los experimentos y las actividades de GitHub. El cambio no toca el kit.

## Motor del panorama, 07/12/2026

El motor común del panorama (`assets/big-picture.js` y `assets/big-picture.css`) suma funciones que este curso no usa: filas con casilleros, tablas y fichas de lo que muestra una pieza, después segmentos y mensajes que un recorrido borra, después un glosario que convierte las palabras de los textos en un resumen y una ficha, y después lupas que abren una pieza y muestran cómo funciona por dentro, paso a paso. Nada cambia a la vista y la versión del curso no cambia.

En Windows 11 con Chrome, en cada uno de esos cuatro cambios: con el motor del commit anterior y con el nuevo, el panorama dio capturas iguales byte a byte en inglés y en español, con un recorrido en marcha en la apariencia Oscura y con la ficha de una pieza. `npm run build` y `npm run check` pasan, `big-picture.html` no cambia y `node scripts/test-visual.mjs` pasa.

## Versión 1.7.0, 18/11/2026

Fecha y commit de la versión publicada: en la portada del curso, el pie muestra la fecha del build y el commit publicado, con enlace al commit, en el idioma elegido. Los escribe en la página el build del sitio (`site/scripts/build.mjs`); fuera del sitio publicado, y en las lecciones, el pie sigue con el lema. `npm run check` pasa.

Pasada de navegador en Chromium con la CSP de `_headers`, sobre el sitio armado: portada del curso en 1440x900 (Clásica, español), 390x844 (Oscura, inglés) y 1366x768 (Oscura, español), con la fecha y el commit visibles en el pie, sin desbordes ni errores de consola.

No ejecutado: los experimentos y las actividades de GitHub. El cambio no toca el kit.

## Versión 1.6.0, 15/11/2026

Fichas de zona en el panorama: cada una de las 4 zonas abre su ficha con un clic en su nombre o en su espacio libre, o con Enter: qué es, qué no hace, qué hay adentro, lecciones y los recorridos que la cruzan, en inglés y español. El motor común es el de Microsoft Entra 1.4.0; `npm run check` valida los dos textos de cada ficha en los dos idiomas y sus lecciones.

Pasada de navegador en Chromium con la CSP de `_headers`: cada zona abierta con un clic en su espacio libre en 1440x900 (Clásica, español), 1366x768 (Oscura, inglés), 390x844 (Clásica, español), 1920x1080 (Proyector, inglés) y 1440x900 (Lectura, inglés). En cada una: la URL y la zona marcada siguen a la ficha, la ficha no desborda el panel, un arrastre que empieza en una zona no abre nada, Enter abre una zona con el foco, y el primer botón de «Qué hay adentro» y el primer recorrido de cada ficha funcionan, sin errores de consola. Cada parada de cada recorrido, otra vez con el teclado en 1440x900 (Clásica, inglés), 1366x768 (Oscura, español), 390x844 (Clásica, español) y 1920x1080 (Proyector, inglés), sin problemas ni errores de consola, y cada rótulo dentro de su caja con los cuatro estilos en los dos idiomas.

No ejecutado: los experimentos y las actividades de GitHub. Las fichas de zona no corren ningún comando ni cambian el kit.

## Versión 1.5.0, 14/11/2026

El panorama: `big-picture.html`, que se abre con un botón de la portada. 16 piezas, 18 líneas, 8 elementos, 10 recorridos y 62 paradas, en inglés y español. `npm run check` valida los datos con el motor común (ids, geometría, los dos idiomas, lecciones, recorridos que solo se mueven por líneas) y encuentra cada comando que muestra entre los comandos de las lecciones.

Pasada de navegador en Chromium con la CSP de `_headers`: cada parada de cada recorrido con el teclado en 1440x900 (Clásica, inglés), 1366x768 (Oscura, español), 390x844 (Clásica, español) y 1920x1080 (Proyector, inglés). En cada una: el panel nombra la parada, la pieza actual queda marcada, la burbuja queda dentro de la escena y no tapa la pieza ni la rama de la parada (en un teléfono la burbuja le deja el lugar al panel), sin errores de consola ni desborde horizontal. Cada rótulo medido dentro de su caja en los dos idiomas; en 1440x900 la escena se dibuja a 0,78, los nombres a 11,8 px.

No ejecutado: los experimentos y las actividades de GitHub. El panorama no corre ningún comando ni cambia el kit.

## Versión 1.4.0, 20/10/2026

Visor en vivo: `node lab.mjs visor` sirve en 127.0.0.1:18092 una página que lee los repositorios de `labs/runs/` cada medio segundo (`labs/visor.mjs`, sin dependencias, y la página en `labs/visor/`). `lab.mjs` suma el modo `--step`, que frena antes de cada operación que cambia un repositorio y deja su avance en `progress.json` dentro de la corrida. La lección 00 suma el paso que abre el visor (81 pasos en total) y cada lección dice en su pestaña de actividad qué mirar en él. `npm run test:visor` se suma a `release` y a los dos workflows de validación.

Ejecutado en la laptop del curso (Windows 11, Git 2.51.0, Node.js 24.11.0): `npm run build` y `npm run check`, que ahora también comparan la tabla de lecciones del visor con el currículo, exigen la nota del visor en cada lección, que la página no escriba estilos en línea, que el servidor escuche solo en 127.0.0.1 y que la lectura use `--no-optional-locks`, y que el ZIP incluya el visor; `node lab.mjs all` sigue pasando sus 41 aserciones con el modo nuevo apagado; `npm run test:visor`, 5 comprobaciones aprobadas: la página, 405 para POST y DELETE, 403 para otro host, 404 fuera de la página, CSP y encabezados; la corrida completa leída (25 repositorios, un merge de dos padres, un tag anotado, remotos dentro de la corrida y un archivo borrado que sigue en la historia) sin que ningún archivo cambie de contenido ni de fecha en 40 lecturas; y tres experimentos con `--step`, verificando lo que el visor muestra en cada pausa: en staging, HEAD 09:00, index 10:00 y archivo 11:00 antes del commit; en conflict, MERGE_HEAD, las etapas 1, 2 y 3 (09:00, 11:00 y 10:00), las marcas en el archivo y el evento; en sync, origin/main viejo antes del fetch, movido después con main quieto, y el push rechazado con el remoto sin cambios. En un navegador de la laptop, a 1440 por 900 en español y a 390 por 844 en inglés, sobre una corrida de conflict: el panel de detalle de un repositorio, HEAD, un commit, una rama y un archivo en cada uno de sus tres lugares, sin desborde horizontal y sin errores de consola.

No ejecutado: Linux y macOS, ni `--step` en una terminal interactiva de esos sistemas. Los workflows de validación corren `test:visor` en Linux; la prueba detecta cada pausa por el estado del visor y no por la salida del asistente, que en Linux y macOS puede llegar con demora a un pipe.

## Versión 1.3.1, 19/10/2026

El glosario visual mostraba el modelo de cada término en una caja de 130 px de alto, así que un dibujo de 760 por 430 unidades quedaba a cerca del 30 % y sus rótulos no se podían leer. Ahora el glosario abre en un diálogo de 880 px de ancho y dibuja el modelo en su propia proporción, tan alto como lo permite la pantalla una vez que entran el término, la definición y los botones (`assets/course.css`, `assets/app.js`). Experimentos, lecciones y requisitos sin cambios. Ejecutado: `npm run build` y `npm run check`; en un navegador sin interfaz, el dibujo pasó a 107 % en 1920 por 1080, 100 % en 1440 por 900 y 69 % en 1366 por 768 (Clásico y Oscuro; Lectura y Proyector entre 56 % y 95 % en los dos tamaños menores, para dejar lugar a su texto más grande), sin desplazar el diálogo en esos tres tamaños, en las cuatro apariencias y los dos idiomas, para cada uno de los 37 términos; a 390 px de ancho llega al 40 %, limitado por el ancho de la pantalla. El diálogo de ayuda conserva su ancho y el modelo ampliado el suyo; sin errores de consola.

La pestaña Control no se podía desplazar: el panel tenía margen automático vertical, así que tomaba el alto de su contenido en lugar del de su fila y, con la página fija, la última pregunta y los botones de cierre quedaban debajo de la ventana, más todavía a medida que se abrían las explicaciones. Ahora el panel conserva los márgenes automáticos solo a los costados (`assets/course.css`). Ejecutado en un navegador sin interfaz, respondiendo las tres preguntas de cada lección y desplazando el panel como lo haría un lector: antes del cambio el último elemento del control quedaba fuera de alcance en las 20 lecciones a 1920 por 950 y a 1366 por 768; después, la última respuesta y los botones de cierre del control, y la última tarjeta de Profundizá, se pueden traer a la vista en las 20 lecciones a 1920 por 950, 1366 por 768, 1280 por 720 y 390 por 844, en las cuatro apariencias.

## Versión 1.3.0, 18/10/2026

Una discusión por lección (GitHub Discussions a través de giscus) al final de la pestaña Profundizá, cargada solo a pedido en el sitio publicado; configuración en `assets/forum.js`, CSP en `_headers`. Experimentos, lecciones y requisitos sin cambios respecto de la 1.2.0, así que su evidencia sigue valiendo. Ejecutado: `npm run build` y `npm run check` con los controles nuevos del foro (configuración, `forum.js` en las páginas, CSP que permite giscus); la tarjeta y el enlace alternativo renderizados en los dos idiomas en un navegador sin interfaz, sin errores de consola, y con los identificadores del repositorio público y de la categoría "GitHub from scratch" en `assets/forum.js`, el botón cargó el widget real por https en un navegador sin interfaz (marco de giscus.app con el término `github-from-scratch/capstone`, 0 comentarios, iniciar sesión con GitHub) en la lección 19. No ejecutado: publicar un comentario, que necesita una sesión de GitHub; el hilo de cada lección lo crea giscus con el primer comentario.

## Versión 1.2.0, 18/10/2026

Página nueva "Qué son Git y GitHub" (`what-git-and-github-are.html`, texto en `assets/about.js`), fuera de la numeración de lecciones; experimentos, lecciones y requisitos sin cambios respecto de la 1.1.0, así que su evidencia sigue valiendo. Ejecutado: `npm run build` y `npm run check` con los controles nuevos de la página (cadenas bilingües, seis hitos, tres columnas, fuentes https, página generada y publicada en `dist/`); la página renderizada en un navegador sin interfaz en los dos idiomas, en las cuatro apariencias y a 390 px, sin errores de consola ni desborde horizontal; las fuentes oficiales listadas al pie abiertas y contrastadas en la fecha indicada. No ejecutado: nada nuevo en una cuenta de GitHub.

## Versión 1.1.0, 18/10/2026

Correcciones de la revisión del 18 de octubre de 2026 (carpeta `reviews/` del repositorio de cursos) aplicadas: actions de ejemplo y workflows a v7, mínimo declarado de Git 2.32, textos de las actividades de las lecciones 10, 16 y 19, terminología en español, página 404 propia y controles nuevos en `scripts/check.mjs`.

`npm run build`, `npm run check` y `node labs/lab.mjs all` ejecutados sobre la 1.1.0 en dos plataformas: Windows con PowerShell 5.1, Git 2.51.0.windows.1 y Node v24.11.0, y Linux con Git 2.43.0 y Node v22.22.0. En las dos: 20 páginas construidas, `check` en PASS con sus controles nuevos y 14 experimentos con 41 aserciones aprobadas. Las 42 páginas (portada y lecciones, ambos idiomas) se renderizaron además en un navegador sin interfaz a 1280 px sin errores de consola ni desborde horizontal. Las secciones siguientes describen la 1.0.0 y siguen valiendo para la 1.1.0 en lo que no cambió.

## Versión 1.0.0, 18/10/2026

Plataforma ejecutada: Windows, PowerShell, Git `2.51.0.windows.1`, Node.js `v24.11.0`. Base mínima declarada del kit: Git 2.28 y Node.js 22. Esas versiones mínimas y Linux/macOS no se ejecutaron en esta validación. GitHub se trata como servicio y sus funciones se contrastaron con documentación oficial en la fecha indicada.

| Verificación | Evidencia | Resultado |
| --- | --- | --- |
| Construcción estática | `node scripts/build.mjs` | 20 páginas de lección, portada, dos apuntes, ZIP y `dist/` |
| Contenido y artefactos | `node scripts/check.mjs` | 20 lecciones, 60 escenas, 60 preguntas, 80 pasos, 37 términos; 1584 renderizaciones con controles, ambos idiomas y cuatro apariencias; enlaces locales, sintaxis, versiones y exclusión de ejecuciones del ZIP |
| Experimentos reales | `node labs/lab.mjs all` | 14 experimentos, 41 aserciones aprobadas; [resultado registrado](lab-results.txt) |
| Prueba del ejemplo de Actions, local | Dos ejecuciones de `hours.test.mjs` desde `check` | README con 09:00 falla; con 10:00 pasa. No es una ejecución alojada de Actions |
| Portabilidad del kit | ZIP extraído en una carpeta nueva; `node labs/lab.mjs staging` desde esa copia | 3 aserciones aprobadas sin depender de archivos del curso |

Los escenarios ejecutados prueban instantáneas anteriores, preparación distinta del archivo de trabajo, movimiento de ramas, fast-forward, merge con dos padres, conflicto y resolución, referencia remota desactualizada, fetch sin integración, rechazo de push divergente, topología de copias, igualdad de árboles con distintas historias, revert frente a soft reset, estabilidad del tag y persistencia histórica de un marcador ficticio eliminado.

La ejecución usa carpetas nuevas dentro de `labs/runs/`, configuración aislada y solo protocolo de archivos. No se accedió a remotos del usuario ni a cuentas GitHub. Las salidas completas permanecen como material temporal de trabajo; el resumen de aserciones se conserva en este documento enlazado.

## Interfaz en navegador

Se recorrieron las veinte páginas en los dos idiomas y las cuatro apariencias. Se verificaron portada, modelo de preparación, control oscuro, vista Lectura, cambio del modelo con teclado, inspección de objetos con Enter, cambio de idioma conservando el paso, comando plegado y desplegado, respuesta incorrecta seguida de corrección y búsqueda del glosario con enlace a la lección, sin errores ni advertencias en la consola. Se comprobaron rutas relativas, scripts locales y funcionamiento servido en loopback; la apertura directa por `file://` no se probó. La vista estrecha se revisó a unos 800 px de ancho. No equivale a una matriz de dispositivos ni a una auditoría de accesibilidad.

## Revisión de fuentes

Se consultaron GitHub Docs, el libro Pro Git y manuales oficiales de Git. El mapa por lección vive en [`assets/reference.js`](../assets/reference.js), incluidas las referencias complementarias. Se contrastaron en especial: Git y GitHub, index, ramas, integración y conflictos, remotos, fetch/pull, forks, issues, PR, estrategias de integración, revisiones y autoaprobación, Actions, rulesets, releases y tratamiento de datos sensibles.

El ejemplo usa `actions/checkout@v7` y `actions/setup-node@v7`, con Node 22 para la prueba; se revisaron sus [instrucciones oficiales de checkout](https://github.com/actions/checkout/blob/v7/README.md) y [setup-node](https://github.com/actions/setup-node/blob/v7/README.md). Son etiquetas de versión mayor, no fijaciones a un SHA inmutable. El ejemplo enseña el flujo; no se presenta como una plantilla de endurecimiento de producción.

## Límites

No se ejecutaron las seis actividades en una cuenta GitHub: creación de issue y PR, revisión de otra persona, Actions alojado, reglas y entrega integradora. Sus pasos están contrastados con fuentes y ofrecen alternativa de caso de estudio. Tampoco se publicó el curso ni se verificaron planes de cuenta, navegadores móviles reales o lector de pantalla. No hay mediciones de tiempo con estudiantes. Esos límites no se sustituyen con modelos ni resultados locales.

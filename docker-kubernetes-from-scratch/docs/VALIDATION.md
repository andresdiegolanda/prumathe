# Validación

Este documento registra evidencia ejecutada y límites por versión; los modelos del navegador siguen siendo ilustrativos. Cada sección dice qué se ejecutó, en qué plataforma y qué quedó fuera.

## Versión 1.8.2, 27 de diciembre de 2026

El renglón sobre el título de una lección dice su unidad, el nombre de la unidad y el número de la lección, también en un teléfono. Antes el número estaba suelto a la derecha, muy pálido, y en una ventana angosta no aparecía.

En Windows 11 con Chrome, en dos lecciones, en las cuatro apariencias, los dos idiomas y tres anchos, 1366, 1024 y 390 px: el número es el de la lección y el renglón entra en la página. `npm run build`, `npm run check` y `node scripts/test-visual.mjs` pasan. El cambio no toca los laboratorios, que no se corrieron.

## Motor del panorama, 29 de diciembre de 2026

El tamaño de la letra de una tabla, que un curso pone en sus datos, ahora cambia la letra y no solo el lugar de cada renglón. Este curso no pone ninguno, así que nada cambia a la vista, y la versión del curso es la misma. Ese mismo día suma también, todo opcional y sin usar acá, una lista de escenas a la izquierda, una ficha para cada escena, y una parada a la que no viajó nada.

En Windows 11 con Chrome, con el motor del commit anterior y con el nuevo, y las animaciones apagadas, el panorama dio capturas iguales byte a byte: en reposo, con una ficha abierta y en la primera parada del primer recorrido, en los dos idiomas, claro y oscuro. `npm run check` pasa.

## Motor del panorama, 27 de diciembre de 2026

El motor común del panorama suma funciones que este curso no usa: lo que guardan las piezas puede cambiar en cada parada, una tabla puede tener barras, una pieza o una parada puede mostrar el código que corre, y una ficha puede llevar a otra página del curso o decir qué es físicamente la pieza; y el panorama puede abrir una imagen de lo que le pasa a un dato. Nada cambia a la vista, y la versión del curso es la misma.

En Windows 11 con Chrome, con el motor del commit anterior y con el nuevo, y las animaciones apagadas, el panorama dio capturas iguales byte a byte: la portada en las cuatro apariencias, dos paradas de cada recorrido y tres fichas. Una de las fichas alterna entre dos capturas, las mismas y con la misma frecuencia con cualquiera de los dos motores. `npm run check` pasa.

## Versión 1.8.1, 24 de diciembre de 2026

Contestar una pregunta del control ya no manda el panel arriba: queda donde estaba, y la opción elegida conserva el foco. El foro publicado tenía un marco gris alrededor, porque la política de contenido no deja entrar la hoja de estilos de giscus; el curso lleva ahora esas reglas en su `assets/course.css`, y la política no cambia.

`node scripts/test-visual.mjs` contesta la última pregunta de una lección con el panel desplazado y comprueba que no se mueva; pasa, igual que `npm run build` y `npm run check`. El cambio no toca los laboratorios, que no se corrieron.

## Versión 1.8.0, 24 de diciembre de 2026

La discusión de cada lección deja de ser la última tarjeta de Profundizá y pasa a su propia pestaña, la última de la fila. El hilo se carga al abrirla, sin otro botón; en Lectura, que muestra todo en una página, es una sección al final y espera su botón. Dos líneas de texto llevan a ella: abajo del último paso del laboratorio y abajo del control, recién cuando cada pregunta tiene una respuesta. En un teléfono las cinco pestañas no entraban con sus números: ahí se van los números, queda el ✓ de un control aprobado, y la fila se desplaza si hace falta. Con el foro apagado en `assets/forum.js` no hay pestaña ni líneas.

En Windows 11 con Chrome, sobre la lección `containers`: servida desde localhost, el widget de giscus carga al abrir la pestaña y no antes, sin errores de consola; el final de la fila de pestañas se midió a 390 y a 360 px, en los dos idiomas, en Clásica, Oscura y Proyector. `node scripts/test-visual.mjs` suma el recorrido de la discusión (la pestaña, las dos líneas, el teléfono y Lectura) y pasa, igual que `npm run build` y `npm run check`.

No ejecutado: entrar con una cuenta de GitHub y publicar en el hilo, otros navegadores y un lector de pantalla. Tampoco el laboratorio: el cambio no toca el kit, que sigue en la 1.7.0.

## Versión 1.7.2, 21 de diciembre de 2026

Las marcas de avance dicen lo que saben. En el último paso del laboratorio, seguir y marcar son dos botones: el que sigue, y la flecha derecha del teclado, llevan al control sin marcar, y otro botón marca el laboratorio, con una línea que dice que lo marca quien cursa: el sitio no ve su terminal. Un control ya aprobado muestra la marca y el intento en curso por separado, y el renglón al pie del control dice quién puso cada marca. No cambian las claves guardadas en el navegador ni cuándo se pone la marca del control; las marcas que ya existían valen igual.

En Windows 11 con Chrome, sobre la lección `containers`, en los dos idiomas, a 1366x768 y a 390 px de ancho, en las cuatro apariencias: con la flecha derecha y con el botón se llega al control sin marca; el botón de marcar la pone y queda a la vista; con todas las respuestas bien queda aprobado el control; con una cambiada, el panel muestra la marca y el puntaje con una menos; al recargar, la marca y el puntaje en cero. En Lectura, que no tiene pasos, el recorrido empieza en su botón de marcar. Cada bloque nuevo queda dentro de su panel, sin partes encimadas, sin desborde de la página ni errores de consola. `npm run build`, `npm run check` y `node scripts/test-visual.mjs` pasan.

No ejecutado: el laboratorio. El cambio no toca el kit, que sigue en la 1.7.0.

## Motor del panorama, 7 de diciembre de 2026

El motor común del panorama (`assets/big-picture.js` y `assets/big-picture.css`) suma funciones que este curso no usa: filas con casilleros, tablas y fichas de lo que muestra una pieza, después segmentos y mensajes que un recorrido borra, después un glosario que convierte las palabras de los textos en un resumen y una ficha, y después lupas que abren una pieza y muestran cómo funciona por dentro, paso a paso. Nada cambia a la vista y la versión del curso no cambia.

En Windows 11 con Chrome, en cada uno de esos cuatro cambios: con el motor del commit anterior y con el nuevo, el panorama dio capturas iguales byte a byte en inglés y en español, con un recorrido en marcha en la apariencia Oscura y con la ficha de una pieza. `npm run build` y `npm run check` pasan, `big-picture.html` no cambia y `node scripts/test-visual.mjs` pasa.

## Kit 1.7.0 en Linux, 19 de noviembre de 2026

Primera corrida de las prácticas fuera de la laptop del curso, en runners de GitHub Actions: Ubuntu 26.04.1 LTS, Docker Engine 29.4.2, Compose 5.1.3, kind 0.33.0, kubectl 1.37.0 y Node.js 22. Las corridas anotan sus versiones desde la de las 09:21 UTC; el kernel y el parche de Node.js cambian de un runner a otro. Las corre el workflow `suites.yml` del repositorio, de noche si el repositorio cambió en el día, y a demanda. El kit tiene desde esta fecha su propia versión, 1.7.0, la etiqueta que ya llevaba la imagen del visor (ver TEACHING.md).

Ejecutado: `node scripts/test-labs.mjs all`, las 102 prácticas de las 25 lecciones más la comprobación del puerto publicado, con kubectl desde el host y el kubeconfig del curso. Es la ruta que enseñan las lecciones 13 a 24, que en la laptop solo se había ejecutado dentro del nodo kind. Pasó completa en cinco corridas del 19 de noviembre.

La primera corrida de ese día falló en el paso 2.2, que esperaba `exited 0` y vio `exited 137`: la suite detenía el contenedor antes de que su proceso instalara el manejador de SIGTERM. No depende de Linux: en la laptop, detener el contenedor apenas creado dio 137 tres veces de tres, y esperando dos segundos dio 0. La suite espera ahora el primer health check de un contenedor iniciado en segundo plano. El texto del paso no cambia, porque quien escribe los comandos a mano tarda más que eso.

De la suite `visor`, el plano Docker: la página, 405 para los métodos de escritura, 403 para otro host, CSP y encabezados; la app con su puerto, su volumen, su red y su secreto; los eventos de Docker; y diez segundos sin efectos. El visor abre el socket con `DOCKER_GID` puesto en el grupo del socket, la vía que el kit describe para Linux con Docker Engine y que hasta ahora no se había corrido.

No anda en Linux con Docker Engine: el plano de Kubernetes del visor. kind escribe `kubeconfig` con permisos 600 y con dueño el usuario del host (uid 1001 en el runner), y el visor corre con el usuario 10001, así que no lo puede leer: su `/api/state` informa `PermissionError` y la suite se corta en la espera de los dos nodos. En la laptop, con Docker Desktop, el visor sí lo lee (entrada de la 1.4.0). Tiene su card en el tablero del repositorio; hasta que se corrija, el workflow deja fallar esa suite sin hacer fallar la corrida y anota lo que el visor ve.

No ejecutado: macOS; la apertura por archivo en un navegador convencional; las prácticas de Kubernetes por la ruta de host en Windows, porque la laptop del curso sigue interceptando TLS en el endpoint local.

## Versión 1.7.0, 18 de noviembre de 2026

Fecha y commit de la versión publicada: en la portada del curso, el pie muestra la fecha del build y el commit publicado, con enlace al commit, en el idioma elegido. Los escribe en la página el build del sitio (`site/scripts/build.mjs`); fuera del sitio publicado, y en las lecciones, el pie sigue con el lema. `npm run check` pasa.

Pasada de navegador en Chromium con la CSP de `_headers`, sobre el sitio armado: portada del curso en 1440x900 (Clásica, español), 390x844 (Oscura, inglés) y 1366x768 (Oscura, español), con la fecha y el commit visibles en el pie, sin desbordes ni errores de consola.

No ejecutado: el laboratorio. El cambio no toca el kit; la imagen del visor pasa a `prumathe-visor:1.7.0` solo porque lleva la versión del curso.

## Versión 1.6.0, 15 de noviembre de 2026

Fichas de zona en el panorama: cada una de las 8 zonas abre su ficha con un clic en su nombre o en su espacio libre, o con Enter: qué es, qué no hace, qué hay adentro, lecciones y los recorridos que la cruzan, en inglés y español. El motor común es el de Microsoft Entra 1.4.0; `npm run check` valida los dos textos de cada ficha en los dos idiomas y sus lecciones.

Pasada de navegador en Chromium con la CSP de `_headers`: cada zona abierta con un clic en su espacio libre en 1440x900 (Clásica, español), 1366x768 (Oscura, inglés), 390x844 (Clásica, español), 1920x1080 (Proyector, inglés) y 1440x900 (Lectura, inglés). En cada una: la URL y la zona marcada siguen a la ficha, la ficha no desborda el panel, un arrastre que empieza en una zona no abre nada, Enter abre una zona con el foco, y el primer botón de «Qué hay adentro» y el primer recorrido de cada ficha funcionan, sin errores de consola. Cada parada de cada recorrido, otra vez con el teclado en 1440x900 (Clásica, inglés), 1366x768 (Oscura, español), 390x844 (Clásica, español) y 1920x1080 (Proyector, inglés), sin problemas ni errores de consola, y cada rótulo dentro de su caja con los cuatro estilos en los dos idiomas.

No ejecutado: el laboratorio. Las fichas de zona no corren ningún comando ni cambian el kit; la imagen del visor pasa a `prumathe-visor:1.6.0` solo porque lleva la versión del curso.

## Versión 1.5.0, 14 de noviembre de 2026

El panorama: `big-picture.html`, que se abre con un botón de la portada. 23 piezas, 26 líneas, 8 elementos, 12 recorridos y 78 paradas, en inglés y español. `npm run check` valida los datos con el motor común (ids, geometría, los dos idiomas, lecciones, recorridos que solo se mueven por líneas) y encuentra cada comando que muestra entre los comandos de las lecciones.

Pasada de navegador en Chromium con la CSP de `_headers`: cada parada de cada recorrido con el teclado en 1440x900 (Clásica, inglés), 1366x768 (Oscura, español), 390x844 (Clásica, español) y 1920x1080 (Proyector, inglés). En cada una: el panel nombra la parada, la pieza actual queda marcada, la burbuja queda dentro de la escena y no tapa la pieza de la parada (en un teléfono la burbuja le deja el lugar al panel), sin errores de consola ni desborde horizontal. Cada rótulo medido dentro de su caja en los dos idiomas; en 1440x900 la escena se dibuja a 0,78, los nombres a 11,8 px.

No ejecutado: el laboratorio. El panorama no corre ningún comando ni cambia el kit; la imagen del visor pasa a `prumathe-visor:1.5.0` solo porque lleva la versión del curso.

## Versión 1.4.0, 20 de octubre de 2026

Visor en vivo: el servicio `visor` de `labs/compose.yaml`, con perfil propio y publicado solo en 127.0.0.1:18091. Su imagen, `prumathe-visor:1.4.0`, se construye desde `labs/visor/` sobre la misma base Python fijada por digest que la app y usa solo la biblioteca estándar. Lee Docker por el socket y el clúster de la lección 13 por la red `kind`, con el kubeconfig del curso montado en solo lectura. La lección 01 suma el paso que lo levanta y la 13 el que lo conecta al clúster (102 pasos en total); cada lección desde la 01 dice en su pestaña de laboratorio qué seguir en él, y la 08 avisa que `docker compose ps` también lo lista. `package.json`, `curriculum.js` y la etiqueta de la imagen pasan a 1.4.0; las etiquetas de la aplicación didáctica no cambian.

Ejecutado en la laptop del curso (Windows 11, Docker Desktop 4.55.0 con Engine 29.1.3, Compose 2.40.3, Node.js 24.11.0), con el clúster `prumathe-dk` de Kubernetes 1.37.0 en kind. `npm run build` y `npm run check`, que ahora también comparan la tabla de lecciones del visor con el currículo, exigen que cada comando que ofrece su panel sea una línea de la práctica de su lección, que la página no escriba estilos en línea y que los módulos de lectura solo emitan GET. Los dos pasos nuevos, `docker compose up -d --wait visor` y `docker network connect kind prumathe-dk-visor-1`; `docker compose config --services` lista solo `app`, y `docker compose ps` lista `app` y `visor`. La suite `visor` de `scripts/test-labs.mjs` con `--in-node`, 9 comprobaciones aprobadas: la página, 405 para POST y DELETE, 403 para otro host, CSP y encabezados; el plano Docker con la app en 127.0.0.1:18080, el volumen, la red del proyecto y el secreto montado; un contenedor de menos de un segundo con su código de salida 3, la app unhealthy con el proceso corriendo y de vuelta a healthy; diez segundos sin cambios en contenedores, imágenes y volúmenes del curso ni eventos fuera de los health checks; dos nodos Ready, el Deployment 2/2 con sus endpoints y los Pods reemplazados con nombres nuevos; readiness en false con el proceso corriendo y su endpoint afuera, y de vuelta; diez segundos sin que cambie el resourceVersion de ningún objeto de dk-lab, sin objetos del visor; los Secrets solo por nombre; y, con el visor desconectado de la red kind, la última lectura buena conservada y marcada como vieja, y la vuelta al reconectarlo. Con `--in-node` los comandos kubectl de la suite corren dentro del nodo de control, porque en esta laptop un producto local intercepta TLS en loopback; el visor no pasa por ahí, lee por la red kind con el kubeconfig del curso.

En un navegador de la laptop, a 1440 por 900, a 800 de ancho y a 390 por 844, en los dos idiomas: los dos planos; el panel de detalle, con sus comandos, de cada clase de objeto presente (nodo, Deployment, ReplicaSet, Pod, Service, ConfigMap, Secret, PVC y RoleBinding; la imagen de la app, la base fijada y la imagen de los nodos; el contenedor de la app, los nodos como contenedores, el volumen y las dos redes); el Pod y su endpoint resaltados juntos al pasar el mouse; el aviso de lectura vieja al desconectar la red kind; `docker tag` y `docker image rm` de la lección 11 como eventos. Sin desborde horizontal a 390 y sin errores de consola.

No ejecutado: macOS; Linux con Docker Engine, donde el socket suele ser del grupo `docker` y el visor necesita `DOCKER_GID` (la vía está escrita en el kit pero no se corrió); las suites `docker` y `kubernetes` completas con el visor abierto.

## Versión 1.3.1, 19 de octubre de 2026

El glosario visual mostraba el modelo de cada término en una caja de 130 px de alto, así que un dibujo de 760 por 460 unidades quedaba a cerca del 28 % y sus rótulos no se podían leer. Ahora el glosario abre en un diálogo de 880 px de ancho y dibuja el modelo en su propia proporción, tan alto como lo permite la pantalla una vez que entran el término, la definición y los botones (`assets/course.css`, `assets/app.js`). Labs, lecciones y versiones fijadas sin cambios. Ejecutado: `npm run build` y `npm run check`; en un navegador sin interfaz, el dibujo pasó del 28 % al 100 % en 1920 por 1080, al 93 % en 1440 por 900 y al 65 % en 1366 por 768 (Clásico y Oscuro; Lectura y Proyector entre 52 % y 84 % en los dos tamaños menores, para dejar lugar a su texto más grande), sin desplazar el diálogo en esos tres tamaños, en las cuatro apariencias y los dos idiomas, para cada uno de los 40 términos; a 390 px de ancho pasa del 28 % al 40 %, limitado por el ancho de la pantalla. El diálogo de ayuda conserva su ancho y el modelo ampliado el suyo; sin errores de consola.

La pestaña Control no se podía desplazar: el panel tenía margen automático vertical, así que tomaba el alto de su contenido en lugar del de su fila y, con la página fija, la última pregunta y los botones de cierre quedaban debajo de la ventana, más todavía a medida que se abrían las explicaciones. Ahora el panel conserva los márgenes automáticos solo a los costados (`assets/course.css`). Ejecutado en un navegador sin interfaz, respondiendo las tres preguntas de cada lección y desplazando el panel como lo haría un lector: antes del cambio el último elemento del control quedaba fuera de alcance en las 25 lecciones a 1920 por 950 y a 1366 por 768; después, la última respuesta y los botones de cierre del control, y la última tarjeta de Profundizá, se pueden traer a la vista en las 25 lecciones a 1920 por 950, 1366 por 768, 1280 por 720 y 390 por 844, en las cuatro apariencias.

## Versión 1.3.0, 18 de octubre de 2026

Una discusión por lección (GitHub Discussions a través de giscus) al final de la pestaña Profundizá, cargada solo a pedido en el sitio publicado; configuración en `assets/forum.js`, CSP en `_headers`. Labs, lecciones y versiones fijadas sin cambios respecto de la 1.2.0, así que su evidencia de plataforma sigue valiendo. Ejecutado: `npm run build` y `npm run check` con los controles nuevos del foro (configuración, `forum.js` en las páginas, CSP que permite giscus); la tarjeta y el enlace alternativo renderizados en los dos idiomas en un navegador sin interfaz, sin errores de consola, y con los identificadores del repositorio público y de la categoría "Docker & Kubernetes from scratch" en `assets/forum.js`, el botón cargó el widget real por https en un navegador sin interfaz (marco de giscus.app con el término `docker-kubernetes-from-scratch/compose`, 0 comentarios, iniciar sesión con GitHub) en la lección 08. No ejecutado: publicar un comentario, que necesita una sesión de GitHub; el hilo de cada lección lo crea giscus con el primer comentario.

## Versión 1.2.0, 18 de octubre de 2026

Página nueva "Qué son Docker y Kubernetes" (`what-docker-and-kubernetes-are.html`, texto en `assets/about.js`), fuera de la numeración de lecciones; labs, lecciones y versiones fijadas sin cambios respecto de la 1.1.0, así que su evidencia de plataforma sigue valiendo. Ejecutado: `npm run build` y `npm run check` con los controles nuevos de la página (cadenas bilingües, seis hitos, tres columnas, fuentes https, página generada y publicada en `dist/`); la página renderizada en un navegador sin interfaz en los dos idiomas, en las cuatro apariencias y a 390 px, sin errores de consola ni desborde horizontal; las fuentes oficiales listadas al pie abiertas y contrastadas en la fecha indicada. No ejecutado: las suites de laboratorio (no cambió nada que las toque).

## Versión 1.1.0, 18 de octubre de 2026

Correcciones de la revisión del 18 de octubre de 2026 (carpeta `reviews/` del repositorio de cursos) aplicadas: base Kubernetes 1.37.0 (imagen de nodo predeterminada de kind 0.33.0) y kubectl 1.37.x; imagen base `python:3.14.8-alpine3.24` fijada por digest; `server.py` atiende SIGTERM; `scripts/build.mjs` con la codificación corregida; el comando de la lección 06 sin comillas anidadas; textos de las lecciones 00, 02, 08, 10, 11, 14, 16, 19 y 21; terminología en español (readiness, tag y label, scheduling, bucle, provisioner, healthy); posiciones de las respuestas sin patrón; README y guía del kit bilingües; `dist/` sin `docs/`; controles nuevos en `check.mjs`.

### Resultado

Los **100 pasos de las 25 lecciones** se ejecutaron sobre la 1.1.0 en la misma plataforma de la 1.0.0 (Windows, PowerShell 5.1, Docker Desktop 4.55.0 con Engine 29.1.3 y Compose v2.40.3, Node v24.11.0, kind v0.33.0), consolidados de tres corridas de `npm run test:labs`: lecciones 00 a 10 y 11 a 13.3 por la ruta de host, y lecciones 13 a 24 dentro del nodo (`--in-node --from=13`), más la comprobación HTTP desde el host. El clúster se creó de cero con `kindest/node:v1.37.0` y los dos nodos quedaron Ready en v1.37.0; la imagen `prumathe-signal` se reconstruyó sobre `python:3.14.8-alpine3.24`, descargada por digest. Los informes quedan en `.qa/labs-all.json`, `.qa/labs-all-from-11.json` y `.qa/labs-all-from-13.json`.

Observaciones nuevas respecto de la 1.0.0: con `server.py` atendiendo SIGTERM, `docker stop` termina el contenedor con código 0 (lección 02, paso 2, `exited 0`) y los borrados de Pods de las lecciones 14, 16, 19, 20 y 24 tardan entre 2 y 4 segundos en vez de los 30 del período de gracia. La lección 11 descarga la imagen base por digest antes de inspeccionarla, porque un build con el almacén de imágenes de containerd puede dejar la base solo en la caché de BuildKit (así falló el primer intento de esta corrida). El acceso directo con kubectl desde el host volvió a fallar por la interceptación TLS del endpoint local, igual que en la 1.0.0: los 48 pasos de Kubernetes siguen ejecutados solo dentro del nodo, y esa ruta queda pendiente de otra máquina (card en el tablero del repositorio). El kubectl del host sigue en 1.34.1, por fuera de la política de desfase respecto de 1.37.0; para la ruta de host hay que instalar kubectl 1.37.x.

Las verificaciones estáticas pasaron con los controles nuevos: 25 páginas, 75 escenas, 75 preguntas sin patrón en las respuestas, 100 pasos sin comillas anidadas, 1200 renderizados, digest del `Dockerfile` presente en la lección 11, versión de Kubernetes fijada en la 13, sin doble codificación ni palabras prohibidas. Las 52 páginas (portada y 25 lecciones, ambos idiomas) se renderizaron en un navegador sin interfaz a 1280 px sin errores de consola ni desborde horizontal, y la portada y una lección en las cuatro apariencias y a 390 px.

### Plataforma y versiones

| Componente | Versión ejecutada |
| --- | --- |
| Host | Windows, PowerShell 5.1 |
| Docker Desktop | 4.55.0, contenedores Linux amd64 sobre WSL2; Engine 29.1.3; Compose v2.40.3 |
| Node.js | v24.11.0 |
| kind | v0.33.0 |
| Kubernetes | v1.37.0 (`kindest/node:v1.37.0`, digest del release de kind 0.33.0); un control-plane y un worker |
| kubectl de los labs Kubernetes | v1.37.0 dentro del nodo kind, por `docker exec` |
| Aplicación | Python 3.14.8, Alpine 3.24, imagen base fijada por digest |

### Fuera de esta evidencia

Lo mismo que en la 1.0.0 (abajo), más la ruta de host de los comandos de Kubernetes tal como los imprimen las lecciones.

## Versión 1.0.0, 18 de octubre de 2026

### Resultado

Los **100 pasos de las 25 lecciones** se ejecutaron satisfactoriamente en su versión final, más una comprobación HTTP desde el host. La cobertura se consolidó de dos corridas: lecciones 00 a 19 completas, y repetición focalizada de 20 a 24 después de corregir la práctica de sondas. No se presenta como una única corrida sin fallas intermedias. El [resumen por paso](validation-results.json) registra duración observada y comprobaciones de la ejecución final utilizada para cada paso.

Las verificaciones estáticas pasaron: 25 páginas, 75 escenas, 75 preguntas, 100 pasos, 40 términos, 1200 renderizados SVG combinando escenas, idiomas, apariencias y estados; sintaxis de los scripts, numeración, enlaces de HTML, UTF-8 sin BOM y saltos LF. La construcción genera apuntes EN/ES, el kit y `dist/`.

### Plataforma y versiones

| Componente | Versión ejecutada |
| --- | --- |
| Host | Windows, PowerShell 5.1 |
| Docker Desktop | 4.55.0 (213807), contenedores Linux amd64 sobre WSL2 |
| Docker Engine | 29.1.3 |
| Docker Compose | v2.40.3-desktop.1 |
| Node.js | v24.11.0 |
| kind | v0.33.0; binario Windows amd64 verificado con SHA256 oficial |
| Kubernetes | v1.34.11; un control-plane y un worker |
| kubectl del host | v1.34.1, solo versión comprobada y diagnóstico de acceso |
| kubectl de los labs Kubernetes | v1.34.11 dentro del nodo kind, por `docker exec` |
| Aplicación | Python 3.13.7, Alpine 3.22, imagen base fijada por digest |

El digest de Python se verificó al descargar la imagen. El nodo de Kubernetes usa el digest publicado en el [release de kind 0.33.0](https://github.com/kubernetes-sigs/kind/releases/tag/v0.33.0). Son versiones fijadas para reproducir el curso, no una afirmación de que sean las más nuevas.

### Límite del acceso desde el host

El clúster se creó realmente con `kind create cluster`, configuración de dos nodos y un kubeconfig exclusivo. El acceso directo con kubectl desde el host falló por `x509: certificate signed by unknown authority`: el endpoint de loopback presentaba una cadena de certificados emitida por un producto de seguridad local que intercepta TLS, distinta de la del API server. La conexión interna y la cadena del API server validaron correctamente.

Se ejecutaron los mismos argumentos operativos de las lecciones dentro del nodo `prumathe-dk-control-plane`, usando `/etc/kubernetes/admin.conf`, contexto `kubernetes-admin@prumathe-dk` y los manifiestos copiados a `/course-k8s/`. No se desactivó TLS ni se importó una autoridad nueva al sistema. Los comandos de acceso directo desde el host, tal como los imprimen las lecciones, quedan pendientes de una máquina sin esa interceptación; la alternativa y sus cambios de prefijo están en [labs/README.md](../labs/README.md).

### Qué se observó

| Lecciones | Evidencia |
| --- | --- |
| 00 a 04 | Build, sonda HTTP, UID 10001, aislamiento de archivos, stop/start con conservación de capa, borrado de instancia, historia y defaults de imagen, caché y dos versiones. |
| 05 a 08 | Marcador conservado en volumen tras recrear app, DNS de la red Compose, petición interna, enlace explícito `127.0.0.1:18080`, configuración resuelta, logs y recuperación tras restart. |
| 09 a 12 | Reemplazo de variable de entorno, montaje del secreto falso sin imprimirlo, límites de CPU/memoria, transición unhealthy/healthy sin reinicio, identidad compartida por tags, digest y HTTP 503 esperado. |
| 13 a 16 | Clúster real, importación de imagen, dos nodos Ready, Pod suelto y su borrado, cambio de réplicas, reaplicación declarativa y reemplazo por controlador. |
| 17 a 19 | Service y EndpointSlices, respuesta por DNS, referencias a ConfigMap en entorno, rollout y mensaje esperado, PVC Bound y marcador conservado al reemplazar writer. |
| 20 a 21 | Readiness falsa y verdadera en un Pod dedicado, retirada y recuperación del endpoint, HTTP por su Service y FailedScheduling por CPU insuficiente. |
| 22 a 24 | Versión 1.1.0, rollback a 1.0.0, permiso de lectura de Pods, denegación de delete y lectura de Secrets, borrado/reemplazo de instancias y respuesta final comprobada. |

La sonda de aplicación exige estado HTTP y texto, con reintentos acotados cuando el lab espera propagación de endpoints. Las denegaciones RBAC exigen `no` y código 1; no se ignoran errores indiscriminadamente. Las pruebas no miden ausencia de interrupciones durante los cambios.

La ejecución permitió corregir tres diferencias relevantes: `up --wait` puede fallar mientras persiste un estado unhealthy anterior; un rollout terminado no elimina instantáneamente todos los efectos de propagación de endpoints; y esperar por etiquetas durante una reducción de réplicas puede incluir Pods que están terminando. La práctica de sondas tiene Pod y Service dedicados, con nombres distintos para evitar que el hostname del Pod tape el nombre corto del Service.

### Interfaz

Se recorrieron las **200 combinaciones** de 25 lecciones, dos idiomas y cuatro apariencias, sin errores de consola ni desbordamiento horizontal del documento en la vista de escritorio. Se probaron cambios de escena, rango del modelo, inspección de objetos con teclado y clic, expansión de lectura, copia de comandos, respuesta incorrecta y corrección del control, avance persistido tras recargar y búsqueda de glosario.

Se revisaron además dos vistas de 390 píxeles: Service en español/Clásico y rollout en inglés/Proyector. Las pestañas admiten desplazamiento horizontal cuando no entran. Esto no constituye una auditoría exhaustiva de accesibilidad o de todos los dispositivos. La apertura directa por `file:` no se probó; el sitio conserva scripts clásicos, rutas relativas y recursos incluidos, sin solicitudes a servicios externos, y la navegación por HTTP local sí fue ejecutada.

### Reproducir

Desde la carpeta del curso, con Docker, kind y kubectl disponibles:

```text
npm run build
npm run check
npm run test:labs -- all
```

La suite crea o reutiliza **solo** `prumathe-dk`, modifica sus objetos de práctica y el proyecto Compose del mismo nombre, y conserva los recursos al terminar para inspeccionarlos. No usa `prune` ni el contexto habitual del host. En una máquina con interceptación TLS del endpoint local se usa:

```text
npm run test:labs -- all --in-node
npm run test:labs -- all --in-node --from=20
```

También se puede elegir `docker` o `kubernetes` en vez de `all`. `--from` retoma desde una lección, pero supone completados sus prerrequisitos. Los informes detallados se escriben en `.qa/` y se excluyen de los paquetes. La limpieza y sus efectos sobre datos están en la guía del kit.

### Fuera de esta evidencia

No se ejecutaron macOS, Linux como host nativo, ARM64, Kubernetes administrado, ingreso público, TLS de aplicación, HPA, aplicación de NetworkPolicy, pérdida física del host, backups ni carga sostenida. Liveness y startup se configuraron y estuvieron activas; la falla provocada en Kubernetes fue de readiness, no una prueba de reinicio por liveness. El workflow de GitHub se entrega como configuración, pero no se ejecutó en GitHub ni se publicó el sitio.

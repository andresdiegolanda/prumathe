# Cómo se enseña y se edita

## Contrato didáctico

El objetivo es poder predecir un cambio de estado, justificar una decisión y nombrar qué evidencia la sostiene. La sintaxis no es un objetivo de evaluación. Cada lección tiene tres escenas, un modelo manipulable, cuatro pasos de actividad y tres preguntas. Las opciones incorrectas representan confusiones reales: guardar equivale a publicar, origin/main es una ventana en vivo o un control verde prueba todo.

El curso usa el ciclo de Prumathe: intuición, regla, predicción, experimento y explicación del límite. Conserva las cuatro apariencias y la identidad Prumathe. El caso Faro conecta conceptos sin exigir programación; una contradicción entre horarios sirve para distinguir conflicto textual y conflicto de significado.

Antes de ejecutar, pedí una predicción y su motivo. Después, pedí una evidencia observable y una explicación sin nombres de comandos. Al día siguiente, repetí el dibujo del antes y el después sin releer. El [cuaderno](../labs/WORKSHEET.txt) y la [rúbrica](../labs/CAPSTONE.md) sostienen ese método. No se asignan tiempos estimados sin medirlos con estudiantes.

## Tres clases de evidencia

1. Modelo del navegador: ilustrativo, determinista y sin llamadas a Git ni a GitHub.
2. Experimento local: Git real, repositorios aislados nuevos y aserciones sobre contenido y relaciones. Los remotos son rutas de disco y no comprueban permisos del servicio.
3. Actividad de GitHub: observación manual en un repositorio propio. Sin cuenta o sin funciones disponibles, se hace un caso de estudio explícito. Esa alternativa enseña razonamiento y no demuestra ejecución en línea.

Los pasos empiezan por la predicción y no por un comando. El comando se abre a demanda; los pasos de reflexión y de interfaz no se presentan como texto ejecutable. `PASS` corresponde a una aserción del asistente, nunca a conocimiento del estudiante. El avance local combina respuestas correctas y declaración de actividad, sin certificar que se ejecutó.

## Fuente única y edición

- `assets/curriculum.js`: versión, fecha, unidades y contenido bilingüe. Cada lección tiene un slug estable, unidad explícita, `mode` (`local` o `github`), tres escenas, tres preguntas y cuatro pasos.
- `assets/reference.js`: fuentes primarias, referencias complementarias y glosario con índice de lección. Al insertar una lección, revisá esos índices.
- `assets/visuals.js`: modelos SVG, controles y paletas. Las flechas entre commits apuntan al padre; las flechas de transferencia indican flujo de información. Los IDs alfabéticos son ilustrativos.
- `assets/app.js`: navegación, apariencias, comandos desplegables, glosario y progreso con claves `github-course-*`, independientes de otros cursos.
- `labs/lab.mjs`: escenarios que ejecutan Git. No debe usar repositorios del usuario, remotos de red, identidad real ni configuración global. Conservá un `cwd` comprobado dentro de la carpeta nueva y los argumentos estructurados, sin shell.
- `labs/visor.mjs` y `labs/visor/`: el visor en vivo (ver abajo).
- `scripts/build.mjs`: páginas, apuntes y ZIP, excluyendo `labs/runs/`. La carpeta completa funciona sin depender del nivel superior.

Español rioplatense con voseo e inglés equivalente. Explicá el término técnico al presentarlo y conservá nombres reales de herramientas. No uses guiones largos ni cortos tipográficos. Archivos UTF-8 sin BOM con finales LF. El selector de idioma conserva escena, paso y estado del modelo durante la sesión; las direcciones conservan lección, apariencia, vista, escena y paso de actividad. El modelo se reinicia al recargar.

## La página "Qué son Git y GitHub"

Fuera de la numeración de lecciones, `what-git-and-github-are.html` responde qué son, de dónde salieron, dónde encajan y dónde no, y cómo decidir, en cinco minutos de lectura. Su texto vive en `assets/about.js` (bilingüe, con sus fuentes oficiales y la fecha de verificación del curso); `app.js` la dibuja con el modelo de la lección 01 como única pieza interactiva; `build.mjs` genera la página y la pone al frente de los apuntes; `check.mjs` exige cada cadena en los dos idiomas, seis hitos en la línea de tiempo, tres columnas en la tabla y fuentes https. Se llega desde el botón de la portada, el diálogo de ayuda y las referencias de la lección 00. La sección "dónde no encaja" es criterio del curso y lo dice; el resto se contrasta con las fuentes listadas al pie.

## La discusión de cada lección

Cada lección tiene una discusión en su propia pestaña, la última: un hilo por lección en GitHub Discussions del repositorio de Prumathe, mostrado con giscus (giscus.app), un widget open source sin anuncios ni seguimiento. Dos líneas llevan a ella donde aparece la duda: abajo del último paso de la actividad y abajo del control, recién cuando cada pregunta tiene una respuesta. El widget se carga solo cuando el lector abre la pestaña (en la apariencia Lectura, que muestra todo en una página, cuando aprieta el botón de su sección), y solo en el sitio publicado (http o https); una copia local muestra el enlace a la lista de hilos, así que el curso sigue funcionando sin conexión y sin scripts externos hasta que el lector pide el foro. Leer es abierto; publicar pide una cuenta de GitHub. Con `enabled` en false en `assets/forum.js`, la pestaña y las líneas no aparecen. Ese archivo nombra el repositorio, la categoría del curso y el prefijo del término; el título del hilo es `<carpeta del curso>/<slug de la lección>` con coincidencia estricta, así sobrevive a un cambio de dominio o de ruta. `_headers` permite `https://giscus.app` en `script-src` y `frame-src`. `check.mjs` verifica la configuración, que las páginas carguen `forum.js` y que la CSP permita giscus; `scripts/test-visual.mjs`, en la raíz del repositorio, recorre la pestaña y las dos líneas. Preparación en GitHub: repositorio público con Discussions activado, la app de giscus instalada y una categoría de tipo Announcement por curso; los identificadores salen del configurador de giscus.

## El panorama

El panorama es el curso visto desde arriba: todas las piezas en una escena (las computadoras de Ana y de Bruno, cada una con su working tree, su index, su historia y su origin/main, y GitHub en el medio con el repositorio, el fork, el issue, el pull request, la revisión, Actions, las reglas y la release) y recorridos que siguen un cambio parada por parada. Cada parada dice qué se decide en esa pieza en una o dos oraciones, nombra la lección que lo explica y, cuando el laboratorio lo muestra, el experimento exacto. La etiqueta dice cómo observarla: LABORATORIO, GITHUB o MODELO. El repositorio en GitHub se dibuja con un carril por rama, main y winter-hours, y una parada puede iluminar la rama de la que habla. Cada zona tiene su ficha, como cada pieza: qué es, qué no hace y qué lecciones la explican. Vive en `assets/big-picture-data.js`; `assets/big-picture.js` y `assets/big-picture.css` lo dibujan y son iguales en todos los cursos.

`npm run check` corre la validación propia del motor (ids únicos, cada pieza dentro de su zona y separada de las demás, ninguna línea que cruce una pieza, los dos idiomas completos, cada lección real, cada par de paradas seguidas unido por una línea) y exige que cada comando que muestra sea uno que da una lección. La pasada de navegador mide cada rótulo dentro de su caja al tamaño en que se dibuja, en los dos idiomas. Para agregar un recorrido, escribí primero las paradas como oraciones simples, compará cada una con su lección y el experimento, y después ubicalo.

## El visor en vivo

Los modelos del navegador ilustran; el visor en vivo muestra los repositorios reales que crea un experimento, con los mismos dibujos: commits con flechas al padre, ramas y HEAD como nombres que se mueven, y los tres lugares de cada archivo. La lección 00 lo levanta (`node lab.mjs visor`, http://127.0.0.1:18092) y cada lección dice, en su pestaña de actividad, qué mirar en él: el campo `visor` de `curriculum.js`, que dibuja `visorNote()` en `app.js` y que `build.mjs` escribe en los apuntes. Las lecciones de GitHub dicen que el visor no ve el servicio.

Un experimento termina en menos de un segundo, así que el visor solo sirve de verdad con `--step`: el asistente muestra la próxima operación, espera Enter y deja su avance en `progress.json` dentro de la corrida (operación siguiente, última operación con su código de salida y su PID). Con eso el visor arma la banda de "próxima operación", distingue un rechazo esperado de una falla y marca una corrida interrumpida cuando su proceso ya no existe. Pedile al estudiante que prediga con la banda a la vista y que apriete Enter después.

`labs/visor.mjs` es el servidor (solo `node:http`, solo GET y HEAD, solo 127.0.0.1) y la lectura: cada medio segundo compara una huella de los archivos de cada repositorio y, si cambió, lo vuelve a leer con una lista cerrada de comandos de Git que solo consultan, con `--no-optional-locks`, `core.fsmonitor` apagado y una configuración vacía. De la diferencia entre dos lecturas salen los eventos del registro. La página está en `labs/visor/`. Los textos del panel de detalle viven en `visor.js`, en los dos idiomas; `LESSONS` relaciona cada número de lección con su título y `check.mjs` lo compara con el currículo. `check.mjs` también controla que la página no escriba estilos en línea (la CSP los bloquea), que el servidor escuche solo en 127.0.0.1 y que la lectura use `--no-optional-locks`. `npm run test:visor` corre `node lab.mjs all`, lee la corrida completa 40 veces y comprueba que ningún archivo cambió de contenido ni de fecha, y después recorre con `--step` los experimentos de staging, conflicto y sincronización, verificando lo que el visor muestra en cada pausa.

## Alcance y mantenimiento

Las lecciones iniciales construyen el modelo de Git necesario para entender GitHub. Las finales trabajan propuestas, evidencia y autoridad. Autenticación y autorización se distinguen, pero no se configura SSH ni tokens: las actividades de GitHub se pueden recorrer por la web. El historial compartido se corrige con contexto; no se propone forzar como receta universal.

Cambiar contenido requiere reconstruir, verificar y documentar evidencia. Un cambio de un escenario requiere ejecutarlo. Uno de interfaz requiere inspección en navegador. Los controles locales no sustituyen la validación de permisos, planes, revisión o ejecución alojada. Actualizá la fecha de fuentes cuando realmente las revises, y registrá pendientes con dueño en el tablero del repositorio.

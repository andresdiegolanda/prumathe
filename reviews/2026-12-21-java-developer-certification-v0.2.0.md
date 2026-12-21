# Revisión de Java SE 21 Developer 0.2.0

Fecha: 2026-12-21. Carpeta: [`java-developer-certification/`](../java-developer-certification/), en el árbol de trabajo antes del commit que la publica por primera vez. Lo publicado son las unidades 0 y 1: las lecciones 00 a 07, de 53.

Cada hallazgo dice cómo se estableció: **[LEÍDO]**, al leer el archivo citado; **[EJECUTADO]**, al correr algo en esta revisión; **[FUENTE]**, contrastado con la documentación oficial; **[NO VERIFICADO]**, sin confirmar, con el motivo.

## Veredicto

[EJECUTADO] Lo que se publica se sostiene. Cada dibujo de una lección sale de una grabación de su código corriendo en el JDK fijado, y el control del curso compara cada grabación con el registro de su programa. La respuesta correcta de cada pregunta con código es la que dice el registro de su fragmento, y solo esa. Cada comando de los ocho laboratorios se escribió en el contenedor del kit, en orden, y lo que contesta es lo que su paso dice observar.

[LEÍDO] El curso dice lo que todavía no es: su README, su tarjeta en la portada y su portada cuentan 8 lecciones de 53, y la página del examen muestra en gris los números de las lecciones sin escribir. No tiene todavía banco de preguntas, catálogo de trampas, fichas, panorama, visor en vivo ni formas de examen, y no los promete como existentes: están en [`docs/PLAN.md`](../java-developer-certification/docs/PLAN.md). Con ocho lecciones no prepara el examen; prepara su primera unidad.

## Qué se revisó

- [LEÍDO] Las 24 preguntas de control con su opción correcta, su explicación y la razón de cada opción incorrecta, en los dos idiomas. Los 625 textos bilingües de las lecciones, los modelos, el glosario y la página del examen, comparados por par con un script: los mismos números en los dos idiomas, sin pares iguales, sin imperativos de tuteo, con los signos de pregunta de a pares. README, `labs/README.md` y `docs/`.
- [EJECUTADO] `node scripts/verify.mjs` dos veces seguidas: 71 programas en 24 carpetas y 45 grabaciones, y la segunda corrida no cambió ninguno de los 40 archivos que escribe. `node scripts/build.mjs` y `node scripts/check.mjs`, y el control sobre una copia con siete problemas plantados, que informó los siete.
- [EJECUTADO] Los 64 comandos de los laboratorios de las lecciones 00 a 07, escritos en orden en el contenedor del kit, leyendo cada salida contra el texto de su paso.
- [EJECUTADO] En Chrome sin interfaz a 1366 por 768: las 24 escenas y las 6 variantes de sus controles, paso por paso (127 pasos), midiendo que cada texto quede dentro del dibujo; el laboratorio, el control respondido y las fuentes de cada lección; y la grabación de cada una de las 15 preguntas con código. `node scripts/test-visual.mjs java-developer-certification`: 11 páginas en los dos idiomas, en escritorio y en teléfono.
- [FUENTE] The Java Language Specification para Java SE 21, secciones 3.10.5, 4.3.1, 4.12, 5.1.7, 5.1.8, 12.5, 12.6.1, 15.10.2, 15.10.4, 15.11.1, 15.12.4.1, 15.12.4.5, 15.18.1, 15.21.1, 15.21.3, 15.26.2 y 15.29, y el capítulo 10; la documentación de la API de Java SE 21 de `Integer`, `String`, `Object` y `System`; la JEP 358. El detalle de cada pasada está en [`docs/VALIDATION.md`](../java-developer-certification/docs/VALIDATION.md).

## Defectos encontrados y corregidos

- [EJECUTADO] El último paso del laboratorio de la lección 07 decía que el mensaje de la `NullPointerException` nombra `book.title`. Con `java lessons/07/Message.java` el mensaje dice `<local1>.title`: el lanzador de archivos fuente compila sin los nombres de las variables locales, y el registro del kit, que compila con `-g`, sí los tiene. El paso ahora corre el programa de las dos formas y muestra los dos mensajes; los pasos de las lecciones 05 y 07 donde aparece `<local1>` lo dicen, y `labs/README.md` explica la diferencia con `lab check`.
- [EJECUTADO] Al elegir otra opción en el control de una escena, los botones de paso seguían recorriendo la grabación de la opción anterior: el texto mostraba el segundo paso de la variante y el dibujo, el final del programa. Una escena ahora arranca de nuevo desde su primer paso cuando cambia su opción.
- [LEÍDO] En las 24 preguntas, la opción correcta era la segunda en 13 y nunca la cuarta; en la lección 04 era la segunda en las tres. Se reordenaron diez preguntas, con sus razones: la correcta queda 7 veces primera, 6 segunda, 8 tercera y 3 cuarta.
- [LEÍDO] Una pregunta de la lección 07 pregunta por una línea, y el código de las preguntas se mostraba sin números. Ahora todo código de pregunta se muestra con sus líneas numeradas.
- [EJECUTADO] La consola del dibujo cortaba el mensaje de una excepción más largo que su ancho; ahora sigue en el renglón siguiente. En una caja de arreglo, `null` se salía de la caja. Las flechas desde la pila cruzaban otros objetos del montón cuando había dos columnas, y dos objetos que se apuntan entre sí superponían sus flechas: los objetos ahora bajan por una sola columna mientras entran, y las flechas entre objetos tienen su propio recorrido.
- [EJECUTADO] `labs/README.md` decía que la imagen del JDK ocupa unos 210 MB en disco. Son unos 210 MB de descarga y unos 680 MB en disco una vez construida.
- [FUENTE] El texto del dibujo sobre la caché de envoltorios se contrastó con la sección 5.1.7 y con `Integer.valueOf`: la especificación garantiza el mismo objeto para los valores de -128 a 127, y la documentación de la API dice que puede haber más. La lección dice "acá cada boxing creó un objeto" para 128, que es lo que registró el JDK fijado, y que entre dos envoltorios se compara con `equals`.

## Límites que quedan

- [LEÍDO] El grabador no mira adentro de los objetos del JDK: aquello a lo que se llega solo a través de una colección queda grabado como inalcanzable. No afecta a las ocho lecciones publicadas, que no usan colecciones, y está dicho en [`docs/TEACHING.md`](../java-developer-certification/docs/TEACHING.md) y en el plan como condición de la unidad 6.
- [LEÍDO] Que javac convierte el boxing en `Integer.valueOf` y el unboxing en `intValue` no está en la especificación. La lección 05 lo afirma del compilador del curso y su laboratorio lo muestra con `javap`.
- [NO VERIFICADO] El kit en Linux con Docker Engine, en macOS y en ARM. El workflow del curso vuelve a correr cada programa en un runner de Linux y falla si un registro o una grabación cambian: su primer resultado se conoce después de este commit.
- [NO VERIFICADO] Las lecciones en las apariencias Lectura, Proyector y Oscuro, solo con el teclado, y en un teléfono más allá de lo que mide `test-visual`.
- [NO VERIFICADO] Una lectura de alguien que no escribió las lecciones. La revisión la hizo quien las escribió; las correcciones de una lectura independiente se hacen sobre la versión publicada.

## Vigencia

[FUENTE] El kit fija Eclipse Temurin 21.0.13.1+2 por etiqueta y digest, la última versión de la línea 21 al 21 de diciembre de 2026. La ficha y el temario del examen 1Z0-830 se leyeron ese día en la página de Oracle, cuya dirección está en `assets/exam.js`; esa página no dice el precio, el idioma, el peso de cada tema ni la política de reintentos, y el curso no los afirma. Existe un examen para Java 25, el 1Z0-831: el curso prepara el 1Z0-830, y qué cambiaría está en el plan.

## Pedagogía

[LEÍDO] Cada lección abre con una pregunta de concepto y sigue con dos de la forma del examen, "¿cuál es el resultado?", sobre un fragmento que se puede recorrer paso a paso después de responder. Cada opción incorrecta nombra el error de modelo que lleva a elegirla. Las escenas dicen qué cambia en cada paso y por qué, y la regla de cada escena cabe en dos oraciones. La unidad arma un solo modelo, cajas y flechas, y cada lección le suma una pieza: el alias, el marco, el pool, la caché, la fila de cajas, el objeto sin flechas.

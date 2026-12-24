# Revisión de Java SE 21 Developer 0.25.0 contra el temario

Fecha: 2026-12-24. Carpeta: [`java-developer-certification/`](../java-developer-certification/), en la versión que ofrece por primera vez las dos formas de examen: las 53 lecciones, el banco entero de 428 preguntas, 159 de control y las formas A y B, de 50 cada una.

La pregunta de esta revisión es una sola: si alguien que estudia el curso entero puede contestar cualquier pregunta razonable de cada objetivo del examen 1Z0-830. No es una lectura de estilo ni repite la [revisión de la 0.2.0](2026-12-21-java-developer-certification-v0.2.0.md).

Cada hallazgo dice cómo se estableció: **[LEÍDO]**, al leer el curso; **[EJECUTADO]**, al correr algo en esta revisión; **[FUENTE]**, contrastado con la documentación oficial; **[NO VERIFICADO]**, sin confirmar, con el motivo.

## Veredicto

[LEÍDO] Los 27 objetivos tienen su lección, su laboratorio y sus preguntas, y en la mayoría el curso alcanza. No alcanza en seis, donde falta algo que el temario nombra o que una pregunta razonable puede pedir: 9.3 (las propiedades de un archivo), 8.1 y 8.2 (buena parte de la API de concurrencia, y `volatile`), 1.1 (los operadores de bits y de desplazamiento), 1.3 (medir una distancia en una unidad) y 6.2 (la concatenación, que se enseña en una línea y no se pregunta). Lo de 9.3 y lo de 8.1 y 8.2 es lo que más pesa.

[LEÍDO] De las 100 preguntas de las formas, 28 pedían algo que las escenas, el laboratorio y el control de la lección a la que mandan no decían. La devolución lo explica, pero quien estudia la lección no lo encontraba. A cuatro preguntas del banco les pasaba lo mismo. Las treinta y dos tienen ahora su frase en la lección.

## Qué se revisó

- [LEÍDO] En inglés, de las 53 lecciones: las tres escenas con sus variantes, el laboratorio con sus programas y lo que imprimen, y el control. De la capa de examen: las 247 trampas, las 146 fichas, las 428 preguntas del banco y las 100 de las formas, con su código, sus opciones y la devolución de la correcta.
- [LEÍDO] Cada objetivo se partió en las piezas que nombra su texto, y a cada pieza se le sumó lo que dicen de ella la especificación y la API. Para cada una se buscó dónde se enseña y dónde se pregunta. Una pieza que está solo en una trampa o en una ficha no cuenta como enseñada por la lección: se dice aparte.
- [EJECUTADO] Lo que figura como ausente o sin pregunta se buscó además por su nombre en las lecciones, los laboratorios, las escenas, el control, el banco, las trampas, las fichas, las dos formas y el glosario, en los 27 objetivos, y se leyó cada aparición que podía desmentirlo.
- [FUENTE] The Java Language Specification para Java SE 21, secciones 3.10.6, 4.4, 4.12.4, 5.1.3, 5.1.11, 5.2, 8.1.5, 8.3, 8.3.1.4, 8.8.7, 8.9, 9.2, 9.6.4.4, 9.6.4.6, 11.2.2, 12.4.1, 12.4.2, 14.3, 14.11.1, 14.14.1, 14.15 a 14.18, 14.20.3, 14.30, 15.9.5, 15.12.2.5, 15.25, 15.27.2, 15.28.1 y 15.29, y la documentación de la API de `StringBuilder`, `Optional`, `Arrays`, `List`, `Map`, `Comparator`, `Files`, `DateTimeFormatterBuilder`, `ServiceLoader` y su `Provider`, `CopyOnWriteArrayList`, `ObjectOutputStream`, `Serializable`, `Logger` y el paquete `java.util.concurrent`, leídas el 24 de diciembre de 2026 en los pasajes que sostienen cada frase corregida y cada hallazgo. De lo ausente se comprobó, en la página de su clase, que cada método que se nombra existe en la API de Java SE 21. No se consultó ningún banco, libro ni lista de temas de terceros.
- [LEÍDO] El texto de los objetivos es el de la página de Oracle, releída ese día, que está en [`assets/exam.js`](../java-developer-certification/assets/exam.js).

## Los objetivos, uno por uno

La segunda columna es lo que se enseña y se pregunta. La tercera, lo que se enseña y ninguna pregunta del control, del banco o de las formas pide. La cuarta, lo que no está; donde dice "solo en", la pieza está en ese lugar y no en la lección.

| Objetivo | Enseñado y preguntado | Enseñado sin preguntar | Ausente |
|---|---|---|---|
| 1.1 | Primitivas, envoltorios y su caché, unboxing de null, promoción, cast, literales, asignación compuesta, precedencia, orden de evaluación, cortocircuito, división y resto, redondeos de `Math` (01, 05, 08, 09) | `Math.rint`; la precisión que se pierde de int a float | Operadores de bits y de desplazamiento; literales en binario, octal y hexadecimal; el cast de un double que no entra en un int; `MIN_VALUE` y los métodos de `Character` |
| 1.2 | Inmutabilidad, pool, `==` y equals, `substring`, `StringBuilder`, bloques de texto y su margen (04, 10) | `join`, `repeat`, `isBlank`, `indexOf`; la `\` al final de una línea | `contains`, `split`, `lines`, `indent`, `formatted`, y comparar dos String con `compareTo` |
| 1.3 | Fechas y horas locales, `Period`, `Duration`, `Instant`, zonas y cambio de hora (11, 12) | `withZoneSameLocal` | `ChronoUnit.between`, `until`, `truncatedTo`; `toHours` y `toMinutes`; un Instant desde un número |
| 2.1 | if y else, switch de las dos formas y como expresión, yield, los bucles, etiquetas, código inalcanzable (13, 14) | Nada que pese | Nada que pese |
| 3.1 | Creación, alias, objetos elegibles, clases anidadas, internas, locales y anónimas (01, 02, 07, 15, 21) | Nada que pese | Los miembros static de una clase interna |
| 3.2 | Campos, constructores, inicializadores, static, records (03, 15, 16, 19) | Nada que pese | Nada que pese |
| 3.3 | Las tres fases, varargs, null y ambigüedad (17) | Nada que pese | Nada que pese |
| 3.4 | Alcance, sombra, niveles de acceso, inmutabilidad, var (08, 18) | Nada que pese | Nada que pese |
| 3.5 | Herencia, abstractas, selladas, sobrescritura, métodos de Object, casts, patrones de tipo y de record (22 a 27) | Nada que pese | Constantes y patrones en un mismo switch, con el nombre calificado de una constante; `MatchException`, solo en opciones equivocadas del control y del banco |
| 3.6 | Métodos abstractos, default, static y private; interfaz funcional; conflictos (25) | Nada que pese | Un default que repite un método de Object |
| 3.7 | Constantes, campos, constructores, `valueOf`, cuerpo por constante (20) | Un método abstracto del enum | Nada que pese |
| 4.1 | Propagación, verificadas, multi-catch, finally, recursos y suprimidas (29 a 31) | Una excepción propia con su causa | La segunda vez que se usa una clase cuya inicialización falló |
| 5.1 | Arreglos, listas, vistas, conjuntos, mapas, colas, orden, colecciones secuenciadas (06, 35 a 37) | `PriorityQueue`, `nullsFirst`, `retainAll`, los métodos de los extremos de un mapa | `floor`, `higher`, `headSet` y los demás de un conjunto o un mapa ordenado; `Arrays.copyOf`, `compare` y `mismatch`; `LinkedList` |
| 6.1 | Lambdas, captura, familias de funciones, referencias a métodos, streams, primitivos, Optional (33, 34, 38, 39) | `mapMulti`, `summaryStatistics`, `flatMapToInt` | `Function.identity`, `Predicate.not` |
| 6.2 | reduce en sus tres formas, `groupingBy`, `partitioningBy`, `toMap`, y cómo se parte un stream paralelo (40, 45) | `Stream.concat`, `teeing`, `collectingAndThen` | `flatMapping`, `reducing` y `groupingByConcurrent` |
| 7.1 | requires, exports, opens, los dos con to, transitive, ciclos, servicios (49, 50) | Nada que pese | `requires static`, solo en una ficha, en dos opciones equivocadas del banco y en la forma A; `--add-exports` y `--add-opens` |
| 7.2 | javac, jar, java, jlink, módulo sin nombre y automático (51) | `jdeps`; las dos estrategias para migrar, por su nombre | Un proveedor de servicios en el classpath, con `META-INF/services` |
| 8.1 | start y run, join, interrupción, hilos virtuales, ejecutores, Future, tareas programadas (41, 42, 44) | Un hilo virtual fijado a su portador | `CompletableFuture`, `CyclicBarrier`, `Semaphore`, `Future.cancel`; `invokeAny`, solo en una ficha y en la forma B |
| 8.2 | Carrera, monitores, `ReentrantLock`, `AtomicInteger` (43) | El deadlock | `volatile`, `ReadWriteLock`, `Condition`, `wait` y `notify`, los otros atómicos; `tryLock`, solo en una ficha, en el glosario y en la forma A |
| 8.3 | Colecciones concurrentes, orden y reduce en paralelo (45) | Nada que pese | `sequential` y `unordered` |
| 9.1 | Bytes y caracteres, envolver, buffer, consola, `PrintWriter` (46) | Leer con un charset elegido | Agregar al final de un archivo; `PrintStream` |
| 9.2 | Grafo, transient, static, qué constructor corre, records (47) | Nada que pese | `serialVersionUID`, solo en el glosario; `writeObject` y `readObject` propios |
| 9.3 | Operaciones de Path, copiar, mover, borrar, recorrer, leer (48) | `Files.find`, `subpath` | Las propiedades: `readAttributes`, `getAttribute`, la fecha de modificación, `isHidden`; `isSameFile`; `StandardOpenOption`; los enlaces simbólicos |
| 10.1 | Bundles, números, moneda, porcentaje, mensajes, patrones de fecha (52) | El formato compacto, `ofLocalizedDate` | `DecimalFormat` y cuántos decimales se muestran |
| E1 | Niveles, manejadores, jerarquía, mensaje con lambda (32) | Nada que pese | `log(Level, ...)` con una excepción |
| E2 | `@Override`, `@FunctionalInterface`, `@SafeVarargs`, `@SuppressWarnings` (23, 25, 28) | `@Deprecated` | `forRemoval` y `since` |
| E3 | Comodines, borrado, tipo crudo, método genérico (28) | Una variable de tipo con límite | Dos límites, con `&` |

## Preguntado sin que su lección lo dijera

**Corregido.** [LEÍDO] [FUENTE] Treinta y dos frases en 28 lecciones, en los dos idiomas, al final de un texto que ya estaba, sin cambiar programas ni la estructura. [EJECUTADO] Lo que dice cada una se corrió en el JDK del kit, con programas aparte del curso, y es lo que hizo.

| Lección | Qué dice ahora | La pregunta que lo pedía |
|---|---|---|
| 04 | Un null unido a un texto se escribe null | B 1.2-2 |
| 05 | El tipo de un `? :` con un int y un Integer | B 1.1-1 |
| 06 | `Arrays.fill` pone el mismo valor en todas las cajas, y `setAll` llama a una función por cada una | B 5.1-1 |
| 08 | Qué conversiones admite una asignación con envoltorios | B 1.1-2 |
| 10 | Un final más allá del largo en `delete` y `replace` | B 1.2-1 |
| 10 | Un bloque de texto también es un objeto del pool | A 1.2-1 |
| 13 | El tipo de un switch cuyos resultados son de tipos distintos | A 2.1-1 |
| 13 | Un caso puede tirar una excepción, y no puede salir con return, break ni continue | B 2.1-1 |
| 14 | Las comas y las partes vacías de un for | A 2.1-3 |
| 14 | break y continue en un switch usado como sentencia | A 2.1-2 |
| 15 | Dos constructores que se llaman entre sí | B 3.2-1 |
| 21 | Un record o un enum local es static | A 3.1-2 |
| 22 | Un campo static usado a través de la subclase inicializa la clase que lo declara | banco 22, q3 |
| 23 | `@Override` se acepta sobre el accesor de un record | A E2-1 |
| 25 | Una constante heredada de dos interfaces | banco 25, q2 |
| 26 | Una clase anónima creada con new, o una local, no puede ser hija de un tipo sellado | B 3.5-2 |
| 27 | Un patrón de tipo adentro de uno de record puede tomar null | A 3.5-3 |
| 29 | `ExceptionInInitializerError` | B 4.1-1 |
| 29 | `throw null` tira una `NullPointerException` | banco 29, q8 |
| 30 | Volver a tirar la excepción de un catch | A 4.1-1 |
| 31 | Un campo final también puede ir entre los paréntesis de un try | A 4.1-2 |
| 32 | `getLogger` con el mismo nombre da el mismo logger, mientras el programa lo guarde | B E1-1 |
| 33 | Entre dos sobrecargas que aceptan la misma lambda, cuál se elige y cuándo es ambigua | B 6.1-1 |
| 35 | `sort(null)` usa el orden natural | banco 35, q3 |
| 36 | `keySet` y `values` no aceptan `add` | A 5.1-2 |
| 37 | `comparing` acepta un segundo argumento, el orden de la clave | A 5.1-3 |
| 39 | `map` de Optional con una función que devuelve null | B 6.1-3 |
| 44 | Una lambda que solo tira una excepción entra en `submit` como Callable | A 8.1-2 |
| 45 | El iterador de `CopyOnWriteArrayList` no admite `remove` | A 8.3-1 |
| 47 | Escribir dos veces el mismo objeto en un flujo no guarda sus cambios, salvo con `reset` | A 9.2-1 |
| 50 | `stream()` da los proveedores sin crearlos, y el objeto lo hace `get()` | A 7.1-2 |
| 52 | Al leer, HH pide dos dígitos y una sola H toma los que haya | A 10.1-2 |

[LEÍDO] La de la lección 14 sobre el switch corrige además una regla que llevaba a error: decía que un break sin nombre habla del bucle en el que está, y en un switch usado como sentencia habla del switch.

[EJECUTADO] [FUENTE] Seis de estas reglas tienen un borde que su frase dice, porque sin él serían falsas: el cuerpo de una constante de enum es una clase anónima e hija directa de su enum, que con eso es sellado (26); con parámetros sin tipo, la llamada con una lambda es ambigua (33); un logger al que nadie guarda se puede perder, y el siguiente `getLogger` da otro (32); después de `reset()` el objeto se vuelve a escribir entero (47); una sola H no se queda en dos dígitos, y lee también 009:30 (52); y la constante repetida es ambigua también detrás del nombre de la clase (25).

[LEÍDO] La referencia hacia adelante de la forma A, 3.2-1, que se había anotado como no enseñada, sí lo está: es una variante de la segunda escena de la lección 15.

[LEÍDO] Otras seis preguntas de las formas piden algo que está en una ficha de su lección y no en la lección: A 7.1-1 (`requires static`), A 8.1-1 (`Thread.interrupted`), A 8.2-1 (`tryLock`), A 8.2-2 (los nombres de `AtomicInteger`), B 8.1-2 (`invokeAny`) y B 3.7-1 (`compareTo` de un enum). La capa de examen las cubre.

## Lo que falta, por cuánto pesa

La página del examen no dice cuánto pesa cada tema, así que el orden es una estimación: primero lo que el texto del objetivo nombra, después lo que la especificación o la API tratan como parte central de él.

1. **Las propiedades de un archivo (9.3).** El objetivo dice "Path objects and their properties". Pide un programa de laboratorio en la lección 48 con `readAttributes`, `getAttribute` y la fecha de modificación, y una pregunta. Las opciones para abrir (`APPEND`, `CREATE_NEW`) entran en el mismo programa.
2. **La API de concurrencia (8.1 y 8.2).** Los dos objetivos la nombran. Lo que más pesa es `volatile`, `CyclicBarrier`, `Semaphore`, `ReadWriteLock` y `CompletableFuture`. Pide uno o dos programas en las lecciones 43 y 44, y preguntas. El deadlock, que tiene su escena, no tiene ninguna.
3. **Los operadores de bits y de desplazamiento (1.1)**, con los literales en otras bases y el cast de un double que no entra. Pide un programa en la lección 09 y una pregunta.
4. **Medir una distancia (1.3)**, con `ChronoUnit.between` y `truncatedTo`. Pide un programa en la lección 11 y una pregunta.
5. **La concatenación (6.2).** El objetivo la nombra, y el curso la muestra en una línea del laboratorio de la 38. Alcanza con una pregunta.
6. **Los conjuntos y mapas ordenados y los métodos de `Arrays` (5.1).** Un programa en la 37 y otro en la 06.
7. **Constantes y patrones en un switch (3.5)**, que es de Java 21. Una línea en el laboratorio de la 27 y una pregunta.
8. **Los métodos de String que faltan (1.2)**, en el laboratorio de la 10.
9. **`DecimalFormat` y los decimales (10.1), `serialVersionUID` (9.2), agregar a un archivo (9.1), `META-INF/services` (7.2), `forRemoval` (E2) y dos límites (E3).** Una frase o una ficha para cada uno.

El banco tiene fijada la cantidad de preguntas por lección en [`docs/PLAN.md`](../java-developer-certification/docs/PLAN.md): sumar estas pide subirla o reemplazar las que repiten una trampa.

## Qué hacer con cada hallazgo

- Las treinta y dos frases están en las lecciones, con sus fuentes en [`assets/reference.js`](../java-developer-certification/assets/reference.js).
- Los puntos 1 a 5 piden programas y preguntas: son una entrega mediana. Los puntos 6 a 9 pueden ir con ella o después.
- Ninguno impide usar las formas de examen: cada pregunta se sostiene con su registro, su fuente y su devolución.

## Límites

- [NO VERIFICADO] Que el examen real pregunte cada pieza, o cuánto: esa página no lo dice, y ninguna otra fuente se consultó.
- [LEÍDO] La lectura fue en inglés. En español se leyeron los textos que cambiaron. De las opciones equivocadas se leyó el texto y no la devolución; el glosario se buscó por palabras.
- [LEÍDO] Que una pieza esté ausente quiere decir que no apareció ni en la lectura ni al buscarla por su nombre; puede haber una mención con otras palabras.

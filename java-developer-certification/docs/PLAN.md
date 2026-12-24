# Plan / Plan

What is decided and not built yet. The lessons, with their number, title, objectives and planned questions, are in [`assets/curriculum.js`](../assets/curriculum.js); this document adds what each one will bring, and the parts of the course that do not exist yet. A part leaves this document when it is built: from then on its owner is the lesson itself, [TEACHING.md](TEACHING.md) or [VALIDATION.md](VALIDATION.md).

Lo que está decidido y todavía no está construido. Las lecciones, con su número, su título, sus objetivos y sus preguntas previstas, están en [`assets/curriculum.js`](../assets/curriculum.js); este documento suma lo que va a traer cada una, y las partes del curso que todavía no existen. Una parte sale de este documento cuando se construye: desde ahí su dueño es la lección misma, [TEACHING.md](TEACHING.md) o [VALIDATION.md](VALIDATION.md).

Every fact about Java named here is a plan, not a verified statement: it is checked against the specification, the API documentation or its JEP, and executed, when its lesson is written.

Todo hecho sobre Java que se nombra acá es un plan, no una afirmación verificada: se contrasta con la especificación, la documentación de la API o su JEP, y se ejecuta, al escribir su lección.

## The shape of a lesson / La forma de una lección

A lesson is built with its model of three scenes, its lab, its three checkpoint questions and its part of the exam layer ([TEACHING.md](TEACHING.md)). Still to build: the state "known" for a reader who gets the first checkpoint question right, apart from completed, so that the lesson can be skipped; the button that shows a question in English while the course is read in Spanish, in the checkpoint, as the bank has it; and the choice between the fragment of a question and the whole program that wraps it.

Una lección se construye con su modelo de tres escenas, su laboratorio, sus tres preguntas de control y su parte de la capa de examen ([TEACHING.md](TEACHING.md)). Falta construir: el estado "sabida" para quien acierta la primera pregunta de control, aparte del de completada, para poder saltear la lección; el botón que muestra una pregunta en inglés aunque el curso se lea en español, en el control, como lo tiene el banco; y la elección entre el fragmento de una pregunta y el programa completo que lo envuelve.

## The live viewer / El visor en vivo

The recorder of the kit is built: `lab trace File.java` prints the recording of a program, and [TEACHING.md](TEACHING.md) says what it records. The live viewer is the same mechanism on the reader's machine: a page served by the kit at `127.0.0.1:18099` that draws a recording with the drawing of the course and steps forward and back. It also takes a file of the reader's own. The lab of lesson 00 will end by opening it, and each lab will say what to look at in it.

El grabador del kit está construido: `lab trace Archivo.java` imprime la grabación de un programa, y [TEACHING.md](TEACHING.md) dice qué graba. El visor en vivo es el mismo mecanismo en la máquina de quien cursa: una página que sirve el kit en `127.0.0.1:18099`, que dibuja una grabación con el dibujo del curso y avanza y retrocede. Recibe también un archivo propio. El laboratorio de la lección 00 va a terminar abriéndolo, y cada laboratorio va a decir qué mirar en él.

Still to solve in the recorder: it looks inside the common collections, and only when a model asks for it; and what is reached only through another object of the JDK is recorded as unreachable. With several threads it records one order, always the same, with at most four threads in a scene.

Falta resolver en el grabador: mira adentro de las colecciones comunes, y solo cuando un modelo lo pide; y aquello a lo que se llega solo a través de otro objeto del JDK queda grabado como inalcanzable. Con varios hilos graba un orden, siempre el mismo, con cuatro hilos a lo sumo en una escena.

## The big picture / El panorama

The scene is built, with its five areas and all its pieces, and so are its 20 journeys, from A to T, and its 31 magnifiers: [TEACHING.md](TEACHING.md) says how they work. Every piece has a link to its lessons, and no letter is kept for a journey to come. What is left is one case of the drawing: at 1024 by 768 in Projector, and in some stops in Reading, the magnifier covers its piece. Clearing them needs a change in the engine that the courses share.

La escena está construida, con sus cinco zonas y todas sus piezas, y también sus 20 recorridos, de la A a la T, y sus 31 lupas: [TEACHING.md](TEACHING.md) dice cómo funcionan. Toda pieza tiene un enlace a sus lecciones, y no queda ninguna letra reservada. Queda un caso del dibujo: a 1024 por 768 en Proyector, y en algunas paradas en Lectura, la lupa tapa su pieza. Despejarlas pide un cambio en el motor que comparten los cursos.

A fact that is not in the language specification, in the API documentation or in a JEP does not go into a step of a magnifier. The documentation of `ArrayList` does not say by how much its array grows: the magnifier shows that it grows and that it copies, with no factor. The glossary is one for the lessons and the big picture, with a figure where a drawing explains, and it is written before the lessons of its unit.

Un dato que no esté en la especificación del lenguaje, en la documentación de la API o en una JEP no entra en un paso de una lupa. La documentación de `ArrayList` no dice cuánto crece su arreglo: la lupa muestra que crece y que copia, sin un factor. El glosario es uno solo para las lecciones y el panorama, con figura donde un dibujo explica, y se escribe antes que las lecciones de su unidad.

## The exam layer / La capa de examen

The bank, the catalog of traps, the review cards, the round and the boss are built for lessons 01 to 52, and lesson 00 presents them: [TEACHING.md](TEACHING.md) says how each one is written.

El banco, el catálogo de trampas, las fichas de repaso, la ronda y el jefe están construidos para las lecciones 01 a 52, y la lección 00 los presenta: [TEACHING.md](TEACHING.md) dice cómo se escribe cada uno.

**The bank.** It is whole: 428 training questions, apart from the 159 checkpoint questions and the 100 of the two exam forms, which are not written.

**El banco.** Está entero: 428 preguntas de entrenamiento, aparte de las 159 de control y de las 100 de las dos formas de examen, que no están escritas.

**The two exam forms.** A and B, with the numbers of the exam sheet in [`assets/exam.js`](../assets/exam.js). They are apart from the bank: another space of identifiers, and the check fails if a fragment of a form is in the bank. Like the exam: no feedback until the end, a mark to review, options in a fixed order. At the end: the score, the result by topic and by objective, and for every mistake, its model and its lesson.

**Las dos formas de examen.** A y B, con los números de la ficha del examen en [`assets/exam.js`](../assets/exam.js). Están separadas del banco: otro espacio de identificadores, y el control falla si un fragmento de una forma está en el banco. Como el examen: sin devolución hasta el final, con marca para revisar y opciones en orden fijo. Al terminar: la nota, el resultado por tema y por objetivo, y para cada error, su modelo y su lección.

**The pages of the exam.** The exam sheet, the topics and the coverage matrix are pages of the course. The matrix shows, for every objective, its lessons, its models, its labs and its questions.

**Las páginas del examen.** La ficha del examen, el temario y la matriz de cobertura son páginas del curso. La matriz muestra, para cada objetivo, sus lecciones, sus modelos, sus laboratorios y sus preguntas.

**The split by objective and by lesson.** The bank of a lesson goes to one objective, its main one. Beside each lesson, how many questions it has: the number is the one of its line in [`assets/curriculum.js`](../assets/curriculum.js), and `node scripts/check.mjs` fails when a written lesson has another. The split of each form follows the number of objectives of each topic, because the exam page does not say how much each topic weighs.

**El reparto por objetivo y por lección.** El banco de una lección va a un solo objetivo, el principal. Al lado de cada lección, cuántas preguntas tiene: el número es el de su línea en [`assets/curriculum.js`](../assets/curriculum.js), y `node scripts/check.mjs` falla cuando una lección escrita tiene otra cantidad. El reparto de cada forma sigue la cantidad de objetivos de cada tema, porque la página del examen no dice cuánto pesa cada uno.

| Objective / Objetivo | Bank / Banco | From lessons, with how many each / De las lecciones, con cuántas cada una | Each form / Cada forma |
|---|---|---|---|
| 1.1 | 28 | 05 (8), 08 (10), 09 (10) | 3 |
| 1.2 | 18 | 04 (8), 10 (10) | 2 |
| 1.3 | 14 | 11 (8), 12 (6) | 1 |
| 2.1 | 18 | 13 (10), 14 (8) | 3 |
| 3.1 | 30 | 01 (6), 02 (8), 07 (8), 21 (8) | 2 |
| 3.2 | 34 | 03 (8), 15 (10), 16 (8), 19 (8) | 3 |
| 3.3 | 10 | 17 (10) | 1 |
| 3.4 | 8 | 18 (8) | 1 |
| 3.5 | 42 | 22 (10), 23 (10), 24 (6), 26 (6), 27 (10) | 4 |
| 3.6 | 10 | 25 (10) | 2 |
| 3.7 | 8 | 20 (8) | 1 |
| 4.1 | 26 | 29 (8), 30 (10), 31 (8) | 3 |
| 5.1 | 36 | 06 (8), 35 (10), 36 (10), 37 (8) | 4 |
| 6.1 | 34 | 33 (8), 34 (8), 38 (8), 39 (10) | 3 |
| 6.2 | 10 | 40 (10) | 2 |
| 7.1 | 14 | 49 (8), 50 (6) | 2 |
| 7.2 | 8 | 51 (8) | 2 |
| 8.1 | 22 | 41 (8), 42 (6), 44 (8) | 2 |
| 8.2 | 8 | 43 (8) | 2 |
| 8.3 | 6 | 45 (6) | 1 |
| 9.1 | 8 | 46 (8) | 1 |
| 9.2 | 6 | 47 (6) | 1 |
| 9.3 | 8 | 48 (8) | 2 |
| 10.1 | 8 | 52 (8) | 2 |
| E1 | 4 | 32 (4) | within 4.1 / dentro de 4.1 |
| E2 | marked in 23, 25 and 28 / marcadas en 23, 25 y 28 | | within 3.5 / dentro de 3.5 |
| E3 | 10 | 28 (10) | within 5.1 / dentro de 5.1 |
| Total | 428 | | 50 |

## The game / El juego

The words of the game, its round, its boss, its points and its `exit code` are built ([TEACHING.md](TEACHING.md)). Still to build:

Las palabras del juego, su ronda, su jefe, sus puntos y su `exit code` están construidos ([TEACHING.md](TEACHING.md)). Falta construir:

| Mechanic / Mecánica | Name | Nombre | Rule | Regla |
|---|---|---|---|---|
| Daily round / Ronda diaria | Nightly build | Build nocturno | 5 questions fixed by date, the same for everybody; it keeps the streak | 5 preguntas fijas por fecha, iguales para todos; sostiene la racha |
| Sudden death / Muerte súbita | Uncaught exception | Excepción sin capturar | Every module mixed; it ends at the first mistake; it keeps the record | Todos los módulos mezclados; termina en el primer error; guarda el récord |
| Ranks / Rangos | The way of the big picture: Source, Bytecode, Loaded class, Main thread, Hot code, Runtime image | El camino del panorama: Fuente, Bytecode, Clase cargada, Hilo main, Código caliente, Imagen de ejecución | | |

The daily round, sudden death and the ranks arrive with the exam forms. The progress of the bank stays in the browser. With the optional sign-in the server of the published site keeps labs and checkpoints by lesson: the bank, the points and the forms need a change there.

La ronda diaria, la muerte súbita y los rangos llegan con las formas de examen. El avance del banco queda en el navegador. Con el ingreso opcional, el servidor del sitio publicado guarda laboratorios y controles por lección: el banco, los puntos y las formas piden un cambio ahí.

## To settle while building / Para resolver al construir

- **Placing the heap.** Placing the objects and the arrows of any program well is hard: each scene gives its positions, and the fragments are small.
- **The size of the code in the drawing.** It is measured on the first lesson built, on a small screen; if it is not enough, the drawing of this course takes another proportion.
- **What is not guaranteed.** The order of a parallel stream, of a `HashMap` or between threads is never stated with an output: the questions ask for what is guaranteed.
- **The scope of two topics.** The topics do not detail what "decomposition" covers in streams or how far the basics of logging go.
- **Preview features.** That the preview features of Java 21 are out of the exam is not confirmed on the exam page. No lesson teaches one.
- **The topics can change.** They are read again, with the day, before each publication.
- **Looking like a commercial bank by accident.** The classic traps are few. The defense is the method: from the official rule to the smallest fragment, with the cast and the names of the course.

- **Ubicar el montón.** Ubicar bien los objetos y las flechas de cualquier programa es difícil: cada escena da sus posiciones, y los fragmentos son chicos.
- **El tamaño del código en el dibujo.** Se mide en la primera lección construida, en una pantalla chica; si no alcanza, el dibujo de este curso toma otra proporción.
- **Lo que no está garantizado.** El orden de un stream paralelo, de un `HashMap` o entre hilos nunca se afirma con una salida: las preguntas preguntan por lo garantizado.
- **El alcance de dos temas.** El temario no detalla qué abarca "decomposition" en streams ni hasta dónde llega lo básico de logging.
- **Las funciones en vista previa.** Que las funciones en vista previa de Java 21 queden fuera del examen no está confirmado en la página del examen. Ninguna lección enseña una.
- **El temario puede cambiar.** Se relee, con su día, antes de cada publicación.
- **Parecerse a un banco comercial sin querer.** Las trampas clásicas son pocas. La defensa es el método: de la regla oficial al fragmento más chico, con el elenco y los nombres del curso.

## Later: the exam of Java 25 / Después: el examen de Java 25

Exam 1Z0-831, Java SE 25 Developer Professional, exists, with the same sheet: 50 questions, 120 minutes, 68 % (read on 21 December 2026 at https://mylearn.oracle.com/ou/exam/java-se-25-developer-professional-1z0-831/105037/161532/270890). It has the same ten topics, with other titles, and 24 objectives. The text of eight changes: 3.2 adds "flexible constructor bodies"; 3.4 adds "unnamed variables"; 3.5 no longer names the cast, `instanceof` or patterns; 5.1 names "sequenced collections"; 6.2 adds "gather operations"; 7.1 adds "module import declarations"; 7.2 adds "compact source files, instance main methods, and multi-file source-code programs"; 8.1 adds "scoped values".

El examen 1Z0-831, Java SE 25 Developer Professional, existe, con la misma ficha: 50 preguntas, 120 minutos, 68 % (leído el 21 de diciembre de 2026 en https://mylearn.oracle.com/ou/exam/java-se-25-developer-professional-1z0-831/105037/161532/270890). Tiene los mismos diez temas, con otros títulos, y 24 objetivos. Cambia el texto de ocho: 3.2 suma "flexible constructor bodies"; 3.4 suma "unnamed variables"; 3.5 ya no nombra el cast, `instanceof` ni los patrones; 5.1 nombra "sequenced collections"; 6.2 suma "gather operations"; 7.1 suma "module import declarations"; 7.2 suma "compact source files, instance main methods, and multi-file source-code programs"; 8.1 suma "scoped values".

An annex for it is not decided. Two things keep it cheap and are in place from the start: every question says which exam it holds for, and the tool that runs the fragments takes the JDK from one place. The annex would be, from the cheapest to the dearest: running the whole bank with a second JDK and listing the fragments whose result changes; a switch of exam in the matrix and in the bank; about six new lessons or scenes, with their models, labs and about fifty questions; and one more exam form. Between a sixth and a fifth of the course.

Un anexo para ese examen no está decidido. Dos cosas lo abaratan y están desde el principio: cada pregunta dice para qué examen vale, y la herramienta que corre los fragmentos toma el JDK de un solo lugar. El anexo sería, de lo más barato a lo más caro: correr todo el banco con un segundo JDK y listar los fragmentos cuyo resultado cambia; un interruptor de examen en la matriz y en el banco; unas seis lecciones o escenas nuevas, con sus modelos, laboratorios y unas cincuenta preguntas; y una forma de examen más. Entre un sexto y un quinto del curso.

## The lessons / Las lecciones

The 53 lessons are written, and each one owns its scope, its model, its lab and its part of the exam layer. What is left here is what some unit could not take. The title, the objectives and the number of questions are in [`assets/curriculum.js`](../assets/curriculum.js).

Las 53 lecciones están escritas, y cada una es dueña de su alcance, su modelo, su laboratorio y su parte de la capa de examen. Acá queda lo que alguna unidad no pudo tomar. El título, los objetivos y la cantidad de preguntas están en [`assets/curriculum.js`](../assets/curriculum.js).

### Unit 2. Values and flow / Unidad 2. Valores y flujo

Lessons 08 to 14 are written, with their exam layer and their part of the big picture. One trap of lesson 14 is left, the semicolon after the `for`: a loop whose empty body is on the line of its header gives the recorder a single step, however many turns it makes, so its drawing needs a change in the kit first.

Las lecciones 08 a 14 están escritas, con su capa de examen y su parte del panorama. Queda una trampa de la lección 14, el punto y coma después del `for`: un bucle con el cuerpo vacío en la línea de su encabezado le da a la grabadora un solo paso, por más vueltas que dé, así que su dibujo necesita antes un cambio en el kit.

### Unit 3. Classes and objects / Unidad 3. Clases y objetos

Lessons 15 to 21 are written, with their exam layer and their part of the big picture. Nothing is left here.

Las lecciones 15 a 21 están escritas, con su capa de examen y su parte del panorama. Acá no queda nada.

### Unit 4. Inheritance and types / Unidad 4. Herencia y tipos

Lessons 22 to 28 are written, with their exam layer and their part of the big picture. Nothing is left here.

Las lecciones 22 a 28 están escritas, con su capa de examen y su parte del panorama. Acá no queda nada.

### Unit 5. Exceptions and lambdas / Unidad 5. Excepciones y lambdas

Lessons 29 to 34 are written, with their exam layer and their part of the big picture. Nothing is left here.

Las lecciones 29 a 34 están escritas, con su capa de examen y su parte del panorama. Acá no queda nada.

### Unit 6. Collections and streams / Unidad 6. Colecciones y streams

Lessons 35 to 40 are written, with their exam layer and their part of the big picture. What is left needs a change in the recorder of the kit first: it follows one terminal operation per line, and it does not follow a stream that has two names or that comes out of a `Supplier`. The questions and the traps are written without those cases.

Las lecciones 35 a 40 están escritas, con su capa de examen y su parte del panorama. Lo que queda necesita antes un cambio en la grabadora del kit: sigue una operación terminal por línea, y no sigue un stream que tiene dos nombres o que sale de un `Supplier`. Las preguntas y las trampas están escritas sin esos casos.

### Unit 7. Threads / Unidad 7. Hilos

Lessons 41 to 45 are written, with their exam layer and their part of the big picture. What is left needs a change in the recorder of the kit first: it does not say what the `Future` of a virtual thread executor holds, and of an object that no variable holds any more it can keep saying that its monitor is taken after the synchronized method has ended. The questions, the traps and the steps are written without those cases.

Las lecciones 41 a 45 están escritas, con su capa de examen y su parte del panorama. Lo que queda necesita antes un cambio en la grabadora del kit: no dice qué guarda el `Future` de un ejecutor de hilos virtuales, y de un objeto que ya no guarda ninguna variable puede seguir diciendo que su monitor está tomado después de que terminó el método synchronized. Las preguntas, las trampas y los pasos están escritos sin esos casos.

### Unit 8. From the program to the world / Unidad 8. Del programa al mundo

Lessons 46 to 52 are written, with their exam layer and their part of the big picture. What is left needs a change first in what is common to every lesson. In the recorder of the kit: of an object that no variable ever held, it keeps the fields as they were when its constructor began; and it does not say what was written in a `ByteArrayOutputStream` that only another stream reaches, nor when the object leads to a list of `List.of`. In the drawings of the lessons: when a program deletes everything it made, or only asks about a file, the folder says that no line touched the disk; and when the module that uses a service is under the one that provides it, the arrow between the two crosses a name. The questions and the traps are written so that none of the four is seen.

Las lecciones 46 a 52 están escritas, con su capa de examen y su parte del panorama. Lo que queda necesita antes un cambio en lo que es común a todas las lecciones. En la grabadora del kit: de un objeto que nunca guardó ninguna variable, conserva los campos como estaban al empezar su constructor; y no dice qué se escribió en un `ByteArrayOutputStream` al que solo llega otro flujo, ni cuando el objeto lleva a una lista de `List.of`. En los dibujos de las lecciones: cuando un programa borra todo lo que hizo, o solo pregunta por un archivo, la carpeta dice que ninguna línea tocó el disco; y cuando el módulo que usa un servicio queda debajo del que lo provee, la flecha entre los dos cruza un nombre. Las preguntas y las trampas están escritas para que no se vea ninguna de las cuatro cosas.

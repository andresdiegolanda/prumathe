# Plan / Plan

What is decided and not built yet. The lessons, with their number, title, objectives and planned questions, are in [`assets/curriculum.js`](../assets/curriculum.js); this document adds what each one will bring, and the parts of the course that do not exist yet. A part leaves this document when it is built: from then on its owner is the lesson itself, [TEACHING.md](TEACHING.md) or [VALIDATION.md](VALIDATION.md).

Lo que está decidido y todavía no está construido. Las lecciones, con su número, su título, sus objetivos y sus preguntas previstas, están en [`assets/curriculum.js`](../assets/curriculum.js); este documento suma lo que va a traer cada una, y las partes del curso que todavía no existen. Una parte sale de este documento cuando se construye: desde ahí su dueño es la lección misma, [TEACHING.md](TEACHING.md) o [VALIDATION.md](VALIDATION.md).

Every fact about Java named here is a plan, not a verified statement: it is checked against the specification, the API documentation or its JEP, and executed, when its lesson is written.

Todo hecho sobre Java que se nombra acá es un plan, no una afirmación verificada: se contrasta con la especificación, la documentación de la API o su JEP, y se ejecuta, al escribir su lección.

## The shape of a lesson / La forma de una lección

Every lesson has its model with three scenes, its lab with the same number, three checkpoint questions with feedback for every option, its traps and its part of the bank. A reader who gets the first checkpoint question right may skip the lesson: it is marked as known, a state apart from completed.

Cada lección tiene su modelo con tres escenas, su laboratorio con el mismo número, tres preguntas de control con una devolución por opción, sus trampas y su parte del banco. Quien acierta la primera pregunta de control puede saltear la lección: queda marcada como sabida, un estado aparte del de completada.

A question can open its model: the recording of its own fragment, with the drawing of the course. Every question can be seen in English while the course is read in Spanish. The reader sees the fragment and can ask for the whole program that wraps it.

Una pregunta puede abrir su modelo: la grabación de su propio fragmento, con el dibujo del curso. Toda pregunta se puede ver en inglés aunque el curso se lea en español. Quien cursa ve el fragmento y puede pedir el programa completo que lo envuelve.

The units have up to seven lessons, so the list of lessons in the sidebar scrolls on a small screen. The home page of the course adds the entrance to the exam layer.

Las unidades tienen hasta siete lecciones, así que la lista de lecciones de la barra lateral se desplaza en una pantalla chica. La portada del curso suma la entrada a la capa de examen.

## What each unit adds to the drawing / Qué le suma cada unidad al dibujo

| Unit / Unidad | Added to the drawing | Lo que se suma al dibujo |
|---|---|---|
| 1 | Boxes, arrows and frames; the String pool inside the heap; the cache of wrappers; arrays; what has no arrows left | Cajas, flechas y marcos; el pool de String adentro del montón; la caché de envoltorios; los arreglos; lo que queda sin flechas |
| 2 | The evaluation tape, where an expression is reduced step by step with the type of every result; the timeline; the pointer that branches | La cinta de evaluación, donde una expresión se reduce paso a paso con el tipo de cada resultado; la línea de tiempo; el puntero que se bifurca |
| 3 | The object built in numbered steps; the class area, with the statics and the constants of an enum; the gate of the compiler with its candidates | El objeto que se arma por pasos numerados; la zona de clases, con los estáticos y las constantes de un enum; la puerta del compilador con sus candidatos |
| 4 | The object in layers; the type label on every arrow; the type tree, open or closed; the compile plane for generics | El objeto por capas; la etiqueta de tipo en cada flecha; el árbol de tipos, abierto o cerrado; el plano de compilación para los genéricos |
| 5 | The stack that unwinds; the resources closed in reverse order; the lambda object with the boxes of what it captured | La pila que se desarma; los recursos que se cierran en orden inverso; el objeto lambda con las cajas de lo que capturó |
| 6 | The inner array of a list; the buckets of a map; the row with two ends; the pipeline an element travels | El arreglo interno de una lista; las cubetas de un mapa; la fila de dos extremos; la cadena por la que viaja un elemento |
| 7 | Several stacks over one heap; the monitor of an object; the queue of tasks; virtual threads taking turns on their carriers | Varias pilas sobre un mismo montón; el monitor de un objeto; la cola de tareas; los hilos virtuales turnándose sobre sus portadores |
| 8 | The pipes of input and output; the object graph turned into bytes; the path in segments; the module graph; the ladder of bundles | Las tuberías de entrada y salida; el grafo de objetos hecho bytes; el camino por segmentos; el grafo de módulos; la escalera de bundles |

Six figures are not memory and are drawn by hand: the evaluation tape, the timeline, the type tree, the pipeline (streams, and input and output), the module graph and the ladder of bundles.

Seis figuras no son memoria y se dibujan a mano: la cinta de evaluación, la línea de tiempo, el árbol de tipos, la tubería (streams, y entrada y salida), el grafo de módulos y la escalera de bundles.

## The recorder and the live viewer / El grabador y el visor en vivo

A scene of memory is its code, a recording of that code running on the pinned JDK, and the steps that tell it. A data control is a choice between variants of the code, each with its own recording: 127 or 128, with `static` or without it, a `catch` before or after. Writing a scene costs the text of its steps and the positions, not the drawing. For a question about memory, the record is the recording: how many objects there are, what points to what, which ones have no arrows left.

Una escena de memoria es su código, una grabación de ese código corriendo en el JDK fijado y los pasos que la cuentan. Un control de datos es una elección entre variantes del código, cada una con su grabación: 127 o 128, con `static` o sin él, un `catch` antes o después. Escribir una escena cuesta el texto de sus pasos y las posiciones, no el dibujo. Para una pregunta de memoria, el registro es la grabación: cuántos objetos hay, quién apunta a quién, cuáles quedaron sin flechas.

The recorder is a command of the kit, `lab trace File.java`. It runs the program under the debugging interface of the JDK (JDI, the module `jdk.jdi`, with no dependencies) and records, line by line, the frames, the variables, the statics, the objects that can be reached and the ones that no longer can. The live viewer is the same mechanism on the reader's machine: a page served by the kit at `127.0.0.1:18099` that draws a recording with the drawing of the course and steps forward and back. It also takes a file of the reader's own. Each lab says what to look at in the viewer.

El grabador es un comando del kit, `lab trace Archivo.java`. Corre el programa bajo la interfaz de depuración del JDK (JDI, el módulo `jdk.jdi`, sin dependencias) y graba, línea por línea, los marcos, las variables, los estáticos, los objetos a los que se llega y los que dejaron de alcanzarse. El visor en vivo es el mismo mecanismo en la máquina de quien cursa: una página que sirve el kit en `127.0.0.1:18099`, que dibuja una grabación con el dibujo del curso y avanza y retrocede. Recibe también un archivo propio. Cada laboratorio dice qué mirar en el visor.

Known limits, from a first trial ([VALIDATION.md](VALIDATION.md)): an object that is returned and discarded, such as the result of `s.toUpperCase()` that nobody stores, is seen only by listening to the exit of every method; and the names of local variables are seen only when the program is compiled with `-g`, as the kit already does.

Límites conocidos, de una primera prueba ([VALIDATION.md](VALIDATION.md)): un objeto devuelto y descartado, como el resultado de `s.toUpperCase()` que nadie guarda, se ve solo escuchando la salida de cada método; y los nombres de las variables locales se ven solo si el programa se compila con `-g`, como ya hace el kit.

## The big picture / El panorama

From the source file to the running program, in one scene.

Del archivo fuente al programa corriendo, en una escena.

- **What you write**: a source file, `module-info.java`, a properties file.
- **The compiler**: `javac` with its checks (names and types, overloading, definite assignment, unreachable code, checked exceptions, exhaustiveness); the class file; the JAR; the image of `jlink`.
- **The launch**: the `java` launcher, the class path and the module path, the loading and the initialization of a class.
- **Memory while running**: the stack of the main thread; other stacks, of platform and virtual threads, with their carriers; the heap, with an object, an array, the String pool, the cache of wrappers and a lambda object; the class area with its statics; the collector.
- **Outwards**: the console, a file, the bytes of a serialized object, a bundle of messages, a logging handler.

- **Lo que escribís**: un archivo fuente, `module-info.java`, un archivo de propiedades.
- **El compilador**: `javac` con sus comprobaciones (nombres y tipos, sobrecarga, asignación definitiva, código inalcanzable, excepciones verificadas, exhaustividad); el archivo de clase; el JAR; la imagen de `jlink`.
- **El arranque**: el lanzador `java`, el classpath y el module path, la carga y la inicialización de una clase.
- **La memoria al correr**: la pila del hilo principal; otras pilas, de plataforma y virtuales, con sus portadores; el montón, con un objeto, un arreglo, el pool de String, la caché de envoltorios y un objeto lambda; la zona de clases con sus estáticos; el recolector.
- **Hacia afuera**: la consola, un archivo, los bytes de un objeto serializado, un bundle de mensajes, un manejador de logging.

Sixteen journeys, one per mechanism / Dieciséis recorridos, uno por mecanismo:

| | Journey | Recorrido | Lessons / Lecciones |
|---|---|---|---|
| A | From the source to `main`: compiling and running a program | Del fuente a `main`: compilar y correr un programa | 00, 51 |
| B | Following a value passed as an argument | Seguir un valor que se pasa como argumento | 01, 03 |
| C | Following a call to a method | Seguir una llamada a un método | 03 |
| D | An object is born | Nace un objeto | 15, 22 |
| E | An object is left with no arrows | Un objeto queda sin flechas | 07 |
| F | A literal String and a built one | Un String literal y uno construido | 04 |
| G | An `int` goes into a collection | Un `int` entra en una colección | 05, 35 |
| H | A polymorphic call: what the compiler chooses and what is chosen while running | Una llamada polimórfica: qué elige el compilador y qué se elige al correr | 17, 23 |
| I | An exception goes up the stack | Una excepción sube por la pila | 29, 30, 31 |
| J | An element travels a stream | Un elemento recorre un stream | 38, 39, 40 |
| K | Two threads touch one object | Dos hilos tocan un objeto | 41, 43 |
| L | A task on a virtual thread | Una tarea en un hilo virtual | 42, 44 |
| M | An object is saved to a file and comes back | Un objeto se guarda en un archivo y vuelve | 46, 47, 48 |
| N | A module asks for a service | Un módulo pide un servicio | 49, 50 |
| O | A message in another language | Un mensaje en otro idioma | 52 |
| P | What the compiler stops | Lo que el compilador frena | 08, 13, 14, 17, 27, 28 |

Fourteen magnifiers: a `String` inside; an `Integer` and its cache; an `ArrayList` that grows; a `HashMap` with its buckets; a `Deque` as a stack and as a queue; a stream pipeline; the checks of the compiler; the initialization of a class and of an object; the dispatch of a method; try-with-resources inside; the monitor of an object; a virtual thread and its carrier; a module: readability and accessibility; the search for a bundle.

Catorce lupas: un `String` por dentro; un `Integer` y su caché; un `ArrayList` que crece; un `HashMap` con sus cubetas; un `Deque` como pila y como cola; una cadena de streams; las comprobaciones del compilador; la inicialización de una clase y de un objeto; el despacho de un método; try-with-resources por dentro; el monitor de un objeto; un hilo virtual y su portador; un módulo: legibilidad y accesibilidad; la búsqueda de un bundle.

A fact that is not in the language specification, in the API documentation or in a JEP does not go into a step of a magnifier. The documentation of `ArrayList` does not say by how much its array grows: the magnifier shows that it grows and that it copies, with no factor. The glossary is one for the lessons and the big picture, with a figure where a drawing explains, and it is written before the lessons of its unit.

Un dato que no esté en la especificación del lenguaje, en la documentación de la API o en una JEP no entra en un paso de una lupa. La documentación de `ArrayList` no dice cuánto crece su arreglo: la lupa muestra que crece y que copia, sin un factor. El glosario es uno solo para las lecciones y el panorama, con figura donde un dibujo explica, y se escribe antes que las lecciones de su unidad.

## The exam layer / La capa de examen

**The bank.** 428 training questions, apart from the 159 checkpoint questions and the 100 of the two exam forms. Three kinds: one answer; several answers, with the number said in the stem; and "what is the result?", with "does not compile" and "throws an exception" among the options. Each question carries its identifier, the exam it holds for, its objective, its lesson, its trap, the stem and the options in both languages, its fragment, feedback for every option, its official source and its record. The feedback opens the model. The correct option is spread over the positions and is not the longest one.

**El banco.** 428 preguntas de entrenamiento, aparte de las 159 de control y de las 100 de las dos formas de examen. Tres tipos: una respuesta; varias respuestas, con la cantidad dicha en el enunciado; y "¿cuál es el resultado?", con "no compila" y "tira una excepción" entre las opciones. Cada pregunta lleva su identificador, el examen para el que vale, su objetivo, su lección, su trampa, el enunciado y las opciones en los dos idiomas, su fragmento, una devolución por opción, su fuente oficial y su registro. La devolución abre el modelo. La opción correcta se reparte entre las posiciones y no es la más larga.

**The catalog of traps.** Each trap has a name, the official rule that explains it, its smallest example, executed, and its drawing, which is the step of the model where it shows. The lessons name theirs, between three and seven each, and every question of the bank declares the one it uses.

**El catálogo de trampas.** Cada trampa tiene un nombre, la regla oficial que la explica, su ejemplo mínimo, ejecutado, y su dibujo, que es el paso del modelo donde se ve. Las lecciones nombran las suyas, entre tres y siete cada una, y cada pregunta del banco declara la que usa.

**The two exam forms.** A and B, with the numbers of the exam sheet in [`assets/exam.js`](../assets/exam.js). They are apart from the bank: another space of identifiers, and the check fails if a fragment of a form is in the bank. Like the exam: no feedback until the end, a mark to review, options in a fixed order. At the end: the score, the result by topic and by objective, and for every mistake, its model and its lesson.

**Las dos formas de examen.** A y B, con los números de la ficha del examen en [`assets/exam.js`](../assets/exam.js). Están separadas del banco: otro espacio de identificadores, y el control falla si un fragmento de una forma está en el banco. Como el examen: sin devolución hasta el final, con marca para revisar y opciones en orden fijo. Al terminar: la nota, el resultado por tema y por objetivo, y para cada error, su modelo y su lección.

**The review cards.** For what has to be known by heart: default values, the ranges of the types, the order of overloading, the three families of methods of `Deque`, the signature of each functional interface, the options of `javac`, `java`, `jar` and `jlink`, the directives of a module and the search order of a bundle. Each card comes from a lesson and links its source.

**Las fichas de repaso.** Para lo que hay que saber de memoria: valores por defecto, rangos de los tipos, el orden de la sobrecarga, las tres familias de métodos de `Deque`, la firma de cada interfaz funcional, las opciones de `javac`, `java`, `jar` y `jlink`, las directivas de un módulo y el orden de búsqueda de un bundle. Cada ficha sale de una lección y enlaza su fuente.

**The pages of the exam.** The exam sheet, the topics and the coverage matrix are pages of the course. The matrix shows, for every objective, its lessons, its models, its labs and its questions.

**Las páginas del examen.** La ficha del examen, el temario y la matriz de cobertura son páginas del curso. La matriz muestra, para cada objetivo, sus lecciones, sus modelos, sus laboratorios y sus preguntas.

**The split by objective.** The bank of a lesson goes to one objective, its main one. The split of each form follows the number of objectives of each topic, because the exam page does not say how much each topic weighs.

**El reparto por objetivo.** El banco de una lección va a un solo objetivo, el principal. El reparto de cada forma sigue la cantidad de objetivos de cada tema, porque la página del examen no dice cuánto pesa cada uno.

| Objective / Objetivo | Bank / Banco | From lessons / De las lecciones | Each form / Cada forma |
|---|---|---|---|
| 1.1 | 28 | 05, 08, 09 | 3 |
| 1.2 | 18 | 04, 10 | 2 |
| 1.3 | 14 | 11, 12 | 1 |
| 2.1 | 18 | 13, 14 | 3 |
| 3.1 | 30 | 01, 02, 07, 21 | 2 |
| 3.2 | 34 | 03, 15, 16, 19 | 3 |
| 3.3 | 10 | 17 | 1 |
| 3.4 | 8 | 18 | 1 |
| 3.5 | 42 | 22, 23, 24, 26, 27 | 4 |
| 3.6 | 10 | 25 | 2 |
| 3.7 | 8 | 20 | 1 |
| 4.1 | 26 | 29, 30, 31 | 3 |
| 5.1 | 36 | 06, 35, 36, 37 | 4 |
| 6.1 | 34 | 33, 34, 38, 39 | 3 |
| 6.2 | 10 | 40 | 2 |
| 7.1 | 14 | 49, 50 | 2 |
| 7.2 | 8 | 51 | 2 |
| 8.1 | 22 | 41, 42, 44 | 2 |
| 8.2 | 8 | 43 | 2 |
| 8.3 | 6 | 45 | 1 |
| 9.1 | 8 | 46 | 1 |
| 9.2 | 6 | 47 | 1 |
| 9.3 | 8 | 48 | 2 |
| 10.1 | 8 | 52 | 2 |
| E1 | 4 | 32 | within 4.1 / dentro de 4.1 |
| E2 | marked in 23, 25 and 28 / marcadas en 23, 25 y 28 | | within 3.5 / dentro de 3.5 |
| E3 | 10 | 28 | within 5.1 / dentro de 5.1 |
| Total | 428 | | 50 |

## The game / El juego

The exam is a program that has to end with no errors. Each topic is a module and each question, a test. What is left to master is the `exit code`, and the goal is to reach the exam with `exit code 0`. It uses the words of the big picture and trains the stance the exam asks for: being the compiler and the machine.

El examen es un programa que tiene que terminar sin errores. Cada tema es un módulo y cada pregunta, un test. Lo que falta dominar es el `exit code`, y la meta es llegar al examen con `exit code 0`. Usa las palabras del panorama y entrena la postura que pide el examen: ser el compilador y la máquina.

| Mechanic / Mecánica | Name | Nombre | Rule | Regla |
|---|---|---|---|---|
| Round / Ronda | Incremental compilation | Compilación incremental | 8 questions of a lesson or of a module: first the failed ones, then the new ones | 8 preguntas de una lección o de un módulo: primero las falladas, después las nuevas |
| Daily round / Ronda diaria | Nightly build | Build nocturno | 5 questions fixed by date, the same for everybody; it keeps the streak | 5 preguntas fijas por fecha, iguales para todos; sostiene la racha |
| Sudden death / Muerte súbita | Uncaught exception | Excepción sin capturar | Every module mixed; it ends at the first mistake; it keeps the record | Todos los módulos mezclados; termina en el primer error; guarda el récord |
| Unit boss / Jefe de unidad | Module release | Release del módulo | 10 questions with three `catch` as lives; it is beaten with 8 | 10 preguntas con tres `catch` como vidas; se vence con 8 |
| Points / Puntos | XP | XP | For each right answer, with an extra for a streak inside the round | Por acierto, con un extra por racha adentro de la ronda |
| Ranks / Rangos | The way of the big picture: Source, Bytecode, Loaded class, Main thread, Hot code, Runtime image | El camino del panorama: Fuente, Bytecode, Clase cargada, Hilo main, Código caliente, Imagen de ejecución | | |
| Pending / Lo pendiente | `exit code` | `exit code` | Questions not mastered: a question is mastered with two right answers on different days, and comes back when it is failed | Preguntas sin dominar: una pregunta se domina con dos aciertos en días distintos, y vuelve si se falla |

The round and the boss of each unit arrive with their unit; the daily round, sudden death and the ranks arrive with the exam forms. Progress is kept in the browser and, with the optional sign-in, on the server of the published site. That server keeps labs and checkpoints by lesson: the bank, the points and the forms need a change there.

La ronda y el jefe de cada unidad llegan con su unidad; la ronda diaria, la muerte súbita y los rangos llegan con las formas de examen. El progreso queda en el navegador y, con el ingreso opcional, en el servidor del sitio publicado. Ese servidor guarda laboratorios y controles por lección: el banco, los puntos y las formas piden un cambio ahí.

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

For each lesson: its scope, its model, its lab and its traps. The title, the objectives and the number of questions are in [`assets/curriculum.js`](../assets/curriculum.js).

De cada lección: su alcance, su modelo, su laboratorio y sus trampas. El título, los objetivos y la cantidad de preguntas están en [`assets/curriculum.js`](../assets/curriculum.js).

### Unit 0. Start here / Unidad 0. Antes de empezar

**00 · Before you start / Antes de empezar**

- Scope: how the drawing is read (code, stack, heap, console) and the three ways any fragment can end: it does not compile, it throws an exception or it prints.
- Model: the empty drawing, labeled part by part, and the gate of the compiler.
- Lab: getting into the pinned JDK, `java -version`, the first `lab check` and opening the viewer.
- Traps: none; it presents the catalog and the five official assumptions of the exam.
- Alcance: cómo se lee el dibujo (código, pila, montón, consola) y los tres finales de cualquier fragmento: no compila, tira una excepción o imprime.
- Modelo: el dibujo vacío, que se rotula parte por parte, y la puerta del compilador.
- Laboratorio: entrar al JDK fijado, `java -version`, el primer `lab check` y abrir el visor.
- Trampas: ninguna; presenta el catálogo y las cinco suposiciones oficiales del examen.

### Unit 1. Memory / Unidad 1. La memoria

**01 · A primitive and an object / Una primitiva y un objeto**

- Scope: what a variable holds: a value or an arrow. Fields start with a default value; locals do not.
- Model: a box with a value and a box with an arrow; the value, the line that assigns and where the variable lives can be changed.
- Lab: copying a primitive, creating an object, reading default values and a file that does not compile.
- Traps: the local with no value assigned; the field that looks empty; the copy that does not link.
- Alcance: qué guarda una variable: un valor o una flecha. Los campos arrancan con valor por defecto; las locales, no.
- Modelo: una caja con un valor y una caja con una flecha; se cambia el valor, la línea que asigna y dónde vive la variable.
- Laboratorio: copiar una primitiva, crear un objeto, leer valores por defecto y un archivo que no compila.
- Trampas: la local sin asignar; el campo que parece vacío; la copia que no une.

**02 · Two arrows, one object / Dos flechas, un objeto**

- Scope: assigning a reference copies the arrow. `==` compares what the boxes hold; `equals` compares what the class decides, and the one inherited from `Object` compares arrows.
- Model: two variables and one or two objects; the choice is between `= a` and another `new`.
- Lab: an alias that changes the object of the other; `==` and `equals` on equal objects.
- Traps: `==` between objects with the same content; `equals` not overridden; the change read through the other arrow.
- Alcance: asignar una referencia copia la flecha. `==` compara lo que hay en las cajas; `equals` compara lo que decide la clase, y el heredado de `Object` compara flechas.
- Modelo: dos variables y uno o dos objetos; se elige entre `= a` y otro `new`.
- Laboratorio: un alias que cambia el objeto del otro; `==` y `equals` sobre objetos iguales.
- Trampas: `==` entre objetos con el mismo contenido; `equals` sin sobrescribir; el cambio que se lee por la otra flecha.

**03 · What travels in a call / Lo que viaja en una llamada**

- Scope: every call opens a frame; the parameters are its local variables and get a copy of what the box holds: a value or an arrow.
- Model: two stacked frames; the choice is between reassigning the parameter and changing the object.
- Lab: passing an `int`, passing an object, reassigning the parameter.
- Traps: reassigning the parameter does not change the caller; "objects are passed by reference"; the returned value nobody stores.
- Alcance: cada llamada abre un marco; los parámetros son sus variables locales y reciben una copia de lo que hay en la caja: un valor o una flecha.
- Modelo: dos marcos apilados; se elige entre reasignar el parámetro y cambiar el objeto.
- Laboratorio: pasar un `int`, pasar un objeto, reasignar el parámetro.
- Trampas: reasignar el parámetro no cambia al que llamó; "los objetos se pasan por referencia"; el valor devuelto que nadie guarda.

**04 · A String does not change / Un String no cambia**

- Scope: a `String` is immutable: its methods return another object. Literals share one object in the pool.
- Model: the pool inside the heap; the choice is between a literal, `new String`, concatenation of constants and concatenation while running.
- Lab: methods that do not change the original; `==` between literals and between results.
- Traps: the result nobody stored; `==` with literals and with concatenation; `+=` creates another object.
- Alcance: un `String` es inmutable: sus métodos devuelven otro objeto. Los literales comparten objeto en el pool.
- Modelo: el pool adentro del montón; se elige entre literal, `new String`, concatenación de constantes y concatenación al correr.
- Laboratorio: métodos que no cambian el original; `==` entre literales y entre resultados.
- Trampas: el resultado que nadie guardó; `==` con literales y con concatenación; `+=` crea otro objeto.

**05 · Boxes for primitives / Cajas para primitivas**

- Scope: wrappers are objects. Autoboxing and unboxing are calls the compiler writes; `Integer.valueOf` reuses objects within a range.
- Model: an `int` in its box and an `Integer` with its arrow; the value changes between 127 and 128.
- Lab: comparing wrappers with `==` and with `equals`; unboxing a `null`.
- Traps: 127 and 128; the `null` that is unboxed; `==` between `int` and `Integer`; `parseInt` versus `valueOf`.
- Alcance: los envoltorios son objetos. Autoboxing y unboxing son llamadas que escribe el compilador; `Integer.valueOf` reusa objetos en un rango.
- Modelo: un `int` en su caja y un `Integer` con su flecha; se cambia el valor entre 127 y 128.
- Laboratorio: comparar envoltorios con `==` y con `equals`; desenvolver un `null`.
- Trampas: 127 y 128; el `null` que se desenvuelve; `==` entre `int` e `Integer`; `parseInt` frente a `valueOf`.

**06 · An array is an object / Un arreglo es un objeto**

- Scope: an array lives on the heap, with its `length` and its default values. An array of objects holds arrows; a matrix is an array of arrays.
- Model: a row of boxes on the heap; the choice is between primitives and references, and between one and two dimensions.
- Lab: default values, an array of references at `null`, a jagged matrix, an index out of range.
- Traps: declarations that do not compile; `length` versus `length()`; `ArrayStoreException`; `==` between arrays; `clone` copies arrows.
- Alcance: un arreglo vive en el montón, con su `length` y sus valores por defecto. Un arreglo de objetos guarda flechas; una matriz es un arreglo de arreglos.
- Modelo: una fila de cajas en el montón; se elige entre primitivas y referencias, y entre una y dos dimensiones.
- Laboratorio: valores por defecto, un arreglo de referencias en `null`, una matriz irregular, un índice fuera de rango.
- Trampas: declaraciones que no compilan; `length` frente a `length()`; `ArrayStoreException`; `==` entre arreglos; `clone` copia flechas.

**07 · No arrows left / Sin flechas**

- Scope: `null` is a box with no arrow. An object that cannot be reached from any live variable is eligible for the collector, which does not promise when it happens.
- Model: objects that turn grey when they lose their last arrow; it counts the eligible ones line by line.
- Lab: reassigning, setting to `null`, leaving the method, an island of objects, a `NullPointerException` with its message.
- Traps: counting the eligible objects at a given line; the island of references; `System.gc()` forces nothing; calling a static method through a `null` reference.
- Alcance: `null` es una caja sin flecha. Un objeto al que no se llega desde ninguna variable viva es elegible para el recolector, que no promete cuándo pasa.
- Modelo: objetos que quedan en gris al perder su última flecha; cuenta los elegibles línea por línea.
- Laboratorio: reasignar, anular, salir del método, una isla de objetos, una `NullPointerException` con su mensaje.
- Trampas: contar los objetos elegibles en una línea dada; la isla de referencias; `System.gc()` no fuerza nada; llamar a un método estático con una referencia `null`.

### Unit 2. Values and flow / Unidad 2. Valores y flujo

**08 · Types that widen / Tipos que se ensanchan**

- Scope: the eight types, their literals, numeric promotion, implicit conversion, the cast and overflow. What `var` infers.
- Model: a ladder of types by size; a value goes up losing nothing or is cut when it goes down.
- Lab: promotion in a sum, a cast that cuts, a compound operator, valid and invalid uses of `var`.
- Traps: `byte + byte` gives `int`; the `long` literal without `L` and the `float` one without `f`; `+=` compiles where `= +` does not; `var` with no initializer, with `null` or as a field; silent overflow.
- Alcance: los ocho tipos, sus literales, la promoción numérica, la conversión implícita, el cast y el desbordamiento. Qué infiere `var`.
- Modelo: una escalera de tipos por tamaño; un valor sube sin perder nada o se recorta al bajar.
- Laboratorio: promoción en una suma, cast que recorta, operador compuesto, usos válidos e inválidos de `var`.
- Trampas: `byte + byte` da `int`; el literal `long` sin `L` y el `float` sin `f`; `+=` compila donde `= +` no; `var` sin inicializar, con `null` o como campo; el desbordamiento callado.

**09 · The order of an expression / El orden de una expresión**

- Scope: precedence, associativity and operands from left to right; pre and post increment; short circuit; the type of a ternary; the `Math` API.
- Model: the evaluation tape: the expression is reduced step by step, with the type of every partial result.
- Lab: precedence, increments, short circuit with side effects, division and remainder, the roundings of `Math`.
- Traps: `i = i++`; `x++ + ++x`; `&` versus `&&`; `=` inside an `if`; the type `Math.round` returns; `%` with negatives; dividing by zero, integer and decimal.
- Alcance: precedencia, asociatividad y operandos de izquierda a derecha; pre y post incremento; cortocircuito; el tipo de un ternario; la API `Math`.
- Modelo: la cinta de evaluación: la expresión se reduce paso a paso, con el tipo de cada resultado parcial.
- Laboratorio: precedencia, incrementos, cortocircuito con efectos, división y módulo, redondeos de `Math`.
- Trampas: `i = i++`; `x++ + ++x`; `&` frente a `&&`; `=` adentro de un `if`; el tipo que devuelve `Math.round`; `%` con negativos; dividir por cero entero y decimal.

**10 · Building text / Armar texto**

- Scope: the `String` API; `StringBuilder`, which does change in place; text blocks and their indentation.
- Model: a `StringBuilder` that changes inside its box, next to Strings that multiply; the indentation rule of a text block.
- Lab: `substring`, `strip`, `replace`; chained methods on `StringBuilder`; three text blocks.
- Traps: the exclusive end of `substring`; chaining on `String` and on `StringBuilder`; `equals` between two `StringBuilder`; the opening line, the closing indentation and the trailing spaces of a text block.
- Alcance: la API de `String`; `StringBuilder`, que sí cambia en su lugar; los bloques de texto y su sangría.
- Modelo: un `StringBuilder` que cambia adentro de su caja, al lado de Strings que se multiplican; la regla de sangría de un bloque de texto.
- Laboratorio: `substring`, `strip`, `replace`; métodos encadenados sobre `StringBuilder`; tres bloques de texto.
- Trampas: el fin exclusivo de `substring`; encadenar sobre `String` y sobre `StringBuilder`; `equals` entre dos `StringBuilder`; la línea de apertura, la sangría de cierre y los espacios finales de un bloque de texto.

**11 · Dates that do not change / Fechas que no cambian**

- Scope: `LocalDate`, `LocalTime` and `LocalDateTime` are immutable and are created with factories. `Period` measures in days, months and years; `Duration`, in exact time.
- Model: a timeline: the original date does not move and a new one appears.
- Lab: adding and subtracting, an invalid date, `Period` and `Duration` on the wrong type.
- Traps: the `plusDays` nobody stored; `Period.ofDays(1).ofMonths(1)`; `Duration` on a `LocalDate`; months that start at 1; `new LocalDate()` does not compile.
- Alcance: `LocalDate`, `LocalTime` y `LocalDateTime` son inmutables y se crean con fábricas. `Period` mide en días, meses y años; `Duration`, en tiempo exacto.
- Modelo: una línea de tiempo: la fecha original no se mueve y aparece otra nueva.
- Laboratorio: sumar y restar, una fecha inválida, `Period` y `Duration` sobre el tipo equivocado.
- Trampas: el `plusDays` que nadie guardó; `Period.ofDays(1).ofMonths(1)`; `Duration` sobre un `LocalDate`; meses que empiezan en 1; `new LocalDate()` no compila.

**12 · An instant and a zone / Un instante y una zona**

- Scope: `Instant` is a point on the timeline; a zone translates it to local time. With daylight saving there are hours that do not exist and hours that repeat.
- Model: two parallel rulers, UTC and a zone with a change of hour: local time jumps or repeats.
- Lab: converting between zones; adding one day and adding 24 hours across a change of hour.
- Traps: a day is not always 24 hours; the hour that does not exist; units `Instant` does not accept; `equals` versus `isEqual` between zones.
- Alcance: `Instant` es un punto en la línea de tiempo; una zona lo traduce a hora local. Con horario de verano hay horas que no existen y horas que se repiten.
- Modelo: dos reglas paralelas, UTC y una zona con cambio de hora: la hora local salta o se repite.
- Laboratorio: convertir entre zonas; sumar un día y sumar 24 horas a través de un cambio de hora.
- Trampas: un día no siempre son 24 horas; la hora que no existe; unidades que `Instant` no admite; `equals` frente a `isEqual` entre zonas.

**13 · Deciding / Decidir**

- Scope: `if` and `else`; `switch` as a statement and as an expression; arrow or colon; `yield`; exhaustiveness.
- Model: the line pointer walking the branches; a `switch` with colons lets execution fall into the next case.
- Lab: falling through cases, `switch` as an expression, a `switch` that does not cover everything.
- Traps: the missing `break`; mixing arrow and colon; an expression without `default`; a missing `yield`; a label that is not a constant; types `switch` does not accept; variables shared between cases.
- Alcance: `if` y `else`; `switch` como sentencia y como expresión; flecha o dos puntos; `yield`; exhaustividad.
- Modelo: el puntero de línea que recorre las ramas; un `switch` con dos puntos deja caer la ejecución al caso siguiente.
- Laboratorio: caída entre casos, `switch` como expresión, un `switch` que no cubre todo.
- Trampas: el `break` que falta; mezclar flecha y dos puntos; expresión sin `default`; `yield` ausente; etiqueta que no es constante; tipos que `switch` no admite; variables compartidas entre casos.

**14 · Repeating / Repetir**

- Scope: `for`, enhanced `for`, `while` and `do while`; `break`, `continue` and labels; the scope of the loop variable; unreachable code.
- Model: the line pointer with a counter of turns; two nested loops with a label.
- Lab: labels, `do while`, a file with unreachable code.
- Traps: `continue` with a label; the semicolon after the `for`; the variable out of scope; code after an infinite loop; the enhanced `for` does not change an array of primitives.
- Alcance: `for`, `for` mejorado, `while` y `do while`; `break`, `continue` y etiquetas; el alcance de la variable del bucle; código inalcanzable.
- Modelo: el puntero de línea con un contador de vueltas; dos bucles anidados con etiqueta.
- Laboratorio: etiquetas, `do while`, un archivo con código inalcanzable.
- Trampas: `continue` con etiqueta; el punto y coma después del `for`; la variable fuera de alcance; código después de un bucle infinito; el `for` mejorado no cambia un arreglo de primitivas.

### Unit 3. Classes and objects / Unidad 3. Clases y objetos

**15 · How an object is born / Cómo nace un objeto**

- Scope: `new` step by step: default values, initializers and instance blocks in the order of the text, and then the constructor. `this(...)` and the default constructor.
- Model: the object is built in numbered steps; the order of the initializers can be changed.
- Lab: order of initialization, chained constructors, `final` fields.
- Traps: the order of the initializers; the default constructor that disappears; `this()` outside the first line; a `final` field never assigned; a method with the name of the class.
- Alcance: `new` paso a paso: valores por defecto, inicializadores y bloques de instancia en el orden del texto, y después el constructor. `this(...)` y el constructor por defecto.
- Modelo: el objeto se arma en pasos numerados; se cambia el orden de los inicializadores.
- Laboratorio: orden de inicialización, constructores encadenados, campos `final`.
- Trampas: el orden de los inicializadores; el constructor por defecto que desaparece; `this()` fuera de la primera línea; un campo `final` sin asignar; un método con el nombre de la clase.

**16 · What belongs to the class / Lo que es de la clase**

- Scope: a static field is one box per class; the class is initialized once, when it is used. A static method has no `this`.
- Model: the class area, next to the heap: one box per loaded class, with its statics.
- Lab: a shared counter, the order of static blocks, a static call through a `null` reference.
- Traps: calling a static through a `null` reference; the counter every object shares; a static method that uses an instance field; the order between what is static and what is of the instance.
- Alcance: un campo estático es una sola caja por clase; la clase se inicializa una vez, cuando se la usa. Un método estático no tiene `this`.
- Modelo: la zona de clases, al lado del montón: una caja por clase cargada, con sus estáticos.
- Laboratorio: un contador compartido, el orden de los bloques estáticos, una llamada estática desde una referencia `null`.
- Trampas: llamar a un estático con una referencia `null`; el contador que comparten todos los objetos; un método estático que usa un campo de instancia; el orden entre lo estático y lo de instancia.

**17 · Overloading: the compiler chooses / Sobrecarga: elige el compilador**

- Scope: the call is resolved while compiling, with the declared types: exact match, widening, boxing and, last, varargs.
- Model: the gate of the compiler with the candidates and the order in which they are discarded.
- Lab: widening against boxing, boxing against varargs, an ambiguous call.
- Traps: `long` beats `Integer`; `Object` beats varargs; there is no widening and then boxing; the call with `null`; varargs that is not last; overloading by return type.
- Alcance: la llamada se resuelve al compilar, con los tipos declarados: coincidencia exacta, ensanchamiento, boxing y, al final, varargs.
- Modelo: la puerta del compilador con los candidatos y el orden en que se descartan.
- Laboratorio: ensanchamiento contra boxing, boxing contra varargs, una llamada ambigua.
- Trampas: `long` le gana a `Integer`; `Object` le gana a varargs; no se ensancha y después se envuelve; la llamada con `null`; varargs que no va al final; sobrecargar por tipo de retorno.

**18 · Scope, access and immutability / Alcance, acceso e inmutabilidad**

- Scope: scopes and shadowing; the four access levels; what it takes for an object not to change: `final`, no setters and defensive copies.
- Model: fences of visibility around the class, the package and the subclass; an arrow that escapes from an object that looked immutable.
- Lab: a shadow, `protected` from another package, a defensive copy.
- Traps: `x = x` in a constructor; `protected` through a reference of the superclass; `final` on the reference does not freeze the object; the inner list that is handed out; block variables.
- Alcance: alcances y sombras; los cuatro niveles de acceso; qué hace falta para que un objeto no cambie: `final`, sin setters y copias defensivas.
- Modelo: cercos de visibilidad alrededor de la clase, el paquete y la subclase; una flecha que se escapa de un objeto que parecía inmutable.
- Laboratorio: una sombra, `protected` desde otro paquete, una copia defensiva.
- Trampas: `x = x` en un constructor; `protected` por una referencia de la superclase; `final` en la referencia no congela el objeto; la lista interna que se entrega; variables de bloque.

**19 · Records / Records**

- Scope: a record declares its components and gets final fields, a canonical constructor, accessors, `equals`, `hashCode` and `toString`. The compact constructor filters before storing.
- Model: the record as a closed object and its compact constructor as a filter; a mutable component lets a change through.
- Lab: a compact constructor, equality of records, a record with a list inside.
- Traps: assigning `this.x` in the compact one; an extra instance field; `getX()`; a record that extends; shallow immutability.
- Alcance: un record declara sus componentes y recibe campos finales, constructor canónico, accesores, `equals`, `hashCode` y `toString`. El constructor compacto filtra antes de guardar.
- Modelo: el record como objeto cerrado y su constructor compacto como filtro; un componente mutable deja pasar un cambio.
- Laboratorio: constructor compacto, igualdad de records, un record con una lista adentro.
- Trampas: asignar `this.x` en el compacto; un campo de instancia de más; `getX()`; un record que extiende; la inmutabilidad superficial.

**20 · Enums / Enums**

- Scope: each constant is one object, created when the class is initialized; an enum has fields, private constructors and methods, and each constant can bring its own body.
- Model: the class of the enum in the class area, with one arrow per constant to its object.
- Lab: fields and a constructor, a body per constant, an enum in a `switch`.
- Traps: a public constructor; `valueOf` with a name that does not exist; the semicolon after the constants; the constructor runs before the static block; `new` of an enum.
- Alcance: cada constante es un objeto único, creado al inicializar la clase; un enum tiene campos, constructores privados y métodos, y cada constante puede traer su cuerpo.
- Modelo: la clase del enum en la zona de clases, con una flecha por constante hacia su objeto.
- Laboratorio: campos y constructor, cuerpo por constante, enum en un `switch`.
- Trampas: constructor público; `valueOf` con un nombre que no existe; el punto y coma después de las constantes; el constructor corre antes que el bloque estático; `new` de un enum.

**21 · Classes inside classes / Clases adentro de clases**

- Scope: static nested, inner, local and anonymous. An object of an inner class keeps a hidden arrow to its outer object.
- Model: the inner object with its arrow to the outer one; the kind of class is chosen and how it is created changes.
- Lab: creating an inner one from outside, capturing a local, an anonymous one.
- Traps: creating an inner one from a static context; capturing a variable that changes; `this.x` versus `Outer.this.x`; an anonymous class with a constructor.
- Alcance: anidada estática, interna, local y anónima. Un objeto de una clase interna guarda una flecha oculta hacia su objeto exterior.
- Modelo: el objeto interno con su flecha al exterior; se elige el tipo de clase y cambia cómo se crea.
- Laboratorio: crear una interna desde afuera, capturar una local, una anónima.
- Trampas: crear una interna desde un contexto estático; capturar una variable que cambia; `this.x` frente a `Outer.this.x`; una anónima con constructor.

### Unit 4. Inheritance and types / Unidad 4. Herencia y tipos

**22 · An object in layers / Un objeto por capas**

- Scope: an object carries the fields of its whole chain of classes. Constructors run from the top down; fields are hidden, not overridden.
- Model: the object drawn in layers, from `Object` down; the order of construction, numbered.
- Lab: a chain of constructors, a hidden field, initialization with inheritance.
- Traps: a superclass with no constructor without arguments; the order of printing between static, instance and constructor; the hidden field read by the type of the reference; the overridden method called from the constructor of the parent.
- Alcance: un objeto lleva los campos de toda su cadena de clases. Los constructores corren de arriba hacia abajo; los campos se ocultan, no se sobrescriben.
- Modelo: el objeto dibujado por capas, de `Object` hacia abajo; el orden de construcción numerado.
- Laboratorio: cadena de constructores, un campo oculto, inicialización con herencia.
- Trampas: superclase sin constructor sin argumentos; el orden de impresión entre estático, instancia y constructor; el campo oculto leído por el tipo de la referencia; el método sobrescrito llamado desde el constructor del padre.

**23 · Reference type, object type / Tipo de la referencia, tipo del objeto**

- Scope: the compiler looks at the type of the variable to decide what can be called; while running, the body of the class of the object is used. The rules of overriding and `@Override`.
- Model: the type label on the variable and the class in the object; one or the other changes and it shows which method runs or whether it stops compiling.
- Lab: dynamic dispatch, hidden static methods, overrides that do not compile.
- Traps: a method the type of the reference does not have; statics that look polymorphic; narrower access; a new checked exception; a private method is not overridden; field versus method.
- Alcance: el compilador mira el tipo de la variable para decidir qué se puede llamar; al correr se usa el cuerpo de la clase del objeto. Reglas de sobrescritura y `@Override`.
- Modelo: la etiqueta de tipo sobre la variable y la clase en el objeto; se cambia una u otra y se ve qué método corre o si deja de compilar.
- Laboratorio: despacho dinámico, métodos estáticos ocultos, sobrescrituras que no compilan.
- Trampas: un método que el tipo de la referencia no tiene; estáticos que parecen polimórficos; acceso más estrecho; una excepción verificada nueva; un privado no se sobrescribe; campo frente a método.

**24 · The methods of Object / Los métodos de Object**

- Scope: `equals`, `hashCode` and `toString`: who calls them and what contract they keep with each other.
- Model: two equal objects, with and without `equals`; the same `hashCode` or not, which lesson 36 turns into buckets.
- Lab: the signature of `equals`, the contract with `hashCode`, what `println` prints.
- Traps: `equals(Book)` overloads instead of overriding; `equals` without `hashCode` in a `HashSet`; the default text of `toString`.
- Alcance: `equals`, `hashCode` y `toString`: quién los llama y qué contrato tienen entre sí.
- Modelo: dos objetos iguales, con y sin `equals`; el mismo `hashCode` o no, que la lección 36 convierte en cubetas.
- Laboratorio: la firma de `equals`, el contrato con `hashCode`, lo que imprime `println`.
- Trampas: `equals(Book)` sobrecarga en lugar de sobrescribir; `equals` sin `hashCode` en un `HashSet`; el texto por defecto de `toString`.

**25 · Abstract classes and interfaces / Abstractas e interfaces**

- Scope: an abstract class leaves methods pending; an interface provides abstract, `default`, `static` and `private` methods. A functional interface has one abstract method.
- Model: the type tree, with what each level provides or leaves pending; two `default` methods that collide.
- Lab: a conflict of `default` methods, statics of an interface, counting the abstract methods.
- Traps: the implicit modifiers of an interface; implementing with narrower access; the class beats the interface; the static of an interface is not inherited; `abstract` with `final` or `private`; which methods count for being functional.
- Alcance: una clase abstracta deja métodos pendientes; una interfaz aporta métodos abstractos, `default`, `static` y `private`. Una interfaz funcional tiene un solo método abstracto.
- Modelo: el árbol de tipos, con lo que cada nivel aporta o deja pendiente; dos `default` que chocan.
- Laboratorio: conflicto de `default`, estáticos de interfaz, contar los métodos abstractos.
- Trampas: los modificadores implícitos de una interfaz; implementar con acceso más estrecho; la clase le gana a la interfaz; el estático de interfaz no se hereda; `abstract` con `final` o `private`; cuáles métodos cuentan para ser funcional.

**26 · Closed hierarchies / Jerarquías cerradas**

- Scope: `sealed` and `permits` close the list of subtypes; each subtype is `final`, `sealed` or `non-sealed`. So the compiler knows every case.
- Model: the type tree with its closed border; a subtype with no permission stays out.
- Lab: a sealed tree, a subtype with no modifier, `permits` left out.
- Traps: the subtype with no modifier; a record is already `final`; `permits` to a class that does not extend; subtypes in another package.
- Alcance: `sealed` y `permits` cierran la lista de subtipos; cada subtipo es `final`, `sealed` o `non-sealed`. Así el compilador conoce todos los casos.
- Modelo: el árbol de tipos con el borde cerrado; un subtipo sin permiso queda afuera.
- Laboratorio: un árbol sellado, un subtipo sin modificador, `permits` omitido.
- Trampas: el subtipo sin modificador; un record ya es `final`; `permits` hacia una clase que no extiende; subtipos en otro paquete.

**27 · Casts, instanceof and patterns / Cast, instanceof y patrones**

- Scope: a cast changes the label of the arrow, never the object. `instanceof` with a pattern declares a variable that holds where the compiler knows it matched. Patterns in `switch` and record patterns.
- Model: the arrow that changes its label; the `switch` as a funnel, where the order of the cases matters.
- Lab: a cast that fails while running, the scope of a pattern variable, a `switch` of patterns, a record pattern.
- Traps: the cast that compiles and fails; the impossible `instanceof` that does not compile; the pattern variable with `&&` and with `||`; the dominated case; the `switch` of patterns that does not cover everything; `case null`.
- Alcance: un cast cambia la etiqueta de la flecha, nunca el objeto. `instanceof` con patrón declara una variable que vale donde el compilador sabe que coincidió. Patrones en `switch` y patrones de record.
- Modelo: la flecha que cambia de etiqueta; el `switch` como embudo, donde el orden de los casos importa.
- Laboratorio: un cast que falla al correr, el alcance de una variable de patrón, un `switch` de patrones, un patrón de record.
- Trampas: el cast que compila y falla; el `instanceof` imposible que no compila; la variable de patrón con `&&` y con `||`; el caso dominado; el `switch` de patrones sin cubrir todo; `case null`.

**28 · Generics: what the compiler sees / Genéricos: lo que ve el compilador**

- Scope: the type parameter exists while compiling and not while running. Bounds, the wildcards `? extends` and `? super`, and what each lets you read or write. Warnings and the annotations that deal with them.
- Model: two planes: while compiling the list carries its type label; while running, the label is gone.
- Lab: erasure, wildcards, raw types with their warnings.
- Traps: `List<Object>` is not a parent of `List<String>`; `add` on `? extends`; reading from `? super`; overloads that collide because of erasure; `new T()`; where `<T>` goes in a method; `@SafeVarargs`, `@SuppressWarnings` and `@Deprecated`.
- Alcance: el parámetro de tipo existe al compilar y no al correr. Límites, comodines `? extends` y `? super`, y qué deja leer o escribir cada uno. Advertencias y las anotaciones que las tratan.
- Modelo: dos planos: al compilar la lista lleva su etiqueta de tipo; al correr, la etiqueta no está.
- Laboratorio: borrado, comodines, tipos crudos con sus advertencias.
- Trampas: `List<Object>` no es padre de `List<String>`; `add` sobre `? extends`; leer de `? super`; sobrecargas que chocan por el borrado; `new T()`; dónde va `<T>` en un método; `@SafeVarargs`, `@SuppressWarnings` y `@Deprecated`.

### Unit 5. Exceptions and lambdas / Unidad 5. Excepciones y lambdas

**29 · An exception unwinds the stack / Una excepción desarma la pila**

- Scope: an exception is an object; `throw` cuts the frame and goes down the stack to a `catch` or to the end of the thread. Checked and unchecked; exceptions of one's own.
- Model: the exception object goes down frame by frame; where the `catch` is can be chosen.
- Lab: propagation with its trace, a checked one not declared, an exception of one's own.
- Traps: the checked one not declared; the `catch` of a checked one the `try` cannot throw; `Error` versus `Exception`; which exception each common operation throws.
- Alcance: una excepción es un objeto; `throw` corta el marco y baja por la pila hasta un `catch` o hasta terminar el hilo. Verificadas y no verificadas; excepciones propias.
- Modelo: el objeto excepción baja marco por marco; se elige dónde está el `catch`.
- Laboratorio: propagación con su traza, una verificada sin declarar, una excepción propia.
- Trampas: la verificada sin declarar; el `catch` de una verificada que el `try` no puede tirar; `Error` frente a `Exception`; qué excepción tira cada operación común.

**30 · try, catch and finally / try, catch y finally**

- Scope: the order of the `catch` blocks, multi-catch and `finally`, which always runs. What is returned when there is a `return` in more than one place.
- Model: the line pointer with three ways: normal, caught and not caught.
- Lab: the order of the `catch` blocks, `return` in `finally`, multi-catch.
- Traps: the unreachable `catch`; multi-catch with parent and child; the `return` of `finally` overrides the one of the `try`; the value is evaluated before `finally`; the exception of `finally` hides the original one.
- Alcance: el orden de los `catch`, el multi-catch y `finally`, que corre siempre. Qué se devuelve cuando hay `return` en más de un lugar.
- Modelo: el puntero de línea con tres caminos: normal, capturado y sin capturar.
- Laboratorio: orden de los `catch`, `return` en `finally`, multi-catch.
- Trampas: el `catch` inalcanzable; multi-catch con padre e hijo; el `return` de `finally` pisa al del `try`; el valor se evalúa antes de `finally`; la excepción de `finally` tapa a la original.

**31 · Resources that close themselves / Recursos que se cierran solos**

- Scope: try-with-resources closes in reverse order, before the `catch` and the `finally`, and hangs on the main exception the ones the closing throws.
- Model: stacked resources that close from the top down; the main exception with its suppressed ones.
- Lab: the order of closing, suppressed exceptions, a resource declared before.
- Traps: the order of closing; using the resource in the `catch`; which one is the main exception; a resource that is not `AutoCloseable`; `close()` that forces a catch.
- Alcance: try-with-resources cierra en orden inverso, antes del `catch` y del `finally`, y cuelga de la excepción principal las que tira el cierre.
- Modelo: recursos apilados que se cierran de arriba hacia abajo; la excepción principal con sus suprimidas.
- Laboratorio: orden de cierre, excepciones suprimidas, un recurso declarado antes.
- Trampas: el orden de cierre; usar el recurso en el `catch`; cuál es la excepción principal; un recurso que no es `AutoCloseable`; `close()` que obliga a capturar.

**32 · Leaving a record / Dejar registro**

- Scope: the basics of the logging API: a `Logger` by name, levels as a threshold, and handlers that decide where each message goes.
- Model: a message that passes or does not pass the threshold of the logger and the one of the handler.
- Lab: levels and a child logger.
- Traps: the message below the level does not come out; the order of the levels; what a logger inherits from its parent.
- Alcance: lo básico de la API de logging: un `Logger` por nombre, niveles como umbral, y manejadores que deciden adónde va cada mensaje.
- Modelo: un mensaje que pasa o no pasa por el umbral del logger y por el del manejador.
- Laboratorio: niveles y un logger hijo.
- Trampas: el mensaje por debajo del nivel no sale; el orden de los niveles; qué hereda un logger de su padre.

**33 · A lambda is an object / Una lambda es un objeto**

- Scope: a lambda creates an object that implements a functional interface. It captures values, not variables, and its body runs when somebody calls it.
- Model: the lambda object on the heap, with the boxes of what it captured; the body runs only when it is called.
- Lab: capture, deferred execution, valid and invalid ways of writing a lambda.
- Traps: the captured variable that changes later; invalid syntax; a lambda assigned to `var`; a parameter that repeats a local name; a checked exception the interface does not declare.
- Alcance: una lambda crea un objeto que implementa una interfaz funcional. Captura valores, no variables, y su cuerpo corre cuando alguien lo llama.
- Modelo: el objeto lambda en el montón, con las cajas de lo que capturó; el cuerpo corre recién al llamarlo.
- Laboratorio: captura, ejecución diferida, formas válidas e inválidas de escribir una lambda.
- Trampas: la variable capturada que después cambia; sintaxis inválida; una lambda asignada a `var`; un parámetro que repite un nombre local; una verificada que la interfaz no declara.

**34 · The shapes of a function / Las formas de una función**

- Scope: the families of `java.util.function`, how they compose and the four kinds of method reference.
- Model: pieces with the shape of an input and of an output, which fit or do not fit.
- Lab: choosing the interface by the signature, composing functions, method references.
- Traps: which interface matches a signature; `andThen` versus `compose`; primitive types as a type parameter; `BiFunction` versus `BinaryOperator`; an ambiguous method reference.
- Alcance: las familias de `java.util.function`, cómo se componen y las cuatro clases de referencia a método.
- Modelo: piezas con forma de entrada y de salida, que encajan o no encajan.
- Laboratorio: elegir la interfaz por la firma, componer funciones, referencias a métodos.
- Trampas: qué interfaz corresponde a una firma; `andThen` frente a `compose`; tipos primitivos como parámetro de tipo; `BiFunction` frente a `BinaryOperator`; una referencia a método ambigua.

### Unit 6. Collections and streams / Unidad 6. Colecciones y streams

**35 · Lists / Listas**

- Scope: an `ArrayList` is an array that grows. There are lists that accept no changes and lists that are a view of something else.
- Model: the inner array with its size and its capacity; a view that shares boxes with the original array.
- Lab: the two versions of `remove`, a list of fixed size, views.
- Traps: `remove(1)` on a `List<Integer>`; `List.of` with `null` or with `add`; `Arrays.asList` with `add` and with `set`; modifying while iterating; what `toArray()` returns.
- Alcance: un `ArrayList` es un arreglo que crece. Hay listas que no admiten cambios y listas que son una vista de otra cosa.
- Modelo: el arreglo interno con su tamaño y su capacidad; una vista que comparte cajas con el arreglo original.
- Laboratorio: las dos versiones de `remove`, una lista de tamaño fijo, vistas.
- Trampas: `remove(1)` sobre `List<Integer>`; `List.of` con `null` o con `add`; `Arrays.asList` con `add` y con `set`; modificar mientras se recorre; lo que devuelve `toArray()`.

**36 · Sets and maps / Conjuntos y mapas**

- Scope: `hashCode` chooses the bucket and `equals` decides whether it was already there. Insertion order, natural order or no promised order. The `Map` API.
- Model: the buckets; the `hashCode` of an object changes and it falls into another one, or it is no longer found.
- Lab: the contract of `hashCode`, `merge` and `compute`, the immutable factories.
- Traps: the object that is no longer found; `Set.of` with a repeated element; `merge` when the function returns `null`; treating the order of a `HashMap` as promised; what `put` returns.
- Alcance: `hashCode` elige la cubeta y `equals` decide si ya estaba. Orden de inserción, orden natural o ningún orden prometido. La API de `Map`.
- Modelo: las cubetas; se cambia el `hashCode` de un objeto y cae en otra, o deja de encontrarse.
- Laboratorio: el contrato de `hashCode`, `merge` y `compute`, las fábricas inmutables.
- Trampas: el objeto que deja de encontrarse; `Set.of` con un repetido; `merge` cuando la función devuelve `null`; tratar el orden de un `HashMap` como prometido; lo que devuelve `put`.

**37 · Queues, stacks and order / Colas, pilas y orden**

- Scope: a `Deque` has two ends and three families of methods. Sequenced collections name the first and the last. `Comparable` and `Comparator` define the order.
- Model: a row with two ends: each method goes in or out through one; a sorted tree.
- Lab: the ends of a `Deque`, methods of the sequenced collections, chained comparators.
- Traps: through which end each method goes in and out; `remove()` versus `poll()` with the queue empty; a `TreeSet` of objects with no order; `binarySearch` without sorting; `reversed()` is a view.
- Alcance: un `Deque` tiene dos extremos y tres familias de métodos. Las colecciones secuenciadas dan nombre al primero y al último. `Comparable` y `Comparator` definen el orden.
- Modelo: una fila con dos extremos: cada método entra o sale por uno; un árbol ordenado.
- Laboratorio: los extremos de un `Deque`, métodos de las colecciones secuenciadas, comparadores encadenados.
- Trampas: por qué extremo entra y sale cada método; `remove()` frente a `poll()` con la cola vacía; un `TreeSet` de objetos sin orden; `binarySearch` sin ordenar; `reversed()` es una vista.

**38 · A lazy pipeline / Una cadena perezosa**

- Scope: source, intermediate operations and terminal operation. Nothing runs until the terminal one, and each element travels the whole pipeline before the next.
- Model: the pipeline, with an element that travels station by station; with no terminal operation, nothing moves.
- Lab: laziness, a stream used twice, an infinite stream.
- Traps: the pipeline with no terminal operation prints nothing; reusing a stream; the order in which `peek` prints; `iterate` without `limit`; `sorted` before `limit` on an infinite stream.
- Alcance: fuente, operaciones intermedias y operación terminal. Nada corre hasta la terminal, y cada elemento recorre toda la cadena antes que el siguiente.
- Modelo: la cadena, con un elemento que viaja estación por estación; sin terminal, nada se mueve.
- Laboratorio: pereza, un stream usado dos veces, un stream infinito.
- Trampas: la cadena sin terminal no imprime; reusar un stream; el orden en que imprime `peek`; `iterate` sin `limit`; `sorted` antes de `limit` en un stream infinito.

**39 · Filter, transform and sort / Filtrar, transformar y ordenar**

- Scope: the intermediate and terminal operations in common use, the streams of primitives and `Optional`.
- Model: the stations of the pipeline; the `Optional` box, full or empty.
- Lab: `flatMap`, streams of primitives, `Optional`.
- Traps: the type `average()` returns; `sum()` does not exist on `Stream<Integer>`; `get` on an empty `Optional`; `toList()` accepts no changes; `takeWhile` versus `filter`.
- Alcance: las operaciones intermedias y terminales de uso común, los streams de primitivas y `Optional`.
- Modelo: las estaciones de la cadena; la caja `Optional`, llena o vacía.
- Laboratorio: `flatMap`, streams de primitivas, `Optional`.
- Trampas: el tipo que devuelve `average()`; `sum()` no existe en `Stream<Integer>`; `get` sobre un `Optional` vacío; `toList()` no admite cambios; `takeWhile` frente a `filter`.

**40 · Reduce and group / Reducir y agrupar**

- Scope: `reduce` in its three forms; `collect` and the collectors: to a map, by groups, by partition, with one collector inside another.
- Model: buckets by key that fill while the elements pass, with the inner collector in each one.
- Lab: `reduce`, `toMap` with repeated keys, grouping with a second collector.
- Traps: `toMap` with a repeated key; the type of the result of `groupingBy`; `partitioningBy` always brings both keys; `reduce` with no identity returns `Optional`; `averagingInt` gives `Double`.
- Alcance: `reduce` en sus tres formas; `collect` y los colectores: a mapa, por grupos, por partición, con un colector adentro de otro.
- Modelo: cubetas por clave que se llenan mientras pasan los elementos, con el colector de adentro en cada una.
- Laboratorio: `reduce`, `toMap` con claves repetidas, agrupar con un segundo colector.
- Trampas: `toMap` con una clave repetida; el tipo del resultado de `groupingBy`; `partitioningBy` siempre trae las dos claves; `reduce` sin identidad devuelve `Optional`; `averagingInt` da `Double`.

### Unit 7. Threads / Unidad 7. Hilos

**41 · Every thread, its own stack / Cada hilo, su pila**

- Scope: a thread is another stack over the same heap. `start` creates the stack; `run` is an ordinary call. States, `join`, `sleep` and interruption.
- Model: two stacks and one heap; the choice is between `start` and `run`.
- Lab: `start` versus `run`, waiting with `join`, interrupting.
- Traps: `run()` does not create a thread; `start()` twice; assuming an order between threads; `InterruptedException` is checked.
- Alcance: un hilo es otra pila sobre el mismo montón. `start` crea la pila; `run` es una llamada común. Estados, `join`, `sleep` e interrupción.
- Modelo: dos pilas y un montón; se elige entre `start` y `run`.
- Laboratorio: `start` frente a `run`, esperar con `join`, interrumpir.
- Trampas: `run()` no crea un hilo; `start()` dos veces; suponer un orden entre hilos; `InterruptedException` es verificada.

**42 · Virtual threads / Hilos virtuales**

- Scope: platform and virtual threads: how each one is created. A virtual thread is mounted on a carrier thread and lets it go when it blocks; it is always a daemon.
- Model: many small stacks taking turns on a few carriers.
- Lab: creating virtual threads, a program that ends before they print, thousands of threads.
- Traps: the program ends without waiting for the virtual thread; `setDaemon(false)` on a virtual thread; `new Thread` is always a platform thread; the thread builder that does not start.
- Alcance: hilos de plataforma y virtuales: cómo se crea cada uno. Un virtual se monta sobre un hilo portador y lo suelta cuando se bloquea; siempre es demonio.
- Modelo: muchas pilas chicas que se turnan sobre pocos portadores.
- Laboratorio: crear virtuales, un programa que termina antes de que impriman, miles de hilos.
- Trampas: el programa termina sin esperar al virtual; `setDaemon(false)` sobre un virtual; `new Thread` siempre es de plataforma; el constructor de hilos que no arranca.

**43 · Two threads, one object / Dos hilos, un objeto**

- Scope: two stacks that touch the same box. `synchronized`, `Lock`, the atomic classes and what is safe with nothing: locals and immutable objects. Deadlock.
- Model: two frames that read and write the same box; the monitor as a token of the object that has one owner.
- Lab: a race, the same one with `synchronized`, a deadlock.
- Traps: `i++` is not atomic; synchronizing on different objects; `unlock` without holding the lock; the monitor of a static method and the one of an instance method.
- Alcance: dos pilas que tocan la misma caja. `synchronized`, `Lock`, las clases atómicas y lo que es seguro sin nada: las locales y los objetos inmutables. Interbloqueo.
- Modelo: dos marcos que leen y escriben la misma caja; el monitor como una ficha del objeto que tiene un solo dueño.
- Laboratorio: una carrera, la misma con `synchronized`, un interbloqueo.
- Trampas: `i++` no es atómico; sincronizar sobre objetos distintos; `unlock` sin tener el lock; el monitor de un método estático y el de uno de instancia.

**44 · Tasks and executors / Tareas y ejecutores**

- Scope: an executor separates the task from the thread that runs it. `Runnable` and `Callable`; `Future`; the factories of `Executors`; how it is shut down.
- Model: a queue of tasks, threads that take them and `Future` boxes that fill.
- Lab: `submit` and `get`, `invokeAll`, shutting an executor down.
- Traps: the program that does not end; `get()` wraps the exception; submitting after `shutdown`; `execute` returns nothing; fixed rate versus fixed delay.
- Alcance: un ejecutor separa la tarea del hilo que la corre. `Runnable` y `Callable`; `Future`; las fábricas de `Executors`; cómo se apaga.
- Modelo: una cola de tareas, hilos que las toman y cajas `Future` que se llenan.
- Laboratorio: `submit` y `get`, `invokeAll`, apagar un ejecutor.
- Trampas: el programa que no termina; `get()` envuelve la excepción; enviar después de `shutdown`; `execute` no devuelve nada; tasa fija frente a demora fija.

**45 · Collections and streams with several threads / Colecciones y streams con varios hilos**

- Scope: the concurrent collections and the synchronized wrappers. A parallel stream splits the source into stretches: the result is the same only if the operation allows it, and the order of `forEach` is not promised.
- Model: a list split into stretches, each stretch on its own stack.
- Lab: the order of a parallel `forEach`, an identity that is not neutral, `CopyOnWriteArrayList`.
- Traps: the ordered output of a parallel `forEach`; the identity of `reduce` in parallel; accumulating in an `ArrayList` from several threads; `findFirst` does respect the order.
- Alcance: las colecciones concurrentes y los envoltorios sincronizados. Un stream paralelo parte la fuente en tramos: el resultado es el mismo solo si la operación lo permite, y el orden de `forEach` no se promete.
- Modelo: una lista partida en tramos, cada tramo en su pila.
- Laboratorio: el orden de un `forEach` paralelo, una identidad que no es neutra, `CopyOnWriteArrayList`.
- Trampas: la salida ordenada de un `forEach` paralelo; la identidad de `reduce` en paralelo; acumular en un `ArrayList` desde varios hilos; `findFirst` sí respeta el orden.

### Unit 8. From the program to the world / Unidad 8. Del programa al mundo

**46 · Bytes and characters / Bytes y caracteres**

- Scope: byte streams and character streams; how one wraps the other; the console.
- Model: fitted pipes: each wrapper is a layer.
- Lab: copying bytes, reading lines, a console that is not there.
- Traps: `read()` returns `int`; `System.console()` can be `null`; closing the outer one closes the inner one; `PrintWriter` does not throw `IOException`.
- Alcance: flujos de bytes y flujos de caracteres; cómo se envuelven unos en otros; la consola.
- Modelo: tuberías encajadas: cada envoltorio es una capa.
- Laboratorio: copiar bytes, leer líneas, una consola que no está.
- Trampas: `read()` devuelve `int`; `System.console()` puede ser `null`; cerrar el de afuera cierra el de adentro; `PrintWriter` no tira `IOException`.

**47 · An object turned into bytes / Un objeto hecho bytes**

- Scope: serializing flattens the graph of objects that can be reached; `transient` and `static` do not travel. On reading, another object is born, without running its constructor.
- Model: the graph of objects, its bytes and the new graph that comes back.
- Lab: a round trip, `transient` and `static` fields, a superclass that is not serializable.
- Traps: a field of a type that is not serializable; the value of a `transient` on the way back; the constructor that does not run and the one that does; `==` between the original and the one read.
- Alcance: serializar aplana el grafo de objetos alcanzable; `transient` y `static` no viajan. Al leer nace otro objeto, sin correr su constructor.
- Modelo: el grafo de objetos, sus bytes y el grafo nuevo que vuelve.
- Laboratorio: ida y vuelta, campos `transient` y `static`, una superclase que no es serializable.
- Trampas: un campo de un tipo no serializable; el valor de un `transient` al volver; el constructor que no corre y el que sí; `==` entre el original y el leído.

**48 · Paths and files / Caminos y archivos**

- Scope: a `Path` is a list of names that does not touch the disk; `Files` does touch it. Walking a tree returns a lazy stream that has to be closed.
- Model: the path as a row of segments that is resolved, normalized or made relative; a small tree of files.
- Lab: operations of `Path`, copying and moving, walking a tree.
- Traps: `resolve` with an absolute path; `relativize` between absolute and relative; `normalize` does not look at the disk; the result nobody stored; deleting a directory with content; `walk` versus `list`.
- Alcance: un `Path` es una lista de nombres que no toca el disco; `Files` sí lo toca. Recorrer un árbol devuelve un stream perezoso que hay que cerrar.
- Modelo: el camino como fila de segmentos que se resuelve, se normaliza o se hace relativo; un árbol de archivos chico.
- Laboratorio: operaciones de `Path`, copiar y mover, recorrer un árbol.
- Trampas: `resolve` con un camino absoluto; `relativize` entre absoluto y relativo; `normalize` no mira el disco; el resultado que nadie guardó; borrar un directorio con contenido; `walk` frente a `list`.

**49 · Modules: who sees whom / Módulos: quién ve a quién**

- Scope: `module-info.java`: what a module requires, what it exports and what it opens to reflection. Readability and accessibility.
- Model: the module graph, with its `requires` arrows and its packages exported, open or closed.
- Lab: two modules, `requires transitive`, reflection with `opens`.
- Traps: public but not exported; packages are exported, not classes or modules; who reads whom with `transitive`; `opens` versus `exports`; dependencies in a cycle.
- Alcance: `module-info.java`: qué necesita un módulo, qué exporta y qué abre a la reflexión. Legibilidad y accesibilidad.
- Modelo: el grafo de módulos, con sus flechas de `requires` y sus paquetes exportados, abiertos o cerrados.
- Laboratorio: dos módulos, `requires transitive`, reflexión con `opens`.
- Trampas: público pero no exportado; se exportan paquetes, no clases ni módulos; quién lee a quién con `transitive`; `opens` frente a `exports`; dependencias en ciclo.

**50 · Services between modules / Servicios entre módulos**

- Scope: service interface, provider and consumer: `provides`, `uses` and `ServiceLoader`.
- Model: three modules and the loader that joins `uses` with `provides`.
- Lab: a service with two providers.
- Traps: `uses` in the wrong module; exporting the package of the provider; a provider that cannot be created.
- Alcance: interfaz de servicio, proveedor y consumidor: `provides`, `uses` y `ServiceLoader`.
- Modelo: tres módulos y el cargador que une `uses` con `provides`.
- Laboratorio: un servicio con dos proveedores.
- Trampas: `uses` en el módulo equivocado; exportar el paquete del proveedor; un proveedor que no se puede crear.

**51 · Compile, package and migrate / Compilar, empaquetar y migrar**

- Scope: `javac`, `java`, `jar`, `jdeps` and `jlink` with the options of the exam. Named, automatic and unnamed modules; migrating from the bottom up and from the top down.
- Model: from the tree of sources to the JAR and to the runtime image, with each command as an arrow.
- Lab: compiling and running a module, building a modular JAR, an image with `jlink`, the name of an automatic module.
- Traps: `-p` versus `-cp`; `-m` with no main class; the automatic name that comes from the file; what the code of the class path can read and what it cannot.
- Alcance: `javac`, `java`, `jar`, `jdeps` y `jlink` con las opciones del examen. Módulos con nombre, automáticos y sin nombre; migrar de abajo hacia arriba y de arriba hacia abajo.
- Modelo: del árbol de fuentes al JAR y a la imagen de ejecución, con cada comando como una flecha.
- Laboratorio: compilar y correr un módulo, armar un JAR modular, una imagen con `jlink`, el nombre de un módulo automático.
- Trampas: `-p` frente a `-cp`; `-m` sin clase principal; el nombre automático que sale del archivo; qué puede leer el código del classpath y qué no.

**52 · One program, several languages / Un programa, varios idiomas**

- Scope: `Locale`; how a `ResourceBundle` is searched for; formatting and parsing messages, numbers, currency, percentages, dates and times.
- Model: the ladder of bundles: the key is searched from the most specific one to the general one.
- Lab: the search for bundles, formats, parsing a number.
- Traps: the search order with the default locale in the middle; the key that comes from the parent; `parse` that stops at the first invalid character; the percentage multiplies by 100; a time pattern on a date.
- Alcance: `Locale`; cómo se busca un `ResourceBundle`; dar formato y leer mensajes, números, moneda, porcentajes, fechas y horas.
- Modelo: la escalera de bundles: la clave se busca del más específico al general.
- Laboratorio: búsqueda de bundles, formatos, lectura de un número.
- Trampas: el orden de búsqueda con el locale por defecto en el medio; la clave que viene del padre; `parse` que se detiene en el primer carácter inválido; el porcentaje multiplica por 100; un patrón de hora sobre una fecha.

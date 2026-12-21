/* The bilingual curriculum: the plan of every lesson of the course, and the text, scenes, lab
   steps and checkpoint of the lessons that are written. This file is the content source; lesson
   pages and notes are generated from it by scripts/build.mjs and verified by scripts/check.mjs.
   It owns the version of the course, the version of the lab kit and the JDK they pin.
   B(en, es) pairs the two languages; the helpers below give each lesson the same shape. The lesson
   number is its place in the plan, and lesson N uses lab N (labs/lessons/NN) and the programs of
   models/NN. */
window.JAVA_COURSE = (() => {
  const B = (en, es) => ({ en, es });
  const units = [
    B('Start here', 'Antes de empezar'),
    B('Memory', 'La memoria'),
    B('Values and flow', 'Valores y flujo'),
    B('Classes and objects', 'Clases y objetos'),
    B('Inheritance and types', 'Herencia y tipos'),
    B('Exceptions and lambdas', 'Excepciones y lambdas'),
    B('Collections and streams', 'Colecciones y streams'),
    B('Threads', 'Hilos'),
    B('From the program to the world', 'Del programa al mundo'),
  ];
  // The plan: every lesson, with the objectives of the exam it covers (assets/exam.js holds their
  // text) and the questions of the bank planned for it.
  const L = (id, unit, slug, en, es, introEn, introEs, objectives, bank) => ({ id, unit, slug, title: B(en, es), intro: B(introEn, introEs), objectives, bank });
  const plan = [
    L(0, 0, 'before-you-start', 'Before you start', 'Antes de empezar', 'How to read the drawing, and the three ways a fragment can end.', 'Cómo se lee el dibujo y los tres finales de un fragmento.', [], 0),
    L(1, 1, 'primitive-and-object', 'A primitive and an object', 'Una primitiva y un objeto', 'What a variable holds: a value, or the arrow to an object.', 'Qué guarda una variable: un valor, o la flecha hacia un objeto.', ['1.1', '3.1', '3.2'], 6),
    L(2, 1, 'two-arrows', 'Two arrows, one object', 'Dos flechas, un objeto', 'Assigning a reference copies the arrow, and == compares what the boxes hold.', 'Asignar una referencia copia la flecha, y == compara lo que hay en las cajas.', ['3.1', '3.5'], 8),
    L(3, 1, 'method-call', 'What travels in a call', 'Lo que viaja en una llamada', 'Every call opens a frame, and its parameters get a copy of what the boxes hold.', 'Cada llamada abre un marco, y sus parámetros reciben una copia de lo que hay en las cajas.', ['3.1', '3.2', '3.4'], 8),
    L(4, 1, 'string', 'A String does not change', 'Un String no cambia', 'Its methods return another object, and literals share one.', 'Sus métodos devuelven otro objeto, y los literales comparten uno.', ['1.2'], 8),
    L(5, 1, 'wrappers', 'Boxes for primitives', 'Cajas para primitivas', 'A wrapper is an object: boxing, unboxing and the values that are reused.', 'Un envoltorio es un objeto: boxing, unboxing y los valores que se reusan.', ['1.1'], 8),
    L(6, 1, 'arrays', 'An array is an object', 'Un arreglo es un objeto', 'A row of boxes on the heap, with its length and its default values.', 'Una fila de cajas en el montón, con su largo y sus valores por defecto.', ['5.1'], 8),
    L(7, 1, 'no-arrows', 'No arrows left', 'Sin flechas', 'null, and the objects that nothing can reach any more.', 'null, y los objetos a los que ya no se llega.', ['3.1', '3.4'], 8),
    L(8, 2, 'numeric-types', 'Types that widen', 'Tipos que se ensanchan', 'Eight types, their literals, promotion, casts and what var infers.', 'Ocho tipos, sus literales, la promoción, el cast y lo que infiere var.', ['1.1', '3.4'], 10),
    L(9, 2, 'expressions', 'The order of an expression', 'El orden de una expresión', 'Precedence, operands from left to right, increments, short circuits and Math.', 'Precedencia, operandos de izquierda a derecha, incrementos, cortocircuito y Math.', ['1.1'], 10),
    L(10, 2, 'text', 'Building text', 'Armar texto', 'The String API, a StringBuilder that does change, and text blocks.', 'La API de String, un StringBuilder que sí cambia y los bloques de texto.', ['1.2'], 10),
    L(11, 2, 'dates', 'Dates that do not change', 'Fechas que no cambian', 'Local dates and times, periods and durations: every change is a new object.', 'Fechas y horas locales, períodos y duraciones: cada cambio es un objeto nuevo.', ['1.3'], 8),
    L(12, 2, 'zones', 'An instant and a zone', 'Un instante y una zona', 'Instants, time zones, and the hours that daylight saving skips or repeats.', 'Instantes, zonas horarias y las horas que el horario de verano saltea o repite.', ['1.3'], 6),
    L(13, 2, 'deciding', 'Deciding', 'Decidir', 'if and else, and switch as a statement and as an expression.', 'if y else, y switch como sentencia y como expresión.', ['2.1'], 10),
    L(14, 2, 'repeating', 'Repeating', 'Repetir', 'Loops, break, continue, labels and code that cannot be reached.', 'Bucles, break, continue, etiquetas y código inalcanzable.', ['2.1'], 8),
    L(15, 3, 'object-creation', 'How an object is born', 'Cómo nace un objeto', 'new, step by step: defaults, initializers, then the constructor.', 'new, paso a paso: valores por defecto, inicializadores y después el constructor.', ['3.1', '3.2'], 10),
    L(16, 3, 'static', 'What belongs to the class', 'Lo que es de la clase', 'One box per class, initialized once, and methods with no this.', 'Una caja por clase, que se inicializa una vez, y métodos sin this.', ['3.2'], 8),
    L(17, 3, 'overloading', 'Overloading: the compiler chooses', 'Sobrecarga: elige el compilador', 'Exact match, widening, boxing and, last of all, varargs.', 'Coincidencia exacta, ensanchamiento, boxing y, al final, varargs.', ['3.3'], 10),
    L(18, 3, 'scope-access-immutability', 'Scope, access and immutability', 'Alcance, acceso e inmutabilidad', 'Where a name is visible, who may use a member, and what keeps an object unchanged.', 'Dónde se ve un nombre, quién puede usar un miembro y qué hace que un objeto no cambie.', ['3.4'], 8),
    L(19, 3, 'records', 'Records', 'Records', 'Components, a canonical constructor and the methods the compiler writes.', 'Componentes, un constructor canónico y los métodos que escribe el compilador.', ['3.2', '3.5'], 8),
    L(20, 3, 'enums', 'Enums', 'Enums', 'Each constant is one object, with fields, constructors and methods.', 'Cada constante es un objeto único, con campos, constructores y métodos.', ['3.7'], 8),
    L(21, 3, 'nested-classes', 'Classes inside classes', 'Clases adentro de clases', 'Static nested, inner, local and anonymous, and the hidden arrow to the outer object.', 'Anidada estática, interna, local y anónima, y la flecha oculta al objeto exterior.', ['3.1'], 8),
    L(22, 4, 'inheritance', 'An object in layers', 'Un objeto por capas', 'An object carries the fields of its whole chain, built from the top down.', 'Un objeto lleva los campos de toda su cadena, que se construye de arriba hacia abajo.', ['3.5', '3.2'], 10),
    L(23, 4, 'reference-and-object-type', 'Reference type, object type', 'Tipo de la referencia, tipo del objeto', 'The compiler looks at the variable; the running program looks at the object.', 'El compilador mira la variable; el programa que corre mira el objeto.', ['3.5', 'E2'], 10),
    L(24, 4, 'object-methods', 'The methods of Object', 'Los métodos de Object', 'equals, hashCode and toString: who calls them and what they promise.', 'equals, hashCode y toString: quién los llama y qué prometen.', ['3.5'], 6),
    L(25, 4, 'abstract-and-interfaces', 'Abstract classes and interfaces', 'Abstractas e interfaces', 'What each level provides or leaves pending, and what makes an interface functional.', 'Qué aporta o deja pendiente cada nivel, y qué hace funcional a una interfaz.', ['3.5', '3.6', 'E2'], 10),
    L(26, 4, 'sealed', 'Closed hierarchies', 'Jerarquías cerradas', 'sealed and permits: the compiler knows every subtype.', 'sealed y permits: el compilador conoce todos los subtipos.', ['3.5'], 6),
    L(27, 4, 'casts-and-patterns', 'Casts, instanceof and patterns', 'Cast, instanceof y patrones', 'A cast changes the label of the arrow, never the object.', 'Un cast cambia la etiqueta de la flecha, nunca el objeto.', ['3.5', '2.1'], 10),
    L(28, 4, 'generics', 'Generics: what the compiler sees', 'Genéricos: lo que ve el compilador', 'A type parameter exists while compiling and is gone while running.', 'Un parámetro de tipo existe al compilar y no al correr.', ['E3', 'E2', '5.1'], 10),
    L(29, 5, 'exceptions', 'An exception unwinds the stack', 'Una excepción desarma la pila', 'An object that leaves frame after frame until a catch takes it.', 'Un objeto que sale marco por marco hasta que un catch lo toma.', ['4.1'], 8),
    L(30, 5, 'try-catch-finally', 'try, catch and finally', 'try, catch y finally', 'The order of the catch blocks, multi-catch, and a finally that always runs.', 'El orden de los catch, el multi-catch y un finally que corre siempre.', ['4.1'], 10),
    L(31, 5, 'try-with-resources', 'Resources that close themselves', 'Recursos que se cierran solos', 'Closed in reverse order, before catch and finally, with their suppressed exceptions.', 'Se cierran en orden inverso, antes del catch y del finally, con sus excepciones suprimidas.', ['4.1'], 8),
    L(32, 5, 'logging', 'Leaving a record', 'Dejar registro', 'A logger, its levels as a threshold, and handlers that decide where a message goes.', 'Un logger, sus niveles como umbral y manejadores que deciden adónde va un mensaje.', ['E1'], 4),
    L(33, 5, 'lambdas', 'A lambda is an object', 'Una lambda es un objeto', 'It implements a functional interface, captures values and runs when it is called.', 'Implementa una interfaz funcional, captura valores y corre cuando la llaman.', ['6.1', '3.6'], 8),
    L(34, 5, 'functional-interfaces', 'The shapes of a function', 'Las formas de una función', 'The families of java.util.function, how they compose, and method references.', 'Las familias de java.util.function, cómo se componen y las referencias a métodos.', ['6.1'], 8),
    L(35, 6, 'lists', 'Lists', 'Listas', 'An array that grows, lists that cannot change and lists that are a view.', 'Un arreglo que crece, listas que no cambian y listas que son una vista.', ['5.1'], 10),
    L(36, 6, 'sets-and-maps', 'Sets and maps', 'Conjuntos y mapas', 'hashCode picks the bucket and equals decides whether it was there.', 'hashCode elige la cubeta y equals decide si ya estaba.', ['5.1'], 10),
    L(37, 6, 'deques-and-order', 'Queues, stacks and order', 'Colas, pilas y orden', 'A deque with two ends, sequenced collections, Comparable and Comparator.', 'Un deque con dos extremos, las colecciones secuenciadas, Comparable y Comparator.', ['5.1'], 8),
    L(38, 6, 'lazy-pipeline', 'A lazy pipeline', 'Una cadena perezosa', 'Nothing runs until the terminal operation, and each element goes all the way through.', 'Nada corre hasta la operación terminal, y cada elemento recorre toda la cadena.', ['6.1'], 8),
    L(39, 6, 'stream-operations', 'Filter, transform and sort', 'Filtrar, transformar y ordenar', 'The common operations, primitive streams and Optional.', 'Las operaciones comunes, los streams de primitivas y Optional.', ['6.1', '6.2'], 10),
    L(40, 6, 'reduce-and-group', 'Reduce and group', 'Reducir y agrupar', 'reduce in its three forms, and collectors inside collectors.', 'reduce en sus tres formas, y colectores adentro de colectores.', ['6.2'], 10),
    L(41, 7, 'threads', 'Every thread, its own stack', 'Cada hilo, su pila', 'start creates a stack; run is an ordinary call.', 'start crea una pila; run es una llamada común.', ['8.1'], 8),
    L(42, 7, 'virtual-threads', 'Virtual threads', 'Hilos virtuales', 'Many small stacks that take turns on a few carrier threads.', 'Muchas pilas chicas que se turnan sobre pocos hilos portadores.', ['8.1'], 6),
    L(43, 7, 'thread-safety', 'Two threads, one object', 'Dos hilos, un objeto', 'Two stacks that touch the same box, and what keeps them in order.', 'Dos pilas que tocan la misma caja, y lo que las mantiene en orden.', ['8.2'], 8),
    L(44, 7, 'executors', 'Tasks and executors', 'Tareas y ejecutores', 'A queue of tasks, the threads that take them and the futures that fill.', 'Una cola de tareas, los hilos que las toman y los Future que se llenan.', ['8.1'], 8),
    L(45, 7, 'concurrent-collections', 'Collections and streams with several threads', 'Colecciones y streams con varios hilos', 'Concurrent collections, and a parallel stream that splits its source.', 'Las colecciones concurrentes, y un stream paralelo que parte su fuente.', ['8.3', '6.2'], 6),
    L(46, 8, 'io-streams', 'Bytes and characters', 'Bytes y caracteres', 'Byte streams, character streams, how they wrap each other, and the console.', 'Flujos de bytes, flujos de caracteres, cómo se envuelven y la consola.', ['9.1'], 8),
    L(47, 8, 'serialization', 'An object turned into bytes', 'Un objeto hecho bytes', 'The reachable graph travels; what comes back is another object.', 'Viaja el grafo alcanzable; lo que vuelve es otro objeto.', ['9.2'], 6),
    L(48, 8, 'paths-and-files', 'Paths and files', 'Caminos y archivos', 'A Path is a list of names; Files is what touches the disk.', 'Un Path es una lista de nombres; Files es lo que toca el disco.', ['9.3'], 8),
    L(49, 8, 'modules', 'Modules: who sees whom', 'Módulos: quién ve a quién', 'What a module requires, exports and opens.', 'Qué necesita, qué exporta y qué abre un módulo.', ['7.1'], 8),
    L(50, 8, 'services', 'Services between modules', 'Servicios entre módulos', 'A service interface, its providers and its consumers.', 'Una interfaz de servicio, sus proveedores y sus consumidores.', ['7.1'], 6),
    L(51, 8, 'build-and-migrate', 'Compile, package and migrate', 'Compilar, empaquetar y migrar', 'javac, java, jar, jdeps and jlink, and the way from the class path to modules.', 'javac, java, jar, jdeps y jlink, y el camino del classpath a los módulos.', ['7.2'], 8),
    L(52, 8, 'localization', 'One program, several languages', 'Un programa, varios idiomas', 'Locales, resource bundles, and formats for messages, numbers and dates.', 'Locales, bundles de recursos y formatos para mensajes, números y fechas.', ['10.1'], 8),
  ];
  // A written lesson takes its number, unit, title, intro and objectives from the plan. Lessons
  // are written in the order of the plan, so the written ones are always its first ones.
  const lessons = [];
  const add = (slug, visual, frames, experiment, quiz, lab, source) => {
    const planned = plan[lessons.length];
    if (planned.slug !== slug) throw new Error(`lesson ${slug} is out of order: the plan expects ${planned.slug}`);
    lessons.push({ ...planned, visual, frames, experiment, quiz, lab, source });
  };
  // A scene tells one part of the story of the lesson. Its text is a list of beats, M(en, es, what
  // it shows): each beat shows one step of the recording of the scene (after, calling, start, end)
  // and names what to point at by its path (mark, at); assets/memory.js reads them.
  const M = (en, es, moves = {}) => ({ en, es, ...moves });
  const F = (title, text, rule) => ({ title, text: B(text.map((b) => b.en).join(' '), text.map((b) => b.es).join(' ')), rule, beats: text });
  // A checkpoint question. why: for each option, why it is wrong (B) or null for the right one.
  // fragment: the code the question shows (fragments/...), whose record decides the right option.
  const Q = (question, options, correct, explanation, why, fragment) => ({ question, options, correct, explanation, why, fragment });
  // An option that states a result, so that scripts/check.mjs can compare it with the record.
  const R = (en, es, is) => ({ en, es, is });
  const prints = (text) => R(text, text, { kind: 'prints', out: text + '\n' });
  const noCompile = R('It does not compile', 'No compila', { kind: 'compile-error' });
  const ASK = B('What is the result?', '¿Cuál es el resultado?');
  // A lab step: what to do, the command, and what to observe after it in the terminal.
  const T = (en, es) => ({ where: 'terminal', en, es });
  const S = (title, text, command, ...observe) => ({ title, text, command, observe: observe.map((o) => (o.where ? o : T(o.en, o.es))) });
  // Every lab is typed in the terminal of the kit: its first step opens it, its last one leaves it.
  const OPEN = S(
    B('Open the terminal of the kit', 'Abrí la terminal del kit'),
    B('In a terminal, enter the extracted labs folder and run this. It opens a terminal inside the container of the kit, where java and javac are the ones of the pinned JDK. The rest of the lab is typed there.', 'En una terminal, entrá a la carpeta labs descomprimida y ejecutá esto. Abre una terminal adentro del contenedor del kit, donde java y javac son los del JDK fijado. El resto del laboratorio se escribe ahí.'),
    'docker compose run --rm jdk',
    B('A prompt that ends in /lab#. You are inside the container: your machine needs no JDK. Do lesson 00 first if the kit is not built yet.', 'Un prompt que termina en /lab#. Estás adentro del contenedor: tu máquina no necesita un JDK. Hacé primero la lección 00 si todavía no construiste el kit.'),
  );
  const check = (n, programs) =>
    S(
      B('Check the lesson against the record', 'Comprobá la lección contra el registro'),
      B('lab check runs every program of the lesson again and compares what each one does with what the kit recorded on the pinned JDK.', 'lab check vuelve a correr cada programa de la lección y compara lo que hace cada uno con lo que el kit registró sobre el JDK fijado.'),
      'lab check ' + n,
      B(`One PASS line per program, and ${programs} of ${programs} passed.`, `Una línea PASS por programa, y ${programs} of ${programs} passed.`),
    );
  const LEAVE = S(
    B('Leave the terminal of the kit', 'Salí de la terminal del kit'),
    B('The container goes away with everything a command wrote outside lessons. The programs stay in your labs folder.', 'El contenedor se va con todo lo que algún comando haya escrito fuera de lessons. Los programas quedan en tu carpeta labs.'),
    'exit',
    B('Your own prompt again.', 'Tu propio prompt otra vez.'),
  );

  // 00 Before you start
  add(
    'before-you-start',
    'the-drawing',
    [
      F(
        B('Four parts, one drawing', 'Cuatro partes, un dibujo'),
        [
          M('On the left, the code. main is about to run its first line: the grey lines have not run yet.', 'A la izquierda, el código. main está por ejecutar su primera línea: las líneas grises todavía no corrieron.', { start: true, mark: ['code'] }),
          M('A step shows memory right after one line. Line 3 has just run: main has a frame on the stack, and its variable version is a box that holds 21. Orange marks what the step changed.', 'Un paso muestra la memoria justo después de una línea. La línea 3 acaba de ejecutarse: main tiene un marco en la pila, y su variable version es una caja que guarda 21. El naranja marca lo que cambió el paso.', { after: 3, mark: ['version', 'stack'] }),
          M('On the right, the heap, where objects live. "Java" is an object: the variable name holds an arrow to it, not the text.', 'A la derecha, el montón, donde viven los objetos. "Java" es un objeto: la variable name guarda una flecha hacia él, no el texto.', { after: 4, mark: ['name', 'name->'] }),
          M('Below, the console. Lines 5 and 6 printed, and the program ran to its end: that is the first way a program can end.', 'Abajo, la consola. Las líneas 5 y 6 imprimieron, y el programa corrió hasta el final: es la primera forma en que puede terminar un programa.', { after: 6, mark: ['out'] }),
        ],
        B('Every model of the course is this drawing: the code, the stack, the heap and the console. It plays a recording of that code on the JDK of the course.', 'Todo modelo del curso es este dibujo: el código, la pila, el montón y la consola. Reproduce una grabación de ese código en el JDK del curso.'),
      ),
      F(
        B('It runs, and an exception cuts it', 'Corre, y una excepción lo corta'),
        [
          M('name holds null: a box with no arrow. The variable exists, and it points at no object.', 'name guarda null: una caja sin flecha. La variable existe, y no apunta a ningún objeto.', { after: 3, mark: ['name'] }),
          M('Line 4 runs and prints. So far the program is fine.', 'La línea 4 corre e imprime. Hasta acá el programa anda bien.', { after: 4, mark: ['out'] }),
          M('Line 5 asks the object for its length, and there is no object. The program throws an exception and stops on this line: the console says which one and why.', 'La línea 5 le pide su largo al objeto, y no hay objeto. El programa tira una excepción y se detiene en esta línea: la consola dice cuál y por qué.', { end: true, mark: ['line', 'out'] }),
        ],
        B('Second ending: it compiles, it runs, and an exception cuts it. What it printed before stays printed.', 'Segundo final: compila, corre, y una excepción lo corta. Lo que imprimió antes queda impreso.'),
      ),
      F(
        B('The compiler stops it', 'El compilador lo frena'),
        [
          M('Line 4 reads total, and no line gave it a value. The compiler checks that before anything runs.', 'La línea 4 lee total, y ninguna línea le dio un valor. El compilador comprueba eso antes de que algo corra.', { mark: ['line'] }),
          M('So javac stops. It writes no class file: there is no frame, no object and nothing to run.', 'Así que javac se frena. No escribe ningún archivo de clase: no hay marco, ni objeto, ni nada que correr.', { mark: ['stack'] }),
          M('The console shows the message of the compiler, with the file and the line.', 'La consola muestra el mensaje del compilador, con el archivo y la línea.', { mark: ['out'] }),
        ],
        B('Third ending: the compiler stops it, and nothing runs. Before saying what a fragment prints, ask whether it compiles.', 'Tercer final: el compilador lo frena, y nada corre. Antes de decir qué imprime un fragmento, preguntate si compila.'),
      ),
    ],
    B('Move through the steps with the Step buttons, and select any box, object or line to read what it is. Before each step, say what will change.', 'Avanzá por los pasos con los botones Paso, y seleccioná cualquier caja, objeto o línea para leer qué es. Antes de cada paso, decí qué va a cambiar.'),
    [
      Q(
        B('In the first scene, where is the text "Java" that the variable name refers to?', 'En la primera escena, ¿dónde está el texto "Java" al que se refiere la variable name?'),
        [B('In the box of name, on the stack, next to its type', 'En la caja de name, en la pila, al lado de su tipo'), B('On the heap, as an object that name points at', 'En el montón, como un objeto al que name apunta'), B('In the console, where it waits to be printed', 'En la consola, donde espera a ser impreso')],
        1,
        B('A String is an object, and objects live on the heap. The variable name is on the stack and holds only the arrow.', 'Un String es un objeto, y los objetos viven en el montón. La variable name está en la pila y guarda solo la flecha.'),
        [B('The box of name holds an arrow. The text is an object, and no object lives in the box of a variable.', 'La caja de name guarda una flecha. El texto es un objeto, y ningún objeto vive en la caja de una variable.'), null, B('The console shows what was already printed. It stores nothing the program can use.', 'La consola muestra lo que ya se imprimió. No guarda nada que el programa pueda usar.')],
      ),
      Q(
        B('A line of a method reads a local variable that no line assigned. Which ending does the program have?', 'Una línea de un método lee una variable local que ninguna línea asignó. ¿Qué final tiene el programa?'),
        [B('The compiler stops it, and nothing runs', 'El compilador lo frena, y nada corre'), B('It runs, and throws an exception on that line', 'Corre, y tira una excepción en esa línea'), B('It runs, and prints 0 for that variable', 'Corre, e imprime 0 para esa variable')],
        0,
        B('The compiler checks that a local variable is assigned before it is read. If it is not, javac writes no class file and nothing runs.', 'El compilador comprueba que una variable local esté asignada antes de leerse. Si no lo está, javac no escribe ningún archivo de clase y nada corre.'),
        [null, B('An exception needs a program that runs. This one never gets to run: the compiler rejects it first.', 'Una excepción necesita un programa que corra. Este nunca llega a correr: el compilador lo rechaza antes.'), B('A local variable gets no default value, so there is no 0 to print.', 'Una variable local no recibe valor por defecto, así que no hay ningún 0 que imprimir.')],
      ),
      Q(
        ASK,
        [noCompile, R('It throws NullPointerException and prints nothing', 'Tira NullPointerException y no imprime nada', { kind: 'throws', out: '' }), R('It prints a, and then throws NullPointerException', 'Imprime a, y después tira NullPointerException', { kind: 'throws', exception: 'java.lang.NullPointerException', out: 'a\n' }), R('It prints a and then b', 'Imprime a y después b', { kind: 'prints', out: 'a\nb\n' })],
        2,
        B('The program compiles and runs line by line: it prints a, and the next line asks null for its length. The exception cuts the program there, so b is never printed.', 'El programa compila y corre línea por línea: imprime a, y la línea siguiente le pide su largo a null. La excepción corta el programa ahí, así que b nunca se imprime.'),
        [B('Calling a method on a variable that holds null is valid code: the compiler cannot know what the variable will hold.', 'Llamar a un método sobre una variable que guarda null es código válido: el compilador no puede saber qué va a guardar la variable.'), B('The lines run in order. The first println has already run when the exception is thrown.', 'Las líneas corren en orden. El primer println ya corrió cuando se tira la excepción.'), null, B('An exception that nothing catches ends the program on its line. The last println never runs.', 'Una excepción que nada captura termina el programa en su línea. El último println nunca corre.')],
        'control/00/c1',
      ),
    ],
    [
      S(
        B('Check Docker', 'Verificá Docker'),
        B('The labs run in Docker, so that everybody has the same JDK. Start Docker with Linux containers and check that Compose answers.', 'Los laboratorios corren en Docker, para que todos tengan el mismo JDK. Arrancá Docker con contenedores Linux y comprobá que Compose responde.'),
        'docker compose version',
        B('Docker Compose version v2 and its number. If the command is not found, install Docker Desktop, or Docker Engine with the Compose plugin.', 'Docker Compose version v2 y su número. Si no encuentra el comando, instalá Docker Desktop, o Docker Engine con el plugin de Compose.'),
      ),
      S(
        B('Get the lab kit', 'Conseguí el kit'),
        B('Use "Download labs" in the course. Extract the ZIP, open a terminal in the extracted folder and enter labs. That folder has compose.yaml and, under lessons, the programs of every lesson.', 'Usá «Descargar labs» en el curso. Descomprimí el ZIP, abrí una terminal en la carpeta descomprimida y entrá a labs. Esa carpeta tiene compose.yaml y, en lessons, los programas de cada lección.'),
        'cd labs',
        B('Your terminal is in the extracted labs folder, beside compose.yaml.', 'Tu terminal está en la carpeta labs descomprimida, junto a compose.yaml.'),
      ),
      S(
        B('Build the kit', 'Construí el kit'),
        B('The first time, this downloads the image of the JDK of the course and builds the image of the kit on it. Nothing is installed on your machine outside Docker.', 'La primera vez, esto descarga la imagen del JDK del curso y construye sobre ella la imagen del kit. No se instala nada en tu máquina fuera de Docker.'),
        'docker compose build',
        B('The build ends without errors and names the image java-certification-lab. A second run takes a moment: everything is already there.', 'El build termina sin errores y nombra la imagen java-certification-lab. Una segunda corrida tarda un momento: ya está todo.'),
      ),
      S(
        B('Open the terminal of the kit', 'Abrí la terminal del kit'),
        B('This opens a terminal inside the container of the kit. Every lab of the course starts like this, and the rest of its steps are typed there.', 'Esto abre una terminal adentro del contenedor del kit. Todos los laboratorios del curso empiezan así, y el resto de sus pasos se escribe ahí.'),
        'docker compose run --rm jdk',
        B('A prompt that ends in /lab#. You are inside the container.', 'Un prompt que termina en /lab#. Estás adentro del contenedor.'),
      ),
      S(
        B('Meet the JDK', 'Conocé el JDK'),
        B('Ask the JDK of the kit for its version. Every result of the course was recorded with this exact JDK.', 'Pedile su versión al JDK del kit. Todos los resultados del curso se registraron con este JDK exacto.'),
        'java -version',
        B('openjdk version "21.0.13.1" and, in the next line, Temurin: the JDK that the course pins.', 'openjdk version "21.0.13.1" y, en la línea siguiente, Temurin: el JDK que fija el curso.'),
      ),
      S(
        B('Run a program', 'Corré un programa'),
        B('Read the program, say what it will print, and run it. Given a source file, java compiles it in memory and runs it: no class file is written.', 'Leé el programa, decí qué va a imprimir y corrélo. Con un archivo fuente, java lo compila en memoria y lo ejecuta: no escribe ningún archivo de clase.'),
        'cat lessons/00/Hello.java\njava lessons/00/Hello.java',
        B('The source, and then: The kit is ready', 'El fuente, y después: The kit is ready'),
      ),
      check(0, 1),
      LEAVE,
    ],
    'jls-execution',
  );

  // 01 A primitive and an object
  add(
    'primitive-and-object',
    'box-and-arrow',
    [
      F(
        B('A box with a value', 'Una caja con un valor'),
        [
          M('main is about to run. Its frame is on the stack: the place where its local variables will live.', 'main está por correr. Su marco está en la pila: el lugar donde van a vivir sus variables locales.', { start: true, mark: ['stack'] }),
          M('Line 3 declares pages and stores 310 in it. An int is a primitive: the value itself is in the box of the variable.', 'La línea 3 declara pages y le guarda 310. Un int es una primitiva: el valor mismo está en la caja de la variable.', { after: 3, mark: ['pages'] }),
          M('Line 4 copies what the box of pages holds into a new box, copy. Now there are two boxes, each with its own 310.', 'La línea 4 copia lo que hay en la caja de pages a una caja nueva, copy. Ahora hay dos cajas, cada una con su 310.', { after: 4, mark: ['pages', 'copy'] }),
          M('Line 5 changes copy to 500. pages still holds 310: the assignment took a copy of the value, and nothing links the two boxes.', 'La línea 5 cambia copy a 500. pages sigue guardando 310: la asignación se llevó una copia del valor, y nada une las dos cajas.', { after: 5, mark: ['copy', 'pages'] }),
          M('The console confirms it: 310, and then 500.', 'La consola lo confirma: 310, y después 500.', { after: 7, mark: ['out'] }),
        ],
        B('A primitive variable holds its value. Assigning it copies the value, and from there each variable goes its own way.', 'Una variable primitiva guarda su valor. Asignarla copia el valor, y desde ahí cada variable sigue por su lado.'),
      ),
      F(
        B('A box with an arrow', 'Una caja con una flecha'),
        [
          M('pages is a primitive again: 310, right in its box.', 'pages es otra vez una primitiva: 310, ahí mismo en su caja.', { after: 3, mark: ['pages'] }),
          M('new Book() creates an object on the heap: a box with its two fields. The variable book does not hold the object. It holds a reference: the arrow that says where the object is.', 'new Book() crea un objeto en el montón: una caja con sus dos campos. La variable book no guarda el objeto. Guarda una referencia: la flecha que dice dónde está el objeto.', { after: 4, mark: ['book', 'book->'] }),
          M('Line 5 follows the arrow and copies 310 into the field pages. The field is an int: its value is inside the object, on the heap.', 'La línea 5 sigue la flecha y copia el 310 en el campo pages. El campo es int: su valor queda adentro del objeto, en el montón.', { after: 5, mark: ['book.pages'] }),
          M('The field title is a String, and a String is an object: the field holds another arrow, to "Dune".', 'El campo title es un String, y un String es un objeto: el campo guarda otra flecha, hacia "Dune".', { after: 6, mark: ['book.title', 'book.title->'] }),
          M('println follows both arrows, from book to the object and from title to its text, and prints Dune.', 'println sigue las dos flechas, de book al objeto y de title a su texto, e imprime Dune.', { after: 7, mark: ['out'] }),
        ],
        B('A variable of a class type holds an arrow. The object lives on the heap, and its fields are variables inside it: a primitive lives wherever its variable lives.', 'Una variable de un tipo de clase guarda una flecha. El objeto vive en el montón, y sus campos son variables adentro de él: una primitiva vive donde vive su variable.'),
      ),
      F(
        B('What a variable starts with', 'Con qué arranca una variable'),
        [
          M('No line assigned the fields of this Book. A field never starts empty: when the object is created, an int field starts at 0 and a reference field starts at null.', 'Ninguna línea asignó los campos de este Book. Un campo nunca arranca vacío: cuando se crea el objeto, un campo int arranca en 0 y un campo de referencia arranca en null.', { after: 3, mark: ['book.pages', 'book.title'] }),
          M('So reading book.pages is valid, and prints 0.', 'Así que leer book.pages es válido, e imprime 0.', { after: 4, mark: ['book.pages', 'out'] }),
          M('And book.title prints null: the field holds no arrow yet.', 'Y book.title imprime null: el campo todavía no guarda ninguna flecha.', { after: 5, mark: ['book.title', 'out'] }),
        ],
        B('A field always has a value: its default value, until something assigns it. A local variable has none, and the compiler does not let a line read it before it is assigned.', 'Un campo siempre tiene un valor: su valor por defecto, hasta que algo lo asigne. Una variable local no tiene ninguno, y el compilador no deja que una línea la lea antes de asignarla.'),
      ),
    ],
    B('Under the model, choose what line 6 does in the second scene, and where the variable lives in the third. Before each step, say what its box will hold.', 'Debajo del modelo, elegí qué hace la línea 6 en la segunda escena, y dónde vive la variable en la tercera. Antes de cada paso, decí qué va a guardar su caja.'),
    [
      Q(
        B('After Book book = new Book(); what does the variable book hold?', 'Después de Book book = new Book(); ¿qué guarda la variable book?'),
        [B('The Book object itself, with its fields inside the variable', 'El objeto Book mismo, con sus campos adentro de la variable'), B('A copy of the fields of the object, taken when the line ran', 'Una copia de los campos del objeto, tomada al correr la línea'), B('A reference: the arrow to a Book object that is on the heap', 'Una referencia: la flecha hacia un objeto Book que está en el montón')],
        2,
        B('new creates the object on the heap, and the variable keeps the reference to it. Only a primitive lives in the box of its variable.', 'new crea el objeto en el montón, y la variable se queda con la referencia hacia él. Solo una primitiva vive en la caja de su variable.'),
        [B('An object is never inside a variable. It is on the heap, and the variable keeps where it is.', 'Un objeto nunca está adentro de una variable. Está en el montón, y la variable guarda dónde está.'), B('Nothing is copied: there is one object, and reading book.pages goes to it every time.', 'No se copia nada: hay un solo objeto, y leer book.pages va hasta él cada vez.'), null],
      ),
      Q(
        ASK,
        [prints('7 9'), prints('9 9'), prints('7 7'), noCompile],
        0,
        B('b = a copies the 7 into the box of b. Changing b to 9 afterwards changes that box only: a still holds 7.', 'b = a copia el 7 a la caja de b. Cambiar b a 9 después cambia solo esa caja: a sigue guardando 7.'),
        [null, B('That would need a and b to be the same box. They are two boxes: the assignment copied a value, it did not join them.', 'Para eso a y b tendrían que ser la misma caja. Son dos cajas: la asignación copió un valor, no las unió.'), B('Line 5 does run: b = 9 replaces the 7 that b had received.', 'La línea 5 sí corre: b = 9 reemplaza el 7 que b había recibido.'), B('Both variables are assigned before they are read, and an int can be assigned as many times as needed.', 'Las dos variables están asignadas antes de leerse, y un int se puede asignar todas las veces que haga falta.')],
        'control/01/c1',
      ),
      Q(
        ASK,
        [R('It prints 0 null 0', 'Imprime 0 null 0', { kind: 'prints', out: '0 null 0\n' }), noCompile, R('It throws NullPointerException', 'Tira NullPointerException', { kind: 'throws', exception: 'java.lang.NullPointerException' }), R('It prints 0 null and then fails', 'Imprime 0 null y después falla', { kind: 'throws', out: '0 null' })],
        1,
        B('b.pages and b.title are fields: they have their default values, 0 and null. total is a local variable that no line assigned, and the compiler does not let line 10 read it. Nothing runs.', 'b.pages y b.title son campos: tienen sus valores por defecto, 0 y null. total es una variable local que ninguna línea asignó, y el compilador no deja que la línea 10 la lea. Nada corre.'),
        [B('That would be right if total were a field. A local variable gets no default value.', 'Eso valdría si total fuera un campo. Una variable local no recibe valor por defecto.'), null, B('No line asks null for anything: printing a null reference prints the word null. And the program never gets to run.', 'Ninguna línea le pide nada a null: imprimir una referencia null imprime la palabra null. Y el programa nunca llega a correr.'), B('A program that does not compile prints nothing: there is no class file to run.', 'Un programa que no compila no imprime nada: no hay archivo de clase que correr.')],
        'control/01/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('A value is copied', 'Un valor se copia'),
        B('Read the program and write down what it will print before you run it. Two variables hold an int, and one of them changes afterwards.', 'Leé el programa y anotá qué va a imprimir antes de correrlo. Dos variables guardan un int, y una de ellas cambia después.'),
        'cat lessons/01/Values.java\njava lessons/01/Values.java',
        B('310 500: changing copy did not change pages.', '310 500: cambiar copy no cambió pages.'),
      ),
      S(
        B('An object and its arrow', 'Un objeto y su flecha'),
        B('This one creates a Book, fills its two fields and reads them through the variable.', 'Este crea un Book, llena sus dos campos y los lee a través de la variable.'),
        'cat lessons/01/Arrow.java\njava lessons/01/Arrow.java',
        B('310 Dune: both values were read by following the arrow of book.', '310 Dune: los dos valores se leyeron siguiendo la flecha de book.'),
      ),
      S(
        B('Fields that nobody assigned', 'Campos que nadie asignó'),
        B('Here the program creates a Book and prints its fields at once. Say what each one holds before you run it.', 'Acá el programa crea un Book e imprime sus campos enseguida. Decí qué guarda cada uno antes de correrlo.'),
        'cat lessons/01/Defaults.java\njava lessons/01/Defaults.java',
        B('0 null: the default values of an int field and of a reference field.', '0 null: los valores por defecto de un campo int y de un campo de referencia.'),
      ),
      S(
        B('A local that nobody assigned', 'Una local que nadie asignó'),
        B('The same idea with a local variable. This time compile it with javac, to see what the compiler says and what it writes.', 'La misma idea con una variable local. Esta vez compilalo con javac, para ver qué dice el compilador y qué escribe.'),
        'cat lessons/01/Local.java\njavac -d /tmp/out lessons/01/Local.java\nls /tmp/out',
        B('lessons/01/Local.java:4: error: variable total might not have been initialized, and 1 error. Then ls finds nothing to list: javac wrote no class file.', 'lessons/01/Local.java:4: error: variable total might not have been initialized, y 1 error. Después ls no encuentra nada que listar: javac no escribió ningún archivo de clase.'),
      ),
      check(1, 4),
      LEAVE,
    ],
    'jls-variables',
  );

  // 02 Two arrows, one object
  add(
    'two-arrows',
    'two-names',
    [
      F(
        B('The assignment copies the arrow', 'La asignación copia la flecha'),
        [
          M('a holds an arrow to a new Book.', 'a guarda una flecha hacia un Book nuevo.', { after: 3, mark: ['a', 'a->'] }),
          M('Line 4 follows the arrow and stores 310 in the object.', 'La línea 4 sigue la flecha y guarda 310 en el objeto.', { after: 4, mark: ['a.pages'] }),
          M('Line 5 copies what the box of a holds into b. What a holds is an arrow, so now two arrows reach the same object. No object was copied: there is still one Book.', 'La línea 5 copia lo que hay en la caja de a a la caja de b. Lo que a guarda es una flecha, así que ahora dos flechas llegan al mismo objeto. No se copió ningún objeto: sigue habiendo un solo Book.', { after: 5, mark: ['a', 'b'] }),
          M('Line 6 goes through b and changes pages to 500. It is the only Book there is, so a sees the change too.', 'La línea 6 entra por b y cambia pages a 500. Es el único Book que hay, así que a también ve el cambio.', { after: 6, mark: ['a.pages', 'b'] }),
          M('Reading a.pages prints 500.', 'Leer a.pages imprime 500.', { after: 7, mark: ['out'] }),
        ],
        B('Assigning a reference copies the arrow, never the object. Two variables with the same arrow are two names for one object.', 'Asignar una referencia copia la flecha, nunca el objeto. Dos variables con la misma flecha son dos nombres para un mismo objeto.'),
      ),
      F(
        B('== compares what the boxes hold', '== compara lo que hay en las cajas'),
        [
          M('a and b hold the same arrow: one object, two names.', 'a y b guardan la misma flecha: un objeto, dos nombres.', { after: 4, mark: ['a', 'b'] }),
          M('c holds an arrow to another Book. The two objects have the same content: pages is 0 in both.', 'c guarda una flecha hacia otro Book. Los dos objetos tienen el mismo contenido: pages vale 0 en los dos.', { after: 5, mark: ['c', 'c->'] }),
          M('== compares what the two boxes hold. For a and b that is the same arrow: true.', '== compara lo que guardan las dos cajas. Para a y b es la misma flecha: true.', { after: 6, mark: ['out', 'a', 'b'] }),
          M('For a and c the arrows are different, so == gives false. It never looks inside the objects.', 'Para a y c las flechas son distintas, así que == da false. Nunca mira adentro de los objetos.', { after: 7, mark: ['out', 'c'] }),
        ],
        B('Between two references, == asks one thing: is it the same object? Equal content does not make it true.', 'Entre dos referencias, == pregunta una sola cosa: ¿es el mismo objeto? Que el contenido sea igual no lo vuelve true.'),
      ),
      F(
        B('equals compares what the class decides', 'equals compara lo que decide la clase'),
        [
          M('Two Book objects with the same content.', 'Dos objetos Book con el mismo contenido.', { after: 4, mark: ['a->', 'c->'] }),
          M('Book does not define equals, so it uses the one that every class inherits from Object, and that one compares arrows: false, just like ==.', 'Book no define equals, así que usa el que toda clase hereda de Object, y ese compara flechas: false, igual que ==.', { after: 5, mark: ['out'] }),
          M('Two String objects with the same text: new String always creates an object of its own.', 'Dos objetos String con el mismo texto: new String siempre crea un objeto propio.', { after: 7, mark: ['s->', 't->'] }),
          M('== still compares arrows: false.', '== sigue comparando flechas: false.', { after: 8, mark: ['out'] }),
          M('String does define equals, and its equals compares the characters: true.', 'String sí define equals, y su equals compara los caracteres: true.', { after: 9, mark: ['out'] }),
        ],
        B('equals means what the class of the object says. If the class says nothing, it is the equals of Object: the same object, or false.', 'equals significa lo que diga la clase del objeto. Si la clase no dice nada, es el equals de Object: el mismo objeto, o false.'),
      ),
    ],
    B('In the first scene, choose what line 5 does and say, before the last step, what a.pages will print.', 'En la primera escena, elegí qué hace la línea 5 y decí, antes del último paso, qué va a imprimir a.pages.'),
    [
      Q(
        B('The variables a and c point at two different objects with exactly the same content. What does a == c give?', 'Las variables a y c apuntan a dos objetos distintos con exactamente el mismo contenido. ¿Qué da a == c?'),
        [B('false, because == compares the two references, not the objects', 'false, porque == compara las dos referencias, no los objetos'), B('true, because the objects are compared field by field', 'true, porque los objetos se comparan campo por campo'), B('It depends on whether their class defines the method equals', 'Depende de si su clase define el método equals')],
        0,
        B('== compares what the two boxes hold, and they hold different arrows. The content of the objects is never looked at.', '== compara lo que guardan las dos cajas, y guardan flechas distintas. El contenido de los objetos nunca se mira.'),
        [null, B('== never opens the objects. It compares the two arrows, and two different objects have different arrows.', '== nunca abre los objetos. Compara las dos flechas, y dos objetos distintos tienen flechas distintas.'), B('equals is a method and == is an operator. Defining equals does not change what == does.', 'equals es un método y == es un operador. Definir equals no cambia lo que hace ==.')],
      ),
      Q(
        ASK,
        [prints('0 false'), prints('7 false'), prints('7 true'), prints('0 true')],
        1,
        B('y is a copy of the arrow of x, so y.pages = 7 changes the Book that x points at: x.pages is 7. z points at another Book, and equal content does not make == true.', 'y es una copia de la flecha de x, así que y.pages = 7 cambia el Book al que apunta x: x.pages vale 7. z apunta a otro Book, y que el contenido sea igual no vuelve true a ==.'),
        [B('y = x copied the arrow, not the object: y.pages = 7 changed the Book of x.', 'y = x copió la flecha, no el objeto: y.pages = 7 cambió el Book de x.'), null, B('x and z point at two different objects. The same value in pages does not make them the same object.', 'x y z apuntan a dos objetos distintos. Que pages valga lo mismo no los vuelve el mismo objeto.'), B('y = x copied the arrow, so x.pages is 7. And x == z compares two different arrows.', 'y = x copió la flecha, así que x.pages vale 7. Y x == z compara dos flechas distintas.')],
        'control/02/c2',
      ),
      Q(
        ASK,
        [prints('false false 3'), prints('true true 3'), prints('true false 3'), noCompile],
        2,
        B('c holds a copy of the arrow of a: a == c is true. b points at a Book of its own: a == b is false. Three reference variables, and only two objects.', 'c guarda una copia de la flecha de a: a == c es true. b apunta a un Book propio: a == b es false. Tres variables de referencia, y solo dos objetos.'),
        [B('c = a copies the arrow of a. Both variables point at the same Book, so a == c is true.', 'c = a copia la flecha de a. Las dos variables apuntan al mismo Book, así que a == c es true.'), B('a and b come from two different new: they are two objects, with the same content and different arrows.', 'a y b salen de dos new distintos: son dos objetos, con el mismo contenido y flechas distintas.'), null, B('Two references of the same type can be compared with ==, and a boolean can be joined to a String with +.', 'Dos referencias del mismo tipo se pueden comparar con ==, y un boolean se puede unir a un String con +.')],
        'control/02/c1',
      ),
    ],
    [
      OPEN,
      S(
        B('Another name for the same object', 'Otro nombre para el mismo objeto'),
        B('Read the program and write down what it prints before running it. Only one of the two variables is used to change the name.', 'Leé el programa y anotá qué imprime antes de correrlo. Solo una de las dos variables se usa para cambiar el nombre.'),
        'cat lessons/02/Alias.java\njava lessons/02/Alias.java',
        B('Luz: second is another name for the Member of first.', 'Luz: second es otro nombre para el Member de first.'),
      ),
      S(
        B('== and the equals of Object', '== y el equals de Object'),
        B('Three variables and two objects. Say what each of the three lines prints.', 'Tres variables y dos objetos. Decí qué imprime cada una de las tres líneas.'),
        'cat lessons/02/Compare.java\njava lessons/02/Compare.java',
        B('false, true and false: a and b are different objects, c is a copy of the arrow of a, and Member inherits the equals that compares arrows.', 'false, true y false: a y b son objetos distintos, c es una copia de la flecha de a, y Member hereda el equals que compara flechas.'),
      ),
      S(
        B('A class that defines equals', 'Una clase que define equals'),
        B('The same comparison with two String objects that have the same text.', 'La misma comparación con dos objetos String que tienen el mismo texto.'),
        'cat lessons/02/Texts.java\njava lessons/02/Texts.java',
        B('false, and then true: two objects, and an equals that compares their characters.', 'false, y después true: dos objetos, y un equals que compara sus caracteres.'),
      ),
      check(2, 3),
      LEAVE,
    ],
    'jls-equality',
  );

  // 03 What travels in a call
  add(
    'method-call',
    'frames',
    [
      F(
        B('A call opens a frame', 'Una llamada abre un marco'),
        [
          M('pages holds 310, in the frame of main.', 'pages guarda 310, en el marco de main.', { after: 3, mark: ['pages'] }),
          M('Line 4 calls grow. The call opens a new frame on the stack, and the parameter n is a local variable of that frame: it receives a copy of what the box of pages holds, 310.', 'La línea 4 llama a grow. La llamada abre un marco nuevo en la pila, y el parámetro n es una variable local de ese marco: recibe una copia de lo que hay en la caja de pages, 310.', { calling: 4, mark: ['n', 'pages'] }),
          M('grow changes n to 400. That is its own box: the box of pages, in the other frame, still holds 310.', 'grow cambia n a 400. Esa es su propia caja: la caja de pages, en el otro marco, sigue guardando 310.', { after: 9, mark: ['n', 'pages'] }),
          M('grow ends and its frame goes away, with n in it. Nothing came back.', 'grow termina y su marco se va, con n adentro. No volvió nada.', { after: 10, mark: ['stack', 'pages'] }),
          M('main prints pages: 310.', 'main imprime pages: 310.', { after: 5, mark: ['out'] }),
        ],
        B('Every call opens a frame, and its parameters are local variables of that frame. They receive copies: a method cannot change a variable of its caller.', 'Cada llamada abre un marco, y sus parámetros son variables locales de ese marco. Reciben copias: un método no puede cambiar una variable de quien lo llamó.'),
      ),
      F(
        B('The copy of an arrow reaches the same object', 'La copia de una flecha llega al mismo objeto'),
        [
          M('book points at a Book with 310 pages.', 'book apunta a un Book de 310 páginas.', { after: 4, mark: ['book', 'book.pages'] }),
          M('The call copies what the box of book holds into the parameter b. It holds an arrow, so b points at the same object: two frames, one Book.', 'La llamada copia lo que hay en la caja de book al parámetro b. Hay una flecha, así que b apunta al mismo objeto: dos marcos, un Book.', { calling: 5, mark: ['b', 'book'] }),
          M('grow follows its arrow and changes the object: pages is 400.', 'grow sigue su flecha y cambia el objeto: pages vale 400.', { after: 10, mark: ['b.pages'] }),
          M('The frame of grow goes away. The object does not: it is on the heap, and book still points at it.', 'El marco de grow se va. El objeto no: está en el montón, y book sigue apuntando a él.', { after: 11, mark: ['book.pages', 'stack'] }),
          M('main reads the same object and prints 400.', 'main lee el mismo objeto e imprime 400.', { after: 6, mark: ['out'] }),
        ],
        B('Passing a reference passes a copy of the arrow. The method can change the object that the arrow reaches, and the caller sees that change.', 'Pasar una referencia pasa una copia de la flecha. El método puede cambiar el objeto al que llega la flecha, y quien lo llamó ve ese cambio.'),
      ),
      F(
        B('Reassigning the parameter changes only the copy', 'Reasignar el parámetro cambia solo la copia'),
        [
          M('Again b starts as a copy of the arrow of book.', 'Otra vez b arranca como una copia de la flecha de book.', { calling: 5, mark: ['b', 'book'] }),
          M('Line 10 stores a new arrow in b, to a new Book. Only the box of b changed: book, in the frame of main, still points at the first one.', 'La línea 10 guarda una flecha nueva en b, hacia un Book nuevo. Cambió solo la caja de b: book, en el marco de main, sigue apuntando al primero.', { after: 10, mark: ['b', 'b->', 'book'] }),
          M('Line 11 writes 500 in the new Book.', 'La línea 11 escribe 500 en el Book nuevo.', { after: 11, mark: ['b.pages'] }),
          M('swap ends. Its frame goes away, and with it the only arrow to the new Book: nothing can reach that object any more.', 'swap termina. Su marco se va, y con él la única flecha hacia el Book nuevo: ya nada puede alcanzar ese objeto.', { after: 12, mark: ['heap', 'book'] }),
          M('main prints the pages of its own Book: 310.', 'main imprime las páginas de su propio Book: 310.', { after: 6, mark: ['out'] }),
        ],
        B('Java always passes a copy of what the box holds. A method can change the object it was given; it cannot make the variable of its caller point somewhere else.', 'Java siempre pasa una copia de lo que hay en la caja. Un método puede cambiar el objeto que le dieron; no puede hacer que la variable de quien lo llamó apunte a otro lado.'),
      ),
    ],
    B('Before each call, say what the parameter will hold when its frame opens: a value, or an arrow, and to which object.', 'Antes de cada llamada, decí qué va a guardar el parámetro cuando se abra su marco: un valor, o una flecha, y hacia qué objeto.'),
    [
      Q(
        B('A method receives a Book in a parameter and assigns a new Book to that parameter. What does the variable of the caller point at afterwards?', 'Un método recibe un Book en un parámetro y le asigna un Book nuevo a ese parámetro. ¿A qué apunta después la variable de quien lo llamó?'),
        [B('At the same Book as before the call', 'Al mismo Book que antes de la llamada'), B('At the new Book that the method created', 'Al Book nuevo que creó el método'), B('At nothing: the call leaves it at null', 'A nada: la llamada la deja en null')],
        0,
        B('The parameter is a box of its own, in the frame of the method, that started as a copy of the arrow. Assigning it changes that box and no other.', 'El parámetro es una caja propia, en el marco del método, que arrancó como una copia de la flecha. Asignarlo cambia esa caja y ninguna otra.'),
        [null, B('For that, the method would need the box of the caller. It only received a copy of what that box held.', 'Para eso el método necesitaría la caja de quien lo llamó. Solo recibió una copia de lo que esa caja guardaba.'), B('Nothing in a call writes in the variable that was passed. It still holds what it held.', 'Nada en una llamada escribe en la variable que se pasó. Sigue guardando lo que guardaba.')],
      ),
      Q(
        ASK,
        [prints('5 0'), prints('9 9'), prints('5 9'), prints('9 0')],
        2,
        B('The n of change is a copy of the value 5: assigning 9 to it does not touch the n of main. The b of change is a copy of the arrow: b.pages = 9 changes the only Book there is.', 'El n de change es una copia del valor 5: asignarle 9 no toca el n de main. El b de change es una copia de la flecha: b.pages = 9 cambia el único Book que hay.'),
        [B('The copy of the arrow reaches the same Book: the change to pages is seen from main.', 'La copia de la flecha llega al mismo Book: el cambio de pages se ve desde main.'), B('The parameter n is another box. Assigning it does not change the variable n of main.', 'El parámetro n es otra caja. Asignarlo no cambia la variable n de main.'), null, B('It is the other way round: the int traveled as a copy of its value, and the Book was reached through a copy of its arrow.', 'Es al revés: el int viajó como una copia de su valor, y al Book se llegó por una copia de su flecha.')],
        'control/03/c1',
      ),
      Q(
        ASK,
        [prints('0'), prints('2'), noCompile, prints('1')],
        3,
        B('reset stores a new arrow in its own parameter and writes 2 in that new Book. The Book of main was never touched: its pages is still 1.', 'reset guarda una flecha nueva en su propio parámetro y escribe 2 en ese Book nuevo. El Book de main nunca se tocó: su pages sigue valiendo 1.'),
        [B('The Book of main is not replaced by a new one: the variable b of main still points at the Book with pages 1.', 'El Book de main no se reemplaza por uno nuevo: la variable b de main sigue apuntando al Book con pages 1.'), B('The 2 was written in the Book that reset created, which main cannot reach.', 'El 2 se escribió en el Book que creó reset, al que main no puede llegar.'), B('A parameter is a local variable, and a local variable can be assigned again.', 'Un parámetro es una variable local, y una variable local se puede volver a asignar.'), null],
        'control/03/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('A value travels as a copy', 'Un valor viaja como copia'),
        B('The method has a parameter with the same name as the variable of main. Say what the two println print.', 'El método tiene un parámetro con el mismo nombre que la variable de main. Decí qué imprimen los dos println.'),
        'cat lessons/03/Value.java\njava lessons/03/Value.java',
        B('3, and then 4: lend changed its own stock, and the one of main did not move.', '3, y después 4: lend cambió su propio stock, y el de main no se movió.'),
      ),
      S(
        B('An object changed through the parameter', 'Un objeto cambiado a través del parámetro'),
        B('Now the method receives a Loan and changes one of its fields.', 'Ahora el método recibe un Loan y le cambia un campo.'),
        'cat lessons/03/Change.java\njava lessons/03/Change.java',
        B('21: renew reached the Loan of main through its copy of the arrow.', '21: renew llegó al Loan de main por su copia de la flecha.'),
      ),
      S(
        B('A parameter that is assigned again', 'Un parámetro que se vuelve a asignar'),
        B('This method does not change the Loan it receives: it makes its parameter point at another one.', 'Este método no cambia el Loan que recibe: hace que su parámetro apunte a otro.'),
        'cat lessons/03/Replace.java\njava lessons/03/Replace.java',
        B('7: the Loan of main is the same as before, and the one with 30 days is lost when replace ends.', '7: el Loan de main es el mismo de antes, y el de 30 días se pierde cuando termina replace.'),
      ),
      S(
        B('A result that nobody stores', 'Un resultado que nadie guarda'),
        B('plus returns a value. The first call throws it away; the second one stores it.', 'plus devuelve un valor. La primera llamada lo tira; la segunda lo guarda.'),
        'cat lessons/03/Result.java\njava lessons/03/Result.java',
        B('310, and then 400: a returned value changes nothing until a variable receives it.', '310, y después 400: un valor devuelto no cambia nada hasta que una variable lo recibe.'),
      ),
      check(3, 4),
      LEAVE,
    ],
    'jls-parameters',
  );

  // 04 A String does not change
  add(
    'string',
    'string-pool',
    [
      F(
        B('Its methods return another object', 'Sus métodos devuelven otro objeto'),
        [
          M('title holds an arrow to a String object with the text dune. It was written as a literal, so the object is in the String pool: the next scene is about that.', 'title guarda una flecha hacia un objeto String con el texto dune. Se escribió como literal, así que el objeto está en el pool de Strings: de eso trata la escena siguiente.', { after: 3, mark: ['title', 'title->'] }),
          M('Line 4 calls toUpperCase. The method does not touch that object: it creates another String, DUNE, and answers with an arrow to it. No variable receives the arrow, so nothing reaches the new object.', 'La línea 4 llama a toUpperCase. El método no toca ese objeto: crea otro String, DUNE, y contesta con una flecha hacia él. Ninguna variable recibe la flecha, así que nada llega al objeto nuevo.', { after: 4, mark: ['@2', 'title->'] }),
          M('title still points at the same object, and its text is still dune: that is what line 5 prints.', 'title sigue apuntando al mismo objeto, y su texto sigue siendo dune: eso imprime la línea 5.', { after: 5, mark: ['out', 'title'] }),
          M('Line 6 makes the same call and stores the arrow it gets in big.', 'La línea 6 hace la misma llamada y guarda en big la flecha que recibe.', { after: 6, mark: ['big', 'big->'] }),
          M('Printing big gives DUNE. Two calls, two new objects, and the first String never changed.', 'Imprimir big da DUNE. Dos llamadas, dos objetos nuevos, y el primer String nunca cambió.', { after: 7, mark: ['out'] }),
        ],
        B('A String never changes. A method that seems to change it returns another String: if nothing stores the result, it is lost.', 'Un String nunca cambia. Un método que parece cambiarlo devuelve otro String: si nada guarda el resultado, se pierde.'),
      ),
      F(
        B('Literals share one object', 'Los literales comparten un objeto'),
        [
          M('The literal "Dune" is a String object in the String pool: the part of the heap where the JVM keeps one object for each literal. a points at it.', 'El literal "Dune" es un objeto String en el pool de Strings: la parte del montón donde la JVM guarda un solo objeto por cada literal. a apunta a él.', { after: 3, mark: ['pool', 'a'] }),
          M('Line 4 writes the same literal. No new object: b gets an arrow to the one that is already in the pool.', 'La línea 4 escribe el mismo literal. Ningún objeto nuevo: b recibe una flecha hacia el que ya está en el pool.', { after: 4, mark: ['b', 'a'] }),
          M('new always creates an object. c points at a String of its own, outside the pool, with the same characters.', 'new siempre crea un objeto. c apunta a un String propio, fuera del pool, con los mismos caracteres.', { after: 5, mark: ['c', 'c->'] }),
          M('a == b is true: one object. a == c is false: two objects, though the text is the same.', 'a == b es true: un objeto. a == c es false: dos objetos, aunque el texto sea el mismo.', { after: 7, mark: ['out'] }),
          M('equals compares the characters: true.', 'equals compara los caracteres: true.', { after: 8, mark: ['out'] }),
        ],
        B('A literal is one shared object in the String pool, and so is a text the compiler can work out. A String built while the program runs is a new object.', 'Un literal es un objeto compartido en el pool de Strings, y también lo es un texto que el compilador puede resolver. Un String armado mientras el programa corre es un objeto nuevo.'),
      ),
      F(
        B('+= points the variable at another object', '+= hace que la variable apunte a otro objeto'),
        [
          M('a and b hold the same arrow: one String, Du.', 'a y b guardan la misma flecha: un String, Du.', { after: 4, mark: ['a', 'b'] }),
          M('a += "ne" cannot add to that object: a String does not change. It creates a new String with the joined text and stores its arrow in a.', 'a += "ne" no puede agregarle nada a ese objeto: un String no cambia. Crea un String nuevo con el texto unido y guarda su flecha en a.', { after: 5, mark: ['a', 'a->'] }),
          M('a now points at Dune.', 'a ahora apunta a Dune.', { after: 6, mark: ['out', 'a'] }),
          M('b still points at the first object, and its text is still Du. Nothing that is done through a can change what b sees.', 'b sigue apuntando al primer objeto, y su texto sigue siendo Du. Nada de lo que se haga a través de a puede cambiar lo que ve b.', { after: 7, mark: ['out', 'b'] }),
        ],
        B('s += t is s = s + t: a new object, and a new arrow in s. Every other variable keeps pointing at the old text.', 's += t es s = s + t: un objeto nuevo, y una flecha nueva en s. Cualquier otra variable sigue apuntando al texto viejo.'),
      ),
    ],
    B('In the second scene, change line 5 and say, before the last step, what a == c will print.', 'En la segunda escena, cambiá la línea 5 y decí, antes del último paso, qué va a imprimir a == c.'),
    [
      Q(
        B('title points at a String. What does title.toUpperCase() do to that object?', 'title apunta a un String. ¿Qué le hace title.toUpperCase() a ese objeto?'),
        [B('It replaces its characters with their upper case', 'Le reemplaza los caracteres por sus mayúsculas'), B('Nothing: it returns another String with the upper case text', 'Nada: devuelve otro String con el texto en mayúsculas'), B('It moves it to the String pool', 'Lo pasa al pool de Strings')],
        1,
        B('No method of String changes the object it is called on. The upper case text is in another object, and it is there only for whoever stores the arrow that the call returns.', 'Ningún método de String cambia el objeto sobre el que se lo llama. El texto en mayúsculas está en otro objeto, y está solo para quien guarde la flecha que devuelve la llamada.'),
        [B('A String cannot change after it is created. The method builds another one.', 'Un String no puede cambiar después de creado. El método arma otro.'), null, B('The pool holds the objects of the literals. Calling a method moves nothing.', 'El pool guarda los objetos de los literales. Llamar a un método no mueve nada.')],
      ),
      Q(
        ASK,
        [prints('JAVA!'), prints('java!'), prints('JAVA'), prints('java')],
        3,
        B('Both calls return a new String, and neither result is stored. s still points at the object it pointed at from the start.', 'Las dos llamadas devuelven un String nuevo, y ninguno de los dos resultados se guarda. s sigue apuntando al objeto al que apuntaba desde el principio.'),
        [B('That would need s = s.toUpperCase().concat("!"). Without the assignment, both results are lost.', 'Para eso haría falta s = s.toUpperCase().concat("!"). Sin la asignación, los dos resultados se pierden.'), B('concat does not change the String of s: it returns another one, which nobody stored.', 'concat no cambia el String de s: devuelve otro, que nadie guardó.'), B('toUpperCase does not change the String of s: it returns another one, which nobody stored.', 'toUpperCase no cambia el String de s: devuelve otro, que nadie guardó.'), null],
        'control/04/c1',
      ),
      Q(
        ASK,
        [prints('true true'), prints('false false'), prints('false true'), noCompile],
        2,
        B('b is a variable, so b + "ne" is joined while the program runs: a new String, outside the pool. a == c compares two different objects, and equals compares the same characters.', 'b es una variable, así que b + "ne" se une mientras el programa corre: un String nuevo, fuera del pool. a == c compara dos objetos distintos, y equals compara los mismos caracteres.'),
        [B('That happens with "Du" + "ne", which the compiler works out. With a variable in the expression, the String is created while running.', 'Eso pasa con "Du" + "ne", que el compilador resuelve. Con una variable en la expresión, el String se crea al correr.'), B('The equals of String compares characters, and both texts are Dune.', 'El equals de String compara caracteres, y los dos textos son Dune.'), null, B('A boolean can be joined to a String with +, and the parentheses make a == c be evaluated first.', 'Un boolean se puede unir a un String con +, y los paréntesis hacen que a == c se evalúe primero.')],
        'control/04/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Methods that change nothing', 'Métodos que no cambian nada'),
        B('Two calls whose result nobody stores, and then the same calls with an assignment. Say what each println prints; the brackets show the spaces.', 'Dos llamadas cuyo resultado nadie guarda, y después las mismas llamadas con una asignación. Decí qué imprime cada println; los corchetes muestran los espacios.'),
        'cat lessons/04/Methods.java\njava lessons/04/Methods.java',
        B('[  Dune ] and then [Tune]: the text changes only when the arrow that the calls return is stored in title.', '[  Dune ] y después [Tune]: el texto cambia recién cuando la flecha que devuelven las llamadas se guarda en title.'),
      ),
      S(
        B('== between literals and between results', '== entre literales y entre resultados'),
        B('Four comparisons with the same three letters. Before running, mark which lines compare one object with itself.', 'Cuatro comparaciones con las mismas tres letras. Antes de correr, marcá qué líneas comparan un objeto consigo mismo.'),
        'cat lessons/04/Literals.java\njava lessons/04/Literals.java',
        B('true, true, false and true: the two literals and the constant expression are one object; part + "b" is another, with the same characters.', 'true, true, false y true: los dos literales y la expresión constante son un solo objeto; part + "b" es otro, con los mismos caracteres.'),
      ),
      S(
        B('+= and the other variable', '+= y la otra variable'),
        B('second is assigned before the +=. Say what it prints after it.', 'second se asigna antes del +=. Decí qué imprime después.'),
        'cat lessons/04/Plus.java\njava lessons/04/Plus.java',
        B('Dune Du, and then false: first points at a new String, and second stayed with the old one.', 'Dune Du, y después false: first apunta a un String nuevo, y second se quedó con el viejo.'),
      ),
      check(4, 3),
      LEAVE,
    ],
    'jls-string-literals',
  );

  // 05 Boxes for primitives
  add(
    'wrappers',
    'boxes',
    [
      F(
        B('A wrapper is an object', 'Un envoltorio es un objeto'),
        [
          M('n is an int: the 700 is in its box.', 'n es un int: el 700 está en su caja.', { after: 3, mark: ['n'] }),
          M('boxed is declared Integer, a class: its box holds an arrow, not a number. The compiler turns line 4 into Integer.valueOf(n), a call that answers with an Integer object that has the 700 inside. That is boxing.', 'boxed está declarada Integer, una clase: su caja guarda una flecha, no un número. El compilador convierte la línea 4 en Integer.valueOf(n), una llamada que contesta con un objeto Integer que tiene el 700 adentro. Eso es boxing.', { after: 4, mark: ['boxed', 'boxed->'] }),
          M('Line 5 goes the other way: back is an int, so the compiler writes boxed.intValue() to take the number out of the object. That is unboxing, and back gets its own copy of the 700.', 'La línea 5 va para el otro lado: back es un int, así que el compilador escribe boxed.intValue() para sacar el número del objeto. Eso es unboxing, y back recibe su propia copia del 700.', { after: 5, mark: ['back', 'boxed.value'] }),
          M('boxed + back is an addition of numbers: boxed is unboxed first. 1400.', 'boxed + back es una suma de números: primero se desenvuelve boxed. 1400.', { after: 6, mark: ['out'] }),
        ],
        B('An Integer variable holds an arrow to an object with an int inside. Boxing gets that object from a value and unboxing takes the value out: two method calls that the compiler writes.', 'Una variable Integer guarda una flecha hacia un objeto con un int adentro. El boxing consigue ese objeto a partir de un valor y el unboxing saca el valor: dos llamadas a métodos que escribe el compilador.'),
      ),
      F(
        B('The values that are reused', 'Los valores que se reusan'),
        [
          M('Boxing 127 creates nothing: Integer keeps one object for each value from -128 to 127, and valueOf hands out that one. The drawing shows it in the wrapper cache.', 'Envolver 127 no crea nada: Integer guarda un objeto por cada valor de -128 a 127, y valueOf entrega ese. El dibujo lo muestra en la caché de envoltorios.', { after: 3, mark: ['cache', 'a'] }),
          M('Boxing 127 again gives the same object: a and b hold the same arrow.', 'Envolver 127 otra vez da el mismo objeto: a y b guardan la misma flecha.', { after: 4, mark: ['a', 'b'] }),
          M('128 is outside that range. Here each boxing created an object: c and d point at two different ones.', '128 queda fuera de ese rango. Acá cada boxing creó un objeto: c y d apuntan a dos distintos.', { after: 6, mark: ['c->', 'd->'] }),
          M('== compares arrows, as with any object: true for the shared 127, false for the two 128.', '== compara flechas, como con cualquier objeto: true para el 127 compartido, false para los dos 128.', { after: 8, mark: ['out'] }),
          M('equals compares the numbers inside: true.', 'equals compara los números de adentro: true.', { after: 9, mark: ['out'] }),
        ],
        B('Two wrappers are compared with equals. == only says whether it is the same object, and that depends on the value: from -128 to 127 it is always the same one.', 'Dos envoltorios se comparan con equals. == solo dice si es el mismo objeto, y eso depende del valor: de -128 a 127 siempre es el mismo.'),
      ),
      F(
        B('Unboxing a null', 'Desenvolver un null'),
        [
          M('count is of a class type, so it can hold null: a box with no arrow. An int never can.', 'count es de un tipo de clase, así que puede guardar null: una caja sin flecha. Un int nunca puede.', { after: 3, mark: ['count'] }),
          M('The program runs and prints: so far nothing is wrong.', 'El programa corre e imprime: hasta acá no hay nada mal.', { after: 4, mark: ['out'] }),
          M('Line 5 needs an int, so it unboxes: count.intValue(). There is no object to ask. NullPointerException, on a line with no dot written in it; the compiler accepted it.', 'La línea 5 necesita un int, así que desenvuelve: count.intValue(). No hay objeto al que pedírselo. NullPointerException, en una línea que no tiene ningún punto escrito; el compilador la aceptó.', { after: 5, mark: ['line', 'out'] }),
        ],
        B('Unboxing is a method call on the object. With null it throws NullPointerException while the program runs.', 'El unboxing es una llamada a un método del objeto. Con null tira NullPointerException mientras el programa corre.'),
      ),
    ],
    B('In the second scene, change the comparison and say what each == prints before its step shows it.', 'En la segunda escena, cambiá la comparación y decí qué imprime cada == antes de que su paso lo muestre.'),
    [
      Q(
        B('a and b are two Integer variables that hold the same number. Which comparison is true whatever that number is?', 'a y b son dos variables Integer que guardan el mismo número. ¿Qué comparación da true sea cual sea ese número?'),
        [B('a == b', 'a == b'), B('a.equals(b)', 'a.equals(b)'), B('Both: == unboxes the two sides', 'Las dos: == desenvuelve los dos lados')],
        1,
        B('The equals of Integer compares the numbers inside. a == b compares two arrows: it is true only when both variables point at the same object, and that is certain only from -128 to 127.', 'El equals de Integer compara los números de adentro. a == b compara dos flechas: es true solo cuando las dos variables apuntan al mismo objeto, y eso es seguro solo de -128 a 127.'),
        [B('Between two Integer, == compares arrows. The same number can be in two different objects.', 'Entre dos Integer, == compara flechas. El mismo número puede estar en dos objetos distintos.'), null, B('== unboxes when one of its sides is a primitive. With an Integer on each side there are two references, and it compares them.', '== desenvuelve cuando uno de sus lados es una primitiva. Con un Integer de cada lado hay dos referencias, y las compara.')],
      ),
      Q(
        ASK,
        [prints('true true'), prints('true false'), prints('false true'), prints('false false')],
        0,
        B('100 is in the range that Integer always reuses, so a and b hold the same arrow. c == d has an int on one side: c is unboxed, and 200 == 200 compares two numbers.', '100 está en el rango que Integer siempre reusa, así que a y b guardan la misma flecha. c == d tiene un int de un lado: c se desenvuelve, y 200 == 200 compara dos números.'),
        [null, B('d is an int. With a primitive on one side, the Integer is unboxed and the values are compared.', 'd es un int. Con una primitiva de un lado, el Integer se desenvuelve y se comparan los valores.'), B('Boxing 100 twice gives the same object: every value from -128 to 127 has one object that is reused.', 'Envolver 100 dos veces da el mismo objeto: cada valor de -128 a 127 tiene un objeto que se reusa.'), B('Neither is false: the 100 comes from the cache both times, and c == d compares numbers because d is an int.', 'Ninguna es false: el 100 sale de la caché las dos veces, y c == d compara números porque d es un int.')],
        'control/05/c1',
      ),
      Q(
        ASK,
        [prints('1'), noCompile, R('It throws NullPointerException', 'Tira NullPointerException', { kind: 'throws', exception: 'java.lang.NullPointerException' }), prints('null1')],
        2,
        B('total + 1 is an addition, so total has to be unboxed: total.intValue(). total holds null, there is no object to call, and line 4 throws NullPointerException before anything is printed.', 'total + 1 es una suma, así que hay que desenvolver total: total.intValue(). total guarda null, no hay objeto al que llamar, y la línea 4 tira NullPointerException antes de que se imprima nada.'),
        [B('null is not 0. There is no Integer object to take a number from.', 'null no es 0. No hay ningún objeto Integer del que sacar un número.'), B('The compiler accepts it: an Integer can be used where a number is needed, and the compiler does not follow what the variable will hold.', 'El compilador lo acepta: un Integer se puede usar donde hace falta un número, y el compilador no sigue qué va a guardar la variable.'), null, B('+ joins text only when one of its sides is a String. Here both sides are numeric, and it is an addition.', '+ une texto solo cuando uno de sus lados es un String. Acá los dos lados son numéricos, y es una suma.')],
        'control/05/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('== and equals between wrappers', '== y equals entre envoltorios'),
        B('Two Integer with 1000, and an int with 1000. Say what each of the three comparisons prints.', 'Dos Integer con 1000, y un int con 1000. Decí qué imprime cada una de las tres comparaciones.'),
        'cat lessons/05/Compare.java\njava lessons/05/Compare.java',
        B('false, true and true: two objects, the same number inside, and a comparison of numbers once one side is an int.', 'false, true y true: dos objetos, el mismo número adentro, y una comparación de números cuando uno de los lados es un int.'),
      ),
      S(
        B('The calls the compiler wrote', 'Las llamadas que escribió el compilador'),
        B('Compile the same program and list its bytecode. The source never calls valueOf or intValue.', 'Compilá el mismo programa y listá su bytecode. El fuente nunca llama a valueOf ni a intValue.'),
        'javac -d /tmp/out lessons/05/Compare.java\njavap -c -cp /tmp/out Compare | grep -E "valueOf|intValue"',
        B('Three lines: two calls to Integer.valueOf, the boxing of a and of b, and one to Integer.intValue, the unboxing in a == c.', 'Tres líneas: dos llamadas a Integer.valueOf, el boxing de a y el de b, y una a Integer.intValue, el unboxing de a == c.'),
      ),
      S(
        B('Unboxing a null', 'Desenvolver un null'),
        B('late holds null. One line prints it and the next one needs it as an int.', 'late guarda null. Una línea lo imprime y la siguiente lo necesita como int.'),
        'cat lessons/05/Unboxed.java\njava lessons/05/Unboxed.java',
        B('null, and then a NullPointerException whose message names the call the compiler wrote: java.lang.Integer.intValue(). It calls the variable <local1>; lesson 07 says why.', 'null, y después una NullPointerException cuyo mensaje nombra la llamada que escribió el compilador: java.lang.Integer.intValue(). A la variable la llama <local1>; la lección 07 dice por qué.'),
      ),
      S(
        B('parseInt and valueOf', 'parseInt y valueOf'),
        B('parseInt returns an int and valueOf returns an Integer. Say which comparisons unbox.', 'parseInt devuelve un int y valueOf devuelve un Integer. Decí qué comparaciones desenvuelven.'),
        'cat lessons/05/Parse.java\njava lessons/05/Parse.java',
        B('true three times: a == b compares numbers, b == c is one object because the 127 is reused, and equals compares the numbers inside.', 'true las tres veces: a == b compara números, b == c es un solo objeto porque el 127 se reusa, y equals compara los números de adentro.'),
      ),
      check(5, 3),
      LEAVE,
    ],
    'jls-boxing',
  );

  // 06 An array is an object
  add(
    'arrays',
    'row-of-boxes',
    [
      F(
        B('A row of boxes on the heap', 'Una fila de cajas en el montón'),
        [
          M('new int[3] creates one object on the heap: a row of three int boxes, numbered from 0. Each one starts at its default value, 0. pages holds an arrow to the row.', 'new int[3] crea un objeto en el montón: una fila de tres cajas int, numeradas desde 0. Cada una arranca en su valor por defecto, 0. pages guarda una flecha hacia la fila.', { after: 3, mark: ['pages', 'pages->'] }),
          M('An index chooses a box. Lines 4 and 5 fill boxes 0 and 2; box 1 keeps its 0.', 'Un índice elige una caja. Las líneas 4 y 5 llenan las cajas 0 y 2; la caja 1 se queda con su 0.', { after: 5, mark: ['pages[0]', 'pages[2]'] }),
          M('An array variable holds an arrow, like any reference: assigning it copies the arrow. same and pages are two names for one row.', 'Una variable de arreglo guarda una flecha, como cualquier referencia: asignarla copia la flecha. same y pages son dos nombres para una sola fila.', { after: 6, mark: ['same', 'pages'] }),
          M('A change made through same is a change to the only row there is.', 'Un cambio hecho a través de same es un cambio en la única fila que hay.', { after: 7, mark: ['same[1]'] }),
          M('pages[1] reads 500. And length is 3: a field of the array, fixed when it was created, written with no parentheses.', 'pages[1] lee 500. Y length vale 3: un campo del arreglo, fijo desde que se creó, que se escribe sin paréntesis.', { after: 9, mark: ['out'] }),
        ],
        B('An array is an object: a row of boxes of one type, with a length that never changes. The variable holds an arrow to it.', 'Un arreglo es un objeto: una fila de cajas de un mismo tipo, con un largo que nunca cambia. La variable guarda una flecha hacia él.'),
      ),
      F(
        B('An array of objects holds arrows', 'Un arreglo de objetos guarda flechas'),
        [
          M('new Book[2] creates the row, and no Book. Its boxes are of a class type, so each one starts at null: a box with no arrow.', 'new Book[2] crea la fila, y ningún Book. Sus cajas son de un tipo de clase, así que cada una arranca en null: una caja sin flecha.', { after: 3, mark: ['shelf[0]', 'shelf[1]'] }),
          M('Reading a box prints what it holds: null.', 'Leer una caja imprime lo que guarda: null.', { after: 4, mark: ['out'] }),
          M('Line 5 creates a Book and stores its arrow in box 0. The Book is not inside the array: the array holds the arrow.', 'La línea 5 crea un Book y guarda su flecha en la caja 0. El Book no está adentro del arreglo: el arreglo guarda la flecha.', { after: 5, mark: ['shelf[0]', 'shelf[0]->'] }),
          M('Through the box and its arrow, the program reaches the fields of the Book.', 'A través de la caja y su flecha, el programa llega a los campos del Book.', { after: 7, mark: ['shelf[0].pages', 'out'] }),
          M('Box 1 still holds null. Asking it for pages is asking nothing for a field: NullPointerException.', 'La caja 1 sigue guardando null. Pedirle pages es pedirle un campo a nada: NullPointerException.', { after: 8, mark: ['shelf[1]', 'out'] }),
        ],
        B('new Book[2] gives two boxes at null, not two books. Each object has to be created and stored.', 'new Book[2] da dos cajas en null, no dos libros. Cada objeto hay que crearlo y guardarlo.'),
      ),
      F(
        B('A matrix is an array of arrays', 'Una matriz es un arreglo de arreglos'),
        [
          M('int[][] is an array whose boxes hold arrows to int[] arrays. new int[2][] creates only the outer row: two boxes at null, and no row of numbers yet.', 'int[][] es un arreglo cuyas cajas guardan flechas hacia arreglos int[]. new int[2][] crea solo la fila de afuera: dos cajas en null, y todavía ninguna fila de números.', { after: 3, mark: ['grid', 'grid[0]', 'grid[1]'] }),
          M('Each row is an object of its own, with its own length: here 2 and 3. Nothing makes the rows the same size.', 'Cada fila es un objeto propio, con su propio largo: acá 2 y 3. Nada obliga a que las filas midan lo mismo.', { after: 5, mark: ['grid[0]->', 'grid[1]->'] }),
          M('grid[1][2] is two steps: box 1 of the outer array gives the arrow to a row, and box 2 of that row gets the 7.', 'grid[1][2] son dos pasos: la caja 1 del arreglo de afuera da la flecha hacia una fila, y la caja 2 de esa fila recibe el 7.', { after: 6, mark: ['grid[1]', 'grid[1][2]'] }),
          M('grid[1].length is the length of that row: 3.', 'grid[1].length es el largo de esa fila: 3.', { after: 7, mark: ['out'] }),
          M('Row 0 has two boxes, 0 and 1. Index 2 is outside: ArrayIndexOutOfBoundsException, while the program runs.', 'La fila 0 tiene dos cajas, 0 y 1. El índice 2 queda afuera: ArrayIndexOutOfBoundsException, mientras el programa corre.', { after: 8, mark: ['grid[0]->', 'out'] }),
        ],
        B('There are no arrays of two dimensions, only arrays of arrays: each row is an object with its own length.', 'No hay arreglos de dos dimensiones, solo arreglos de arreglos: cada fila es un objeto con su propio largo.'),
      ),
    ],
    B('Before each step, say how many objects the heap will have after it. An array counts as one.', 'Antes de cada paso, decí cuántos objetos va a tener el montón después. Un arreglo cuenta como uno.'),
    [
      Q(
        B('After Book[] shelf = new Book[3]; how many Book objects are there?', 'Después de Book[] shelf = new Book[3]; ¿cuántos objetos Book hay?'),
        [B('None: there is an array with three boxes that hold null', 'Ninguno: hay un arreglo con tres cajas que guardan null'), B('Three, each with its fields at their default values', 'Tres, cada uno con sus campos en sus valores por defecto'), B('One, shared by the three boxes', 'Uno, compartido por las tres cajas')],
        0,
        B('new Book[3] creates one object, the array. Its boxes are references and start at null; a Book exists only where a new Book() runs.', 'new Book[3] crea un objeto, el arreglo. Sus cajas son referencias y arrancan en null; un Book existe solo donde corre un new Book().'),
        [null, B('The default value of a box of a class type is null, not a new object.', 'El valor por defecto de una caja de un tipo de clase es null, no un objeto nuevo.'), B('No Book was created, shared or not: the three boxes hold null.', 'No se creó ningún Book, ni compartido ni propio: las tres cajas guardan null.')],
      ),
      Q(
        ASK,
        [prints('1 1 false'), prints('9 9 false'), prints('9 1 false'), prints('9 1 true')],
        2,
        B('b is a copy of the arrow of a, so b[0] = 9 changes the row of a. clone creates another row with the same values: c keeps its 1, and a == c compares two different objects.', 'b es una copia de la flecha de a, así que b[0] = 9 cambia la fila de a. clone crea otra fila con los mismos valores: c se queda con su 1, y a == c compara dos objetos distintos.'),
        [B('b = a copies the arrow, not the row: the change made through b is read through a.', 'b = a copia la flecha, no la fila: el cambio hecho a través de b se lee a través de a.'), B('clone made another row before the change. What happens to the row of a does not reach it.', 'clone hizo otra fila antes del cambio. Lo que le pasa a la fila de a no le llega.'), null, B('a and c are two objects with the same values at the start. == compares the arrows.', 'a y c son dos objetos con los mismos valores al principio. == compara las flechas.')],
        'control/06/c1',
      ),
      Q(
        ASK,
        [R('It prints 2 and then 0', 'Imprime 2 y después 0', { kind: 'prints', out: '2\n0\n' }), R('It throws ArrayIndexOutOfBoundsException', 'Tira ArrayIndexOutOfBoundsException', { kind: 'throws', exception: 'java.lang.ArrayIndexOutOfBoundsException' }), noCompile, R('It prints 2, and then throws NullPointerException', 'Imprime 2, y después tira NullPointerException', { kind: 'throws', exception: 'java.lang.NullPointerException', out: '2\n' })],
        3,
        B('names.length is the field of the array: 2. names[0] holds null, the default value of a box of type String, so calling length() on it throws NullPointerException.', 'names.length es el campo del arreglo: 2. names[0] guarda null, el valor por defecto de una caja de tipo String, así que llamar a length() sobre ella tira NullPointerException.'),
        [B('names[0] holds null, not an empty String: there is no object to ask for its length.', 'names[0] guarda null, no un String vacío: no hay objeto al que pedirle su largo.'), B('Index 0 exists: the array has two boxes. What fails is the null inside the box.', 'El índice 0 existe: el arreglo tiene dos cajas. Lo que falla es el null que hay en la caja.'), B('Both are right: length with no parentheses is the field of the array, and length() with them is the method of String.', 'Las dos están bien: length sin paréntesis es el campo del arreglo, y length() con paréntesis es el método de String.'), null],
        'control/06/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('What a new array holds', 'Qué guarda un arreglo nuevo'),
        B('Three arrays that nobody filled: of int, of boolean and of String. Say what the first box of each one holds.', 'Tres arreglos que nadie llenó: de int, de boolean y de String. Decí qué guarda la primera caja de cada uno.'),
        'cat lessons/06/Defaults.java\njava lessons/06/Defaults.java',
        B('0 false null, and then 4: the default value of each type, and the sum of two lengths.', '0 false null, y después 4: el valor por defecto de cada tipo, y la suma de dos largos.'),
      ),
      S(
        B('Rows of different lengths', 'Filas de distinto largo'),
        B('A matrix with a row of 1 and a row of 4. The last line asks row 0 for its box 1.', 'Una matriz con una fila de 1 y una fila de 4. La última línea le pide a la fila 0 su caja 1.'),
        'cat lessons/06/Jagged.java\njava lessons/06/Jagged.java',
        B('2 4, and then an ArrayIndexOutOfBoundsException whose message gives the index and the length: Index 1 out of bounds for length 1.', '2 4, y después una ArrayIndexOutOfBoundsException cuyo mensaje da el índice y el largo: Index 1 out of bounds for length 1.'),
      ),
      S(
        B('An array remembers its type', 'Un arreglo recuerda su tipo'),
        B('things is declared Object[], and the object it points at is a String[]. The compiler accepts storing an Integer; the array does not.', 'things está declarada Object[], y el objeto al que apunta es un String[]. El compilador acepta guardar un Integer; el arreglo no.'),
        'cat lessons/06/Store.java\njava lessons/06/Store.java',
        B('1, and then an ArrayStoreException that names the class it refused: java.lang.Integer.', '1, y después una ArrayStoreException que nombra la clase que rechazó: java.lang.Integer.'),
      ),
      S(
        B('clone copies the row, not the objects', 'clone copia la fila, no los objetos'),
        B('copy is a clone of an array with one Book. Say whether the change made through copy is seen through shelf.', 'copy es un clon de un arreglo con un Book. Decí si el cambio hecho a través de copy se ve a través de shelf.'),
        'cat lessons/06/Copy.java\njava lessons/06/Copy.java',
        B('false, true and 96: two arrays, whose boxes hold the same arrow to the only Book.', 'false, true y 96: dos arreglos, cuyas cajas guardan la misma flecha hacia el único Book.'),
      ),
      check(6, 4),
      LEAVE,
    ],
    'jls-arrays',
  );

  // 07 No arrows left
  add(
    'no-arrows',
    'reachable',
    [
      F(
        B('The last arrow', 'La última flecha'),
        [
          M('Two objects, each one reached from one variable.', 'Dos objetos, y a cada uno se llega desde una variable.', { after: 4, mark: ['a->', 'b->'] }),
          M('a = b copies the arrow of b into a. The first Book has lost its only arrow: no variable reaches it, so the program can never use it again. The drawing turns it grey and counts it.', 'a = b copia la flecha de b en a. El primer Book perdió su única flecha: ninguna variable llega a él, así que el programa no puede volver a usarlo. El dibujo lo pone gris y lo cuenta.', { after: 5, mark: ['@1', 'lost', 'a'] }),
          M('b = null empties the box of b. The second Book is still reached, through a: setting one variable to null does not lose an object while another arrow remains.', 'b = null vacía la caja de b. Al segundo Book se sigue llegando, por a: poner una variable en null no pierde un objeto mientras quede otra flecha.', { after: 6, mark: ['b', 'a->'] }),
          M('The program goes on with the Book it can reach.', 'El programa sigue con el Book al que puede llegar.', { after: 7, mark: ['out'] }),
        ],
        B('An object that no variable reaches is eligible for garbage collection: the collector may take its memory back. Nothing in the language says when.', 'Un objeto al que no llega ninguna variable es elegible para el recolector de basura: el recolector puede recuperar su memoria. Nada en el lenguaje dice cuándo.'),
      ),
      F(
        B('An island', 'Una isla'),
        [
          M('Each Loan holds an arrow to the other one, in its field next.', 'Cada Loan guarda una flecha hacia el otro, en su campo next.', { after: 6, mark: ['x.next', 'y.next'] }),
          M('x = null. The first Loan is still reached: from y, through y.next.', 'x = null. Al primer Loan se sigue llegando: desde y, por y.next.', { after: 7, mark: ['x', 'y.next'] }),
          M('y = null. The two objects still point at each other, but no variable leads to either of them. Arrows between objects are not enough: a path has to start in a variable.', 'y = null. Los dos objetos se siguen apuntando entre sí, pero ninguna variable lleva a ninguno. Las flechas entre objetos no alcanzan: un camino tiene que empezar en una variable.', { after: 8, mark: ['lost', 'y'] }),
          M('Both are eligible for collection. The program cannot tell, and goes on.', 'Los dos son elegibles para el recolector. El programa no puede notarlo, y sigue.', { after: 9, mark: ['out'] }),
        ],
        B('Reachable means reachable from a variable, directly or through other objects. A group of objects that only point at one another is lost as a whole.', 'Alcanzable quiere decir alcanzable desde una variable, directamente o a través de otros objetos. Un grupo de objetos que solo se apuntan entre sí se pierde entero.'),
      ),
      F(
        B('When the frame goes away', 'Cuando el marco se va'),
        [
          M('make creates a Book. Its only arrow is in fresh, a local variable of the frame of make.', 'make crea un Book. Su única flecha está en fresh, una variable local del marco de make.', { after: 10, mark: ['fresh', 'fresh->'] }),
          M('make returns the arrow and its frame goes away, with fresh in it. main stores the arrow in kept: the object is reached again, now from the frame of main.', 'make devuelve la flecha y su marco se va, con fresh adentro. main guarda la flecha en kept: al objeto se vuelve a llegar, ahora desde el marco de main.', { after: 3, mark: ['kept', 'kept->'] }),
          M('Line 4 calls make again: another Book, reached only from fresh.', 'La línea 4 llama otra vez a make: otro Book, al que se llega solo desde fresh.', { after: [10, 2], mark: ['fresh->'] }),
          M('This time nobody stores what make returns. The frame is gone and the returned arrow was dropped: nothing reaches the second Book.', 'Esta vez nadie guarda lo que devuelve make. El marco se fue y la flecha devuelta se descartó: nada llega al segundo Book.', { after: 4, mark: ['lost', 'kept'] }),
          M('A local variable lasts as long as its frame. The object it pointed at lasts as long as something reaches it.', 'Una variable local dura lo que dura su marco. El objeto al que apuntaba dura mientras algo llegue a él.', { after: 5, mark: ['out'] }),
        ],
        B('When a method ends, its local variables go away. The objects they pointed at stay reachable only if an arrow to them was stored somewhere else.', 'Cuando un método termina, sus variables locales se van. Los objetos a los que apuntaban siguen siendo alcanzables solo si una flecha hacia ellos quedó guardada en otro lado.'),
      ),
    ],
    B('Before each step, say what the count under the heap will show after it.', 'Antes de cada paso, decí qué va a mostrar después la cuenta que está debajo del montón.'),
    [
      Q(
        B('What does a call to System.gc() guarantee?', '¿Qué garantiza una llamada a System.gc()?'),
        [B('That every unreachable object is collected before it returns', 'Que todo objeto inalcanzable se recolecta antes de que vuelva'), B('That the objects whose variables were set to null are collected', 'Que se recolectan los objetos cuyas variables se pusieron en null'), B('Nothing: it is a request, and the JVM decides whether and when to collect', 'Nada: es un pedido, y la JVM decide si recolecta y cuándo')],
        2,
        B('System.gc() asks the JVM to make an effort to collect. Its documentation promises no number of objects, no amount of memory and no moment.', 'System.gc() le pide a la JVM que haga un esfuerzo por recolectar. Su documentación no promete ninguna cantidad de objetos, ni de memoria, ni un momento.'),
        [B('No call forces a collection. An unreachable object can stay in memory until the program ends.', 'Ninguna llamada fuerza una recolección. Un objeto inalcanzable puede quedarse en memoria hasta que termine el programa.'), B('Setting a variable to null removes one arrow. Whether the object can be collected depends on the other arrows, and when it is collected is up to the JVM.', 'Poner una variable en null saca una flecha. Que el objeto se pueda recolectar depende de las otras flechas, y cuándo se recolecta lo decide la JVM.'), null],
      ),
      Q(
        B('How many objects are eligible for garbage collection once line 7 has run?', '¿Cuántos objetos son elegibles para el recolector de basura cuando terminó de correr la línea 7?'),
        [R('None', 'Ninguno', { lost: 0, after: 7 }), R('One', 'Uno', { lost: 1, after: 7 }), R('Two', 'Dos', { lost: 2, after: 7 })],
        1,
        B('c copied the arrow of a, so the first Book is still reached after a = null. b = c then overwrites the only arrow to the second Book: that one is lost.', 'c copió la flecha de a, así que al primer Book se sigue llegando después de a = null. b = c pisa después la única flecha hacia el segundo Book: ese se pierde.'),
        [B('b = c overwrote the only arrow to the second Book. Nothing reaches it.', 'b = c pisó la única flecha hacia el segundo Book. Nada llega a él.'), null, B('a = null removed one arrow to the first Book, but c holds another one.', 'a = null sacó una flecha hacia el primer Book, pero c guarda otra.')],
        'control/07/c1',
      ),
      Q(
        ASK,
        [prints('3'), R('It throws NullPointerException', 'Tira NullPointerException', { kind: 'throws', exception: 'java.lang.NullPointerException' }), noCompile, prints('0')],
        0,
        B('count is static: it belongs to the class, not to an object. m.count uses only the declared type of m to find the field; no arrow is followed, so the null in m does not matter.', 'count es static: es de la clase, no de un objeto. m.count usa solo el tipo declarado de m para encontrar el campo; no se sigue ninguna flecha, así que el null de m no importa.'),
        [null, B('A NullPointerException needs an arrow to be followed. A static field is found through the type of the variable, not through its value.', 'Una NullPointerException necesita que se siga una flecha. A un campo static se llega por el tipo de la variable, no por su valor.'), B('A static field can be named through a variable of its class. It compiles, though it reads as if it needed an object.', 'Un campo static se puede nombrar a través de una variable de su clase. Compila, aunque se lea como si hiciera falta un objeto.'), B('The field was assigned 3 where it is declared, and nothing changed it.', 'Al campo se le asignó 3 donde se declara, y nada lo cambió.')],
        'control/07/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('An arrow that is overwritten', 'Una flecha que se pisa'),
        B('Two books and two variables. After line 7, say which book nothing reaches.', 'Dos libros y dos variables. Después de la línea 7, decí a qué libro no llega nada.'),
        'cat -n lessons/07/Reassign.java\njava lessons/07/Reassign.java',
        B('Emma Emma: both variables point at the second book, and the one titled Dune is lost.', 'Emma Emma: las dos variables apuntan al segundo libro, y el que se titula Dune se perdió.'),
      ),
      S(
        B('An island of objects', 'Una isla de objetos'),
        B('Two Loan objects that point at each other, and then two variables set to null.', 'Dos objetos Loan que se apuntan entre sí, y después dos variables puestas en null.'),
        'cat lessons/07/Island.java\njava lessons/07/Island.java',
        B('true, and then null null: the two objects still point at each other, and the program has no way back to them.', 'true, y después null null: los dos objetos se siguen apuntando, y el programa no tiene cómo volver a ellos.'),
      ),
      S(
        B('What a null reference can still do', 'Lo que una referencia null todavía puede hacer'),
        B('nothing holds null. One line calls a static method through it, and the next one reads a field of the object.', 'nothing guarda null. Una línea llama a un método static a través de ella, y la siguiente lee un campo del objeto.'),
        'cat lessons/07/NullCall.java\njava lessons/07/NullCall.java',
        B('static: no object needed, and then a NullPointerException that says Cannot read field "name": the static method needed no arrow, and the field name did. The next step says why the variable shows as <local1>.', 'static: no object needed, y después una NullPointerException que dice Cannot read field "name": el método static no necesitó ninguna flecha, y el campo name sí. El paso siguiente dice por qué la variable aparece como <local1>.'),
      ),
      S(
        B('The message names what was null', 'El mensaje dice qué era null'),
        B('A chain with two dots. Run it as a source file, and then compiled with -g, which keeps the names of the local variables in the class file. Read each message to know which part of the chain held null.', 'Una cadena con dos puntos. Correla como archivo fuente, y después compilada con -g, que guarda en el archivo de clase los nombres de las variables locales. Leé cada mensaje para saber qué parte de la cadena guardaba null.'),
        'cat lessons/07/Message.java\njava lessons/07/Message.java\njavac -g -d /tmp/out lessons/07/Message.java\njava -cp /tmp/out Message',
        B('The same exception twice. First, because "<local1>.title" is null: java File.java compiles without the names of the locals, so the message numbers the variable. Then, because "book.title" is null: book pointed at an object, and its field title did not.', 'La misma excepción dos veces. Primero, because "<local1>.title" is null: java Archivo.java compila sin los nombres de las locales, así que el mensaje numera la variable. Después, because "book.title" is null: book apuntaba a un objeto, y su campo title no.'),
      ),
      check(7, 4),
      LEAVE,
    ],
    'jls-unreachable',
  );

  // The next lesson goes above this line.

  // The frequently asked questions: what came up while doing the labs and no lesson answers where it came up.
  const faq = [
    {
      question: B('Do I need a JDK on my machine?', '¿Necesito un JDK en mi máquina?'),
      answer: B('No. The kit brings its own: every lab opens a terminal inside a container where java and javac are the JDK the course pins. That is what makes your results the same as the ones the course recorded. You need Docker, and internet for the first download of the image.', 'No. El kit trae el suyo: cada laboratorio abre una terminal adentro de un contenedor donde java y javac son el JDK que fija el curso. Eso es lo que hace que tus resultados sean los mismos que registró el curso. Necesitás Docker, e internet para la primera descarga de la imagen.'),
      see: ['before-you-start'],
      command: 'docker compose run --rm jdk',
    },
    {
      question: B('Is a model the same as running the code?', '¿Un modelo es lo mismo que correr el código?'),
      answer: B('A model plays, in your browser, a recording of its code running on the JDK of the course: each step is what memory held right after one line. It cannot show something the JDK did not do, but it is not your machine. The lab is: there you run real code and compare it with the record.', 'Un modelo reproduce, en tu navegador, una grabación de su código corriendo en el JDK del curso: cada paso es lo que la memoria tenía justo después de una línea. No puede mostrar algo que el JDK no hizo, pero no es tu máquina. El laboratorio sí: ahí corrés código real y lo comparás con el registro.'),
      see: ['before-you-start'],
    },
    {
      question: B('Why does the drawing of main not show args?', '¿Por qué el dibujo de main no muestra args?'),
      answer: B('Every main receives its String[] args, and no model uses it. The drawing leaves that one variable out so that the frame shows only what the scene talks about. Everything else in a frame is there.', 'Todo main recibe su String[] args, y ningún modelo lo usa. El dibujo deja afuera esa única variable para que el marco muestre solo aquello de lo que habla la escena. Todo lo demás de un marco está.'),
      see: ['before-you-start', 'primitive-and-object'],
    },
  ];

  // version is the course; kit is the lab kit, and it rises only when something under labs/ changes.
  return {
    version: '0.3.1',
    kit: '0.2.0',
    exam: '1Z0-830',
    jdk: '21.0.13.1+2-LTS',
    image: 'eclipse-temurin:21.0.13.1_2-jdk-noble@sha256:94b1944cddd1829ecf6adec6f7b0dd9eb8727320d91309cf053ee9429baf5630',
    date: '2026-12-21',
    units,
    lessons,
    planned: plan.slice(lessons.length),
    faq,
    B,
  };
})();

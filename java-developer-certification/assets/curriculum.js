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

  // 08 Types that widen
  add(
    'numeric-types',
    'ladder',
    [
      F(
        B('Going up is free', 'Subir es gratis'),
        [
          M('On the right there is a ladder with the numeric types: the narrow ones at the bottom, the wide ones on top. The bar under each name is its size in bits. days is a byte, 8 bits, and stands on the lowest rung.', 'A la derecha hay una escalera con los tipos numéricos: los angostos abajo, los anchos arriba. La barra debajo de cada nombre es su tamaño en bits. days es un byte, 8 bits, y está en el escalón más bajo.', { after: 3, mark: ['days', '#byte'] }),
          M('Line 4 copies its value into an int. Every byte fits in an int, so the value goes up by itself: that is a widening conversion, and it needs no cast.', 'La línea 4 copia su valor a un int. Todo byte entra en un int, así que el valor sube solo: eso es un ensanchamiento, y no necesita cast.', { after: 4, mark: ['total', '#int', '#cut'] }),
          M('From int to long, the same.', 'De int a long, lo mismo.', { after: 5, mark: ['big', '#long'] }),
          M('And from long to double. The value is still 14, now written with a point: the type changed, not the amount.', 'Y de long a double. El valor sigue siendo 14, ahora escrito con punto: cambió el tipo, no la cantidad.', { after: 6, mark: ['exact', '#double'] }),
          M('println receives a double and prints 14.0.', 'println recibe un double e imprime 14.0.', { after: 7, mark: ['out'] }),
        ],
        B('Up the ladder a value converts by itself. Between whole types it arrives exact; an int or a long that goes to float, or a long that goes to double, can arrive rounded.', 'Hacia arriba, un valor se convierte solo. Entre tipos enteros llega exacto; un int o un long que va a float, o un long que va a double, puede llegar redondeado.'),
      ),
      F(
        B('Going down cuts', 'Bajar recorta'),
        [
          M('pages is an int with 310. A byte goes from -128 to 127.', 'pages es un int con 310. Un byte va de -128 a 127.', { after: 3, mark: ['pages', '#int'] }),
          M('(byte) is a cast: it tells the compiler to go down anyway. A byte has room for 8 bits, so it keeps the last 8 of the 310 and drops the rest. What is left reads 54.', '(byte) es un cast: le dice al compilador que baje igual. Un byte tiene lugar para 8 bits, así que se queda con los últimos 8 del 310 y descarta los demás. Lo que queda se lee 54.', { after: 4, mark: ['cut', '#cut'] }),
          M('From double to int the cut is another one: what is after the point is dropped. 9.99 gives 9. A cast does not round.', 'De double a int el recorte es otro: se descarta lo que sigue al punto. 9.99 da 9. Un cast no redondea.', { after: 6, mark: ['whole', '#cut'] }),
          M('54 and 9. No message, no exception: whoever writes the cast takes the loss.', '54 y 9. Ningún mensaje, ninguna excepción: quien escribe el cast se hace cargo de la pérdida.', { after: 8, mark: ['out'] }),
        ],
        B('Down the ladder there is no way without a cast, and the cast keeps only what fits: the low bits between whole types, the whole part from a double.', 'Hacia abajo no se pasa sin un cast, y el cast conserva solo lo que entra: los bits bajos entre tipos enteros, la parte entera desde un double.'),
      ),
      F(
        B('An addition is made in int', 'Una suma se hace en int'),
        [
          M('a and b are two bytes, with 100 and 50.', 'a y b son dos bytes, con 100 y 50.', { after: 4, mark: ['a', 'b', '#byte'] }),
          M('Before adding, Java takes both operands up to int: that is numeric promotion. byte + byte is an int, and 150 has room. With a long, a float or a double among the operands, they all go up to that type.', 'Antes de sumar, Java sube los dos operandos a int: eso es la promoción numérica. byte + byte es un int, y el 150 tiene lugar. Con un long, un float o un double entre los operandos, suben todos a ese tipo.', { after: 5, mark: ['sum', '#int', '#cut'] }),
          M('It prints 150. That is why sum is declared int.', 'Imprime 150. Por eso sum está declarada int.', { after: 6, mark: ['out'] }),
        ],
        B('No arithmetic happens below int. The result of byte + byte does not fit back into a byte without a cast, except with +=, which has one inside.', 'Ninguna cuenta se hace por debajo de int. El resultado de byte + byte no vuelve a un byte sin un cast, salvo con +=, que lleva uno adentro.'),
      ),
    ],
    B('In the second scene, remove the cast. In the third one, change what line 5 does with the sum, and say before each step whether it compiles.', 'En la segunda escena, sacá el cast. En la tercera, cambiá qué hace la línea 5 con la suma, y decí antes de cada paso si compila.'),
    [
      Q(
        B('a and b are two short variables. What is the type of a + b?', 'a y b son dos variables short. ¿De qué tipo es a + b?'),
        [B('short, because both operands are short', 'short, porque los dos operandos son short'), B('The type of the variable that receives it', 'El de la variable que lo recibe'), B('int, because both are promoted first', 'int, porque primero se promueven los dos')],
        2,
        B('Arithmetic is made in int, long, float or double, never in a narrower type. A short goes up to int before the addition, so the result is an int.', 'Las cuentas se hacen en int, long, float o double, nunca en un tipo más angosto. Un short sube a int antes de la suma, así que el resultado es un int.'),
        [B('That is why short c = a + b; does not compile: the sum is no longer a short.', 'Por eso short c = a + b; no compila: la suma ya no es un short.'), B('The type of an expression comes from its operands. Where the result goes is looked at afterwards.', 'El tipo de una expresión sale de sus operandos. Adónde va el resultado se mira después.'), null],
      ),
      Q(
        ASK,
        [prints('-126 true'), prints('130 false'), noCompile, R('It throws ArithmeticException', 'Tira ArithmeticException', { kind: 'throws', exception: 'java.lang.ArithmeticException' })],
        0,
        B('b += 10 adds in int, 130, and casts back to byte: the 8 bits that are left read -126. n++ goes past the largest int and comes out at the smallest one, which is negative. Neither says anything.', 'b += 10 suma en int, 130, y vuelve a byte con un cast: los 8 bits que quedan se leen -126. n++ se pasa del int más grande y sale por el más chico, que es negativo. Ninguna de las dos avisa.'),
        [null, B('A byte ends at 127 and an int at 2147483647: neither variable can hold those results.', 'Un byte termina en 127 y un int en 2147483647: ninguna de las dos variables puede guardar esos resultados.'), B('b = b + 10 would not compile. b += 10 does: the compound operator has a cast to the type of b inside.', 'b = b + 10 no compilaría. b += 10 sí: el operador compuesto lleva adentro un cast al tipo de b.'), B('Overflow does not throw. With whole numbers, only dividing by zero does.', 'El desbordamiento no tira nada. Con números enteros, solo lo hace dividir por cero.')],
        'control/08/c1',
      ),
      Q(
        ASK,
        [prints('2.5'), prints('2'), prints('2.0'), noCompile],
        3,
        B('var gives total the type of its initializer, int, and that type does not change. total / 4.0 is a double, and a double does not go down to an int without a cast: line 4 does not compile.', 'var le da a total el tipo de su inicializador, int, y ese tipo no cambia. total / 4.0 es un double, y un double no baja a un int sin un cast: la línea 4 no compila.'),
        [B('For that, total would have to be a double. var decided int on line 3, when it saw the 10.', 'Para eso total tendría que ser un double. var decidió int en la línea 3, cuando vio el 10.'), B('The cut from 2.5 to 2 needs a cast, and nobody wrote it.', 'El recorte de 2.5 a 2 necesita un cast, y nadie lo escribió.'), B('A double 2.0 would come from an integer division, 10 / 4. Here the 4.0 makes the division a double one.', 'Un double 2.0 saldría de una división entera, 10 / 4. Acá el 4.0 hace que la división sea de double.'), null],
        'control/08/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('The type in which an operation is made', 'El tipo en el que se hace una cuenta'),
        B('A sum of two bytes, and the same division written twice. Say what each println shows; the second one hides where the decimals are lost.', 'Una suma de dos bytes, y la misma división escrita de dos maneras. Decí qué muestra cada println; el segundo esconde dónde se pierden los decimales.'),
        'cat lessons/08/Promote.java\njava lessons/08/Promote.java',
        B('150, and then 3.0 3.5. days / 2 is a division of two int: it gives 3, and only then goes up to double. With 2.0, days goes up first.', '150, y después 3.0 3.5. days / 2 es una división de dos int: da 3, y recién después sube a double. Con 2.0, days sube primero.'),
      ),
      S(
        B('What a cast leaves', 'Qué deja un cast'),
        B('Three casts that go down, and two between char and int. A char is a number of 16 bits with no sign: the code of a character.', 'Tres casts que bajan, y dos entre char e int. Un char es un número de 16 bits sin signo: el código de un carácter.'),
        'cat lessons/08/Cast.java\njava lessons/08/Cast.java',
        B('54, then 9 -9, then B 65. With a negative number the part after the point is dropped too: -9.99 gives -9, not -10.', '54, después 9 -9, después B 65. Con un número negativo también se descarta lo que sigue al punto: -9.99 da -9, no -10.'),
      ),
      S(
        B('The cast inside +=', 'El cast de adentro de +='),
        B('Every line assigns a result that is wider than its variable, and there is no cast in sight. Follow pages: 10, by 1.5, over 4.', 'Cada línea asigna un resultado más ancho que su variable, y no hay ningún cast a la vista. Seguí a pages: 10, por 1.5, sobre 4.'),
        'cat lessons/08/Compound.java\njava lessons/08/Compound.java',
        B('16 3. pages *= 1.5 is pages = (int) (pages * 1.5), so 15; and 15 / 4 is an integer division, 3.', '16 3. pages *= 1.5 es pages = (int) (pages * 1.5), o sea 15; y 15 / 4 es una división entera, 3.'),
      ),
      S(
        B('Past the largest int', 'Más allá del int más grande'),
        B('The same addition three times: in int, in long and with a method of Math. Say which one notices that the result does not fit.', 'La misma suma tres veces: en int, en long y con un método de Math. Decí cuál se da cuenta de que el resultado no entra.'),
        'cat lessons/08/Overflow.java\njava lessons/08/Overflow.java',
        B('-2147483648, then 2147483648, and then an ArithmeticException with the message integer overflow. The operator + never notices; Math.addExact is the one that does.', '-2147483648, después 2147483648, y después una ArithmeticException con el mensaje integer overflow. El operador + nunca se da cuenta; la que sí es Math.addExact.'),
      ),
      S(
        B('The type of a literal', 'El tipo de un literal'),
        B('A whole number written in the code is an int, and one with a point is a double, unless a letter says otherwise. Compile the two files and count the errors.', 'Un número entero escrito en el código es un int, y uno con punto es un double, salvo que una letra diga otra cosa. Compilá los dos archivos y contá los errores.'),
        'cat lessons/08/Large.java lessons/08/Literals.java\njavac -d /tmp/out lessons/08/Large.java\njavac -d /tmp/out lessons/08/Literals.java',
        B('First, integer number too large: 3000000000 is read as an int, before anything looks at the long on its left; it needs the L. Then 3 errors, all possible lossy conversion: 1.5 is a double and needs the f, 200 does not fit in a byte, and 10L is a long.', 'Primero, integer number too large: 3000000000 se lee como un int, antes de que nada mire el long que tiene a la izquierda; le falta la L. Después 3 errores, todos possible lossy conversion: 1.5 es un double y le falta la f, 200 no entra en un byte, y 10L es un long.'),
      ),
      S(
        B('What var takes', 'Qué toma var'),
        B('var asks the compiler to write the type, and it takes it from the initializer. The first program uses it well. The other two show where it cannot: a field, and a local whose initializer does not say a type.', 'var le pide al compilador que escriba el tipo, y él lo toma del inicializador. El primer programa lo usa bien. Los otros dos muestran dónde no se puede: un campo, y una local cuyo inicializador no dice un tipo.'),
        'cat lessons/08/Infer.java lessons/08/InferField.java lessons/08/InferNot.java\njava lessons/08/Infer.java\njavac -d /tmp/out lessons/08/InferField.java\njavac -d /tmp/out lessons/08/InferNot.java',
        B("155.0 4: total is a double, because an int by a double is one. Then 'var' is not allowed here, on the field. Then 4 errors: later has no initializer, null has no type, {310, 96} needs an explicit type, and pages is an int that cannot take 9.5.", "155.0 4: total es un double, porque un int por un double lo es. Después 'var' is not allowed here, en el campo. Después 4 errores: later no tiene inicializador, null no tiene tipo, {310, 96} necesita un tipo explícito, y pages es un int que no puede recibir 9.5."),
      ),
      check(8, 9),
      LEAVE,
    ],
    'jls-conversions',
  );

  // 09 The order of an expression
  add(
    'expressions',
    'tape',
    [
      F(
        B('Who groups with whom', 'Quién se agrupa con quién'),
        [
          M('On the right, the evaluation tape: the expression of the line on top and, under it, one row for each part that turns into a value. Line 6 is about to be evaluated.', 'A la derecha, la cinta de evaluación: arriba, la expresión de la línea y, debajo, una fila por cada parte que se convierte en un valor. La línea 6 está por evaluarse.', { after: 6, eval: 0, mark: ['#0'] }),
          M('The operands are read from left to right: a, b and c. The multiplication has higher precedence than the subtraction, so it takes the 6 and the 2: 12.', 'Los operandos se leen de izquierda a derecha: a, b y c. La multiplicación tiene más precedencia que la resta, así que se lleva el 6 y el 2: 12.', { after: 6, eval: 4, mark: ['#4'] }),
          M('Only then the subtraction: 8, an int, which goes to r.', 'Recién entonces la resta: 8, un int, que va a r.', { after: 6, mark: ['#5', 'r'] }),
          M('In line 7 the parentheses group the subtraction. It is evaluated as soon as its two operands are ready, before c is read: 14, and then 28.', 'En la línea 7 los paréntesis agrupan la resta. Se evalúa apenas están sus dos operandos, antes de leer c: 14, y después 28.', { after: 7, mark: ['#3', 's'] }),
          M('With two operators of the same precedence, the one on the left goes first: 20 - 6, and then 14 - 2. It gives 12, not 16.', 'Con dos operadores de la misma precedencia, primero va el de la izquierda: 20 - 6, y después 14 - 2. Da 12, no 16.', { after: 8, mark: ['#3', 't'] }),
        ],
        B('Precedence and parentheses say which operands belong to each operator. The operands themselves are always evaluated from left to right.', 'La precedencia y los paréntesis dicen qué operandos son de cada operador. Los operandos en sí se evalúan siempre de izquierda a derecha.'),
      ),
      F(
        B('The value it gives and the value it leaves', 'El valor que da y el valor que deja'),
        [
          M('x holds 5, and line 4 changes it twice.', 'x guarda 5, y la línea 4 lo cambia dos veces.', { after: 4, eval: 0, mark: ['x', '#0'] }),
          M('x++ gives the value from before, 5, and adds one to the variable: x already holds 6 while the rest of the line waits.', 'x++ da el valor de antes, 5, y le suma uno a la variable: x ya guarda 6 mientras el resto de la línea espera.', { after: 4, eval: 1, mark: ['x', '#1'] }),
          M('++x adds first and gives the new value: 7.', '++x suma primero y da el valor nuevo: 7.', { after: 4, eval: 2, mark: ['x', '#2'] }),
          M('5 + 7 is 12. The + never sees x: it receives the two values that each side gave.', '5 + 7 es 12. El + nunca ve a x: recibe los dos valores que dio cada lado.', { after: 4, mark: ['#3', 'r'] }),
          M('It prints 12, and x is 7.', 'Imprime 12, y x vale 7.', { after: 6, mark: ['out', 'x'] }),
        ],
        B('x++ gives the old value and ++x the new one. Both leave the variable changed at once, before the next operand is read.', 'x++ da el valor viejo y ++x el nuevo. Los dos dejan la variable cambiada en el momento, antes de que se lea el operando siguiente.'),
      ),
      F(
        B('What is not evaluated', 'Lo que no se evalúa'),
        [
          M('n is 0, and line 4 divides by n. Even so, this program does not fail.', 'n vale 0, y la línea 4 divide por n. Aun así, este programa no falla.', { after: 4, eval: 0, mark: ['n', '#0'] }),
          M('&& evaluates its left side first: 0 != 0 is false.', '&& evalúa primero su lado izquierdo: 0 != 0 es false.', { after: 4, eval: 2, mark: ['#2'] }),
          M('With false on the left, the result is false whatever is on the right. So && does not evaluate the right side: the division never happens. The tape crosses it out.', 'Con false a la izquierda, el resultado es false haya lo que haya a la derecha. Así que && no evalúa el lado derecho: la división nunca ocurre. La cinta la tacha.', { after: 4, mark: ['#3', 'many'] }),
          M('It prints false.', 'Imprime false.', { after: 5, mark: ['out'] }),
        ],
        B('&& stops at a false on its left and || at a true: the right side is not evaluated, with whatever it would have done. & and | always evaluate both.', '&& se detiene con un false a su izquierda y || con un true: el lado derecho no se evalúa, con todo lo que habría hecho. & y | evalúan siempre los dos.'),
      ),
    ],
    B('Change line 4 in the second scene and the operator in the third one. Before each step, say what the next row of the tape will be.', 'Cambiá la línea 4 en la segunda escena y el operador en la tercera. Antes de cada paso, decí cuál va a ser la fila siguiente de la cinta.'),
    [
      Q(
        B('In the expression a() + b() * c(), which method is called first?', 'En la expresión a() + b() * c(), ¿a qué método se llama primero?'),
        [B('b, because the multiplication has higher precedence', 'A b, porque la multiplicación tiene más precedencia'), B('a, because operands go from left to right', 'A a, porque los operandos van de izquierda a derecha'), B('The language does not say: it depends on the JVM', 'El lenguaje no lo dice: depende de la JVM')],
        1,
        B('The calls are operands, and operands are evaluated from left to right: a, b, c. Precedence decides that b and c are multiplied before adding, not who is called first.', 'Las llamadas son operandos, y los operandos se evalúan de izquierda a derecha: a, b, c. La precedencia decide que b y c se multipliquen antes de sumar, no a quién se llama primero.'),
        [B('Precedence groups b() with c(). By the time they are multiplied, a() has already answered.', 'La precedencia agrupa b() con c(). Cuando se multiplican, a() ya contestó.'), null, B('The language does say: from left to right, on any JVM.', 'El lenguaje sí lo dice: de izquierda a derecha, en cualquier JVM.')],
      ),
      Q(
        ASK,
        [prints('6 4'), prints('8 4'), prints('7 4'), prints('7 3')],
        2,
        B('i++ gives 3 and leaves 4 in i. The second operand reads i after that, so it is 4: 3 + 4 is 7, and i is 4.', 'i++ da 3 y deja 4 en i. El segundo operando lee i después de eso, así que es 4: 3 + 4 es 7, e i vale 4.'),
        [B('That would be 3 + 3. The second i is read after i++ has changed it.', 'Eso sería 3 + 3. La segunda i se lee después de que i++ la cambió.'), B('That would be 4 + 4. i++ gives the value from before adding: 3.', 'Eso sería 4 + 4. i++ da el valor de antes de sumar: 3.'), null, B('The sum is right, but i++ does change the variable: it ends at 4.', 'La suma está bien, pero i++ sí cambia la variable: termina en 4.')],
        'control/09/c1',
      ),
      Q(
        ASK,
        [prints('-3 -1'), prints('-4 1'), prints('-3 1'), prints('-4 -1')],
        0,
        B('An integer division rounds toward zero: -7 / 2 is -3, not -4. And the remainder has the sign of the dividend: -3 * 2 is -6, and what is missing to reach -7 is -1.', 'Una división entera redondea hacia cero: -7 / 2 es -3, no -4. Y el resto lleva el signo del dividendo: -3 * 2 es -6, y lo que falta para llegar a -7 es -1.'),
        [null, B('That is rounding down, as Math.floorDiv does. The operator / goes toward zero.', 'Eso es redondear hacia abajo, como hace Math.floorDiv. El operador / va hacia cero.'), B('-3 * 2 + 1 is -5, not -7: with a negative dividend the remainder is negative or zero.', '-3 * 2 + 1 es -5, no -7: con un dividendo negativo, el resto es negativo o cero.'), B('-4 * 2 - 1 is -9, not -7. The quotient and the remainder always rebuild the dividend.', '-4 * 2 - 1 es -9, no -7. El cociente y el resto siempre reconstruyen el dividendo.')],
        'control/09/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Precedence, with numbers and with text', 'Precedencia, con números y con texto'),
        B('Four expressions with no variables. In the third one + changes its meaning halfway: it adds until it meets a String, and joins from there.', 'Cuatro expresiones sin variables. En la tercera, + cambia de significado a mitad de camino: suma hasta que encuentra un String, y desde ahí une.'),
        'cat lessons/09/Precedence.java\njava lessons/09/Precedence.java',
        B('14, 12, 3a12 and true. 1 + 2 is still an addition; "3a" + 1 no longer is. And && groups before ||: true || (false && false).', '14, 12, 3a12 y true. 1 + 2 todavía es una suma; "3a" + 1 ya no. Y && se agrupa antes que ||: true || (false && false).'),
      ),
      S(
        B('Increments inside a calculation', 'Incrementos adentro de una cuenta'),
        B('Write down the value of i after each line. The last assignment is the one of the model.', 'Anotá el valor de i después de cada línea. La última asignación es la del modelo.'),
        'cat lessons/09/Increments.java\njava lessons/09/Increments.java',
        B('6 10 5, and then 5: i++ * 2 uses the 3, ++i * 2 uses the 5, and i = i++ changes nothing.', '6 10 5, y después 5: i++ * 2 usa el 3, ++i * 2 usa el 5, e i = i++ no cambia nada.'),
      ),
      S(
        B('See who gets called', 'Mirá a quién se llama'),
        B('ask prints its name and gives the answer it was handed. Mark the calls that will not happen, and then run it.', 'ask imprime su nombre y da la respuesta que le pasaron. Marcá las llamadas que no van a ocurrir, y después correlo.'),
        'cat lessons/09/Circuit.java\njava lessons/09/Circuit.java',
        B('a, c, e, f, and then false true false. b and d are not there: && and || did not need them. With & the two are called.', 'a, c, e, f, y después false true false. b y d no están: && y || no los necesitaron. Con & se llama a los dos.'),
      ),
      S(
        B('Division and remainder', 'División y resto'),
        B('Quotients and remainders: with negatives, with a double and by zero. The last two divide by zero in different types.', 'Cocientes y restos: con negativos, con un double y por cero. Los dos últimos dividen por cero en tipos distintos.'),
        'cat lessons/09/Division.java\njava lessons/09/Division.java',
        B('3 -3, -1 1, 3.5, Infinity, and then an ArithmeticException with the message / by zero. The sign of % is the one of the left operand; a double divided by zero gives Infinity, and an int throws.', '3 -3, -1 1, 3.5, Infinity, y después una ArithmeticException con el mensaje / by zero. El signo de % es el del operando izquierdo; un double dividido por cero da Infinity, y un int tira.'),
      ),
      S(
        B('The roundings of Math', 'Los redondeos de Math'),
        B('Look at the type of each result: with a point it is a double. The last line is a ternary with an int on one side and a double on the other.', 'Mirá el tipo de cada resultado: con punto, es un double. La última línea es un ternario con un int de un lado y un double del otro.'),
        'cat lessons/09/Rounding.java\njava lessons/09/Rounding.java',
        B('3 -2, -3.0 -2.0, 2.0 4.0 and 1.0. round goes up when it is halfway, also with negatives, and gives a long; rint goes to the even one and gives a double. The ternary has one type for both sides, double, so the 1 comes out as 1.0.', '3 -2, -3.0 -2.0, 2.0 4.0 y 1.0. round va hacia arriba cuando está justo en el medio, también con negativos, y da un long; rint va al par y da un double. El ternario tiene un solo tipo para los dos lados, double, así que el 1 sale como 1.0.'),
      ),
      S(
        B('One = where two were needed', 'Un = donde hacían falta dos'),
        B('An assignment is an expression too: it gives the value it stored. Say why the compiler refuses it inside this if, and why it refuses the last line.', 'Una asignación también es una expresión: da el valor que guardó. Decí por qué el compilador la rechaza adentro de este if, y por qué rechaza la última línea.'),
        'cat lessons/09/AssignIf.java\njavac -d /tmp/out lessons/09/AssignIf.java',
        B('2 errors. int cannot be converted to boolean: copies = 5 gives 5, and an if needs a boolean. And possible lossy conversion from long to int: Math.round of a double gives a long.', '2 errores. int cannot be converted to boolean: copies = 5 da 5, y un if necesita un boolean. Y possible lossy conversion from long to int: Math.round de un double da un long.'),
      ),
      check(9, 6),
      LEAVE,
    ],
    'jls-evaluation',
  );

  // 10 Building text
  add(
    'text',
    'builder',
    [
      F(
        B('A text that does change', 'Un texto que sí cambia'),
        [
          M('First, what you already know: concat answers with another String and does not touch the one of s. Nobody kept the answer, so s still reads Du.', 'Primero, lo que ya sabés: concat contesta con otro String y no toca el de s. Nadie guardó la respuesta, así que s sigue leyendo Du.', { after: 4, mark: ['s->', '@2'] }),
          M('A StringBuilder is another class: an object with characters inside that can be changed.', 'Un StringBuilder es de otra clase: un objeto con caracteres adentro que se pueden cambiar.', { after: 7, mark: ['b', 'b->'] }),
          M('append writes in that same object. No new object appeared and nobody had to store anything: the text inside the box is another one.', 'append escribe en ese mismo objeto. No apareció ningún objeto nuevo y nadie tuvo que guardar nada: el texto de adentro de la caja es otro.', { after: 8, mark: ['b->'] }),
          M('Du, and then Dune.', 'Du, y después Dune.', { after: 9, mark: ['out'] }),
        ],
        B('The methods of String answer with another object; append, insert, delete, replace and reverse of StringBuilder change their own.', 'Los métodos de String contestan con otro objeto; append, insert, delete, replace y reverse de StringBuilder cambian el suyo.'),
      ),
      F(
        B('A chain over one object', 'Una cadena sobre un solo objeto'),
        [
          M('a points at a StringBuilder.', 'a apunta a un StringBuilder.', { after: 4, mark: ['a', 'a->'] }),
          M('append changes the object and answers with an arrow to that same object. b receives it: two names for one StringBuilder.', 'append cambia el objeto y contesta con una flecha hacia ese mismo objeto. b la recibe: dos nombres para un solo StringBuilder.', { after: 5, mark: ['a', 'b', 'a->'] }),
          M('What changes through b is seen through a.', 'Lo que cambia por b se ve por a.', { after: 6, mark: ['a->'] }),
          M('a prints * Dune!, and a == b is true.', 'a imprime * Dune!, y a == b es true.', { after: 8, mark: ['out'] }),
        ],
        B('In a chain over a StringBuilder every call works on the same object. In a chain over a String every call works on the answer of the previous one.', 'En una cadena sobre un StringBuilder, cada llamada trabaja sobre el mismo objeto. En una cadena sobre un String, cada llamada trabaja sobre la respuesta de la anterior.'),
      ),
      F(
        B('The margin of a text block', 'El margen de un bloque de texto'),
        [
          M('A text block starts with three quotes and a change of line. Its lines are indented to look tidy in the code, and that indentation is not part of the text. The compiler looks for the line with fewest spaces in front, and counts the one of the closing mark: 8.', 'Un bloque de texto empieza con tres comillas y un cambio de línea. Sus líneas llevan sangría para quedar prolijas en el código, y esa sangría no es parte del texto. El compilador busca la línea con menos espacios adelante, y cuenta la de la marca de cierre: 8.', { start: true, mark: ['#margin'] }),
          M('Every line loses those 8. What is over stays: the 2 spaces of the second line. And every change of line is a \\n, the last one too, because the closing mark is on a line of its own.', 'Cada línea pierde esos 8. Lo que sobra queda: los 2 espacios de la segunda línea. Y cada cambio de línea es un \\n, también el último, porque la marca de cierre está en una línea propia.', { after: 3, mark: ['#result', 'card->'] }),
          M('It is a String like any other: print writes it as it is.', 'Es un String como cualquier otro: print lo escribe tal cual.', { after: 7, mark: ['out'] }),
        ],
        B('The line with fewest spaces in front decides the margin, and the line of the closing mark counts when it is alone. If the mark follows the text, there is no last \\n.', 'La línea con menos espacios adelante decide el margen, y la de la marca de cierre cuenta cuando está sola. Si la marca va pegada al texto, no hay último \\n.'),
      ),
    ],
    B('In the second scene, change the class of the text and count the objects. In the third one, move the closing mark and say how many spaces each line keeps.', 'En la segunda escena, cambiá la clase del texto y contá los objetos. En la tercera, mové la marca de cierre y decí cuántos espacios conserva cada línea.'),
    [
      Q(
        B('a and b are two different StringBuilder objects, both with the text Dune. What does a.equals(b) give?', 'a y b son dos objetos StringBuilder distintos, los dos con el texto Dune. ¿Qué da a.equals(b)?'),
        [B('true, because equals compares the characters', 'true, porque equals compara los caracteres'), B('false, because it only compares the object', 'false, porque solo compara el objeto'), B('It does not compile: it has no equals', 'No compila: no tiene equals')],
        1,
        B('StringBuilder does not define an equals of its own: it uses the one of Object, which is true only for the same object. To compare the texts, compare their toString(), or use compareTo.', 'StringBuilder no define un equals propio: usa el de Object, que es true solo para el mismo objeto. Para comparar los textos, compará sus toString(), o usá compareTo.'),
        [B('The equals that compares characters is the one of String. StringBuilder does not have it.', 'El equals que compara caracteres es el de String. StringBuilder no lo tiene.'), null, B('Every class has an equals: the one it defines, or the one it inherits from Object.', 'Toda clase tiene un equals: el que define, o el que hereda de Object.')],
      ),
      Q(
        ASK,
        [prints('abc abc'), prints('abcd abcd'), prints('abce abcd'), prints('abc abcd')],
        3,
        B('toString makes a String with what the builder has at that moment: abc. The next append changes the builder and not that String. And s.concat answers with another String, which nobody kept.', 'toString hace un String con lo que el StringBuilder tiene en ese momento: abc. El append siguiente cambia el StringBuilder y no ese String. Y s.concat contesta con otro String, que nadie guardó.'),
        [B('The second append did change the object of b: it does not need an assignment.', 'El segundo append sí cambió el objeto de b: no necesita una asignación.'), B('s is a String of its own, made before the d. Nothing changes it afterwards.', 's es un String propio, hecho antes de la d. Nada lo cambia después.'), B('concat does not change s. To have the e, the line would need s = s.concat("e").', 'concat no cambia s. Para tener la e, la línea necesitaría s = s.concat("e").'), null],
        'control/10/c1',
      ),
      Q(
        ASK,
        [prints('9'), prints('10'), prints('7'), prints('25')],
        0,
        B('The margin is 8 spaces. What is left is one, a \\n and two spaces with two: 3 + 1 + 5 is 9. The closing mark follows the text, so there is no last \\n.', 'El margen es de 8 espacios. Queda one, un \\n y dos espacios con two: 3 + 1 + 5 es 9. La marca de cierre va pegada al texto, así que no hay último \\n.'),
        [null, B('That would count a \\n at the end. It is there only when the closing mark has its own line.', 'Eso contaría un \\n al final. Está solo cuando la marca de cierre tiene su propia línea.'), B('The two spaces in front of two are beyond the margin: they stay in the text.', 'Los dos espacios de adelante de two pasan el margen: quedan en el texto.'), B('The spaces of the margin are not part of the String: the compiler takes them away.', 'Los espacios del margen no son parte del String: el compilador los saca.')],
        'control/10/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('A piece of a text', 'Un pedazo de un texto'),
        B('substring receives where it starts and where it ends, and the end is not included. Number the letters of library from 0 and say what each line prints.', 'substring recibe dónde empieza y dónde termina, y el final no se incluye. Numerá las letras de library desde 0 y decí qué imprime cada línea.'),
        'cat lessons/10/Slices.java\njava lessons/10/Slices.java',
        B('bra, 3, 3 l, true, and then a StringIndexOutOfBoundsException. substring(2, 5) has 5 - 2 letters; substring(7) starts right after the last one and is empty; 9 is beyond the end.', 'bra, 3, 3 l, true, y después una StringIndexOutOfBoundsException. substring(2, 5) tiene 5 - 2 letras; substring(7) empieza justo después de la última y está vacío; 9 se pasa del final.'),
      ),
      S(
        B('Clean and join', 'Limpiar y unir'),
        B('Six methods of String. Each one answers with something new, and raw never changes.', 'Seis métodos de String. Cada uno contesta con algo nuevo, y raw nunca cambia.'),
        'cat lessons/10/Clean.java\njava lessons/10/Clean.java',
        B('[Dune], false true, june, and a-b-c abab. isBlank is true for a text with nothing but white space.', '[Dune], false true, june, y a-b-c abab. isBlank es true para un texto que solo tiene espacios en blanco.'),
      ),
      S(
        B('One object, five changes', 'Un objeto, cinco cambios'),
        B('Every call works on the same line. Keep the text on paper and change it with each one: delete and replace do not include their end either.', 'Cada llamada trabaja sobre el mismo line. Llevá el texto en papel y cambialo con cada una: delete y replace tampoco incluyen su final.'),
        'cat lessons/10/Builder.java\njava lessons/10/Builder.java',
        B('* Dune 310, June 310 8, and 013 enuJ. reverse changed the object as well: it did not make a copy.', '* Dune 310, June 310 8, y 013 enuJ. reverse también cambió el objeto: no hizo una copia.'),
      ),
      S(
        B('Two builders with the same text', 'Dos StringBuilder con el mismo texto'),
        B('Three ways of comparing them. Say which ones look at the characters.', 'Tres formas de compararlos. Decí cuáles miran los caracteres.'),
        'cat lessons/10/Equal.java\njava lessons/10/Equal.java',
        B('false, true and 0. equals is the one of Object; the String of each one has an equals that compares characters; and compareTo gives 0 when the texts are the same.', 'false, true y 0. equals es el de Object; el String de cada uno tiene un equals que compara caracteres; y compareTo da 0 cuando los textos son iguales.'),
      ),
      S(
        B('Three text blocks', 'Tres bloques de texto'),
        B('The program prints the length of each block and then its text, with a dot for each space and a bar at its end. In the third one, a \\ at the end of a line joins it to the next one, and \\s is a space that is not taken away.', 'El programa imprime el largo de cada bloque y después su texto, con un punto por cada espacio y una barra al final. En el tercero, una \\ al final de una línea la une con la siguiente, y \\s es un espacio que no se saca.'),
        'cat lessons/10/Blocks.java\njava lessons/10/Blocks.java',
        B('11 10 11. The bar shows where each one ends: on a line of its own in the first and the third, which end in \\n, and beside the 310 in the second. In the third one, Dune and 310 share a line, and the two \\s survive at its end.', '11 10 11. La barra muestra dónde termina cada uno: en una línea propia en el primero y el tercero, que terminan en \\n, y al lado del 310 en el segundo. En el tercero, Dune y 310 comparten una línea, y los dos \\s sobreviven al final.'),
      ),
      S(
        B('The opening line', 'La línea de apertura'),
        B('A block with everything on one line. Compile it.', 'Un bloque con todo en una sola línea. Compilalo.'),
        'cat lessons/10/Opening.java\njavac -d /tmp/out lessons/10/Opening.java',
        B('illegal text block open delimiter sequence, missing line terminator, twice: after the three quotes nothing can follow but a change of line, and javac also reads the closing ones as an opening.', 'illegal text block open delimiter sequence, missing line terminator, dos veces: después de las tres comillas no puede venir nada más que un cambio de línea, y javac lee también las de cierre como una apertura.'),
      ),
      check(10, 6),
      LEAVE,
    ],
    'api-stringbuilder',
  );

  // 11 Dates that do not change
  add(
    'dates',
    'timeline',
    [
      F(
        B('The date that did not move', 'La fecha que no se movió'),
        [
          M('LocalDate.of creates a date: year, month and day. Months start at 1, so 3 is March. Below the heap there is a timeline, with a mark for each date the program makes.', 'LocalDate.of crea una fecha: año, mes y día. Los meses empiezan en 1, así que 3 es marzo. Debajo del montón hay una línea de tiempo, con una marca por cada fecha que hace el programa.', { after: 5, mark: ['lent', '#2026-03-09'] }),
          M('plusDays(14) makes another date, 14 days later. Nobody keeps it, as with the methods of a String.', 'plusDays(14) hace otra fecha, 14 días después. Nadie la guarda, igual que con los métodos de un String.', { after: 6, mark: ['@2', '#2026-03-23'] }),
          M('lent is where it was: it prints 2026-03-09.', 'lent está donde estaba: imprime 2026-03-09.', { after: 7, mark: ['lent->', 'out'] }),
          M('Now the answer goes to due. The first date does not move; what changes is that a variable holds the second one.', 'Ahora la respuesta va a due. La primera fecha no se mueve; lo que cambia es que una variable guarda la segunda.', { after: 8, mark: ['due', '#2026-03-23'] }),
          M('It prints 2026-03-23.', 'Imprime 2026-03-23.', { after: 9, mark: ['out'] }),
        ],
        B('LocalDate, LocalTime and LocalDateTime are immutable. Whatever adds or subtracts answers with another object, and if nobody keeps it, it is lost.', 'LocalDate, LocalTime y LocalDateTime son inmutables. Lo que suma o resta contesta con otro objeto, y si nadie lo guarda, se pierde.'),
      ),
      F(
        B('Months do not all measure the same', 'No todos los meses miden lo mismo'),
        [
          M('end is 31 January.', 'end es el 31 de enero.', { after: 5, mark: ['end', '#2026-01-31'] }),
          M('One month later would be 31 February, which does not exist. plusMonths does not fail and does not go on into March: it stays on the last valid day, 28 February.', 'Un mes después sería el 31 de febrero, que no existe. plusMonths no falla ni sigue de largo hacia marzo: se queda en el último día válido, el 28 de febrero.', { after: 6, mark: ['one', '#2026-02-28'] }),
          M('From there, another month: 28 March. The 31 was lost on the way, because one does not remember where it came from.', 'Desde ahí, otro mes: el 28 de marzo. El 31 se perdió en el camino, porque one no recuerda de dónde vino.', { after: 7, mark: ['two', '#2026-03-28'] }),
          M('2026-02-28 and 2026-03-28.', '2026-02-28 y 2026-03-28.', { after: 9, mark: ['out'] }),
        ],
        B('Adding months keeps the day when it exists and, when it does not, takes the last one of the month. Creating a date that does not exist is another thing: that throws.', 'Sumar meses conserva el día cuando existe y, cuando no, toma el último del mes. Crear una fecha que no existe es otra cosa: eso tira una excepción.'),
      ),
      F(
        B('Two ways of measuring time', 'Dos formas de medir el tiempo'),
        [
          M('a is a LocalDateTime: a date with its hour.', 'a es un LocalDateTime: una fecha con su hora.', { after: 5, mark: ['a', 'a->'] }),
          M('A Period is an amount of days, months and years: P2D, two days. It moves the date and leaves the hour alone.', 'Un Period es una cantidad de días, meses y años: P2D, dos días. Mueve la fecha y deja la hora como está.', { after: 7, mark: ['b', '#2026-03-11T10:00'] }),
          M('A Duration is an amount of exact time, in seconds: PT36H, 36 hours. It crosses midnight and moves both.', 'Una Duration es una cantidad de tiempo exacto, en segundos: PT36H, 36 horas. Cruza la medianoche y mueve las dos cosas.', { after: 9, mark: ['c', '#2026-03-10T22:00'] }),
          M('A LocalDateTime accepts both, because it has a date and an hour.', 'Un LocalDateTime acepta las dos, porque tiene fecha y hora.', { after: 10, mark: ['out'] }),
        ],
        B('Period for the calendar, Duration for the clock. A LocalDate only accepts a Period and a LocalTime only a Duration: the other one throws while the program runs.', 'Period para el calendario, Duration para el reloj. Un LocalDate solo acepta un Period y un LocalTime solo una Duration: la otra tira una excepción mientras el programa corre.'),
      ),
    ],
    B('In the second scene, add two months at once and compare. In the third one, take the hour away from a and say which line stops the program.', 'En la segunda escena, sumá dos meses de una vez y compará. En la tercera, sacale la hora a a y decí qué línea detiene el programa.'),
    [
      Q(
        B('day is a LocalDate. Which of these can be added to it with day.plus(...)?', 'day es un LocalDate. ¿Cuál de estos se le puede sumar con day.plus(...)?'),
        [B('Duration.ofDays(1), because it is one day', 'Duration.ofDays(1), porque es un día'), B('Both: a day is a day in the two classes', 'Los dos: un día es un día en las dos clases'), B('Period.ofDays(1), an amount of calendar days', 'Period.ofDays(1), una cantidad de días del calendario')],
        2,
        B('A LocalDate has days, months and years, and that is what a Period adds. A Duration adds seconds, even when it is created with ofDays, and a LocalDate has none.', 'Un LocalDate tiene días, meses y años, y eso es lo que suma un Period. Una Duration suma segundos, aunque se cree con ofDays, y un LocalDate no tiene.'),
        [B('That Duration is 86400 seconds. The LocalDate has no seconds: UnsupportedTemporalTypeException.', 'Esa Duration son 86400 segundos. El LocalDate no tiene segundos: UnsupportedTemporalTypeException.'), B('They measure different things: a Period, days of the calendar; a Duration, exact time.', 'Miden cosas distintas: un Period, días del calendario; una Duration, tiempo exacto.'), null],
      ),
      Q(
        ASK,
        [prints('2026-03-01'), prints('2026-02-28'), prints('2026-03-03'), R('It throws DateTimeException', 'Tira DateTimeException', { kind: 'throws', exception: 'java.time.DateTimeException' })],
        1,
        B('plusMonths(1) from 31 January stays on the last valid day of February, the 28th, and d keeps it. plusDays(1) answers with 1 March, and nobody keeps that one.', 'plusMonths(1) desde el 31 de enero se queda en el último día válido de febrero, el 28, y d lo guarda. plusDays(1) contesta con el 1 de marzo, y ese no lo guarda nadie.'),
        [B('That would need d = d.plusDays(1). Without the assignment, the answer is lost.', 'Para eso haría falta d = d.plusDays(1). Sin la asignación, la respuesta se pierde.'), null, B('The days that do not fit in February are not carried to March: the day is adjusted to the last valid one.', 'Los días que no entran en febrero no pasan a marzo: el día se ajusta al último válido.'), B('LocalDate.of throws with a day that does not exist. plusMonths adjusts the day.', 'LocalDate.of tira la excepción con un día que no existe. plusMonths ajusta el día.')],
        'control/11/c1',
      ),
      Q(
        ASK,
        [prints('2026-04-19'), prints('2026-04-09'), noCompile, prints('2026-03-19')],
        3,
        B('ofMonths and ofDays are static: each one makes a new Period and knows nothing of the previous one. The last one wins, so p is 10 days, not 1 month and 10 days.', 'ofMonths y ofDays son estáticos: cada uno hace un Period nuevo y no sabe nada del anterior. Gana el último, así que p son 10 días, no 1 mes y 10 días.'),
        [B('For a month and ten days, Period.of(0, 1, 10), or Period.ofMonths(1).plusDays(10).', 'Para un mes y diez días, Period.of(0, 1, 10), o Period.ofMonths(1).plusDays(10).'), B('The one that is left is the last, ofDays(10). The month is the one that disappears.', 'El que queda es el último, ofDays(10). El que desaparece es el mes.'), B('It compiles: a static method can be called through an object, which is ignored.', 'Compila: un método estático se puede llamar a través de un objeto, que se ignora.'), null],
        'control/11/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Add and subtract', 'Sumar y restar'),
        B('The same date all along. Say what each line prints; the last one adds two hours to 23:30, with no date to carry them to.', 'La misma fecha todo el tiempo. Decí qué imprime cada línea; la última le suma dos horas a las 23:30, sin una fecha a la que pasarlas.'),
        'cat lessons/11/Shift.java\njava lessons/11/Shift.java',
        B('2026-01-31, then 2026-02-28 2025-12-31, then 01:30: a LocalTime goes past midnight and starts again.', '2026-01-31, después 2026-02-28 2025-12-31, después 01:30: un LocalTime pasa la medianoche y vuelve a empezar.'),
      ),
      S(
        B('A day that does not exist', 'Un día que no existe'),
        B('29 February in two years. The compiler accepts both lines: for it, they are three int.', 'El 29 de febrero en dos años. El compilador acepta las dos líneas: para él son tres int.'),
        'cat lessons/11/Invalid.java\njava lessons/11/Invalid.java',
        B("2024-02-29, and then a DateTimeException with the message Invalid date 'February 29' as '2026' is not a leap year.", "2024-02-29, y después una DateTimeException con el mensaje Invalid date 'February 29' as '2026' is not a leap year."),
      ),
      S(
        B('How Period and Duration are written', 'Cómo se escriben Period y Duration'),
        B('The distance between two dates and between two hours, and some amounts made by hand. P is for a period, and what comes after T is time.', 'La distancia entre dos fechas y entre dos horas, y algunas cantidades hechas a mano. P es de período, y lo que viene después de la T es tiempo.'),
        'cat lessons/11/Lengths.java\njava lessons/11/Lengths.java',
        B('P2M5D, P1M, P45D PT1H30M and PT-1H. The chain of two of gives only the second; 45 days are not turned into months; and from 9 to 8 the Duration is negative.', 'P2M5D, P1M, P45D PT1H30M y PT-1H. La cadena de dos of da solo el segundo; 45 días no se convierten en meses; y de 9 a 8 la Duration es negativa.'),
      ),
      S(
        B('The amount that does not go', 'La cantidad que no va'),
        B('An hour of opening: one line adds a Duration and the other a Period. Say which one can.', 'Una hora de apertura: una línea le suma una Duration y la otra un Period. Decí cuál puede.'),
        'cat lessons/11/WrongUnit.java\njava lessons/11/WrongUnit.java',
        B('15:00, which is 30 hours later without saying which day, and then an UnsupportedTemporalTypeException with the message Unsupported unit: Days.', '15:00, que es 30 horas después sin decir de qué día, y después una UnsupportedTemporalTypeException con el mensaje Unsupported unit: Days.'),
      ),
      S(
        B('No new', 'Sin new'),
        B('These classes are created with of, now or parse. Try with new.', 'Estas clases se crean con of, now o parse. Probá con new.'),
        'cat lessons/11/NoNew.java\njavac -d /tmp/out lessons/11/NoNew.java',
        B('constructor LocalDate in class LocalDate cannot be applied to given types. The class has no public constructor: its dates come from its static methods.', 'constructor LocalDate in class LocalDate cannot be applied to given types. La clase no tiene ningún constructor público: sus fechas salen de sus métodos estáticos.'),
      ),
      check(11, 5),
      LEAVE,
    ],
    'api-localdate',
  );

  // 12 An instant and a zone
  add(
    'zones',
    'clocks',
    [
      F(
        B('One instant, read on two clocks', 'Un instante, leído en dos relojes'),
        [
          M('An Instant is a point in time, the same for everybody. It is written in UTC, the clock of reference: the Z at the end says so. Below the heap there are two rulers over the same stretch of time, the one of UTC and the one of Rome.', 'Un Instant es un punto en el tiempo, el mismo para todos. Se escribe en UTC, el reloj de referencia: lo dice la Z del final. Debajo del montón hay dos reglas sobre el mismo tramo de tiempo, la de UTC y la de Roma.', { after: 5, mark: ['now', '#now', '#utc'] }),
          M('atZone reads that point on the clock of a zone. In January, Rome is one hour ahead of UTC: 18:00. That difference is the offset, +01:00.', 'atZone lee ese punto en el reloj de una zona. En enero, Roma está una hora adelante de UTC: las 18:00. Esa diferencia es el desfase, +01:00.', { after: [7, 2], mark: ['rome', '#rome', '#Europe/Rome'] }),
          M('A ZonedDateTime keeps the date and the hour, the offset and the zone. Its text shows the three.', 'Un ZonedDateTime guarda la fecha y la hora, el desfase y la zona. Su texto muestra las tres cosas.', { after: 10, mark: ['rome->', 'out'] }),
          M('It is another way of reading the same point: going back to Instant gives the one of the start, and equals says true.', 'Es otra forma de leer el mismo punto: volver a Instant da el del principio, y equals dice true.', { after: 12, mark: ['same', 'out'] }),
        ],
        B('An Instant is a point; a zone says which hour its clock shows at that point. The offset is not of the zone but of the zone at that moment.', 'Un Instant es un punto; una zona dice qué hora muestra su reloj en ese punto. El desfase no es de la zona sino de la zona en ese momento.'),
      ),
      F(
        B('The hour that does not exist', 'La hora que no existe'),
        [
          M('The night of 29 March 2026 in Rome. a is 01:30, still with offset +01:00.', 'La noche del 29 de marzo de 2026 en Roma. a son las 01:30, todavía con desfase +01:00.', { after: [5, 2], mark: ['a', '#a'] }),
          M('Look at the ruler of Rome: after 01 comes 03. At 02:00 the clock jumps to 03:00, and there is no mark for 02.', 'Mirá la regla de Roma: después de la 01 viene la 03. A las 02:00 el reloj salta a las 03:00, y no hay marca para las 02.', { after: [5, 2], mark: ['#Europe/Rome'] }),
          M('Line 8 asks for 02:30 that night. It does not fail: it moves the hour forward by the length of the jump, and gives 03:30 with offset +02:00.', 'La línea 8 pide las 02:30 de esa noche. No falla: corre la hora hacia adelante lo que mide el salto, y da las 03:30 con desfase +02:00.', { after: [8, 2], mark: ['b', '#b'] }),
          M('The printed text is not the one that was asked for.', 'El texto impreso no es el que se pidió.', { after: 12, mark: ['b->', 'out'] }),
        ],
        B('With daylight saving there is a night with an hour that does not exist and another with an hour that happens twice. Neither one throws an exception.', 'Con horario de verano hay una noche con una hora que no existe y otra con una hora que pasa dos veces. Ninguna de las dos tira una excepción.'),
      ),
      F(
        B('One day is not 24 hours', 'Un día no son 24 horas'),
        [
          M('a is noon of 28 March, the day before the jump.', 'a es el mediodía del 28 de marzo, el día antes del salto.', { after: [5, 2], mark: ['a', '#a'] }),
          M('plusDays(1) works with the calendar: next day, same hour on the clock. That night had one hour less, so only 23 hours went by.', 'plusDays(1) trabaja con el calendario: día siguiente, misma hora en el reloj. Esa noche tuvo una hora menos, así que pasaron solo 23 horas.', { after: 8, mark: ['b', '#b'] }),
          M('plusHours(24) works with the instant: exactly 24 hours later on the ruler of UTC. On the clock of Rome it is 13:00.', 'plusHours(24) trabaja con el instante: exactamente 24 horas después en la regla de UTC. En el reloj de Roma son las 13:00.', { after: 9, mark: ['c', '#c'] }),
          M('12 and 13: same start, and two different hours.', '12 y 13: el mismo punto de partida, y dos horas distintas.', { after: 11, mark: ['out'] }),
        ],
        B('Days, and a Period, move the calendar and keep the hour of the clock. Hours, and a Duration, move the instant. They differ only when a change of hour is in between.', 'Los días, y un Period, mueven el calendario y conservan la hora del reloj. Las horas, y una Duration, mueven el instante. Difieren solo cuando hay un cambio de hora en el medio.'),
      ),
    ],
    B('Change the month or the night in each scene. Before each step, find on the ruler of Rome the hour that is about to come out.', 'Cambiá el mes o la noche en cada escena. Antes de cada paso, buscá en la regla de Roma la hora que está por salir.'),
    [
      Q(
        B('The clock of a zone jumps forward one hour tonight. zdt is a ZonedDateTime at noon today, in that zone. How many hours are there from zdt to zdt.plusDays(1)?', 'El reloj de una zona salta una hora hacia adelante esta noche. zdt es un ZonedDateTime de hoy al mediodía, en esa zona. ¿Cuántas horas hay de zdt a zdt.plusDays(1)?'),
        [B('23: it is noon again, and the night was shorter', '23: es otra vez mediodía, y la noche fue más corta'), B('24: a day always has 24 hours', '24: un día siempre tiene 24 horas'), B('25: the hour that was jumped is added', '25: se suma la hora que se saltó')],
        0,
        B('plusDays keeps the hour of the clock: noon tomorrow. In between there is one hour that did not exist, so the real time is 23 hours.', 'plusDays conserva la hora del reloj: mañana al mediodía. En el medio hay una hora que no existió, así que el tiempo real son 23 horas.'),
        [null, B('A Duration of one day is always 24 hours. A day of the calendar, in a zone with changes of hour, is not.', 'Una Duration de un día son siempre 24 horas. Un día del calendario, en una zona con cambios de hora, no.'), B('The 25 hours come in the other change, when the clock goes back and one hour is repeated.', 'Las 25 horas salen en el otro cambio, cuando el reloj vuelve atrás y una hora se repite.')],
      ),
      Q(
        ASK,
        [R('It prints true and then true', 'Imprime true y después true', { kind: 'prints', out: 'true\ntrue\n' }), R('It prints true and then false', 'Imprime true y después false', { kind: 'prints', out: 'true\nfalse\n' }), R('It prints false and then true', 'Imprime false y después true', { kind: 'prints', out: 'false\ntrue\n' }), R('It prints false and then false', 'Imprime false y después false', { kind: 'prints', out: 'false\nfalse\n' })],
        2,
        B('a and b are the same instant read on two clocks: 18:00 in Rome, 12:00 in Lima. isEqual compares the instants: true. equals also compares the hour, the offset and the zone: false.', 'a y b son el mismo instante leído en dos relojes: 18:00 en Roma, 12:00 en Lima. isEqual compara los instantes: true. equals compara también la hora, el desfase y la zona: false.'),
        [B('equals asks for the same date, hour, offset and zone. Here the zone is another one.', 'equals pide la misma fecha, hora, desfase y zona. Acá la zona es otra.'), B('It is the other way round: isEqual is the one that only looks at the instant.', 'Es al revés: la que mira solo el instante es isEqual.'), null, B('withZoneSameInstant keeps the instant, as its name says: isEqual is true.', 'withZoneSameInstant conserva el instante, como dice su nombre: isEqual es true.')],
        'control/12/c1',
      ),
      Q(
        ASK,
        [R('It prints 1 February and then 28 February', 'Imprime el 1 de febrero y después el 28 de febrero', { kind: 'prints', out: '2026-02-01T00:00:00Z\n2026-02-28T00:00:00Z\n' }), R('It prints one line and then throws UnsupportedTemporalTypeException', 'Imprime una línea y después tira UnsupportedTemporalTypeException', { kind: 'throws', exception: 'java.time.temporal.UnsupportedTemporalTypeException', out: '2026-02-01T00:00:00Z\n' }), R('It throws UnsupportedTemporalTypeException and prints nothing', 'Tira UnsupportedTemporalTypeException y no imprime nada', { kind: 'throws', exception: 'java.time.temporal.UnsupportedTemporalTypeException', out: '' }), noCompile],
        1,
        B('An Instant accepts units up to DAYS, which for it are 24 exact hours. A month does not have a fixed length, and an Instant has no calendar to look it up in: MONTHS throws.', 'Un Instant acepta unidades hasta DAYS, que para él son 24 horas exactas. Un mes no tiene un largo fijo, y un Instant no tiene un calendario donde mirarlo: MONTHS tira la excepción.'),
        [B('That is what a ZonedDateTime or a LocalDate would do. An Instant does not know about months.', 'Eso es lo que haría un ZonedDateTime o un LocalDate. Un Instant no sabe de meses.'), null, B('DAYS is one of the units an Instant accepts: line 8 works, and line 9 prints.', 'DAYS es una de las unidades que acepta un Instant: la línea 8 funciona, y la 9 imprime.'), B('plus accepts any ChronoUnit when compiling. Whether the object supports it is seen while running.', 'plus acepta cualquier ChronoUnit al compilar. Si el objeto la admite se ve al correr.')],
        'control/12/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('From one zone to another', 'De una zona a otra'),
        B('Two ways of changing the zone of a ZonedDateTime. Say which one keeps the instant and which one keeps the hour that is written.', 'Dos formas de cambiarle la zona a un ZonedDateTime. Decí cuál conserva el instante y cuál conserva la hora escrita.'),
        'cat lessons/12/Convert.java\njava lessons/12/Convert.java',
        B('12:00-05:00 in Lima with withZoneSameInstant, 18:00-05:00 with withZoneSameLocal, which is another instant, and then the point in UTC: 2026-01-15T17:00:00Z.', '12:00-05:00 en Lima con withZoneSameInstant, 18:00-05:00 con withZoneSameLocal, que es otro instante, y después el punto en UTC: 2026-01-15T17:00:00Z.'),
      ),
      S(
        B('One day and 24 hours', 'Un día y 24 horas'),
        B('The two sums of the model, and the Duration that measures how much time really went by.', 'Las dos sumas del modelo, y la Duration que mide cuánto tiempo pasó de verdad.'),
        'cat lessons/12/NextDay.java\njava lessons/12/NextDay.java',
        B('12:00 13:00, PT23H and true: that day had 23 hours, and a Period of one day does the same as plusDays(1).', '12:00 13:00, PT23H y true: ese día tuvo 23 horas, y un Period de un día hace lo mismo que plusDays(1).'),
      ),
      S(
        B('The hour that happens twice', 'La hora que pasa dos veces'),
        B('First the night of October, and in the last line the one of March. Say which hour the clock shows after adding one hour to 02:30.', 'Primero la noche de octubre, y en la última línea la de marzo. Decí qué hora muestra el reloj después de sumarle una hora a las 02:30.'),
        'cat lessons/12/Twice.java\njava lessons/12/Twice.java',
        B('02:30 02:30, +02:00 +01:00 and 03:30. The same hour twice, with another offset; and the 02:30 of March, which does not exist, moved to 03:30.', '02:30 02:30, +02:00 +01:00 y 03:30. La misma hora dos veces, con otro desfase; y las 02:30 de marzo, que no existen, corridas a las 03:30.'),
      ),
      S(
        B('Equal in what', 'Iguales en qué'),
        B('The same instant in Rome and in UTC, compared in three ways.', 'El mismo instante en Roma y en UTC, comparado de tres maneras.'),
        'cat lessons/12/Compare.java\njava lessons/12/Compare.java',
        B('false, true and true: equals looks at the hour and the zone as well; isEqual, and the two Instant, only at the point.', 'false, true y true: equals mira también la hora y la zona; isEqual, y los dos Instant, solo el punto.'),
      ),
      S(
        B('What an Instant can add', 'Qué puede sumar un Instant'),
        B('One day and one month. The day goes over the change of hour in Rome: say whether that matters to an Instant.', 'Un día y un mes. El día pasa por encima del cambio de hora de Roma: decí si eso le importa a un Instant.'),
        'cat lessons/12/Units.java\njava lessons/12/Units.java',
        B('2026-03-29T11:00:00Z, 24 exact hours later, and then an UnsupportedTemporalTypeException with the message Unsupported unit: Months.', '2026-03-29T11:00:00Z, 24 horas exactas después, y después una UnsupportedTemporalTypeException con el mensaje Unsupported unit: Months.'),
      ),
      check(12, 5),
      LEAVE,
    ],
    'api-zoneddatetime',
  );

  // 13 Deciding
  add(
    'deciding',
    'branches',
    [
      F(
        B('One way out of several', 'Un camino entre varios'),
        [
          M('days is 20. On the right, the way: each test in a box, with one exit for true and another for false.', 'days vale 20. A la derecha, el camino: cada condición en una caja, con una salida para true y otra para false.', { after: 3, mark: ['days', '#4'] }),
          M('20 > 30 is false. The pointer jumps over the first block and goes to the else, where there is another if.', '20 > 30 es false. El puntero salta por encima del primer bloque y va al else, donde hay otro if.', { after: 4, mark: ['line', '#4'] }),
          M('20 > 14 is true: it goes into this block.', '20 > 14 es true: entra en este bloque.', { after: 6, mark: ['#6', '#7'] }),
          M('It prints late, and the pointer jumps to the line after the whole chain. The last else is not even looked at.', 'Imprime late, y el puntero salta a la línea que sigue a toda la cadena. El último else ni se mira.', { after: 7, mark: ['line', '#7', 'out'] }),
        ],
        B('In a chain of if and else if, only the first block whose test is true runs. An else belongs to the nearest if that does not have one.', 'En una cadena de if y else if corre solo el primer bloque cuya condición es true. Un else es del if más cercano que no tenga uno.'),
      ),
      F(
        B('A switch that falls', 'Un switch que cae'),
        [
          M('week is 2. The switch evaluates it once and goes straight to the label with that value, case 2. It does not go through case 1.', 'week vale 2. El switch lo evalúa una sola vez y va directo a la etiqueta con ese valor, case 2. No pasa por case 1.', { after: 4, mark: ['#test', '#7'] }),
          M('It prints call. And nothing closes this case: with a colon, a label says where to enter, not where to leave.', 'Imprime call. Y nada cierra este caso: con dos puntos, una etiqueta dice por dónde entrar, no por dónde salir.', { after: 8, mark: ['line', '#7', 'out'] }),
          M('So execution falls into case 3 and prints fine too. Nobody compared week with 3.', 'Así que la ejecución cae en case 3 e imprime también fine. Nadie comparó week con 3.', { after: 10, mark: ['line', '#9', 'out'] }),
          M('break leaves the switch. Without it, default would have run as well.', 'break sale del switch. Sin él, también habría corrido default.', { after: 11, mark: ['line', '#9'] }),
        ],
        B('With a colon, execution goes on into the next case until a break or the end. With an arrow, only its case runs. The two forms cannot be mixed in one switch.', 'Con dos puntos, la ejecución sigue en el caso siguiente hasta un break o el final. Con flecha, corre solo su caso. Las dos formas no se pueden mezclar en un mismo switch.'),
      ),
      F(
        B('A switch that gives a value', 'Un switch que da un valor'),
        [
          M('Here the switch is an expression: it is on the right of an =, and it has to give a value. type is 2, and the label of the first case has two values.', 'Acá el switch es una expresión: está a la derecha de un =, y tiene que dar un valor. type vale 2, y la etiqueta del primer caso tiene dos valores.', { after: 4, mark: ['#test', '#5'] }),
          M('What is after the arrow is the value of the whole switch: 14.', 'Lo que está después de la flecha es el valor de todo el switch: 14.', { after: 5, mark: ['line', '#5'] }),
          M('It goes back to line 4, and only now days exists, with its 14.', 'Vuelve a la línea 4, y recién ahora existe days, con su 14.', { after: [4, 2], mark: ['days', 'line'] }),
          M('It prints 14.', 'Imprime 14.', { after: 12, mark: ['out'] }),
        ],
        B('A switch expression has to cover every value its selector can have; for an int or a String, that takes a default. A case with a block gives its value with yield.', 'Un switch que es expresión tiene que cubrir todos los valores que puede tener su selector; para un int o un String, eso pide un default. Un caso con bloque da su valor con yield.'),
      ),
    ],
    B('Separate the two if in the first scene, change the colons for arrows in the second one, and take out the default in the third one. Before each step, say where the pointer goes.', 'Separá los dos if en la primera escena, cambiá los dos puntos por flechas en la segunda y sacá el default en la tercera. Antes de cada paso, decí adónde va el puntero.'),
    [
      Q(
        B('type is an int. When does a switch expression over type need a default?', 'type es un int. ¿Cuándo necesita un default un switch que es expresión sobre type?'),
        [B('Never: with no match it gives 0', 'Nunca: si nada coincide, da 0'), B('Always: the cases cannot list every int', 'Siempre: los casos no pueden listar todos los int'), B('Only when it uses colons, not arrows', 'Solo cuando usa dos puntos, no flechas')],
        1,
        B('An expression has to have a value in every case. A few constants do not cover an int, so the compiler asks for a default. Over an enum, listing all its constants is enough.', 'Una expresión tiene que tener un valor en todos los casos. Unas pocas constantes no cubren un int, así que el compilador pide un default. Sobre un enum alcanza con listar todas sus constantes.'),
        [B('There is no value by default for an expression. If a value of type were left out, the program would not compile.', 'Una expresión no tiene un valor por defecto. Si quedara afuera un valor de type, el programa no compilaría.'), null, B('Covering every value is asked of the switch for being an expression, whatever sign follows its labels.', 'Cubrir todos los valores se le pide al switch por ser una expresión, sea cual sea el signo que sigue a sus etiquetas.')],
      ),
      Q(
        ASK,
        [prints('1'), prints('10'), prints('111'), prints('11')],
        3,
        B('No label is 5, so it enters at default, even though it is the first one: fee is 1. There is no break there, so it falls into case 1 and adds 10. That break leaves the switch: 11.', 'Ninguna etiqueta es 5, así que entra por default, aunque esté primero: fee vale 1. Ahí no hay break, así que cae en case 1 y suma 10. Ese break sale del switch: 11.'),
        [B('That would need a break after fee += 1. Without it, execution falls into the next case.', 'Para eso haría falta un break después de fee += 1. Sin él, la ejecución cae en el caso siguiente.'), B('It enters at default, not at case 1. What is in default runs first.', 'Entra por default, no por case 1. Primero corre lo que hay en default.'), B('The break of case 1 stops it before case 2.', 'El break de case 1 lo detiene antes de case 2.'), null],
        'control/13/c1',
      ),
      Q(
        ASK,
        [prints('14'), prints('0'), noCompile, prints('7')],
        2,
        B('The block of case 2 ends without giving a value: it needs a yield. The compiler asks for it in every case of a switch expression, also in the one that would not run.', 'El bloque de case 2 termina sin dar un valor: necesita un yield. El compilador lo pide en todos los casos de un switch que es expresión, también en el que no correría.'),
        [B('type is 1 and that case is right. But the compiler reads the whole switch before anything runs.', 'type vale 1 y ese caso está bien. Pero el compilador lee todo el switch antes de que algo corra.'), B('default is for the values with no label. And nothing runs here.', 'default es para los valores sin etiqueta. Y acá nada corre.'), null, B('A variable inside the block is not the value of the block. For that, yield extra.', 'Una variable de adentro del bloque no es el valor del bloque. Para eso, yield extra.')],
        'control/13/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Where it enters and how far it falls', 'Por dónde entra y hasta dónde cae'),
        B('The same switch with three values. Two labels share a body, default is in the middle, and there is only one break. Write what each day prints.', 'El mismo switch con tres valores. Dos etiquetas comparten cuerpo, default está en el medio, y hay un solo break. Escribí qué imprime cada día.'),
        'cat lessons/13/Falls.java\njava lessons/13/Falls.java',
        B('day 1: start. day 3: middle. day 9: other and middle: it enters at default and falls into case 3.', 'day 1: start. day 3: middle. day 9: other y middle: entra por default y cae en case 3.'),
      ),
      S(
        B('A switch in a return', 'Un switch en un return'),
        B('The selector is a String. One case has two values, another one a block with yield.', 'El selector es un String. Un caso tiene dos valores, otro un bloque con yield.'),
        'cat lessons/13/Rule.java\njava lessons/13/Rule.java',
        B('7 21 0. map is in no case, so it takes the default.', '7 21 0. map no está en ningún caso, así que toma el default.'),
      ),
      S(
        B('One block for all the cases', 'Un solo bloque para todos los casos'),
        B('case 1 declares fee and case 2 uses it. day is 2: say whether it compiles, and what it prints.', 'case 1 declara fee y case 2 la usa. day vale 2: decí si compila, y qué imprime.'),
        'cat lessons/13/Shared.java\njava lessons/13/Shared.java',
        B('5. The braces are the ones of the switch: fee can be used from its declaration to the last brace, and case 2 assigns it before reading it. With arrows, each case would have its own variables.', '5. Las llaves son las del switch: fee se puede usar desde su declaración hasta la última llave, y case 2 la asigna antes de leerla. Con flechas, cada caso tendría sus propias variables.'),
      ),
      S(
        B('The value that is missing', 'El valor que falta'),
        B('A switch expression over an enum with three constants, and two cases. type is BOOK, which does have its case.', 'Un switch que es expresión sobre un enum con tres constantes, y dos casos. type es BOOK, que sí tiene su caso.'),
        'cat lessons/13/Missing.java\njavac -d /tmp/out lessons/13/Missing.java',
        B('the switch expression does not cover all possible input values: MAP is missing. A case MAP or a default would do.', 'the switch expression does not cover all possible input values: falta MAP. Alcanza con un case MAP o con un default.'),
      ),
      S(
        B('What a label cannot be', 'Lo que una etiqueta no puede ser'),
        B('Two files that do not compile: one mixes arrow and colon; the other has a variable as a label, and a selector of type long.', 'Dos archivos que no compilan: uno mezcla flecha y dos puntos; el otro tiene una variable como etiqueta, y un selector de tipo long.'),
        'cat lessons/13/Mixed.java lessons/13/Labels.java\njavac -d /tmp/out lessons/13/Mixed.java\njavac -d /tmp/out lessons/13/Labels.java',
        B('different case kinds used in the switch. Then 2 errors: constant expression required, on limit but not on last, which is final and starts with a constant; and selector type long is not allowed. Neither are float, double or boolean.', 'different case kinds used in the switch. Después 2 errores: constant expression required, en limit pero no en last, que es final y arranca con una constante; y selector type long is not allowed. Tampoco se puede con float, double ni boolean.'),
      ),
      check(13, 6),
      LEAVE,
    ],
    'jls-switch',
  );

  // 14 Repeating
  add(
    'repeating',
    'turns',
    [
      F(
        B('One turn at a time', 'De a una vuelta'),
        [
          M('Line 4 has three parts. The first one runs only once: i starts at 1. Then the test, 1 <= 3: true, so there is a first turn. On the right, the count of the turns.', 'La línea 4 tiene tres partes. La primera corre una sola vez: i arranca en 1. Después la condición, 1 <= 3: true, así que hay una primera vuelta. A la derecha, la cuenta de las vueltas.', { after: 4, mark: ['i', '#1', '#test'] }),
          M('The body runs, and the pointer goes back up to line 4.', 'Corre el cuerpo, y el puntero vuelve a subir a la línea 4.', { after: 5, mark: ['total', 'line'] }),
          M('Now line 4 runs its third part, i++, and tests again: 2 <= 3. Second turn.', 'Ahora la línea 4 corre su tercera parte, i++, y vuelve a comprobar: 2 <= 3. Segunda vuelta.', { after: [4, 2], mark: ['i', '#2', '#test'] }),
          M('After the third turn i becomes 4, and 4 <= 3 is false: the loop ends. i goes away with it: its box is no longer in the frame.', 'Después de la tercera vuelta i pasa a 4, y 4 <= 3 es false: el bucle termina. i se va con él: su caja ya no está en el marco.', { after: [4, 4], mark: ['#test', '#3'] }),
          M('1 + 2 + 3: it prints 6.', '1 + 2 + 3: imprime 6.', { after: 7, mark: ['out'] }),
        ],
        B('for and while test before each turn, so they can run zero times. do while tests after it: it always runs at least once.', 'for y while comprueban antes de cada vuelta, así que pueden correr cero veces. do while comprueba después: corre siempre al menos una vez.'),
      ),
      F(
        B('A loop inside another', 'Un bucle adentro de otro'),
        [
          M('Two loops: the outer one, with i, has a name, outer. For each turn of i the inner one starts again, with j at 0.', 'Dos bucles: el de afuera, con i, tiene un nombre, outer. Por cada vuelta de i, el de adentro arranca de nuevo, con j en 0.', { after: 5, mark: ['i', 'j', '#1', '#1.1'] }),
          M('Turn 1.1 reaches line 9 and prints 0 0.', 'La vuelta 1.1 llega a la línea 9 e imprime 0 0.', { after: 9, mark: ['out', '#1.1'] }),
          M('In turn 1.2, j is 1, and the line that runs is continue outer. It cuts the inner loop and goes on with the next turn of the loop that has that name.', 'En la vuelta 1.2, j vale 1, y la línea que corre es continue outer. Corta el bucle de adentro y sigue con la vuelta siguiente del bucle que tiene ese nombre.', { after: 7, mark: ['line', '#1.2', '#1'] }),
          M('i is 1, and the inner loop will start again from 0.', 'i vale 1, y el bucle de adentro va a arrancar otra vez desde 0.', { after: [4, 2], mark: ['i', '#2'] }),
          M('Three turns of i, and in each one only j at 0 got to print.', 'Tres vueltas de i, y en cada una solo j en 0 llegó a imprimir.', { end: true, mark: ['out', '#3'] }),
        ],
        B('break ends a loop and continue ends a turn. Without a name they speak of the loop they are in; with one, of the loop that has it.', 'break termina un bucle y continue termina una vuelta. Sin nombre hablan del bucle en el que están; con nombre, del bucle que lo tiene.'),
      ),
      F(
        B('The variable of the enhanced for', 'La variable del for mejorado'),
        [
          M('An array with three int, and an enhanced for: in each turn, p receives a copy of the next box.', 'Un arreglo con tres int, y un for mejorado: en cada vuelta, p recibe una copia de la caja siguiente.', { after: 4, mark: ['p', 'pages[0]', '#1'] }),
          M('p = 0 changes the box of p, in the frame. The one of the array still has its 310.', 'p = 0 cambia la caja de p, en el marco. La del arreglo sigue con su 310.', { after: 5, mark: ['p', 'pages[0]'] }),
          M('Second turn: p receives a copy of the next box, 96.', 'Segunda vuelta: p recibe una copia de la caja siguiente, 96.', { after: [4, 2], mark: ['p', 'pages[1]', '#2'] }),
          M('It printed 0 three times, and pages[0] is still 310: the array did not change.', 'Imprimió 0 tres veces, y pages[0] sigue siendo 310: el arreglo no cambió.', { after: 8, mark: ['out', 'pages->'] }),
        ],
        B('The variable of an enhanced for is a copy of the element. Assigning it does not touch the array; to write in the array, an index is needed.', 'La variable de un for mejorado es una copia del elemento. Asignarla no toca el arreglo; para escribir en el arreglo hace falta un índice.'),
      ),
    ],
    B('In each scene, change the option under the model and say, before the last step, how many turns there will be and what it prints.', 'En cada escena, cambiá la opción que está debajo del modelo y decí, antes del último paso, cuántas vueltas va a haber y qué imprime.'),
    [
      Q(
        B('Which loop runs its body at least once, whatever its test says?', '¿Qué bucle corre su cuerpo al menos una vez, diga lo que diga su condición?'),
        [B('do while', 'do while'), B('while', 'while'), B('for', 'for')],
        0,
        B('do while goes into the body first and tests at the end of the turn. while and for test before the first turn: with false, they do not run at all.', 'do while entra primero en el cuerpo y comprueba al final de la vuelta. while y for comprueban antes de la primera: con false, no corren ni una vez.'),
        [null, B('while tests before going in. If the test is false from the start, there is no turn.', 'while comprueba antes de entrar. Si la condición es false desde el principio, no hay ninguna vuelta.'), B('The test of a for is evaluated before the first turn, right after its first part.', 'La condición de un for se evalúa antes de la primera vuelta, justo después de su primera parte.')],
      ),
      Q(
        ASK,
        [prints('6'), prints('9'), prints('0'), prints('3')],
        3,
        B('In each turn of i, the inner loop counts until j equals i, and continue outer goes on with the next i. That is 0 + 1 + 2 times: 3.', 'En cada vuelta de i, el bucle de adentro cuenta hasta que j es igual a i, y continue outer sigue con el i siguiente. Son 0 + 1 + 2 veces: 3.'),
        [B('6 is what a plain continue would give: it would skip only the turn in which j equals i, and count the other two.', '6 es lo que daría un continue sin nombre: saltaría solo la vuelta en la que j es igual a i, y contaría las otras dos.'), B('9 would be all the turns of the two loops. In every turn of i, the jump cuts some.', '9 serían todas las vueltas de los dos bucles. En cada vuelta de i, el salto corta algunas.'), B('With i at 0 it does not count any, but the loop goes on with 1 and 2. That would be break outer.', 'Con i en 0 no cuenta ninguna, pero el bucle sigue con 1 y con 2. Eso sería break outer.'), null],
        'control/14/c1',
      ),
      Q(
        ASK,
        [R('It never ends and prints nothing', 'No termina nunca y no imprime nada', { kind: 'timeout' }), prints('0'), noCompile, prints('1')],
        2,
        B('while (true) with no break never ends, and the compiler knows it: line 7 can never run. A statement that cannot be reached is an error, so nothing gets to run.', 'while (true) sin ningún break no termina nunca, y el compilador lo sabe: la línea 7 no puede correr jamás. Una sentencia inalcanzable es un error, así que nada llega a correr.'),
        [B('That is what would happen without line 7. With it, the program does not even compile.', 'Eso pasaría sin la línea 7. Con ella, el programa ni siquiera compila.'), B('For line 7 to print, the loop would have to end. There is no way out of it.', 'Para que la línea 7 imprima, el bucle tendría que terminar. No hay salida.'), null, B('The body would run again and again, not once. And line 7 stops the compiler first.', 'El cuerpo correría una y otra vez, no una sola. Y la línea 7 frena antes al compilador.')],
        'control/14/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Two jumps with a name', 'Dos saltos con nombre'),
        B('Rows and seats. Follow the two jumps on paper: one cuts a row, the other cuts everything.', 'Filas y asientos. Seguí los dos saltos en papel: uno corta una fila, el otro corta todo.'),
        'cat lessons/14/Labels.java\njava lessons/14/Labels.java',
        B('1 1 and 2 1. At seat 2 it goes on with the next row; in row 3 it leaves both loops before printing.', '1 1 y 2 1. En el asiento 2 sigue con la fila siguiente; en la fila 3 sale de los dos bucles antes de imprimir.'),
      ),
      S(
        B('Zero turns or one', 'Cero vueltas o una'),
        B('The same false test in a while and in a do while.', 'La misma condición false en un while y en un do while.'),
        'cat lessons/14/Once.java\njava lessons/14/Once.java',
        B('do 5, and then 6. The while printed nothing.', 'do 5, y después 6. El while no imprimió nada.'),
      ),
      S(
        B('A semicolon too many', 'Un punto y coma de más'),
        B('Look at the end of the line of the for, and say how many times turns++ runs.', 'Mirá el final de la línea del for, y decí cuántas veces corre turns++.'),
        'cat lessons/14/Semicolon.java\njava lessons/14/Semicolon.java',
        B('1. The ; is the whole body of the for: three empty turns. The block below is not part of the loop.', '1. El ; es todo el cuerpo del for: tres vueltas vacías. El bloque de abajo no es parte del bucle.'),
      ),
      S(
        B('Copies of numbers and copies of arrows', 'Copias de números y copias de flechas'),
        B('Two enhanced for: over an array of int and over an array of Book. Neither one uses an index. Say which change is seen afterwards.', 'Dos for mejorados: sobre un arreglo de int y sobre un arreglo de Book. Ninguno usa un índice. Decí qué cambio se ve después.'),
        'cat lessons/14/Shelf.java\njava lessons/14/Shelf.java',
        B('310 0. p is a copy of a number. b is a copy of an arrow, and through it the Book of the array is reached.', '310 0. p es una copia de un número. b es una copia de una flecha, y por ella se llega al Book del arreglo.'),
      ),
      S(
        B('Outside the loop', 'Afuera del bucle'),
        B('The variable of a for lives in its parentheses and in its body. Compile and see which line fails.', 'La variable de un for vive en sus paréntesis y en su cuerpo. Compilá y mirá qué línea falla.'),
        'cat lessons/14/Outside.java\njavac -d /tmp/out lessons/14/Outside.java',
        B('lessons/14/Outside.java:6: error: cannot find symbol, and below it, variable i.', 'lessons/14/Outside.java:6: error: cannot find symbol, y debajo, variable i.'),
      ),
      S(
        B('Lines that can never run', 'Líneas que no pueden correr nunca'),
        B('Two of them: one after a loop with no way out and one after a break. Find them before compiling.', 'Son dos: una después de un bucle sin salida y otra después de un break. Encontralas antes de compilar.'),
        'cat lessons/14/Dead.java\njavac -d /tmp/out lessons/14/Dead.java',
        B('unreachable statement, twice, on lines 6 and 12.', 'unreachable statement, dos veces, en las líneas 6 y 12.'),
      ),
      check(14, 6),
      LEAVE,
    ],
    'jls-loops',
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
    version: '0.5.0',
    kit: '0.3.0',
    exam: '1Z0-830',
    jdk: '21.0.13.1+2-LTS',
    image: 'eclipse-temurin:21.0.13.1_2-jdk-noble@sha256:94b1944cddd1829ecf6adec6f7b0dd9eb8727320d91309cf053ee9429baf5630',
    date: '2026-12-22',
    units,
    lessons,
    planned: plan.slice(lessons.length),
    faq,
    B,
  };
})();

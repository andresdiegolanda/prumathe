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
  // What to look at in the live viewer: a program of the lab and the step of its recording that the
  // text talks about, named as a beat names it. sees says what the text states, as a path and its
  // value (assets/lupas.js, look), and scripts/check.mjs compares it. show, when that program asks
  // for another drawing than the one of its lesson.
  const V = (en, es, program, see, sees = {}, show = null) => ({ where: 'visor', en, es, program, see, sees, ...(show ? { show } : {}) });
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
        B('The first time, this downloads the image of the JDK of the course and builds on it the two images of the kit, the one of the terminal and the one of the live viewer. Nothing is installed on your machine outside Docker.', 'La primera vez, esto descarga la imagen del JDK del curso y construye sobre ella las dos imágenes del kit, la de la terminal y la del visor en vivo. No se instala nada en tu máquina fuera de Docker.'),
        'docker compose build',
        B('The build ends without errors and names the two images, both java-certification-lab. A second run takes a moment: everything is already there.', 'El build termina sin errores y nombra las dos imágenes, las dos java-certification-lab. Una segunda corrida tarda un momento: ya está todo.'),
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
      S(
        B('Open the live viewer', 'Abrí el visor en vivo'),
        B('From the labs folder, on your machine. The kit brings a page that records a program of lessons and draws it as the models do, with the code that is in your folder. When the command ends, open http://127.0.0.1:18099. From the next lesson on, each lab says what to look at in it. The kit guide, labs/README.md, says how to stop it.', 'Desde la carpeta labs, en tu máquina. El kit trae una página que graba un programa de lessons y lo dibuja como los modelos, con el código que hay en tu carpeta. Cuando termine el comando, abrí http://127.0.0.1:18099. Desde la lección que sigue, cada laboratorio dice qué mirar ahí. La guía del kit, labs/README.md, dice cómo se frena.'),
        'docker compose up -d --wait visor',
        B('Two containers, recorder and visor, and both end as Healthy.', 'Dos contenedores, recorder y visor, y los dos terminan en Healthy.'),
        V('Choose Hello in lesson 00 and press Record. Walk to line 3: kit has its box in the frame of main, and what it holds is an arrow to "ready", on the heap. It is the drawing of the scenes, made now from your own run.', 'Elegí Hello en la lección 00 y tocá Grabar. Andá hasta la línea 3: kit tiene su caja en el marco de main, y lo que guarda es una flecha hacia "ready", en el montón. Es el dibujo de las escenas, hecho ahora con tu propia corrida.', '00/Hello.java', { after: 3, mark: ['kit', 'kit->'] }, { 'main.kit': '"ready" in the pool' }),
      ),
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
        V('When line 4 ends, the Book is already whole, with null and 0 in its two fields, before anybody writes in them. Lines 5 and 6 fill those boxes, and the arrow of book does not move.', 'Al terminar la línea 4, el Book ya está entero, con null y 0 en sus dos campos, antes de que nadie escriba en ellos. Las líneas 5 y 6 llenan esas cajas, y la flecha de book no se mueve.', '01/Arrow.java', { after: 4, mark: ['book.title', 'book.pages'] }, { 'main.book.title': 'null', 'main.book.pages': '0' }),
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
        V('After line 6 two arrows end at the same Member. It has a single box name, and it already leads to "Luz", for first too. "Ana" is still drawn, in grey: no box leads to it.', 'Después de la línea 6 hay dos flechas que terminan en el mismo Member. Tiene una sola caja name, y ya lleva a "Luz", también para first. "Ana" sigue dibujado, en gris: ninguna caja lleva a él.', '02/Alias.java', { after: 6, mark: ['first.name', 'second'] }, { 'main.first == main.second': 'true', 'main.second.name': '"Luz" in the pool' }),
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
        V('After line 9, with two frames open, l and loan stop pointing at the same place. Go on: when the frame of replace goes away, it takes the only arrow to the second Loan with it, and that box turns grey.', 'Después de la línea 9, con dos marcos abiertos, l y loan dejan de apuntar al mismo lugar. Seguí: cuando se va el marco de replace, se lleva la única flecha al segundo Loan, y esa caja se pone gris.', '03/Replace.java', { after: 9, mark: ['l', 'loan'] }, { 'replace.l == main.loan': 'false', 'main.loan.days': '7' }),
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
        B('Dune Du, and then false: first points at a new String, and second stayed with the old one. If first held null, += would throw nothing: joined to a text, a null is written null, and first would read nullne.', 'Dune Du, y después false: first apunta a un String nuevo, y second se quedó con el viejo. Si first guardara null, += no tiraría nada: unido a un texto, un null se escribe null, y first diría nullne.'),
        V('After line 5 there are two Strings. "Du" is still in the pool, with the arrow of second. "Dune" is outside, because it was made while running, and first moved to it.', 'Después de la línea 5 hay dos String. "Du" sigue en el pool, con la flecha de second. "Dune" está afuera, porque se armó al correr, y first se mudó a él.', '04/Plus.java', { after: 5, mark: ['first->', 'second->'] }, { 'main.first': '"Dune"', 'main.second': '"Du" in the pool' }),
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
        V('a and b lead to two Integer objects, each one with its own 1000, and c has the number in its box. Line 6 compares two arrows. Line 8 compares numbers, because one side is not an arrow.', 'a y b llevan a dos objetos Integer, cada uno con su 1000, y c tiene el número en su caja. La línea 6 compara dos flechas. La línea 8 compara números, porque de un lado no hay flecha.', '05/Compare.java', { after: 5, mark: ['a->', 'b->', 'c'] }, { 'main.a': 'Integer 1000', 'main.b': 'Integer 1000', 'main.a == main.b': 'false', 'main.c': '1000' }),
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
        B('null, and then a NullPointerException whose message names the call the compiler wrote: java.lang.Integer.intValue(). It calls the variable <local1>; lesson 07 says why. A ? : with an int on one side and an Integer on the other gives an int, so it throws too when the side it takes is an Integer that holds null.', 'null, y después una NullPointerException cuyo mensaje nombra la llamada que escribió el compilador: java.lang.Integer.intValue(). A la variable la llama <local1>; la lección 07 dice por qué. Un ? : con un int de un lado y un Integer del otro da un int, así que también tira cuando el lado que toma es un Integer que guarda null.'),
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
        B('false, true and 96: two arrays, whose boxes hold the same arrow to the only Book. Arrays.fill puts the same value in every box: with objects, all the arrows lead to a single one. Arrays.setAll calls a function for each box, and that function can create another object each time.', 'false, true y 96: dos arreglos, cuyas cajas guardan la misma flecha hacia el único Book. Arrays.fill pone un mismo valor en todas las cajas: con objetos, todas las flechas llevan a uno solo. Arrays.setAll llama a una función por cada caja, y esa función puede crear otro objeto cada vez.'),
        V('Two arrays, and a single Book. The box 0 of each one has an arrow, and the two end at the same object: the 96 written through copy is what shelf reads.', 'Dos arreglos, y un solo Book. La caja 0 de cada uno tiene una flecha, y las dos terminan en el mismo objeto: el 96 que se escribió por copy es el que lee shelf.', '06/Copy.java', { after: 5, mark: ['shelf[0]', 'copy[0]', 'shelf[0].pages'] }, { 'main.shelf == main.copy': 'false', 'main.shelf[0] == main.copy[0]': 'true', 'main.shelf[0].pages': '96' }),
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
          M('x = null. The first Loan is still reached: from y, through y.next. Line 8 is going to follow that path.', 'x = null. Al primer Loan se sigue llegando: desde y, por y.next. La línea 8 va a seguir ese camino.', { after: 7, mark: ['x', 'y.next'] }),
          M('y = null. The two objects still point at each other, but no variable leads to either of them. Arrows between objects are not enough: a path has to start in a variable.', 'y = null. Los dos objetos se siguen apuntando entre sí, pero ninguna variable lleva a ninguno. Las flechas entre objetos no alcanzan: un camino tiene que empezar en una variable.', { after: 9, mark: ['lost', 'y'] }),
          M('Both are eligible for collection. The program cannot tell, and goes on.', 'Los dos son elegibles para el recolector. El programa no puede notarlo, y sigue.', { after: 10, mark: ['out'] }),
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
        V('After line 9 the two Loans turn grey, and the arrows between them are still drawn. The line at the bottom of the heap counts 2: arrows between objects do not save anybody if no variable leads to the first one.', 'Después de la línea 9 los dos Loan se ponen grises, y las flechas entre ellos siguen dibujadas. El renglón de abajo del montón cuenta 2: las flechas entre objetos no salvan a nadie si ninguna variable lleva al primero.', '07/Island.java', { after: 9, mark: ['lost', '@1', '@2'] }, { lost: '2', 'main.a': 'null', 'main.b': 'null' }),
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
        V('Line 7 goes up the ladder and comes back: pages rises to the rung of double to be multiplied by 1.5, and the cast that += and *= bring along takes it down to int. In line 4, stock does the same between short and int.', 'La línea 7 sube la escalera y vuelve: pages llega al escalón de double para multiplicarse por 1.5, y el cast que += y *= traen adentro la baja a int. En la línea 4, stock hace lo mismo entre short e int.', '08/Compound.java', { after: 7, mark: ['#int', '#double', 'pages'] }, { 'main.pages': '15', 'main.stock': '16' }),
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
        B('First, integer number too large: 3000000000 is read as an int, before anything looks at the long on its left; it needs the L. Then 3 errors, all possible lossy conversion: 1.5 is a double and needs the f, 200 does not fit in a byte, and 10L is a long. With wrappers, Short s = 5 compiles, because the constant fits in a short and is then boxed; long x = n, with n an Integer, too, because n is unboxed and then widened; and Long x = 5 does not, because an int is never boxed into a Long.', 'Primero, integer number too large: 3000000000 se lee como un int, antes de que nada mire el long que tiene a la izquierda; le falta la L. Después 3 errores, todos possible lossy conversion: 1.5 es un double y le falta la f, 200 no entra en un byte, y 10L es un long. Con envoltorios, Short s = 5 compila, porque la constante entra en un short y después se envuelve; long x = n, con n Integer, también, porque n se desenvuelve y después se ensancha; y Long x = 5 no, porque un int nunca se envuelve en un Long.'),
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
        V('In line 7 the tape has two rows. i++ gives 5 and leaves i at 6; then the = stores that 5 again. The 6 did exist, for a moment, and nothing the program prints can show it.', 'En la línea 7 la cinta tiene dos renglones. i++ da 5 y deja i en 6; después el = vuelve a guardar ese 5. El 6 existió, un momento, y nada de lo que imprime el programa lo puede mostrar.', '09/Increments.java', { after: 7, mark: ['#1', '#2', 'i'] }, { 'main.i': '5' }),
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
        B('* Dune 310, June 310 8, and 013 enuJ. reverse changed the object as well: it did not make a copy. In delete and replace, an end beyond the length means up to the last character; a start beyond it throws, and so does deleteCharAt where there is no character.', '* Dune 310, June 310 8, y 013 enuJ. reverse también cambió el objeto: no hizo una copia. En delete y replace, un final más allá del largo quiere decir hasta el último carácter; un comienzo más allá tira una excepción, y deleteCharAt también, donde no hay un carácter.'),
        V('From the first step to the last there is one object, and the arrow of line never moves. What changes is the text inside its box: after line 6 it reads June 310. Compare it with Clean, where every method leaves another String.', 'Del primer paso al último hay un solo objeto, y la flecha de line no se mueve nunca. Lo que cambia es el texto adentro de su caja: después de la línea 6 dice June 310. Comparalo con Clean, donde cada método deja otro String.', '10/Builder.java', { after: 6, mark: ['line', 'line->'] }, { 'main.line': '"June 310"' }),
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
        B('11 10 11. The bar shows where each one ends: on a line of its own in the first and the third, which end in \\n, and beside the 310 in the second. In the third one, Dune and 310 share a line, and the two \\s survive at its end. For the compiler a text block is one more literal: with the same characters, it is the same shared object of the String pool.', '11 10 11. La barra muestra dónde termina cada uno: en una línea propia en el primero y el tercero, que terminan en \\n, y al lado del 310 en el segundo. En el tercero, Dune y 310 comparten una línea, y los dos \\s sobreviven al final. Para el compilador, un bloque de texto es un literal más: con los mismos caracteres, es el mismo objeto compartido del pool de Strings.'),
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
        V('After line 6 the timeline has two dates. 2026-02-01 is the answer of plusDays, and its name is not there, because no variable received it. The arrow of day still goes to 31 January.', 'Después de la línea 6 la línea de tiempo tiene dos fechas. 2026-02-01 es lo que contestó plusDays, y no lleva nombre, porque ninguna variable la recibió. La flecha de day sigue yendo al 31 de enero.', '11/Shift.java', { after: 6, mark: ['#2026-02-01', '#2026-01-31', 'day'] }, { 'main.day': '"2026-01-31"' }),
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
        V('Look at the two rulers. On the one of UTC, first and second are an hour apart. On the one of Europe/Rome the clock goes back from 03:00 to 02:00, and the two of them read 02:30.', 'Mirá las dos reglas. En la de UTC, first y second están a una hora de distancia. En la de Europe/Rome el reloj vuelve de las 03:00 a las 02:00, y las dos marcan 02:30.', '12/Twice.java', { after: 7, mark: ['#first', '#second'] }, { 'main.first': '"2026-10-25T02:30+02:00[Europe/Rome]"', 'main.second': '"2026-10-25T02:30+01:00[Europe/Rome]"' }),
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
        V('Go to the third call, the one with 9. The way goes in by default, which is in the middle, and with no break it falls into case 3. No label was compared for that: the drawing says so if you select it.', 'Andá a la tercera llamada, la del 9. El camino entra por default, que está en el medio, y sin un break cae en case 3. Para eso no se comparó ninguna etiqueta: el dibujo lo dice si la elegís.', '13/Falls.java', { after: [18, 2], mark: ['#15', '#17'] }, { out: 'day 1\n  start\nday 3\n  middle\nday 9\n  other\n  middle\n' }),
      ),
      S(
        B('A switch in a return', 'Un switch en un return'),
        B('The selector is a String. One case has two values, another one a block with yield.', 'El selector es un String. Un caso tiene dos valores, otro un bloque con yield.'),
        'cat lessons/13/Rule.java\njava lessons/13/Rule.java',
        B('7 21 0. map is in no case, so it takes the default. If some results were int and others double, a var would receive a double: the whole switch has one type, as the ternary does.', '7 21 0. map no está en ningún caso, así que toma el default. Si unos resultados fueran int y otros double, un var recibiría un double: el switch entero tiene un solo tipo, como el ternario.'),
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
        B('the switch expression does not cover all possible input values: MAP is missing. A case MAP or a default would do. A case can also throw an exception instead of giving a value; what it cannot do is leave the expression with return, break or continue.', 'the switch expression does not cover all possible input values: falta MAP. Alcanza con un case MAP o con un default. Un caso también puede tirar una excepción en vez de dar un valor; lo que no puede es salir de la expresión con return, break o continue.'),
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
        B('break ends a loop and continue ends a turn. Without a name they speak of the loop they are in; with one, of the loop that has it. In a switch used as a statement, a break with no name ends only the switch, and continue still speaks of the loop.', 'break termina un bucle y continue termina una vuelta. Sin nombre hablan del bucle en el que están; con nombre, del bucle que lo tiene. En un switch usado como sentencia, un break sin nombre termina solo el switch, y continue sigue hablando del bucle.'),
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
        V('The panel has a row for each turn. Turn 1 of the outer loop was cut in its second seat by continue outer: the inner loop did not get to 3. Follow it to row 3, and see who cuts there.', 'El panel tiene un renglón por vuelta. A la vuelta 1 del bucle de afuera la cortó continue outer en su segundo asiento: el de adentro no llegó al 3. Seguí hasta la fila 3, y mirá quién corta ahí.', '14/Labels.java', { after: [4, 2], mark: ['#1', '#1.2'] }, { 'main.row': '2', out: '1 1\n' }),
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
        B('lessons/14/Outside.java:6: error: cannot find symbol, and below it, variable i. The first part of a for can declare several variables of one type, and the third one can have several steps, both with commas; any of the three can be left empty.', 'lessons/14/Outside.java:6: error: cannot find symbol, y debajo, variable i. La primera parte de un for puede declarar varias variables de un mismo tipo, y la tercera puede tener varios pasos, las dos con comas; cualquiera de las tres puede quedar vacía.'),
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

  // 15 How an object is born
  add(
    'object-creation',
    'birth',
    [
      F(
        B('new, step by step', 'new, paso a paso'),
        [
          M('Line 3 says new Book(310). Before any line of Book runs, the object is already on the heap, with its two fields at their default values: 0 and null.', 'La línea 3 dice new Book(310). Antes de que corra ninguna línea de Book, el objeto ya está en el montón, con sus dos campos en sus valores por defecto: 0 y null.', { calling: 3, mark: ['@1', '#1'] }),
          M('The frame of the constructor is open, but its body waits. First runs the initializer of the field: pages goes from 0 to 100.', 'El marco del constructor está abierto, pero su cuerpo espera. Primero corre el inicializador del campo: pages pasa de 0 a 100.', { after: 9, mark: ['this.pages', '#2'] }),
          M('Then the block of line 11, a piece of code with no name inside the class. It stores an arrow to "new" in state.', 'Después el bloque de la línea 11, un pedazo de código sin nombre adentro de la clase. Guarda en state una flecha hacia "new".', { after: 11, mark: ['this.state', '#3'] }),
          M('Only now does the body of the constructor run: pages = n replaces the 100 with 310.', 'Recién ahora corre el cuerpo del constructor: pages = n reemplaza el 100 por 310.', { after: 13, mark: ['this.pages', '#4'] }),
          M('The constructor ends and book receives the arrow. The number beside each field says which step wrote it last.', 'El constructor termina y book recibe la flecha. El número al lado de cada campo dice qué paso lo escribió último.', { after: 3, mark: ['book', 'book->'] }),
        ],
        B('new does four things, always in this order: default values, initializers and blocks, body of the constructor, and the arrow for whoever asked. No field is ever without a value.', 'new hace cuatro cosas, siempre en este orden: valores por defecto, inicializadores y bloques, cuerpo del constructor, y la flecha para quien lo pidió. Ningún campo está nunca sin valor.'),
      ),
      F(
        B('In the order of the text', 'En el orden del texto'),
        [
          M('Two lines of the class want to write in pages: the initializer of line 8 and the block of line 9. For now it holds its default value.', 'Dos líneas de la clase quieren escribir en pages: el inicializador de la línea 8 y el bloque de la línea 9. Por ahora guarda su valor por defecto.', { calling: 3, mark: ['this.pages', '#1'] }),
          M('The one written first runs first: 100.', 'Corre primero la que está escrita primero: 100.', { after: 8, mark: ['this.pages', '#2'] }),
          M('Then the next one, going down: the block leaves 200.', 'Después la siguiente, hacia abajo: el bloque deja 200.', { after: 9, mark: ['this.pages', '#3'] }),
          M('The constructor runs at the end, wherever it is written. It prints 200.', 'El constructor corre al final, esté escrito donde esté. Imprime 200.', { after: 11, mark: ['out', '#4'] }),
        ],
        B('Initializers and blocks run from top to bottom, as they appear in the class. The constructor comes after all of them, even if it is written above.', 'Los inicializadores y los bloques corren de arriba hacia abajo, como aparecen en la clase. El constructor viene después de todos, aunque esté escrito arriba.'),
      ),
      F(
        B('A constructor that calls another one', 'Un constructor que llama a otro'),
        [
          M('new Book("Dune") goes into the constructor with a String. Its first line is this(310): a call to the other constructor, for the same object. There are two frames, and both this point at one Book.', 'new Book("Dune") entra en el constructor con un String. Su primera línea es this(310): una llamada al otro constructor, para el mismo objeto. Hay dos marcos, y los dos this apuntan a un solo Book.', { calling: 10, mark: ['n', '#2', '@1'] }),
          M('The initializer runs now, inside the constructor that was called: pages is 100.', 'El inicializador corre ahora, adentro del constructor llamado: pages vale 100.', { after: 7, mark: ['this.pages', '#3'] }),
          M('Then the body of that constructor: 310.', 'Después el cuerpo de ese constructor: 310.', { after: 14, mark: ['this.pages', '#4'] }),
          M('It goes back to the first one, which does the rest of its body. The initializer does not run again: pages is still 310.', 'Vuelve al primero, que hace el resto de su cuerpo. El inicializador no corre otra vez: pages sigue en 310.', { after: 11, mark: ['this.title', 'this.pages', '#5'] }),
        ],
        B('this(...) calls another constructor of the class and has to be the first statement. Whatever the chain, there is one object, and its initializers run once.', 'this(...) llama a otro constructor de la clase y tiene que ser la primera sentencia. Sea cual sea la cadena, hay un solo objeto, y sus inicializadores corren una sola vez.'),
      ),
    ],
    B('Swap the field and the block in the second scene, and move this(310) to the second line in the third one. Before each step, say what pages holds.', 'Cambiá de lugar el campo y el bloque en la segunda escena, y pasá this(310) a la segunda línea en la tercera. Antes de cada paso, decí qué guarda pages.'),
    [
      Q(
        B('A class declares int pages = 100, and its constructor does pages = n. What values does the box pages go through in new Book(310)?', 'Una clase declara int pages = 100, y su constructor hace pages = n. ¿Por qué valores pasa la caja pages en new Book(310)?'),
        [B('310 and then 100: the field has the last word', '310 y después 100: el campo tiene la última palabra'), B('0, then 100, then 310', '0, después 100, después 310'), B('Only 310: the constructor cancels the 100', 'Solo 310: el constructor anula el 100'), B('100 and then 310: with an initializer, there is no 0', '100 y después 310: con un inicializador, no hay un 0')],
        1,
        B('The object is born with default values, then its initializers run and, at the end, the body of the constructor.', 'El objeto nace con valores por defecto, después corren sus inicializadores y, al final, el cuerpo del constructor.'),
        [B('It is the other way round: initializers run before the body of the constructor.', 'Es al revés: los inicializadores corren antes que el cuerpo del constructor.'), null, B('Nothing cancels an initializer: it runs, and then the constructor writes over it. If the initializer called a method, you would see it run.', 'Nada anula un inicializador: corre, y después el constructor escribe encima. Si el inicializador llamara a un método, lo verías correr.'), B('Every field starts at its default value, whatever its declaration says. A block written above it can even store something there.', 'Todo campo arranca en su valor por defecto, diga lo que diga su declaración. Un bloque escrito más arriba hasta puede guardarle algo.')],
      ),
      Q(
        ASK,
        [prints('cdab'), prints('abdc'), prints('abcabd'), prints('abcd')],
        3,
        B('this(1) sends to the other constructor, and there, before its body, the two blocks run in the order of the text: a and b. Then its body, c, and at the end the rest of the first one, d.', 'this(1) manda al otro constructor, y ahí, antes de su cuerpo, corren los dos bloques en el orden del texto: a y b. Después su cuerpo, c, y al final el resto del primero, d.'),
        [B('The blocks run before the bodies of the constructors, even the one that is written below them.', 'Los bloques corren antes que los cuerpos de los constructores, también el que está escrito debajo de ellos.'), B('this(1) is a call: its constructor ends before the next line of the first one runs.', 'this(1) es una llamada: su constructor termina antes de que corra la línea siguiente del primero.'), B('There is one object, and its blocks run once: only in the constructor that does not begin with this(...).', 'Hay un solo objeto, y sus bloques corren una vez: solo en el constructor que no empieza con this(...).'), null],
        'control/15/c1',
      ),
      Q(
        ASK,
        [noCompile, prints('0'), prints('310')],
        0,
        B('Book declares a constructor, the one with an int, so the compiler no longer adds the one without arguments. new Book() has nobody to call.', 'Book declara un constructor, el que tiene un int, así que el compilador ya no agrega el que no lleva argumentos. new Book() no tiene a quién llamar.'),
        [null, B('That would be the result with the default constructor, and a class has it only when it declares none.', 'Ese sería el resultado con el constructor por defecto, y una clase lo tiene solo cuando no declara ninguno.'), B('void Book() has a return type: it is a method with the name of the class, and new does not call it.', 'void Book() tiene tipo de retorno: es un método con el nombre de la clase, y new no lo llama.')],
        'control/15/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Write the order down first', 'Escribí el orden antes'),
        B('Two blocks, a field that calls a method, and the constructor in the middle of the class. Write the eight lines before running it.', 'Dos bloques, un campo que llama a un método, y el constructor en el medio de la clase. Escribí las ocho líneas antes de correrlo.'),
        'cat lessons/15/Steps.java\njava lessons/15/Steps.java',
        B('The same four lines twice: block one, limit starts at 3, block two, and then constructor, with limit 4. The constructor is written above the field and runs after it.', 'Dos veces las mismas cuatro líneas: block one, limit starts at 3, block two, y después constructor, con limit 4. El constructor está escrito arriba del campo y corre después.'),
        V('Each row of the panel is one thing that ran, in its order, and the last one is the constructor. limit was written three times: the 0 of the defaults, the 3 of its initializer and the 4 of the block. The number beside its box says which row wrote last.', 'Cada renglón del panel es una cosa que corrió, en su orden, y el último es el constructor. limit se escribió tres veces: el 0 de los valores por defecto, el 3 de su inicializador y el 4 del bloque. El número al lado de su caja dice qué renglón escribió último.', '15/Steps.java', { after: 12, mark: ['#1', '#3', '#4', '#5'] }, { 'new Member.this.limit': '4' }),
      ),
      S(
        B('Three constructors, one object', 'Tres constructores, un objeto'),
        B('Each constructor calls the next one with this(...) and then prints its name. In which order do the names come out?', 'Cada constructor llama al siguiente con this(...) y después imprime su nombre. ¿En qué orden salen los nombres?'),
        'cat lessons/15/Chained.java\njava lessons/15/Chained.java',
        B('Loan(String, int), Loan(String), Loan(): from the inside out, because this(...) goes first. Then no title, 14. The chain has to end in a constructor without this(...): two that call each other do not compile.', 'Loan(String, int), Loan(String), Loan(): de adentro hacia afuera, porque this(...) va primero. Después no title, 14. La cadena tiene que terminar en un constructor sin this(...): dos que se llaman entre sí no compilan.'),
      ),
      S(
        B('A final field needs its value, once', 'Un campo final necesita su valor, una vez'),
        B('Two programs that do not compile. In the first one a constructor forgets a final field; in the second one the field already has its value.', 'Dos programas que no compilan. En el primero un constructor se olvida de un campo final; en el segundo el campo ya tiene su valor.'),
        'cat lessons/15/Unset.java\njavac -d /tmp/out lessons/15/Unset.java\ncat lessons/15/Twice.java\njavac -d /tmp/out lessons/15/Twice.java',
        B('Unset.java:17: variable number might not have been initialized, at the end of the constructor that leaves it out. The other constructor is fine: it calls this(...). Twice.java:11: cannot assign a value to final variable number.', 'Unset.java:17: variable number might not have been initialized, al final del constructor que lo deja afuera. El otro constructor está bien: llama a this(...). Twice.java:11: cannot assign a value to final variable number.'),
      ),
      S(
        B('The constructor that disappears', 'El constructor que desaparece'),
        B('Shelf declares a constructor with an int. Say which of the two new compiles.', 'Shelf declara un constructor con un int. Decí cuál de los dos new compila.'),
        'cat lessons/15/NoDefault.java\njavac -d /tmp/out lessons/15/NoDefault.java',
        B('Line 4: constructor Shelf in class Shelf cannot be applied to given types. The compiler adds a constructor without arguments only to a class that declares none.', 'Línea 4: constructor Shelf in class Shelf cannot be applied to given types. El compilador agrega un constructor sin argumentos solo a una clase que no declara ninguno.'),
      ),
      S(
        B('It looks like a constructor', 'Parece un constructor'),
        B('void Shelf() has the name of the class. Predict the two numbers.', 'void Shelf() tiene el nombre de la clase. Predecí los dos números.'),
        'cat lessons/15/NotOne.java\njava lessons/15/NotOne.java',
        B('0 and then 3. With void it is a method: new does not run it, and it can be called like any other.', '0 y después 3. Con void es un método: new no lo corre, y se lo puede llamar como a cualquier otro.'),
      ),
      check(15, 6),
      LEAVE,
    ],
    'jls-creation',
  );

  // 16 What belongs to the class
  add(
    'static',
    'class-area',
    [
      F(
        B('One box for all of them', 'Una sola caja para todos'),
        [
          M('Beside the heap there is a new area: the classes. Loan is there, with its static field count. The object that is being born has only id.', 'Al lado del montón hay una zona nueva: las clases. Ahí está Loan, con su campo estático count. El objeto que está naciendo tiene solo id.', { calling: 3, mark: ['class Loan', 'this.id'] }),
          M('The constructor adds 1 to count and copies it into id. count is not in the object: the box of the class changed.', 'El constructor le suma 1 a count y lo copia en id. count no está en el objeto: cambió la caja de la clase.', { after: 14, mark: ['Loan.count', 'this.id'] }),
          M('The second Loan finds count at 1 and leaves it at 2. It has its own id, and shares count with the first one.', 'El segundo Loan encuentra count en 1 y lo deja en 2. Tiene su propio id, y comparte count con el primero.', { after: [14, 2], mark: ['Loan.count', 'this.id'] }),
          M('a.count and b.count print 2 and 2. They are two ways of writing Loan.count, the only box there is.', 'a.count y b.count imprimen 2 y 2. Son dos formas de escribir Loan.count, la única caja que hay.', { after: 6, mark: ['Loan.count', 'out'] }),
        ],
        B('An instance field is one box per object; a static field is one box for the class, however many objects there are, even none. Write it with the name of the class: Loan.count.', 'Un campo de instancia es una caja por objeto; uno estático es una sola caja de la clase, haya los objetos que haya, aunque no haya ninguno. Escribilo con el nombre de la clase: Loan.count.'),
      ),
      F(
        B('Once, and when it is needed', 'Una vez, y cuando hace falta'),
        [
          M('Line 3 declares a variable of type Book and stores null. Book is not in the class area: declaring a variable does not use the class.', 'La línea 3 declara una variable de tipo Book y guarda null. Book no está en la zona de clases: declarar una variable no usa la clase.', { after: 3, mark: ['a', 'line'] }),
          M('Line 4 creates a Book. First the class has to be initialized: what is static runs, with its own frame, before any constructor.', 'La línea 4 crea un Book. Antes hay que inicializar la clase: corre lo estático, con su propio marco, antes que cualquier constructor.', { calling: 4, mark: ['class Book', '#1'] }),
          M('In the order of the text: made receives 5, and the static block doubles it. The class is ready.', 'En el orden del texto: made recibe 5, y el bloque estático lo duplica. La clase está lista.', { after: 12, mark: ['Book.made', '#2', '#3'] }),
          M('Only now the object: default value and then its block, which copies 10 into id.', 'Recién ahora el objeto: valor por defecto y después su bloque, que copia el 10 en id.', { after: 14, mark: ['this.id', '#5'] }),
          M('Line 5 creates another Book, and it starts straight from the object. The static part does not run again.', 'La línea 5 crea otro Book, y arranca directo por el objeto. La parte estática no corre otra vez.', { calling: 5, mark: ['this', '#6'] }),
        ],
        B('A class is initialized once, right before its first use: creating an object, calling a static method, or using a static field that is not a constant. First what is static, then what belongs to the object.', 'Una clase se inicializa una sola vez, justo antes de su primer uso: crear un objeto, llamar a un método estático, o usar un campo estático que no sea una constante. Primero lo estático, después lo del objeto.'),
      ),
      F(
        B('A method with no this', 'Un método sin this'),
        [
          M('book.grow(310) calls an instance method. Its frame has this, the arrow to the object it was called on: that is how it knows whose pages to change.', 'book.grow(310) llama a un método de instancia. Su marco tiene this, la flecha hacia el objeto sobre el que se lo llamó: así sabe de quién son las pages que cambia.', { calling: 4, mark: ['this', 'this.pages'] }),
          M('Now book holds null. No object is left within reach.', 'Ahora book guarda null. No queda ningún objeto al alcance.', { after: 5, mark: ['book'] }),
          M('book.days() looks like a sure NullPointerException. But days() is static: its frame has no this, and nobody follows the arrow of book.', 'book.days() parece una NullPointerException segura. Pero days() es estático: su marco no tiene this, y nadie sigue la flecha de book.', { calling: 6, mark: ['stack', 'book'] }),
          M('It prints 14. The compiler only looked at the type of book to know that the class is Book.', 'Imprime 14. El compilador solo miró el tipo de book para saber que la clase es Book.', { after: 6, mark: ['out', 'Book.days'] }),
        ],
        B('A static method belongs to the class: it has no this, so it cannot use an instance field or method by its name alone. Called through a variable, only the declared type counts, and null does not matter.', 'Un método estático es de la clase: no tiene this, así que no puede usar un campo o un método de instancia solo por su nombre. Llamado desde una variable, cuenta solo el tipo declarado, y null no importa.'),
      ),
    ],
    B('Take static away from count in the first scene, and in the second one use the class without creating objects. Before each step, say whether the box belongs to the class or to the object.', 'Sacale el static a count en la primera escena, y en la segunda usá la clase sin crear objetos. Antes de cada paso, decí si la caja es de la clase o del objeto.'),
    [
      Q(
        B('Loan declares static int count and int id. A program creates three Loan. How many boxes count are there?', 'Loan declara static int count e int id. Un programa crea tres Loan. ¿Cuántas cajas count hay?'),
        [B('Three, one inside each object', 'Tres, una adentro de cada objeto'), B('Four: one per object and one for the class', 'Cuatro: una por objeto y la de la clase'), B('One, which belongs to the class', 'Una, la de la clase'), B('None, until something assigns it', 'Ninguna, hasta que algo la asigne')],
        2,
        B('What is static belongs to the class and exists once. There are three id fields, one per object.', 'Lo estático es de la clase y existe una vez. De id hay tres, una por objeto.'),
        [B('That is what happens with id, which is an instance field.', 'Eso es lo que pasa con id, que es un campo de instancia.'), B('The objects keep no copy of a static field: loan.count is another way of writing Loan.count.', 'Los objetos no guardan ninguna copia de un campo estático: loan.count es otra forma de escribir Loan.count.'), null, B('A static field has its default value from the start, 0 for an int, even with no object at all.', 'Un campo estático tiene su valor por defecto desde el principio, 0 para un int, aunque no haya ningún objeto.')],
      ),
      Q(
        ASK,
        [prints('100 2'), prints('100 1'), prints('200 2'), noCompile],
        0,
        B('pages is one box per object: the one of a still holds 100. shelf is static: b.shelf = 2 writes in the only box, and a.shelf reads it.', 'pages es una caja por objeto: la de a sigue en 100. shelf es estático: b.shelf = 2 escribe en la única caja, y a.shelf la lee.'),
        [null, B('a.shelf and b.shelf are the same box. The last one to write was b.', 'a.shelf y b.shelf son la misma caja. La última en escribir fue b.'), B('pages is not static: b.pages = 200 changes another object.', 'pages no es estático: b.pages = 200 cambia otro objeto.'), B('Using a static field through a variable compiles. It is not recommended, because it looks as if it belonged to the object.', 'Usar un campo estático desde una variable compila. No conviene, porque parece que fuera del objeto.')],
        'control/16/c1',
      ),
      Q(
        ASK,
        [prints('badc'), R('It prints a, and then throws NullPointerException', 'Imprime a, y después tira NullPointerException', { kind: 'throws', exception: 'java.lang.NullPointerException' }), prints('adbc'), prints('abdc')],
        3,
        B('Declaring book does not initialize Book. The call to rule does: the static block runs first, b, and then the method, d. The block of the object waits for new: c.', 'Declarar book no inicializa Book. La llamada a rule sí: primero corre el bloque estático, b, y después el método, d. El bloque del objeto espera al new: c.'),
        [B('The class is initialized when it is used for the first time, not when the program starts nor when a variable of its type is declared.', 'La clase se inicializa cuando se la usa por primera vez, no cuando arranca el programa ni cuando se declara una variable de su tipo.'), B('rule is static: the arrow of book is not followed, so it does not matter that it is null.', 'rule es estático: la flecha de book no se sigue, así que no importa que sea null.'), B('The initialization ends before the body of the static method starts.', 'La inicialización termina antes de que empiece el cuerpo del método estático.'), null],
        'control/16/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Of each one and of all', 'De cada uno y de todos'),
        B('loans belongs to each member; total belongs to the class. Predict the two lines.', 'loans es de cada socio; total es de la clase. Predecí las dos líneas.'),
        'cat lessons/16/Counter.java\njava lessons/16/Counter.java',
        B('1 0, and then 2 2 2: three ways of reading the same box.', '1 0, y después 2 2 2: tres formas de leer la misma caja.'),
      ),
      S(
        B('The complete order', 'El orden completo'),
        B('Static blocks, a block and a constructor, all mixed. Write the eight lines before running it.', 'Bloques estáticos, un bloque y un constructor, todos mezclados. Escribí las ocho líneas antes de correrlo.'),
        'cat lessons/16/Blocks.java\njava lessons/16/Blocks.java',
        B('static of Blocks comes out before main: the class with main is initialized first. Then static one and static two, once; and block and constructor, twice.', 'static of Blocks sale antes que main: la clase que tiene main se inicializa primero. Después static one y static two, una vez; y block y constructor, dos veces.'),
      ),
      S(
        B('A constant does not wake the class', 'Una constante no despierta a la clase'),
        B('MAX is static final with a constant; days is only static. When does Rules is initialized come out?', 'MAX es static final con una constante; days es solo static. ¿Cuándo sale Rules is initialized?'),
        'cat lessons/16/Lazy.java\njava lessons/16/Lazy.java',
        B('3, now days, and only then Rules is initialized, followed by 14 and 14.', '3, now days, y recién ahí Rules is initialized, seguido de 14 y 14.'),
        V('Line 4 has read MAX, and the area of the classes still has no Rules. Its box shows up in line 6, with days at 0: a static field also starts at its default value, and the 14 comes one step later.', 'La línea 4 ya leyó MAX, y en la zona de clases todavía no está Rules. Su caja aparece en la línea 6, con days en 0: un campo estático también arranca en su valor por defecto, y el 14 llega un paso después.', '16/Lazy.java', { calling: 6, mark: ['class Rules', 'Rules.days'] }, { 'Rules.days': '0', 'Rules.MAX': '3', out: '3\nnow days\n' }),
      ),
      S(
        B('Two calls on null', 'Dos llamadas sobre null'),
        B('size() is static and books() is not. Both are called on a variable that holds null.', 'size() es estático y books() no. Los dos se llaman desde una variable que guarda null.'),
        'cat lessons/16/NullCall.java\njava lessons/16/NullCall.java',
        B('40, and then NullPointerException on line 5: Cannot invoke "Shelf.books()", because it does need an object.', '40, y después NullPointerException en la línea 5: Cannot invoke "Shelf.books()", porque ese sí necesita un objeto.'),
      ),
      S(
        B('main has no this', 'main no tiene this'),
        B('main is static, and here it uses a field, a method and this, all of the instance.', 'main es estático, y acá usa un campo, un método y this, todos de la instancia.'),
        'cat lessons/16/NoObject.java\njavac -d /tmp/out lessons/16/NoObject.java',
        B('3 errors, and the three end the same way: cannot be referenced from a static context. With new NoObject().books there would be an object to ask.', '3 errores, y los tres terminan igual: cannot be referenced from a static context. Con new NoObject().books habría un objeto al que pedirle.'),
      ),
      check(16, 5),
      LEAVE,
    ],
    'jls-static-fields',
  );

  // 17 Overloading: the compiler chooses
  add(
    'overloading',
    'gate',
    [
      F(
        B('First, without wrapping anything', 'Primero, sin envolver nada'),
        [
          M('Three methods are called show, each with another parameter. On the right, what the compiler does with the call of line 4 before anything runs. It has two facts: the name, and that n is declared int.', 'Tres métodos se llaman show, cada uno con otro parámetro. A la derecha, lo que hace el compilador con la llamada de la línea 4 antes de que algo corra. Tiene dos datos: el nombre, y que n está declarada int.', { after: 3, mark: ['#call', 'n'] }),
          M('Phase 1 allows no boxing. An int goes up to a long by itself, so show(long) applies. The other two would need an Integer object: discarded.', 'La fase 1 no permite boxing. Un int sube solo a long, así que show(long) se aplica. Los otros dos necesitarían un objeto Integer: descartados.', { calling: 4, mark: ['#1', '#phase1', 'x'] }),
          M('With one found, the search ends. Nobody looks at phase 2, where show(Integer) would have applied. It prints long.', 'Con uno encontrado, la búsqueda termina. Nadie mira la fase 2, donde show(Integer) se habría aplicado. Imprime long.', { after: 7, mark: ['#result', 'out'] }),
        ],
        B('The compiler chooses the method with the declared types, in phases. The first one accepts subtypes and widening: long beats Integer when an int arrives.', 'El compilador elige el método con los tipos declarados, por fases. La primera acepta subtipos y ensanchamiento: long le gana a Integer cuando llega un int.'),
      ),
      F(
        B('Then boxing and, last of all, varargs', 'Después boxing y, al final, varargs'),
        [
          M('Three other candidates for an int: int..., Long and Object. In phase 1 none applies: there is no int, no long, nothing wider.', 'Otros tres candidatos para un int: int..., Long y Object. En la fase 1 no se aplica ninguno: no hay un int, ni un long, ni nada más ancho.', { after: 3, mark: ['#call', '#phase1'] }),
          M('Phase 2 boxes the 5 into an Integer. An Integer is an Object, so show(Object) applies. It is not a Long: nobody widens and then boxes.', 'La fase 2 envuelve el 5 en un Integer. Un Integer es un Object, así que show(Object) se aplica. No es un Long: nadie ensancha y después envuelve.', { calling: 4, mark: ['#3', '#2', 'x->'] }),
          M('show(int...) was the one that looked most like the call, and it was not even tried: a variable number of arguments is phase 3. It prints Object.', 'show(int...) era el que más se parecía a la llamada, y ni se probó: la cantidad variable de argumentos es la fase 3. Imprime Object.', { after: 13, mark: ['#1', '#phase3', 'out'] }),
        ],
        B('Phase 2 adds boxing and unboxing; phase 3, varargs. Each one is reached only if the one before found nothing, so varargs always loses against a method that applies without it.', 'La fase 2 suma boxing y unboxing; la fase 3, varargs. A cada una se llega solo si la anterior no encontró nada, así que varargs siempre pierde contra un método que se aplica sin él.'),
      ),
      F(
        B('Two that apply, and one winner or none', 'Dos que se aplican, y un ganador o ninguno'),
        [
          M('show(null): null can go to any reference type, so the two methods apply in phase 1.', 'show(null): null puede ir a cualquier tipo de referencia, así que los dos métodos se aplican en la fase 1.', { start: true, mark: ['#call', '#1', '#2'] }),
          M('With several in the same phase, the most specific one is chosen: every String is an Object, so show(String) is more specific.', 'Con varios en la misma fase, se elige el más específico: todo String es un Object, así que show(String) es más específico.', { calling: 3, mark: ['#2', 'x'] }),
          M('It prints String.', 'Imprime String.', { after: 9, mark: ['out', '#result'] }),
        ],
        B('In one phase, the most specific method wins; if none is more specific than the others, the call is ambiguous and does not compile. And the object does not vote: only the declared type counts.', 'En una misma fase gana el método más específico; si ninguno es más específico que los otros, la llamada es ambigua y no compila. Y el objeto no vota: cuenta solo el tipo declarado.'),
      ),
    ],
    B('Change the type of n in the first scene, take show(Object) out in the second one, and add show(Integer) in the third one. Say which phase ends the search before looking at the panel.', 'Cambiá el tipo de n en la primera escena, sacá show(Object) en la segunda y agregá show(Integer) en la tercera. Decí en qué fase termina la búsqueda antes de mirar el panel.'),
    [
      Q(
        B('n is an int, and a class has show(long) and show(Integer). Which one does show(n) call?', 'n es un int, y una clase tiene show(long) y show(Integer). ¿A cuál llama show(n)?'),
        [B('show(long): widening is tried before boxing', 'show(long): se prueba ensanchar antes que envolver'), B('show(Integer): it is the wrapper of int', 'show(Integer): es el envoltorio de int'), B('Neither: the call is ambiguous and does not compile', 'A ninguno: la llamada es ambigua y no compila')],
        0,
        B('Phase 1 allows widening and not boxing. As it finds show(long), the search ends there.', 'La fase 1 permite ensanchar y no envolver. Como encuentra show(long), la búsqueda termina ahí.'),
        [null, B('It is the closest type for a person. The compiler reaches boxing only when phase 1 found nothing.', 'Es el tipo más cercano para una persona. El compilador llega al boxing solo cuando la fase 1 no encontró nada.'), B('For an ambiguity, two methods have to apply in the same phase. Here each one is in another.', 'Para una ambigüedad, dos métodos se tienen que aplicar en la misma fase. Acá cada uno está en otra.')],
      ),
      Q(
        ASK,
        [prints('Short'), prints('int...'), prints('double'), noCompile],
        2,
        B('A short widens to double in phase 1, and neither of the others applies there. Short waits in phase 2 and int... in phase 3.', 'Un short se ensancha a double en la fase 1, y ninguno de los otros se aplica ahí. Short espera en la fase 2 e int... en la fase 3.'),
        [B('Short needs boxing, which is phase 2. The search had already ended.', 'Short necesita boxing, que es la fase 2. La búsqueda ya había terminado.'), B('varargs is the last phase, even when its type is closer than double.', 'varargs es la última fase, aunque su tipo esté más cerca que double.'), null, B('The compiler finds one, and only one, in phase 1.', 'El compilador encuentra uno, y solo uno, en la fase 1.')],
        'control/17/c1',
      ),
      Q(
        ASK,
        [R('String and then String', 'String y después String', { kind: 'prints', out: 'String\nString\n' }), R('Object and then String', 'Object y después String', { kind: 'prints', out: 'Object\nString\n' }), R('Object and then Object', 'Object y después Object', { kind: 'prints', out: 'Object\nObject\n' }), noCompile],
        1,
        B('The two variables point at the same text. But a is declared Object, and that is what the compiler sees: for it, only show(Object) applies.', 'Las dos variables apuntan al mismo texto. Pero a está declarada Object, y eso es lo que ve el compilador: para ella, solo se aplica show(Object).'),
        [B('That would be choosing by the object, while running. An overloaded method is chosen while compiling.', 'Eso sería elegir por el objeto, al correr. Un método sobrecargado se elige al compilar.'), null, B('b is declared String. Both apply, and show(String) is more specific.', 'b está declarada String. Se aplican los dos, y show(String) es más específico.'), B('Each call has one most specific method.', 'Cada llamada tiene un método que es el más específico.')],
        'control/17/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('How far each type goes up', 'Hasta dónde sube cada tipo'),
        B('show has versions for int, double and Long. A byte, a char, a long and a float are passed to it. Write the four lines.', 'show tiene versiones para int, double y Long. Le pasan un byte, un char, un long y un float. Escribí las cuatro líneas.'),
        'cat lessons/17/Widening.java\njava lessons/17/Widening.java',
        B('int 1, int 97, double 1.0 and double 1.5. The long prefers widening to double to being boxed into its own Long.', 'int 1, int 97, double 1.0 y double 1.5. El long prefiere ensancharse a double antes que envolverse en su propio Long.'),
      ),
      S(
        B('Object against varargs', 'Object contra varargs'),
        B('Four calls to pages, with no argument, one, two, and an array. Say which method takes each one.', 'Cuatro llamadas a pages, sin argumentos, con uno, con dos y con un arreglo. Decí qué método recibe cada una.'),
        'cat lessons/17/Varargs.java\njava lessons/17/Varargs.java',
        B('int... 0, Object, int... 2 and int... 3. With one int, boxing it into an Object comes before varargs. The array goes in as it is, in phase 1: an int[] is an Object too, and int[] is more specific.', 'int... 0, Object, int... 2 e int... 3. Con un solo int, envolverlo en un Object está antes que varargs. El arreglo entra tal cual, en la fase 1: un int[] también es un Object, e int[] es más específico.'),
        V('For line 4 the search stops at phase 2: boxed, the 310 is an Object, so nobody gets to look at int..., which is in phase 3. In lines 3 and 5 there is nothing in the first two, and it does get there.', 'Para la línea 4 la búsqueda termina en la fase 2: envuelto, el 310 es un Object, así que nadie llega a mirar int..., que está en la fase 3. En las líneas 3 y 5 no hay nada en las dos primeras, y ahí sí se llega.', '17/Varargs.java', { calling: 4, mark: ['#2', '#phase3', '#result'] }, { frames: 'main > pages', 'pages.one': 'Integer 310' }),
      ),
      S(
        B('From int to Long there is no way', 'De int a Long no hay camino'),
        B('One single method, lend(Long), and an int. Does it compile?', 'Un solo método, lend(Long), y un int. ¿Compila?'),
        'cat lessons/17/NoLong.java\njavac -d /tmp/out lessons/17/NoLong.java',
        B('incompatible types: int cannot be converted to Long. Boxing gives an Integer, and an Integer is not a Long.', 'incompatible types: int cannot be converted to Long. El boxing da un Integer, y un Integer no es un Long.'),
      ),
      S(
        B('A tie', 'Un empate'),
        B('lend(int, long) and lend(long, int), called with two int. Look for the most specific one.', 'lend(int, long) y lend(long, int), llamados con dos int. Buscá el más específico.'),
        'cat lessons/17/Ambiguous.java\njavac -d /tmp/out lessons/17/Ambiguous.java',
        B('reference to lend is ambiguous: each one is more specific in one parameter and less in the other. With lend(1, 2L) there would be only one.', 'reference to lend is ambiguous: cada uno es más específico en un parámetro y menos en el otro. Con lend(1, 2L) habría uno solo.'),
      ),
      S(
        B('What is not overloading', 'Lo que no es sobrecargar'),
        B('Two methods that only differ in what they return, and a varargs that is not at the end.', 'Dos métodos que solo se distinguen por lo que devuelven, y un varargs que no está al final.'),
        'cat lessons/17/SameOne.java lessons/17/NotLast.java\njavac -d /tmp/out lessons/17/SameOne.java\njavac -d /tmp/out lessons/17/NotLast.java',
        B('method days(int) is already defined in class SameOne: the return type does not tell two methods apart. And varargs parameter must be the last parameter.', 'method days(int) is already defined in class SameOne: el tipo de retorno no distingue a dos métodos. Y varargs parameter must be the last parameter.'),
      ),
      check(17, 6),
      LEAVE,
    ],
    'jls-overloading',
  );

  // 18 Scope, access and immutability
  add(
    'scope-access-immutability',
    'fences',
    [
      F(
        B('Two boxes with one name', 'Dos cajas con un mismo nombre'),
        [
          M('The constructor is open. There are two boxes called pages: the parameter, in the frame, with 310, and the field, in the object, with its 0.', 'El constructor está abierto. Hay dos cajas que se llaman pages: el parámetro, en el marco, con 310, y el campo, en el objeto, con su 0.', { calling: 3, mark: ['pages', 'this.pages'] }),
          M('In line 11, pages is the parameter on both sides: the closest declaration covers the field. It copies the 310 onto itself.', 'En la línea 11, pages es el parámetro de los dos lados: la declaración más cercana tapa al campo. Copia el 310 sobre sí mismo.', { after: 11, mark: ['line', 'pages'] }),
          M('No line wrote in the field. It prints 0, and the compiler said nothing.', 'Ninguna línea escribió en el campo. Imprime 0, y el compilador no dijo nada.', { after: 4, mark: ['book.pages', 'out'] }),
        ],
        B('A parameter or a local variable with the name of a field shadows it: the name alone means the closest one. The field is still there, and it is written this.pages.', 'Un parámetro o una variable local con el nombre de un campo lo tapa con su sombra: el nombre solo quiere decir el más cercano. El campo sigue ahí, y se escribe this.pages.'),
      ),
      F(
        B('Four fences', 'Cuatro cercos'),
        [
          M('Each member has a fence, and its modifier says which. shelf.changes(), in line 6, calls a method with no modifier: its fence is the package. Inside and Shelf are in the same one.', 'Cada miembro tiene un cerco, y su modificador dice cuál. shelf.changes(), en la línea 6, llama a un método sin modificador: su cerco es el paquete. Inside y Shelf están en el mismo.', { after: 5, mark: ['#package', '#from', '#member'] }),
          M('Now line 13 asks for modCount, how many times the list has changed. The JDK declares it protected in AbstractList, in the package java.util. The fence is wider: the package and also the subclasses.', 'Ahora la línea 13 pide modCount, cuántas veces cambió la lista. El JDK lo declara protected en AbstractList, en el paquete java.util. El cerco es más grande: el paquete y también las subclases.', { after: 13, mark: ['#protected', '#member'] }),
          M('Shelf is not in java.util, but it extends ArrayList, which extends AbstractList: it is a subclass, and it asks for its own modCount. Allowed.', 'Shelf no está en java.util, pero extiende ArrayList, que extiende AbstractList: es una subclase, y pide su propio modCount. Se puede.', { after: 13, mark: ['#from', '#result'] }),
          M('It prints 1: one change, the add of line 5.', 'Imprime 1: un cambio, el add de la línea 5.', { after: 6, mark: ['out'] }),
        ],
        B('From the smallest to the biggest: private, the class; no modifier, the package; protected, the package and the subclasses; public, everyone. The one who decides is the class where the line is written.', 'Del más chico al más grande: private, la clase; sin modificador, el paquete; protected, el paquete y las subclases; public, todos. Decide la clase donde está escrita la línea.'),
      ),
      F(
        B('The arrow that escapes', 'La flecha que se escapa'),
        [
          M('Loan looks closed: its field is private and final. But the constructor stored the arrow it was given, and main still has it: two arrows, one array.', 'Loan parece cerrado: su campo es private y final. Pero el constructor guardó la flecha que le dieron, y main todavía la tiene: dos flechas, un arreglo.', { after: 4, mark: ['days', 'loan.days', 'days->'] }),
          M('Line 5 writes through the arrow of main. final did not stop it: it fixes the arrow, not what is at its end.', 'La línea 5 escribe por la flecha de main. final no lo frenó: fija la flecha, no lo que hay en su punta.', { after: 5, mark: ['days[0]', 'loan.days'] }),
          M('loan.first() prints 0. The object changed without any of its methods running.', 'loan.first() imprime 0. El objeto cambió sin que corriera ninguno de sus métodos.', { after: 6, mark: ['out'] }),
        ],
        B('For an object not to change: private final fields, no method that changes them, a class nobody can extend, and a copy of every mutable object that comes in or goes out.', 'Para que un objeto no cambie: campos private final, ningún método que los cambie, una clase que nadie pueda extender, y una copia de todo objeto mutable que entra o que sale.'),
      ),
    ],
    B('Write this.pages in the first scene, move the one who asks in the second one, and in the third one look for the arrow that is left outside.', 'Escribí this.pages en la primera escena, mové a quien pide en la segunda, y en la tercera buscá la flecha que queda afuera.'),
    [
      Q(
        B('A method has no access modifier. Can a subclass that is in another package call it?', 'Un método no tiene modificador de acceso. ¿Lo puede llamar una subclase que está en otro paquete?'),
        [B('Yes: a subclass reaches everything that is not private', 'Sí: una subclase llega a todo lo que no es private'), B('Yes, but only with super in front', 'Sí, pero solo con super adelante'), B('Yes, but only on its own objects', 'Sí, pero solo sobre sus propios objetos'), B('No: without a modifier, the fence is the package', 'No: sin modificador, el cerco es el paquete')],
        3,
        B('No modifier means the package and nothing else. To open it to the subclasses of other packages there is protected.', 'Sin modificador quiere decir el paquete y nada más. Para abrirlo a las subclases de otros paquetes está protected.'),
        [B('That is only true inside the same package. protected is the level that adds the subclasses.', 'Eso es cierto solo adentro del mismo paquete. protected es el nivel que agrega a las subclases.'), B('super changes which method is looked for, not who may use it.', 'super cambia qué método se busca, no quién lo puede usar.'), B('That is the rule of protected from another package. Without a modifier it does not even get that far.', 'Esa es la regla de protected desde otro paquete. Sin modificador ni siquiera se llega hasta ahí.'), null],
      ),
      Q(
        ASK,
        [prints('21'), prints('14'), prints('28'), noCompile],
        1,
        B('days = days + this.days adds 7 and 14 and stores the 21 in the parameter, which goes away with its frame. The field keeps its 14.', 'days = days + this.days suma 7 y 14 y guarda el 21 en el parámetro, que se va con su marco. El campo sigue en 14.'),
        [B('For that, the left side had to be this.days. There, days alone is the parameter.', 'Para eso, el lado izquierdo tenía que ser this.days. Ahí, days solo es el parámetro.'), null, B('On the right, days is the parameter, 7, and this.days the field, 14. And the result does not reach the field.', 'A la derecha, days es el parámetro, 7, y this.days el campo, 14. Y el resultado no llega al campo.'), B('A parameter can have the name of a field. Two local variables with the same name, one inside the scope of the other, cannot.', 'Un parámetro puede tener el nombre de un campo. Dos variables locales con el mismo nombre, una en el alcance de la otra, no.')],
        'control/18/c1',
      ),
      Q(
        ASK,
        [prints('14 21'), prints('1 2'), prints('14 2'), noCompile],
        2,
        B('The constructor made a copy, so days[0] = 1 touches the array of main. But days() hands out the arrow to the inner one, and loan.days()[1] = 2 changes it.', 'El constructor hizo una copia, así que days[0] = 1 toca el arreglo de main. Pero days() entrega la flecha hacia el de adentro, y loan.days()[1] = 2 lo cambia.'),
        [B('Only the way in is protected. The way out gives the array itself.', 'Solo está protegida la entrada. La salida da el arreglo mismo.'), B('clone made another array: what main writes in its own does not reach the object.', 'clone hizo otro arreglo: lo que main escribe en el suyo no llega al objeto.'), null, B('final forbids storing another arrow in the field. Writing in a box of the array is allowed.', 'final prohíbe guardar otra flecha en el campo. Escribir en una caja del arreglo se puede.')],
        'control/18/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Which n is it', 'Qué n es'),
        B('A static field, a local variable and a parameter, all called n, and two for loops that both use i. Write the five lines.', 'Un campo estático, una variable local y un parámetro, todos llamados n, y dos for que usan i los dos. Escribí las cinco líneas.'),
        'cat lessons/18/Names.java\njava lessons/18/Names.java',
        B('1, 2 1, 4 1, i 0 and i 5. Before its declaration, the local n does not cover anything: the first line reads the field. And each i ends with its for.', '1, 2 1, 4 1, i 0 e i 5. Antes de su declaración, la n local no tapa nada: la primera línea lee el campo. Y cada i termina con su for.'),
      ),
      S(
        B('A variable lives in its block', 'Una variable vive en su bloque'),
        B('Two mistakes: a local with the name of another one that is still alive, and one that is used outside its braces.', 'Dos errores: una local con el nombre de otra que sigue viva, y una que se usa fuera de sus llaves.'),
        'cat lessons/18/Again.java\njavac -d /tmp/out lessons/18/Again.java',
        B('Line 5: variable days is already defined in method main(String[]). Line 8: cannot find symbol, extra. A local covers a field, never another local of its method.', 'Línea 5: variable days is already defined in method main(String[]). Línea 8: cannot find symbol, extra. Una local tapa a un campo, nunca a otra local de su método.'),
      ),
      S(
        B('protected, from another package', 'protected, desde otro paquete'),
        B('The two classes extend ArrayList and ask for modCount. In one the variable is declared Changes; in the other, ArrayList. The second one also asks for a private field of Card.', 'Las dos clases extienden ArrayList y piden modCount. En una la variable está declarada Changes; en la otra, ArrayList. La segunda pide también un campo private de Card.'),
        'cat lessons/18/Changes.java lessons/18/NoAccess.java\njava lessons/18/Changes.java\njavac -d /tmp/out lessons/18/NoAccess.java',
        B('3 changes: two add and one remove. Then 2 errors: modCount has protected access in AbstractList, because the reference is an ArrayList, and pin has private access in Card.', '3 changes: dos add y un remove. Después 2 errores: modCount has protected access in AbstractList, porque la referencia es un ArrayList, y pin has private access in Card.'),
      ),
      S(
        B('What final fixes', 'Lo que fija final'),
        B('Two final variables whose objects change. Does it compile?', 'Dos variables final cuyos objetos cambian. ¿Compila?'),
        'cat lessons/18/Fixed.java\njava lessons/18/Fixed.java',
        B('Dune! and 7. final forbids another assignment to the variable; the object it points at goes on being as mutable as before.', 'Dune! y 7. final prohíbe otra asignación a la variable; el objeto al que apunta sigue siendo tan mutable como antes.'),
        V('final is about the boxes title and days: walk the whole recording, and their arrows never move. What changes is at the other end: the text of the StringBuilder in line 4, and the box 0 of the array in line 7.', 'final habla de las cajas title y days: recorré toda la grabación, y sus flechas no se mueven nunca. Lo que cambia está en la otra punta: el texto del StringBuilder en la línea 4, y la caja 0 del arreglo en la línea 7.', '18/Fixed.java', { after: 7, mark: ['title', 'days', 'days[0]'] }, { 'main.days[0]': '7', 'main.title': '"Dune!"' }),
      ),
      S(
        B('A copy that does not change', 'Una copia que no cambia'),
        B('Open keeps the list it receives; Closed keeps List.copyOf. Predict the sizes, and what the last line does.', 'Open se queda con la lista que recibe; Closed, con List.copyOf. Predecí los tamaños, y qué hace la última línea.'),
        'cat lessons/18/Copies.java\njava lessons/18/Copies.java',
        B('2 1 and then 0 1. The last line throws UnsupportedOperationException: List.copyOf gives an unmodifiable list, so Closed can hand it out without another copy.', '2 1 y después 0 1. La última línea tira UnsupportedOperationException: List.copyOf da una lista no modificable, así que Closed la puede entregar sin otra copia.'),
      ),
      check(18, 6),
      LEAVE,
    ],
    'jls-access',
  );

  // 19 Records
  add(
    'records',
    'record-parts',
    [
      F(
        B('What one line brings', 'Lo que trae una línea'),
        [
          M('Line 11 is a whole record class. From its two components, title and pages, the compiler wrote everything in the panel: two private final fields and a constructor that fills them, among others.', 'La línea 11 es un record entero. De sus dos componentes, title y pages, el compilador escribió todo lo del panel: dos campos private final y un constructor que los llena, entre otros.', { after: 3, mark: ['a->', '#title', '#pages', '#Book(String, int)'] }),
          M('a.pages() calls the accessor: a method with the name of the component. It is not called getPages.', 'a.pages() llama al accesor: un método con el nombre del componente. No se llama getPages.', { after: 5, mark: ['#pages()', 'out'] }),
          M('a and b are two objects, and equals says true: the one of a record compares the components.', 'a y b son dos objetos, y equals dice true: el de un record compara los componentes.', { after: 6, mark: ['a->', 'b->', '#equals(Object)'] }),
          M('println(a) uses its toString: the name of the record and each component with its value.', 'println(a) usa su toString: el nombre del record y cada componente con su valor.', { after: [11, 5], mark: ['#toString()', 'out'] }),
        ],
        B('A record class declares its components and gets private final fields, a canonical constructor, one accessor per component, equals, hashCode and toString. It is final, it cannot extend another class, and it admits no more instance fields.', 'Un record declara sus componentes y recibe campos private final, un constructor canónico, un accesor por componente, equals, hashCode y toString. Es final, no puede extender otra clase, y no admite más campos de instancia.'),
      ),
      F(
        B('A filter before storing', 'Un filtro antes de guardar'),
        [
          M('A compact constructor has no list of parameters: they are the components. -5 arrives in the parameter pages; the fields are still at their default values.', 'Un constructor compacto no tiene lista de parámetros: son los componentes. En el parámetro pages llega -5; los campos siguen en sus valores por defecto.', { calling: 3, mark: ['pages', '#pages'] }),
          M('The body corrects the parameter: 1. In the object nothing has changed yet.', 'El cuerpo corrige el parámetro: 1. En el objeto todavía no cambió nada.', { after: 11, mark: ['pages', '#pages'] }),
          M('When the body ends, the compiler stores each parameter in its field, all together and once.', 'Cuando termina el cuerpo, el compilador guarda cada parámetro en su campo, todos juntos y una sola vez.', { after: [9, 2], mark: ['this.title', 'this.pages'] }),
          M('The record was born already filtered: pages=1.', 'El record nació ya filtrado: pages=1.', { after: 8, mark: ['out'] }),
        ],
        B('The compact constructor checks or changes the parameters, and the compiler stores them at the end. Assigning this.pages in it does not compile.', 'El constructor compacto comprueba o cambia los parámetros, y el compilador los guarda al final. Asignar this.pages adentro no compila.'),
      ),
      F(
        B('Closed, up to the first arrow', 'Cerrado, hasta la primera flecha'),
        [
          M('This component is an array. The constructor of the compiler stored the arrow as it came: main and the record share the array.', 'Este componente es un arreglo. El constructor del compilador guardó la flecha como vino: main y el record comparten el arreglo.', { after: 4, mark: ['days', 'loan.days', 'days->'] }),
          M('Nobody can store another arrow in loan. But the array can change, and line 5 changes it.', 'Nadie puede guardar otra flecha en loan. Pero el arreglo sí puede cambiar, y la línea 5 lo cambia.', { after: 5, mark: ['days[0]', 'loan.days'] }),
          M('The record prints 0. Its immutability is shallow: it covers its boxes, not what is at the end of the arrows.', 'El record imprime 0. Su inmutabilidad es superficial: alcanza a sus cajas, no a lo que hay en la punta de las flechas.', { after: 6, mark: ['out'] }),
        ],
        B('A record fixes its fields, not the objects they point at. With an array or a list as a component, the defensive copy is still up to you, in the compact constructor.', 'Un record fija sus campos, no los objetos a los que apuntan. Con un arreglo o una lista como componente, la copia defensiva sigue siendo tuya, en el constructor compacto.'),
      ),
    ],
    B('Change what the compact constructor does in the second scene, and add the copy in the third one. Before each step, say which value reaches the field.', 'Cambiá lo que hace el constructor compacto en la segunda escena, y agregá la copia en la tercera. Antes de cada paso, decí qué valor llega al campo.'),
    [
      Q(
        B('Given record Book(String title, int pages) {} and a Book in the variable book, which expression does not compile?', 'Con record Book(String title, int pages) {} y un Book en la variable book, ¿qué expresión no compila?'),
        [B('book.title().length()', 'book.title().length()'), B('book.getTitle()', 'book.getTitle()'), B('new Book(null, 310)', 'new Book(null, 310)'), B('book.equals("Dune")', 'book.equals("Dune")')],
        1,
        B('The accessor has the name of the component, title(), with no get.', 'El accesor tiene el nombre del componente, title(), sin get.'),
        [B('title() is the accessor and gives a String, which has length().', 'title() es el accesor y da un String, que tiene length().'), null, B('null can go to a String. The constructor of the compiler checks nothing.', 'null puede ir a un String. El constructor del compilador no comprueba nada.'), B('equals takes any Object. The answer is false, and it compiles.', 'equals recibe cualquier Object. La respuesta es false, y compila.')],
      ),
      Q(
        ASK,
        [prints('true 4'), prints('false 5'), prints('true 5'), noCompile],
        0,
        B('The compact constructor strips the spaces before anything is stored. Both records hold Dune, with 4 letters, and equals compares the components.', 'El constructor compacto saca los espacios antes de que algo se guarde. Los dos records guardan Dune, con 4 letras, y equals compara los componentes.'),
        [null, B('That would be without the compact constructor: the space would be part of the title.', 'Eso sería sin el constructor compacto: el espacio sería parte del título.'), B('If equals gives true, the two titles are equal, and so is their length.', 'Si equals da true, los dos títulos son iguales, y su largo también.'), B('title = title.strip() assigns the parameter, and that is allowed. this.title = ... is what is not.', 'title = title.strip() asigna el parámetro, y eso se puede. Lo que no se puede es this.title = ...')],
        'control/19/c1',
      ),
      Q(
        ASK,
        [prints('14 true'), prints('14 false'), prints('7 false'), noCompile],
        2,
        B('a shares the array with main, so it sees the 7. And same is false from before the change: equals of the record asks the arrays, and equals of an array only says whether they are the same object.', 'a comparte el arreglo con main, así que ve el 7. Y same ya era false antes del cambio: el equals del record les pregunta a los arreglos, y el equals de un arreglo solo dice si son el mismo objeto.'),
        [B('Neither thing: the record made no copy of the array, and two arrays with the same numbers are not equal for equals.', 'Ninguna de las dos cosas: el record no hizo una copia del arreglo, y dos arreglos con los mismos números no son iguales para equals.'), B('For that, a would need its own copy. The constructor of the compiler stores the arrow it receives.', 'Para eso, a necesitaría su propia copia. El constructor del compilador guarda la flecha que recibe.'), null, B('A component can be an array. The final field fixes the arrow, not the contents.', 'Un componente puede ser un arreglo. El campo final fija la flecha, no el contenido.')],
        'control/19/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('A record that checks', 'Un record que comprueba'),
        B('Card strips the name, rejects a number below 1, and has a second constructor. Predict the three lines and how it ends.', 'Card le saca los espacios al nombre, rechaza un número menor que 1, y tiene un segundo constructor. Predecí las tres líneas y cómo termina.'),
        'cat lessons/19/Member.java\njava lessons/19/Member.java',
        B('Card[name=Ana, number=7], 3 7, and Card[name=Luis, number=1]. Then IllegalArgumentException: number 0. The second constructor has to begin with this(...): everything goes through the filter.', 'Card[name=Ana, number=7], 3 7, y Card[name=Luis, number=1]. Después IllegalArgumentException: number 0. El segundo constructor tiene que empezar con this(...): todo pasa por el filtro.'),
      ),
      S(
        B('Equal, component by component', 'Iguales, componente por componente'),
        B('Two equal books, and two loans whose component is an array. Write the five answers.', 'Dos libros iguales, y dos préstamos cuyo componente es un arreglo. Escribí las cinco respuestas.'),
        'cat lessons/19/Same.java\njava lessons/19/Same.java',
        B('false true true, and then false true. Two different arrays with a 14 are not equal; the same array is equal to itself.', 'false true true, y después false true. Dos arreglos distintos con un 14 no son iguales; el mismo arreglo es igual a sí mismo.'),
      ),
      S(
        B('A list inside', 'Una lista adentro'),
        B('Shelf stores the list as it comes; Safe, a copy. Then the original changes.', 'Shelf guarda la lista como viene; Safe, una copia. Después cambia la original.'),
        'cat lessons/19/WithList.java\njava lessons/19/WithList.java',
        B('Shelf[titles=[Dune, Emma]] Safe[titles=[Dune]]. One line in the compact constructor is the difference.', 'Shelf[titles=[Dune, Emma]] Safe[titles=[Dune]]. La diferencia es una línea en el constructor compacto.'),
        V('Follow the two fields called titles. The one of Shelf goes to the same ArrayList as the variable titles of main, so Emma got into it too. The one of Safe goes to another list, the one that List.copyOf made.', 'Seguí los dos campos que se llaman titles. El de Shelf va al mismo ArrayList que la variable titles de main, así que Emma también le entró. El de Safe va a otra lista, la que hizo List.copyOf.', '19/WithList.java', { after: 9, mark: ['shelf.titles', 'safe.titles'] }, { 'main.shelf.titles == main.titles': 'true', 'main.safe.titles == main.titles': 'false' }),
      ),
      S(
        B('What a record does not admit', 'Lo que un record no admite'),
        B('One declares an instance field of its own, and the other extends a class. Which part of each one is fine?', 'Uno declara un campo de instancia propio, y el otro extiende una clase. ¿Qué parte de cada uno está bien?'),
        "cat lessons/19/Extra.java lessons/19/Child.java\njavac -d /tmp/out lessons/19/Extra.java\njavac -d /tmp/out lessons/19/Child.java",
        B("Extra.java:9: field declaration must be static. static int made, just above, is allowed. Child.java:9: '{' expected: the syntax of a record has no extends. It can have implements.", "Extra.java:9: field declaration must be static. static int made, justo arriba, se puede. Child.java:9: '{' expected: la sintaxis de un record no tiene extends. Puede tener implements."),
      ),
      S(
        B('Neither get nor set', 'Ni get ni set'),
        B('The habits of a class with getters and setters, on a record.', 'Las costumbres de una clase con getters y setters, sobre un record.'),
        'cat lessons/19/NoGet.java\njavac -d /tmp/out lessons/19/NoGet.java',
        B('cannot find symbol: method getTitle(). And in line 5, pages has private access in Book: the fields of a record are private, and also final.', 'cannot find symbol: method getTitle(). Y en la línea 5, pages has private access in Book: los campos de un record son private, y además final.'),
      ),
      check(19, 6),
      LEAVE,
    ],
    'jls-records',
  );

  // 20 Enums
  add(
    'enums',
    'constants',
    [
      F(
        B('Each constant is an object', 'Cada constante es un objeto'),
        [
          M('Line 3 uses Kind for the first time, so the class is initialized. An enum is a class with one static field per constant: BOOK and MAP exist, and hold null for now.', 'La línea 3 usa Kind por primera vez, así que la clase se inicializa. Un enum es una clase con un campo estático por constante: BOOK y MAP existen, y por ahora guardan null.', { calling: 3, mark: ['class Kind', 'Kind.BOOK', 'Kind.MAP'] }),
          M('BOOK(21) in line 9 is a call to the constructor. It creates an object with its days at 21, and the constant keeps the arrow.', 'BOOK(21), en la línea 9, es una llamada al constructor. Crea un objeto con sus days en 21, y la constante se queda con la flecha.', { after: 9, mark: ['Kind.BOOK', 'Kind.BOOK->'] }),
          M('The same with MAP(7). All the constants are created, also the ones nobody asked for.', 'Lo mismo con MAP(7). Se crean todas las constantes, también las que nadie pidió.', { after: 10, mark: ['Kind.MAP', 'Kind.MAP->'] }),
          M('Only now k receives its arrow. It is a copy of the arrow in Kind.MAP: no new object.', 'Recién ahora k recibe su flecha. Es una copia de la de Kind.MAP: ningún objeto nuevo.', { after: 3, mark: ['k', 'Kind.MAP'] }),
          M('k.days reads the field of that object: 7.', 'k.days lee el campo de ese objeto: 7.', { after: 4, mark: ['k.days', 'out'] }),
        ],
        B('Each constant of an enum is one object, created when the class is initialized, in the order of the text. The constructor is private, written or not, and nobody else can say new.', 'Cada constante de un enum es un objeto único, creado al inicializar la clase, en el orden del texto. El constructor es private, se escriba o no, y nadie más puede decir new.'),
      ),
      F(
        B('Always the same object', 'Siempre el mismo objeto'),
        [
          M('a receives the arrow of Kind.MAP. The two objects have been there since the class was initialized.', 'a recibe la flecha de Kind.MAP. Los dos objetos están desde que se inicializó la clase.', { after: 3, mark: ['a', 'Kind.MAP->'] }),
          M('valueOf is a static method that the compiler adds to every enum: it looks for the constant with that name.', 'valueOf es un método estático que el compilador agrega a todo enum: busca la constante con ese nombre.', { calling: 4, mark: ['name', 'class Kind'] }),
          M('It answers with the arrow of the constant. a and b point at the same object, and a == b is true.', 'Contesta con la flecha de la constante. a y b apuntan al mismo objeto, y a == b es true.', { after: 5, mark: ['a', 'b', 'out'] }),
          M('ordinal() is the place of the constant in the list, counting from 0: MAP is 1.', 'ordinal() es el lugar de la constante en la lista, contando desde 0: MAP es 1.', { after: 6, mark: ['b->', 'out'] }),
        ],
        B('There is one object per constant in the whole program, so == compares enums well. valueOf wants the exact name, and values() gives an array with all of them, in order.', 'Hay un solo objeto por constante en todo el programa, así que == compara bien los enums. valueOf quiere el nombre exacto, y values() da un arreglo con todas, en orden.'),
      ),
      F(
        B('A constant with its own body', 'Una constante con su propio cuerpo'),
        [
          M('MAP has braces: a body. Its object is not a plain Kind but one of a class with no name that extends Kind. The drawing writes it Kind.MAP {}.', 'MAP tiene llaves: un cuerpo. Su objeto no es un Kind a secas, sino uno de una clase sin nombre que extiende Kind. El dibujo lo escribe Kind.MAP {}.', { after: 3, mark: ['k', 'Kind.MAP->'] }),
          M('k.days() goes to the method that this body brings, in line 10, and not to the one in line 12.', 'k.days() va al método que trae ese cuerpo, en la línea 10, y no al de la línea 12.', { after: 10, mark: ['line', 'Kind.MAP->'] }),
          M('It prints 7. BOOK, with no body, would use the one the enum declares.', 'Imprime 7. BOOK, sin cuerpo, usaría el del enum.', { after: 4, mark: ['out', 'Kind.BOOK->'] }),
        ],
        B('A constant can bring its own version of a method. If the enum declares it abstract, every constant has to bring one. After the last constant goes a semicolon when anything else follows.', 'Una constante puede traer su propia versión de un método. Si el enum lo declara abstract, todas tienen que traer una. Después de la última constante va un punto y coma cuando sigue algo más.'),
      ),
    ],
    B('Ask valueOf for a name that is not there in the second scene, and change the constant in the third one. Before each step, say how many Kind objects there are.', 'Pedile a valueOf un nombre que no está en la segunda escena, y cambiá la constante en la tercera. Antes de cada paso, decí cuántos objetos Kind hay.'),
    [
      Q(
        B('An enum Kind has three constants, and a program only uses Kind.BOOK, twice. How many Kind objects are created?', 'Un enum Kind tiene tres constantes, y un programa solo usa Kind.BOOK, dos veces. ¿Cuántos objetos Kind se crean?'),
        [B('One, the one it uses', 'Uno, el que usa'), B('Two, one per use', 'Dos, uno por uso'), B('Three, one per constant', 'Tres, uno por constante'), B('None: a constant is not an object', 'Ninguno: una constante no es un objeto')],
        2,
        B('The first use initializes the class, and that creates all its constants, once. The second use finds them made.', 'El primer uso inicializa la clase, y eso crea todas sus constantes, una vez. El segundo uso las encuentra hechas.'),
        [B('The constants are static fields of one class: they are all initialized together.', 'Las constantes son campos estáticos de una misma clase: se inicializan todas juntas.'), B('Kind.BOOK reads an arrow. Using it creates nothing.', 'Kind.BOOK lee una flecha. Usarla no crea nada.'), null, B('It is one: it has fields and methods, and it lives on the heap.', 'Lo es: tiene campos y métodos, y vive en el montón.')],
      ),
      Q(
        ASK,
        [prints('ascc'), prints('acs'), prints('sacc'), prints('accs')],
        3,
        B('a comes out before Kind is used. Then the class is initialized in the order of the text: the two constants, each with its constructor, and after them the static block.', 'a sale antes de que se use Kind. Después la clase se inicializa en el orden del texto: las dos constantes, cada una con su constructor, y después de ellas el bloque estático.'),
        [B('In other classes a static block runs before any constructor. In an enum the constants are the first static fields, so their constructors go first.', 'En otras clases un bloque estático corre antes que cualquier constructor. En un enum las constantes son los primeros campos estáticos, así que sus constructores van primero.'), B('MAP is created too, although the program only names BOOK.', 'MAP también se crea, aunque el programa solo nombre BOOK.'), B('The class is initialized with its first use, in line 4, not at the start of the program.', 'La clase se inicializa con su primer uso, en la línea 4, no al arrancar el programa.'), null],
        'control/20/c1',
      ),
      Q(
        ASK,
        [noCompile, prints('21'), prints('0'), prints('BOOK')],
        0,
        B('The constructor of an enum cannot be public or protected: modifier public not allowed here. Without the modifier it is private, and the program would print 21.', 'El constructor de un enum no puede ser public ni protected: modifier public not allowed here. Sin el modificador es private, y el programa imprimiría 21.'),
        [null, B('That is what it prints once public is removed.', 'Eso es lo que imprime cuando se saca public.'), B('The constructor does assign days. But the program does not get to run.', 'El constructor sí asigna days. Pero el programa no llega a correr.'), B('k.days is an int. BOOK would be the text of println(k).', 'k.days es un int. BOOK sería el texto de println(k).')],
        'control/20/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('An enum with everything', 'Un enum con todo'),
        B('Two private fields, two constructors and two methods. values() goes through the constants. Write the three lines.', 'Dos campos private, dos constructores y dos métodos. values() recorre las constantes. Escribí las tres líneas.'),
        'cat lessons/20/Fields.java\njava lessons/20/Fields.java',
        B('0 BOOK 21 true, 1 MAP 7 false and 2 FILM 3 false. MAP(7) goes into the constructor with one int, which calls the other one.', '0 BOOK 21 true, 1 MAP 7 false y 2 FILM 3 false. MAP(7) entra en el constructor de un int, que llama al otro.'),
        V('The three constants are static fields of Kind, and they are filled one at a time. With the constructor of MAP open, BOOK already has its object, and MAP and FILM are still null. main has not finished its first line.', 'Las tres constantes son campos estáticos de Kind, y se llenan de a una. Con el constructor de MAP abierto, BOOK ya tiene su objeto, y MAP y FILM siguen en null. main no terminó su primera línea.', '20/Fields.java', { calling: 11, mark: ['class Kind', 'Kind.BOOK', 'Kind.MAP'] }, { 'Kind.BOOK': 'Kind', 'Kind.MAP': 'null', 'Kind.FILM': 'null' }),
      ),
      S(
        B('Constructors before the static block', 'Constructores antes que el bloque estático'),
        B('Write the order of the five lines. Remember when a class is initialized.', 'Escribí el orden de las cinco líneas. Acordate de cuándo se inicializa una clase.'),
        'cat lessons/20/Order.java\njava lessons/20/Order.java',
        B('main, constructor of BOOK, constructor of MAP, static block and again. Kind.BOOK, in the last line, runs nothing.', 'main, constructor of BOOK, constructor of MAP, static block y again. Kind.BOOK, en la última línea, no corre nada.'),
      ),
      S(
        B('One body per constant', 'Un cuerpo por constante'),
        B('of is abstract in the enum, and each constant writes its own.', 'of es abstract en el enum, y cada constante escribe el suyo.'),
        'cat lessons/20/Bodies.java\njava lessons/20/Bodies.java',
        B('NONE 0 and DAILY 20. If a constant had no body, the enum would not compile.', 'NONE 0 y DAILY 20. Si una constante no tuviera cuerpo, el enum no compilaría.'),
      ),
      S(
        B('An enum in a switch', 'Un enum en un switch'),
        B('A switch that is an expression, with no default. In the labels, BOOK goes without Kind in front. Does it compile?', 'Un switch que es una expresión, sin default. En las etiquetas, BOOK va sin Kind adelante. ¿Compila?'),
        'cat lessons/20/Choose.java\njava lessons/20/Choose.java',
        B('21 3. The three cases cover the three constants, so no default is needed.', '21 3. Los tres casos cubren las tres constantes, así que no hace falta un default.'),
      ),
      S(
        B('A name that is not there', 'Un nombre que no está'),
        B('valueOf twice, with one letter in a different case.', 'Dos veces valueOf, con una diferencia de mayúsculas.'),
        'cat lessons/20/NoSuch.java\njava lessons/20/NoSuch.java',
        B('BOOK, and then IllegalArgumentException: No enum constant NoSuch.Kind.Book.', 'BOOK, y después IllegalArgumentException: No enum constant NoSuch.Kind.Book.'),
      ),
      S(
        B('Nobody else creates one', 'Nadie más crea uno'),
        B('One program says new, and the other makes the constructor public.', 'Un programa dice new, y el otro hace public al constructor.'),
        'cat lessons/20/NewOne.java lessons/20/NotPublic.java\njavac -d /tmp/out lessons/20/NewOne.java\njavac -d /tmp/out lessons/20/NotPublic.java',
        B('enum classes may not be instantiated, and modifier public not allowed here.', 'enum classes may not be instantiated, y modifier public not allowed here.'),
      ),
      check(20, 7),
      LEAVE,
    ],
    'jls-enums',
  );

  // 21 Classes inside classes
  add(
    'nested-classes',
    'outer-arrow',
    [
      F(
        B('The hidden arrow', 'La flecha oculta'),
        [
          M('Slot is declared inside Shelf, without static: it is an inner class. First, a Shelf.', 'Slot está declarada adentro de Shelf, sin static: es una clase interna. Primero, un Shelf.', { after: 3, mark: ['shelf', 'shelf->'] }),
          M('shelf.new Slot() creates the inner object from that Shelf. The first thing it receives is an arrow to it, in a field that nobody wrote: Shelf.this.', 'shelf.new Slot() crea el objeto interno desde ese Shelf. Lo primero que recibe es una flecha hacia él, en un campo que nadie escribió: Shelf.this.', { after: 11, mark: ['this.this$0', 'shelf->'] }),
          M('Two objects, joined by that arrow. Slot is not inside Shelf on the heap: only its class is inside the other one.', 'Dos objetos, unidos por esa flecha. En el montón Slot no está adentro de Shelf: lo que está adentro es solo su clase.', { after: 4, mark: ['slot', 'slot.this$0'] }),
          M('place() uses room, which belongs to the Shelf, as if it were its own: the hidden arrow leads there. 7 * 10 + 1 prints 71.', 'place() usa room, que es del Shelf, como si fuera propio: la flecha oculta lleva hasta ahí. 7 * 10 + 1 imprime 71.', { after: 5, mark: ['shelf.room', 'slot.n', 'out'] }),
        ],
        B('An object of an inner class such as Slot always belongs to an object of the outer one, and is created from it: shelf.new Slot(). A static nested class has no such arrow: new Shelf.Slot().', 'Un objeto de una clase interna como Slot siempre es de un objeto de la exterior, y se crea desde él: shelf.new Slot(). Una anidada estática no tiene esa flecha: new Shelf.Slot().'),
      ),
      F(
        B('Three x, three ways of naming them', 'Tres x, tres formas de nombrarlas'),
        [
          M('Inside show there are three boxes called x: the parameter, the field of the Slot and the field of the Shelf, behind the hidden arrow.', 'Adentro de show hay tres cajas que se llaman x: el parámetro, el campo del Slot y el campo del Shelf, detrás de la flecha oculta.', { calling: [3, 3], mark: ['x', 'this.x', 'this.this$0'] }),
          M('x alone is the closest one, the parameter: 3.', 'x solo es la más cercana, el parámetro: 3.', { after: 11, mark: ['x', 'out'] }),
          M('this.x is the field of the inner object: 2.', 'this.x es la del objeto interno: 2.', { after: 12, mark: ['this.x', 'out'] }),
          M('Shelf.this.x follows the hidden arrow to the outer one: 1.', 'Shelf.this.x sigue la flecha oculta hasta el exterior: 1.', { after: 13, mark: ['this.this$0', 'out'] }),
        ],
        B('this is always the object of the class where the line is written. For the outer one, the name of its class goes in front: Shelf.this.', 'this es siempre el objeto de la clase donde está escrita la línea. Para el exterior, el nombre de su clase va adelante: Shelf.this.'),
      ),
      F(
        B('A class that takes a variable with it', 'Una clase que se lleva una variable'),
        [
          M('Rule is a local class: it is declared inside main and exists only there. Its method uses days, a variable of main.', 'Rule es una clase local: está declarada adentro de main y existe solo ahí. Su método usa days, una variable de main.', { after: 3, mark: ['days'] }),
          M('When the object is created, it keeps a copy of days. The variable is in the frame, and the copy, in the object.', 'Al crearse, el objeto se guarda una copia de days. La variable está en el marco, y la copia, en el objeto.', { after: 9, mark: ['days', 'rule.val$days'] }),
          M('twice() reads the copy. The frame of main could be gone and it would still work.', 'twice() lee la copia. El marco de main podría haberse ido, y andaría igual.', { calling: 10, mark: ['this.val$days'] }),
          M('It prints 28.', 'Imprime 28.', { after: 10, mark: ['out'] }),
        ],
        B('A local or an anonymous class can use the local variables around it only if they are final or effectively final: assigned once. An anonymous one is declared and created in the same expression, and cannot declare a constructor.', 'Una clase local o anónima puede usar las variables locales que la rodean solo si son final o efectivamente final: asignadas una sola vez. Una anónima se declara y se crea en la misma expresión, y no puede declarar un constructor.'),
      ),
    ],
    B('Make Slot static in the first scene and look for the arrow; in the third one, take the name away from the class and then change days. Before each step, say where each value is read from.', 'Hacé static a Slot en la primera escena y buscá la flecha; en la tercera, sacale el nombre a la clase y después cambiá days. Antes de cada paso, decí de dónde se lee cada valor.'),
    [
      Q(
        B('Slot is an inner class of Shelf, not static, and shelf is a Shelf. How is a Slot created from main?', 'Slot es una clase interna de Shelf, no estática, y shelf es un Shelf. ¿Cómo se crea un Slot desde main?'),
        [B('shelf.new Slot()', 'shelf.new Slot()'), B('new Shelf.Slot()', 'new Shelf.Slot()'), B('new shelf.Slot()', 'new shelf.Slot()'), B('Shelf.new Slot()', 'Shelf.new Slot()')],
        0,
        B('The outer object goes before new: it is the one the hidden arrow will point at.', 'El objeto exterior va antes de new: es al que va a apuntar la flecha oculta.'),
        [null, B('That is how a static nested one is created. For an inner one, the outer object is missing.', 'Así se crea una anidada estática. Para una interna, falta el objeto exterior.'), B('After new goes the name of a class. shelf is a variable, and its place is before new.', 'Después de new va el nombre de una clase. shelf es una variable, y su lugar es antes de new.'), B('Before new goes an object, not a class: the arrow needs somewhere to go.', 'Antes de new va un objeto, no una clase: la flecha necesita adónde ir.')],
      ),
      Q(
        ASK,
        [prints('14 1'), prints('13 2'), prints('3 12'), noCompile],
        1,
        B('books alone is the field of the Slot: from 1 to 2. Shelf.this.books is the field of the outer object: from 3 to 13.', 'books solo es el campo del Slot: de 1 a 2. Shelf.this.books es el del objeto exterior: de 3 a 13.'),
        [B('books++ does not reach the Shelf: the field of the inner class shadows the one in the outer class.', 'books++ no llega al Shelf: el campo de la clase interna tapa al de la exterior.'), null, B('Shelf.this is the outer object, not the inner one.', 'Shelf.this es el objeto exterior, no el interno.'), B('An inner class can have a field with the same name, and can change the fields of the outer object.', 'Una clase interna puede tener un campo con el mismo nombre, y puede cambiar los campos del objeto exterior.')],
        'control/21/c1',
      ),
      Q(
        ASK,
        [prints('14'), prints('15'), prints('0'), noCompile],
        3,
        B('days is assigned twice, in its declaration and in days++. It is not effectively final, so the anonymous class cannot use it, even if it does not change afterwards.', 'days se asigna dos veces, en su declaración y en days++. No es efectivamente final, así que la clase anónima no la puede usar, aunque después no cambie.'),
        [B('That would be a copy from before days++, and the class is declared after. In any case, it does not compile.', 'Eso sería una copia de antes de days++, y la clase se declara después. De todos modos, no compila.'), B('It is what one would expect, and the rule is simpler and stricter: a variable that is assigned more than once cannot be captured.', 'Es lo que uno esperaría, y la regla es más simple y más estricta: una variable que se asigna más de una vez no se puede capturar.'), B('A captured variable is not a field that starts at its default value. And here nothing runs.', 'Una variable capturada no es un campo que arranque en su valor por defecto. Y acá nada corre.'), null],
        'control/21/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Who each one belongs to', 'De quién es cada uno'),
        B('Two shelves, slots created from outside and from inside, and a static nested class. Predict the three lines.', 'Dos estantes, lugares creados desde afuera y desde adentro, y una anidada estática. Predecí las tres líneas.'),
        'cat lessons/21/Create.java\njava lessons/21/Create.java',
        B('C1 B1, B2 and red. one sees the change of room because it has an arrow to a, not a copy. Inside a method of Shelf, new Slot() uses this as the outer object.', 'C1 B1, B2 y red. one ve el cambio de room porque tiene una flecha hacia a, no una copia. Adentro de un método de Shelf, new Slot() usa this como objeto exterior.'),
        V('Each Slot has one box more than its source: the hidden arrow to its Shelf. The one of one goes to a and the one of two goes to b, and that is where place() finds room. Go on to line 10: Label has no such box.', 'Cada Slot tiene una caja más que su fuente: la flecha oculta hacia su Shelf. La de one va a a y la de two va a b, y por ahí encuentra place() el campo room. Seguí hasta la línea 10: Label no tiene esa caja.', '21/Create.java', { after: 7, mark: ['one.this$0', 'two.this$0'] }, { 'main.one.this$0 == main.a': 'true', 'main.two.this$0 == main.b': 'true', 'main.a.room': '"C" in the pool' }),
      ),
      S(
        B('See the hidden arrow', 'Ver la flecha oculta'),
        B('javap -p lists what a class file has, also what nobody wrote. Compare the inner class with the static one.', 'javap -p lista lo que tiene un archivo de clase, también lo que nadie escribió. Compará la clase interna con la estática.'),
        "javac -d /tmp/out lessons/21/Create.java\njavap -p -cp /tmp/out 'Shelf$Slot'\njavap -p -cp /tmp/out 'Shelf$Label'",
        B('Slot has a field final Shelf this$0, and its constructor receives a Shelf. Label has only color and the constructor of the source.', 'Slot tiene un campo final Shelf this$0, y su constructor recibe un Shelf. Label tiene solo color y el constructor del fuente.'),
      ),
      S(
        B('With no outer object', 'Sin objeto exterior'),
        B('A static nested class that reads an instance field, and an inner one created in main. Look for the two errors.', 'Una anidada estática que lee un campo de instancia, y una interna creada en main. Buscá los dos errores.'),
        'cat lessons/21/FromStatic.java\njavac -d /tmp/out lessons/21/FromStatic.java',
        B('2 errors: non-static variable room, and non-static variable this. Both cannot be referenced from a static context: there is no FromStatic to ask.', '2 errores: non-static variable room, y non-static variable this. Las dos cannot be referenced from a static context: no hay ningún FromStatic al que pedirle.'),
      ),
      S(
        B('Three names again', 'Otra vez tres nombres'),
        B('Say which line prints outer before running it.', 'Decí qué línea imprime outer antes de correrlo.'),
        'cat lessons/21/ThreeNames.java\njava lessons/21/ThreeNames.java',
        B('parameter, inner and outer.', 'parameter, inner y outer.'),
      ),
      S(
        B('Each object, its copy', 'Cada objeto, su copia'),
        B('rule returns an object of a local class. When getAsInt is called, the frame where days lived is already gone. In the second program, days changes.', 'rule devuelve un objeto de una clase local. Cuando se llama a getAsInt, el marco donde vivía days ya no está. En el segundo programa, days cambia.'),
        'cat lessons/21/Capture.java lessons/21/Moves.java\njava lessons/21/Capture.java\njavac -d /tmp/out lessons/21/Moves.java',
        B('14 42: each object kept its own days. Then Moves.java:6: local variables referenced from an inner class must be final or effectively final. A record or an enum declared inside a method cannot use those variables at all, not even a final one: it is static, although nobody wrote it.', '14 42: cada objeto se guardó su propio days. Después Moves.java:6: local variables referenced from an inner class must be final or effectively final. Un record o un enum declarado adentro de un método no puede usar esas variables, ni siquiera una final: es static, aunque nadie lo haya escrito.'),
      ),
      S(
        B('With no name and no constructor', 'Sin nombre y sin constructor'),
        B('An anonymous class that extends Book, with an argument, a field and a block. The other one wants a constructor.', 'Una clase anónima que extiende Book, con un argumento, un campo y un bloque. La otra quiere un constructor.'),
        'cat lessons/21/OnTheSpot.java lessons/21/NoName.java\njava lessons/21/OnTheSpot.java\njavac -d /tmp/out lessons/21/NoName.java',
        B('Dune x3 and Emma: a block does the work of the constructor. Then invalid method declaration; return type required: Object() is not the name of that class, which has none.', 'Dune x3 y Emma: un bloque hace el trabajo del constructor. Después invalid method declaration; return type required: Object() no es el nombre de esa clase, que no tiene ninguno.'),
      ),
      check(21, 7),
      LEAVE,
    ],
    'jls-inner',
  );

  // 22 An object in layers
  add(
    'inheritance',
    'layers',
    [
      F(
        B('One object, several layers', 'Un objeto, varias capas'),
        [
          M('Line 3 starts with new Book(). A single object appears on the heap, and it comes in layers: Object on top, then Item, then Book. Each class of the chain has its part, with the fields that class declares.', 'La línea 3 empieza con new Book(). En el montón aparece un solo objeto, y viene por capas: arriba Object, después Item, después Book. Cada clase de la cadena tiene su parte, con los campos que declara esa clase.', { calling: 3, mark: ['this->', 'layer this Item', 'layer this Book'] }),
          M('title is declared in Item, and this Book has it. Line 4 writes book.title as if Book had declared it: the field is inherited.', 'title se declara en Item, y este Book lo tiene. La línea 4 escribe book.title como si lo hubiera declarado Book: el campo se hereda.', { after: 4, mark: ['book.title', 'layer book Item'] }),
          M('pages is in Book\'s layer. An object created with new Item() would not have it.', 'pages está en la capa de Book. Un objeto creado con new Item() no lo tendría.', { after: 5, mark: ['book.pages', 'layer book Book'] }),
          M('It prints Dune. Look at the heap: there is no separate Item anywhere. The Book is the Item.', 'Imprime Dune. Mirá el montón: no hay ningún Item aparte. El Book es el Item.', { after: 6, mark: ['book', 'out'] }),
        ],
        B('extends does not connect two objects. It says that every object of the subclass also has what the superclass declares: one new, one object, with the fields of its whole chain.', 'extends no conecta dos objetos. Dice que todo objeto de la subclase tiene también lo que declara la superclase: un new, un objeto, con los campos de toda su cadena.'),
      ),
      F(
        B('Built from the top down', 'Se construye de arriba hacia abajo'),
        [
          M('The object already exists, whole, with every field at its default value, Item\'s as well as Book\'s.', 'El objeto ya existe, entero, con todos sus campos en el valor por defecto: los de Item y los de Book.', { calling: 3, mark: ['#1', 'this->'] }),
          M('Before Book does anything itself, its constructor calls Item\'s. Nobody wrote super() in line 14: the compiler puts it there.', 'Antes de que Book haga algo propio, su constructor llama al de Item. Nadie escribió super() en la línea 14: lo pone el compilador.', { calling: 14, mark: ['#2', 'line'] }),
          M('Item runs to the end: first its initializer, days = 21, and then the body of its constructor. Line 9 prints 21.', 'Item corre hasta el final: primero su inicializador, days = 21, y después el cuerpo de su constructor. La línea 9 imprime 21.', { after: 9, mark: ['#3', '#4', 'out'] }),
          M('Now it is Book\'s turn, in the same order: its initializer stores 100 in pages.', 'Ahora le toca a Book, en el mismo orden: su inicializador guarda 100 en pages.', { after: 13, mark: ['#5', 'this.pages'] }),
          M('And last, the body of its constructor: 310.', 'Y al final, el cuerpo de su constructor: 310.', { after: 3, mark: ['#6', 'book.pages'] }),
        ],
        B('A constructor that does not start with this(...) first calls a constructor of the superclass; if you do not write super(...), the compiler adds super() with no arguments. Then the initializers of that class run, and then the rest of its constructor. From Object down.', 'Un constructor que no empieza con this(...) llama primero a uno de su superclase; si no escribís super(...), el compilador agrega super() sin argumentos. Después corren los inicializadores de esa clase, y después el resto de su constructor. De Object hacia abajo.'),
      ),
      F(
        B('Two fields with the same name', 'Dos campos con el mismo nombre'),
        [
          M('Item declares days, and Book declares another days. Nothing was replaced: the object has both boxes, one in each layer, with 21 and 7.', 'Item declara days, y Book declara otro days. Nada se reemplazó: el objeto tiene las dos cajas, una en cada capa, con 21 y 7.', { after: 3, mark: ['book.Item/days', 'book.days'] }),
          M('Line 4 copies the arrow. The two variables point at the same object, but each arrow carries the label of its variable: Book and Item.', 'La línea 4 copia la flecha. Las dos variables apuntan al mismo objeto, pero cada flecha lleva la etiqueta de su variable: Book e Item.', { after: 4, mark: ['book', 'item'] }),
          M('book is a Book, so book.days is the box in Book\'s layer. It prints 7.', 'book es un Book, así que book.days es la caja de la capa de Book. Imprime 7.', { after: 5, mark: ['book', 'book.days', 'out'] }),
          M('item is an Item, so item.days is the box in Item\'s layer. It prints 21, from the same object.', 'item es un Item, así que item.days es la caja de la capa de Item. Imprime 21, desde el mismo objeto.', { after: 6, mark: ['item', 'item.Item/days', 'out'] }),
        ],
        B('A field with a repeated name hides the one above; it does not replace it. Which of the two you get depends on the declared type of the reference, not on the object. The next lesson shows that methods do the opposite.', 'Un campo con el nombre repetido oculta al de arriba; no lo reemplaza. Cuál de los dos te toca depende del tipo declarado de la referencia, no del objeto. La próxima lección muestra que con los métodos es al revés.'),
      ),
    ],
    B('In the second scene, make Item\'s constructor call a method, and then make it need an int. In the third one, take the word int away from line 15. Before moving on, say how many boxes the object has.', 'En la segunda escena, hacé que el constructor de Item llame a un método, y después que pida un int. En la tercera, sacale la palabra int a la línea 15. Antes de avanzar, decí cuántas cajas tiene el objeto.'),
    [
      Q(
        B('Book extends Item, and each class declares one field. What does new Book() create?', 'Book extiende Item, y cada clase declara un campo. ¿Qué crea new Book()?'),
        [B('Two objects: a Book, with an arrow to its Item', 'Dos objetos: un Book, con una flecha hacia su Item'), B('One object, with both fields', 'Un objeto, con los dos campos'), B('One object, with the field of Book; the other one is in the class Item', 'Un objeto, con el campo de Book; el otro está en la clase Item')],
        1,
        B('One new, one object. It has room for the fields of every class of its chain.', 'Un new, un objeto. Tiene lugar para los campos de cada clase de su cadena.'),
        [B('An arrow to another object is a field that somebody declares. extends declares none.', 'Una flecha hacia otro objeto es un campo que alguien declara. extends no declara ninguno.'), null, B('Only static fields live in the class. An instance field is in each object, whichever class declares it.', 'En la clase viven solo los campos estáticos. Un campo de instancia está en cada objeto, lo declare la clase que lo declare.')],
      ),
      Q(
        ASK,
        [prints('abcdef'), prints('dabcef'), prints('adbcef'), prints('adefbc')],
        2,
        B('First the two classes are initialized, the superclass first: a, d. Then the object is built from the top down, and in each class the block comes before the constructor: b, c, and then e, f.', 'Primero se inicializan las dos clases, la superclase antes: a, d. Después se construye el objeto de arriba hacia abajo, y en cada clase el bloque va antes que el constructor: b, c, y después e, f.'),
        [B('It would mean finishing Item, class and object, before touching Book. Both classes are ready before any object starts to be built.', 'Sería terminar con Item, clase y objeto, antes de tocar Book. Las dos clases están listas antes de que se empiece a construir ningún objeto.'), B('A class is initialized after its superclass, never before.', 'Una clase se inicializa después de su superclase, nunca antes.'), null, B('The body of Book\'s constructor comes last: the first thing it does is call Item\'s.', 'El cuerpo del constructor de Book va al final: lo primero que hace es llamar al de Item.')],
        'control/22/c1',
      ),
      Q(
        ASK,
        [prints('0 7 21'), prints('7 7 7'), prints('21 7 21'), prints('0 7 7')],
        0,
        B('Item\'s constructor calls Book\'s days(), whose field is still 0. Afterwards, item.days() runs the object\'s method, 7, and item.days reads the field that the type Item sees, 21.', 'El constructor de Item llama al days() de Book, cuyo campo todavía está en 0. Después, item.days() es el método del objeto, 7, e item.days es el campo que ve el tipo Item, 21.'),
        [null, B('For the first 7, Book\'s initializer would have to run before Item\'s constructor. And it is not the object that decides which field is read.', 'Para el primer 7, el inicializador de Book tendría que correr antes que el constructor de Item. Y un campo no se elige por el objeto.'), B('The first call is made inside Item\'s constructor, but the object is a Book, so the overriding method runs.', 'La primera llamada está adentro del constructor de Item, pero el objeto es un Book: el que corre es el método que sobrescribe.'), B('The last one is a field, with no parentheses. item is declared Item, and that is the box it reads.', 'Lo último es un campo, sin paréntesis. item está declarada Item, y esa es la caja que lee.')],
        'control/22/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Three constructors in a row', 'Tres constructores en fila'),
        B('Comic extends Book, which extends Item. Each constructor prints a line. Say in what order they come out, and what each one says.', 'Comic extiende Book, que extiende Item. Cada constructor imprime una línea. Decí en qué orden salen, y qué dice cada una.'),
        'cat lessons/22/Chain.java\njava lessons/22/Chain.java',
        B('Item Dune!, Book 96 and Comic 48. The calls go up with their arguments already worked out, and the lines are printed on the way down.', 'Item Dune!, Book 96 y Comic 48. Las llamadas suben con sus argumentos ya calculados, y las líneas se imprimen al bajar.'),
      ),
      S(
        B('Once per class, once per object', 'Una vez por clase, una vez por objeto'),
        B('Two Books are created. The digits come from static blocks, and the letters, from what runs for each object. Write the whole line.', 'Se crean dos Book. Los dígitos son bloques estáticos, y las letras, lo que corre por cada objeto. Escribí la línea entera.'),
        'cat lessons/22/Once.java\njava lessons/22/Once.java',
        B('1 2 a b c d a b c d. The static part runs once, the superclass\'s first. The block that prints c is written below the constructor, and it still runs before d. A static field that is not a constant, used through the subclass, as Book.count when Item declares it, initializes Item and not Book.', '1 2 a b c d a b c d. Lo estático corre una vez, primero la superclase. El bloque c está escrito debajo del constructor, y corre igual antes que d. Un campo static que no es una constante, usado a través de la subclase, como Book.count cuando lo declara Item, inicializa a Item y no a Book.'),
      ),
      S(
        B('Reach the hidden field', 'Llegar al campo oculto'),
        B('Book has its own days as well as Item\'s. The method all() reads them in three ways, before and after main changes one of them through an Item variable.', 'Book tiene su propio days y también el de Item. El método all() los lee de tres maneras, antes y después de que main cambie uno a través de una variable Item.'),
        'cat lessons/22/Fields.java\njava lessons/22/Fields.java',
        B('7 21 21 and then 7 30 30. super.days and a cast to Item both reach the hidden field, and item.days = 30 changed that one, not Book\'s.', '7 21 21 y después 7 30 30. super.days y un cast a Item llegan al oculto, e item.days = 30 cambió ese, no el de Book.'),
      ),
      S(
        B('A method called too early', 'Un método llamado antes de tiempo'),
        B('Item\'s constructor calls label(), which Book overrides to return its title. Predict the two lines.', 'El constructor de Item llama a label(), que Book sobrescribe para devolver su title. Predecí las dos líneas.'),
        'cat lessons/22/Early.java\njava lessons/22/Early.java',
        B('Item sees null, and then main sees Dune. Book\'s method ran before its field was initialized.', 'Item sees null, y después main sees Dune. El método de Book corrió antes que el inicializador de su campo.'),
        V('Two constructors are open for the same object, and a third frame, label, is the version of Book. The object already has its layer of Book, with title in null: the line that gives it "Dune" is still waiting for the constructor of Item to end.', 'Hay dos constructores abiertos para el mismo objeto, y un tercer marco, label, que es el de la versión de Book. El objeto ya tiene su capa de Book, con title en null: la línea que le da "Dune" todavía espera que termine el constructor de Item.', '22/Early.java', { calling: 10, mark: ['@1', 'line'] }, { 'label.this.title': 'null', frames: 'main > new Book > new Item > label' }),
      ),
      S(
        B('A superclass that asks for something', 'Una superclase que pide algo'),
        B('Item has only the constructor Item(String). Book writes no constructor, and Map writes one that does not call super(...). Which of the two compiles?', 'Item tiene solo el constructor Item(String). Book no escribe ningún constructor, y Map escribe uno que no llama a super(...). ¿Cuál de las dos compila?'),
        'cat lessons/22/NoDefault.java\njavac -d /tmp/out lessons/22/NoDefault.java',
        B('Neither: 2 errors, both constructor Item in class Item cannot be applied to given types. In Book, the default constructor calls super(); in Map, the compiler adds it at the start of the one that is written.', 'Ninguna: 2 errores, los dos constructor Item in class Item cannot be applied to given types. En Book, el constructor por defecto llama a super(); en Map, el compilador lo agrega al principio del que está escrito.'),
      ),
      S(
        B('What the compiler does not let you extend or postpone', 'Lo que no se puede extender ni postergar'),
        B('One class calls super(p) after an if, and the other one extends String. Look for the reason in each message.', 'Una clase llama a super(p) después de un if, y la otra extiende String. Buscá la razón en cada mensaje.'),
        'cat lessons/22/TooLate.java lessons/22/FinalParent.java\njavac -d /tmp/out lessons/22/TooLate.java\njavac -d /tmp/out lessons/22/FinalParent.java',
        B('call to super must be first statement in constructor: the layer above is built before this one does anything. And cannot inherit from final String.', 'call to super must be first statement in constructor: la capa de arriba se construye antes de que esta haga algo. Y cannot inherit from final String.'),
      ),
      check(22, 7),
      LEAVE,
    ],
    'jls-class-members',
  );

  // 23 Reference type, object type
  add(
    'reference-and-object-type',
    'two-types',
    [
      F(
        B('Two questions about one call', 'Dos preguntas sobre una llamada'),
        [
          M('item is declared Item, and its arrow goes to a Book. That makes two types: the label of the arrow, which the compiler sees, and the class of the object, which is only known while running.', 'item está declarada Item, y su flecha va hacia un Book. Son dos tipos: la etiqueta de la flecha, que ve el compilador, y la clase del objeto, que se conoce recién al correr.', { after: 3, mark: ['item', 'item->'] }),
          M('First question, while compiling: does Item have a days()? Yes, so the call is accepted. The compiler did not look at the object.', 'Primera pregunta, al compilar: ¿Item tiene un days()? Sí, así que la llamada se acepta. El compilador no miró el objeto.', { after: 3, mark: ['#call', 'item'] }),
          M('Second question, while running: which body? The search starts at the class of the object. Book has its own days(), so it ends there, and line 13 is the one that runs.', 'Segunda pregunta, al correr: ¿qué cuerpo? La búsqueda empieza en la clase del objeto. Book tiene su propio days(), así que termina ahí, y corre la línea 13.', { calling: 4, mark: ['#Book', '#result', 'this'] }),
          M('It prints 7.', 'Imprime 7.', { after: 4, mark: ['out'] }),
        ],
        B('The type of the variable decides what can be called; the class of the object decides which body runs. If the class does not have one, the search goes up to its superclass.', 'El tipo de la variable decide qué se puede llamar; la clase del objeto decide qué cuerpo corre. Si la clase no tiene uno, la búsqueda sube a su superclase.'),
      ),
      F(
        B('What does not ask the object', 'Lo que no le pregunta al objeto'),
        [
          M('The two classes have a static kind(). The call is written with a variable in front, as if it asked the object.', 'Las dos clases tienen un kind() estático. La llamada está escrita con una variable adelante, como si le preguntara al objeto.', { after: 3, mark: ['item', '#call'] }),
          M('A static method belongs to the class. The compiler already chose it with the declared type: Item\'s. Look at the new frame: it has no this.', 'Un método estático es de la clase. El compilador ya lo eligió con el tipo declarado: el de Item. Mirá el marco nuevo: no tiene this.', { calling: 4, mark: ['#Item', '#result', 'line'] }),
          M('It prints item, although the object is a Book. Book\'s kind() hides the other one; it does not override it.', 'Imprime item, aunque el objeto es un Book. El kind() de Book oculta al otro; no lo sobrescribe.', { after: 4, mark: ['item->', 'out'] }),
        ],
        B('Only instance methods that are not private are looked for in the object. Static methods, fields and private methods are settled while compiling, from the type the line is looking through.', 'Solo los métodos de instancia que no son private se buscan en el objeto. Los métodos estáticos, los campos y los métodos private quedan resueltos al compilar, con el tipo desde el que mira la línea.'),
      ),
      F(
        B('The rules for overriding', 'Las reglas para sobrescribir'),
        [
          M('Locked wants to replace Shelf\'s take(). It has the same name and the same parameters, so it is the same signature. That is what makes it an override.', 'Locked quiere reemplazar al take() de Shelf. Tiene el mismo nombre y los mismos parámetros, así que es la misma firma. Eso es lo que lo hace una sobrescritura.', { after: 3, mark: ['#signature', 'shelf->'] }),
          M('The rest cannot break what Shelf promised. It returns a Book, which is an Item. And it is public, which is wider than no modifier.', 'El resto no puede romper lo que prometió Shelf. Devuelve un Book, que es un Item. Y es public, que es más amplio que sin modificador.', { after: 3, mark: ['#returns', '#access', '#throws'] }),
          M('Line 4 only knows that shelf is a Shelf. It expects an Item, and it gets one, which happens to be a Book.', 'La línea 4 sabe solo que shelf es un Shelf. Espera un Item, y recibe uno, que resulta ser un Book.', { after: 4, mark: ['item', 'item->', '#result'] }),
        ],
        B('To override: the same signature, the same return type or a subtype, the same access or a wider one, and no new checked exception. @Override asks the compiler to check that there is something to override.', 'Para sobrescribir: la misma firma, el mismo tipo de retorno o un subtipo, el mismo acceso o uno más amplio, y ninguna excepción verificada nueva. @Override le pide al compilador que compruebe que hay algo que sobrescribir.'),
      ),
    ],
    B('Change the object and then the method in the first scene, and what kind is in the second one. In the third one, break one rule at a time. Before looking, say who decides: the label or the object.', 'Cambiá el objeto y después el método en la primera escena, y qué es kind en la segunda. En la tercera, rompé una regla por vez. Antes de mirar, decí quién decide: la etiqueta o el objeto.'),
    [
      Q(
        B('Item item = new Book(); Which type decides what about item.days()?', 'Item item = new Book(); ¿Qué tipo decide qué cosa en item.days()?'),
        [B('Book decides both: whether it compiles and which body runs', 'Book decide las dos cosas: si compila y qué cuerpo corre'), B('Item decides both, because that is how item is declared', 'Item decide las dos cosas, porque así está declarada item'), B('Item decides whether it compiles; Book, which body runs', 'Item decide si compila; Book, qué cuerpo corre')],
        2,
        B('The compiler has the declared type and nothing else. While running, the search for the body starts at the class of the object.', 'El compilador tiene el tipo declarado y nada más. Al correr, la búsqueda del cuerpo empieza en la clase del objeto.'),
        [B('If it were so, item.pages() would compile when only Book has it.', 'Si fuera así, item.pages() compilaría cuando solo lo tiene Book.'), B('That is how fields and static methods work, not instance methods.', 'Así funcionan los campos y los métodos estáticos, no los de instancia.'), null],
      ),
      Q(
        ASK,
        [prints('xyz'), prints('ayc'), prints('abc'), prints('ayz')],
        1,
        B('The field and the static method go by the declared type, Item: a and c. The instance method goes by the object, a Book: y.', 'El campo y el método estático van por el tipo declarado, Item: a y c. El método de instancia va por el objeto, un Book: y.'),
        [B('Only the method in the middle asks the object.', 'Solo el método del medio le pregunta al objeto.'), null, B('name() with parentheses is an instance method, and Book overrides it.', 'name() con paréntesis es un método de instancia, y Book lo sobrescribe.'), B('kind() is static: writing a variable in front does not make it ask the object.', 'kind() es estático: escribirle una variable adelante no hace que le pregunte al objeto.')],
        'control/23/c1',
      ),
      Q(
        ASK,
        [prints('7'), prints('21'), R('It throws an Exception', 'Tira una Exception', { kind: 'throws', exception: 'java.lang.Exception' }), noCompile],
        3,
        B('Book\'s days() declares a checked exception that Item\'s does not. The override is rejected, whether it ever throws it or not.', 'El days() de Book anuncia una excepción verificada que el de Item no anuncia. La sobrescritura se rechaza, la tire o no.'),
        [B('That would be the result without the throws clause.', 'Ese sería el resultado sin la cláusula throws.'), B('Having the same signature, Book\'s method is not an extra one that can be ignored: it is an invalid override.', 'Con la misma firma, el de Book no es un método aparte que se pueda ignorar: es una sobrescritura mal hecha.'), B('Declaring an exception does not throw it. And here nothing runs.', 'Anunciar una excepción no la tira. Y acá nada corre.'), null],
        'control/23/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('The same line, three objects', 'La misma línea, tres objetos'),
        B('An array of Item holds an Item, a Book and a Comic, and one line asks each of them for the same thing. Write the three lines it prints.', 'Un arreglo de Item guarda un Item, un Book y un Comic, y una sola línea les pide lo mismo a todos. Escribí las tres líneas que imprime.'),
        'cat lessons/23/Calls.java\njava lessons/23/Calls.java',
        B('item 21, then book, item 21, then book, item 7. Comic writes no label(), so Book\'s runs, and super.label() goes one class further up.', 'item 21, después book, item 21, después book, item 7. Comic no escribe label(), así que corre el de Book, y super.label() va una clase más arriba.'),
        V('Go to the last turn, where the object is a Comic. For days() the search starts in Comic and ends there. A few steps before, label() had gone past Comic, which does not write it, and stopped at Book. The declared type, Item, chose neither.', 'Andá a la última vuelta, donde el objeto es un Comic. Para days() la búsqueda empieza en Comic y termina ahí. Un rato antes, label() había pasado de largo por Comic, que no lo escribe, y paró en Book. El tipo declarado, Item, no eligió ninguno de los dos.', '23/Calls.java', { calling: [4, 6], mark: ['#call', '#Comic', '#result'] }, { frames: 'main > days', 'main.item': 'Comic' }),
      ),
      S(
        B('What the label does not offer', 'Lo que la etiqueta no ofrece'),
        B('The object is always a Book, with days() and pages(). Look at the declared type of each variable and mark the lines that do not compile.', 'El objeto es siempre un Book, con days() y pages(). Mirá el tipo declarado de cada variable y marcá las líneas que no compilan.'),
        'cat lessons/23/NotThere.java\njavac -d /tmp/out lessons/23/NotThere.java',
        B('2 errors, cannot find symbol in lines 4 and 6: an Item offers no pages(), and an Object offers no days(). Line 8 is fine: var takes the type of new Book().', '2 errores, cannot find symbol en las líneas 4 y 6: un Item no ofrece pages(), y un Object no ofrece days(). La línea 8 está bien: var toma el tipo de new Book().'),
      ),
      S(
        B('Two variables, one object', 'Dos variables, un objeto'),
        B('book and item point at the same Book. Predict the two lines that read the field, the static method and the instance method, and then show().', 'book e item apuntan al mismo Book. Predecí las dos líneas que leen el campo, el método estático y el de instancia, y después show().'),
        'cat lessons/23/NotByObject.java\njava lessons/23/NotByObject.java',
        B('book Book a book, item Item a book, and of the item. Between the two lines only the first two words change; a book is the same, because the object is the same.', 'book Book a book, item Item a book, y of the item. Entre las dos líneas cambian solo las dos primeras palabras; a book es igual, porque el objeto es el mismo.'),
      ),
      S(
        B('What an override may change', 'Lo que se puede cambiar al sobrescribir'),
        B('take() goes from protected to public, from Item to Book, and from IOException to one of its subclasses. Does it compile?', 'take() pasa de protected a public, de Item a Book, y de IOException a una de sus subclases. ¿Compila?'),
        'cat lessons/23/Allowed.java\njava lessons/23/Allowed.java',
        B('21 and 310. The first line sees an Item and reads days; the second one has a Locked, and its take() is known to give a Book.', '21 y 310. La primera línea ve un Item y lee days; la segunda tiene un Locked, y se sabe que su take() da un Book.'),
      ),
      S(
        B('Six broken rules', 'Seis reglas rotas'),
        B('Each method of Child breaks a different rule. Say which one before you ask the compiler.', 'Cada método de Child rompe una regla distinta. Decí cuál antes de preguntarle al compilador.'),
        'cat lessons/23/Broken.java\njavac -d /tmp/out lessons/23/Broken.java',
        B('6 errors: weaker access, return type long is not compatible with int, overridden method does not throw Exception, overridden method is static, overriding method is static, and overridden method is final. A primitive return type has to be exactly the same.', '6 errores: weaker access, return type long is not compatible with int, overridden method does not throw Exception, overridden method is static, overriding method is static, y overridden method is final. Un tipo de retorno primitivo tiene que ser exactamente el mismo.'),
      ),
      S(
        B('With and without @Override', 'Con y sin @Override'),
        B('Book means to override extend(long), but writes int. Compile it as it is, and then run a copy without the annotation.', 'Book quiere sobrescribir extend(long), pero escribe int. Compilalo como está, y después corré una copia sin la anotación.'),
        "cat lessons/23/Meant.java\njavac -d /tmp/out lessons/23/Meant.java\nsed 's/@Override//' lessons/23/Meant.java > /tmp/Meant.java\njava /tmp/Meant.java",
        B('method does not override or implement a method from a supertype. The copy compiles and prints 1: for item, an Item, only extend(long) exists, and nobody overrides it. On the accessor of a component of a record, @Override is accepted even if nothing above declares it.', 'method does not override or implement a method from a supertype. La copia compila e imprime 1: para item, un Item, existe solo extend(long), y nadie lo sobrescribe. Sobre el accesor de un componente de un record, @Override se acepta aunque nada de arriba lo declare.'),
      ),
      check(23, 6),
      LEAVE,
    ],
    'jls-locate-method',
  );

  // 24 The methods of Object
  add(
    'object-methods',
    'equals-and-hash',
    [
      F(
        B('Who answers when you ask equals', 'Quién contesta cuando preguntás equals'),
        [
          M('Two books with the same 310 pages: two objects, two arrows. b is declared Object, a type that fits any object.', 'Dos libros con las mismas 310 páginas: dos objetos, dos flechas. b está declarada Object, que es un tipo para cualquier objeto.', { after: 4, mark: ['a', 'b', 'a->', 'b->'] }),
          M('a == b compares the arrows. They go to different places: false.', 'a == b compara las flechas. Van a lugares distintos: false.', { after: 5, mark: ['a', 'b', 'out'] }),
          M('a.equals(b) is a call, so the class of the object is asked. Book writes no equals, and the search goes up to Object, which has one for everybody.', 'a.equals(b) es una llamada, así que se le pregunta a la clase del objeto. Book no escribe ningún equals, y la búsqueda sube hasta Object, que tiene uno para todos.', { after: 6, mark: ['#Book', '#Object', '#result'] }),
          M('Object\'s version does the same as ==. It prints false: it knows nothing about pages.', 'El de Object hace lo mismo que ==. Imprime false: no sabe nada de páginas.', { after: 6, mark: ['out'] }),
        ],
        B('Every class has equals, hashCode and toString, because Object has them. Until a class overrides equals(Object), two objects are equal only when they are the same one.', 'Toda clase tiene equals, hashCode y toString, porque los tiene Object. Hasta que una clase sobrescribe equals(Object), dos objetos son iguales solo cuando son el mismo.'),
      ),
      F(
        B('First the number, then the question', 'Primero el número, después la pregunta'),
        [
          M('A HashSet never keeps two equal objects. For now it is empty, and there are two equal books outside.', 'Un HashSet nunca guarda dos objetos iguales. Por ahora está vacío, y afuera hay dos libros iguales.', { after: 5, mark: ['set', 'a->', 'b->'] }),
          M('Line 6 adds a. The program does not call hashCode anywhere: the set does, and it files the book under the answer, 310.', 'La línea 6 agrega a. El programa no llama a hashCode en ningún lado: lo llama el conjunto, y archiva el libro con la respuesta, 310.', { after: 6, mark: ['#1', 'a->'] }),
          M('Line 7 asks whether b is there. First the number of b: also 310. Something is filed under that number, so now it is worth asking.', 'La línea 7 pregunta si b está. Primero el número de b: también 310. Hay algo con ese número, así que ahora vale la pena preguntar.', { after: [12, 2], mark: ['#2', 'b->'] }),
          M('equals compares the two, and answers true. The set says yes, although it was given another object.', 'equals compara los dos, y contesta true. El conjunto dice que sí, aunque le dieron otro objeto.', { after: 7, mark: ['#3', 'out'] }),
        ],
        B('Equal objects must give the same hashCode. The other way round is not required: two different objects can share a number, and then equals decides. Whoever writes one writes the other.', 'Los objetos iguales tienen que dar el mismo hashCode. Al revés no hace falta: dos objetos distintos pueden compartir un número, y entonces decide equals. Quien escribe uno escribe el otro.'),
      ),
      F(
        B('An object turned into text', 'Un objeto hecho texto'),
        [
          M('println receives an object and needs text. It asks the object: toString() opens, and line 4 never named it.', 'println recibe un objeto y necesita texto. Se lo pide al objeto: se abre toString(), y la línea 4 nunca lo nombró.', { calling: 4, mark: ['this->', '#1'] }),
          M('What the method returns is what gets printed.', 'Lo que devuelve el método es lo que se imprime.', { after: 12, mark: ['#1', 'out'] }),
          M('Joining an object to a String with + asks the same thing again.', 'Unir un objeto a un String con + vuelve a preguntar lo mismo.', { after: 5, mark: ['#2', 'out'] }),
        ],
        B('println and + call toString for you. Object\'s version gives the name of the class, an @ and the hashCode in hexadecimal: text whose only use is to tell you that nobody wrote a better one.', 'println y + llaman a toString por su cuenta. El de Object da el nombre de la clase, una @ y el hashCode en hexadecimal: un texto que sirve solo para darse cuenta de que nadie escribió uno mejor.'),
      ),
    ],
    B('Write equals in the first scene, and then write it with the wrong parameter. In the other two, take away hashCode and toString. Before each step, say which class answers.', 'Escribí equals en la primera escena, y después escribilo con el parámetro equivocado. En las otras dos, sacá hashCode y toString. Antes de cada paso, decí qué clase contesta.'),
    [
      Q(
        B('Book does not write equals. What does a.equals(b) say about two Books with the same data?', 'Book no escribe equals. ¿Qué contesta a.equals(b) sobre dos Book con los mismos datos?'),
        [B('false: they are two objects, and Object\'s equals compares the arrows', 'false: son dos objetos, y el de Object compara las flechas'), B('true: Object\'s equals compares field by field', 'true: el de Object compara campo por campo'), B('It does not compile: Book has no equals to call', 'No compila: Book no tiene ningún equals al que llamar')],
        0,
        B('Object\'s equals gives true only for the same object, like ==.', 'El equals de Object da true solo para el mismo objeto, como ==.'),
        [null, B('That is what a record does, with the equals that the compiler writes for it. An ordinary class gets none.', 'Eso hace un record, con el equals que le escribe el compilador. Una clase común no recibe ninguno.'), B('Book extends Object even if it does not say so, and inherits the one it has.', 'Book extiende Object aunque no lo diga, y hereda el que tiene.')],
      ),
      Q(
        ASK,
        [prints('true true'), prints('false false'), prints('true false'), noCompile],
        2,
        B('There are two equals. With b, a Book, the compiler chooses equals(Book), which compares pages. With c, an Object, it chooses equals(Object), which Book did not override: the arrows are different.', 'Hay dos equals. Con b, un Book, el compilador elige equals(Book), que compara páginas. Con c, un Object, elige equals(Object), que Book no sobrescribió: las flechas son distintas.'),
        [B('For that, the parameter would have to be Object. As it is, it is an overload.', 'Para eso, el parámetro tendría que ser Object. Así como está, es una sobrecarga.'), B('The first call does reach Book\'s method: its argument is declared Book.', 'La primera llamada sí llega al método de Book: su argumento está declarado Book.'), null, B('Two methods with the same name and different parameters are allowed. @Override is what would have made it fail.', 'Dos métodos con el mismo nombre y distintos parámetros se pueden tener. Lo que lo habría hecho fallar es @Override.')],
        'control/24/c1',
      ),
      Q(
        ASK,
        [prints('1'), prints('2'), prints('3'), noCompile],
        1,
        B('All three share the number 1, so the set has to ask equals. a and c are equal, and only one of them stays; b is different.', 'Los tres comparten el número 1, así que el conjunto tiene que preguntar equals. a y c son iguales, y queda uno solo; b es distinto.'),
        [B('Sharing a hashCode does not make two objects equal. It is equals that has the last word.', 'Compartir el hashCode no hace iguales a dos objetos. La última palabra la tiene equals.'), null, B('That would be the result if equals were not written.', 'Ese sería el resultado si equals no estuviera escrito.'), B('A hashCode that always returns the same number is legal. It just makes for poor filing.', 'Un hashCode que devuelve siempre el mismo número es legal. Es solo una mala forma de archivar.')],
        'control/24/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Listen to the set', 'Escuchá al conjunto'),
        B('hashCode and equals print a line each time they are called. Follow what the set is asked and say when equals is not called.', 'hashCode y equals imprimen una línea cada vez que los llaman. Seguí las tres preguntas al conjunto y decí cuándo no se llama a equals.'),
        'cat lessons/24/Asks.java\njava lessons/24/Asks.java',
        B('hashCode of Dune when adding; hashCode and equals of Dune when looking for an equal one, and true; only hashCode of Emma, and false: there was nothing under its number.', 'hashCode of Dune al agregar; hashCode y equals de Dune al buscar uno igual, y true; solo hashCode of Emma, y false: no había nada con su número.'),
        V('In line 9 two frames open that no line of yours calls: hashCode, and after it equals. In that one, this is the new Book and o is the one that was already in the set: two objects with the same title.', 'En la línea 9 se abren dos marcos que ninguna línea tuya llama: hashCode, y después equals. En ese, this es el Book nuevo y o es el que ya estaba en el conjunto: dos objetos con el mismo título.', '24/Asks.java', { after: [27, 2], mark: ['o', 'o->'] }, { frames: 'main > equals', 'equals.this == equals.o': 'false', 'equals.o.title': '"Dune" in the pool' }, { panel: 'told' }),
      ),
      S(
        B('Two signatures that look right', 'Dos firmas que parecen bien'),
        B('equals and hashCode are written with @Override, and neither of them compiles. Find the reason for each one.', 'equals y hashCode están escritos con @Override, y ninguno compila. Buscá la razón de cada uno.'),
        'cat lessons/24/Signature.java\njavac -d /tmp/out lessons/24/Signature.java',
        B('Line 14: method does not override or implement a method from a supertype, because the parameter has to be Object. Line 20: weaker access privileges; was public. The three methods of Object are public.', 'Línea 14: method does not override or implement a method from a supertype, porque el parámetro tiene que ser Object. Línea 20: weaker access privileges; was public. Los tres métodos de Object son public.'),
      ),
      S(
        B('The contract, put to the test', 'El contrato, preguntado'),
        B('Six questions for equals and two for hashCode. The first six include a null and a String. Write the four lines.', 'Seis preguntas a equals y dos a hashCode. Entre las primeras hay un null y un String. Escribí las cuatro líneas.'),
        'cat lessons/24/Rules.java\njava lessons/24/Rules.java',
        B('true true true, false false false, true and true. An object is equal to itself, the answer is the same in both directions, and no object is equal to null. The last true comes from two different books with the same number: it is allowed.', 'true true true, false false false, true y true. Un objeto es igual a sí mismo, la respuesta es la misma en las dos direcciones, y null no es igual a nadie. El último true son dos libros distintos con el mismo número: está permitido.'),
      ),
      S(
        B('What println shows', 'Lo que muestra println'),
        B('Book writes only hashCode, and it returns 255; Map writes toString. The last two lines have a variable with null.', 'Book escribe solo hashCode, y devuelve 255; Map escribe toString. Las dos últimas líneas tienen una variable con null.'),
        'cat lessons/24/Text.java\njava lessons/24/Text.java',
        B('Book@ff, a map, Lent: a map and null. The last line throws NullPointerException: println takes care of a null, and a call made by you does not.', 'Book@ff, a map, Lent: a map y null. La última línea tira NullPointerException: println se ocupa de un null, y una llamada tuya no.'),
      ),
      S(
        B('Classes that did not write it, and one that is strict', 'Clases que no lo escribieron, y una que es estricta'),
        B('Arrays and StringBuilder keep the equals they get from Object. Integer has its own. Predict the three pairs.', 'Los arreglos y StringBuilder se quedan con el equals de Object. Integer tiene el suyo. Predecí los tres pares.'),
        'cat lessons/24/NotTheirs.java\njava lessons/24/NotTheirs.java',
        B('false true, false true and true false. Arrays.equals compares the contents of two arrays. And 14L is boxed into a Long, which is never equal to an Integer.', 'false true, false true y true false. Arrays.equals compara el contenido de dos arreglos. Y 14L se envuelve en un Long, que nunca es igual a un Integer.'),
      ),
      check(24, 5),
      LEAVE,
    ],
    'api-object',
  );

  // 25 Abstract classes and interfaces
  add(
    'abstract-and-interfaces',
    'type-tree',
    [
      F(
        B('A class with something left to do', 'Una clase con algo por hacer'),
        [
          M('The tree shows what each type gives. Item writes fine(), and leaves perDay() pending: a name with no body. That is why the class has to be abstract.', 'El árbol muestra lo que da cada tipo. Item escribe fine(), y deja perDay() pendiente: tiene nombre y no tiene cuerpo. Por eso la clase tiene que ser abstract.', { after: 3, mark: ['#Item', '#Item.perDay()', '#Item.fine(int)'] }),
          M('Book writes the one that was missing. Nothing is left pending, so there can be objects of Book, like the one on the heap.', 'Book escribe el que faltaba. No queda nada pendiente, así que puede haber objetos de Book, como el que está en el montón.', { after: 3, mark: ['#Book', '#Book.perDay()', 'item->'] }),
          M('item.fine(10) runs the body that Item wrote once for everybody.', 'item.fine(10) corre el cuerpo que Item escribió una sola vez para todos.', { calling: 4, mark: ['#Item.fine(int)'] }),
          M('And line 10 calls perDay() without knowing who wrote it. The object is a Book: the search finds its body.', 'Y la línea 10 llama a perDay() sin saber quién lo escribió. El objeto es un Book: la búsqueda encuentra su cuerpo.', { calling: 10, mark: ['#Book.perDay()', 'this->'] }),
          M('It prints 20.', 'Imprime 20.', { after: 4, mark: ['out'] }),
        ],
        B('An abstract class can have fields, constructors and whole methods, and also methods with no body. It has no objects of its own: the first class that is not abstract has to write everything that is pending.', 'Una clase abstracta puede tener campos, constructores y métodos enteros, y también métodos sin cuerpo. No tiene objetos propios: la primera clase que no es abstracta tiene que escribir todo lo pendiente.'),
      ),
      F(
        B('What an interface provides', 'Lo que aporta una interfaz'),
        [
          M('Lendable has three methods, each of a different kind. days() is pending. end() is default: it comes with a body, for any class that does not write one. max() is static: it belongs to the interface.', 'Lendable tiene tres métodos, y cada uno es de otra clase. days() está pendiente. end() es default: trae un cuerpo para quien no escriba uno. max() es static: es de la interfaz.', { after: 3, mark: ['#Lendable.days()', '#Lendable.end()', '#Lendable.max()'] }),
          M('Loan wrote only days(). For loan.end(), the default method runs.', 'Loan escribió solo days(). Para loan.end(), el que corre es el default.', { calling: 4, mark: ['#Lendable.end()', 'this->'] }),
          M('The default method calls days(), and it is the object\'s that runs: 14. One more makes 15.', 'El default llama a days(), y ese es el del objeto: 14. Con uno más, 15.', { calling: 10, mark: ['#Loan.days()'] }),
          M('max() is called on the interface, by name. No object is involved: 30.', 'max() se le pide a la interfaz, por su nombre. No participa ningún objeto: 30.', { after: 5, mark: ['#Lendable.max()', 'out'] }),
        ],
        B('In an interface a method with no body is public and abstract, and a field is public, static and final, even if it does not say so. A private method is only for the other methods of the interface. With a single abstract method, the interface is functional.', 'En una interfaz, un método sin cuerpo es public y abstract, y un campo es public, static y final, aunque no lo diga. Un método private es solo para los otros métodos de la interfaz. Con un solo método abstracto, la interfaz es funcional.'),
      ),
      F(
        B('Two bodies for one method', 'Dos cuerpos para un método'),
        [
          M('Paper and Online do not know each other, and each one comes with a default days(). Loan implements both and writes nothing.', 'Paper y Online no se conocen, y cada una trae un days() default. Loan implementa las dos y no escribe nada.', { mark: ['#Paper.days()', '#Online.days()', '#Loan'] }),
          M('Loan would inherit two bodies for one call. The compiler does not choose by the order in which they are written: it stops in line 13.', 'Loan recibiría dos cuerpos para una llamada. El compilador no elige por el orden en que están escritas: se frena en la línea 13.', { mark: ['#Loan.days()', 'line'] }),
          M('types Paper and Online are incompatible. Somebody has to break the tie: that is what the control is for.', 'types Paper and Online are incompatible. Alguien tiene que desempatar: para eso está el control.', { mark: ['out'] }),
        ],
        B('Three rules, in order: what the class writes or inherits from a class wins over any default; between two interfaces, the one that extends the other wins; and if there is still a tie, the class has to write its own.', 'Tres reglas, en orden: lo que la clase escribe o hereda de una clase le gana a cualquier default; entre dos interfaces, gana la que extiende a la otra; y si sigue habiendo empate, la clase tiene que escribir el suyo.'),
      ),
    ],
    B('In the first scene, leave perDay() unwritten and then ask for a new Item(). In the second one, call max() through the object. In the third one, break the tie in two ways. Before looking, say what is still pending.', 'En la primera escena, dejá perDay() sin escribir y después pedí un new Item(). En la segunda, llamá a max() por el objeto. En la tercera, desempatá de dos maneras. Antes de mirar, decí qué queda pendiente.'),
    [
      Q(
        B('An interface declares int days(), boolean equals(Object o), a default method and a static one. Is it functional?', 'Una interfaz declara int days(), boolean equals(Object o), un método default y uno static. ¿Es funcional?'),
        [B('No: it has two abstract methods, days() and equals(Object)', 'No: tiene dos métodos abstractos, days() y equals(Object)'), B('No: a functional interface cannot have default or static methods', 'No: una interfaz funcional no puede tener métodos default ni static'), B('Only if it is annotated with @FunctionalInterface', 'Solo si está anotada con @FunctionalInterface'), B('Yes: only days() counts', 'Sí: cuenta solo days()')],
        3,
        B('The abstract methods are counted, and the ones that are public methods of Object do not count: every object already has them.', 'Se cuentan los métodos abstractos, y no cuentan los que son métodos public de Object: todo objeto ya los tiene.'),
        [B('Whatever class implements it already gets equals from Object. Nobody has it pending.', 'La implemente la clase que la implemente, equals ya viene de Object. No le queda pendiente a nadie.'), B('It can have any number of them: they have a body, so they are not abstract.', 'Puede tener todos los que quiera: tienen cuerpo, así que no son abstractos.'), B('The annotation only asks the compiler to check it. An interface that qualifies is functional without it.', 'La anotación solo le pide al compilador que lo compruebe. Una interfaz que cumple es funcional sin ella.'), null],
      ),
      Q(
        ASK,
        [prints('21'), prints('7'), prints('28'), noCompile],
        0,
        B('Loan gets days() from the class Base and from the interface Online. The class\'s version wins, whatever the type of the variable.', 'Loan recibe days() de la clase Base y de la interfaz Online. Gana el de la clase, tenga el tipo que tenga la variable.'),
        [null, B('The variable is an Online, and that only decides that days() can be called. The body comes from the object, which inherits it from Base.', 'La variable es un Online, y eso decide solo que se puede llamar a days(). El cuerpo es el del objeto, que lo tiene de Base.'), B('Only one body runs. To use both, Loan would have to write a method that called them.', 'Corre un solo cuerpo. Para usar los dos, Loan tendría que escribir un método que los llamara.'), B('A tie exists between two interfaces. Between a class and an interface there is none.', 'Un empate existe entre dos interfaces. Entre una clase y una interfaz no lo hay.')],
        'control/25/c1',
      ),
      Q(
        ASK,
        [prints('14'), prints('7'), prints('0'), noCompile],
        1,
        B('Quick extends Lendable and overrides its default. That one is more specific, so there is no conflict even though Loan names both.', 'Quick extiende Lendable y sobrescribe su default. Ese es más específico, así que no hay conflicto aunque Loan nombre a las dos.'),
        [B('Lendable\'s version was already overridden by Quick. Naming Lendable again, or naming it first, does not bring it back.', 'El de Lendable ya lo sobrescribió Quick. Volver a nombrar a Lendable, o nombrarla primero, no lo trae de vuelta.'), null, B('DAYS is a constant with its value, 14, from the start: a field of an interface is static and final.', 'DAYS es una constante con su valor, 14, desde el principio: un campo de una interfaz es static y final.'), B('It would be a conflict if neither of the two interfaces extended the other.', 'Sería un conflicto si ninguna de las dos interfaces extendiera a la otra.')],
        'control/25/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Pending work, level by level', 'Lo pendiente, nivel por nivel'),
        B('Item leaves two methods pending and has a constructor; Book writes one of them and stays abstract; Comic writes the other. Does any of Item\'s code run?', 'Item deja dos métodos pendientes y tiene un constructor; Book escribe uno y sigue siendo abstract; Comic escribe el otro. ¿Corre algo de Item?'),
        'cat lessons/25/Levels.java\njava lessons/25/Levels.java',
        B('building an item and comic 21. There is no new Item(), and still its constructor runs, for Item\'s layer inside the Comic.', 'building an item y comic 21. No hay ningún new Item(), y aun así corre su constructor, para la capa de Item adentro del Comic.'),
        V('The tree says what each level brings and what it leaves pending: Item, two methods; Book, one of them; Comic, the other. There is a single object, a Comic, and to build it three constructors were open at the same time.', 'El árbol dice qué aporta y qué deja pendiente cada nivel: Item, dos métodos; Book, uno de ellos; Comic, el otro. Hay un solo objeto, un Comic, y para armarlo hubo tres constructores abiertos a la vez.', '25/Levels.java', { after: 10, mark: ['#Item', '#Comic', 'out'] }, { frames: 'main > new Comic > new Book > new Item', 'heap.Comic': '1', out: 'building an item\n' }),
      ),
      S(
        B('Words that exclude each other', 'Palabras que se excluyen'),
        B('abstract says that somebody else has to write it. Go through the file and say why each combination makes no sense.', 'abstract dice que lo tiene que escribir otro. Recorré el archivo y decí por qué cada combinación no tiene sentido.'),
        'cat lessons/25/Combos.java\njavac -d /tmp/out lessons/25/Combos.java',
        B('6 errors: abstract does not go with final, private or static, nor with a body; a class with an abstract method has to be abstract, and an abstract class cannot be final.', '6 errores: abstract no va con final, private ni static, ni con un cuerpo; una clase con un método abstracto tiene que ser abstracta, y una clase abstracta no puede ser final.'),
      ),
      S(
        B('A tie that is broken, and one that is not', 'Un empate que se resuelve, y otro que no'),
        B('In Solved, Loan uses both default methods, and Gift uses its interface\'s. In Conflict, one of the interfaces has no body for days(). Does the other one\'s default method solve it?', 'En Solved, Loan usa los dos métodos default, y Gift, el de su interfaz. En Conflict, una de las interfaces no trae cuerpo para days(). ¿Lo resuelve el default de la otra?'),
        'cat lessons/25/Solved.java lessons/25/Conflict.java\njava lessons/25/Solved.java\njavac -d /tmp/out lessons/25/Conflict.java',
        B('28 and 14. Then Loan is not abstract and does not override abstract method days() in Paper: the default method of one interface does not fill in what another one leaves pending.', '28 y 14. Después Loan is not abstract and does not override abstract method days() in Paper: el default de una interfaz no completa lo que otra deja pendiente.'),
      ),
      S(
        B('What stays in the interface', 'Lo que se queda en la interfaz'),
        B('max() is static and twice() is private. Which of the four calls compile?', 'max() es static y twice() es private. ¿Cuáles de las cuatro llamadas compilan?'),
        'cat lessons/25/NotInherited.java\njavac -d /tmp/out lessons/25/NotInherited.java',
        B('Only the first one, Lendable.max(). 3 errors: illegal static interface method call, cannot find symbol for Loan.max(), and twice() has private access in Lendable.', 'Solo la primera, Lendable.max(). 3 errores: illegal static interface method call, cannot find symbol para Loan.max(), y twice() has private access in Lendable.'),
      ),
      S(
        B('The words nobody writes', 'Las palabras que nadie escribe'),
        B('The interface has a field and a method with no modifier. Look for two lines that forget what that means.', 'La interfaz tiene un campo y un método sin modificadores. Buscá dos líneas que se olvidan de lo que eso quiere decir.'),
        'cat lessons/25/Implicit.java\njavac -d /tmp/out lessons/25/Implicit.java',
        B('Line 4: cannot assign a value to static final variable DAYS. Line 15: weaker access privileges; was public. A class can inherit from two interfaces a constant with the same name. With Paper and Online, Paper.DAYS says which one; DAYS on its own, or behind the name of the class, is ambiguous and does not compile.', 'Línea 4: cannot assign a value to static final variable DAYS. Línea 15: weaker access privileges; was public. Una clase puede heredar de dos interfaces una constante con el mismo nombre. Con Paper y Online, Paper.DAYS dice cuál; DAYS solo, o detrás del nombre de la clase, es ambiguo y no compila.'),
      ),
      S(
        B('Count the abstract methods', 'Contá los métodos abstractos'),
        B('() -> 14 creates an object of a functional interface: what follows the arrow is the body of its only abstract method. Say how many Rule has, and why none of the three in NotOne is accepted.', '() -> 14 crea un objeto de una interfaz funcional: su cuerpo es el del único método abstracto. Decí cuántos tiene Rule, y por qué no se acepta ninguna de las tres de NotOne.'),
        'cat lessons/25/Count.java lessons/25/NotOne.java\njava lessons/25/Count.java\njavac -d /tmp/out lessons/25/NotOne.java',
        B('14 28 and 21: equals and toString do not count, and Child inherits the one it needs. Then 3 errors, Unexpected @FunctionalInterface annotation: two abstract methods, none, and an abstract class, which is not an interface.', '14 28 y 21: equals y toString no cuentan, y Child hereda el que necesita. Después 3 errores, Unexpected @FunctionalInterface annotation: dos métodos abstractos, ninguno, y una clase abstracta, que no es una interfaz.'),
      ),
      check(25, 8),
      LEAVE,
    ],
    'jls-interface-methods',
  );

  // 26 Closed hierarchies
  add(
    'sealed',
    'closed-tree',
    [
      F(
        B('A list of subclasses', 'Una lista de subclases'),
        [
          M('Anyone can extend an ordinary class, today or in ten years. Item is sealed: permits names who can, Book and Map, and nobody else. The bar has one door for each.', 'Una clase común la puede extender cualquiera, hoy o dentro de diez años. Item es sealed: permits nombra quiénes pueden, Book y Map, y nadie más. La barra tiene una puerta para cada una.', { after: 3, mark: ['#Item', '#Book', '#Map'] }),
          M('Each class on the list extends Item, and says who can go below it. These two say final: nobody.', 'Cada una de la lista extiende Item, y dice qué pasa debajo de ella. Estas dos dicen final: nadie.', { after: 3, mark: ['#Book', '#Map'] }),
          M('In memory nothing is different. A Book is an object like any other, and it prints 21: sealed is a matter for the compiler.', 'En la memoria no cambia nada. Un Book es un objeto como cualquier otro, e imprime 21: sealed es algo que cuida el compilador.', { after: 4, mark: ['item->', 'out'] }),
        ],
        B('sealed closes the list of direct subtypes. The parent names each child in permits, and each child extends the parent and says whether it is final, sealed or non-sealed. If the children are in the same file, permits can be left out.', 'sealed cierra la lista de subtipos directos. El padre nombra a cada hijo en permits, y cada hijo extiende al padre y dice si es final, sealed o non-sealed. Si los hijos están en el mismo archivo, permits se puede omitir.'),
      ),
      F(
        B('Three doors', 'Tres puertas'),
        [
          M('Book is final: the branch ends there. Records are always final, so they do not need to say it.', 'Book es final: la rama termina ahí. Los records son siempre final, así que no hace falta que lo digan.', { after: 3, mark: ['#Book'] }),
          M('Disc is sealed too: the branch goes on, with a list of its own. Only Audio can be below it.', 'Disc también es sealed: sigue, con una lista propia. Debajo puede estar solo Audio.', { after: 3, mark: ['#Disc', '#Audio'] }),
          M('Map is non-sealed: from there down it is open again. CityMap extends it, and Item did not have to name it.', 'Map es non-sealed: de ahí para abajo vuelve a estar abierto. CityMap la extiende, e Item no tuvo que nombrarla.', { after: 3, mark: ['#Map', '#CityMap'] }),
          M('A CityMap is a Map, and a Map is an Item. It prints 21.', 'Un CityMap es un Map, y un Map es un Item. Imprime 21.', { after: 4, mark: ['item->', 'out'] }),
        ],
        B('The list covers only the direct subtypes. Even with an open branch it is still complete: every Item is a Book, a Disc or a Map, or something below one of them.', 'La lista habla solo de los subtipos directos. Aun con una rama abierta sigue estando completa: todo Item es un Book, un Disc o un Map, o algo que está debajo de uno de ellos.'),
      ),
      F(
        B('The compiler knows every case', 'El compilador conoce todos los casos'),
        [
          M('Item is a sealed interface with no permits: its subtypes are the ones in this file, the records Book and Map.', 'Item es una interfaz sealed sin permits: sus subtipos son los de este archivo, los records Book y Map.', { calling: [3, 2], mark: ['#Item', '#Book', '#Map'] }),
          M('The switch in line 6 asks what the object is. case Map m means: if it is a Map. The next lesson is about these cases; here, look at what is not there.', 'El switch de la línea 6 pregunta qué es el objeto. case Map m quiere decir: si es un Map. La próxima lección trata sobre estos casos; acá, mirá lo que no está.', { after: 8, mark: ['line', 'item'] }),
          M('There is no default. The compiler knows that an Item is a Book or a Map, both have their case, and there is nothing else to plan for.', 'No hay default. El compilador sabe que un Item es un Book o un Map, los dos tienen su caso, y no queda nada por prever.', { after: 8, mark: ['#Book', '#Map'] }),
          M('It prints 7.', 'Imprime 7.', { after: 3, mark: ['out'] }),
        ],
        B('With a sealed interface or an abstract sealed class, a switch that has a case for every permitted subtype covers everything. If a subtype is added later, that switch stops compiling, which is exactly the warning you want.', 'Con una interfaz sealed o una clase abstracta sealed, un switch que tiene un caso para cada subtipo permitido lo cubre todo. Si más adelante se agrega un subtipo, ese switch deja de compilar, que es justo el aviso que uno quiere.'),
      ),
    ],
    B('In the first scene, add a class that is not on the list, and then leave Map without its modifier. In the third one, add a record. Before looking, say which line the compiler will point at.', 'En la primera escena, agregá una clase que no está en la lista, y después dejá a Map sin su palabra. En la tercera, agregá un record. Antes de mirar, decí qué línea va a señalar el compilador.'),
    [
      Q(
        B('Item is sealed and permits Book. What does class Book extends Item need?', 'Item es sealed y permite Book. ¿Qué le falta a class Book extends Item?'),
        [B('Nothing: being named in permits is enough', 'Nada: alcanza con estar nombrada en permits'), B('To be final, because a permitted class cannot have subclasses', 'Ser final, porque una clase permitida no puede tener subclases'), B('To say final, sealed or non-sealed', 'Decir final, sealed o non-sealed')],
        2,
        B('The compiler asks each permitted subclass to say what happens below it, with one of the three words.', 'El compilador le pide a cada subclase permitida que diga qué pasa debajo de ella, con una de las tres palabras.'),
        [B('Permission is the parent\'s part. The child still has to say what comes below it.', 'El permiso es la parte del padre. El hijo todavía tiene que decir cómo sigue.'), B('final is one of the three choices. With sealed or non-sealed it can have subclasses.', 'final es una de las tres salidas. Con sealed o non-sealed puede tener subclases.'), null],
      ),
      Q(
        ASK,
        [prints('7'), prints('21'), R('It throws a MatchException', 'Tira una MatchException', { kind: 'throws', exception: 'java.lang.MatchException' }), noCompile],
        0,
        B('Map is non-sealed, so Atlas can extend it. An Atlas is a Map, and it goes into that case.', 'Map es non-sealed, así que Atlas la puede extender. Un Atlas es un Map, y entra en ese caso.'),
        [null, B('An Atlas is not a Book: Book is a record, and nothing can extend it.', 'Un Atlas no es un Book: Book es un record, y nada lo puede extender.'), B('No Item is left without a case: whatever is below Map is a Map.', 'Ningún Item se queda sin caso: lo que esté debajo de Map es un Map.'), B('Item does not have to know Atlas. It closes its direct subtypes, and Map left its own door open.', 'Item no tiene por qué conocer a Atlas. Cierra sus subtipos directos, y Map dejó abierta su propia puerta.')],
        'control/26/c1',
      ),
      Q(
        ASK,
        [prints('21'), prints('0'), R('It throws a ClassCastException', 'Tira una ClassCastException', { kind: 'throws', exception: 'java.lang.ClassCastException' }), noCompile],
        3,
        B('permits names Map, and Map does not implement Item. The list and the hierarchy have to agree on both sides, even if nobody uses Map.', 'permits nombra a Map, y Map no implementa Item. La lista y la jerarquía tienen que coincidir de los dos lados, aunque nadie use Map.'),
        [B('It would print that if Map were taken off the list, or if it implemented Item.', 'Imprimiría eso si Map saliera de la lista, o si implementara Item.'), B('days() has a default body that returns 21. But nothing gets to run.', 'days() tiene un cuerpo default que devuelve 21. Pero nada llega a correr.'), B('There is no cast here. The list is checked while compiling, not while running.', 'Acá no hay ningún cast. La lista se comprueba al compilar, no al correr.'), null],
        'control/26/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Ask the tree', 'Preguntale al árbol'),
        B('Item permits a record, an enum and a non-sealed class. The program asks each class whether it is sealed, and then goes through three objects. Predict the five lines.', 'Item permite un record, un enum y una clase non-sealed. El programa le pregunta a cada clase si es sealed, y después recorre tres objetos. Predecí las cinco líneas.'),
        'cat lessons/26/Tree.java\njava lessons/26/Tree.java',
        B('true 3, false true, 21, 7 and 3. Neither the record nor the enum says final: they already are. And CityMap, which is not on the list, gets in through Map.', 'true 3, false true, 21, 7 y 3. Ni el record ni el enum dicen final: ya lo son. Y CityMap, que no está en la lista, entra por Map.'),
        V('Select each type of the tree and read its door. Book and Kind are final without writing it, one for being a record and the other for being an enum. Map says non-sealed: the door is open again below it, and CityMap goes in there.', 'Elegí cada tipo del árbol y leé su puerta. Book y Kind son final sin escribirlo, uno por ser un record y el otro por ser un enum. Map dice non-sealed: debajo la puerta vuelve a estar abierta, y por ahí entra CityMap.', '26/Tree.java', { after: 5, mark: ['#Book', '#Kind', '#Map', '#CityMap'] }, { 'heap.CityMap': '1', 'heap.Kind': '2' }),
      ),
      S(
        B('One with no modifier, one with no permission', 'Una sin palabra, otra sin permiso'),
        B('Three classes extend Item. Say what is wrong with two of them.', 'Tres clases extienden Item. Decí qué tienen de malo dos de ellas.'),
        'cat lessons/26/NotListed.java\njavac -d /tmp/out lessons/26/NotListed.java',
        B('Line 11: sealed, non-sealed or final modifiers expected. Line 13: class is not allowed to extend sealed class: Item (as it is not listed in its permits clause). An anonymous class made with new, or a class declared inside a method, can never be a direct child of a sealed type, not even in the same file.', 'Línea 11: sealed, non-sealed or final modifiers expected. Línea 13: class is not allowed to extend sealed class: Item (as it is not listed in its permits clause). Una clase anónima creada con new, o una declarada adentro de un método, nunca puede ser hija directa de un tipo sellado, ni siquiera en el mismo archivo.'),
      ),
      S(
        B('A list that says too much', 'Una lista que dice de más'),
        B('permits names three classes. One does not extend anything, and another one is a grandchild. There is one more error at the end of the file.', 'permits nombra tres clases. Una no extiende nada, y otra es nieta. Hay un error más al final del archivo.'),
        'cat lessons/26/WrongList.java\njavac -d /tmp/out lessons/26/WrongList.java',
        B('3 errors: invalid permits clause for Map and for Comic, because the list is only for direct subclasses. And non-sealed modifier not allowed here: Desk has no sealed parent to open up.', '3 errores: invalid permits clause para Map y para Comic, porque la lista es solo para subclases directas. Y non-sealed modifier not allowed here: Desk no tiene un padre sealed que abrir.'),
      ),
      S(
        B('Without permits', 'Sin permits'),
        B('Item does not say whom it permits. The program prints the list that the compiler made. Is Disc on it?', 'Item no dice a quién permite. El programa imprime la lista que armó el compilador. ¿Está Disc?'),
        'cat lessons/26/Omitted.java\njava lessons/26/Omitted.java',
        B('[Book, Digital, Map]: the direct subtypes that are in the same file, here in alphabetical order. Disc is below Digital, on its list.', '[Book, Digital, Map]: los subtipos directos que están en el mismo archivo, acá en orden alfabético. Disc está debajo de Digital, en la lista de ella.'),
      ),
      S(
        B('The same package', 'El mismo paquete'),
        B('Now the parent and the child are in two packages. These lines write the two files, one per package, and compile them together.', 'Ahora el padre y el hijo están en dos paquetes. Estas líneas escriben los dos archivos, uno por paquete, y los compilan juntos.'),
        "mkdir -p /tmp/two/library /tmp/two/shop\necho 'package library; public sealed class Item permits shop.Map {}' > /tmp/two/library/Item.java\necho 'package shop; public final class Map extends library.Item {}' > /tmp/two/shop/Map.java\njavac -d /tmp/out /tmp/two/library/Item.java /tmp/two/shop/Map.java",
        B('class Item in unnamed module cannot extend a sealed class in a different package. Outside a named module, the parent and its permitted children have to share the package; inside one, the module.', 'class Item in unnamed module cannot extend a sealed class in a different package. Fuera de un módulo con nombre, el padre y sus hijos permitidos tienen que compartir el paquete; adentro de uno, el módulo.'),
      ),
      S(
        B('Every case, or almost', 'Todos los casos, o casi'),
        B('The same hierarchy and two switches. One has a case for Digital, and the other has one for Disc. Say which of them covers everything.', 'La misma jerarquía y dos switch. Uno tiene un caso para Digital, y el otro, para Disc. Decí cuál lo cubre todo.'),
        'cat lessons/26/Covers.java lessons/26/Misses.java\njava lessons/26/Covers.java\njavac -d /tmp/out lessons/26/Misses.java',
        B('2 21: a case for Digital takes everything below it. Then the switch expression does not cover all possible input values: a File would have nowhere to go.', '2 21: un caso para Digital recibe todo lo que está debajo. Después the switch expression does not cover all possible input values: un File no tendría adónde ir.'),
      ),
      check(26, 6),
      LEAVE,
    ],
    'jls-sealed',
  );

  // 27 Casts, instanceof and patterns
  add(
    'casts-and-patterns',
    'arrow-labels',
    [
      F(
        B('Another label for the same arrow', 'Otra etiqueta para la misma flecha'),
        [
          M('item is an arrow labeled Item, and the object is a Book. On the right, the labels that this object accepts: Object, Item and Book. Map is on another branch.', 'item es una flecha con la etiqueta Item, y el objeto es un Book. A la derecha, las etiquetas que acepta este objeto: Object, Item y Book. Map es de otra rama.', { after: 3, mark: ['item', 'item->', '#Book', '#Map'] }),
          M('Line 4 asks for the label Book. The object is asked, and it is one: book receives a copy of the arrow, with the new label.', 'La línea 4 pide la etiqueta Book. Se le pregunta al objeto, y lo es: book recibe una copia de la flecha, con la etiqueta nueva.', { after: 4, mark: ['book', '#Book', '#result'] }),
          M('It is the same object, and it did not change at all. What changed is what can be asked: book.pages compiles, and item.pages would not.', 'El objeto es el mismo, y no cambió en nada. Lo que cambió es lo que se le puede pedir: book.pages compila, e item.pages no.', { after: 5, mark: ['item', 'book', 'book.pages', 'out'] }),
        ],
        B('A cast between references changes the label of an arrow, never the object. Going up needs no cast. Going down is a claim that is checked while running: if the object is not of that type, ClassCastException.', 'Un cast entre referencias cambia la etiqueta de una flecha, nunca el objeto. Para subir no hace falta un cast. Bajar es una afirmación que se comprueba al correr: si el objeto no es de ese tipo, ClassCastException.'),
      ),
      F(
        B('Ask before you cast', 'Preguntar antes del cast'),
        [
          M('instanceof asks the same question as the cast, and answers with a boolean instead of an exception.', 'instanceof hace la misma pregunta que el cast, y contesta con un boolean en vez de una excepción.', { after: 3, mark: ['item', '#Book'] }),
          M('With a name after the type, line 4 does three things at once: it asks, it casts and it declares b. The answer was true, so b exists, with the label Book.', 'Con un nombre después del tipo, la línea 4 hace tres cosas a la vez: pregunta, hace el cast y declara b. La respuesta fue true, así que b existe, con la etiqueta Book.', { after: 4, mark: ['b', '#result'] }),
          M('With &&, line 5 is reached only if the first part gave true. That is why it can already use b. Line 6 prints 310.', 'Con &&, a la línea 5 se llega solo si la primera parte dio true. Por eso ya puede usar b. La línea 6 imprime 310.', { after: 6, mark: ['out', 'line'] }),
          M('b is gone: it exists only where the compiler is sure that the test gave true.', 'b ya no está: servía solo donde el compilador está seguro de que la condición dio true.', { after: 6, mark: ['stack'] }),
        ],
        B('A pattern variable exists only where the compiler knows that the pattern matched: on the right of &&, inside the if, or after an if that leaves when it did not match. null is not an instance of anything: instanceof gives false.', 'Una variable de patrón existe solo donde el compilador sabe que el patrón coincidió: a la derecha de &&, adentro del if, o después de un if que se va cuando no coincidió. null no es instancia de nada: instanceof da false.'),
      ),
      F(
        B('A switch that asks for types', 'Un switch que pregunta por tipos'),
        [
          M('An object goes into the switch, and falls through the cases from the top down. The first one that fits keeps it.', 'Al switch entra un objeto, y cae por los casos de arriba hacia abajo. El primero en el que entra se lo queda.', { calling: [3, 2], mark: ['#test', 'item->'] }),
          M('Line 8 opens the record: Book(int p) matches a Book and takes its pages out into p. The type fits, but when p > 300 is not true for 120. The object goes on falling.', 'La línea 8 abre el record: Book(int p) coincide con un Book y saca sus pages a p. El tipo coincide, pero when p > 300 no se cumple con 120. El objeto sigue cayendo.', { after: 8, mark: ['#8', 'item.pages'] }),
          M('case Book b has no condition. It stays here, with 21, and nobody looks at the case for Map.', 'case Book b no tiene condición. Se queda acá, con 21, y el caso de Map no lo mira nadie.', { after: 9, mark: ['#9', '#10', '#result'] }),
          M('It prints 21.', 'Imprime 21.', { after: 4, mark: ['out'] }),
        ],
        B('In a switch with patterns the order counts: the specific case goes before the general one, or it does not compile. It has to cover every possible value, as a statement too. And null only goes in if there is a case null.', 'En un switch con patrones importa el orden: el caso específico va antes que el general, o no compila. Tiene que cubrir todos los valores posibles, también como sentencia. Y null entra solo si hay un case null.'),
      ),
    ],
    B('In the first scene, ask for the wrong label, and then for an impossible one. In the second one, change && for ||. In the third one, swap the cases and send a null. Before looking, say whether it fails while compiling or while running.', 'En la primera escena, pedí la etiqueta equivocada, y después una imposible. En la segunda, cambiá && por ||. En la tercera, invertí los casos y mandá un null. Antes de mirar, decí si falla al compilar o al correr.'),
    [
      Q(
        B('item is an Item that points at a Book. What does (Book) item do?', 'item es un Item que apunta a un Book. ¿Qué hace (Book) item?'),
        [B('It turns the Item into a Book, and adds the missing fields', 'Convierte el Item en un Book, y le agrega los campos que faltan'), B('It creates a Book with the data of the Item', 'Crea un Book con los datos del Item'), B('It changes the declared type of item from then on', 'Cambia el tipo declarado de item de ahí en más'), B('It checks the object, and gives the same arrow as a Book', 'Comprueba el objeto, y da la misma flecha como Book')],
        3,
        B('The object was already a Book, with all its fields. The cast checks it and gives a reference with another type.', 'El objeto ya era un Book, con todos sus campos. El cast lo comprueba y da una referencia con otro tipo.'),
        [B('No object changes class. If it were a plain Item, the cast would throw ClassCastException.', 'Ningún objeto cambia de clase. Si fuera un Item a secas, el cast tiraría ClassCastException.'), B('Only new creates objects. A cast between references creates none.', 'Los objetos los crea solo new. Un cast entre referencias no crea ninguno.'), B('item is still declared Item. What has the type Book is the cast expression.', 'item sigue declarada Item. La que tiene el tipo Book es la expresión.'), null],
      ),
      Q(
        ASK,
        [prints('310'), R('It throws a ClassCastException', 'Tira una ClassCastException', { kind: 'throws', exception: 'java.lang.ClassCastException' }), R('It throws a NumberFormatException', 'Tira una NumberFormatException', { kind: 'throws', exception: 'java.lang.NumberFormatException' }), noCompile],
        1,
        B('An Object could be an Integer, so it compiles. While running, the object is a String, and a String is not an Integer.', 'Un Object podría ser un Integer, así que compila. Al correr, el objeto es un String, y un String no es un Integer.'),
        [B('A cast does not read the text of a String. That is what Integer.valueOf is for.', 'Un cast no lee el texto de un String. Para eso está Integer.valueOf.'), null, B('That is what Integer.parseInt throws for text it cannot read. Here nobody tries to read a number.', 'Esa es la de Integer.parseInt con un texto malo. Acá nadie intenta leer un número.'), B('It would not compile if any were declared String: from String to Integer there is no possible cast.', 'No compilaría si any estuviera declarada String: de String a Integer no hay cast posible.')],
        'control/27/c1',
      ),
      Q(
        ASK,
        [prints('ACD'), prints('BCB'), prints('BCD'), noCompile],
        2,
        B('7 is an Integer, but it is not greater than 10: it goes on to the second case. "x" is a String. And 7L is a Long, which is not an Integer: only default is left.', '7 es un Integer, pero no es mayor que 10: sigue hasta el segundo caso. "x" es un String. Y 7L es un Long, que no es un Integer: queda solo default.'),
        [B('The first case has a condition, and 7 does not meet it.', 'El primer caso tiene una condición, y 7 no la cumple.'), B('Patterns look at the class of the object, and widen nothing: a Long never goes into Integer.', 'Los patrones miran la clase del objeto, y no ensanchan nada: un Long nunca entra en Integer.'), null, B('The case with when goes first and the general one after it, and default covers the rest.', 'El caso con when va primero y el general después, y default cubre el resto.')],
        'control/27/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('A Comic with several labels', 'Un Comic con varias etiquetas'),
        B('One object is given several labels. Look for the cast that compiles and fails.', 'Un objeto pasa por cuatro cambios de etiqueta. Tres funcionan. Buscá el que compila y falla.'),
        'cat lessons/27/Fails.java\njava lessons/27/Fails.java',
        B('true, 48 and then ClassCastException: class Comic cannot be cast to class Map. The message names the class of the object, not the type of the variable.', 'true, 48 y después ClassCastException: class Comic cannot be cast to class Map. El mensaje nombra la clase del objeto, no el tipo de la variable.'),
        V('The object is a Comic from the first line to the last. The panel marks the labels that fit it: Comic, Book, Item and Object. Map is not one of them, and line 8 asks for that one. The compiler let it through because any is an Object.', 'El objeto es un Comic desde la primera línea hasta la última. El panel marca las etiquetas que le quedan: Comic, Book, Item y Object. Map no está entre ellas, y la línea 8 pide esa. El compilador la dejó pasar porque any es un Object.', '27/Fails.java', { end: true, mark: ['#Map', '#result', 'any'] }, { exception: 'ClassCastException', 'main.any': 'Comic' }),
      ),
      S(
        B('Questions with only one answer', 'Preguntas con una sola respuesta'),
        B('Book does not implement Lendable, and neither does Integer. One of the four questions compiles all the same. Which one, and why?', 'Book no implementa Lendable, y Integer tampoco. Una de las cuatro preguntas compila igual. ¿Cuál, y por qué?'),
        'cat lessons/27/Never.java\njavac -d /tmp/out lessons/27/Never.java',
        B('The first one: a subclass of Book could implement Lendable. Integer is final, so it could not; and no class can extend Book and Map at the same time. 3 errors.', 'La primera: una subclase de Book podría implementar Lendable. Integer es final, así que no podría; y ninguna clase puede extender Book y Map a la vez. 3 errores.'),
      ),
      S(
        B('Where the variable lives', 'Dónde vive la variable'),
        B('Three pattern variables: one is used after an if with return, another on the right of &&, and the last one after a while. Write the three lines.', 'Tres variables de patrón: una se usa después de un if con return, otra a la derecha de &&, y la última después de un while. Escribí las tres líneas.'),
        'cat lessons/27/Scope.java\njava lessons/27/Scope.java',
        B('4 -1 -1, Emma and 8. null does not match either, so size(null) gives -1. And the loop only ends when any is an Integer: that is why n exists after it.', '4 -1 -1, Emma y 8. null tampoco coincide, así que size(null) da -1. Y el bucle termina solo cuando any es un Integer: por eso n existe después.'),
      ),
      S(
        B('Where it does not', 'Dónde no'),
        B('Three lines use a variable where the compiler is not sure that it matched. Compare the third one with the size method of the previous step.', 'Tres líneas usan una variable donde el compilador no está seguro de que haya coincidido. Compará la tercera con el método size del paso anterior.'),
        'cat lessons/27/OutOfScope.java\njavac -d /tmp/out lessons/27/OutOfScope.java',
        B('3 errors, cannot find symbol: s on the right of ||, t after its if, and u after an if that prints but does not leave.', '3 errores, cannot find symbol: s a la derecha de ||, t después de su if, y u después de un if que imprime pero no se va.'),
      ),
      S(
        B('Seven objects, seven cases', 'Siete objetos, siete casos'),
        B('The switch has null, a condition, a record inside another one and a default. Say in which case each object of the array ends.', 'El switch tiene null, una condición, un record adentro de otro y un default. Decí en qué caso termina cada objeto del arreglo.'),
        'cat lessons/27/Shapes.java\njava lessons/27/Shapes.java',
        B('nothing, few: 5, many: 50, DUNE, Emma for 21, a loan with no book and something else. The Loan with a null inside does not match Book(...): a record pattern never matches null. A type pattern written inside it does, if it takes the whole type of the component: Loan(Book b, int days) would take that Loan, with null in b.', 'nothing, few: 5, many: 50, DUNE, Emma for 21, a loan with no book y something else. El Loan con un null adentro no coincide con Book(...): un patrón de record nunca coincide con null. Un patrón de tipo escrito adentro sí, si abarca todo el tipo del componente: Loan(Book b, int days) tomaría ese Loan, con null en b.'),
      ),
      S(
        B('Cases nothing reaches, and values that fit nowhere', 'Casos que nunca llegan, y valores que no entran'),
        B('In Dominated there are two cases in the wrong place. In Statement there is a switch that gives no value, with two cases.', 'En Dominated hay dos casos mal ubicados. En Statement hay un switch que no da ningún valor, con dos casos.'),
        'cat lessons/27/Dominated.java lessons/27/Statement.java\njavac -d /tmp/out lessons/27/Dominated.java\njavac -d /tmp/out lessons/27/Statement.java',
        B('this case label is dominated by a preceding case label, twice: a String is a CharSequence, and the Integer with no condition goes first. Then the switch statement does not cover all possible input values: with patterns, a statement has to cover them too.', 'this case label is dominated by a preceding case label, dos veces: un String es un CharSequence, y el Integer sin condición va primero. Después the switch statement does not cover all possible input values: con patrones, una sentencia también los tiene que cubrir.'),
      ),
      check(27, 7),
      LEAVE,
    ],
    'jls-casting',
  );

  // 28 Generics: what the compiler sees
  add(
    'generics',
    'two-planes',
    [
      F(
        B('A type that is gone when the program runs', 'Un tipo que no está cuando el programa corre'),
        [
          M('Box<T> is a class with a type left open. a is a Box<String> and b is a Box<Integer>: on the compiler\'s plane, two different types.', 'Box<T> es una clase con un tipo por definir. a es un Box<String> y b es un Box<Integer>: en el plano del compilador, dos tipos distintos.', { after: 4, mark: ['#compiling', '#a', '#b'] }),
          M('On the plane below, the arguments are gone. This is erasure: there is one class Box, and its field, declared T, is an Object.', 'En el plano de abajo, los argumentos no están. Es el borrado: hay una sola clase Box, y su campo, declarado T, es un Object.', { after: 4, mark: ['#running', '#Box.value', 'a->', 'b->'] }),
          M('Then how does line 5 store an Object in a String? The compiler, which did know, wrote a cast there.', '¿Entonces cómo guarda la línea 5 un Object en un String? El compilador, que sí sabía, escribió un cast ahí.', { after: 5, mark: ['#cast', 'title'] }),
          M('Both objects are asked for their class, and it is the same: true.', 'A los dos objetos se les pregunta la clase, y es la misma: true.', { after: [6, 2], mark: ['a->', 'b->', 'out'] }),
        ],
        B('A type argument exists while compiling: the compiler uses it to check and to write casts, and then erases it. While running, a T is its bound, or Object if it has none.', 'Un argumento de tipo existe al compilar: el compilador lo usa para comprobar y para escribir casts, y después lo borra. Al correr, una T es su límite, u Object si no tiene ninguno.'),
      ),
      F(
        B('A label that says nothing', 'Una etiqueta que no dice nada'),
        [
          M('raw is declared Box, with no argument: a raw type. It is the same object as box, and through this arrow the compiler does not check anything.', 'raw está declarada Box, sin argumento: un tipo crudo. Es el mismo objeto que box, y por esta flecha el compilador no comprueba nada.', { after: 4, mark: ['#raw', 'raw', 'box'] }),
          M('Line 5 puts an Integer in a box meant for a String. javac gives an unchecked warning and goes on. While running, nothing complains either: the field is an Object.', 'La línea 5 mete un Integer en una caja de String. javac da una advertencia, unchecked, y sigue. Al correr tampoco se queja nadie: el campo es un Object.', { after: 5, mark: ['box.value', 'box.value->'] }),
          M('There is nothing wrong with line 6, and yet it is the one that breaks: the cast to String that the compiler added finds an Integer. ClassCastException, and not in the line that caused it.', 'La línea 6 está bien escrita, y es la que se rompe: el cast a String que agregó el compilador se encuentra un Integer. ClassCastException, y no en la línea que la causó.', { end: true, mark: ['#cast', 'line', 'out'] }),
        ],
        B('A raw type turns the checks off. The unchecked warning means exactly that: from here on, the compiler no longer answers for what is inside.', 'Un tipo crudo apaga las comprobaciones. Eso quiere decir la advertencia unchecked: de acá en adelante, el compilador no responde por lo que hay adentro.'),
      ),
      F(
        B('What goes in and what comes out', 'Qué entra y qué sale'),
        [
          M('books is a Box<Book>. Line 5 looks at it through ? extends Item: a box of some type that is Item or is below it.', 'books es un Box<Book>. La línea 5 la mira a través de ? extends Item: una caja de algún tipo que es Item o está debajo.', { after: 5, mark: ['box', '#box'] }),
          M('The first column says which boxes it could be. Box<Book> is one of them. Box<Object> is not.', 'La primera columna dice qué cajas podría ser. Box<Book> es una de ellas. Box<Object> no.', { after: 5, mark: ['#Item', '#Book', '#Map', '#Object'] }),
          M('Whichever it is, what comes out is at least an Item. Line 6 can read it.', 'Sea cual sea, lo que sale es por lo menos un Item. La línea 6 la puede leer.', { after: 6, mark: ['item', '#Item', '#result'] }),
          M('But look at the second column: nothing can go in. If the box were of Map, a Book would be out of place, and the compiler does not know which box it is.', 'Pero mirá la segunda columna: no puede entrar nada. Si la caja fuera de Map, un Book estaría fuera de lugar, y el compilador no sabe qué caja es.', { after: 6, mark: ['#Book', '#Map', '#result'] }),
        ],
        B('? extends Item is for taking out: you get an Item, and you can put in nothing but null. ? super Book is for putting in: a Book fits, and what comes out is only an Object. Without a wildcard, the argument has to be exactly the same.', '? extends Item es para sacar: te da un Item, y no podés poner nada más que null. ? super Book es para poner: un Book entra, y lo que sale es solo un Object. Sin comodín, el argumento tiene que ser exactamente el mismo.'),
      ),
    ],
    B('In the second scene, give raw its argument back. In the third one, go through the four declarations of box. Before each one, say what can go in and what comes out.', 'En la segunda escena, devolvele a raw su argumento. En la tercera, recorré las cuatro declaraciones de box. Antes de cada una, decí qué puede entrar y qué sale.'),
    [
      Q(
        B('A method receives a List<Object>. Can it be given a List<String>?', 'Un método recibe un List<Object>. ¿Se le puede pasar un List<String>?'),
        [B('No: they are two unrelated types, although a String is an Object', 'No: son dos tipos sin relación, aunque un String sea un Object'), B('Yes: a String is an Object, so a list of String is a list of Object', 'Sí: un String es un Object, así que una lista de String es una lista de Object'), B('Yes, but it throws an exception if the method adds something that is not a String', 'Sí, pero tira una excepción si el método agrega algo que no es un String')],
        0,
        B('With List<Object>, the method could add anything. The compiler does not accept the call. For a list of any type there is List<?>.', 'Con List<Object>, el método podría agregar cualquier cosa. El compilador no acepta la llamada. Para una lista de cualquier tipo está List<?>.'),
        [null, B('That would let the method put an Integer in a list of String. The arguments of a generic type have to be the same, unless there is a wildcard.', 'Dejaría que el método metiera un Integer en la lista de String. Los argumentos de un tipo genérico tienen que ser iguales, salvo que haya un comodín.'), B('That is how arrays work: a String[] is an Object[], and storing something else throws ArrayStoreException. A list keeps no such information while running.', 'Así funcionan los arreglos: un String[] es un Object[], y guardar otra cosa tira ArrayStoreException. Una lista no guarda esa información al correr.')],
      ),
      Q(
        ASK,
        [prints('1'), prints('2'), R('It throws a ClassCastException', 'Tira una ClassCastException', { kind: 'throws', exception: 'java.lang.ClassCastException' }), noCompile],
        1,
        B('Through raw nobody checks what goes in, and while running the list holds objects of any class. size() needs no cast, so nothing fails.', 'Por raw nadie comprueba lo que entra, y al correr la lista guarda objetos de cualquier clase. size() no necesita ningún cast, así que nada falla.'),
        [B('The String did go in. The list does not know that it was a list of Integer.', 'El String entró. La lista no sabe que era una lista de Integer.'), null, B('That would happen when taking it out as an Integer: Integer n = days.get(1).', 'Eso pasaría al sacarlo como Integer: Integer n = days.get(1).'), B('With a raw type javac only warns. With days.add("Dune"), it would not compile.', 'Con un tipo crudo, javac solo advierte. Con days.add("Dune"), no compilaría.')],
        'control/28/c1',
      ),
      Q(
        ASK,
        [prints('21'), prints('0'), R('It throws a ClassCastException', 'Tira una ClassCastException', { kind: 'throws', exception: 'java.lang.ClassCastException' }), noCompile],
        3,
        B('A Book can go in through ? super Book, and line 5 is fine. But what comes out is only known to be an Object, and line 6 wants an Item.', 'Por ? super Book puede entrar un Book, y la línea 5 está bien. Pero de lo que sale se sabe solo que es un Object, y la línea 6 quiere un Item.'),
        [B('It is what would be printed with a cast in line 6, or by reading through items.', 'Es lo que se imprimiría con un cast en la línea 6, o leyendo por items.'), B('days starts at 21 in every Item. But nothing gets to run.', 'days arranca en 21 en todo Item. Pero nada llega a correr.'), B('The object would be a Book, and no cast would fail. It is the compiler that does not have that information.', 'El objeto sería un Book, y ningún cast fallaría. El que no tiene esa información es el compilador.'), null],
        'control/28/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Two lists, one class', 'Dos listas, una clase'),
        B('The program compares the class of a List<String> with that of a List<Integer>, and prints its name. Predict the three lines.', 'El programa compara la clase de un List<String> con la de un List<Integer>, e imprime su nombre. Predecí las tres líneas.'),
        'cat lessons/28/Erasure.java\njava lessons/28/Erasure.java',
        B('true, java.util.ArrayList and Dune. The name of the class says nothing about String.', 'true, java.util.ArrayList y Dune. El nombre de la clase no dice nada de String.'),
        V('The two planes, one above the other. For the compiler, titles is a List<String> and days a List<Integer>. Below, with the program running, the two are List, and their objects are both ArrayList.', 'Los dos planos, uno arriba del otro. Para el compilador, titles es una List<String> y days una List<Integer>. Abajo, con el programa corriendo, las dos son List, y sus objetos son los dos ArrayList.', '28/Erasure.java', { after: 7, mark: ['#titles', '#days'] }, { 'main.titles': 'ArrayList', 'main.days': 'ArrayList', 'main.titles == main.days': 'false' }),
      ),
      S(
        B('The cast nobody wrote', 'El cast que nadie escribió'),
        B('javap -c shows the instructions of the class file. In main, look for the call to get and for what comes right after it.', 'javap -c muestra las instrucciones del archivo de clase. Entre las de main, buscá la llamada a get y lo que viene justo después.'),
        "javac -d /tmp/out lessons/28/Erasure.java\njavap -c -cp /tmp/out Erasure | grep -A 1 'List.get:'",
        B('List.get returns an Object, and the next instruction is checkcast, class java/lang/String: the cast that the compiler wrote for String first = titles.get(0).', 'List.get devuelve un Object, y la instrucción que sigue es checkcast, class java/lang/String: el cast que escribió el compilador para String first = titles.get(0).'),
      ),
      S(
        B('One wildcard for each job', 'Un comodín para cada trabajo'),
        B('sum only reads, fill only writes, and count does neither. Look at the wildcard of each one, and at the lists it accepts.', 'sum solo lee, fill solo escribe, y count no hace ninguna de las dos cosas. Mirá el comodín de cada uno, y las listas que acepta.'),
        'cat lessons/28/Wildcards.java\njava lessons/28/Wildcards.java',
        B('35.0 2.0 and then [7, 14] [Dune, 7, 14] 3. fill accepts a List<Number> and a List<Object>, because an Integer fits in both.', '35.0 2.0 y después [7, 14] [Dune, 7, 14] 3. fill acepta un List<Number> y un List<Object>, porque un Integer entra en las dos.'),
      ),
      S(
        B('Three lines that do not compile, and one that does', 'Tres líneas que no compilan, y una que sí'),
        B('The first three misuse a list of Integer. The last two do the same with an array. Say which ones the compiler lets through.', 'Las tres primeras usan mal una lista de Integer. Las dos últimas hacen lo mismo con un arreglo. Decí cuáles deja pasar el compilador.'),
        'cat lessons/28/NotAllowed.java\njavac -d /tmp/out lessons/28/NotAllowed.java',
        B('3 errors, in lines 7, 9 and 11, all of them with the list. The array compiles: it would fail while running, because an array does know the type of its elements.', '3 errores, en las líneas 7, 9 y 11, todos con la lista. El arreglo compila: fallaría al correr, porque un arreglo sí sabe de qué tipo es.'),
      ),
      S(
        B('Read the warnings', 'Leé las advertencias'),
        B('The same mistake as in the second scene, with a list. Compile it with the warnings on, and then run it. Which line prints the wrong list, and which one fails?', 'El mismo error que en la segunda escena, con una lista. Compilalo con las advertencias encendidas, y después correlo. ¿Qué línea imprime la lista mal, y cuál falla?'),
        'cat lessons/28/RawList.java\njavac -Xlint:rawtypes,unchecked -d /tmp/out lessons/28/RawList.java\njava -cp /tmp/out RawList',
        B('2 warnings: found raw type: List, and unchecked call to add(E). Then 1, [310] and ClassCastException in line 11, where the first String is taken out.', '2 warnings: found raw type: List, y unchecked call to add(E). Después 1, [310] y ClassCastException en la línea 11, donde se saca el primer String.'),
      ),
      S(
        B('What erasure does not allow', 'Lo que el borrado no permite'),
        B('Two methods that look different, and a class that asks too much of T. For each error, think what would be left of the line once T is gone.', 'Dos métodos que parecen distintos, y una clase que le pide cosas a T. Para cada error, pensá qué quedaría de la línea una vez que T no está.'),
        'cat lessons/28/SameErasure.java lessons/28/NewT.java\njavac -d /tmp/out lessons/28/SameErasure.java\njavac -d /tmp/out lessons/28/NewT.java',
        B('name clash: both have the same erasure, show(List). Then 5 errors: a primitive as an argument, new T(), generic array creation, a static field of type T, and an Object that cannot be safely cast to T.', 'name clash: los dos tienen el mismo borrado, show(List). Después 5 errores: una primitiva como argumento, new T(), generic array creation, un campo estático de tipo T, y un Object que no se puede convertir a T con seguridad.'),
      ),
      S(
        B('Where <T> goes', 'Dónde va <T>'),
        B('In a generic method, <T> goes before the return type, with its bound. Say what the bound of each one lets you call, and what T is in each line of main.', 'En un método genérico, <T> va antes del tipo de retorno, con su límite. Decí qué deja llamar el límite de cada uno, y qué es T en cada línea de main.'),
        'cat lessons/28/Bounds.java\njava lessons/28/Bounds.java',
        B('Ulysses, 21 and 1.5. With extends CharSequence, a T has length(); with extends Comparable<T>, compareTo(). In the last line, T is given explicitly: Bounds.<Number>first.', 'Ulysses, 21 y 1.5. Con extends CharSequence, una T tiene length(); con extends Comparable<T>, compareTo. En la última línea, T se da a mano: Bounds.<Number>first.'),
      ),
      S(
        B('Three annotations for the compiler', 'Tres anotaciones para el compilador'),
        B('Two of them turn a warning off, and the other one asks for it. Compile with every warning on, then a copy without @SafeVarargs, and compare.', 'Dos apagan una advertencia, y la otra la pide. Compilá con todas las advertencias encendidas, después una copia sin @SafeVarargs, y compará.'),
        "cat lessons/28/Marks.java\njavac -Xlint:all -d /tmp/out lessons/28/Marks.java\nsed 's/@SafeVarargs//' lessons/28/Marks.java > /tmp/Marks.java\njavac -Xlint:all -d /tmp/out /tmp/Marks.java",
        B('First 1 warning: old() in Shelf has been deprecated. Then 3: without @SafeVarargs there is one more where the method is declared, and another in the line that calls it. @SuppressWarnings goes on hiding the warning in its own method.', 'Primero 1 warning: old() in Shelf has been deprecated. Después 3: sin @SafeVarargs hay una más donde se declara el método, y otra en la línea que lo llama. @SuppressWarnings sigue tapando la de su método.'),
      ),
      check(28, 8),
      LEAVE,
    ],
    'jls-erasure',
  );

  // 29 An exception unwinds the stack
  add(
    'exceptions',
    'unwinding',
    [
      F(
        B('Down the stack, frame by frame', 'Bajar por la pila, marco por marco'),
        [
          M('Three frames: main called lend, and lend called check. main is inside a try.', 'Tres marcos: main llamó a lend, y lend llamó a check. main está adentro de un try.', { calling: 11, mark: ['stack'] }),
          M('Line 15 creates an object and throws it. It is an object like any other, with its message inside, but no variable holds it: it is on its way.', 'La línea 15 crea un objeto y lo tira. Es un objeto como cualquier otro, con su mensaje adentro, pero no lo guarda ninguna variable: está en camino.', { after: 15, mark: ['@1', '#check'] }),
          M('check has no catch, so its frame goes away. The exception reaches lend, which was in the middle of line 11, and there is no catch there either.', 'check no tiene un catch, así que su marco se va. La excepción llega a lend, que estaba en medio de la línea 11, y ahí tampoco hay.', { after: 15, falls: 1, mark: ['#check', '#lend', 'line'] }),
          M('main does have one, and it accepts a RuntimeException: e receives the arrow. The frame of lend is gone, and its line 12 never ran.', 'main sí tiene uno, y acepta una RuntimeException: e recibe la flecha. El marco de lend ya no está, y su línea 12 no corrió nunca.', { after: 5, mark: ['e', 'e->', '#main'] }),
          M('The program carries on after the catch, not from where it broke. It prints open.', 'El programa sigue después del catch, no donde se cortó. Imprime open.', { after: 8, mark: ['out'] }),
        ],
        B('throw cuts off the line that is running, and the frames go away one by one until one of them has a catch that accepts the exception. If none does, the thread ends. The line that was cut off is never resumed.', 'throw corta la línea que está corriendo, y los marcos se van de a uno hasta que algún método tiene un catch que acepta la excepción. Si ninguno lo tiene, el hilo termina. A la línea cortada no vuelve nadie.'),
      ),
      F(
        B('Who answers for it', 'Quién responde por ella'),
        [
          M('The class of an exception tells you what kind it is. LateException extends Exception, and there is no RuntimeException above it, so it is checked.', 'La clase de una excepción dice de qué tipo es. LateException extiende Exception, y arriba no hay ninguna RuntimeException: es verificada.', { start: true, mark: ['#LateException', '#Exception', '#kind'] }),
          M('lend throws it and does not catch it. It has to say so, with throws in line 10: a warning for whoever calls it.', 'lend la tira y no la captura. Lo tiene que decir, con throws en la línea 10: un aviso para quien lo llame.', { calling: 4, mark: ['#lend'] }),
          M('main calls lend, so now it is up to main to answer. It does, with a catch.', 'main llama a lend, así que ahora le toca responder a main. Responde, con un catch.', { after: 5, mark: ['#main', 'e'] }),
          M('The compiler checked all this before anything ran: every method on the way catches it or declares it.', 'El compilador comprobó todo esto antes de que algo corriera: cada método del camino la captura o la declara.', { after: 6, mark: ['#result', 'out'] }),
        ],
        B('Checked: Throwable, Exception and everything below them, except RuntimeException and Error. A checked exception must be caught or declared with throws. An unchecked one can be caught too, but the compiler does not insist.', 'Verificada: Throwable, Exception y lo que está debajo, salvo RuntimeException y Error. Hay que capturarla o declararla con throws. Una no verificada también se puede capturar, pero el compilador no pide nada.'),
      ),
      F(
        B('An exception of your own', 'Una excepción propia'),
        [
          M('Late is a class like any other. new Late(15) builds the object: the message goes up to the superclass, and days is a field of its own.', 'Late es una clase como cualquier otra. new Late(15) arma el objeto: el mensaje sube a la superclase, y days es suyo.', { after: 15, mark: ['this->', 'this.days'] }),
          M('throw sends it on its way. For a moment no variable points at it.', 'throw lo manda. Por un momento, ninguna variable lo apunta.', { after: 4, mark: ['line', '@1'] }),
          M('The catch gives it an arrow again. It brought along what was known where things went wrong.', 'El catch le vuelve a dar una flecha. Lo que se sabía en el lugar que falló vino con ella.', { after: 5, mark: ['e', 'e->', 'e.days'] }),
          M('That is why writing your own can pay off: getMessage() is for people, and days is for the program.', 'Por eso vale la pena escribir una propia: getMessage() es para la gente, y days es para el programa.', { after: 7, mark: ['out'] }),
        ],
        B('Your own exception extends Exception if the caller should be made to deal with it, and RuntimeException if not. The message, and the cause if there is one, are passed to super.', 'Una excepción propia extiende Exception si quien llama tiene que responder, y RuntimeException si no. El mensaje, y la causa si la hay, van a super.'),
      ),
    ],
    B('In the first scene, move the catch to lend, and then take it away. In the second one, change one word at a time. Before looking, say which lines will not run and what the compiler will complain about.', 'En la primera escena, llevá el catch a lend, y después sacalo. En la segunda, cambiá una palabra por vez. Antes de mirar, decí qué líneas no van a correr y qué va a pedir el compilador.'),
    [
      Q(
        B('A method with no try calls another one, and that one throws. What happens to the remaining lines of the first method?', 'Un método sin try llama a otro, y ese otro tira una excepción. ¿Qué pasa con las líneas del primero que faltaban correr?'),
        [B('They run once a catch has taken the exception', 'Corren cuando algún catch tomó la excepción'), B('They do not run: its frame goes away', 'No corren: su marco se va'), B('They run, and then the exception goes on to the caller', 'Corren, y después la excepción sigue hacia quien llamó'), B('They run only if the exception is unchecked', 'Corren solo si la excepción es no verificada')],
        1,
        B('With no catch of its own, the method is abandoned in the middle of a line. The program goes on after the catch that takes the exception, wherever it is.', 'Sin un catch, del método se sale en medio de su línea. El programa sigue después del catch que toma la excepción, esté donde esté.'),
        [B('The catch does not send the program back. By then the frame of this method no longer exists.', 'El catch no manda el programa para atrás. Para entonces el marco de este método ya no existe.'), null, B('That is what a finally is for. Without one, not one more line runs.', 'Para eso está el finally. Sin uno, no corre ni una línea más.'), B('Checked or unchecked is something the compiler looks at. While running, both go down the stack in the same way.', 'Verificada o no verificada es algo que mira el compilador. Al correr, las dos bajan por la pila de la misma manera.')],
      ),
      Q(
        ASK,
        [prints('abcd'), prints('aecd'), prints('ac'), prints('acd')],
        3,
        B('second throws, and first has no try: its e is not printed. In main the block is cut before b, the catch prints c, and the program goes on with d.', 'second tira, y first no tiene try: su e no se imprime. En main el bloque se corta antes de la b, el catch imprime c, y el programa sigue con la d.'),
        [B('After the call that failed, nothing else in the try runs: there is no b.', 'Después de la llamada que falló no corre nada más del try: no hay b.'), B('first was waiting in its first line, and its frame went away. The e is printed by the next one.', 'first esperaba en su primera línea, y su marco se fue. La e está en la siguiente.'), B('The exception ended in the catch. What comes after the try runs as usual.', 'La excepción terminó en el catch. Lo que viene después del try corre como siempre.'), null],
        'control/29/c1',
      ),
      Q(
        ASK,
        [noCompile, prints('open'), prints('closed'), R('It throws an IOException', 'Tira una IOException', { kind: 'throws', exception: 'java.io.IOException' })],
        0,
        B('IOException is checked, and nothing in the block can throw it: println declares no exception. A catch that can never run is an error.', 'IOException es verificada, y nada del bloque la puede tirar: println no declara ninguna excepción. Un catch que no puede correr nunca es un error.'),
        [null, B('That would be the output with catch (Exception e), or with an unchecked type such as RuntimeException.', 'Sería así con catch (Exception e), o con una no verificada, como RuntimeException.'), B('The block has no reason to fail.', 'El bloque no tiene por qué fallar.'), B('No line throws it, and in any case nothing gets to run.', 'No la tira ninguna línea. Además, nada llega a correr.')],
        'control/29/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Read a stack trace', 'Leé una traza'),
        B('Nobody catches this one. Before running it, say which of the four texts gets printed. Then read the trace from top to bottom.', 'A esta no la captura nadie. Antes de correrlo, decí cuál de los cuatro textos se llega a imprimir. Después leé la traza de arriba hacia abajo.'),
        'cat lessons/29/Trace.java\njava lessons/29/Trace.java',
        B('open, and then the exception: only 3 copies. The first at is the line that threw it, in take; the ones below are the lines that were waiting, in lend and in main.', 'open, y después la excepción: only 3 copies. El primer at es la línea que la tiró, en take; los de abajo son las líneas que esperaban, en lend y en main.'),
        V('The trace in the terminal is this drawing in words. When line 14 throws there are three frames open, and the panel names them in the same order: take, lend, main. Keep pressing Step, and see each one go away because it has no catch.', 'La traza de la terminal es este dibujo contado en palabras. Cuando tira la línea 14 hay tres marcos abiertos, y el panel los nombra en el mismo orden: take, lend, main. Seguí tocando Paso, y mirá cómo se va cada uno porque no tiene un catch.', '29/Trace.java', { end: true, mark: ['#exception', '#take', '#lend', '#main'] }, { frames: 'main > lend > take', exception: 'IllegalStateException' }),
      ),
      S(
        B('Two ways to answer', 'Dos maneras de responder'),
        B('read throws a checked exception. first passes it on and second takes it. Find the word that makes the difference.', 'read tira una excepción verificada. first la deja pasar y second se la queda. Buscá la palabra que hace la diferencia.'),
        'cat lessons/29/Answers.java\njava lessons/29/Answers.java',
        B('main: no name and second: no name. first has throws, so it is main that needs the catch.', 'main: no name y second: no name. first tiene throws, así que el que necesita el catch es main.'),
      ),
      S(
        B('One too many, one too few', 'Uno de más, uno de menos'),
        B('There are three places with an IOException or an Exception. The compiler complains about two. Which ones?', 'Hay tres lugares con una IOException o una Exception. El compilador se queja de dos. ¿De cuáles?'),
        'cat lessons/29/Unreported.java\njavac -d /tmp/out lessons/29/Unreported.java',
        B('2 errors: nobody answers for read in line 5, and the catch in line 8 waits for something that its try cannot throw. The one with Exception is allowed.', '2 errores: por el read de la línea 5 no responde nadie, y el catch de la línea 8 espera algo que su try no puede tirar. El de Exception está permitido.'),
      ),
      S(
        B('Eight operations', 'Ocho operaciones'),
        B('Each case of the switch does something that looks harmless. Write down the exception of each one before running it. One of them throws nothing.', 'Cada caso del switch hace algo que parece inofensivo. Anotá la excepción de cada uno antes de correrlo. Uno no tira nada.'),
        'cat lessons/29/Common.java\njava lessons/29/Common.java',
        B('Cases 1 to 7: NullPointer, ArrayIndexOutOfBounds, Arithmetic, ClassCast, NumberFormat, UnsupportedOperation and StringIndexOutOfBounds. In 8 the division is between doubles: Infinity, and no exception. throw null compiles, and throws a NullPointerException.', 'De 1 a 7: NullPointer, ArrayIndexOutOfBounds, Arithmetic, ClassCast, NumberFormat, UnsupportedOperation y StringIndexOutOfBounds. En 8 la división es entre double: Infinity, y ninguna excepción. throw null compila, y tira una NullPointerException.'),
      ),
      S(
        B('An exception that carries another one', 'Una excepción que lleva otra adentro'),
        B('lend catches a NumberFormatException and throws a LoanException in its place, with the first one as its cause. Look at what each one adds.', 'lend captura una NumberFormatException y tira en su lugar una LoanException, con la primera como causa. Mirá qué agrega cada una.'),
        'cat lessons/29/Own.java\njava lessons/29/Own.java',
        B('bad loan, Emma and then the cause. As main throws it again, the program ends, and the trace has two parts: the second one begins with Caused by.', 'bad loan, Emma y después la causa. Como main la vuelve a tirar, el programa termina, y la traza tiene dos partes: la segunda empieza con Caused by.'),
      ),
      S(
        B('What catch (Exception e) lets through', 'Lo que catch (Exception e) deja pasar'),
        B('A method that calls itself forever, and an assertion. Both throw something that is not an Exception. Say what each catch does.', 'Un método que se llama a sí mismo para siempre, y una aserción. Los dos tiran algo que no es una Exception. Decí qué hace cada catch.'),
        'cat lessons/29/Deep.java\njava lessons/29/Deep.java',
        B('StackOverflowError true: there was no room for more frames, and it was catch (Error e) that took it. Then AssertionError goes past catch (Exception e) and ends the program. An exception that is not an Error, if it is thrown while a class is being initialized, arrives as one too: ExceptionInInitializerError, with the original one as its cause.', 'StackOverflowError true: los marcos no entraron, y la tomó el catch de Error. Después AssertionError pasa de largo por catch (Exception e) y termina el programa. Una excepción que no es un Error, si se tira mientras se inicializa una clase, también llega como uno: ExceptionInInitializerError, con la original como su causa.'),
      ),
      check(29, 6),
      LEAVE,
    ],
    'jls-exceptions',
  );

  // 30 try, catch and finally
  add(
    'try-catch-finally',
    'three-ways',
    [
      F(
        B('Three ways through a try', 'Tres caminos por un try'),
        [
          M('read receives "31", and 310 divided by 31 is 10. The block goes on, line by line.', 'read recibe "31", y 310 dividido 31 es 10. El bloque sigue, línea por línea.', { after: 8, mark: ['#try', 'n'] }),
          M('It reached the end and nothing was thrown. The catch is skipped: it is only for when something fails.', 'Llegó hasta el final y no se tiró nada. El catch se saltea: es solo para cuando algo falla.', { after: 9, mark: ['#10', 'out'] }),
          M('The finally does run. That is its job: whatever has to happen no matter how the block ended.', 'El finally sí corre. Para eso está: para lo que tiene que pasar sea cual sea el camino.', { after: 13, mark: ['#finally', 'out'] }),
          M('And the method goes on, in line 15.', 'Y el método sigue, en la línea 15.', { after: 15, mark: ['#result', 'out'] }),
        ],
        B('Nothing thrown: the whole block, then the finally, and the method goes on. Caught: the block up to the line that fails, the catch, the finally, and the method goes on. Not caught: the block up to the line that fails, the finally, and out of the method. The finally runs every time.', 'Sin excepción: el bloque, el finally, y sigue. Capturada: hasta la línea que falla, el catch, el finally, y sigue. Sin capturar: hasta la línea que falla, el finally, y afuera del método. El finally está siempre.'),
      ),
      F(
        B('The first one that fits', 'El primero que sirve'),
        [
          M('who is null, and line 12 asks for its length: NullPointerException.', 'who es null, y la línea 12 le pide su largo: NullPointerException.', { after: 12, mark: ['who', '@1'] }),
          M('Both catch blocks would accept it, because a NullPointerException is also a RuntimeException. They are asked from the top down, and the first one takes it.', 'Los dos catch la aceptarían, porque una NullPointerException también es una RuntimeException. Se les pregunta de arriba hacia abajo, y se la queda el primero.', { after: 5, mark: ['#5', 'e'] }),
          M('Only one catch runs. The other one is not even asked, and other is never printed.', 'Corre un solo catch. Al otro ni se le pregunta, y nadie imprime other.', { after: 6, mark: ['#7', 'out'] }),
        ],
        B('The catch blocks go from the most specific to the most general; the other way round, it does not compile. With A | B, a single block handles two types, as long as neither is a parent of the other.', 'Los catch van del más específico al más general; al revés no compila. Con A | B, un bloque sirve para dos tipos, siempre que ninguno esté arriba del otro.'),
      ),
      F(
        B('A return that waits', 'Un return que espera'),
        [
          M('Line 8 works out what it is going to return: 21. But there is a finally, so the method cannot end yet. The 21 waits.', 'La línea 8 calcula lo que va a devolver: 21. Pero hay un finally, así que el método todavía no puede terminar. El 21 espera.', { after: 8, mark: ['#try', '#result', 'days'] }),
          M('The finally puts 0 in days. The box changes, and the 21 does not: what was waiting is the value, not the variable.', 'El finally pone 0 en days. La caja cambia, y el 21 no: lo que esperaba es el valor, no la variable.', { after: 10, mark: ['days', '#try'] }),
          M('The finally prints bye, and now the method does end.', 'El finally imprime bye, y ahora sí termina el método.', { after: 11, mark: ['#finally', 'out'] }),
          M('It returned 21.', 'Devolvió 21.', { after: 3, mark: ['#result', 'out'] }),
        ],
        B('return first works out its value and then lets the finally run. If the finally has a return of its own, or throws, what was waiting is lost: a value or an exception.', 'return primero calcula su valor y después deja correr el finally. Si el finally tiene un return propio, o tira, lo que esperaba se pierde: un valor o una excepción.'),
      ),
    ],
    B('In the first scene, read the three texts. In the second one, change the order of the catch blocks and join them. In the third one, let the finally return. Before each one, say what is printed and in what order.', 'En la primera escena, leé los tres textos. En la segunda, cambiá el orden de los catch y unilos. En la tercera, dejá que el finally devuelva. Antes de cada una, decí qué se imprime y en qué orden.'),
    [
      Q(
        B('A try has two catch blocks, and the first one throws a new exception. What does the second one do with it?', 'Un try tiene dos catch, y el primero tira una excepción nueva. ¿Qué hace el segundo con ella?'),
        [B('It takes it, if it accepts its type', 'Se la queda, si acepta su tipo'), B('It takes it, but only after the finally', 'Se la queda, pero recién después del finally'), B('Nothing: it only answers for the block', 'Nada: responde solo por el bloque')],
        2,
        B('The catch blocks of a try look at what its block throws. Whatever one of them throws goes to an enclosing try, after the finally.', 'Los catch de un try miran lo que tira su bloque. Lo que sale de uno de ellos va hacia un try de más afuera, después del finally.'),
        [B('It would, if the exception came from the block. Two catch blocks of the same try never run one after the other.', 'Se la quedaría si viniera del bloque. Dos catch del mismo try no corren nunca uno después del otro.'), B('The finally does run, but no other catch of this try does after it.', 'El finally sí corre, pero después no corre ningún otro catch de este try.'), null],
      ),
      Q(
        ASK,
        [prints('abc'), prints('ab'), prints('a'), noCompile],
        0,
        B('What waits is the value of the return, and here it is an arrow. The finally changes the object it points at, which is the same one that main receives.', 'Lo que espera es el valor del return, y acá es una flecha. El finally cambia el objeto al que apunta, que es el mismo que recibe main.'),
        [null, B('That would be right for an int, where the value itself waits, or for a String, which cannot change. A StringBuilder changes in place.', 'Sería así con un int, donde espera el valor mismo, o con un String, que no puede cambiar. Un StringBuilder cambia en su lugar.'), B('append("b") runs before the finally: it is part of working out the return.', 'append("b") corre antes del finally: es parte de calcular el return.'), B('append gives back the same StringBuilder, so the type is right.', 'append devuelve el mismo StringBuilder, así que el tipo está bien.')],
        'control/30/c1',
      ),
      Q(
        ASK,
        [prints('one'), prints('two one'), R('It prints one and then two', 'Imprime one y después two', { kind: 'prints', out: 'one\ntwo ' }), R('It throws a NumberFormatException', 'Tira una NumberFormatException', { kind: 'throws', exception: 'java.lang.NumberFormatException' })],
        1,
        B('The catch throws another exception, and before it leaves read the finally prints two. main catches it and prints its message.', 'El catch tira otra excepción, y antes de que salga de read el finally imprime two. main la captura e imprime su mensaje.'),
        [B('The finally also runs when the catch ends by throwing.', 'El finally corre también cuando el catch termina tirando.'), null, B('main prints one only when the exception gets there, and the finally goes before that.', 'main imprime one recién cuando le llega la excepción, y el finally va antes.'), B('That one was caught. The one that leaves read is the new one.', 'Esa se capturó. La que sale de read es la nueva.')],
        'control/30/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Which catch?', '¿Qué catch?'),
        B('Four texts go through the same try. For each one, say which catch block takes it, if any.', 'Cuatro textos pasan por el mismo try. Para cada uno, decí qué catch se lo queda, si es que alguno.'),
        'cat lessons/30/FirstFits.java\njava lessons/30/FirstFits.java',
        B('310 2, not a number, ArithmeticException and NullPointerException. The last two go into the same catch, the one with |. The one for RuntimeException never had to run.', '310 2, not a number, ArithmeticException y NullPointerException. Los dos últimos entran en el mismo catch, el de la |. El de RuntimeException no tuvo que correr nunca.'),
      ),
      S(
        B('Three the compiler rejects', 'Tres que el compilador rechaza'),
        B('Each one breaks a rule about catch blocks. Say which rule before reading the message.', 'Cada error rompe una regla de los catch. Decí cuál antes de leer el mensaje.'),
        'cat lessons/30/Refused.java lessons/30/Related.java\njavac -d /tmp/out lessons/30/Refused.java\njavac -d /tmp/out lessons/30/Related.java',
        B('In Refused, has already been caught, because the parent is above the child, and multi-catch parameter e may not be assigned. In Related, the two types are related by subclassing.', 'En Refused, has already been caught, porque el padre está arriba del hijo, y multi-catch parameter e may not be assigned. En Related, los dos tipos son padre e hijo: related by subclassing.'),
      ),
      S(
        B('A finally that nobody can skip', 'Un finally que nadie puede saltear'),
        B('continue, break and return leave the try early. Write the whole output before running it.', 'continue, break y return salen antes del try. Escribí toda la salida antes de correrlo.'),
        'cat lessons/30/Always.java\njava lessons/30/Always.java',
        B('finally appears for 0, 1, 2 and 3, although only 0 and 2 print lend. At the end, finally, before leaving goes before left.', 'finally aparece para 0, 1, 2 y 3, aunque solo 0 y 2 imprimen lend. Al final, finally, before leaving va antes que left.'),
      ),
      S(
        B('What is returned', 'Qué se devuelve'),
        B('Three methods with a return in the try and something in the finally. In which ones does the finally change what main sees?', 'Tres métodos con un return en el try y algo en el finally. ¿En cuáles el finally cambia lo que ve main?'),
        'cat lessons/30/Returns.java\njava lessons/30/Returns.java',
        B('21, 0 and 14. In the first one the value was already waiting. In the second one what waited was an arrow, and the object changed. In the third one there are two returns, and the last one counts.', '21, 0 y 14. En el primero el valor ya estaba esperando. En el segundo lo que esperaba era una flecha, y el objeto cambió. En el tercero hay dos return, y vale el último.'),
        V('After line 13, days already holds 0, and the panel says that the 21 is waiting for the finally: return had taken a copy before. In object(), what waits is an arrow, and the finally changes the object at its end.', 'Después de la línea 13, days ya guarda 0, y el panel dice que el 21 está esperando al finally: return se había llevado una copia antes. En object() lo que espera es una flecha, y el finally cambia el objeto que está en la punta.', '30/Returns.java', { after: 13, mark: ['days', '#finally', '#result'] }, { 'value.days': '0', frames: 'main > value' }),
      ),
      S(
        B('The real problem, hidden', 'El verdadero problema, tapado'),
        B('lend fails for one reason, and its finally fails for another. Which message does main see? Is the first one anywhere?', 'lend falla por un motivo, y su finally falla por otro. ¿Qué mensaje ve main? ¿Está el primero en algún lado?'),
        'cat lessons/30/Hidden.java\njava lessons/30/Hidden.java',
        B('no shelf, null: there is no cause either. The trace at the end does not mention the real problem in any line.', 'no shelf, null: tampoco hay una causa. La traza del final no nombra the real problem en ninguna línea.'),
      ),
      S(
        B('A catch that throws', 'Un catch que tira'),
        B('The second catch accepts exactly what the first one throws. Say whether it runs.', 'El segundo catch acepta justo lo que tira el primero. Decí si corre.'),
        'cat lessons/30/FromCatch.java\njava lessons/30/FromCatch.java',
        B('first catch, finally and main: two. second catch is never printed. In catch (Exception e) { throw e; }, while nobody assigns e, the compiler asks to declare only the checked exceptions that the try can throw, and not the type of e.', 'first catch, finally y main: two. second catch no se imprime nunca. En catch (Exception e) { throw e; }, mientras nadie asigne e, el compilador pide declarar solo las excepciones verificadas que el try puede tirar, y no el tipo de e.'),
      ),
      check(30, 7),
      LEAVE,
    ],
    'jls-try',
  );

  // 31 Resources that close themselves
  add(
    'try-with-resources',
    'closing-resources',
    [
      F(
        B('The last one opened, the first one closed', 'El último en abrirse, el primero en cerrarse'),
        [
          M('Inside the parentheses, two shelves are opened, from left to right. The two variables exist only in this try.', 'Adentro de los paréntesis se abren dos estantes, de izquierda a derecha. Las dos variables existen solo en este try.', { after: 4, mark: ['a', 'b', '#a', '#b'] }),
          M('The block runs, and prints lend.', 'El bloque corre, e imprime lend.', { after: 5, mark: ['out'] }),
          M('The block is over. Nobody wrote close(), and it is called all the same: first on b, which was opened last.', 'El bloque terminó. Nadie escribió close(), y se llama igual: primero sobre b, que se abrió último.', { after: 14, mark: ['#b', 'this', 'out'] }),
          M('Then on a. The order is reversed because what was opened later may be using what was opened earlier.', 'Después sobre a. Va al revés porque lo que se abrió después puede estar usando lo que se abrió antes.', { after: [14, 2], mark: ['#a', 'out'] }),
          M('The finally comes last, and finds everything closed.', 'El finally viene al final, y encuentra todo cerrado.', { after: 7, mark: ['#result', 'out'] }),
        ],
        B('try (…) closes what it opened, in reverse order, as soon as its block ends, however it ends. A resource has to be an AutoCloseable.', 'try (…) cierra lo que abrió, en orden inverso, apenas termina su bloque, bien o mal. El recurso tiene que ser un AutoCloseable.'),
      ),
      F(
        B('Closed before the catch', 'Cerrados antes del catch'),
        [
          M('The block throws, with both shelves open.', 'El bloque tira, con los dos estantes abiertos.', { after: 5, mark: ['@3', '#a', '#b'] }),
          M('Before looking for a catch, they are closed: b and then a. Meanwhile the exception waits.', 'Antes de buscar un catch, se cierran: b y después a. Mientras tanto, la excepción espera.', { after: [14, 2], mark: ['#b', '#a', '@3', 'out'] }),
          M('Now the catch takes it. a and b are no longer in the frame: from here they cannot be used.', 'Ahora la toma el catch. a y b ya no están en el marco: desde acá no se pueden usar.', { after: 6, mark: ['e', 'e->', 'stack'] }),
          M('It prints torn, after the two close lines.', 'Imprime torn, después de los dos close.', { after: 7, mark: ['out'] }),
        ],
        B('The order is always the same: block, close(), catch, finally. In the catch and in the finally, the resources are already closed and their names do not exist.', 'El orden es siempre el mismo: bloque, close(), catch, finally. En el catch y en el finally, los recursos ya están cerrados y sus nombres no existen.'),
      ),
      F(
        B('Two exceptions, and only one gets out', 'Dos excepciones, sale una'),
        [
          M('The block throws torn. The shelf is still open.', 'El bloque tira torn. El estante sigue abierto.', { after: 4, mark: ['@2', '#a'] }),
          M('Closing it goes wrong too: close() throws stuck. There are two exceptions now, and only one can leave.', 'Cerrarlo también sale mal: close() tira stuck. Ahora hay dos excepciones, y puede salir una sola.', { after: 14, mark: ['#torn', '#stuck', '#a'] }),
          M('The first one leaves: it is the one that says what went wrong. The other one is not lost: it is attached to the first, as a suppressed exception.', 'Sale la primera: es la que dice qué salió mal. La otra no se pierde. Queda colgada de la primera, como suprimida.', { after: 5, mark: ['e', 'e->', '@3', '#stuck'] }),
          M('getSuppressed() returns an array with the ones it carries. It prints torn 1.', 'getSuppressed() da un arreglo con las que lleva. Imprime torn 1.', { after: [6, 2], mark: ['out'] }),
        ],
        B('If both the block and close() throw, the exception from the block is the one that gets out, and the ones from close() travel with it as suppressed. If only close() throws, that is the one that gets out.', 'Si tiran el bloque y close(), sale la excepción del bloque y las de close() quedan suprimidas en ella. Si tira solo close(), sale esa.'),
      ),
    ],
    B('In the first scene, put null in b, and use two shelves from before. In the third one, make only close() fail, and then close by hand. Before each one, say in what order things are closed and which exception gets out.', 'En la primera escena, poné null en b, y usá dos estantes de antes. En la tercera, hacé que falle solo close(), y después cerrá a mano. Antes de cada una, decí en qué orden se cierran las cosas y qué excepción sale.'),
    [
      Q(
        B('A try with resources also has a catch and a finally. Its block throws an exception that the catch accepts. What runs first?', 'Un try con recursos tiene también un catch y un finally. Su bloque tira una excepción que el catch acepta. ¿Qué corre primero?'),
        [B('The close() of the resources', 'El close() de los recursos'), B('The catch, with the resources open', 'El catch, con los recursos abiertos'), B('The finally, which closes them', 'El finally, que los cierra')],
        0,
        B('The resources are closed as soon as the block ends. Then the catch, and last of all the finally.', 'Los recursos se cierran apenas termina el bloque. Después el catch, y al final el finally.'),
        [null, B('When the catch runs they are already closed, and their variables are out of scope.', 'Cuando corre el catch ya están cerrados, y sus variables no se ven.'), B('The finally is the last thing to run, and it does not close them: they were closed long before.', 'El finally es lo último que corre, y no los cierra: se cerraron mucho antes.')],
      ),
      Q(
        ASK,
        [prints('catch'), prints('close close catch'), prints('close catch'), prints('body close catch')],
        2,
        B('new Door(null) throws, so b never gets to exist and the block does not run. a was already open: it is closed, and then the catch runs.', 'new Door(null) tira, así que b no llega a existir y el bloque no corre. a ya estaba abierta: se cierra, y después corre el catch.'),
        [B('a had been opened. What was opened is closed, even if the next resource fails.', 'a ya se había abierto. Lo que se abrió se cierra, aunque falle el recurso que sigue.'), B('b was never created, so there is nothing there to close.', 'b no se creó nunca: ahí no hay nada que cerrar.'), null, B('The block only runs once every resource is open.', 'El bloque corre recién cuando todos los recursos están abiertos.')],
        'control/31/c1',
      ),
      Q(
        ASK,
        [R('It prints open, close and bye', 'Imprime open, close y bye', { kind: 'prints', out: 'open\nclose\nbye\n' }), R('It prints open, bye and close', 'Imprime open, bye y close', { kind: 'prints', out: 'open\nbye\nclose\n' }), R('It prints open and bye', 'Imprime open y bye', { kind: 'prints', out: 'open\nbye\n' }), noCompile],
        3,
        B('close() declares Exception, a checked one, and the try calls it. Nobody catches it, and main does not declare it.', 'close() declara Exception, una verificada, y el try lo llama. Nadie la captura, y main no la declara.'),
        [B('That would be its output if close() did not have throws Exception, or if main did.', 'Esa sería su salida si close() no tuviera throws Exception, o si lo tuviera main.'), B('Closing goes before the finally. But nothing gets to run here.', 'El cierre va antes que el finally. Pero acá nada llega a correr.'), B('close() is always called, even though nobody writes it.', 'close() se llama siempre, aunque no lo escriba nadie.'), null],
        'control/31/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('In reverse, and before the catch', 'Al revés, y antes del catch'),
        B('Three resources, one of them null, a block that throws, a catch and a finally. Number the lines of the output before running it.', 'Tres recursos, uno de ellos null, un bloque que tira, un catch y un finally. Numerá las líneas de la salida antes de correrlo.'),
        'cat lessons/31/Reverse.java\njava lessons/31/Reverse.java',
        B('open novels, open maps, the block, close maps, close novels, the catch and finally. Nobody tried to close the null one.', 'open novels, open maps, el bloque, close maps, close novels, el catch y finally. El que era null no lo intentó cerrar nadie.'),
      ),
      S(
        B('Two attached to one', 'Dos que cuelgan de una'),
        B('The block throws, and so do both calls to close(). In the second try only the calls to close() fail. For each one, say which exception gets out and which ones it carries.', 'El bloque tira, y los dos close() también. En el segundo try fallan solo los close(). Para cada uno, decí qué excepción sale y cuáles lleva.'),
        'cat lessons/31/Carried.java\njava lessons/31/Carried.java',
        B('torn page carries maps is stuck and novels is stuck, in the order in which they were closed. In the second one maps is stuck gets out, and the trace shows the other one as Suppressed.', 'torn page lleva maps is stuck y novels is stuck, en el orden en que se cerraron. En el segundo sale maps is stuck, y la traza muestra la otra como Suppressed.'),
        V('When the catch gets the exception, the panel has the three: torn page is the one that gets out, and the ones of the two close() are inside it, as suppressed, maps first and novels after, the reverse of how they were opened.', 'Cuando el catch recibe la excepción, el panel tiene las tres: torn page es la que sale, y las de los dos close() van adentro de ella, como suprimidas, primero maps y después novels, al revés de como se abrieron.', '31/Carried.java', { after: 5, mark: ['#torn page', '#maps is stuck', '#novels is stuck'] }, { 'main.e': 'IllegalStateException', out: '' }),
      ),
      S(
        B('One that never opens', 'Uno que no llega a abrirse'),
        B('The second shelf fails in its constructor. Is the first one left open?', 'El segundo estante falla en su constructor. ¿El primero queda abierto?'),
        'cat lessons/31/HalfOpen.java\njava lessons/31/HalfOpen.java',
        B('open novels, close novels and the catch. The block did not run.', 'open novels, close novels y el catch. El bloque no corrió.'),
      ),
      S(
        B('A resource from before', 'Un recurso de antes'),
        B('page is created outside, and the try only names it. After the try the variable is still there. And the reader?', 'page se crea afuera, y el try solo la nombra. Después del try la variable sigue ahí. ¿Y el lector?'),
        'cat lessons/31/Before.java\njava lessons/31/Before.java',
        B('D, and then IOException: Stream closed. The arrow is there; what it points at no longer works.', 'D, y después IOException: Stream closed. La flecha está; aquello a lo que apunta ya no sirve.'),
      ),
      S(
        B('Four things you cannot do', 'Cuatro usos que no se permiten'),
        B('Changing a resource, using it in the finally, opening a String, and naming a variable that had two values. Match each one with its error.', 'Cambiar un recurso, usarlo en el finally, abrir un String, y nombrar una variable que tuvo dos valores. Uní cada uno con su error.'),
        'cat lessons/31/NotAllowed.java lessons/31/NotFinal.java\njavac -d /tmp/out lessons/31/NotAllowed.java\njavac -d /tmp/out lessons/31/NotFinal.java',
        B('3 errors: may not be assigned, cannot find symbol and not applicable to variable type. In NotFinal, novels is neither final nor effectively final. A field can also be named between the parentheses, but only if it is declared final.', '3 errores: may not be assigned, cannot find symbol y not applicable to variable type. En NotFinal, novels no es final ni efectivamente final. También se puede nombrar un campo entre los paréntesis, pero solo si está declarado final.'),
      ),
      S(
        B('A close() you have to answer for', 'Un close() que pide respuesta'),
        B('Quiet and Loud do the same thing: nothing. Only one of them makes the code that uses it catch something. Look at their close().', 'Quiet y Loud hacen lo mismo: nada. Solo uno obliga a quien lo usa a capturar algo. Mirá sus close().'),
        'cat lessons/31/MustAnswer.java\njavac -d /tmp/out lessons/31/MustAnswer.java',
        B('1 error, for Loud: exception thrown from implicit call to close(). AutoCloseable declares throws Exception, and a class can declare less, or nothing.', '1 error, por Loud: exception thrown from implicit call to close(). AutoCloseable declara throws Exception, y una clase puede declarar menos, o nada.'),
      ),
      check(31, 7),
      LEAVE,
    ],
    'jls-twr',
  );

  // 32 Leaving a record
  add(
    'logging',
    'two-gates',
    [
      F(
        B('A threshold', 'Un umbral'),
        [
          M('log is the logger called lib. Its gate is open from WARNING up. Behind it there is a handler, Screen, open from INFO up.', 'log es el logger que se llama lib. Su puerta está abierta de WARNING para arriba. Detrás hay un manejador, Screen, abierto de INFO para arriba.', { after: 7, mark: ['log', '#logger', '#handler'] }),
          M('lent has the level INFO, which is below WARNING. It stops at the first gate, and the handler never hears about it.', 'lent tiene el nivel INFO, que está debajo de WARNING. Se queda en la primera puerta, y el manejador ni se entera.', { after: 8, mark: ['#logger', '#message', '#result'] }),
          M('late is WARNING. It passes the logger, passes the handler, and it is the handler that writes it.', 'late es WARNING. Pasa el logger, pasa el manejador, y el que lo escribe es el manejador.', { after: 15, mark: ['#logger', '#handler', 'out'] }),
        ],
        B('A level is a threshold: it lets through its own messages and those above it. From the top down: SEVERE, WARNING, INFO, CONFIG, FINE, FINER, FINEST.', 'Un nivel es un umbral: deja pasar el suyo y los que están arriba. De arriba hacia abajo: SEVERE, WARNING, INFO, CONFIG, FINE, FINER, FINEST.'),
      ),
      F(
        B('Two gates, not one', 'Dos puertas, no una'),
        [
          M('Someone wants to see more detail, and lowers the level of the logger to FINE.', 'Alguien quiere ver más detalle, y baja el nivel del logger a FINE.', { after: 8, mark: ['#logger'] }),
          M('The message passes the logger and gets to the handler. But the handler has a level of its own, and a ConsoleHandler starts at INFO.', 'El mensaje pasa el logger y le llega al manejador. Pero el manejador tiene un nivel propio, y un ConsoleHandler arranca en INFO.', { after: 14, mark: ['this', 'r', '#handler'] }),
          M('With the configuration the JDK ships, the root logger has a handler too, which writes to the terminal, and it is also at INFO. Nothing comes out anywhere.', 'Con la configuración que trae el JDK, el logger raíz también tiene un manejador, que escribe en la terminal, y también está en INFO. No sale nada por ningún lado.', { after: 16, mark: ['#handler2', '#result', 'out'] }),
        ],
        B('A message comes out if it passes the level of its logger and that of a handler. To see FINE, both have to be lowered.', 'Un mensaje sale si pasa el nivel de su logger y el de un manejador. Para ver FINE hay que bajar los dos.'),
      ),
      F(
        B('What a child gets from its parent', 'Lo que un hijo toma de su padre'),
        [
          M('The names make a family: because of the dot, lib.web is a child of lib.', 'Los nombres arman una familia: por el punto, lib.web es hijo de lib.', { after: 5, mark: ['lib', 'web'] }),
          M('lib is set to WARNING, and web has no level of its own. So the one that counts for web is its parent\'s: WARNING.', 'lib recibe el nivel WARNING, y a web nadie le dio ninguno. Entonces para web cuenta el de su padre: WARNING.', { after: 8, mark: ['#logger', 'web'] }),
          M('lent is INFO, and it stops at the gate of web.', 'lent es INFO, y se queda en la puerta de web.', { after: 9, mark: ['#logger', '#result'] }),
          M('late passes. web has no handlers, and the message goes to those of its parent.', 'late pasa. web no tiene manejadores, y el mensaje va a los de su padre.', { after: 15, mark: ['#handler', 'out'] }),
        ],
        B('A logger with no level uses that of the nearest parent that has one. Its messages go to its own handlers and to those of its parents, up to the root, unless you call setUseParentHandlers(false).', 'Un logger sin nivel usa el del padre más cercano que tenga uno. Sus mensajes van a sus manejadores y a los de sus padres, hasta la raíz, salvo que haya setUseParentHandlers(false).'),
      ),
    ],
    B('In the first scene, take the level away from the logger. In the second one, open one gate and then the other. In the third one, give web a level, and then a handler. Before each one, say how many times the message comes out.', 'En la primera escena, sacale el nivel al logger. En la segunda, abrí una puerta y después la otra. En la tercera, dale a web un nivel, y después un manejador. Antes de cada una, decí cuántas veces sale el mensaje.'),
    [
      Q(
        B('log is at WARNING. What does log.info(report()) do with the method report()?', 'log está en WARNING. ¿Qué hace log.info(report()) con el método report()?'),
        [B('It does not call it: the message is below the level', 'No lo llama: el mensaje está debajo del nivel'), B('It calls it, and nobody uses the text', 'Lo llama, y el texto no lo usa nadie'), B('It calls it only if some handler is at INFO', 'Lo llama solo si algún manejador está en INFO')],
        1,
        B('The arguments of a call are evaluated before the call. The level is looked at inside info, when the text already exists. With log.info(() -> report()) it would not be built.', 'Los argumentos de una llamada se evalúan antes de la llamada. El nivel se mira adentro de info, cuando el texto ya existe. Con log.info(() -> report()) no se armaría.'),
        [B('That is what happens with a lambda in its place: it is called only if the message is going to be logged.', 'Eso pasa con una lambda en su lugar: se la llama solo si el mensaje se va a registrar.'), null, B('The handlers are not asked until the message has passed the logger, and this one does not.', 'A los manejadores no se les pregunta hasta que el mensaje pasa el logger, y este no pasa.')],
      ),
      Q(
        ASK,
        [prints('SEVERE false'), prints('INFO true'), prints('null true'), prints('null false')],
        3,
        B('getLevel returns the level set on this logger, and nobody set one. isLoggable does use the one inherited from shop, SEVERE, and WARNING is below it.', 'getLevel da el nivel que le dieron a este logger, y no le dieron ninguno. isLoggable sí usa el que toma de shop, SEVERE, y WARNING está debajo.'),
        [B('SEVERE is the one that counts, but it is not its own: getLevel returns null.', 'Usa SEVERE, pero no es suyo: getLevel da null.'), B('INFO is the level of the root logger, and shop is nearer.', 'INFO es el del logger raíz, y shop está más cerca.'), B('It would be true with the INFO of the root, but its parent shop is at SEVERE.', 'Sería true con el INFO de la raíz, pero su padre shop está en SEVERE.'), null],
        'control/32/c1',
      ),
      Q(
        ASK,
        [R('It prints a, b and c', 'Imprime a, b y c', { kind: 'prints', out: 'a\nb\nc\n' }), R('It prints b and c', 'Imprime b y c', { kind: 'prints', out: 'b\nc\n' }), R('It prints only c', 'Imprime solo c', { kind: 'prints', out: 'c\n' }), R('It prints nothing', 'No imprime nada', { kind: 'prints', out: '' })],
        2,
        B('The logger lets b and c through. The handler is a ConsoleHandler, which starts at INFO: CONFIG is below, and only c gets through both.', 'El logger deja pasar b y c. El manejador es un ConsoleHandler, que arranca en INFO: CONFIG está debajo, y solo c pasa por las dos puertas.'),
        [B('FINE is below CONFIG: a does not even pass the logger.', 'FINE está debajo de CONFIG: a no pasa ni el logger.'), B('That would need the handler to be at CONFIG too.', 'Sería así si el manejador también estuviera en CONFIG.'), null, B('WARNING is above the two levels.', 'WARNING está por encima de los dos niveles.')],
        'control/32/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Without setting anything', 'Sin configurar nada'),
        B('Three messages and no configuration. Run it as it is, and then without the error output of the terminal, where the messages go.', 'Tres mensajes y ninguna configuración. Correlo como está, y después sin la salida de error de la terminal, que es adonde van los mensajes.'),
        'cat lessons/32/Default.java\njava lessons/32/Default.java\njava lessons/32/Default.java 2> /dev/null',
        B('SEVERE: fire and INFO: lent, each one under a line with the date and the time of your run. 21 days is not there. The second time only the two println are left: own level: null, and INFO true, FINE false.', 'SEVERE: fire e INFO: lent, cada uno debajo de una línea con la fecha y la hora de tu corrida. 21 days no está. La segunda vez quedan solo los dos println: own level: null, e INFO true, FINE false.'),
      ),
      S(
        B('The ladder of levels', 'La escalera de niveles'),
        B('The program sets each level in turn, and counts how many of the seven get through. Predict the numbers.', 'El programa pone cada nivel por turno, y cuenta cuántos de los siete pasan. Predecí los números.'),
        'cat lessons/32/Ladder.java\njava lessons/32/Ladder.java',
        B('From SEVERE, which lets through 1, to FINEST, which lets through 7. Each level has a number, and they are compared by it. With OFF, not even SEVERE.', 'Desde SEVERE, que deja pasar 1, hasta FINEST, que deja pasar 7. Cada nivel tiene un número, y se comparan por él. Con OFF, ni SEVERE.'),
      ),
      S(
        B('The gate you forget', 'La puerta que uno se olvida'),
        B('The logger is at ALL, and even so one of the config messages is not printed. The format of the messages is set in a property, so that they have no date.', 'El logger está en ALL, y aun así uno de los config no se imprime. El formato de los mensajes se fija en una propiedad, para que no tengan fecha.'),
        'cat lessons/32/Plain.java\njava lessons/32/Plain.java',
        B('Only CONFIG: after. before came while the handler was still at INFO, and never is FINE.', 'Solo CONFIG: after. before llegó cuando el manejador todavía estaba en INFO, y never es FINE.'),
        V('Each message goes through two gates. "before" passes the one of the logger, which lets everything in, and stops at the one of the handler, still at INFO. In line 17 the second one is already at CONFIG, and "after" goes through both.', 'Cada mensaje pasa por dos puertas. "before" pasa la del logger, que deja entrar todo, y se frena en la del manejador, que sigue en INFO. En la línea 17 la segunda ya está en CONFIG, y "after" pasa por las dos.', '32/Plain.java', { after: 15, mark: ['#logger', '#handler', '#result'] }, { out: '' }),
      ),
      S(
        B('A family of loggers', 'Una familia de loggers'),
        B('library.loans says five things, and changes on the way. For each number, say whether it comes out, and through which handlers.', 'library.loans dice cinco cosas, y cambia en el camino. Para cada número, decí si sale, y por qué manejadores.'),
        'cat lessons/32/Family.java\njava lessons/32/Family.java',
        B('one stops at the WARNING of its parent. three comes out although library is at WARNING, because loans already had its own level. four comes out twice, and five only through loans. getLogger gives the same logger for the same name, as long as the program keeps an arrow to it.', 'one se queda en el WARNING de su padre. three sale aunque library esté en WARNING, porque loans ya tenía un nivel propio. four sale dos veces, y five solo por loans. getLogger da el mismo logger para el mismo nombre, siempre que el programa guarde una flecha hacia él.'),
      ),
      S(
        B('What a message that is not logged costs', 'Lo que cuesta un mensaje que no se registra'),
        B('Neither of the two info messages gets through. Say how many times report runs.', 'Ninguno de los dos info pasa. Decí cuántas veces corre report.'),
        'cat lessons/32/Cost.java\njava lessons/32/Cost.java',
        B('built 1 both times. The first call builds its text for nothing; the second one hands over a lambda, and nobody calls it.', 'built 1 las dos veces. La primera llamada arma su texto para nada; la segunda entrega una lambda, y no la llama nadie.'),
      ),
      check(32, 5),
      LEAVE,
    ],
    'api-logger',
  );

  // 33 A lambda is an object
  add(
    'lambdas',
    'lambda-object',
    [
      F(
        B('An object with a body that waits', 'Un objeto con un cuerpo que espera'),
        [
          M('Lines 3 and 4 print nothing. They create an object that implements Runnable, and the body of the lambda is the code of its run().', 'Las líneas 3 y 4 no imprimen nada. Crean un objeto que implementa Runnable, y el cuerpo de la lambda es el código de su run().', { after: 3, mark: ['task', 'task->'] }),
          M('ready is printed first, although it is written further down.', 'ready se imprime primero, aunque esté escrito más abajo.', { after: 5, mark: ['out'] }),
          M('Now somebody calls run(). A frame opens for the body, and only then does line 4 run.', 'Ahora alguien llama a run(). Se abre un marco para el cuerpo, y recién ahí corre la línea 4.', { calling: 6, mark: ['stack', 'task->'] }),
          M('Each call runs it again. One object, two calls, and lent twice.', 'Cada llamada lo vuelve a correr. Un objeto, dos llamadas, y lent dos veces.', { after: [4, 2], mark: ['out'] }),
        ],
        B('Evaluating a lambda produces an object of a class that implements its functional interface. The body does not run at that point: it runs each time somebody calls the method of the interface.', 'Evaluar una lambda da un objeto de una clase que implementa su interfaz funcional. El cuerpo no corre ahí: corre cada vez que alguien llama al método de la interfaz.'),
      ),
      F(
        B('Copies of what was in the boxes', 'Copias de lo que había en las cajas'),
        [
          M('The body uses two variables of main, days and book. The object keeps a copy of what was in each box: the 21, and the arrow.', 'El cuerpo usa dos variables de main, days y book. El objeto guarda una copia de lo que había en cada caja: el 21, y la flecha.', { after: 5, mark: ['task.days', 'task.book'] }),
          M('Then the book changes: it has 400 pages. The copied arrow points at that same book.', 'Después el libro cambia: tiene 400 páginas. La flecha copiada apunta a ese mismo libro.', { after: 8, mark: ['book.pages', 'task.book'] }),
          M('When the body runs, its frame receives the copies. It does not look at the variables of main.', 'Cuando corre el cuerpo, su marco recibe las copias. No mira las variables de main.', { calling: 9, mark: ['days', 'book', 'stack'] }),
          M('It prints 21 400: the value it had copied, and the book as it is now.', 'Imprime 21 400: el valor que había copiado, y el libro como está ahora.', { after: 6, mark: ['out'] }),
        ],
        B('A lambda captures values, not variables. That is why the local variables it uses have to be final or effectively final. A field is not captured: it is read when the body runs.', 'Una lambda captura valores, no variables. Por eso las variables locales que usa tienen que ser final o efectivamente final. Un campo no se captura: se lee cuando corre el cuerpo.'),
      ),
      F(
        B('It takes its shape from the interface', 'Toma su forma de la interfaz'),
        [
          M('Rule is a functional interface: it has one abstract method, ok. A Book goes in, and a boolean comes out.', 'Rule es una interfaz funcional: tiene un solo método abstracto, ok. Entra un Book, y sale un boolean.', { after: 3, mark: ['#target'] }),
          M('The lambda has that same shape: one parameter, and a body that yields a boolean. Nobody wrote the type of b: it comes from ok.', 'La lambda tiene esa misma forma: un parámetro, y un cuerpo que da un boolean. El tipo de b no lo escribió nadie: viene de ok.', { after: 3, mark: ['#lambda', '#in', '#out'] }),
          M('Line 5 calls ok, and the body runs with b pointing at that book.', 'La línea 5 llama a ok, y el cuerpo corre con b apuntando a ese libro.', { calling: 5, mark: ['b', 'book', 'rule->'] }),
          M('310 is greater than 300: true.', '310 es mayor que 300: true.', { after: 5, mark: ['out'] }),
        ],
        B('What goes in has to fit, and so do what comes out and what is thrown. The interface supplies the types; a lambda on its own has none.', 'Tiene que encajar lo que entra, lo que sale y lo que se tira. Los tipos los pone la interfaz; una lambda, sola, no tiene ninguno.'),
      ),
    ],
    B('In the first scene, do not call the lambda. In the second one, change days, and then make it a field. In the third one, try the shapes that do not fit. Before each one, say whether it compiles and what it prints.', 'En la primera escena, no llames a la lambda. En la segunda, cambiá days, y después hacelo un campo. En la tercera, probá las formas que no encajan. Antes de cada una, decí si compila y qué imprime.'),
    [
      Q(
        B('The body of a lambda uses the local variable days. What does its object keep?', 'El cuerpo de una lambda usa la variable local days. ¿Qué guarda su objeto?'),
        [B('An arrow to the frame where days lives', 'Una flecha hacia el marco donde vive days'), B('The name days, to look for it when the body runs', 'El nombre days, para buscarlo cuando corra el cuerpo'), B('Nothing: the body cannot use local variables', 'Nada: el cuerpo no puede usar variables locales'), B('A copy of the value that days had', 'Una copia del valor que tenía days')],
        3,
        B('It copies what is in the box when the lambda is evaluated. The frame of days may be gone by the time the body runs, and it makes no difference.', 'Copia lo que hay en la caja cuando se evalúa la lambda. Para cuando corra el cuerpo, el marco de days puede no existir, y da lo mismo.'),
        [B('No arrow points at a frame: arrows go to objects of the heap. And the frame may be gone before the body runs.', 'Ninguna flecha apunta a un marco: van a objetos del montón. Y el marco se puede ir antes de que corra el cuerpo.'), B('If it looked for it later, it would see its changes. That is why days is not allowed to change.', 'Si la buscara después, vería sus cambios. Por eso no se deja que days cambie.'), B('It can use them if they are final or effectively final.', 'Las puede usar si son final o efectivamente final.'), null],
      ),
      Q(
        ASK,
        [prints('cab'), prints('abc'), prints('cbb'), noCompile],
        0,
        B('The loop only creates two objects, each one with a copy of its s. Then c is printed, and after that somebody calls them, in order.', 'El bucle solo crea dos objetos, cada uno con una copia de su s. Después se imprime c, y recién entonces alguien los llama, en orden.'),
        [null, B('Creating a lambda does not run its body. The first thing that is printed is c.', 'Crear una lambda no corre su cuerpo. Lo primero que se imprime es c.'), B('Each turn has an s of its own, and each lambda copied a different one.', 'Cada vuelta tiene su propia s, y cada lambda copió una distinta.'), B('s is declared inside the loop and never changes. It would not compile with i, which does change.', 's se declara adentro del bucle y no cambia nunca. No compilaría con i, que sí cambia.')],
        'control/33/c1',
      ),
      Q(
        ASK,
        [prints('true'), prints('false'), noCompile],
        2,
        B('The parameter of a lambda lives among the variables of its method, and there is already an s there. variable s is already defined.', 'El parámetro de una lambda convive con las variables de su método, y ahí ya hay una s. variable s is already defined.'),
        [B('That would be the output if the parameter had another name.', 'Sería así si el parámetro tuviera otro nombre.'), B('The s of main plays no part in ok(""). But this does not compile.', 'La s de main no tiene nada que ver con ok(""). Pero esto no compila.'), null],
        'control/33/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Eight ways to write one', 'Ocho formas de escribirla'),
        B('With and without parentheses, with types, with var, with braces. Compare each lambda with the interface on its left.', 'Con y sin paréntesis, con tipos, con var, con llaves. Compará cada lambda con la interfaz de su izquierda.'),
        'cat lessons/33/Forms.java\njava lessons/33/Forms.java',
        B('Dune true false true and false true 21. Only a single parameter with no type can go without parentheses. With braces, the return has to be written.', 'Dune true false true y false true 21. Solo un parámetro único y sin tipo puede ir sin paréntesis. Con llaves, el return hay que escribirlo.'),
      ),
      S(
        B('Lambdas that do not fit', 'Lambdas que no encajan'),
        B('Five lines, five different reasons. Say which one it is before compiling.', 'Cinco líneas, cinco motivos distintos. Decí cuál es antes de compilar.'),
        'cat lessons/33/BadForms.java\njavac -d /tmp/out lessons/33/BadForms.java',
        B('5 errors: var gives no type, Object is not a functional interface, text already exists, one parameter is missing, and a String is not an Integer. If a lambda fits two overloads that differ only in the interface, and only one of the two interfaces returns something, the compiler picks that one, as long as the lambda has no parameters or has their types written; without the types, the call is ambiguous.', '5 errores: var no da un tipo, Object no es una interfaz funcional, text ya existe, falta un parámetro, y un String no es un Integer. Si una lambda entra en dos sobrecargas que difieren solo en la interfaz, y solo una de las dos interfaces devuelve algo, el compilador elige esa, siempre que la lambda no tenga parámetros o los tenga con su tipo escrito; sin los tipos, la llamada es ambigua.'),
      ),
      S(
        B('Lambdas that are not even well formed', 'Lambdas que ni están bien escritas'),
        B('Either every parameter has a type or none does, and var does not mix with the rest. Two parameters always need parentheses. And a block needs a statement.', 'Los tipos de los parámetros van en todos o en ninguno, y sin mezclar var. Dos parámetros necesitan siempre paréntesis. Y un bloque necesita una sentencia.'),
        'cat lessons/33/Mixed.java\njavac -d /tmp/out lessons/33/Mixed.java',
        B('invalid lambda parameter declaration, twice, with the reason in parentheses. The other two lines get the message not a statement: without parentheses, x, y is not read as the parameters of a lambda, and 21 on its own is not a statement.', 'invalid lambda parameter declaration, dos veces, con el motivo entre paréntesis. Las otras dos líneas reciben not a statement: sin paréntesis, x, y no se lee como los parámetros de una lambda, y 21 solo no es una sentencia.'),
      ),
      S(
        B('What each one keeps', 'Lo que guarda cada una'),
        B('A list of tasks that nobody runs until the end. For name, count and limit, say whether the lambda sees the value from before or the last one.', 'Una lista de tareas que nadie corre hasta el final. Para name, count y limit, decí si la lambda ve el valor de antes o el último.'),
        'cat lessons/33/Keeps.java\njava lessons/33/Keeps.java',
        B('nothing has run yet, Emma, Bruno and 1 14. Each name was copied. With count, what was copied is the arrow to the array, whose box did change. And limit is a field: the last value.', 'nothing has run yet, Emma, Bruno y 1 14. Cada name se copió. De count se copió la flecha al arreglo, cuya caja sí cambió. Y limit es un campo: el último valor.'),
        V('Look at the object of the third task: it has a box count, and its arrow goes to the same array as the count of main. The first two had name instead, each one with its own text. limit is in none of them: it is a field, and the lambda reads it when it runs.', 'Mirá el objeto de la tercera tarea: tiene una caja count, y su flecha va al mismo arreglo que el count de main. Las dos primeras tenían name, cada una con su texto. limit no está en ninguna: es un campo, y la lambda lo lee cuando corre.', '33/Keeps.java', { calling: [15, 3], mark: ['task->', 'count'] }, { 'main.task.count == main.count': 'true', 'Keeps.limit': '14' }),
      ),
      S(
        B('Variables that change', 'Variables que cambian'),
        B('Four lambdas want a variable that has more than one value. Look for the line that changes each one: it can be before, after or inside.', 'Cuatro lambdas quieren una variable que tiene más de un valor. Buscá la línea que cambia cada una: puede estar antes, después o adentro.'),
        'cat lessons/33/Changes.java\njavac -d /tmp/out lessons/33/Changes.java',
        B('The same message four times: must be final or effectively final. The i of a for changes in every turn; the variable of a for-each does not.', 'El mismo mensaje cuatro veces: must be final or effectively final. La i de un for cambia en cada vuelta; la variable de un for-each no.'),
      ),
      S(
        B('A checked exception inside', 'Una verificada adentro'),
        B('Three lambdas call the same method, which throws IOException. Two of them compile. What does the interface of each one declare?', 'Tres lambdas llaman al mismo método, que tira IOException. Dos compilan. ¿Qué declara la interfaz de cada una?'),
        'cat lessons/33/Throws.java\njavac -d /tmp/out lessons/33/Throws.java',
        B('1 error, in line 15: unreported exception. The call() of Callable declares throws Exception; the get() of Supplier declares nothing, so the body has to take care of it. The throws clause of main does not help: the body belongs to the lambda, not to main.', '1 error, en la línea 15: unreported exception. El call() de Callable declara throws Exception; el get() de Supplier no declara nada, así que se tiene que ocupar el cuerpo. El throws de main no sirve: el cuerpo no lo corre main.'),
      ),
      S(
        B('Who is this', 'Quién es this'),
        B('The same code, this.name, in a lambda and in an anonymous class. Predict the two lines.', 'El mismo código, this.name, en una lambda y en una clase anónima. Predecí las dos líneas.'),
        'cat lessons/33/Me.java\njava lessons/33/Me.java',
        B('outer and inner. In a lambda, this is the object of the method where it is written. In an anonymous class it is the new object.', 'outer e inner. En una lambda, this es el objeto del método donde está escrita. En una clase anónima es el objeto nuevo.'),
      ),
      check(33, 7),
      LEAVE,
    ],
    'jls-lambdas',
  );

  // 34 The shapes of a function
  add(
    'functional-interfaces',
    'function-shapes',
    [
      F(
        B('Four families', 'Cuatro familias'),
        [
          M('Four functions, and none has run. Look at the pieces: what goes in on the left, the method that is called, and what comes out on the right.', 'Cuatro funciones, y ninguna corrió. Mirá las piezas: a la izquierda lo que entra, después el método que se llama, y a la derecha lo que sale.', { after: 10, mark: ['#make', '#big', '#days', '#show'] }),
          M('Supplier: nothing goes in, and something comes out. get() returns a Book.', 'Supplier: no entra nada, y sale algo. get() da un Book.', { after: 12, mark: ['#make', 'book'] }),
          M('Predicate: something goes in, and a yes or a no comes out. test(book) returns true.', 'Predicate: entra algo, y sale un sí o un no. test(book) da true.', { after: 7, mark: ['#big'] }),
          M('Function: something goes in, and something else comes out. apply(book) takes a Book and returns an Integer.', 'Function: entra algo, y sale otra cosa. apply(book) recibe un Book y da un Integer.', { after: 9, mark: ['#days'] }),
          M('Consumer: something goes in, and nothing comes out. accept(31) prints it, and that is all.', 'Consumer: entra algo, y no sale nada. accept(31) lo imprime, y eso es todo.', { after: 11, mark: ['#show', 'out'] }),
        ],
        B('Supplier, get. Consumer, accept. Predicate, test. Function, apply. With Bi there are two parameters. An operator is a function whose types are all the same: UnaryOperator and BinaryOperator.', 'Supplier, get. Consumer, accept. Predicate, test. Function, apply. Con Bi son dos parámetros. Un operador es una Function cuyos tipos son todos el mismo: UnaryOperator y BinaryOperator.'),
      ),
      F(
        B('Two made into one', 'Dos hechas una'),
        [
          M('andThen does not call anything. It returns another function, which keeps an arrow to each of the two.', 'andThen no llama a nada. Da otra función, y esa guarda una flecha a cada una de las dos.', { after: 10, mark: ['both', 'both->', '#text'] }),
          M('Somebody calls both with 14. twice goes first, and gives 28.', 'Alguien llama a both con 14. Primero va twice, y da 28.', { after: 6, mark: ['#in', '#twice', '#middle'] }),
          M('What comes out of one goes into the other: add receives the 28 and gives 35.', 'Lo que sale de una entra en la otra: add recibe el 28 y da 35.', { after: 8, mark: ['#middle', '#add', '#out'] }),
          M('It prints 35.', 'Imprime 35.', { after: 11, mark: ['out'] }),
        ],
        B('a.andThen(b): first a, then b. a.compose(b): first b, then a. What the first one returns has to fit what the second one takes.', 'a.andThen(b): primero a, después b. a.compose(b): primero b, después a. Lo que da la primera tiene que encajar en lo que recibe la segunda.'),
      ),
      F(
        B('A method that is already written', 'Un método que ya está escrito'),
        [
          M('Book::pages is another way of writing b -> b.pages(). It has no parentheses, because nothing is called here.', 'Book::pages es otra forma de escribir b -> b.pages(). No lleva paréntesis, porque acá no se llama a nada.', { after: 6, mark: ['f', 'f->', '#lambda'] }),
          M('On the left there is a class, not an object, and pages is not static. So the object is what goes in.', 'A la izquierda hay una clase, no un objeto, y pages no es static. Entonces el objeto es lo que entra.', { after: 6, mark: ['#in', '#target'] }),
          M('apply(dune) calls pages() on dune.', 'apply(dune) llama a pages() sobre dune.', { calling: 8, mark: ['this', 'dune'] }),
          M('It prints 310.', 'Imprime 310.', { after: 8, mark: ['out'] }),
        ],
        B('There are four: Class::staticMethod, object::method, Class::method, where the object is the first parameter, and Class::new. What fits is decided by the interface, as with a lambda.', 'Son cuatro: Clase::métodoStatic, objeto::método, Clase::método, donde el objeto es el primer parámetro, y Clase::new. Lo que encaja lo decide la interfaz, como con una lambda.'),
      ),
    ],
    B('In the second scene, change andThen to compose, and then try two pieces that do not fit. In the third one, go through the four references. Before each one, say what goes in and what comes out.', 'En la segunda escena, cambiá andThen por compose, y después probá dos piezas que no encajan. En la tercera, recorré las cuatro referencias. Antes de cada una, decí qué entra y qué sale.'),
    [
      Q(
        B('Which interface is meant for a function that takes a Book and returns an int, with no wrapper?', '¿Qué interfaz es para una función que recibe un Book y da un int, sin envoltorio?'),
        [B('Function<Book, int>', 'Function<Book, int>'), B('IntFunction<Book>', 'IntFunction<Book>'), B('ToIntFunction<Book>', 'ToIntFunction<Book>'), B('IntSupplier', 'IntSupplier')],
        2,
        B('To in the name is about what comes out: ToIntFunction returns an int. Without To, the Int is about what goes in.', 'El To del nombre habla de lo que sale: ToIntFunction da un int. Sin To, el Int habla de lo que entra.'),
        [B('A primitive cannot be a type argument: it does not compile. With Integer it would, and there would be a wrapper.', 'Una primitiva no puede ser un argumento de tipo: no compila. Con Integer sí, y habría un envoltorio.'), B('It is the other way round: it takes an int and returns a Book.', 'Es al revés: recibe un int y da un Book.'), null, B('It returns an int, but it takes nothing.', 'Da un int, pero no recibe nada.')],
      ),
      Q(
        ASK,
        [prints('30'), prints('21'), prints('20'), noCompile],
        1,
        B('In compose, what is inside the parentheses goes first: 2 * 10 is 20, and then add gives 21.', 'En compose va primero lo que está adentro del paréntesis: 2 * 10 es 20, y después add da 21.'),
        [B('That would be andThen: first 2 + 1, then 3 * 10.', 'Eso sería andThen: primero 2 + 1, después 3 * 10.'), null, B('That is what comes out of ten. add is still to run.', 'Eso es lo que sale de ten. Falta que corra add.'), B('The four types are Integer: the two pieces fit in both orders. And var is fine here, because compose does have a type.', 'Los cuatro tipos son Integer: las dos piezas encajan en los dos órdenes. Y var acá está bien, porque compose sí tiene un tipo.')],
        'control/34/c1',
      ),
      Q(
        ASK,
        [noCompile, prints('21'), prints('0'), R('It throws a ClassCastException', 'Tira una ClassCastException', { kind: 'throws', exception: 'java.lang.ClassCastException' })],
        0,
        B('Integer has a static toString(int) and a toString() with no parameters. Both fit a function from Integer to String, and the compiler does not choose: the reference is ambiguous.', 'Integer tiene un toString(int) static y un toString() sin parámetros. Los dos encajan en una función de Integer a String, y el compilador no elige: la referencia es ambigua.'),
        [null, B('That would be the output with a lambda, n -> n.toString(), which says which one it wants.', 'Sería así con una lambda, n -> n.toString(), que dice cuál quiere.'), B('No line uses a 0. And nothing gets to run.', 'Ninguna línea usa un 0. Y nada llega a correr.'), B('Nothing here is converted while running: the problem comes up while compiling.', 'Acá no se convierte nada al correr: el problema aparece al compilar.')],
        'control/34/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('One interface for each shape', 'Una interfaz para cada forma'),
        B('Seven functions. Cover the left side of each line, and say from the lambda which interface it could be.', 'Siete funciones. Tapá el lado izquierdo de cada línea, y decí por la lambda qué interfaz podría ser.'),
        'cat lessons/34/Families.java\njava lessons/34/Families.java',
        B('true DUNE and Book[title=Emma, pages=474]. loud could also be a Function<String, String>, and add a BiFunction with three Integer: with an operator you do not repeat the type.', 'true DUNE y Book[title=Emma, pages=474]. loud también podría ser una Function<String, String>, y add una BiFunction con tres Integer: un operador ahorra repetir el tipo.'),
      ),
      S(
        B('With primitives, without wrappers', 'Con primitivas, sin envoltorios'),
        B('The names say what goes in and what comes out. For each one, write its signature, and then look at the method that is called.', 'Los nombres dicen qué entra y qué sale. Para cada una, escribí su firma, y después mirá el método que se llama.'),
        'cat lessons/34/Primitives.java\njava lessons/34/Primitives.java',
        B('4 *** true and 21 10.5 3.0. The method changes its name when what comes out is a primitive: applyAsInt, applyAsDouble. In a predicate it is still test.', '4 *** true y 21 10.5 3.0. El método cambia de nombre cuando lo que sale es una primitiva: applyAsInt, applyAsDouble. En un predicado sigue siendo test.'),
      ),
      S(
        B('Pieces that do not fit', 'Piezas que no encajan'),
        B('Five lines that do not compile. In the last one the two types look the same. Why is it not allowed?', 'Cinco líneas que no compilan. En la última los dos tipos parecen lo mismo. ¿Por qué no se puede?'),
        'cat lessons/34/NoFit.java\njavac -d /tmp/out lessons/34/NoFit.java',
        B('5 errors. A primitive as an argument, one argument too many, a parameter where there is none, a boolean for an Integer, and a BiFunction that is not a BinaryOperator: it is the operator that extends BiFunction, not the other way round.', '5 errores. Una primitiva como argumento, un argumento de más, un parámetro donde no va ninguno, un boolean por un Integer, y una BiFunction que no es un BinaryOperator: el que extiende BiFunction es el operador, y no al revés.'),
      ),
      S(
        B('Order counts', 'El orden cuenta'),
        B('andThen and compose with the same two functions, and then predicates and consumers. Work out the five results by hand.', 'andThen y compose con las mismas dos funciones, y después predicados y consumidores. Calculá los cinco resultados a mano.'),
        'cat lessons/34/Order.java\njava lessons/34/Order.java',
        B('16 10, then true false, and Emma, 4. With 3: (3 + 1) squared is 16, and 3 squared plus 1 is 10. A Consumer has andThen and no compose: nothing comes out of it.', '16 10, después true false, y Emma, 4. Con 3: (3 + 1) al cuadrado es 16, y 3 al cuadrado más 1 es 10. Un Consumer tiene andThen y no tiene compose: de él no sale nada.'),
      ),
      S(
        B('The kinds of reference', 'Las clases de referencia'),
        B('Six references. For each one, write the lambda it replaces. Then look at title, which changes before anyone calls.', 'Seis referencias. Para cada una, escribí la lambda que reemplaza. Después mirá title, que cambia antes de que alguien llame.'),
        'cat lessons/34/Four.java\njava lessons/34/Four.java',
        B('21 4 7 and 3 ammE 3. bound kept the String that title had at the time, Dune: 4. unbound receives the String when it is called: Ulysses, 7. int[]::new receives the length.', '21 4 7 y 3 ammE 3. bound se quedó con el String que tenía title, Dune: 4. unbound recibe el String cuando la llaman: Ulysses, 7. int[]::new recibe el largo.'),
        V('After line 15, title already goes to "Ulysses", and the object of bound still has its own arrow to "Dune": title::length took it when it was made. unbound has no box at all, because it waits for the String of each call.', 'Después de la línea 15, title ya va a "Ulysses", y el objeto de bound conserva su propia flecha a "Dune": title::length se la llevó cuando se armó. unbound no tiene ninguna caja, porque espera el String de cada llamada.', '34/Four.java', { after: 15, mark: ['title', 'bound.title'] }, { 'main.title': '"Ulysses" in the pool', 'main.bound.title': '"Dune" in the pool' }),
      ),
      S(
        B('A reference with two owners', 'Una referencia con dos dueños'),
        B('Five functions that are almost the same. Two do not compile. Look for the reason in the methods of Integer and String.', 'Cinco funciones casi iguales. Dos no compilan. Buscá el motivo en los métodos de Integer y de String.'),
        'cat lessons/34/Ambiguous.java\njavac -d /tmp/out lessons/34/Ambiguous.java',
        B('In line 5, reference to toString is ambiguous. In line 9, there is no size in String. Written as lambdas, b and c say which of the two toString they want, and they compile.', 'En la línea 5, reference to toString is ambiguous. En la línea 9, no hay un size en String. Escritas como lambdas, b y c dicen cuál de los dos toString quieren, y compilan.'),
      ),
      check(34, 6),
      LEAVE,
    ],
    'api-function',
  );

  // 35 Lists
  add(
    'lists',
    'inner-array',
    [
      F(
        B('An array that grows', 'Un arreglo que crece'),
        [
          M('The list has no elements yet, but inside it there is already an array, with 3 spare boxes: size 0, capacity 3.', 'La lista todavía no tiene elementos, pero adentro ya hay un arreglo, con 3 cajas de sobra: tamaño 0, capacidad 3.', { after: 5, mark: ['days->', 'days.size'] }),
          M('Each add takes the next box. What a box holds is an arrow to an Integer; here you see the number the arrow leads to.', 'Cada add ocupa la caja que sigue. Lo que guarda una caja es una flecha a un Integer; acá se ve el número al que lleva la flecha.', { after: 7, mark: ['days[1]', 'days.size'] }),
          M('add(1, 7) puts the 7 in box 1. The 14 that was there moves one place to the right.', 'add(1, 7) pone el 7 en la caja 1. El 14 que estaba ahí se corre un lugar a la derecha.', { after: 8, mark: ['days[1]', 'days[2]'] }),
          M('There is no box left, and an array never gets longer. So the list makes a new one and copies everything into it: in this JDK, one of 4.', 'No queda ninguna caja, y un arreglo no se alarga nunca. Entonces la lista hace uno nuevo y copia todo ahí: en este JDK, uno de 4.', { after: 9, mark: ['days[3]', 'days.size'] }),
          M('remove(0) leaves no gap: all the others move back. The size goes down to 3; the array, in this JDK, stays as it was.', 'remove(0) no deja un hueco: todos los demás se corren. El tamaño baja a 3; el arreglo, en este JDK, queda como estaba.', { after: 10, mark: ['days[0]', 'days[2]', 'days.size'] }),
        ],
        B('An ArrayList keeps its elements in an array, and swaps it for a longer one when it fills up. The API promises that it grows by itself, not by how much. Reading a box by its index is immediate; adding or removing at the beginning moves all the others.', 'Un ArrayList guarda sus elementos en un arreglo, y lo cambia por uno más largo cuando se llena. La API promete que crece solo, no cuánto. Leer una caja por su índice es inmediato; agregar o sacar al principio corre a todos los demás.'),
      ),
      F(
        B('Two methods with the same name', 'Dos métodos con el mismo nombre'),
        [
          M('Three elements: 1, 3 and 2. List has two methods called remove: one takes an index, an int; the other takes an element, an Object.', 'Tres elementos: 1, 3 y 2. List tiene dos métodos que se llaman remove: uno recibe un índice, un int; el otro, un elemento, un Object.', { after: 8, mark: ['days->'] }),
          M('In line 9, the 1 is an int, so it is an index. What gets removed is whatever was in box 1: the 3.', 'En la línea 9, el 1 es un int, así que es un índice. Lo que se va es lo que había en la caja 1: el 3.', { after: 9, mark: ['days[1]', 'days.size'] }),
          M('It prints [1, 2]. The element 1 is still in the list.', 'Imprime [1, 2]. El elemento 1 sigue en la lista.', { after: 10, mark: ['out'] }),
        ],
        B('remove(int) returns the element it removed; remove(Object) returns whether there was one to remove. With an int, the compiler finds remove(int) first, without boxing anything. To remove the element itself, pass it as an Integer.', 'remove(int) devuelve el elemento que se fue; remove(Object), si había uno para sacar. Con un int, el compilador encuentra primero remove(int), sin hacer boxing. Para sacar el elemento, hay que pasarlo como Integer.'),
      ),
      F(
        B('Lists that look at something else', 'Listas que miran otra cosa'),
        [
          M('Arrays.asList does not copy anything. Its list has an arrow to the array, and the boxes it shows are the ones of the array.', 'Arrays.asList no copia nada. Su lista tiene una flecha al arreglo, y las cajas que muestra son las del arreglo.', { after: 7, mark: ['list->', 'names->'] }),
          M('Writing in box 0 of the list is writing in box 0 of the array.', 'Escribir en la caja 0 de la lista es escribir en la caja 0 del arreglo.', { after: 8, mark: ['list[0]'] }),
          M('names[0] is Ulises, and no line of the program assigned anything to names[0].', 'names[0] es Ulises, y ninguna línea del programa le asignó nada a names[0].', { after: 9, mark: ['out'] }),
          M('add would need one more box, and the array will always have 3: UnsupportedOperationException.', 'add necesitaría una caja más, y el arreglo tiene 3 para siempre: UnsupportedOperationException.', { after: 10, mark: ['line', 'out'] }),
        ],
        B('A view has no boxes of its own: a change on one side shows on the other. The one from Arrays.asList accepts set, but not add or remove. List.of and List.copyOf are not views: they copy, and then accept no change and no null.', 'Una vista no tiene cajas propias: un cambio de un lado se ve del otro. La de Arrays.asList acepta set, pero no add ni remove. List.of y List.copyOf no son vistas: copian, y después no aceptan ningún cambio, ni null.'),
      ),
    ],
    B('In the first scene, do not give a capacity. In the second one, remove by element, and then ask for index 3. In the third one, change the view for each of the others. Before each one, say how many boxes there are and who sees the change.', 'En la primera escena, no des una capacidad. En la segunda, sacá por elemento, y después pedí el índice 3. En la tercera, cambiá la vista por cada una de las otras. Antes de cada una, decí cuántas cajas hay y quién ve el cambio.'),
    [
      Q(
        B('names is an array. What does the list returned by Arrays.asList(names) keep?', 'names es un arreglo. ¿Qué guarda la lista que devuelve Arrays.asList(names)?'),
        [B('A copy of the elements, which can grow', 'Una copia de los elementos, que puede crecer'), B('A copy of the elements that accepts no changes', 'Una copia de los elementos que no acepta cambios'), B('An arrow to that same array', 'Una flecha a ese mismo arreglo'), B('Nothing, until the first add', 'Nada, hasta el primer add')],
        2,
        B('It is a view: its set writes to the array, and a change in the array shows in the list. It has the size of the array, and that never changes.', 'Es una vista: su set escribe en el arreglo, y un cambio en el arreglo se ve en la lista. Su tamaño es el del arreglo, y no cambia.'),
        [B('That is new ArrayList<>(Arrays.asList(names)).', 'Eso es new ArrayList<>(Arrays.asList(names)).'), B('That is List.of(names). The list from asList does accept set.', 'Eso es List.of(names). La de asList sí acepta set.'), null, B('It does not even accept that add: UnsupportedOperationException.', 'Ese add ni siquiera lo acepta: UnsupportedOperationException.')],
      ),
      Q(
        ASK,
        [prints('[9, 1]'), prints('[9, 1, 0]'), prints('[1, 9]'), R('It throws an IndexOutOfBoundsException', 'Tira una IndexOutOfBoundsException', { kind: 'throws', exception: 'java.lang.IndexOutOfBoundsException' })],
        0,
        B('remove(2) removes index 2, the 0. remove(Integer.valueOf(2)) removes the element 2. That leaves [1], and add(0, 9) puts the 9 in front.', 'remove(2) saca el índice 2, el 0. remove(Integer.valueOf(2)) saca el elemento 2. Queda [1], y add(0, 9) pone el 9 adelante.'),
        [null, B('That is reading remove(2) as the element 2. A plain int is an index.', 'Eso es leer remove(2) como el elemento 2. Un int solo es un índice.'), B('In add(0, 9) the index goes first: the 9 enters at box 0.', 'En add(0, 9) el índice va primero: el 9 entra en la caja 0.'), B('With three elements, index 2 exists. The second remove does not look at indexes.', 'Con tres elementos, el índice 2 existe. El segundo remove no mira índices.')],
        'control/35/c1',
      ),
      Q(
        ASK,
        [prints('[a, b, c]'), prints('[b, c, x]'), R('It throws a ConcurrentModificationException', 'Tira una ConcurrentModificationException', { kind: 'throws', exception: 'java.util.ConcurrentModificationException' }), prints('[b, x, c]')],
        3,
        B('part sees boxes 0 and 1 of a. Its add puts the x at its own end, which is before the c, and its remove takes "a" out of the list a.', 'part ve las cajas 0 y 1 de a. Su add pone la x en su propio final, que está antes de la c, y su remove saca "a" de la lista a.'),
        [B('That would be so with a copy. subList is a view.', 'Sería así con una copia. subList es una vista.'), B('The x goes to the end of the view, not to the end of the whole list.', 'La x va al final de la vista, no al final de toda la lista.'), B('The changes are made through the view. The problem comes when the list is changed without it.', 'Los cambios se hacen por la vista. El problema aparece cuando la lista se cambia sin pasar por ella.'), null],
        'control/35/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Four times remove', 'Cuatro veces remove'),
        B('Say what each line returns and what is left. In the last one the variable is a Collection, which only has one remove.', 'Decí qué devuelve cada línea y qué queda. En la última la variable es una Collection, que tiene un solo remove.'),
        'cat lessons/35/TwoRemoves.java\njava lessons/35/TwoRemoves.java',
        B('6 [5, 7, 1], true [5, 7], false [5, 7] and true [7]. A Collection has no indexes: there, 5 can only be an element.', '6 [5, 7, 1], true [5, 7], false [5, 7] y true [7]. Una Collection no tiene índices: ahí, 5 solo puede ser un elemento.'),
      ),
      S(
        B('What each list accepts', 'Qué acepta cada lista'),
        B('Four ways of getting a list, and seven attempts. Before running it, mark the ones that fail.', 'Cuatro formas de conseguir una lista, y siete intentos. Antes de correrlo, marcá los que fallan.'),
        'cat lessons/35/Factories.java\njava lessons/35/Factories.java',
        B('asList accepts set and null, and rejects add. List.of and List.copyOf reject every change, with UnsupportedOperationException, and List.of rejects null, with NullPointerException. The last line prints Faust: the set in the first attempt wrote to the array.', 'asList acepta set y null, y rechaza add. List.of y List.copyOf rechazan todo cambio, con UnsupportedOperationException, y List.of rechaza null, con NullPointerException. La última línea imprime Faust: el set del primer intento escribió en el arreglo.'),
      ),
      S(
        B('Cut a piece out', 'Sacar un pedazo'),
        B('clear() on a view of two boxes. There is also a view that only reads, and a copy. Which of the three lists change?', 'clear() sobre una vista de dos cajas. Hay además una vista que solo lee, y una copia. ¿Cuáles de las tres listas cambian?'),
        'cat lessons/35/Views.java\njava lessons/35/Views.java',
        B('[Emma, Odas] twice, and the copy with its four elements. unmodifiableList stops you from changing the list through it, but it does not stop the list from changing.', '[Emma, Odas] dos veces, y la copia con sus cuatro elementos. unmodifiableList no te deja cambiar la lista por ella, pero no impide que la lista cambie.'),
        V('read has no boxes of its own: it is a frame drawn around the ones of names, so when names is left with two, it shows two. copy has four boxes that belong to it, and clear did not get there.', 'read no tiene cajas propias: es un marco dibujado alrededor de las de names, así que cuando names queda con dos, muestra dos. copy tiene cuatro cajas suyas, y clear no llegó hasta ahí.', '35/Views.java', { after: 8, mark: ['names->', 'read->', 'copy->'] }, { 'main.names.size': '2', 'main.copy.size': '4', 'main.names[1]': '"Odas"' }),
      ),
      S(
        B('A view left behind', 'Una vista que quedó atrás'),
        B('Now the list itself grows, without going through the view. Look for the line that fails: it is not the one that changes the list.', 'Ahora la lista crece por su lado, no por la vista. Buscá la línea que falla: no es la que cambia la lista.'),
        'cat lessons/35/Stale.java\njava lessons/35/Stale.java',
        B('The list prints its four elements. Then ConcurrentModificationException in line 9, when printing part. The API leaves this case undefined; this JDK notices it and throws.', 'La lista imprime sus cuatro elementos. Después, ConcurrentModificationException en la línea 9, al imprimir part. La API deja este caso sin definir; este JDK se da cuenta y tira.'),
      ),
      S(
        B('Change it while walking it', 'Cambiarla mientras se recorre'),
        B('The for removes from the same list it is walking. How many numbers does it print?', 'El for saca elementos de la misma lista que recorre. ¿Cuántos números imprime?'),
        'cat lessons/35/WhileWalking.java\njava lessons/35/WhileWalking.java',
        B('Only 21, and then ConcurrentModificationException in the line of the for. There is a single thread: "concurrent" means that the list changed while it was being walked. The API does not promise to detect it every time.', 'Solo 21, y después ConcurrentModificationException en la línea del for. Hay un solo hilo: "concurrent" quiere decir que la lista cambió mientras se la recorría. La API no promete detectarlo siempre.'),
      ),
      S(
        B('Three ways that do work', 'Tres formas que sí andan'),
        B('The iterator removes the element it has just given. removeIf and replaceAll walk the list themselves.', 'El iterador saca el elemento que acaba de dar. removeIf y replaceAll recorren la lista ellos.'),
        'cat lessons/35/Safely.java\njava lessons/35/Safely.java',
        B('[14, 7, 30], [7] and [14]. sort(null) sorts the list by the natural order of its elements, which have to be Comparable: lesson 37 is about that.', '[14, 7, 30], [7] y [14]. sort(null) ordena la lista por el orden natural de sus elementos, que tienen que ser Comparable: de eso trata la lección 37.'),
      ),
      S(
        B('From a list to an array', 'De una lista a un arreglo'),
        B('toArray() with no arguments returns Object[]. With an array, or with String[]::new, it returns one of that type.', 'toArray() sin argumentos da un Object[]. Con un arreglo, o con String[]::new, da uno de ese tipo.'),
        'cat lessons/35/ToArrays.java\njava lessons/35/ToArrays.java',
        B('21 Emma 2 [Emma, Dune]. The array is new: changing it does not touch the list, not even a List.of.', '21 Emma 2 [Emma, Dune]. El arreglo es nuevo: cambiarlo no toca la lista, ni siquiera a una de List.of.'),
      ),
      S(
        B('Types that do not match', 'Tipos que no coinciden'),
        B('Three lines that do not compile. The second one looks right: an int[] is an array, but not of objects.', 'Tres líneas que no compilan. La segunda parece correcta: un int[] es un arreglo, pero no de objetos.'),
        'cat lessons/35/NotArray.java\njavac -d /tmp/out lessons/35/NotArray.java',
        B('3 errors. Object[] is not String[]. Arrays.asList(days) gives a List<int[]> with a single element, the whole array. And a type argument cannot be int.', '3 errores. Object[] no es String[]. Arrays.asList(days) da una List<int[]> de un solo elemento, el arreglo entero. Y un argumento de tipo no puede ser int.'),
      ),
      check(35, 8),
      LEAVE,
    ],
    'api-list',
  );

  // 36 Sets and maps
  add(
    'sets-and-maps',
    'buckets',
    [
      F(
        B('Which bucket, and which key', 'Qué cubeta, y qué clave'),
        [
          M('put asks the key for its hashCode. No line of the program calls it: the map does.', 'put le pide a la clave su hashCode. Ninguna línea del programa lo llama: lo llama el mapa.', { calling: [5, 2], mark: ['stack'] }),
          M('It answered 5, and in this JDK that means bucket 5 of 16. The entry keeps the key and its value, 21.', 'Contestó 5, y en este JDK eso es la cubeta 5 de 16. La entrada guarda la clave y su valor, 21.', { after: 5, mark: ['m[5]', 'm->'] }),
          M('21 is 16 + 5, so with 16 buckets it lands in the same one. Two different keys, one after the other, in one bucket.', '21 es 16 + 5, así que con 16 cubetas cae en la misma. Dos claves distintas, una detrás de la otra, en una cubeta.', { after: 6, mark: ['m[5]', 'm.size'] }),
          M('Another key with a 5. In its bucket, equals says that it was already there: the value changes to 7, and the new key is not kept.', 'Otra clave con un 5. En su cubeta, equals dice que ya estaba: el valor pasa a ser 7, y la clave nueva no se guarda.', { after: 7, mark: ['m[5]', 'm.size'] }),
        ],
        B('hashCode picks the bucket, and equals decides, inside it, whether the key was already there. That is why two equal objects must have the same hashCode. The API speaks of buckets; which one each key lands in is up to this JDK.', 'hashCode elige la cubeta, y equals decide, adentro de ella, si la clave ya estaba. Por eso dos objetos iguales tienen que tener el mismo hashCode. La API habla de cubetas; en cuál cae cada clave es cosa de este JDK.'),
      ),
      F(
        B('In the set, and not found', 'Está en el conjunto, y no se encuentra'),
        [
          M('A HashSet has buckets too. The object goes into 5, because that is its hashCode at this moment.', 'Un HashSet también tiene cubetas. El objeto entra en la 5, porque ese es su hashCode en este momento.', { after: 6, mark: ['set[5]', 'k.n'] }),
          M('Now the object changes, and its hashCode is 7. Nobody tells the set: it is still in bucket 5.', 'Ahora el objeto cambia, y su hashCode es 7. Al conjunto nadie le avisa: sigue en la cubeta 5.', { after: 7, mark: ['k.n', 'set[5]'] }),
          M('contains asks for the hashCode again, and this time the answer is 7.', 'contains vuelve a pedir el hashCode, y esta vez la respuesta es 7.', { calling: 8, mark: ['stack', 'k.n'] }),
          M('It looks in bucket 7, and there is nothing there: false. The object is in the set, and the set does not find it.', 'Busca en la cubeta 7, y ahí no hay nada: false. El objeto está en el conjunto, y el conjunto no lo encuentra.', { after: 8, mark: ['set[7]', 'out'] }),
        ],
        B('While an object is in a set, or is a key, what its equals and its hashCode look at must not change. If it does, the API does not say what happens; what you see here is what this JDK does.', 'Mientras un objeto está en un conjunto, o es una clave, no puede cambiar aquello que miran su equals y su hashCode. Si cambia, la API no dice qué pasa; lo que se ve acá es lo que hace este JDK.'),
      ),
      F(
        B('In what order they come out', 'En qué orden salen'),
        [
          M('Emma, Dune and Faust went in, in that order. Each one landed in the bucket of its hashCode.', 'Entraron Emma, Dune y Faust, en ese orden. Cada uno cayó en la cubeta de su hashCode.', { after: 9, mark: ['m->'] }),
          M('Dune again: the key was there, so only its value changes. This put returns the old one, 412.', 'Dune otra vez: la clave estaba, así que solo cambia su valor. Este put devuelve el viejo, 412.', { after: 10, mark: ['m[8]', 'm.size'] }),
          M('This JDK goes through the buckets from the first to the last, and that is how it prints them. That is not a promise: the API gives a HashMap no order at all.', 'Este JDK recorre las cubetas de la primera a la última, y así las imprime. No es una promesa: la API no le da ningún orden a un HashMap.', { after: 11, mark: ['out'] }),
        ],
        B('HashMap: no promised order. LinkedHashMap: the order in which the keys went in. TreeMap: sorted by key. HashSet, LinkedHashSet and TreeSet are the same three, without values.', 'HashMap: ningún orden prometido. LinkedHashMap: el orden en que entraron las claves. TreeMap: ordenado por clave. HashSet, LinkedHashSet y TreeSet son los mismos tres, sin valores.'),
      ),
    ],
    B('In the first scene, take equals away, and then give every key the same hashCode. In the second one, add the object again, and then change something else. In the third one, change the map. Before each one, say which bucket and what size.', 'En la primera escena, sacá equals, y después dales a todas las claves el mismo hashCode. En la segunda, volvé a agregar el objeto, y después cambiá otra cosa. En la tercera, cambiá el mapa. Antes de cada una, decí qué cubeta y qué tamaño.'),
    [
      Q(
        B('A key is put into a HashMap. Who has the last word on whether it was already there?', 'Se pone una clave en un HashMap. ¿Quién tiene la última palabra sobre si ya estaba?'),
        [B('hashCode, by itself', 'hashCode, solo'), B('equals', 'equals'), B('==', '=='), B('compareTo', 'compareTo')],
        1,
        B('hashCode only says where to look. Two different keys can share it; what makes one of them "the same key" is equals.', 'hashCode solo dice dónde buscar. Dos claves distintas lo pueden compartir; lo que hace que una sea "la misma clave" es equals.'),
        [B('Two different keys can have the same hashCode, and both stay.', 'Dos claves distintas pueden tener el mismo hashCode, y se quedan las dos.'), null, B('Then a new key that is equal to another one would never find its value.', 'Entonces una clave nueva, igual a otra, no encontraría nunca su valor.'), B('That is a TreeMap, which sorts its keys.', 'Eso es un TreeMap, que ordena sus claves.')],
      ),
      Q(
        ASK,
        [prints('{a=6, b=3}'), prints('{a=null, b=3}'), prints('{b=2}'), prints('{b=3}')],
        3,
        B('merge puts the value if there was none, and if there was one it joins the two: b gets to 3. When the function returns null, the key goes away: that is what happens to a.', 'merge pone el valor si no había, y si había junta los dos: b llega a 3. Cuando la función devuelve null, la clave se va: eso le pasa a a.'),
        [B('The last function does not add anything: it returns null.', 'La última función no suma nada: devuelve null.'), B('merge never stores a null: it takes the key out.', 'merge nunca guarda un null: saca la clave.'), B('b had a 1, and Integer::sum adds the 2 to it.', 'b tenía un 1, e Integer::sum le suma el 2.'), null],
        'control/36/c1',
      ),
      Q(
        ASK,
        [R('It prints 1 and then throws an IllegalArgumentException', 'Imprime 1 y después tira una IllegalArgumentException', { kind: 'throws', exception: 'java.lang.IllegalArgumentException', out: '1' }), prints('12'), prints('13'), R('It prints 1 and then throws an UnsupportedOperationException', 'Imprime 1 y después tira una UnsupportedOperationException', { kind: 'throws', exception: 'java.lang.UnsupportedOperationException', out: '1' })],
        0,
        B('The second add of a HashSet returns false, and that is all. Set.of, on the other hand, does not accept the same element twice: duplicate element: 3.', 'El segundo add de un HashSet devuelve false, y nada más. Set.of, en cambio, no acepta dos veces el mismo elemento: duplicate element: 3.'),
        [null, B('That would be so with Set.copyOf(List.of(3, 4, 3)), which does accept repeated ones.', 'Sería así con Set.copyOf(List.of(3, 4, 3)), que sí acepta repetidos.'), B('A set never has two equal elements.', 'Un conjunto no tiene nunca dos elementos iguales.'), B('That one is for changing a set that already exists. This one never gets created.', 'Esa es para cambiarlo cuando ya está hecho. Acá no llega a hacerse.')],
        'control/36/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('A broken contract', 'Un contrato roto'),
        B('Point is a record, so its equals and its hashCode agree. Label ignores case in equals and not in hashCode. What will the set say?', 'Point es un record, así que su equals y su hashCode se ponen de acuerdo. Label ignora las mayúsculas en equals y no en hashCode. ¿Qué va a decir el conjunto?'),
        'cat lessons/36/Contract.java\njava lessons/36/Contract.java',
        B('true false, true false and false true. The two labels are equal, but their hashCodes are not: the HashSet cannot find one by looking for the other, and the List, which only uses equals, can.', 'true false, true false y false true. Las dos etiquetas son iguales, pero sus hashCode no: el HashSet no encuentra una con la otra, y la List, que solo usa equals, sí.'),
      ),
      S(
        B('Operations between sets', 'Operaciones entre conjuntos'),
        B('What they have in common, what is left, and everything together. Each method changes the set it is called on: that is why there are copies.', 'Lo que tienen en común, lo que queda, y todo junto. Cada método cambia el conjunto sobre el que se llama: por eso hay copias.'),
        'cat lessons/36/Sets.java\njava lessons/36/Sets.java',
        B('true false [Dune, Emma, Faust], then [Emma] [Dune, Faust], and true [Dune, Emma, Faust, Odas]. They return whether the set changed.', 'true false [Dune, Emma, Faust], después [Emma] [Dune, Faust], y true [Dune, Emma, Faust, Odas]. Devuelven si el conjunto cambió.'),
      ),
      S(
        B('What each method answers', 'Qué contesta cada método'),
        B('put, putIfAbsent and remove return the value that was there, or null. Write down the answers before running it, and look at the case of Faust.', 'put, putIfAbsent y remove devuelven el valor que había, o null. Anotá las respuestas antes de correrlo, y mirá el caso de Faust.'),
        'cat lessons/36/Answers.java\njava lessons/36/Answers.java',
        B('null 21, 14 null, null 0, null 7, null true null. Faust is in the map with the value null: get cannot tell that apart from a missing key, containsKey can, and getOrDefault returns that null.', 'null 21, 14 null, null 0, null 7, null true null. Faust está en el mapa con el valor null: get no distingue eso de no estar, containsKey sí, y getOrDefault devuelve ese null.'),
      ),
      S(
        B('Count and group with a map', 'Contar y agrupar con un mapa'),
        B('merge to count, computeIfAbsent to start a list the first time. Follow the map line by line.', 'merge para contar, computeIfAbsent para empezar una lista la primera vez. Seguí el mapa línea por línea.'),
        'cat lessons/36/Merge.java\njava lessons/36/Merge.java',
        B('{Dune=1, Emma=2}, {Emma=2}, {Emma=20, Faust=5} and {4=[Emma, Dune], 5=[Faust]}. A function that returns null takes the key out, and computeIfPresent does nothing with Odas, which was not there.', '{Dune=1, Emma=2}, {Emma=2}, {Emma=20, Faust=5} y {4=[Emma, Dune], 5=[Faust]}. Una función que devuelve null saca la clave, y computeIfPresent no hace nada con Odas, que no estaba.'),
      ),
      S(
        B('A map seen from three sides', 'Un mapa visto de tres lados'),
        B('entrySet, keySet and values are views: what you take out of them leaves the map. Who is left at the end?', 'entrySet, keySet y values son vistas: lo que se saca de ellas se va del mapa. ¿Quién queda al final?'),
        'cat lessons/36/Walk.java\njava lessons/36/Walk.java',
        B('Faust 14, and {Faust=19}. setValue doubled two values, keySet took Emma out, and values took out the 28 of Dune. Neither keySet nor values accepts add: it throws UnsupportedOperationException.', 'Faust 14, y {Faust=19}. setValue duplicó dos valores, keySet sacó a Emma, y values sacó el 28 de Dune. Ni keySet ni values aceptan add: tira UnsupportedOperationException.'),
        V('After line 9 the map has the same three entries in the same buckets, and only two values changed: setValue writes in the box of the entry. Follow lines 10 and 11, which work on keySet() and values(), and see that the entries go out of this same map.', 'Después de la línea 9 el mapa tiene las mismas tres entradas en las mismas cubetas, y solo cambiaron dos valores: setValue escribe en la caja de la entrada. Seguí las líneas 10 y 11, que trabajan sobre keySet() y values(), y mirá que las entradas salen de este mismo mapa.', '36/Walk.java', { after: 9, mark: ['days->'] }, { 'main.days.size': '3', 'main.days.<"Dune">': '28', 'main.days.<"Emma">': '21' }),
      ),
      S(
        B('Maps that accept nothing', 'Mapas que no aceptan nada'),
        B('Map.of and its rules, beside a HashMap. The program does not print a Map.of of several keys: its order can change from one run to the next.', 'Map.of y sus reglas, al lado de un HashMap. El programa no imprime un Map.of de varias claves: su orden puede cambiar de una corrida a otra.'),
        'cat lessons/36/Factories.java\njava lessons/36/Factories.java',
        B('Three different exceptions: UnsupportedOperationException for changing it, IllegalArgumentException for a repeated key, and NullPointerException for null, even in get. A HashMap accepts null.', 'Tres excepciones distintas: UnsupportedOperationException por cambiarlo, IllegalArgumentException por una clave repetida, y NullPointerException por null, hasta en get. Un HashMap acepta null.'),
      ),
      check(36, 6),
      LEAVE,
    ],
    'api-map',
  );

  // 37 Queues, stacks and order
  add(
    'deques-and-order',
    'two-ends',
    [
      F(
        B('A row with two ends', 'Una fila con dos extremos'),
        [
          M('addLast puts each one behind the others: Emma came first, and Dune goes behind it.', 'addLast pone a cada uno detrás de los demás: Emma llegó primero, y Dune está después.', { after: 7, mark: ['row[0]', 'row[1]'] }),
          M('addFirst goes in through the other end. Faust arrived last, and is first.', 'addFirst entra por el otro extremo. Faust llegó último, y está primero.', { after: 8, mark: ['row[0]'] }),
          M('pollFirst takes out the one at the front and returns it.', 'pollFirst saca al de adelante y lo devuelve.', { after: 9, mark: ['a', 'row->'] }),
          M('pollLast does the same at the back. Emma, which was in the middle, is the only one left.', 'pollLast hace lo mismo atrás. Emma, que estaba en el medio, es la única que queda.', { after: 10, mark: ['b', 'row->'] }),
        ],
        B('First and Last say which end. The queue names go in at the last end and out at the first: offer and poll. The stack names do both at the first: push and pop. add, remove and get throw when they cannot do it; offer, poll and peek answer false or null.', 'First y Last dicen por qué extremo. Los nombres de una cola entran por el último y salen por el primero: offer y poll. Los de una pila hacen las dos cosas por el primero: push y pop. add, remove y get tiran cuando no pueden; offer, poll y peek contestan false o null.'),
      ),
      F(
        B('Somebody has to compare', 'Alguien tiene que comparar'),
        [
          M('A TreeSet keeps its elements in a tree. The first one is at the top.', 'Un TreeSet guarda sus elementos en un árbol. El primero está arriba.', { after: 6, mark: ['shelf[Emma]'] }),
          M('Faust comes after Emma, so it goes to the right. Dune comes before, so it goes to the left.', 'Faust va después de Emma, así que va a la derecha. Dune va antes, así que va a la izquierda.', { after: 8, mark: ['shelf[Faust]', 'shelf[Dune]'] }),
          M('It prints them in order. The one that decided was the compareTo of String: a String is Comparable, and its natural order is that of its characters.', 'Los imprime en orden. El que decidió fue el compareTo de String: es Comparable, y su orden natural es el de sus caracteres.', { after: 9, mark: ['out'] }),
        ],
        B('A TreeSet and a TreeMap sort with the compareTo of their elements, or with the Comparator they were given. Whoever sorts also decides what counts as repeated: a 0 means that it was already there, whatever equals says.', 'Un TreeSet y un TreeMap ordenan con el compareTo de sus elementos, o con el Comparator que les dieron. El que ordena dice también quién está repetido: un 0 quiere decir que ya estaba, diga lo que diga equals.'),
      ),
      F(
        B('The same row, from the end', 'La misma fila, desde el final'),
        [
          M('reversed() does not turn anything around and copies nothing: it returns a view that reads days from the end.', 'reversed() no da vuelta nada ni copia nada: devuelve una vista que lee days desde el final.', { after: 7, mark: ['back->', 'days->'] }),
          M('The first of back is the last of days: 7.', 'El primero de back es el último de days: 7.', { after: 8, mark: ['days[2]', 'out'] }),
          M('Adding in front of back is adding at the end of days.', 'Agregar adelante de back es agregar al final de days.', { after: 9, mark: ['days[3]'] }),
          M('days has four elements, and nobody touched it by its name.', 'days tiene cuatro elementos, y nadie lo tocó por su nombre.', { after: 10, mark: ['out'] }),
        ],
        B('Since Java 21, the collections that have an order share a type, SequencedCollection: getFirst, getLast, addFirst, addLast, removeFirst, removeLast and reversed. List and Deque have it, and so do LinkedHashSet and TreeSet.', 'Desde Java 21, las colecciones que tienen un orden comparten un tipo, SequencedCollection: getFirst, getLast, addFirst, addLast, removeFirst, removeLast y reversed. Lo tienen List y Deque, y también LinkedHashSet y TreeSet.'),
      ),
    ],
    B('In the first scene, use the row as a queue, and then as a stack. In the second one, sort by length, and then keep something that has no order. In the third one, copy the view, and then do it with a deque. Before each one, say who comes out.', 'En la primera escena, usá la fila como cola, y después como pila. En la segunda, ordená por largo, y después guardá algo que no tiene orden. En la tercera, copiá la vista, y después hacelo con un deque. Antes de cada una, decí quién sale.'),
    [
      Q(
        B('Which pair of methods uses a Deque as a stack, where the last one in is the first one out?', '¿Qué par de métodos usa un Deque como pila, donde el último que entra es el primero que sale?'),
        [B('push and pop', 'push y pop'), B('offer and poll', 'offer y poll'), B('push and pollLast', 'push y pollLast'), B('addLast and removeFirst', 'addLast y removeFirst')],
        0,
        B('push is addFirst and pop is removeFirst: they go in and out through the same end.', 'push es addFirst y pop es removeFirst: entran y salen por el mismo extremo.'),
        [null, B('That is a queue: in through the last end, out through the first.', 'Eso es una cola: entra por el último, sale por el primero.'), B('It goes in through one end and out through the other: a queue again.', 'Entra por un extremo y sale por el otro: otra vez una cola.'), B('It is the same as offer and poll: a queue.', 'Es lo mismo que offer y poll: una cola.')],
      ),
      Q(
        ASK,
        [prints('cdb'), prints('dca'), prints('cda'), prints('cba')],
        2,
        B('The row ends up as c, a, b, d. pop takes the first, c; pollLast, the last, d; and remove() takes the first again, a.', 'La fila queda c, a, b, d. pop saca el primero, c; pollLast, el último, d; y remove() otra vez el primero, a.'),
        [B('remove() with no arguments goes to the first end, not to the last.', 'remove() sin argumentos va al primer extremo, no al último.'), B('pop takes the first one, and push had left the c there.', 'pop saca el primero, y ahí había dejado push a la c.'), null, B('The second call is pollLast: it asks for the last one, which is the d.', 'La segunda vez es pollLast: pide el último, que es la d.')],
        'control/37/c1',
      ),
      Q(
        ASK,
        [prints('[a, bb, cc, ddd]'), prints('[a, bb, ddd]'), prints('[a, cc, ddd]'), prints('[bb, a, ddd]')],
        1,
        B('For this set, being equal is having the same length. When cc arrives there is already one of length 2, so add returns false and it does not go in.', 'Para este conjunto, ser igual es tener el mismo largo. Cuando llega cc ya hay uno de largo 2, así que add devuelve false y no entra.'),
        [B('equals says that bb and cc are different, but a TreeSet does not ask equals.', 'equals dice que bb y cc son distintos, pero un TreeSet no le pregunta a equals.'), null, B('The one that is already there stays: add does not replace anything.', 'El que ya estaba se queda: add no reemplaza nada.'), B('That is the order of arrival, the one of a LinkedHashSet.', 'Ese es el orden de llegada, el de un LinkedHashSet.')],
        'control/37/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Through which end', 'Por qué extremo'),
        B('add, push, offer and offerFirst on the same row. Draw it before looking at the first line.', 'add, push, offer y offerFirst sobre la misma fila. Dibujala antes de mirar la primera línea.'),
        'cat lessons/37/WhichEnd.java\njava lessons/37/WhichEnd.java',
        B('[4, 2, 1, 3], then 4 2 1, and [3]. pop, poll and remove() are three names for the same end.', '[4, 2, 1, 3], después 4 2 1, y [3]. pop, poll y remove() son tres nombres para el mismo extremo.'),
        V('The row grows on both sides. push and offerFirst go in on the left, add and offer on the right: after line 9 it reads 4 2 1 3. In line 11 the three calls take from the left, whatever their names suggest.', 'La fila crece para los dos lados. push y offerFirst entran por la izquierda, add y offer por la derecha: después de la línea 9 dice 4 2 1 3. En la línea 11 las tres llamadas sacan de la izquierda, digan lo que digan sus nombres.', '37/WhichEnd.java', { after: 9, mark: ['row->'] }, { 'main.row[0]': '4', 'main.row[1]': '2', 'main.row[3]': '3', 'main.row.size': '4' }),
      ),
      S(
        B('The ones that throw and the ones that do not', 'Los que tiran y los que no'),
        B('The same question asked with two families of names, first with elements and then with the row empty.', 'La misma pregunta hecha con dos familias de nombres, primero con elementos y después con la fila vacía.'),
        'cat lessons/37/Families.java\njava lessons/37/Families.java',
        B('With the row empty, peek and poll answer null; element, remove and pop throw NoSuchElementException. That null is why an ArrayDeque does not accept null: NullPointerException.', 'Con la fila vacía, peek y poll contestan null; element, remove y pop tiran NoSuchElementException. Por ese null es que un ArrayDeque no acepta null: NullPointerException.'),
      ),
      S(
        B('First and last, in any of them', 'Primero y último, en cualquiera'),
        B('A LinkedHashSet, a LinkedHashMap and a TreeSet with the methods of Java 21. addFirst of an element that was already there moves it.', 'Un LinkedHashSet, un LinkedHashMap y un TreeSet con los métodos de Java 21. addFirst de un elemento que ya estaba lo cambia de lugar.'),
        'cat lessons/37/Sequenced.java\njava lessons/37/Sequenced.java',
        B('Faust goes from last to first. In a map the methods work with entries: lastEntry, pollFirstEntry. And a TreeSet does accept removeLast and reversed.', 'Faust pasa de último a primero. En un mapa los métodos hablan de entradas: lastEntry, pollFirstEntry. Y un TreeSet sí acepta removeLast y reversed.'),
      ),
      S(
        B('A natural order', 'Un orden natural'),
        B('Book implements Comparable by its pages. In the last line there are two different books with the same pages.', 'Book implementa Comparable por sus páginas. En la última línea hay dos libros distintos con las mismas páginas.'),
        'cat lessons/37/Natural.java\njava lessons/37/Natural.java',
        B('Faust Emma, true, Faust Dune and 1. compareTo returns negative, zero or positive; for the TreeSet, zero is the same book.', 'Faust Emma, true, Faust Dune y 1. compareTo devuelve negativo, cero o positivo; para el TreeSet, cero es el mismo libro.'),
      ),
      S(
        B('Orders built from others', 'Órdenes hechos con otros'),
        B('Five comparators over the same three books. Emma and Dune have the same pages: look at where each reversed() is.', 'Cinco comparadores sobre los mismos tres libros. Emma y Dune tienen las mismas páginas: mirá dónde está cada reversed().'),
        'cat lessons/37/Comparators.java\njava lessons/37/Comparators.java',
        B('In the fourth line, reversed() turns only the pages around, and the titles still go from A to Z: Dune Emma Faust. In the fifth one it turns everything around: Emma Dune Faust. comparing accepts a second argument, the Comparator that orders the key: with Comparator.reverseOrder() it turns only that key around.', 'En la cuarta línea, reversed() da vuelta solo las páginas, y los títulos siguen de la A a la Z: Dune Emma Faust. En la quinta da vuelta todo: Emma Dune Faust. comparing acepta un segundo argumento, el Comparator que ordena la clave: con Comparator.reverseOrder() da vuelta solo esa clave.'),
      ),
      S(
        B('Search and prioritize', 'Buscar y dar prioridad'),
        B('binarySearch needs a list that is already sorted; if it is not, the API does not define the result. A PriorityQueue always hands over the smallest one.', 'binarySearch necesita una lista que ya esté ordenada; si no lo está, la API no define el resultado. Una PriorityQueue entrega siempre el menor.'),
        'cat lessons/37/Search.java\njava lessons/37/Search.java',
        B('2 -3: 21 is at index 2, and 15 is not there. -3 is -(2) - 1: it would go at index 2. Then 7 14 1, and the two lists with null at one end and at the other.', '2 -3: 21 está en el índice 2, y 15 no está. -3 es -(2) - 1: iría en el índice 2. Después 7 14 1, y las dos listas con null en una punta y en la otra.'),
      ),
      S(
        B('What the compiler asks for', 'Lo que pide el compilador'),
        B('Sorting books that are not Comparable, and a comparing that loses the type. The last one is a trap of the lambda, not of the order.', 'Ordenar libros que no son Comparable, y un comparing que pierde el tipo. La última es una trampa de la lambda, no del orden.'),
        'cat lessons/37/NoOrder.java\njavac -d /tmp/out lessons/37/NoOrder.java',
        B('3 errors. In the last one, with reversed() behind it, comparing has no target type any more, and b is an Object. Book::title, or (Book b), solves it.', '3 errores. En la última, con reversed() detrás, comparing ya no tiene tipo destino, y b es un Object. Con Book::title, o (Book b), se arregla.'),
      ),
      check(37, 7),
      LEAVE,
    ],
    'api-deque',
  );

  // 38 A lazy pipeline
  add(
    'lazy-pipeline',
    'pipeline',
    [
      F(
        B('Nothing moves until somebody asks', 'Nada se mueve hasta que alguien pide'),
        [
          M('A pipeline has a source, stations in the middle, and an operation at the end. This one has not run yet.', 'Una cadena tiene una fuente, estaciones en el medio, y una operación al final. Esta todavía no corrió.', { after: 6, mark: ['#stream', '#filter', '#map', '#forEach'] }),
          M('forEach asks for the elements. The 310 leaves, goes through filter, map turns it into 31, and it gets to forEach. The 96 has not left yet.', 'forEach pide los elementos. Sale el 310, pasa por filter, map lo convierte en 31, y llega a forEach. El 96 todavía no salió.', { pass: 3, mark: ['#now'] }),
          M('Now the 96 leaves. It stays in filter, and map never sees it.', 'Ahora sale el 96. Se queda en filter, y map no lo ve nunca.', { pass: 5, mark: ['#filter'] }),
          M('The 474 goes all the way.', 'El 474 hace todo el camino.', { pass: 8, mark: ['#now'] }),
          M('31 and 47. The list still has its three elements.', '31 y 47. La lista sigue teniendo sus tres elementos.', { after: 10, mark: ['out', 'pages->'] }),
        ],
        B('filter, map and the others in the middle only put the pipeline together: they are lazy. The terminal operation is what makes the elements move. In this JDK, in a stream that is not parallel, each one goes all the way before the next one leaves, unless a station needs to have them all.', 'filter, map y las demás del medio solo arman la cadena: son perezosas. La operación terminal es la que hace que los elementos se muevan. En este JDK, en un stream que no es paralelo, cada uno hace todo el camino antes de que salga el siguiente, salvo que una estación necesite tenerlos a todos.'),
      ),
      F(
        B('Enough is enough', 'Con uno alcanza'),
        [
          M('This source has no end: 1, 3, 9, 27, 81... If somebody asked for all of them, the program would not finish.', 'Esta fuente no tiene final: 1, 3, 9, 27, 81... Si alguien los pidiera todos, el programa no terminaría.', { start: true, pass: 0, mark: ['#iterate'] }),
          M('The 1 stays in filter. findFirst still has nothing, so it asks for another one.', 'El 1 se queda en filter. findFirst todavía no tiene nada, así que pide otro.', { pass: 2, mark: ['#filter'] }),
          M('The 9 gets there. findFirst needs one and no more: it stops asking, and the 27 is never made.', 'Llega el 9. findFirst necesita uno solo: deja de pedir, y el 27 no se hace nunca.', { pass: 6, mark: ['#now', '#findFirst'] }),
          M('The result is a box with the 9.', 'El resultado es una caja con el 9.', { after: 9, mark: ['first->'] }),
        ],
        B('findFirst, anyMatch and limit are short-circuiting: they stop asking as soon as they can. That is how an infinite stream can have an end. It would not have one if no element passed the filter, or with a sorted before the limit: sorted needs all of them.', 'findFirst, anyMatch y limit cortan: dejan de pedir apenas pueden. Así un stream infinito puede tener final. No lo tendría si ningún elemento pasara el filter, o con un sorted antes del limit: sorted los necesita a todos.'),
      ),
      F(
        B('Good for one use', 'Sirve una sola vez'),
        [
          M('s does not hold the elements: it holds a pipeline, ready to be used.', 's no guarda los elementos: guarda una cadena, lista para usarse.', { after: 7, mark: ['s->'] }),
          M('forEach goes through it. The object is still there, but it is already used.', 'forEach la recorre. El objeto sigue ahí, pero ya se usó.', { after: 8, mark: ['s->', 'out'] }),
          M('The second forEach finds it used: IllegalStateException. The list, on the other hand, is as it was.', 'El segundo forEach encuentra al stream ya usado: IllegalStateException. La lista, en cambio, está como estaba.', { after: 9, mark: ['line', 'out', 'pages->'] }),
        ],
        B('A stream keeps no elements and is good for one operation, intermediate or terminal. To go through them again, ask the source for another stream.', 'Un stream no guarda elementos y sirve para una sola operación, intermedia o terminal. Para volver a recorrerlos, pedile otro stream a la fuente.'),
      ),
    ],
    B('In the first scene, take the end away, and then put a sorted in the middle. In the second one, ask for two, and then only for a yes or a no. In the third one, ask the list for another stream. Before each one, say which elements leave the source.', 'En la primera escena, sacá el final, y después poné un sorted en el medio. En la segunda, pedí dos, y después solo un sí o un no. En la tercera, pedile otro stream a la lista. Antes de cada una, decí qué elementos salen de la fuente.'),
    [
      Q(
        B('When do the lambdas given to filter and map run?', '¿Cuándo corren las lambdas que se le dan a filter y a map?'),
        [B('In the line that calls filter, and in the one that calls map', 'En la línea que llama a filter, y en la que llama a map'), B('When the stream is stored in a variable', 'Cuando el stream se guarda en una variable'), B('When the source list changes', 'Cuando cambia la lista de origen'), B('When a terminal operation asks for elements', 'Cuando una operación terminal pide elementos')],
        3,
        B('Intermediate operations are lazy: they return another stream, and look at no element. With no terminal operation, those lambdas do not run at all.', 'Las operaciones intermedias son perezosas: devuelven otro stream, y no miran ningún elemento. Sin operación terminal, esas lambdas no corren nunca.'),
        [B('Those calls only add a station.', 'Esas llamadas solo agregan una estación.'), B('The variable keeps the pipeline, not its results.', 'La variable guarda la cadena, no sus resultados.'), B('A stream does not watch its source.', 'Un stream no vigila su fuente.'), null],
      ),
      Q(
        ASK,
        [prints('abcAC'), prints('aAbcC'), prints('aAcC'), prints('AC')],
        1,
        B('In this JDK, each element goes all the way: a and A, then b, which peek sees and filter stops, and at the end c and C.', 'En este JDK, cada elemento hace todo el camino: a y A, después b, que peek ve y filter frena, y al final c y C.'),
        [B('That would be so if each station went through all of them before the next one.', 'Sería así si cada estación los recorriera a todos antes que la siguiente.'), null, B('peek is before the filter, so it does see the b.', 'peek está antes del filter, así que sí ve la b.'), B('peek does run here: there is a terminal operation that needs the elements.', 'Acá peek sí corre: hay una operación terminal que necesita los elementos.')],
        'control/38/c1',
      ),
      Q(
        ASK,
        [prints('3'), prints('2'), R('It throws an IllegalStateException', 'Tira una IllegalStateException', { kind: 'throws', exception: 'java.lang.IllegalStateException' }), noCompile],
        2,
        B('filter returns a new stream, which nobody keeps here, and leaves s already used. count() finds it that way and throws.', 'filter devuelve un stream nuevo, que acá nadie guarda, y deja a s ya usado. count() lo encuentra así y tira.'),
        [B('That would be so without line 6. An intermediate operation uses the stream up too.', 'Sería así sin la línea 6. Una operación intermedia también gasta el stream.'), B('For that, you need s.filter(n -> n > 1).count(), or to keep what filter returns.', 'Para eso hace falta s.filter(n -> n > 1).count(), o guardar lo que devuelve filter.'), null, B('The compiler does not follow which streams are already used: it shows while running.', 'El compilador no sigue qué streams ya se usaron: se ve al correr.')],
        'control/38/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Watch them go by', 'Verlos pasar'),
        B('peek does something with each element that goes by, and lets it go on. Write the five lines in order before running it.', 'peek hace algo con cada elemento que pasa, y lo deja seguir. Escribí las cinco líneas en orden antes de correrlo.'),
        'cat lessons/38/Peek.java\njava lessons/38/Peek.java',
        B('in Emma, in Dune, in Faust, out Faust and 5. The first two do not get to the second peek.', 'in Emma, in Dune, in Faust, out Faust y 5. Los dos primeros no llegan al segundo peek.'),
        V('Go one step at a time: they are the elements, not the lines. Emma comes out of the source, goes through the first peek and is left at the filter, and only then does Dune come out. Faust is the only one that gets to the second peek.', 'Andá de a un paso: son los elementos, no las líneas. Emma sale de la fuente, pasa el primer peek y se queda en el filter, y recién ahí sale Dune. Faust es el único que llega al segundo peek.', '38/Peek.java', { after: 10, mark: ['#filter', 'out'] }, { 'event 1': '"Emma" from 0', 'event 3': 'nothing from 2', 'event 4': '"Dune" from 0', 'event 9': '"Faust" from 2', result: '5' }),
      ),
      S(
        B('Later than it looks', 'Más tarde de lo que parece'),
        B('The list grows after the stream is made and before it is used. How many titles does it see?', 'La lista crece después de armar el stream y antes de usarlo. ¿Cuántos títulos ve?'),
        'cat lessons/38/Lazy.java\njava lessons/38/Lazy.java',
        B('nothing yet goes first, and then three titles: Faust too. A list hands over its elements when the terminal operation starts, not when stream() is called.', 'nothing yet va primero, y después tres títulos: Faust también. Una lista entrega sus elementos cuando empieza la operación terminal, no cuando se llama a stream().'),
      ),
      S(
        B('Which one is used up', 'Cuál quedó gastado'),
        B('There are two variables here, s and loud. Look for the line that fails, and say which operation used s up.', 'Acá hay dos variables, s y loud. Buscá la línea que falla, y decí qué operación gastó a s.'),
        'cat lessons/38/Once.java\njava lessons/38/Once.java',
        B('2, and then IllegalStateException in line 8. It was map, an intermediate operation, that used s up; count used up loud.', '2, y después IllegalStateException en la línea 8. A s lo gastó map, una operación intermedia; count gastó a loud.'),
      ),
      S(
        B('Will it finish?', '¿Termina?'),
        B('Five pipelines that do finish. In the last one, limit goes before sorted. The other way round, it would not finish.', 'Cinco cadenas que sí terminan. En la última, limit va antes que sorted. Al revés, no terminaría.'),
        'cat lessons/38/Infinite.java\njava lessons/38/Infinite.java',
        B('[1, 2, 4, 8, 16], [1, 3, 9, 27], [Emma, Emma], 22 and [3, 4, 5]. iterate with three arguments is a for: the start, the condition and the step.', '[1, 2, 4, 8, 16], [1, 3, 9, 27], [Emma, Emma], 22 y [3, 4, 5]. iterate con tres argumentos es un for: el inicio, la condición y el paso.'),
      ),
      S(
        B('How many leave the source', 'Cuántos salen de la fuente'),
        B('Three pipelines over 21, 14, 7. The numbers on the left are the ones that went by. Say how many there are in each line.', 'Tres cadenas sobre 21, 14, 7. Los números de la izquierda son los que pasaron. Decí cuántos hay en cada línea.'),
        'cat lessons/38/Stops.java\njava lessons/38/Stops.java',
        B('Two, three and one, in this JDK. With sorted, all three have to go by for findFirst to get one. The last line is true: in an empty stream there is no element that fails allMatch.', 'Dos, tres y uno, en este JDK. Con sorted, tienen que pasar los tres para que findFirst reciba uno. La última línea es true: en un stream vacío no hay ningún elemento que le falle a allMatch.'),
      ),
      S(
        B('Where they come from', 'De dónde salen'),
        B('Seven sources: values, an array, a range, two streams, a map, a String, and nothing.', 'Siete fuentes: valores, un arreglo, un rango, dos streams, un mapa, un String, y nada.'),
        'cat lessons/38/Sources.java\njava lessons/38/Sources.java',
        B('2, 35, 6 10, [1, 2, 3], [Emma21], 2 and false. range leaves the last number out; rangeClosed includes it. And chars() gives an IntStream.', '2, 35, 6 10, [1, 2, 3], [Emma21], 2 y false. range deja afuera el último número; rangeClosed lo incluye. Y chars() da un IntStream.'),
      ),
      check(38, 6),
      LEAVE,
    ],
    'api-streams',
  );

  // 39 Filter, transform and sort
  add(
    'stream-operations',
    'stations',
    [
      F(
        B('Who goes on and who stays', 'Quién sigue y quién se queda'),
        [
          M('filter asks every element the same question. The 96 is less than 100 and goes on; the 310 is not, and stays.', 'filter le hace la misma pregunta a cada elemento. El 96 es menor que 100 y sigue; el 310 no, y se queda.', { start: true, pass: 4, mark: ['#filter'] }),
          M('The 88 goes on as well. It does not matter that the one before it stayed: filter does not remember.', 'El 88 también sigue. No importa que el anterior se haya quedado: filter no se acuerda.', { pass: 6, mark: ['#now'] }),
          M('toList returns a new list with the ones that got there. It accepts no changes.', 'toList devuelve una lista nueva con los que llegaron. No acepta cambios.', { after: 9, mark: ['some->', '#result'] }),
        ],
        B('filter tests every element. takeWhile stops at the first one that does not pass; dropWhile lets all of them through from that one on. map changes each one, distinct removes duplicates, sorted sorts them, and skip and limit count.', 'filter prueba a cada elemento. takeWhile para en el primero que no pasa; dropWhile deja pasar a todos desde ese. map cambia a cada uno, distinct saca los repetidos, sorted los ordena, y skip y limit cuentan.'),
      ),
      F(
        B('One goes in, several come out', 'Entra uno, salen varios'),
        [
          M('What comes out of the source is not a number: it is a whole list, with two of them.', 'Lo que sale de la fuente no es un número: es una lista entera, con dos.', { after: 6, pass: 1, mark: ['#now', '#stream'] }),
          M('The lambda of flatMap turns it into a stream, and flatMap lets out what that stream has: one went in, two came out.', 'La lambda de flatMap la convierte en un stream, y flatMap deja salir lo que ese stream tiene: entró una, salieron dos.', { pass: 3, mark: ['#flatMap'] }),
          M('The empty list gives nothing. There is no gap and no null.', 'La lista vacía no da nada. No queda ni un hueco ni un null.', { pass: 4, mark: ['#now'] }),
          M('At the end there is one list of numbers, not a list of lists.', 'Al final hay una sola lista de números, no una lista de listas.', { after: 10, mark: ['all->'] }),
        ],
        B('map gives one result for each element. flatMap gives a stream for each element, and joins them all in one: from each one come out zero, one or many.', 'map da un resultado por cada elemento. flatMap da un stream por cada elemento, y los junta todos en uno: de cada uno salen cero, uno o muchos.'),
      ),
      F(
        B('There may be nothing', 'Puede no haber nada'),
        [
          M('Two elements have gone by and none has passed. If none ever does, what should findFirst return?', 'Pasaron dos elementos y ninguno pasó el filter. Si no pasa ninguno, ¿qué debería devolver findFirst?', { after: 5, pass: 4, mark: ['#filter', '#findFirst'] }),
          M('An Optional: a box that has a value or is empty. This one has the 474.', 'Un Optional: una caja que tiene un valor o está vacía. Esta tiene el 474.', { after: 8, mark: ['big->', 'big[0]'] }),
          M('orElse(0) opens it: the value or, if there is none, the 0.', 'orElse(0) la abre: el valor o, si no hay, el 0.', { after: 9, mark: ['out'] }),
        ],
        B('An operation that may have nothing to return gives an Optional. orElse, orElseGet, ifPresent and map open it safely; get and orElseThrow throw NoSuchElementException when it is empty. With primitives the box is an OptionalInt or an OptionalDouble, and it opens with getAsInt or getAsDouble.', 'Una operación que puede no tener qué devolver da un Optional. orElse, orElseGet, ifPresent y map lo abren sin riesgo; get y orElseThrow tiran NoSuchElementException cuando está vacío. Con primitivas la caja es un OptionalInt o un OptionalDouble, y se abre con getAsInt o getAsDouble.'),
      ),
    ],
    B('In the first scene, change filter for its two relatives. In the second one, use map. In the third one, look for something that is not there, open the box without asking, and then work out an average. Before each one, say what comes out of each station.', 'En la primera escena, cambiá filter por sus dos parientes. En la segunda, usá map. En la tercera, buscá algo que no está, abrí la caja sin preguntar, y después calculá un promedio. Antes de cada una, decí qué sale de cada estación.'),
    [
      Q(
        B('What does average() of an IntStream return?', '¿Qué devuelve average() de un IntStream?'),
        [B('int', 'int'), B('OptionalDouble', 'OptionalDouble'), B('double', 'double'), B('Optional<Double>', 'Optional<Double>')],
        1,
        B('The average of integers can have decimals, and with no elements there is no average. That is why it is a double inside a box that can be empty.', 'El promedio de enteros puede tener decimales, y sin elementos no hay promedio. Por eso es un double adentro de una caja que puede estar vacía.'),
        [B('sum() does return an int. The average of 1 and 2 is 1.5.', 'sum() sí devuelve un int. El promedio de 1 y 2 es 1.5.'), null, B('With an empty stream there would be nothing to return.', 'Con un stream vacío no habría qué devolver.'), B('Primitive streams have their own boxes, with no wrapper inside.', 'Los streams de primitivas tienen sus propias cajas, sin envoltorio adentro.')],
      ),
      Q(
        ASK,
        [prints('[20, 40]'), prints('[20, 40, 60]'), prints('[20]'), prints('[50, 60]')],
        0,
        B('takeWhile lets them through while they are even. The 5 closes it, and the 6 is not even looked at.', 'takeWhile deja pasar mientras sean pares. El 5 la cierra, y al 6 ni lo mira.'),
        [null, B('That is filter, which goes on testing after the 5.', 'Eso es filter, que sigue probando después del 5.'), B('The 4 is even too: takeWhile stops at the first one that fails, not at the first one that passes.', 'El 4 también es par: takeWhile para en el primero que falla, no en el primero que pasa.'), B('That is dropWhile, which starts letting them through at the 5.', 'Eso es dropWhile, que empieza a dejar pasar en el 5.')],
        'control/39/c1',
      ),
      Q(
        ASK,
        [prints('35'), prints('OptionalInt[35]'), prints('2'), noCompile],
        3,
        B('days.stream() is a Stream<Integer>, and that one has no sum(). It is missing a mapToInt(n -> n), which turns it into an IntStream.', 'days.stream() es un Stream<Integer>, y ese no tiene sum(). Le falta un mapToInt(n -> n), que lo convierte en un IntStream.'),
        [B('That would be the result with mapToInt before sum.', 'Ese sería el resultado con mapToInt antes de sum.'), B('sum() of an IntStream returns a plain int: with no elements, it is 0.', 'El sum() de un IntStream devuelve un int solo: sin elementos, es 0.'), B('That would be count(), and it returns a long.', 'Eso sería count(), y devuelve un long.'), null],
        'control/39/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('Three ways of finishing', 'Tres formas de terminar'),
        B('A list, a list of your own and an array. The last line adds something to the first one.', 'Una lista, una lista tuya y un arreglo. La última línea le agrega algo a la primera.'),
        'cat lessons/39/Results.java\njava lessons/39/Results.java',
        B('[1, 3], [3, 1, 2], 2, and UnsupportedOperationException in line 13. The list of toList() accepts no changes; with toCollection(ArrayList::new) you choose the one you want.', '[1, 3], [3, 1, 2], 2, y UnsupportedOperationException en la línea 13. La lista de toList() no acepta cambios; con toCollection(ArrayList::new) elegís la que querés.'),
      ),
      S(
        B('Yes or no, the smallest, the first', 'Sí o no, el menor, el primero'),
        B('Four lines of terminal operations. Pay attention to the second one, where the stream has nothing in it.', 'Cuatro líneas de operaciones terminales. Prestale atención a la segunda, donde el stream no tiene nada.'),
        'cat lessons/39/Matches.java\njava lessons/39/Matches.java',
        B('true false true, false true, 7 7 and 14 false. With no elements, anyMatch is false and allMatch is true, whatever the lambda says. min and max return an Optional.', 'true false true, false true, 7 7 y 14 false. Sin elementos, anyMatch es false y allMatch es true, diga lo que diga la lambda. min y max devuelven un Optional.'),
      ),
      S(
        B('Words inside lines', 'Palabras adentro de líneas'),
        B('The same split with map and with flatMap, and mapMulti, where the lambda hands over as many as it wants.', 'El mismo split con map y con flatMap, y mapMulti, donde la lambda entrega los que quiere.'),
        'cat lessons/39/Flatten.java\njava lessons/39/Flatten.java',
        B('2, [Emma, Dune, Faust], 2 and [1, 10, 3, 30]. With map there were two arrays; with flatMap, three words.', '2, [Emma, Dune, Faust], 2 y [1, 10, 3, 30]. Con map había dos arreglos; con flatMap, tres palabras.'),
        V('In line 8, one element goes into flatMap, "Emma Dune", and two come out, one after the other, before the source gives "Faust". In line 7, with map, what came out was one array for each line.', 'En la línea 8 entra un elemento a flatMap, "Emma Dune", y salen dos, uno detrás del otro, antes de que la fuente dé "Faust". En la línea 7, con map, lo que salía era un arreglo por cada línea.', '39/Flatten.java', { after: 8, mark: ['#flatMap', 'out'] }, { 'event 1': '"Emma Dune" from 0', 'event 2': '"Emma" from 1', 'event 3': '"Dune" from 1', 'event 4': '"Faust" from 0' }),
      ),
      S(
        B('Streams of numbers', 'Streams de números'),
        B('mapToInt goes from objects to int, and boxed or mapToObj go back. Say the type of each line before looking at what it prints.', 'mapToInt pasa de objetos a int, y boxed o mapToObj vuelven. Decí el tipo de cada línea antes de mirar lo que imprime.'),
        'cat lessons/39/Primitives.java\njava lessons/39/Primitives.java',
        B('13, OptionalDouble[4.333333333333333], 5, 4 5 4.333333333333333 3, [Emma, Dune, Faust], [3, 1] and 0 OptionalDouble.empty. With no elements there is a sum, 0, and no average.', '13, OptionalDouble[4.333333333333333], 5, 4 5 4.333333333333333 3, [Emma, Dune, Faust], [3, 1] y 0 OptionalDouble.empty. Sin elementos hay suma, 0, y no hay promedio.'),
      ),
      S(
        B('What each stream does not have', 'Lo que cada stream no tiene'),
        B('Four lines that do not compile. Two ask for a method of the other kind of stream; two forget the box.', 'Cuatro líneas que no compilan. Dos piden un método del otro tipo de stream; dos se olvidan de la caja.'),
        'cat lessons/39/NoSum.java\njavac -d /tmp/out lessons/39/NoSum.java',
        B('4 errors: sum() is not in Stream, toList() is not in IntStream, and neither an OptionalDouble nor an OptionalInt is an int.', '4 errores: sum() no está en Stream, toList() no está en IntStream, y ni un OptionalDouble ni un OptionalInt son un int.'),
      ),
      S(
        B('Open the box', 'Abrir la caja'),
        B('A full one and an empty one, with the same methods. Look at which text() gets called even though it is not needed.', 'Una llena y una vacía, con los mismos métodos. Fijate qué text() se llama aunque no haga falta.'),
        'cat lessons/39/Optionals.java\njava lessons/39/Optionals.java',
        B('called by else, and never called by get: the argument of orElse is worked out always, and the lambda of orElseGet only runs if the box is empty. The end is a NoSuchElementException, the one of orElseThrow. And if the function given to the map of an Optional returns null, what comes out is an empty Optional.', 'called by else, y nunca called by get: el argumento de orElse se calcula siempre, y la lambda de orElseGet solo corre si la caja está vacía. El final es una NoSuchElementException, la de orElseThrow. Y si la función que recibe el map de un Optional devuelve null, lo que sale es un Optional vacío.'),
      ),
      check(39, 6),
      LEAVE,
    ],
    'api-stream',
  );

  // 40 Reduce and group
  add(
    'reduce-and-group',
    'gathering',
    [
      F(
        B('Many become one', 'De muchos, uno'),
        [
          M('reduce starts with the 0 it was given. The 21 arrives, and the lambda adds: 0 + 21.', 'reduce arranca con el 0 que le dieron. Llega el 21, y la lambda suma: 0 + 21.', { start: true, pass: 1, mark: ['#sofar'] }),
          M('The 14 arrives. a is what it had, 21, and b is the one that has just arrived: 35.', 'Llega el 14. a es lo que tenía, 21, y b es el que acaba de llegar: 35.', { pass: 2, mark: ['#sofar', '#came'] }),
          M('With the 7, 42. There are no more elements, and that is the result.', 'Con el 7, 42. No hay más elementos, y ese es el resultado.', { after: 7, mark: ['total', '#result'] }),
        ],
        B('With a starting value, reduce always has something to return: if there are no elements, that value. Without it, it returns an Optional. The third form is for a result of another type, and it also says how two partial results are joined, for when the stream is parallel.', 'Con un valor inicial, reduce siempre tiene qué devolver: si no hay elementos, ese valor. Sin él, devuelve un Optional. La tercera forma es para un resultado de otro tipo, y dice además cómo se juntan dos resultados parciales, para cuando el stream es paralelo.'),
      ),
      F(
        B('A box for each key', 'Una caja por cada clave'),
        [
          M('collect hands each element over to a collector. groupingBy asks for its key: Emma has 4 letters. That key was not there, so it gets a new list.', 'collect le entrega cada elemento a un colector. groupingBy le pide su clave: Emma tiene 4 letras. Esa clave no estaba, así que recibe una lista nueva.', { after: 6, pass: 1, mark: ['#4'] }),
          M('Faust has 5. Another key, another list.', 'Faust tiene 5. Otra clave, otra lista.', { pass: 2, mark: ['#5'] }),
          M('Dune has 4: it goes into the list that is already there.', 'Dune tiene 4: va a la lista que ya está.', { pass: 3, mark: ['#4'] }),
          M('The result is a Map: each key, with the list of its elements. In this JDK it is a HashMap; the API does not promise which one.', 'El resultado es un Map: cada clave, con la lista de sus elementos. En este JDK es un HashMap; la API no promete cuál.', { after: 9, mark: ['by', 'by->', '#result'] }),
        ],
        B('groupingBy(key) gives a Map with a List in each key. With a second collector, each key keeps what that one gives with its elements: counting, mapping, averagingInt. partitioningBy is the case of a yes or a no, and it always has both keys.', 'groupingBy(clave) da un Map con una List en cada clave. Con un segundo colector, cada clave guarda lo que ese da con sus elementos: counting, mapping, averagingInt. partitioningBy es el caso de un sí o un no, y tiene siempre las dos claves.'),
      ),
      F(
        B('One value for each key', 'Un valor por cada clave'),
        [
          M('toMap receives two functions: the key and the value. There are no lists: each key has one value.', 'toMap recibe dos funciones: la clave y el valor. No hay listas: cada clave tiene un valor.', { after: 7, pass: 2, mark: ['#4', '#5'] }),
          M('Dune also has 4 letters, and in that key there is already Emma. toMap does not choose: IllegalStateException.', 'Dune también tiene 4 letras, y en esa clave ya está Emma. toMap no elige: IllegalStateException.', { after: 9, mark: ['#result', 'out'] }),
        ],
        B('toMap throws when a key is repeated, unless a third function says what to do with the two values. A fourth argument says which map to make: TreeMap::new. The other collectors give a single result: joining a String, counting a Long, averagingInt a Double.', 'toMap tira cuando una clave se repite, salvo que una tercera función diga qué hacer con los dos valores. Un cuarto argumento dice qué mapa hacer: TreeMap::new. Los otros colectores dan una sola cosa: joining un String, counting un Long, averagingInt un Double.'),
      ),
    ],
    B('In the first scene, take the starting value away, and then add lengths of titles. In the second one, count, and then split in two. In the third one, say what to do with a repeated key. Before each one, say the type of the result.', 'En la primera escena, sacá el valor inicial, y después sumá largos de títulos. En la segunda, contá, y después partí en dos. En la tercera, decí qué hacer con una clave repetida. Antes de cada una, decí el tipo del resultado.'),
    [
      Q(
        B('On a Stream<Integer>, what does reduce((a, b) -> a + b) return, with no starting value?', 'Sobre un Stream<Integer>, ¿qué devuelve reduce((a, b) -> a + b), sin valor inicial?'),
        [B('An int', 'Un int'), B('An Integer that can be null', 'Un Integer que puede ser null'), B('An Optional<Integer>', 'Un Optional<Integer>'), B('An IntStream', 'Un IntStream')],
        2,
        B('With no elements and no starting value there is nothing to return, so the result comes in a box that can be empty.', 'Sin elementos y sin valor inicial no hay qué devolver, así que el resultado viene en una caja que puede estar vacía.'),
        [B('With reduce(0, ...) it would be an Integer, which can go into an int.', 'Con reduce(0, ...) sería un Integer, que puede ir a un int.'), B('The streams do not return null for "there is nothing": that is what Optional is for.', 'Los streams no devuelven null para "no hay nada": para eso está Optional.'), null, B('reduce is a terminal operation: it gives a result, not another stream.', 'reduce es una operación terminal: da un resultado, no otro stream.')],
      ),
      Q(
        ASK,
        [R('It throws an IllegalStateException', 'Tira una IllegalStateException', { kind: 'throws', exception: 'java.lang.IllegalStateException' }), prints('{1=a, 2=bb}'), prints('{1=c, 2=bb}'), prints('{1=[a, c], 2=[bb]}')],
        0,
        B('a and c have the same key, 1, and toMap with two arguments does not know which one to keep: Duplicate key 1.', 'a y c tienen la misma clave, 1, y toMap con dos argumentos no sabe con cuál quedarse: Duplicate key 1.'),
        [null, B('For that you need a third argument: (x, y) -> x.', 'Para eso hace falta un tercer argumento: (x, y) -> x.'), B('That is what put would do in a loop. toMap does not replace on its own.', 'Eso haría put en un bucle. toMap no reemplaza por su cuenta.'), B('That is groupingBy(s -> s.length()).', 'Eso es groupingBy(s -> s.length()).')],
        'control/40/c1',
      ),
      Q(
        ASK,
        [prints('{false=3}'), prints('{false=[3, 4, 5], true=[]}'), prints('{false=3, true=0}'), noCompile],
        2,
        B('partitioningBy always brings both keys. The three go to false, and counting() with no elements gives 0.', 'partitioningBy trae siempre las dos claves. Los tres van a false, y counting() sin elementos da 0.'),
        [B('That would be so with groupingBy, which only has the keys that showed up.', 'Sería así con groupingBy, que solo tiene las claves que aparecieron.'), B('That is partitioningBy with one argument. The second collector changes the lists for a count.', 'Eso es partitioningBy con un argumento. El segundo colector cambia las listas por una cuenta.'), null, B('var takes the type of the result, a Map<Boolean, Long>.', 'var toma el tipo del resultado, un Map<Boolean, Long>.')],
        'control/40/c2',
      ),
    ],
    [
      OPEN,
      S(
        B('With and without a start', 'Con y sin arranque'),
        B('reduce with elements and without them. In the fourth line the starting value is 100: is that what the API asks for?', 'reduce con elementos y sin ellos. En la cuarta línea el valor inicial es 100: ¿es eso lo que pide la API?'),
        'cat lessons/40/Reduces.java\njava lessons/40/Reduces.java',
        B('42 Optional[21], 0 Optional.empty, 2058, 142 and EmmaDune. The API asks for a starting value that changes nothing: 0 to add, 1 to multiply, "" to join. 100 is not one, and a parallel stream could add it several times.', '42 Optional[21], 0 Optional.empty, 2058, 142 y EmmaDune. La API pide un valor inicial que no cambie nada: 0 para sumar, 1 para multiplicar, "" para unir. 100 no lo es, y un stream paralelo podría sumarlo varias veces.'),
      ),
      S(
        B('To a map, with three keys and with two', 'A un mapa, con tres claves y con dos'),
        B('The four-argument toMap twice, and then the one with two. Say which key is repeated.', 'El toMap de cuatro argumentos dos veces, y después el de dos. Decí qué clave se repite.'),
        'cat lessons/40/ToMaps.java\njava lessons/40/ToMaps.java',
        B('{D=4, E=4, F=5}, {4=Dune, 5=Faust}, and IllegalStateException: Duplicate key 4, with the two values in the message. (a, b) -> b keeps the last one.', '{D=4, E=4, F=5}, {4=Dune, 5=Faust}, e IllegalStateException: Duplicate key 4, con los dos valores en el mensaje. (a, b) -> b se queda con el último.'),
      ),
      S(
        B('A collector inside another', 'Un colector adentro de otro'),
        B('The same three books grouped by genre five times. Only the second collector changes. Say the type of the value in each one.', 'Los mismos tres libros agrupados por género cinco veces. Solo cambia el segundo colector. Decí el tipo del valor en cada una.'),
        'cat lessons/40/Groups.java\njava lessons/40/Groups.java',
        B('Long, List<String>, Double, String and Long. The last one says drama=0: filtering inside keeps the key. With a filter before collect, drama would not be there.', 'Long, List<String>, Double, String y Long. La última dice drama=0: filtering adentro conserva la clave. Con un filter antes del collect, drama no estaría.'),
        V('Go to line 13 and walk it one element at a time. Faust arrives, its key drama is made, and its count stays at 0: the filter is inside the collector, after the group. In the other four lines the panel fills the same two keys, each time with something else.', 'Andá a la línea 13 y recorrela de a un elemento. Llega Faust, se arma su clave drama, y su cuenta queda en 0: el filtro está adentro del colector, después del grupo. En las otras cuatro líneas el panel llena las mismas dos claves, cada vez con otra cosa.', '40/Groups.java', { after: 13, mark: ['#drama', '#result'] }, { 'event 2': 'Faust from 0', out: '{drama=1, novel=2}\n{drama=[Faust], novel=[Emma, Dune]}\n{drama=96.0, novel=443.0}\n{drama=Faust, novel=Emma+Dune}\n{drama=0, novel=2}\n' }),
      ),
      S(
        B('In two parts', 'En dos partes'),
        B('partitioningBy four times, and in the middle a groupingBy with the same question. Which one is missing a key?', 'partitioningBy cuatro veces, y en el medio un groupingBy con la misma pregunta. ¿A cuál le falta una clave?'),
        'cat lessons/40/Parts.java\njava lessons/40/Parts.java',
        B('The fourth one, the groupingBy: {false=[21, 14, 7]}. partitioningBy brings both, even with an empty stream.', 'A la cuarta, la del groupingBy: {false=[21, 14, 7]}. partitioningBy trae las dos, hasta con un stream vacío.'),
      ),
      S(
        B('All in one result', 'Todo en una sola cosa'),
        B('Six collectors that do not make a map. teeing hands each element to two collectors and joins the two results.', 'Seis colectores que no arman un mapa. teeing le da cada elemento a dos colectores y junta los dos resultados.'),
        'cat lessons/40/Together.java\njava lessons/40/Together.java',
        B('[Emma, Dune, Faust], 4.333333333333333, 3, 3 EmmaDuneFaust, Optional[Faust] and 3. maxBy returns an Optional: there might be no elements.', '[Emma, Dune, Faust], 4.333333333333333, 3, 3 EmmaDuneFaust, Optional[Faust] y 3. maxBy devuelve un Optional: podría no haber elementos.'),
      ),
      S(
        B('The type of the result', 'El tipo del resultado'),
        B('Four lines that do not compile, because the variable has another type. Correct each declaration.', 'Cuatro líneas que no compilan, porque la variable tiene otro tipo. Corregí cada declaración.'),
        'cat lessons/40/Types.java\njavac -d /tmp/out lessons/40/Types.java',
        B('4 errors. They should be Map<Integer, Long>, Map<Integer, List<String>>, double and Optional<Integer>.', '4 errores. Deberían ser Map<Integer, Long>, Map<Integer, List<String>>, double y Optional<Integer>.'),
      ),
      check(40, 6),
      LEAVE,
    ],
    'api-collectors',
  );

  // 41 Every thread, its own stack
  add(
    'threads',
    'lanes',
    [
      F(
        B('Another stack', 'Otra pila'),
        [
          M('new Thread makes an object on the heap, like any other. It is NEW: it has a task, and no stack yet.', 'new Thread hace un objeto en el montón, como cualquier otro. Está NEW: tiene una tarea, y todavía ninguna pila.', { after: 3, mark: ['t->'] }),
          M('start gives it a stack of its own, beside the one of main. Now there are two threads over the same heap.', 'start le da una pila propia, al lado de la de main. Ahora hay dos hilos sobre el mismo montón.', { after: 8, mark: ['thread 1'] }),
          M('main got to its end, and the program goes on, because t has not ended. That main went first is one possible order, chosen to show it: in another run t could go first.', 'main llegó a su final, y el programa sigue, porque t no terminó. Que main haya ido primero es un orden posible, elegido para mostrarlo: en otra corrida t podría ir primero.', { after: 9, mark: ['thread 0'] }),
          M('n is on the stack of t. No other thread can touch it.', 'n está en la pila de t. Ningún otro hilo la puede tocar.', { after: 5, mark: ['1:n'] }),
          M('t ends. There are no threads left, and there the program ends.', 't termina. No quedan hilos, y ahí termina el programa.', { end: true, mark: ['thread 1', 'out'] }),
        ],
        B('start creates the stack of the new thread and returns right away. run, called by hand, is an ordinary call: it runs on the stack of whoever calls it. The program ends when no thread that is not a daemon is left, not when main ends.', 'start crea la pila del hilo nuevo y vuelve enseguida. run, llamado a mano, es una llamada común: corre en la pila de quien lo llama. El programa termina cuando no queda ningún hilo que no sea daemon, no cuando termina main.'),
      ),
      F(
        B('Waiting for another one', 'Esperar a otro'),
        [
          M('Two threads have started. Nothing says which one goes first: in this recording it will be a.', 'Arrancaron dos hilos. Nada dice cuál va primero: en esta grabación va a ser a.', { after: 12, mark: ['thread 1', 'thread 2'] }),
          M('main calls a.join() and stops. It is WAITING for the end of a.', 'main llama a a.join() y se frena. Está WAITING: espera el final de a.', { step: 6, mark: ['thread 0'] }),
          M('a writes a 10 in the array. The array is on the heap, so all three can see it.', 'a escribe un 10 en el arreglo. El arreglo está en el montón, así que lo ven los tres.', { after: 6, mark: ['0:part[0]', 'thread 1'] }),
          M('b also ended while main was waiting. b.join() finds nothing to wait for, and returns.', 'b también terminó mientras main esperaba. b.join() no encuentra nada que esperar, y vuelve.', { after: 14, mark: ['b->', '0:part[1]'] }),
          M('main reads after the two joins: 30, whatever the order was.', 'main lee después de los dos join: 30, haya sido cual haya sido el orden.', { after: 15, mark: ['out'] }),
        ],
        B('Between two threads there is no promised order. join makes one: the thread that calls it waits, and when it goes on it sees everything the other one did. Without the join, main could read before anyone writes.', 'Entre dos hilos no hay un orden prometido. join arma uno: el hilo que lo llama espera, y cuando sigue ve todo lo que hizo el otro. Sin el join, main podría leer antes de que nadie escriba.'),
      ),
      F(
        B('Asking it to stop', 'Pedirle que pare'),
        [
          M('t asks to sleep for a minute: it is TIMED_WAITING. Here t got to that line before main went on; it is one possible order.', 't pide dormir un minuto: está TIMED_WAITING. Acá t llegó a esa línea antes de que main siguiera; es un orden posible.', { step: 3, mark: ['thread 1', 't->'] }),
          M('main calls interrupt on t. It does not kill it: it is a request.', 'main llama a interrupt sobre t. No lo mata: es un pedido.', { after: 12, mark: ['thread 0'] }),
          M('As t was sleeping, sleep ends right there with an InterruptedException, and t goes on in its catch.', 'Como t estaba durmiendo, sleep termina ahí mismo con una InterruptedException, y t sigue en su catch.', { after: 7, mark: ['1:e'] }),
          M('What to do with the request is up to t. This one prints a line and ends.', 'Qué hacer con el pedido lo decide t. Este imprime una línea y termina.', { end: true, mark: ['out', 'thread 1'] }),
        ],
        B('sleep and join declare InterruptedException, which is checked: it has to be caught or declared. A Runnable declares none, so inside its lambda it has to be caught. When it is thrown, the thread is no longer marked as interrupted.', 'sleep y join declaran InterruptedException, que es verificada: hay que capturarla o declararla. Un Runnable no declara ninguna, así que adentro de su lambda hay que capturarla. Cuando se tira, el hilo deja de estar marcado como interrumpido.'),
      ),
    ],
    B('In the first scene, change start to run, and look for the second stack. In the second one, let b go first, and compare the last line. In the third one, take away the try. Before each one, say what is going to change.', 'En la primera escena, cambiá start por run, y buscá la segunda pila. En la segunda, dejá que b vaya primero, y compará la última línea. En la tercera, sacá el try. Antes de cada una, decí qué va a cambiar.'),
    [
      Q(
        ASK,
        [R('t, and then end', 't, y después end', { kind: 'prints', out: 't\nend\n' }), R('main, and then end', 'main, y después end', { kind: 'prints', out: 'main\nend\n' }), R('Only end', 'Solo end', { kind: 'prints', out: 'end\n' }), noCompile],
        1,
        B('run is an ordinary call. who() runs on the stack of main, and the current thread is main: the thread t never started.', 'run es una llamada común. who() corre en la pila de main, y el hilo actual es main: el hilo t nunca arrancó.'),
        [B('For that somebody would have to call start.', 'Para eso alguien tendría que llamar a start.'), null, B('Calling run on a thread made with a task does run the task: here, in main.', 'Llamar a run de un hilo hecho con una tarea sí corre la tarea: acá, en main.'), B('run is a public method, and calling it is allowed. That is why the mistake goes unnoticed.', 'run es un método público, y llamarlo está permitido. Por eso el error no se nota.')],
        'control/41/c1',
      ),
      Q(
        ASK,
        [R('hi, and then end', 'hi, y después end', { kind: 'prints', out: 'hi\nend\n' }), R('hi twice, and then end', 'hi dos veces, y después end', { kind: 'prints', out: 'hi\nhi\nend\n' }), R('hi, and then an IllegalThreadStateException', 'hi, y después una IllegalThreadStateException', { kind: 'throws', exception: 'java.lang.IllegalThreadStateException', out: 'hi\n' }), noCompile],
        2,
        B('A thread starts once at most. After join it is TERMINATED, and it cannot be used again: to repeat the task you need another Thread.', 'Un hilo arranca una vez como mucho. Después del join está TERMINATED, y no se puede volver a usar: para repetir la tarea hace falta otro Thread.'),
        [B('The second start is not ignored: it throws.', 'El segundo start no se ignora: tira.'), B('A thread that ended does not come back to life. For hi twice, two objects.', 'Un hilo que terminó no revive. Para dos hi, dos objetos.'), null, B('The compiler does not know in what state the thread is.', 'El compilador no sabe en qué estado está el hilo.')],
        'control/41/c2',
      ),
      Q(
        ASK,
        [R('hi, and then end', 'hi, y después end', { kind: 'prints', out: 'hi\nend\n' }), R('end, and then hi', 'end, y después hi', { kind: 'prints', out: 'end\nhi\n' }), R('Only end', 'Solo end', { kind: 'prints', out: 'end\n' }), noCompile],
        3,
        B('sleep declares InterruptedException, a checked one, and the lambda is a Runnable, which declares none: it has to be caught inside.', 'sleep declara InterruptedException, que es verificada, y la lambda es un Runnable, que no declara ninguna: hay que capturarla adentro.'),
        [B('Before thinking about the order, look at what sleep can throw.', 'Antes de pensar en el orden, mirá qué puede tirar sleep.'), B('It would be the most likely order if it compiled.', 'Sería el orden más probable si compilara.'), B('The program would wait for the thread, which is not a daemon. But it does not get to run.', 'El programa esperaría al hilo, que no es daemon. Pero no llega a correr.'), null],
        'control/41/c3',
      ),
    ],
    [
      OPEN,
      S(
        B('Who runs it', 'Quién la corre'),
        B('The same task with run and with start. Say which name is going to appear in each line.', 'La misma tarea con run y con start. Decí qué nombre va a aparecer en cada línea.'),
        'cat lessons/41/Names.java\njava lessons/41/Names.java',
        B('main, t and main. The first one is an ordinary call, and it does not start the thread: that is why start can still be called.', 'main, t y main. La primera es una llamada común, y no arranca el hilo: por eso después todavía se puede llamar a start.'),
      ),
      S(
        B('Without a promised order', 'Sin orden prometido'),
        B('Two threads that count to five. Run it several times. The lines with a ~ are the ones that can change places, and the check of the kit does not compare what they say.', 'Dos hilos que cuentan hasta cinco. Corrélo varias veces. Las líneas con ~ son las que pueden cambiar de lugar, y la comprobación del kit no compara lo que dicen.'),
        'cat lessons/41/Order.java\njava lessons/41/Order.java\njava lessons/41/Order.java',
        B('How the lines of a and b mix is not promised, and it may change from one run to the next. Three things do not change: there are ten lines, each thread counts its own in order, and "both ended" comes last, because of the two joins.', 'Cómo se mezclan las líneas de a y de b no está prometido, y puede cambiar de una corrida a otra. Tres cosas no cambian: son diez líneas, cada hilo cuenta las suyas en orden, y "both ended" sale al final, por los dos join.'),
      ),
      S(
        B('Before and after', 'Antes y después'),
        B('The state of a thread before start and after join. Say the two states, and in which of them isAlive is true.', 'El estado de un hilo antes de start y después de join. Decí los dos estados, y en cuál de ellos isAlive da true.'),
        'cat lessons/41/States.java\njava lessons/41/States.java',
        B('NEW false, the line of the thread, and TERMINATED false. isAlive is true only in between.', 'NEW false, la línea del hilo, y TERMINATED false. isAlive da true solo en el medio.'),
        V('When line 6 runs, main stops: WAITING, and beside it the reason, the end of the other thread. That one has its own stack, with the frame of the lambda. After line 3, it had neither: there was a Thread object, and no stack.', 'Cuando corre la línea 6, main se frena: WAITING, y al lado el motivo, el final del otro hilo. Ese tiene su propia pila, con el marco de la lambda. Después de la línea 3 no tenía ni una cosa ni la otra: había un objeto Thread, y ninguna pila.', '41/States.java', { after: 6, mark: ['thread 0', 'thread 1'] }, { 'thread main': 'WAITING', 'thread Thread-0': 'RUNNABLE', 'thread Thread-0.frames': 'lambda' }),
      ),
      S(
        B('Cut a nap short', 'Cortar una siesta'),
        B('The thread asks for a minute, and main interrupts it at once. Does it matter whether the request arrives before it falls asleep?', 'El hilo pide un minuto, y main lo interrumpe enseguida. ¿Importa si el pedido llega antes de que se duerma?'),
        'cat lessons/41/Interrupt.java\njava lessons/41/Interrupt.java',
        B('cut short: sleep interrupted, still marked: false, and t ended, without waiting. It does not matter: if the mark was already there, sleep throws as soon as it is called. And when it throws, it clears the mark.', 'cut short: sleep interrupted, still marked: false, y t ended, sin esperar. No importa: si la marca ya estaba, sleep tira apenas lo llaman. Y cuando tira, borra la marca.'),
      ),
      S(
        B('Twice', 'Dos veces'),
        B('The same thread, started again after it ended.', 'El mismo hilo, arrancado de nuevo después de terminar.'),
        'cat lessons/41/Twice.java\njava lessons/41/Twice.java',
        B('once, and then IllegalThreadStateException on line 6. Make it work: create another Thread for the second time, and run it again.', 'once, y después IllegalThreadStateException en la línea 6. Hacelo andar: creá otro Thread para la segunda vez, y volvé a correrlo.'),
      ),
      S(
        B('What sleep declares', 'Lo que declara sleep'),
        B('A nap without a try inside a Runnable. Would it help to write throws in main?', 'Una siesta sin try adentro de un Runnable. ¿Serviría escribir throws en main?'),
        'cat lessons/41/Checked.java\njavac -d /tmp/out lessons/41/Checked.java',
        B('One error on line 4: unreported exception InterruptedException. A throws in main does not help: the one that throws is the lambda, on another stack.', 'Un error en la línea 4: unreported exception InterruptedException. Un throws en main no sirve: la que tira es la lambda, en otra pila.'),
      ),
      check(41, 6),
      LEAVE,
    ],
    'api-thread',
  );

  // 42 Virtual threads
  add(
    'virtual-threads',
    'carriers',
    [
      F(
        B('They take turns on a few', 'Se turnan sobre unos pocos'),
        [
          M('Three virtual threads have started. To run, each one has to be mounted on a carrier, and the recording fixes the carriers at two: v3 waits for one.', 'Arrancaron tres hilos virtuales. Para correr, cada uno tiene que estar montado en un portador, y la grabación fija los portadores en dos: v3 espera uno.', { after: 14, mark: ['thread 3', 'carriers'] }),
          M('v1 stops at await: it waits for a gate that is closed. It is unmounted, and carrier 1 is free.', 'v1 se frena en await: espera una puerta que está cerrada. Se desmonta, y el portador 1 queda libre.', { step: 8, mark: ['thread 1', 'carriers'] }),
          M('v3 takes the carrier that v1 left. It is one possible order, chosen to show it.', 'v3 toma el portador que dejó v1. Es un orden posible, elegido para mostrarlo.', { step: 9, mark: ['thread 3', 'carriers'] }),
          M('All three are waiting, and the two carriers are free. That is why there can be thousands of them.', 'Los tres están esperando, y los dos portadores están libres. Por eso puede haber miles.', { step: 13, mark: ['carriers'] }),
          M('main opened the gate, and v1 goes on. It was on carrier 1 and now it is on 2: the code of the thread does not notice.', 'main abrió la puerta, y v1 sigue. Estaba en el portador 1 y ahora está en el 2: el código del hilo no se entera.', { step: 16, mark: ['thread 1', 'carriers'] }),
        ],
        B('A virtual thread occupies a carrier while it runs, and lets it go when it blocks. If nothing else is configured, there are as many carriers as processors. In Java 21, one that blocks inside a synchronized block does not let its carrier go: it is pinned.', 'Un hilo virtual ocupa un portador mientras corre, y lo suelta cuando se bloquea. Si no se configura otra cosa, hay tantos portadores como procesadores. En Java 21, el que se bloquea adentro de un bloque synchronized no suelta su portador: queda fijado (pinned).'),
      ),
      F(
        B('Nobody waits for them', 'Nadie los espera'),
        [
          M('t is a virtual thread, and it waits for a gate that nobody is going to open.', 't es un hilo virtual, y espera una puerta que nadie va a abrir.', { step: 6, mark: ['thread 1', 't->'] }),
          M('main prints its line and has nothing else to do.', 'main imprime su línea y no tiene más nada que hacer.', { after: 12, mark: ['out'] }),
          M('main ended, and only t is left, which is a daemon thread: the program ends there, with t halfway.', 'main terminó, y solo queda t, que es un hilo daemon: el programa termina ahí, con t por la mitad.', { end: true, mark: ['thread 0', 'thread 1'] }),
        ],
        B('Virtual threads are always daemon threads, and that cannot be changed: setDaemon(false) throws. If you need what one of them does, wait for it with join. A platform thread started from main is not a daemon, and the program waits for it.', 'Los hilos virtuales son siempre daemon, y eso no se puede cambiar: setDaemon(false) tira. Si necesitás lo que hace uno, esperalo con join. Un hilo de plataforma arrancado desde main no es daemon, y el programa lo espera.'),
      ),
      F(
        B('Created is not started', 'Creado no es arrancado'),
        [
          M('Thread.ofVirtual() gives a builder. With unstarted, it makes the thread and leaves it NEW: it has no stack.', 'Thread.ofVirtual() da un builder. Con unstarted, hace el hilo y lo deja NEW: no tiene pila.', { after: 9, mark: ['v->'] }),
          M('join comes back at once. There is nothing to wait for in a thread that has not started.', 'join vuelve enseguida. En un hilo que no arrancó no hay nada que esperar.', { after: 10, mark: ['thread 0'] }),
          M('It prints NEW, and hi never came out: start was missing.', 'Imprime NEW, y hi nunca salió: faltaba start.', { after: 11, mark: ['out', 'v->'] }),
        ],
        B('The builder has two endings: start(task) creates and starts, unstarted(task) only creates. Thread.startVirtualThread(task) is the short form of the first one. Thread.ofPlatform() has the same two endings, and new Thread always makes a platform thread.', 'El builder tiene dos finales: start(tarea) crea y arranca, unstarted(tarea) solo crea. Thread.startVirtualThread(tarea) es la forma corta del primero. Thread.ofPlatform() tiene los mismos dos finales, y new Thread hace siempre un hilo de plataforma.'),
      ),
    ],
    B('In the first scene, follow only the carriers, from the first step to the last. In the second one, turn the virtual thread into a platform one, and say when the program ends. In the third one, start it.', 'En la primera escena, seguí solo los portadores, del primer paso al último. En la segunda, cambiá el hilo virtual por uno de plataforma, y decí cuándo termina el programa. En la tercera, arrancalo.'),
    [
      Q(
        ASK,
        [R('Only main', 'Solo main', { kind: 'prints', out: 'main\n' }), R('t, and then main', 't, y después main', { kind: 'prints', out: 't\nmain\n' }), R('Nothing: join waits for ever', 'Nada: join espera para siempre', { kind: 'timeout', out: '' }), R('It throws an IllegalThreadStateException', 'Tira una IllegalThreadStateException', { kind: 'throws', exception: 'java.lang.IllegalThreadStateException' })],
        0,
        B('unstarted only creates the thread, and nobody calls start. join does not wait for a thread that has not started.', 'unstarted solo crea el hilo, y nadie llama a start. join no espera a un hilo que no arrancó.'),
        [null, B('It would be so with start instead of unstarted.', 'Sería así con start en vez de unstarted.'), B('A thread that is NEW is not alive, so join has nothing to wait for.', 'Un hilo en NEW no está vivo, así que join no tiene nada que esperar.'), B('That is what a second start throws. join() on a thread that has not started returns and nothing else.', 'Eso lo tira un segundo start. join() sobre un hilo que no arrancó vuelve y nada más.')],
        'control/42/c1',
      ),
      Q(
        ASK,
        [R('false true, and then true true', 'false true, y después true true', { kind: 'prints', out: 'false true\ntrue true\n' }), R('false false, and then true false', 'false false, y después true false', { kind: 'prints', out: 'false false\ntrue false\n' }), R('false false, and then true true', 'false false, y después true true', { kind: 'prints', out: 'false false\ntrue true\n' }), R('true true, twice', 'true true, dos veces', { kind: 'prints', out: 'true true\ntrue true\n' })],
        2,
        B('new Thread makes a platform thread, and here it is not a daemon because main is not one. A virtual thread always is, also before it starts.', 'new Thread hace un hilo de plataforma, y acá no es daemon porque main no lo es. Uno virtual lo es siempre, también antes de arrancar.'),
        [B('A platform thread takes that from the one that creates it, and main is not a daemon.', 'Un hilo de plataforma hereda eso del que lo crea, y main no es daemon.'), B('Every virtual thread is a daemon.', 'Todo hilo virtual es daemon.'), null, B('In Java 21, new Thread still makes platform threads.', 'En Java 21, new Thread sigue haciendo hilos de plataforma.')],
        'control/42/c2',
      ),
      Q(
        ASK,
        [R('main, and then task', 'main, y después task', { kind: 'prints', out: 'main\ntask\n' }), R('Only main, and the program ends', 'Solo main, y el programa termina', { kind: 'prints', out: 'main\n' }), R('main, and the program does not end', 'main, y el programa no termina', { kind: 'timeout', out: 'main\n' }), R('task, and then main', 'task, y después main', { kind: 'prints', out: 'task\nmain\n' })],
        1,
        B('Nobody opens the gate, so task cannot come out. And as the thread is virtual, the program does not wait for it: it ends with main.', 'Nadie abre la puerta, así que task no puede salir. Y como el hilo es virtual, el programa no lo espera: termina con main.'),
        [B('For that, somebody would have to call countDown, and main would have to wait.', 'Para eso alguien tendría que llamar a countDown, y main tendría que esperar.'), null, B('That would happen with a platform thread.', 'Eso pasaría con un hilo de plataforma.'), B('Before printing task it waits for the gate.', 'Antes de imprimir task espera la puerta.')],
        'control/42/c3',
      ),
    ],
    [
      OPEN,
      S(
        B('Four ways to create one', 'Cuatro formas de crear uno'),
        B('Four threads made in four ways. Say of each one whether it is virtual, whether it is a daemon and in what state it is.', 'Cuatro hilos hechos de cuatro formas. Decí de cada uno si es virtual, si es daemon y en qué estado está.'),
        'cat lessons/42/Create.java\njava lessons/42/Create.java',
        B('The first two are platform threads: false, false, NEW. The third one, virtual true, daemon true, NEW. The last one was started, and it is already TERMINATED.', 'Los dos primeros son de plataforma: false, false, NEW. El tercero, virtual true, daemon true, NEW. El último se arrancó, y ya está TERMINATED.'),
      ),
      S(
        B('It ends without waiting', 'Termina sin esperar'),
        B('A virtual thread waits for a gate that nobody opens. Does the program end?', 'Un hilo virtual espera una puerta que nadie abre. ¿Termina el programa?'),
        'cat lessons/42/NoWait.java\njava lessons/42/NoWait.java',
        B('main ends, and the prompt comes back. Neither of the two lines of the thread came out.', 'main ends, y vuelve el prompt. No salió ninguna de las dos líneas del hilo.'),
        V('The last step is the end of the program, and the stack of the virtual thread is still there, at line 8, waiting for a gate that nobody opens. main ended, no other thread counts, and the JVM leaves without asking it.', 'El último paso es el final del programa, y la pila del hilo virtual sigue ahí, en la línea 8, esperando una puerta que nadie abre. main terminó, ningún otro hilo cuenta, y la JVM se va sin preguntarle.', '42/NoWait.java', { end: true, mark: ['thread 1'] }, { 'thread main': 'TERMINATED', 'thread virtual 1.line': '8', out: 'main ends\n' }),
      ),
      S(
        B('The same, with a platform thread', 'Lo mismo, con un hilo de plataforma'),
        B('sed changes one word and leaves the copy outside lessons. As this one does not end by itself, timeout cuts it after five seconds.', 'sed cambia una palabra y deja la copia fuera de lessons. Como este no termina solo, timeout lo corta a los cinco segundos.'),
        'sed s/ofVirtual/ofPlatform/ lessons/42/NoWait.java > /tmp/NoWait.java\ntimeout 5 java /tmp/NoWait.java',
        B('main ends, and then nothing until the cut. A platform thread that is not a daemon keeps the program alive.', 'main ends, y después nada hasta el corte. Un hilo de plataforma que no es daemon mantiene vivo al programa.'),
      ),
      S(
        B('Ten thousand', 'Diez mil'),
        B('Ten thousand virtual threads that sleep for a second each. One after the other they would take almost three hours.', 'Diez mil hilos virtuales que duermen un segundo cada uno. Uno detrás de otro tardarían casi tres horas.'),
        'cat lessons/42/Many.java\njava lessons/42/Many.java',
        B('The milliseconds, on the line with the ~, are different each time and depend on your machine. The other line is always 10000. While they sleep, they occupy no carrier.', 'Los milisegundos, en la línea con el ~, son otros cada vez y dependen de tu máquina. La otra línea da siempre 10000. Mientras duermen, no ocupan ningún portador.'),
      ),
      S(
        B('Always a daemon', 'Siempre daemon'),
        B('Try to make a virtual thread keep the program waiting.', 'Probá que un hilo virtual haga esperar al programa.'),
        'cat lessons/42/Daemon.java\njava lessons/42/Daemon.java',
        B("IllegalArgumentException on line 4: 'false' not legal for virtual threads. Take that line away and put a join after start: that is how you wait for it.", "IllegalArgumentException en la línea 4: 'false' not legal for virtual threads. Sacá esa línea y poné un join después del start: así se lo espera."),
      ),
      check(42, 4),
      LEAVE,
    ],
    'guide-virtual-threads',
  );

  // 43 Two threads, one object
  add(
    'thread-safety',
    'same-box',
    [
      F(
        B('An update that gets lost', 'Una actualización que se pierde'),
        [
          M('a reads count, which is 0, and keeps the copy in its n, on its own stack.', 'a lee count, que vale 0, y guarda la copia en su n, en su propia pila.', { step: 7, mark: ['1:n', '0:box.count'] }),
          M('Before a writes, b reads too: another 0. This order was chosen to show it; it is one of the possible ones.', 'Antes de que a escriba, también lee b: otro 0. Este orden se eligió para mostrarlo; es uno de los posibles.', { step: 8, mark: ['2:n'] }),
          M('a adds one and writes a 1 in the object.', 'a suma uno y escribe un 1 en el objeto.', { step: 10, mark: ['0:box.count', '1:n'] }),
          M('b adds one to its own 0, which is old by now, and writes another 1 on top.', 'b le suma uno a su propio 0, que ya quedó viejo, y escribe otro 1 encima.', { step: 13, mark: ['0:box.count', '2:n'] }),
          M('add ran twice, and count is 1. One of the two updates was lost.', 'add corrió dos veces, y count vale 1. Una de las dos actualizaciones se perdió.', { step: 15, mark: ['0:box.count'] }),
        ],
        B('count++ is these three steps in one line: read, add and write. Between them another thread can get in. What is only on a stack, and an object that does not change, need no protection: the danger is in a box of the heap that several touch and at least one writes.', 'count++ son estos tres pasos en una sola línea: leer, sumar y escribir. En el medio se puede meter otro hilo. Lo que está solo en una pila, y un objeto que no cambia, no necesitan protección: el peligro está en una caja del montón que tocan varios y al menos uno escribe.'),
      ),
      F(
        B('One at a time', 'De a uno'),
        [
          M('synchronized (this) asks for the monitor of the object. It is free, and a takes it: it has one owner at a time.', 'synchronized (this) pide el monitor del objeto. Está libre, y lo toma a: tiene un solo dueño por vez.', { step: 7, mark: ['0:box.monitor', 'thread 1'] }),
          M('b asks for the same monitor. a has it, so b is BLOCKED at the door of the block.', 'b pide el mismo monitor. Lo tiene a, así que b queda BLOCKED en la puerta del bloque.', { step: 9, mark: ['thread 2', '0:box.monitor'] }),
          M('a writes the 1. Between its reading and its writing nobody got in.', 'a escribe el 1. Entre su lectura y su escritura no se metió nadie.', { step: 10, mark: ['0:box.count'] }),
          M('On leaving the block, a gives the monitor back.', 'Al salir del bloque, a devuelve el monitor.', { step: 11, mark: ['0:box.monitor'] }),
          M('Now b can take it. It reads the 1 and writes a 2. With this lock, the result is 2 in any order.', 'Ahora b lo puede tomar. Lee el 1 y escribe un 2. Con este candado, el resultado es 2 en cualquier orden.', { step: 15, mark: ['0:box.count', '0:box.monitor'] }),
        ],
        B('Every object has a monitor. A synchronized method takes the one of its object; if it is static, the one of the class, which is another. It only protects if everybody asks for the same one. A Lock does the same by hand: lock, and unlock in a finally.', 'Todo objeto tiene un monitor. Un método synchronized toma el de su objeto; si es estático, el de la clase, que es otro. Solo protege si todos piden el mismo. Un Lock hace lo mismo a mano: lock, y unlock en un finally.'),
      ),
      F(
        B('Each one waits for the other', 'Cada uno espera al otro'),
        [
          M('The first thread takes the monitor of its x, one of the two cups.', 'El primer hilo toma el monitor de su x, una de las dos Cup.', { step: 9, mark: ['thread 1', '1:x.monitor'] }),
          M('The second one received the cups the other way round: it takes the other one. The latch makes each of them wait until both have theirs.', 'El segundo recibió las Cup al revés: toma la otra. El latch hace que cada uno espere hasta que los dos tengan la suya.', { step: 12, mark: ['thread 2', '2:x.monitor'] }),
          M('The second one asks for its y. The first one has it: BLOCKED.', 'El segundo pide su y. La tiene el primero: BLOCKED.', { step: 15, mark: ['thread 2', '2:y.monitor'] }),
          M('The first one asks for its y, and the second one has it. Neither can go on. The recording is cut here; the real program stays waiting.', 'El primero pide su y, y la tiene el segundo. Ninguno puede seguir. La grabación se corta acá; el programa real se queda esperando.', { end: true, mark: ['thread 1', 'thread 2', 'out'] }),
        ],
        B('That is a deadlock: each one has what the other one needs. Java does not prevent it and does not have to detect it. It is avoided by taking the locks always in the same order.', 'Eso es un deadlock: cada uno tiene lo que el otro necesita. Java no lo impide ni está obligado a detectarlo. Se evita tomando los candados siempre en el mismo orden.'),
      ),
    ],
    B('In the first scene, change the order and say what count ends up holding. In the second one, let each thread synchronize on an object of its own, and then use a Lock. In the third one, make both ask in the same order.', 'En la primera escena, cambiá el orden y decí cuánto vale count. En la segunda, hacé que cada hilo se sincronice sobre un objeto propio, y después usá un Lock. En la tercera, hacé que los dos pidan en el mismo orden.'),
    [
      Q(
        ASK,
        [B('A number from 2 to 6, not always the same', 'Un número de 2 a 6, no siempre el mismo'), prints('3'), prints('1'), prints('6')],
        3,
        B('incrementAndGet reads, adds and writes as one single step: no other thread gets in between. Three plus three, in any order.', 'incrementAndGet lee, suma y escribe como un solo paso: ningún otro hilo se mete en el medio. Tres más tres, en cualquier orden.'),
        [B('That would be so with an int and n++.', 'Sería así con un int y n++.'), B('Both threads use the same AtomicInteger.', 'Los dos hilos usan el mismo AtomicInteger.'), B('i is what each thread has of its own; n is one for both.', 'i es lo que cada hilo tiene propio; n es uno para los dos.'), null],
        'control/43/c1',
      ),
      Q(
        ASK,
        [R('Nothing: t waits for main, and main waits for t', 'Nada: t espera a main, y main espera a t', { kind: 'timeout', out: '' }), R('all, and then main', 'all, y después main', { kind: 'prints', out: 'all\nmain\n' }), R('main, and then all', 'main, y después all', { kind: 'prints', out: 'main\nall\n' }), R('It throws an IllegalMonitorStateException', 'Tira una IllegalMonitorStateException', { kind: 'throws', exception: 'java.lang.IllegalMonitorStateException' })],
        1,
        B('main has the monitor of the object m. A static synchronized method takes the one of the class Main, which is free, so t does not wait.', 'main tiene el monitor del objeto m. Un método synchronized estático toma el de la clase Main, que está libre, así que t no espera.'),
        [B('It would be so if the method all were not static and were called on m.', 'Sería así si all no fuera estático y se lo llamara sobre m.'), null, B('main waits in join until t ends.', 'main espera en join hasta que termina t.'), B('Nobody gives back a monitor that they do not have.', 'Nadie devuelve un monitor que no tiene.')],
        'control/43/c2',
      ),
      Q(
        ASK,
        [R('It throws an IllegalMonitorStateException', 'Tira una IllegalMonitorStateException', { kind: 'throws', exception: 'java.lang.IllegalMonitorStateException' }), prints('unlocked'), prints('caught'), noCompile],
        0,
        B('unlock can only be called by the thread that has the lock, and nobody took it. The exception is not an IllegalStateException, so the catch lets it through.', 'unlock lo puede llamar solo el hilo que tiene el lock, y nadie lo tomó. La excepción no es una IllegalStateException, así que el catch la deja pasar.'),
        [null, B('Giving back what you do not have is not ignored.', 'Devolver lo que no se tiene no se ignora.'), B('The names look alike, but one does not extend the other.', 'Los nombres se parecen, pero una no extiende a la otra.'), B('The compiler does not follow who has the lock.', 'El compilador no sigue quién tiene el lock.')],
        'control/43/c3',
      ),
    ],
    [
      OPEN,
      S(
        B('A race', 'Una carrera'),
        B('Two threads add one a hundred thousand times each, with nothing in between. Run it several times.', 'Dos hilos suman uno cien mil veces cada uno, sin nada de por medio. Corrélo varias veces.'),
        'cat lessons/43/Race.java\njava lessons/43/Race.java\njava lessons/43/Race.java\njava lessons/43/Race.java',
        B('The line with the ~ is a number up to 200000, and it can be another one each time. Never more than 200000: that is the second line, and it is always false. If you get 200000, nothing was fixed: that time no update was lost.', 'La línea con el ~ es un número hasta 200000, y puede ser otro cada vez. Nunca más de 200000: esa es la segunda línea, y da siempre false. Si te da 200000, no se arregló nada: esa vez no se perdió ninguna actualización.'),
      ),
      S(
        B('The same, synchronized', 'Lo mismo, sincronizado'),
        B('Now the one that adds is a synchronized method. It is static: say whose monitor it takes.', 'Ahora el que suma es un método synchronized. Es estático: decí de quién es el monitor que toma.'),
        'cat lessons/43/Sync.java\njava lessons/43/Sync.java',
        B('count: 200000, every time. The monitor is the one of the class Sync, the same for both threads.', 'count: 200000, siempre. El monitor es el de la clase Sync, el mismo para los dos hilos.'),
      ),
      S(
        B('Without a lock', 'Sin candado'),
        B('An AtomicInteger instead of an int. Look at what replaced count++.', 'Un AtomicInteger en vez de un int. Mirá qué reemplazó a count++.'),
        'cat lessons/43/Atomic.java\njava lessons/43/Atomic.java',
        B('count: 200000. incrementAndGet is atomic. Two atomic calls in a row, a get and then a set, would not be: something can get in between.', 'count: 200000. incrementAndGet es atómica. Dos llamadas atómicas seguidas, un get y después un set, no lo serían juntas: algo se puede meter en el medio.'),
      ),
      S(
        B('A deadlock', 'Un deadlock'),
        B('Each thread takes one of the two objects and asks for the other one. timeout cuts it after five seconds, because it does not end by itself.', 'Cada hilo toma uno de los dos objetos y pide el otro. timeout lo corta a los cinco segundos, porque solo no termina.'),
        'cat lessons/43/Dead.java\ntimeout 5 java lessons/43/Dead.java',
        B('main ends, and the line "never" does not come out. main did end: the ones that are left are a and b.', 'main ends, y la línea "never" no sale. main sí terminó: los que quedan son a y b.'),
        V('In the last step the circle is complete: the monitor of LEFT belongs to a, the one of RIGHT to b, and each one is BLOCKED asking for the other. main is TERMINATED, and it makes no difference.', 'En el último paso el círculo está completo: el monitor de LEFT es de a, el de RIGHT es de b, y cada uno está BLOCKED pidiendo el otro. main está TERMINATED, y no cambia nada.', '43/Dead.java', { end: true, mark: ['thread 1', 'thread 2'] }, { 'Dead.LEFT.monitor': 'a', 'Dead.RIGHT.monitor': 'b', 'thread a': 'BLOCKED', 'thread b': 'BLOCKED', 'thread main': 'TERMINATED' }),
      ),
      S(
        B('See it from outside', 'Verlo desde afuera'),
        B('The same program in the background, and jstack, a tool of the JDK, asks it what its threads are doing. Then it is stopped.', 'El mismo programa en segundo plano, y jstack, una herramienta del JDK, le pregunta qué están haciendo sus hilos. Después se lo detiene.'),
        'timeout 20 java lessons/43/Dead.java &\nsleep 4\njstack $(pgrep -x java) | grep -A 9 "Found one"\nkill $!',
        B('Found one Java-level deadlock, with the two threads: "a" waits for an object that "b" holds, and "b" for one that "a" holds. The numbers change each time.', 'Found one Java-level deadlock, con los dos hilos: "a" espera un objeto que tiene "b", y "b", uno que tiene "a". Los números cambian cada vez.'),
      ),
      S(
        B('Giving back twice', 'Devolver dos veces'),
        B('A lock that is taken once and given back twice.', 'Un lock que se toma una vez y se devuelve dos.'),
        'cat lessons/43/NotMine.java\njava lessons/43/NotMine.java',
        B('taken and given back, and then IllegalMonitorStateException on line 10. That is why unlock goes in a finally right after lock: once for each time it was taken.', 'taken and given back, y después IllegalMonitorStateException en la línea 10. Por eso unlock va en un finally justo después de lock: una vez por cada vez que se tomó.'),
      ),
      check(43, 5),
      LEAVE,
    ],
    'jls-17',
  );

  // 44 Tasks and executors
  add(
    'executors',
    'task-queue',
    [
      F(
        B('A queue and a few threads', 'Una cola y pocos hilos'),
        [
          M('Three tasks for two threads: the third one waits in the queue. submit has already returned three Future, still empty.', 'Tres tareas para dos hilos: la tercera espera en la cola. submit ya devolvió tres Future, todavía vacíos.', { after: 13, mark: ['0:pool.queue', '0:c->'] }),
          M('c.get() asks for the result of the third one. It is not there yet, so main waits.', 'c.get() pide el resultado de la tercera. Todavía no está, así que main espera.', { step: 6, mark: ['thread 0', '0:c->'] }),
          M('thread-1 ended the first task: its Future has the 2. And the same thread takes the next one from the queue.', 'thread-1 terminó la primera tarea: su Future tiene el 2. Y el mismo hilo toma la siguiente de la cola.', { step: 9, mark: ['0:a.value', '0:pool.queue', 'thread 1'] }),
          M('The third one is done, and main can go on. The second one has not run a single line yet: this order was chosen, and another run can give another.', 'La tercera está lista, y main puede seguir. La segunda todavía no corrió ni una línea: este orden se eligió, y otra corrida puede dar otro.', { step: 12, mark: ['0:c.value', '0:b.value'] }),
          M('get returns the 6, whatever the order was.', 'get devuelve el 6, haya sido cual haya sido el orden.', { step: 16, mark: ['out'] }),
        ],
        B('An executor separates the task from the thread: you hand over tasks, and it decides who runs them. A Runnable gives no result; a Callable returns one, and can throw checked exceptions. Executors makes them: with a fixed number of threads, with a single one, with as many as needed, or with one virtual thread per task.', 'Un ejecutor separa la tarea del hilo: vos entregás tareas, y él decide quién las corre. Un Runnable no da resultado; un Callable devuelve uno, y puede tirar excepciones verificadas. Los hace Executors: con una cantidad fija de hilos, con uno solo, con los que hagan falta, o con un hilo virtual por tarea.'),
      ),
      F(
        B('What get gives', 'Lo que da get'),
        [
          M('The Future is empty, and main waits in get.', 'El Future está vacío, y main espera en get.', { step: 6, mark: ['thread 0', '0:f.value'] }),
          M('The task ended: its result, 2, is in the box.', 'La tarea terminó: su resultado, 2, está en la caja.', { step: 7, mark: ['0:f.value'] }),
          M('get takes it out, and main prints it.', 'get lo saca, y main lo imprime.', { step: 8, mark: ['out'] }),
        ],
        B('When a task throws, the exception stays in its Future. get throws an ExecutionException, with the original one as its cause: that is the one to catch. get also declares InterruptedException, because it waits.', 'Cuando una tarea tira, la excepción queda en su Future. get tira una ExecutionException, con la original como causa: esa es la que hay que capturar. get declara también InterruptedException, porque espera.'),
      ),
      F(
        B('Closing', 'Cerrar'),
        [
          M('shutdown arrives with one task already in its thread and another one in the queue. From here on it takes no more, but it forgets none of the ones it has.', 'shutdown llega con una tarea ya en su hilo y otra en la cola. Desde acá no toma más, pero no se olvida de ninguna de las que tiene.', { after: 11, mark: ['0:pool->', '0:pool.queue'] }),
          M('shutdown does not wait: main goes on and ends. The thread of the pool is not a daemon, so the program goes on.', 'shutdown no espera: main sigue y termina. El hilo del pool no es daemon, así que el programa sigue.', { step: 7, mark: ['thread 0', 'thread 1'] }),
          M('The task that was in the queue runs too.', 'La de la cola también corre.', { step: 12, mark: ['1:n'] }),
          M('There is nothing left to do: the thread ends, and the program with it.', 'No queda nada que hacer: termina el hilo, y con él el programa.', { end: true, mark: ['thread 1', 'out'] }),
        ],
        B('An executor has to be closed. shutdown does not wait: awaitTermination and close do. shutdownNow, besides, tries to stop the ones that are running and returns the ones that never started.', 'Un ejecutor hay que cerrarlo. shutdown no espera: los que esperan son awaitTermination y close. shutdownNow, además, intenta parar las que están corriendo y devuelve las que no llegaron a empezar.'),
      ),
    ],
    B('In the first scene, leave a single thread and follow the queue. In the second one, make the task fail, and say what the box is going to hold. In the third one, forget the shutdown, and then close too soon.', 'En la primera escena, dejá un solo hilo y seguí la cola. En la segunda, hacé que la tarea falle, y decí qué va a tener la caja. En la tercera, olvidate del shutdown, y después cerrá demasiado pronto.'),
    [
      Q(
        ASK,
        [prints('arithmetic'), R('It throws an ArithmeticException', 'Tira una ArithmeticException', { kind: 'throws', exception: 'java.lang.ArithmeticException' }), prints('execution'), noCompile],
        2,
        B('The exception was thrown in the thread of the pool and stayed in the Future. What get throws is an ExecutionException, which carries it as its cause.', 'La excepción se tiró en el hilo del pool y quedó en el Future. Lo que tira get es una ExecutionException, que la lleva como causa.'),
        [B('The ArithmeticException is inside: getCause gives it.', 'La ArithmeticException está adentro: la da getCause.'), B('main does not divide. It only asks for the result.', 'main no divide. Solo pide el resultado.'), null, B('The two catch blocks are of classes that do not extend each other, so the order is free.', 'Los dos catch son de clases que no se extienden entre sí, así que el orden es libre.')],
        'control/44/c1',
      ),
      Q(
        ASK,
        [prints('3'), R('It throws a RejectedExecutionException', 'Tira una RejectedExecutionException', { kind: 'throws', exception: 'java.util.concurrent.RejectedExecutionException' }), R('It throws a CancellationException', 'Tira una CancellationException', { kind: 'throws', exception: 'java.util.concurrent.CancellationException' }), R('Nothing: get waits for ever', 'Nada: get espera para siempre', { kind: 'timeout', out: '' })],
        0,
        B('shutdown accepts no new tasks, but runs the ones it already had, also the ones in the queue: 1 + 2.', 'shutdown no acepta tareas nuevas, pero corre las que ya tenía, también las de la cola: 1 + 2.'),
        [null, B('That is for a submit after shutdown. These two came before.', 'Eso es para un submit después de shutdown. Estos dos llegaron antes.'), B('shutdown cancels nothing.', 'shutdown no cancela nada.'), B('Both tasks end, so both Future are filled.', 'Las dos tareas terminan, así que los dos Future se llenan.')],
        'control/44/c2',
      ),
      Q(
        ASK,
        [prints('hi'), B('Nothing, and the program ends', 'Nada, y el programa termina'), R('It throws a NullPointerException', 'Tira una NullPointerException', { kind: 'throws', exception: 'java.lang.NullPointerException' }), noCompile],
        3,
        B('execute returns nothing: it is void. The one that returns a Future is submit.', 'execute no devuelve nada: es void. El que devuelve un Future es submit.'),
        [B('It would be so with submit, or without the variable.', 'Sería así con submit, o sin la variable.'), B('Before running it has to compile.', 'Antes de correr tiene que compilar.'), B('A void is not a null: there is no value.', 'Un void no es un null: no hay valor.'), null],
        'control/44/c3',
      ),
    ],
    [
      OPEN,
      S(
        B('With a result and without one', 'Con resultado y sin él'),
        B('A Runnable and a Callable handed over with submit. What does get give for a task that returns nothing?', 'Un Runnable y un Callable entregados con submit. ¿Qué da get para una tarea que no devuelve nada?'),
        'cat lessons/44/Submit.java\njava lessons/44/Submit.java',
        B('null for the Runnable and 42 for the Callable. The first line comes out before, because main waits in the first get. A block that only throws, as in () -> { throw new Exception(); }, goes into submit as a Callable, so the exception can be a checked one.', 'null para el Runnable y 42 para el Callable. La primera línea sale antes, porque main espera en el primer get. Un bloque que solo tira una excepción, como en () -> { throw new Exception(); }, entra en submit como Callable, así que la excepción puede ser verificada.'),
        V('submit gives the Future at once, and it is empty. main gets to the get of line 12 before the task ends, and that is why it is WAITING. With the second task, the Future in the drawing goes from empty to 42.', 'submit da el Future enseguida, y está vacío. main llega al get de la línea 12 antes de que la tarea termine, y por eso está en WAITING. Con la segunda tarea, el Future del dibujo pasa de vacío a 42.', '44/Submit.java', { step: 5, mark: ['first->', 'thread 0'] }, { 'main.first.value': 'empty', 'thread main': 'WAITING' }),
      ),
      S(
        B('All together', 'Todas juntas'),
        B('invokeAll hands over a list of tasks and waits until all of them are done. Run it several times.', 'invokeAll entrega una lista de tareas y espera a que terminen todas. Corrélo varias veces.'),
        'cat lessons/44/All.java\njava lessons/44/All.java\njava lessons/44/All.java',
        B('Which thread runs each one, and in what order, can change: they are the lines with ~. The three of the results do not: true one, true two, true three, in the order of the list.', 'Qué hilo corre cada una, y en qué orden, puede cambiar: son las líneas con ~. Las tres de los resultados no: true one, true two, true three, en el orden de la lista.'),
      ),
      S(
        B('A task that fails', 'Una tarea que falla'),
        B('The task throws a NumberFormatException. Say what main catches.', 'La tarea tira una NumberFormatException. Decí qué captura main.'),
        'cat lessons/44/Fails.java\njava lessons/44/Fails.java',
        B('get threw ExecutionException, because of NumberFormatException. Make the catch one of NumberFormatException: it no longer compiles, because ExecutionException is checked.', 'get threw ExecutionException, because of NumberFormatException. Cambiá el catch por uno de NumberFormatException: ya no compila, porque ExecutionException es verificada.'),
      ),
      S(
        B('Too late', 'Demasiado tarde'),
        B('One task before shutdown and another one after.', 'Una tarea antes de shutdown y otra después.'),
        'cat lessons/44/Late.java\njava lessons/44/Late.java',
        B('submitted after: rejected, and then submitted before: it runs. The rejection comes out at once, in submit.', 'submitted after: rejected, y después submitted before: it runs. El rechazo sale enseguida, en el submit.'),
      ),
      S(
        B('The program that does not end', 'El programa que no termina'),
        B('There is no shutdown. main ends, the task ended, and timeout has to cut it.', 'No hay shutdown. main termina, la tarea terminó, y lo tiene que cortar timeout.'),
        'cat lessons/44/Open.java\ntimeout 5 java lessons/44/Open.java',
        B('the task ended, main ends, and nothing else until the cut. The thread of the pool waits for another task. Put a pool.shutdown() at the end, and run it without timeout.', 'the task ended, main ends, y nada más hasta el corte. El hilo del pool espera otra tarea. Poné un pool.shutdown() al final, y corrélo sin timeout.'),
      ),
      S(
        B('Every so often', 'Cada tanto'),
        B('A task that repeats at a fixed rate, every 200 milliseconds. How long between the end of one and the start of the next?', 'Una tarea que se repite a ritmo fijo, cada 200 milisegundos. ¿Cuánto pasa entre el final de una y el inicio de la otra?'),
        'cat lessons/44/Rate.java\njava lessons/44/Rate.java',
        B('Three turns, more or less 200 ms apart: the numbers are never exact. scheduleAtFixedRate counts from start to start; scheduleWithFixedDelay waits that time after each end. If a task throws, it is not repeated any more.', 'Tres vueltas, separadas por unos 200 ms: los números no son nunca exactos. scheduleAtFixedRate cuenta de inicio a inicio; scheduleWithFixedDelay espera ese tiempo después de cada final. Si una tarea tira, no se repite más.'),
      ),
      check(44, 6),
      LEAVE,
    ],
    'api-executor-service',
  );

  // 45 Collections and streams with several threads
  add(
    'concurrent-collections',
    'stretches',
    [
      F(
        B('A list in stretches', 'Una lista en tramos'),
        [
          M('parallelStream splits the list into stretches. In this JDK main also works, beside a thread of the common pool: one has the 3, the other one the 2, each on its stack.', 'parallelStream parte la lista en tramos. En este JDK main también trabaja, al lado de un hilo del pool común: uno tiene el 3, el otro el 2, cada uno en su pila.', { step: 4, mark: ['0:n', '1:n'] }),
          M('main goes on with the 4. The order in which the elements go by is not the one of the list: this is one possible order, chosen to show it.', 'main sigue con el 4. El orden en que pasan los elementos no es el de la lista: este es uno posible, elegido para mostrarlo.', { step: 7, mark: ['0:n', '0:r'] }),
          M('The 1 also went to main. Who takes each stretch is decided on the way.', 'El 1 también le tocó a main. Quién toma cada tramo se decide sobre la marcha.', { step: 9, mark: ['0:n'] }),
          M('The partial sums are joined, and it gives 20, the same as with one thread: a sum can be grouped in any way.', 'Se juntan las sumas parciales, y da 20, lo mismo que con un solo hilo: una suma se puede agrupar de cualquier manera.', { after: 13, mark: ['out'] }),
        ],
        B('Parallel changes who does the work and in what order, not the result, if the operation allows it: it can be grouped in any way and touches nothing shared. forEach does not promise the order; forEachOrdered, findFirst and toList respect the one of the list.', 'En paralelo cambia quién hace el trabajo y en qué orden, no el resultado, si la operación lo permite: se puede agrupar de cualquier manera y no toca nada compartido. forEach no promete el orden; forEachOrdered, findFirst y toList respetan el de la lista.'),
      ),
      F(
        B('The start counts in each stretch', 'El inicio cuenta en cada tramo'),
        [
          M('Two stretches of one element, and each of them starts from the 10.', 'Dos tramos de un elemento, y cada uno arranca desde el 10.', { step: 3, mark: ['0:x', '1:x'] }),
          M('The two results are joined: 11 and 12. The 10 is already in both.', 'Se juntan los dos resultados: 11 y 12. El 10 ya está en los dos.', { step: 7, mark: ['1:x', '1:y'] }),
          M('It gives 23, and with one thread it would be 13.', 'Da 23, y con un solo hilo sería 13.', { after: 12, mark: ['out'] }),
        ],
        B('The starting value of reduce has to be one that changes nothing: 0 to add, 1 to multiply. If it is not, a parallel stream counts it once per stretch, and nobody promises how many there are: this JDK splits a list of two elements in two.', 'El valor inicial de reduce tiene que ser uno que no cambie nada: 0 para sumar, 1 para multiplicar. Si no, un stream paralelo lo cuenta una vez por tramo, y nadie promete cuántos hay: este JDK parte en dos una lista de dos elementos.'),
      ),
      F(
        B('Copy on write', 'Copiar al escribir'),
        [
          M('The for starts to go through the list: it goes over the array that the list has now, a and b.', 'El for empieza a recorrer la lista: va por el arreglo que la lista tiene ahora, a y b.', { step: 4, mark: ['0:list->', '0:s'] }),
          M('add does not touch that array: it makes another one, with one more box. The for goes on over the old one.', 'add no toca ese arreglo: hace otro, con una caja más. El for sigue por el viejo.', { step: 5, mark: ['0:list->'] }),
          M('In the second turn, the same: another array.', 'En la segunda vuelta, lo mismo: otro arreglo.', { step: 7, mark: ['0:list->'] }),
          M('There were two turns, the elements of the old array. The list ended up with four.', 'Fueron dos vueltas, los elementos del arreglo viejo. La lista quedó con cuatro.', { after: 13, mark: ['out'] }),
        ],
        B('CopyOnWriteArrayList is for lists that are read a lot and change little. ConcurrentHashMap takes several threads at once: merge and compute are atomic, and it does not accept null. Collections.synchronizedList protects each call, but going through it has to be synchronized by hand.', 'CopyOnWriteArrayList es para listas que se leen mucho y cambian poco. ConcurrentHashMap aguanta varios hilos a la vez: merge y compute son atómicos, y no acepta null. Collections.synchronizedList protege cada llamada, pero recorrerla hay que sincronizarlo a mano.'),
      ),
    ],
    B('In the first scene, change to a stream with one thread, and compare the order of the elements. In the second one, try the other two starts. In the third one, use an ArrayList. Before each one, say the last line.', 'En la primera escena, pasá a un stream de un solo hilo, y compará el orden de los elementos. En la segunda, probá los otros dos inicios. En la tercera, usá un ArrayList. Antes de cada una, decí la última línea.'),
    [
      Q(
        ASK,
        [prints('9'), prints('8'), B('8 or 9: it depends on which thread gets there first', '8 o 9: depende de qué hilo llegue primero'), prints('5')],
        1,
        B('findFirst gives the first element that passes the filter, in the order of the list, also in parallel. The one that can give any is findAny.', 'findFirst da el primero en el orden de la lista que pasa el filtro, también en paralelo. El que puede dar cualquiera es findAny.'),
        [B('9 passes the filter, but 8 comes before.', '9 pasa el filtro, pero 8 está antes.'), null, B('That would be findAny. findFirst waits to know that there is none before.', 'Eso sería findAny. findFirst espera a saber que no hay otro antes.'), B('5 is not greater than 5.', '5 no es mayor que 5.')],
        'control/45/c1',
      ),
      Q(
        ASK,
        [prints('2'), R('It throws a ConcurrentModificationException', 'Tira una ConcurrentModificationException', { kind: 'throws', exception: 'java.util.ConcurrentModificationException' }), R('The for never ends', 'El for no termina nunca', { kind: 'timeout', out: '' }), prints('4')],
        3,
        B('The for goes over the array there was when it started, with two elements: two turns and two add.', 'El for va por el arreglo que había al empezar, con dos elementos: dos vueltas y dos add.'),
        [B('The add calls do change the list: what does not change is what the for sees.', 'Los add sí cambian la lista: lo que no cambia es lo que ve el for.'), B('That is an ArrayList. The iterator of this list never throws it.', 'Eso es un ArrayList. El iterador de esta lista no la tira nunca.'), B('The new elements are in another array, and the for does not get to them.', 'Los elementos nuevos están en otro arreglo, y el for no llega a ellos.'), null],
        'control/45/c2',
      ),
      Q(
        ASK,
        [B('A number up to 4, not always the same', 'Un número hasta 4, no siempre el mismo'), prints('0'), prints('4'), R('It throws a ConcurrentModificationException', 'Tira una ConcurrentModificationException', { kind: 'throws', exception: 'java.util.ConcurrentModificationException' })],
        2,
        B('Each add is protected by the wrapper, so none is lost, and forEach returns when all are done. What is not promised is the order inside the list.', 'A cada add lo protege el envoltorio, así que no se pierde ninguno, y forEach vuelve cuando están todos. Lo que no está prometido es el orden adentro de la lista.'),
        [B('It could be so with the ArrayList alone, without the wrapper.', 'Podría ser así con el ArrayList solo, sin el envoltorio.'), B('forEach is a terminal operation: it runs at once, and main waits for it.', 'forEach es una operación terminal: corre en el momento, y main la espera.'), null, B('Nobody is going through out while it changes.', 'Nadie está recorriendo out mientras cambia.')],
        'control/45/c3',
      ),
    ],
    [
      OPEN,
      S(
        B('The order of a parallel forEach', 'El orden de un forEach en paralelo'),
        B('The same list three times in parallel: forEach, forEachOrdered and toList. Run it several times.', 'La misma lista tres veces en paralelo: forEach, forEachOrdered y toList. Corrélo varias veces.'),
        'cat lessons/45/Order.java\njava lessons/45/Order.java\njava lessons/45/Order.java',
        B('The six lines with ~ can come out in any order. The other two do not change: 1 2 3 4 5 6 and [1, 4, 9, 16, 25, 36].', 'Las seis líneas con ~ pueden salir en cualquier orden. Las otras dos no cambian: 1 2 3 4 5 6 y [1, 4, 9, 16, 25, 36].'),
      ),
      S(
        B('A start that is not neutral', 'Un inicio que no es neutro'),
        B('Two reduce from 0 and two from 10. Say the four results.', 'Dos reduce desde 0 y dos desde 10. Decí los cuatro resultados.'),
        'cat lessons/45/Seed.java\njava lessons/45/Seed.java',
        B('3, 3, 13 and 23. The 23 is what this JDK gives with two elements: the API only promises the same result when the start changes nothing. For 13, add the 10 outside.', '3, 3, 13 y 23. El 23 es lo que da este JDK con dos elementos: la API solo promete el mismo resultado cuando el inicio no cambia nada. Para 13, sumá el 10 afuera.'),
      ),
      S(
        B('Adding while you go through it', 'Agregar mientras se recorre'),
        B('The same loop over two lists: a CopyOnWriteArrayList and an ArrayList.', 'El mismo bucle sobre dos listas: una CopyOnWriteArrayList y un ArrayList.'),
        'cat lessons/45/Copy.java\njava lessons/45/Copy.java\njava lessons/45/Plain.java',
        B('The first one, [a, b, a!, b!]. The second one, ConcurrentModificationException on line 7. There was a single thread in both. The iterator of a CopyOnWriteArrayList only reads the array there was when it was created: its remove throws UnsupportedOperationException.', 'La primera, [a, b, a!, b!]. La segunda, ConcurrentModificationException en la línea 7. En las dos había un solo hilo. El iterador de una CopyOnWriteArrayList solo lee el arreglo que había cuando se creó: su remove tira UnsupportedOperationException.'),
        V('Each add makes another array inside the list: its version goes from 1 to 3, and at the end it has four boxes. The for took two turns, not four, because it kept walking the array there was when it started.', 'Cada add hace otro arreglo adentro de la lista: su versión va de 1 a 3, y al final tiene cuatro cajas. El for dio dos vueltas, no cuatro, porque siguió recorriendo el arreglo que había cuando empezó.', '45/Copy.java', { after: [8, 2], mark: ['list->'] }, { 'main.list.version': '3', 'main.list.size': '4', 'main.list[2]': '"a!"' }),
      ),
      S(
        B('Three that several threads fill', 'Tres que llenan varios hilos'),
        B('Two threads add fifty thousand times each to an ArrayList, to a synchronized wrapper and to a ConcurrentHashMap. Which of the three can you trust?', 'Dos hilos agregan cincuenta mil veces cada uno a un ArrayList, a un envoltorio sincronizado y a un ConcurrentHashMap. ¿En cuál de los tres podés confiar?'),
        'cat lessons/45/Fill.java\njava lessons/45/Fill.java\njava lessons/45/Fill.java',
        B('synchronizedList: 100000 and {turns=100000}, always. The line with the ~ is the ArrayList: a number up to 100000, and it can be another one each time.', 'synchronizedList: 100000 y {turns=100000}, siempre. La línea con el ~ es el ArrayList: un número hasta 100000, y puede ser otro cada vez.'),
      ),
      check(45, 5),
      LEAVE,
    ],
    'api-copy-on-write',
  );

  // 46 Bytes and characters
  add(
    'io-streams',
    'nested-streams',
    [
      F(
        B('A byte is not a character', 'Un byte no es un carácter'),
        [
          M('The file holds one character, ñ. In UTF-8 it takes two bytes: 195 and 177.', 'El archivo tiene un carácter, la ñ. En UTF-8 ocupa dos bytes: 195 y 177.', { after: 6, mark: ['#a.txt', '#in'] }),
          M('read of an InputStream gives one byte, as an int from 0 to 255: the first half of the ñ.', 'read de un InputStream da un byte, como un int de 0 a 255: la primera mitad de la ñ.', { after: 7, mark: ['one'] }),
          M('The third read gives -1: there is nothing left. That is why it returns an int and not a byte.', 'El tercer read da -1: no queda nada. Por eso devuelve un int y no un byte.', { after: 9, mark: ['two', 'three'] }),
        ],
        B('InputStream and OutputStream move bytes; Reader and Writer move characters. In both, read() returns an int, and -1 is the end. An InputStreamReader turns bytes into characters with a charset: if you give none, the default one, which is UTF-8 unless it was changed when the JVM started.', 'InputStream y OutputStream mueven bytes; Reader y Writer mueven caracteres. En los dos, read() devuelve un int, y -1 es el final. Un InputStreamReader convierte bytes en caracteres con un charset: si no le das ninguno, el que hay por defecto, que es UTF-8 salvo que se haya cambiado al arrancar la JVM.'),
      ),
      F(
        B('One inside the other', 'Uno adentro del otro'),
        [
          M('Three objects. The FileInputStream takes bytes from the file, the InputStreamReader turns them into characters, and the BufferedReader gives lines.', 'Tres objetos. El FileInputStream saca bytes del archivo, el InputStreamReader los convierte en caracteres y el BufferedReader da líneas.', { after: 8, mark: ['#lines', '#ch', '#in'] }),
          M('You ask only the one outside. readLine gives uno, without the end of line, and the buffer already holds the other 4 characters.', 'Solo le pedís al de afuera. readLine da uno, sin el fin de línea, y el buffer ya retiene los otros 4 caracteres.', { after: 9, mark: ['line->', '#lines'] }),
          M('Closing the one outside closes the three.', 'Cerrar el de afuera cierra los tres.', { after: 11, mark: ['#lines', '#ch', '#in'] }),
        ],
        B('Each one takes the one it wraps in its constructor, and closing the outer one closes the inner one. In a try with resources, naming the outer one is enough. readLine returns null when there are no more lines.', 'Cada uno recibe en su constructor al que envuelve, y cerrar el de afuera cierra al de adentro. En un try con recursos alcanza con nombrar el de afuera. readLine devuelve null cuando no hay más líneas.'),
      ),
      F(
        B('What stays in the buffer', 'Lo que queda en el buffer'),
        [
          M('write has returned, and the file is still empty: the 3 characters are in the buffer.', 'write ya volvió, y el archivo sigue vacío: los 3 caracteres están en el buffer.', { after: 8, mark: ['#out', '#out.txt'] }),
          M('flush pushes them to the file.', 'flush los empuja hasta el archivo.', { after: 9, mark: ['#out.txt'] }),
          M('close does the same before closing: the other 7 also arrive.', 'close hace lo mismo antes de cerrar: también llegan los otros 7.', { after: 11, mark: ['#out.txt', '#out'] }),
        ],
        B('What is written goes to the buffer, and gets to its place when the buffer fills up, with flush or with close. If you forget both, it can be lost, and nobody says so. PrintWriter does not throw either when it fails: you have to ask checkError().', 'Lo que se escribe va al buffer, y llega a destino cuando el buffer se llena, con flush o con close. Si te olvidás de los dos, se puede perder, y nadie avisa. PrintWriter tampoco tira cuando falla: hay que preguntarle a checkError().'),
      ),
    ],
    B('In the first scene, change to FileReader, and say what the first read gives. In the second one, close the inner stream before reading. In the third one, forget to close, and then write with nobody listening.', 'En la primera escena, pasá a FileReader, y decí qué da el primer read. En la segunda, cerrá el de adentro antes de leer. En la tercera, olvidate de cerrar, y después escribí cuando ya no hay nadie del otro lado.'),
    [
      Q(
        ASK,
        [prints('s'), prints('115'), R('It throws an IOException', 'Tira una IOException', { kind: 'throws', exception: 'java.io.IOException' }), noCompile],
        3,
        B('read() returns an int, so that -1 fits. An int does not go into a char without a cast.', 'read() devuelve un int, para que quepa el -1. Un int no entra en un char sin un cast.'),
        [B('It would be so with a cast: char c = (char) in.read().', 'Sería así con un cast: char c = (char) in.read().'), B('It would be so with int c.', 'Sería así con int c.'), B('There is something to read, and besides the program does not get to run.', 'Hay algo para leer, y además el programa no llega a correr.'), null],
        'control/46/c1',
      ),
      Q(
        ASK,
        [prints('closed\nend'), prints('end'), prints('end\nclosed'), R('It throws an IOException', 'Tira una IOException', { kind: 'throws', exception: 'java.io.IOException' })],
        0,
        B('close() of the outer one calls close() of the one it wraps, right then.', 'close() del de afuera llama a close() del que envuelve, en ese momento.'),
        [null, B('Nobody closes the Pipe by its name, but the one that wraps it does.', 'Nadie cierra el Pipe por su nombre, pero lo cierra el que lo envuelve.'), B('It does not wait for the end of the program: close() of the Pipe runs inside in.close().', 'No espera al final del programa: close() del Pipe corre adentro de in.close().'), B('Closing one that is open does not throw.', 'Cerrar uno que está abierto no tira.')],
        'control/46/c2',
      ),
      Q(
        ASK,
        [prints('2'), prints('1'), prints('0'), prints('8192')],
        2,
        B('The two bytes are in the buffer of o. Without flush or close, none has reached in.', 'Los dos bytes están en el buffer de o. Sin flush ni close, ninguno llegó a in.'),
        [B('It would be 2 after o.flush() or o.close().', 'Sería 2 después de o.flush() o de o.close().'), B('The buffer does not pass them on one at a time: it keeps them together.', 'El buffer no los pasa de a uno: los guarda juntos.'), null, B('That could be the size of the buffer, but size() counts what got to in.', 'Ese podría ser el tamaño del buffer, pero size() cuenta lo que llegó a in.')],
        'control/46/c3',
      ),
    ],
    [
      OPEN,
      S(
        B('Copy bytes with a box', 'Copiá bytes con una caja'),
        B('It writes 10 bytes and copies them with an array of 4. Before running it, say how many turns the loop takes.', 'Escribe 10 bytes y los copia con un arreglo de 4. Antes de correrlo, decí cuántas vueltas da el bucle.'),
        'cat lessons/46/Copy.java\njava lessons/46/Copy.java',
        B('4, 4 and 2. read(box) returns how many it left in the array, and -1 at the end: that is why write takes n and not the whole array. In the copy, 10.', '4, 4 y 2. read(box) devuelve cuántos dejó en el arreglo, y -1 al final: por eso write lleva n y no el arreglo entero. En la copia, 10.'),
      ),
      S(
        B('Write lines and read them', 'Escribí líneas y leelas'),
        B('Two lines go out through a BufferedWriter and come back through a BufferedReader. One has an accent.', 'Dos líneas salen por un BufferedWriter y vuelven por un BufferedReader. Una lleva acento.'),
        'cat lessons/46/Lines.java\njava lessons/46/Lines.java\nwc -c days.txt',
        B('lunes: 5 and miércoles: 9. They are characters, without the end of line. wc says 17 bytes: 14 characters, one of them of two bytes, and the two ends of line.', 'lunes: 5 y miércoles: 9. Son caracteres, sin el fin de línea. wc dice 17 bytes: 14 caracteres, uno de ellos de dos bytes, y los dos fines de línea.'),
      ),
      S(
        B('The same bytes, two charsets', 'Los mismos bytes, dos charsets'),
        B('The 4 bytes of año, read twice.', 'Los 4 bytes de año, leídos dos veces.'),
        'cat lessons/46/Charsets.java\njava lessons/46/Charsets.java',
        B('3 characters in UTF-8 and 4 in ISO-8859-1. There is no error: with the wrong charset, two other characters come out in the place of the ñ.', '3 caracteres en UTF-8 y 4 en ISO-8859-1. No hay error: con el charset equivocado, en el lugar de la ñ salen otros dos caracteres.'),
      ),
      S(
        B('When it reaches the other side', 'Cuándo llega al otro lado'),
        B('One byte, flush, another byte and close. Say the three numbers.', 'Un byte, flush, otro byte y close. Decí los tres números.'),
        'cat lessons/46/Buffer.java\njava lessons/46/Buffer.java',
        B('0, 1 and 2. After write there is nothing inside yet; flush and close push it.', '0, 1 y 2. Después de write todavía no hay nada adentro; flush y close lo empujan.'),
        V('One stream inside the other. After line 9 the A is in the buffer of the one outside, and the one inside has nothing. flush pushes it, and in line 14 it is close who does it with the B.', 'Un flujo adentro del otro. Después de la línea 9 la A está en el buffer del de afuera, y el de adentro no tiene nada. flush la empuja, y en la línea 14 el que lo hace con la B es close.', '46/Buffer.java', { after: 9, mark: ['#outside', '#inside'] }, { 'main.outside.wraps': 'ByteArrayOutputStream' }),
      ),
      S(
        B('A PrintWriter that keeps quiet', 'Un PrintWriter que se calla'),
        B('Broken fails in every write. First through a PrintWriter, and then without it.', 'Broken falla en cada write. Primero a través de un PrintWriter, y después sin él.'),
        'cat lessons/46/Quiet.java\njava lessons/46/Quiet.java',
        B('println does not throw, and checkError says true. The second time, the IOException gets to main: disk full.', 'println no tira, y checkError dice true. La segunda vez, la IOException llega a main: disk full.'),
      ),
      S(
        B('A console that is not there', 'Una consola que no está'),
        B('Here the input does not come from the keyboard but from a file. Then run it without the <, and answer it yourself.', 'Acá la entrada no viene del teclado sino de un archivo. Después corrélo sin el <, y contestale vos.'),
        'cat lessons/46/Ask.java\njava lessons/46/Ask.java < lessons/46/data/Ask.in',
        B('there is no console, and hello, Ana. System.console() returned null, and System.in is there all the same. Without the < there is a console, and it asks name?', 'there is no console, y hello, Ana. System.console() devolvió null, y System.in está igual. Sin el < hay consola, y pregunta name?'),
      ),
      check(46, 6),
      LEAVE,
    ],
    'api-java-io',
  );

  // 47 An object turned into bytes
  add(
    'serialization',
    'travelling-bytes',
    [
      F(
        B('The round trip', 'Ida y vuelta'),
        [
          M('One object with an array inside: two boxes joined by an arrow. An arrow is worth nothing outside this program.', 'Un objeto con un arreglo adentro: dos cajas unidas por una flecha. Una flecha no vale nada fuera de este programa.', { after: 7, mark: ['trip->', 'trip.days->'] }),
          M('writeObject turns into bytes the object and everything its arrows reach. In the bytes, the arrow is a mark: #1.', 'writeObject convierte en bytes el objeto y todo lo que alcanzan sus flechas. En los bytes, la flecha es una marca: #1.', { after: 10, mark: ['#0', '#1'] }),
          M('readObject makes two other boxes, with the same values.', 'readObject hace otras dos cajas, con los mismos valores.', { after: 14, mark: ['back->', 'back.days->'] }),
          M('That is why == gives false: it is another object.', 'Por eso == da false: es otro objeto.', { after: 15, mark: ['out'] }),
        ],
        B('Serializing writes the reachable graph, and reading it builds a new one. Each object travels once, even if two arrows reach it. readObject returns an Object: it needs a cast, and it declares ClassNotFoundException. Bytes that come from someone you do not trust are not read this way: the documentation itself warns about it.', 'Serializar escribe el grafo alcanzable, y leerlo arma uno nuevo. Cada objeto viaja una sola vez, aunque le lleguen dos flechas. readObject devuelve un Object: necesita un cast, y declara ClassNotFoundException. Bytes que vienen de alguien en quien no confiás no se leen así: lo advierte la propia documentación.'),
      ),
      F(
        B('What does not travel', 'Lo que no viaja'),
        [
          M('The key has two fields. pin is transient.', 'La llave tiene dos campos. pin es transient.', { after: 8, mark: ['card.number', 'card.pin'] }),
          M('Only number is in the bytes. pin was left out, and so was made, which is static: it belongs to the class and not to the object.', 'En los bytes está solo number. pin quedó afuera, y también made, que es static: es de la clase y no del objeto.', { after: 11, mark: ['#0'] }),
          M('On the way back, pin is 0. Its value did not travel, and its = 1234 does not run when reading.', 'A la vuelta, pin vale 0. Su valor no viajó, y su = 1234 no corre al leer.', { after: 16, mark: ['back.pin', 'back.number'] }),
        ],
        B('transient and static fields do not travel. A transient field comes back with the default value of its type: 0, false or null. A static one has whatever its class says at that moment.', 'Los campos transient y static no viajan. Un campo transient vuelve con el valor por defecto de su tipo: 0, false o null. Uno static tiene lo que diga su clase en ese momento.'),
      ),
      F(
        B('Whose constructor runs', 'El constructor de quién corre'),
        [
          M('House is Serializable, and its superclass Base is not. floor belongs to Base.', 'House es Serializable, y su superclase Base no. floor es de Base.', { after: 10, mark: ['house.floor', 'house.doors'] }),
          M('In the bytes there is only doors: what belongs to Base is not written.', 'En los bytes está solo doors: lo que es de Base no se escribe.', { after: 13, mark: ['#0'] }),
          M('When reading, the constructor of Base does run, and the one of House does not.', 'Al leer, el constructor de Base sí corre. El de House, no.', { step: 14, mark: ['stack'] }),
          M('floor is 1, what the constructor left. doors is 6, what the bytes had.', 'floor vale 1, lo que dejó el constructor. doors vale 6, lo que traían los bytes.', { after: 17, mark: ['back.floor', 'back.doors'] }),
        ],
        B('No constructor of a Serializable class runs when reading. The one that runs is the no-argument constructor of the first superclass that is not Serializable, and its fields come from there. And everything reachable has to be Serializable: if one object is not, NotSerializableException.', 'Al leer no corre ningún constructor de una clase Serializable. El que corre es el constructor sin argumentos de la primera superclase que no lo es, y sus campos salen de ahí. Y todo lo alcanzable tiene que ser Serializable: si un objeto no lo es, NotSerializableException.'),
      ),
    ],
    B('In the first scene, make two fields point at the same array. In the second one, take transient away. In the third one, make Base Serializable, and then put in a field of a class that is not. Before each one, say what there will be in the bytes.', 'En la primera escena, hacé que dos campos apunten al mismo arreglo. En la segunda, sacá transient. En la tercera, hacé Serializable a Base, y después poné un campo de una clase que no lo es. Antes de cada una, decí qué va a haber en los bytes.'),
    [
      Q(
        ASK,
        [prints('AB'), prints('nullB'), prints('B'), R('It throws a NotSerializableException', 'Tira una NotSerializableException', { kind: 'throws', exception: 'java.io.NotSerializableException' })],
        1,
        B('a is transient: it does not travel, and it comes back as null. Its = "A" does not run when reading. Joining null to a text writes null.', 'a es transient: no viaja, y vuelve en null. Su = "A" no corre al leer. Unir null a un texto escribe null.'),
        [B('That would be so if the initializer ran when reading.', 'Sería así si el inicializador corriera al leer.'), null, B('null joined to a text is not empty: it is the word null.', 'null unido a un texto no es vacío: es la palabra null.'), B('A transient field is not looked at. And String is Serializable.', 'Un campo transient no se mira. Y String es Serializable.')],
        'control/47/c1',
      ),
      Q(
        ASK,
        [prints('sent'), noCompile, prints('Main$Key'), R('It throws a NotSerializableException', 'Tira una NotSerializableException', { kind: 'throws', exception: 'java.io.NotSerializableException' })],
        3,
        B('Main is Serializable, but its field reaches a Key, which is not. It is found out on the way, when writing.', 'Main es Serializable, pero su campo alcanza una Key, que no lo es. Se descubre en el camino, al escribir.'),
        [B('sent would be reached if key were transient, or null.', 'A sent se llegaría si key fuera transient, o null.'), B('The compiler does not check it: writeObject takes any Object.', 'El compilador no lo controla: writeObject recibe cualquier Object.'), B('That is the message of the exception, not something the program prints.', 'Ese es el mensaje de la excepción, no algo que imprima el programa.'), null],
        'control/47/c2',
      ),
      Q(
        ASK,
        [prints('new end'), prints('new new end'), prints('end'), R('It throws an InvalidClassException', 'Tira una InvalidClassException', { kind: 'throws', exception: 'java.io.InvalidClassException' })],
        0,
        B('The constructor runs once, with new. When reading, the one that runs is the one of Object, the first class up that is not Serializable.', 'El constructor corre una vez, con new. Al leer, el que corre es el de Object, la primera clase hacia arriba que no es Serializable.'),
        [null, B('readObject makes another object, but it does not call the constructor of a Serializable class.', 'readObject hace otro objeto, pero no llama al constructor de una clase Serializable.'), B('There is a new Main() before writing.', 'Antes de escribir hay un new Main().'), B('A Serializable class does not need a constructor for this. The one that needs it is its superclass, when it is not Serializable.', 'Una clase Serializable no necesita un constructor para esto. Lo necesita su superclase, cuando no es Serializable.')],
        'control/47/c3',
      ),
    ],
    [
      OPEN,
      S(
        B('There and back', 'Ir y volver'),
        B('A loan with a book inside goes through an array of bytes. Say the two comparisons.', 'Un préstamo con un libro adentro pasa por un arreglo de bytes. Decí las dos comparaciones.'),
        'cat lessons/47/RoundTrip.java\njava lessons/47/RoundTrip.java',
        B('Dune 14, and false twice: the loan is another one, and so is its book. If writeObject gets an object that the same stream already wrote, only a mark goes: a change made in between does not travel, unless reset() was called before.', 'Dune 14, y dos veces false: el préstamo es otro, y su libro también. Si writeObject recibe un objeto que el mismo flujo ya escribió, va solo una marca: un cambio hecho en el medio no viaja, salvo que antes se haya llamado a reset().'),
        V('The panel opens the bytes: two objects travelled, and you wrote one. The Loan has the number of the row where its Book is, not an arrow. When it comes back there are two Loan and two Book on the heap, and no arrow joins the old ones with the new ones.', 'El panel abre los bytes: viajaron dos objetos, y vos escribiste uno. El Loan lleva el número de la fila donde está su Book, no una flecha. A la vuelta hay dos Loan y dos Book en el montón, y ninguna flecha une los viejos con los nuevos.', '47/RoundTrip.java', { after: 29, mark: ['#0', '#1'] }, { 'copy.bytes.sent': 'RoundTrip.Loan days=14 book=#1, RoundTrip.Book title="Dune"' }),
      ),
      S(
        B('What comes back empty', 'Lo que vuelve vacío'),
        B('Four fields: one normal, two transient and one static, which changes before reading.', 'Cuatro campos: uno normal, dos transient y uno static, que cambia antes de leer.'),
        'cat lessons/47/Fields.java\njava lessons/47/Fields.java',
        B('ana null 0 9. The 9 does not come from the file: it is the one the class has now.', 'ana null 0 9. El 9 no viene del archivo: es el que tiene la clase ahora.'),
      ),
      S(
        B('A superclass that is not Serializable', 'Una superclase que no es Serializable'),
        B('The two constructors print. Say which ones appear under read.', 'Los dos constructores imprimen. Decí cuáles aparecen debajo de read.'),
        'cat lessons/47/Parent.java\njava lessons/47/Parent.java',
        B('Under read there is only Plain(). That is why level goes back to 1, and size keeps its 5.', 'Debajo de read está solo Plain(). Por eso level vuelve a 1, y size conserva su 5.'),
      ),
      S(
        B('One that is not ready', 'Uno que no está listo'),
        B('The same class twice: first with its engine in null, and then with one.', 'La misma clase dos veces: primero con el motor en null, y después con uno.'),
        'cat lessons/47/NotReady.java\njava lessons/47/NotReady.java',
        B('The first one travels. The second one throws NotSerializableException: NotReady$Engine. What counts is the object that is there, not the type of the field.', 'El primero viaja. El segundo tira NotSerializableException: NotReady$Engine. Lo que cuenta es el objeto que hay, no el tipo del campo.'),
      ),
      S(
        B('A record is different', 'Un record es distinto'),
        B('The same trip, with a record.', 'El mismo viaje, con un record.'),
        'cat lessons/47/Records.java\njava lessons/47/Records.java',
        B('Under read the constructor does appear, with 3, 4. A record is always read through its canonical constructor. true false: equal, and another object.', 'Debajo de read sí aparece el constructor, con 3, 4. Un record se lee siempre con su constructor canónico. true false: igual, y otro objeto.'),
      ),
      check(47, 5),
      LEAVE,
    ],
    'api-serializable',
  );

  // 48 Paths and files
  add(
    'paths-and-files',
    'names-and-disk',
    [
      F(
        B('A Path is a row of names', 'Un Path es una fila de nombres'),
        [
          M('resolve puts one path behind another: docs, java, .., img, x.png. There is no docs folder in this program, and nothing happens: nobody looked at the disk.', 'resolve pone un camino detrás de otro: docs, java, .., img, x.png. En este programa no hay ninguna carpeta docs, y no pasa nada: nadie miró el disco.', { after: 6, mark: ['home->', 'a->'] }),
          M('normalize takes away java and the .. that goes back from it. a stays as it was: this is another Path.', 'normalize saca java y el .. que vuelve de ahí. a queda como estaba: este es otro Path.', { after: 7, mark: ['a->', 'b->'] }),
          M('relativize is the way from home to b: go up one, and then img, x.png.', 'relativize es el camino para ir de home a b: subir uno, y después img, x.png.', { after: 8, mark: ['home->', 'b->', 'c->'] }),
        ],
        B('A Path does not change: each method returns another one. If you resolve an absolute path, the first one does not count. relativize needs both to be absolute or both relative; if not, IllegalArgumentException.', 'Un Path no cambia: cada método devuelve otro. Si resolvés un camino absoluto, el primero no cuenta. relativize necesita que los dos sean absolutos o los dos relativos; si no, IllegalArgumentException.'),
      ),
      F(
        B('Files does touch the disk', 'Files sí toca el disco'),
        [
          M('Two paths, and the folder is still empty.', 'Dos caminos, y la carpeta sigue vacía.', { after: 8, mark: ['box->', 'a->'] }),
          M('createDirectory and writeString: now there are a folder and a file.', 'createDirectory y writeString: ahora hay una carpeta y un archivo.', { after: 10, mark: ['#box', '#box/a.txt'] }),
          M('copy leaves two. move takes the first one to another place, with another name.', 'copy deja dos. move se lleva el primero a otro lugar, con otro nombre.', { after: 12, mark: ['#c.txt', '#box/a.txt'] }),
          M('delete takes away the file, and then the folder, which is already empty.', 'delete saca el archivo, y después la carpeta, que ya está vacía.', { after: 14, mark: ['#box', '#c.txt'] }),
        ],
        B('copy and move throw FileAlreadyExistsException if the target is there, unless you pass REPLACE_EXISTING. delete throws NoSuchFileException if there is nothing, and DirectoryNotEmptyException if the folder has something; deleteIfExists returns false in the first case.', 'copy y move tiran FileAlreadyExistsException si el destino ya está, salvo que pases REPLACE_EXISTING. delete tira NoSuchFileException si no hay nada, y DirectoryNotEmptyException si la carpeta tiene algo; en el primer caso, deleteIfExists devuelve false.'),
      ),
      F(
        B('Walking a tree', 'Recorrer un árbol'),
        [
          M('Files.walk returns a Stream. It has not gone through the tree yet: it moves on as it is asked.', 'Files.walk devuelve un Stream. Todavía no recorrió el árbol: avanza a medida que le piden.', { after: 8, mark: ['all->', '#books'] }),
          M('The final operation goes through it: the folder itself, what it has, and what is inside its folders. sorted fixes the order.', 'La operación final lo recorre: la propia carpeta, lo que tiene, y lo que hay adentro de sus carpetas. sorted fija el orden.', { after: 10, mark: ['out'] }),
          M('On the way out of the try, the Stream closes: it had folders open.', 'Al salir del try, el Stream se cierra: tenía carpetas abiertas.', { after: 11, mark: ['line'] }),
        ],
        B('walk goes down to the bottom and includes the starting point; list stays on the first level and does not include it. Files.lines, walk, list and find return a lazy Stream with something open: they go in a try with resources.', 'walk baja hasta el fondo e incluye el punto de partida; list se queda en el primer nivel y no lo incluye. Files.lines, walk, list y find devuelven un Stream perezoso con algo abierto: van en un try con recursos.'),
      ),
    ],
    B('In the first scene, resolve a path that starts with /, and then forget to keep the result. In the second one, delete a folder with something inside, and copy over a file that is already there. In the third one, change to list, and say the lines.', 'En la primera escena, resolvé un camino que empieza con /, y después olvidate de guardar el resultado. En la segunda, borrá una carpeta con algo adentro, y copiá sobre un archivo que ya está. En la tercera, pasá a list, y decí las líneas.'),
    [
      Q(
        ASK,
        [prints('c/d'), prints('../../a/c/d'), prints('../c/d'), R('It throws an IllegalArgumentException', 'Tira una IllegalArgumentException', { kind: 'throws', exception: 'java.lang.IllegalArgumentException' })],
        2,
        B('They share a. From a/b you go up one, and then down by c/d.', 'Comparten a. Desde a/b se sube uno, y después se baja por c/d.'),
        [B('From a/b, c/d would be a/b/c/d. The step up is missing.', 'Desde a/b, c/d sería a/b/c/d. Falta subir uno.'), B('It gets to the same place, but the names they share are not repeated.', 'Llega al mismo lugar, pero los nombres que comparten no se repiten.'), null, B('Both are relative: it can be done.', 'Los dos son relativos: se puede.')],
        'control/48/c1',
      ),
      Q(
        ASK,
        [prints('a/b/c/d'), prints('/c/d'), prints('a/c/d'), prints('a/b/d')],
        1,
        B('The result of the first resolve is lost: p is still a. And /c is absolute: resolving it gives /c, without the a.', 'El resultado del primer resolve se pierde: p sigue siendo a. Y /c es absoluto: resolverlo da /c, sin la a.'),
        [B('resolve does not change p, and an absolute path does not go behind.', 'resolve no cambia p, y un camino absoluto no se pone atrás.'), null, B('/c starts at the root: it does not hang from a.', '/c empieza en la raíz: no cuelga de a.'), B('Nobody kept the b, and the /c was kept.', 'Nadie guardó la b, y el /c sí se guardó.')],
        'control/48/c2',
      ),
      Q(
        ASK,
        [R('It throws a NoSuchFileException', 'Tira una NoSuchFileException', { kind: 'throws', exception: 'java.nio.file.NoSuchFileException' }), prints('x/../no/./here\nfalse'), prints('no/here\ntrue'), prints('no/here\nfalse')],
        3,
        B('normalize works with the names: it does not care whether they exist. Files.exists does look at the disk, and there is nothing.', 'normalize trabaja con los nombres: no le importa si existen. Files.exists sí mira el disco, y no hay nada.'),
        [B('Neither of the two throws because the file is not there.', 'Ninguno de los dos tira porque el archivo no esté.'), B('That is p. What is printed is what normalize returns.', 'Ese es p. Lo que se imprime es lo que devuelve normalize.'), B('Normalizing a path does not create it.', 'Normalizar un camino no lo crea.'), null],
        'control/48/c3',
      ),
    ],
    [
      OPEN,
      S(
        B('Take a path apart', 'Desarmá un camino'),
        B('The parts of an absolute path, with a .. in the middle. The names count from 0, and the root is not one.', 'Las partes de un camino absoluto, con un .. en el medio. Los nombres se cuentan desde 0, y la raíz no es uno.'),
        'cat lessons/48/Paths.java\njava lessons/48/Paths.java',
        B('6 names, and the .. is one of them. subpath(1, 3) is lessons/48, without the root. startsWith compares whole names: with /la it says false.', '6 nombres, y el .. es uno de ellos. subpath(1, 3) es lessons/48, sin la raíz. startsWith compara nombres enteros: con /la dice false.'),
        V('A Path is drawn as what it is: a row of names, with a bar at the start because it is absolute. The .. is one more name, and it stays there until line 10 asks for normalize. Nothing in this program touched the disk.', 'Un Path se dibuja como lo que es: una fila de nombres, con una barra al principio porque es absoluto. El .. es un nombre más, y sigue ahí hasta que la línea 10 pide normalize. Nada en este programa tocó el disco.', '48/Paths.java', { after: 5, mark: ['p->'] }, { 'main.p.path': '/lab/lessons/48/../01/Values.java' }, { io: true }),
      ),
      S(
        B('Join and compare', 'Uní y compará'),
        B('Six lines. One of them throws: say which one before running it.', 'Seis líneas. Una tira: decí cuál antes de correrlo.'),
        'cat lessons/48/Join.java\njava lessons/48/Join.java',
        B('docs/a.txt, /a.txt, img, ../img/x.png and docs. The last one throws IllegalArgumentException: from a relative path to an absolute one there is no way.', 'docs/a.txt, /a.txt, img, ../img/x.png y docs. La última tira IllegalArgumentException: de un camino relativo a uno absoluto no hay forma de ir.'),
      ),
      S(
        B('Copy, move and delete', 'Copiá, mové y borrá'),
        B('In a temporary folder. The second copy finds the target taken.', 'En una carpeta temporal. La segunda copia encuentra el destino ocupado.'),
        'cat lessons/48/CopyMove.java\njava lessons/48/CopyMove.java',
        B('b.txt was already there: without REPLACE_EXISTING it throws. After move, a is not there, and deleteIfExists says false without complaining.', 'b.txt was already there: sin REPLACE_EXISTING tira. Después de move, a no está, y deleteIfExists dice false sin quejarse.'),
      ),
      S(
        B('A folder with something inside', 'Una carpeta con algo adentro'),
        B('delete does not empty a folder. To delete it, you go through it from the bottom up.', 'delete no vacía una carpeta. Para borrarla, se la recorre de abajo hacia arriba.'),
        'cat lessons/48/Full.java\njava lessons/48/Full.java',
        B('not empty, and at the end false. The reverse order puts each file before its folder.', 'not empty, y al final false. El orden inverso pone cada archivo antes que su carpeta.'),
      ),
      S(
        B('list, walk and find', 'list, walk y find'),
        B('The same tree seen in four ways. The program sorts, so that the order does not depend on the disk.', 'El mismo árbol visto de cuatro maneras. El programa ordena, para que el orden no dependa del disco.'),
        'cat lessons/48/Tree.java\njava lessons/48/Tree.java',
        B('list, only a. walk, everything, starting with the folder itself, which is the dot. With two levels, a/b appears, but not what it has inside.', 'list, solo a. walk, todo, empezando por la propia carpeta, que es el punto. Con dos niveles aparece a/b, pero no lo que tiene adentro.'),
      ),
      S(
        B('Read a whole file, or line by line', 'Leé un archivo entero, o línea por línea'),
        B('readAllLines gives a List; lines, a lazy Stream that has to be closed.', 'readAllLines da una List; lines, un Stream perezoso que hay que cerrar.'),
        'cat lessons/48/Read.java\njava lessons/48/Read.java',
        B('The three days, 1 and no such file. Now it is Files that throws, when there is nothing to read: the Path is still the same.', 'Los tres días, 1 y no such file. Ahora es Files el que tira, cuando no hay nada para leer: el Path sigue siendo el mismo.'),
      ),
      check(48, 6),
      LEAVE,
    ],
    'api-path',
  );

  // 49 Modules: who sees whom
  add(
    'modules',
    'module-graph',
    [
      F(
        B('What a module asks for and what it shows', 'Lo que un módulo pide y lo que muestra'),
        [
          M('Two modules, each with its module-info.java. shop requires tax, and tax exports one of its two packages.', 'Dos módulos, cada uno con su module-info.java. shop requiere tax, y tax exporta uno de sus dos paquetes.', { start: true, mark: ['#shop>tax', '#tax/tax.api'] }),
          M('javac compiles both. shop reads tax: that is why it can use the public types of tax.api.', 'javac compila los dos. shop lee tax: por eso puede usar los tipos públicos de tax.api.', { step: 1, mark: ['#shop', '#tax'] }),
          M('java runs them: -p says where the modules are, and -m, which one starts and with which class.', 'java los corre: -p dice dónde están los módulos, y -m, cuál arranca y con qué clase.', { step: 2, mark: ['out'] }),
        ],
        B('To use a type of another module three things are needed: that the type is public, that its package is exported, and that my module reads that one, with requires. Packages are exported, not classes and not modules. java.base is required on its own.', 'Para usar un tipo de otro módulo hacen falta tres cosas: que el tipo sea público, que su paquete esté exportado y que mi módulo lea a ese, con requires. Se exportan paquetes, no clases ni módulos. java.base se requiere solo.'),
      ),
      F(
        B('Passing on what I read', 'Pasar lo que leo'),
        [
          M('Three modules in a row. orders returns a Money, which belongs to the module money, and shop requires only orders.', 'Tres módulos en fila. orders devuelve un Money, que es del módulo money, y shop requiere solo orders.', { start: true, mark: ['#shop>orders', '#orders>money'] }),
          M('With requires transitive, orders passes it on: shop reads money too, without having asked for it.', 'Con requires transitive, orders lo pasa: shop también lee money, sin haberlo pedido.', { step: 1, mark: ['#shop>money'] }),
          M('It compiles and runs.', 'Compila y corre.', { step: 2, mark: ['out'] }),
        ],
        B('requires is between two: it is not inherited. With transitive, whoever requires my module also reads the other one. It is for when types of the other one appear in what I export. Two modules cannot require each other: a cycle does not compile.', 'requires es entre dos: no se hereda. Con transitive, quien requiera mi módulo lee también al otro. Sirve cuando en lo que exporto aparecen tipos del otro. Dos módulos no se pueden requerir entre sí: un ciclo no compila.'),
      ),
      F(
        B('Opening for reflection', 'Abrir para la reflexión'),
        [
          M('percent is private. tax does not export the package: it opens it.', 'percent es privado. tax no exporta el paquete: lo abre.', { start: true, mark: ['#tax/tax.rates', 'code'] }),
          M('The name of the class is a text, so javac has nothing to check.', 'El nombre de la clase es un texto, así que javac no tiene nada que controlar.', { step: 1, mark: ['out'] }),
          M('At run time, setAccessible(true) works, and it reads the private field.', 'Al correr, setAccessible(true) funciona, y lee el campo privado.', { step: 2, mark: ['out'] }),
        ],
        B('exports is for the code: when compiling and when running, and only what is public. opens is for reflection: only when running, and also what is private. An open module opens all its packages. Both can be limited with to: exports a to b.', 'exports es para el código: al compilar y al correr, y solo lo público. opens es para la reflexión: solo al correr, y también lo privado. Un open module abre todos sus paquetes. Los dos se pueden limitar con to: exports a to b.'),
      ),
    ],
    B('In the first scene, use the package that is not exported, and then take requires away. In the second one, take transitive away. In the third one, change opens to exports. Before each one, say whether javac or java stops it.', 'En la primera escena, usá el paquete que no está exportado, y después sacá requires. En la segunda, sacá transitive. En la tercera, cambiá opens por exports. Antes de cada una, decí si la frena javac o java.'),
    [
      Q(
        B('What does the command do?', '¿Qué hace el comando?'),
        [noCompile, B('It compiles', 'Compila'), B('It compiles with a warning, because lib.b is not exported', 'Compila con una advertencia, porque lib.b no está exportado')],
        0,
        B('Two is public and app reads lib, but its package is not exported. The three conditions are needed.', 'Two es público y app lee lib, pero su paquete no está exportado. Hacen falta las tres condiciones.'),
        [null, B('public is enough only inside its own module.', 'Con public alcanza solo adentro de su propio módulo.'), B('It is an error, not a warning: package lib.b is not visible.', 'Es un error, no una advertencia: package lib.b is not visible.')],
        'control/49/c1',
      ),
      Q(
        B('The program prints the short names of the modules that app reads. Which ones are they?', 'El programa imprime los nombres cortos de los módulos que app lee. ¿Cuáles son?'),
        [prints('app\nweb'), prints('api\napp\nlog\nweb'), prints('api\napp\nweb'), prints('api\nweb')],
        2,
        B('app reads web, because it requires it, and api, because web passes it on with transitive. log stays between web and log. And every module reads itself.', 'app lee web, porque lo requiere, y api, porque web lo pasa con transitive. log queda entre web y log. Y todo módulo se lee a sí mismo.'),
        [B('That would be so without transitive.', 'Sería así sin transitive.'), B('log is required without transitive: only web reads it.', 'log está requerido sin transitive: solo lo lee web.'), null, B('app is missing: a module reads itself.', 'Falta app: un módulo se lee a sí mismo.')],
        'control/49/c2',
      ),
      Q(
        B('What does the last command do?', '¿Qué hace el último comando?'),
        [prints('7'), R('It throws an InaccessibleObjectException', 'Tira una InaccessibleObjectException', { kind: 'throws', exception: 'java.lang.reflect.InaccessibleObjectException' }), prints('0'), B('Nothing: the first one does not compile', 'Nada: el primero no compila')],
        1,
        B('exports gives what is public. To get to a private field by reflection, the package has to be open: opens lib.', 'exports da lo público. Para llegar a un campo privado por reflexión, el paquete tiene que estar abierto: opens lib.'),
        [B('It would be so with opens lib.', 'Sería así con opens lib.'), null, B('It does not get to read the field: setAccessible throws first.', 'No llega a leer el campo: setAccessible tira antes.'), B('The names are texts: javac does not look at them.', 'Los nombres son textos: javac no los mira.')],
        'control/49/c3',
      ),
    ],
    [
      OPEN,
      S(
        B('Two modules', 'Dos módulos'),
        B('Copy the program to a folder where you can write. javac takes the modules from the current folder and leaves in out one folder per module.', 'Copiá el programa a una carpeta donde se pueda escribir. javac toma los módulos de la carpeta actual y deja en out una carpeta por módulo.'),
        'cp -r /lab/lessons/49/shop /tmp && cd /tmp/shop\ncat shop/module-info.java tax/module-info.java\njavac -d out --module-source-path . -m shop,tax\njava -p out -m shop/shop.Main\njava -p out --describe-module tax | tail -n +2 | sort',
        B('21, and the module of each class. The last command describes tax: exports, for tax.api, and contains, for the package that stays inside. sort is there because its lines do not always come in the same order.', '21, y el módulo de cada clase. El último comando describe tax: exports, para tax.api, y contains, para el paquete que se queda adentro. El sort está porque sus líneas no salen siempre en el mismo orden.'),
      ),
      S(
        B('public is not enough', 'Con public no alcanza'),
        B('Main asks for tax.rates.Rates, which is public. Read the message.', 'Main pide tax.rates.Rates, que es público. Leé el mensaje.'),
        'cp -r /lab/lessons/49/hidden /tmp && cd /tmp/hidden\njavac -d out --module-source-path . -m shop,tax',
        B('package tax.rates is not visible. In brackets, the reason: tax does not export it.', 'package tax.rates is not visible. Entre paréntesis, la razón: tax no lo exporta.'),
      ),
      S(
        B('One that passes on what it reads', 'Uno que pasa lo que lee'),
        B('shop uses Money and does not require the module money.', 'shop usa Money y no requiere el módulo money.'),
        'cp -r /lab/lessons/49/orders /tmp && cd /tmp/orders\ncat shop/module-info.java orders/module-info.java\njavac -d out --module-source-path . -m shop,orders,money\njava -p out -m shop/shop.Main\njava -p out --describe-module orders | tail -n +2 | sort',
        B('1250, and requires money transitive. Take transitive away in /tmp/orders and compile again: shop no longer reads money.', '1250, y requires money transitive. Sacá transitive en /tmp/orders y volvé a compilar: shop ya no lee money.'),
        V('The panel has three modules and two requires. Once the program runs, a third arrow shows up: shop reads money without having asked for it, because orders passes it on. Take transitive away from orders/module-info.java, in the lessons/49/orders of your machine, and record it again: shop no longer compiles, and that arrow is not there. Then put it back.', 'El panel tiene tres módulos y dos requires. Cuando corre el programa aparece una tercera flecha: shop lee money sin haberlo pedido, porque se lo pasa orders. Sacá transitive de orders/module-info.java, en el lessons/49/orders de tu máquina, y grabalo de nuevo: shop ya no compila, y esa flecha no está. Después volvé a ponerlo.', '49/orders', { step: 2, mark: ['#shop>money', '#orders>money'] }, { 'shop reads': 'money, orders', out: '1250\n' }),
      ),
      S(
        B('A cycle', 'Un ciclo'),
        B('left requires right, and right requires left.', 'left requiere right, y right requiere left.'),
        'cp -r /lab/lessons/49/cycle /tmp && cd /tmp/cycle\njavac -d out --module-source-path . -m left,right 2>&1 | grep error: | sort',
        B('cyclic dependence, on both. What they share goes in a third module, or in one of the two.', 'cyclic dependence, en los dos. Lo que comparten va en un tercer módulo, o en uno de los dos.'),
      ),
      S(
        B('opens and exports by reflection', 'opens y exports por reflexión'),
        B('Two packages with the same private field: one open, and the other one exported.', 'Dos paquetes con el mismo campo privado: uno abierto, y el otro exportado.'),
        'cp -r /lab/lessons/49/reflect /tmp && cd /tmp/reflect\ncat tax/module-info.java shop/shop/Main.java\njavac -d out --module-source-path . -m shop,tax\njava -p out -m shop/shop.Main',
        B('21, and then the message of the InaccessibleObjectException, which says what is missing: tax does not "opens tax.shown" to module shop.', '21, y después el mensaje de la InaccessibleObjectException, que dice qué falta: tax does not "opens tax.shown" to module shop.'),
      ),
      check(49, 5),
      LEAVE,
    ],
    'jls-modules',
  );

  // 50 Services between modules
  add(
    'services',
    'service-loader',
    [
      F(
        B('Neither names the other', 'Ninguno nombra al otro'),
        [
          M('tax has the interface, and the other two require it. Between shop and spain there is no arrow.', 'tax tiene la interfaz, y los otros dos lo requieren. Entre shop y spain no hay ninguna flecha.', { start: true, mark: ['#shop>tax', '#spain>tax'] }),
          M('shop says that it uses the service, and spain, that it provides it with its class Iva. The package of Iva is closed.', 'shop dice que usa el servicio, y spain, que lo provee con su clase Iva. El paquete de Iva está cerrado.', { step: 1, mark: ['#shop/uses', '#spain/provides', '#spain/spain'] }),
          M('ServiceLoader joins them at run time. The command names only shop: spain comes in because it provides what shop uses.', 'ServiceLoader los une al correr. El comando nombra solo a shop: spain entra porque provee lo que shop usa.', { step: 2, mark: ['#spain=shop', 'out'] }),
        ],
        B('A service has three parts: an interface in an exported package, a consumer with uses and a provider with provides ... with. The package of the provider does not need to be exported, and it is better not to. If there is no provider, the loop does not go round even once: it is not an error.', 'Un servicio tiene tres partes: una interfaz en un paquete exportado, un consumidor con uses y un proveedor con provides ... with. El paquete del proveedor no hace falta exportarlo, y es mejor no hacerlo. Si no hay ningún proveedor, el bucle no da ni una vuelta: no es un error.'),
      ),
      F(
        B('uses goes where load is called', 'uses va donde se llama a load'),
        [
          M('The call to load is in shop, and shop declares uses.', 'La llamada a load está en shop, y shop declara uses.', { start: true, mark: ['#shop/uses', 'code'] }),
          M('That is why it works.', 'Por eso funciona.', { step: 2, mark: ['#spain=shop', 'out'] }),
        ],
        B('uses is declared by the module whose code calls ServiceLoader.load. If it is missing, it compiles, and load throws a ServiceConfigurationError when running. It is an Error: catch (Exception e) does not catch it.', 'uses lo declara el módulo cuyo código llama a ServiceLoader.load. Si falta, compila, y load tira un ServiceConfigurationError al correr. Es un Error: catch (Exception e) no lo captura.'),
      ),
      F(
        B('Who creates the provider', 'Quién crea al proveedor'),
        [
          M('Iva has no written constructor: it has the default one, public and with no arguments.', 'Iva no tiene ningún constructor escrito: tiene el que viene por defecto, público y sin argumentos.', { start: true, mark: ['#spain/provides', 'code'] }),
          M('No line of the program says new Iva(): ServiceLoader does it, when the loop asks for it.', 'Ninguna línea del programa dice new Iva(): lo hace ServiceLoader, cuando el bucle se lo pide.', { step: 2, mark: ['#spain=shop', 'out'] }),
        ],
        B('The provider is a public class with a public constructor with no arguments, or with a method public static provider() that returns the service. javac checks that one of the two is there. If creating it throws, ServiceConfigurationError.', 'El proveedor es una clase pública con un constructor público sin argumentos, o con un método public static provider() que devuelve el servicio. javac controla que esté uno de los dos. Si al crearlo se tira algo, ServiceConfigurationError.'),
      ),
    ],
    B('In the first scene, go through the other two, with two providers and with none. In the second one, put uses in the module of the provider. In the third one, give the provider a constructor it cannot be created with. Say whether javac or java stops it.', 'En la primera escena, pasá por las otras dos, con dos proveedores y con ninguno. En la segunda, poné uses en el módulo del proveedor. En la tercera, dale al proveedor un constructor con el que no se lo puede crear. Decí si lo frena javac o java.'),
    [
      Q(
        B('What does the last command do?', '¿Qué hace el último comando?'),
        [prints('1'), prints('0'), B('Nothing: the first one does not compile', 'Nada: el primero no compila'), R('It throws a ServiceConfigurationError', 'Tira un ServiceConfigurationError', { kind: 'throws', exception: 'java.util.ServiceConfigurationError' })],
        3,
        B('uses is in api, but the one that calls load is app. The interface being in api does not count.', 'uses está en api, pero el que llama a load es app. Que la interfaz esté en api no cuenta.'),
        [B('It would be so with uses api.Job in app.', 'Sería así con uses api.Job en app.'), B('0 is when it can look and there is no provider. Here it cannot look.', '0 es cuando puede buscar y no hay proveedor. Acá no puede buscar.'), B('javac does not check that uses is there: it is found out when running.', 'javac no controla que uses esté: se descubre al correr.'), null],
        'control/50/c1',
      ),
      Q(
        B('What does the last command do?', '¿Qué hace el último comando?'),
        [prints('1'), prints('0'), R('It throws a ServiceConfigurationError', 'Tira un ServiceConfigurationError', { kind: 'throws', exception: 'java.util.ServiceConfigurationError' }), B('Nothing: the first one does not compile', 'Nada: el primero no compila')],
        0,
        B('plug exports nothing, and it does not need to: ServiceLoader gets to the class through provides.', 'plug no exporta nada, y no le hace falta: ServiceLoader llega a la clase por provides.'),
        [null, B('plug comes into the run even if the command does not name it, because it provides what app uses.', 'plug entra en la corrida aunque el comando no lo nombre, porque provee lo que app usa.'), B('uses is in its place, and Print can be created.', 'uses está en su lugar, y Print se puede crear.'), B('provides does not ask for the package to be exported.', 'provides no pide que el paquete esté exportado.')],
        'control/50/c2',
      ),
      Q(
        B('What does the command do?', '¿Qué hace el comando?'),
        [B('It compiles, and looking for providers gives 0', 'Compila, y buscar proveedores da 0'), B('It compiles, and creating it throws a ServiceConfigurationError', 'Compila, y crearlo tira un ServiceConfigurationError'), noCompile],
        2,
        B('Print has only a constructor with an argument, and no provider() method. javac sees it in provides.', 'Print tiene solo un constructor con un argumento, y ningún método provider(). javac lo ve en provides.'),
        [B('A provider that cannot be created is not skipped.', 'Un proveedor que no se puede crear no se saltea.'), B('That is what happens when the constructor is there and throws.', 'Eso pasa cuando el constructor está y tira.'), null],
        'control/50/c3',
      ),
    ],
    [
      OPEN,
      S(
        B('A service with one provider', 'Un servicio con un proveedor'),
        B('spain is compiled by its name, because no module requires it.', 'A spain se lo compila por su nombre, porque ningún módulo lo requiere.'),
        'cp -r /lab/lessons/50/one /tmp && cd /tmp/one\ncat shop/module-info.java spain/module-info.java\njavac -d out --module-source-path . -m shop,spain\njava -p out -m shop/shop.Main\njava -p out --describe-module spain | tail -n +2 | sort',
        B('IVA from module spain. In the description, provides, and contains spain: the package is not exported.', 'IVA from module spain. En la descripción, provides, y contains spain: el paquete no está exportado.'),
      ),
      S(
        B('Two providers', 'Dos proveedores'),
        B('A second module, and not one line of shop changes to take it in.', 'Un segundo módulo, y para sumarlo no cambia ni una línea de shop.'),
        'cp -r /lab/lessons/50/two /tmp && cd /tmp/two\ncat shop/shop/Main.java\njavac -d out --module-source-path . -m shop,spain,france\njava -p out -m shop/shop.Main',
        B('IVA, TVA and 2. Between two modules the order is not defined: that is why the program sorts. Inside one module, it is the order of with. ServiceLoader.stream() gives a Provider for each one without creating it: the object is made by its get().', 'IVA, TVA y 2. Entre dos módulos el orden no está definido: por eso el programa ordena. Adentro de un módulo, es el orden de with. ServiceLoader.stream() da un Provider por cada uno sin crearlo: el objeto lo hace su get().'),
        V('shop only has an arrow to tax, and so do spain and france. The line that joins shop with the two providers is another one: ServiceLoader found them while running, and no module names the other in its module-info.', 'shop tiene una sola flecha, a tax, y lo mismo spain y france. La línea que une a shop con los dos proveedores es otra: los encontró ServiceLoader al correr, y ningún module-info nombra al otro.', '50/two', { step: 2, mark: ['#spain=shop', '#france=shop'] }, { 'shop reads': 'tax', out: 'IVA\nTVA\n2\n' }),
      ),
      S(
        B('Nobody', 'Nadie'),
        B('The same consumer, and no provider on the path.', 'El mismo consumidor, y ningún proveedor en el camino.'),
        'cp -r /lab/lessons/50/nobody /tmp && cd /tmp/nobody\njavac -d out --module-source-path . -m shop,tax\njava -p out -m shop/shop.Main',
        B('Optional.empty. findFirst says it without throwing.', 'Optional.empty. findFirst lo dice sin tirar nada.'),
      ),
      S(
        B('Without uses', 'Sin uses'),
        B('The line is missing in the module-info.java of shop. Which of the two commands complains?', 'Falta la línea en el module-info.java de shop. ¿Cuál de los dos comandos se queja?'),
        'cp -r /lab/lessons/50/nouses /tmp && cd /tmp/nouses\ncat shop/module-info.java\njavac -d out --module-source-path . -m shop,spain\njava -p out -m shop/shop.Main 2>&1 | head -n 1',
        B('The second one: ServiceConfigurationError, module shop does not declare `uses`.', 'El segundo: ServiceConfigurationError, module shop does not declare `uses`.'),
      ),
      S(
        B('With a provider method', 'Con un método provider'),
        B('The constructor of this one is private, and provider() decides how it is made.', 'El constructor de este es privado, y provider() decide cómo se hace.'),
        'cp -r /lab/lessons/50/method /tmp && cd /tmp/method\ncat spain/spain/Iva.java\njavac -d out --module-source-path . -m shop,spain\njava -p out -m shop/shop.Main',
        B('from provider() from module spain. When there is a provider(), the constructor does not count.', 'from provider() from module spain. Cuando hay un provider(), el constructor no cuenta.'),
      ),
      S(
        B('One that cannot be created', 'Uno que no se puede crear'),
        B('The constructor has no arguments, but it is not public.', 'El constructor no tiene argumentos, pero no es público.'),
        'cp -r /lab/lessons/50/broken /tmp && cd /tmp/broken\njavac -d out --module-source-path . -m shop,spain',
        B('It does not compile, and the error points at the provides line: the no arguments constructor is not public.', 'No compila, y el error señala la línea de provides: el constructor sin argumentos no es público.'),
      ),
      check(50, 6),
      LEAVE,
    ],
    'api-service-loader',
  );

  // 51 Compile, package and migrate
  add(
    'build-and-migrate',
    'from-source-to-image',
    [
      F(
        B('From the source to the image', 'De la fuente a la imagen'),
        [
          M('javac leaves in out the classes, with module-info.class among them.', 'javac deja en out las clases, y entre ellas module-info.class.', { step: 1, mark: ['#out/'] }),
          M('jar puts them together in one file. With -e it notes down which class starts.', 'jar las junta en un archivo. Con -e anota qué clase arranca.', { step: 2, mark: ['#hi.jar'] }),
          M('java -p says where the modules are, and -m, which one runs. The class is not needed: the JAR knows it.', 'java -p dice dónde están los módulos, y -m, cuál corre. La clase no hace falta: la sabe el JAR.', { step: 3, mark: ['out'] }),
          M('jlink makes an image: a java with only the modules this program needs. It runs with its own java, even if there is no JDK installed.', 'jlink hace una imagen: un java con solo los módulos que este programa necesita. Corre con su propio java, aunque no haya ningún JDK instalado.', { step: 5, mark: ['#image/', 'out'] }),
        ],
        B('Four tools, four steps: sources, classes, JAR, image. -p is the module path, and -cp, the class path. jdeps does not make anything: it says which modules what you already have depends on.', 'Cuatro herramientas, cuatro pasos: fuentes, clases, JAR, imagen. -p es el module path, y -cp, el classpath. jdeps no hace nada nuevo: dice de qué módulos depende lo que ya tenés.'),
      ),
      F(
        B('A JAR without module-info', 'Un JAR sin module-info'),
        [
          M('This JAR has no module-info.class. It comes from before modules.', 'Este JAR no tiene module-info.class. Es de los de antes.', { step: 2, mark: ['out'] }),
          M('On the module path, it becomes an automatic module. Its name comes from the file: old-util-1.2.jar is old.util. It exports everything.', 'En el module path se vuelve un módulo automático. Su nombre sale del archivo: old-util-1.2.jar es old.util. Exporta todo.', { step: 3, mark: ['#old.util', '#app>old.util'] }),
          M('The class says which module it is in.', 'La clase dice en qué módulo está.', { step: 4, mark: ['out'] }),
        ],
        B('The same JAR is one thing or another according to where you put it. On the module path without module-info, automatic: it exports everything and reads everyone. On the class path, always the unnamed module, even if it has a module-info: it reads all the modules, and no module with a name can read it.', 'El mismo JAR es una cosa u otra según dónde lo pongas. En el module path sin module-info, automático: exporta todo y lee a todos. En el classpath, siempre el módulo sin nombre, aunque tenga module-info: lee todos los módulos, y ningún módulo con nombre lo puede leer.'),
      ),
      F(
        B('Migrating in parts', 'Migrar por partes'),
        [
          M('Two JARs and no module: this is where you start from. Both are on the class path.', 'Dos JAR y ningún módulo: de acá se parte. Los dos están en el classpath.', { start: true, mark: ['#unnamed'] }),
          M('Everything is in the unnamed module: isNamed() gives false twice.', 'Todo está en el módulo sin nombre: isNamed() da dos veces false.', { step: 5, mark: ['#unnamed', 'out'] }),
        ],
        B('Bottom-up starts with the library that depends on nobody: it gets its module-info, and what is above stays on the class path. Top-down starts with the application: what is below goes to the module path as it is, and becomes automatic. The class path can use from a module only what it exports.', 'De abajo hacia arriba se empieza por la biblioteca que no depende de nadie: recibe su module-info, y lo de arriba sigue en el classpath. De arriba hacia abajo se empieza por la aplicación: lo de abajo pasa al module path como está, y queda automático. El classpath puede usar de un módulo solo lo que exporta.'),
      ),
    ],
    B('In the first scene, make the JAR without -e, and run it with -m. In the second one, move the old JAR to the class path. In the third one, go through the two ways to migrate, and before each one say the two lines.', 'En la primera escena, hacé el JAR sin -e, y corrélo con -m. En la segunda, pasá el JAR viejo al classpath. En la tercera, recorré las dos formas de migrar, y antes de cada una decí las dos líneas.'),
    [
      Q(
        B('What does the last command print?', '¿Qué imprime el último comando?'),
        [prints('my_tool-core'), prints('my.tool.core'), prints('my.tool.core.2.0'), prints('tool')],
        1,
        B('From the name of the file, the version goes away from the hyphen that comes before a number, and what is neither a letter nor a digit becomes a dot.', 'Del nombre del archivo se va la versión, desde el guion que está antes de un número, y lo que no es letra ni dígito pasa a ser un punto.'),
        [B('_ and - cannot stay in the name: they become dots.', '_ y - no pueden quedar en el nombre: se vuelven puntos.'), null, B('The version is noted down apart: it is not part of the name.', 'La versión se anota aparte: no es parte del nombre.'), B('That is the package. The name of the module does not come from what is inside.', 'Ese es el paquete. El nombre del módulo no sale de lo que hay adentro.')],
        'control/51/c1',
      ),
      Q(
        B('What does the last command do?', '¿Qué hace el último comando?'),
        [prints('app'), prints('app/app.Main'), B('It throws an exception, because app is a module', 'Tira una excepción, porque app es un módulo'), prints('null')],
        3,
        B('out has a module-info.class, but it is on the class path: there it does not count. The class is in the unnamed module, and its name is null.', 'out tiene un module-info.class, pero está en el classpath: ahí no cuenta. La clase está en el módulo sin nombre, y su nombre es null.'),
        [B('It would be so with java -p out -m app/app.Main.', 'Sería así con java -p out -m app/app.Main.'), B('That is how it is asked for with -m, and it is not the name of anything.', 'Así se lo pide con -m, y no es el nombre de nada.'), B('A modular program also runs from the class path, as if it were not one.', 'Un programa modular también corre desde el classpath, como si no lo fuera.'), null],
        'control/51/c2',
      ),
      Q(
        B('What does the last command do?', '¿Qué hace el último comando?'),
        [noCompile, B('It compiles, and Main uses the class path', 'Compila, y Main usa el classpath'), B('It compiles, and tool.jar becomes an automatic module', 'Compila, y tool.jar se vuelve un módulo automático')],
        0,
        B('app is a module with a name, and tool.jar is on the class path, in the unnamed module. No module with a name can read it.', 'app es un módulo con nombre, y tool.jar está en el classpath, en el módulo sin nombre. Ningún módulo con nombre lo puede leer.'),
        [null, B('The one that uses the class path is the code that is also there.', 'El classpath lo usa el código que también está ahí.'), B('That is with -p, and with requires tool in the module-info.', 'Eso es con -p, y con requires tool en el module-info.')],
        'control/51/c3',
      ),
    ],
    [
      OPEN,
      S(
        B('From the source to the JAR', 'De la fuente al JAR'),
        B('Read each command before running it. The last one runs the same JAR from the class path.', 'Leé cada comando antes de correrlo. El último corre el mismo JAR desde el classpath.'),
        'cp -r /lab/lessons/51/hello /tmp && cd /tmp/hello\ncat module-info.java hello/Main.java\njavac -d out module-info.java hello/Main.java\njava -p out -m hello/hello.Main\njar -c -f hello.jar -e hello.Main -C out .\njava -p hello.jar -m hello\njava -jar hello.jar',
        B('hello from hello, twice: from the folder, naming the class, and from the JAR, which knows it. The third time, hello from null: java -jar uses the class path.', 'hello from hello, dos veces: desde la carpeta, nombrando la clase, y desde el JAR, que la sabe. La tercera, hello from null: java -jar usa el classpath.'),
      ),
      S(
        B('From the JAR to the image', 'Del JAR a la imagen'),
        B('jdeps says what it depends on, and jlink makes a java with that and nothing else. In the same folder.', 'jdeps dice de qué depende, y jlink hace un java con eso y nada más. En la misma carpeta.'),
        'jdeps -s hello.jar\njlink -p hello.jar --add-modules hello --output image\nimage/bin/java -m hello\nimage/bin/java --list-modules',
        B('hello -> java.base. jlink prints nothing. The java of the image runs hello, and it has two modules: hello and java.base, with the version of the JDK of the kit.', 'hello -> java.base. jlink no imprime nada. El java de la imagen corre hello, y tiene dos módulos: hello y java.base, con la versión del JDK del kit.'),
      ),
      S(
        B('A JAR with no main class', 'Un JAR sin clase principal'),
        B('The same program, and jar without -e.', 'El mismo programa, y jar sin -e.'),
        'cp -r /lab/lessons/51/nomain /tmp && cd /tmp/nomain\njavac -d out module-info.java hello/Main.java\njar -c -f hello.jar -C out .\njava -p hello.jar -m hello',
        B('module hello does not have a ModuleMainClass attribute. The message says the way out: -m <module>/<main-class>.', 'module hello does not have a ModuleMainClass attribute. El mensaje dice la salida: -m <module>/<main-class>.'),
      ),
      S(
        B('An old JAR on the module path', 'Un JAR viejo en el module path'),
        B('Before compiling app, ask the JAR what it will be called, and which modules it needs.', 'Antes de compilar app, preguntale al JAR cómo se va a llamar, y qué módulos necesita.'),
        'cp -r /lab/lessons/51/old /tmp && cd /tmp/old\njavac -d o old/util/Old.java\njar -c -f old-util-1.2.jar -C o .\njar -d -f old-util-1.2.jar | grep . | sort\njdeps --print-module-deps old-util-1.2.jar\njavac -p old-util-1.2.jar -d out app/module-info.java app/app/Main.java\njava -p old-util-1.2.jar:out -m app/app.Main',
        B('old.util@1.2 automatic: the name and the version come from the file. jdeps says java.base. At the end, still here and true.', 'old.util@1.2 automatic: el nombre y la versión salen del archivo. jdeps dice java.base. Al final, still here y true.'),
        V('old.util has no module-info of its own, and the panel says so: automatic. It exports everything and reads everybody, and app reads it by the name that came out of the file, old-util-1.2.jar.', 'old.util no tiene un module-info propio, y el panel lo dice: automático. Exporta todo y lee a todos, y app lo lee por el nombre que salió del archivo, old-util-1.2.jar.', '51/old', { step: 6, mark: ['#old.util', '#app>old.util'] }, { 'app reads': 'old.util', 'old.util automatic': 'true' }),
      ),
      S(
        B('Bottom-up, and what the class path sees', 'De abajo hacia arriba, y lo que ve el classpath'),
        B('lib is already a module, and app is not. app asks for an exported class, and by reflection for another one that is not. Then the same with everything on the class path.', 'lib ya es un módulo, y app no. app pide una clase exportada, y por reflexión otra que no lo está. Después, lo mismo con todo en el classpath.'),
        'cp -r /lab/lessons/51/bottom /tmp && cd /tmp/bottom\ncat lib/module-info.java app/app/Main.java\njavac -d l lib/module-info.java lib/lib/Lib.java lib/lib/inner/Secret.java\njavac -d a -p l --add-modules lib app/app/Main.java\njava -p l --add-modules lib -cp a app.Main\njava -cp a:l app.Main',
        B('First, true and closed: lib is a module, and it does not let out what it does not export. Then, false and true: on the class path its module-info does not count. --add-modules is needed because no module requires lib.', 'Primero, true y closed: lib es un módulo, y no deja salir lo que no exporta. Después, false y true: en el classpath su module-info no cuenta. --add-modules hace falta porque ningún módulo requiere lib.'),
      ),
      check(51, 4),
      LEAVE,
    ],
    'jep-module-system',
  );

  // 52 One program, several languages
  add(
    'localization',
    'ladder-of-bundles',
    [
      F(
        B('The ladder of bundles', 'La escalera de bundles'),
        [
          M('es_AR is asked for, and there is a file for it. Its parents are loaded behind it: es, and Msg, the base one. The ones of the default Locale are not needed.', 'Se pide es_AR, y hay un archivo para ese. Detrás se cargan sus padres: es, y Msg, el de base. Los del Locale por defecto no hacen falta.', { after: 8, mark: ['#Msg_es_AR', '#Msg_es', '#Msg'] }),
          M('hi is in the first one: it answers.', 'hi está en el primero: contesta él.', { after: 10, mark: ['#Msg_es_AR', 'out'] }),
          M('ok is neither in es_AR nor in es. It goes up to the base one: fine.', 'ok no está ni en es_AR ni en es. Se sube hasta el de base: fine.', { after: 11, mark: ['#Msg', 'out'] }),
        ],
        B('Two searches. First, which bundle: the Locale asked for, with its country and then only the language; if there is none, the same with the default Locale; and the base one at the end. Then, each key: from the bundle found, up through its parents. The parents are the less specific ones and the base one, never those of the default Locale.', 'Dos búsquedas. Primero, qué bundle: el Locale pedido, con su país y después solo el idioma; si no hay ninguno, lo mismo con el Locale por defecto; y al final el de base. Después, cada clave: desde el bundle encontrado, subiendo por sus padres. Los padres son los menos específicos y el de base, nunca los del Locale por defecto.'),
      ),
      F(
        B('The same number, written in another way', 'El mismo número, escrito de otra manera'),
        [
          M('A Locale is a language and a country. Each number format is made for one.', 'Un Locale es un idioma y un país. Cada formato de números se hace para uno.', { after: 6, mark: ['here->'] }),
          M('The double is the same. The separators, the symbol and where it goes are decided by the Locale.', 'El double es el mismo. Los separadores, el símbolo y dónde va los decide el Locale.', { after: 14, mark: ['a->', 'b->'] }),
          M('The percent format multiplies by 100, and shows no decimals: 0.256 is 26%.', 'El formato de porcentaje multiplica por 100, y no muestra decimales: 0.256 es 26%.', { after: 15, mark: ['c->'] }),
        ],
        B('getInstance, getCurrencyInstance, getPercentInstance and getCompactNumberInstance take a Locale; without it, they use the default one. They round half to even, unless you change it. How each country writes comes from the CLDR data that this JDK brings.', 'getInstance, getCurrencyInstance, getPercentInstance y getCompactNumberInstance reciben un Locale; sin él, usan el de defecto. Redondean la mitad hacia el par, salvo que lo cambies. Cómo escribe cada país sale de los datos de CLDR que trae este JDK.'),
      ),
      F(
        B('Reading it back', 'Leerlo de vuelta'),
        [
          M('parse reads with the rules of its Locale: in the United States, the comma groups and the dot separates the decimals.', 'parse lee con las reglas de su Locale: en Estados Unidos, la coma agrupa y el punto separa los decimales.', { after: 10, mark: ['a.value'] }),
          M('It reads from the beginning and stops at the first character that does not fit: 12. It does not complain about what is left.', 'Lee desde el principio y se detiene en el primer carácter que no le sirve: 12. No se queja de lo que sobra.', { after: 11, mark: ['b.value'] }),
          M('It returns a Number: a Long if it fits in one, and if not a Double.', 'Devuelve un Number: un Long si entra en uno, y si no un Double.', { after: 12, mark: ['a->', 'b->'] }),
        ],
        B('NumberFormat.parse throws a ParseException, which is checked, only if it cannot even begin. A DateTimeFormatter is stricter: it wants the whole text. And each of its letters asks for one piece of data: MM is the month and mm the minutes, HH goes from 0 to 23 and hh from 1 to 12. A LocalDate has no hour: with HH it throws.', 'NumberFormat.parse tira una ParseException, que es verificada, solo si no puede ni empezar. Un DateTimeFormatter es más estricto: quiere el texto entero. Y cada una de sus letras pide un dato: MM es el mes y mm los minutos, HH va de 0 a 23 y hh de 1 a 12. Un LocalDate no tiene hora: con HH tira.'),
      ),
    ],
    B('In the first scene, ask for French, which has no file, and then for a key that is only in Spanish. In the second one, change to Germany. In the third one, read the same texts with German rules, and then one that does not begin with a number.', 'En la primera escena, pedí francés, que no tiene archivo, y después una clave que está solo en español. En la segunda, cambiá a Alemania. En la tercera, leé los mismos textos con reglas alemanas, y después uno que no empieza con un número.'),
    [
      Q(
        B('Beside the program there are three files. Text: a=1 and b=2. Text_en: a=3. Text_it: a=4. What does it print?', 'Al lado del programa hay tres archivos. Text: a=1 y b=2. Text_en: a=3. Text_it: a=4. ¿Qué imprime?'),
        [prints('12'), prints('42'), prints('32'), R('It throws a MissingResourceException', 'Tira una MissingResourceException', { kind: 'throws', exception: 'java.util.MissingResourceException' })],
        2,
        B('For Japanese there is nothing. Before the base one comes the default Locale, English: a is 3. b is not there, and its parent answers: 2.', 'Para japonés no hay nada. Antes que el de base viene el Locale por defecto, inglés: a es 3. b no está ahí, y contesta su padre: 2.'),
        [B('That would be so if the base one came before the default Locale.', 'Sería así si el de base viniera antes que el Locale por defecto.'), B('Nobody asked for Italian.', 'Nadie pidió italiano.'), null, B('It is thrown when there is no bundle, or when the key is in none of the chain.', 'Se tira cuando no hay ningún bundle, o cuando la clave no está en ninguno de la cadena.')],
        'control/52/c1',
      ),
      Q(
        ASK,
        [R('It throws a ParseException', 'Tira una ParseException', { kind: 'throws', exception: 'java.text.ParseException' }), prints('3 50'), prints('34 5'), prints('3 5')],
        1,
        B('In 3x4 it stops at the x: 3. In 5,0, the comma groups digits in the United States: it reads 50.', 'En 3x4 se detiene en la x: 3. En 5,0, la coma agrupa cifras en Estados Unidos: lee 50.'),
        [B('It would throw if the text began with the x.', 'Tiraría si el texto empezara con la x.'), null, B('It does not skip the x: it stops there.', 'No saltea la x: se detiene ahí.'), B('In the United States the comma is not the one of the decimals.', 'En Estados Unidos la coma no es la de los decimales.')],
        'control/52/c2',
      ),
      Q(
        ASK,
        [prints('150%'), prints('1.5%'), prints('2%'), prints('1%')],
        0,
        B('It multiplies by 100 and puts the sign.', 'Multiplica por 100 y pone el signo.'),
        [null, B('1.5 is not 1.5 out of 100: it is one and a half times the whole.', '1.5 no es 1.5 de cada 100: es una vez y media el total.'), B('It rounds after multiplying, not before.', 'Redondea después de multiplicar, no antes.'), B('It cuts nothing: 1.5 times 100 is exactly 150.', 'No recorta nada: 1.5 por 100 es justo 150.')],
        'control/52/c3',
      ),
    ],
    [
      OPEN,
      S(
        B('Which bundle answers', 'Qué bundle contesta'),
        B('Three files: App, App_en and App_es. The program sets the default Locale to en_US. -cp says where to look for them.', 'Tres archivos: App, App_en y App_es. El programa fija el Locale por defecto en en_US. -cp dice dónde buscarlos.'),
        'grep . lessons/52/data/*.properties\ncat lessons/52/Bundles.java\njava -cp lessons/52/data lessons/52/Bundles.java',
        B('For es_AR, es answers, and total comes from the base one. For French, en: the default Locale goes before the base one. For ROOT, the base one, whose getLocale() is empty. And discount is nowhere: MissingResourceException.', 'Para es_AR contesta es, y total viene del de base. Para francés, en: el Locale por defecto va antes que el de base. Para ROOT, el de base, que tiene un getLocale() vacío. Y discount no está en ningún lado: MissingResourceException.'),
        V('es is the bundle App_es, and it has a single key, title. total is not there: the arrow to its parent leads to App, the base one, and that is where its text comes from. Go on to line 11, which asks for French: there is no file for it, and the one that loads is App_en.', 'es es el bundle App_es, y tiene una sola clave, title. total no está ahí: la flecha a su padre lleva a App, el de base, y de ahí sale su texto. Seguí hasta la línea 11, que pide francés: no hay archivo para eso, y el que se carga es App_en.', '52/Bundles.java', { after: 9, mark: ['#App_es', '#App'] }, { 'main.es.name': 'App_es', 'main.es.<title>': 'Tienda', 'main.es.parent.<total>': 'Total: {0}' }, { panel: 'bundles' }),
      ),
      S(
        B('Numbers, currency and percent', 'Números, moneda y porcentaje'),
        B('The same three numbers in the United States and in Germany, and then a compact one.', 'Los mismos tres números en Estados Unidos y en Alemania, y después uno compacto.'),
        'cat lessons/52/Numbers.java\njava lessons/52/Numbers.java',
        B('1,234,567.891 and 1.234.567,891; $9.50 and 9,50 €; 26% and 26 %. The compact one: 12K and 12 thousand. In German, the space before the € is a non-breaking one: comparing it with an ordinary space gives false.', '1,234,567.891 y 1.234.567,891; $9.50 y 9,50 €; 26% y 26 %. El compacto: 12K y 12 thousand. En alemán, el espacio antes del € es uno que no se corta: compararlo con un espacio común da false.'),
      ),
      S(
        B('Reading numbers', 'Leer números'),
        B('Five texts. One of them throws: say which one.', 'Cinco textos. Uno tira: decí cuál.'),
        'cat lessons/52/Parse.java\njava lessons/52/Parse.java',
        B('1.5, 15, 0.25 and 12. The dot groups in Germany, 25% is divided by 100, and what is left is ignored. The last one throws a ParseException: the currency format wants its $.', '1.5, 15, 0.25 y 12. El punto agrupa en Alemania, 25% se divide por 100, y lo que sobra se ignora. El último tira una ParseException: el formato de moneda quiere su $.'),
      ),
      S(
        B('Messages with gaps', 'Mensajes con huecos'),
        B('MessageFormat fills {0} and {1}. Look at the quotes.', 'MessageFormat llena {0} y {1}. Mirá las comillas.'),
        'cat lessons/52/Messages.java\njava lessons/52/Messages.java',
        B('The gaps go by number, in any order, and the numbers come out with the format of the Locale. A single quote starts a text that is not looked at: that is why Its {0} comes out. To write one, you put two.', 'Los huecos van por número, en cualquier orden, y los números salen con el formato del Locale. Una comilla simple empieza un texto que no se mira: por eso sale Its {0}. Para escribir una, se ponen dos.'),
      ),
      S(
        B('Dates with a pattern', 'Fechas con un patrón'),
        B('The same date written in seven ways, and an eighth one that asks for the time.', 'La misma fecha escrita de siete maneras, y una octava que le pide la hora.'),
        'cat lessons/52/Dates.java\njava lessons/52/Dates.java',
        B('Two letters fill up with zeros, one does not. EEEE and MMMM are the whole names, in the language of the Locale. hh gives 02 at 14 hours. The last one throws: Unsupported field: HourOfDay. When reading, HH wants exactly two digits, and a single H takes the ones there are: 9:30 is read with H:mm and not with HH:mm.', 'Dos letras completan con ceros, una no. EEEE y MMMM son los nombres enteros, en el idioma del Locale. hh da 02 para las 14. La última tira: Unsupported field: HourOfDay. Al leer, HH quiere dos dígitos justos, y una sola H toma los que haya: 9:30 se lee con H:mm y no con HH:mm.'),
      ),
      check(52, 5),
      LEAVE,
    ],
    'api-resource-bundle',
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
    version: '0.27.0',
    kit: '0.11.0',
    exam: '1Z0-830',
    jdk: '21.0.13.1+2-LTS',
    image: 'eclipse-temurin:21.0.13.1_2-jdk-noble@sha256:94b1944cddd1829ecf6adec6f7b0dd9eb8727320d91309cf053ee9429baf5630',
    date: '2026-12-24',
    units,
    lessons,
    planned: plan.slice(lessons.length),
    faq,
    B,
  };
})();

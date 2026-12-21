/* The curriculum: the units and the lessons of the course. Each lesson names the objectives of
   the exam it covers (assets/exam.js holds their text) and the bank questions planned for it.
   This file owns the version of the course, the version of the lab kit and the JDK they pin;
   scripts/check.mjs compares the other places with it. The lesson id is the number a reader
   sees, and lesson N uses lab N: labs/lessons/NN. */
(() => {
  const L = (id, unit, slug, en, es, introEn, introEs, objectives, bank) => ({ id, unit, slug, title: { en, es }, intro: { en: introEn, es: introEs }, objectives, bank });
  window.JAVA_COURSE = {
    version: '0.1.0',
    kit: '0.1.0',
    exam: '1Z0-830',
    jdk: '21.0.13.1+2-LTS',
    image: 'eclipse-temurin:21.0.13.1_2-jdk-noble@sha256:94b1944cddd1829ecf6adec6f7b0dd9eb8727320d91309cf053ee9429baf5630',
    date: '2026-12-21',
    units: [
      { id: 0, title: { en: 'Start here', es: 'Antes de empezar' } },
      { id: 1, title: { en: 'Memory', es: 'La memoria' } },
      { id: 2, title: { en: 'Values and flow', es: 'Valores y flujo' } },
      { id: 3, title: { en: 'Classes and objects', es: 'Clases y objetos' } },
      { id: 4, title: { en: 'Inheritance and types', es: 'Herencia y tipos' } },
      { id: 5, title: { en: 'Exceptions and lambdas', es: 'Excepciones y lambdas' } },
      { id: 6, title: { en: 'Collections and streams', es: 'Colecciones y streams' } },
      { id: 7, title: { en: 'Threads', es: 'Hilos' } },
      { id: 8, title: { en: 'From the program to the world', es: 'Del programa al mundo' } },
    ],
    lessons: [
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
    ],
  };
})();

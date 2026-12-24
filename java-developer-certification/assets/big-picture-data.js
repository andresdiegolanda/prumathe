/* The big picture of the course: from the source file to the running program, with memory in the
   middle, and the journeys that follow a real program line by line.
   The memory drawn on the scene is one instant of a recording: models/picture/Library.java right
   after its line 19, in assets/traces/picture.js; scripts/check.mjs compares every cell with it.
   A stop about memory opens a step of
   a magnifier (assets/lupas.js), which is a step of a recording, and names its line.
   Lessons are named by slug, never by number. A piece whose lessons are not written yet is quiet:
   it has its card and no link. Drawn by assets/big-picture.js; coordinates on a 1300 by 720 scene. */
window.BIG_PICTURE = (() => {
  const B = (en, es) => ({ en, es });
  const CELL_NOT = B('The scene shows one instant. When a journey changes a value, the change is in its magnifier.', 'La escena muestra un instante. Cuando un recorrido cambia un valor, el cambio está en su lupa.');
  // A variable drawn as a cell: its name over what it holds, a value or an arrow.
  const variable = (type, name, text, what, lessons, fields = []) => ({
    top: name, text, label: B(`Variable ${name}`, `Variable ${name}`), sub: B(`declared ${type}`, `declarada ${type}`), what, not: CELL_NOT, lessons,
    fields: [[B('Type', 'Tipo'), type], [B('It holds', 'Guarda'), text], ...fields],
  });
  const field = (type, name, text, what, lessons) => ({
    top: name, text, label: B(`Field ${name}`, `Campo ${name}`), sub: B(`declared ${type} in Book`, `declarado ${type} en Book`), what, not: B('It is not in any frame: it lives and is lost with its object.', 'No está en ningún marco: vive y se pierde con su objeto.'), lessons,
    fields: [[B('Type', 'Tipo'), type], [B('Default value', 'Valor por defecto'), type === 'int' ? '0' : 'null'], [B('It holds', 'Guarda'), text]],
  });
  const element = (k, text) => ({
    top: String(k), text, label: B(`Box ${k} of the array`, `Caja ${k} del arreglo`), sub: B(`days[${k}]`, `days[${k}]`),
    what: B('One variable of the row, with a number instead of a name. In an int array it holds the value itself; in an array of objects it holds an arrow, or null.', 'Una variable de la fila, con un número en vez de un nombre. En un arreglo de int guarda el valor mismo; en un arreglo de objetos guarda una flecha, o null.'),
    not: B('There is no box 3: the length is 3, and the indexes go from 0 to 2.', 'No hay caja 3: el largo es 3, y los índices van de 0 a 2.'), lessons: ['arrays'],
    fields: [[B('Default value', 'Valor por defecto'), '0', B('until a line stores another one', 'hasta que una línea guarde otro')], [B('It holds', 'Guarda'), text]],
  });
  const kept = (text, more) => ({
    text, top: 'Integer', label: B(`The Integer object of ${text}`, `El objeto Integer de ${text}`), sub: B('one object for this value', 'un objeto para este valor'),
    what: B('An object with one int field. Every boxing of this value gives an arrow to this same object.', 'Un objeto con un campo int. Cada boxing de este valor da una flecha hacia este mismo objeto.'),
    not: more, lessons: ['wrappers'],
  });

  /* What a piece shows inside: a few rows of an example of what it holds, so that every name of the
     scene comes with something to look at. Code, and what the JDK did with it, come from the
     recordings: the source and the output of Hello.java and Library.java (assets/traces/00.js and
     assets/traces/picture.js), what javap prints for Hello.class (assets/traces/bytecode.js) and the
     programs of fragments/picture (assets/fragments.js). scripts/check.mjs checks them. */
  const TRACES = window.JAVA_TRACES || {}, FRAGMENTS = window.JAVA_FRAGMENTS || {}, BYTECODE = window.JAVA_BYTECODE || {};
  // The indentation of the code, as blank characters that are not white space: a drawing and its
  // line breaking would drop leading spaces.
  const BLANK = '\u2800';
  const indent = (s) => s.replace(/^ +/, (m) => BLANK.repeat(m.length));
  // The lines of a recorded source, numbered.
  const numbered = (key) => (TRACES[key]?.source || []).map((line, i) => [String(i + 1), indent(line)]);
  // What a recorded program printed, one row per line of the program that printed something.
  const printed = (key) => {
    const rows = [];
    let seen = '';
    for (const s of TRACES[key]?.steps || []) {
      if (s.out.length <= seen.length) continue;
      for (const text of s.out.slice(seen.length).replace(/\n$/, '').split('\n')) rows.push([B(`line ${s.line}`, `línea ${s.line}`), text]);
      seen = s.out;
    }
    return rows;
  };
  // Lines from..to of a fragment, joined: what javac refused (✗), or a call with what it printed as a comment.
  const proof = (key, from, to = from) => {
    const f = FRAGMENTS[key];
    if (!f) return '';
    const code = f.code.split('\n').slice(from - 1, to).map((l) => l.trim()).join(' ');
    return f.kind === 'compile-error' ? `✗ ${code}` : `${code} // ${f.out.trim()}`;
  };
  // The code of one method as javap -c -l prints it: one row per instruction, with the line of the
  // source it comes from and its offset in bytes. The constant pool numbers and the descriptors
  // are left out: a call keeps its name and the types of its parameters, and a field its class.
  const SIMPLE = { Z: 'boolean', B: 'byte', C: 'char', S: 'short', I: 'int', J: 'long', F: 'float', D: 'double' };
  const last = (name) => name.split('/').pop();
  const params = (desc) => {
    const s = desc.slice(1, desc.indexOf(')')), out = [];
    for (let i = 0; i < s.length; ) {
      let dims = '';
      for (; s[i] === '['; i++) dims += '[]';
      if (s[i] === 'L') {
        const end = s.indexOf(';', i);
        out.push(last(s.slice(i + 1, end)) + dims);
        i = end + 1;
      } else out.push(SIMPLE[s[i++]] + dims);
    }
    return out.join(', ');
  };
  const operand = (arg) => {
    const c = /\/\/ (\w+) (.*)$/.exec(arg);
    if (!c) return arg.trim();
    const [, kind, ref] = c;
    if (kind === 'String') return `"${ref}"`;
    if (kind === 'Field') return last(ref.split(':')[0]);
    if (kind === 'Method' || kind === 'InterfaceMethod') return `${ref.split(':')[0].split('.').pop()}(${params(ref.slice(ref.indexOf(':') + 1))})`;
    if (kind === 'InvokeDynamic') return ref.split(':')[1];
    return last(ref);
  };
  const bytecode = (key, method) => {
    const lines = BYTECODE[key]?.javap || [], start = lines.findIndex((l) => l.trim() === method), code = [], at = new Map();
    for (let i = start + 1; start >= 0 && i < lines.length && !/^ {0,2}\S/.test(lines[i]); i++) {
      const op = /^\s+(\d+): (\w+)\s*(.*)$/.exec(lines[i]), ln = /^\s+line (\d+): (\d+)$/.exec(lines[i]);
      if (op) code.push([+op[1], op[2], op[3]]);
      else if (ln) at.set(+ln[2], ln[1]);
    }
    let line = '';
    return code.map(([offset, name, arg]) => [(line = at.get(offset) || line), String(offset), `${name} ${operand(arg)}`.trim()]);
  };
  /* The text of a stop that opens no magnifier and says what a program did, only if it did it: what
     javac wrote in the class file for the call of a line, or what the console gained with a line.
     Otherwise the stop has no text, and scripts/check.mjs fails. */
  const NOTHING = B('', '');
  const chosen = (key, line, method, en, es) => {
    const lines = BYTECODE[key]?.javap || [], at = new RegExp(`^\\s+line ${line}: (\\d+)$`), from = lines.map((l) => at.exec(l)).find(Boolean)?.[1];
    const call = from && lines.slice(lines.findIndex((l) => l.startsWith('  public static void main') && l.endsWith(';'))).filter((l) => Number(/^\s+(\d+): /.exec(l)?.[1]) >= Number(from)).find((l) => l.includes('invokevirtual'));
    return call?.endsWith(`// Method ${method}`) ? B(en, es) : NOTHING;
  };
  // What the console gained from the moment a line of main starts until main goes on.
  const printedBy = (key, line) => {
    const steps = TRACES[key]?.steps || [], from = steps.findIndex((x) => x.line === line), to = steps.findIndex((x, n) => n >= from && !x.call && x.stack.length === 1);
    return from < 1 || to < 0 ? null : steps[to].out.slice(steps[from - 1].out.length).replace(/\n$/, '');
  };
  const gave = (key, line, text, en, es) => (printedBy(key, line) === text ? B(en, es) : NOTHING);
  // Every piece that shows an example: its rows, with a card that says what they are.
  const SHOWS = {
    source: {
      id: 'text', mono: true, rows: numbered('00/Hello'),
      label: B('The text of Hello.java', 'El texto de Hello.java'), sub: B('its lines, numbered', 'sus líneas, numeradas'),
      what: B('The program that journey A compiles and runs, as javac reads it. The numbers are the lines that the errors of the compiler, the stops and the bytecode name.', 'El programa que el recorrido A compila y corre, tal como lo lee javac. Los números son las líneas que nombran los errores del compilador, las paradas y el bytecode.'),
      not: B('Nothing in it runs yet: it is text until javac turns it into Hello.class.', 'Nada de esto corre todavía: es texto hasta que javac lo convierte en Hello.class.'),
    },
    properties: {
      id: 'pairs', mono: true, rows: [['loan.days=21'], ['max.loans=3']],
      label: B('Two keys and their values', 'Dos claves con sus valores'), sub: B('one pair per line', 'un par por línea'),
      what: B('One pair per line: the key, an equals sign and the value. The program asks for loan.days and gets the text 21.', 'Un par por línea: la clave, un signo igual y el valor. El programa pide loan.days y recibe el texto 21.'),
      not: B('Every value is a text: the program converts 21 to a number if it needs one.', 'Todo valor es un texto: el programa convierte 21 en número si lo necesita.'),
    },
    module: {
      id: 'declaration', mono: true, rows: [['module library {'], [indent('  exports library;')], [indent('  requires java.sql;')], ['}']],
      label: B('A module declaration', 'Una declaración de módulo'), sub: B('the module library', 'el módulo library'),
      what: B('The module library exports its package library to other modules and requires java.sql, a module of the JDK. java.base, with java.lang inside, is required without saying it.', 'El módulo library exporta su paquete library a otros módulos y requiere java.sql, un módulo del JDK. java.base, con java.lang adentro, se requiere sin decirlo.'),
      not: B('A package that is not exported cannot be used from another module, even if its classes are public.', 'Un paquete que no se exporta no se puede usar desde otro módulo, aunque sus clases sean públicas.'),
    },
    classfile: {
      id: 'bytecode', mono: true, head: [B('line', 'línea'), B('byte', 'byte'), B('instruction', 'instrucción')], rows: bytecode('00/Hello', 'public static void main(java.lang.String[]);'),
      label: B('The bytecode of main', 'El bytecode de main'), sub: B('what javap -c prints, line by line', 'lo que imprime javap -c, línea por línea'),
      what: B('The code of main in Hello.class, as the JVM receives it: one instruction per row, with the line of Hello.java it comes from and the byte where it starts. Line 3 becomes bipush 21 and istore_1: the int goes into local variable 1, version. Line 4 puts an arrow to "Java" into variable 2, name: ldc and astore_2. Each instruction takes its values from a small stack of operands of the frame, and leaves its result there.', 'El código de main en Hello.class, tal como lo recibe la JVM: una instrucción por fila, con la línea de Hello.java de la que sale y el byte donde empieza. La línea 3 se vuelve bipush 21 e istore_1: el int va a la variable local 1, version. La línea 4 pone en la variable 2, name, una flecha hacia "Java": ldc y astore_2. Cada instrucción toma sus valores de una pequeña pila de operandos del marco, y deja ahí su resultado.'),
      not: B('It is not the machine code of a processor: the JVM interprets it, or compiles it while the program runs. It keeps no names of local variables: version is slot 1 and name is slot 2. The numbers of the constant pool and the full descriptors are left out here.', 'No es el código de máquina de un procesador: la JVM lo interpreta, o lo compila mientras el programa corre. No guarda nombres de variables locales: version es el lugar 1 y name es el lugar 2. Los números del pool de constantes y los descriptores completos quedan afuera acá.'),
      fields: [
        ['bipush 21', B('puts the int 21 on the operand stack', 'pone el int 21 en la pila de operandos')],
        ['istore_1', B('takes it off and stores it in local variable 1, version: the value itself', 'lo saca y lo guarda en la variable local 1, version: el valor mismo')],
        ['ldc "Java"', B('puts the arrow to the String "Java" of the pool', 'pone la flecha hacia el String "Java" del pool')],
        ['astore_2', B('stores that arrow in local variable 2, name', 'guarda esa flecha en la variable local 2, name')],
        ['getstatic System.out', B('puts the arrow that the static field System.out holds', 'pone la flecha que guarda el campo estático System.out')],
        ['aload_2, iload_1', B('put the content of variable 2, an arrow, or of variable 1, an int', 'ponen el contenido de la variable 2, una flecha, o de la variable 1, un int')],
        ['invokevirtual', B('calls println on that PrintStream, with the argument from the stack', 'llama a println sobre ese PrintStream, con el argumento de la pila')],
        ['println(String), println(int)', B('two different methods: javac chose each one by the type of its argument', 'dos métodos distintos: javac eligió cada uno por el tipo de su argumento')],
        ['return', B('ends main, and its frame goes away', 'termina main, y su marco se va')],
      ],
    },
    jar: {
      id: 'entries', mono: true, rows: [['META-INF/MANIFEST.MF'], ['Hello.class']],
      label: B('What hello.jar holds', 'Lo que guarda hello.jar'), sub: B('two entries', 'dos entradas'),
      what: B('A ZIP file with the class files and a manifest. With Main-Class: Hello in the manifest, java -jar hello.jar runs Hello.', 'Un archivo ZIP con los archivos de clase y un manifiesto. Con Main-Class: Hello en el manifiesto, java -jar hello.jar corre Hello.'),
      not: B('It holds no source files unless someone adds them, and no JVM.', 'No guarda archivos fuente salvo que alguien los agregue, ni una JVM.'),
    },
    image: {
      id: 'files', mono: true, rows: [['image/bin/java'], ['image/lib/…']],
      label: B('Two folders of the image', 'Dos carpetas de la imagen'), sub: B('a launcher and the modules', 'un lanzador y los módulos'),
      what: B('The folder that jlink writes: bin/java, a launcher of its own, and lib, where the classes of the modules it joined are kept, in a format of the implementation. The program runs with image/bin/java, with no JDK installed.', 'La carpeta que escribe jlink: bin/java, un lanzador propio, y lib, donde quedan las clases de los módulos que unió, en un formato de la implementación. El programa corre con image/bin/java, sin un JDK instalado.'),
      not: B('It runs only on the kind of system it was made for: an image for Linux does not run on Windows.', 'Corre solo en el tipo de sistema para el que se hizo: una imagen para Linux no corre en Windows.'),
    },
    launcher: {
      id: 'run', mono: true, rows: [['$ java Hello'], ...printed('00/Hello').map((r) => [r[1]])],
      label: B('Running Hello', 'Correr Hello'), sub: B('the command and what main printed', 'el comando y lo que imprimió main'),
      what: B('java takes the name of the class, Hello, not the name of a file. The lines under it are what main printed, from the recording of the program.', 'java recibe el nombre de la clase, Hello, no el de un archivo. Las líneas de abajo son lo que imprimió main, según la grabación del programa.'),
      not: B('java Hello.class fails: the JVM looks for a class whose name is Hello.class.', 'java Hello.class falla: la JVM busca una clase que se llama Hello.class.'),
    },
    path: {
      id: 'options', mono: true, rows: [['--class-path', 'out'], ['--module-path', 'mods']],
      label: B('Two places to look', 'Dos lugares donde buscar'), sub: B('one per option', 'uno por opción'),
      what: B('--class-path out, or -cp out, makes java look for classes in the folder out. --module-path mods, or -p mods, looks for modules in the folder mods.', '--class-path out, o -cp out, hace que java busque clases en la carpeta out. --module-path mods, o -p mods, busca módulos en la carpeta mods.'),
      not: B('Without --class-path, it is the current folder. And a JAR file goes in the path by its own name, not by the folder where it is.', 'Sin --class-path, es la carpeta actual. Y un archivo JAR va en el path con su propio nombre, no con la carpeta donde está.'),
    },
    loading: {
      id: 'steps', rows: [[B('load', 'carga'), 'Library.class'], [B('link', 'enlace'), 'loans = 0'], [B('initialize', 'inicializa'), B('initial values of statics', 'valores iniciales de static')], [B('call', 'llama'), 'main(args)']],
      label: B('Four steps before main', 'Cuatro pasos antes de main'), sub: B('with Library, the program of the scene', 'con Library, el programa de la escena'),
      what: B('The JVM reads Library.class; links it, which gives loans its default value, 0; initializes it, which runs the initial values of its static fields; and only then calls main.', 'La JVM lee Library.class; la enlaza, lo que le da a loans su valor por defecto, 0; la inicializa, lo que corre los valores iniciales de sus campos estáticos; y recién ahí llama a main.'),
      not: B('Book is not initialized here: that happens right before it is first used, on line 8.', 'Book no se inicializa acá: eso pasa justo antes de su primer uso, en la línea 8.'),
    },
    threads: {
      id: 'stacks', rows: [['main', B('the stack of the scene', 'la pila de la escena')], ['Thread-0', B('a stack of its own', 'una pila propia')]],
      label: B('One stack per thread', 'Una pila por hilo'), sub: B('two of them', 'dos de ellas'),
      what: B('A thread started with new Thread(...).start() gets a stack, with the frames of its own calls, starting with run.', 'Un hilo arrancado con new Thread(...).start() tiene una pila, con los marcos de sus propias llamadas, empezando por run.'),
      not: B('Thread-0 does not see the frames of main: what both reach is the heap and the static fields.', 'Thread-0 no ve los marcos de main: lo que alcanzan los dos es el montón y los campos estáticos.'),
    },
    virtual: {
      id: 'carriers', rows: [[B('carrier 1', 'portador 1'), 'V1 · V3'], [B('carrier 2', 'portador 2'), 'V2']],
      label: B('Many on few', 'Muchos sobre pocos'), sub: B('three virtual threads, two carriers', 'tres hilos virtuales, dos portadores'),
      what: B('Three virtual threads take turns on two platform threads. While V1 waits, carrier 1 runs V3; when V1 can go on, a free carrier takes it.', 'Tres hilos virtuales se turnan sobre dos hilos de plataforma. Mientras V1 espera, el portador 1 corre V3; cuando V1 puede seguir, lo toma un portador libre.'),
      not: B('The code of V1 does not know which carrier runs it: Thread.currentThread() returns V1 itself.', 'El código de V1 no sabe qué portador lo corre: Thread.currentThread() devuelve el propio V1.'),
    },
    collector: {
      id: 'reach', rows: [[B('starts at', 'empieza en'), B('the frames and the static fields', 'los marcos y los campos estáticos')], [B('reaches', 'alcanza'), 'Book, int[3], "Dune", Integer 3'], [B('takes back', 'recupera'), B('what it does not reach', 'lo que no alcanza')]],
      label: B('What it looks at', 'Lo que mira'), sub: B('at the instant of the scene', 'en el instante de la escena'),
      what: B('It starts at the boxes of the stack and at the static fields, follows every arrow and marks what it reaches: in the scene, the objects that the variables of main point to. Whatever it does not reach, it can take back.', 'Empieza en las cajas de la pila y en los campos estáticos, sigue cada flecha y marca lo que alcanza: en la escena, los objetos a los que apuntan las variables de main. Lo que no alcanza, lo puede recuperar.'),
      not: B('At this instant there is nothing to take back: every object drawn still has an arrow.', 'En este instante no hay nada para recuperar: cada objeto dibujado todavía tiene una flecha.'),
    },
    lambda: {
      id: 'captured', mono: true, rows: [[B('code', 'código'), 'Runnable r = () -> System.out.println(n);'], [B('copies', 'copia'), 'n']],
      label: B('A lambda and what it keeps', 'Una lambda y lo que guarda'), sub: B('n is effectively final', 'n es efectivamente final'),
      what: B('Evaluating the lambda gives an object that implements Runnable. It keeps a copy of n, the local variable it uses, so that it can print it when run() is called, even after the frame of n is gone.', 'Evaluar la lambda da un objeto que implementa Runnable. Guarda una copia de n, la variable local que usa, para poder imprimirla cuando se llame a run(), aunque el marco de n ya no esté.'),
      not: B('It cannot change n, and n cannot change after it: a captured local variable has to be final or effectively final.', 'No puede cambiar n, y n no puede cambiar después: una variable local capturada tiene que ser final o efectivamente final.'),
    },
    console: {
      id: 'printed', mono: true, rows: printed('picture/Library'),
      label: B('What Library.java prints', 'Lo que imprime Library.java'), sub: B('after the instant of the scene', 'después del instante de la escena'),
      what: B('Line 13 prints book.pages, which lend set to 310, and line 14 prints loans, 1. At the instant of the scene, line 19, nothing has been printed yet.', 'La línea 13 imprime book.pages, que lend puso en 310, y la línea 14 imprime loans, 1. En el instante de la escena, la línea 19, todavía no se imprimió nada.'),
      not: B('println does not print the box: it prints a text made from what the box holds.', 'println no imprime la caja: imprime un texto hecho con lo que guarda la caja.'),
    },
    file: {
      id: 'contents', mono: true, rows: [[B('path', 'ruta'), 'loans.txt'], [B('text', 'texto'), 'Dune;310']],
      label: B('A file and its text', 'Un archivo y su texto'), sub: B('written with Files', 'escrito con Files'),
      what: B('Files.writeString(Path.of("loans.txt"), "Dune;310") writes the text in the file, and Files.readString reads it back, even after the program ends and starts again.', 'Files.writeString(Path.of("loans.txt"), "Dune;310") escribe el texto en el archivo, y Files.readString lo vuelve a leer, aunque el programa termine y vuelva a empezar.'),
      not: B('Path.of does not create the file: it only names it.', 'Path.of no crea el archivo: solo lo nombra.'),
    },
    bytes: {
      id: 'stream', mono: true, rows: [['writeObject', 'book'], ['bytes', 'AC ED 00 05 73 72 …']],
      label: B('The first bytes', 'Los primeros bytes'), sub: B('of an ObjectOutputStream', 'de un ObjectOutputStream'),
      what: B('If Book implemented Serializable, writeObject(book) would start like this: AC ED is the magic number of the stream and 00 05 its version, 73 starts an object and 72 the description of its class. Then come the name Book, its fields and their values.', 'Si Book implementara Serializable, writeObject(book) empezaría así: AC ED es el número mágico del flujo y 00 05 su versión, 73 empieza un objeto y 72 la descripción de su clase. Después vienen el nombre Book, sus campos y sus valores.'),
      not: B('It is not the memory of the object: an arrow is written as the object it points to, never as an address.', 'No es la memoria del objeto: una flecha se escribe como el objeto al que apunta, nunca como una dirección.'),
    },
    bundle: {
      id: 'texts', mono: true, rows: [['Messages_en', 'loan=Loan'], ['Messages_es', 'loan=Préstamo']],
      label: B('One key, two languages', 'Una clave, dos idiomas'), sub: B('two properties files', 'dos archivos de propiedades'),
      what: B('ResourceBundle.getBundle("Messages", locale) picks the file of the language: getString("loan") gives Loan in English and Préstamo in Spanish.', 'ResourceBundle.getBundle("Messages", locale) elige el archivo del idioma: getString("loan") da Loan en inglés y Préstamo en español.'),
      not: B('The key does not change with the language: only the value does.', 'La clave no cambia con el idioma: solo el valor.'),
    },
    logging: {
      id: 'record', mono: true, rows: [['log.info', '"lent Dune"'], [B('goes to', 'va a'), 'System.err']],
      label: B('A message, taken out', 'Un mensaje, llevado afuera'), sub: B('by the default ConsoleHandler', 'por el ConsoleHandler de fábrica'),
      what: B('The program gives the message to its Logger with log.info, at level INFO. The ConsoleHandler publishes it to System.err, as a short text that SimpleFormatter makes.', 'El programa le da el mensaje a su Logger con log.info, con nivel INFO. El ConsoleHandler lo publica en System.err, como un texto corto que arma SimpleFormatter.'),
      not: B('A message below the level of the handler is not published: the ConsoleHandler starts at INFO, so FINE and the levels under it are left out.', 'Un mensaje por debajo del nivel del handler no se publica: el ConsoleHandler arranca en INFO, así que FINE y los niveles de abajo quedan afuera.'),
    },
  };

  return {
    // The course glossary, from assets/glossary.js: the same terms that the lessons open with G.
    glossary: window.JAVA_GLOSSARY,
    lupas: window.JAVA_LUPAS,
    // The instant of the scene, for scripts/check.mjs: the program, its line and what draws it.
    instant: { program: 'picture/Library', after: 19 },
    config: {
      course: 'JAVA_COURSE',
      name: B('Java SE 21 Developer', 'Java SE 21 Developer'),
      langs: ['en', 'es'],
      themeKey: 'java-course-theme',
      langKey: 'java-course-language',
      home: 'index.html',
      items: B('What travels', 'Qué viaja'),
      item: B('Item', 'Elemento'),
      held: B('Where it lives', 'Dónde vive'),
      itemsIntro: B('Four things travel in this picture. Each letter rides on the dot when a journey carries it; "Where it lives" marks the pieces that keep them.', 'Cuatro cosas viajan en este dibujo. Cada letra va con el punto cuando un recorrido la lleva; «Dónde vive» marca las piezas que las guardan.'),
    },
    title: B('Big picture', 'Panorama'),
    subtitle: B('From the source file to the running program, and where everything lives', 'Del archivo fuente al programa corriendo, y dónde vive cada cosa'),
    intro: [
      B('You write a source file, the compiler checks it, the JVM runs it. In the middle is memory while the program runs: the stack with its frames, the heap with its objects, and the class area.', 'Escribís un archivo fuente, el compilador lo comprueba, la JVM lo corre. En el medio está la memoria mientras el programa corre: la pila con sus marcos, el montón con sus objetos, y la zona de clases.'),
      B('Pick a journey. Each one follows a real program, line by line: the stop says what its line does, and the magnifier shows the code and the memory right after it. They are recordings of the program on the JDK of the course.', 'Elegí un recorrido. Cada uno sigue un programa real, línea por línea: la parada dice qué hace su línea, y la lupa muestra el código y la memoria justo después. Son grabaciones del programa en el JDK del curso.'),
      B('The memory of the scene is one instant of one program, Library.java: its line 19 has just run. Journey S gets there line by line. Click any box, piece or area for its card.', 'La memoria de la escena es un instante de un programa, Library.java: acaba de correr su línea 19. El recorrido S llega hasta ahí línea por línea. Hacé clic en cualquier caja, pieza o zona para ver su ficha.'),
    ],
    tags: {
      rec: { label: B('Recorded', 'Grabado'), text: B('What the stop says comes from a recording of the program on the JDK of the course.', 'Lo que dice la parada sale de una grabación del programa en el JDK del curso.') },
      lab: { label: B('Lab', 'Laboratorio'), text: B('The kit has a program that shows the same: the command is in the lab of the lesson.', 'El kit tiene un programa que muestra lo mismo: el comando está en el laboratorio de la lección.') },
      model: { label: B('Model', 'Modelo'), text: B('Explained by the official documentation; no recording shows it.', 'Lo explica la documentación oficial; ninguna grabación lo muestra.') },
    },
    legend: {
      edges: {
        call: B('the program goes on: a file is read or written, a line runs, a text is printed', 'el programa avanza: se lee o se escribe un archivo, corre una línea, se imprime un texto'),
        read: B('a reference: from the box that holds the arrow to the object', 'una referencia: de la caja que guarda la flecha hasta el objeto'),
      },
      tones: {
        plain: B('what you write, the tools and the outside', 'lo que escribís, las herramientas y lo de afuera'),
        outside: B('the heap, where objects live', 'el montón, donde viven los objetos'),
        store: B('the rest of the memory of the program', 'el resto de la memoria del programa'),
      },
      stamps: { ok: B('it works, or it is the same object', 'funciona, o es el mismo objeto'), deny: B('an error, or an object that is lost', 'un error, o un objeto que se pierde'), info: B('only notes', 'solo anota') },
      short: {
        title: B('Reading the picture', 'Cómo leer el dibujo'),
        call: B('runs, writes, prints', 'corre, escribe, imprime'),
        read: B('an arrow to an object', 'una flecha a un objeto'),
      },
    },
    scene: { w: 1500, h: 1006 },
    sceneLegend: { x: 1208, y: 644, w: 280, h: 140 },
    zones: [
      { id: 'write', x: 12, y: 36, w: 380, h: 347, label: B('What you write', 'Lo que escribís'),
        what: B('Text files. The source files, with the classes; module-info.java, when the program is a module; and files the program reads while it runs, such as a properties file.', 'Archivos de texto. Los archivos fuente, con las clases; module-info.java, cuando el programa es un módulo; y archivos que el programa lee mientras corre, como uno de propiedades.'),
        not: B('None of this runs as it is: the JVM runs what the compiler writes.', 'Nada de esto corre tal cual: la JVM corre lo que escribe el compilador.'), lessons: ['before-you-start'] },
      { id: 'compile', x: 12, y: 395, w: 380, h: 598, label: B('The compiler', 'El compilador'),
        what: B('javac checks the whole source before anything runs, and writes the class files. The JAR and the image of jlink are ways to pack them.', 'javac comprueba todo el fuente antes de que algo corra, y escribe los archivos de clase. El JAR y la imagen de jlink son formas de empaquetarlos.'),
        not: B('It does not run the program: it does not know what a variable will hold or which exception will come.', 'No corre el programa: no sabe qué va a guardar una variable ni qué excepción va a aparecer.'), lessons: ['before-you-start', 'primitive-and-object'] },
      { id: 'launch', x: 406, y: 834, w: 788, h: 153, label: B('The launch', 'El arranque'),
        what: B('What happens between typing java and the first line of main: a JVM starts, finds the class, loads it, initializes it and calls main.', 'Lo que pasa entre escribir java y la primera línea de main: arranca una JVM, encuentra la clase, la carga, la inicializa y llama a main.'),
        not: B('No line of main has run yet.', 'Todavía no corrió ninguna línea de main.'), lessons: ['before-you-start'] },
      { id: 'memory', x: 406, y: 36, w: 788, h: 786, tone: 'store', label: B('Memory while running', 'La memoria al correr'),
        what: B('Three places. The stack of each thread, with a frame for every call in progress; the heap, one for the whole program, with the objects; and the class area, with what belongs to a class and not to an object.', 'Tres lugares. La pila de cada hilo, con un marco por cada llamada en curso; el montón, uno para todo el programa, con los objetos; y la zona de clases, con lo que es de una clase y no de un objeto.'),
        not: B('It is a model: it says what each thing holds and how long it lasts, not at which address the JVM puts it.', 'Es un modelo: dice qué guarda cada cosa y cuánto dura, no en qué dirección la pone la JVM.'), lessons: ['before-you-start', 'primitive-and-object'] },
      { id: 'heap', parent: 'memory', x: 880, y: 62, w: 304, h: 701, tone: 'outside', label: B('The heap', 'El montón'),
        what: B('Where every object lives, arrays included. It is created when the JVM starts, and all the threads share it. An object stays while something can reach it, whatever method created it.', 'Donde vive todo objeto, también los arreglos. Se crea cuando arranca la JVM, y lo comparten todos los hilos. Un objeto sigue ahí mientras algo pueda alcanzarlo, sin importar qué método lo creó.'),
        not: B('It has no variables with a name of their own: to use an object, the program needs an arrow that starts in the stack or in a class.', 'No tiene variables con nombre propio: para usar un objeto, el programa necesita una flecha que empiece en la pila o en una clase.'), lessons: ['primitive-and-object', 'no-arrows'] },
      { id: 'out', x: 1208, y: 36, w: 280, h: 593, label: B('Outwards', 'Hacia afuera'),
        what: B('Where the program leaves something that is still there when its memory is gone: text on the console, a file, the bytes of an object, a line of a log. And a text it brings in, in the language of whoever reads it.', 'Donde el programa deja algo que sigue ahí cuando su memoria ya no está: texto en la consola, un archivo, los bytes de un objeto, una línea de un log. Y un texto que trae, en el idioma de quien lo lee.'),
        not: B('Nothing here is an object of the program.', 'Nada de esto es un objeto del programa.'), lessons: ['before-you-start'] },
    ],
    nodes: {
      source: {
        zone: 'write', x: 26, y: 62, w: 352, h: 182, icon: 'code', table: SHOWS.source, label: B('Source file', 'Archivo fuente'), sub: B('Hello.java', 'Hello.java'), short: B('Source', 'Fuente'),
        what: B('A text file with one or more classes. main is the method where the program starts.', 'Un archivo de texto con una o más clases. main es el método donde empieza el programa.'),
        not: B('It is not what runs. Changing it changes nothing until it is compiled again.', 'No es lo que corre. Cambiarlo no cambia nada hasta compilarlo de nuevo.'), lessons: ['before-you-start'],
      },
      properties: {
        zone: 'write', x: 26, y: 256, w: 160, h: 113, icon: 'list', table: SHOWS.properties, label: B('Properties', 'Propiedades'), sub: B('library.properties', 'library.properties'), short: B('Properties', 'Propiedades'),
        what: B('A text file of key and value pairs. A program reads its texts from it, with one file per language.', 'Un archivo de texto con pares de clave y valor. Un programa lee de ahí sus textos, con un archivo por idioma.'),
        not: B('javac does not compile it: the program looks for it while it runs.', 'javac no lo compila: el programa lo busca mientras corre.'), lessons: ['localization'],
      },
      module: {
        zone: 'write', x: 210, y: 256, w: 168, h: 113, icon: 'boxes', table: SHOWS.module, label: B('module-info.java', 'module-info.java'), short: B('Module', 'Módulo'),
        what: B('The declaration of a module: its name, the packages it exports and the modules it requires.', 'La declaración de un módulo: su nombre, los paquetes que exporta y los módulos que requiere.'),
        not: B('A program does not need one: without it, its classes are in the unnamed module.', 'Un programa no lo necesita: sin él, sus clases están en el módulo sin nombre.'), lessons: ['modules', 'services'],
      },
      compiler: {
        zone: 'compile', x: 26, y: 421, w: 352, h: 196, icon: 'check', label: B('javac', 'javac'), sub: B('checks, then writes', 'comprueba y después escribe'), short: B('javac', 'javac'),
        table: {
          id: 'checks', mono: true,
          // Each example is a program of fragments/picture: lines from..to of it, what javac did with it.
          proofs: [['picture/Types', 3, 3], ['picture/Overload', 6, 6], ['picture/Assign', 3, 4], ['picture/Unreachable', 3, 4], ['picture/Checked', 3, 3], ['picture/Switch', 3, 3]],
          rows: [[B('names and types', 'nombres y tipos'), proof('picture/Types', 3)], [B('overloading', 'sobrecarga'), proof('picture/Overload', 6)], [B('definite assignment', 'asignación definitiva'), proof('picture/Assign', 3, 4)], [B('unreachable code', 'código inalcanzable'), proof('picture/Unreachable', 3, 4)], [B('checked exceptions', 'excepciones verificadas'), proof('picture/Checked', 3)], [B('exhaustiveness', 'exhaustividad'), proof('picture/Switch', 3)]],
          label: B('What javac checks', 'Qué comprueba javac'), sub: B('six of its checks, with an example each', 'seis de sus comprobaciones, con un ejemplo cada una'),
          what: B('Rules of the language that the compiler applies to the text of the program. One that is not met stops everything: javac prints the error and writes no class file. Each row has an example, compiled with the JDK of the course: ✗ marks the lines that javac refused, and a comment, what a call printed when it ran.', 'Reglas del lenguaje que el compilador aplica al texto del programa. Una que no se cumple frena todo: javac imprime el error y no escribe el archivo de clase. Cada fila tiene un ejemplo, compilado con el JDK del curso: ✗ marca las líneas que javac rechazó, y un comentario, lo que imprimió una llamada al correr.'),
          not: B('They look at types and paths of the code, never at the values the program will have.', 'Miran tipos y caminos del código, nunca los valores que va a tener el programa.'), lessons: ['primitive-and-object', 'numeric-types', 'deciding', 'repeating', 'overloading', 'casts-and-patterns', 'generics', 'try-catch-finally'],
          fields: [
            [B('Names and types', 'Nombres y tipos'), B('each name is declared', 'cada nombre está declarado'), B('and each value fits the type of its variable', 'y cada valor entra en el tipo de su variable')],
            [B('Overloading', 'Sobrecarga'), B('which method a call means', 'qué método nombra una llamada'), B('chosen by the types of the arguments', 'se elige por los tipos de los argumentos')],
            [B('Definite assignment', 'Asignación definitiva'), B('a local has a value before it is read', 'una local tiene valor antes de leerse')],
            [B('Unreachable code', 'Código inalcanzable'), B('no statement that can never run', 'ninguna sentencia que nunca puede correr')],
            [B('Checked exceptions', 'Excepciones verificadas'), B('caught or declared', 'capturadas o declaradas')],
            [B('Exhaustiveness', 'Exhaustividad'), B('a switch expression covers every value', 'una expresión switch cubre todos los valores')],
          ],
        },
        what: B('The compiler. It reads source files, checks them and writes one class file per class.', 'El compilador. Lee archivos fuente, los comprueba y escribe un archivo de clase por clase.'),
        not: B('That it compiles does not mean that it works: a null or an index out of range shows only while running.', 'Que compile no quiere decir que funcione: un null o un índice fuera de rango aparecen recién al correr.'), lessons: ['before-you-start', 'primitive-and-object', 'numeric-types', 'deciding', 'repeating', 'overloading', 'casts-and-patterns', 'generics'],
      },
      classfile: {
        zone: 'compile', x: 26, y: 629, w: 352, h: 237, icon: 'doc', table: SHOWS.classfile, label: B('Class file', 'Archivo de clase'), sub: B('Hello.class', 'Hello.class'), short: B('.class', '.class'), holds: ['C'],
        what: B('What javac writes for a class, in the binary format that the JVM loads.', 'Lo que javac escribe para una clase, en el formato binario que carga la JVM.'),
        not: B('It is not a program for one operating system: a JVM runs it, on any system that has one.', 'No es un programa para un sistema operativo: lo corre una JVM, en cualquier sistema que tenga una.'), lessons: ['before-you-start', 'overloading'],
      },
      jar: {
        zone: 'compile', x: 26, y: 878, w: 176, h: 101, icon: 'boxes', table: SHOWS.jar, label: B('JAR', 'JAR'), sub: B('hello.jar', 'hello.jar'), short: B('JAR', 'JAR'),
        what: B('An archive, in ZIP format, with class files and other files a program needs. With module-info.class in its root it is a modular JAR.', 'Un archivo comprimido, en formato ZIP, con archivos de clase y otros que un programa necesita. Con module-info.class en su raíz es un JAR modular.'),
        not: B('It does not bring a JVM: whoever runs it needs one.', 'No trae una JVM: quien lo corre necesita una.'), lessons: ['build-and-migrate'],
      },
      image: {
        zone: 'compile', x: 214, y: 878, w: 164, h: 101, icon: 'layers', table: SHOWS.image, label: B('jlink', 'jlink'), sub: B('a runtime image', 'imagen de runtime'), short: B('jlink', 'jlink'),
        what: B('A tool that joins a set of modules and the ones they depend on into a runtime image made to measure.', 'Una herramienta que une un conjunto de módulos y aquellos de los que dependen en una imagen de ejecución a medida.'),
        not: B('It does not compile: it starts from modules that are already compiled.', 'No compila: parte de módulos ya compilados.'), lessons: ['build-and-migrate'],
      },
      launcher: {
        zone: 'launch', x: 420, y: 860, w: 220, h: 113, icon: 'play', table: SHOWS.launcher, label: B('java', 'java'), short: B('java', 'java'),
        what: B('The launcher: it starts a JVM, has it load the class it is given and calls its main method.', 'El lanzador: arranca una JVM, le hace cargar la clase que se le da y llama a su método main.'),
        not: B('It takes the name of a class, not of a class file. Given a .java file, it compiles it in memory first.', 'Recibe el nombre de una clase, no el de un archivo de clase. Si se le da un archivo .java, primero lo compila en memoria.'), lessons: ['before-you-start'],
      },
      path: {
        zone: 'launch', x: 654, y: 860, w: 250, h: 113, icon: 'folder', table: SHOWS.path, label: B('Class, module path', 'Class y module path'), short: B('Paths', 'Paths'),
        what: B('Where classes are looked for. The class path is a list of folders and JAR files; if nobody gives one, it is the current folder. The module path is a list of modules, or of folders with modules.', 'Dónde se buscan las clases. El class path es una lista de carpetas y archivos JAR; si nadie da una, es la carpeta actual. El module path es una lista de módulos, o de carpetas con módulos.'),
        not: B('It is not where the source is: a class that was not compiled is not found here.', 'No es donde está el fuente: una clase que no se compiló no se encuentra acá.'), lessons: ['before-you-start', 'build-and-migrate'],
      },
      loading: {
        zone: 'launch', x: 918, y: 860, w: 262, h: 113, icon: 'layers', table: SHOWS.loading, label: B('Loading a class', 'Carga de una clase'), short: B('Loading', 'Carga'),
        what: B('The JVM reads the binary form of the class, links it, which gives every static field its default value, and initializes it: it runs the initial values of its static fields. Then it calls main.', 'La JVM lee la forma binaria de la clase, la enlaza, lo que le da a cada campo estático su valor por defecto, y la inicializa: corre los valores iniciales de sus campos estáticos. Después llama a main.'),
        not: B('It does not load everything at the start: a class is initialized right before it is first used.', 'No carga todo al principio: una clase se inicializa justo antes de usarse por primera vez.'), lessons: ['before-you-start', 'object-creation', 'static'],
      },
      stack: {
        zone: 'memory', x: 432, y: 66, w: 410, h: 208, icon: 'stack', label: B('Stack of the main thread', 'Pila del hilo principal'), sub: B('one frame per call in progress', 'un marco por llamada en curso'), short: B('Stack', 'Pila'), holds: ['V', 'R'],
        lanes: [
          {
            id: 'main', name: 'main', title: B('frame', 'marco'), note: B('waits on line 12', 'espera en la línea 12'),
            cells: [
              variable('int', 'pages', '310', B('A primitive variable: the 310 is in the box.', 'Una variable primitiva: el 310 está en la caja.'), ['primitive-and-object']),
              variable('String', 'title', '→ "Dune"', B('A reference variable: it holds an arrow to a String object, which is in the pool.', 'Una variable de referencia: guarda una flecha hacia un objeto String, que está en el pool.'), ['primitive-and-object', 'string']),
              variable('Integer', 'copies', '→ 3', B('Integer is a class, so the box holds an arrow: the 3 is inside an object of the cache.', 'Integer es una clase, así que la caja guarda una flecha: el 3 está adentro de un objeto de la caché.'), ['wrappers']),
              variable('Book', 'book', '→ Book', B('An arrow to the Book object. The variable b of lend holds another copy of the same arrow.', 'Una flecha hacia el objeto Book. La variable b de lend guarda otra copia de la misma flecha.'), ['two-arrows']),
              variable('int[]', 'days', '→ int[3]', B('An arrow to an array. The three numbers are on the heap, not here.', 'Una flecha hacia un arreglo. Los tres números están en el montón, no acá.'), ['arrays']),
            ],
            label: B('The frame of main', 'El marco de main'), sub: B('the first call, open until the end', 'la primera llamada, abierta hasta el final'),
            what: B('The part of the stack that belongs to the call to main: one box per local variable. It called lend on line 12 and waits there until lend ends.', 'La parte de la pila que es de la llamada a main: una caja por variable local. Llamó a lend en la línea 12 y espera ahí hasta que lend termine.'),
            not: B('No other frame reads or writes these boxes.', 'Ningún otro marco lee ni escribe estas cajas.'), lessons: ['before-you-start', 'method-call'],
            fields: [[B('A primitive', 'Una primitiva'), B('its value', 'su valor'), B('pages holds 310', 'pages guarda 310')], [B('A reference', 'Una referencia'), B('an arrow, or null', 'una flecha, o null'), B('the object is on the heap', 'el objeto está en el montón')]],
          },
          {
            id: 'lend', name: 'lend', title: B('frame', 'marco'), note: B('running, line 19', 'corriendo, línea 19'),
            cells: [
              variable('Book', 'b', '→ Book', B('A parameter: it received a copy of the arrow of book. Both reach the same object.', 'Un parámetro: recibió una copia de la flecha de book. Las dos llegan al mismo objeto.'), ['method-call']),
              variable('int', 'n', '310', B('A parameter: it received a copy of the value of pages. Changing it changes nothing in main.', 'Un parámetro: recibió una copia del valor de pages. Cambiarlo no cambia nada en main.'), ['method-call']),
            ],
            label: B('The frame of lend', 'El marco de lend'), sub: B('the call in progress', 'la llamada en curso'),
            what: B('The newest frame, the one that runs. Its parameters are local variables, born with a copy of what the arguments held.', 'El marco más nuevo, el que corre. Sus parámetros son variables locales, que nacen con una copia de lo que guardaban los argumentos.'),
            not: B('It does not outlive its call: when lend ends, b and n are gone.', 'No sobrevive a su llamada: cuando lend termina, b y n ya no están.'), lessons: ['method-call'],
          },
        ],
        facts: [{ place: 'what', label: B('How to read the drawing', 'Cómo leer el dibujo'), text: B('Each row is a frame, the oldest on top, and each box is a variable: its name over what it holds. A number is the value itself; the sign → is an arrow to an object of the heap. It is the program Library.java right after its line 19.', 'Cada fila es un marco, el más viejo arriba, y cada caja es una variable: su nombre arriba de lo que guarda. Un número es el valor mismo; el signo → es una flecha hacia un objeto del montón. Es el programa Library.java justo después de su línea 19.') }],
        what: B('The memory of one thread for the calls it has open. A call adds a frame, and its end removes it. A local variable lives in the frame of its call.', 'La memoria de un hilo para las llamadas que tiene abiertas. Una llamada suma un marco, y su final lo saca. Una variable local vive en el marco de su llamada.'),
        not: B('It holds no objects: only values and arrows.', 'No guarda objetos: solo valores y flechas.'), lessons: ['before-you-start', 'primitive-and-object', 'method-call'],
      },
      threads: {
        zone: 'memory', x: 432, y: 290, w: 198, h: 101, icon: 'people', table: SHOWS.threads, label: B('Other stacks', 'Otras pilas'), sub: B('of platform threads', 'de hilos de plataforma'), short: B('Threads', 'Hilos'),
        what: B('Each thread has a stack of its own, created with it. A platform thread is usually tied to one thread of the operating system.', 'Cada hilo tiene una pila propia, que se crea con él. Un hilo de plataforma suele estar atado a un hilo del sistema operativo.'),
        not: B('A thread cannot read the local variables of another. What they share is the heap and the classes.', 'Un hilo no puede leer las variables locales de otro. Lo que comparten es el montón y las clases.'), lessons: ['threads', 'thread-safety', 'executors'],
      },
      virtual: {
        zone: 'memory', x: 644, y: 290, w: 198, h: 101, icon: 'swap', table: SHOWS.virtual, label: B('Virtual threads', 'Hilos virtuales'), sub: B('and their carriers', 'y sus portadores'), short: B('Virtual', 'Virtuales'),
        what: B('Threads that the Java runtime schedules, not the operating system. A small set of platform threads, the carriers, takes turns running them.', 'Hilos que planifica el entorno de Java, no el sistema operativo. Unos pocos hilos de plataforma, los portadores, se turnan para correrlos.'),
        not: B('They do not make a calculation faster: they are for tasks that spend their time waiting.', 'No hacen más rápido un cálculo: son para tareas que pasan su tiempo esperando.'), lessons: ['virtual-threads', 'executors'],
      },
      primitives: {
        zone: 'memory', x: 432, y: 405, w: 410, h: 184, icon: 'table', label: B('The eight primitive types', 'Los ocho tipos primitivos'), short: B('Primitives', 'Primitivas'),
        table: {
          id: 'types', mono: true, head: [B('type', 'tipo'), 'bits', B('default value', 'por defecto'), B('values', 'valores')],
          rows: [
            ['boolean', '·', 'false', 'true, false'],
            ['byte', '8', '0', B('-128 to 127', '-128 a 127')],
            ['short', '16', '0', B('-32768 to 32767', '-32768 a 32767')],
            ['char', '16', "'\\u0000'", B("'\\u0000' to '\\uffff'", "'\\u0000' a '\\uffff'")],
            ['int', '32', '0', B('-2147483648 to 2147483647', '-2147483648 a 2147483647')],
            ['long', '64', '0L', B('-2^63 to 2^63 - 1', '-2^63 a 2^63 - 1')],
            ['float', '32', '0.0f', 'IEEE 754 binary32'],
            ['double', '64', '0.0d', 'IEEE 754 binary64'],
          ],
          label: B('The table of the primitive types', 'La tabla de los tipos primitivos'), sub: B('type, bits, default value, values', 'tipo, bits, valor por defecto, valores'),
          what: B('The eight types whose variables hold the value itself. The default value is what a field, static or not, and an element of an array hold before any line assigns them.', 'Los ocho tipos cuyas variables guardan el valor mismo. El valor por defecto es lo que guardan un campo, estático o no, y un elemento de un arreglo antes de que alguna línea los asigne.'),
          not: B('A local variable gets no default value, whatever its type. And String is not in the table: it is a class.', 'Una variable local no recibe valor por defecto, sea del tipo que sea. Y String no está en la tabla: es una clase.'), lessons: ['primitive-and-object'],
          fields: [
            ['boolean', 'true, false', B('the language does not say how many bits it takes; default value, false', 'el lenguaje no dice cuántos bits ocupa; valor por defecto, false')],
            ['byte', B('-128 to 127', '-128 a 127'), B('8 bits, with sign; default value, 0', '8 bits, con signo; valor por defecto, 0')],
            ['short', B('-32768 to 32767', '-32768 a 32767'), B('16 bits, with sign; default value, 0', '16 bits, con signo; valor por defecto, 0')],
            ['char', B("'\\u0000' to '\\uffff'", "'\\u0000' a '\\uffff'"), B('16 bits, no sign: from 0 to 65535, a UTF-16 code unit; default value, the character 0', '16 bits, sin signo: de 0 a 65535, una unidad de código UTF-16; valor por defecto, el carácter 0')],
            ['int', B('-2147483648 to 2147483647', '-2147483648 a 2147483647'), B('32 bits, with sign; default value, 0', '32 bits, con signo; valor por defecto, 0')],
            ['long', B('-9223372036854775808 to 9223372036854775807', '-9223372036854775808 a 9223372036854775807'), B('64 bits, with sign; default value, 0L', '64 bits, con signo; valor por defecto, 0L')],
            ['float', 'IEEE 754 binary32', B('32 bits, with a decimal part; default value, 0.0f', '32 bits, con parte decimal; valor por defecto, 0.0f')],
            ['double', 'IEEE 754 binary64', B('64 bits, with a decimal part; default value, 0.0d', '64 bits, con parte decimal; valor por defecto, 0.0d')],
          ],
        },
        what: B('Every type of the language is one of these eight or a reference type. A variable of one of these eight holds its value in its own box, wherever the box is: in a frame, in an object, in an array or in a class.', 'Todo tipo del lenguaje es uno de estos ocho o un tipo de referencia. Una variable de uno de estos ocho guarda su valor en su propia caja, esté donde esté la caja: en un marco, en un objeto, en un arreglo o en una clase.'),
        not: B('A primitive has no methods, cannot be null and is not an object. For that there are the wrappers.', 'Una primitiva no tiene métodos, no puede ser null y no es un objeto. Para eso están los envoltorios.'), lessons: ['primitive-and-object', 'wrappers'],
      },
      classes: {
        zone: 'memory', x: 432, y: 603, w: 410, h: 78, icon: 'layers', label: B('Class area: the static fields', 'Zona de clases: los campos estáticos'), short: B('Classes', 'Clases'),
        table: {
          id: 'loans', mono: true, rows: [['Library.loans', 'int', '1']],
          label: B('Static field loans', 'Campo estático loans'), sub: B('declared static int in Library', 'declarado static int en Library'),
          what: B('One box for the whole class, however many objects there are. It was born with 0, the default value of int, before main; line 19 has just stored a 1.', 'Una sola caja para toda la clase, sin importar cuántos objetos haya. Nació con 0, el valor por defecto de int, antes de main; la línea 19 acaba de guardar un 1.'),
          not: B('It is not a variable of lend: when the frame of lend goes away, the 1 stays.', 'No es una variable de lend: cuando el marco de lend se va, el 1 queda.'),
        },
        what: B('What belongs to a class and not to an object: its code and its static fields. A static field exists once, from the time its class is prepared, before any of its code runs.', 'Lo que es de una clase y no de un objeto: su código y sus campos estáticos. Un campo estático existe una sola vez, desde que se prepara su clase, antes de que corra nada de su código.'),
        not: B('A static field is not copied into each object. And it can hold an arrow: then it keeps that object alive.', 'Un campo estático no se copia en cada objeto. Y puede guardar una flecha: en ese caso mantiene vivo a ese objeto.'), lessons: ['static', 'reference-and-object-type'],
      },
      collector: {
        zone: 'memory', x: 432, y: 695, w: 410, h: 115, icon: 'filter', table: SHOWS.collector, label: B('Garbage collector', 'Recolector de basura'), sub: B('looks for what nothing reaches', 'busca lo que ya nada alcanza'), short: B('Collector', 'Recolector'),
        what: B('The part of the JVM that takes back the memory of the objects the program can no longer reach. It counts as reachable what an arrow leads to from a variable of the stack or a static field, directly or through other objects.', 'La parte de la JVM que recupera la memoria de los objetos a los que el programa ya no puede llegar. Cuenta como alcanzable aquello a lo que lleva una flecha desde una variable de la pila o un campo estático, directamente o a través de otros objetos.'),
        not: B('Nothing says when it runs, or that it will. System.gc() is a suggestion.', 'Nada dice cuándo corre, ni que vaya a correr. System.gc() es una sugerencia.'), lessons: ['no-arrows'],
      },
      array: {
        zone: 'heap', x: 892, y: 92, w: 280, h: 122, icon: 'queue', label: B('An array', 'Un arreglo'), sub: B('a row of boxes of one type', 'una fila de cajas de un tipo'), short: B('Array', 'Arreglo'), holds: ['V', 'R'],
        lanes: [{ id: 'days', name: 'int[3]', title: B('length 3', 'largo 3'), cells: [element(0, '21'), element(1, '0'), element(2, '0')],
          label: B('The array of days', 'El arreglo de days'), sub: B('three int boxes', 'tres cajas int'),
          what: B('One object with three variables inside, numbered from 0. All of them were born at 0; line 11 stored 21 in the first one.', 'Un objeto con tres variables adentro, numeradas desde 0. Todas nacieron en 0; la línea 11 guardó 21 en la primera.'),
          not: B('Its length does not change: another size is another array.', 'Su largo no cambia: otro tamaño es otro arreglo.'), lessons: ['arrays'] }],
        what: B('An object that is a row of variables of one type. The variable days holds only the arrow to it.', 'Un objeto que es una fila de variables de un mismo tipo. La variable days guarda solo la flecha hacia él.'),
        not: B('An array of objects does not hold objects: its boxes hold arrows, and they start at null.', 'Un arreglo de objetos no guarda objetos: sus cajas guardan flechas, y arrancan en null.'), lessons: ['arrays'],
      },
      object: {
        zone: 'heap', x: 892, y: 228, w: 280, h: 122, icon: 'box', label: B('An object', 'Un objeto'), sub: B('one box per field', 'una caja por campo'), short: B('Object', 'Objeto'), holds: ['V', 'R'],
        lanes: [{ id: 'book', name: 'Book', cells: [
          field('String', 'title', '→ "Dune"', B('A field of a class type: it holds an arrow to the text, which is another object.', 'Un campo de un tipo de clase: guarda una flecha hacia el texto, que es otro objeto.'), ['primitive-and-object']),
          field('int', 'pages', '310', B('A field of a primitive type: the 310 is here, inside the object, on the heap.', 'Un campo de un tipo primitivo: el 310 está acá, adentro del objeto, en el montón.'), ['primitive-and-object']),
        ],
          label: B('The Book object', 'El objeto Book'), sub: B('reached by book and by b', 'se llega por book y por b'),
          what: B('What new Book() created on line 8: its own box for each field that the class declares.', 'Lo que creó new Book() en la línea 8: una caja propia para cada campo que declara la clase.'),
          not: B('It has no name: book and b are names of variables, and both hold an arrow to it.', 'No tiene nombre: book y b son nombres de variables, y las dos guardan una flecha hacia él.'), lessons: ['primitive-and-object', 'two-arrows'] }],
        what: B('An instance of a class. It is born with every field at its default value, and it stays while something reaches it.', 'Una instancia de una clase. Nace con cada campo en su valor por defecto, y sigue ahí mientras algo llegue a ella.'),
        not: B('It does not go away with the method that created it. And == between two references does not compare its fields: it asks whether it is the same object.', 'No se va con el método que lo creó. Y == entre dos referencias no compara sus campos: pregunta si es el mismo objeto.'), lessons: ['primitive-and-object', 'two-arrows', 'no-arrows', 'object-creation', 'inheritance', 'reference-and-object-type'],
      },
      pool: {
        zone: 'heap', x: 892, y: 364, w: 280, h: 122, icon: 'pool', label: B('String pool', 'Pool de Strings'), sub: B('one object per literal', 'un objeto por literal'), short: B('Pool', 'Pool'),
        lanes: [{ id: 'literals', name: 'pool', title: B('shared Strings', 'Strings compartidos'), cells: [{
          top: 'String', text: '"Dune"', label: B('The String "Dune"', 'El String "Dune"'), sub: B('the object of a literal', 'el objeto de un literal'),
          what: B('The one object that every literal "Dune" of the program stands for. The variable title and the field title hold an arrow to it.', 'El único objeto al que corresponde todo literal "Dune" del programa. La variable title y el campo title guardan una flecha hacia él.'),
          not: B('It never changes: a method that seems to change it answers with another String.', 'Nunca cambia: un método que parece cambiarlo contesta con otro String.'), lessons: ['string'],
        }] }],
        what: B('The String objects that the JVM shares: one for each literal and for each text the compiler can work out. Two equal literals are the same object.', 'Los objetos String que la JVM comparte: uno por cada literal y por cada texto que el compilador puede resolver. Dos literales iguales son el mismo objeto.'),
        not: B('A String made with new, or joined while the program runs, is not here: it is one more object. That is why texts are compared with equals.', 'Un String hecho con new, o unido mientras el programa corre, no está acá: es un objeto más. Por eso los textos se comparan con equals.'), lessons: ['string'],
      },
      cache: {
        zone: 'heap', x: 892, y: 500, w: 280, h: 122, icon: 'chip', label: B('Wrapper cache', 'Caché de envoltorios'), sub: B('Integer, from -128 to 127', 'Integer, de -128 a 127'), short: B('Cache', 'Caché'),
        lanes: [{ id: 'integers', name: 'Integer', title: B('three of its objects', 'tres de sus objetos'), cells: [
          kept('-128', B('The first value that is always kept. For -129, boxing may create a new object.', 'El primer valor que siempre se guarda. Para -129, el boxing puede crear un objeto nuevo.')),
          kept('3', B('It is not the 3 of a variable: copies holds an arrow to this object.', 'No es el 3 de una variable: copies guarda una flecha hacia este objeto.')),
          kept('127', B('The last value that is always kept. For 128, boxing may create a new object.', 'El último valor que siempre se guarda. Para 128, el boxing puede crear un objeto nuevo.')),
        ] }],
        what: B('The objects that boxing hands out again instead of creating new ones. Integer.valueOf always keeps the ones from -128 to 127.', 'Los objetos que el boxing vuelve a entregar en vez de crear otros. Integer.valueOf siempre guarda los de -128 a 127.'),
        not: B('It is no reason to compare wrappers with ==: with 127 it gives true and with 128 it can give false. The comparison is equals.', 'No es una razón para comparar envoltorios con ==: con 127 da true y con 128 puede dar false. La comparación es equals.'), lessons: ['wrappers'],
      },
      lambda: {
        zone: 'heap', x: 892, y: 636, w: 280, h: 115, icon: 'spark', table: SHOWS.lambda, label: B('A lambda object', 'Un objeto lambda'), sub: B('with what it captured', 'con lo que capturó'), short: B('Lambda', 'Lambda'),
        what: B('What evaluating a lambda expression gives: an object of a class that implements its functional interface. The body runs later, when somebody calls its method.', 'Lo que da evaluar una expresión lambda: un objeto de una clase que implementa su interfaz funcional. El cuerpo corre después, cuando alguien llama a su método.'),
        not: B('The language does not promise a new object each time: it can be one that already existed.', 'El lenguaje no promete un objeto nuevo cada vez: puede ser uno que ya existía.'), lessons: ['lambdas', 'functional-interfaces'],
      },
      console: {
        zone: 'out', x: 1222, y: 62, w: 252, h: 101, icon: 'terminal', table: SHOWS.console, label: B('Console', 'Consola'), sub: B('System.out', 'System.out'), short: B('Console', 'Consola'),
        what: B('Where System.out.println writes: the standard output of the program.', 'Donde escribe System.out.println: la salida estándar del programa.'),
        not: B('It does not show memory: println prints a text made from what a box holds. What was printed before an exception stays printed.', 'No muestra la memoria: println imprime un texto hecho con lo que hay en una caja. Lo que se imprimió antes de una excepción queda impreso.'), lessons: ['before-you-start'],
      },
      file: {
        zone: 'out', x: 1222, y: 175, w: 252, h: 101, icon: 'folder', table: SHOWS.file, label: B('A file', 'Un archivo'), sub: B('read and written', 'se lee y se escribe'), short: B('File', 'Archivo'),
        what: B('Data outside the program, which it reads or writes through objects of the Java API.', 'Datos afuera del programa, que este lee o escribe a través de objetos de la API de Java.'),
        not: B('The object that stands for the path is not the file: it can exist when the file does not.', 'El objeto que representa la ruta no es el archivo: puede existir aunque el archivo no exista.'), lessons: ['io-streams', 'paths-and-files', 'serialization'],
      },
      bytes: {
        zone: 'out', x: 1222, y: 288, w: 252, h: 101, icon: 'log', table: SHOWS.bytes, label: B('Object bytes', 'Bytes de un objeto'), sub: B('serialized', 'serializado'), short: B('Bytes', 'Bytes'),
        what: B('An object written as bytes, with the objects its fields lead to. Its class has to implement Serializable.', 'Un objeto escrito como bytes, con los objetos a los que llevan sus campos. Su clase tiene que implementar Serializable.'),
        not: B('The static and the transient fields are not written.', 'Los campos estáticos y los transient no se escriben.'), lessons: ['serialization'],
      },
      bundle: {
        zone: 'out', x: 1222, y: 401, w: 252, h: 101, icon: 'globe', table: SHOWS.bundle, label: B('Bundle', 'Bundle'), sub: B('texts per language', 'textos por idioma'), short: B('Bundle', 'Bundle'),
        what: B('A set of texts for one language and region, found by key. It can come from a properties file.', 'Un conjunto de textos para un idioma y una región, que se buscan por clave. Puede salir de un archivo de propiedades.'),
        not: B('If there is none for the language asked for, the search goes on with others; if none is found, it is a MissingResourceException.', 'Si no hay uno para el idioma pedido, la búsqueda sigue con otros; si no encuentra ninguno, es una MissingResourceException.'), lessons: ['localization'],
      },
      logging: {
        zone: 'out', x: 1222, y: 514, w: 252, h: 101, icon: 'list', table: SHOWS.logging, label: B('Logging handler', 'Handler de logging'), sub: B('takes it out', 'lo lleva afuera'), short: B('Handler', 'Handler'),
        what: B('The object that takes the messages of a Logger and sends them somewhere: the console, a file, another system.', 'El objeto que toma los mensajes de un Logger y los manda a algún lado: la consola, un archivo, otro sistema.'),
        not: B('It does not write the message: the program gives it to the Logger.', 'No escribe el mensaje: el programa se lo da al Logger.'), lessons: ['logging'],
      },
    },
    edges: [
      { from: 'source', to: 'compiler', kind: 'call' },
      { from: 'module', to: 'compiler', kind: 'call' },
      { from: 'compiler', to: 'classfile', kind: 'call' },
      { from: 'classfile', to: 'jar', kind: 'call' },
      { from: 'classfile', to: 'image', kind: 'call' },
      { from: 'classfile', to: 'launcher', kind: 'call' },
      { from: 'launcher', to: 'path', kind: 'call' },
      { from: 'path', to: 'loading', kind: 'call' },
      { from: 'loading', to: 'classes', kind: 'call', points: [[950, 828], [419, 828], [419, 660]] },
      { from: 'classes', to: 'stack', kind: 'call', points: [[419, 624], [419, 170]] },
      { from: 'stack', to: 'threads', kind: 'call' },
      { from: 'stack', to: 'virtual', kind: 'call' },
      { from: 'stack', to: 'primitives', kind: 'call' },
      { from: 'stack', to: 'array', kind: 'read' },
      { from: 'stack', to: 'object', kind: 'read' },
      { from: 'stack', to: 'pool', kind: 'read', points: [[852, 262], [852, 425]] },
      { from: 'stack', to: 'cache', kind: 'read', points: [[860, 238], [860, 561]] },
      { from: 'stack', to: 'lambda', kind: 'read', points: [[846, 250], [846, 693]] },
      { from: 'array', to: 'object', kind: 'read' },
      { from: 'object', to: 'pool', kind: 'read' },
      { from: 'collector', to: 'object', kind: 'call', points: [[869, 752], [869, 330]] },
      { from: 'collector', to: 'classes', kind: 'call' },
      { from: 'stack', to: 'console', kind: 'call', points: [[832, 50], [1201, 50], [1201, 112]] },
      { from: 'stack', to: 'logging', kind: 'call', points: [[832, 50], [1201, 50], [1201, 564]] },
      { from: 'stack', to: 'file', kind: 'call', points: [[832, 50], [1201, 50], [1201, 225]] },
      { from: 'stack', to: 'bytes', kind: 'call', points: [[832, 50], [1201, 50], [1201, 338]] },
      { from: 'stack', to: 'bundle', kind: 'call', points: [[832, 50], [1201, 50], [1201, 451]] },
      { from: 'bytes', to: 'file', kind: 'call' },
      { from: 'properties', to: 'stack', kind: 'call', points: [[106, 389], [399, 389], [399, 200]] },
    ],
    items: {
      C: { letter: 'C', color: 'c4', name: B('Compiled class', 'Clase compilada'), what: B('The class in binary form, as javac wrote it.', 'La clase en forma binaria, como la escribió javac.'), from: B('javac, from a source that passed every check.', 'javac, desde un fuente que pasó todas las comprobaciones.'), to: B('The JVM, which loads it once.', 'La JVM, que la carga una vez.'), lessons: ['before-you-start'] },
      V: { letter: 'V', color: 'c2', name: B('Value', 'Valor'), what: B('A primitive value: a number, a character, true or false. It is copied from box to box.', 'Un valor primitivo: un número, un carácter, true o false. Se copia de caja en caja.'), from: B('A literal, a calculation or another box.', 'Un literal, un cálculo u otra caja.'), to: B('The box of a variable, wherever it is: a frame, an object, an array or a class.', 'La caja de una variable, esté donde esté: un marco, un objeto, un arreglo o una clase.'), lessons: ['primitive-and-object'] },
      R: { letter: 'R', color: 'c1', name: B('Reference', 'Referencia'), what: B('The arrow to an object, or null. Copying it does not copy the object.', 'La flecha hacia un objeto, o null. Copiarla no copia el objeto.'), from: B('new, a literal String, a boxing or another box.', 'new, un String literal, un boxing u otra caja.'), to: B('The box of a variable of a reference type.', 'La caja de una variable de un tipo de referencia.'), lessons: ['two-arrows'] },
      X: { letter: 'X', color: 'c3', name: B('Exception', 'Excepción'), what: B('An object that says what failed. If nothing catches it, the program ends there.', 'Un objeto que dice qué falló. Si nada la captura, el programa termina ahí.'), from: B('A line that cannot do what it is asked.', 'Una línea que no puede hacer lo que se le pide.'), to: B('The console, with its class and its message.', 'La consola, con su clase y su mensaje.'), lessons: ['before-you-start'] },
    },
    journeys: [
      {
        id: 'A', title: B('From the source to main', 'Del fuente a main'), summary: B('compiling and running Hello.java', 'compilar y correr Hello.java'),
        outcome: B('The compiler decides whether the program exists; the JVM runs it. The three endings of a program are on this road: it does not compile, an exception cuts it, or it reaches the end.', 'El compilador decide si el programa existe; la JVM lo corre. Los tres finales de un programa están en este camino: no compila, una excepción lo corta, o llega al final.'),
        stops: [
          { node: 'source', tag: 'rec', lesson: 'before-you-start', text: B('Hello.java is a text: a class with a main method that declares an int and a String and prints them.', 'Hello.java es un texto: una clase con un método main que declara un int y un String y los imprime.') },
          { node: 'compiler', lupa: ['start', 0], tag: 'model', lesson: 'before-you-start', text: B('javac reads it and checks it before writing anything. Only text is compared with rules here: no line runs.', 'javac lo lee y lo comprueba antes de escribir nada. Acá solo se compara texto con reglas: no corre ninguna línea.') },
          { node: 'compiler', lupa: ['start', 1], tag: 'lab', lesson: 'primitive-and-object', lab: 'javac -d /tmp/out lessons/01/Local.java', stamp: { text: B('error', 'error'), tone: 'deny' }, text: B('Another program, Stops.java, does not pass: line 4 reads total and no line gave it a value. javac prints the error and writes no class file.', 'Otro programa, Stops.java, no pasa: la línea 4 lee total y ninguna línea le dio un valor. javac imprime el error y no escribe ningún archivo de clase.') },
          { node: 'classfile', lupa: ['start', 2], tag: 'model', lesson: 'before-you-start', carries: ['C'], stamp: { text: B('compiles', 'compila'), tone: 'ok' }, text: B('Hello.java passes. javac writes Hello.class, and from here on nobody reads the source.', 'Hello.java pasa. javac escribe Hello.class, y de acá en adelante nadie lee el fuente.') },
          { node: 'jar', lupa: ['packed', 0], tag: 'rec', lesson: 'build-and-migrate', carries: ['C'], stamp: { text: B('hi.jar', 'hi.jar'), tone: 'ok' }, text: B('Hello stays as a loose file. Another program, the module hi, is packed: jar joins its class files in hi.jar.', 'Hello queda como archivo suelto. Otro programa, el módulo hi, se empaqueta: jar junta sus archivos de clase en hi.jar.') },
          { node: 'image', lupa: ['packed', 1], via: ['classfile'], tag: 'rec', lesson: 'build-and-migrate', carries: ['C'], stamp: { text: B('image', 'image'), tone: 'ok' }, text: B('jlink goes further: with the module hi and the ones it needs it writes a runtime of its own, in the folder image.', 'jlink va más lejos: con el módulo hi y los que necesita escribe un entorno propio, en la carpeta image.') },
          { node: 'launcher', via: ['classfile'], tag: 'model', lesson: 'before-you-start', carries: ['C'], detail: B('The labs type java with the .java file. That form compiles in memory and runs, with no class file on disk.', 'Los laboratorios escriben java con el archivo .java. Esa forma compila en memoria y corre, sin archivo de clase en el disco.'), text: B('java Hello starts a JVM and gives it the name of a class.', 'java Hello arranca una JVM y le da el nombre de una clase.') },
          { node: 'path', tag: 'model', lesson: 'build-and-migrate', carries: ['C'], text: B('The class is looked for on the class path. If nobody gives one, it is the current folder, where Hello.class is.', 'La clase se busca en el class path. Si nadie da uno, es la carpeta actual, donde está Hello.class.') },
          { node: 'path', lupa: ['packed', 2], tag: 'rec', lesson: 'build-and-migrate', carries: ['C'], stamp: { text: B('null', 'null'), tone: 'info' }, text: B('Another program, the one of hi.jar, prints the name of its module. With java -cp it goes on the class path: its class is in the unnamed module, and it prints null.', 'Otro programa, el de hi.jar, imprime el nombre de su módulo. Con java -cp va en el class path: su clase está en el módulo sin nombre, e imprime null.') },
          { node: 'path', lupa: ['packed', 3], tag: 'rec', lesson: 'build-and-migrate', carries: ['C'], stamp: { text: B('hi', 'hi'), tone: 'ok' }, text: B('The same JAR with java -p hi.jar -m hi, on the module path. Now its module-info.class counts, and it prints hi.', 'El mismo JAR con java -p hi.jar -m hi, en el module path. Ahora su module-info.class cuenta, e imprime hi.') },
          { node: 'path', lupa: ['packed', 4], tag: 'rec', lesson: 'build-and-migrate', carries: ['C'], stamp: { text: B('automatic', 'automático'), tone: 'info' }, text: B('old-1.0.jar has the same class and no module-info.class. On the module path it is an automatic module. Its manifest gives no name, so it comes from the file: old.', 'old-1.0.jar tiene la misma clase y ningún module-info.class. En el module path es un módulo automático. Su manifiesto no da ningún nombre, así que sale del archivo: old.') },
          { node: 'loading', tag: 'model', lesson: 'before-you-start', carries: ['C'], text: B('The JVM loads the class, links it and initializes it. All that happens before the first line of main.', 'La JVM carga la clase, la enlaza y la inicializa. Todo eso pasa antes de la primera línea de main.') },
          { node: 'classes', lupa: ['classes', 0], tag: 'rec', text: B('The code of the class and its static fields stay in the class area, once for the whole program. Hello has no static field; the magnifier shows the one of another program, Library.java, at 0 before main runs a line.', 'El código de la clase y sus campos estáticos quedan en la zona de clases, una vez para todo el programa. Hello no tiene ningún campo estático; la lupa muestra el de otro programa, Library.java, en 0 antes de que main corra una línea.') },
          { node: 'stack', lupa: ['start', 3], lane: 0, cell: false, tag: 'rec', lesson: 'before-you-start', stamp: { text: B('main', 'main'), tone: 'ok' }, text: B('The JVM calls main. The call opens a frame on the stack of the main thread, and no variable has a value yet.', 'La JVM llama a main. La llamada abre un marco en la pila del hilo principal, y todavía ninguna variable tiene valor.') },
          { node: 'stack', lupa: ['start', 4], lane: 0, cell: false, tag: 'rec', lesson: 'before-you-start', carries: ['V'], text: B('Line 3: version is an int, and 21 is stored in its box, in the frame.', 'Línea 3: version es un int, y el 21 se guarda en su caja, en el marco.') },
          { node: 'pool', lupa: ['start', 5], lane: 0, cell: false, tag: 'rec', lesson: 'before-you-start', carries: ['R'], text: B('Line 4: "Java" is an object on the heap. What name holds is an arrow to it.', 'Línea 4: "Java" es un objeto del montón. Lo que guarda name es una flecha hacia él.') },
          { node: 'console', lupa: ['start', 6], via: ['stack'], tag: 'lab', lesson: 'before-you-start', lab: 'java lessons/00/Hello.java', stamp: { text: B('the end', 'el final'), tone: 'ok' }, text: B('Lines 5 and 6 print Java and 21. main ends, its frame goes away, and the program is over.', 'Las líneas 5 y 6 imprimen Java y 21. main termina, su marco se va, y se acabó el programa.') },
        ],
      },
      {
        id: 'B', title: B('A value passed as an argument', 'Un valor que se pasa como argumento'), summary: B('a copy of the box, be it a value or an arrow', 'una copia de la caja, sea un valor o una flecha'),
        outcome: B('Java always passes a copy of what the box holds. A copy of a number is another number; a copy of an arrow reaches the same object.', 'Java siempre pasa una copia de lo que hay en la caja. La copia de un número es otro número; la copia de una flecha llega al mismo objeto.'),
        stops: [
          { node: 'primitives', tag: 'model', lesson: 'primitive-and-object', text: B('int is one of the eight primitive types: 32 bits, and the value itself in the box of the variable.', 'int es uno de los ocho tipos primitivos: 32 bits, y el valor mismo en la caja de la variable.') },
          { node: 'stack', lupa: ['value', 0], lane: 0, cell: 0, tag: 'rec', lesson: 'primitive-and-object', carries: ['V'], text: B('Line 3 of ByValue.java stores 310 in pages, in the frame of main.', 'La línea 3 de ByValue.java guarda 310 en pages, en el marco de main.') },
          { node: 'stack', lupa: ['value', 1], lane: 1, tag: 'rec', lesson: 'method-call', carries: ['V'], stamp: { text: B('a copy', 'una copia'), tone: 'info' }, text: B('Line 4 calls grow(pages). A frame opens, and its parameter n is born with a copy of the 310.', 'La línea 4 llama a grow(pages). Se abre un marco, y su parámetro n nace con una copia del 310.') },
          { node: 'stack', lupa: ['value', 2], lane: 1, cell: false, tag: 'rec', lesson: 'method-call', carries: ['V'], stamp: { text: B('n: 400', 'n: 400'), tone: 'info' }, text: B('Line 9 adds 90 to n: 400. The box of pages, in the other frame, still holds 310.', 'La línea 9 le suma 90 a n: 400. La caja de pages, en el otro marco, sigue guardando 310.') },
          { node: 'console', lupa: ['value', 3], tag: 'lab', lesson: 'method-call', lab: 'java lessons/03/Value.java', stamp: { text: B('310', '310'), tone: 'ok' }, text: B('grow has ended. Line 5 prints pages: 310.', 'grow terminó. La línea 5 imprime pages: 310.') },
          { node: 'stack', lupa: ['value', 4], lane: 1, cell: 0, tag: 'rec', lesson: 'method-call', carries: ['R'], stamp: { text: B('same arrow', 'la misma flecha'), tone: 'info' }, text: B('In ByArrow.java the argument is a Book. Line 5 calls grow(book), and the parameter b gets a copy of the arrow.', 'En ByArrow.java el argumento es un Book. La línea 5 llama a grow(book), y el parámetro b recibe una copia de la flecha.') },
          { node: 'object', lupa: ['value', 5], lane: 0, cell: false, tag: 'rec', lesson: 'method-call', carries: ['V'], stamp: { text: B('pages: 400', 'pages: 400'), tone: 'info' }, text: B('Line 10 follows that arrow and changes the object: its pages goes from 310 to 400.', 'La línea 10 sigue esa flecha y cambia el objeto: su pages pasa de 310 a 400.') },
          { node: 'console', lupa: ['value', 6], via: ['stack'], tag: 'lab', lesson: 'method-call', lab: 'java lessons/03/Change.java', stamp: { text: B('400', '400'), tone: 'ok' }, text: B('Line 6, back in main, reads the same object through book and prints 400.', 'La línea 6, de vuelta en main, lee el mismo objeto a través de book e imprime 400.') },
        ],
      },
      {
        id: 'C', title: B('A call to a method', 'Una llamada a un método'), summary: B('a frame opens, its boxes change, it goes away', 'se abre un marco, cambian sus cajas, se va'),
        outcome: B('A frame lasts as long as its call. What it did to its own boxes goes away with it; what it did to an object stays in the object.', 'Un marco dura lo que dura su llamada. Lo que les hizo a sus propias cajas se va con él; lo que le hizo a un objeto queda en el objeto.'),
        stops: [
          { node: 'stack', lupa: ['frame', 1], lane: 0, cell: 0, tag: 'rec', lesson: 'primitive-and-object', carries: ['V'], text: B('Line 3 of Frames.java: a primitive variable of main. The 310 is in its box.', 'Línea 3 de Frames.java: una variable primitiva de main. El 310 está en su caja.') },
          { node: 'object', lupa: ['frame', 2], lane: 0, cell: false, tag: 'rec', lesson: 'primitive-and-object', carries: ['R'], text: B('Line 4 creates a Book on the heap and stores its arrow in book.', 'La línea 4 crea un Book en el montón y guarda su flecha en book.') },
          { node: 'stack', lupa: ['frame', 3], lane: 0, cell: false, tag: 'rec', lesson: 'primitive-and-object', carries: ['R'], stamp: { text: B('null', 'null'), tone: 'info' }, text: B('Line 5: other is also a Book variable, and holds null. The box exists; there is no arrow and no second object.', 'Línea 5: other también es una variable Book, y guarda null. La caja existe; no hay flecha ni segundo objeto.') },
          { node: 'stack', lupa: ['frame', 4], lane: 1, tag: 'rec', lesson: 'method-call', carries: ['R', 'V'], stamp: { text: B('new frame', 'marco nuevo'), tone: 'info' }, text: B('Line 6 calls lend(book, pages). main waits there, and the new frame gets b, a copy of the arrow, and n, a copy of the 310.', 'La línea 6 llama a lend(book, pages). main espera ahí, y el marco nuevo recibe b, una copia de la flecha, y n, una copia del 310.') },
          { node: 'object', lupa: ['frame', 5], lane: 0, cell: 1, tag: 'rec', lesson: 'method-call', carries: ['V'], stamp: { text: B('pages: 310', 'pages: 310'), tone: 'info' }, text: B('Line 12 stores n in the object that b reaches. Its field pages held 0 and now holds 310.', 'La línea 12 guarda n en el objeto al que llega b. Su campo pages guardaba 0 y ahora guarda 310.') },
          { node: 'stack', lupa: ['frame', 6], lane: 1, cell: false, tag: 'rec', lesson: 'method-call', stamp: { text: B('n: 0', 'n: 0'), tone: 'info' }, text: B('Line 13 stores 0 in n. It is a box of lend: pages, in main, does not change.', 'La línea 13 guarda 0 en n. Es una caja de lend: pages, en main, no cambia.') },
          { node: 'stack', lupa: ['frame', 7], lane: 1, cell: false, tag: 'rec', lesson: 'method-call', stamp: { text: B('b: null', 'b: null'), tone: 'info' }, text: B('Line 14 stores null in b. The arrow of book, in main, is another copy and stays.', 'La línea 14 guarda null en b. La flecha de book, en main, es otra copia y sigue ahí.') },
          { node: 'stack', lupa: ['frame', 8], lane: 0, cell: false, tag: 'rec', lesson: 'method-call', stamp: { text: B('frame gone', 'se fue el marco'), tone: 'info' }, text: B('Line 15 closes lend. The frame goes away with its two boxes, and main goes on.', 'La línea 15 cierra lend. El marco se va con sus dos cajas, y main sigue.') },
          { node: 'console', lupa: ['frame', 9], tag: 'lab', lesson: 'method-call', lab: 'java lessons/03/Replace.java', stamp: { text: B('310, 310', '310, 310'), tone: 'ok' }, text: B('Lines 7 and 8 print pages, which nobody touched, and book.pages, which lend filled: 310 and 310.', 'Las líneas 7 y 8 imprimen pages, que nadie tocó, y book.pages, que llenó lend: 310 y 310.') },
        ],
      },
      {
        id: 'D', title: B('An object is born', 'Nace un objeto'), summary: B('new, the default values, the constructors, the arrow', 'new, los valores por defecto, los constructores, la flecha'),
        outcome: B('new makes the object with its fields at their default values, and the variable receives the arrow. In between, each class of its chain runs its initializers and then its constructor, from the top down. A field is never empty, and an object never holds another one inside.', 'new crea el objeto con sus campos en sus valores por defecto, y la variable recibe la flecha. En el medio, cada clase de su cadena corre sus inicializadores y después su constructor, de arriba hacia abajo. Un campo nunca está vacío, y un objeto nunca tiene a otro adentro.'),
        stops: [
          { node: 'stack', lupa: ['object', 0], lane: 0, cell: 0, tag: 'rec', lesson: 'object-creation', carries: ['V'], text: B('Line 3 of Arrow.java: pages holds 310 in the frame of main. There is no object yet.', 'Línea 3 de Arrow.java: pages guarda 310 en el marco de main. Todavía no hay ningún objeto.') },
          { node: 'object', lupa: ['object', 1], lane: 0, cell: false, tag: 'rec', lesson: 'object-creation', stamp: { text: B('null, 0', 'null, 0'), tone: 'info' }, text: B('Line 4 begins with new Book(): the object is on the heap, with null in title and 0 in pages.', 'La línea 4 empieza por new Book(): el objeto está en el montón, con null en title y 0 en pages.') },
          { node: 'stack', lupa: ['object', 2], lane: 0, cell: 3, tag: 'rec', lesson: 'object-creation', carries: ['R'], text: B('Line 4 ends with the assignment: the box of book receives the arrow to that object.', 'La línea 4 termina con la asignación: la caja de book recibe la flecha hacia ese objeto.') },
          { node: 'object', lupa: ['object', 3], lane: 0, cell: 1, tag: 'rec', lesson: 'object-creation', carries: ['V'], text: B('Line 5 follows the arrow and copies the 310 of pages into the field pages of the object.', 'La línea 5 sigue la flecha y copia el 310 de pages en el campo pages del objeto.') },
          { node: 'pool', lupa: ['object', 4], lane: 0, cell: 0, tag: 'rec', lesson: 'object-creation', carries: ['R'], text: B('Line 6 stores in the field title an arrow to "Dune", a String object of the pool.', 'La línea 6 guarda en el campo title una flecha hacia "Dune", un objeto String del pool.') },
          { node: 'console', lupa: ['object', 5], via: ['stack'], tag: 'lab', lesson: 'primitive-and-object', lab: 'java lessons/01/Defaults.java', stamp: { text: B('Dune', 'Dune'), tone: 'ok' }, text: B('Line 7 follows the arrow of book, then the one of title, and prints Dune.', 'La línea 7 sigue la flecha de book, después la de title, e imprime Dune.') },
          { node: 'loading', lupa: ['init', 1], via: ['stack', 'classes'], tag: 'lab', lesson: 'static', lab: 'java lessons/16/Blocks.java', stamp: { text: B('the class first', 'primero la clase'), tone: 'info' }, text: B('First.java has a class with initializers and two constructors. Line 4 creates a Loan, the first use of the class: before the object, the class is initialized.', 'First.java tiene una clase con inicializadores y dos constructores. La línea 4 crea un Loan, el primer uso de la clase: antes que el objeto, se inicializa la clase.') },
          { node: 'object', lupa: ['init', 3], via: ['classes', 'stack'], lane: 0, cell: false, tag: 'rec', lesson: 'object-creation', stamp: { text: B('days: 0', 'days: 0'), tone: 'info' }, text: B('Line 4 goes on: the Loan is on the heap, with days at 0. Its constructor is about to begin.', 'La línea 4 sigue: el Loan está en el montón, con days en 0. Su constructor está por empezar.') },
          { node: 'stack', lupa: ['init', 4], lane: 0, cell: false, tag: 'lab', lesson: 'object-creation', lab: 'java lessons/15/Chained.java', stamp: { text: B('this(21)', 'this(21)'), tone: 'info' }, text: B('Line 14 calls another constructor of the class with this(21). There are two frames of constructors, and one object.', 'La línea 14 llama a otro constructor de la clase con this(21). Hay dos marcos de constructores, y un solo objeto.') },
          { node: 'object', lupa: ['init', 5], lane: 0, cell: false, tag: 'lab', lesson: 'object-creation', lab: 'java lessons/15/Steps.java', carries: ['V'], stamp: { text: B('days: 14', 'days: 14'), tone: 'info' }, text: B('Before the body of the constructor, the initializers run, in the order of the text. Line 11 stores 14.', 'Antes del cuerpo del constructor corren los inicializadores, en el orden del texto. La línea 11 guarda 14.') },
          { node: 'object', lupa: ['init', 6], lane: 0, cell: false, tag: 'rec', lesson: 'object-creation', carries: ['V'], stamp: { text: B('days: 10', 'days: 10'), tone: 'info' }, text: B('Line 12 is a block, and it is part of the same list: it stores 10 over the 14.', 'La línea 12 es un bloque, y es parte de la misma lista: guarda 10 encima del 14.') },
          { node: 'object', lupa: ['init', 7], lane: 0, cell: false, tag: 'rec', lesson: 'object-creation', carries: ['V'], stamp: { text: B('days: 21', 'days: 21'), tone: 'info' }, text: B('The body comes last. Lines 17 and 18 store 21 in days and add 1 to count, the static field.', 'El cuerpo viene al final. Las líneas 17 y 18 guardan 21 en days y le suman 1 a count, el campo estático.') },
          { node: 'stack', lupa: ['init', 8], lane: 0, cell: false, tag: 'rec', lesson: 'object-creation', carries: ['R'], stamp: { text: B('built', 'armado'), tone: 'ok' }, text: B('The constructors have ended. Line 4 stores the arrow in loan, and its object has days at 21.', 'Los constructores terminaron. La línea 4 guarda la flecha en loan, y su objeto tiene days en 21.') },
          { node: 'object', lupa: ['object', 6], via: ['classes', 'stack'], lane: 0, cell: false, tag: 'rec', lesson: 'inheritance', stamp: { text: B('one object', 'un objeto'), tone: 'info' }, text: B('In Layered.java, Book extends Item. Line 3 creates a Book: one object, with days, from Item, and pages, from Book. The two are at 0.', 'En Layered.java, Book extiende Item. La línea 3 crea un Book: un solo objeto, con days, de Item, y pages, de Book. Los dos están en 0.') },
          { node: 'stack', lupa: ['object', 7], lane: 0, cell: false, tag: 'lab', lesson: 'inheritance', lab: 'java lessons/22/Chain.java', stamp: { text: B('super()', 'super()'), tone: 'info' }, text: B('The constructor of line 15 writes no super(...), so the compiler adds super(). The constructor of Item goes first, with the same object.', 'El constructor de la línea 15 no escribe super(...), así que el compilador agrega super(). Va primero el constructor de Item, con el mismo objeto.') },
          { node: 'object', lupa: ['object', 8], lane: 0, cell: false, tag: 'rec', lesson: 'inheritance', carries: ['V'], stamp: { text: B('days: 7', 'days: 7'), tone: 'info' }, text: B('The part of Item is built first. Line 7, its initializer, stores 7 in days. After that comes the body of its constructor.', 'Primero se arma la parte de Item. La línea 7, su inicializador, guarda 7 en days. Después viene el cuerpo de su constructor.') },
          { node: 'console', lupa: ['object', 9], via: ['stack'], tag: 'lab', lesson: 'inheritance', lab: 'java lessons/22/Early.java', stamp: { text: B('pages: 0', 'pages: 0'), tone: 'info' }, text: B('In that body, line 9 calls show(). Book overrides it, so line 19 runs and prints 0: the initializer of pages has not run yet.', 'En ese cuerpo, la línea 9 llama a show(). Book lo sobrescribe, así que corre la línea 19 e imprime 0: el inicializador de pages todavía no corrió.') },
          { node: 'object', lupa: ['object', 10], via: ['stack'], lane: 0, cell: false, tag: 'rec', lesson: 'inheritance', carries: ['V'], stamp: { text: B('310, 21', '310, 21'), tone: 'info' }, text: B('Now the part of Book. Line 14, its initializer, stores 310 in pages. Then the body of its constructor: line 16 stores 21 in days.', 'Ahora la parte de Book. La línea 14, su inicializador, guarda 310 en pages. Después el cuerpo de su constructor: la línea 16 guarda 21 en days.') },
          { node: 'stack', lupa: ['object', 11], lane: 0, cell: false, tag: 'rec', lesson: 'inheritance', carries: ['R'], stamp: { text: B('declared Item', 'declarada Item'), tone: 'ok' }, text: B('Line 3 stores the arrow in item, declared Item. It can: every Book is an Item. The object does not change, and journey H starts from a variable like this one.', 'La línea 3 guarda la flecha en item, declarada Item. Se puede: todo Book es un Item. El objeto no cambia, y el recorrido H parte de una variable como esta.') },
        ],
      },
      {
        id: 'E', title: B('An object is left with no arrows', 'Un objeto queda sin flechas'), summary: B('the stack, a static field, the collector', 'la pila, un campo estático, el recolector'),
        outcome: B('An object can be collected when no path leads to it from the stack or from a static field. When the collector takes its memory back is not up to the program.', 'Un objeto se puede recolectar cuando ningún camino lleva a él desde la pila ni desde un campo estático. Cuándo recupera su memoria el recolector no lo decide el programa.'),
        stops: [
          { node: 'stack', lupa: ['collector', 0], lane: 0, cell: false, tag: 'rec', lesson: 'no-arrows', carries: ['R'], text: B('Lines 5 and 6 of Roots.java create two Books. The variables a and b hold one arrow each.', 'Las líneas 5 y 6 de Roots.java crean dos Books. Las variables a y b guardan una flecha cada una.') },
          { node: 'object', lupa: ['collector', 1], lane: 0, cell: false, tag: 'rec', lesson: 'no-arrows', stamp: { text: B('1 lost', '1 perdido'), tone: 'deny' }, text: B('Line 7, a = b, copies an arrow over another. The first Book has lost the only one it had: nothing leads to it.', 'La línea 7, a = b, copia una flecha encima de otra. El primer Book perdió la única que tenía: nada lleva a él.') },
          { node: 'collector', tag: 'model', lesson: 'no-arrows', detail: B('System.gc() asks for a collection and guarantees nothing.', 'System.gc() pide una recolección y no garantiza nada.'), text: B('That Book is eligible: the collector may take its memory back now, later or never.', 'Ese Book es elegible: el recolector puede recuperar su memoria ahora, más tarde o nunca.') },
          { node: 'classes', lupa: ['collector', 2], tag: 'rec', carries: ['R'], stamp: { text: B('an arrow', 'una flecha'), tone: 'info' }, text: B('Line 8 stores in best, a static field, the arrow to the second Book.', 'La línea 8 guarda en best, un campo estático, la flecha hacia el segundo Book.') },
          { node: 'stack', lupa: ['collector', 3], lane: 0, cell: false, tag: 'rec', lesson: 'no-arrows', stamp: { text: B('null, null', 'null, null'), tone: 'info' }, text: B('Lines 9 and 10 store null in a and in b. The second Book is not lost: the static field still leads to it.', 'Las líneas 9 y 10 guardan null en a y en b. El segundo Book no se pierde: el campo estático todavía lleva a él.') },
          { node: 'classes', lupa: ['collector', 4], tag: 'rec', lesson: 'no-arrows', stamp: { text: B('2 lost', '2 perdidos'), tone: 'deny' }, text: B('Line 11 stores null in best. It was the last arrow: now nothing reaches either of the two.', 'La línea 11 guarda null en best. Era la última flecha: ahora nada llega a ninguno de los dos.') },
          { node: 'console', lupa: ['collector', 5], via: ['stack'], tag: 'lab', lesson: 'no-arrows', lab: 'java lessons/07/Island.java', stamp: { text: B('done', 'done'), tone: 'ok' }, text: B('Line 12 prints done. The program goes on without noticing what it can no longer reach.', 'La línea 12 imprime done. El programa sigue sin notar aquello a lo que ya no puede llegar.') },
        ],
      },
      {
        id: 'F', title: B('A literal String and a built one', 'Un String literal y uno construido'), summary: B('the pool, new, joining while running, == and equals', 'el pool, new, unir al correr, == y equals'),
        outcome: B('== says whether it is the same object, and that depends on how each String was made. equals compares the characters, and that is what one almost always wants to know.', '== dice si es el mismo objeto, y eso depende de cómo se hizo cada String. equals compara los caracteres, y eso es lo que casi siempre se quiere saber.'),
        stops: [
          { node: 'pool', lupa: ['pool', 0], lane: 0, cell: 0, tag: 'rec', lesson: 'string', carries: ['R'], text: B('Line 3 of Texts.java: the literal "Dune" is an object of the pool, and a receives its arrow.', 'Línea 3 de Texts.java: el literal "Dune" es un objeto del pool, y a recibe su flecha.') },
          { node: 'pool', lupa: ['pool', 1], lane: 0, cell: 0, tag: 'rec', lesson: 'string', carries: ['R'], stamp: { text: B('same object', 'el mismo objeto'), tone: 'ok' }, text: B('Line 4 writes "Dune" again. There is no second object: b receives the same arrow.', 'La línea 4 vuelve a escribir "Dune". No hay un segundo objeto: b recibe la misma flecha.') },
          { node: 'object', lupa: ['pool', 2], tag: 'rec', lesson: 'string', carries: ['R'], stamp: { text: B('new object', 'objeto nuevo'), tone: 'info' }, text: B('Line 5, new String("Dune"), creates one more object, outside the pool, with the same characters.', 'La línea 5, new String("Dune"), crea un objeto más, fuera del pool, con los mismos caracteres.') },
          { node: 'pool', lupa: ['pool', 3], lane: 0, cell: false, tag: 'rec', lesson: 'string', carries: ['R'], text: B('Line 6 uses another literal, "Du": it has its own object in the pool.', 'La línea 6 usa otro literal, "Du": tiene su propio objeto en el pool.') },
          { node: 'object', lupa: ['pool', 4], tag: 'rec', lesson: 'string', carries: ['R'], stamp: { text: B('new object', 'objeto nuevo'), tone: 'info' }, detail: B('"Du" + "ne", with two literals, would be different: the compiler works it out, and it is one more use of the literal "Dune".', '"Du" + "ne", con dos literales, sería distinto: lo resuelve el compilador, y es un uso más del literal "Dune".'), text: B('Line 7 joins part and "ne". part is a variable, so the text is joined while running, in a new String outside the pool.', 'La línea 7 une part y "ne". part es una variable, así que el texto se une al correr, en un String nuevo fuera del pool.') },
          { node: 'console', lupa: ['pool', 5], via: ['stack'], tag: 'rec', lesson: 'string', stamp: { text: B('true', 'true'), tone: 'ok' }, text: B('Line 8, a == b: the two boxes hold the same arrow. true.', 'Línea 8, a == b: las dos cajas guardan la misma flecha. true.') },
          { node: 'console', lupa: ['pool', 6], tag: 'rec', lesson: 'string', stamp: { text: B('false, false', 'false, false'), tone: 'deny' }, text: B('Lines 9 and 10, a == c and a == d: other arrows, to other objects. false both times.', 'Líneas 9 y 10, a == c y a == d: otras flechas, hacia otros objetos. false las dos veces.') },
          { node: 'console', lupa: ['pool', 7], tag: 'lab', lesson: 'string', lab: 'java lessons/04/Literals.java', stamp: { text: B('true', 'true'), tone: 'ok' }, text: B('Line 11, a.equals(d): String compares the characters. true.', 'Línea 11, a.equals(d): String compara los caracteres. true.') },
        ],
      },
      {
        id: 'G', title: B('An int goes into a collection', 'Un int entra en una colección'), summary: B('boxing, the arrow in the list, and what a collection keeps inside', 'boxing, la flecha en la lista, y lo que una colección guarda adentro'),
        outcome: B('A list holds arrows to objects, never primitives. The int goes in as the arrow to its Integer and comes out by unboxing. Inside, an ArrayList is an array that gets replaced by a longer one, a HashMap, a row of buckets, and a Deque, a row with two ends.', 'Una lista guarda flechas hacia objetos, nunca primitivas. El int entra como la flecha hacia su Integer y sale por unboxing. Por dentro, un ArrayList es un arreglo que se cambia por uno más largo, un HashMap, una fila de cubetas, y un Deque, una fila con dos extremos.'),
        stops: [
          { node: 'stack', lupa: ['boxing', 0], lane: 0, cell: false, tag: 'rec', lesson: 'primitive-and-object', carries: ['V'], text: B('Line 5 of IntoList.java: n is an int. Its 127 is in the frame.', 'Línea 5 de IntoList.java: n es un int. Su 127 está en el marco.') },
          { node: 'object', lupa: ['boxing', 1], tag: 'rec', carries: ['R'], text: B('Line 6 creates an ArrayList<Integer>: a list whose elements are of type Integer. int cannot be written there.', 'La línea 6 crea un ArrayList<Integer>: una lista cuyos elementos son de tipo Integer. Ahí no se puede escribir int.') },
          { node: 'cache', lupa: ['boxing', 2], via: ['stack'], lane: 0, cell: 2, tag: 'rec', lesson: 'wrappers', carries: ['R'], stamp: { text: B('boxing', 'boxing'), tone: 'info' }, text: B('Line 7 stores an int in an Integer variable. That is boxing: boxed receives the arrow to the object of 127, which is in the cache.', 'La línea 7 guarda un int en una variable Integer. Eso es boxing: boxed recibe la flecha hacia el objeto del 127, que está en la caché.') },
          { node: 'object', lupa: ['boxing', 3], via: ['stack'], tag: 'rec', carries: ['R'], detail: B('list.add(n), with the int, is also accepted: the compiler writes the boxing there.', 'También se acepta list.add(n), con el int: el compilador escribe el boxing ahí.'), text: B('Line 8, list.add(boxed), gives the list a copy of the arrow.', 'La línea 8, list.add(boxed), le da a la lista una copia de la flecha.') },
          { node: 'cache', lupa: ['boxing', 4], via: ['stack'], lane: 0, cell: 2, tag: 'rec', carries: ['R'], stamp: { text: B('same object', 'el mismo objeto'), tone: 'ok' }, text: B('Line 9, list.get(0), answers with the arrow it kept: it leads to the same Integer as boxed.', 'La línea 9, list.get(0), contesta con la flecha que guardaba: lleva al mismo Integer que boxed.') },
          { node: 'stack', lupa: ['boxing', 5], lane: 0, cell: false, tag: 'rec', lesson: 'wrappers', carries: ['V'], stamp: { text: B('unboxing', 'unboxing'), tone: 'info' }, text: B('Line 10 stores an Integer in an int. That is unboxing: the 127 is taken out of the object and copied into back.', 'La línea 10 guarda un Integer en un int. Eso es unboxing: el 127 se saca del objeto y se copia en back.') },
          { node: 'console', lupa: ['boxing', 6], tag: 'lab', lesson: 'wrappers', lab: 'java lessons/05/Parse.java', stamp: { text: B('true, 127', 'true, 127'), tone: 'ok' }, text: B('Lines 11 and 12 print true, because first and boxed are one object, and 127.', 'Las líneas 11 y 12 imprimen true, porque first y boxed son un solo objeto, y 127.') },
          { node: 'array', lupa: ['grows', 0], via: ['stack'], lane: 0, cell: false, tag: 'rec', lesson: 'lists', stamp: { text: B('2 free boxes', '2 cajas libres'), tone: 'info' }, text: B('What does a list have inside? In Room.java, line 4 creates an ArrayList with room for two: an array with two free boxes.', '¿Qué tiene adentro una lista? En Room.java, la línea 4 crea un ArrayList con lugar para dos: un arreglo con dos cajas libres.') },
          { node: 'array', lupa: ['grows', 3], lane: 0, cell: false, tag: 'lab', lesson: 'lists', lab: 'java lessons/35/Views.java', carries: ['R'], stamp: { text: B('another array', 'otro arreglo'), tone: 'info' }, text: B('Lines 5 and 6 filled the two. Line 7 adds a third: the list changes its array for a longer one, and copies the arrows.', 'Las líneas 5 y 6 llenaron las dos. La línea 7 agrega un tercero: la lista cambia su arreglo por uno más largo, y copia las flechas.') },
          { node: 'array', lupa: ['grows', 4], lane: 0, cell: false, tag: 'lab', lesson: 'lists', lab: 'java lessons/35/TwoRemoves.java', stamp: { text: B('they move', 'se corren'), tone: 'info' }, text: B('Line 8, remove(0), takes out the first one, and the others move one place. The 0 is an index, not an element.', 'La línea 8, remove(0), saca el primero, y los demás se corren un lugar. El 0 es un índice, no un elemento.') },
          { node: 'object', lupa: ['buckets', 2], via: ['stack'], lane: 0, cell: false, tag: 'rec', lesson: 'sets-and-maps', carries: ['R'], stamp: { text: B('a bucket', 'una cubeta'), tone: 'info' }, text: B('An int can be the key of a map. In Titles.java, lines 5 and 6 put the keys 3 and 19: the hashCode says the bucket, and equals, whether it is the same key.', 'Un int puede ser la clave de un mapa. En Titles.java, las líneas 5 y 6 ponen las claves 3 y 19: el hashCode dice la cubeta, y equals, si es la misma clave.') },
          { node: 'object', lupa: ['ends', 3], lane: 0, cell: false, tag: 'lab', lesson: 'deques-and-order', lab: 'java lessons/37/WhichEnd.java', carries: ['R'], stamp: { text: B('two ends', 'dos extremos'), tone: 'info' }, text: B('And in Ends.java, a Deque. push and pop work at the beginning. Line 8, offer, puts the 7 at the other end.', 'Y en Ends.java, un Deque. push y pop trabajan al principio. La línea 8, offer, pone el 7 en el otro extremo.') },
        ],
      },
      {
        id: 'H', title: B('A polymorphic call', 'Una llamada polimórfica'), summary: B('from the candidates to the body that runs', 'de los candidatos al cuerpo que corre'),
        outcome: B('The compiler chooses a signature, with the declared types and in three phases, and writes it in the class file. While running, the search for its body starts in the class of the object and goes up. A field, a static method and a private one do not ask the object.', 'El compilador elige una firma, con los tipos declarados y en tres fases, y la escribe en el archivo de clase. Al correr, la búsqueda de su cuerpo empieza en la clase del objeto y sube. Un campo, un método static y uno private no le preguntan al objeto.'),
        stops: [
          { node: 'source', tag: 'rec', lesson: 'overloading', text: B('In Call.java, item is declared Item, and line 3 stores a Book in it. Lines 4 to 7 call lend four times, with different arguments.', 'En Call.java, item está declarada Item, y la línea 3 le guarda un Book. Las líneas 4 a 7 llaman a lend cuatro veces, con argumentos distintos.') },
          { node: 'compiler', tag: 'model', lesson: 'overloading', stamp: { text: B('candidates', 'candidatos'), tone: 'info' }, text: B('javac looks for lend in Item, the declared type of item. Item has four of them, with different parameters: those are the candidates.', 'javac busca lend en Item, el tipo declarado de item. Item tiene cuatro, con parámetros distintos: esos son los candidatos.') },
          { node: 'compiler', tag: 'lab', lesson: 'overloading', lab: 'java lessons/17/Widening.java', stamp: { text: B('phase 1', 'fase 1'), tone: 'info' }, text: chosen('picture/Call', 4, 'Item.lend:(J)V', 'Phase 1: no boxing and no varargs. Line 4 passes an int, and an int can be widened to long: lend(long).', 'Fase 1: sin envolver y sin varargs. La línea 4 pasa un int, y un int se puede ensanchar a long: lend(long).') },
          { node: 'compiler', tag: 'rec', lesson: 'overloading', stamp: { text: B('phase 2', 'fase 2'), tone: 'info' }, text: chosen('picture/Call', 5, 'Item.lend:(Ljava/lang/Object;)V', 'Phase 2 allows boxing. Line 5 passes a double, and phase 1 found nothing. Boxed it is a Double, and a Double is an Object: lend(Object).', 'La fase 2 permite envolver. La línea 5 pasa un double, y la fase 1 no encontró nada. Envuelto es un Double, y un Double es un Object: lend(Object).') },
          { node: 'compiler', tag: 'lab', lesson: 'overloading', lab: 'java lessons/17/Varargs.java', stamp: { text: B('phase 3', 'fase 3'), tone: 'info' }, text: chosen('picture/Call', 6, 'Item.lend:([I)V', 'Phase 3 allows varargs. Line 6 passes two int, and no other lend takes two arguments: lend(int...), which receives them in an array.', 'La fase 3 permite varargs. La línea 6 pasa dos int, y ningún otro lend recibe dos argumentos: lend(int...), que los recibe en un arreglo.') },
          { node: 'compiler', tag: 'rec', lesson: 'overloading', stamp: { text: B('more specific', 'más específico'), tone: 'ok' }, text: chosen('picture/Call', 7, 'Item.lend:(Ljava/lang/String;)V', 'Two can apply in one phase. For the String of line 7, lend(Object) and lend(String) do. Every String is an Object, so lend(String) is more specific, and it wins.', 'En una fase pueden servir dos. Para el String de la línea 7 sirven lend(Object) y lend(String). Todo String es un Object, así que lend(String) es más específico, y gana.') },
          { node: 'compiler', lupa: ['checks', 4], tag: 'lab', lesson: 'overloading', lab: 'javac -d /tmp/out lessons/17/Ambiguous.java', stamp: { text: B('ambiguous', 'ambigua'), tone: 'deny' }, text: B('If none is more specific than the others, there is no choice. In another program, Both.java, line 3 is ambiguous and does not compile.', 'Si ninguno es más específico que los demás, no hay elección. En otro programa, Both.java, la línea 3 es ambigua y no compila.') },
          { node: 'classfile', tag: 'rec', lesson: 'overloading', carries: ['C'], stamp: { text: B('lend(long)', 'lend(long)'), tone: 'info' }, text: chosen('picture/Call', 4, 'Item.lend:(J)V', 'For line 4, the class file of Call has the class Item, the name lend and one long parameter. That is the chosen signature, and Book is not in it.', 'Para la línea 4, el archivo de clase de Call tiene la clase Item, el nombre lend y un parámetro long. Esa es la firma elegida, y Book no está en ella.') },
          { node: 'object', via: ['launcher', 'path', 'loading', 'classes', 'stack'], lane: 0, cell: false, tag: 'lab', lesson: 'reference-and-object-type', lab: 'java lessons/23/Calls.java', stamp: { text: B('while running', 'al correr'), tone: 'info' }, text: gave('picture/Call', 4, 'long, in Book', 'That signature brings no body. Line 4 prints: long, in Book. Which body runs is decided while running, by the class of the object.', 'Esa firma no trae ningún cuerpo. La línea 4 imprime: long, in Book. Qué cuerpo corre se decide al correr, por la clase del objeto.') },
          { node: 'stack', lupa: ['dispatch', 0], lane: 0, cell: false, tag: 'rec', lesson: 'reference-and-object-type', carries: ['R'], stamp: { text: B('a Book', 'un Book'), tone: 'info' }, text: B('Line 3 stored in item an arrow to a Book. The compiler used the declared type, Item. From now on what counts is the class of the object, Book.', 'La línea 3 guardó en item una flecha a un Book. El compilador usó el tipo declarado, Item. De acá en más cuenta la clase del objeto, Book.') },
          { node: 'classes', lupa: ['dispatch', 2], tag: 'rec', lesson: 'reference-and-object-type', stamp: { text: B('in Book', 'en Book'), tone: 'ok' }, text: B('For line 4, the search for the body of lend(long) starts in Book. Book writes it, on line 18, and that body runs.', 'Para la línea 4, la búsqueda del cuerpo de lend(long) empieza en Book. Book lo escribe, en la línea 18, y corre ese cuerpo.') },
          { node: 'classes', lupa: ['dispatch', 4], tag: 'rec', lesson: 'reference-and-object-type', stamp: { text: B('up to Item', 'sube a Item'), tone: 'ok' }, text: printedBy('picture/Call', 6) !== 'int...' ? NOTHING : gave('picture/Call', 7, 'String', 'Line 5 calls lend(Object). Book does not write it, so the search goes up to Item, line 13. The same happens with lines 6 and 7. The signature is not chosen again.', 'La línea 5 llama a lend(Object). Book no lo escribe, así que la búsqueda sube a Item, línea 13. Con las líneas 6 y 7 pasa lo mismo. La firma no se vuelve a elegir.') },
          { node: 'object', lupa: ['dispatch', 5], via: ['stack'], lane: 0, cell: false, tag: 'lab', lesson: 'reference-and-object-type', lab: 'java lessons/23/NotByObject.java', stamp: { text: B('a field: 21', 'un campo: 21'), tone: 'info' }, text: B('Not everything asks the object. In Fixed.java, the days of Book hides the one in Item. Line 4 goes by the declared type, Item, and prints 21.', 'No todo le pregunta al objeto. En Fixed.java, el days de Book oculta al de Item. La línea 4 va por el tipo declarado, Item, e imprime 21.') },
          { node: 'classes', lupa: ['dispatch', 6], via: ['stack'], tag: 'rec', lesson: 'reference-and-object-type', stamp: { text: B('static: 3', 'static: 3'), tone: 'info' }, text: B('A static method goes by the declared type too. Line 5 runs max() in Item and prints 3.', 'Un método static también va por el tipo declarado. La línea 5 corre max() de Item e imprime 3.') },
          { node: 'classes', lupa: ['dispatch', 7], tag: 'rec', lesson: 'reference-and-object-type', stamp: { text: B('private: 1', 'private: 1'), tone: 'info' }, text: B('A private method is not overridden. Line 14, inside Item, calls code(): it runs the one in Item and prints 1, although Book writes another.', 'Un método private no se sobrescribe. La línea 14, adentro de Item, llama a code(): corre el de Item e imprime 1, aunque Book escribe otro.') },
        ],
      },
      {
        id: 'I', title: B('An exception goes up the stack', 'Una excepción sube por la pila'), summary: B('throw, catch, finally, close() and the log', 'throw, catch, finally, close() y el log'),
        outcome: B('An exception takes frames away until a catch accepts it: the first one that fits. The resources are closed before that catch, and the finally runs after it. What the catch sends to a logger comes out if it passes two levels, one in the logger and one in the handler.', 'Una excepción se lleva marcos hasta que un catch la acepta: el primero que sirve. Los recursos se cierran antes de ese catch, y el finally corre después. Lo que el catch le manda a un logger sale si pasa dos niveles, el del logger y el del handler.'),
        stops: [
          { node: 'stack', lupa: ['unwind', 0], lane: 0, cell: false, tag: 'rec', lesson: 'exceptions', stamp: { text: B('3 frames', '3 marcos'), tone: 'info' }, text: B('In Thrown.java, main calls lend and lend calls check. Line 12, the last call, opens the third frame.', 'En Thrown.java, main llama a lend y lend llama a check. La línea 12, la última llamada, abre el tercer marco.') },
          { node: 'object', lupa: ['unwind', 1], lane: 0, cell: false, tag: 'rec', lesson: 'exceptions', carries: ['X'], stamp: { text: B('an object', 'un objeto'), tone: 'info' }, text: B('Line 16 creates the exception with new: an object on the heap, and an arrow in check. It has not been thrown yet.', 'La línea 16 crea la excepción con new: un objeto en el montón, y una flecha en check. Todavía no se tiró.') },
          { node: 'stack', lupa: ['unwind', 2], lane: 0, cell: false, tag: 'lab', lesson: 'exceptions', lab: 'java lessons/29/Trace.java', carries: ['X'], stamp: { text: B('2 frames less', '2 marcos menos'), tone: 'deny' }, text: B('Line 17 throws it. check and lend have no catch, so their frames go away with what was left to run.', 'La línea 17 la tira. check y lend no tienen un catch, así que sus marcos se van, con lo que faltaba correr.') },
          { node: 'stack', lupa: ['unwind', 3], lane: 0, cell: false, tag: 'lab', lesson: 'try-catch-finally', lab: 'java lessons/30/FirstFits.java', carries: ['X'], stamp: { text: B('the first that fits', 'el primero que sirve'), tone: 'ok' }, text: B('main has two catch blocks, and they are tried from top to bottom. The one on line 5 is not for a Late. The one on line 7 takes it.', 'main tiene dos catch, y se prueban de arriba hacia abajo. El de la línea 5 no es para un Late. El de la línea 7 lo toma.') },
          { node: 'object', lupa: ['resources', 1], via: ['stack'], lane: 0, cell: false, tag: 'rec', lesson: 'try-with-resources', carries: ['R'], stamp: { text: B('2 open', '2 abiertos'), tone: 'info' }, text: B('Doors.java has a try with resources. Lines 3 and 4 open two, a and b, in that order.', 'Doors.java tiene un try con recursos. Las líneas 3 y 4 abren dos, a y b, en ese orden.') },
          { node: 'stack', lupa: ['resources', 3], lane: 0, cell: false, tag: 'lab', lesson: 'try-with-resources', lab: 'java lessons/31/Reverse.java', carries: ['X'], stamp: { text: B('b, then a', 'b, después a'), tone: 'info' }, text: B('Line 5 throws, and the catch waits: first the try calls close(). Line 18 runs for b, the last one opened, and then for a.', 'La línea 5 tira, y el catch espera: antes, el try llama a close(). La línea 18 corre para b, el último que se abrió, y después para a.') },
          { node: 'object', lupa: ['resources', 6], lane: 0, cell: false, tag: 'lab', lesson: 'try-with-resources', lab: 'java lessons/31/Carried.java', carries: ['X'], stamp: { text: B('suppressed', 'suprimida'), tone: 'info' }, text: B('Both close() threw as well. The catch received the exception from the block. The other two go inside it, suppressed, and line 7 takes out the first.', 'Los dos close() también tiraron. El catch recibió la excepción del bloque. Las otras dos van adentro, suprimidas, y la línea 7 saca la primera.') },
          { node: 'console', lupa: ['resources', 7], via: ['stack'], tag: 'lab', lesson: 'try-catch-finally', lab: 'java lessons/30/Always.java', stamp: { text: B('finally', 'finally'), tone: 'info' }, text: B('Once the catch is over, line 10, in the finally, prints. The finally runs with an exception and without one.', 'Terminado el catch, imprime la línea 10, en el finally. El finally corre con una excepción y sin ella.') },
          { node: 'logging', lupa: ['log', 2], via: ['stack'], tag: 'rec', lesson: 'logging', stamp: { text: B('FINE: dropped', 'FINE: descartado'), tone: 'deny' }, text: B('In Noted.java, the catch sends two messages to a logger at INFO. The one on line 11 is FINE, lower, and it goes no further.', 'En Noted.java, el catch le manda dos mensajes a un logger que está en INFO. El de la línea 11 es FINE, más bajo, y no sigue.') },
          { node: 'logging', lupa: ['log', 3], tag: 'rec', lesson: 'logging', stamp: { text: B('WARNING: passes', 'WARNING: pasa'), tone: 'ok' }, text: B('The one on line 12 is WARNING, higher than INFO. The logger calls publish() on its handler, with the message in a LogRecord.', 'El de la línea 12 es WARNING, más alto que INFO. El logger llama a publish() sobre su handler, con el mensaje en un LogRecord.') },
          { node: 'logging', lupa: ['log', 4], tag: 'lab', lesson: 'logging', lab: 'java lessons/32/Default.java', stamp: { text: B('System.err', 'System.err'), tone: 'ok' }, text: B('Line 18 leaves the rest to ConsoleHandler: the message comes out through System.err, not through System.out.', 'La línea 18 le deja el resto a ConsoleHandler: el mensaje sale por System.err, no por System.out.') },
        ],
      },
      {
        id: 'J', title: B('An element travels a stream', 'Un elemento viaja por un stream'), summary: B('the source, the stations, and who asks', 'la fuente, las estaciones, y quién pide'),
        outcome: B('The stations in the middle only get ready. The terminal operation asks, and the elements come out of the source. A filter can leave one out, an operation such as findFirst can stop asking, and at the end there is a list or a single value. The source does not change.', 'Las estaciones del medio solo se preparan. La operación terminal pide, y los elementos salen de la fuente. Un filter puede dejar uno afuera, una operación como findFirst puede dejar de pedir, y al final queda una lista o un solo valor. La fuente no cambia.'),
        stops: [
          { node: 'stack', lupa: ['pipeline', 0], lane: 0, cell: false, tag: 'rec', lesson: 'lazy-pipeline', carries: ['R'], stamp: { text: B('the source', 'la fuente'), tone: 'info' }, text: B('Line 4 of Flow.java: pages holds the arrow to a list of three. It is going to be the source.', 'Línea 4 de Flow.java: pages guarda la flecha hacia una lista de tres. Va a ser la fuente.') },
          { node: 'object', lupa: ['pipeline', 1], lane: 0, cell: false, tag: 'lab', lesson: 'lazy-pipeline', lab: 'java lessons/38/Lazy.java', stamp: { text: B('nothing moves', 'nada se mueve'), tone: 'info' }, text: B('Line 7 ends the pipeline, with filter and map. Both are lazy: there is a Stream object, and no element has left the source.', 'La línea 7 termina la cadena, con filter y map. Las dos son perezosas: hay un objeto Stream, y ningún elemento salió de la fuente.') },
          { node: 'object', lupa: ['pipeline', 2], lane: 0, cell: false, tag: 'lab', lesson: 'lazy-pipeline', lab: 'java lessons/38/Peek.java', carries: ['R'], stamp: { text: B('310, then 31', '310, después 31'), tone: 'ok' }, text: B('toList, the terminal operation, asks. The 310 goes through the whole pipeline: it passes the filter, and the map of line 7 gives 31.', 'toList, la operación terminal, pide. El 310 pasa por toda la cadena: pasa el filter, y el map de la línea 7 da 31.') },
          { node: 'object', lupa: ['pipeline', 3], lane: 0, cell: false, tag: 'rec', lesson: 'stream-operations', stamp: { text: B('96: out', '96: afuera'), tone: 'deny' }, text: B('Then comes the 96. The filter of line 6 asks whether it is over 100, and it stays there: map never receives it.', 'Después viene el 96. El filter de la línea 6 pregunta si pasa de 100, y se queda ahí: map no lo recibe nunca.') },
          { node: 'stack', lupa: ['pipeline', 4], lane: 0, cell: false, tag: 'lab', lesson: 'lazy-pipeline', lab: 'java lessons/38/Once.java', carries: ['R'], stamp: { text: B('[31, 47]', '[31, 47]'), tone: 'ok' }, text: B('Line 8 is done: list holds the arrow to a new list. pages has not changed, and the stream in big was good for one use.', 'La línea 8 terminó: list guarda la flecha hacia una lista nueva. pages no cambió, y el stream de big servía para un solo uso.') },
          { node: 'object', lupa: ['pipeline', 5], lane: 0, cell: false, tag: 'lab', lesson: 'lazy-pipeline', lab: 'java lessons/38/Infinite.java', stamp: { text: B('no end', 'sin fin'), tone: 'info' }, text: B('In Early.java, iterate gives 1, 3, 9 and never ends. It gives them as they are asked for. The filter of line 5 lets only the ones over 5 pass.', 'En Early.java, iterate da 1, 3, 9 y no termina nunca. Los da a medida que se los piden. El filter de la línea 5 deja pasar solo a los mayores que 5.') },
          { node: 'stack', lupa: ['pipeline', 6], lane: 0, cell: false, tag: 'lab', lesson: 'lazy-pipeline', lab: 'java lessons/38/Stops.java', carries: ['V'], stamp: { text: B('it stops at 9', 'corta en 9'), tone: 'ok' }, text: B('On line 6, findFirst asks until one arrives, the 9, and no more. limit can also stop: that is how a source with no end ends.', 'En la línea 6, findFirst pide hasta que llega uno, el 9, y nada más. limit también puede cortar: así termina una fuente sin fin.') },
          { node: 'object', lupa: ['pipeline', 7], lane: 0, cell: false, tag: 'lab', lesson: 'reduce-and-group', lab: 'java lessons/40/Reduces.java', stamp: { text: B('so far: 310', 'hasta acá: 310'), tone: 'info' }, text: B('In Total.java the end is reduce(0, ...). It starts at 0 and joins each element to what it has. The 310 has just passed the filter of line 5.', 'En Total.java el final es reduce(0, ...). Empieza en 0 y junta cada elemento con lo que tiene. El 310 acaba de pasar el filter de la línea 5.') },
          { node: 'stack', lupa: ['pipeline', 8], lane: 0, cell: false, tag: 'rec', lesson: 'reduce-and-group', carries: ['V'], stamp: { text: B('one value: 784', 'un valor: 784'), tone: 'ok' }, text: B('Line 6 ends with a single value, 784, in total. A collector does the same with a list, a map or a text.', 'La línea 6 termina con un solo valor, 784, en total. Un collector hace lo mismo con una lista, un mapa o un texto.') },
        ],
      },
      {
        id: 'K', title: B('Two threads touch one object', 'Dos hilos tocan un objeto'), summary: B('two stacks, one box, and who has the monitor', 'dos pilas, una caja, y quién tiene el monitor'),
        outcome: B('start gives a thread a stack of its own, and the objects are still one heap for all. Two threads that read and write the same box can lose an update. If both ask for the same monitor, they go through one at a time, and join says when the other one has ended.', 'start le da a un hilo una pila propia, y los objetos siguen en un solo montón para todos. Dos hilos que leen y escriben la misma caja pueden perder una actualización. Si los dos piden el mismo monitor, pasan de a uno, y join dice cuándo terminó el otro.'),
        stops: [
          { node: 'object', lupa: ['threads', 0], lane: 0, cell: false, tag: 'lab', lesson: 'threads', lab: 'java lessons/41/States.java', carries: ['R'], stamp: { text: B('NEW', 'NEW'), tone: 'info' }, text: B('Line 10 of Own.java makes a Thread, which is an object like any other. It has a task, box::add, and no stack yet.', 'La línea 10 de Own.java hace un Thread, que es un objeto como cualquier otro. Tiene una tarea, box::add, y todavía ninguna pila.') },
          { node: 'stack', lupa: ['threads', 1], lane: 0, cell: false, tag: 'lab', lesson: 'threads', lab: 'java lessons/41/Names.java', stamp: { text: B('run: a call', 'run: una llamada'), tone: 'info' }, text: B('Line 11 calls run by hand. No thread is born: add opens its frame here, on the stack of main.', 'La línea 11 llama a run a mano. No nace ningún hilo: add abre su marco acá, en la pila de main.') },
          { node: 'threads', lupa: ['threads', 2], tag: 'rec', lesson: 'threads', stamp: { text: B('another stack', 'otra pila'), tone: 'ok' }, text: B('Line 12 calls start, and now there is a second stack, with its own add. Which of the two goes on first is not promised.', 'La línea 12 llama a start, y ahora hay una segunda pila, con su propio add. Cuál de las dos sigue primero no está prometido.') },
          { node: 'object', lupa: ['threads', 3], via: ['stack'], lane: 0, cell: false, tag: 'rec', lesson: 'thread-safety', carries: ['R'], stamp: { text: B('one object', 'un solo objeto'), tone: 'info' }, text: B('Line 4 runs on the stack of t, and its n is only there. But this and box are two arrows to the same object.', 'La línea 4 corre en la pila de t, y su n está solo ahí. Pero this y box son dos flechas hacia el mismo objeto.') },
          { node: 'stack', lupa: ['threads', 4], lane: 0, cell: false, tag: 'lab', lesson: 'threads', lab: 'java lessons/41/Order.java', carries: ['V'], stamp: { text: B('2', '2'), tone: 'ok' }, text: B('Line 14 prints 2, and that is promised: join waited for the end of t, so what t wrote is seen here.', 'La línea 14 imprime 2, y eso está prometido: join esperó el final de t, así que lo que escribió t se ve acá.') },
          { node: 'object', lupa: ['monitor', 0], lane: 0, cell: false, tag: 'lab', lesson: 'thread-safety', lab: 'java lessons/43/Race.java', stamp: { text: B('two copies of 0', 'dos copias del 0'), tone: 'deny' }, text: B('In Lost.java the two run add at the same time, with no join in between. Both ran line 6 before anyone wrote: each stack has a 0.', 'En Lost.java los dos corren add a la vez, sin un join en el medio. Los dos corrieron la línea 6 antes de que alguien escribiera: cada pila tiene un 0.') },
          { node: 'object', lupa: ['monitor', 1], lane: 0, cell: false, tag: 'rec', lesson: 'thread-safety', carries: ['V'], stamp: { text: B('one is lost', 'se pierde una'), tone: 'deny' }, text: B('Each one runs line 8 and writes a 1. add ran twice, and count is 1. Without both it can happen too, only that nobody knows when.', 'Cada uno corre la línea 8 y escribe un 1. add corrió dos veces, y count vale 1. Sin both también puede pasar, solo que nadie sabe cuándo.') },
          { node: 'object', lupa: ['monitor', 2], lane: 0, cell: false, tag: 'rec', lesson: 'thread-safety', stamp: { text: B('main has it', 'lo tiene main'), tone: 'info' }, text: B('Every object has a monitor, with one owner at a time. In Guard.java, main takes the monitor of box on line 13, here before t asks for it.', 'Todo objeto tiene un monitor, con un solo dueño por vez. En Guard.java, main toma el monitor de box en la línea 13, acá antes de que t lo pida.') },
          { node: 'threads', lupa: ['monitor', 3], via: ['stack'], tag: 'rec', lesson: 'thread-safety', stamp: { text: B('BLOCKED', 'BLOCKED'), tone: 'deny' }, text: B('Line 4 asks for the monitor of the same object. main has it, so t waits at the door of the block.', 'La línea 4 pide el monitor del mismo objeto. Lo tiene main, así que t espera en la puerta del bloque.') },
          { node: 'threads', lupa: ['monitor', 4], tag: 'lab', lesson: 'thread-safety', lab: 'java lessons/43/Sync.java', stamp: { text: B('its turn', 'su turno'), tone: 'ok' }, text: B('main left its block and gave the monitor back. Now t goes past line 4, and it will read the 1 that main wrote.', 'main salió de su bloque y devolvió el monitor. Ahora t pasa la línea 4, y va a leer el 1 que escribió main.') },
          { node: 'console', lupa: ['monitor', 5], via: ['stack'], tag: 'rec', lesson: 'thread-safety', stamp: { text: B('2', '2'), tone: 'ok' }, text: B('Line 17 prints 2 in any order, because the two asked for the same monitor and main waited with join.', 'La línea 17 imprime 2 en cualquier orden, porque los dos pidieron el mismo monitor y main esperó con join.') },
        ],
      },
      {
        id: 'L', title: B('A task on a virtual thread', 'Una tarea en un hilo virtual'), summary: B('it is handed over, it waits without a carrier, and get brings the result', 'se entrega, espera sin portador, y get trae el resultado'),
        outcome: B('An executor takes the task and gives back a Future. get waits for it, and gives its value or an ExecutionException with what the task threw. A virtual thread runs on a carrier, and it usually leaves it when it has to wait. close waits for the tasks and closes the executor.', 'Un ejecutor toma la tarea y devuelve un Future. get lo espera, y da su valor o una ExecutionException con lo que tiró la tarea. Un hilo virtual corre sobre un portador, y por lo general lo deja cuando tiene que esperar. close espera las tareas y cierra el ejecutor.'),
        stops: [
          { node: 'stack', lupa: ['task', 0], lane: 0, cell: false, tag: 'lab', lesson: 'executors', lab: 'java lessons/44/Submit.java', carries: ['R'], stamp: { text: B('a task', 'una tarea'), tone: 'info' }, text: B('Line 7 of Task.java hands a task over to the pool. submit returns without waiting for it, and f holds the arrow to a Future.', 'La línea 7 de Task.java le entrega una tarea al pool. submit vuelve sin esperarla, y f guarda la flecha hacia un Future.') },
          { node: 'object', lupa: ['task', 1], lane: 0, cell: false, tag: 'rec', lesson: 'executors', stamp: { text: B('empty', 'vacío'), tone: 'info' }, text: B('The Future is an object of the heap where the result will be. Line 8 asks for it with get, and here it is still empty: main waits.', 'El Future es un objeto del montón donde va a estar el resultado. La línea 8 lo pide con get, y acá todavía está vacío: main espera.') },
          { node: 'stack', lupa: ['task', 2], lane: 0, cell: false, tag: 'rec', lesson: 'executors', carries: ['V'], stamp: { text: B('42', '42'), tone: 'ok' }, text: B('A thread of the pool did the task and left the 42 there. get returns it, and line 8 stores it in n.', 'Un hilo del pool hizo la tarea y dejó ahí el 42. get lo devuelve, y la línea 8 lo guarda en n.') },
          { node: 'object', lupa: ['task', 4], lane: 0, cell: false, tag: 'lab', lesson: 'executors', lab: 'java lessons/44/Fails.java', carries: ['X'], stamp: { text: B('it threw', 'tiró'), tone: 'deny' }, text: B('The other task divides by zero. Nothing reaches main until line 12: get throws an ExecutionException, with that one as its cause.', 'La otra tarea divide por cero. A main no le llega nada hasta la línea 12: get tira una ExecutionException, con aquella como causa.') },
          { node: 'virtual', lupa: ['carrier', 0], via: ['stack'], tag: 'lab', lesson: 'virtual-threads', lab: 'java lessons/42/Create.java', stamp: { text: B('mounted', 'montado'), tone: 'ok' }, text: B('In Ride.java the pool makes one virtual thread per task. The thread of line 8 has its own stack, and runs on a carrier.', 'En Ride.java el pool hace un hilo virtual por tarea. El de la línea 8 tiene su propia pila, y corre sobre un portador.') },
          { node: 'virtual', lupa: ['carrier', 2], tag: 'lab', lesson: 'virtual-threads', lab: 'java lessons/42/Many.java', stamp: { text: B('it leaves the carrier', 'deja el portador'), tone: 'info' }, text: B('await, on line 9, has to wait. The virtual thread is unmounted and the carrier can run another one: that is why there can be thousands.', 'await, en la línea 9, tiene que esperar. El hilo virtual se desmonta y el portador puede correr otro: por eso puede haber miles.') },
          { node: 'virtual', lupa: ['carrier', 4], tag: 'rec', lesson: 'virtual-threads', stamp: { text: B('on another one', 'en otro'), tone: 'ok' }, text: B('main opened the gate, and line 9 ends. Here the thread is mounted on the other carrier; it could have been the same one.', 'main abrió la puerta, y la línea 9 termina. Acá el hilo queda montado en el otro portador; podría haber sido el mismo.') },
          { node: 'console', lupa: ['carrier', 5], via: ['stack'], tag: 'rec', lesson: 'executors', stamp: { text: B('42', '42'), tone: 'ok' }, text: B('main was waiting on line 13, in get. With a virtual thread the Future works the same: the task ends, and get returns its 42.', 'main estaba esperando en la línea 13, en get. Con un hilo virtual el Future funciona igual: la tarea termina, y get devuelve su 42.') },
          { node: 'stack', lupa: ['carrier', 6], lane: 0, cell: false, tag: 'rec', lesson: 'executors', stamp: { text: B('closed', 'cerrado'), tone: 'ok' }, text: B('Line 14 closes the pool: it takes no more tasks, and close returns when all the ones it had are done.', 'La línea 14 cierra el pool: no acepta más tareas, y close vuelve cuando terminaron todas las que tenía.') },
        ],
      },
      {
        id: 'M', title: B('An object is saved to a file and comes back', 'Un objeto se guarda en un archivo y vuelve'), summary: B('what goes in the bytes, and what is made again', 'qué va en los bytes, y qué se hace de nuevo'),
        outcome: B('Writing an object writes its data, not its place in memory: by default, the fields that are neither transient nor static. Here, reading made another object, and no constructor of Load ran.', 'Escribir un objeto escribe sus datos, no su lugar en memoria: por defecto, los campos que no son ni transient ni static. Acá, leer hizo otro objeto, y no corrió ningún constructor de Load.'),
        stops: [
          { node: 'object', lupa: ['saved', 0], lane: 0, cell: false, tag: 'rec', lesson: 'serialization', carries: ['V'], text: B('Line 9 of Save.java creates the object. pages and mark are in it; made, which is static, is in the class.', 'La línea 9 de Save.java crea el objeto. pages y mark están ahí; made, que es static, está en la clase.') },
          { node: 'stack', lupa: ['saved', 1], lane: 0, cell: false, tag: 'rec', lesson: 'io-streams', carries: ['R'], stamp: { text: B('one around the other', 'uno alrededor del otro'), tone: 'info' }, text: B('Line 11: an ObjectOutputStream around a stream that keeps its bytes in memory. The first one knows how to write objects; the second one, where the bytes go.', 'Línea 11: un ObjectOutputStream alrededor de un flujo que guarda sus bytes en memoria. El primero sabe escribir objetos; el segundo, adónde van los bytes.') },
          { node: 'bytes', lupa: ['saved', 2], tag: 'rec', lesson: 'serialization', carries: ['V'], stamp: { text: B('only pages', 'solo pages'), tone: 'info' }, text: B('Line 12, writeObject(book). pages goes, with its 310. mark stays out because it is transient, and made, because it is static.', 'Línea 12, writeObject(book). pages va, con su 310. mark queda afuera porque es transient, y made, porque es static.') },
          { node: 'file', lupa: ['saved', 3], tag: 'rec', lesson: 'paths-and-files', carries: ['V'], stamp: { text: B('book.ser', 'book.ser'), tone: 'ok' }, text: B('Lines 13 and 14: Path.of names the file, and it is Files.write that creates it and puts the bytes in it.', 'Líneas 13 y 14: Path.of nombra el archivo, y es Files.write el que lo crea y le pone los bytes.') },
          { node: 'stack', lupa: ['saved', 4], lane: 0, cell: false, tag: 'rec', lesson: 'io-streams', carries: ['R'], text: B('The way back is in Load.java, which has just saved its own book. Line 14 opens the file: an ObjectInputStream around a FileInputStream.', 'La vuelta está en Load.java, que acaba de guardar su propio book. La línea 14 abre el archivo: un ObjectInputStream alrededor de un FileInputStream.') },
          { node: 'stack', lupa: ['saved', 5], lane: 0, cell: false, tag: 'rec', lesson: 'serialization', stamp: { text: B('new Item', 'new Item'), tone: 'info' }, text: B('Line 16, readObject(). No constructor of Load runs. The one that runs is the one of Item: the first superclass that is not Serializable, and it has to have one with no arguments.', 'Línea 16, readObject(). No corre ningún constructor de Load. El que corre es el de Item: la primera superclase que no es Serializable, y tiene que tener uno sin argumentos.') },
          { node: 'object', lupa: ['saved', 6], lane: 0, cell: false, tag: 'rec', lesson: 'serialization', carries: ['V'], stamp: { text: B('shelf: 1', 'shelf: 1'), tone: 'info' }, text: B('Line 16 has ended. pages is 310, from the bytes. shelf was 7 and is 1: Item is not Serializable, so its field was not written.', 'Terminó la línea 16. pages es 310, de los bytes. shelf era 7 y es 1: Item no es Serializable, así que su campo no se escribió.') },
          { node: 'console', lupa: ['saved', 7], via: ['stack'], tag: 'rec', lesson: 'serialization', stamp: { text: B('false', 'false'), tone: 'deny' }, text: B('Line 18, back == book: false. What came back is another object.', 'Línea 18, back == book: false. Lo que volvió es otro objeto.') },
        ],
      },
      {
        id: 'N', title: B('A module asks for a service', 'Un módulo pide un servicio'), summary: B('requires, exports, uses and provides', 'requires, exports, uses y provides'),
        outcome: B('To use a public type of another module it takes two more things: reading that module, and that it exports the package. With a service there is one more road: the one who asks names only the interface, and the provider is found when the program runs.', 'Para usar un tipo público de otro módulo hacen falta dos cosas más: leer ese módulo, y que exporte el paquete. Con un servicio hay un camino más: el que pide nombra solo la interfaz, y al proveedor se lo encuentra cuando el programa corre.'),
        stops: [
          { node: 'module', lupa: ['modules', 0], tag: 'rec', lesson: 'modules', text: B('Two modules, two declarations. shop says requires tax; tax says exports tax.api, and does not say anything of its other package, tax.rates.', 'Dos módulos, dos declaraciones. shop dice requires tax; tax dice exports tax.api, y no dice nada de su otro paquete, tax.rates.') },
          { node: 'compiler', lupa: ['modules', 1], tag: 'rec', lesson: 'modules', stamp: { text: B('compiles', 'compila'), tone: 'ok' }, text: B('javac compiles the two. shop reads tax, and Main calls a class of tax.api: the two conditions are met.', 'javac compila los dos. shop lee tax, y Main llama a una clase de tax.api: se cumplen las dos condiciones.') },
          { node: 'compiler', lupa: ['modules', 3], tag: 'rec', lesson: 'modules', stamp: { text: B('error', 'error'), tone: 'deny' }, text: B('The same modules with another Main: its line 5 uses tax.rates.Rates. The class is public, and it is not enough: tax does not export that package.', 'Los mismos módulos con otro Main: su línea 5 usa tax.rates.Rates. La clase es pública, y no alcanza: tax no exporta ese paquete.') },
          { node: 'module', lupa: ['modules', 4], tag: 'rec', lesson: 'modules', stamp: { text: B('transitive', 'transitive'), tone: 'info' }, text: B('Three modules. shop requires only orders, which gives it a Money of the module money. It can use it because orders says requires transitive money: whoever reads orders also reads money.', 'Tres módulos. shop requiere solo orders, que le da un Money del módulo money. Lo puede usar porque orders dice requires transitive money: quien lee orders también lee money.') },
          { node: 'module', lupa: ['service', 0], tag: 'rec', lesson: 'services', text: B('Now a service: an interface, tax.Tax. shop says uses tax.Tax. Another module, spain, says provides tax.Tax with spain.Iva.', 'Ahora un servicio: una interfaz, tax.Tax. shop dice uses tax.Tax. Otro módulo, spain, dice provides tax.Tax with spain.Iva.') },
          { node: 'compiler', lupa: ['service', 1], tag: 'rec', lesson: 'services', stamp: { text: B('they do not meet', 'no se conocen'), tone: 'info' }, text: B('They compile, and shop does not read spain: there is no requires between them. Nothing in the code of shop says who will answer.', 'Compilan, y shop no lee spain: no hay ningún requires entre los dos. Nada en el código de shop dice quién va a contestar.') },
          { node: 'path', lupa: ['service', 2], via: ['classfile', 'launcher'], tag: 'rec', lesson: 'services', stamp: { text: B('IVA', 'IVA'), tone: 'ok' }, text: B('java -p out: the three modules are in out. ServiceLoader.load(tax.Tax.class) finds the provider of spain, and main prints IVA.', 'java -p out: los tres módulos están en out. ServiceLoader.load(tax.Tax.class) encuentra el proveedor de spain, y main imprime IVA.') },
          { node: 'console', lupa: ['service', 3], via: ['loading', 'classes', 'stack'], tag: 'rec', lesson: 'services', stamp: { text: B('end', 'end'), tone: 'info' }, text: B('Without spain in the folder, the program starts all the same and prints only end. A service with no provider is not an error: ServiceLoader gives nothing.', 'Sin spain en la carpeta, el programa arranca igual e imprime solo end. Un servicio sin proveedor no es un error: ServiceLoader no da nada.') },
        ],
      },
      {
        id: 'O', title: B('A message in another language', 'Un mensaje en otro idioma'), summary: B('which file answers, and for which key', 'qué archivo contesta, y para qué clave'),
        outcome: B('getBundle goes from the most particular to the most general, and tries the default Locale before the base file. After that, each key is looked for in the bundle found and in its parents.', 'getBundle va de lo más particular a lo más general, y prueba con el Locale por defecto antes que con el archivo base. Después, cada clave se busca en el bundle encontrado y en sus padres.'),
        stops: [
          { node: 'properties', lupa: ['bundle', 0], tag: 'rec', lesson: 'localization', text: B('Speak.java has three files: Msg, Msg_en and Msg_es. Line 14 fixes the default Locale: en_US.', 'Speak.java tiene tres archivos: Msg, Msg_en y Msg_es. La línea 14 fija el Locale por defecto: en_US.') },
          { node: 'stack', lupa: ['bundle', 1], lane: 0, cell: false, tag: 'rec', lesson: 'localization', carries: ['R'], stamp: { text: B('es_AR', 'es_AR'), tone: 'info' }, text: B('Line 15: the program is going to ask for the texts for es_AR, language and country.', 'Línea 15: el programa va a pedir los textos para es_AR, idioma y país.') },
          { node: 'bundle', lupa: ['bundle', 2], tag: 'rec', lesson: 'localization', carries: ['R'], stamp: { text: B('Msg_es', 'Msg_es'), tone: 'ok' }, text: B('Line 16, getBundle. There is no Msg_es_AR; there is a Msg_es, and the search ends there. The base one, Msg, is left as its parent.', 'Línea 16, getBundle. No hay Msg_es_AR; hay Msg_es, y la búsqueda termina ahí. El base, Msg, queda como su padre.') },
          { node: 'console', lupa: ['bundle', 3], via: ['stack'], tag: 'rec', lesson: 'localization', stamp: { text: B('Hola', 'Hola'), tone: 'ok' }, text: B('Line 18 prints what Msg_es has for hi.', 'La línea 18 imprime lo que tiene Msg_es para hi.') },
          { node: 'bundle', lupa: ['bundle', 4], via: ['stack'], tag: 'rec', lesson: 'localization', carries: ['R'], stamp: { text: B('from the parent', 'del padre'), tone: 'info' }, text: B('Line 19 asks for bye, which is only in Msg. The text comes in English: a key that was not translated does not fail while a parent has it.', 'La línea 19 pide bye, que está solo en Msg. El texto viene en inglés: una clave sin traducir no falla mientras la tenga un padre.') },
          { node: 'console', lupa: ['bundle', 5], via: ['stack'], tag: 'rec', lesson: 'localization', stamp: { text: B('Bye, Ana', 'Bye, Ana'), tone: 'ok' }, text: B('Line 20: the text was Bye, {0}, and MessageFormat.format put the first argument in the place of {0}.', 'Línea 20: el texto era Bye, {0}, y MessageFormat.format puso el primer argumento en el lugar de {0}.') },
          { node: 'bundle', lupa: ['bundle', 6], via: ['stack'], tag: 'rec', lesson: 'localization', carries: ['R'], stamp: { text: B('the default Locale', 'el Locale por defecto'), tone: 'info' }, text: B('Abroad.java asks for fr_FR on line 16. There is no file in French, and Msg is not next: first comes the default Locale, en_US, and Msg_en is there.', 'Abroad.java pide fr_FR en la línea 16. No hay ningún archivo en francés, y no sigue Msg: antes va el Locale por defecto, en_US, y Msg_en está.') },
          { node: 'console', lupa: ['bundle', 7], via: ['stack'], tag: 'rec', lesson: 'localization', stamp: { text: B('Hello', 'Hello'), tone: 'ok' }, text: B('Line 18 prints Hello. If there had been no file at all, not even the base one, getBundle would have thrown a MissingResourceException.', 'La línea 18 imprime Hello. Si no hubiera habido ningún archivo, ni el base, getBundle habría tirado una MissingResourceException.') },
        ],
      },
      {
        id: 'P', title: B('What the compiler stops', 'Lo que el compilador frena'), summary: B('seven programs that do not compile, and one that does', 'siete programas que no compilan, y uno que sí'),
        outcome: B('javac stops a program when its text breaks a rule: a name, a type, a call or a path. What depends on the object that will be there comes out only while the program runs.', 'javac frena un programa cuando su texto rompe una regla: un nombre, un tipo, una llamada o un camino. Lo que depende del objeto que va a haber aparece recién cuando el programa corre.'),
        stops: [
          { node: 'source', tag: 'model', lesson: 'before-you-start', text: B('Each stop is another small program. javac has only its text: names, types and paths. No line has run.', 'Cada parada es otro programa chico. javac tiene solo su texto: nombres, tipos y caminos. No corrió ninguna línea.') },
          { node: 'compiler', lupa: ['checks', 0], tag: 'lab', lesson: 'repeating', lab: 'javac -d /tmp/out lessons/14/Outside.java', stamp: { text: B('no such name', 'no hay tal nombre'), tone: 'deny' }, text: B('Names. In After.java, i is declared in the header of a for and ends with it. Line 6 names it afterwards, and javac does not find it.', 'Nombres. En After.java, i se declara en el encabezado de un for y termina con él. La línea 6 la nombra después, y javac no la encuentra.') },
          { node: 'compiler', lupa: ['checks', 1], tag: 'lab', lesson: 'numeric-types', lab: 'javac -d /tmp/out lessons/08/Literals.java', stamp: { text: B('int to byte', 'de int a byte'), tone: 'deny' }, text: B('Types. Line 5 of SumByte.java adds two byte, and the result is an int. To store it in a byte the code has to ask for it, with a cast.', 'Tipos. La línea 5 de SumByte.java suma dos byte, y el resultado es un int. Para guardarlo en un byte el código lo tiene que pedir, con un cast.') },
          { node: 'compiler', lupa: ['checks', 2], tag: 'lab', lesson: 'casts-and-patterns', lab: 'javac -d /tmp/out lessons/27/Never.java', stamp: { text: B('never', 'nunca'), tone: 'deny' }, text: B('A cast can ask for too much. Line 4 of LabelNever.java wants a String from an Item variable, and no object of the program could be both things.', 'Un cast puede pedir demasiado. La línea 4 de LabelNever.java quiere un String de una variable Item, y ningún objeto del programa podría ser las dos cosas.') },
          { node: 'compiler', lupa: ['checks', 3], tag: 'lab', lesson: 'generics', lab: 'javac -d /tmp/out lessons/28/NotAllowed.java', stamp: { text: B('another type', 'otro tipo'), tone: 'deny' }, text: B('Generics. Line 5 of WildPlain.java treats a Box<Book> as a Box<Item>. They are two different types, although every Book is an Item.', 'Genéricos. La línea 5 de WildPlain.java trata a un Box<Book> como un Box<Item>. Son dos tipos distintos, aunque todo Book sea un Item.') },
          { node: 'compiler', lupa: ['checks', 4], tag: 'lab', lesson: 'overloading', lab: 'javac -d /tmp/out lessons/17/Ambiguous.java', stamp: { text: B('ambiguous', 'ambigua'), tone: 'deny' }, text: B('Which method a call means. Line 3 of Both.java passes null, two methods are equally good for it, and javac does not choose for you.', 'Qué método nombra una llamada. La línea 3 de Both.java pasa null, hay dos métodos igual de buenos para eso, y javac no elige por vos.') },
          { node: 'compiler', lupa: ['checks', 6], tag: 'lab', lesson: 'repeating', lab: 'javac -d /tmp/out lessons/14/Dead.java', stamp: { text: B('unreachable', 'inalcanzable'), tone: 'deny' }, text: B('Paths. In Endless.java the loop has no way out, so line 7 can never run. For javac that is an error, not a warning.', 'Caminos. En Endless.java el bucle no tiene salida, así que la línea 7 no puede correr nunca. Para javac eso es un error, no una advertencia.') },
          { node: 'compiler', lupa: ['checks', 8], tag: 'lab', lesson: 'deciding', lab: 'javac -d /tmp/out lessons/13/Missing.java', stamp: { text: B('no default', 'sin default'), tone: 'deny' }, text: B('Values. The switch of line 4 of Days.java gives a value, so every int needs an answer. The variable holds 2, and that does not matter: javac looks at its type.', 'Valores. El switch de la línea 4 de Days.java da un valor, así que cada int necesita una respuesta. La variable guarda 2, y no importa: javac mira su tipo.') },
          { node: 'classfile', tag: 'rec', lesson: 'casts-and-patterns', carries: ['C'], stamp: { text: B('compiles', 'compila'), tone: 'ok' }, detail: B('It casts an Item to Disc. An Item can be a Disc, so the cast is accepted.', 'Pide un Disc de un Item. Un Item puede ser un Disc, así que el cast se acepta.'), text: B('Turned.java passes, and javac writes its class file.', 'Turned.java pasa, y javac escribe su clase.') },
          { node: 'console', lupa: ['checks', 10], via: ['launcher', 'path', 'loading', 'classes', 'stack'], tag: 'lab', lesson: 'casts-and-patterns', lab: 'java lessons/27/Fails.java', carries: ['X'], stamp: { text: B('exception', 'excepción'), tone: 'deny' }, text: B('The program runs, and line 4 finds a Book where it asked for a Disc: ClassCastException. That was not in the text, so javac could not stop it.', 'El programa corre, y la línea 4 encuentra un Book donde pidió un Disc: ClassCastException. Eso no estaba en el texto, así que javac no lo pudo frenar.') },
        ],
      },
      {
        id: 'Q', title: B('A row of boxes', 'Una fila de cajas'), summary: B('default values, boxes with arrows, an index out of range', 'valores por defecto, cajas con flechas, un índice fuera de rango'),
        outcome: B('An array is born whole, with every box at its default value and a length that does not change. The compiler does not check the index: the program does, while it runs.', 'Un arreglo nace entero, con cada caja en su valor por defecto y un largo que no cambia. El compilador no comprueba el índice: se comprueba mientras el programa corre.'),
        stops: [
          { node: 'array', lupa: ['array', 0], lane: 0, cell: false, tag: 'rec', lesson: 'arrays', stamp: { text: B('0, 0, 0', '0, 0, 0'), tone: 'info' }, text: B('Line 3 of Cells.java, new int[3], creates a row of three int boxes on the heap, all at 0.', 'La línea 3 de Cells.java, new int[3], crea una fila de tres cajas int en el montón, todas en 0.') },
          { node: 'array', lupa: ['array', 1], lane: 0, cell: 0, tag: 'rec', lesson: 'arrays', carries: ['V'], text: B('Line 4 stores 21 in days[0]. The value is in the box: there is no arrow.', 'La línea 4 guarda 21 en days[0]. El valor está en la caja: no hay flecha.') },
          { node: 'array', lupa: ['array', 2], tag: 'rec', lesson: 'arrays', stamp: { text: B('null, null', 'null, null'), tone: 'info' }, text: B('Line 5, new Book[2], creates another row, for arrows. Its two boxes hold null, and no Book has been created.', 'La línea 5, new Book[2], crea otra fila, para flechas. Sus dos cajas guardan null, y no se creó ningún Book.') },
          { node: 'object', lupa: ['array', 3], lane: 0, cell: false, tag: 'rec', lesson: 'arrays', carries: ['R'], text: B('Line 6 creates the first Book and stores its arrow in shelf[0].', 'La línea 6 crea el primer Book y guarda su flecha en shelf[0].') },
          { node: 'console', lupa: ['array', 5], via: ['stack'], tag: 'lab', lesson: 'arrays', lab: 'java lessons/06/Defaults.java', stamp: { text: B('3, null', '3, null'), tone: 'info' }, text: B('Lines 7 and 8 print the length of days, 3, and what shelf[1] holds, null.', 'Las líneas 7 y 8 imprimen el largo de days, 3, y lo que guarda shelf[1], null.') },
          { node: 'array', lupa: ['array', 6], via: ['stack'], lane: 0, cell: false, tag: 'lab', lesson: 'arrays', lab: 'java lessons/06/Jagged.java', carries: ['X'], stamp: { text: B('out of range', 'fuera de rango'), tone: 'deny' }, text: B('Line 9 stores in days[3], a box that does not exist. The program throws ArrayIndexOutOfBoundsException and ends: Index 3 out of bounds for length 3.', 'La línea 9 guarda en days[3], una caja que no existe. El programa tira ArrayIndexOutOfBoundsException y termina: Index 3 out of bounds for length 3.') },
        ],
      },
      {
        id: 'R', title: B('127, 128 and null', '127, 128 y null'), summary: B('the cache of Integer, == and unboxing nothing', 'la caché de Integer, == y desenvolver nada'),
        outcome: B('Between wrappers == compares arrows, and its answer changes with the value. equals compares the numbers. And an Integer that holds null cannot be unboxed.', 'Entre envoltorios == compara flechas, y su respuesta cambia con el valor. equals compara los números. Y un Integer que guarda null no se puede desenvolver.'),
        stops: [
          { node: 'cache', lupa: ['cache', 0], lane: 0, cell: 2, tag: 'rec', lesson: 'wrappers', carries: ['R'], text: B('Line 3 of Boxes.java stores 127 in an Integer. Boxing hands out the object that the cache keeps for 127.', 'La línea 3 de Boxes.java guarda 127 en un Integer. El boxing entrega el objeto que la caché guarda para el 127.') },
          { node: 'cache', lupa: ['cache', 1], lane: 0, cell: 2, tag: 'rec', lesson: 'wrappers', carries: ['R'], stamp: { text: B('same object', 'el mismo objeto'), tone: 'ok' }, text: B('Line 4 does the same for b, and gets the same arrow.', 'La línea 4 hace lo mismo para b, y recibe la misma flecha.') },
          { node: 'object', lupa: ['cache', 2], via: ['stack'], tag: 'rec', lesson: 'wrappers', carries: ['R'], stamp: { text: B('2 objects', '2 objetos'), tone: 'info' }, text: B('Lines 5 and 6 do it with 128, outside the range from -128 to 127. On the JDK of the course, c and d get an object each.', 'Las líneas 5 y 6 lo hacen con 128, fuera del rango de -128 a 127. En el JDK del curso, c y d reciben un objeto cada una.') },
          { node: 'console', lupa: ['cache', 3], via: ['stack'], tag: 'rec', lesson: 'wrappers', stamp: { text: B('true', 'true'), tone: 'ok' }, text: B('Line 7, a == b: true, because it is one object.', 'Línea 7, a == b: true, porque es un solo objeto.') },
          { node: 'console', lupa: ['cache', 4], tag: 'rec', lesson: 'wrappers', stamp: { text: B('false', 'false'), tone: 'deny' }, text: B('Line 8, c == d: false. Same number, two objects.', 'Línea 8, c == d: false. El mismo número, dos objetos.') },
          { node: 'console', lupa: ['cache', 5], tag: 'lab', lesson: 'wrappers', lab: 'java lessons/05/Compare.java', stamp: { text: B('true', 'true'), tone: 'ok' }, text: B('Line 9, c.equals(d): true. equals compares the numbers inside.', 'Línea 9, c.equals(d): true. equals compara los números de adentro.') },
          { node: 'stack', lupa: ['cache', 6], lane: 0, cell: false, tag: 'rec', lesson: 'wrappers', carries: ['R'], text: B('Line 10 stores null in none, an Integer variable. That is allowed: it is a reference.', 'La línea 10 guarda null en none, una variable Integer. Se puede: es una referencia.') },
          { node: 'stack', lupa: ['cache', 7], lane: 0, cell: false, tag: 'lab', lesson: 'wrappers', lab: 'java lessons/05/Unboxed.java', carries: ['X'], stamp: { text: B('no object', 'no hay objeto'), tone: 'deny' }, text: B('Line 11 needs the int inside, and there is no object: NullPointerException. It compiled with no complaint.', 'La línea 11 necesita el int de adentro, y no hay objeto: NullPointerException. Compiló sin ninguna queja.') },
        ],
      },
      {
        id: 'S', title: B('A whole program, line by line', 'Un programa entero, línea por línea'), summary: B('Library.java, up to the instant of the scene', 'Library.java, hasta el instante de la escena'),
        outcome: B('Five variables of main: one holds its value and four hold an arrow. And one box more, for the class. After line 19, memory is what the scene draws.', 'Cinco variables de main: una guarda su valor y cuatro guardan una flecha. Y una caja más, de la clase. Después de la línea 19, la memoria es la que dibuja la escena.'),
        stops: [
          { node: 'classes', lupa: ['program', 0], tag: 'rec', stamp: { text: B('loans: 0', 'loans: 0'), tone: 'info' }, text: B('main has not run a line, and the static field loans already exists: one box for the class Library, at 0.', 'main no corrió ninguna línea, y el campo estático loans ya existe: una caja de la clase Library, en 0.') },
          { node: 'stack', lupa: ['program', 1], lane: 0, cell: 0, tag: 'rec', lesson: 'primitive-and-object', carries: ['V'], text: B('Line 5: pages, an int. 310 in the box, in the frame of main.', 'Línea 5: pages, un int. 310 en la caja, en el marco de main.') },
          { node: 'pool', lupa: ['program', 2], lane: 0, cell: 0, tag: 'rec', lesson: 'string', carries: ['R'], text: B('Line 6: title, a String. In the box, an arrow to the object of the literal "Dune".', 'Línea 6: title, un String. En la caja, una flecha hacia el objeto del literal "Dune".') },
          { node: 'cache', lupa: ['program', 3], via: ['stack'], lane: 0, cell: 1, tag: 'rec', lesson: 'wrappers', carries: ['R'], text: B('Line 7: copies, an Integer. The 3 is boxed, and the arrow goes to an object of the cache.', 'Línea 7: copies, un Integer. El 3 se envuelve, y la flecha va hacia un objeto de la caché.') },
          { node: 'object', lupa: ['program', 4], via: ['stack'], lane: 0, cell: false, tag: 'rec', lesson: 'primitive-and-object', carries: ['R'], text: B('Line 8: book, a Book. new creates the object, with null and 0 in its fields.', 'Línea 8: book, un Book. new crea el objeto, con null y 0 en sus campos.') },
          { node: 'pool', lupa: ['program', 5], lane: 0, cell: 0, tag: 'rec', lesson: 'two-arrows', carries: ['R'], stamp: { text: B('two arrows', 'dos flechas'), tone: 'info' }, text: B('Line 9 copies the arrow of title into the field of the object. Two arrows, one text.', 'La línea 9 copia la flecha de title en el campo del objeto. Dos flechas, un texto.') },
          { node: 'array', lupa: ['program', 6], via: ['stack'], lane: 0, cell: 0, tag: 'rec', lesson: 'arrays', carries: ['R', 'V'], text: B('Lines 10 and 11: days, an int[]. A row of three boxes at 0, and 21 stored in the first one.', 'Líneas 10 y 11: days, un int[]. Una fila de tres cajas en 0, y 21 guardado en la primera.') },
          { node: 'stack', lupa: ['program', 7], lane: 1, tag: 'rec', lesson: 'method-call', carries: ['R', 'V'], stamp: { text: B('new frame', 'marco nuevo'), tone: 'info' }, text: B('Line 12 calls lend(book, pages). The new frame has b, a copy of the arrow, and n, a copy of the 310.', 'La línea 12 llama a lend(book, pages). El marco nuevo tiene b, una copia de la flecha, y n, una copia del 310.') },
          { node: 'object', lupa: ['program', 8], lane: 0, cell: 1, tag: 'rec', lesson: 'method-call', carries: ['V'], text: B('Line 18, b.pages = n, fills the field of the only Book there is.', 'La línea 18, b.pages = n, llena el campo del único Book que hay.') },
          { node: 'classes', lupa: ['program', 9], via: ['stack'], tag: 'rec', carries: ['V'], stamp: { text: B('loans: 1', 'loans: 1'), tone: 'ok' }, text: B('Line 19 adds 1 to loans, the box of the class. This is the instant that the scene draws.', 'La línea 19 le suma 1 a loans, la caja de la clase. Este es el instante que dibuja la escena.') },
          { node: 'console', lupa: ['program', 10], via: ['stack'], tag: 'rec', stamp: { text: B('310, 1', '310, 1'), tone: 'ok' }, text: B('The frame of lend is gone. Lines 13 and 14 print 310, from the object, and 1, from the class.', 'El marco de lend se fue. Las líneas 13 y 14 imprimen 310, del objeto, y 1, de la clase.') },
        ],
      },
      {
        id: 'T', title: B('A lambda is an object', 'Una lambda es un objeto'), summary: B('it is stored, it is called, it is joined to another', 'se guarda, se llama, se une a otra'),
        outcome: B('A lambda expression gives an object of a functional interface, with a copy of the variables it uses. Its body runs when somebody calls the only abstract method, as many times as it is called. andThen joins two in a new object.', 'Una expresión lambda da un objeto de una interfaz funcional, con una copia de las variables que usa. Su cuerpo corre cuando alguien llama al único método abstracto, tantas veces como lo llamen. andThen une dos en un objeto nuevo.'),
        stops: [
          { node: 'stack', lupa: ['lambda', 0], lane: 0, cell: false, tag: 'rec', lesson: 'lambdas', carries: ['V'], stamp: { text: B('it does not change', 'no cambia'), tone: 'info' }, text: B('Line 4 of Kept.java: days holds 7, and no other line assigns it. That is why a lambda can use it.', 'Línea 4 de Kept.java: days guarda 7, y ninguna otra línea la asigna. Por eso una lambda la puede usar.') },
          { node: 'lambda', lupa: ['lambda', 1], tag: 'lab', lesson: 'lambdas', lab: 'java lessons/33/Keeps.java', carries: ['V'], stamp: { text: B('a copy: 7', 'una copia: 7'), tone: 'info' }, text: B('Line 5 evaluates the lambda expression. The body does not run: what there is now is an object on the heap, with a copy of the 7.', 'La línea 5 evalúa la expresión lambda. El cuerpo no corre: lo que hay ahora es un objeto en el montón, con una copia del 7.') },
          { node: 'lambda', lupa: ['lambda', 2], tag: 'lab', lesson: 'lambdas', lab: 'java lessons/33/Forms.java', carries: ['V'], stamp: { text: B('the body runs', 'corre el cuerpo'), tone: 'ok' }, text: B('Line 6 calls applyAsInt(14), the only abstract method of IntUnaryOperator: that is why it is a functional interface. Now the body runs, with n and the copy of days.', 'La línea 6 llama a applyAsInt(14), el único método abstracto de IntUnaryOperator: por eso es una interfaz funcional. Ahora corre el cuerpo, con n y la copia de days.') },
          { node: 'lambda', lupa: ['lambda', 4], tag: 'lab', lesson: 'functional-interfaces', lab: 'java lessons/34/Order.java', carries: ['R'], stamp: { text: B('a third object', 'un tercer objeto'), tone: 'info' }, text: B('Line 8, add.andThen(twice), does not add or multiply. It gives another object, which will call first one and then the other.', 'La línea 8, add.andThen(twice), no suma ni multiplica. Da otro objeto, que va a llamar primero a una y después a la otra.') },
          { node: 'console', lupa: ['lambda', 5], via: ['stack'], tag: 'rec', lesson: 'functional-interfaces', stamp: { text: B('21 42', '21 42'), tone: 'ok' }, text: B('Line 9 called both, and the two bodies ran, one after the other. Line 10 prints 21 and 42.', 'La línea 9 llamó a both, y corrieron los dos cuerpos, uno después del otro. La línea 10 imprime 21 y 42.') },
        ],
      },
    ],
  };
})();

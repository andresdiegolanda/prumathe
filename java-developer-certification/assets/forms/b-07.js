/* Form B, topic 7: Packaging and Deploying Java Code. How a question is written is in
   docs/TEACHING.md. */
window.JavaForms.add('b', 7, ({ B, Q, O, yes, is, say, RESULT, PRINTS }) => ({
  rules: {
    'api-module-package': ['Java SE 21 API: java.lang.module', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/module/package-summary.html', '2026-12-24'],
  },
  questions: [
    Q(
      '7.1-1',
      49,
      'opens-is-not-exports',
      B('With which declarations of lib, in place of the one that is there, does the program print 7?', '¿Con qué declaraciones de lib, en el lugar de la que está, imprime 7 el programa?'),
      [
        yes('open module lib { exports lib; }', is.ran('a', is.prints('7')), B('exports lets the code name lib.Box, and open opens every package to reflection, private members included.', 'exports deja que el código nombre lib.Box, y open abre todos los paquetes a la reflexión, con los miembros privados incluidos.')),
        O('open module lib { }', is.ran('b', is.prints('7')), B('open counts only when running. new lib.Box() is ordinary code: without exports it does not compile.', 'open cuenta solo al correr. new lib.Box() es código común: sin exports no compila.')),
        yes('module lib { exports lib; opens lib to app; }', is.ran('c', is.prints('7')), B('The same package can be exported and opened: one is for the code, and the other one, for reflection.', 'El mismo paquete se puede exportar y abrir: una cosa es para el código, y la otra, para la reflexión.')),
        O('open module lib { exports lib; opens lib to app; }', is.ran('d', is.prints('7')), B('In an open module everything is already open, and an opens inside it does not compile.', 'En un open module ya está todo abierto, y un opens adentro no compila.')),
        O('module lib { exports lib to app; }', is.ran('e', is.prints('7')), B('It compiles, but exports does not reach what is private: setAccessible throws InaccessibleObjectException.', 'Compila, pero exports no llega a lo privado: setAccessible tira InaccessibleObjectException.')),
      ],
      ['jls-7.7', 'jls-7.7.2', 'api-accessible-object'],
      {},
    ),
    Q(
      '7.1-2',
      50,
      'a-provider-that-cannot-be-made',
      RESULT,
      [
        O(say.prints('new axe end'), is.prints('new axe end'), B('That is the object the constructor makes. As there is a provider() method, ServiceLoader calls that one.', 'Ese es el objeto que hace el constructor. Como hay un método provider(), ServiceLoader llama a ese.')),
        O(say.throws('ServiceConfigurationError'), is.throws('java.util.ServiceConfigurationError'), B('Having both ways is not a mistake: the constructor just does not count.', 'Tener las dos formas no es un error: el constructor no cuenta, y nada más.')),
        O(say.prints('axe made end'), is.prints('axe made end'), B('Nobody sorts the providers by their name. Inside a module they come in the order of with.', 'Nadie ordena los proveedores por su nombre. Adentro de un módulo vienen en el orden de with.')),
        yes(say.prints('made axe end'), is.prints('made axe end'), B('Saw is the first one after with, and it comes from its provider(). Axe has none, and comes from its constructor.', 'Saw es el primero después de with, y sale de su provider(). Axe no tiene uno, y sale de su constructor.')),
        O(say.noCompile, is.noCompile, B('provides asks for one of the two ways of making the provider. Saw has both, and that is allowed.', 'provides pide una de las dos formas de hacer el proveedor. Saw tiene las dos, y se puede.')),
      ],
      ['api-service-loader', 'jls-7.7.4'],
      { after: [0, 1], mark: ['out'] },
    ),
    Q(
      '7.2-1',
      51,
      null,
      B('Which command, after those two and followed by | grep "requires java.sql", prints that line?', '¿Qué comando, después de esos dos y seguido de | grep "requires java.sql", imprime esa línea?'),
      [
        O('jar --list --verbose --file app.jar', is.ran('a', is.prints('requires java.sql')), B('It lists the files, module-info.class among them, with their size and their date. It does not open them.', 'Lista los archivos, module-info.class entre ellos, con su tamaño y su fecha. No los abre.')),
        yes('jar --describe-module --file app.jar', is.ran('b', is.prints('requires java.sql')), B('It reads the module-info of the JAR and says its name and its directives.', 'Lee el module-info del JAR y dice su nombre y sus directivas.')),
        O('java --module-path app.jar --list-modules', is.ran('c', is.prints('requires java.sql')), B('It gives the name of each module within reach, app and java.sql among them, and not what each one requires.', 'Da el nombre de cada módulo al alcance, app y java.sql entre ellos, y no lo que requiere cada uno.')),
        O('jar --validate --file app.jar', is.ran('d', is.prints('requires java.sql')), B('It checks that the JAR is well made. If it is, it prints nothing.', 'Comprueba que el JAR esté bien hecho. Si lo está, no imprime nada.')),
      ],
      'jep-261',
      {},
    ),
    Q(
      '7.2-2',
      51,
      'module-path-or-class-path',
      B('On Linux, which commands, after those three, print 7?', 'En Linux, ¿qué comandos, después de esos tres, imprimen 7?'),
      [
        yes('java -cp a:lib.jar app.Main', is.ran('a', is.prints('7')), B('On the class path the module-info does not count: the two are in the unnamed module, and see each other.', 'En el classpath el module-info no cuenta: los dos están en el módulo sin nombre, y se ven.')),
        O('java -p lib.jar -cp a app.Main', is.ran('b', is.prints('7')), B('lib is within reach, but nobody requires it, and a class of the class path cannot: NoClassDefFoundError.', 'lib está al alcance, pero nadie lo requiere, y una clase del classpath no puede: NoClassDefFoundError.')),
        yes('java -p lib.jar --add-modules lib -cp a app.Main', is.ran('c', is.prints('7')), B('--add-modules puts lib in the graph, and the unnamed module reads all the modules there are in it.', '--add-modules pone lib en el grafo, y el módulo sin nombre lee todos los módulos que hay en él.')),
        O('java -p a:lib.jar -m app/app.Main', is.ran('d', is.prints('7')), B('There is no module app: a folder of classes with no module-info does not become an automatic module. Only a JAR does.', 'No hay ningún módulo app: una carpeta de clases sin module-info no se vuelve un módulo automático. Eso le pasa solo a un JAR.')),
        O('java -p a:lib.jar --add-modules lib -m app/app.Main', is.ran('e', is.prints('7')), B('It adds lib, and the one that is missing is still app: -m names a module, and a is not one.', 'Agrega lib, y el que falta sigue siendo app: -m nombra un módulo, y a no lo es.')),
      ],
      ['jep-261', 'jls-7.7.5', 'api-module-package', 'api-module-finder'],
      {},
    ),
  ],
}));

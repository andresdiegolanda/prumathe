/* Form A, topic 7: Packaging and Deploying Java Code. How a question is written is in
   docs/TEACHING.md. */
window.JavaForms.add('a', 7, ({ B, Q, O, yes, is, say, RESULT, PRINTS }) => ({
  rules: {
    'api-module-package': ['Java SE 21 API: java.lang.module', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/module/package-summary.html', '2026-12-24'],
    'jep-282': ['JEP 282: jlink: The Java Linker', 'https://openjdk.org/jeps/282', '2026-12-24'],
    'dev-automatic-module': ['dev.java: Incremental Modularization with Automatic Modules', 'https://dev.java/learn/organizing/modules/automatic-module/', '2026-12-24'],
  },
  questions: [
    Q(
      '7.1-1',
      49,
      null,
      B('The program prints missing. With which changes, one at a time, does it print found?', 'El programa imprime missing. ¿Con qué cambios, de a uno, imprime found?'),
      [
        O(B('In lib: exports lib to app;', 'En lib: exports lib to app;'), is.ran('a', is.prints('found')), B('The package was already exported to everybody. The trouble is not who can see lib, but that when running nobody brings it in.', 'El paquete ya estaba exportado para todos. El problema no es quién puede ver lib, sino que al correr nadie lo trae.')),
        yes(B('In app: requires lib;', 'En app: requires lib;'), is.ran('b', is.prints('found')), B('Without static, lib is also needed when running: it is looked for in out, and it goes into the graph.', 'Sin static, lib hace falta también al correr: se busca en out, y entra en el grafo.')),
        O('java --module-path out/app:out/lib -m app/app.Main', is.ran('c', is.prints('found')), B('It names the folder of each module, but lib was already within reach in out. What is missing is somebody who asks for it.', 'Nombra la carpeta de cada módulo, pero lib ya estaba al alcance en out. Lo que falta es alguien que lo pida.')),
        yes('java -p out --add-modules lib -m app/app.Main', is.ran('d', is.prints('found')), B('--add-modules makes lib a root module too. Once it is in the graph, app reads it, because it requires it with static.', '--add-modules hace de lib otro módulo raíz. Una vez en el grafo, app lo lee, porque lo requiere con static.')),
      ],
      ['jls-7.7.1', 'api-module-package', 'jep-261'],
      {},
    ),
    Q(
      '7.1-2',
      50,
      null,
      B('stream() gives one ServiceLoader.Provider per provider. What does it print?', 'stream() da un ServiceLoader.Provider por proveedor. ¿Qué imprime?'),
      [
        O('saw axe end', is.prints('saw axe end'), B('It would be so if going through the providers created them. stream() gives a Provider for each one, and only its get() makes the object.', 'Sería así si recorrer los proveedores los creara. stream() da un Provider por cada uno, y solo su get() hace el objeto.')),
        O('saw end', is.prints('saw end'), B('That takes the alphabetical order. Inside a module, the order is the one of with: Saw is the first one, and skip leaves it out.', 'Eso toma el orden alfabético. Adentro de un módulo, el orden es el de with: Saw es el primero, y skip lo deja afuera.')),
        yes('axe end', is.prints('axe end'), B('skip passes over the Provider of Saw without creating anything, and get() is called only on that of Axe.', 'skip pasa por alto el Provider de Saw sin crear nada, y get() se llama solo en el de Axe.')),
        O('end', is.prints('end'), B('The stream has a terminal operation, forEach, which does call get() on the one that is left.', 'El stream tiene una operación terminal, forEach, que sí llama a get() en el que queda.')),
      ],
      'api-service-loader',
      { after: [0, 2], mark: ['out'] },
    ),
    Q(
      '7.2-1',
      51,
      null,
      B('Which command, after those two, makes in img a runtime image that can run app?', '¿Qué comando, después de esos dos, hace en img una imagen de ejecución que puede correr app?'),
      [
        yes('jlink -p app.jar --add-modules app --output img', is.ran('a', is.prints('hi')), B('Where the modules are, which one to start from and where to leave the image. java.base comes in because app requires it.', 'Dónde están los módulos, desde cuál empezar y dónde dejar la imagen. java.base entra porque app lo requiere.')),
        O('jlink -cp app.jar --add-modules app --output img', is.ran('b', is.prints('hi')), B('An image is made of modules, and jlink has no class path: the option does not exist.', 'Una imagen se hace con módulos, y jlink no tiene classpath: la opción no existe.')),
        O('jlink -p app.jar --output img', is.ran('c', is.prints('hi')), B('-p says where to look, not what to put in. Without --add-modules there is nothing to start from, and jlink ends with an error.', '-p dice dónde buscar, no qué poner. Sin --add-modules no hay desde dónde empezar, y jlink termina con un error.')),
        O('jlink -p app.jar -m app/app.Main --output img', is.ran('d', is.prints('hi')), B('-m is of java, which runs a module. jlink runs nothing, and does not know that option.', '-m es de java, que corre un módulo. jlink no corre nada, y no conoce esa opción.')),
      ],
      ['jep-282', 'jep-261'],
      {},
    ),
    Q(
      '7.2-2',
      51,
      'the-automatic-module',
      B('On Linux, what is the result?', 'En Linux, ¿cuál es el resultado?'),
      [
        O(say.noCompile, is.noCompile, B('app uses only tool.Tool, and requires tool. To compile it, javac does not ask for what tool uses inside.', 'app usa solo tool.Tool, y requiere tool. Para compilarla, javac no pide lo que tool usa adentro.')),
        O(say.throws('NoClassDefFoundError'), is.throws('NoClassDefFoundError'), B('It would be so if tool had a module-info: a module with one does not see the class path. An automatic one does.', 'Sería así si tool tuviera un module-info: un módulo que lo tiene no ve el classpath. Uno automático sí.')),
        yes(say.prints('7'), is.prints('7'), B('On the module path, tool.jar is the automatic module tool, which also reads the unnamed module: it finds json.Json in j.', 'En el module path, tool.jar es el módulo automático tool, que lee también el módulo sin nombre: encuentra json.Json en j.')),
        O(say.throws('java.lang.module.FindException'), is.throws('java.lang.module.FindException'), B('That one is for a required module that does not appear. An automatic module has no requires, so nobody looks for a module json.', 'Esa es para un módulo requerido que no aparece. Uno automático no tiene requires, así que nadie busca un módulo json.')),
      ],
      ['dev-automatic-module', 'api-module-finder'],
      { after: [0, 5], mark: ['out'] },
    ),
  ],
}));

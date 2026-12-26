/* 33 Dependency management: a starter says which libraries come, and the BOM of Boot says which version of
   each one. The versions can be inherited from the parent of Boot or imported, and that changes how one is
   overridden. */
SPRING_LESSON('dependency-management', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('You write the name of a library. Which others it needs, and which version of each one, Boot has already worked out.', 'Vos escribís el nombre de una biblioteca. Cuáles más hacen falta, y en qué versión cada una, Boot ya lo resolvió.'),

  scenes: [
    F(
      B('One line that brings the others', 'Una línea que trae a las demás'),
      [
        M('The club wants to write its members as JSON, a text format. It adds one line to its `pom.xml`, the file where Maven reads which libraries the project uses.', 'El club quiere escribir sus socios como JSON, un formato de texto. Agrega una línea a su `pom.xml`, el archivo donde Maven lee qué bibliotecas usa el proyecto.', { mark: ['pom:3'], at: 'pom' }),
        M('What arrives is a starter: a jar without a single class. All it has is a list of libraries that go together.', 'Lo que llega es un starter: un jar sin una sola clase. Lo único que tiene es una lista de bibliotecas que van juntas.', { go: ['starter', 'pom:3', 'slot-starter', 'blue'], add: [['card', 395, 96, 330, 44, 'spring-boot-starter-json', '', 'blue']], at: 'slot-starter' }),
        M('Maven reads the list and brings each one: the basic starter of Boot, `spring-web`, and four pieces of Jackson, the library that writes the JSON.', 'Maven lee la lista y trae cada una: el starter básico de Boot, `spring-web`, y cuatro piezas de Jackson, la biblioteca que escribe el JSON.', { add: [['pill', 430, 156, 295, 'spring-boot-starter', 'sky'], ['pill', 430, 192, 295, 'spring-web', 'sky'], ['pill', 430, 228, 295, 'jackson-datatype-jdk8', 'sky'], ['pill', 430, 264, 295, 'jackson-datatype-jsr310', 'sky'], ['pill', 430, 300, 295, 'jackson-module-parameter-names', 'sky'], ['pill', 430, 336, 295, 'jackson-databind', 'sky']], mark: ['slot-starter'], at: 'slot-1' }),
        M('And those libraries ask for others. `jackson-databind` brings two more, which nobody in the club has ever named.', 'Y esas bibliotecas piden otras. `jackson-databind` trae dos más, que en el club nadie nombró nunca.', { add: [['pill', 475, 372, 250, 'jackson-annotations', 'sky'], ['pill', 475, 408, 250, 'jackson-core', 'sky']], mark: ['slot-6'], at: 'slot-7' }),
      ],
      B('A starter saves you the list, and nothing more: with the same libraries written one by one, the project would be the same. The basic starter also brings its own, which are not drawn here.', 'Un starter te ahorra la lista, y nada más: con las mismas bibliotecas escritas una por una, el proyecto sería igual. El starter básico también trae las suyas, que acá no están dibujadas.'),
    ),
    F(
      B('The versions come from one place', 'Las versiones salen de un solo lugar'),
      [
        M('Look at the last three lines. The club says which libraries it wants, and gives no version for any of them.', 'Mirá las últimas tres líneas. El club dice qué bibliotecas quiere, y de ninguna dice la versión.', { mark: ['pom:3', 'pom:4', 'pom:5'], at: 'pom' }),
        M('The versions are in `spring-boot-dependencies`, a list that each release of Boot publishes with the ones that it supports. A list like that is called a BOM. The club names it once, with one number.', 'Las versiones están en `spring-boot-dependencies`, una lista que cada versión de Boot publica con las que soporta. Una lista así se llama BOM. El club la nombra una vez, con un solo número.', { go: ['2.5.15', 'pom:2', 'bom', 'blue'], mark: ['pom:1', 'pom:2'], at: 'bom' }),
        M('Maven looks for H2 in the list and finds 1.4.200. With Jackson it does the same, although it came through the starter.', 'Maven busca H2 en la lista y encuentra la 1.4.200. Con Jackson hace lo mismo, aunque haya venido por el starter.', { go: ['1.4.200', 'bom:1', 'slot-h2', 'blue'], add: [['pill', 415, 264, 290, 'h2-1.4.200.jar', 'sky'], ['pill', 415, 302, 290, 'jackson-databind-2.12.7.1.jar', 'sky']], mark: ['bom:1', 'bom:2'], at: 'slot-h2' }),
        M('`court-lights`, the library that handles the lights of the court, is not in the list. Without a version, Maven does not guess: it stops.', '`court-lights`, la biblioteca que maneja las luces de la cancha, no está en la lista. Sin versión, Maven no adivina: se frena.', { go: ['court-lights', 'pom:5', 'slot-lights', 'red'], add: [['pill', 415, 340, 290, B('court-lights: version is missing', 'court-lights: falta la versión'), 'fail']], mark: ['pom:5'], at: 'slot-lights' }),
      ],
      B('When you change the number of Boot, the whole list changes together. But the list only gives versions: it does not put any library in your project.', 'Cuando cambiás el número de Boot, cambia la lista entera junta. Pero la lista solo da versiones: que una biblioteca esté ahí no la pone en tu proyecto.'),
    ),
    F(
      B('Another version, in two ways', 'Otra versión, de dos maneras'),
      [
        M('The club needs another version of H2, 2.1.214. In the list of Boot that number has a name, `h2.version`, so two of its projects write that Maven property.', 'El club necesita otro H2, el 2.1.214. En la lista de Boot ese número tiene un nombre, `h2.version`, así que dos de sus proyectos escriben esa propiedad de Maven.', { mark: ['left:3', 'right:3'], at: 'left' }),
        M('The first project has `spring-boot-starter-parent` as its parent, and inherits the list as it is written, with the name still in it. Its property fills it, and H2 2.1.214 arrives.', 'El primer proyecto tiene de parent a `spring-boot-starter-parent`, y hereda la lista como está escrita, todavía con el nombre. Su propiedad lo completa, y llega H2 2.1.214.', { go: ['2.1.214', 'left:3', 'listl:1', 'orange'], mark: ['listl:1', 'jarl'], at: 'jarl' }),
        M('The second one has another parent, so it imports the BOM. That list arrives with its numbers already in place: nobody reads the property, and H2 is still 1.4.200.', 'El segundo tiene otro parent, así que importa el BOM. Esa lista llega con los números ya puestos: la propiedad no la lee nadie, y H2 sigue en 1.4.200.', { go: ['2.1.214', 'right:3', [560, 198], 'red'], add: [['cross', 560, 200, 7]], mark: ['listr:1', 'jarr'], at: 'jarr' }),
        M('The parent also brings what is not a version: the level of Java, and `spring-boot-maven-plugin` ready to pack an executable jar. A BOM cannot give that.', 'El parent trae además lo que no es una versión: el nivel de Java, y el `spring-boot-maven-plugin` listo para armar un jar ejecutable. Eso un BOM no lo puede dar.', { add: [['pill', 35, 322, 100, 'Java 1.8', 'sky'], ['pill', 145, 322, 220, B('plugin ready', 'plugin listo'), 'sky']], mark: ['left:2'], at: [200, 337] }),
      ],
      B('With the BOM a version can be changed too: with an entry of your own, written before the entry of the BOM. Either way, Boot did not test that combination: testing it is up to you.', 'Con el BOM también se puede cambiar una versión: con una entrada tuya, escrita antes que la de Boot. De las dos maneras, esa combinación ya no es la que probó Boot: probarla te toca a vos.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('One line of the pom.xml opens into eight.', 'Una línea del pom.xml se abre en ocho.'),
      t('You say which library; the BOM, which version.', 'Vos decís qué biblioteca; el BOM, qué versión.'),
      t('Inherited or imported, it is not the same.', 'Heredar o importar no es lo mismo.'),
    ];
    let s = k.heading(t('DEPENDENCY MANAGEMENT', 'DEPENDENCY MANAGEMENT'), claims[step]);
    s += k.moment(t('at build time', 'al construir'), t('Even before startup: Maven chooses the libraries when it builds the project. At startup, the application finds the ones that are there.', 'Antes todavía de arrancar: Maven elige las bibliotecas cuando construye el proyecto. Al arrancar, la aplicación encuentra las que haya.'));

    if (step === 0) {
      s += k.code('pom', 35, 96, 300, 'pom.xml', ['<dependency>', '  <artifactId>', '    spring-boot-starter-json', '  </artifactId>', '</dependency>'], {
        info: t('What the club writes, shortened: it also has its groupId. There is no version.', 'Lo que escribe el club, abreviado: también lleva su groupId. No hay ninguna versión.'),
      });
      s += k.line(339, 118, 391, 118, C.orange);
      s += k.bean('slot-starter', 395, 96, 330, '?', '', { state: 'ghost', h: 44, info: t('The starter: a jar with no classes, and a list of what goes together.', 'El starter: un jar sin clases, y una lista de lo que va junto.') });
      for (let i = 0; i < 6; i++) {
        s += k.route([[410, 142], [410, 170 + i * 36], [427, 170 + i * 36]], C.line);
        s += k.bean('slot-' + (i + 1), 430, 156 + i * 36, 295, '?', '', { state: 'ghost', h: 29, info: t('A library that the starter asks for.', 'Una biblioteca que pide el starter.') });
      }
      for (let i = 0; i < 2; i++) {
        s += k.route([[452, 366], [452, 386 + i * 36], [472, 386 + i * 36]], C.line);
        s += k.bean('slot-' + (i + 7), 475, 372 + i * 36, 250, '?', '', { state: 'ghost', h: 29, info: t('A library that jackson-databind asks for.', 'Una biblioteca que pide jackson-databind.') });
      }
      return s;
    }

    if (step === 1) {
      s += k.code('pom', 35, 96, 300, 'pom.xml', ['<artifactId>spring-boot-dependencies', '<version>2.5.15', '<artifactId>spring-boot-starter-json', '<artifactId>h2', '<artifactId>court-lights'], {
        size: 11.5,
        info: t('What matters of the file. The first two lines go in the section dependencyManagement; the others, in dependencies.', 'Lo que importa del archivo. Las dos primeras líneas van en la sección dependencyManagement; las otras, en dependencies.'),
      });
      s += k.line(339, 135, 391, 135, C.orange);
      s += k.code('bom', 395, 96, 330, 'spring-boot-dependencies 2.5.15', ['h2                1.4.200', 'jackson-databind  2.12.7.1', 'spring-web        5.3.27', t('... and many more', '... y muchas más')], {
        color: C.blue,
        info: t('The BOM of Boot: a pom.xml that only has a list of versions.', 'El BOM de Boot: un pom.xml que solo tiene una lista de versiones.'),
      });
      s += k.line(560, 202, 560, 228, C.blue);
      s += k.zone(395, 232, 330, 150, t('WHAT ARRIVES', 'LO QUE LLEGA'));
      s += k.bean('slot-h2', 415, 264, 290, 'h2-?', '', { state: 'ghost', h: 29, info: t('The jar of H2, with the version of the BOM.', 'El jar de H2, con la versión del BOM.') });
      s += k.bean('slot-jackson', 415, 302, 290, 'jackson-databind-?', '', { state: 'ghost', h: 29, info: t('It came through the starter, and its version also comes from the BOM.', 'Vino por el starter, y su versión también sale del BOM.') });
      s += k.bean('slot-lights', 415, 340, 290, 'court-lights-?', '', { state: 'ghost', h: 29, info: t('A library that Boot does not know: you have to say its version.', 'Una biblioteca que Boot no conoce: su versión la tenés que decir vos.') });
      return s;
    }

    const way = k.value('way', 'property');
    const entry = way === 'entry';
    s += k.txt(35, 98, t('One project: Boot is its parent', 'Un proyecto: Boot es su parent'), 13.5, C.ink, 'start', 'font-weight="650"');
    s += k.txt(395, 98, t('Another one: it imports the BOM', 'Otro: importa el BOM'), 13.5, C.ink, 'start', 'font-weight="650"');
    s += k.code('left', 35, 106, 330, 'pom.xml', ['<parent>', '  spring-boot-starter-parent', '<h2.version>2.1.214</h2.version>'], {
      info: t('A project that inherits from spring-boot-starter-parent.', 'Un proyecto que hereda de spring-boot-starter-parent.'),
      lines: { 3: t('A Maven property, in the section properties. It has the name that Boot uses.', 'Una propiedad de Maven, en la sección properties. Se llama igual que la de Boot.') },
    });
    s += k.code('right', 395, 106, 330, 'pom.xml', entry
      ? [t('h2  2.1.214                 // first', 'h2  2.1.214                // primero'), 'spring-boot-dependencies', '  <scope>import</scope>']
      : ['spring-boot-dependencies', '  <scope>import</scope>', '<h2.version>2.1.214</h2.version>'], {
      mark: entry ? [1] : [],
      info: t('A project that imports the BOM in its section dependencyManagement. The kit of these labs does it this way.', 'Un proyecto que importa el BOM en su sección dependencyManagement. El kit de estos laboratorios lo hace así.'),
    });
    s += k.line(200, 194, 200, 207, C.orange);
    if (!entry) s += k.line(560, 194, 560, 207, C.line, true);
    s += k.code('listl', 35, 210, 330, t('the list, inherited', 'la lista, heredada'), ['h2  ${h2.version}'], {
      color: C.blue,
      info: t('It arrives with the name of the property, and Maven fills it with the value of your project.', 'Llega con el nombre de la propiedad, y Maven lo completa con el valor de tu proyecto.'),
    });
    s += k.code('listr', 395, 210, 330, t('the list, imported', 'la lista, importada'), ['h2  1.4.200'], {
      color: C.blue,
      off: entry ? [1] : [],
      info: t('Maven worked out this list apart, with the properties of Boot, and brings the result.', 'Maven resolvió esta lista aparte, con las propiedades de Boot, y trae el resultado.'),
    });
    s += k.line(200, 264, 200, 276, C.blue);
    s += k.line(560, 264, 560, 276, C.blue);
    s += k.box(75, 279, 250, 34, 'h2-2.1.214.jar', '', C.blue, 'jarl', t('The version of the property.', 'La versión de la propiedad.'));
    s += k.box(435, 279, 250, 34, entry ? 'h2-2.1.214.jar' : 'h2-1.4.200.jar', '', C.blue, 'jarr', entry
      ? t('The entry of the project goes before the list, and it rules.', 'La entrada del proyecto va antes que la lista, y manda.')
      : t('The version of the list: the property changed nothing.', 'La versión de la lista: la propiedad no cambió nada.'));
    k.toggle('way', 'With the BOM, change it with', 'Con el BOM, cambiala con', [['property', 'a property', 'una propiedad'], ['entry', 'an entry before it', 'una entrada antes']], way);
    return s;
  },

  experiment: B('In the third scene, change the way in which the second project asks for its version. Which H2 arrives now, and what had to be written first?', 'En la tercera escena, cambiá la manera en que el segundo proyecto pide su versión. ¿Qué H2 llega ahora, y qué hubo que escribir primero?'),

  lab: [
    {
      title: B('Open the tree of a starter', 'Abrí el árbol de un starter'),
      text: B('In `pom.xml`, look for `spring-boot-starter-json`: it is one line. The launcher of the kit has a word, `deps`, which goes in the place of an experiment and prints the tree of the lab: each library, and below it the ones that it brought.', 'En `pom.xml`, buscá `spring-boot-starter-json`: es una línea. El lanzador del kit tiene una palabra, `deps`, que va en el lugar de un experimento e imprime el árbol del laboratorio: cada biblioteca, y debajo las que trajo.'),
      open: ['pom.xml'],
      predict: B('The name of the starter says JSON. Does it bring only libraries for JSON, or others too?', 'El nombre del starter dice JSON. ¿Trae solo bibliotecas de JSON, o también otras?'),
      scene: 0,
      tool: 'deps',
      see: [
        T('The first branch belongs to the starter. In these lines of it, the first two libraries below the starter are not for JSON; the others are Jackson. The number is the version, and the last word says that your code can use it.', 'La primera rama es la del starter. En estas líneas, las dos primeras bibliotecas debajo del starter no son de JSON; las demás son Jackson. El número es la versión, y la última palabra dice que tu código la puede usar.', '+- org.springframework.boot:spring-boot-starter-json:jar:2.5.15:compile', '|  +- org.springframework.boot:spring-boot-starter:jar:2.5.15:compile', '|  +- org.springframework:spring-web:jar:5.3.27:compile', '|  +- com.fasterxml.jackson.core:jackson-databind:jar:2.12.7.1:compile', '|  |  +- com.fasterxml.jackson.core:jackson-annotations:jar:2.12.7:compile', '|  |  \\- com.fasterxml.jackson.core:jackson-core:jar:2.12.7:compile'),
      ],
      why: B('A starter is published with a `pom.xml` that has its list: the libraries that Boot chose to go together. Maven follows it: it brings each library, and then the ones that each library asks for, level by level.', 'Un starter se publica con un `pom.xml` que tiene su lista: las bibliotecas que Boot eligió para que vayan juntas. Maven la sigue: trae cada biblioteca, y después las que pide cada una, nivel por nivel.'),
      limit: B('The tree shows each library only once, although several ask for it. The branches that end in `test` are only for the tests; the last two are there for the experiments of this lab.', 'El árbol muestra cada biblioteca una sola vez, aunque la pidan varias. Las ramas que terminan en `test` son solo para los tests; las dos últimas están por los experimentos de este laboratorio.'),
    },
    {
      title: B('A jar without classes', 'Un jar sin clases'),
      text: B('`MemberCard` uses Jackson, which your `pom.xml` does not name. The experiment writes a member as JSON with it, and then counts the classes that are in the jar of the starter.', '`MemberCard` usa Jackson, que tu `pom.xml` no nombra. El experimento escribe un socio como JSON con ella, y después cuenta las clases que hay en el jar del starter.'),
      open: ['MemberCard.java', 'Libraries.java'],
      predict: B('How many classes are there in the jar of the starter?', '¿Cuántas clases hay en el jar del starter?'),
      scene: 0,
      run: 'oneStarter',
      see: [T('Jackson works, and the starter has not one class.', 'Jackson funciona, y el starter no tiene ni una clase.', '{"id":1,"name":"Ana"}', 'Classes in the jar of the starter: 0')],
      why: B('The starter did its work before: it made Jackson come. The code that runs belongs to Jackson, and comes from its own jars.', 'El starter hizo su trabajo antes: hizo venir a Jackson. El código que corre es el de Jackson, desde sus propios jars.'),
      limit: B('It proves it for this starter. A starter made by others may be put together in another way.', 'Lo prueba para este starter. Uno hecho por otros puede estar armado de otra manera.'),
    },
    {
      title: B('A library without its version', 'Una biblioteca sin su versión'),
      text: B('In the same `pom.xml`, look for `h2`: it has no `<version>`. The experiment looks for H2 in the BOM of Boot, and then on the classpath, which is the set of libraries that Java has at hand.', 'En el mismo `pom.xml`, buscá `h2`: no tiene `<version>`. El experimento busca H2 en el BOM de Boot, y después en el classpath, que es el conjunto de bibliotecas que Java tiene a mano.'),
      open: ['pom.xml'],
      predict: B('Which version arrives: the newest one, or another one?', '¿Qué versión llega: la más nueva, u otra?'),
      scene: 1,
      run: 'noVersion',
      see: [T('The version in the BOM.', 'La del BOM.', 'In the BOM of Boot: h2 1.4.200', 'On the classpath: h2-1.4.200.jar')],
      why: B('The `pom.xml` of the kit, the parent of this one, imports `spring-boot-dependencies` 2.5.15. When a library comes without a version, Maven looks for it in that list.', 'El `pom.xml` del kit, que es el parent de este, importa `spring-boot-dependencies` 2.5.15. Cuando una biblioteca viene sin versión, Maven la busca en esa lista.'),
      limit: B('It proves which version arrived, not that it is the best one for you. It is the one that this release of Boot supports, together with the others of the list.', 'Prueba qué versión llegó, no que sea la mejor para vos. Es la que soporta esta versión de Boot, junto con las demás de la lista.'),
      change: {
        text: B('In `pom.xml`, below `<artifactId>h2</artifactId>`, write `<version>2.1.214</version>` and run it again.', 'En `pom.xml`, debajo de `<artifactId>h2</artifactId>`, escribí `<version>2.1.214</version>` y volvé a correr.'),
        result: B('The BOM still says 1.4.200, but the classpath has `h2-2.1.214.jar`: the version that you write in the dependency wins. It ends with `FAILED`, because the assertion expects the version of the BOM. Take the line out before you go on.', 'El BOM sigue diciendo 1.4.200, pero en el classpath está `h2-2.1.214.jar`: gana la versión que escribís en la dependencia. Termina con `FAILED`, porque la aserción espera la del BOM. Sacá la línea antes de seguir.'),
        covered: 'ownVersion',
      },
    },
    {
      title: B('A library that Boot does not know', 'Una biblioteca que Boot no conoce'),
      text: B('From here on, the experiments read small `pom.xml` files, in the folder `poms` of the tests, with the same library that Maven uses to read yours. This one asks for `court-lights`, an invented library, without a version.', 'De acá en adelante, los experimentos leen archivos `pom.xml` chicos, en la carpeta `poms` de los tests, con la misma biblioteca que usa Maven para leer el tuyo. Este pide `court-lights`, una biblioteca inventada, sin versión.'),
      open: ['unknown-library.xml', 'Poms.java'],
      predict: B('What does Maven do: look for the latest version, or stop?', '¿Qué hace Maven: busca la última versión, o se frena?'),
      scene: 1,
      run: 'notInTheBom',
      see: [T('It stops, and says what is missing and of which library.', 'Se frena, y dice qué falta y de qué biblioteca.', "'dependencies.dependency.version' for club:court-lights:jar is missing.")],
      why: B('A version comes from the dependency or from the list of managed versions. Here it is in neither of the two, and Maven does not choose for you.', 'Una versión sale de la dependencia o de la lista de versiones administradas. Acá no está en ninguna de las dos, y Maven no elige por vos.'),
      limit: B('Maven did not even check whether the library exists: it stopped while reading the file. In this lab, `maven-model-builder` is in the same case, and that is why it has its `<version>`.', 'Maven ni llegó a buscar si la biblioteca existe: se frenó al leer el archivo. En este laboratorio, `maven-model-builder` está en el mismo caso, y por eso lleva su `<version>`.'),
    },
    {
      title: B('Change a version, with the parent', 'Cambiá una versión, con el parent'),
      text: B('`with-parent.xml` inherits from `spring-boot-starter-parent`. Look for its Maven property `h2.version`, and check that the dependency has no version.', '`with-parent.xml` hereda de `spring-boot-starter-parent`. Buscá su propiedad de Maven `h2.version`, y fijate que la dependencia no tiene versión.'),
      open: ['with-parent.xml'],
      predict: B('Boot says 1.4.200 and the property says 2.1.214. Which one stays?', 'Boot dice 1.4.200 y la propiedad dice 2.1.214. ¿Cuál queda?'),
      scene: 2,
      run: 'propertyWithParent',
      see: [T('The value of the property.', 'La de la propiedad.', 'h2.version: 2.1.214', 'The version of h2: 2.1.214')],
      why: B('The parent has the list written with names, such as `h2.version`, and their values in properties. Your project inherits both things, and a property of yours replaces the same one in the parent.', 'El parent tiene la lista escrita con nombres, como `h2.version`, y sus valores en propiedades. Tu proyecto hereda las dos cosas, y una propiedad tuya reemplaza a la del parent.'),
      limit: B('The name has to be exactly the one that Boot uses; its documentation has the list of names. With another name, it is one more property that nobody reads.', 'El nombre tiene que ser exactamente el que usa Boot; su documentación tiene la lista de nombres. Con otro nombre, es una propiedad más que no lee nadie.'),
    },
    {
      title: B('The same change, with the BOM', 'El mismo cambio, con el BOM'),
      text: B('`with-bom.xml` writes the same Maven property, but it has no parent: it imports `spring-boot-dependencies` with `<scope>import</scope>`, as the kit does.', '`with-bom.xml` escribe la misma propiedad de Maven, pero no tiene parent: importa `spring-boot-dependencies` con `<scope>import</scope>`, como hace el kit.'),
      open: ['with-bom.xml', 'with-bom-and-entry.xml'],
      predict: B('The property is the same. Is the version of H2 the same too?', 'La propiedad es la misma. ¿La versión de H2 también?'),
      scene: 2,
      run: 'propertyWithBom',
      see: [T('The property is there, and it changed nothing.', 'La propiedad está, y no cambió nada.', 'h2.version: 2.1.214', 'The version of h2: 1.4.200')],
      why: B('Importing is not inheriting. Maven works out the BOM apart, with the properties of the BOM, and copies into your project the list with its numbers already in place.', 'Importar no es heredar. Maven resuelve el BOM aparte, con las propiedades del BOM, y copia en tu proyecto la lista con los números ya puestos.'),
      limit: B('There was no error and no warning. If you change a version in this way, check which one arrived.', 'No hubo error ni aviso. Si cambiás una versión de esta manera, fijate cuál llegó.'),
      change: {
        text: B('Copy the H2 entry from `with-bom-and-entry.xml`, paste it into `with-bom.xml` before the entry of `spring-boot-dependencies`, and run it again.', 'Copiá la entrada de H2 de `with-bom-and-entry.xml`, pegala en `with-bom.xml` antes de la de `spring-boot-dependencies`, y volvé a correr.'),
        result: B('Now it says `The version of h2: 2.1.214`, and ends with `FAILED` because the assertion expects 1.4.200. An entry of your own is the way to change a version when you import the BOM. Take it out before you go on.', 'Ahora dice `The version of h2: 2.1.214`, y termina con `FAILED` porque la aserción espera 1.4.200. Una entrada tuya es la manera de cambiar una versión cuando importás el BOM. Sacala antes de seguir.'),
        covered: 'entryBeforeBom',
      },
    },
    {
      title: B('What else the parent brings', 'Lo que el parent trae además'),
      text: B('The two files also name `spring-boot-maven-plugin`, in the same way. A plugin is a piece that Maven runs when it builds the project; the task `repackage` of this one makes the executable jar, with your classes and its libraries inside.', 'Los dos archivos nombran además `spring-boot-maven-plugin`, de la misma manera. Un plugin es una pieza que Maven corre cuando construye el proyecto; la tarea `repackage` de este arma el jar ejecutable, con tus clases y sus bibliotecas adentro.'),
      open: ['with-parent.xml', 'with-bom.xml'],
      predict: B('In which of the two is `repackage` ready to run?', '¿En cuál de los dos está `repackage` lista para correr?'),
      scene: 2,
      run: 'whatTheParentAdds',
      see: [T('Only in the one that inherits. The level of Java, too.', 'Solo en el que hereda. El nivel de Java, también.', 'With the parent: java.version=1.8, repackage ready? true', 'With the BOM: java.version=null, repackage ready? false')],
      why: B('From a parent you inherit everything: versions, properties and plugins with their settings. From a BOM only the list of versions is copied, and what is missing you write yourself.', 'De un parent se hereda todo: versiones, propiedades y plugins con sus ajustes. De un BOM se copia solo la lista de versiones, y lo que falta lo escribís vos.'),
      limit: B('A project has only one parent. If yours already has one, as in many companies, the BOM is the way out. The kit does that, and its `pom.xml` writes by hand the version of each plugin, `repackage` and Java 17.', 'Un proyecto tiene un solo parent. Si el tuyo ya tiene uno, como en muchas empresas, la salida es el BOM. El kit hace eso, y su `pom.xml` escribe a mano la versión de cada plugin, `repackage` y Java 17.'),
    },
  ],

  takeaway: B(
    'A starter says which libraries come, and the BOM of Boot, `spring-boot-dependencies`, says which version of each one. If you inherit from `spring-boot-starter-parent`, a property changes a version, and you also get the settings of the plugins. If you import the BOM, you change it with an entry of your own, before it.',
    'Un starter dice qué bibliotecas vienen, y el BOM de Boot, `spring-boot-dependencies`, dice qué versión de cada una. Si heredás de `spring-boot-starter-parent`, una propiedad cambia una versión, y tenés además los ajustes de los plugins. Si importás el BOM, la cambiás con una entrada tuya, antes que él.',
  ),

  source: ['Spring Boot 2.5 Maven Plugin · Using the Plugin', 'https://docs.spring.io/spring-boot/docs/2.5.x/maven-plugin/reference/htmlsingle/#using'],

  changed: {
    since: '3.0',
    text: B('Spring Boot 3.0 requires Java 17 or later, and the current parent sets the level of Java to 17. The parent in this lab sets it to 1.8.', 'Spring Boot 3.0 pide Java 17 o posterior, y el parent actual pone 17 como nivel de Java, donde el de este laboratorio pone 1.8.'),
    source: ['Spring Boot 3.0 Migration Guide', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide'],
  },

  terms: [
    {
      id: 'starter',
      short: B('A library without code: a list of others that go together. You write one line, and all of them come.', 'Una biblioteca sin código: una lista de otras que van juntas. Escribís una línea, y vienen todas.'),
      more: B('The starters of Boot are called `spring-boot-starter-` plus a subject, such as `json` or `test`. A starter made by others usually puts its own name first.', 'Los de Boot se llaman `spring-boot-starter-` y un tema, como `json` o `test`. Un starter hecho por otros suele poner primero su propio nombre.'),
      match: { en: ['starter', 'starters'], es: ['starter', 'starters'] },
      see: ['bom', 'spring-boot'],
      scene: 0,
    },
    {
      id: 'bom',
      short: B('A `pom.xml` that only has a list of libraries with their versions. The BOM of Boot is `spring-boot-dependencies`.', 'Un `pom.xml` que solo tiene una lista de bibliotecas con sus versiones. El de Boot es `spring-boot-dependencies`.'),
      more: B('It stands for bill of materials. It adds no library to your project: it says which version comes when you ask for one, or when another one brings it.', 'Son las iniciales de bill of materials, lista de materiales. No agrega ninguna biblioteca a tu proyecto: dice qué versión viene cuando pedís una, o cuando la trae otra.'),
      match: { en: ['BOM'], es: ['BOM'] },
      see: ['starter'],
      scene: 1,
    },
    {
      id: 'maven-property',
      term: B('Maven property', 'Propiedad de Maven'),
      short: B('A name with its value, written in the section `properties` of a `pom.xml`. The rest of the file uses it as `${name}`.', 'Un nombre con su valor, escrito en la sección `properties` de un `pom.xml`. El resto del archivo lo usa como `${nombre}`.'),
      more: B('Maven reads it when it builds the project. It is not like the ones in `application.properties`, which Spring reads when the application starts.', 'Maven la lee cuando construye el proyecto. No es una de las de `application.properties`, que Spring lee cuando arranca la aplicación.'),
      match: { en: ['Maven property', 'Maven properties'], es: ['propiedad de Maven', 'propiedades de Maven'] },
      // Here these two words are the ones of Maven, not the ones of Spring that the glossary explains.
      skip: { en: ['Its property fills it', 'nobody reads the property', 'the property says 2.1.214', 'The value of the property', 'their values in properties', 'a property of yours', 'one more property that nobody reads', 'The property is the same', 'The property is there, and it changed', 'with the properties of the BOM', 'versions, properties and plugins', 'a property changes a version', 'a property of the project', 'apart, with its own properties', 'a property that nobody reads', 'in the dependency wins', 'comes from the dependency', 'the dependency has no version', 'in the dependency or in a list'], es: ['Su propiedad lo completa', 'la propiedad no la lee nadie', 'la propiedad dice 2.1.214', 'La de la propiedad', 'sus valores en propiedades', 'una propiedad tuya', 'una propiedad más que no lee nadie', 'La propiedad es la misma', 'La propiedad está, y no cambió', 'con las propiedades del BOM', 'versiones, propiedades y plugins', 'una propiedad cambia una versión', 'una propiedad del proyecto', 'una propiedad que nadie lee', 'escribís en la dependencia', 'sale de la dependencia', 'la dependencia no tiene versión', 'en la dependencia o en una lista'] },
      see: ['bom', 'property'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('Your `pom.xml` asks for `spring-boot-starter-json`, without a version, and Jackson 2.12 arrives. What did the starter do, and what did the BOM do?', 'Tu `pom.xml` pide `spring-boot-starter-json`, sin versión, y llega Jackson 2.12. ¿Qué hizo el starter, y qué hizo el BOM?'),
      [
        B('The starter has Jackson inside its jar; the BOM says where it is downloaded from', 'El starter tiene Jackson adentro de su jar; el BOM dice de dónde se baja'),
        B('The starter asked for Jackson; the BOM said which version of it had to come', 'El starter pidió Jackson; el BOM dijo qué versión tenía que venir'),
        B('The BOM added Jackson to the project; the starter configured it for Boot', 'El BOM agregó Jackson al proyecto; el starter lo configuró para Boot'),
      ],
      1,
      B('They are two lists. The list of the starter says what goes together, and brings it. The list of the BOM says the version of each library, and brings nothing.', 'Son dos listas. La del starter dice qué va junto, y lo trae. La del BOM dice la versión de cada biblioteca, y no trae nada.'),
      [
        B('In the experiment `oneStarter`, that jar had 0 classes. Jackson came in its own jars.', 'En el experimento `oneStarter`, ese jar tenía 0 clases. Jackson vino en sus propios jars.'),
        null,
        B('The BOM has many libraries that are not in your project: being on that list brings nothing. And a starter has no code to configure with.', 'El BOM tiene muchas bibliotecas que no están en tu proyecto: estar en esa lista no trae nada. Y un starter no tiene código con que configurar.'),
      ],
      tip(
        2,
        at('For the barbecue, somebody leaves a note in the kitchen of the club: charcoal, bread, meat.', 'Para el asado, alguien deja una nota en la cocina del club: carbón, pan, carne.', { note: P.L(40, 50, 210, 110), nname: P.X(145, 40, ['the note', 'la nota'], 'dim'), a: P.R(60, 62, ['charcoal', 'carbón'], 'gold', 170), b: P.R(60, 94, ['bread', 'pan'], 'gold', 170), c: P.R(60, 126, ['meat', 'carne'], 'gold', 170) }),
        at('On the wall there is a table with everything that the club buys, and of what size: charcoal, 5 kg; ice, 2 kg; bread, 1 kg...', 'En la pared hay una tabla con todo lo que compra el club, y de qué tamaño: carbón, 5 kg; hielo, 2 kg; pan, 1 kg...', { wall: P.L(340, 50, 260, 110), wname: P.X(470, 40, ['the table', 'la tabla'], 'dim'), w1: P.R(360, 62, ['charcoal: 5 kg', 'carbón: 5 kg'], 'bad', 220), w2: P.R(360, 94, ['ice: 2 kg', 'hielo: 2 kg'], 'bad', 220), w3: P.R(360, 126, ['bread: 1 kg', 'pan: 1 kg'], 'bad', 220), ...P.Q(['Does anybody buy ice today?', '¿Hoy alguien compra hielo?'], 'hot', 200) }),
        at('No: the note says what to bring, and the table only says of what size. The note is the starter, and the table is the BOM.', 'No: la nota dice qué traer, y la tabla solo dice de qué tamaño. La nota es el starter, y la tabla es el BOM.', { nname: P.X(145, 40, 'starter', 'ok'), wname: P.X(470, 40, 'BOM', 'ok'), w2: P.R(360, 94, ['ice: 2 kg', 'hielo: 2 kg'], 'dim', 220), ...P.Q(['one says what; the other, which version', 'una dice qué; la otra, qué versión'], 'ok', 200) }),
      ),
    ),
    Q(
      B('A project imports `spring-boot-dependencies` 2.5.15, which has H2 1.4.200, and writes the Maven property `h2.version` with 2.1.214. Nothing else. Which H2 arrives?', 'Un proyecto importa `spring-boot-dependencies` 2.5.15, que tiene H2 1.4.200, y escribe la propiedad de Maven `h2.version` con 2.1.214. Nada más. ¿Qué H2 llega?'),
      [
        B('The 1.4.200, because the imported list already has its numbers in place', 'El 1.4.200, porque la lista importada ya trae los números puestos'),
        B('The 2.1.214, because a property of the project wins over those of Boot', 'El 2.1.214, porque una propiedad del proyecto les gana a las de Boot'),
        B('None, because with two versions for one library Maven stops the build', 'Ninguno, porque con dos versiones para una biblioteca Maven se frena'),
      ],
      0,
      B('Maven works out an imported BOM apart, with its own properties. For the change to work, the project needs an entry for H2 before the BOM, or the parent of Boot instead of the import.', 'Maven resuelve aparte un BOM importado, con las propiedades del BOM. Para que el cambio funcione, el proyecto necesita una entrada de H2 antes del BOM, o el parent de Boot en lugar de importar.'),
      [
        null,
        B('That happens when the project inherits from `spring-boot-starter-parent`. This one does not inherit: it imports.', 'Eso pasa cuando el proyecto hereda de `spring-boot-starter-parent`. Este no hereda: importa.'),
        B('The experiment `propertyWithBom` was in this same case, and there was no error: a property that nobody reads does not bother.', 'El experimento `propertyWithBom` estaba en este mismo caso, y no hubo error: una propiedad que nadie lee no molesta.'),
      ],
      tip(
        2,
        at('The treasury has a spreadsheet: the fee is written in one cell, and another cell computes the total for three members.', 'La tesorería tiene una planilla: se escribe la cuota en una celda, y otra celda calcula el total de tres socios.', { sheet: P.L(40, 50, 230, 110), sname: P.X(155, 40, ['the spreadsheet', 'la planilla'], 'dim'), fee: P.R(60, 70, ['fee: 100', 'cuota: 100'], 'gold', 190), total: P.R(60, 114, 'total: 300', 'bad', 190) }),
        at('You get a printed copy. With a pen, you write on the margin: fee, 200.', 'A vos te dan una copia impresa. Con una lapicera, escribís en el margen: cuota, 200.', { copy: P.L(370, 50, 230, 110, 'hot'), cname: P.X(485, 40, ['the printed copy', 'la copia impresa'], 'dim'), pen: P.R(390, 70, ['fee: 200', 'cuota: 200'], 'gold', 190), paper: P.R(390, 114, 'total: 300', '', 190), ...P.Q(['What does the total of your sheet say now?', '¿Qué dice ahora el total de tu hoja?'], 'hot', 200) }),
        at('It still says 300: on paper there is no sum left to do. The spreadsheet is the parent, and the printed copy is the imported BOM.', 'Sigue diciendo 300: en el papel ya no queda ninguna cuenta por hacer. La planilla es el parent, y la copia impresa es el BOM importado.', { sname: P.X(155, 40, 'parent', 'ok'), cname: P.X(485, 40, ['imported BOM', 'BOM importado'], 'ok'), paper: P.R(390, 114, 'total: 300', 'ok', 190), ...P.Q(['the sum was done before', 'la cuenta se hizo antes'], 'ok', 200) }),
      ),
    ),
    Q(
      B('You add to your project a library that is not in the BOM of Boot, and you do not write its version. What happens when it is built?', 'Agregás a tu proyecto una biblioteca que no está en el BOM de Boot, y no escribís su versión. ¿Qué pasa al construirlo?'),
      [
        B('Maven stops and says that the version is missing', 'Maven se frena y dice que falta la versión'),
        B('Maven downloads the latest version that is published', 'Maven baja la última versión que esté publicada'),
        B('Maven gives it the same number as Boot, 2.5.15', 'Maven le pone el mismo número que a Boot, 2.5.15'),
      ],
      0,
      B('A version has to be written somewhere: in the dependency or in a list of managed versions. The BOM of Boot covers the libraries that Boot knows; for the others you say it.', 'Una versión tiene que estar escrita en algún lado: en la dependencia o en una lista de versiones administradas. El BOM de Boot cubre las bibliotecas que Boot conoce; las otras las decís vos.'),
      [
        null,
        B('Then the same project could change from one day to the next, without anybody touching it. In `notInTheBom` it did not look for any.', 'Entonces el mismo proyecto podría cambiar de un día para el otro, sin que nadie lo tocara. En `notInTheBom` no buscó ninguna.'),
        B('Only the libraries of Boot have that number. H2, which is in the list, came with 1.4.200.', 'Ese número es solo de las bibliotecas de Boot. H2, que está en la lista, vino con la 1.4.200.'),
      ],
      tip(
        2,
        at('Whoever packs the bag of the team has a sheet with the sizes: ball, 5; net, 3 m. If you ask for a ball, they already know which one.', 'Quien arma el bolso del equipo tiene una hoja con las medidas: pelota, 5; red, 3 m. Si pedís una pelota, ya sabe cuál.', { sheet: P.L(40, 50, 220, 100), sname: P.X(150, 40, ['the sheet', 'la hoja'], 'dim'), s1: P.R(60, 64, ['ball: 5', 'pelota: 5'], 'gold', 180), s2: P.R(60, 106, ['net: 3 m', 'red: 3 m'], 'gold', 180) }),
        at('Today the order has two things: a ball, and a light bulb for the changing room.', 'Hoy el pedido tiene dos cosas: una pelota, y una bombita para el vestuario.', { order: P.L(380, 50, 220, 100), oname: P.X(490, 40, ['the order', 'el pedido'], 'dim'), o1: P.R(400, 64, ['ball', 'pelota'], 'ok', 180), o2: P.R(400, 106, ['light bulb', 'bombita'], 'bad', 180), ...P.Q(['And which bulb do they put in the bag?', '¿Y qué bombita pone en el bolso?'], 'hot', 195) }),
        at('None: they come back and ask you. The sheet is the BOM, and the bulb is the library that Boot does not know.', 'Ninguna: vuelve y te pregunta. La hoja es el BOM, y la bombita es la biblioteca que Boot no conoce.', { sname: P.X(150, 40, 'BOM', 'ok'), o2: P.R(400, 106, ['which one?', '¿cuál?'], 'hot', 180), ...P.Q(['what is not on the sheet, you say', 'lo que no está en la hoja, lo decís vos'], 'ok', 195) }),
      ),
    ),
  ],
}));

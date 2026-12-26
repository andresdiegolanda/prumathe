/* 35 Auto-configuration: common configuration classes, with conditions. Boot reads their names from a
   list and evaluates each one at startup: a class in the libraries, a property, a bean that is there or
   that is missing. The lab reads the conditions report and writes an auto-configuration of its own. */
SPRING_LESSON('auto-configuration', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Boot does not guess. It has a list of configurations, and each one says when it applies.', 'Boot no adivina. Tiene una lista de configuraciones, y cada una dice cuándo se aplica.'),

  scenes: [
    F(
      B('A list, and a question for each name', 'Una lista, y una pregunta para cada nombre'),
      [
        M('Boot brings a file with a list: the names of 131 configuration classes. `@EnableAutoConfiguration`, which comes inside `@SpringBootApplication`, makes it read that list at startup.', 'Boot trae un archivo con una lista: los nombres de 131 clases de configuración. `@EnableAutoConfiguration`, que viene adentro de `@SpringBootApplication`, hace que lea esa lista al arrancar.', { go: [B('read it', 'leela'), 'app:1', 'list', 'blue'], mark: ['app:1', 'list'], at: 'list' }),
        M('They are candidates, and nothing more. Each one is a common configuration class, like yours. Almost all of them have something added: a condition that says what they need to apply.', 'Son candidatas, y nada más. Cada una es una clase de configuración común, como las tuyas. Casi todas llevan un agregado: una condición que dice qué necesitan para aplicarse.', { go: [B('names', 'nombres'), 'list', 'aop', 'blue'], mark: ['aop:1', 'servlet:1', 'ds:1', 'jdbc:1'], at: 'servlet' }),
        M('The first one looks at a property. Nobody wrote `spring.aop.auto=false`, so yes. The second one looks for a class, `DispatcherServlet`: this club has no web libraries, so no.', 'La primera mira una propiedad. Nadie escribió `spring.aop.auto=false`, así que sí. La segunda busca una clase, `DispatcherServlet`: este club no tiene bibliotecas web, así que no.', { add: [['chip', 682, 93, B('yes', 'sí'), 'mint'], ['chip', 682, 150, 'no', 'fail']], mark: ['aop:1', 'servlet:1'], at: 'aop' }),
        M('There is `spring-jdbc`, but no database. `EmbeddedDatabaseConfiguration`, a class inside `DataSourceAutoConfiguration`, does not apply: no `DataSource`. The last one asks for that bean: no again.', 'Está `spring-jdbc`, pero ninguna base. `EmbeddedDatabaseConfiguration`, una clase de adentro de `DataSourceAutoConfiguration`, no se aplica: no hay `DataSource`. La última pide ese bean: otra vez no.', { go: [B('a database?', '¿una base?'), 'ds:1', 'pom', 'blue'], add: [['chip', 682, 207, 'no', 'fail'], ['chip', 682, 264, 'no', 'fail']], mark: ['slot-ds', 'slot-jdbc'], at: 'jdbc' }),
      ],
      B('A condition that is not met is not an error: the application starts, and says nothing about it. You find out when something asks for the bean that is missing.', 'Una condición que no se cumple no es un error: la aplicación arranca, y no dice nada. Te enterás cuando algo pide el bean que falta.'),
    ),
    F(
      B('One dependency, and the answers change', 'Una dependencia, y cambian las respuestas'),
      [
        M('The club adds one dependency to its `pom.xml`: H2, an embedded database. No class changes, and the list of Boot is the same.', 'El club agrega una dependencia a su `pom.xml`: H2, una base embebida. No toca ninguna clase, y la lista de Boot es la misma.', { mark: ['pom:3'], at: [366, 258] }),
        M('At the next startup the question is the same, but the answer changes: now there is an embedded database. Boot declares a `DataSource` for it.', 'En el próximo arranque la pregunta es la misma, y la respuesta es otra: ahora hay una base embebida. Boot declara un `DataSource` para ella.', { go: ['DataSource', 'ds:1', 'slot-ds', 'blue'], add: [['chip', 682, 93, B('yes', 'sí'), 'mint'], ['bean', 'source', 51, 366, 210, 'dataSource', 'DataSource']], mark: ['pom:3', 'ds:1'], at: [366, 258] }),
        M('These two ask for a `DataSource`, and Boot evaluates them after the one that declares it. Now it is there: the `JdbcTemplate` and the transaction manager go in.', 'Estas dos piden un `DataSource`, y Boot las evalúa después de la que lo declara. Ahora está: entran el `JdbcTemplate` y el transaction manager.', { go: ['DataSource', 'source', 'jdbc:1', 'green'], add: [['chip', 682, 150, B('yes', 'sí'), 'mint'], ['chip', 682, 207, B('yes', 'sí'), 'mint'], ['bean', 'template', 275, 366, 210, 'jdbcTemplate', 'JdbcTemplate'], ['bean', 'manager', 499, 366, 210, 'transactionManager', 'TransactionManager']], mark: ['jdbc:1', 'dstm:1'], at: [366, 258] }),
        M('And the last one asks for a transaction manager. It is there too, and with that `@Transactional` works. You wrote one dependency, and no `@Bean` method.', 'Y la última pide un transaction manager. También está, y con eso `@Transactional` funciona. Vos escribiste una dependencia, y ningún método `@Bean`.', { go: ['TransactionManager', 'manager', 'tx:1', 'green'], add: [['chip', 682, 264, B('yes', 'sí'), 'mint']], mark: ['tx:1'], at: [366, 258] }),
      ],
      B('A condition looks at what is there, not at what you wanted. If H2 arrives inside another dependency, the question gets the same answer.', 'Una condición mira lo que hay, no lo que querías. Si H2 llega adentro de otra dependencia, la pregunta recibe la misma respuesta.'),
    ),
    F(
      B('One of your own', 'Una propia'),
      [
        M('Several clubs share a library that prints receipts. It brings a list too, with one name, and Boot joins it to its own: 131 and one more.', 'Varios clubes comparten una biblioteca que imprime recibos. También trae una lista, con un solo nombre, y Boot la junta con la suya: 131 y una más.', { go: [B('one more', 'una más'), 'factories:2', 'auto:2', 'orange'], mark: ['factories:2'], at: 'factories' }),
        M('Its first condition is a property, to switch it off: `club.receipts.enabled=false`. Nobody wrote it, and here a property that is missing counts as a yes.', 'Su primera condición es una propiedad, para apagarla: `club.receipts.enabled=false`. Nadie la escribió, y acá una propiedad que falta cuenta como un sí.', { mark: ['auto:1'], at: 'auto' }),
        M('Boot leaves the auto-configurations for the end: first it registers everything that the club declared. Is there a `ReceiptPrinter` there? No.', 'Boot deja las auto-configuraciones para el final: primero registra todo lo que declaró el club. ¿Hay ahí un `ReceiptPrinter`? No.', { go: [B('is there one?', '¿hay uno?'), 'auto:4', 'slot-own', 'blue'], mark: ['auto:4', 'slot-own'], at: 'slot-own' }),
        M('That is what `@ConditionalOnMissingBean` asks for: no bean of that type yet. The method counts, and the bean goes in. The club only added the library.', 'Eso es lo que pide `@ConditionalOnMissingBean`: que falte. El método vale, y el bean entra. El club solo agregó la biblioteca.', { go: ['receiptPrinter', 'auto:5', 'slot-lib', 'orange'], add: [['bean', 'printer', 410, 282, 290, 'receiptPrinter', 'ReceiptPrinter']], at: 'printer' }),
      ],
      B('It works because Boot evaluates it at the end. In a common configuration class of yours, `@ConditionalOnMissingBean` answers with what was registered up to that moment, and that depends on the order.', 'Funciona porque Boot la evalúa al final. En una clase de configuración común, tuya, `@ConditionalOnMissingBean` contesta con lo que se registró hasta ese momento, y eso depende del orden.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('Almost every candidate asks first.', 'Casi todas las candidatas preguntan antes.'),
      t('The same questions, with one more library.', 'Las mismas preguntas, con una biblioteca más.'),
      t('The library offers; your bean goes first.', 'La biblioteca ofrece; tu bean va primero.'),
    ];
    let s = k.heading(t('AUTO-CONFIGURATION', 'AUTO-CONFIGURACIÓN'), claims[step]) + k.moment('start');

    // One entry of the conditions report: the class, by its short name, and the condition that this lesson
    // looks at. Three of them live inside an auto-configuration, and their info says inside which one.
    const row = (i, id, title, condition, info) => k.code(id, 361, 92 + i * 57, 364, title, [condition], { color: C.blue, info });
    const embedded = '@Conditional(EmbeddedDatabaseCondition.class)';
    const about = {
      ds: t('It lives inside DataSourceAutoConfiguration, which applies with or without a database. Its condition: an embedded database among the libraries, no connection pool, and no address of another database.', 'Vive adentro de DataSourceAutoConfiguration, que se aplica con base o sin ella. Su condición: una base embebida entre las bibliotecas, ningún pool de conexiones, y ninguna dirección de otra base.'),
      jdbc: t('A single candidate: there has to be a DataSource in the container, and only one, or one preferred with @Primary.', 'Un solo candidato: tiene que haber un DataSource en el contenedor, y uno solo, o uno preferido con @Primary.'),
    };

    if (step === 0) {
      s += k.code('app', 35, 96, 270, 'ClubApplication.java', ['@SpringBootApplication'], {
        info: t('The class of the club. Its annotation brings @EnableAutoConfiguration inside.', 'La clase del club. Su anotación trae adentro @EnableAutoConfiguration.'),
      });
      s += k.code('pom', 35, 155, 270, 'pom.xml', ['spring-jdbc'], {
        info: t('The dependency that matters here, shortened to its name.', 'La dependencia que importa acá, abreviada a su nombre.'),
      });
      s += k.code('list', 35, 214, 270, 'META-INF/spring.factories', ['AopAutoConfiguration', 'DispatcherServletAutoConfiguration', 'DataSourceAutoConfiguration', 'JdbcTemplateAutoConfiguration', t('// and 127 more', '// y 127 más')], {
        color: C.blue,
        info: t('The list, shortened: it comes inside the jar of Boot, with the full name of each class.', 'La lista, abreviada: viene adentro del jar de Boot, con el nombre completo de cada clase.'),
      });
      s += row(0, 'aop', 'AopAutoConfiguration', '@ConditionalOnProperty("spring.aop.auto")', t('It looks at a property. If it is not written, it counts as true.', 'Mira una propiedad. Si no está escrita, cuenta como true.'));
      s += row(1, 'servlet', 'DispatcherServletAutoConfiguration', '@ConditionalOnClass(DispatcherServlet.class)', t('It looks for a class among the libraries of the application.', 'Busca una clase entre las bibliotecas de la aplicación.'));
      s += row(2, 'ds', 'EmbeddedDatabaseConfiguration', embedded, about.ds);
      s += row(3, 'jdbc', 'JdbcTemplateAutoConfiguration', '@ConditionalOnSingleCandidate(DataSource.class)', about.jdbc);
      s += k.container('container', 361, 346, 364, 92);
      s += k.bean('slot-ds', 375, 368, 162, 'dataSource', '', { state: 'ghost', info: t('The place of a DataSource. Nobody declares it.', 'El lugar de un DataSource. No lo declara nadie.') });
      s += k.bean('slot-jdbc', 549, 368, 162, 'jdbcTemplate', '', { state: 'ghost', info: t('The place of a JdbcTemplate. Without a DataSource, it stays empty.', 'El lugar de un JdbcTemplate. Sin un DataSource, queda vacío.') });
      return s;
    }

    if (step === 1) {
      const db = k.value('db', 'h2'), h2 = db === 'h2';
      s += k.code('pom', 35, 96, 270, 'pom.xml', ['spring-boot-starter', 'spring-jdbc', 'h2'], {
        off: h2 ? [] : [3],
        info: t('The dependencies, shortened to their names. The third one is the embedded database.', 'Las dependencias, abreviadas a su nombre. La tercera es la base embebida.'),
      });
      s += row(0, 'ds', 'EmbeddedDatabaseConfiguration', embedded, about.ds);
      s += row(1, 'jdbc', 'JdbcTemplateAutoConfiguration', '@ConditionalOnSingleCandidate(DataSource.class)', about.jdbc);
      s += row(2, 'dstm', 'JdbcTransactionManagerConfiguration', '@ConditionalOnSingleCandidate(DataSource.class)', t('It lives inside DataSourceTransactionManagerAutoConfiguration, and declares the transaction manager of JDBC if there is a single DataSource, or a preferred one.', 'Vive adentro de DataSourceTransactionManagerAutoConfiguration, y declara el transaction manager de JDBC si hay un solo DataSource, o uno preferido.'));
      s += row(3, 'tx', 'EnableTransactionManagementConfiguration', '@ConditionalOnBean(TransactionManager.class)', t('It lives inside TransactionAutoConfiguration, and turns on @Transactional.', 'Vive adentro de TransactionAutoConfiguration, y habilita @Transactional.'));
      s += k.container('container', 35, 346, 690, 92);
      const empty = t('Its place: it is declared only if the condition is met.', 'Su lugar: se declara solo si se cumple la condición.');
      s += k.bean('slot-ds', 51, 366, 210, 'dataSource', '', { state: 'ghost', info: empty });
      s += k.bean('slot-jdbc', 275, 366, 210, 'jdbcTemplate', '', { state: 'ghost', info: empty });
      s += k.bean('slot-tx', 499, 366, 210, 'transactionManager', '', { state: 'ghost', info: empty });
      if (!h2)
        k.story([
          M('Without H2, and with no connection pool among the libraries, the first question gets a no: nobody declares the `DataSource`.', 'Sin H2, y sin un pool de conexiones entre las bibliotecas, la primera pregunta recibe un no: nadie declara el `DataSource`.', { go: [B('a database?', '¿una base?'), 'ds:1', 'pom', 'blue'], add: [['chip', 682, 93, 'no', 'fail']], mark: ['pom:3', 'ds:1'], at: [366, 258] }),
          M('The other three ask for a bean that would come after that one. They stay out one behind the other, and the application starts all the same.', 'Las otras tres piden un bean que vendría después de ese. Quedan afuera una detrás de la otra, y la aplicación arranca igual.', { add: [['chip', 682, 150, 'no', 'fail'], ['chip', 682, 207, 'no', 'fail'], ['chip', 682, 264, 'no', 'fail']], mark: ['slot-ds', 'slot-jdbc', 'slot-tx'], at: [366, 258] }),
        ]);
      k.toggle('db', 'H2 in the pom.xml', 'H2 en el pom.xml', [['h2', 'it is there', 'está'], ['none', 'it is not', 'no está']], db);
      return s;
    }

    const who = k.value('own', 'none'), own = who === 'own';
    s += k.code('factories', 35, 96, 310, 'META-INF/spring.factories', ['...EnableAutoConfiguration=\\', '...ReceiptAutoConfiguration'], {
      info: t('The list of the library, shortened: the key is the full name of the annotation, and the value is the full name of the class.', 'La lista de la biblioteca, abreviada: la clave es el nombre completo de la anotación, y el valor, el de la clase.'),
    });
    s += k.code('auto', 35, 176, 310, 'ReceiptAutoConfiguration.java', ['@ConditionalOnProperty(...)', 'class ReceiptAutoConfiguration {', '  @Bean', '  @ConditionalOnMissingBean', '  ReceiptPrinter receiptPrinter()', '}'], {
      info: t('A configuration class with two conditions: one for the whole class, and one for its method.', 'Una clase de configuración con dos condiciones: una para toda la clase, y una para su método.'),
      lines: { 1: t('club.receipts.enabled. With matchIfMissing = true, not writing it counts as a yes.', 'club.receipts.enabled. Con matchIfMissing = true, no escribirla cuenta como un sí.') },
    });
    s += k.code('app', 35, 326, 310, t('what the club declares', 'lo que declara el club'), own ? ['@Bean', 'ReceiptPrinter clubPrinter()'] : ['@SpringBootApplication', 'class ClubApplication { ... }'], {
      info: own ? t('The club writes its own printer.', 'El club escribe su propia impresora.') : t('The club declares no printer.', 'El club no declara ninguna impresora.'),
    });
    s += k.container('container', 385, 108, 340, 286);
    s += k.txt(410, 154, t('First, the beans of the club', 'Primero, los beans del club'), 13, C.orange, 'start', 'font-weight="650"');
    s += k.bean('slot-own', 410, 166, 290, own ? 'clubPrinter' : t('no ReceiptPrinter', 'ningún ReceiptPrinter'), '', { state: 'ghost', info: t('The place of a printer declared by the club.', 'El lugar de una impresora declarada por el club.') });
    s += k.txt(410, 270, t('Then, the auto-configurations', 'Después, las auto-configuraciones'), 13, C.blue, 'start', 'font-weight="650"');
    s += k.bean('slot-lib', 410, 282, 290, 'receiptPrinter', '', { state: 'ghost', info: t('The place of the printer of the library.', 'El lugar de la impresora de la biblioteca.') });
    if (own)
      k.story([
        M('Now the club declares its own printer. What the club declares is registered first, so it is already there when Boot gets to the library.', 'Ahora el club declara su propia impresora. Lo que declara el club se registra primero, así que ya está cuando Boot llega a la biblioteca.', { go: ['clubPrinter', 'app:2', 'slot-own', 'orange'], add: [['bean', 'club', 410, 166, 290, 'clubPrinter', 'ReceiptPrinter']], mark: ['app:2'], at: 'app' }),
        M('The question is the same: is a `ReceiptPrinter` missing? No, there is one. The method of the library does not count, and its bean does not go in.', 'La pregunta es la misma: ¿falta un `ReceiptPrinter`? No, hay uno. El método de la biblioteca no vale, y su bean no entra.', { go: [B('is there one?', '¿hay uno?'), 'auto:4', 'club', 'blue'], add: [['cross', 682, 298, 8]], mark: ['auto:4', 'slot-lib'], at: 'slot-lib' }),
      ]);
    k.toggle('own', 'The club declares a printer', 'El club declara una impresora', [['none', 'no', 'no'], ['own', 'yes, its own', 'sí, la suya']], who);
    return s;
  },

  experiment: B('In the second scene, take H2 out of the `pom.xml`. How many answers change, if you touched only one line?', 'En la segunda escena, sacá H2 del `pom.xml`. ¿Cuántas respuestas cambian, si tocaste una sola línea?'),

  lab: [
    {
      title: B('Where the names come from', 'De dónde salen los nombres'),
      text: B('Open `spring.factories`, the list of the receipts library. The jar of Boot, `spring-boot-autoconfigure`, has a file with the same name. The experiment reads the names of both, and counts how many of those classes ended up in the context of the club.', 'Abrí `spring.factories`, la lista de la biblioteca de recibos. El jar de Boot, `spring-boot-autoconfigure`, tiene un archivo con el mismo nombre. El experimento lee los nombres de los dos, y cuenta cuántas de esas clases terminaron en el contexto del club.'),
      open: ['spring.factories', 'ClubApplication.java', 'AutoConfigurationTest.java'],
      predict: B('Of more than a hundred names, how many will apply in an application this small?', 'De más de cien nombres, ¿cuántos se van a aplicar en una aplicación tan chica?'),
      scene: 0,
      run: 'listOfCandidates',
      see: [T('131 from Boot and one from the library. Only 15 applied.', '131 de Boot y uno de la biblioteca. Se aplicaron solo 15.', 'In the list: 132', 'Of Boot: 131', 'Applied here: 15')],
      why: B('The list is the same for every application that uses this version of Boot. What makes yours different is the answer to each condition.', 'La lista es la misma para toda aplicación que use esta versión de Boot. Lo que hace distinta a la tuya es la respuesta a cada condición.'),
      limit: B('The 15 are whole classes. A class that applies can have methods and classes inside with conditions of their own, and declare only a part.', 'Los 15 son clases enteras. Una clase que se aplica puede tener adentro métodos y clases con sus propias condiciones, y declarar solo una parte.'),
    },
    {
      title: B('Read the conditions report', 'Leer el informe de condiciones'),
      text: B('Boot writes down every answer in a report, and `ConditionEvaluationReport.get` gives it to you from the code. The experiment looks for three entries, and takes the packages out of the names so that they can be read.', 'Boot anota cada respuesta en un informe, y `ConditionEvaluationReport.get` te lo da desde el código. El experimento busca tres entradas, y les saca los paquetes a los nombres para que se puedan leer.'),
      open: ['AutoConfigurationTest.java'],
      predict: B('One of these three asks for a class of the web libraries, which are not in the `pom.xml`. What will its entry say?', 'Una de estas tres pide una clase de las bibliotecas web, que no están en el `pom.xml`. ¿Qué va a decir su entrada?'),
      scene: 0,
      run: 'readReport',
      ide: B('Now the whole report: run `ClubApplication` with the program argument `--debug`.', 'Ahora el informe entero: corré `ClubApplication` con el argumento de programa `--debug`.'),
      see: [
        T('Each entry says whether everything was met and, below, what each condition found.', 'Cada entrada dice si se cumplió todo y, abajo, qué encontró cada condición.', 'DispatcherServletAutoConfiguration: false', "  @ConditionalOnClass did not find required class 'DispatcherServlet'", 'AopAutoConfiguration: true', '  @ConditionalOnProperty (spring.aop.auto=true) matched', 'EnableTransactionManagementConfiguration: true', "  @ConditionalOnBean (types: TransactionManager; SearchStrategy: all) found bean 'transactionManager'", '  @ConditionalOnMissingBean (types: AbstractTransactionManagementConfiguration; SearchStrategy: all) did not find any beans'),
        I('Among the lines of the log there is a long block, `CONDITIONS EVALUATION REPORT`, with two big parts: `Positive matches` and `Negative matches`.', 'Entre las líneas del log hay un bloque largo, `CONDITIONS EVALUATION REPORT`, con dos partes grandes: `Positive matches` y `Negative matches`.'),
      ],
      why: B('They are four kinds of condition: a class, a property, a bean that is there and a bean that is missing. For the last one, «did not find any beans» is good news.', 'Son cuatro clases de condición: una clase, una propiedad, un bean que está y un bean que falta. Para la última, «did not find any beans» es una buena noticia.'),
      limit: B('The report says what Boot decided in this startup. With other libraries or other properties, it is another report. And a `true` speaks only for that class: the classes inside it have their own entries.', 'El informe cuenta lo que Boot decidió en este arranque. Con otras bibliotecas u otras propiedades, es otro informe. Y un `true` habla solo de esa clase: las clases de adentro tienen sus propias entradas.'),
    },
    {
      title: B('Without a database', 'Sin una base'),
      text: B('The experiment starts the application with H2 hidden, as if it were not in the `pom.xml`. `spring-jdbc` is still there, alone, with no connection pool. Then it looks for two entries of the report, and for three beans that you once declared by hand.', 'El experimento arranca la aplicación con H2 escondido, como si no estuviera en el `pom.xml`. `spring-jdbc` sigue estando, solo, sin un pool de conexiones. Después busca dos entradas del informe, y tres beans que alguna vez declaraste a mano.'),
      open: ['pom.xml', 'AutoConfigurationTest.java'],
      predict: B('Does the application start? And the `jdbcTemplate`, whose class is there, will it be in the context?', '¿La aplicación arranca? Y el `jdbcTemplate`, que tiene su clase ahí, ¿va a estar en el contexto?'),
      scene: 1,
      run: 'withoutDatabase',
      see: [T('It starts, and none of the three is there.', 'Arranca, y no está ninguno de los tres.', 'DataSourceAutoConfiguration: true', 'EmbeddedDatabaseConfiguration: false', '  EmbeddedDataSource did not find embedded database', 'dataSource: not there', 'jdbcTemplate: not there', 'transactionManager: not there')],
      why: B('Only the `dataSource` depends on H2. `DataSourceAutoConfiguration` applied all the same: the condition about the database belongs to a class inside it, `EmbeddedDatabaseConfiguration`. The other two beans need a `DataSource`, and nobody declared one.', 'Solo el `dataSource` depende de H2. `DataSourceAutoConfiguration` se aplicó igual: la condición sobre la base es de una clase de adentro, `EmbeddedDatabaseConfiguration`. Los otros dos beans necesitan un `DataSource`, y nadie declaró uno.'),
      limit: B('Nothing failed for two reasons. Nobody asked for those beans, and there is no connection pool. The usual dependency, `spring-boot-starter-jdbc`, brings one: without H2, Boot tries to create the `dataSource` with that pool, does not know which database to use, and the startup fails with `Failed to determine a suitable driver class`.', 'No falló nada por dos razones. Nadie pidió esos beans, y no hay un pool de conexiones. La dependencia de costumbre, `spring-boot-starter-jdbc`, trae uno: sin H2, Boot intenta crear el `dataSource` con ese pool, no sabe qué base usar, y el arranque falla con `Failed to determine a suitable driver class`.'),
    },
    {
      title: B('With H2 in the pom.xml', 'Con H2 en el pom.xml'),
      text: B('Now the application as it is, with the dependency `h2` of its `pom.xml`. The experiment says which class declared each bean, and uses the `jdbcTemplate` for a sum.', 'Ahora la aplicación tal como está, con la dependencia `h2` de su `pom.xml`. El experimento dice qué clase declaró cada bean, y usa el `jdbcTemplate` para una cuenta.'),
      open: ['pom.xml', 'ClubApplication.java'],
      predict: B('How many classes of the club had to change between the previous experiment and this one?', '¿Cuántas clases del club tuvieron que cambiar entre el experimento anterior y este?'),
      scene: 1,
      run: 'withDatabase',
      see: [T('The three are there, declared by classes of Boot, and the database answers.', 'Están los tres, declarados por clases de Boot, y la base contesta.', 'DataSourceAutoConfiguration: true', 'EmbeddedDatabaseConfiguration: true', '  EmbeddedDataSource found embedded database H2', 'dataSource: EmbeddedDataSourceConfiguration', 'jdbcTemplate: JdbcTemplateConfiguration', 'transactionManager: DataSourceTransactionManagerAutoConfiguration', 'Three fees of 20: 60')],
      why: B('None. The condition found H2, and from there the answers followed one another. Two of these names do not end in `AutoConfiguration` because they are classes that an auto-configuration imports. With a connection pool among the libraries, another class would declare the `dataSource`.', 'Ninguna. La condición encontró a H2, y de ahí en más las respuestas se encadenaron. Dos de estos nombres no terminan en `AutoConfiguration` porque son clases que importa una auto-configuración. Con un pool de conexiones entre las bibliotecas, el `dataSource` lo declararía otra clase.'),
      limit: B('This database lives in memory and starts empty: it is good for learning and testing. For a real database, you have to tell Boot where it is.', 'Esta base vive en memoria y arranca vacía: sirve para aprender y para probar. Para una de verdad, hay que decirle a Boot dónde está.'),
      change: {
        text: B('In `pom.xml`, delete the whole `<dependency>` of `h2` and run it again. In an IDE, reload the Maven project first.', 'En `pom.xml`, borrá la `<dependency>` de `h2` entera y volvé a correr. En un IDE, recargá antes el proyecto Maven.'),
        result: B('It prints `not there` three times and ends with `FAILED`, because the assertion expects H2. It is the output of the previous step, now for real. Put the dependency back before you go on.', 'Imprime `not there` tres veces y termina con `FAILED`, porque la aserción espera H2. Es la salida del paso anterior, ahora de verdad. Volvé a poner la dependencia antes de seguir.'),
        covered: 'withoutDatabase',
      },
    },
    {
      title: B('An auto-configuration of your own', 'Una auto-configuración propia'),
      text: B('`ReceiptAutoConfiguration` is a configuration class with two conditions, and its name is in `spring.factories`. It lives in another package, `receipts`, so the component scanning of the club, which starts from `app`, does not reach it.', '`ReceiptAutoConfiguration` es una clase de configuración con dos condiciones, y su nombre está en `spring.factories`. Vive en otro paquete, `receipts`, así que el component scanning del club, que sale de `app`, no llega hasta ella.'),
      open: ['ReceiptAutoConfiguration.java', 'spring.factories', 'ReceiptPrinter.java', 'ClubApplication.java'],
      predict: B('The club never names `ReceiptPrinter`. Will the context have one?', 'El club nunca nombra a `ReceiptPrinter`. ¿El contexto va a tener uno?'),
      scene: 2,
      run: 'ownAutoConfiguration',
      see: [T('Yes, and the library declared it.', 'Sí, y lo declaró la biblioteca.', 'Ana paid 20 EUR. Thank you.', 'Declared by: ReceiptAutoConfiguration')],
      why: B('Boot found the name in the list, and both conditions were met: nobody switched it off, and there was no other `ReceiptPrinter`.', 'Boot encontró el nombre en la lista, y se cumplieron las dos condiciones: nadie la apagó, y no había otro `ReceiptPrinter`.'),
      limit: B('Here the library and the club are in the same module, to have them both in view. In real life the library is another jar, and its `spring.factories` travels inside.', 'Acá la biblioteca y el club están en el mismo módulo, para tener los dos a la vista. En la vida real la biblioteca es otro jar, y su `spring.factories` viaja adentro.'),
      change: {
        text: B('Add the line `club.receipts.enabled=false` to `application.properties` and run it again.', 'Agregá la línea `club.receipts.enabled=false` a `application.properties` y volvé a correr.'),
        result: B('It ends with `FAILED`: there is no bean of the type `ReceiptPrinter`. The condition of the class was not met, and none of its methods counted. Delete the line before you go on.', 'Termina con `FAILED`: no hay ningún bean del tipo `ReceiptPrinter`. No se cumplió la condición de la clase, y no valió ninguno de sus métodos. Borrá la línea antes de seguir.'),
        covered: 'switchedOff',
      },
    },
    {
      title: B('The club brings its own', 'El club trae la suya'),
      text: B('In the test, `ClubWithPrinter` is the application of the club plus a `ReceiptPrinter` with another farewell. The library does not change. In the model, choose «yes, its own».', 'En el test, `ClubWithPrinter` es la aplicación del club más un `ReceiptPrinter` con otra despedida. La biblioteca no cambia. En el modelo, elegí «sí, la suya».'),
      open: ['AutoConfigurationTest.java', 'ReceiptAutoConfiguration.java'],
      predict: B('Two printers and a conflict, or only one? And which one?', '¿Dos impresoras y un conflicto, o una sola? ¿Y cuál?'),
      scene: 2,
      run: 'ownBeanFirst',
      see: [T('Only one, declared by the club. The report says why.', 'Una sola, la del club. El informe dice por qué.', 'Ana paid 20 EUR. See you on the court.', 'Printers in the context: 1', 'ReceiptAutoConfiguration#receiptPrinter: false', "  @ConditionalOnMissingBean (types: ReceiptPrinter; SearchStrategy: all) found beans of type 'ReceiptPrinter' clubPrinter")],
      why: B('The condition looks at the type that the method returns, not at the name of the bean. When its turn came, `clubPrinter` was already registered.', 'La condición mira el tipo que devuelve el método, no el nombre del bean. Cuando le tocó el turno, `clubPrinter` ya estaba registrado.'),
      limit: B('The library is polite because somebody wrote that condition. Without it there would be two beans of the same type, and whoever asks for one by type would not know which.', 'La biblioteca es amable porque alguien le escribió esa condición. Sin ella habría dos beans del mismo tipo, y quien pidiera uno por su tipo no sabría cuál.'),
    },
    {
      title: B('A name that nobody wrote', 'Un nombre que nadie escribió'),
      text: B('`LockerAutoConfiguration` is written like the other one, in the same package, but its name is not in `spring.factories`. The experiment looks for it in the report and in the context, and then starts another application that asks for it with `@Import`.', '`LockerAutoConfiguration` está escrita como la otra, en el mismo paquete, pero su nombre no está en `spring.factories`. El experimento la busca en el informe y en el contexto, y después arranca otra aplicación que la pide con `@Import`.'),
      open: ['LockerAutoConfiguration.java', 'spring.factories'],
      predict: B('Its condition would be met. Will the report have its entry, with a true or with a false?', 'Su condición se cumpliría. ¿El informe va a tener su entrada, con un true o con un false?'),
      scene: 2,
      run: 'notInTheList',
      see: [T('Neither: it is not even there. And the class was fine.', 'Ninguno de los dos: ni siquiera figura. Y la clase estaba bien.', 'Is it in the report? false', 'Is there a locker? false', 'And with @Import? true')],
      why: B('Boot evaluates the names of the list, and does not go looking for classes that end in `AutoConfiguration`. That ending is only a custom.', 'Boot evalúa los nombres de la lista, y no sale a buscar clases que terminen en `AutoConfiguration`. Esa terminación es solo una costumbre.'),
      limit: B('An entry with a false and an entry that is missing are two different problems: in the first one look at the condition, and in the second one, at the list.', 'Una entrada con un false y una entrada que falta son dos problemas distintos: en el primero mirá la condición, y en el segundo, la lista.'),
      change: {
        text: B('In `spring.factories`, end the last line with a comma and a backslash, `,\\`, and write `club.lab35.receipts.LockerAutoConfiguration` on the next one. Run it again.', 'En `spring.factories`, terminá la última línea con una coma y una barra invertida, `,\\`, y escribí `club.lab35.receipts.LockerAutoConfiguration` en la siguiente. Volvé a correr.'),
        result: B('The three answers are `true`, and it ends with `FAILED` because the assertion expected the class to be missing. Its name in the list was all that it needed. Undo the change.', 'Las tres respuestas son `true`, y termina con `FAILED` porque la aserción esperaba que la clase faltara. Su nombre en la lista era todo lo que le hacía falta. Deshacé el cambio.'),
        covered: 'ownAutoConfiguration',
      },
    },
  ],

  takeaway: B(
    'An auto-configuration is a common configuration class, almost always with conditions. Boot reads its name from a list, and at startup, after registering your beans, evaluates what it asks for: a class, a property, a bean that is there or one that is missing. The conditions report says what each one answered.',
    'Una auto-configuración es una clase de configuración común, casi siempre con condiciones. Boot lee su nombre de una lista y, al arrancar, después de registrar tus beans, evalúa lo que pide: una clase, una propiedad, un bean que está o uno que falta. El informe de condiciones dice qué contestó cada una.',
  ),

  source: ['Spring Boot 2.5 · Creating Your Own Auto-configuration', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.developing-auto-configuration'],

  changed: {
    since: '2.7',
    text: B(
      'Since Spring Boot 2.7, the list goes in another file, `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports`, with one name on each line. Since 3.0 it is the only one: an auto-configuration that is only in `spring.factories` is no longer found. Since 4.0, as its migration guide says, the auto-configurations come in separate modules, such as `spring-boot-jdbc`: where the library alone was enough, you may also need its starter or its module.',
      'Desde Spring Boot 2.7, la lista va en otro archivo, `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports`, con un nombre por línea. Desde 3.0 es el único: una auto-configuración que está solo en `spring.factories` ya no se encuentra. Desde 4.0, como dice su guía de migración, las auto-configuraciones vienen en módulos separados, como `spring-boot-jdbc`: donde alcanzaba con la biblioteca, puede hacer falta además su starter o su módulo.',
    ),
    source: ['Spring Boot 3.0 Migration Guide · Auto-configuration Files', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide#auto-configuration-files'],
  },

  terms: [
    {
      id: 'auto-configuration',
      short: B('A configuration class that Boot, or a library, offers to every application, and that applies only if its conditions are met.', 'Una clase de configuración que Boot, o una biblioteca, le ofrece a toda aplicación, y que se aplica solo si se cumplen sus condiciones.'),
      more: B('Boot 2.5 finds them by name, in the `META-INF/spring.factories` files, and evaluates them after your own configuration.', 'Boot 2.5 las encuentra por su nombre, en los archivos `META-INF/spring.factories`, y las evalúa después de tu propia configuración.'),
      match: { en: ['auto-configuration', 'auto-configurations'], es: ['auto-configuración', 'auto-configuraciones'] },
      see: ['condition', 'configuration'],
      scene: 0,
    },
    {
      id: 'condition',
      short: B('What a configuration class or a `@Bean` method asks for in order to count: a class, a property, a bean that is there or one that is missing.', 'Lo que una clase de configuración o un método `@Bean` pide para valer: una clase, una propiedad, un bean que está o uno que falta.'),
      more: B('It is written with an annotation, such as `@ConditionalOnClass`, `@ConditionalOnProperty`, `@ConditionalOnBean` or `@ConditionalOnMissingBean`. `@ConditionalOnSingleCandidate` asks for a bean that is the only one of its type, or the preferred one. If there are several conditions, all of them have to be met.', 'Se escribe con una anotación, como `@ConditionalOnClass`, `@ConditionalOnProperty`, `@ConditionalOnBean` o `@ConditionalOnMissingBean`. `@ConditionalOnSingleCandidate` pide un bean que sea el único de su tipo, o el preferido. Si hay varias condiciones, se tienen que cumplir todas.'),
      match: { en: ['condition', 'conditions'], es: ['condición', 'condiciones'] },
      see: ['auto-configuration', 'conditions-report'],
      scene: 1,
    },
    {
      id: 'conditions-report',
      term: B('Conditions report', 'Informe de condiciones'),
      short: B('What Boot wrote down at startup: which conditions it evaluated, which ones were met, and why.', 'Lo que Boot anotó al arrancar: qué condiciones evaluó, cuáles se cumplieron, y por qué.'),
      more: B('It comes out in the log if you start the application with `--debug`. In the code it is a `ConditionEvaluationReport`.', 'Sale en el log si arrancás la aplicación con `--debug`. En el código es un `ConditionEvaluationReport`.'),
      match: { en: ['conditions report'], es: ['informe de condiciones'] },
      see: ['condition'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('What is an auto-configuration of Spring Boot?', '¿Qué es una auto-configuración de Spring Boot?'),
      [
        B('Code that Boot generates at startup for each library that it finds', 'Código que Boot genera al arrancar para cada biblioteca que encuentra'),
        B('A configuration class that applies only if its conditions are met', 'Una clase de configuración que se aplica solo si se cumplen sus condiciones'),
        B('A group of default values that Boot adds to your `application.properties`', 'Un grupo de valores por defecto que Boot le agrega a tu `application.properties`'),
      ],
      1,
      B('It is a class like yours, with `@Bean` methods, written beforehand by the authors of Boot or of a library. What makes it special is its conditions, and that Boot finds it by its name in a list.', 'Es una clase como las tuyas, con métodos `@Bean`, que escribió antes la gente de Boot o de una biblioteca. Lo especial son sus condiciones, y que Boot la encuentra por su nombre en una lista.'),
      [
        B('Nothing is generated: you opened one, `ReceiptAutoConfiguration`, and it was already written. At startup Boot only decides whether it counts.', 'No se genera nada: abriste una, `ReceiptAutoConfiguration`, y ya estaba escrita. Al arrancar, Boot solo decide si vale.'),
        null,
        B('Your file is not touched. A property can switch an auto-configuration on or off, but what it brings are beans.', 'Tu archivo no se toca. Una propiedad puede prender o apagar una auto-configuración, pero lo que trae son beans.'),
      ],
      tip(
        2,
        at('On the door of a wardrobe there is a list for any trip. Somebody wrote it years ago, and next to each thing it says when.', 'En la puerta de un ropero hay una lista para cualquier viaje. Alguien la escribió hace años, y al lado de cada cosa dice cuándo.', { a: P.B(40, 30, 250, 40, ['sunscreen: if there is a beach', 'protector: si hay playa']), b: P.B(40, 80, 250, 40, ['chains: if there is snow', 'cadenas: si hay nieve']), c: P.B(40, 130, 250, 40, ['a tent: if there is no hotel', 'carpa: si no hay hotel']) }),
        at('This trip is to the beach, with the hotel booked. You read the list from top to bottom, with the suitcase open.', 'Este viaje es a la playa, con el hotel reservado. Leés la lista de arriba abajo, con la valija abierta.', { trip: P.R(390, 34, ['beach, with a hotel', 'playa, con hotel'], 'gold', 180), bag: P.L(370, 80, 220, 90), ...P.Q(['How much of the list goes into the suitcase?', '¿Cuánto de la lista va a la valija?'], 'hot', 204) }),
        at('Only the sunscreen. The list was written before and did not change; the trip answered. Each line is an auto-configuration, and its «if» is the condition.', 'Solo el protector. La lista estaba escrita de antes y no cambió; contestó el viaje. Cada línea es una auto-configuración, y su «si» es la condición.', { a: P.B(40, 30, 250, 40, ['sunscreen: if there is a beach', 'protector: si hay playa'], 'ok'), b: P.B(40, 80, 250, 40, ['chains: if there is snow', 'cadenas: si hay nieve'], 'dim'), c: P.B(40, 130, 250, 40, ['a tent: if there is no hotel', 'carpa: si no hay hotel'], 'dim'), sun: P.R(420, 112, ['sunscreen', 'protector'], 'ok', 120), ...P.Q(['written before, decided today', 'escrita antes, decidida hoy'], 'ok', 204) }),
      ),
    ),
    Q(
      B('The club has `spring-jdbc` alone, without a connection pool, and H2 in its `pom.xml`. It declares nothing about databases. Somebody takes out H2, and nobody was using those beans. What happens at the next startup?', 'El club tiene `spring-jdbc` solo, sin un pool de conexiones, y H2 en su `pom.xml`. No declara nada sobre bases de datos. Alguien saca H2, y nadie usaba esos beans. ¿Qué pasa en el próximo arranque?'),
      [
        B('It fails, because an auto-configuration of Boot does not find its database', 'Falla, porque una auto-configuración de Boot no encuentra su base'),
        B('It starts without `dataSource`, and `jdbcTemplate` stays because its class is there', 'Arranca sin `dataSource`, y `jdbcTemplate` queda porque su clase está'),
        B('It starts, and neither `dataSource` nor `jdbcTemplate` is in the context', 'Arranca, y en el contexto no hay ni `dataSource` ni `jdbcTemplate`'),
      ],
      2,
      B('Without an embedded database there is no `DataSource`, and the auto-configuration of the `JdbcTemplate` asks for a bean of that type. A condition that is not met leaves its class out, without an error.', 'Sin una base embebida no hay `DataSource`, y la auto-configuración del `JdbcTemplate` pide un bean de ese tipo. Una condición que no se cumple deja afuera a su clase, sin ningún error.'),
      [
        B('Without a pool, not finding it is an answer, not a failure: look at `withoutDatabase`. With a pool among the libraries it would fail, because Boot would try to create it.', 'Sin un pool, no encontrarla es una respuesta, no una falla: mirá `withoutDatabase`. Con un pool entre las bibliotecas sí fallaría, porque Boot intentaría crearlo.'),
        B('Its class is one condition, but it has another one: a `DataSource` in the container. The two have to be met.', 'Su clase es una condición, pero tiene otra: un `DataSource` en el contenedor. Se tienen que cumplir las dos.'),
        null,
      ],
      tip(
        2,
        at('The rules of a club: if there is water, the pool is filled. If the pool is full, there is a swimming class.', 'El reglamento de un club: si hay agua, se llena la pileta. Si la pileta está llena, hay clase de natación.', { ...P.chain([['water', 'agua', 'ok'], ['pool', 'pileta', 'ok', ['if there is water', 'si hay agua']], ['class', 'clase', 'ok', ['if there is a pool', 'si hay pileta']]]) }),
        at('Today the water was cut off. The swimming teacher came, with the whistle on. The doorman arrives with the keys.', 'Hoy cortaron el agua. La profesora de natación vino, con el silbato puesto. El portero llega con las llaves.', { b0: P.B(20, 80, 160, 54, ['no water', 'sin agua'], 'bad'), b1: P.B(240, 80, 160, 54, ['pool', 'pileta'], 'hot', ['if there is water', 'si hay agua']), b2: P.B(460, 80, 160, 54, ['class', 'clase'], 'hot', ['if there is a pool', 'si hay pileta']), ...P.Q(['Is there a class? And does the club open?', '¿Hay clase? ¿Y el club abre?'], 'hot', 190) }),
        at('There is no class, even though the teacher is there, and the club opens as always. The water is H2, the pool is the DataSource, and the class is the JdbcTemplate.', 'No hay clase, aunque la profesora esté, y el club abre como siempre. El agua es H2, la pileta es el DataSource, y la clase es el JdbcTemplate.', { b0: P.B(20, 80, 160, 54, ['no H2', 'sin H2'], 'bad'), b1: P.B(240, 80, 160, 54, 'DataSource', 'dim', ['not there', 'no está']), b2: P.B(460, 80, 160, 54, 'JdbcTemplate', 'dim', ['not there', 'no está']), ...P.Q(['one behind the other, and no error', 'una detrás de la otra, y ningún error'], 'ok', 190) }),
      ),
    ),
    Q(
      B('You write an auto-configuration in a library, with Boot 2.5. Its conditions would be met, but the bean does not appear, and the conditions report does not name the class. What is missing?', 'Escribís una auto-configuración en una biblioteca, con Boot 2.5. Sus condiciones se cumplirían, pero el bean no aparece, y el informe de condiciones no nombra la clase. ¿Qué falta?'),
      [
        B('A `@Component` on the class, so that component scanning finds it', 'Un `@Component` en la clase, para que la encuentre el component scanning'),
        B('Its name in the `META-INF/spring.factories` of the library', 'Su nombre en el `META-INF/spring.factories` de la biblioteca'),
        B('A class of the application that asks for that bean in its constructor', 'Una clase de la aplicación que pida ese bean en su constructor'),
      ],
      1,
      B('Boot evaluates only the names that it reads there, under the key `EnableAutoConfiguration`. If the class were in the list and a condition failed, the report would name it, with the reason.', 'Boot evalúa solo los nombres que lee ahí, bajo la clave `EnableAutoConfiguration`. Si la clase estuviera en la lista y fallara una condición, el informe la nombraría, con el motivo.'),
      [
        B('The scan of the application starts from its own package and does not reach the library. And the documentation says that an auto-configuration must never be found that way.', 'El recorrido de la aplicación sale de su paquete y no llega a la biblioteca. Y la documentación pide que a una auto-configuración nunca se la encuentre así.'),
        null,
        B('That would only make the startup fail, with a bean that is missing. Asking for a bean does not make Boot look for who declares it.', 'Eso solo haría fallar el arranque, por un bean que falta. Pedir un bean no hace que Boot busque quién lo declara.'),
      ],
      tip(
        2,
        at('Saturday, tournament of the club. At the table, a judge with a sheet calls the teams that are written there and checks that each one has its shirts.', 'Sábado, torneo del club. En la mesa, un juez con una planilla llama a los equipos que están escritos y revisa que cada uno tenga sus camisetas.', { sheet: P.B(40, 40, 180, 110, ['the sheet', 'la planilla'], 'hot', ['North, South', 'Norte, Sur']), n: P.R(290, 50, ['North: shirts', 'Norte: camisetas'], 'ok', 150), s: P.R(290, 90, ['South: no shirts', 'Sur: sin camisetas'], 'bad', 150) }),
        at('The Hills team is also there, with new shirts and a ball. The judge finishes calling, and in the notes there are two teams.', 'También está el equipo de Lomas, con camisetas nuevas y pelota. El juez termina de llamar, y en sus notas hay dos equipos.', { h: P.R(290, 130, ['Hills: shirts', 'Lomas: camisetas'], 'gold', 150), notes: P.B(490, 40, 130, 110, ['notes', 'notas'], '', ['North yes, South no', 'Norte sí, Sur no']), ...P.Q(['Why does it not even say «Hills, no»?', '¿Por qué ni siquiera dice «Lomas, no»?'], 'hot', 200) }),
        at('Because nobody signed them up: the judge reads the sheet, and does not look around the field. The sheet is spring.factories, and the notes are the report.', 'Porque nadie los anotó: el juez lee la planilla, y no mira quién anda por la cancha. La planilla es spring.factories, y las notas son el informe.', { sheet: P.B(40, 40, 180, 110, 'spring.factories', 'hot', ['North, South', 'Norte, Sur']), h: P.R(290, 130, ['Hills: not signed up', 'Lomas: sin anotar'], 'bad', 150), notes: P.B(490, 40, 130, 110, ['report', 'informe'], 'ok', ['North yes, South no', 'Norte sí, Sur no']), ...P.Q(['first the list, then the conditions', 'primero la lista, después las condiciones'], 'ok', 200) }),
      ),
    ),
  ],
}));

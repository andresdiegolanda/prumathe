/* 27 Tests with a database: an embedded database is born with its schema and lives as long as its
   context, so what one test leaves is there for the next one. @Sql runs scripts around each test. */
SPRING_LESSON('database-tests', ({ B, M, F, Q, T, I, tip, at, P, svg, box, label, arrow, fig }) => ({
  intro: B('A test that reads a table needs to know what is in it. Give it a database of its own, and say what each test finds there.', 'Un test que lee una tabla necesita saber qué hay en ella. Dale una base propia, y decí qué encuentra ahí cada test.'),

  scenes: [
    F(
      B('A database that is born with the context', 'Una base que nace con el contexto'),
      [
        M('The configuration of the tests declares its own `DataSource`. `EmbeddedDatabaseBuilder` is told which database to use, H2, and which script creates the tables.', 'La configuración de los tests declara su propio `DataSource`. `EmbeddedDatabaseBuilder` recibe qué base es, H2, y qué script crea las tablas.', { mark: ['config:2', 'config:4'], at: 'config' }),
        M('At startup the container calls that method. H2 starts in the memory of the same process: nothing to install, and no server to look for. It is an embedded database.', 'Al arrancar, el contenedor llama a ese método. H2 arranca en la memoria del mismo proceso: nada que instalar, ni un servidor que buscar. Es una base embebida.', { go: ['dataSource', 'config:5', 'slot', 'green'], add: [['bean', 'source', 430, 140, 230, 'dataSource', 'EmbeddedDatabase'], ['arrow', 545, 200, 545, 234, 'green']], at: 'source' }),
        M('Then it runs `schema.sql` there. Now the tables of the club exist, with no rows. The drawing shows one of them, `member`.', 'Después corre ahí `schema.sql`. Ahora existen las tablas del club, sin filas. El dibujo muestra una, `member`.', { go: ['schema.sql', 'schema:1', [545, 303], 'orange'], add: [['card', 460, 286, 170, 36, B('member: no rows', 'member: sin filas')]], mark: ['schema'], at: 'db' }),
        M('The context goes to the cache, and its database goes with it. Every test class that asks for this configuration goes through the same `dataSource`, and finds the same table.', 'El contexto va al caché, y su base va con él. Cada clase de test que pide esta configuración pasa por el mismo `dataSource`, y encuentra la misma tabla.', { add: [['arrow', 395, 376, 427, 168, 'purple'], ['arrow', 695, 376, 663, 168, 'purple']], mark: ['one', 'other'], at: 'other' }),
      ],
      B('The database lives as long as its context, not as long as a test. And it is H2: that your SQL works here does not prove that it works in the database that the club uses.', 'La base vive lo que vive su contexto, no lo que dura un test. Y es H2: que tu SQL ande acá no prueba que ande en la base que usa el club.'),
    ),
    F(
      B('What one test leaves, the next one finds', 'Lo que deja un test lo encuentra el que sigue'),
      [
        M('The same test runs twice, and no script runs in between. The first time, the table is as `schema.sql` made it: empty.', 'El mismo test corre dos veces, y en el medio no corre ningún script. La primera vez, la tabla está como la hizo `schema.sql`: vacía.', { add: [['chip', 441, 118, 'Run 1 starts with []', 'mint']], mark: ['first', 'out'], at: 'first' }),
        M('The test adds Zoe and ends. Nobody deletes that row.', 'El test agrega a Zoe y termina. Esa fila no la borra nadie.', { go: ['Zoe', 'run1', [75, 267], 'purple'], add: [['card', 43, 254, 64, 26, 'Zoe', '', 'purple']], mark: ['code:4'], at: 'first' }),
        M('The second time, the table is the same one, and Zoe is still there.', 'La segunda vez, la tabla es la misma, y Zoe sigue ahí.', { go: ['Zoe', [75, 267], [545, 267], 'red'], add: [['card', 513, 254, 64, 26, 'Zoe', '', 'red'], ['arrow', 261, 259, 499, 259, 'red'], ['text', 380, 248, B('the same table', 'la misma tabla'), 12, 'red'], ['chip', 441, 143, 'Run 2 starts with [Zoe]', 'mint']], mark: ['out'], at: 'second' }),
        M('Then it adds another Zoe. The code did not change; what it finds did. If it expected an empty table, it would pass the first time and fail the second.', 'Después agrega otra Zoe. El código no cambió; cambió lo que encuentra. Si esperara una tabla vacía, pasaría la primera vez y fallaría la segunda.', { go: ['Zoe', 'run2', [615, 267], 'purple'], add: [['card', 583, 254, 64, 26, 'Zoe', '', 'purple']], mark: ['second'], at: 'second' }),
      ],
      B('A test that passes alone can fail after another one. It is not because of H2: it happens with any database that two tests share.', 'Un test que pasa solo puede fallar después de otro. No es por H2: pasa con cualquier base que compartan dos tests.'),
    ),
    F(
      B('A script before each test', 'Un script antes de cada test'),
      [
        M('Now the class has `@Sql`, with two scripts: one deletes every member, and the other one loads two.', 'Ahora la clase tiene `@Sql`, con dos scripts: uno borra a todos los socios, y el otro carga dos.', { mark: ['cls:1'], at: 'cls' }),
        M('Before the test starts, Spring runs them in that order. The test finds Ana and Bruno, and adds Zoe.', 'Antes de que empiece el test, Spring los corre en ese orden. El test encuentra a Ana y a Bruno, y agrega a Zoe.', { go: ['@Sql', 'listener', 'first', 'blue'], add: [['card', 43, 254, 64, 26, 'Ana', '', 'orange'], ['card', 113, 254, 64, 26, 'Bruno', '', 'orange'], ['card', 183, 254, 64, 26, 'Zoe', '', 'purple']], mark: ['listener', 'first'], at: 'first' }),
        M('Before the second run they run again. The Zoe of the first run goes away, and the test starts again with Ana and Bruno. Then it adds its own Zoe.', 'Antes de la segunda vez vuelven a correr. La Zoe de la primera se va, y el test empieza otra vez con Ana y Bruno. Después agrega su propia Zoe.', { go: ['@Sql', 'listener', 'second', 'blue'], add: [['card', 278, 254, 64, 26, 'Ana', '', 'orange'], ['card', 348, 254, 64, 26, 'Bruno', '', 'orange'], ['card', 418, 254, 64, 26, 'Zoe', '', 'purple']], mark: ['cls:1', 'second'], at: 'second' }),
        M('This other test has its own `@Sql`. Its scripts replace those of the class: it finds only Carla.', 'Este otro test tiene su propio `@Sql`. Sus scripts ocupan el lugar de los de la clase: encuentra solo a Carla.', { go: ['@Sql', 'met:1', 'third', 'blue'], add: [['card', 513, 254, 64, 26, 'Carla', '', 'orange']], mark: ['met:1', 'third'], at: 'third' }),
      ],
      B('On the class, `@Sql` runs before each test, not once for all of them. With `executionPhase` you can ask for after each test: that protects the next one, not the one that is running.', 'En la clase, `@Sql` corre antes de cada test, no una vez para todos. Con `executionPhase` podés pedir que corra después de cada test: eso protege al que sigue, no al que está corriendo.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const when = step === 2 ? k.value('when', 'before') : 'before';
    // Before the reader touches the control, the tables of the third scene wait for their beats.
    const after = when === 'after', touched = k.state.when !== undefined;
    const claims = [
      t('The database starts and ends with its context.', 'La base empieza y termina con su contexto.'),
      t('With no script, each test inherits the table.', 'Sin un script, cada test hereda la tabla.'),
      after ? t('One script before, and the cleaning after.', 'Un script antes, y la limpieza después.') : !touched ? t('With scripts, what does each test find?', 'Con scripts, ¿qué encuentra cada test?') : t('The scripts run again before each test.', 'Los scripts vuelven a correr antes de cada test.'),
    ];
    let s = k.heading(t('TESTS WITH A DATABASE', 'PRUEBAS CON UNA BASE DE DATOS'), claims[step]) + k.moment(step === 0 ? 'start' : 'call');

    if (step === 0) {
      s += k.code('config', 35, 96, 300, 'TestDatabaseConfig.java', ['new EmbeddedDatabaseBuilder()', '  .setType(EmbeddedDatabaseType.H2)', '  .generateUniqueName(true)', '  .addScript("schema.sql")', '  .build();'], {
        info: t('The @Bean method of the DataSource, shortened. It is in the folder of the tests: the club does not know that it is H2.', 'El método @Bean del DataSource, abreviado. Está en la carpeta de los tests: el club no sabe que es H2.'),
        lines: { 3: t('A name that no other database of this process has.', 'Un nombre que no tiene ninguna otra base de este proceso.') },
      });
      s += k.code('schema', 35, 232, 300, 'schema.sql', ['CREATE TABLE member (', '  id ..., name ...', ');'], { info: t('The script that creates the tables, shortened: here, only one of them.', 'El script que crea las tablas, abreviado: acá, una sola.') });
      s += k.zone(355, 92, 370, 348, t('ONE PROCESS', 'UN SOLO PROCESO'));
      s += k.container('container', 380, 128, 320, 80);
      s += k.bean('slot', 430, 140, 230, 'dataSource', '', { state: 'ghost', info: t('The place of the bean that the container is about to create.', 'El lugar del bean que el contenedor está por crear.') });
      s += k.cyl(425, 236, 240, 104, '', '', C.ink, 'db', t('The embedded database: it is in memory, and it disappears when the context is closed.', 'La base embebida: está en memoria, y desaparece cuando se cierra el contexto.'));
      s += k.txt(545, 273, t('H2, in memory', 'H2, en memoria'), 14, C.ink, 'middle', 'font-weight="650"');
      s += k.caller('one', 372, 380, 165, 'ScriptsTest', '', { h: 44, info: t('A test class that asks for this configuration. It reaches the database through the beans.', 'Una clase de test que pide esta configuración. Llega a la base a través de los beans.') });
      s += k.caller('other', 545, 380, 170, 'PaymentTest', '', { h: 44, info: t('Another test class with the same configuration: the same context, and the same database.', 'Otra clase de test con la misma configuración: el mismo contexto, y la misma base.') });
      return s;
    }

    // The table member as one test sees it: a name and three places, each with the member of a row.
    const COLORS = { script: C.orange, test: C.purple };
    const table = (id, x, rows, info) => {
      s += k.box(x, 230, 220, 58, '', '', C.ink, id, info);
      s += k.mono(x + 12, 246, 'member', 11.5, C.ink, 'start', 'font-weight="700"');
      [0, 1, 2].forEach((i) => {
        const left = x + 8 + i * 70;
        if (rows[i]) s += k.box(left, 254, 64, 26, rows[i][0], '', COLORS[rows[i][1]]);
        else s += `<rect x="${left}" y="254" width="64" height="26" rx="8" fill="none" stroke="${C.line}" stroke-dasharray="4 4"/>`;
      });
    };

    if (step === 1) {
      s += k.code('code', 35, 92, 300, 'LeftoverRowsTest.java', ['@RepeatedTest(2)', 'void noScript(...) {', '  found = members.names();', '  members.add(10 + number, "Zoe");', '}'], { info: t('The test, shortened. JUnit runs it twice.', 'El test, abreviado. JUnit lo corre dos veces.') });
      s += k.output('out', 435, 92, 290, 'TERMINAL', ['', '', ''], { info: t('What each run found in the table.', 'Lo que cada vuelta encontró en la tabla.') });
      table('first', 35, [], t('The table during the first run.', 'La tabla durante la primera vuelta.'));
      table('second', 505, [], t('The table during the second run: it is the same one.', 'La tabla durante la segunda vuelta: es la misma.'));
      s += k.caller('run1', 35, 312, 220, t('noScript, run 1', 'noScript, vuelta 1'), '', { h: 44 });
      s += k.caller('run2', 505, 312, 220, t('noScript, run 2', 'noScript, vuelta 2'), '', { h: 44 });
      return s;
    }

    if (after) {
      s += k.code('cls', 35, 92, 500, 'TwoPhasesTest.java', ['@Sql("/two-members.sql")', '@Sql(scripts = "/clean.sql", executionPhase = AFTER_TEST_METHOD)'], { size: 11.5, info: t('Two @Sql on the same test: one for before and one for after.', 'Dos @Sql en el mismo test: uno para antes y uno para después.') });
    } else {
      s += k.code('cls', 35, 92, 305, 'ScriptsTest.java', ['@Sql({"/clean.sql", "/two-members.sql"})', 'class ScriptsTest {'], { size: 11.5, info: t('The scripts of the class: for every test that does not bring its own.', 'Los scripts de la clase: para cada test que no trae los suyos.') });
      s += k.code('met', 420, 92, 305, t('one of its methods', 'uno de sus métodos'), ['@Sql({"/clean.sql", "/one-member.sql"})', 'void methodScript() {'], { size: 11.5, info: t('The scripts of this method: they replace those of the class.', 'Los scripts de este método: reemplazan a los de la clase.') });
    }
    s += k.box(35, 172, 690, 26, 'SqlScriptsTestExecutionListener', '', C.blue, 'listener', t('The part of Spring that reads @Sql and runs the scripts around each test. It is on by default.', 'La parte de Spring que lee @Sql y corre los scripts alrededor de cada test. Viene encendida.'));
    const column = (id, x, test, scripts, rows) => {
      s += k.line(x + 14, 200, x + 14, 227, C.blue);
      s += k.mono(x + 26, 218, scripts, 11, C.blue);
      table(id, x, rows, t('The table during this test: in orange, what the scripts loaded; in violet, what the test added.', 'La tabla durante este test: en naranja, lo que cargaron los scripts; en violeta, lo que agregó el test.'));
      s += k.caller('test-' + id, x, 306, 220, test, '', { h: 40 });
    };
    const two = touched ? [['Ana', 'script'], ['Bruno', 'script'], ['Zoe', 'test']] : [];
    if (after) {
      [['first', 35, 1], ['second', 270, 2]].forEach(([id, x, n]) => {
        column(id, x, t(`cleanAfter, run ${n}`, `cleanAfter, vuelta ${n}`), 'two-members.sql', two);
        s += k.line(x + 14, 350, x + 14, 377, C.blue);
        s += k.mono(x + 26, 368, t('after: clean.sql', 'después: clean.sql'), 11, C.blue);
        s += k.box(x, 380, 220, 34, t('member: no rows', 'member: sin filas'), '', C.ink, 'left-' + id, t('What this test leaves for the next one.', 'Lo que este test le deja al que sigue.'));
      });
    } else {
      column('first', 35, t('classScript, run 1', 'classScript, vuelta 1'), 'clean.sql, two-members.sql', two);
      column('second', 270, t('classScript, run 2', 'classScript, vuelta 2'), 'clean.sql, two-members.sql', two);
      column('third', 505, 'methodScript', 'clean.sql, one-member.sql', touched ? [['Carla', 'script']] : []);
    }
    k.toggle('when', 'When the cleaning runs', 'Cuándo corre la limpieza', [['before', 'before the test', 'antes del test'], ['after', 'after the test', 'después del test']], when);
    return s;
  },

  experiment: B('In the third scene, move the cleaning to after the test. What does each run leave now for the next one?', 'En la tercera escena, pasá la limpieza a después del test. ¿Qué le deja ahora cada vuelta a la que sigue?'),

  lab: [
    {
      title: B('Born from its scripts', 'Nace de sus scripts'),
      text: B('There is no container yet. The experiment builds an embedded database with two scripts: the tables that you already know, and two of the members. It adds Zoe, shuts the database down with `shutdown()`, and builds another one with the same builder.', 'Todavía no hay contenedor. El experimento arma una base embebida con dos scripts: las tablas que ya conocés, y dos de los socios. Agrega a Zoe, apaga la base con `shutdown()`, y arma otra con el mismo builder.'),
      open: ['EmbeddedDatabaseTest.java', 'schema.sql', 'two-members.sql'],
      predict: B('Will Zoe be in the second database?', '¿Zoe va a estar en la segunda base?'),
      scene: 0,
      run: 'bornFromScripts',
      see: [T('She is not. There is only what the scripts load.', 'No está. Solo hay lo que cargan los scripts.', 'First database:  [Ana, Bruno, Zoe]', 'Second database: [Ana, Bruno]')],
      why: B('The database was in memory, and shutting it down erased it. `build()` started an empty one and ran the scripts again, in the order in which `addScript` named them: first the tables, then the rows.', 'La base estaba en memoria, y apagarla la borró. `build()` arrancó una vacía y volvió a correr los scripts, en el orden en que los nombró `addScript`: primero las tablas, después las filas.'),
      limit: B('One database for each test would always be clean, but you would have to build it each time. When it is a bean, several tests share it, and that is the next step.', 'Una base por test estaría siempre limpia, pero habría que armarla cada vez. Cuando es un bean, la comparten varios tests, y eso es el paso que sigue.'),
    },
    {
      title: B('The same test, twice', 'El mismo test, dos veces'),
      text: B('Now the database is a bean of `TestDatabaseConfig`, with the tables and no rows. `@RepeatedTest(2)` is a test that JUnit runs twice, each time as a separate test. It prints who is in the table, and then adds Zoe.', 'Ahora la base es un bean de `TestDatabaseConfig`, con las tablas y sin filas. `@RepeatedTest(2)` es un test que JUnit corre dos veces, cada una como un test aparte. Imprime quién está en la tabla, y después agrega a Zoe.'),
      open: ['TestDatabaseConfig.java', 'LeftoverRowsTest.java', 'MemberRepository.java'],
      predict: B('With what does the second run start?', '¿Con qué empieza la segunda vuelta?'),
      scene: 1,
      run: 'noScript',
      see: [T('With what the first one left.', 'Con lo que dejó la primera.', 'Run 1 starts with []', 'Run 2 starts with [Zoe]')],
      why: B('Both runs use the same context, so they use the same database. `schema.sql` ran once, when the context was built, and nobody deleted the row.', 'Las dos vueltas usan el mismo contexto, así que usan la misma base. `schema.sql` corrió una vez, al armarse el contexto, y la fila no la borró nadie.'),
      limit: B('The class has `@DirtiesContext` so that it starts with a new context, and with an empty table, even if other classes ran before. It would also work before each test, but each time it builds the whole context again.', 'La clase tiene `@DirtiesContext` para empezar con un contexto nuevo, y con la tabla vacía, aunque antes hayan corrido otras clases. También serviría antes de cada test, pero cada vez arma de nuevo el contexto entero.'),
    },
    {
      title: B('Scripts on the class', 'Scripts en la clase'),
      text: B('`ScriptsTest` has `@Sql` on the class, with two scripts. The test is like the one before: it prints what it finds and adds Zoe. In your IDE, put a breakpoint on the first line of `classScript`, run it with Debug and evaluate `members.names()` when it stops.', '`ScriptsTest` tiene `@Sql` en la clase, con dos scripts. El test es como el anterior: imprime lo que encuentra y agrega a Zoe. En tu IDE, poné un breakpoint en la primera línea de `classScript`, correlo con Debug y evaluá `members.names()` cuando se detenga.'),
      open: ['ScriptsTest.java', 'clean.sql', 'two-members.sql'],
      predict: B('The annotation is on the class. Do the scripts run once for both runs, or once for each?', 'La anotación está en la clase. ¿Los scripts corren una vez para las dos vueltas, o una vez para cada una?'),
      scene: 2,
      run: 'classScript',
      see: [
        T('Once for each. Zoe is not there in the second run.', 'Una vez para cada una. Zoe no está en la segunda vuelta.', 'Run 1 starts with [Ana, Bruno]', 'Run 2 starts with [Ana, Bruno]'),
        I('Both times it stops, not one line of the test has run and the table already has Ana and Bruno.', 'Las dos veces que se detiene, todavía no corrió ni una línea del test y la tabla ya tiene a Ana y a Bruno.'),
      ],
      why: B('Writing `@Sql` on the class is the same as writing it on each of its tests. `clean.sql` deletes whatever is there and `two-members.sql` loads the rest, so it does not matter which test ran before.', 'Escribir `@Sql` en la clase es lo mismo que escribirlo en cada uno de sus tests. `clean.sql` borra lo que haya y `two-members.sql` carga lo demás, así que no importa qué test corrió antes.'),
      limit: B('`@Sql` needs a `DataSource` in the context, and it does not create one. The slash of `/clean.sql` means the root of the classpath; without it, Spring looks for the script in the package of the test.', '`@Sql` necesita un `DataSource` en el contexto, y no lo crea. La barra de `/clean.sql` quiere decir la raíz del classpath; sin ella, Spring busca el script en el paquete del test.'),
      change: {
        text: B('In `ScriptsTest`, delete the line with `@Sql` that is over the class, and run it again.', 'En `ScriptsTest`, borrá la línea con `@Sql` que está sobre la clase, y volvé a correr.'),
        result: B('Run 1 starts with `[]` and run 2 with `[Zoe]`, and it ends with `FAILED`: you are back in the step before.', 'La vuelta 1 empieza con `[]` y la 2 con `[Zoe]`, y termina con `FAILED`: volviste al paso anterior.'),
        covered: 'noScript',
      },
    },
    {
      title: B('Scripts on the method', 'Scripts en el método'),
      text: B('In the same class, `methodScript` has an `@Sql` of its own, which loads only Carla.', 'En la misma clase, `methodScript` tiene un `@Sql` propio, que carga solo a Carla.'),
      open: ['ScriptsTest.java', 'one-member.sql'],
      predict: B('Does it find three members, the two of the class and its own, or only one?', '¿Encuentra tres socios, los dos de la clase y el suyo, o uno solo?'),
      scene: 2,
      run: 'methodScript',
      see: [T('Only its own.', 'Solo el suyo.', 'It starts with [Carla]')],
      why: B('The `@Sql` of a method overrides that of the class: for this test, the scripts of the class do not run. That is why it has to name `clean.sql` too.', 'El `@Sql` de un método pisa al de la clase: para este test, los scripts de la clase no corren. Por eso también tiene que nombrar `clean.sql`.'),
      limit: B('That is the default. `@SqlMergeMode` changes it, on a method or on the whole class.', 'Eso es lo que vale por defecto. `@SqlMergeMode` lo cambia, en un método o en la clase entera.'),
      change: {
        text: B('Over `methodScript`, leave `@Sql("/one-member.sql")` and add `@SqlMergeMode(MergeMode.MERGE)`. Run it again.', 'Sobre `methodScript`, dejá `@Sql("/one-member.sql")` y agregá `@SqlMergeMode(MergeMode.MERGE)`. Volvé a correr.'),
        result: B('It starts with `[Ana, Bruno, Carla]`, and ends with `FAILED` because the assertion expects only Carla. First the scripts of the class ran, and then the script of the method.', 'Empieza con `[Ana, Bruno, Carla]`, y termina con `FAILED` porque la aserción espera solo a Carla. Primero corrieron los scripts de la clase, y después el del método.'),
        covered: 'mergedScripts',
      },
    },
    {
      title: B('A script that runs after', 'Un script que corre después'),
      text: B('`cleanAfter` has two `@Sql`: one loads two members, and the other one has `executionPhase = ExecutionPhase.AFTER_TEST_METHOD`. Nothing deletes rows before the test.', '`cleanAfter` tiene dos `@Sql`: uno carga dos socios, y el otro tiene `executionPhase = ExecutionPhase.AFTER_TEST_METHOD`. Nada borra filas antes del test.'),
      open: ['TwoPhasesTest.java', 'clean.sql'],
      predict: B('The first run ends with three members. How many does the second one find?', 'La primera vuelta termina con tres socios. ¿Cuántos encuentra la segunda?'),
      beside: { scene: 2, beat: 0 },
      scene: 2,
      run: 'cleanAfter',
      see: [T('Two, like the first one.', 'Dos, igual que la primera.', 'Run 1 starts with [Ana, Bruno]', 'Run 2 starts with [Ana, Bruno]')],
      why: B('When the first run ended, `clean.sql` left the table empty. Before the second one, `two-members.sql` loaded its two rows on a clean table. To see it in the drawing beside, choose "after the test".', 'Cuando terminó la primera vuelta, `clean.sql` dejó la tabla vacía. Antes de la segunda, `two-members.sql` cargó sus dos filas sobre una tabla limpia. Para verlo en el dibujo de al lado, elegí «después del test».'),
      limit: B('Cleaning after protects the test that comes next. If somebody else left rows before the first run, this test would find them; cleaning before does not depend on what others did.', 'Limpiar después protege al test que sigue. Si otro hubiera dejado filas antes de la primera vuelta, este test las encontraría; limpiar antes no depende de lo que hicieron los demás.'),
      change: {
        text: B('In the second `@Sql`, remove `executionPhase` and leave `@Sql(scripts = "/clean.sql")`. Run it again.', 'En el segundo `@Sql`, sacá `executionPhase` y dejá `@Sql(scripts = "/clean.sql")`. Volvé a correr.'),
        result: B('Both runs start with `[]`, and it ends with `FAILED`. Without that attribute the two of them run before the test, in the order in which they are written: one loads, and the other one deletes what was just loaded.', 'Las dos vueltas empiezan con `[]`, y termina con `FAILED`. Sin ese atributo los dos corren antes del test, en el orden en que están escritos: uno carga, y el otro borra lo recién cargado.'),
        covered: 'cleanLast',
      },
    },
    {
      title: B('Two databases at once', 'Dos bases a la vez'),
      text: B('With two different contexts in the cache, there are two embedded databases alive in the same process. The experiment builds two without saying their name, and then two with `generateUniqueName(true)`.', 'Con dos contextos distintos en el caché, hay dos bases embebidas vivas en el mismo proceso. El experimento arma dos sin decir su nombre, y después dos con `generateUniqueName(true)`.'),
      open: ['UniqueNamesTest.java', 'TestDatabaseConfig.java'],
      predict: B('Both run the same `schema.sql`. What happens when the second one is built?', 'Las dos corren el mismo `schema.sql`. ¿Qué pasa al armar la segunda?'),
      scene: 0,
      run: 'twoAtOnce',
      see: [T('With the same name it fails; with names of their own, they do not see each other.', 'Con el mismo nombre falla; con nombres propios, no se ven entre sí.', 'Same name: ScriptStatementFailedException', 'Unique names: [Zoe] and []')],
      why: B('If you do not name it, the database is called `testdb`. The second time, that name leads to the one that already exists, and its first `CREATE TABLE` finds the table already made.', 'Si no le ponés nombre, la base se llama `testdb`. La segunda vez, ese nombre lleva a la que ya existe, y su primer `CREATE TABLE` encuentra la tabla ya hecha.'),
      limit: B('A unique name separates the databases of two contexts. The tests that share one context still share its database, and for them there is `@Sql`.', 'Un nombre único separa las bases de dos contextos. Los tests que comparten un contexto siguen compartiendo su base, y para ellos está `@Sql`.'),
    },
  ],

  takeaway: B(
    'An embedded database is born with its schema and lives as long as its context, so the tests that share it also share the rows. `@Sql` runs scripts before each test, or after it with `AFTER_TEST_METHOD`. An `@Sql` on a method replaces the one on the class.',
    'Una base embebida nace con su esquema y vive lo que vive su contexto, así que los tests que la comparten también comparten las filas. `@Sql` corre scripts antes de cada test, o después con `AFTER_TEST_METHOD`. El de un método reemplaza al de la clase.',
  ),

  source: ['Spring Framework 5.3 · Executing SQL scripts', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/testing.html#testcontext-executing-sql'],

  changed: {
    since: '6.1',
    text: B('Since Spring Framework 6.1, an `@Sql` on the class can also run once for the whole class, with the phases `BEFORE_TEST_CLASS` and `AFTER_TEST_CLASS`. By default it still runs before each test.', 'Desde Spring Framework 6.1, un `@Sql` en la clase también puede correr una sola vez para toda la clase, con las fases `BEFORE_TEST_CLASS` y `AFTER_TEST_CLASS`. Por defecto sigue corriendo antes de cada test.'),
    source: ['Spring Framework · Sql.ExecutionPhase', 'https://docs.spring.io/spring-framework/docs/current/javadoc-api/org/springframework/test/context/jdbc/Sql.ExecutionPhase.html'],
  },

  terms: [
    {
      id: 'embedded-database',
      short: B('A database that runs inside the process of your program, usually in memory. It starts with the context and disappears with it.', 'Una base que corre adentro del proceso de tu programa, en general en memoria. Arranca con el contexto y desaparece con él.'),
      more: B('`EmbeddedDatabaseBuilder` creates it and runs its scripts. Spring supports HSQL, H2 and Derby; if you do not choose one, it takes HSQL.', '`EmbeddedDatabaseBuilder` la crea y corre sus scripts. Spring admite HSQL, H2 y Derby; si no elegís una, toma HSQL.'),
      match: { en: ['embedded database', 'embedded databases'], es: ['base embebida', 'bases embebidas'] },
      see: ['data-source', 'sql-annotation'],
      scene: 0,
    },
    {
      id: 'sql-annotation',
      term: B('@Sql', '@Sql'),
      short: B('It says which SQL scripts run around a test. It goes on a method, or on the class for all its tests.', 'Dice qué scripts de SQL corren alrededor de un test. Va en un método, o en la clase para todos sus tests.'),
      more: B('By default they run before each test, and an `@Sql` on a method replaces the one on the class. If it names no script, Spring looks for a file with the name of the class, or with those of the class and the method, such as `MyTest.myMethod.sql`. If there is none, it fails.', 'Por defecto corren antes de cada test, y el de un método reemplaza al de la clase. Si no nombra ningún script, Spring busca un archivo con el nombre de la clase, o con los de la clase y el método, como `MyTest.myMethod.sql`. Si no hay, falla.'),
      match: { en: ['@Sql'], es: ['@Sql'] },
      see: ['embedded-database', 'integration-test'],
      figure: fig((t) => svg(360, 92,
        label(8, 14, t('for each test', 'para cada test'), 'gl-s') +
        box(8, 26, 96, 34, [[t('scripts', 'scripts'), 'gl-b'], t('before', 'antes')], 'gl-hot') + arrow(104, 43, 130, 43) +
        box(132, 26, 96, 34, [[t('the test', 'el test'), 'gl-b']]) + arrow(228, 43, 254, 43) +
        box(256, 26, 96, 34, [[t('scripts', 'scripts'), 'gl-b'], t('after', 'después')], 'gl-hot') +
        label(56, 78, t('by default', 'por defecto'), 'gl-s', 'middle') + label(290, 78, 'AFTER_TEST_METHOD', 'gl-s gl-m', 'middle'),
      ), B('The same three steps are repeated for each test.', 'Los mismos tres pasos se repiten para cada test.')),
    },
  ],

  quiz: [
    Q(
      B('Two tests of a class share the same context, with an embedded database and no `@Sql`. The first one adds a member and ends. What does the second one find?', 'Dos tests de una clase comparten el mismo contexto, con una base embebida y sin `@Sql`. El primero agrega un socio y termina. ¿Qué encuentra el segundo?'),
      [
        B('The empty table, because each test receives a new database', 'La tabla vacía, porque cada test recibe una base nueva'),
        B('The table with that member, because the database is the same', 'La tabla con ese socio, porque la base es la misma'),
        B('No table at all, because the database ended with the first one', 'Ninguna tabla, porque la base terminó con el primero'),
      ],
      1,
      B('The database is a bean of the context, and lives as long as it does. The schema was created once, at startup, and the rows stay until somebody deletes them.', 'La base es un bean del contexto, y vive lo que vive él. El esquema se creó una vez, al arrancar, y las filas quedan hasta que alguien las borra.'),
      [
        B('That would need another context. Being in memory does not make it new: it only means that it is not on disk.', 'Para eso haría falta otro contexto. Estar en memoria no la hace nueva: solo quiere decir que no está en el disco.'),
        null,
        B('What ended was the test, not the context. In `noScript` the second run read the table without any problem.', 'Lo que terminó fue el test, no el contexto. En `noScript` la segunda vuelta leyó la tabla sin problema.'),
      ],
      tip(
        2,
        at('In the meeting room of the club there is a whiteboard. The directors meet and write: buy nets.', 'En la sala de reuniones del club hay un pizarrón. Se reúne la comisión y escribe: comprar redes.', { room: P.L(150, 35, 340, 122), bname: P.X(320, 55, ['whiteboard', 'pizarrón'], 'dim'), board: P.L(180, 64, 280, 46), who: P.R(270, 121, ['directors', 'comisión'], 'gold', 100), note: P.R(260, 74, ['buy nets', 'comprar redes'], 'hot', 120) }),
        at('They leave and turn off the light. An hour later the coaches come into the same room.', 'Se van y apagan la luz. Una hora después, a la misma sala entran los entrenadores.', { who: P.R(270, 121, ['coaches', 'entrenadores'], 'gold', 100), ...P.Q(['What do they see on the whiteboard?', '¿Qué ven en el pizarrón?'], 'hot', 200) }),
        at('Buy nets. The meeting ended, the room did not. The room is the context, the whiteboard is its database, and each meeting is a test.', 'Comprar redes. Terminó la reunión, no la sala. La sala es el contexto, el pizarrón es su base, y cada reunión es un test.', { note: P.R(260, 74, ['buy nets', 'comprar redes'], 'bad', 120), ...P.Q(['nobody erased it', 'nadie lo borró'], 'ok', 200) }),
      ),
    ),
    Q(
      B('A class with four tests has `@Sql("/clean.sql")` over the class, and none on its methods. How many times does the script run?', 'Una clase con cuatro tests tiene `@Sql("/clean.sql")` sobre la clase, y ninguno en sus métodos. ¿Cuántas veces corre el script?'),
      [
        B('Once, before the first test of the class', 'Una vez, antes del primer test de la clase'),
        B('Four times, once before each test', 'Cuatro veces, una antes de cada test'),
        B('Eight times, once before and once after each test', 'Ocho veces, una antes y una después de cada test'),
      ],
      1,
      B('On the class, `@Sql` counts for each of its tests, and by default it runs before. That is why the second run of `classScript` did not find Zoe.', 'En la clase, `@Sql` vale para cada uno de sus tests, y por defecto corre antes. Por eso la segunda vuelta de `classScript` no encontró a Zoe.'),
      [
        B('Then the second run of `classScript` would have found Zoe, whom the first one had added.', 'Entonces la segunda vuelta de `classScript` habría encontrado a Zoe, que la agregó la primera.'),
        null,
        B('Each `@Sql` has a single phase. To run something after too, you add another one with `AFTER_TEST_METHOD`.', 'Cada `@Sql` tiene una sola fase. Para correr algo también después, se agrega otro con `AFTER_TEST_METHOD`.'),
      ],
      tip(
        2,
        at('At the entrance of the clay court there is a sign: sweep it before playing.', 'En la entrada de la cancha de polvo de ladrillo hay un cartel: barrer antes de jugar.', { sign: P.B(220, 30, 200, 40, ['sweep before playing', 'barrer antes de jugar'], 'hot'), court: P.L(40, 90, 560, 66) }),
        at('Today there are three matches on that court. The sign is only one, and it is at the entrance, not on each match.', 'Hoy hay tres partidos en esa cancha. El cartel es uno solo, y está en la entrada, no en cada partido.', { m1: P.R(100, 110, ['match 1', 'partido 1'], 'gold', 100), m2: P.R(280, 110, ['match 2', 'partido 2'], 'gold', 100), m3: P.R(460, 110, ['match 3', 'partido 3'], 'gold', 100), ...P.Q(['How many times is the court swept?', '¿Cuántas veces se barre la cancha?'], 'hot', 198) }),
        at('Three: the sign is for whoever is about to play. The entrance is the class, the sign is the @Sql, and each match is a test.', 'Tres: el cartel es para el que está por jugar. La entrada es la clase, el cartel es el @Sql, y cada partido es un test.', { s1: P.R(56, 110, '1', 'ok', 36), s2: P.R(236, 110, '2', 'ok', 36), s3: P.R(416, 110, '3', 'ok', 36), ...P.Q(['one sign, one sweep for each match', 'un cartel, una barrida por partido'], 'ok', 198) }),
      ),
    ),
    Q(
      B('The class has `@Sql({"/clean.sql", "/two-members.sql"})`. One of its tests has `@Sql("/one-member.sql")`, and there is no other annotation of scripts. What runs for that test?', 'La clase tiene `@Sql({"/clean.sql", "/two-members.sql"})`. Uno de sus tests tiene `@Sql("/one-member.sql")`, y no hay otra anotación de scripts. ¿Qué corre para ese test?'),
      [
        B('The three scripts before it, first those of the class', 'Los tres scripts antes de él, primero los de la clase'),
        B('Those of the class before it, and `/one-member.sql` after it', 'Los de la clase antes de él, y `/one-member.sql` después'),
        B('Only `/one-member.sql` before it, on the table as it is', 'Solo `/one-member.sql` antes de él, sobre la tabla como esté'),
      ],
      2,
      B('The `@Sql` of the method overrides that of the class. As `/clean.sql` does not run either, the test also finds whatever another one has left.', 'El `@Sql` del método pisa al de la clase. Como tampoco corre `/clean.sql`, el test encuentra además lo que haya dejado otro.'),
      [
        B('That is what happens when somebody asks for it with `@SqlMergeMode(MergeMode.MERGE)`. By default they are not added.', 'Eso pasa cuando alguien lo pide con `@SqlMergeMode(MergeMode.MERGE)`. Por defecto no se suman.'),
        B('The place of the annotation does not choose the moment. That is what `executionPhase` is for, and here nobody wrote it.', 'El lugar de la anotación no elige el momento. Para eso está `executionPhase`, y acá no lo escribió nadie.'),
        null,
      ],
      tip(
        2,
        at('The bar of the club has a menu for every day: soup and pasta.', 'El bar del club tiene un menú para todos los días: sopa y fideos.', { all: P.B(40, 50, 220, 90, ['every day', 'todos los días'], 'hot', ['soup, pasta', 'sopa, fideos']) }),
        at('On Friday there is another sheet, with its own menu: pizza.', 'El viernes hay otra hoja, con su propio menú: pizza.', { fri: P.B(380, 50, 220, 90, ['Friday', 'viernes'], 'gold', 'pizza'), ...P.Q(['Is there soup on Friday?', '¿El viernes hay sopa?'], 'hot', 190) }),
        at('No. The sheet of Friday replaces the other one; if you want soup, it has to be written there. The class is the menu of every day, and the method is Friday.', 'No. La hoja del viernes ocupa el lugar de la otra; si querés sopa, tiene que estar escrita ahí. La clase es el menú de todos los días, y el método es el viernes.', { all: P.B(40, 50, 220, 90, ['every day', 'todos los días'], 'dim', ['soup, pasta', 'sopa, fideos']), fri: P.B(380, 50, 220, 90, ['Friday', 'viernes'], 'ok', 'pizza'), ...P.Q(['the closest one replaces', 'la más cercana reemplaza'], 'ok', 190) }),
      ),
    ),
  ],
}));

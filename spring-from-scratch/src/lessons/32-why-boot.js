/* 32 What Spring Boot adds: the same application twice, with everything written by hand and with Boot.
   Boot is not another framework: it takes decisions by default over the same container. Its main
   annotation is three, and one of them depends on the package where the main class lives. */
SPRING_LESSON('why-boot', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('The same container, with less written by you.', 'El mismo contenedor, con menos cosas escritas por vos.'),

  scenes: [
    F(
      B('Everything written by hand', 'Todo escrito a mano'),
      [
        M('`FeeService` counts the unpaid fees and collects them. That is the club\'s work. To do it, it needs a `JdbcTemplate`, a property and transactions.', '`FeeService` cuenta las cuotas impagas y las cobra. Ese es el trabajo del club. Para hacerlo necesita un `JdbcTemplate`, una propiedad y transacciones.', { mark: ['fee:3', 'fee:4', 'fee:5'], at: 'fee' }),
        M('None of that appears by itself. `HandMadeConfig` declares a `DataSource`, which gives the connections to the database, and a template that uses it.', 'Nada de eso aparece solo. `HandMadeConfig` declara un `DataSource`, que da las conexiones a la base de datos, y un template que lo usa.', { go: ['dataSource', 'hand:6', 'slot-ds', 'green'], add: [['bean', 'ds', 332, 146, 185, 'dataSource', 'DataSource', B('by hand', 'a mano')], ['bean', 'jdbc', 332, 238, 185, 'jdbcTemplate', 'JdbcTemplate', B('by hand', 'a mano')], ['inject', 424, 204, 424, 235]], mark: ['hand:6', 'hand:7'], at: 'jdbc' }),
        M('Transactions take two more lines: the transaction manager, and the annotation that turns them on.', 'Las transacciones llevan dos líneas más: el transaction manager, y la anotación que las habilita.', { go: ['transactionManager', 'hand:8', 'slot-tx', 'green'], add: [['bean', 'tx', 526, 146, 185, 'transactionManager', 'PlatformTransactionManager', B('by hand', 'a mano')]], mark: ['hand:4', 'hand:8'], at: 'tx' }),
        M('The scan on the second line finds the service. It receives its template, and a property from the file named on the third line. Its proxy stands in front of it.', 'El recorrido de la segunda línea encuentra el servicio. Recibe su template y la propiedad del archivo que nombra la tercera línea, y queda detrás de su proxy.', { go: ['feeService', 'fee:1', 'slot-fee', 'green'], add: [['bean', 'service', 352, 362, 339, 'feeService', 'FeeService'], ['ring', 'proxy', 334, 336, 375, 98, 'proxy'], ['inject', 424, 296, 424, 359]], mark: ['hand:2', 'hand:3'], at: 'service' }),
      ],
      B('Nothing here is wrong, and everything is in view. But almost none of it is about the club: another application with a database would write the same lines again.', 'Acá no hay nada mal, y está todo a la vista. Pero casi nada habla del club: otra aplicación con una base de datos volvería a escribir las mismas líneas.'),
    ),
    F(
      B('The same application, with Boot', 'La misma aplicación, con Boot'),
      [
        M('One annotation and a `main`: `SpringApplication.run` creates the context. Here it has the same class as the one made by hand: it is still the Spring container.', 'Una anotación y un `main`: `SpringApplication.run` crea el contexto. Acá es de la misma clase que el hecho a mano: sigue siendo el contenedor de Spring.', { go: ['run', 'app:4', 'container', 'green'], mark: ['app:1', 'app:4', 'container'], at: 'app' }),
        M('Among the libraries there are a database, H2, and the JDBC part of Spring. Boot sees them and declares the `DataSource` and the template. Those two methods are no longer needed.', 'Entre las bibliotecas hay una base de datos, H2, y la parte de JDBC de Spring. Boot las ve y declara el `DataSource` y el template. Esos dos métodos ya no hacen falta.', { go: ['dataSource', 'app:1', 'slot-ds', 'blue'], add: [['bean', 'ds', 332, 146, 185, 'dataSource', 'DataSource', 'Boot'], ['bean', 'jdbc', 332, 238, 185, 'jdbcTemplate', 'JdbcTemplate', 'Boot'], ['inject', 424, 204, 424, 235], ['gone', 41, 340, 258, 16], ['gone', 41, 357, 258, 16]], mark: ['hand:6', 'hand:7'], at: 'jdbc' }),
        M('With a `DataSource` in the container, it also declares the transaction manager and turns transactions on. Two more lines leave.', 'Con un `DataSource` en el contenedor, declara también el transaction manager y habilita las transacciones. Se van dos líneas más.', { go: ['transactionManager', 'app:1', 'slot-tx', 'blue'], add: [['bean', 'tx', 526, 146, 185, 'transactionManager', 'PlatformTransactionManager', 'Boot'], ['gone', 41, 306, 258, 16], ['gone', 41, 374, 258, 16]], mark: ['hand:4', 'hand:8'], at: 'tx' }),
        M('The scan comes inside the annotation, and Boot reads `application.properties` without being asked. `FeeService` goes in without a single change, and nothing is left of `HandMadeConfig`.', 'El recorrido viene adentro de la anotación, y Boot lee `application.properties` sin que se lo pidas. `FeeService` entra, sin una letra cambiada, y de `HandMadeConfig` no queda nada.', { go: ['feeService', 'app:1', 'slot-fee', 'green'], add: [['bean', 'service', 352, 362, 339, 'feeService', 'FeeService'], ['ring', 'proxy', 334, 336, 375, 98, 'proxy'], ['inject', 424, 296, 424, 359], ['gone', 41, 255, 258, 16], ['gone', 41, 272, 258, 16], ['gone', 41, 289, 258, 16], ['gone', 41, 323, 258, 16], ['gone', 41, 391, 258, 16]], mark: ['hand:2', 'hand:3'], at: 'service' }),
      ],
      B('Boot decides what you did not write, and what it declares are beans like any other. But its decision may not be the one you wanted: you can change it.', 'Boot decide lo que no escribiste, y lo que declara son beans como cualquier otro. Que haya decidido no quiere decir que haya acertado lo que querías: sus decisiones se pueden cambiar.'),
    ),
    F(
      B('Three annotations in one, and a package', 'Tres anotaciones en una, y un paquete'),
      [
        M('Open `@SpringBootApplication`: it has three annotations on top. The first one, `@SpringBootConfiguration`, is a `@Configuration`: the main class can hold recipes, and it is a bean too.', 'Abrí `@SpringBootApplication`: tiene tres anotaciones arriba. La primera, `@SpringBootConfiguration`, es una `@Configuration`: la clase principal puede tener recetas, y también es un bean.', { go: ['clubApplication', 'main:1', 'slot-main', 'green'], add: [['bean', 'main-bean', 395, 146, 310, 'clubApplication', 'ClubApplication']], mark: ['annotation:1'], at: 'main-bean' }),
        M('The second one, `@EnableAutoConfiguration`, brings the beans that Boot declares. To choose these, Boot looked at the libraries, not at your packages.', 'La segunda, `@EnableAutoConfiguration`, es la que trae los beans de Boot. Para elegir estos miró las bibliotecas, no tus paquetes.', { go: ['jdbcTemplate', 'annotation:2', 'slot-boot', 'blue'], add: [['bean', 'boot-bean', 395, 232, 310, 'jdbcTemplate', B('and the other beans of Boot', 'y los demás beans de Boot'), 'Boot']], mark: ['annotation:2'], at: 'boot-bean' }),
        M('The third one is `@ComponentScan`, with no package written. It starts from the package of the main class and goes down: that is how it finds `FeeService`.', 'La tercera es `@ComponentScan`, sin ningún paquete escrito. Sale del paquete de la clase principal y baja: así encuentra a `FeeService`.', { go: [B('scan', 'recorrido'), 'main', 'fees', 'blue'], add: [['bean', 'fee-bean', 395, 318, 310, 'feeService', 'FeeService']], mark: ['annotation:3', 'fees'], at: 'fee-bean' }),
        M('Now move the main class to `start`, the package beside it. The scan starts from there and `FeeService` is left out. The beans that Boot declares are still there, and the application starts with no error.', 'Ahora mudá la clase principal a `start`, el paquete de al lado. El recorrido sale de ahí y `FeeService` queda afuera. Los beans de Boot siguen estando, y la aplicación arranca sin quejarse.', { go: ['ClubApplication', 'main', 'start', 'orange'], add: [['gone', 47, 230, 276, 51], ['card', 47, 389, 276, 48, 'ClubApplication', '@SpringBootApplication', 'orange'], ['gone', 393, 316, 314, 60]], mark: ['start', 'boot-bean'], at: 'fee-bean' }),
      ],
      B('Put the main class in the package that is above all the others. An application that starts has not always found all your classes: it only means that no other bean asked for the missing ones.', 'Poné la clase principal en el paquete que está arriba de todos los demás. Que la aplicación arranque no prueba que haya encontrado tus clases: solo prueba que nadie las echó en falta.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('WHAT SPRING BOOT ADDS', 'QUÉ AGREGA SPRING BOOT');
    const byHand = t('by hand', 'a mano');
    // The configuration written by hand, with the lines that are no longer needed crossed out.
    const hand = (y, off = []) => k.code('hand', 35, y, 270, 'HandMadeConfig.java', ['@Configuration', '@ComponentScan(...)', '@PropertySource(...)', '@EnableTransactionManagement', 'class HandMadeConfig {', '  @Bean dataSource() ...', '  @Bean jdbcTemplate(...) ...', '  @Bean transactionManager(...) ...', '}'], {
      off,
      info: t('The configuration without Boot, shortened. The lab has the whole class.', 'La configuración sin Boot, abreviada. El laboratorio tiene la clase entera.'),
      lines: {
        2: t('Where to look for the classes of the club.', 'Dónde buscar las clases del club.'),
        3: t('Which file to read: application.properties.', 'Qué archivo leer: application.properties.'),
        4: t('Turns @Transactional on.', 'Habilita @Transactional.'),
        6: t('An H2 database in memory, with its two scripts.', 'Una base H2 en memoria, con sus dos scripts.'),
        7: t('The template, over that DataSource.', 'El template, sobre ese DataSource.'),
        8: t('Who opens and closes the transactions of that DataSource.', 'Quien abre y cierra las transacciones de ese DataSource.'),
      },
    });
    const slots = () =>
      k.bean('slot-ds', 332, 146, 185, 'dataSource', '', { state: 'ghost', info: t('Somebody has to declare it.', 'Alguien lo tiene que declarar.') }) +
      k.bean('slot-jdbc', 332, 238, 185, 'jdbcTemplate', '', { state: 'ghost', info: t('Somebody has to declare it.', 'Alguien lo tiene que declarar.') }) +
      k.bean('slot-tx', 526, 146, 185, 'transactionManager', '', { state: 'ghost', info: t('Somebody has to declare it.', 'Alguien lo tiene que declarar.') }) +
      k.bean('slot-fee', 352, 362, 339, 'feeService', '', { state: 'ghost', info: t('The place of the service of the club.', 'El lugar del servicio del club.') });

    if (step === 0) {
      let s = k.heading(title, t('Without Boot, somebody writes each piece.', 'Sin Boot, cada pieza la escribe alguien.')) + k.moment('start');
      s += hand(96);
      s += k.code('fee', 35, 300, 270, 'FeeService.java', ['@Service', 'class FeeService {', '  FeeService(JdbcTemplate jdbc,', '      @Value(...) String club)', '  @Transactional void pay(int id)', '}'], { info: t('The only class here that is about the club.', 'La única clase de acá que habla del club.') });
      s += k.container('container', 318, 122, 407, 324);
      return s + slots();
    }

    if (step === 1) {
      const took = k.value('took', 'none'), touched = k.state.took !== undefined;
      const level = ['none', 'data', 'tx', 'all'].indexOf(took);
      const claims = [
        t('You write everything, and Boot steps aside.', 'Escribís todo, y Boot se hace a un lado.'),
        t('The data: two methods fewer.', 'Los datos: dos métodos menos.'),
        t('And transactions: four lines fewer.', 'Y las transacciones: cuatro líneas menos.'),
        t('Only the classes of the club are left.', 'Quedan solo las clases del club.'),
      ];
      let s = k.heading(title, touched ? claims[level] : t('With Boot, one annotation replaces them.', 'Con Boot, las reemplaza una anotación.')) + k.moment('start');
      s += k.code('app', 35, 96, 270, 'ClubApplication.java', ['@SpringBootApplication', 'class ClubApplication {', '  // main', '  SpringApplication.run(...)', '}'], {
        info: t('The main class, shortened. It declares no bean.', 'La clase principal, abreviada. No declara ningún bean.'),
        lines: { 4: t('Creates the context, starts it and returns it.', 'Crea el contexto, lo arranca y lo devuelve.') },
      });
      s += hand(228, level === 3 ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : [...(level > 0 ? [6, 7] : []), ...(level > 1 ? [4, 8] : [])]);
      s += k.container('container', 318, 122, 407, 324);
      if (!touched) s += slots();
      else {
        const data = level > 0 ? 'Boot' : byHand, tx = level > 1 ? 'Boot' : byHand;
        const who = (tag) => (tag === 'Boot' ? t('Declared by Boot, because of the libraries that it found.', 'Lo declaró Boot, por las bibliotecas que encontró.') : t('Declared by a method of yours.', 'Lo declaró un método tuyo.'));
        s += k.bean('ds', 332, 146, 185, 'dataSource', 'DataSource', { scope: data, info: who(data) });
        s += k.bean('jdbc', 332, 238, 185, 'jdbcTemplate', 'JdbcTemplate', { scope: data, info: who(data) });
        s += k.bean('tx', 526, 146, 185, 'transactionManager', 'PlatformTransactionManager', { scope: tx, info: who(tx) });
        s += k.ring('proxy', 334, 336, 375, 98, 'proxy');
        s += k.bean('service', 352, 362, 339, 'feeService', 'FeeService', { info: t('The same class in the four cases.', 'La misma clase en los cuatro casos.') });
        s += k.inject(424, 204, 424, 235) + k.inject(424, 296, 424, 359);
      }
      k.toggle('took', 'What you stop writing', 'Lo que dejás de escribir', [['none', 'Nothing', 'Nada'], ['data', 'The data', 'Los datos'], ['tx', 'And transactions', 'Y las transacciones'], ['all', 'Everything', 'Todo']], took);
      return s;
    }

    const place = k.value('place', 'app'), touched = k.state.place !== undefined, moved = place === 'start';
    // A package is a drawer of the club: orange when the scan opens it, dashed when it does not.
    const drawer = (id, x, y, w, h, name, open, classes, info) => {
      k.details(id, info);
      return `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${name}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${open ? C.amber : C.panel}" fill-opacity="${open ? 0.3 : 0.7}" stroke="${open ? C.orange : C.line}" stroke-width="${open ? 2 : 1.5}" ${open ? '' : 'stroke-dasharray="5 5"'}/>${k.mono(x + 12, y + 17, name, 11.5, open ? C.orange : C.muted, 'start', 'font-weight="700"')}${classes ? k.mono(x + 12, y + 37, classes, 11.5, C.ink) : ''}</g>`;
    };
    let s = k.heading(title, moved ? t('In another package, the club is left out.', 'En otro paquete, el club queda afuera.') : t('One annotation, three jobs.', 'Una anotación, tres trabajos.')) + k.moment('start');
    s += k.code('annotation', 35, 96, 300, 'SpringBootApplication.java', ['@SpringBootConfiguration', '@EnableAutoConfiguration', '@ComponentScan', '@interface SpringBootApplication'], {
      color: C.blue,
      info: t('The annotation, in the code of Boot, shortened.', 'La anotación, en el código de Boot, abreviada.'),
      lines: {
        1: t('A @Configuration with a name of its own, so that the tests of Boot can find it.', 'Una @Configuration con nombre propio, para que los tests de Boot la puedan encontrar.'),
        2: t('Brings the beans of Boot.', 'Trae los beans de Boot.'),
        3: t('Finds your classes, from the package of the main class down.', 'Encuentra tus clases, del paquete de la clase principal para abajo.'),
      },
    });
    s += drawer('app', 35, 206, 300, 148, 'club.lab32.app', !moved, '', t('The package of the application.', 'El paquete de la aplicación.'));
    if (!moved) s += k.code('main', 47, 230, 276, 'ClubApplication.java', ['@SpringBootApplication'], { info: t('The main class, in the package that is above the others.', 'La clase principal, en el paquete que está arriba de los demás.') });
    s += drawer('fees', 47, 292, 276, 50, 'app.fees', !moved, 'FeeService', t('A package inside app, with the service of the club.', 'Un paquete adentro de app, con el servicio del club.'));
    s += drawer('start', 35, 364, 300, 80, 'club.lab32.start', moved, '', t('A package beside app, not above it.', 'Un paquete al lado de app, no arriba.'));
    if (moved) s += k.code('main', 47, 388, 276, 'ClubApplication.java', ['@SpringBootApplication'], { info: t('The same class, in another package.', 'La misma clase, en otro paquete.') });
    s += k.container('container', 375, 122, 350, 270);
    if (touched) {
      s += k.bean('main-bean', 395, 146, 310, 'clubApplication', 'ClubApplication', { info: t('The main class is a bean too.', 'La clase principal también es un bean.') });
      s += k.bean('boot-bean', 395, 232, 310, 'jdbcTemplate', t('and the other beans of Boot', 'y los demás beans de Boot'), { scope: 'Boot', info: t('They are there in both cases.', 'Están en los dos casos.') });
      s += k.bean('fee-bean', 395, 318, 310, 'feeService', moved ? t('not found', 'no lo encontró') : 'FeeService', { state: moved ? 'ghost' : '', info: moved ? t('The scan did not go through its package.', 'El recorrido no pasó por su paquete.') : t('Found by the scan.', 'Lo encontró el recorrido.') });
    } else {
      s += k.bean('slot-main', 395, 146, 310, t('the main class', 'la clase principal'), '', { state: 'ghost', info: t('What the first annotation gives.', 'Lo que da la primera anotación.') });
      s += k.bean('slot-boot', 395, 232, 310, t('what Boot decides', 'lo que decide Boot'), '', { state: 'ghost', info: t('What the second annotation gives.', 'Lo que da la segunda anotación.') });
      s += k.bean('slot-fee', 395, 318, 310, t('what you write', 'lo que escribís'), '', { state: 'ghost', info: t('What the third annotation gives.', 'Lo que da la tercera anotación.') });
    }
    k.toggle('place', 'Package of the main class', 'Paquete de la clase principal', [['app', 'club.lab32.app', 'club.lab32.app'], ['start', 'club.lab32.start', 'club.lab32.start']], place);
    return s;
  },

  experiment: B('In the second scene, stop writing things one group at a time: do the beans change, or only who declared them? In the third one, move the main class.', 'En la segunda escena, dejá de escribir de a un grupo por vez: ¿cambian los beans, o cambia solo quién los declaró? En la tercera, mudá la clase principal.'),

  lab: [
    {
      title: B('The application, by hand', 'La aplicación, a mano'),
      text: B('Open `FeeService` and see what it needs. Then open `HandMadeConfig` and find what gives it each thing. The experiment starts a container with that configuration and asks it for the service.', 'Abrí `FeeService` y mirá qué necesita. Después abrí `HandMadeConfig` y buscá quién le da cada cosa. El experimento arranca un contenedor con esa configuración y le pide el servicio.'),
      open: ['FeeService.java', 'HandMadeConfig.java'],
      predict: B('How many lines of `HandMadeConfig` would you change to use it in an application that is not about a club?', '¿Cuántas líneas de `HandMadeConfig` cambiarías para usarla en una aplicación que no sea de un club?'),
      scene: 0,
      run: 'byHand',
      see: [T('The class of the context, the report of the service, and who declared each piece.', 'La clase del contexto, el informe del servicio, y quién declaró cada pieza.', 'Context: AnnotationConfigApplicationContext', 'Club Norte, unpaid fees: 3', 'dataSource, declared by: the club', 'jdbcTemplate, declared by: the club', 'transactionManager, declared by: the club', 'Is feeService behind a proxy? true')],
      why: B('Only the package of the scan names the club. The rest is what any application with a database needs: a `DataSource`, a template, a transaction manager, and the annotation that turns transactions on.', 'Solo el paquete del recorrido nombra al club. El resto es lo que necesita cualquier aplicación con una base de datos: un `DataSource`, un template, un transaction manager, y la anotación que habilita las transacciones.'),
      limit: B('It works, and with one application it is not much. The cost comes with the tenth one, or on the day that one of those lines is forgotten.', 'Funciona, y con una sola aplicación no es tanto. El costo llega con la décima, o el día que alguien se olvida de una de esas líneas.'),
    },
    {
      title: B('The same service, with Boot', 'El mismo servicio, con Boot'),
      text: B('`ClubApplication` has one annotation and a `main`. The experiment starts it with `SpringApplication.run`, as the `main` does, and asks the same questions as before. In your IDE, put a breakpoint on the line `show(context)` of this method and run it with Debug.', '`ClubApplication` tiene una anotación y un `main`. El experimento la arranca con `SpringApplication.run`, como hace el `main`, y le hace las mismas preguntas que antes. En tu IDE, poné un breakpoint en la línea `show(context)` de este método y correlo con Debug.'),
      open: ['ClubApplication.java', 'WhyBootTest.java'],
      predict: B('Of the six lines of the previous step, which ones will change?', 'De las seis líneas del paso anterior, ¿cuáles van a cambiar?'),
      scene: 1,
      run: 'withBoot',
      see: [
        T('Three: the lines that say who declared each piece. The context has the same class.', 'Tres: las que dicen quién declaró cada pieza. El contexto es de la misma clase.', 'Context: AnnotationConfigApplicationContext', 'Club Norte, unpaid fees: 3', 'dataSource, declared by: Spring Boot', 'jdbcTemplate, declared by: Spring Boot', 'transactionManager, declared by: Spring Boot', 'Is feeService behind a proxy? true'),
        I('The variable `dataSource` is a `HikariDataSource`. Nobody in the club wrote that name: Boot chose it.', 'La variable `dataSource` es un `HikariDataSource`. Ese nombre no lo escribió nadie en el club: lo eligió Boot.'),
      ],
      why: B('In `pom.xml` there are H2 and the JDBC part of Spring. Boot found them, declared the pieces that go with them, and loaded `schema.sql`, `data.sql` and `application.properties` without being asked. The names of those files are its convention.', 'En `pom.xml` están H2 y la parte de JDBC de Spring. Boot las encontró, declaró las piezas que van con ellas, y cargó `schema.sql`, `data.sql` y `application.properties` sin que nadie se lo pidiera. Los nombres de esos archivos son su convención.'),
      limit: B('The same answers do not mean the same objects. `HikariDataSource` is a pool: it keeps connections open and lends them. In `HandMadeConfig` nobody had asked for one.', 'Las mismas respuestas no quieren decir los mismos objetos. `HikariDataSource` es un pool: mantiene conexiones abiertas y las presta. En `HandMadeConfig` nadie había pedido uno.'),
    },
    {
      title: B('Open the annotation', 'Abrir la anotación'),
      text: B('The experiment asks `@SpringBootApplication` which annotations it has on top. In your IDE you can see the same with Ctrl or Cmd and a click on it, in `ClubApplication`.', 'El experimento le pregunta a `@SpringBootApplication` qué anotaciones tiene arriba. En tu IDE podés ver lo mismo con Ctrl o Cmd y un clic encima, en `ClubApplication`.'),
      open: ['ClubApplication.java', 'WhyBootTest.java'],
      predict: B('`ClubApplication` works as a configuration class. Will `@Configuration` be among the annotations that it has on top?', '`ClubApplication` funciona como clase de configuración. ¿`@Configuration` va a estar entre las anotaciones que tiene arriba?'),
      scene: 2,
      run: 'threeInOne',
      see: [
        T('Not directly: it is one level further up.', 'Directamente no: está un nivel más arriba.', 'On top of @SpringBootApplication:', '@SpringBootConfiguration? true', '@EnableAutoConfiguration? true', '@ComponentScan? true', '@Configuration? false', 'On top of @SpringBootConfiguration:', '@Configuration? true'),
        I('Over `public @interface SpringBootApplication` you see the three, and four of Java, which say how the annotation is used.', 'Arriba de `public @interface SpringBootApplication` ves las tres, y cuatro de Java, que dicen cómo se usa la anotación.'),
      ],
      why: B('`@SpringBootConfiguration` marks the class as a configuration, `@EnableAutoConfiguration` brings what Boot decides, and `@ComponentScan` finds your classes. They go together so often that Boot gave them one name.', '`@SpringBootConfiguration` marca la clase como configuración, `@EnableAutoConfiguration` trae lo que decide Boot, y `@ComponentScan` encuentra tus clases. Van juntas tan seguido que Boot les puso un solo nombre.'),
      limit: B('Knowing the three names does not say yet how Boot chooses what to declare. That is the subject of auto-configuration.', 'Saber los tres nombres todavía no dice cómo elige Boot lo que declara. Ese es el tema de la auto-configuración.'),
    },
    {
      title: B('Take one away', 'Sacarle una'),
      text: B('`TwoOfThree`, at the end of the test class, has two of the three: `@EnableAutoConfiguration` is missing. As it lives in the package of the test, it says from which package to scan.', '`TwoOfThree`, al final de la clase de test, tiene dos de las tres: falta `@EnableAutoConfiguration`. Como vive en el paquete del test, dice de qué paquete sale el recorrido.'),
      open: ['WhyBootTest.java', 'FeeService.java'],
      predict: B('Will the application start? And if it does not, who will complain first?', '¿La aplicación va a arrancar? Y si no arranca, ¿quién se va a quejar primero?'),
      scene: 1,
      run: 'withoutAutoConfiguration',
      see: [T('It does not start: the scan found the service, and nobody declared its template.', 'No arranca: el recorrido encontró el servicio, y nadie declaró su template.', 'It does not start: NoSuchBeanDefinitionException', 'Asked for by: feeService', 'Missing: JdbcTemplate')],
      why: B('H2 and the JDBC part of Spring are still among the libraries. But without `@EnableAutoConfiguration` nobody looks at them, and a library alone declares no bean.', 'H2 y la parte de JDBC de Spring siguen estando entre las bibliotecas. Pero sin `@EnableAutoConfiguration` nadie las mira, y una biblioteca sola no declara ningún bean.'),
      limit: B('It failed because `FeeService` asks for the template. If the class had needed nothing from Boot, the application would have started, and you would not have noticed.', 'Falló porque `FeeService` pide el template. Con una clase que no pidiera nada de Boot, habría arrancado, y no te habrías enterado.'),
      change: {
        text: B('In the test class, write `@EnableAutoConfiguration` on top of `TwoOfThree` and run it again.', 'En la clase de test, escribí `@EnableAutoConfiguration` arriba de `TwoOfThree` y volvé a correr.'),
        result: B('It ends with `FAILED`, because the assertion expected an exception and the application started. With the three annotations it works as with `@SpringBootApplication`.', 'Termina con `FAILED`, porque la aserción esperaba una excepción y la aplicación arrancó. Con las tres anotaciones funciona como con `@SpringBootApplication`.'),
        covered: 'threeAnnotations',
      },
    },
    {
      title: B('Move the main class', 'Mudar la clase principal'),
      text: B('`MovedApplication` is the main class as it would be in another package: `club.lab32.start`. Its annotation is the same. Compare its package with the package of `FeeService`.', '`MovedApplication` es la clase principal como quedaría en otro paquete: `club.lab32.start`. Su anotación es la misma. Mirá dónde está con respecto a `FeeService`.'),
      open: ['MovedApplication.java', 'ClubApplication.java'],
      predict: B('Which of the two beans will be missing, `jdbcTemplate` or `feeService`? And will the startup fail?', '¿Cuál de los dos beans va a faltar, `jdbcTemplate` o `feeService`? ¿Y va a fallar el arranque?'),
      scene: 2,
      run: 'movedApplication',
      see: [T('The template is there, the service of the club is not, and there is no error.', 'El de Boot está, el del club no, y no hay ningún error.', 'Is there a jdbcTemplate? true', 'Is there a feeService? false')],
      why: B('The scan starts from the package of the main class and goes down. `club.lab32.app` is beside `start`, so nobody goes through it. Boot chose the template by looking at the libraries, which did not move.', 'El recorrido sale del paquete de la clase principal y baja. `club.lab32.app` está al lado de `start`, así que nadie pasa por ahí. El template lo eligió Boot mirando las bibliotecas, que no se mudaron.'),
      limit: B('Writing the package solves the scan, but there are other things that Boot also looks for from the package of the main class. Leaving it above the others solves them all.', 'Escribir el paquete arregla el recorrido, pero hay otras cosas que Boot también busca desde el paquete de la clase principal. Dejarla arriba de los demás las arregla todas.'),
      change: {
        text: B('In `MovedApplication`, write `@SpringBootApplication(scanBasePackages = "club.lab32.app")` and run it again.', 'En `MovedApplication`, escribí `@SpringBootApplication(scanBasePackages = "club.lab32.app")` y volvé a correr.'),
        result: B('Both answers are `true`, and it ends with `FAILED` because the assertion expects `feeService` to be missing. That attribute is the `basePackages` of the `@ComponentScan` that it has inside.', 'Las dos respuestas son `true`, y termina con `FAILED` porque la aserción espera que falte `feeService`. Ese atributo es el `basePackages` del `@ComponentScan` que tiene adentro.'),
        covered: 'movedWithPackage',
      },
    },
  ],

  takeaway: B(
    'Spring Boot is not another framework: it takes default decisions on top of the Spring container, and declares the beans that you did not write. `@SpringBootApplication` is a configuration, the auto-configuration and a scan, and that scan starts from the package of the main class.',
    'Spring Boot no es otro framework: decide por defecto sobre el contenedor de Spring, y declara los beans que no escribiste. `@SpringBootApplication` es una configuración, la auto-configuración y un recorrido, y ese recorrido sale del paquete de la clase principal.',
  ),

  source: ['Spring Boot 2.5 · Using the @SpringBootApplication annotation', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/using.html#using.using-the-springbootapplication-annotation'],

  terms: [
    {
      id: 'spring-boot',
      short: B('A layer over Spring that takes decisions by default: it looks at your libraries and your properties, and declares the beans that usually go with them.', 'Una capa sobre Spring que toma decisiones por defecto: mira tus bibliotecas y tus propiedades, y declara los beans que suelen ir con ellas.'),
      more: B('The container is still the Spring one, and no code is generated. Boot also groups the libraries that go together, and can pack the application in a file that starts by itself, with its web server inside.', 'El contenedor es el de Spring, y no se genera código. Boot además agrupa las bibliotecas que van juntas, y puede empaquetar la aplicación en un archivo que arranca solo, con su servidor web adentro.'),
      match: { en: ['Spring Boot', 'Boot'], es: ['Spring Boot', 'Boot'] },
      see: ['spring-boot-application', 'auto-configuration', 'starter'],
      scene: 1,
    },
    {
      id: 'spring-boot-application',
      term: B('@SpringBootApplication', '@SpringBootApplication'),
      short: B('The annotation of the main class. It is three in one: `@SpringBootConfiguration`, `@EnableAutoConfiguration` and `@ComponentScan`.', 'La anotación de la clase principal. Son tres en una: `@SpringBootConfiguration`, `@EnableAutoConfiguration` y `@ComponentScan`.'),
      more: B('The main class goes in the package that is above the others, because its scan starts from there. `scanBasePackages` says another one.', 'La clase principal va en el paquete que está arriba de los demás, porque su recorrido sale de ahí. Con `scanBasePackages` se dice otro.'),
      match: { en: ['@SpringBootApplication', '@SpringBootConfiguration'], es: ['@SpringBootApplication', '@SpringBootConfiguration'] },
      see: ['spring-boot', 'component-scanning', 'auto-configuration'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('What does Spring Boot add to an application that already used Spring?', '¿Qué le agrega Spring Boot a una aplicación que ya usaba Spring?'),
      [
        B('A container of its own, which takes the place of the Spring container', 'Un contenedor propio, que toma el lugar del de Spring'),
        B('Default decisions, taken on top of the same Spring container', 'Decisiones por defecto, tomadas sobre el mismo contenedor de Spring'),
        B('Configuration classes that it writes in your project at startup', 'Clases de configuración que Boot escribe en tu proyecto al arrancarlo'),
      ],
      1,
      B('Boot looks at the libraries and declares what usually goes with them. The beans, the context and the injection work as they always did.', 'Boot mira las bibliotecas y declara lo que suele ir con ellas. Los beans, el contexto y la inyección son los de siempre.'),
      [
        B('In the lab the two contexts had the same class, `AnnotationConfigApplicationContext`, with Boot and without it.', 'En el laboratorio los dos contextos eran de la misma clase, `AnnotationConfigApplicationContext`, con Boot y sin él.'),
        null,
        B('Its configuration classes come already written in its libraries. No file appears in your project.', 'Sus clases de configuración ya vienen escritas en sus bibliotecas. En tu proyecto no aparece ningún archivo.'),
      ],
      tip(
        2,
        at('Ana rents flat A, which is empty. She buys a bed, a table and a lamp, and then she brings her books.', 'Ana alquila el departamento A, que está vacío. Compra una cama, una mesa y una lámpara, y después lleva sus libros.', { la: P.L(40, 50, 260, 100), na: P.X(170, 40, ['flat A', 'departamento A'], 'dim'), a1: P.R(55, 65, ['bed', 'cama'], 'gold', 70), a2: P.R(135, 65, ['table', 'mesa'], 'gold', 70), a3: P.R(215, 65, ['lamp', 'lámpara'], 'gold', 70), a4: P.R(115, 110, ['books', 'libros'], 'gold', 110) }),
        at('Bruno rents flat B, on the same floor and with the same plan. It comes furnished: Bruno only brings the books.', 'Bruno alquila el departamento B, en el mismo piso y con el mismo plano. Viene amueblado: Bruno lleva solo los libros.', { lb: P.L(340, 50, 260, 100), nb: P.X(470, 40, ['flat B', 'departamento B'], 'dim'), b1: P.R(355, 65, ['bed', 'cama'], 'hot', 70), b2: P.R(435, 65, ['table', 'mesa'], 'hot', 70), b3: P.R(515, 65, ['lamp', 'lámpara'], 'hot', 70), b4: P.R(415, 110, ['books', 'libros'], 'gold', 110), ...P.Q(['What is different between A and B?', '¿En qué se diferencian A y B?'], 'hot', 190) }),
        at('In who chose the furniture. The walls are the same, and if Bruno brings a table, that one is used. The flat is the container, and the furniture is what Boot declares.', 'En quién eligió los muebles. Las paredes son iguales, y si Bruno lleva una mesa, se usa esa. El departamento es el contenedor, y los muebles son lo que declara Boot.', { b1: P.R(355, 65, ['bed', 'cama'], 'ok', 70), b2: P.R(435, 65, ['table', 'mesa'], 'ok', 70), b3: P.R(515, 65, ['lamp', 'lámpara'], 'ok', 70), ...P.Q(['the same flat, already furnished', 'el mismo departamento, ya amueblado'], 'ok', 190) }),
      ),
    ),
    Q(
      B('You move the class with `@SpringBootApplication` to a package beside the package of your services. The application starts, but your services are not there. Why?', 'Mudás la clase con `@SpringBootApplication` a un paquete al lado del de tus servicios. La aplicación arranca, pero tus servicios no están. ¿Por qué?'),
      [
        B('The scan starts from the package of that class, and only goes down', 'El recorrido sale del paquete de esa clase, y solo va para abajo'),
        B('Auto-configuration was turned off when the package changed', 'La auto-configuración se apagó al cambiar de paquete'),
        B('With Boot, your services are declared with a method in that class', 'Con Boot, tus servicios se declaran con un método en esa clase'),
      ],
      0,
      B('It is the `@ComponentScan` that the annotation has inside, with no package written. The main class goes above the others, or you say the package with `scanBasePackages`.', 'Es el `@ComponentScan` que la anotación tiene adentro, sin ningún paquete escrito. La clase principal va arriba de las demás, o decís el paquete con `scanBasePackages`.'),
      [
        null,
        B('In the experiment `movedApplication` the `jdbcTemplate` was still there: what Boot declares was not lost.', 'En el experimento `movedApplication` el `jdbcTemplate` seguía estando: lo que declara Boot no se fue.'),
        B('`ClubApplication` has no `@Bean` method, and `FeeService` was a bean all the same, because of its `@Service`.', '`ClubApplication` no tiene ningún método `@Bean`, y `FeeService` fue un bean igual, por su `@Service`.'),
      ],
      tip(
        2,
        at('In the gym, the coach calls the team out loud, with no microphone. The three players who are in the gym come over.', 'En el gimnasio, quien entrena llama al equipo en voz alta, sin micrófono. Vienen las tres personas que están en el gimnasio.', { gym: P.L(40, 50, 330, 100), gname: P.X(205, 40, ['gym, lights on', 'gimnasio, con luz'], 'dim'), coach: P.R(55, 87, ['coach', 'entrena'], 'hot', 75), p1: P.R(160, 87, '7', 'gold', 55), p2: P.R(225, 87, '9', 'gold', 55), p3: P.R(290, 87, '10', 'gold', 55) }),
        at('Today the coach calls from the office, next door. There is light there too. The team is still in the gym.', 'Hoy llama desde la oficina, que está al lado. Ahí también hay luz. El equipo sigue en el gimnasio.', { office: P.L(410, 50, 190, 100), oname: P.X(505, 40, ['office, lights on', 'oficina, con luz'], 'dim'), coach: P.R(467, 87, ['coach', 'entrena'], 'hot', 75), ...P.Q(['Who comes?', '¿Quién viene?'], 'hot', 190) }),
        at('Nobody, and there is no alarm: the voice only fills the room it comes from. The light is there because it comes from the street. The room is the package, the voice is the scan, and the light is what Boot declares.', 'Nadie, y no suena ninguna alarma: la voz solo llena el lugar de donde sale. La luz está porque viene de la calle. El lugar es el paquete, la voz es el recorrido, y la luz es lo que declara Boot.', { p1: P.R(160, 87, '7', 'dim', 55), p2: P.R(225, 87, '9', 'dim', 55), p3: P.R(290, 87, '10', 'dim', 55), ...P.Q(['the voice depends on the room; the light does not', 'la voz depende del lugar; la luz, no'], 'ok', 190) }),
      ),
    ),
    Q(
      B('A main class has `@SpringBootConfiguration` and `@ComponentScan`, but not `@EnableAutoConfiguration`. Its scan finds a service that asks for a `JdbcTemplate`, and nobody declares one. What happens?', 'Una clase principal tiene `@SpringBootConfiguration` y `@ComponentScan`, pero no `@EnableAutoConfiguration`. Su recorrido encuentra un servicio que pide un `JdbcTemplate`, y nadie declara uno. ¿Qué pasa?'),
      [
        B('It starts: the template comes from the JDBC library that is in the project', 'Arranca: el template sale de la biblioteca de JDBC que está en el proyecto'),
        B('It starts, and the service receives `null` until somebody uses the template', 'Arranca, y el servicio recibe `null` hasta que alguien use el template'),
        B('It does not start: a bean that the service needs is missing', 'No arranca: falta un bean que el servicio necesita'),
      ],
      2,
      B('Without auto-configuration, only what you declare is there. The container cannot create the service, and says so at startup with `NoSuchBeanDefinitionException`.', 'Sin la auto-configuración, está solo lo que declarás vos. El contenedor no puede crear el servicio, y lo dice al arrancar con `NoSuchBeanDefinitionException`.'),
      [
        B('The library has the class, but a class is not a bean. Somebody has to declare it, and that was the job of the annotation that is missing.', 'La biblioteca tiene la clase, pero una clase no es un bean. Alguien la tiene que declarar, y ese era el trabajo de la anotación que falta.'),
        B('The container does not pass `null` in the place of a dependency that it did not find: it stops the startup.', 'El contenedor no pasa `null` en el lugar de una dependencia que no encontró: corta el arranque.'),
        null,
      ],
      tip(
        2,
        at('The scoreboard of the club says on its label: 2 AA batteries. The usual shop puts them in the box.', 'El tablero de puntos del club dice en su etiqueta: 2 pilas AA. El negocio de siempre las pone en la caja.', { l1: P.L(40, 50, 260, 100), n1: P.X(170, 40, ['the usual shop', 'el negocio de siempre'], 'dim'), s1: P.R(55, 87, ['board, 2 AA', 'tablero, 2 AA'], 'gold', 115), b1: P.R(185, 87, '2 AA', 'ok', 95) }),
        at('This year you buy the same scoreboard in another shop, which only sells what you order. In the same shop there is a shelf full of batteries.', 'Este año comprás el mismo tablero en otro negocio, que vende solo lo que pedís. En ese negocio hay un estante lleno de pilas.', { l2: P.L(340, 50, 260, 100), n2: P.X(470, 40, ['another shop', 'otro negocio'], 'dim'), s2: P.R(355, 87, ['board, 2 AA', 'tablero, 2 AA'], 'gold', 115), b2: P.R(485, 87, ['no batteries', 'sin pilas'], 'dim', 100), ...P.Q(['You press the button. What happens?', 'Apretás el botón. ¿Qué pasa?'], 'hot', 190) }),
        at('It does not turn on. The batteries of the shelf are of no use if nobody put them in the box. The shelf is the library, the batteries are the template, and the usual shop is the auto-configuration.', 'No prende. Las pilas del estante no sirven si nadie las puso en la caja. El estante es la biblioteca, las pilas son el template, y el negocio de siempre es la auto-configuración.', { b2: P.R(485, 87, ['no batteries', 'sin pilas'], 'bad', 100), ...P.Q(['on the shelf is not in the box', 'en el estante no es en la caja'], 'ok', 190) }),
      ),
    ),
  ],
}));

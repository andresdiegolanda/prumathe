/* 45 @SpringBootTest: one annotation starts the whole application for a test. SpringApplication creates
   the context, and the main class is found by going up from the package of the test. From a package
   that is not under the main class nobody finds it, and the test does not begin. */
SPRING_LESSON('spring-boot-test', ({ B, M, F, Q, T, I, tip, at, P, svg, box, label, arrow, fig }) => ({
  intro: B('A test that asks for the whole application, without saying where it is.', 'Un test que pide la aplicación entera, sin decir dónde está.'),

  scenes: [
    F(
      B('One annotation, the whole application', 'Una anotación, la aplicación entera'),
      [
        M('This test names no configuration. Its only annotation, `@SpringBootTest`, asks `SpringApplication` for a context: the same class that your `main` uses.', 'Este test no nombra ninguna configuración. Su única anotación, `@SpringBootTest`, le pide un contexto a `SpringApplication`: la misma clase que usa tu `main`.', { go: ['@SpringBootTest', 'test:1', 'boot', 'blue'], mark: ['test:1'], at: 'boot' }),
        M('The context starts from the main class. That is a bean too, and its annotation sets the rest in motion.', 'El contexto arranca con la clase principal. También es un bean, y su anotación pone en marcha todo lo demás.', { go: ['ClubApplication', 'app:1', 'slot-main', 'green'], add: [['bean', 'main-bean', 400, 144, 300, 'clubApplication', 'ClubApplication']], mark: ['app:1'], at: 'main-bean' }),
        M('Auto-configuration works as always: Boot sees Jackson, the library that writes JSON, and declares its `ObjectMapper`.', 'La auto-configuración trabaja como siempre: Boot ve a Jackson, la biblioteca que escribe JSON, y declara su `ObjectMapper`.', { go: ['jacksonObjectMapper', 'boot', 'slot-boot', 'blue'], add: [['bean', 'boot-bean', 400, 230, 300, 'jacksonObjectMapper', 'ObjectMapper', 'Boot']], mark: ['app:1'], at: 'boot-bean' }),
        M('The scan finds `BookingService`. It receives the mapper, and the name of the club from `application.properties`.', 'El recorrido encuentra a `BookingService`. Recibe el mapper, y el nombre del club desde `application.properties`.', { go: ['club.name', 'file:1', 'slot-service', 'orange'], add: [['bean', 'service', 400, 324, 300, 'bookingService', 'BookingService'], ['inject', 550, 289, 550, 321], ['inject', 339, 420, 397, 366]], mark: ['file:1'], at: 'service' }),
        M('Last, the field of the test receives its bean. Nobody wrote recipes for the test: it uses the application as it is.', 'Por último, el campo del test recibe su bean. Nadie escribió recetas para el test: usa la aplicación como está.', { go: ['bookingService', 'service', 'test:3', 'green'], add: [['inject', 396, 340, 341, 166]], mark: ['test:3'], at: 'test' }),
      ],
      B('It starts everything, and that is also its limit: to check one class on its own, a `new` is enough. And it does not run your `main`: what is written only there does not reach the test.', 'Arranca todo, y ese también es su límite: para comprobar una clase sola alcanza un `new`. Y no corre tu `main`: lo que esté escrito solo ahí no le llega al test.'),
    ),
    F(
      B('How it finds the main class', 'Cómo encuentra la clase principal'),
      [
        M('As the test names no class, Boot looks for one with `@SpringBootConfiguration`. It begins in the package of the test, `app.bookings`, and finds none.', 'Como el test no nombra ninguna clase, Boot busca una que tenga `@SpringBootConfiguration`. Empieza en el paquete del test, `app.bookings`, y no hay ninguna.', { go: ['?', 'test', 'bookings', 'blue'], add: [['text', 414, 138, B('1. app.bookings: no', '1. app.bookings: no'), 13, 'ink', 'start']], mark: ['bookings'], at: 'search' }),
        M('It goes up one package, to `app`. There is `ClubApplication`: its `@SpringBootApplication` has `@SpringBootConfiguration` inside, so it is good for this.', 'Sube un paquete, a `app`. Ahí está `ClubApplication`: su `@SpringBootApplication` tiene adentro `@SpringBootConfiguration`, así que sirve.', { go: ['?', 'bookings', 'main', 'blue'], add: [['text', 414, 158, B('2. app: ClubApplication', '2. app: ClubApplication'), 13, 'green', 'start']], mark: ['main:1'], at: 'search' }),
        M('The search ends there, and the context starts with that class, as if the test had named it.', 'La búsqueda termina ahí, y el contexto arranca con esa clase, como si el test la hubiera nombrado.', { go: ['ClubApplication', 'main', 'slot-main', 'green'], add: [['bean', 'main-bean', 420, 226, 285, 'clubApplication', 'ClubApplication'], ['bean', 'service', 420, 288, 285, 'bookingService', B('and all the others', 'y todos los demás')]], mark: ['main'], at: 'main-bean' }),
      ],
      B('It only looks upwards from the test, and only if nobody told it what to use: a class named with `classes`, or a `@Configuration` nested in the test, goes first, and then there is no search.', 'Solo mira hacia arriba desde el test, y solo si nadie le dijo qué usar: una clase nombrada con `classes`, o una `@Configuration` anidada en el test, va primero, y entonces no hay búsqueda.'),
    ),
    F(
      B('A test in another package', 'Un test en otro paquete'),
      [
        M('The same test is now in `elsewhere`, a package beside `app`. The search begins there, and finds nothing.', 'El mismo test está ahora en `elsewhere`, un paquete al lado de `app`. La búsqueda empieza ahí, y no encuentra nada.', { go: ['?', 'moved', 'elsewhere', 'blue'], add: [['text', 414, 138, B('1. elsewhere: no', '1. elsewhere: no'), 13, 'ink', 'start']], mark: ['elsewhere'], at: 'search' }),
        M('It goes up to `club.lab45`, and there is no main class there either. `app` is just below, but the search does not go down.', 'Sube a `club.lab45`, y ahí tampoco hay una clase principal. `app` está justo debajo, pero la búsqueda no baja.', { go: ['?', 'elsewhere', [345, 126], 'blue'], add: [['text', 414, 158, B('2. club.lab45: no', '2. club.lab45: no'), 13, 'ink', 'start']], mark: ['main'], at: 'search' }),
        M('It goes up to `club`: nothing, and no packages are left. No context starts, and no test begins.', 'Sube a `club`: nada, y no hay más paquetes. No arranca ningún contexto, y el test ni empieza.', { go: ['?', [345, 126], [345, 104], 'red'], add: [['text', 414, 178, B('3. club: no', '3. club: no'), 13, 'red', 'start'], ['cross', 562, 238, 13], ['output', 'out', 400, 366, 325, 'TERMINAL', ['IllegalStateException:', 'Unable to find a', '@SpringBootConfiguration, ...']]], mark: ['out:1', 'out:2', 'out:3'], at: 'out' }),
      ],
      B('There are two ways out: put the test under the package of the main class, or name it with `classes`. The error says that nobody found the application, not that the application is wrong.', 'Hay dos salidas: poner el test debajo del paquete de la clase principal, o nombrarla con `classes`. El error dice que nadie encontró la aplicación, no que la aplicación esté mal.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('THE APPLICATION IN A TEST', 'LA APLICACIÓN EN UN TEST');

    if (step === 0) {
      const view = k.value('view', 'context'), touched = k.state.view !== undefined;
      k.toggle('view', 'What you see', 'Qué se ve', [['context', 'The context', 'El contexto'], ['starter', 'The libraries', 'Las bibliotecas']], view);
      if (view === 'starter') {
        let s = k.heading(title, t('One dependency brings what the tests use.', 'Una dependencia trae lo que usan los tests.')) + k.moment('start');
        s += k.code('pom', 35, 170, 270, 'pom.xml', ['<artifactId>', '  spring-boot-starter-test', '</artifactId>', '<scope>test</scope>'], {
          mark: [2],
          info: t('One dependency, with the scope test: it is not there when the application runs.', 'Una dependencia, con el scope test: no está cuando corre la aplicación.'),
        });
        s += k.zone(360, 96, 365, 342, t('WHAT IT BRINGS', 'LO QUE TRAE'));
        s += k.line(309, 221, 354, 221, C.blue);
        const libraries = [
          ['JUnit 5', t('runs the tests', 'corre los tests'), t('It also has its own assertions.', 'También tiene sus propias aserciones.')],
          ['Spring Test', t('the context and its cache', 'el contexto y su caché'), t('SpringExtension comes from here.', 'De acá sale SpringExtension.')],
          ['Spring Boot Test', '@SpringBootTest', t('The annotation of this lesson.', 'La anotación de esta lección.')],
          ['AssertJ', t('assertions in a chain', 'aserciones en cadena'), 'assertThat(court).isEqualTo(2)'],
          ['Hamcrest', t('matchers: is(2)', 'matchers: is(2)'), t('A matcher says what a value has to be like.', 'Un matcher dice cómo tiene que ser un valor.')],
          ['Mockito', 'mocks', t('A mock is an object that answers what the test tells it to.', 'Un mock es un objeto que contesta lo que el test le dice.')],
          ['JsonPath', t('one piece of a JSON', 'un pedazo de un JSON'), t('$.court is the field court.', '$.court es el campo court.')],
          ['JSONassert', t('compares two JSON', 'compara dos JSON'), t('It compares what they say, not how they are written.', 'Compara lo que dicen, no cómo están escritos.')],
        ];
        libraries.forEach(([name, what, info], i) => {
          s += k.box(376 + (i % 2) * 171, 128 + Math.floor(i / 2) * 76, 162, 62, name, what, C.blue, `lib${i + 1}`, info);
        });
        return s;
      }
      let s = k.heading(title, t('The test receives the whole application.', 'El test recibe la aplicación entera.')) + k.moment('start');
      s += k.code('test', 35, 96, 302, 'BookingServiceTest.java', ['@SpringBootTest', 'class BookingServiceTest {', '  @Autowired BookingService service;', '  @Test void ...', '}'], {
        info: t('The test. It does not say which configuration it uses.', 'El test. No dice qué configuración usa.'),
        lines: { 1: t('It already includes SpringExtension: there is no need to write it.', 'Ya incluye SpringExtension: no hace falta escribirla.') },
      });
      s += k.line(186, 218, 186, 243, C.blue) + k.line(186, 297, 186, 316, C.blue);
      s += k.box(61, 246, 250, 48, 'SpringApplication', t('creates the context', 'crea el contexto'), C.blue, 'boot', t('The Boot class that starts applications. In a test, the annotation uses it for you.', 'La clase de Boot que arranca aplicaciones. En un test, la que la usa es la anotación.'));
      s += k.code('app', 35, 320, 302, 'ClubApplication.java', ['@SpringBootApplication', 'class ClubApplication { ... }'], { info: t('The main class of the application. Nothing in it is for the tests.', 'La clase principal de la aplicación. No tiene nada que sea para los tests.') });
      s += k.sources(35, 398, 302, [{ id: 'file', name: 'application.properties', rows: [['club.name', 'Club Norte']], info: t('The properties file of the application. Boot reads it when it starts.', 'El archivo de la aplicación. Boot lo lee al arrancar.') }]);
      s += k.container('container', 375, 118, 350, 326);
      if (touched) {
        s += k.bean('main-bean', 400, 144, 300, 'clubApplication', 'ClubApplication', { info: t('The main class is a bean too.', 'La clase principal también es un bean.') });
        s += k.bean('boot-bean', 400, 230, 300, 'jacksonObjectMapper', 'ObjectMapper', { scope: 'Boot', info: t('Declared by auto-configuration.', 'Lo declaró la auto-configuración.') });
        s += k.bean('service', 400, 324, 300, 'bookingService', 'BookingService', { info: t('Found by the scan of the main class.', 'Lo encontró el recorrido de la clase principal.') });
        s += k.inject(550, 289, 550, 321) + k.inject(339, 420, 397, 366) + k.inject(396, 340, 341, 166);
      } else {
        s += k.bean('slot-main', 400, 144, 300, t('the main class', 'la clase principal'), '', { state: 'ghost', info: t('Where the context starts from.', 'De donde arranca el contexto.') });
        s += k.bean('slot-boot', 400, 230, 300, t('what Boot decides', 'lo que decide Boot'), '', { state: 'ghost', info: t('What auto-configuration declares.', 'Lo que declara la auto-configuración.') });
        s += k.bean('slot-service', 400, 324, 300, t('what you write', 'lo que escribís'), '', { state: 'ghost', info: t('What the scan finds.', 'Lo que encuentra el recorrido.') });
      }
      return s;
    }

    // A package is a drawer, and the ones it has inside are drawn inside it.
    const drawer = (id, x, y, w, h, name, on, info) => {
      k.details(id, info);
      return `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${name}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${on ? C.sky : C.panel}" fill-opacity="${on ? 0.45 : 0.6}" stroke="${on ? C.blue : C.line}" stroke-width="1.5"/>${k.mono(x + 12, y + 16, name, 11.5, on ? C.blue : C.muted, 'start', 'font-weight="700"')}</g>`;
    };
    const away = step === 2;
    const named = away && k.value('says', 'nothing') === 'classes', touched = away && k.state.says !== undefined;
    let s = k.heading(title, !away ? t('Boot goes up through the packages until it finds it.', 'Boot sube por los paquetes hasta encontrarla.') : named ? t('The test names the class, and nobody searches.', 'El test nombra la clase, y nadie busca.') : t('Beside the application, nobody finds it.', 'Al lado de la aplicación, nadie la encuentra.')) + k.moment('start');
    s += drawer('club', 35, 92, 345, 354, 'club', false, t('The package above all of them. It has no class.', 'El paquete de arriba de todos. No tiene ninguna clase.'));
    s += drawer('lab45', 47, 116, 321, 318, 'club.lab45', false, t('It has two packages inside, and no class of its own.', 'Tiene dos paquetes adentro, y ninguna clase propia.'));
    s += drawer('app', 59, 140, 297, 176, 'club.lab45.app', !away || named, t('The package of the application.', 'El paquete de la aplicación.'));
    s += k.code('main', 71, 162, 273, 'ClubApplication.java', ['@SpringBootApplication'], { info: t('The main class. Its annotation has @SpringBootConfiguration inside.', 'La clase principal. Su anotación tiene adentro @SpringBootConfiguration.') });
    s += drawer('bookings', 71, 222, 273, 84, 'club.lab45.app.bookings', !away, t('A package under the package of the main class.', 'Un paquete debajo del de la clase principal.'));
    s += drawer('elsewhere', 59, 326, 297, 96, 'club.lab45.elsewhere', away, t('A package beside app, not under it.', 'Un paquete al lado de app, no debajo.'));
    if (!away) s += k.code('test', 83, 244, 249, 'BookingServiceTest.java', ['@SpringBootTest'], { info: t('The test, in the same package as the class that it checks.', 'El test, en el mismo paquete que la clase que comprueba.') });
    else s += k.code('moved', 71, 352, 273, 'MovedBookings.java', [named ? '@SpringBootTest(classes = ...)' : '@SpringBootTest'], { mark: named ? [1] : [], info: named ? t('Whole, it is @SpringBootTest(classes = ClubApplication.class).', 'Entera es @SpringBootTest(classes = ClubApplication.class).') : t('The same test, in another package.', 'El mismo test, en otro paquete.') });

    k.details('search', t('The search: package by package, upwards from the package of the test.', 'La búsqueda: paquete por paquete, desde el del test hacia arriba.'));
    s += `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${t('The search', 'La búsqueda')}" data-node="search"><rect x="400" y="92" width="325" height="98" rx="12" fill="${C.sky}" fill-opacity="0.55" stroke="${C.blue}" stroke-width="2"/>${k.txt(414, 114, t('IS THE MAIN CLASS HERE?', '¿ESTÁ ACÁ LA CLASE PRINCIPAL?'), 11.5, C.blue, 'start', 'font-weight="700" letter-spacing="1"')}</g>`;

    const beans = (y) => k.bean('main-bean', 420, y, 285, 'clubApplication', 'ClubApplication', { info: t('The main class that the test uses.', 'La clase principal que usa el test.') }) + k.bean('service', 420, y + 62, 285, 'bookingService', t('and all the others', 'y todos los demás'), { info: t('The beans of the application.', 'Los beans de la aplicación.') });
    if (!away) {
      s += k.container('container', 400, 206, 325, 148);
      s += k.bean('slot-main', 420, 226, 285, t('which class?', '¿qué clase?'), '', { state: 'ghost', info: t('The context needs a class to start from.', 'El contexto necesita una clase de la que arrancar.') });
      s += k.bean('slot-service', 420, 288, 285, t('its beans', 'sus beans'), '', { state: 'ghost', info: t('They depend on that class.', 'Dependen de esa clase.') });
      return s;
    }
    if (named) {
      s += k.txt(414, 142, t('Nobody asks: the test says which one.', 'Nadie pregunta: el test dice cuál es.'), 13, C.ink);
      s += k.container('container', 400, 206, 325, 148) + beans(226);
      s += k.output('out', 400, 366, 325, 'TERMINAL', ['Club Norte, bookings: 2'], { info: t('What the experiment with classes prints.', 'Lo que imprime el experimento con classes.') });
    } else {
      s += k.container('container', 400, 206, 325, 56, 'ApplicationContext', { state: 'off', info: t('It does not get to start.', 'No llega a arrancar.') });
      if (touched) ['1. elsewhere: no', '2. club.lab45: no', '3. club: no'].forEach((row, i) => (s += k.txt(414, 138 + i * 20, row, 13, i === 2 ? C.red : C.ink)));
      if (touched) s += k.cross(562, 238, 13);
      if (touched) s += k.output('out', 400, 366, 325, 'TERMINAL', ['IllegalStateException:', 'Unable to find a', '@SpringBootConfiguration, ...'], { info: t('The beginning of the error. The rest of the line says how to solve it.', 'El principio del error. El resto de la línea dice cómo resolverlo.') });
    }
    k.toggle('says', 'What the test says', 'Qué dice el test', [['nothing', 'Only @SpringBootTest', 'Solo @SpringBootTest'], ['classes', 'classes = ...', 'classes = ...']], named ? 'classes' : 'nothing');
    return s;
  },

  experiment: B('In the third scene, make the test name the class. What happens with the search? In the first one, choose “The libraries” to see what the tests use.', 'En la tercera escena, hacé que el test nombre la clase. ¿Qué pasa con la búsqueda? En la primera, elegí «Las bibliotecas» para ver qué usan los tests.'),

  lab: [
    {
      title: B('Nothing but the annotation', 'Nada más que la anotación'),
      text: B('Open `BookingService`: it asks for an `ObjectMapper` and for the property `club.name`. Then open the test: it says `@SpringBootTest` and nothing else. In your IDE, put a breakpoint on the first `println` and run it with Debug.', 'Abrí `BookingService`: pide un `ObjectMapper` y la propiedad `club.name`. Después abrí el test: dice `@SpringBootTest` y nada más. En tu IDE, poné un breakpoint en el primer `println` y correlo con Debug.'),
      open: ['BookingService.java', 'BookingServiceTest.java', 'application.properties'],
      predict: B('The test names neither a class nor a file. Will the report say `Club Norte`, or `(no name)`, the default value?', 'El test no nombra ninguna clase ni ningún archivo. ¿El informe va a decir `Club Norte`, o `(no name)`, que es el valor por defecto?'),
      scene: 0,
      run: 'onlyTheAnnotation',
      see: [
        T('The name from the file, the service of the club and the mapper that Boot declared.', 'El nombre que está en el archivo, el servicio del club y el mapper que declaró Boot.', 'Club Norte, bookings: 2', '{"id":1,"memberId":1,"court":2}', 'Main class: clubApplication', 'jacksonObjectMapper, declared by: Spring Boot'),
        I('With the program stopped there, `service` already has its object, and the field `club` inside it says `Club Norte`.', 'Con el programa frenado ahí, `service` ya tiene su objeto, y el campo `club` que tiene adentro dice `Club Norte`.'),
      ],
      why: B('The annotation found `ClubApplication` by itself and started the context with `SpringApplication`. That is why there is a scan, auto-configuration and a properties file, as in the application.', 'La anotación encontró sola a `ClubApplication` y arrancó el contexto con `SpringApplication`. Por eso hay recorrido, auto-configuración y archivo de propiedades, como en la aplicación.'),
      limit: B('This application is not a web one. If it were, by default no server would start: that is decided by an attribute of the annotation, `webEnvironment`.', 'Esta aplicación no es web. Si lo fuera, por defecto no arrancaría ningún servidor: eso lo decide un atributo de la anotación, `webEnvironment`.'),
    },
    {
      title: B('Compare it with the application', 'Compararlo con la aplicación'),
      text: B('The experiment starts the application beside the test, with `SpringApplication.run(ClubApplication.class)`, and compares the names of the beans. Look also at the `main` of `ClubApplication`: it adds the profile `summer`.', 'El experimento arranca la aplicación al lado del test, con `SpringApplication.run(ClubApplication.class)`, y compara los nombres de los beans. Mirá también el `main` de `ClubApplication`: agrega el perfil `summer`.'),
      open: ['ClubApplication.java', 'BookingServiceTest.java'],
      predict: B('Will any bean of the application be missing from the test? And will the profile `summer` be active in it?', '¿Al test le va a faltar algún bean de la aplicación? ¿Y va a tener activo el perfil `summer`?'),
      scene: 0,
      run: 'sameBeans',
      see: [T('None is missing, there are two more, and no profile is active.', 'No falta ninguno, hay dos de más, y no hay ningún perfil activo.', 'Beans of the application that the test does not have: 0', 'Beans that only the test has: 2', '  MockitoPostProcessor', '  MockitoPostProcessor$SpyPostProcessor', 'Active profiles in the test: 0')],
      why: B('The context starts from the same class, so it has the same beans. The two extra ones come from Boot, for tests that replace a bean. The profile is missing because it is written in `main`, and the test uses the class but does not call that method.', 'El contexto arranca de la misma clase, así que tiene los mismos beans. Los dos de más son de Boot, para los tests que reemplazan un bean. El perfil falta porque está escrito en `main`, y el test usa la clase pero no llama a ese método.'),
      limit: B('The same names do not promise the same values: a test can have other properties or other profiles. If you need one everywhere, write it in `application.properties` and not in `main`.', 'Los mismos nombres no prometen los mismos valores: un test puede tener otras propiedades u otros perfiles. Si necesitás uno en todos lados, escribilo en `application.properties` y no en `main`.'),
    },
    {
      title: B('The same class, without Boot in the test', 'La misma clase, sin Boot en el test'),
      text: B('`PlainContextTest` asks for the same main class, but with `@SpringJUnitConfig`, an annotation of Spring itself.', '`PlainContextTest` pide la misma clase principal, pero con `@SpringJUnitConfig`, la anotación de Spring.'),
      open: ['PlainContextTest.java', 'BookingService.java'],
      predict: B('The service, its mapper and the name of the club: which of the three will be missing?', 'El servicio, su mapper y el nombre del club: ¿cuál de los tres va a faltar?'),
      scene: 0,
      run: 'withoutBootTest',
      see: [T('The name. The service is there, and it writes JSON.', 'El nombre. El servicio está, y escribe JSON.', '(no name), bookings: 2', '{"id":1,"memberId":1,"court":2}')],
      why: B('The scan and auto-configuration come with the annotation of `ClubApplication`, so they are there in both cases. `SpringApplication` is what reads `application.properties`, and here nobody used it.', 'El recorrido y la auto-configuración vienen en la anotación de `ClubApplication`, así que están en los dos casos. El que lee `application.properties` es `SpringApplication`, y acá nadie lo usó.'),
      limit: B('You noticed because of the name. With a default value that looked right, the test would have passed, with a configuration that the application does not have.', 'Te diste cuenta por el nombre. Con un valor por defecto que pareciera correcto, el test habría pasado con una configuración que no es la de la aplicación.'),
      change: {
        text: B('In `PlainContextTest`, write `@org.springframework.boot.test.context.SpringBootTest` in place of `@SpringJUnitConfig(ClubApplication.class)` and run it again.', 'En `PlainContextTest`, escribí `@org.springframework.boot.test.context.SpringBootTest` en lugar de `@SpringJUnitConfig(ClubApplication.class)` y volvé a correr.'),
        result: B('It prints `Club Norte, bookings: 2` and ends with `FAILED`, because the assertion expects `(no name)`.', 'Imprime `Club Norte, bookings: 2` y termina con `FAILED`, porque la aserción espera `(no name)`.'),
        covered: 'onlyTheAnnotation',
      },
    },
    {
      title: B('Move the test to another package', 'Mudar el test a otro paquete'),
      text: B('`MovedBookings` is a test with `@SpringBootTest` in `club.lab45.elsewhere`, beside the package of the application. The experiment runs that whole class, as your IDE would, and prints how it ended.', '`MovedBookings` es un test con `@SpringBootTest` en `club.lab45.elsewhere`, al lado del paquete de la aplicación. El experimento corre esa clase entera, como lo haría tu IDE, y muestra cómo terminó.'),
      open: ['MovedBookings.java', 'SearchTest.java'],
      predict: B('Will its assertion fail, or will it not get that far? And what will the error name: `BookingService`, or something else?', '¿Va a fallar su aserción, o no va a llegar hasta ahí? ¿Y qué va a nombrar el error: `BookingService`, u otra cosa?'),
      scene: 2,
      run: 'movedTest',
      see: [T('No test started, and the error is about the configuration.', 'No empezó ningún test, y el error habla de la configuración.', 'Tests started: 0', 'IllegalStateException: Unable to find a @SpringBootConfiguration, you need to use @ContextConfiguration or @SpringBootTest(classes=...) with your test')],
      why: B('From `elsewhere` the search goes up to `club.lab45` and to `club`, and never enters `app`. Without a main class there is no context, so nobody got to ask for `BookingService`.', 'Desde `elsewhere` la búsqueda sube a `club.lab45` y a `club`, y nunca entra en `app`. Sin una clase principal no hay contexto, así que nadie llegó a pedir `BookingService`.'),
      limit: B('What counts is the package, not the folder: `src/test/java` and `src/main/java` have the same packages, and that is why a test beside its class finds the application.', 'Lo que cuenta es el paquete, no la carpeta: `src/test/java` y `src/main/java` tienen los mismos paquetes, y por eso un test al lado de su clase encuentra la aplicación.'),
      change: {
        text: B('In `MovedBookings`, write `@SpringBootTest(classes = club.lab45.app.ClubApplication.class)` and run it again.', 'En `MovedBookings`, escribí `@SpringBootTest(classes = club.lab45.app.ClubApplication.class)` y volvé a correr.'),
        result: B('It prints `Tests started: 1` and ends with `FAILED`, because the experiment expected none to start. With the class named, there is nothing to look for.', 'Imprime `Tests started: 1` y termina con `FAILED`, porque el experimento esperaba que no empezara ninguno. Con la clase nombrada, no hay nada que buscar.'),
        covered: 'namedClass',
      },
    },
    {
      title: B('A test with its own recipe', 'Un test con su propia receta'),
      text: B('`OwnRecipeTest` is in the same package as the one that failed, and does not use `classes` either. But it has a `@Configuration` class nested inside, with one bean: a booking for court 9.', '`OwnRecipeTest` está en el mismo paquete que el que falló, y tampoco usa `classes`. Pero tiene una clase `@Configuration` anidada adentro, con un solo bean: una reserva de la cancha 9.'),
      open: ['OwnRecipeTest.java'],
      predict: B('Will it fail like the previous one? If it starts, will the beans of the application be there too?', '¿Va a fallar como el anterior? Si arranca, ¿van a estar también los beans de la aplicación?'),
      scene: 1,
      run: 'ownRecipe',
      see: [T('It starts, with its own bean and without the beans of the application.', 'Arranca, con su bean y sin los de la aplicación.', 'The booking of the recipe, court: 9', 'Is there a BookingService? false', 'Is there an ObjectMapper? false', 'club.name: Club Norte')],
      why: B('A nested `@Configuration` takes the place of the main class, so there was no search. Without `@SpringBootApplication` there is no scan and no auto-configuration, but `SpringApplication` read the file all the same.', 'Una `@Configuration` anidada toma el lugar de la clase principal, así que no hubo búsqueda. Sin `@SpringBootApplication` no hay recorrido ni auto-configuración, pero `SpringApplication` leyó el archivo igual.'),
      limit: B('It is a common surprise: you nest a configuration to add a bean, and the application disappears. To add and not replace, Boot has `@TestConfiguration`.', 'Es una sorpresa común: anidás una configuración para agregar un bean, y desaparece la aplicación. Para agregar sin reemplazar, Boot tiene `@TestConfiguration`.'),
    },
    {
      title: B('What the test starter brings', 'Lo que trae el starter de pruebas'),
      text: B('In `pom.xml`, look for `spring-boot-starter-test`: it is one dependency. The experiment takes one class of each library and prints the file it was loaded from.', 'En `pom.xml`, buscá `spring-boot-starter-test`: es una sola dependencia. El experimento toma una clase de cada biblioteca e imprime el archivo del que se cargó.'),
      open: ['pom.xml', 'StarterTest.java'],
      predict: B('Besides JUnit and the two from Spring, which test libraries do you expect to find?', 'Además de JUnit y las dos de Spring, ¿qué bibliotecas para pruebas esperás encontrar?'),
      scene: 0,
      run: 'whatItBrings',
      see: [T('Eight, and none of them is written in `pom.xml`.', 'Ocho, y ninguna está escrita en `pom.xml`.', 'Test: junit-jupiter-api-5.7.2.jar', 'SpringExtension: spring-test-5.3.27.jar', 'SpringBootTest: spring-boot-test-2.5.15.jar', 'Assertions: assertj-core-3.19.0.jar', 'Matchers: hamcrest-2.2.jar', 'Mockito: mockito-core-3.9.0.jar', 'JsonPath: json-path-2.5.0.jar', 'JSONAssert: jsonassert-1.5.1.jar')],
      why: B('A starter is a dependency that brings others, with versions that go together. This one has `<scope>test</scope>`: its libraries are there for the tests, and do not travel with the application. To see them together, choose “The libraries” in the first scene of the model.', 'Un starter es una dependencia que trae a otras, con versiones que van juntas. Este lleva `<scope>test</scope>`: sus bibliotecas están para los tests, y no viajan con la aplicación. Para verlas juntas, elegí «Las bibliotecas» en la primera escena del modelo.'),
      limit: B('The starter brings more than this: the experiment looks at one class of each library that its documentation names. The other test dependency of this `pom.xml` is only for the experiment that runs a whole class.', 'No es todo lo que trae, solo una clase de cada biblioteca que nombra su documentación. La otra dependencia de test de este `pom.xml` es solo para el experimento que corre una clase entera.'),
    },
    {
      title: B('The same court, five libraries', 'La misma cancha, cinco bibliotecas'),
      text: B('`fiveChecks` looks at the court of a booking with JUnit, AssertJ, Hamcrest and JsonPath, and asks Mockito for a `BookingService` that is not the real one. Look at what is written on top of the class.', '`fiveChecks` mira la cancha de una reserva con JUnit, AssertJ, Hamcrest y JsonPath, y le pide a Mockito un `BookingService` que no es el de verdad. Mirá qué hay escrito arriba de la clase.'),
      open: ['StarterTest.java'],
      predict: B('Which of the five needs a context of Spring to do its job?', '¿Cuál de las cinco necesita un contexto de Spring para hacer su trabajo?'),
      scene: 0,
      run: 'fiveChecks',
      see: [T('None: the class has no annotation, and all of them worked.', 'Ninguna: la clase no tiene anotaciones, y todas funcionaron.', 'JUnit: passed', 'AssertJ: passed', 'Hamcrest: passed', 'JsonPath found the court: 2', 'Mockito answered the court: 2')],
      why: B('They are plain Java libraries, and the starter only puts them within reach. What starts the application is `@SpringBootTest`, and here nobody wrote it.', 'Son bibliotecas de Java, y el starter solo las deja a mano. La que arranca la aplicación es `@SpringBootTest`, y acá nadie la escribió.'),
      limit: B('JUnit, AssertJ and Hamcrest check the same thing, each in its own way. You do not have to use all three: choose one and stay with it.', 'JUnit, AssertJ y Hamcrest comprueban lo mismo, cada una a su manera. No hace falta usar las tres: elegí una y seguí con esa.'),
    },
  ],

  takeaway: B(
    '`@SpringBootTest` starts the whole application for a test: `SpringApplication` creates the context, with its scan, its auto-configuration and its properties. The main class is found by going up from the package of the test. If it is not on that path, name it with `classes`.',
    '`@SpringBootTest` arranca la aplicación entera para un test: `SpringApplication` crea el contexto, con su recorrido, su auto-configuración y sus propiedades. La clase principal la encuentra subiendo desde el paquete del test. Si no está en ese camino, nombrala con `classes`.',
  ),

  source: ['Spring Boot 2.5 · Testing Spring Boot applications', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.testing.spring-boot-applications'],

  changed: {
    since: '3.0',
    text: B('Since Spring Boot 3.0, a test can ask for your `main` to run, with the attribute `useMainMethod` of `@SpringBootTest`. By default it is still not called.', 'Desde Spring Boot 3.0, un test puede pedir que corra tu `main`, con el atributo `useMainMethod` de `@SpringBootTest`. Por defecto se sigue sin llamar.'),
    source: ['Spring Boot · Using the test configuration main method', 'https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html#testing.spring-boot-applications.using-main'],
  },

  terms: [
    {
      id: 'spring-boot-test',
      short: B('An annotation on a test class that starts the whole application: it finds the main class and creates the context with `SpringApplication`.', 'Una anotación en una clase de test que arranca la aplicación entera: encuentra la clase principal y crea el contexto con `SpringApplication`.'),
      more: B('It already includes `SpringExtension`. With `classes` you say which class to use, and with `properties`, properties for that test. The context is kept in the same cache as any other.', 'Ya incluye `SpringExtension`. Con `classes` decís qué clase usar, y con `properties`, propiedades para ese test. El contexto queda en el mismo caché que cualquier otro.'),
      match: { en: ['@SpringBootTest'], es: ['@SpringBootTest'] },
      see: ['spring-boot-application', 'integration-test', 'context-cache', 'spring-boot-starter-test'],
      scene: 0,
    },
    {
      id: 'spring-boot-starter-test',
      term: B('spring-boot-starter-test', 'spring-boot-starter-test'),
      short: B('The starter for tests: one dependency that brings JUnit, the test support of Spring and of Boot, AssertJ, Hamcrest, Mockito, JSONassert and JsonPath.', 'El starter de pruebas: una dependencia que trae JUnit, el soporte de pruebas de Spring y de Boot, AssertJ, Hamcrest, Mockito, JSONassert y JsonPath.'),
      more: B('It goes with `<scope>test</scope>`, so that it does not travel with the application.', 'Va con `<scope>test</scope>`, para que no viaje con la aplicación.'),
      match: { en: ['spring-boot-starter-test'], es: ['spring-boot-starter-test'] },
      see: ['starter', 'spring-boot-test'],
      figure: fig((t) => svg(360, 132,
        box(8, 48, 142, 34, [['spring-boot-starter-test', 'gl-b']], 'gl-hot') + arrow(152, 65, 186, 65) +
        ['JUnit 5', 'Spring Test', 'Boot Test', 'AssertJ', 'Hamcrest', 'Mockito', 'JsonPath', 'JSONassert'].map((name, i) => box(190 + (i % 2) * 84, 6 + Math.floor(i / 2) * 31, 78, 25, [name])).join('') +
        label(79, 98, t('one line of pom.xml', 'una línea del pom.xml'), 'gl-s', 'middle'),
      ), B('You write one dependency, and eight libraries for tests arrive.', 'Escribís una dependencia, y llegan ocho bibliotecas para pruebas.')),
    },
    {
      id: 'test-configuration',
      term: B('@TestConfiguration', '@TestConfiguration'),
      short: B('A configuration class for tests. It adds beans to the application, and does not take its place.', 'Una clase de configuración para tests que agrega beans a los de la aplicación, y no toma su lugar.'),
      more: B('Nested in the test, it is used without asking for it. In a file of its own, the scan leaves it out, and the test asks for it with `@Import`.', 'Anidada en el test se usa sola. En un archivo propio, el recorrido la deja afuera, y el test la pide con `@Import`.'),
      match: { en: ['@TestConfiguration'], es: ['@TestConfiguration'] },
      see: ['spring-boot-test', 'configuration-class', 'import'],
    },
  ],

  quiz: [
    Q(
      B('A test class has `@SpringBootTest` and nothing else, and is in the package of your services. What does its context have?', 'Una clase de test tiene `@SpringBootTest` y nada más, y está en el paquete de tus servicios. ¿Qué tiene su contexto?'),
      [
        B('Only the beans that the test asks for in its fields with `@Autowired`', 'Solo los beans que el test pide en sus campos con `@Autowired`'),
        B('Only the classes of its package, without the beans of Boot', 'Solo las clases de su paquete, sin los beans de Boot'),
        B('The whole application, from the main class that it found', 'La aplicación entera, desde la clase principal que encontró'),
      ],
      2,
      B('It goes up through the packages until the main class, and starts the context from it: your beans, the beans of Boot and the properties of the application.', 'Sube por los paquetes hasta la clase principal, y arranca el contexto a partir de ella: tus beans, los de Boot y las propiedades de la aplicación.'),
      [
        B('The fields receive beans; they do not decide which ones there are. In `sameBeans` no bean of the application was missing.', 'Los campos reciben beans; no deciden cuáles hay. En `sameBeans` no faltaba ninguno de la aplicación.'),
        B('The package of the test is only where the search begins. In `onlyTheAnnotation` there was a mapper declared by Boot.', 'El paquete del test es solo donde empieza la búsqueda. En `onlyTheAnnotation` había un mapper declarado por Boot.'),
        null,
      ],
      tip(
        2,
        at('The club has a sheet on the wall: how the court is set up on Saturdays. Net, lights and scoreboard.', 'El club tiene una hoja en la pared: cómo se arma la cancha los sábados. Red, luces y tablero.', { sheet: P.B(40, 50, 210, 90, ['Saturday sheet', 'Hoja del sábado'], 'gold', ['net, lights, scoreboard', 'red, luces, tablero']) }),
        at('On Tuesday, Ana wants to rehearse. She tells Bruno only this: set it up as on Saturday. And she brings her racket.', 'El martes, Ana quiere ensayar. A Bruno le dice solo esto: armala como el sábado. Y trae su raqueta.', { ana: P.R(290, 57, ['as on Saturday', 'como el sábado'], 'hot', 120), a: P.A(256, 100, 424, 100), court: P.L(430, 50, 170, 90), cn: P.X(515, 40, ['the court on Tuesday', 'la cancha el martes'], 'dim'), ...P.Q(['What will Ana find on the court?', '¿Qué va a encontrar Ana en la cancha?'], 'hot', 190) }),
        at('All three things, though she named none of them. The sheet is the main class, and what Ana said is the annotation.', 'Las tres cosas, aunque no nombró ninguna. La hoja es la clase principal, y lo que dijo Ana es la anotación.', { c1: P.R(440, 60, ['net', 'red'], 'ok', 70), c2: P.R(520, 60, ['lights', 'luces'], 'ok', 70), c3: P.R(455, 100, ['scoreboard', 'tablero'], 'ok', 120), ...P.Q(['everything that is on the sheet', 'todo lo que está en la hoja'], 'ok', 190) }),
      ),
    ),
    Q(
      B('The main class is in `club.app`. You write a test with only `@SpringBootTest` in `club.checks`. There is no other class with that annotation of Boot. What happens when you run it?', 'La clase principal está en `club.app`. Escribís un test con solo `@SpringBootTest` en `club.checks`. No hay otra clase con esa anotación de Boot. ¿Qué pasa al correrlo?'),
      [
        B('It fails before it begins: on its way up there is no main class', 'Falla antes de empezar: hacia arriba no hay ninguna clase principal'),
        B('It works: the search goes up to `club` and from there down to `app`', 'Funciona: la búsqueda sube hasta `club` y desde ahí baja hasta `app`'),
        B('It begins with an empty context, and its fields are left in `null`', 'Empieza con un contexto vacío, y sus campos quedan en `null`'),
      ],
      0,
      B('The path is `club.checks`, then `club`, and nothing more. The test has to be under `club.app`, or name the class with `classes`.', 'El camino es `club.checks`, después `club`, y nada más. El test tiene que estar debajo de `club.app`, o nombrar la clase con `classes`.'),
      [
        null,
        B('It passes through `club`, but it does not go down from there. In `movedTest`, `app` was also just below.', 'Pasa por `club`, pero desde ahí no baja. En `movedTest`, `app` también estaba justo debajo.'),
        B('Without a main class no context starts, not even an empty one: `movedTest` printed `Tests started: 0`.', 'Sin una clase principal no arranca ningún contexto, ni siquiera vacío: `movedTest` imprimió `Tests started: 0`.'),
      ],
      tip(
        2,
        at('In this club, a question goes up: first your section, and then the board. The tennis section has a coordinator.', 'En este club, una pregunta sube: primero tu sección, y después la directiva. La sección de tenis tiene quien coordina.', { board: P.B(235, 14, 170, 42, ['Board', 'Directiva'], 'dim'), ten: P.B(60, 86, 190, 60, ['Tennis', 'Tenis'], '', ['has a coordinator', 'tiene quien coordina']), swi: P.B(390, 86, 190, 60, ['Swimming', 'Natación'], '', ['has no coordinator', 'no tiene']), a1: P.A(155, 82, 270, 60, 'dim'), a2: P.A(485, 82, 370, 60, 'dim') }),
        at('Carla swims, and asks who coordinates. In her section there is nobody. She goes up to the board, and nobody there either.', 'Carla nada, y pregunta quién coordina. En su sección no hay nadie. Sube a la directiva, y ahí tampoco.', { carla: P.R(445, 156, 'Carla', 'gold', 80), a2: P.A(485, 82, 370, 60, 'hot'), ...P.Q(['Does she reach the tennis coordinator?', '¿Llega a quien coordina tenis?'], 'hot', 206) }),
        at('No: questions go up, and never down into another section. She is left without an answer. The sections are packages, and the coordinator is the main class.', 'No: las preguntas suben, y nunca bajan a otra sección. Se queda sin respuesta. Las secciones son paquetes, y quien coordina es la clase principal.', { ten: P.B(60, 86, 190, 60, ['Tennis', 'Tenis'], 'dim', ['nobody asks here', 'acá no pregunta nadie']), a2: P.A(485, 82, 370, 60, 'bad'), ...P.Q(['up, and never down', 'para arriba, y nunca para abajo'], 'ok', 206) }),
      ),
    ),
    Q(
      B('You change `@SpringBootTest` for `@SpringJUnitConfig(ClubApplication.class)`. Your service is still there, but a value of `application.properties` is missing. Why?', 'Cambiás `@SpringBootTest` por `@SpringJUnitConfig(ClubApplication.class)`. Tu servicio sigue estando, pero falta un valor de `application.properties`. ¿Por qué?'),
      [
        B('Auto-configuration is off, and that is what reads the file', 'La auto-configuración está apagada, y es la que lee el archivo'),
        B('`@Value` only works in tests that have an annotation of Boot', '`@Value` solo funciona en tests que tienen una anotación de Boot'),
        B('The file is read by `SpringApplication`, and nobody used it here', 'El que lee el archivo es `SpringApplication`, que no se usó'),
      ],
      2,
      B('The beans come from the annotation of the main class. The file is read by whoever starts the application, and `@SpringJUnitConfig` creates the context without `SpringApplication`.', 'Los beans salen de la anotación de la clase principal. El archivo lo lee quien arranca la aplicación, y `@SpringJUnitConfig` crea el contexto sin `SpringApplication`.'),
      [
        B('It is on: in `withoutBootTest` the service wrote JSON with the mapper that Boot declared.', 'Está prendida: en `withoutBootTest` el servicio escribió JSON con el mapper que declaró Boot.'),
        B('It is an annotation of Spring, and it did work: in `withoutBootTest` it gave `(no name)`, its value by default.', 'Es una anotación de Spring, y funcionó: en `withoutBootTest` dio `(no name)`, su valor por defecto.'),
        null,
      ],
      tip(
        2,
        at('Bruno opens the club every day. He reads the notice of the day at the door, and then sets up what the plan says.', 'Bruno abre el club todos los días. Lee el aviso del día en la puerta, y después arma lo que dice el plano.', { b: P.B(30, 60, 130, 54, 'Bruno', 'hot'), a1: P.A(165, 87, 215, 87), n: P.B(220, 60, 170, 54, ['Notice', 'Aviso'], 'gold', ['court 2 is closed', 'cancha 2 cerrada']), a2: P.A(395, 87, 445, 87), p: P.B(450, 60, 160, 54, ['Plan', 'Plano'], 'ok', ['nets and lights', 'redes y luces']) }),
        at('Today Carla opens. She was given the same plan, and goes straight to set it up.', 'Hoy abre Carla. Le dieron el mismo plano, y va directo a armarlo.', { b: P.B(30, 60, 130, 54, 'Carla', 'hot'), a1: null, a2: null, a3: P.A(95, 118, 440, 118), n: P.B(220, 50, 170, 54, ['Notice', 'Aviso'], 'dim', ['court 2 is closed', 'cancha 2 cerrada']), ...P.Q(['What is the same, and what is missing?', '¿Qué está igual, y qué falta?'], 'hot', 185) }),
        at('The nets and the lights are the same, but nobody read the notice. Bruno is SpringApplication, the plan is the main class, and the notice is the properties file.', 'Las redes y las luces están igual, pero nadie leyó el aviso. Bruno es SpringApplication, el plano es la clase principal, y el aviso es el archivo de propiedades.', { n: P.B(220, 50, 170, 54, ['Notice', 'Aviso'], 'bad', ['nobody read it', 'nadie lo leyó']), ...P.Q(['the plan does not read the notice', 'el plano no lee el aviso'], 'ok', 185) }),
      ),
    ),
  ],
}));

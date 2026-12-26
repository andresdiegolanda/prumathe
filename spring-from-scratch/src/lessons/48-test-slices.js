/* 48 Slices: a test that starts one layer of the application. @WebMvcTest starts the web one, and what
   the controller needs is a mock that @MockBean puts in the context; @DataJpaTest starts the data
   one, over an embedded database, and each test ends with a rollback. */
SPRING_LESSON('test-slices', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Start one layer of the application, and decide yourself what the missing one answers.', 'Arrancá una sola capa de la aplicación, y decidí vos qué contesta la que falta.'),

  scenes: [
    F(
      B('Three layers, and a question for one', 'Tres capas, y una pregunta para una'),
      [
        M('The club keeps its bookings with three layers. The controller receives the request, the service knows the rules, and the repository talks to the database. Each one asks for the one below.', 'El club maneja sus reservas con tres capas. El controller recibe el request, el servicio sabe las reglas, y el repositorio habla con la base. Cada una pide la de abajo.', { mark: ['controller', 'service', 'repository'], at: 'controller' }),
        M('`@SpringBootTest` starts all three, with everything that Boot adds for each one, and also the database.', '`@SpringBootTest` arranca las tres, con todo lo que Boot suma para cada una, y también la base.', { go: ['@SpringBootTest', 'test:1', 'container', 'blue'], mark: ['test:1', 'container', 'db'], at: 'container' }),
        M('But now you want to check one thing: that asking for a booking that does not exist answers 404. The controller decides that.', 'Pero ahora querés comprobar una sola cosa: que pedir una reserva que no existe conteste 404. Eso lo decide el controller.', { go: ['404?', 'test', 'controller', 'purple'], mark: ['controller'], at: 'controller' }),
        M('For that question, the other two layers and the database are too much. A slice is a test that starts only the beans of one layer.', 'Para esa pregunta, las otras dos capas y la base están de más. Un slice es un test que arranca solo los beans de una capa.', { add: [['gone', 400, 216, 300, 56], ['gone', 400, 302, 300, 56], ['gone', 478, 390, 144, 58]], mark: ['controller'], at: 'controller' }),
      ],
      B('A slice proves one layer, and says nothing about whether the layers fit together. For that you still need some test with the whole application.', 'Un slice prueba una capa, y no dice nada de si las capas encajan. Para eso sigue haciendo falta algún test con la aplicación entera.'),
    ),
    F(
      B('The web layer, and a mock', 'La capa web, y un mock'),
      [
        M('`@WebMvcTest` starts the web layer: here, `BookingController`, what Spring MVC needs, and `MockMvc`, to send it requests. It does not look for classes with `@Service`, and there is no repository either.', '`@WebMvcTest` arranca la capa web: acá, `BookingController`, lo que necesita Spring MVC, y `MockMvc`, para mandarle requests. No busca clases con `@Service`, y tampoco hay repositorio.', { go: ['@WebMvcTest', 'test:1', 'controller', 'blue'], mark: ['test:1', 'mvc', 'controller'], at: 'controller' }),
        M('The controller asks for a service, though. `@MockBean` creates a mock, an object that looks like a `BookingService` and answers what the test tells it to, and puts it in the context as one more bean.', 'Pero el controller pide un servicio. `@MockBean` crea un mock, un objeto que se presenta como un `BookingService` y contesta lo que el test le diga, y lo pone en el contexto como un bean más.', { go: ['mock', 'test:3', 'service', 'green'], mark: ['test:3', 'service'], at: 'service' }),
        M('The test tells it what to answer: if they ask you for 7, give this booking. No database has it.', 'El test le dice qué contestar: si te piden la 7, devolvé esta reserva. No está en ninguna base.', { go: ['find(7)', 'test:5', 'service', 'orange'], mark: ['test:5', 'test:6'], at: 'service' }),
        M('And now the request, which goes in through the `DispatcherServlet`. The controller is the real one: it asks the mock for booking 7, receives it, and answers 200 with its JSON.', 'Y ahora el request, que entra por el `DispatcherServlet`. El controller es el de verdad: le pide la reserva 7 al mock, la recibe, y contesta 200 con su JSON.', { go: ['GET /bookings/7', 'test:7', 'servlet', 'purple'], add: [['chip', 41, 413, '200 {"id":7,"memberId":2,"court":3}', 'mint']], mark: ['test:7', 'servlet', 'controller', 'out'], at: 'controller' }),
      ],
      B('The mock answers what you wrote, not what the real service would answer. If the service changes its rule, this test keeps passing.', 'El mock contesta lo que escribiste, no lo que contestaría el servicio de verdad. Si el servicio cambia su regla, este test sigue pasando.'),
    ),
    F(
      B('The data layer, and its rollback', 'La capa de datos, y su rollback'),
      [
        M('`@DataJpaTest` starts the other end: the entities, the repositories and what JPA needs. The controller and the service stay out.', '`@DataJpaTest` arranca la otra punta: las entidades, los repositorios y lo que necesita JPA. El controller y el servicio quedan afuera.', { go: ['@DataJpaTest', 'test:1', 'repository', 'blue'], mark: ['test:1', 'repository', 'controller', 'service'], at: 'repository' }),
        M('This is not the database of the application: Boot puts an embedded one in its place, only for these tests.', 'La base no es la de la aplicación: Boot pone en su lugar una embebida, solo para estos tests.', { go: ['H2', 'test:1', 'db', 'blue'], mark: ['db'], at: 'db' }),
        M('To have something to find, the test writes a row with `TestEntityManager`: an `EntityManager` with shortcuts made for tests.', 'Para tener algo que encontrar, el test escribe una fila con `TestEntityManager`: un `EntityManager` con atajos pensados para tests.', { go: ['Booking(2, 3)', 'test:4', [627, 385], 'orange'], add: [['pill', 548, 370, 154, B('Bruno, court 3', 'Bruno, cancha 3')]], mark: ['test:4', 'test:5', 'manager'], at: 'manager' }),
        M('Then it calls the method that it wants to check. The query goes out as real SQL, and finds the booking of Bruno.', 'Después llama al método que quiere comprobar. La consulta sale como SQL de verdad, y encuentra la reserva de Bruno.', { go: [B('1 booking', '1 reserva'), [627, 385], 'repository', 'green'], mark: ['test:6', 'repository'], at: 'repository' }),
        M('Nobody wrote `@Transactional`, but `@DataJpaTest` already has it: each test runs inside a transaction, and Spring does a rollback at the end. The row disappears, and the database is left as it was.', 'Nadie escribió `@Transactional`, pero `@DataJpaTest` ya la trae: cada test corre adentro de una transacción, y Spring hace un rollback al final. La fila desaparece, y la base queda como estaba.', { go: ['rollback', 'test:1', [627, 385], 'blue'], add: [['text', 399, 322, B('TRANSACTION OF THE TEST', 'TRANSACCIÓN DEL TEST'), 11, 'blue', 'start'], ['gone', 544, 369, 162, 31]], mark: ['test:1', 'db'], at: 'db' }),
      ],
      B('H2 is not your production database. A query that only another database understands is tested against that one: `@AutoConfigureTestDatabase(replace = Replace.NONE)` leaves the `DataSource` that you configured.', 'H2 no es la base de tu producción. Una consulta que solo entiende otra base se prueba contra esa: `@AutoConfigureTestDatabase(replace = Replace.NONE)` deja el `DataSource` que configuraste.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = 'SLICES';

    if (step === 0) {
      const ask = k.value('ask', 'whole');
      const cases = {
        whole: ['@SpringBootTest', 'WholeApplication', t('The whole application, for one question.', 'La aplicación entera, para una pregunta.'), t('It starts the whole application.', 'Arranca la aplicación entera.')],
        web: ['@WebMvcTest', 'WebSliceTest', t('Only the web layer; the service is a mock.', 'Solo la capa web; el servicio es un mock.'), t('It starts the web layer. The test puts in the service.', 'Arranca la capa web. El servicio lo pone el test.')],
        data: ['@DataJpaTest', 'DataSliceTest', t('Only the data layer, with its database.', 'Solo la capa de datos, con su base.'), t('It starts the data layer, over an embedded database.', 'Arranca la capa de datos, sobre una base embebida.')],
      };
      const [annotation, name, claim, info] = cases[ask];
      let s = k.heading(title, claim) + k.moment('start');
      s += k.code('test', 35, 96, 280, ask === 'whole' ? 'ContextsTest.java' : `${name}.java`, [annotation, `class ${name} {`, '  // ...', '}'], { info: t('A test class of the lab, shortened.', 'Una clase de test del laboratorio, abreviada.'), lines: { 1: info } });
      s += k.line(319, 131, 371, 131, C.blue);
      s += k.container('container', 375, 108, 350, 268, 'ApplicationContext', { info: t('The context of the test. Besides these three, it has the beans of Boot.', 'El contexto del test. Además de estos tres, tiene los beans de Boot.') });
      const absent = t('not in this context', 'no está en este contexto');
      const web = ask !== 'data', data = ask !== 'web';
      s += k.bean('controller', 400, 130, 300, 'bookingController', web ? 'BookingController' : absent, { state: web ? '' : 'ghost', info: t('The web layer: it turns a request into a call.', 'La capa web: convierte un request en una llamada.') });
      s += k.bean('service', 400, 216, 300, 'bookingService', ask === 'data' ? absent : 'BookingService', { state: ask === 'data' ? 'ghost' : '', scope: ask === 'web' ? 'mock' : '', info: ask === 'web' ? t('A mock: it answers what the test tells it to.', 'Un mock: contesta lo que el test le dice.') : t('The layer in the middle: the rules of the club.', 'La capa del medio: las reglas del club.') });
      s += k.bean('repository', 400, 302, 300, 'bookingRepository', data ? 'BookingRepository' : absent, { state: data ? '' : 'ghost', info: t('The data layer: it finds and saves.', 'La capa de datos: busca y guarda.') });
      if (web) s += k.inject(550, 214, 550, 189);
      if (ask === 'whole') s += k.inject(550, 300, 550, 275);
      if (data) s += k.line(550, 361, 550, 387, C.ink);
      s += k.cyl(478, 390, 144, 58, 'H2', '', data ? C.ink : C.line, 'db', data ? t('The embedded database.', 'La base embebida.') : t('Nobody uses it in this test.', 'En este test no la usa nadie.'));
      k.toggle('ask', 'The test asks for', 'El test pide', [['whole', 'everything', 'todo'], ['web', 'the web layer', 'la capa web'], ['data', 'the data layer', 'la capa de datos']], ask);
      return s;
    }

    if (step === 1) {
      const kind = k.value('double', 'bean'), inside = kind === 'bean', touched = k.state.double !== undefined;
      let s = k.heading(title, inside ? t('A real controller, and a service that you direct.', 'Un controller de verdad, y un servicio que dirigís vos.') : t('The mock stayed outside: nothing starts.', 'El mock quedó afuera: no arranca nada.')) + k.moment(inside ? 'call' : 'start');
      s += k.code('test', 35, 92, 310, 'WebSliceTest.java', ['@WebMvcTest(BookingController.class)', 'class WebSliceTest {', `  ${inside ? '@MockBean' : '@Mock'} BookingService service;`, '', '  when(service.find(7))', '      .thenReturn(Optional.of(booking));', '  mvc.perform(get("/bookings/7"));'], {
        info: t('The test, shortened. The last three lines belong to a test method.', 'El test, abreviado. Las tres últimas líneas son de un método de test.'),
        lines: {
          1: t('The slice of the web layer, with a single controller.', 'El slice de la capa web, con un solo controller.'),
          3: inside ? t('It comes from Spring Boot: it creates a mock and puts it in the context.', 'Es de Spring Boot: crea un mock y lo pone en el contexto.') : t('It comes from Mockito: it creates a mock and leaves it in this field. The container does not know about it.', 'Es de Mockito: crea un mock y lo deja en este campo. El contenedor no lo conoce.'),
        },
      });
      s += k.container('container', 385, 108, 340, 262, 'ApplicationContext', { state: inside ? '' : 'off' });
      s += k.bean('mvc', 400, 128, 112, 'mockMvc', 'MockMvc', { state: inside ? '' : 'ghost', info: t('@WebMvcTest configures it too: the way in for the requests of the test.', 'También lo configura @WebMvcTest: es la entrada para los requests del test.') });
      s += k.bean('servlet', 552, 128, 158, 'DispatcherServlet', '', { state: inside ? '' : 'ghost', info: t('It receives the request and finds the method of the controller, as in the running application.', 'Recibe el request y encuentra el método del controller, como en la aplicación andando.') });
      s += k.bean('controller', 400, 212, 310, 'bookingController', 'BookingController', { state: inside ? '' : 'ghost', info: t('The real controller of the club. It asks for a BookingService in its constructor.', 'El controller de verdad del club. Pide un BookingService en su constructor.') });
      s += k.bean('service', 400, 296, 310, inside ? 'bookingService' : t('no BookingService', 'ningún BookingService'), inside ? 'BookingService' : '', { state: inside ? '' : 'ghost', scope: inside ? 'mock' : '', info: inside ? t('The mock of @MockBean: a bean like any other for whoever asks for it.', 'El mock de @MockBean: para quien lo pide, un bean como cualquier otro.') : t('Nobody put a service in the context.', 'Nadie puso un servicio en el contexto.') });
      if (inside) {
        s += k.call(349, 156, 397, 156) + k.call(515, 156, 549, 156) + k.call(631, 187, 631, 209) + k.call(490, 271, 490, 293) + k.inject(610, 294, 610, 271);
      } else {
        s += k.object('loose', 35, 282, 310, 'service', 'BookingService', { tag: 'mock', info: t('The mock of @Mock: it is in the field of the test, and nowhere else.', 'El mock de @Mock: está en el campo del test, y en ningún otro lado.') });
        s += k.cross(371, 310, 9);
      }
      s += k.bean('repository', 400, 390, 310, 'bookingRepository', t('not started', 'no arrancó'), { state: 'ghost', info: t('The data layer: this slice does not start it.', 'La capa de datos: este slice no la arranca.') });
      s += k.output('out', 35, 390, 310, 'TERMINAL', [inside ? (touched ? '200 {"id":7,"memberId":2,"court":3}' : '') : 'NoSuchBeanDefinitionException'], { info: inside ? t('The response that the test receives.', 'La response que recibe el test.') : t('The controller asked for a BookingService, and the container has none.', 'El controller pidió un BookingService, y el contenedor no tiene ninguno.') });
      k.toggle('double', 'The service of the test', 'El servicio del test', [['bean', '@MockBean', '@MockBean'], ['mock', '@Mock', '@Mock']], kind);
      return s;
    }

    const tx = k.value('tx', 'yes') === 'yes', touched = k.state.tx !== undefined;
    let s = k.heading(title, tx ? t('A real repository, over a real database.', 'Un repositorio de verdad, sobre una base de verdad.') : t('With no transaction, the row stays.', 'Sin transacción, la fila queda.')) + k.moment('call');
    // TestEntityManager needs a transaction: without one, the test writes with the repository.
    const row = tx ? t('Bruno, court 3', 'Bruno, cancha 3') : t('Ana, court 5', 'Ana, cancha 5');
    s += k.code('test', 35, 92, 310, 'DataSliceTest.java', tx
      ? ['@DataJpaTest', 'class DataSliceTest {', '  @Test void findsByCourt() {', '    entityManager.persistAndFlush(', '        new Booking(2, 3));', '    bookings.findByCourt(3);', '  }']
      : ['@DataJpaTest', 'class DataSliceTest {', '  @Transactional(propagation =', '      Propagation.NOT_SUPPORTED)', '  void leavesItThere() {', '    bookings.save(new Booking(1, 5));', '  }'], {
      info: t('The test, shortened. Its two fields receive their beans with @Autowired.', 'El test, abreviado. Sus dos campos reciben sus beans con @Autowired.'),
      lines: { 1: t('The slice of the data layer. It has @Transactional inside.', 'El slice de la capa de datos. Tiene @Transactional adentro.') },
    });
    s += k.container('container', 385, 108, 340, 176);
    s += k.bean('repository', 400, 128, 310, 'bookingRepository', 'BookingRepository', { info: t('The real repository, with its query.', 'El repositorio de verdad, con su consulta.') });
    s += k.bean('manager', 400, 212, 310, 'testEntityManager', 'TestEntityManager', { info: t('It writes and reads entities for the test, without going through the repository.', 'Escribe y lee entidades para el test, sin pasar por el repositorio.') });
    s += k.call(349, 156, 397, 156) + (tx ? k.call(349, 192, 397, 232) : '');
    s += k.zone(385, 302, 340, 146, !touched ? '' : tx ? t('TRANSACTION OF THE TEST', 'TRANSACCIÓN DEL TEST') : t('NO TRANSACTION OF THE TEST', 'SIN TRANSACCIÓN DEL TEST'), tx ? C.blue : C.red);
    s += k.cyl(400, 334, 116, 100, 'booking', t('H2, in memory', 'H2, en memoria'), C.ink, 'db', t('The embedded database that Boot put in place of the database of the application.', 'La base embebida que Boot puso en el lugar de la de la aplicación.'));
    s += k.zone(534, 334, 178, 100, t('ITS NEW ROWS', 'SUS FILAS NUEVAS'));
    if (touched) s += k.pill(548, 370, 154, row, tx ? C.amber : C.mint) + (tx ? k.ghost(544, 369, 162, 31) : '');
    const absent = t('not here', 'no está');
    s += k.bean('controller', 35, 390, 150, 'controller', absent, { state: 'ghost', info: t('The web layer: this slice does not start it.', 'La capa web: este slice no la arranca.') });
    s += k.bean('service', 195, 390, 150, 'service', absent, { state: 'ghost', info: t('A class with @Service: this slice does not look for it.', 'Una clase con @Service: este slice no la busca.') });
    k.toggle('tx', 'The transaction', 'La transacción', [['yes', 'the usual one', 'la de siempre'], ['no', 'NOT_SUPPORTED', 'NOT_SUPPORTED']], tx ? 'yes' : 'no');
    return s;
  },

  experiment: B('In the second scene, change `@MockBean` to `@Mock`. Where is the mock now, and what does the controller lack?', 'En la segunda escena, cambiá `@MockBean` por `@Mock`. ¿Dónde está ahora el mock, y qué le falta al controller?'),

  lab: [
    {
      title: B('Three contexts, side by side', 'Tres contextos, lado a lado'),
      text: B('Open the three classes of the club: `BookingController`, `BookingService` and `BookingRepository`. The experiment asks for the context of three test classes, each one with its annotation, and looks for those layers in each. `TestContextManager` is the piece of Spring that prepares the context of a test.', 'Abrí las tres clases del club: `BookingController`, `BookingService` y `BookingRepository`. El experimento pide el contexto de tres clases de test, cada una con su anotación, y busca esas capas en cada uno. `TestContextManager` es la pieza de Spring que prepara el contexto de un test.'),
      open: ['BookingController.java', 'BookingService.java', 'BookingRepository.java', 'ContextsTest.java'],
      predict: B('Which layers will the context of `@WebMvcTest` have? And the context of `@DataJpaTest`?', '¿Qué capas va a tener el de `@WebMvcTest`? ¿Y el de `@DataJpaTest`?'),
      scene: 0,
      run: 'threeContexts',
      see: [T('The layers of each context, and how many beans it has in total.', 'Las capas de cada contexto, y cuántos beans tiene en total.', '@SpringBootTest: [controller, service, repository]', '@WebMvcTest: [controller, a mock of the service]', '@DataJpaTest: [repository]', 'Beans: 197, 108 and 71')],
      why: B('Each slice limits two things: which of your classes are looked for, and which auto-configurations are applied. That is why the beans of Boot also go down, and not only yours.', 'Cada slice limita dos cosas: qué clases tuyas se buscan, y qué auto-configuraciones se aplican. Por eso bajan también los beans de Boot, y no solo los tuyos.'),
      limit: B('The three numbers belong to this kit: another version or another library gives others. What matters is the difference. And fewer beans does not say how much faster it is: that would have to be measured.', 'Los tres números son de este kit: con otra versión u otra biblioteca son otros. Lo que importa es la diferencia. Y tener menos beans no dice cuánto más rápido es: eso habría que medirlo.'),
    },
    {
      title: B('A controller with its service replaced', 'Un controller con su servicio reemplazado'),
      text: B('In `WebSliceTest`, the service is a mock. With `when(...).thenReturn(...)` the test tells it what to answer for number 7: a booking of Bruno, who is member 2. Then it asks for 7 and for 8.', 'En `WebSliceTest`, el servicio es un mock. Con `when(...).thenReturn(...)` el test le dice qué contestar por el número 7: una reserva de Bruno, que es el socio 2. Después pide la 7 y la 8.'),
      open: ['WebSliceTest.java', 'BookingController.java'],
      predict: B('Nobody told the mock anything about 8. Will there be an exception, a 200 or a 404?', 'Nadie le dijo nada al mock sobre la 8. ¿Va a haber una excepción, un 200 o un 404?'),
      scene: 1,
      beside: { scene: 1 },
      run: 'mockedService',
      see: [T('The booking that the test invented, and a 404 for the other one.', 'La reserva que inventó el test, y un 404 para la otra.', 'Booking 7: 200 {"id":7,"memberId":2,"court":3}', 'Booking 8: 404')],
      why: B('A mock does not fail when nobody told it what to answer: it answers something empty. Here, an empty `Optional`, and the controller turns it into a 404. That part, the work of the controller, is what this test checks.', 'Un mock no falla cuando le preguntan algo que nadie le dijo: contesta algo vacío. Acá, un `Optional` vacío, y el controller lo convierte en un 404. Esa parte, la del controller, es lo que comprueba este test.'),
      limit: B('It does not prove that booking 7 exists, or that the service finds it. And what you tell the mock holds for this test only: Boot clears it when each test ends.', 'No prueba que exista la reserva 7, ni que el servicio la encuentre. Y lo que le decís al mock vale para este test: Boot lo borra cuando termina cada uno.'),
    },
    {
      title: B('`@MockBean` and `@Mock`', '`@MockBean` y `@Mock`'),
      text: B('`WebSliceTest` has two mocks of the same class: `service`, with `@MockBean`, from Spring Boot, and `loose`, with `@Mock`, from Mockito. The experiment asks the context for its `BookingService` and compares. In your IDE, put a breakpoint on the first `println`.', '`WebSliceTest` tiene dos mocks de la misma clase: `service`, con `@MockBean`, que es de Spring Boot, y `loose`, con `@Mock`, que es de Mockito. El experimento le pide al contexto su `BookingService` y compara. En tu IDE, poné un breakpoint en el primer `println`.'),
      open: ['WebSliceTest.java'],
      predict: B('Will `getBean` find one, or complain that there are two?', '¿`getBean` va a encontrar uno, o se va a quejar de que hay dos?'),
      scene: 1,
      run: 'whichIsTheBean',
      see: [
        T('Only one is in the context.', 'En el contexto hay uno solo.', 'Is the bean the mock of @MockBean? true', 'Is the bean the mock of @Mock? false'),
        I('`bean` and `this.service` are the same object; `this.loose` is another one.', '`bean` y `this.service` son el mismo objeto; `this.loose` es otro.'),
      ],
      why: B('`@Mock` creates the object and leaves it in the field: the container does not know about it. `@MockBean` also registers it as a bean and, if there was already one of that type, the mock takes its place.', '`@Mock` crea el objeto y lo deja en el campo: el contenedor no se entera. `@MockBean` además lo registra como bean, y si ya había uno de ese tipo, toma su lugar.'),
      limit: B('It also works with `@SpringBootTest`. But a context with a mock is another context: tests that replace different beans do not share the one in the cache, and each one starts its own.', 'También sirve con `@SpringBootTest`. Pero un contexto con un mock es otro contexto: los tests que reemplazan beans distintos no comparten el del caché, y cada uno arranca el suyo.'),
      change: {
        text: B('Above the field `service`, write `@Mock` in place of `@MockBean`, and run it again.', 'Arriba del campo `service`, escribí `@Mock` en lugar de `@MockBean`, y volvé a correr.'),
        result: B('It ends with `FAILED`, and in place of the two lines there is a long exception. Look for its last `Caused by`: there is no bean of the type `BookingService`, and the controller asks for one. The context did not start. Put `@MockBean` back before you go on.', 'Termina con `FAILED`, y en lugar de las dos líneas sale una excepción larga. Buscá su último `Caused by`: no hay ningún bean del tipo `BookingService`, y el controller pide uno. El contexto no arrancó. Volvé a poner `@MockBean` antes de seguir.'),
        covered: 'onlyMock',
      },
    },
    {
      title: B('Where `@Mock` is enough', 'Donde alcanza `@Mock`'),
      text: B('The layer in the middle also has something to check: a court is free if nobody booked it. `ServiceAloneTest` has no annotation of Spring: `MockitoExtension`, an extension for JUnit, creates the mock of the repository, and the test creates the service with `new`.', 'La capa del medio también tiene algo para comprobar: una cancha está libre si nadie la reservó. `ServiceAloneTest` no tiene ninguna anotación de Spring: `MockitoExtension`, una extensión para JUnit, crea el mock del repositorio, y el test hace el `new` del servicio.'),
      open: ['ServiceAloneTest.java', 'BookingService.java'],
      predict: B('The mock knows about one booking, on court 3. What will the service say about court 4?', 'El mock sabe de una reserva, en la cancha 3. ¿Qué va a decir el servicio de la cancha 4?'),
      scene: 0,
      run: 'withoutSpring',
      see: [T('Court 3 is taken and court 4 is free.', 'La 3 está tomada y la 4 está libre.', 'Is court 3 free? false', 'Is court 4 free? true')],
      why: B('The service asks for its repository in the constructor, so you can give it one by hand. For court 4 the mock answers an empty list, and the service says that it is free. No context was started.', 'El servicio pide su repositorio en el constructor, así que se lo podés dar a mano. Por la cancha 4 el mock contesta una lista vacía, y el servicio dice que está libre. No se arrancó ningún contexto.'),
      limit: B('Here nobody checked `findByCourt`: the mock answers whatever you tell it, even if the real query were wrong. The other slice is there for that.', 'Acá nadie comprobó `findByCourt`: el mock contesta lo que le digas, aunque la consulta de verdad estuviera mal. Para eso está el otro slice.'),
    },
    {
      title: B('A repository against its database', 'Un repositorio contra su base'),
      text: B('In `DataSliceTest`, the test writes a booking with `TestEntityManager`. `persistAndFlush` sends the `INSERT` right away, and `clear` makes it forget the object. Then it calls `findByCourt`. `showSql = false` is there because this slice prints each SQL statement if you do not say otherwise.', 'En `DataSliceTest`, el test escribe una reserva con `TestEntityManager`. `persistAndFlush` manda el `INSERT` en el momento, y `clear` hace que se olvide del objeto. Después llama a `findByCourt`. `showSql = false` está porque este slice imprime cada sentencia SQL si no le decís otra cosa.'),
      open: ['DataSliceTest.java', 'BookingRepository.java'],
      predict: B('If the object was forgotten, will the repository find the booking?', 'Si el objeto quedó olvidado, ¿el repositorio va a encontrar la reserva?'),
      scene: 2,
      beside: { scene: 2 },
      run: 'findsByCourt',
      see: [T('It finds it: it is in the table.', 'La encuentra: está en la tabla.', 'Bookings of court 3: 1', 'Who booked it: member 2')],
      why: B('What was forgotten is the object, not the row. The repository ran its query and built another object with what it read. That way, what the test sees comes from the database.', 'Lo que se olvidó es el objeto, no la fila. El repositorio corrió su consulta y armó otro objeto con lo que leyó. Así, lo que ve el test sale de la base.'),
      limit: B('You could also have written the row with `save`. `TestEntityManager` avoids preparing the test with the same repository that you are checking.', 'La fila también la podrías haber escrito con `save`. `TestEntityManager` evita preparar el test con el mismo repositorio que estás comprobando.'),
    },
    {
      title: B('Which database is it', 'Qué base es'),
      text: B('Look for `spring.datasource.url` in `application.properties`: it is the database of the application. The experiment reads that property, asks the `DataSource` of the slice for a connection, and compares the two addresses.', 'Buscá `spring.datasource.url` en `application.properties`: es la base de la aplicación. El experimento lee esa propiedad, le pide una conexión al `DataSource` del slice, y compara las dos direcciones.'),
      open: ['application.properties', 'DataSliceTest.java'],
      predict: B('The slice also reads `application.properties`. Will it connect where the file says?', 'El slice también lee `application.properties`. ¿Se va a conectar adonde dice el archivo?'),
      scene: 2,
      beside: { scene: 2 },
      run: 'anotherDatabase',
      see: [T('No: it is another H2, also in memory.', 'No: es otro H2, también en memoria.', 'The file says: jdbc:h2:mem:club', 'Does the test use that one? false', 'Is it an H2 in memory? true')],
      why: B('The property is there, but `@DataJpaTest` replaces the `DataSource` with an embedded one. That way, a test does not write by mistake in the database that the file names.', 'La propiedad está, pero `@DataJpaTest` reemplaza el `DataSource` por uno embebido. Así, un test no escribe por error en la base que nombra el archivo.'),
      limit: B('For that it needs an embedded database among the libraries; here it is H2. With `@SpringBootTest` nothing is replaced: that test uses the database of the file.', 'Para eso necesita una base embebida entre las bibliotecas; acá es H2. La de `@SpringBootTest` no se reemplaza: ese test usa la del archivo.'),
    },
    {
      title: B('What a test leaves', 'Lo que deja un test'),
      text: B('`rolledBack` runs twice, over the same context and the same database. Each round counts the bookings of court 4, adds one with `save` and counts again. Check that neither the method nor the class has `@Transactional`.', '`rolledBack` corre dos veces, sobre el mismo contexto y la misma base. Cada vuelta cuenta las reservas de la cancha 4, agrega una con `save` y vuelve a contar. Fijate que ni el método ni la clase tienen `@Transactional`.'),
      open: ['DataSliceTest.java'],
      predict: B('How many will the second round find when it starts?', '¿Cuántas va a encontrar la segunda vuelta al empezar?'),
      scene: 2,
      beside: { scene: 2 },
      run: 'rolledBack',
      see: [T('None: the booking of the first round is no longer there.', 'Ninguna: la de la primera ya no está.', 'round 1: found 0, then 1', 'round 2: found 0, then 1')],
      why: B('`@DataJpaTest` has `@Transactional` inside. Each test has its transaction, `save` joins it, and at the end Spring does the rollback, as in any transactional test.', '`@DataJpaTest` tiene `@Transactional` adentro. Cada test tiene su transacción, `save` se suma a ella, y al final Spring hace el rollback, como en cualquier test transaccional.'),
      limit: B('This belongs to this slice: `@SpringBootTest` and `@WebMvcTest` do not open a transaction by themselves. And what another transaction confirms stays, here too.', 'Esto es de este slice: `@SpringBootTest` y `@WebMvcTest` no abren una transacción por su cuenta. Y lo que confirma otra transacción queda, también acá.'),
      change: {
        text: B('Above `rolledBack`, add `@Transactional(propagation = Propagation.NOT_SUPPORTED)`, as `leavesItThere` has, and run it again.', 'Arriba de `rolledBack`, agregá `@Transactional(propagation = Propagation.NOT_SUPPORTED)`, como tiene `leavesItThere`, y volvé a correr.'),
        result: B('The second round finds 1: with no transaction around, each `save` was confirmed. Both rounds end in `FAILED`, because they check that there is a transaction of the test and there is none.', 'La segunda vuelta encuentra 1: sin una transacción alrededor, cada `save` se confirmó. Las dos terminan en `FAILED`, porque comprueban que hay una transacción del test y no hay ninguna.'),
        covered: 'leavesItThere',
      },
    },
  ],

  takeaway: B(
    'A slice starts one layer: `@WebMvcTest`, the web layer; `@DataJpaTest`, the data layer, over an embedded database and with a rollback after each test. If the layer lacks something, you add it with `@MockBean`, which leaves a mock in the context. `@Mock` only creates the object.',
    'Un slice arranca una sola capa: `@WebMvcTest`, la web; `@DataJpaTest`, la de datos, sobre una base embebida y con un rollback después de cada test. Lo que le falta a la capa lo ponés con `@MockBean`, que deja un mock en el contexto. `@Mock` solo crea el objeto.',
  ),

  source: ['Spring Boot 2.5 · Auto-configured tests', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.testing.spring-boot-applications.autoconfigured-tests'],

  changed: {
    since: '4.0',
    text: B('`@MockBean` is deprecated since Spring Boot 3.4, and in 4.0 it no longer exists. `@MockitoBean`, from Spring Framework, takes its place: it goes on the test and not on a `@Configuration` class. `@WebMvcTest` and `@DataJpaTest` are still there, in other packages.', '`@MockBean` está deprecado desde Spring Boot 3.4, y en la 4.0 ya no existe. Su lugar lo ocupa `@MockitoBean`, de Spring Framework: va en el test y no en una clase `@Configuration`. `@WebMvcTest` y `@DataJpaTest` siguen estando, en otros paquetes.'),
    source: ['Spring Boot 4.0 Migration Guide', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide'],
  },

  terms: [
    {
      id: 'slice',
      short: B('A test that starts only the beans of one layer of the application, with the auto-configuration that this layer needs.', 'Un test que arranca solo los beans de una capa de la aplicación, con la auto-configuración que esa capa necesita.'),
      more: B('Each one has its annotation: `@WebMvcTest`, `@DataJpaTest`, and others for JSON, JDBC or a REST client. A test class carries only one.', 'Cada uno tiene su anotación: `@WebMvcTest`, `@DataJpaTest`, y otras para JSON, JDBC o un cliente REST. Una clase de test lleva una sola.'),
      match: { en: ['slice', 'slices'], es: ['slice', 'slices'] },
      see: ['web-mvc-test', 'data-jpa-test', 'spring-boot-test'],
      scene: 0,
    },
    {
      id: 'mock',
      short: B('An object that takes the place of another one in a test, with the same type, and answers what the test tells it to.', 'Un objeto que toma el lugar de otro en un test, con su mismo tipo, y contesta lo que el test le dice.'),
      more: B('Here Mockito creates it. If nobody told it what to answer, it answers something empty: `null`, 0, `false`, an empty list or an empty `Optional`.', 'Acá lo crea Mockito. Si le preguntan algo que nadie le dijo, contesta algo vacío: `null`, 0, `false`, una lista vacía o un `Optional` vacío.'),
      match: { en: ['mock', 'mocks'], es: ['mock', 'mocks'] },
      see: ['mock-bean', 'slice'],
      scene: 1,
    },
    {
      id: 'mock-bean',
      term: B('@MockBean', '@MockBean'),
      short: B('An annotation of Spring Boot for tests: it creates a mock, puts it in the context as a bean, and leaves it in the field.', 'Una anotación de Spring Boot para tests: crea un mock, lo pone en el contexto como un bean, y lo deja en el campo.'),
      more: B('If there was a bean of that type, it takes its place. `@Mock`, of Mockito, creates the object and does not touch the context.', 'Si había un bean de ese tipo, toma su lugar. `@Mock`, de Mockito, crea el objeto y no toca el contexto.'),
      match: { en: ['@MockBean'], es: ['@MockBean'] },
      see: ['mock', 'context-cache'],
      scene: 1,
    },
    {
      id: 'web-mvc-test',
      term: B('@WebMvcTest', '@WebMvcTest'),
      short: B('The slice of the web layer: it starts the controllers, what Spring MVC needs, and `MockMvc`.', 'El slice de la capa web: arranca los controllers, lo que necesita Spring MVC, y `MockMvc`.'),
      more: B('With a class in parentheses it starts only that controller. The classes with `@Service`, `@Repository` or `@Component` stay out.', 'Con una clase entre paréntesis arranca solo ese controller. Las clases con `@Service`, `@Repository` o `@Component` quedan afuera.'),
      match: { en: ['@WebMvcTest'], es: ['@WebMvcTest'] },
      see: ['slice', 'mock-mvc', 'mock-bean'],
      scene: 1,
    },
    {
      id: 'data-jpa-test',
      term: B('@DataJpaTest', '@DataJpaTest'),
      short: B('The slice of the data layer: it starts the entities, the repositories and what JPA needs, over an embedded database.', 'El slice de la capa de datos: arranca las entidades, los repositorios y lo que necesita JPA, sobre una base embebida.'),
      more: B('It has `@Transactional` inside, so each test ends with a rollback. It also brings a `TestEntityManager`.', 'Tiene `@Transactional` adentro, así que cada test termina con un rollback. También trae un `TestEntityManager`.'),
      match: { en: ['@DataJpaTest'], es: ['@DataJpaTest'] },
      see: ['slice', 'test-entity-manager', 'test-managed-transaction'],
      scene: 2,
    },
    {
      id: 'test-entity-manager',
      term: B('TestEntityManager', 'TestEntityManager'),
      short: B('A bean for tests that writes and reads entities, with some of the methods of `EntityManager` and shortcuts such as `persistAndFlush`.', 'Un bean para tests que escribe y lee entidades, con algunos de los métodos de `EntityManager` y atajos como `persistAndFlush`.'),
      more: B('It is used to prepare the rows of a test without going through the repository that is being checked. It needs a transaction, and `@DataJpaTest` gives it one.', 'Se usa para preparar las filas de un test sin pasar por el repositorio que se comprueba. Necesita una transacción, y `@DataJpaTest` se la da.'),
      match: { en: ['TestEntityManager'], es: ['TestEntityManager'] },
      see: ['entity-manager', 'data-jpa-test'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('What does a slice, such as `@WebMvcTest`, start?', '¿Qué arranca un slice, como `@WebMvcTest`?'),
      [
        B('The whole application, with a mock in place of each bean', 'La aplicación entera, con un mock en el lugar de cada bean'),
        B('No context: it creates the class under test with a `new`', 'Ningún contexto: crea la clase que se prueba con un `new`'),
        B('A smaller context, with the beans of only one layer', 'Un contexto más chico, con los beans de una sola capa'),
      ],
      2,
      B('It is a context like any other, with fewer things: the classes of that layer and the auto-configurations that it needs. In `threeContexts` it had little more than half the beans of the whole application.', 'Es un contexto como cualquier otro, con menos cosas: las clases de esa capa y las auto-configuraciones que necesita. En `threeContexts` tenía poco más de la mitad de los beans de la aplicación entera.'),
      [
        B('The slice does not create any mock: it was the test that asked for the mock of the service. And the repository was not even there.', 'El slice no crea ningún mock: el del servicio lo pidió el test. Y el repositorio ni siquiera estaba.'),
        B('That is what `withoutSpring` does. In `WebSliceTest` there was a container, and it created the controller.', 'Eso hace `withoutSpring`. En `WebSliceTest` había un contenedor, y fue el que creó el controller.'),
        null,
      ],
      tip(
        2,
        at('The electric panel of the club has one switch for each place: the bar, the court and the pool. At night, somebody turns on all three.', 'El tablero eléctrico del club tiene una llave por lugar: el bar, la cancha y la pileta. A la noche, alguien prende las tres.', { bar: P.B(50, 55, 160, 70, ['bar', 'bar'], 'gold', ['on', 'prendido']), court: P.B(240, 55, 160, 70, ['court', 'cancha'], 'gold', ['on', 'prendida']), pool: P.B(430, 55, 160, 70, ['pool', 'pileta'], 'gold', ['on', 'prendida']) }),
        at('This afternoon Ana came to check the lamps of the court. She turned on a single switch.', 'Esta tarde Ana vino a revisar los focos de la cancha. Prendió una sola llave.', { bar: P.B(50, 55, 160, 70, ['bar', 'bar'], 'off'), pool: P.B(430, 55, 160, 70, ['pool', 'pileta'], 'off'), ana: P.R(290, 140, 'Ana', 'hot', 60), ...P.Q(['Are these lamps the real ones?', '¿Estos focos son los de verdad?'], 'hot', 200) }),
        at('Yes, and with their real current: what is missing is the rest of the club. The panel is the context, and a single switch is a slice.', 'Sí, y con su corriente de verdad: lo que falta es el resto del club. El tablero es el contexto, y una sola llave es un slice.', { court: P.B(240, 55, 160, 70, ['web layer', 'capa web'], 'ok', ['real', 'de verdad']), ana: P.R(280, 140, ['the test', 'el test'], 'hot', 80), ...P.Q(['one layer on, the others off', 'una capa prendida, las otras no'], 'ok', 200) }),
      ),
    ),
    Q(
      B('A class has `@WebMvcTest(BookingController.class)` and a single field for the service: `@Mock BookingService service`. What happens when it runs?', 'Una clase tiene `@WebMvcTest(BookingController.class)` y un solo campo para el servicio: `@Mock BookingService service`. ¿Qué pasa al correrla?'),
      [
        B('It does not start: there is no `BookingService` in the context', 'No arranca: no hay ningún `BookingService` en el contexto'),
        B('It works: Spring takes the mock of the field for the controller', 'Funciona: Spring toma el mock del campo para el controller'),
        B('It starts, and the controller is left with a `null` service', 'Arranca, y el controller se queda con un servicio en `null`'),
      ],
      0,
      B('The slice leaves out the classes with `@Service`, and `@Mock` does not touch the context. The controller asks for a service in its constructor and nobody gives it one, as in `onlyMock`.', 'El slice deja afuera las clases con `@Service`, y `@Mock` no toca el contexto. El controller pide un servicio en su constructor y nadie se lo da, como en `onlyMock`.'),
      [
        null,
        B('Spring does not look for beans in the fields of the test. In `whichIsTheBean`, the mock of `@Mock` was another object.', 'Spring no busca beans en los campos del test. En `whichIsTheBean`, el de `@Mock` era otro objeto.'),
        B('A dependency of the constructor that is missing is not filled with `null`: the container says so with an exception.', 'Una dependencia del constructor que falta no se completa con `null`: el contenedor avisa con una excepción.'),
      ],
      tip(
        2,
        at('For the match, the referee looks at one sheet. It has a blank: today the goalkeeper cannot come.', 'Para el partido, el árbitro mira una planilla. En ella hay un hueco: hoy la arquera no puede venir.', { sheet: P.L(50, 50, 330, 80), sname: P.X(215, 40, ['the sheet', 'la planilla'], 'dim'), p1: P.R(65, 77, 'Ana', 'ok', 90), p2: P.R(170, 77, 'Carla', 'ok', 90), p3: P.R(275, 77, '?', 'bad', 90) }),
        at('Mia comes to replace her. She is in the stand, changed and with gloves on. Nobody told the referee.', 'Viene Mia a reemplazarla. Está en la tribuna, cambiada y con los guantes puestos. Al árbitro nadie le avisó.', { stand: P.L(440, 50, 150, 80), stname: P.X(515, 40, ['the stand', 'la tribuna'], 'dim'), mia: P.R(470, 77, 'Mia', 'gold', 90), ...P.Q(['Does the match begin?', '¿Empieza el partido?'], 'hot', 195) }),
        at('No: the referee only sees the sheet. The sheet is the context, and the stand is the field of the test. Writing Mia on the sheet is what @MockBean does.', 'No: el árbitro solo ve la planilla. La planilla es el contexto, y la tribuna es el campo del test. Anotar a Mia en la planilla es lo que hace @MockBean.', { mia: P.R(470, 77, '@Mock', 'dim', 90), p3: P.R(275, 77, '@MockBean', 'ok', 90), ...P.Q(['only what is on the sheet counts', 'solo cuenta lo que está en la planilla'], 'ok', 195) }),
      ),
    ),
    Q(
      B('A class with `@DataJpaTest`, and no other annotation, has a test that saves a booking. The next test of the class counts them. What does it find?', 'Una clase con `@DataJpaTest`, y ninguna otra anotación, tiene un test que guarda una reserva. El test siguiente de la clase las cuenta. ¿Qué encuentra?'),
      [
        B('That booking, because `save` does its own commit when it ends', 'Esa reserva, porque `save` hace su propio commit al terminar'),
        B('That booking, because the two tests share the same database', 'Esa reserva, porque los dos tests comparten la misma base'),
        B('The same as before: the first test ended with a rollback', 'Lo mismo que antes: el primer test terminó con un rollback'),
      ],
      2,
      B('The annotation makes each test transactional, and a transactional test ends with a rollback. It is what the two rounds of `rolledBack` showed.', 'La anotación hace transaccional a cada test, y un test transaccional termina con un rollback. Es lo que mostraron las dos vueltas de `rolledBack`.'),
      [
        B('`save` joins the transaction that is already open, and here there is one. It only confirmed by itself in `leavesItThere`, without one.', '`save` se suma a la transacción que ya está abierta, y acá hay una. Solo confirmó por su cuenta en `leavesItThere`, donde no había.'),
        B('They do share it. But for a row to pass from one test to the other, somebody has to confirm it.', 'La comparten, sí. Pero para que una fila pase de un test al otro, alguien la tiene que confirmar.'),
        null,
      ],
      tip(
        2,
        at('In the meeting room of the club there is a board, and a sign on the door: the room is given back as it was received.', 'En la sala de reuniones del club hay un pizarrón, y un cartel en la puerta: la sala se devuelve como se recibió.', { board: P.L(60, 50, 330, 100), bname: P.X(225, 40, ['the board', 'el pizarrón'], 'dim'), old: P.R(80, 87, ['fixture', 'fixture'], '', 110), sign: P.B(440, 65, 160, 60, ['the sign', 'el cartel'], 'gold', ['as it was received', 'como se recibió']) }),
        at('The first group writes a play, discusses it and leaves happy. It did not erase anything: it did not even read the sign. The person in charge of the room did.', 'El primer grupo anota una jugada, la discute y se va contento. No borró nada: ni siquiera leyó el cartel. La persona encargada de la sala, sí.', { play: P.R(240, 87, ['play', 'jugada'], 'hot', 110), ...P.Q(['What does the second group find?', '¿Qué encuentra el segundo grupo?'], 'hot', 200) }),
        at('The fixture alone. The sign came with the room, and that is why nobody had to ask for it. The room is the test class, and the sign is what @DataJpaTest brings.', 'El fixture solo. El cartel venía con la sala, y por eso nadie tuvo que pedirlo. La sala es la clase de test, y el cartel es lo que trae @DataJpaTest.', { play: null, old: P.R(80, 87, ['fixture', 'fixture'], 'ok', 110), sign: P.B(440, 65, 160, 60, '@DataJpaTest', 'ok', 'rollback'), ...P.Q(['as it was, without asking', 'como estaba, sin pedirlo'], 'ok', 200) }),
      ),
    ),
  ],
}));

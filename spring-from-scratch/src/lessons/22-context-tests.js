/* 22 A test that starts the context: an integration test names a configuration class, and Spring starts a context
   and fills in its fields. The context is kept, and shared by every test of the run that asks for
   the same; one that leaves it dirty says so with @DirtiesContext. */
SPRING_LESSON('context-tests', ({ B, M, F, Q, T, I, tip, at, P }) => {
  // A context inside the cache, as a beat adds it: its key, its frame and its number.
  const kept = (y, key, n) => [
    ['chip', 397, y + 31, key, 'amber'],
    ['arrow', 486, y + 42, 498, y + 42, 'line'],
    ['card', 500, y, 212, 84, '', '', 'green'],
    ['chip', 510, y - 11, B(`context ${n}`, `contexto ${n}`), 'mint'],
  ];
  // A fee inside the book: a dot. The ones that a test added are orange.
  const fee = (y, n) => ['dot', 579 + n * 18, y + 60, 4.5, n > 2 ? 'orange' : 'green'];
  const pair = (y, n) => [['bean', `book${n}`, 508, y + 18, 96, 'feeBook', ''], ['bean', `report${n}`, 609, y + 18, 96, 'feeReport', '']];

  return {
    intro: B('A test can ask Spring for the beans, already connected. Starting a context takes time, so Spring keeps it for the next test.', 'Un test puede pedirle a Spring los beans ya conectados. Arrancar un contexto lleva tiempo, así que Spring lo guarda para el próximo test.'),

    scenes: [
      F(
        B('A test that asks for beans', 'Un test que pide beans'),
        [
          M('This test creates nothing. Its first line says which configuration class it wants, and puts `SpringExtension` to work: the piece that joins JUnit with Spring.', 'Este test no crea nada. Su primera línea dice qué clase de configuración quiere, y pone a trabajar a `SpringExtension`: la pieza que une a JUnit con Spring.', { go: ['ClubConfig', 'test:1', 'ext', 'orange'], mark: ['test:1'], at: 'ext' }),
          M('The extension asks for a context with that class. The context starts as in the application: it creates the beans and connects them.', 'La extensión pide un contexto con esa clase. El contexto arranca como en la aplicación: crea los beans y los conecta.', { go: ['ClubConfig', 'ext', 'slot-book', 'orange'], add: [['bean', 'book', 450, 262, 225, 'feeBook', 'FeeBook'], ['bean', 'report', 450, 136, 225, 'feeReport', 'FeeReport'], ['inject', 562, 259, 562, 195]], mark: ['out:1'], at: 'book' }),
          M('Then Spring looks at the fields of the test. `report` has `@Autowired`, so it receives the bean, as any other class would.', 'Después Spring mira los campos del test. `report` tiene `@Autowired`, así que recibe el bean, como lo recibiría cualquier otra clase.', { go: ['feeReport', 'report', 'test:3', 'green'], add: [['inject', 446, 165, 357, 165]], mark: ['test:3'], at: 'test' }),
          M('The startup is over, and only now does the method run. It asks for the total and gets 50: the two beans and their connection work.', 'El arranque terminó, y recién ahora corre el método. Pide el total y recibe 50: los dos beans y su conexión funcionan.', { mark: ['test:4', 'out:2'], at: 'out' }),
        ],
        B('This is an integration test: it checks several parts connected. To know only whether `FeeReport` adds up well, a unit test is enough: two `new`, and no context.', 'Esto es una prueba de integración: comprueba varias partes conectadas. Para saber solo si `FeeReport` suma bien alcanza una prueba unitaria: dos `new`, y ningún contexto.'),
      ),
      F(
        B('The context is kept', 'El contexto se guarda'),
        [
          M('Three test classes run together. The first one asks for `ClubConfig`. The cache is empty, so a context starts, and it is kept with that request as its key.', 'Tres clases de test corren juntas. La primera pide `ClubConfig`. El caché está vacío, así que arranca un contexto, y queda guardado con ese pedido como clave.', { go: ['ClubConfig', 'long', 'slot1', 'orange'], add: [['call', 329, 134, 381, 134], ...kept(134, 'ClubConfig', 1), ...pair(134, 1), ['output', 'out', 385, 362, 340, 'TERMINAL', ['Context 1 starts']]], mark: ['long', 'out:1'], at: 'slot1' }),
          M('The second one is written in another way, but asks for the same. Nothing starts: it receives the context that was already there.', 'La segunda está escrita de otra manera, pero pide lo mismo. No arranca nada: recibe el contexto que ya estaba.', { go: [B('context 1', 'contexto 1'), 'slot1', 'short', 'green'], add: [['call', 329, 220, 381, 190]], mark: ['short:1'], at: 'short' }),
          M('The third one asks for `ZoeConfig`. That key is not in the cache, so a second context starts, with its own beans. The first one stays.', 'La tercera pide `ZoeConfig`. Esa clave no está en el caché, así que arranca un segundo contexto, con sus propios beans. El primero se queda.', { go: ['ZoeConfig', 'zoe', 'slot2', 'orange'], add: [['call', 329, 289, 381, 289], ...kept(246, 'ZoeConfig', 2), ...pair(246, 2), ['output', 'out2', 385, 362, 340, 'TERMINAL', ['Context 1 starts', 'Context 2 starts']]], mark: ['zoe:1', 'out2:2'], at: 'slot2' }),
        ],
        B('The cache lasts as long as the run: it is in the memory of one JVM. If you run the tests again, or each one in its own process, it starts empty.', 'El caché dura lo que dura la corrida: está en la memoria de una JVM. Si volvés a correr los tests, o cada uno corre en su propio proceso, empieza vacío.'),
      ),
      F(
        B('A test that leaves it dirty', 'Un test que lo deja sucio'),
        [
          M('Three tests ask for the same configuration. The first one finds 2 fees in the book, the two green dots, and adds one more. The book is a singleton, and the context stays in the cache.', 'Tres tests piden la misma configuración. El primero encuentra 2 cuotas en el libro, los dos puntos verdes, y agrega una. El libro es un singleton, y el contexto sigue en el caché.', { go: [B('one more fee', 'una cuota más'), 'first:2', 'book', 'purple'], add: [['chip', 222, 137, B('finds 2', 'encuentra 2'), 'mint'], fee(134, 3)], mark: ['first:2'], at: 'book' }),
          M('The second one receives that same context, and finds 3. If it expected 2, it fails, and the culprit is another test.', 'El segundo recibe ese mismo contexto, y encuentra 3. Si esperaba 2, falla, y la culpa es de otro test.', { go: [B('context 1', 'contexto 1'), 'book', 'second', 'green'], add: [['chip', 222, 240, B('finds 3', 'encuentra 3'), 'fail'], fee(134, 4)], mark: ['second:2'], at: 'second' }),
          M('This test does say that it leaves the context dirty. When it ends, Spring takes the context out of the cache and closes it.', 'Este test sí avisa que deja el contexto sucio. Cuando termina, Spring saca el contexto del caché y lo cierra.', { add: [['gone', 500, 147, 212, 71], ['cross', 441, 176, 14]], mark: ['second:1'], at: 'slot1' }),
          M('The third one asks for the same, and it is no longer there. Another context starts, with a new book: 2 fees again.', 'El tercero pide lo mismo, y ya no está. Arranca otro contexto, con un libro nuevo: otra vez 2 cuotas.', { go: ['ClubConfig', 'third', 'slot2', 'orange'], add: [...kept(246, 'ClubConfig', 2), ['bean', 'book2', 516, 260, 180, 'feeBook', ''], fee(246, 1), fee(246, 2), ['chip', 222, 326, B('finds 2', 'encuentra 2'), 'mint']], mark: ['third'], at: 'slot2' }),
        ],
        B('`@DirtiesContext` cleans nothing: it throws the context away, and the next test pays for another start. A test that does not change what is shared does not need it.', '`@DirtiesContext` no limpia nada: tira el contexto, y el próximo test paga otro arranque. Un test que no cambia lo compartido no lo necesita.'),
      ),
    ],

    model(k) {
      const { step, t, C } = k;
      const title = t('A TEST AND ITS CONTEXT', 'UN TEST Y SU CONTEXTO');

      if (step === 0) {
        const unit = k.value('kind', 'context') === 'unit';
        let s = k.heading(title, unit ? t('The test creates the two objects. There is no context.', 'El test crea los dos objetos. No hay contexto.') : t('The test names a configuration class, and asks for beans.', 'El test nombra una clase de configuración, y pide beans.')) + k.moment(unit ? 'call' : 'start');
        if (unit) {
          s += k.code('test', 35, 96, 315, 'FeeReportUnitTest.java', ['class FeeReportUnitTest {', '  @Test void withoutSpring() {', '    FeeBook book = new FeeBook(...);', '    FeeReport report =', '        new FeeReport(book);', '    ...', '  }', '}'], { mark: [3, 5], info: t('A unit test: it creates what it needs, and does not mention Spring.', 'Una prueba unitaria: crea lo que necesita, y no nombra a Spring.') });
          s += k.zone(400, 100, 325, 258, t('NO CONTAINER HERE', 'ACÁ NO HAY CONTENEDOR'));
          s += k.object('report', 450, 136, 225, 'report', 'FeeReport', { info: t('The class that is being tested.', 'La clase que se está probando.') });
          s += k.object('book', 450, 262, 225, 'book', 'FeeBook', { info: t('What FeeReport asks for, created by the test.', 'Lo que pide FeeReport, creado por el test.') });
          s += k.inject(562, 259, 562, 195, { color: C.orange });
        } else {
          s += k.code('test', 35, 96, 315, 'FeeReportShortTest.java', ['@SpringJUnitConfig(ClubConfig.class)', 'class FeeReportShortTest {', '  @Autowired FeeReport report;', '  @Test void shortForm() { ... }', '}'], {
            info: t('An integration test: it asks for its beans and creates none.', 'Una prueba de integración: pide sus beans y no crea ninguno.'),
            lines: { 1: t('Two things in one line: the extension and the configuration class.', 'Dos cosas en una línea: la extensión y la clase de configuración.'), 3: t('Spring gives it the bean before the method runs.', 'Spring le da el bean antes de que corra el método.') },
          });
          s += k.line(205, 219, 205, 247, C.blue) + k.line(301, 274, 396, 274, C.blue);
          s += k.box(110, 250, 190, 48, 'SpringExtension', t('it asks for the context', 'pide el contexto'), C.blue, 'ext', t('A JUnit extension that Spring brings. It gets the context and fills in the fields of the test.', 'Una extensión de JUnit que trae Spring. Consigue el contexto y llena los campos del test.'));
          s += k.container('container', 400, 108, 325, 250);
          s += k.bean('slot-report', 450, 136, 225, 'feeReport', '', { state: 'ghost', info: t('Still to be created: it asks for the book.', 'Todavía sin crear: pide el libro.') });
          s += k.bean('slot-book', 450, 262, 225, 'feeBook', '', { state: 'ghost', info: t('Still to be created.', 'Todavía sin crear.') });
        }
        s += k.output('out', 400, 375, 325, 'TERMINAL', unit ? ['Owed: 50'] : ['Context 1 starts', 'Owed: 50'], { info: t('What the experiment prints.', 'Lo que imprime el experimento.') });
        k.toggle('kind', 'The test', 'El test', [['context', 'with Spring', 'con Spring'], ['unit', 'without Spring', 'sin Spring']], unit ? 'unit' : 'context');
        return s;
      }

      // The cache, blue because Spring puts it, and the two places that the scenes use.
      const cache = () => {
        k.details('cache', t('The cache of contexts: each one is kept with the request that started it as its key.', 'El caché de contextos: cada uno queda guardado con el pedido que lo hizo arrancar como clave.'));
        return `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${t('Context cache', 'Caché de contextos')}" data-node="cache"><rect x="385" y="92" width="340" height="252" rx="16" fill="${C.sky}" fill-opacity="0.55" stroke="${C.blue}" stroke-width="2"/>${k.txt(401, 113, t('CONTEXT CACHE', 'CACHÉ DE CONTEXTOS'), 11.5, C.blue, 'start', 'font-weight="700" letter-spacing="1"')}</g>`;
      };
      const slot = (n, y) => k.bean(`slot${n}`, 500, y, 212, t('empty', 'vacío'), '', { state: 'ghost', h: 84, info: t('A place of the cache. A context goes here when somebody asks for one that is not there.', 'Un lugar del caché. Acá va un contexto cuando alguien pide uno que no está.') });
      const frame = (id, y, name) => {
        k.details(id, t('A context: the container that a test started, with its beans.', 'Un contexto: el contenedor que un test hizo arrancar, con sus beans.'));
        return `<g class="selectable" tabindex="0" role="button" aria-label="${name}" data-node="${id}"><rect x="500" y="${y}" width="212" height="84" rx="12" fill="${C.white}" stroke="${C.green}" stroke-width="1.5"/></g>${k.chip(510, y - 11, name, C.mint)}`;
      };
      const context = (n, y, key) =>
        k.chip(397, y + 31, key, C.amber) + k.line(486, y + 42, 498, y + 42) + frame(`context${n}`, y, t(`context ${n}`, `contexto ${n}`));

      if (step === 1) {
        const third = k.value('third', 'ZoeConfig'), same = third === 'ClubConfig', touched = k.state.third !== undefined;
        let s = k.heading(title, !touched ? t('Three test classes, and a cache.', 'Tres clases de test, y un caché.') : same ? t('Three classes, one request: one context.', 'Tres clases, un solo pedido: un contexto.') : t('Three classes, two requests: two contexts.', 'Tres clases, dos pedidos: dos contextos.')) + k.moment('start');
        s += k.code('long', 35, 92, 290, 'FeeReportLongTest', ['@ExtendWith(SpringExtension.class)', '@ContextConfiguration(', '    classes = ClubConfig.class)'], { info: t('The long form: the extension on one side, and the configuration class on the other.', 'La forma larga: la extensión por un lado, y la clase de configuración por el otro.') });
        s += k.code('short', 35, 195, 290, 'FeeReportShortTest', ['@SpringJUnitConfig(ClubConfig.class)'], { size: 11.5, info: t('The short form. The request is the same as the one above.', 'La forma corta. El pedido es el mismo que el de arriba.') });
        s += k.code('zoe', 35, 264, 290, 'FeeReportZoeTest', [`@SpringJUnitConfig(${third}.class)`], { size: 11.5, mark: same ? [1] : [], info: t('The third class. Its request depends on the class that it names.', 'La tercera clase. Su pedido depende de la clase que nombra.') });
        s += cache();
        if (touched) {
          const beans = (n, y) => k.bean(`book${n}`, 508, y + 18, 96, 'feeBook') + k.bean(`report${n}`, 609, y + 18, 96, 'feeReport');
          s += context(1, 134, 'ClubConfig') + beans(1, 134) + k.call(329, 134, 381, 134) + k.call(329, 220, 381, 190);
          s += same ? slot(2, 246) + k.call(329, 289, 381, 210) : context(2, 246, 'ZoeConfig') + beans(2, 246) + k.call(329, 289, 381, 289);
        } else s += slot(1, 134) + slot(2, 246);
        // Until the reader touches the control, its lines arrive with the beats.
        if (touched) s += k.output('out', 385, 362, 340, 'TERMINAL', same ? ['Context 1 starts'] : ['Context 1 starts', 'Context 2 starts'], { info: t('A bean of each configuration prints this line when it is created.', 'Un bean de cada configuración imprime esta línea cuando se crea.') });
        k.toggle('third', 'The third one asks for', 'La tercera pide', [['ZoeConfig', 'ZoeConfig', 'ZoeConfig'], ['ClubConfig', 'ClubConfig', 'ClubConfig']], third);
        return s;
      }

      const dirties = k.value('dirties', 'yes') === 'yes', touched = k.state.dirties !== undefined;
      let s = k.heading(title, dirties ? t('Whoever leaves it dirty says so, and another one starts.', 'El que lo deja sucio avisa, y arranca otro.') : t('Nobody says so, and the third test pays for it.', 'Nadie avisa, y el tercer test lo paga.')) + k.moment('call');
      s += k.code('first', 35, 92, 290, t('first test', 'primer test'), ['@Test void first() {', '  book.add(zoe); }'], { info: t('It adds a fee and does not say so.', 'Agrega una cuota y no avisa.') });
      s += k.code('second', 35, 178, 290, t('second test', 'segundo test'), ['@DirtiesContext', '@Test void second() {', '  book.add(zoe); }'], {
        off: dirties ? [] : [1],
        info: t('It also adds a fee.', 'También agrega una cuota.'),
        lines: { 1: t('It says that the context is no longer good for others when this test ends.', 'Dice que el contexto ya no les sirve a otros cuando este test termina.') },
      });
      s += k.code('third', 35, 281, 290, t('third test', 'tercer test'), ['@Test void third() {', '  book.size(); }'], { info: t('It only looks. What it finds depends on the tests before it.', 'Solo mira. Lo que encuentra depende de los tests anteriores.') });
      s += cache();
      const book = (id, y, n) => k.bean(id, 516, y + 14, 180, 'feeBook', '', { info: t('Each dot is a fee. The book is a singleton: whoever changes it changes it for everybody that shares the context.', 'Cada punto es una cuota. El libro es un singleton: quien lo cambia, lo cambia para todos los que comparten el contexto.') }) + Array.from({ length: n }, (_, i) => `<circle cx="${597 + i * 18}" cy="${y + 60}" r="4.5" fill="${i > 1 ? C.orange : C.green}"/>`).join('');
      if (touched) {
        const finds = (y, n, good) => k.chip(222, y, t(`finds ${n}`, `encuentra ${n}`), good ? C.mint : C.fail);
        s += finds(137, 2, true) + finds(240, 3, false) + finds(326, dirties ? 2 : 4, dirties);
        s += context(1, 134, 'ClubConfig') + book('book', 134, 4);
        s += dirties ? k.ghost(500, 147, 212, 71) + k.cross(441, 176, 14) + context(2, 246, 'ClubConfig') + book('book2', 246, 2) : slot(2, 246);
      } else {
        // The context that is already in the cache; slot1 is its frame, so that a beat can point at it.
        s += k.chip(397, 165, 'ClubConfig', C.amber) + k.line(486, 176, 498, 176) + frame('slot1', 134, t('context 1', 'contexto 1')) + book('book', 134, 2) + slot(2, 246);
      }
      k.toggle('dirties', '@DirtiesContext', '@DirtiesContext', [['yes', 'with it', 'con ella'], ['no', 'without it', 'sin ella']], dirties ? 'yes' : 'no');
      return s;
    },

    experiment: B('In the second scene, make the third class ask for `ClubConfig`. How many contexts are left, and how many lines in the terminal?', 'En la segunda escena, hacé que la tercera clase pida `ClubConfig`. ¿Cuántos contextos quedan, y cuántas líneas en la terminal?'),

    lab: [
      {
        title: B('First, without Spring', 'Primero, sin Spring'),
        text: B('Open `FeeReport`: it asks for a `FeeBook` in its constructor and adds up its fees. The test creates both with `new`.', 'Abrí `FeeReport`: pide un `FeeBook` en su constructor y suma sus cuotas. El test crea los dos con `new`.'),
        open: ['FeeReport.java', 'FeeBook.java', 'FeeReportUnitTest.java'],
        predict: B('`ContextCounter` is a bean that prints a line each time a context starts. Will that line come out here?', '`ContextCounter` es un bean que imprime una línea cada vez que arranca un contexto. ¿Va a salir esa línea acá?'),
        scene: 0,
        run: 'withoutSpring',
        see: [T('Only the total. No context started.', 'Solo el total. No arrancó ningún contexto.', 'Owed: 50')],
        why: B('This is a unit test: it checks one class, with what it needs created by the test. It is possible because `FeeReport` receives its book from outside.', 'Esto es una prueba unitaria: comprueba una clase, con lo que necesita creado por el test. Se puede porque `FeeReport` recibe su libro desde afuera.'),
        limit: B('It proves that `FeeReport` adds up well. It does not say whether the configuration of the club gives it the right book: `ClubConfig` took no part.', 'Prueba que `FeeReport` suma bien. No dice si la configuración del club le da el libro correcto: `ClubConfig` no participó.'),
      },
      {
        title: B('Ask Spring for the beans', 'Pedirle los beans a Spring'),
        text: B('`FeeReportLongTest` has two annotations: `@ExtendWith(SpringExtension.class)` lets Spring take part in the test, and `@ContextConfiguration` names the configuration class. In your IDE, put a breakpoint on the first `println` and run it with Debug.', '`FeeReportLongTest` tiene dos anotaciones: `@ExtendWith(SpringExtension.class)` deja que Spring participe del test, y `@ContextConfiguration` nombra la clase de configuración. En tu IDE, poné un breakpoint en el primer `println` y correlo con Debug.'),
        open: ['FeeReportLongTest.java', 'ClubConfig.java', 'ContextCounter.java'],
        predict: B('In the test nobody writes `new` nor calls `getBean` to fill in `report`. What will the field have when the method begins?', 'En el test nadie escribe `new` ni llama a `getBean` para llenar `report`. ¿Qué va a tener el campo cuando empiece el método?'),
        scene: 0,
        run: 'longForm',
        see: [
          T('The context starts before the method, and the field has the bean.', 'El contexto arranca antes que el método, y el campo tiene el bean.', 'Context 1 starts', 'Owed: 50', 'Is the field the bean? true'),
          I('With the program stopped there, `report` already has its object, and its `book` has two fees.', 'Con el programa frenado ahí, `report` ya tiene su objeto, y su `book` tiene dos cuotas.'),
        ],
        why: B('JUnit created the test object, and the extension gave it to Spring before running the method. Spring started the context and filled in the fields with `@Autowired`. This is an integration test.', 'JUnit creó el objeto del test, y la extensión se lo dio a Spring antes de correr el método. Spring arrancó el contexto y llenó los campos con `@Autowired`. Esto es una prueba de integración.'),
        limit: B('The test object is not a bean: JUnit creates it, and Spring only fills it in.', 'El objeto del test no es un bean: lo crea JUnit, y Spring solo lo llena.'),
        change: {
          text: B('In `FeeReportLongTest`, delete the line with `@ExtendWith` and run it again.', 'En `FeeReportLongTest`, borrá la línea con `@ExtendWith` y volvé a correr.'),
          result: B('It ends with `FAILED`, because `report` is `null`, and no context starts. `ClubConfig` is still named, but JUnit does not read a Spring annotation by itself.', 'Termina con `FAILED`, porque `report` es `null`, y no arranca ningún contexto. `ClubConfig` sigue nombrada, pero JUnit no lee por su cuenta una anotación de Spring.'),
          covered: 'withoutExtension',
        },
      },
      {
        title: B('The same, in one line', 'Lo mismo, en una línea'),
        text: B('`FeeReportShortTest` replaces both annotations with one, `@SpringJUnitConfig(ClubConfig.class)`.', '`FeeReportShortTest` reemplaza las dos anotaciones por una, `@SpringJUnitConfig(ClubConfig.class)`.'),
        open: ['FeeReportShortTest.java', 'ZoeConfig.java'],
        predict: B('You have just run the other test, and its context started. Will this one start another?', 'Recién corriste el otro test, y arrancó su contexto. ¿Este va a arrancar otro?'),
        scene: 0,
        // The first scene has the output of this test in its terminal.
        beside: { scene: 1, beat: 0 },
        run: 'shortForm',
        see: [T('Yes, and it is number 1 again.', 'Sí, y otra vez es el número 1.', 'Context 1 starts', 'Owed: 50')],
        why: B('`@SpringJUnitConfig` is made of the other two. And each line that you run in the terminal is another JVM, which begins to count from zero and has no context kept.', '`@SpringJUnitConfig` está hecha con las otras dos. Y cada línea que corrés en la terminal es otra JVM, que empieza a contar de cero y no tiene ningún contexto guardado.'),
        limit: B('That these two tests can share a context is not seen yet: for that, they have to run together.', 'Que estos dos tests pueden compartir un contexto todavía no se ve: para eso tienen que correr juntos.'),
        change: {
          text: B('In `FeeReportShortTest`, write `ZoeConfig.class` instead of `ClubConfig.class` and run it again.', 'En `FeeReportShortTest`, escribí `ZoeConfig.class` en lugar de `ClubConfig.class` y volvé a correr.'),
          result: B('It prints `Owed: 10` and ends with `FAILED`, because the assertion expects 50. The test receives the beans of the configuration that it names.', 'Imprime `Owed: 10` y termina con `FAILED`, porque la aserción espera 50. El test recibe los beans de la configuración que nombra.'),
          covered: 'otherConfiguration',
        },
      },
      {
        title: B('What one test leaves for the next', 'Lo que un test le deja al siguiente'),
        text: B('`@RepeatedTest(2)` makes JUnit run the same method twice. The method prints how many fees the book has, and at the end adds one.', '`@RepeatedTest(2)` hace que JUnit corra dos veces el mismo método. El método imprime cuántas cuotas tiene el libro, y al final agrega una.'),
        open: ['LeftoversTest.java', 'FeeBook.java'],
        predict: B('How many times will the context start, and how many fees will the test find the second time?', '¿Cuántas veces va a arrancar el contexto, y cuántas cuotas va a encontrar la segunda vez?'),
        scene: 2,
        run: 'leftovers',
        see: [T('One start. The second time, the test finds the fee that it added the first time.', 'Un solo arranque. La segunda vez encuentra la cuota que agregó la primera.', 'Context 1 starts', 'Fees at the start: 2', 'Fees at the start: 3')],
        why: B('JUnit created another test object for the second time, but Spring gave it the beans of the same context. `feeBook` is a singleton, with the fee inside.', 'JUnit creó otro objeto de test para la segunda vez, pero Spring le dio los beans del mismo contexto. `feeBook` es un singleton, con la cuota adentro.'),
        limit: B('This test class has its own configuration class, `OwnConfig`, nested inside it: with no class named, `@SpringJUnitConfig` finds it there. That way, no other test class receives its dirty context.', 'Esta clase de test tiene su propia clase de configuración, `OwnConfig`, anidada adentro: si no se nombra ninguna clase, `@SpringJUnitConfig` la encuentra ahí. Así, ninguna otra clase de test recibe su contexto sucio.'),
      },
      {
        title: B('Throw the dirty context away', 'Tirar el contexto sucio'),
        text: B('`RebuiltTest` also runs twice and also adds a fee, but its method has `@DirtiesContext`. The second time, it also asks whether the first context is still open.', '`RebuiltTest` también corre dos veces y también agrega una cuota, pero su método tiene `@DirtiesContext`. La segunda vez pregunta además si el contexto de la primera sigue abierto.'),
        open: ['RebuiltTest.java'],
        predict: B('What will the test find the second time: 3 fees, or 2? And in which context?', '¿Qué va a encontrar la segunda vez: 3 cuotas, o 2? ¿Y en qué contexto?'),
        scene: 2,
        run: 'rebuilt',
        see: [T('2 fees, in another context. The previous one is closed.', '2 cuotas, en otro contexto. El anterior está cerrado.', 'Context 1 starts', 'Fees at the start: 2', 'Context 2 starts', 'Fees at the start: 2', 'Is the previous context open? false')],
        why: B('After the method, Spring took the context out of the cache and closed it. The second time, the test asked for the same configuration. Its context was no longer there, so a new one started.', 'Después del método, Spring sacó el contexto del caché y lo cerró. La segunda vez, el test pidió la misma configuración. Su contexto ya no estaba, así que arrancó uno nuevo.'),
        limit: B('On a method it acts after that method; on a class, after its last test. With `methodMode` and `classMode` it can act before.', 'En un método actúa después de ese método; en una clase, después de su último test. Con `methodMode` y `classMode` puede actuar antes.'),
        change: {
          text: B('In `RebuiltTest`, delete the line `@DirtiesContext` that is above the method and run it again.', 'En `RebuiltTest`, borrá la línea `@DirtiesContext` que está arriba del método y volvé a correr.'),
          result: B('Only one context starts, the test finds 3 fees the second time, and it ends with `FAILED` because it expects 2.', 'Arranca un solo contexto, la segunda vez encuentra 3 cuotas, y termina con `FAILED` porque espera 2.'),
          covered: 'leftovers',
        },
      },
      {
        title: B('All together: count the starts', 'Todos juntos: contar los arranques'),
        text: B('Now the whole lab in a single JVM: seven test classes, one after the other, in alphabetical order. One of them, `FeeReportZoeTest`, names `ZoeConfig`. A line with `==` says which experiment begins.', 'Ahora el laboratorio entero en una sola JVM: siete clases de test, una detrás de la otra, en orden alfabético. Una de ellas, `FeeReportZoeTest`, nombra `ZoeConfig`. Una línea con `==` dice qué experimento empieza.'),
        open: ['FeeReportLongTest.java', 'FeeReportShortTest.java', 'FeeReportZoeTest.java', 'LeftoversTest.java', 'RebuiltTest.java'],
        predict: B('Five of the seven classes ask Spring for a context. Run one by one, they would add up to six starts. How many will there be if they all run together?', 'Cinco de las siete clases le piden un contexto a Spring. Corridas de a una, sumarían seis arranques. ¿Cuántos va a haber si corren todas juntas?'),
        scene: 1,
        all: true,
        see: [
          T('Four. `shortForm` starts none, and `rebuilt` begins without starting one.', 'Cuatro. `shortForm` no arranca ninguno, y `rebuilt` empieza sin arrancar uno.', '== longForm', 'Context 1 starts', '== shortForm', 'Owed: 50', '== otherConfiguration', 'Context 2 starts', '== leftovers', 'Context 3 starts', '== rebuilt', 'Fees at the start: 2', 'Context 4 starts'),
          I('You can also run the whole package `club.lab22`. The lines with `==` belong to the kit and do not come out. The classes can run in another order, and then there can be five starts.', 'También podés correr el paquete `club.lab22` entero. Las líneas con `==` son del kit y no salen. Las clases pueden correr en otro orden, y entonces los arranques pueden ser cinco.'),
        ],
        why: B('`shortForm` asks for the same as `longForm`, written in another way, and received context 1. `rebuilt` received it too, threw it away, and its second time needed the fourth one. Nobody asked for `ClubConfig` after that; if `shortForm` or `longForm` ran later, it would need a fifth. The other two configurations have their own.', '`shortForm` pide lo mismo que `longForm`, escrito de otra manera, y recibió el contexto 1. `rebuilt` también lo recibió, lo tiró, y su segunda vez necesitó el cuarto. Después nadie más pidió `ClubConfig`; si `shortForm` o `longForm` corriera más tarde, necesitaría un quinto. Las otras dos configuraciones tienen el suyo.'),
        limit: B('The configuration class is not the whole key: other things that a test can configure count too, and if one is different, there is another context. The cache keeps up to 32, and closes the one that has gone unused the longest.', 'La clase de configuración no es toda la clave: también cuentan otras cosas que un test puede configurar, y si una es distinta, hay otro contexto. El caché guarda hasta 32, y cierra el que hace más tiempo que no se usa.'),
      },
    ],

    takeaway: B(
      'An integration test names a configuration class with `@SpringJUnitConfig` and receives its beans by injection. The context is kept in a cache: tests of the same run that ask for the same share it, with whatever others left in it. A test that leaves it dirty says so with `@DirtiesContext`.',
      'Una prueba de integración nombra una clase de configuración con `@SpringJUnitConfig` y recibe sus beans por inyección. El contexto queda en un caché: lo comparten los tests de la misma corrida que piden lo mismo, con lo que otros le hayan dejado. El que lo ensucia avisa con `@DirtiesContext`.',
    ),

    source: ['Spring Framework 5.3 · Context Caching', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/testing.html#testcontext-ctx-management-caching'],

    changed: {
      since: '7.0',
      text: B('Since Spring Framework 7.0, a context in the cache can be paused while other tests use a different one, and it starts again when somebody asks for it. That way, what runs in its background does not get in the way of the others.', 'Desde Spring Framework 7.0, un contexto del caché se puede pausar mientras otros tests usan uno distinto, y se reanuda cuando alguien lo pide. Así, lo que corre en él de fondo no molesta a los demás.'),
      source: ['Spring Framework 7.0 · Release notes', 'https://github.com/spring-projects/spring-framework/wiki/Spring-Framework-7.0-Release-Notes'],
    },

    terms: [
      {
        id: 'integration-test',
        short: B('A test of several parts connected. With Spring, it starts a context from a configuration and receives its beans.', 'Una prueba de varias partes conectadas. Con Spring, arranca un contexto a partir de una configuración y recibe sus beans.'),
        more: B('It is slower than a unit test, and finds what that one cannot see: a bean that is missing, or one connected to the wrong object.', 'Es más lenta que una prueba unitaria, y encuentra lo que esa no puede ver: un bean que falta, o uno conectado al objeto equivocado.'),
        match: { en: ['integration test', 'integration tests'], es: ['prueba de integración', 'pruebas de integración'] },
        see: ['unit-test', 'spring-junit-config', 'context-cache'],
        scene: 0,
      },
      {
        id: 'unit-test',
        term: B('Unit test', 'Prueba unitaria'),
        short: B('A test of one class on its own. The test creates it with `new` and gives it what it needs, with no container.', 'Una prueba de una clase sola. El test la crea con `new` y le da lo que necesita, sin contenedor.'),
        more: B('Dependency injection makes it easy: a class that receives what it needs can receive something made for the test.', 'La inyección de dependencias la hace fácil: una clase que recibe lo que necesita puede recibir algo hecho para el test.'),
        match: { en: ['unit test', 'unit tests'], es: ['prueba unitaria', 'pruebas unitarias'] },
        see: ['integration-test', 'dependency-injection'],
      },
      {
        id: 'spring-junit-config',
        term: B('@SpringJUnitConfig', '@SpringJUnitConfig'),
        short: B('An annotation on a test class that joins two: `@ExtendWith(SpringExtension.class)`, which lets Spring take part, and `@ContextConfiguration`, which names the configuration.', 'Una anotación en una clase de test que une dos: `@ExtendWith(SpringExtension.class)`, que deja que Spring participe, y `@ContextConfiguration`, que nombra la configuración.'),
        more: B('If it names no class, it uses the `@Configuration` classes that are static and nested in the test.', 'Si no nombra ninguna clase, usa las clases `@Configuration` estáticas que estén anidadas en el test.'),
        match: { en: ['@SpringJUnitConfig', 'SpringExtension', '@ContextConfiguration'], es: ['@SpringJUnitConfig', 'SpringExtension', '@ContextConfiguration'] },
        see: ['integration-test', 'configuration-class'],
        scene: 0,
      },
      {
        id: 'context-cache',
        short: B('Where Spring keeps the contexts that the tests start, while the run lasts. Its key is what the test configures.', 'Donde Spring guarda los contextos que arrancan los tests, mientras dura la corrida. Su clave es lo que el test configura.'),
        more: B('It is in a static variable, so only tests of the same JVM share it. It keeps 32 at most, unless the property `spring.test.context.cache.maxSize` says otherwise.', 'Está en una variable estática, así que lo comparten solo los tests de la misma JVM. Guarda 32 como mucho, salvo que la propiedad `spring.test.context.cache.maxSize` diga otra cosa.'),
        match: { en: ['context cache', 'cache'], es: ['caché de contextos', 'caché'] },
        see: ['integration-test', 'dirties-context'],
        scene: 1,
      },
      {
        id: 'dirties-context',
        term: B('@DirtiesContext', '@DirtiesContext'),
        short: B('An annotation that says that a test leaves the context changed. Spring takes it out of the cache and closes it, and the next test that asks for it starts another.', 'Una anotación que dice que un test deja el contexto cambiado. Spring lo saca del caché y lo cierra, y el próximo test que lo pide arranca otro.'),
        more: B('It goes on a method or on a class. By default it acts after; `methodMode` and `classMode` can change the moment.', 'Va en un método o en una clase. Por defecto actúa después; `methodMode` y `classMode` pueden cambiar el momento.'),
        match: { en: ['@DirtiesContext'], es: ['@DirtiesContext'] },
        see: ['context-cache', 'singleton'],
        scene: 2,
      },
    ],

    quiz: [
      Q(
        B('Two test classes have `@SpringJUnitConfig(ClubConfig.class)`, and nothing else that has to do with Spring. They run together, in the same JVM. How many contexts start?', 'Dos clases de test tienen `@SpringJUnitConfig(ClubConfig.class)`, y nada más que tenga que ver con Spring. Corren juntas, en la misma JVM. ¿Cuántos contextos arrancan?'),
        [
          B('One for each class, closed when that class ends', 'Uno por clase, que se cierra cuando esa clase termina'),
          B('One for each method, so that all of them begin clean', 'Uno por método, para que todos empiecen limpios'),
          B('Only one, which the two classes share', 'Uno solo, que comparten las dos clases'),
        ],
        2,
        B('The first one that asks for it makes it start, and the context is kept. The second one asks for the same, and receives that one.', 'La primera que lo pide lo hace arrancar, y el contexto queda guardado. La segunda pide lo mismo, y recibe ese.'),
        [
          B('The end of a class does not close the context: it stays in the cache. In the whole lab, `shortForm` started none.', 'Que termine una clase no cierra el contexto: sigue en el caché. En el laboratorio entero, `shortForm` no arrancó ninguno.'),
          B('What JUnit creates for each method is the test object. In `leftovers` there were two, and a single start.', 'Lo que JUnit crea por cada método es el objeto del test. En `leftovers` hubo dos, y un solo arranque.'),
          null,
        ],
        tip(
          2,
          at('At ten, a group asks for the court with the volleyball net. Bruno spends twenty minutes putting it up.', 'A las diez, un grupo pide la cancha con la red de vóley. Bruno tarda veinte minutos en armarla.', { g1: P.B(40, 60, 170, 54, ['Group at 10', 'Grupo de las 10'], '', ['volleyball net', 'red de vóley']), a1: P.A(216, 87, 404, 87), court: P.B(410, 60, 190, 54, ['Court', 'Cancha'], 'ok', ['net up', 'red armada']) }),
          at('The group leaves, and the eleven o\'clock group arrives. It also asks for the volleyball net.', 'El grupo se va, y llega el de las once. También pide la red de vóley.', { g1: P.B(40, 60, 170, 54, ['Group at 10', 'Grupo de las 10'], 'dim', ['volleyball net', 'red de vóley']), g2: P.B(40, 124, 170, 54, ['Group at 11', 'Grupo de las 11'], '', ['volleyball net', 'red de vóley']), a1: null, a2: P.A(216, 151, 404, 100), ...P.Q(['What does Bruno have to put up?', '¿Qué tiene que armar Bruno?'], 'hot', 206) }),
          at('Nothing: the net is still there. Bruno is Spring, the net is the context, and what each group asks for is the configuration.', 'Nada: la red sigue ahí. Bruno es Spring, la red es el contexto, y lo que pide cada grupo es la configuración.', { court: P.B(410, 60, 190, 54, ['Court', 'Cancha'], 'ok', ['the same net', 'la misma red']), ...P.Q(['the same request, the same net', 'el mismo pedido, la misma red'], 'ok', 206) }),
        ),
      ),
      Q(
        B('A test adds a fee to `feeBook`, a singleton, and another test then finds one too many. You put `@DirtiesContext` on the first one. What does Spring do when that test ends?', 'Un test agrega una cuota en `feeBook`, un singleton, y después otro test encuentra una de más. Le ponés `@DirtiesContext` al primero. ¿Qué hace Spring cuando ese test termina?'),
        [
          B('It closes the context, and the next test starts another', 'Cierra el contexto, y el próximo test arranca otro'),
          B('It takes the added fee out, and keeps the same context', 'Saca la cuota agregada, y conserva el mismo contexto'),
          B('It keeps that context, but only for the tests of that class', 'Conserva ese contexto, pero solo para los tests de esa clase'),
        ],
        0,
        B('Spring does not know what the test changed. It takes the whole context out of the cache and closes it; whoever asks for the same later gets a new one.', 'Spring no sabe qué cambió el test. Saca el contexto entero del caché y lo cierra; quien pida lo mismo después recibe uno nuevo.'),
        [
          null,
          B('Nobody wrote down what was changed. In `rebuilt` the 2 fees were in another context, and the previous one was closed.', 'Nadie anotó qué se cambió. En `rebuilt` las 2 cuotas estaban en otro contexto, y el anterior estaba cerrado.'),
          B('In `rebuilt` the same class ran both times, and the second time could not use the first context.', 'En `rebuilt` las dos veces eran de la misma clase, y la segunda no pudo usar el contexto de la primera.'),
        ],
        tip(
          2,
          at('The bar of the club has a jug of lemonade for everybody, made with the recipe on the wall.', 'La cantina del club tiene una jarra de limonada para todos, hecha con la receta de la pared.', { recipe: P.B(40, 60, 170, 54, ['Recipe', 'Receta'], 'gold', ['on the wall', 'en la pared']), a: P.A(216, 87, 324, 87), jug: P.B(330, 60, 170, 54, ['Jug', 'Jarra'], 'ok', ['for everybody', 'para todos']) }),
          at('Somebody drops salt in it and leaves a note: this one is spoiled. Then Ana arrives, and asks for lemonade.', 'A alguien se le cae sal adentro y deja un papel: esta quedó arruinada. Después llega Ana, y pide limonada.', { jug: P.B(330, 60, 170, 54, ['Jug', 'Jarra'], 'bad', ['with salt', 'con sal']), note: P.R(345, 122, ['spoiled', 'arruinada'], 'gold', 140), ...P.Q(['What does the bar do with the jug?', '¿Qué hace la cantina con la jarra?'], 'hot', 190) }),
          at('It pours it out and makes another with the same recipe: nobody takes the salt out of the water. The jug is the context, and the note is the annotation.', 'La tira y hace otra con la misma receta: nadie saca la sal del agua. La jarra es el contexto, y el papel es la anotación.', { jug: P.B(330, 60, 170, 54, ['Another jug', 'Otra jarra'], 'ok', ['same recipe', 'misma receta']), note: null, ...P.Q(['out with it, and another one', 'se tira, y se hace otra'], 'ok', 190) }),
        ),
      ),
      Q(
        B('`FeeReport` receives a `FeeBook` in its constructor and adds up its fees. You only want to know whether it adds up well. What is the least that the test needs?', '`FeeReport` recibe un `FeeBook` en su constructor y suma sus cuotas. Solo querés saber si suma bien. ¿Qué es lo mínimo que necesita el test?'),
        [
          B('To create the two objects with `new`, by itself', 'Crear los dos objetos con `new`, por su cuenta'),
          B('To name `ClubConfig` with `@SpringJUnitConfig`, on the class', 'Nombrar `ClubConfig` con `@SpringJUnitConfig`, en la clase'),
          B('To ask for the `FeeReport` in a field with `@Autowired`', 'Pedir el `FeeReport` en un campo con `@Autowired`'),
        ],
        0,
        B('It is one class with one dependency: two `new`, and no context to start. That is a unit test.', 'Es una clase con una dependencia: dos `new`, y ningún contexto que arrancar. Eso es una prueba unitaria.'),
        [
          null,
          B('It works, but starts a context and also depends on the configuration. That is for checking how the parts are connected.', 'Funciona, pero arranca un contexto y depende también de la configuración. Eso sirve para comprobar cómo están conectadas las partes.'),
          B('With only that, nobody fills in the field: in `withoutExtension` it was `null`, and that class even named `ClubConfig`.', 'Con eso solo, nadie llena el campo: en `withoutExtension` era `null`, y eso que esa clase nombraba a `ClubConfig`.'),
        ],
        tip(
          2,
          at('On Saturday there is a match: the court, two teams, the public and a referee with a new whistle.', 'El sábado hay partido: la cancha, dos equipos, el público y un árbitro con un silbato nuevo.', { m: P.L(40, 50, 560, 70), c: P.R(60, 72, ['court', 'cancha'], '', 100), t: P.R(180, 72, ['teams', 'equipos'], '', 100), p: P.R(300, 72, ['public', 'público'], '', 100), w: P.R(440, 72, ['whistle', 'silbato'], 'gold', 130) }),
          at('It is Tuesday, and the referee only wants to know whether the whistle sounds.', 'Es martes, y el árbitro solo quiere saber si el silbato suena.', { c: P.R(60, 72, ['court', 'cancha'], 'dim', 100), t: P.R(180, 72, ['teams', 'equipos'], 'dim', 100), p: P.R(300, 72, ['public', 'público'], 'dim', 100), ...P.Q(['What does the referee need today?', '¿Qué le hace falta hoy?'], 'hot', 175) }),
          at('To blow it. The match checks something else: that everybody understands each other. The whistle is the class, and the match is the whole context.', 'Soplarlo. El partido comprueba otra cosa: que todos se entiendan. El silbato es la clase, y el partido es el contexto entero.', { w: P.R(440, 72, ['whistle', 'silbato'], 'ok', 130), ...P.Q(['one part, on its own', 'una parte, sola'], 'ok', 175) }),
        ),
      ),
    ],
  };
});

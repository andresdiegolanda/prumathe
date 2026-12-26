/* 21 JUnit 5: what JUnit calls around a test, how many times, and how a test ends. A new object of the
   class for each test keeps one from finding what another one left. There is no Spring here: the
   context inside a test comes in the next lesson. */
SPRING_LESSON('junit-5', ({ B, M, F, Q, T, I, tip, at, P, svg, box, label, arrow, fig }) => ({
  intro: B('You have been running tests since the first lab. Now look at who calls them, in what order, and when one passes.', 'Venís corriendo tests desde el primer laboratorio. Ahora mirá quién los llama, en qué orden, y cuándo uno pasa.'),

  scenes: [
    F(
      B('One test, and four methods around it', 'Un test, y cuatro métodos alrededor'),
      [
        M('You ask JUnit for one test, `brunoPays`. It starts with the method marked with `@BeforeAll`, which opens the club. It is `static`, because there is no object of the class yet.', 'Le pedís a JUnit un test, `brunoPays`. Empieza por el método marcado con `@BeforeAll`, que abre el club. Es `static`, porque todavía no hay ningún objeto de la clase.', { go: ['openClub()', 'junit', 'before-all', 'purple'], add: [['chip', 613, 112, 'openClub()', 'lilac']], mark: ['code:3', 'before-all'], at: 'before-all' }),
        M('Then it creates an object of the class, with its treasury at zero, and calls `@BeforeEach`: Ana pays 30. That prepares the test.', 'Después crea un objeto de la clase, con su tesorería en cero, y llama a `@BeforeEach`: Ana paga 30. Eso prepara el test.', { go: ['new', 'junit', 'c1', 'orange'], add: [['chip', 548, 151, B('its object', 'su objeto'), 'amber']], mark: ['code:2', 'code:4', 'c1', 'c1-before'], at: 'c1' }),
        M('Now it does call your test. Bruno pays 20, and the test checks that there are 50. That check, with its result written beforehand, is an assertion.', 'Ahora sí llama a tu test. Bruno paga 20, y el test comprueba que haya 50. Esa comprobación, con el resultado escrito de antemano, es una aserción.', { go: ['brunoPays()', 'junit', 'c1-test', 'purple'], add: [['pill', 642, 239, 64, '50 = 50']], mark: ['code:5', 'c1-test'], at: 'c1-test' }),
        M('And it cleans up: `@AfterEach` locks the till, and `@AfterAll` closes the club.', 'Y limpia: `@AfterEach` cierra la caja, y `@AfterAll` cierra el club.', { go: ['closeClub()', 'junit', 'after-all', 'purple'], add: [['chip', 607, 337, 'closeClub()', 'lilac']], mark: ['code:6', 'code:7', 'c1-after', 'after-all'], at: 'after-all' }),
      ],
      B('Only the method with `@Test` is needed; the other four are there if they help you. And with `@ExtendWith` you can add other people\'s code to this cycle: that is how Spring will come in, but not in this lesson.', 'Solo hace falta el método con `@Test`; los otros cuatro están si te sirven. Y con `@ExtendWith` podés sumar a este ciclo código de otro: así va a entrar Spring, pero no en esta lección.'),
    ),
    F(
      B('Two tests, two objects', 'Dos tests, dos objetos'),
      [
        M('The class now has another test, `onlyAna`: nobody else pays, and it expects 30. This time you ask for the whole class.', 'La clase ahora tiene otro test, `onlyAna`: no paga nadie más, y espera 30. Esta vez pedís la clase entera.', { mark: ['code:6', 'junit'], at: 'junit' }),
        M('What belongs to the class happens once: the club opens before the first test, and closes after the last one.', 'Lo que es de la clase pasa una sola vez: el club abre antes del primer test, y cierra después del último.', { go: ['openClub()', 'junit', 'before-all', 'purple'], add: [['chip', 613, 112, 'openClub()', 'lilac'], ['chip', 607, 337, 'closeClub()', 'lilac']], mark: ['before-all', 'after-all'], at: 'before-all' }),
        M('What belongs to each test is repeated. For `onlyAna` there is an object, with its own treasury: Ana pays, and there are 30.', 'Lo que es de cada test se repite. Para `onlyAna` hay un objeto, con su propia tesorería: Ana paga, y hay 30.', { go: ['new', 'junit', 'c1', 'orange'], add: [['chip', 456, 151, B('object 1', 'objeto 1'), 'amber']], mark: ['c1', 'c1-before', 'c1-test', 'c1-after'], at: 'c1' }),
        M('For `brunoPays` JUnit creates another object, with another treasury. The 30 of the first test are not here: Ana pays, Bruno pays, and there are 50.', 'Para `brunoPays` JUnit crea otro objeto, con otra tesorería. Los 30 del primer test no están acá: paga Ana, paga Bruno, y hay 50.', { go: ['new', 'junit', 'c2', 'orange'], add: [['chip', 629, 151, B('object 2', 'objeto 2'), 'amber']], mark: ['c2', 'c2-before', 'c2-test', 'c2-after'], at: 'c2' }),
      ],
      B('A new object cleans its own fields, and nothing else: a `static` field or a database keeps what a test left. And JUnit chooses the order, so no test should need another one to have run before.', 'Un objeto nuevo limpia sus propios campos, y nada más: un campo `static` o una base de datos guardan lo que dejó un test. Y el orden lo elige JUnit, así que ningún test debería necesitar que otro haya corrido antes.'),
    ),
    F(
      B('How a test ends', 'Cómo termina un test'),
      [
        M('A test that reaches its end passes. This one expected 50, there are 50, and nothing stopped it.', 'Un test que llega al final pasa. Este esperaba 50, hay 50, y nada lo frenó.', { add: [['card', 500, 95, 225, 45, B('passed', 'pasó'), '50 = 50', 'green']], mark: ['good'], at: 'v1' }),
        M('This one expects 60. The assertion throws an error, the test stops there, and JUnit marks it as failed. Its `@AfterEach` runs just the same.', 'Este espera 60. La aserción lanza un error, el test se corta ahí, y JUnit lo marca como fallado. Su `@AfterEach` corre igual.', { add: [['card', 500, 160, 225, 45, B('failed', 'falló'), 'expected: <60> but was: <50>', 'red']], mark: ['wrong'], at: 'v2' }),
        M('Here an exception is the right result: a fee of 0 has to be rejected. `assertThrows` runs that line, catches the exception, and the test goes on.', 'Acá una excepción es el buen resultado: una cuota de 0 se tiene que rechazar. `assertThrows` corre esa línea, atrapa la excepción, y el test sigue.', { add: [['card', 500, 233, 225, 45, B('passed', 'pasó'), 'IllegalArgumentException', 'green']], mark: ['zero'], at: 'v3' }),
        M('And this one does not run. `@Disabled` says so, with its reason, and JUnit counts it apart: it neither passed nor failed.', 'Y este no corre. Lo dice `@Disabled`, con su motivo, y JUnit lo cuenta aparte: ni pasó ni falló.', { add: [['card', 500, 307, 225, 45, B('skipped', 'salteado'), B('it did not run', 'no corrió'), 'muted']], mark: ['court'], at: 'v4' }),
      ],
      B('That a test passes means that nothing failed in it. If it has no assertion, it also passes, and it proves very little.', 'Que un test pase quiere decir que adentro no falló nada. Si no tiene ninguna aserción, también pasa, y prueba muy poco.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const name = 'JUNIT 5';
    const moment = () => k.moment(t('running a test', 'al correr un test'), t('JUnit calls the methods of the test, and the test calls the treasury. In this lesson there is no context.', 'JUnit llama a los métodos del test, y el test llama a la tesorería. En esta lección no hay contexto.'));

    if (step === 2) {
      let s = k.heading(name, t('Passed, failed or skipped.', 'Pasó, falló o se salteó.')) + moment();
      const rows = [
        ['good', 92, 'brunoPays', ['assertEquals(50, treasury.total());'], t('It expects 50, and there are 50.', 'Espera 50, y hay 50.')],
        ['wrong', 157, 'wrongTotal', ['assertEquals(60, treasury.total());'], t('It expects 60, and there are 50.', 'Espera 60, y hay 50.')],
        ['zero', 222, 'zeroFee', ['assertThrows(IllegalArgumentException.class,', '    () -> treasury.collect(zeroFee));'], t('First, the exception that it expects; then, the code that has to throw it.', 'Primero, la excepción que espera; después, el código que la tiene que lanzar.')],
        ['court', 304, 'coveredCourt', ['@Disabled("The covered court has no roof yet")'], t('The test is written, and it waits.', 'El test está escrito, y espera.')],
      ];
      rows.forEach(([id, y, title, lines, info], i) => {
        const mid = y + k.codeHeight(lines.length) / 2;
        s += k.code(id, 35, y, 385, title, lines, { info });
        s += k.line(424, mid, 494, mid, C.purple);
        s += k.object('v' + (i + 1), 500, Math.round(mid - 22.5), 225, t('how does it end?', '¿cómo termina?'), '', { state: 'ghost', tag: '', h: 45, info: t('The result that JUnit writes down for this test.', 'El resultado que JUnit anota para este test.') });
      });
      return s;
    }

    const ext = step === 0 && k.value('ext', 'none') === 'club';
    const n = step === 0 ? 1 : Number(k.value('tests', 2)), shared = step === 1 && k.value('field', 'instance') === 'static';
    const claim = step === 0
      ? ext ? t('The extension goes around your methods.', 'La extensión va alrededor de tus métodos.') : t('Prepare, run, check and clean up.', 'Preparar, correr, comprobar y limpiar.')
      : shared ? t('With a static field, one test finds the money of another.', 'Con un campo static, un test ve la plata de otro.') : t('Once for the class, and once for each test.', 'Una vez por la clase, y una vez por cada test.');
    let s = k.heading(name, claim) + moment();

    // The class, at the left.
    const lines = ['class TreasuryTest {', shared ? '  static Treasury treasury = ...;' : '  Treasury treasury = new Treasury();', '  @BeforeAll static void openClub()', '  @BeforeEach void anaPays()', '  @Test void brunoPays()'];
    if (step === 1 && n > 1) lines.push('  @Test void onlyAna()');
    if (step === 1 && n > 2) lines.push('  @Test void carlaPays()');
    lines.push('  @AfterEach void lockTill()', '  @AfterAll static void closeClub()', '}');
    if (ext) {
      lines.unshift('@ExtendWith(ClubExtension.class)');
      lines[5] = '  @Test void brunoPays(Treasury t)';
    }
    s += k.code('code', 35, 96, 290, 'TreasuryTest.java', lines, {
      mark: ext ? [1, 6] : shared ? [2] : [],
      info: t('The test class, shortened: only the first line of each method. The lab has it whole.', 'La clase de test, abreviada: solo la primera línea de cada método. El laboratorio la tiene entera.'),
    });
    const under = 96 + k.codeHeight(lines.length) + 14;
    s += k.caller('junit', 35, under, 150, 'JUnit', step === 0 ? 'brunoPays' : t('the whole class', 'la clase entera'), { info: t('Who calls. Your IDE or Maven start it, and it calls the methods by their annotations.', 'Quien llama. Lo arrancan tu IDE o Maven, y llama a los métodos según sus anotaciones.') });
    s += k.call(189, under + 25, 346, under + 25);

    // The line of the class, at the right: what is once, and inside, one column for each test.
    const rows = [['before', '@BeforeEach', 30], ['test', '', 44], ['after', '@AfterEach', 30]];
    if (ext) { rows.unshift(['ext1', 'ClubExtension', 24]); rows.push(['ext2', 'ClubExtension', 24]); }
    const top = 162, height = 30 + rows.reduce((h, r) => h + r[2] + 6, 0), end = top + height;
    s += k.zone(350, 92, 375, end + 62 - 92, '');
    // A method: an orange step, or a blue one if the extension puts it.
    const method = (id, x, y, w, h, title, sub, color, info) => {
      k.details(id, info);
      return `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${title}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${color === C.blue ? C.sky : color === C.red ? C.fail : C.white}" stroke="${color}" stroke-width="1.5"/>${k.mono(x + w / 2, y + h / 2 + (sub ? -2 : 4), title, n > 2 ? 11 : 12, color, 'middle', 'font-weight="700"')}${sub ? k.txt(x + w / 2, y + h / 2 + 14, sub, 12, C.ink, 'middle') : ''}</g>`;
    };
    s += method('before-all', 370, 108, 335, 30, '@BeforeAll', '', C.orange, t('Once, before the first test of the class.', 'Una vez, antes del primer test de la clase.'));
    const w = [0, 200, 162, 107][n], gap = n > 1 ? (335 - n * w) / (n - 1) : 0;
    const tests = n === 1 ? [['brunoPays', 20]] : [['onlyAna', 0], ['brunoPays', 20], ['carlaPays', 25]].slice(0, n);
    let till = 0;
    tests.forEach(([test, pays], i) => {
      const x = Math.round(n === 1 ? 437 : 370 + i * (w + gap)), id = 'c' + (i + 1), good = 30 + pays;
      till = (shared ? till : 0) + good;
      const bad = till !== good;
      s += k.line(x + w / 2, 141, x + w / 2, top - 9, C.line) + k.line(x + w / 2, end + 3, x + w / 2, end + 15, C.line);
      k.details(id, t('An object of the class, only for this test.', 'Un objeto de la clase, solo para este test.'));
      s += `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="TreasuryTest" data-node="${id}"><rect x="${x}" y="${top}" width="${w}" height="${height}" rx="3" fill="${C.panel}" stroke="${C.orange}" stroke-width="2"/>${k.mono(x + w / 2, top + 21, n > 2 ? 'TreasuryTest' : 'new TreasuryTest', 11, C.muted, 'middle')}</g>`;
      let y = top + 30;
      for (const [row, title, h] of rows) {
        const isTest = row === 'test', blue = row.startsWith('ext');
        s += method(`${id}-${row}`, x + 9, y, w - 18, h, isTest ? test : title, isTest ? `total ${till}` : '', blue ? C.blue : isTest && bad ? C.red : C.orange, isTest
          ? bad ? t(`It expected ${good}, and there are ${till}: it fails.`, `Esperaba ${good}, y hay ${till}: falla.`) : t(`Your test. It expects ${good}, and there are ${till}.`, `Tu test. Espera ${good}, y hay ${till}.`)
          : blue ? t('It belongs to the extension. It also gives the treasury that the test asks for in its parameter.', 'Código de la extensión. También da la tesorería que el test pide en su parámetro.')
            : row === 'before' ? t('Before each test: Ana pays 30.', 'Antes de cada test: Ana paga 30.') : t('After each test, whether it passed or failed.', 'Después de cada test, haya pasado o fallado.'));
        if (isTest && bad) s += k.cross(x + w - 9, y + 2, 6);
        y += h + 6;
      }
    });
    s += method('after-all', 370, end + 19, 335, 30, '@AfterAll', '', C.orange, t('Once, after the last test of the class.', 'Una vez, después del último test de la clase.'));
    if (step === 0) k.toggle('ext', 'Extension', 'Extensión', [['none', 'None', 'Ninguna'], ['club', '@ExtendWith', '@ExtendWith']], ext ? 'club' : 'none');
    else {
      k.range('tests', 'Tests in the class', 'Tests en la clase', 1, 3, n);
      k.toggle('field', 'Field treasury', 'Campo treasury', [['instance', 'one per object', 'de cada objeto'], ['static', 'static', 'static']], shared ? 'static' : 'instance');
    }
    return s;
  },

  experiment: B('In the second scene, add tests and count how many times each method runs. Then make the field `static`, and look for the test that fails.', 'En la segunda escena, agregá tests y contá cuántas veces corre cada método. Después hacé `static` el campo, y buscá el test que falla.'),

  lab: [
    {
      title: B('One test, and everything around it', 'Un test, y todo lo que lo rodea'),
      text: B('Open `TreasuryTest`. Its constructor and each of its methods write one line, so that you see when JUnit calls them. `Diary` only prints that line and remembers it.', 'Abrí `TreasuryTest`. Su constructor y cada uno de sus métodos escriben una línea, para que veas cuándo los llama JUnit. `Diary` solo imprime esa línea y la recuerda.'),
      open: ['TreasuryTest.java', 'Treasury.java', 'Diary.java'],
      predict: B('You ask for one test. In what order will the lines come out, and where does the constructor go?', 'Pedís un solo test. ¿En qué orden van a salir las líneas, y dónde va el constructor?'),
      scene: 0,
      beside: { scene: 2, beat: 0 },
      run: 'brunoPays',
      see: [T('Six lines. The constructor goes after `@BeforeAll`, and right before `@BeforeEach`.', 'Seis líneas. El constructor va después de `@BeforeAll`, y justo antes de `@BeforeEach`.', '@BeforeAll: open the club', 'constructor: a new TreasuryTest', '@BeforeEach: Ana pays 30', 'brunoPays: the total is 50', '@AfterEach: lock the till', '@AfterAll: close the club')],
      why: B('JUnit finds the methods by their annotations and calls them in that order. The names of the methods, and the place where they are written, do not matter.', 'JUnit encuentra los métodos por sus anotaciones y los llama en ese orden. Los nombres de los métodos, y el lugar donde están escritos, no importan.'),
      limit: B('With one test you cannot tell apart what is done for the class from what is done for each test: everything appears once.', 'Con un solo test no se distingue lo que se hace por la clase de lo que se hace por cada test: todo aparece una vez.'),
      change: {
        text: B('In `brunoPays`, delete the line where Bruno pays 20, and write 30 instead of 50 in the assertion. Run it again.', 'En `brunoPays`, borrá la línea donde Bruno paga 20, y en la aserción escribí 30 en lugar de 50. Volvé a correr.'),
        result: B('The same six lines come out, now with a total of 30, and it ends with `OK`. That is what the other test of the class, `onlyAna`, checks.', 'Salen las mismas seis líneas, ahora con un total de 30, y termina con `OK`. Eso es lo que comprueba el otro test de la clase, `onlyAna`.'),
        covered: 'onlyAna',
      },
    },
    {
      title: B('The whole class', 'La clase entera'),
      text: B('This experiment asks JUnit to run the two tests of `TreasuryTest`, as your IDE does when you run a class. `JUnitRun` has the few lines that do it.', 'Este experimento le pide a JUnit que corra los dos tests de `TreasuryTest`, como hace tu IDE cuando corrés una clase. `JUnitRun` tiene las pocas líneas que lo hacen.'),
      open: ['TreasuryTest.java', 'VerdictsTest.java', 'JUnitRun.java'],
      predict: B('Which lines will come out once, and which ones twice?', '¿Qué líneas van a salir una vez, y cuáles dos?'),
      scene: 1,
      run: 'wholeClass',
      see: [
        T('The first line and the last one, once: they belong to the class. The four in the middle, twice, with a new object for each test.', 'La primera y la última de la clase, una vez. Las cuatro del medio, dos, con un objeto nuevo para cada test.', '@BeforeAll: open the club', 'constructor: a new TreasuryTest', '@BeforeEach: Ana pays 30', 'onlyAna: the total is 30', '@AfterEach: lock the till', 'constructor: a new TreasuryTest', '@BeforeEach: Ana pays 30', 'brunoPays: the total is 50', '@AfterEach: lock the till', '@AfterAll: close the club', 'Passed: 2, failed: 0'),
        I('If you run the whole class `TreasuryTest`, you see the two tests, each one with its result.', 'Si corrés la clase `TreasuryTest` entera, ves los dos tests, cada uno con su resultado.'),
      ],
      why: B('The field `treasury` belongs to the object, and each test has its own object. That is why `brunoPays` does not find the 30 of the other test.', 'El campo `treasury` es del objeto, y cada test tiene su propio objeto. Por eso `brunoPays` no se encuentra con los 30 del otro test.'),
      limit: B('`onlyAna` ran first even though it is written second. JUnit repeats the same order each time, but it does not promise that you can guess it. If you need one, you ask for it with `@TestMethodOrder`. If you run the whole lab, with no name, the kit does ask for one, and in `TreasuryTest` `brunoPays` goes first. This experiment keeps the order of JUnit even there.', '`onlyAna` corrió primero aunque está escrito segundo. JUnit repite siempre el mismo orden, pero no promete que lo puedas adivinar. Si necesitás uno, lo pedís con `@TestMethodOrder`. Si corrés el laboratorio entero, sin nombre, el kit sí pide uno, y en `TreasuryTest` va primero `brunoPays`. Este experimento mantiene el orden de JUnit incluso ahí.'),
      change: {
        text: B('In `TreasuryTest`, write `static` in the field: `private static Treasury treasury`. Run it again.', 'En `TreasuryTest`, escribí `static` en el campo: `private static Treasury treasury`. Volvé a correr.'),
        result: B('Now `brunoPays` finds 80: the 30 of the first test stayed there. One passes, the other fails, and the experiment ends with `FAILED`. If you run each test alone, both pass.', 'Ahora `brunoPays` encuentra 80: los 30 del primer test quedaron ahí. Uno pasa, el otro falla, y el experimento termina con `FAILED`. Si corrés cada test solo, los dos pasan.'),
        covered: 'sharedTreasury',
      },
    },
    {
      title: B('An assertion that fails', 'Una aserción que falla'),
      text: B('In `WrongTotal`, almost at the end of `VerdictsTest`, a test expects 60 when there are 50. It writes one line before the assertion and another one after it. The experiment runs that class and shows what JUnit wrote down.', 'En `WrongTotal`, casi al final de `VerdictsTest`, un test espera 60 cuando hay 50. Escribe una línea antes de la aserción y otra después. El experimento corre esa clase y muestra lo que anotó JUnit.'),
      open: ['VerdictsTest.java'],
      predict: B('Will the line after the assertion come out? And the `@AfterEach` line?', '¿Va a salir la línea de después de la aserción? ¿Y la de `@AfterEach`?'),
      scene: 2,
      run: 'wrongTotal',
      see: [T('The line after the assertion does not come out. The `@AfterEach` line does. At the end comes the error, with both values.', 'La de después de la aserción, no. La de `@AfterEach`, sí. Al final, el error con los dos valores.', '@BeforeEach: Ana pays 30', 'test: before the assertion', '@AfterEach: lock the till', 'AssertionFailedError: expected: <60> but was: <50>')],
      why: B('An assertion that fails throws an error, and that stops the test there. JUnit catches it, calls `@AfterEach` and marks the test as failed.', 'Una aserción que falla lanza un error, y eso corta el test ahí. JUnit lo atrapa, llama a `@AfterEach` y marca el test como fallado.'),
      limit: B('The message is only as good as the order: in `assertEquals`, what you expect goes first. The other way round, the test fails just the same, but the message lies to you.', 'El mensaje vale lo que vale el orden: en `assertEquals`, lo que esperás va primero. Al revés, el test falla igual, pero el mensaje te miente.'),
    },
    {
      title: B('Expect an exception', 'Esperar una excepción'),
      text: B('The treasury does not accept a fee of 0: it throws an `IllegalArgumentException`. The experiment calls it inside `assertThrows`, which receives the class of the exception and the code to run.', 'La tesorería no acepta una cuota de 0: lanza una `IllegalArgumentException`. El experimento la llama adentro de `assertThrows`, que recibe la clase de la excepción y el código a correr.'),
      open: ['VerdictsTest.java', 'Treasury.java'],
      predict: B('Something throws an exception inside a test. Will it pass or fail?', 'Algo lanza una excepción adentro de un test. ¿Va a pasar o a fallar?'),
      scene: 2,
      run: 'zeroFee',
      see: [T('It passes, and the test could read the message of the exception.', 'Pasa, y el test pudo leer el mensaje de la excepción.', 'It threw: Not a valid amount: 0')],
      why: B('`assertThrows` runs the code, catches the exception and returns it. That is why you can also check its message, or that the total is still 0.', '`assertThrows` corre el código, atrapa la excepción y la devuelve. Por eso también podés comprobar su mensaje, o que el total siga en 0.'),
      limit: B('It only looks at the code that you give it. If something in another line of the test throws, the test fails, even if it is the same exception.', 'Solo mira el código que le das. Si otra línea del test lanza algo, el test falla, aunque sea la misma excepción.'),
      change: {
        text: B('In `zeroFee`, change the 0 of Carla to 25 and run it again.', 'En `zeroFee`, cambiá el 0 de Carla por 25 y volvé a correr.'),
        result: B('It ends with `FAILED`: `Expected java.lang.IllegalArgumentException to be thrown, but nothing was thrown.` The fee was good, and nobody threw anything.', 'Termina con `FAILED`: `Expected java.lang.IllegalArgumentException to be thrown, but nothing was thrown.` La cuota era buena, y nadie lanzó nada.'),
        covered: 'nothingThrown',
      },
    },
    {
      title: B('A test that waits', 'Un test que espera'),
      text: B('`coveredCourt` prints a line and has an assertion that would fail. Above it, `@Disabled` says why it does not run yet.', '`coveredCourt` imprime una línea y tiene una aserción que fallaría. Arriba, `@Disabled` dice por qué todavía no corre.'),
      open: ['VerdictsTest.java'],
      predict: B('What will come out: its line, a failure, or neither?', '¿Qué va a salir: su línea, una falla, o ninguna de las dos?'),
      scene: 2,
      run: 'coveredCourt',
      see: [T('Neither. Only the line of the launcher, which says that it was skipped.', 'Ninguna de las dos. Solo la línea del lanzador, que dice que se salteó.', 'OK: lab 21 coveredCourt (skipped)')],
      why: B('JUnit reads the annotation before calling the method, and does not call it. It does not call its `@BeforeEach` or its `@AfterEach` either.', 'JUnit lee la anotación antes de llamar al método, y no lo llama. Tampoco llama a su `@BeforeEach` ni a su `@AfterEach`.'),
      limit: B('A skipped test says nothing about your code, and it is easy to forget it. That is why it is good to write the reason. Above the class, `@Disabled` skips all of its tests.', 'Un test salteado no dice nada de tu código, y es fácil olvidárselo. Por eso conviene escribir el motivo. Arriba de la clase, `@Disabled` saltea todos sus tests.'),
    },
    {
      title: B('A name to be read', 'Un nombre para leer'),
      text: B('`readableName` has a sentence in `@DisplayName`. It also asks for a parameter of type `TestInfo`, which JUnit fills in with the data of the test that is running.', '`readableName` tiene una frase en `@DisplayName`. Además pide un parámetro de tipo `TestInfo`, que JUnit completa con los datos del test que está corriendo.'),
      open: ['VerdictsTest.java'],
      predict: B('If the name of a test is a sentence, what name do you use to run it?', 'Si un test tiene una frase como nombre, ¿con qué nombre lo corrés?'),
      scene: 2,
      run: 'readableName',
      see: [
        T('Two names: one to show, and the name of the method, which is what you wrote in the line.', 'Dos nombres: uno para mostrar, y el del método, que es el que escribiste en la línea.', 'It is shown as: The first fee opens the till', 'Its method is: readableName'),
        I('The list of tests shows the sentence, and not `readableName`.', 'La lista de tests muestra la frase, y no `readableName`.'),
      ],
      why: B('`@DisplayName` only changes what the reports and the IDE show. The method keeps its name.', '`@DisplayName` solo cambia lo que muestran los reportes y el IDE. El método sigue con su nombre.'),
      limit: B('Nobody checks that the sentence is true. If the test changes and the sentence does not, it will say something else.', 'Nadie comprueba que la frase sea cierta. Si cambia el test y la frase no, va a decir otra cosa.'),
      change: {
        text: B('Delete the `@DisplayName` line above `readableName` and run it again.', 'Borrá la línea de `@DisplayName` que está arriba de `readableName` y volvé a correr.'),
        result: B('It is shown as `readableName(TestInfo)`: the name of the method, with the types of its parameters. It ends with `FAILED`, because the assertion expects the sentence.', 'Se muestra como `readableName(TestInfo)`: el nombre del método, con los tipos de sus parámetros. Termina con `FAILED`, porque la aserción espera la frase.'),
        covered: 'defaultName',
      },
    },
    {
      title: B('Let somebody else take part', 'Que participe otro'),
      text: B('`WithExtensionTest` has `@ExtendWith(ClubExtension.class)`, and its test asks for a `Treasury` in a parameter. `ClubExtension` implements three interfaces of JUnit: one to act before each test, another one for after, and the third to give parameters. In the drawing, choose `@ExtendWith` after you predict.', '`WithExtensionTest` tiene `@ExtendWith(ClubExtension.class)`, y su test pide una `Treasury` en un parámetro. `ClubExtension` implementa tres interfaces de JUnit: una para actuar antes de cada test, otra para después, y la tercera para dar parámetros. En el dibujo, elegí `@ExtendWith` después de predecir.'),
      open: ['WithExtensionTest.java', 'ClubExtension.java'],
      predict: B('Will the extension act inside or outside of `@BeforeEach` and `@AfterEach`?', '¿La extensión va a actuar por adentro o por afuera de `@BeforeEach` y `@AfterEach`?'),
      scene: 0,
      run: 'treasuryArrives',
      see: [T('Outside: it is the first one and the last one. In the middle, it gives the treasury to the test.', 'Por afuera: es la primera y la última. En el medio, le da la tesorería al test.', 'extension: before', '@BeforeEach: lights on', 'extension: here is a treasury', 'test: the total is 30', '@AfterEach: lights off', 'extension: after')],
      why: B('JUnit calls the extension at each point of the cycle. When it sees the parameter, it asks the extension whether it can give a `Treasury`, and passes what it receives to the test.', 'JUnit llama a la extensión en cada punto del ciclo. Cuando ve el parámetro, le pregunta a la extensión si puede dar una `Treasury`, y le pasa al test lo que recibe.'),
      limit: B('This one belongs to the club, and it creates the treasury with `new`. Spring brings its own, `SpringExtension`, which gives beans: it uses this same door.', 'Esta es del club, y crea la tesorería con `new`. Spring trae la suya, `SpringExtension`, que da beans: usa esta misma puerta.'),
      change: {
        text: B('Delete the `@ExtendWith` line and run it again.', 'Borrá la línea de `@ExtendWith` y volvé a correr.'),
        result: B('It ends with `FAILED`, and the message starts with `No ParameterResolver registered for parameter`. The lights go on and off, but JUnit does not know where to get a treasury, and the test does not get to start.', 'Termina con `FAILED`, y el mensaje empieza con `No ParameterResolver registered for parameter`. Las luces se prenden y se apagan, pero JUnit no sabe de dónde sacar una tesorería, y el test no llega a empezar.'),
        covered: 'withoutExtension',
      },
    },
  ],

  takeaway: B(
    'JUnit calls `@BeforeAll` and `@AfterAll` once for the class. For each test it creates a new object and calls `@BeforeEach`, the test and `@AfterEach`. An assertion that fails stops the test; `assertThrows` turns an exception into the expected result; `@ExtendWith` lets others take part.',
    'JUnit llama a `@BeforeAll` y `@AfterAll` una vez por clase. Por cada test crea un objeto nuevo y llama a `@BeforeEach`, al test y a `@AfterEach`. Una aserción que falla corta el test; `assertThrows` convierte una excepción en lo esperado; `@ExtendWith` deja participar a otros.',
  ),

  source: ['JUnit 5.7.2 · Test classes and methods', 'https://docs.junit.org/5.7.2/user-guide/#writing-tests-classes-and-methods'],

  changed: {
    since: '7.0',
    text: B('Since Spring Framework 7.0, `SpringExtension` needs JUnit 6.', 'Desde Spring Framework 7.0, `SpringExtension` necesita JUnit 6.'),
    source: ['Spring Framework · TestContext Framework support classes', 'https://docs.spring.io/spring-framework/reference/testing/testcontext-framework/support-classes.html'],
  },

  terms: [
    {
      id: 'test',
      short: B('A method that runs a piece of your program and compares what happened with what was expected, written beforehand.', 'Un método que corre una parte de tu programa y compara lo que pasó con lo que se esperaba, escrito de antemano.'),
      more: B('With JUnit 5 it is marked with `@Test`, and it passes if it reaches its end without anything failing. The class that has it is a test class.', 'Con JUnit 5 se marca con `@Test`, y pasa si llega al final sin que falle nada. La clase que lo tiene es una clase de test.'),
      match: { en: ['test', 'tests', '@Test'], es: ['Prueba', 'test', 'tests', '@Test'] },
      skip: { en: ['to test', 'you test', 'test it'], es: ['Prueba que'] },
      see: ['assertion', 'before-each', 'experiment'],
      scene: 0,
    },
    {
      id: 'assertion',
      short: B('A line of a test that compares a result with the expected one. If they do not match, it throws an error and the test fails there.', 'Una línea de un test que compara un resultado con el esperado. Si no coinciden, lanza un error y el test falla ahí.'),
      more: B('In JUnit 5 they are static methods of the class `Assertions`: `assertEquals`, `assertTrue`, `assertThrows`. In `assertEquals`, the expected value goes first.', 'Las de JUnit 5 son métodos estáticos de la clase `Assertions`: `assertEquals`, `assertTrue`, `assertThrows`. En `assertEquals`, el valor esperado va primero.'),
      match: { en: ['assertion', 'assertions'], es: ['aserción', 'aserciones'] },
      see: ['test'],
      scene: 2,
    },
    {
      id: 'before-each',
      term: B('@BeforeEach', '@BeforeEach'),
      short: B('The annotation of a method that JUnit calls before each test of the class. `@AfterEach` is its pair, for after each one.', 'La anotación de un método al que JUnit llama antes de cada test de la clase. `@AfterEach` es su par, para después de cada uno.'),
      more: B('`@BeforeAll` and `@AfterAll` belong to the class: they run once, before the first test and after the last one, and their methods are `static`, unless the class asks for one object for all its tests.', '`@BeforeAll` y `@AfterAll` son de la clase: corren una vez, antes del primer test y después del último, y sus métodos son `static`, salvo que la clase pida un solo objeto para todos sus tests.'),
      match: { en: ['@BeforeEach', '@AfterEach', '@BeforeAll', '@AfterAll'], es: ['@BeforeEach', '@AfterEach', '@BeforeAll', '@AfterAll'] },
      see: ['test'],
      scene: 1,
    },
    {
      id: 'extend-with',
      term: B('@ExtendWith', '@ExtendWith'),
      short: B('The annotation that adds an extension to a test class or method: other people\'s code, which JUnit calls around the tests.', 'La anotación que le suma una extensión a una clase o a un método de test: código de otro que JUnit llama alrededor de los tests.'),
      more: B('An extension can act before and after each test, and give the values of its parameters. Spring takes part in the tests with its own, `SpringExtension`.', 'Una extensión puede actuar antes y después de cada test, y dar los valores de sus parámetros. Spring participa en los tests con la suya, `SpringExtension`.'),
      match: { en: ['@ExtendWith'], es: ['@ExtendWith'] },
      see: ['test', 'before-each'],
      figure: fig((t) => svg(360, 104,
        box(4, 14, 352, 80, []) +
        box(14, 38, 76, 32, [[t('before', 'antes'), 'gl-b']], 'gl-hot') + arrow(90, 54, 110, 54) +
        box(112, 38, 136, 32, [[t('your test', 'tu test'), 'gl-b']]) + arrow(248, 54, 268, 54) +
        box(270, 38, 76, 32, [[t('after', 'después'), 'gl-b']], 'gl-hot') + label(14, 30, '@ExtendWith', 'gl-s gl-m'),
      ), B('The two steps at the sides belong to the extension; the one in the middle is yours.', 'Los dos pasos de los costados son de la extensión; el del medio es tuyo.')),
    },
  ],

  quiz: [
    Q(
      B('A class has a `@BeforeAll` method, a `@BeforeEach` method and three tests. You run the whole class. How many times does each of the two methods run?', 'Una clase tiene un método `@BeforeAll`, uno `@BeforeEach` y tres tests. Corrés la clase entera. ¿Cuántas veces corre cada uno de los dos métodos?'),
      [
        B('The first one, once; the second one, three times', 'El primero, una vez; el segundo, tres veces'),
        B('The first one, three times; the second one, once', 'El primero, tres veces; el segundo, una vez'),
        B('Both once, before the first of the three tests', 'Los dos una vez, antes del primero de los tres'),
      ],
      0,
      B('`@BeforeAll` belongs to the class: it runs once, before all its tests. `@BeforeEach` belongs to each test, so with three tests it runs three times.', '`@BeforeAll` es de la clase: corre una vez, antes de todos sus tests. `@BeforeEach` es de cada test, así que con tres tests corre tres veces.'),
      [
        null,
        B('Read the names: All is all the tests together, and Each is every one of them.', 'Leé los nombres: All son todos los tests juntos, y Each es cada uno de ellos.'),
        B('Then the second test would start without anybody having prepared it. In `wholeClass`, Ana paid twice.', 'Entonces el segundo test arrancaría sin que nadie lo preparara. En `wholeClass`, Ana pagó dos veces.'),
      ],
      tip(
        2,
        at('Tournament day at the club. Early in the morning, somebody paints the lines of the court.', 'Día de torneo en el club. A la mañana temprano, alguien pinta las líneas de la cancha.', { court: P.B(30, 70, 130, 60, ['paint lines', 'pintar líneas'], 'hot') }),
        at('Then there are three matches, and each one starts with new balls.', 'Después hay tres partidos, y cada uno empieza con pelotas nuevas.', { a: P.A(166, 100, 194, 100), m1: P.B(200, 70, 125, 60, ['match 1', 'partido 1'], '', ['new balls', 'pelotas nuevas']), m2: P.B(340, 70, 125, 60, ['match 2', 'partido 2'], '', ['new balls', 'pelotas nuevas']), m3: P.B(480, 70, 125, 60, ['match 3', 'partido 3'], '', ['new balls', 'pelotas nuevas']), ...P.Q(['And if there were ten matches?', '¿Y si hubiera diez partidos?']) }),
        at('Ten times new balls, and the lines still only once. The lines are @BeforeAll, the balls are @BeforeEach, and each match is a test.', 'Diez veces pelotas nuevas, y las líneas igual una sola vez. Las líneas son @BeforeAll, las pelotas son @BeforeEach, y cada partido es un test.', { court: P.B(30, 70, 130, 60, '@BeforeAll', 'ok'), m1: P.B(200, 70, 125, 60, 'test 1', '', '@BeforeEach'), m2: P.B(340, 70, 125, 60, 'test 2', '', '@BeforeEach'), m3: P.B(480, 70, 125, 60, 'test 3', '', '@BeforeEach'), ...P.Q(['one for the day, one for each match', 'una por el día, una por cada partido'], 'ok') }),
      ),
    ),
    Q(
      B('Two tests of the same class pass if you run each one alone. If you run the whole class, one of them fails. Which of these causes it?', 'Dos tests de la misma clase pasan si corrés cada uno solo. Si corrés la clase entera, uno falla. ¿Cuál de estas cosas lo causa?'),
      [
        B('A `static` field that both of them change', 'Un campo `static` que los dos modifican'),
        B('A field of the object that both of them change', 'Un campo del objeto que los dos modifican'),
        B('A `@BeforeEach` method that runs for both', 'Un método `@BeforeEach` que corre para los dos'),
      ],
      0,
      B('A `static` field belongs to the class, and there is only one for all the tests: the second one finds what the first one left. Alone, each test finds it clean.', 'Un campo `static` es de la clase, y hay uno solo para todos los tests: el segundo encuentra lo que dejó el primero. Solo, cada test lo encuentra limpio.'),
      [
        null,
        B('JUnit creates another object for each test, so that field starts again. What one test changes there, the other one does not see.', 'JUnit crea otro objeto para cada test, así que ese campo empieza de nuevo. Lo que un test cambia ahí, el otro no lo ve.'),
        B('It runs before each test, alone or in a group, and leaves both prepared in the same way.', 'Corre antes de cada test, solo o en grupo, y deja a los dos preparados de la misma manera.'),
      ],
      tip(
        2,
        at('Ana adds up the drinks of her table on the board of the canteen: 30. She pays, and leaves without wiping it.', 'Ana suma las bebidas de su mesa en la pizarra de la cantina: 30. Paga, y se va sin borrarla.', { board: P.B(230, 50, 180, 80, ['the board', 'la pizarra'], 'hot', '30'), ana: P.R(60, 77, 'Ana', 'gold', 80), a: P.A(146, 90, 222, 90) }),
        at('Bruno arrives and adds up his own on the same board, under what was there.', 'Llega Bruno y suma lo suyo en la misma pizarra, abajo de lo que había.', { a: null, ana: P.R(60, 77, 'Ana', 'dim', 80), bruno: P.R(500, 77, 'Bruno', 'gold', 80), b: P.A(494, 90, 418, 90), board: P.B(230, 50, 180, 80, ['the board', 'la pizarra'], 'hot', '30 + 20'), ...P.Q(['Would it happen with one sheet of paper for each?', '¿Pasaría con una hoja de papel para cada uno?']) }),
        at('No: each sheet starts blank. The board is the static field, and the sheet is the field of the object, new for each test.', 'No: cada hoja empieza en blanco. La pizarra es el campo static, y la hoja es el campo del objeto, nueva para cada test.', { board: P.B(230, 50, 180, 80, 'static', 'bad', ['50 instead of 20', '50 en vez de 20']), ...P.Q(['what is shared keeps what others left', 'lo compartido guarda lo que dejó otro'], 'ok') }),
      ),
    ),
    Q(
      B('A test calls `treasury.collect(...)` inside `assertThrows(IllegalArgumentException.class, ...)`. The treasury accepts the fee and throws nothing. How does the test end?', 'Un test llama a `treasury.collect(...)` adentro de `assertThrows(IllegalArgumentException.class, ...)`. La tesorería acepta la cuota y no lanza nada. ¿Cómo termina el test?'),
      [
        B('It passes, because no exception came to stop it', 'Pasa, porque no llegó ninguna excepción a frenarlo'),
        B('It is skipped, because there was nothing to check', 'Se saltea, porque no hubo nada para comprobar'),
        B('It fails, because the exception did not come', 'Falla, porque no llegó la excepción esperada'),
      ],
      2,
      B('With `assertThrows`, the exception is the expected result. If it does not come, the assertion does not hold, and the test fails with a message that says that nothing was thrown.', 'Con `assertThrows`, la excepción es el resultado esperado. Si no llega, la aserción no se cumple, y el test falla con un mensaje que dice que no se lanzó nada.'),
      [
        B('That holds for the rest of the test. Inside `assertThrows` you wrote that an exception had to come.', 'Eso vale para el resto del test. Adentro de `assertThrows` escribiste que tenía que llegar una excepción.'),
        B('Skipped is a test that did not run, for example with `@Disabled`. This one ran, and there was something to check.', 'Salteado es un test que no corrió, por ejemplo con `@Disabled`. Este corrió, y había algo para comprobar.'),
        null,
      ],
      tip(
        2,
        at('The club wants to know whether its smoke alarm works. Somebody puts smoke under it, on purpose.', 'El club quiere saber si su alarma de humo anda. Alguien le pone humo abajo, a propósito.', { alarm: P.B(230, 40, 180, 54, ['the alarm', 'la alarma']), smoke: P.R(270, 138, ['smoke', 'humo'], 'dim', 100), a: P.A(320, 134, 320, 102) }),
        at('Nothing rings. The whole club is in silence.', 'No suena nada. Todo el club está en silencio.', { alarm: P.B(230, 40, 180, 54, ['the alarm', 'la alarma'], 'dim', ['silence', 'silencio']), ...P.Q(['Is that good news?', '¿Es una buena noticia?']) }),
        at('No: the noise was what you were waiting for. The smoke is the fee of 0, the noise is the exception, and a silent alarm is a test that fails.', 'No: el ruido era lo que esperabas. El humo es la cuota de 0, el ruido es la excepción, y una alarma callada es un test que falla.', { alarm: P.B(230, 40, 180, 54, 'assertThrows', 'bad', ['nothing was thrown', 'no se lanzó nada']), ...P.Q(['here, silence is the failure', 'acá, el silencio es la falla'], 'ok') }),
      ),
    ),
  ],
}));

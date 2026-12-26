/* 31 Transactions in a test: a test marked with @Transactional runs inside a transaction that is
   rolled back when it ends, so the next test finds the database as it was. What stays, and why. */
SPRING_LESSON('test-transactions', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('A test writes in the database, checks what it wrote, and leaves no trace. One annotation is enough, if you know what it covers.', 'Un test escribe en la base, comprueba lo que escribió y no deja rastro. Alcanza con una anotación, si sabés qué cubre.'),

  scenes: [
    F(
      B('What one test leaves, the next one finds', 'Lo que deja un test, lo encuentra el que sigue'),
      [
        M('This test counts the payments of Ana, adds one and counts again. It runs twice: two tests in a row, with the same context. The first round finds none.', 'Este test cuenta los pagos de Ana, agrega uno y vuelve a contar. Corre dos veces: dos tests seguidos, con el mismo contexto. La primera vuelta no encuentra ninguno.', { go: ['add("Ana", 500)', 'r1', 'repo', 'purple'], mark: ['code:1', 'r1'], add: [['text', 137, 316, B('found 0, then 1', 'encontró 0, después 1'), 12]], at: 'r1' }),
        M('There is no transaction around the test, so the database keeps the payment right away. The test ends, and the row is still there.', 'No hay una transacción alrededor del test, así que la base guarda el pago en el momento. El test termina, y la fila sigue ahí.', { go: ['Ana, 500', 'repo', [623, 397], 'green'], add: [['pill', 540, 382, 167, 'Ana, 500']], mark: ['db'], at: 'db' }),
        M('The second round has the same code, but finds a payment that it did not write. It adds its own, and now there are two.', 'La segunda vuelta tiene el mismo código, pero encuentra un pago que no escribió. Agrega el suyo, y ahora hay dos.', { go: ['1', [623, 397], 'r2', 'green'], mark: ['r2'], add: [['text', 504, 316, B('found 1, then 2', 'encontró 1, después 2'), 12, 'red'], ['pill', 540, 413, 167, 'Ana, 500']], at: 'r2' }),
      ],
      B('The tests that share a context share its database. If a test expects to find it empty, whether it passes depends on which ones ran before.', 'Los tests que comparten un contexto comparten su base. Si un test espera encontrarla vacía, que pase depende de cuáles corrieron antes.'),
    ),
    F(
      B('A transaction around each test', 'Una transacción alrededor de cada test'),
      [
        M('Now the test has `@Transactional`. Before each round, Spring opens a transaction with the transaction manager of the context: it is the blue band.', 'Ahora el test tiene `@Transactional`. Antes de cada vuelta, Spring abre una transacción con el transaction manager del contexto: es la franja azul.', { go: [B('open', 'abrir'), 'tm', 'tx1', 'blue'], mark: ['code:2', 'tx1'], at: 'tx1' }),
        M('The test does the same as before, inside the band. It writes its payment, counts it, and sees it.', 'El test hace lo mismo que antes, adentro de la franja. Escribe su pago, lo cuenta, y lo ve.', { go: ['Bruno, 500', 'r1', [623, 397], 'green'], add: [['pill', 540, 382, 167, 'Bruno, 500', 'amber'], ['text', 137, 316, B('found 0, then 1', 'encontró 0, después 1'), 12]], mark: ['r1'], at: 'r1' }),
        M('The test passed, and even so Spring does a rollback when it ends. The payment disappears.', 'El test pasó, y aun así Spring hace un rollback cuando termina. El pago desaparece.', { go: ['rollback', 'end1', [623, 397], 'blue'], add: [['gone', 536, 381, 175, 31]], mark: ['end1'], at: 'end1' }),
        M('The second round has its own transaction and finds zero payments, as if the first one had not run. What it writes ends in the same way.', 'La segunda vuelta tiene su propia transacción y encuentra cero pagos, como si la primera no hubiera corrido. Lo que ella escribe termina igual.', { go: ['0', 'db', 'r2', 'green'], add: [['text', 504, 316, B('found 0, then 1', 'encontró 0, después 1'), 12]], mark: ['r2', 'end2'], at: 'r2' }),
      ],
      B('In your application, a transactional method that ends well is confirmed. In a test it is the other way around: the default is the rollback, whether the test passes or fails.', 'En tu aplicación, un método transaccional que termina bien se confirma. En un test es al revés: lo que vale por defecto es el rollback, pase o falle el test.'),
    ),
    F(
      B('Two ways for a row to stay', 'Dos maneras de que una fila quede'),
      [
        M('The test on the left also has `@Commit`. Its transaction is opened in the same way, but at the end Spring confirms it.', 'El test de la izquierda tiene además `@Commit`. Su transacción se abre igual, pero al final Spring la confirma.', { go: ['commit', 'left:2', 'end1', 'blue'], mark: ['left:2', 'end1'], at: 'end1' }),
        M('So the payment of Elena stays. You asked for it, and it is seen in the code.', 'Entonces el pago de Elena queda. Lo pediste vos, y se ve en el código.', { go: ['Elena, 500', 'end1', [623, 397], 'green'], add: [['pill', 540, 382, 167, 'Elena, 500']], mark: ['db'], at: 'db' }),
        M('The one on the right did not ask for anything. But it calls `payApart`, which has `REQUIRES_NEW`: it suspends the transaction of the test, opens another one and confirms it when it returns.', 'El de la derecha no pidió nada. Pero llama a `payApart`, que tiene `REQUIRES_NEW`: suspende la transacción del test, abre otra y la confirma al volver.', { go: ['payApart', 'r2', 'strip', 'purple'], add: [['pill', 540, 413, 167, 'Diego, 500']], mark: ['right:3', 'strip'], at: 'strip' }),
        M('When the test ends, Spring does its rollback, as always. The payment of Diego was not in that transaction, so it stays too.', 'Cuando el test termina, Spring hace su rollback, como siempre. El pago de Diego no estaba en esa transacción, así que también queda.', { mark: ['end2', 'tx2'], at: 'end2' }),
      ],
      B('The rollback of a test undoes what was written inside its transaction, and nothing else. What another transaction confirmed is out of its reach.', 'El rollback de un test deshace lo que se escribió adentro de su transacción, y nada más. Lo que confirmó otra transacción queda fuera de su alcance.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const commit = step === 2 && k.value('mark', 'commit') === 'commit';
    const apart = step === 2 && k.value('service', 'new') === 'new';
    const stay = Number(commit) + Number(apart);
    const claims = [
      t('With no transaction, what a test writes stays.', 'Sin transacción, lo que escribe un test queda.'),
      t('With one, the end of the test undoes it.', 'Con una, el final del test lo deshace.'),
      [t('Everything was inside, and nothing stays.', 'Todo estaba adentro, y no queda nada.'), t('One of the two rows stays.', 'Una de las dos filas queda.'), t('You ask for it, or another transaction confirms it.', 'Lo pedís vos, o lo confirma otra transacción.')][stay],
    ];
    let s = k.heading(t('TRANSACTIONS IN A TEST', 'TRANSACCIONES EN UN TEST'), claims[step]) + k.moment('call');

    // Above: the code of the test and, in the first two scenes, the beans that take part.
    if (step < 2) {
      const lines = step === 0
        ? ['@RepeatedTest(2)', 'void withoutTransaction() {', '  payments.add("Ana", 500);', '}']
        : ['@RepeatedTest(2)', '@Transactional', 'void rolledBack() {', '  payments.add("Bruno", 500);', '}'];
      s += k.code('code', 35, 92, 290, 'TestTransactionsTest.java', lines, {
        info: t('The test, shortened: it also counts the payments before and after.', 'El test, abreviado: además cuenta los pagos antes y después.'),
        lines: step === 0
          ? { 1: t('JUnit runs this method twice, as two tests in a row.', 'JUnit corre este método dos veces, como dos tests seguidos.') }
          : { 1: t('JUnit runs this method twice, as two tests in a row.', 'JUnit corre este método dos veces, como dos tests seguidos.'), 2: t('The same annotation as in a service. On a test, Spring reads it to put the test inside a transaction.', 'La misma anotación que en un servicio. En un test, Spring la lee para meter el test adentro de una transacción.') },
      });
      s += k.container('container', 365, 108, 360, 96);
      s += k.bean('tm', 379, 133, 164, 'transactionManager', '', {
        info: step === 0 ? t('It is in the context, but this test does not ask for a transaction.', 'Está en el contexto, pero este test no pide una transacción.') : t('The one of the club. The test uses it too: without this bean there is no transaction.', 'El del club. El test también lo usa: sin este bean no hay transacción.'),
      });
      s += k.bean('repo', 553, 133, 158, 'paymentRepository', '', { info: t('It writes and counts payments. It knows nothing about transactions.', 'Escribe y cuenta pagos. No sabe nada de transacciones.') });
    } else {
      s += k.code('left', 35, 92, 323, 'TestTransactionsTest.java', ['@Transactional', '@Commit', 'void committed() {', '  payments.add("Elena", 500);', '}'], {
        off: commit ? [] : [2],
        info: t('A test that asks for its data to stay.', 'Un test que pide que sus datos queden.'),
        lines: { 2: t('It says how the transaction of the test ends. @Rollback(false) means the same.', 'Dice cómo termina la transacción del test. @Rollback(false) significa lo mismo.') },
      });
      s += k.code('right', 402, 92, 323, 'TestTransactionsTest.java', ['@Transactional', 'void ownTransaction() {', '  fees.payApart("Diego");', '}'], {
        info: t('A test that asks for nothing: it should leave no trace.', 'Un test que no pide nada: no debería dejar rastro.'),
        lines: { 3: apart ? t('payApart has REQUIRES_NEW: it opens its own transaction.', 'payApart tiene REQUIRES_NEW: abre su propia transacción.') : t('With REQUIRED, payApart joins the transaction of the test.', 'Con REQUIRED, payApart se suma a la transacción del test.') },
      });
    }

    // In the middle: the two tests, one after the other, each one in its band.
    const band = (n, x, name, sub, end) => {
      let b = '';
      if (step === 0) {
        b += k.zone(x, 242, 323, 84, '');
        b += k.txt(x + 266, 283, t('no transaction', 'sin transacción'), 12, C.muted, 'middle');
      } else {
        k.details(`tx${n}`, t('The transaction of this test. Spring opens it before and closes it after.', 'La transacción de este test. Spring la abre antes y la cierra después.'));
        b += `<g class="selectable" tabindex="0" role="button" aria-label="${t('transaction of the test', 'transacción del test')}" data-node="tx${n}"><rect x="${x}" y="242" width="323" height="84" rx="14" fill="${C.sky}" stroke="${C.blue}" stroke-width="2.5"/></g>`;
        b += `<g data-box=""><rect x="${x + 164}" y="231" width="146" height="21" rx="10.5" fill="${C.white}" stroke="${C.blue}" stroke-width="1.5"/>${k.txt(x + 237, 245.5, t('transaction of the test', 'transacción del test'), 11, C.blue, 'middle', 'font-weight="600"')}</g>`;
        b += k.box(x + 218, 258, 94, 46, end, t('at the end', 'al final'), C.blue, `end${n}`, end === 'commit'
          ? t('Spring confirms the transaction: what the test wrote stays.', 'Spring confirma la transacción: lo que escribió el test queda.')
          : t('Spring undoes the transaction: what was written inside it disappears.', 'Spring deshace la transacción: lo que se escribió adentro desaparece.'));
      }
      return b + k.caller(`r${n}`, x + 12, 254, 180, name, sub, { info: t('A test: it calls the beans of the context.', 'Un test: llama a los beans del contexto.') });
    };
    if (step < 2) {
      const sub = step === 0 ? 'add("Ana", 500)' : 'add("Bruno", 500)';
      s += band(1, 35, t('round 1', 'vuelta 1'), sub, 'rollback') + band(2, 402, t('round 2', 'vuelta 2'), sub, 'rollback');
      s += k.line(362, 284, 397, 284, C.muted);
    } else {
      s += band(1, 35, 'committed', 'add("Elena", 500)', commit ? 'commit' : 'rollback') + band(2, 402, 'ownTransaction', 'payApart("Diego")', 'rollback');
      if (apart) s += k.box(402, 331, 323, 20, '', '', C.blue, 'strip', t('Another transaction, the one of payApart. It is outside the one of the test, and it has already been confirmed.', 'Otra transacción, la de payApart. Está afuera de la del test, y ya se confirmó.')) + k.txt(563, 345, t('payApart: its own transaction, commit', 'payApart: su propia transacción, commit'), 11.5, C.blue, 'middle', 'font-weight="600"');
    }

    // Below: the database, which outlives the tests, and its rows.
    s += k.cyl(402, 358, 108, 90, 'payment', t('the table', 'la tabla'), C.ink, 'db', t('The embedded database. It lives as long as the context, so it is the same one for both tests.', 'La base embebida. Vive tanto como el contexto, así que es la misma para los dos tests.'));
    s += k.zone(522, 358, 203, 90, t('ITS ROWS', 'SUS FILAS'));
    if (step === 2) {
      if (stay < 2) {
        const row = (y, name, stays) => k.pill(540, y, 167, `${name}, 500`, stays ? C.mint : C.amber) + (stays ? '' : k.ghost(536, y - 1, 175, 31));
        s += row(382, 'Elena', commit) + row(413, 'Diego', apart);
      }
      k.toggle('mark', 'Test on the left', 'Test de la izquierda', [['commit', '@Commit', '@Commit'], ['none', 'without @Commit', 'sin @Commit']], commit ? 'commit' : 'none');
      k.toggle('service', 'payApart', 'payApart', [['new', 'REQUIRES_NEW', 'REQUIRES_NEW'], ['join', 'REQUIRED', 'REQUIRED']], apart ? 'new' : 'join');
    }
    return s;
  },

  experiment: B('In the third scene, take `@Commit` away and put `REQUIRED` in `payApart`. Before you do each thing, say which row disappears.', 'En la tercera escena, sacá `@Commit` y poné `REQUIRED` en `payApart`. Antes de hacer cada cosa, decí qué fila desaparece.'),

  lab: [
    {
      title: B('Two rounds with no transaction', 'Dos vueltas sin transacción'),
      text: B('`@RepeatedTest(2)` is `@Test` for a method that has to run twice: JUnit treats each round as one more test. The context is created once, and with it the embedded database. Each round counts the payments of Ana, adds one and counts again.', '`@RepeatedTest(2)` es `@Test` para un método que tiene que correr dos veces: JUnit trata cada vuelta como un test más. El contexto se crea una sola vez, y con él la base embebida. Cada vuelta cuenta los pagos de Ana, agrega uno y vuelve a contar.'),
      open: ['TestTransactionsTest.java', 'PaymentRepository.java', 'ClubConfig.java'],
      predict: B('Both rounds run the same code. How many payments will the second one find when it starts?', 'Las dos vueltas corren el mismo código. ¿Cuántos pagos va a encontrar la segunda al empezar?'),
      scene: 0,
      run: 'withoutTransaction',
      see: [
        T('One: the one that the first round left.', 'Uno: el que dejó la primera.', 'round 1: found 0, then 1', 'round 2: found 1, then 2'),
        I('Under the name of the method there are two results: `repetition 1 of 2` and `repetition 2 of 2`.', 'Debajo del nombre del método hay dos resultados: `repetition 1 of 2` y `repetition 2 of 2`.'),
      ],
      why: B('Nobody opened a transaction, so each `INSERT` was confirmed by itself. The database lives in the context, and the context did not change between one round and the other.', 'Nadie abrió una transacción, así que cada `INSERT` se confirmó solo. La base vive en el contexto, y el contexto no cambió entre una vuelta y la otra.'),
      limit: B('Here the order is known, because the rounds go one after the other. Between two different methods, a test should not count on which one goes first.', 'Acá el orden se conoce, porque las vueltas van una después de la otra. Entre dos métodos distintos, un test no debería contar con cuál va primero.'),
    },
    {
      title: B('The same test, with `@Transactional`', 'El mismo test, con `@Transactional`'),
      text: B('`rolledBack` does the same for Bruno, with one more annotation. It also checks with `TestTransaction.isActive()` that it is inside a transaction of the test.', '`rolledBack` hace lo mismo para Bruno, con una anotación más. Además comprueba con `TestTransaction.isActive()` que está adentro de una transacción del test.'),
      open: ['TestTransactionsTest.java'],
      predict: B('Does the test get to see its own payment? And does the second round see it?', '¿El test llega a ver su propio pago? ¿Y la segunda vuelta lo ve?'),
      scene: 1,
      run: 'rolledBack',
      see: [T('Each round sees its own and nobody else\'s.', 'Cada una ve el suyo y ninguno ajeno.', 'round 1: found 0, then 1', 'round 2: found 0, then 1')],
      why: B('The count of the test goes through the same transaction as its `INSERT`, so it sees the row. When the method ended, Spring did the rollback, and the second round started over a table without it.', 'La cuenta del test va por la misma transacción que su `INSERT`, así que ve la fila. Cuando el método terminó, Spring hizo el rollback, y la segunda vuelta empezó sobre una tabla sin ella.'),
      limit: B('This is Spring reading the annotation on a test, with the transaction manager of the context. The rules of `rollbackFor` do not count here: the end of the transaction does not depend on the exception.', 'Esto es Spring leyendo la anotación en un test, con el transaction manager del contexto. Las reglas de `rollbackFor` acá no cuentan: el final de la transacción no depende de la excepción.'),
      change: {
        text: B('Delete `@Transactional` from `rolledBack` and run it again.', 'Borrá `@Transactional` de `rolledBack` y volvé a correr.'),
        result: B('The second round finds 1, as with Ana. Both rounds end in `FAILED`, because they check that there is a transaction and there is none.', 'La segunda vuelta encuentra 1, como con Ana. Las dos terminan en `FAILED`, porque comprueban que hay una transacción y no hay ninguna.'),
        covered: 'withoutTransaction',
      },
    },
    {
      title: B('The service has its own annotation', 'El servicio tiene su propia anotación'),
      text: B('Now the test does not write by itself: it calls `pay`, of `FeeService`, which is `@Transactional` with the default propagation.', 'Ahora el test no escribe él mismo: llama a `pay`, de `FeeService`, que es `@Transactional` con la propagación por defecto.'),
      open: ['FeeService.java', 'TestTransactionsTest.java'],
      predict: B('`pay` ends well, and a transactional method that ends well is confirmed. Does the payment of Carla stay?', '`pay` termina bien, y un método transaccional que termina bien se confirma. ¿El pago de Carla queda?'),
      scene: 1,
      run: 'serviceJoins',
      see: [T('It does not stay: the second round finds zero.', 'No queda: la segunda vuelta encuentra cero.', 'round 1: found 0, then 1', 'round 2: found 0, then 1')],
      why: B('With `REQUIRED`, `pay` found the transaction of the test already open and joined it. The one who opened it decides how it ends, and that was the test.', 'Con `REQUIRED`, `pay` encontró abierta la transacción del test y se sumó. Cómo termina lo decide quien la abrió, y ese fue el test.'),
      limit: B('So this test does not see the commit of `pay`. If the `@Transactional` of the service were missing, the result here would be the same.', 'Entonces este test no ve el commit de `pay`. Si al servicio le faltara su `@Transactional`, el resultado acá sería el mismo.'),
    },
    {
      title: B('A service that opens another one', 'Un servicio que abre otra'),
      text: B('`payApart` does the same as `pay`, with `REQUIRES_NEW`. The test still has its `@Transactional`, and still ends with a rollback.', '`payApart` hace lo mismo que `pay`, con `REQUIRES_NEW`. El test sigue teniendo su `@Transactional`, y sigue terminando con un rollback.'),
      open: ['FeeService.java', 'TestTransactionsTest.java'],
      predict: B('What will the second round find: zero or one?', '¿Qué va a encontrar la segunda vuelta: cero o uno?'),
      scene: 2,
      run: 'ownTransaction',
      see: [T('One. The payment of Diego stayed in the database.', 'Uno. El pago de Diego quedó en la base.', 'round 1: found 0, then 1', 'round 2: found 1, then 2')],
      why: B('`payApart` suspended the transaction of the test, wrote in its own and confirmed it on returning. When the rollback of the test arrived, that payment was already outside.', '`payApart` suspendió la transacción del test, escribió en la suya y la confirmó al volver. Cuando llegó el rollback del test, ese pago ya estaba afuera.'),
      limit: B('The test does not warn you: it is transactional and it passes. What it leaves is only noticed by the next one.', 'El test no te avisa: es transaccional y pasa. Lo que deja solo lo nota el que sigue.'),
      change: {
        text: B('In `FeeService`, leave `payApart` with `@Transactional` alone, without its propagation. Run it again.', 'En `FeeService`, dejá `payApart` con `@Transactional` solo, sin su propagación. Volvé a correr.'),
        result: B('The second round finds 0: the payment went back to being inside the transaction of the test. It ends with `FAILED`, because the assertion expected to find 1.', 'La segunda vuelta encuentra 0: el pago volvió a quedar adentro de la transacción del test. Termina con `FAILED`, porque la aserción esperaba encontrar 1.'),
        covered: 'serviceJoins',
      },
    },
    {
      title: B('Ask for the commit', 'Pedir el commit'),
      text: B('Sometimes you want the data to stay, for example to look at it afterwards. `committed` is transactional and has `@Commit`.', 'A veces querés que los datos queden, por ejemplo para mirarlos después. `committed` es transaccional y tiene `@Commit`.'),
      open: ['TestTransactionsTest.java'],
      predict: B('There is a transaction, as in `rolledBack`. Which of the two outputs will this one look like?', 'Hay una transacción, como en `rolledBack`. ¿A cuál de las salidas anteriores se va a parecer esta?'),
      scene: 2,
      run: 'committed',
      see: [T('The one of the test with no transaction: the payment of Elena stays.', 'A la del test sin transacción: el pago de Elena queda.', 'round 1: found 0, then 1', 'round 2: found 1, then 2')],
      why: B('`@Commit` does not open anything: it only changes how the transaction ends. Spring confirmed it at the end of each round.', '`@Commit` no abre nada: solo cambia cómo termina la transacción. Spring la confirmó al final de cada vuelta.'),
      limit: B('The output is the same as in the first step, and the reason is another one. From now on somebody has to clean up what this test leaves.', 'La salida es la misma que en el primer paso, y la razón es otra. De acá en más alguien tiene que limpiar lo que deja este test.'),
      change: {
        text: B('Replace `@Commit` with `@Rollback(false)` and run it again.', 'Reemplazá `@Commit` por `@Rollback(false)` y volvé a correr.'),
        result: B('The same two lines, and `OK`. They are two ways to write the same thing; `@Commit` says it more clearly.', 'Las mismas dos líneas, y `OK`. Son dos maneras de escribir lo mismo; `@Commit` lo dice más claro.'),
        covered: 'rollbackFalse',
      },
    },
    {
      title: B('`@Rollback` alone', '`@Rollback` solo'),
      text: B('`rollbackAlone` has `@Rollback`, and does not have `@Transactional`. Read its annotations before you predict.', '`rollbackAlone` tiene `@Rollback`, y no tiene `@Transactional`. Leé sus anotaciones antes de predecir.'),
      open: ['TestTransactionsTest.java'],
      predict: B('The annotation asks for a rollback. Will there be one?', 'La anotación pide un rollback. ¿Va a haber uno?'),
      scene: 0,
      run: 'rollbackAlone',
      see: [T('There is none. The payment of Franco stays, and nothing warns you.', 'No lo hay. El pago de Franco queda, y nada te avisa.', 'round 1: found 0, then 1', 'round 2: found 1, then 2')],
      why: B('`@Rollback` says how the transaction of the test ends, but the one that opens it is `@Transactional`. Without a transaction there is nothing to undo.', '`@Rollback` dice cómo termina la transacción del test, pero la que la abre es `@Transactional`. Sin una transacción no hay nada que deshacer.'),
      limit: B('As the rollback is the default, `@Rollback` with no value is hardly needed. It is useful on one method when the whole class has `@Commit`.', 'Como el rollback es lo que vale por defecto, `@Rollback` sin valor casi no hace falta. Sirve en un método cuando la clase entera tiene `@Commit`.'),
    },
  ],

  takeaway: B(
    'A test with `@Transactional` runs inside a transaction that Spring undoes at the end, even if the test passes. `@Commit` asks for the opposite. The rollback only reaches what was written in that transaction: what a method with `REQUIRES_NEW` confirmed stays.',
    'Un test con `@Transactional` corre adentro de una transacción que Spring deshace al final, aunque el test pase. `@Commit` pide lo contrario. El rollback solo alcanza lo que se escribió en esa transacción: lo que confirmó un método con `REQUIRES_NEW` queda.',
  ),

  source: ['Spring Framework 5.3 · Transaction management in the TestContext framework', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/testing.html#testcontext-tx'],

  terms: [
    {
      id: 'test-managed-transaction',
      term: B('Transaction of the test', 'Transacción del test'),
      short: B('The one that Spring opens before a test with `@Transactional` and closes after it, with a rollback if nobody asks for something else.', 'La que Spring abre antes de un test con `@Transactional` y cierra después, con un rollback si nadie pide otra cosa.'),
      more: B('The documentation calls it test-managed transaction. On the class, the annotation is valid for each of its tests. The `@BeforeEach` and `@AfterEach` methods run inside it; the `@BeforeAll` and `@AfterAll` ones, outside.', 'La documentación la llama test-managed transaction. En la clase, la anotación vale para cada uno de sus tests. Los métodos `@BeforeEach` y `@AfterEach` corren adentro; los `@BeforeAll` y `@AfterAll`, afuera.'),
      match: { en: ['transaction of the test', 'test-managed transaction'], es: ['transacción del test', 'test-managed transaction'] },
      see: ['transaction', 'test-commit', 'test-rollback'],
      scene: 1,
    },
    {
      id: 'test-commit',
      term: B('@Commit', '@Commit'),
      short: B('On a transactional test, it asks for its transaction to be confirmed at the end, so that the data stays.', 'En un test transaccional, pide que su transacción se confirme al final, para que los datos queden.'),
      more: B('It is the same as `@Rollback(false)`. It goes on a method or on the class.', 'Es lo mismo que `@Rollback(false)`. Va en un método o en la clase.'),
      match: { en: ['@Commit'], es: ['@Commit'] },
      see: ['test-managed-transaction', 'test-rollback'],
      scene: 2,
    },
    {
      id: 'test-rollback',
      term: B('@Rollback', '@Rollback'),
      short: B('On a transactional test, it says whether its transaction is undone at the end. Its value is `true` if you do not write it.', 'En un test transaccional, dice si su transacción se deshace al final. Su valor es `true` si no lo escribís.'),
      more: B('On a method, it wins over what the class says. It does not open a transaction: that is what `@Transactional` does.', 'En un método, le gana a lo que diga la clase. No abre una transacción: eso lo hace `@Transactional`.'),
      match: { en: ['@Rollback'], es: ['@Rollback'] },
      see: ['test-managed-transaction', 'test-commit'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('A test with `@Transactional` adds a payment, checks it and passes. What happens to that payment?', 'Un test con `@Transactional` agrega un pago, lo comprueba y pasa. ¿Qué pasa con ese pago?'),
      [
        B('It stays, because the test ended without any exception', 'Queda, porque el test terminó sin ninguna excepción'),
        B('It disappears, because Spring does a rollback at the end', 'Desaparece, porque Spring hace un rollback al final'),
        B('It stays until another test starts and empties the table', 'Queda hasta que otro test empieza y vacía la tabla'),
      ],
      1,
      B('On a test, the default is the rollback, no matter how it ended. For the payment to stay you have to ask for it, with `@Commit`.', 'En un test, lo que vale por defecto es el rollback, sin importar cómo terminó. Para que el pago quede hay que pedirlo, con `@Commit`.'),
      [
        B('That is the rule of a transactional method of your application. Here the annotation is on a test.', 'Esa es la regla de un método transaccional de tu aplicación. Acá la anotación está en un test.'),
        null,
        B('No test empties anything. In `withoutTransaction` the second round started, and the payment of the first one was still there.', 'Ningún test vacía nada. En `withoutTransaction` empezó la segunda vuelta, y el pago de la primera seguía ahí.'),
      ],
      tip(
        2,
        at('The club keeps the plan of its building. Before trying an idea, Ana puts a transparent sheet over it.', 'El club guarda el plano de su sede. Antes de probar una idea, Ana le pone encima una lámina transparente.', { plan: P.L(180, 50, 280, 110), pn: P.X(320, 40, ['the plan', 'el plano'], 'dim'), w1: P.R(200, 66, ['bar', 'bar'], '', 80), w2: P.R(360, 66, ['pool', 'pileta'], '', 80), sheet: P.B(490, 80, 120, 50, ['sheet', 'lámina'], 'hot') }),
        at('She draws a new court on the sheet, measures it, and it fits. Then she takes the sheet away.', 'Dibuja una cancha nueva en la lámina, la mide, y entra. Después saca la lámina.', { sheet: P.B(270, 104, 100, 44, ['court', 'cancha'], 'hot'), ...P.Q(['What is left on the plan?', '¿Qué queda en el plano?'], 'hot', 200) }),
        at('What was there before. That the idea was good changes nothing: the court was on the sheet. The sheet is the transaction of the test, and taking it away is the rollback.', 'Lo que había antes. Que la idea fuera buena no cambia nada: la cancha estaba en la lámina. La lámina es la transacción del test, y sacarla es el rollback.', { sheet: null, w1: P.R(200, 66, ['bar', 'bar'], 'ok', 80), w2: P.R(360, 66, ['pool', 'pileta'], 'ok', 80), ...P.Q(['the plan, as it was', 'el plano, como estaba'], 'ok', 200) }),
      ),
    ),
    Q(
      B('A test with `@Transactional` calls a service that writes a payment, and its method has `REQUIRES_NEW`. How is the database after the test?', 'Un test con `@Transactional` llama a un servicio que escribe un pago, y su método tiene `REQUIRES_NEW`. ¿Cómo queda la base después del test?'),
      [
        B('With the payment: another transaction already confirmed it', 'Con el pago: ya lo confirmó otra transacción'),
        B('Without the payment: the test undoes all that it called', 'Sin el pago: el test deshace todo lo que llamó'),
        B('Without the payment: the service could not open a second one', 'Sin el pago: el servicio no pudo abrir una segunda transacción'),
      ],
      0,
      B('`REQUIRES_NEW` suspends the transaction of the test and opens another one, which is confirmed when the method returns. The rollback of the test does not reach it.', '`REQUIRES_NEW` suspende la transacción del test y abre otra, que se confirma cuando el método vuelve. El rollback del test no la alcanza.'),
      [
        null,
        B('It undoes what was written in its transaction, not what was called. In `ownTransaction` the second round found the payment.', 'Deshace lo que se escribió en su transacción, no lo que se llamó. En `ownTransaction` la segunda vuelta encontró el pago.'),
        B('It can: the one of the test waits, suspended. In `ownTransaction` nothing failed.', 'Puede: la del test espera, suspendida. En `ownTransaction` no falló nada.'),
      ],
      tip(
        2,
        at('With the sheet on the plan, Ana calls the office and asks it to order the net. The office writes it in its own book and signs the line.', 'Con la lámina sobre el plano, Ana llama a la secretaría y le pide que encargue la red. La secretaría lo anota en su propio libro y firma el renglón.', { plan: P.L(40, 50, 260, 110), pn: P.X(170, 40, ['the plan', 'el plano'], 'dim'), sheet: P.B(110, 80, 120, 50, ['sheet', 'lámina'], 'hot'), book: P.L(380, 50, 220, 110), bn: P.X(490, 40, ['book of the office', 'libro de la secretaría'], 'dim'), line: P.R(400, 90, ['net, signed', 'red, firmado'], 'gold', 180), a: P.A(306, 104, 374, 104) }),
        at('Ana finishes and takes the sheet away.', 'Ana termina y saca la lámina.', { sheet: null, a: null, ...P.Q(['And the line of the book?', '¿Y el renglón del libro?'], 'hot', 200) }),
        at('It is still there, signed: it was never on the sheet. The office is the method with REQUIRES_NEW, and its signature is the commit.', 'Sigue ahí, firmado: nunca estuvo en la lámina. La secretaría es el método con REQUIRES_NEW, y su firma es el commit.', { line: P.R(400, 90, ['net, signed', 'red, firmado'], 'ok', 180), ...P.Q(['another sheet of paper, another signature', 'otro papel, otra firma'], 'ok', 200) }),
      ),
    ),
    Q(
      B('A test has `@Rollback` as its only annotation of Spring on the method, and the class has none about transactions. It writes a payment, and the next test finds it. What is missing?', 'Un test tiene `@Rollback` como única anotación de Spring en el método, y la clase no tiene ninguna sobre transacciones. Escribe un pago, y el test que sigue lo encuentra. ¿Qué falta?'),
      [
        B('Writing `@Rollback(true)`, because without a value it confirms', 'Escribir `@Rollback(true)`, porque sin un valor confirma'),
        B('Adding `@EnableTransactionManagement` to turn `@Rollback` on', 'Agregar `@EnableTransactionManagement` para activar `@Rollback`'),
        B('Adding `@Transactional`, which is what opens the transaction', 'Agregar `@Transactional`, que es la que abre la transacción'),
      ],
      2,
      B('`@Rollback` only says how the transaction of the test ends. Without `@Transactional` there is none, and each write is confirmed by itself.', '`@Rollback` solo dice cómo termina la transacción del test. Sin `@Transactional` no hay ninguna, y cada escritura se confirma sola.'),
      [
        B('Its value is already `true` when you do not write it. The one that confirms is `@Rollback(false)`.', 'Su valor ya es `true` cuando no lo escribís. El que confirma es `@Rollback(false)`.'),
        B('`ClubConfig` has it, and in `rollbackAlone` the payment stayed all the same.', '`ClubConfig` la tiene, y en `rollbackAlone` el pago quedó igual.'),
        null,
      ],
      tip(
        2,
        at('Ana sticks a note on the plan: when I finish, take the sheet away. But today she forgot the sheet, and she draws the court on the plan.', 'Ana pega una nota en el plano: cuando termine, saquen la lámina. Pero hoy se olvidó de la lámina, y dibuja la cancha en el plano.', { plan: P.L(180, 50, 280, 110), pn: P.X(320, 40, ['the plan', 'el plano'], 'dim'), w1: P.R(200, 66, ['bar', 'bar'], '', 80), w2: P.R(360, 66, ['pool', 'pileta'], '', 80), court: P.R(270, 116, ['court', 'cancha'], 'bad', 100), note: P.B(490, 70, 120, 50, ['note', 'nota'], 'gold', ['take it away', 'sacar la lámina']) }),
        at('At the end of the day Bruno reads the note and wants to do what it says.', 'Al final del día Bruno lee la nota y quiere hacer lo que dice.', { bruno: P.B(30, 80, 110, 50, 'Bruno', 'hot'), ...P.Q(['What does he find to take away?', '¿Qué encuentra para sacar?'], 'hot', 200) }),
        at('Nothing, and the court stays drawn. The note is @Rollback: it says how to end. What Ana forgot, the sheet, is what @Transactional puts there.', 'Nada, y la cancha queda dibujada. La nota es @Rollback: dice cómo terminar. Lo que Ana se olvidó, la lámina, es lo que pone @Transactional.', { note: P.B(490, 70, 120, 50, '@Rollback', 'gold'), ...P.Q(['a note, and no sheet', 'una nota, y ninguna lámina'], 'bad', 200) }),
      ),
    ),
  ],
}));

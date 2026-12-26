/* 31 Transactions in a test: a test marked with @Transactional runs inside a transaction that is
   rolled back when it ends, so the next test finds the database as it was. What stays, and why. */
SPRING_LESSON('test-transactions', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('A test writes in the database, checks what it wrote, and leaves no trace. One annotation is enough, if you know what it covers.', 'Un test escribe en la base, comprueba lo que escribió y no deja rastro. Alcanza con una anotación, si sabés qué cubre.'),

  scenes: [
    F(
      B('Two ways to leave no trace', 'Dos maneras de no dejar rastro'),
      [
        M('In the tests with a database you already saw it: what one test leaves, the next one finds. This one has no transaction, and runs twice. Each run counts the payments of Ana, adds one and counts again.', 'En los tests con una base ya lo viste: lo que deja un test, lo encuentra el que sigue. Este no tiene transacción, y corre dos veces. Cada vuelta cuenta los pagos de Ana, agrega uno y vuelve a contar.', { go: ['Ana, 50', 'r1', 'row1', 'purple'], mark: ['code:1', 'r1'], add: [['text', 142, 304, B('found 0, then 1', 'encontró 0, después 1'), 12], ['pill', 559, 408, 76, 'Ana, 50', 'mint']], at: 'r1' }),
        M('The database confirmed that payment right away, so the second run finds it. It adds its own, and now there are two.', 'La base confirmó ese pago en el momento, así que la segunda vuelta lo encuentra. Agrega el suyo, y ahora hay dos.', { go: ['1', 'row1', 'r2', 'green'], mark: ['r2'], add: [['text', 509, 304, B('found 1, then 2', 'encontró 1, después 2'), 12, 'red'], ['pill', 641, 408, 76, 'Ana, 50', 'mint']], at: 'r2' }),
        M('One way out is to delete with a script of `@Sql`: somebody has to write what to delete, and keep it up to date. The other one is that the transaction manager undoes what the test wrote.', 'Una salida es borrar con un script de `@Sql`: alguien tiene que escribir qué borrar, y mantenerlo al día. La otra es que el transaction manager deshaga lo que escribió el test.', { mark: ['tm'], at: 'tm' }),
      ],
      B('A script can also delete what was already confirmed. A transaction only undoes what was written inside it, and in exchange there is nothing to maintain.', 'Un script también puede borrar lo que ya se confirmó. Una transacción solo deshace lo que se escribió adentro de ella, y a cambio no hay nada que mantener.'),
    ),
    F(
      B('A transaction around each test', 'Una transacción alrededor de cada test'),
      [
        M('Now the test has `@Transactional`. Before each run, Spring opens a transaction with the transaction manager of the context: the blue band.', 'Ahora el test tiene `@Transactional`. Antes de cada vuelta, Spring abre una transacción con el transaction manager del contexto: es la franja azul.', { go: [B('open', 'abrir'), 'tm', 'tx1', 'blue'], mark: ['code:2', 'tx1'], at: 'tx1' }),
        M('The test does the same as before, inside the band. It writes its payment, not confirmed yet, counts it, and sees it.', 'El test hace lo mismo que antes, adentro de la franja. Escribe su pago, todavía sin confirmar, lo cuenta, y lo ve.', { go: ['Bruno, 50', 'r1', 'row1', 'orange'], add: [['pill', 559, 408, 76, 'Bruno, 50', 'amber'], ['text', 142, 304, B('found 0, then 1', 'encontró 0, después 1'), 12]], mark: ['r1'], at: 'r1' }),
        M('The test passed, and even so Spring does a rollback when it ends. The payment disappears.', 'El test pasó, y aun así Spring hace un rollback cuando termina. El pago desaparece.', { go: ['rollback', 'tm', 'end1', 'red'], add: [['pill', 268, 218, 78, 'rollback', 'fail'], ['gone', 565, 420, 64, 5]], mark: ['end1', 'row1'], at: 'end1' }),
        M('The second run has its own transaction and finds zero payments, as if the first one had never happened. What it writes is undone too.', 'La segunda vuelta tiene su propia transacción y encuentra cero pagos, como si la primera no hubiera corrido. Lo que ella escribe también se deshace.', { go: ['0', 'db', 'r2', 'green'], add: [['text', 509, 304, B('found 0, then 1', 'encontró 0, después 1'), 12], ['pill', 641, 408, 76, 'Bruno, 50', 'amber'], ['gone', 647, 420, 64, 5], ['pill', 635, 218, 78, 'rollback', 'fail']], mark: ['r2', 'end2'], at: 'r2' }),
      ],
      B('In your application, a transactional method that ends well is confirmed. In a test it is the other way around: the default is the rollback, whether the test passes or fails.', 'En tu aplicación, un método transaccional que termina bien se confirma. En un test es al revés: lo que vale por defecto es el rollback, pase o falle el test.'),
    ),
    F(
      B('Two ways for a row to stay', 'Dos maneras de que una fila quede'),
      [
        M('The test on the left also has `@Commit`. Its transaction is opened in the same way, but at the end Spring confirms it.', 'El test de la izquierda tiene además `@Commit`. Su transacción se abre igual, pero al final Spring la confirma.', { go: ['commit', 'left:2', 'end1', 'green'], add: [['pill', 559, 408, 76, 'Elena, 50', 'amber'], ['pill', 195, 218, 78, 'commit', 'mint']], mark: ['left:2', 'end1'], at: 'end1' }),
        M('So the payment of Elena stays, in green. You asked for it, and anybody can see it in the code.', 'Entonces el pago de Elena queda, en verde. Lo pediste vos, y se ve en el código.', { go: ['commit', 'end1', 'row1', 'green'], add: [['pill', 559, 408, 76, 'Elena, 50', 'mint']], mark: ['db', 'row1'], at: 'db' }),
        M('The test on the right asked for nothing. But `payApart` has `REQUIRES_NEW`: it suspends the transaction of the test, opens another one and confirms it when it returns.', 'El test de la derecha no pidió nada. Pero `payApart` tiene `REQUIRES_NEW`: suspende la transacción del test, abre otra y la confirma al volver.', { go: ['payApart', 'r2', 'tx3', 'purple'], add: [['pill', 635, 312, 78, 'commit', 'mint'], ['pill', 641, 408, 76, 'Diego, 50', 'mint']], mark: ['right:3', 'wait', 'tx3'], at: 'tx3' }),
        M('When the test ends, Spring does its rollback, as always. The payment of Diego was not in that transaction, so it stays too.', 'Cuando el test termina, Spring hace su rollback, como siempre. El pago de Diego no estaba en esa transacción, así que también queda.', { go: ['rollback', 'r2', 'end2', 'red'], add: [['pill', 635, 218, 78, 'rollback', 'fail']], mark: ['end2', 'tx2'], at: 'end2' }),
      ],
      B('The rollback of a test undoes what was written inside its transaction, and nothing else. What another transaction confirmed is out of its reach.', 'El rollback de un test deshace lo que se escribió adentro de su transacción, y nada más. Lo que confirmó otra transacción queda fuera de su alcance.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const commit = step === 2 && k.value('mark', 'commit') === 'commit';
    const apart = step === 2 && k.value('service', 'new') === 'new';
    // A state that the reader chooses is drawn as it ends; the first one, before its beats.
    const before = !('mark' in k.state || 'service' in k.state);
    const stay = Number(commit) + Number(apart);
    const claims = [
      t('A test with no transaction, run twice.', 'Un test sin transacción, corrido dos veces.'),
      t('With a transaction, the end of the test undoes it.', 'Con una transacción, el final del test lo deshace.'),
      before ? t('Two tests with a transaction. Which rows stay?', 'Dos tests con una transacción. ¿Qué filas quedan?') : [t('Everything was inside, and nothing stays.', 'Todo estaba adentro, y no queda nada.'), t('One of the two rows stays.', 'Una de las dos filas queda.'), t('You ask for it, or another transaction confirms it.', 'Lo pedís vos, o lo confirma otra transacción.')][stay],
    ];
    let s = k.heading(t('TRANSACTIONS IN A TEST', 'TRANSACCIONES EN UN TEST'), claims[step]) + k.moment('call');

    // Above: the code of the test and, in the first two scenes, the beans that take part.
    if (step < 2) {
      const twice = t('JUnit runs this method twice, as two tests in a row.', 'JUnit corre este método dos veces, como dos tests seguidos.');
      const lines = step === 0
        ? ['@RepeatedTest(2)', 'void withoutTransaction() {', '  payments.add("Ana", 50);', '}']
        : ['@RepeatedTest(2)', '@Transactional', 'void rolledBack() {', '  payments.add("Bruno", 50);', '}'];
      s += k.code('code', 35, 92, 290, 'TestTransactionsTest.java', lines, {
        info: t('The test, shortened: it also counts the payments before and after.', 'El test, abreviado: además cuenta los pagos antes y después.'),
        lines: step === 0 ? { 1: twice } : { 1: twice, 2: t('The same annotation as in a service. On a test, Spring reads it to put the test inside a transaction.', 'La misma anotación que en un servicio. En un test, Spring la lee para meter el test adentro de una transacción.') },
      });
      s += k.container('container', 365, 108, 360, 96);
      s += k.bean('tm', 379, 133, 164, 'transactionManager', '', {
        info: step === 0 ? t('It is in the context, but this test does not ask for a transaction.', 'Está en el contexto, pero este test no pide una transacción.') : t('The transaction manager of the club. The test uses it too: without this bean, the test fails before it starts.', 'El transaction manager del club. El test también lo usa: sin este bean, el test falla antes de empezar.'),
      });
      s += k.bean('repo', 553, 133, 158, 'paymentRepository', '', { info: t('It writes and counts payments. It knows nothing about transactions.', 'Escribe y cuenta pagos. No sabe nada de transacciones.') });
    } else {
      s += k.code('left', 35, 92, 250, 'TestTransactionsTest.java', ['@Transactional', '@Commit', 'void committed() {', '  payments.add("Elena", 50);', '}'], {
        off: commit ? [] : [2],
        info: t('A test that asks for its data to stay.', 'Un test que pide que sus datos queden.'),
        lines: { 2: t('It says how the transaction of the test ends. @Rollback(false) means the same.', 'Dice cómo termina la transacción del test. @Rollback(false) significa lo mismo.') },
      });
      s += k.code('right', 297, 92, 428, 'TestTransactionsTest.java', ['@Transactional', 'void ownTransaction() {', '  fees.payApart("Diego");', '}'], {
        info: t('A test that asks for nothing: it should leave no trace.', 'Un test que no pide nada: no debería dejar rastro.'),
        lines: { 3: apart ? t('payApart has REQUIRES_NEW: it opens its own transaction.', 'payApart tiene REQUIRES_NEW: abre su propia transacción.') : t('With REQUIRED, payApart joins the transaction of the test.', 'Con REQUIRED, payApart se suma a la transacción del test.') },
      });
    }

    // In the middle: the two tests, one after the other, each one in its band.
    // ---- A transaction is a band, drawn in the same way in every lesson about transactions. Time goes
    // from left to right: its name is where it opens, and how it ended is at its other end. What it
    // writes is yellow until somebody confirms it; then it is green, or crossed out.
    const piece = (id, label, info, body) => {
      k.details(id, info);
      return `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${label}" data-node="${id}">${body}</g>`;
    };
    const band = (id, x, y, w, h, name, info, never = false) => {
      const nw = 18 + name.length * 5.9;
      return piece(id, name, info, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${never ? 'none' : C.sky}" stroke="${never ? C.line : C.blue}" stroke-width="2.5" ${never ? 'stroke-dasharray="6 6"' : ''}/>`) +
        `<g data-box=""><rect x="${x + 12}" y="${y - 11}" width="${nw}" height="22" rx="11" fill="${never ? C.panel : C.blue}"/>${k.txt(x + 12 + nw / 2, y + 4, name, 11, never ? C.muted : C.white, 'middle', 'font-weight="700"')}</g>`;
    };
    // The end of a band whose right side is at x: '' while nobody knows it, 'commit' or 'rollback'.
    const end = (id, x, y, how, info) => piece(id, how || '?', info, how
      ? `<rect x="${x - 90}" y="${y - 14}" width="78" height="29" rx="14" fill="${how === 'commit' ? C.mint : C.fail}"/>${k.txt(x - 51, y + 5, how, 12, C.ink, 'middle')}`
      : `<rect x="${x - 89}" y="${y - 11}" width="76" height="23" rx="11.5" fill="${C.white}" stroke="${C.blue}" stroke-width="1.5" stroke-dasharray="4 4"/>${k.txt(x - 51, y + 5, '?', 12, C.ink, 'middle', 'font-weight="700"')}`);
    // The part of a band in which its transaction waits for another one.
    const hold = (id, x, y, w, h) => piece(id, t('suspended', 'suspendida'), t('This transaction is still open, on hold, until the other one ends.', 'Esta transacción sigue abierta, en espera, hasta que termine la otra.'), `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${C.white}" fill-opacity="0.6" stroke="${C.blue}" stroke-width="1.5" stroke-dasharray="5 5"/>${k.txt(x + w / 2, y + h / 2 + 4, t('suspended: it waits', 'suspendida: espera'), 12, C.blue, 'middle', 'font-weight="600"')}`);
    // Something written: '' is its empty place; 'open', not confirmed; 'kept', confirmed; 'gone', undone.
    const row = (id, x, y, w, label, state, info) => piece(id, label, info, state
      ? `<rect x="${x}" y="${y}" width="${w}" height="29" rx="14" fill="${state === 'kept' ? C.mint : C.amber}"/>${k.txt(x + w / 2, y + 19, label, 12, C.ink, 'middle')}${state === 'gone' ? `<rect x="${x + 6}" y="${y + 12}" width="${w - 12}" height="5" rx="2" fill="${C.ghost}" opacity="0.85"/><path d="M${x + 12} ${y + 14.5}H${x + w - 12}" stroke="${C.red}" stroke-width="2"/>` : ''}`
      : `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="27" rx="13" fill="none" stroke="${C.line}" stroke-width="1.5" stroke-dasharray="4 4"/>${k.txt(x + w / 2, y + 19, label, 12, C.muted, 'middle')}`);
    const ended = t('How the transaction of the test ends. A rollback undoes what was written inside it; a commit confirms it.', 'Cómo termina la transacción del test. Un rollback deshace lo que se escribió adentro; un commit lo confirma.');
    const lane = (n, x, w, h, name, sub, how) =>
      (step === 0
        ? k.zone(x, 232, w, h, '') + k.txt(x + 262, 256, t('no transaction', 'sin transacción'), 12, C.muted, 'middle')
        : band(`tx${n}`, x, 232, w, h, t('transaction of the test', 'transacción del test'), t('The transaction of this test. Spring opens it before the test and closes it after.', 'La transacción de este test. Spring la abre antes del test y la cierra después.')) + end(`end${n}`, x + w, 232, how, ended)) +
      k.caller(`r${n}`, x + 12, 250, step < 2 ? 190 : 158, name, sub, { h: 40, info: t('A test: it calls the beans of the context.', 'Un test: llama a los beans del contexto.') });
    if (step < 2) {
      const sub = step === 0 ? 'add("Ana", 50)' : 'add("Bruno", 50)';
      s += lane(1, 35, 323, 78, t('run 1', 'vuelta 1'), sub, '') + lane(2, 402, 323, 78, t('run 2', 'vuelta 2'), sub, '');
      s += k.line(362, 271, 397, 271, C.muted);
    } else {
      s += lane(1, 35, 250, 70, 'committed', 'add("Elena", 50)', before ? '' : commit ? 'commit' : 'rollback');
      s += lane(2, 297, 428, 70, 'ownTransaction', 'payApart("Diego")', before ? '' : 'rollback');
      if (apart) {
        s += hold('wait', 475, 255, 238, 30);
        s += band('tx3', 455, 326, 270, 42, t('transaction of payApart', 'transacción de payApart'), t('Another transaction, only for payApart. It ends before the transaction of the test does.', 'Otra transacción, solo para payApart. Termina antes que la del test.'));
        s += end('end3', 725, 326, before ? '' : 'commit', t('It is confirmed when payApart returns: the rollback of the test does not reach it.', 'Se confirma cuando payApart vuelve: el rollback del test no la alcanza.'));
        s += k.mono(590, 358, 'add("Diego", 50)', 11.5, C.blue, 'middle');
      }
    }

    // Below: the database, which outlives the tests, and its rows.
    s += k.cyl(455, 378, 84, 72, 'payment', t('the table', 'la tabla'), C.ink, 'db', t('The embedded database. It lives as long as the context, so it is the same one for both tests.', 'La base embebida. Vive tanto como el contexto, así que es la misma para los dos tests.'));
    s += k.zone(549, 378, 176, 72, t('ITS ROWS', 'SUS FILAS'));
    const [one, other] = step === 0 ? ['Ana, 50', 'Ana, 50'] : step === 1 ? ['Bruno, 50', 'Bruno, 50'] : ['Elena, 50', 'Diego, 50'];
    const left = (stays) => (before ? '' : stays ? 'kept' : 'gone');
    const about = t('A payment. Yellow is written and not confirmed yet; green, confirmed.', 'Un pago. Amarillo es escrito y sin confirmar; verde, confirmado.');
    s += row('row1', 559, 408, 76, one, left(commit), about) + row('row2', 641, 408, 76, other, left(apart), about);
    if (step === 2) {
      k.toggle('mark', 'Test on the left', 'Test de la izquierda', [['commit', '@Commit', '@Commit'], ['none', 'without @Commit', 'sin @Commit']], commit ? 'commit' : 'none');
      k.toggle('service', 'payApart', 'payApart', [['new', 'REQUIRES_NEW', 'REQUIRES_NEW'], ['join', 'REQUIRED', 'REQUIRED']], apart ? 'new' : 'join');
    }
    return s;
  },

  experiment: B('In the third scene, take `@Commit` away and put `REQUIRED` in `payApart`. Before you do each thing, say which row disappears.', 'En la tercera escena, sacá `@Commit` y poné `REQUIRED` en `payApart`. Antes de hacer cada cosa, decí qué fila desaparece.'),

  lab: [
    {
      title: B('A test with `@Transactional`', 'Un test con `@Transactional`'),
      text: B('`@RepeatedTest(2)` is `@Test` for a method that runs twice: for JUnit each run is one more test, with the same context and the same database. Each run of `rolledBack` counts the payments of Bruno, adds one and counts again. To the tables of the club, `more-members.sql` adds a member with a fee for each experiment, so that none of them counts the payments of another.', '`@RepeatedTest(2)` es `@Test` para un método que corre dos veces: para JUnit cada vuelta es un test más, con el mismo contexto y la misma base. Cada vuelta de `rolledBack` cuenta los pagos de Bruno, agrega uno y vuelve a contar. A las tablas del club, `more-members.sql` les agrega un socio con una cuota para cada experimento, así ninguno cuenta los pagos de otro.'),
      open: ['TestTransactionsTest.java', 'PaymentRepository.java', 'ClubConfig.java', 'more-members.sql'],
      predict: B('Does the test get to see its own payment? And does the second run see it?', '¿El test llega a ver su propio pago? ¿Y la segunda vuelta lo ve?'),
      scene: 1,
      run: 'rolledBack',
      see: [
        T('Each run sees its own payment, and not the other one.', 'Cada una ve su propio pago, y no el de la otra.', 'run 1: found 0, then 1', 'run 2: found 0, then 1'),
        I('Under the name of the method there are two results: `repetition 1 of 2` and `repetition 2 of 2`.', 'Debajo del nombre del método hay dos resultados: `repetition 1 of 2` y `repetition 2 of 2`.'),
      ],
      why: B('The count of the test goes through the same transaction as its `INSERT`, so it sees the row. When the method ended, Spring did the rollback, and the second run started over a table without it.', 'La cuenta del test va por la misma transacción que su `INSERT`, así que ve la fila. Cuando el método terminó, Spring hizo el rollback, y la segunda vuelta empezó sobre una tabla sin ella.'),
      limit: B('This is Spring reading the annotation on a test, with the transaction manager of the context. The rules of `rollbackFor` do not count here: the end of the transaction does not depend on the exception.', 'Esto es Spring leyendo la anotación en un test, con el transaction manager del contexto. Las reglas de `rollbackFor` acá no cuentan: el final de la transacción no depende de la excepción.'),
      change: {
        text: B('Delete `@Transactional` from `rolledBack` and run it again.', 'Borrá `@Transactional` de `rolledBack` y volvé a correr.'),
        result: B('The second run finds 1: each `INSERT` was confirmed by itself. Both runs end in `FAILED`, because they check with `TestTransaction.isActive()` that there is a transaction, and there is none.', 'La segunda vuelta encuentra 1: cada `INSERT` se confirmó solo. Las dos terminan en `FAILED`, porque comprueban con `TestTransaction.isActive()` que hay una transacción, y no hay ninguna.'),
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
      see: [T('It does not stay: the second run finds zero.', 'No queda: la segunda vuelta encuentra cero.', 'run 1: found 0, then 1', 'run 2: found 0, then 1')],
      why: B('With `REQUIRED`, `pay` found the transaction of the test already open and joined it. Whoever opened it decides how it ends, and that was the test.', 'Con `REQUIRED`, `pay` encontró abierta la transacción del test y se sumó. Cómo termina lo decide quien la abrió, y ese fue el test.'),
      limit: B('So this test does not see the commit of `pay`. If the `@Transactional` of the service were missing, the result here would be the same.', 'Entonces este test no ve el commit de `pay`. Si al servicio le faltara su `@Transactional`, el resultado acá sería el mismo.'),
    },
    {
      title: B('A service that opens another one', 'Un servicio que abre otra'),
      text: B('`payApart` does the same as `pay`, with `REQUIRES_NEW`. The test still has its `@Transactional`, and still ends with a rollback.', '`payApart` hace lo mismo que `pay`, con `REQUIRES_NEW`. El test sigue teniendo su `@Transactional`, y sigue terminando con un rollback.'),
      open: ['FeeService.java', 'TestTransactionsTest.java'],
      predict: B('What will the second run find: zero or one?', '¿Qué va a encontrar la segunda vuelta: cero o uno?'),
      scene: 2,
      run: 'ownTransaction',
      see: [T('One. The payment of Diego stayed in the database.', 'Uno. El pago de Diego quedó en la base.', 'run 1: found 0, then 1', 'run 2: found 1, then 2')],
      why: B('`payApart` suspended the transaction of the test, wrote in its own and confirmed it on returning. When the rollback of the test arrived, that payment was already outside.', '`payApart` suspendió la transacción del test, escribió en la suya y la confirmó al volver. Cuando llegó el rollback del test, ese pago ya estaba afuera.'),
      limit: B('The test does not warn you: it is transactional and it passes. What it leaves is only noticed by the next one.', 'El test no te avisa: es transaccional y pasa. Lo que deja solo lo nota el que sigue.'),
      change: {
        text: B('In `FeeService`, leave `payApart` with `@Transactional` alone, without its propagation. Run it again.', 'En `FeeService`, dejá `payApart` con `@Transactional` solo, sin su propagación. Volvé a correr.'),
        result: B('The second run finds 0: the payment went back to being inside the transaction of the test. It ends with `FAILED`, because the assertion expected to find 1.', 'La segunda vuelta encuentra 0: el pago volvió a quedar adentro de la transacción del test. Termina con `FAILED`, porque la aserción esperaba encontrar 1.'),
        covered: 'serviceJoins',
      },
    },
    {
      title: B('Ask for the commit', 'Pedir el commit'),
      text: B('Sometimes you want the data to stay, for example to look at it afterwards. `committed` is transactional and has `@Commit`.', 'A veces querés que los datos queden, por ejemplo para mirarlos después. `committed` es transaccional y tiene `@Commit`.'),
      open: ['TestTransactionsTest.java'],
      predict: B('There is a transaction, as in `rolledBack`. How many payments will the second run find?', 'Hay una transacción, como en `rolledBack`. ¿Cuántos pagos va a encontrar la segunda vuelta?'),
      scene: 2,
      run: 'committed',
      see: [T('One: the payment of Elena stays.', 'Uno: el pago de Elena queda.', 'run 1: found 0, then 1', 'run 2: found 1, then 2')],
      why: B('`@Commit` does not open anything: it only changes how the transaction ends. Spring confirmed it at the end of each run.', '`@Commit` no abre nada: solo cambia cómo termina la transacción. Spring la confirmó al final de cada vuelta.'),
      limit: B('The output is the same as in `ownTransaction`, for another reason. From now on somebody has to clean up what this test leaves.', 'La salida es la misma que en `ownTransaction`, y la razón es otra. De acá en más alguien tiene que limpiar lo que deja este test.'),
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
      see: [T('There is none. The payment of Franco stays, and nothing warns you.', 'No lo hay. El pago de Franco queda, y nada te avisa.', 'run 1: found 0, then 1', 'run 2: found 1, then 2')],
      why: B('`@Rollback` says how the transaction of the test ends, but `@Transactional` is what opens it. Without a transaction there is nothing to undo.', '`@Rollback` dice cómo termina la transacción del test, pero la que la abre es `@Transactional`. Sin una transacción no hay nada que deshacer.'),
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
      short: B('The transaction that Spring opens before a test with `@Transactional` and closes after it, with a rollback if nobody asks for something else.', 'La que Spring abre antes de un test con `@Transactional` y cierra después, con un rollback si nadie pide otra cosa.'),
      more: B('The documentation calls it test-managed transaction. On the class, the annotation is valid for each of its tests. The `@BeforeEach` and `@AfterEach` methods run inside it; `@BeforeAll` and `@AfterAll`, outside.', 'La documentación la llama test-managed transaction. En la clase, la anotación vale para cada uno de sus tests. Los métodos `@BeforeEach` y `@AfterEach` corren adentro; los `@BeforeAll` y `@AfterAll`, afuera.'),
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
        B('No test empties anything. In `withoutTransaction` the second run started, and the payment of the first one was still there.', 'Ningún test vacía nada. En `withoutTransaction` empezó la segunda vuelta, y el pago de la primera seguía ahí.'),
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
        B('It undoes what was written in its transaction, not what was called. In `ownTransaction` the second run found the payment.', 'Deshace lo que se escribió en su transacción, no lo que se llamó. En `ownTransaction` la segunda vuelta encontró el pago.'),
        B('It can: the transaction of the test waits, suspended. In `ownTransaction` nothing failed.', 'Puede: la del test espera, suspendida. En `ownTransaction` no falló nada.'),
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
        B('Its value is already `true` when you do not write it. `@Rollback(false)` is what confirms.', 'Su valor ya es `true` cuando no lo escribís. El que confirma es `@Rollback(false)`.'),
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

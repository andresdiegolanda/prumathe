/* 30 Rollback: when an exception leaves a transactional method, the proxy decides between commit and
   rollback by the type of the exception. Unchecked undoes, checked does not, and a rule can change it. */
SPRING_LESSON('rollback', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Your method failed. Whether its writes stay in the database depends on the type of the exception.', 'Tu método falló. Que sus escrituras queden en la base depende del tipo de la excepción.'),

  scenes: [
    F(
      B('An unchecked exception undoes', 'Una excepción sin chequear deshace'),
      [
        M('A test calls `pay` for Carla. The proxy opens a transaction, the blue band, and your method writes twice: the fee is paid, and there is a payment. In yellow: nothing is confirmed yet.', 'Un test llama a `pay` por Carla. El proxy abre una transacción, la franja azul, y tu método escribe dos veces: la cuota está paga, y hay un pago. En amarillo: todavía no hay nada confirmado.', { go: ['pay', 'test', 'service', 'purple'], add: [['pill', 361, 394, 110, 'fee: paid', 'amber'], ['pill', 485, 394, 110, 'payments: 1', 'amber']], mark: ['code:4', 'band'], at: 'fee' }),
        M('Then the bank does not answer. `GatewayDownException` leaves your method, and the first one to receive it is the proxy.', 'Después el banco no contesta. `GatewayDownException` sale de tu método, y el primero que la recibe es el proxy.', { go: ['GatewayDownException', 'service', 'rules', 'red'], mark: ['code:5'], add: [['chip', 500, 217, 'GatewayDownException', 'fail']], at: 'rules' }),
        M('It extends `RuntimeException`: it is an unchecked exception. For those, the proxy asks for a rollback, and both writes are undone.', 'Extiende `RuntimeException`: es una excepción sin chequear. Para esas, el proxy pide un rollback, y las dos escrituras se deshacen.', { go: ['rollback', 'rules:2', 'end', 'red'], mark: ['rules:2', 'end'], add: [['text', 683, 302.5, 'rollback', 12, 'red', 'end'], ['pill', 635, 362, 78, 'rollback', 'fail'], ['gone', 367, 406, 98, 5], ['gone', 491, 406, 98, 5], ['text', 416, 438, B('back to pending', 'vuelve a pending'), 11.5, 'red'], ['text', 540, 438, B('back to 0', 'vuelve a 0'), 11.5, 'red']], at: 'rules' }),
        M('The proxy does not keep the exception: it lets it go on, and the test receives it.', 'El proxy no se queda con la excepción: la deja seguir, y el test la recibe.', { go: ['GatewayDownException', 'rules', 'test', 'red'], mark: ['test'], at: 'test' }),
      ],
      B('A rollback undoes what was written in that transaction, and nothing else. If the bank had already charged, it would not give the money back.', 'Un rollback deshace lo que se escribió en esa transacción, y nada más. Si el banco ya hubiera cobrado, no devolvería la plata.'),
    ),
    F(
      B('A checked one does not', 'Una chequeada, no'),
      [
        M('Now Bruno pays, with the same method. Again there are two writes, and they are not confirmed yet.', 'Ahora paga Bruno, con el mismo método. Otra vez hay dos escrituras, todavía sin confirmar.', { go: ['pay', 'test', 'service', 'purple'], add: [['pill', 361, 394, 110, 'fee: paid', 'amber'], ['pill', 485, 394, 110, 'payments: 1', 'amber']], mark: ['band'], at: 'fee' }),
        M('The bank rejects the card. `PaymentRejectedException` extends `Exception`: it is checked, and the method has to declare it with `throws`.', 'El banco rechaza la tarjeta. `PaymentRejectedException` extiende `Exception`: es chequeada, y el método la tiene que declarar con `throws`.', { go: ['PaymentRejectedException', 'service', 'rules', 'red'], mark: ['code:3', 'code:5'], add: [['chip', 500, 217, 'PaymentRejectedException', 'fail']], at: 'service' }),
        M('It is neither a `RuntimeException` nor an `Error`. The proxy takes it as one more result of the method, and confirms: commit.', 'No es ni una `RuntimeException` ni un `Error`. El proxy la toma como un resultado más del método, y confirma: commit.', { go: ['commit', 'rules:3', 'end', 'green'], mark: ['rules:3', 'end'], add: [['text', 683, 319.5, 'commit', 12, 'green', 'end'], ['pill', 635, 362, 78, 'commit', 'mint'], ['pill', 361, 394, 110, 'fee: paid', 'mint'], ['pill', 485, 394, 110, 'payments: 1', 'mint'], ['text', 416, 438, B('confirmed', 'confirmado'), 11.5, 'green'], ['text', 540, 438, B('confirmed', 'confirmado'), 11.5, 'green']], at: 'rules' }),
        M('The test receives the exception, as before. But the fee stays as paid, and the bank charged nothing.', 'El test recibe la excepción, igual que antes. Pero la cuota queda como paga, y el banco no cobró nada.', { go: ['PaymentRejectedException', 'rules', 'test', 'red'], mark: ['fee', 'payment'], at: 'test' }),
      ],
      B('That the caller receives an exception does not mean that the data was undone. The type decides, not how serious the failure is.', 'Que quien llama reciba una excepción no quiere decir que los datos se hayan deshecho. Decide el tipo, no lo grave que sea la falla.'),
    ),
    F(
      B('You can change the rule', 'La regla se puede cambiar'),
      [
        M('The rule goes in the annotation. `rollbackFor` names the exceptions that also undo; `noRollbackFor`, the ones that do not.', 'La regla va en la anotación. `rollbackFor` nombra las excepciones que también deshacen; `noRollbackFor`, las que no.', { mark: ['code:1', 'code:2'], at: 'code' }),
        M('The bank rejects Bruno again, with the two writes not confirmed. The same exception reaches the proxy, and now the proxy looks at your rules first.', 'El banco vuelve a rechazar a Bruno, con las dos escrituras sin confirmar. La misma excepción llega al proxy, y ahora el proxy mira primero tus reglas.', { go: ['PaymentRejectedException', 'service', 'rules:1', 'red'], add: [['chip', 500, 217, 'PaymentRejectedException', 'fail'], ['pill', 361, 394, 110, 'fee: paid', 'amber'], ['pill', 485, 394, 110, 'payments: 1', 'amber'], ['text', 388, 285.5, B('a rule of yours names it', 'una regla tuya la nombra'), 12, 'ink', 'start']], mark: ['rules:1'], at: 'rules' }),
        M('One of them names it, so there is a rollback: the fee is pending again, and there is no payment.', 'Una la nombra, así que hay rollback: la cuota vuelve a estar pendiente, y no hay ningún pago.', { go: ['rollback', 'rules:1', 'end', 'red'], add: [['text', 683, 285.5, 'rollback', 12, 'red', 'end'], ['pill', 635, 362, 78, 'rollback', 'fail'], ['gone', 367, 406, 98, 5], ['gone', 491, 406, 98, 5], ['text', 416, 438, B('back to pending', 'vuelve a pending'), 11.5, 'red'], ['text', 540, 438, B('back to 0', 'vuelve a 0'), 11.5, 'red']], mark: ['rules:1', 'end'], at: 'fee' }),
      ],
      B('The proxy only decides about the exceptions that reach it. If your method catches the exception and ends normally, there is a commit, whatever the rule says.', 'El proxy solo decide sobre las excepciones que le llegan. Si tu método atrapa la excepción y termina normalmente, hay commit, diga lo que diga la regla.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const rule = step === 2 ? k.value('rule', 'rollbackFor') : 'none';
    const which = step === 2 ? k.value('which', 'rejected') : step === 0 ? 'down' : 'rejected';
    // A state that the reader chooses is drawn as it ends; the first one, before its beats.
    const before = !('rule' in k.state || 'which' in k.state);
    const [exception, member] = { rejected: ['PaymentRejectedException', 'Bruno'], expired: ['ExpiredCardException', 'Diego'], down: ['GatewayDownException', 'Carla'] }[which];
    const caught = rule === 'catch', unchecked = which === 'down';

    // Which line of the proxy decides, and what it decides.
    const named = (rule === 'rollbackFor' && !unchecked) || (rule === 'noRollbackFor' && unchecked) || (rule === 'both' && !unchecked);
    const line = caught || named ? 1 : unchecked ? 2 : 3;
    const undone = !caught && (named ? rule === 'rollbackFor' || (rule === 'both' && which === 'rejected') : unchecked);

    const claims = [
      t('An exception leaves the method. What does the proxy do?', 'Una excepción sale del método. ¿Qué hace el proxy?'),
      t('With a checked exception there is a commit.', 'Con una excepción chequeada hay commit.'),
      before ? t('The annotation can have a rule of yours.', 'La anotación puede llevar una regla tuya.') : caught ? t('The proxy receives nothing: commit.', 'Al proxy no le llega nada: commit.') : undone ? t('This exception undoes the writes.', 'Esta excepción deshace las escrituras.') : t('This exception does not undo the writes.', 'Esta excepción no deshace las escrituras.'),
    ];
    let s = k.heading('ROLLBACK', claims[step]) + k.moment('call');

    const [method, lines] = step < 2
      ? ['pay', ['@Transactional', 'void pay(String member)', '    throws PaymentRejectedException {', '  ledger.record(member);', '  gateway.charge(member);', '}']]
      : {
          none: ['pay', ['@Transactional', 'void pay(String member)']],
          rollbackFor: ['payOrUndo', ['@Transactional(rollbackFor =', '    PaymentRejectedException.class)', 'void payOrUndo(String member)']],
          noRollbackFor: ['payAndCheckLater', ['@Transactional(noRollbackFor =', '    GatewayDownException.class)', 'void payAndCheckLater(String member)']],
          both: ['payWithTwoRules', ['@Transactional(rollbackFor =', '    PaymentRejectedException.class,', '  noRollbackFor =', '    ExpiredCardException.class)', 'void payWithTwoRules(String member)']],
          catch: ['payQuietly', ['@Transactional', 'void payQuietly(String member) {', '  try { recordAndCharge(member); }', '  catch (...) { println(...); }', '}']],
        }[rule];
    s += k.code('code', 35, 96, 292, 'FeeService.java', lines, {
      info: t('Your method, shortened. It writes twice, and then charges at the bank, which can fail.', 'Tu método, abreviado. Escribe dos veces, y después cobra en el banco, que puede fallar.'),
    });
    s += k.caller('test', 35, 250, 215, t('a test', 'un test'), `${method}("${member}")`, {
      info: caught ? t('Who calls. It receives no exception.', 'Quien llama. No recibe ninguna excepción.') : t('Who calls. In the end it receives the exception, whether there was a rollback or not.', 'Quien llama. Al final recibe la excepción, haya habido rollback o no.'),
    });

    s += k.container('container', 345, 108, 380, 246);
    s += k.ring('ring', 361, 138, 348, 206, 'CGLIB proxy', { info: t('The proxy that @Transactional puts in front of your service. It opens the transaction and closes it.', 'El proxy que @Transactional pone delante de tu servicio. Abre la transacción y la cierra.') });
    s += k.bean('service', 377, 164, 316, 'feeService', 'FeeService', { h: 48, info: t('Your object. The exception is born here, and it does not know what the proxy will do with it.', 'Tu objeto. La excepción nace acá, y él no sabe qué va a hacer el proxy con ella.') });
    // What can leave the method and, at its right, what the proxy does: only what the scenes already told.
    // In the third scene, the line of your rules is empty until its beat, or until the reader touches a control.
    const first = step < 2 ? t('no exception', 'ninguna excepción')
      : before ? ''
      : caught ? t('nothing reaches the proxy', 'al proxy no le llega nada')
        : !named ? t('no rule of yours names it', 'ninguna regla tuya la nombra')
          : rule === 'both' && which === 'expired' ? t('two rules: the closest one', 'dos reglas: la más cercana') : t('a rule of yours names it', 'una regla tuya la nombra');
    s += k.code('rules', 377, 246, 316, t('what the proxy decides', 'lo que decide el proxy'), [first, t('RuntimeException or Error', 'RuntimeException o Error'), t('a checked exception', 'una excepción chequeada')], {
      color: C.blue,
      mark: step === 2 && !before ? [line] : [],
      info: before ? t('What the proxy does when your method ends, by what leaves it.', 'Lo que hace el proxy cuando tu método termina, según lo que sale de él.') : t('What the proxy does when your method ends, by what leaves it. A rule of yours goes first.', 'Lo que hace el proxy cuando tu método termina, según lo que sale de él. Primero va una regla tuya.'),
      lines: rule === 'both' ? { 1: t('The closest rule is the one that names its class, or its nearest superclass.', 'La regla más cercana es la que nombra su clase, o la superclase más próxima.') } : {},
    });
    const does = [
      step < 2 || caught ? 'commit' : before || !named ? '' : undone ? 'rollback' : 'commit',
      step > 0 ? 'rollback' : '',
      step > 1 ? 'commit' : '',
    ];
    does.forEach((d, i) => { if (d) s += k.txt(683, 285.5 + i * 17, d, 12, d === 'commit' ? C.green : C.red, 'end'); });
    s += k.call(254, 266, 373, 266);
    if (!caught) s += k.call(373, 286, 254, 286, { back: true, color: C.red });
    s += k.call(420, 244, 420, 216);
    s += k.line(480, 214, 480, 242, caught ? C.green : C.red, true);
    if (step === 2 && !before) s += k.chip(500, 217, caught ? t('caught inside', 'atrapada adentro') : exception, caught ? C.mint : C.fail);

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
    const state = before ? '' : undone ? 'gone' : 'kept';
    const colors = t('Yellow is written and not confirmed yet; green, confirmed.', 'Amarillo es escrito y sin confirmar; verde, confirmado.');
    s += band('band', 345, 376, 380, 72, t(`transaction of ${method}`, `transacción de ${method}`), t('The transaction that the proxy opens before your method, with what your method writes in the two tables.', 'La transacción que el proxy abre antes de tu método, con lo que tu método escribe en las dos tablas.'));
    s += row('fee', 361, 394, 110, 'fee: paid', state, `${t('The fee, in its table.', 'La cuota, en su tabla.')} ${colors}`);
    s += row('payment', 485, 394, 110, 'payments: 1', state, `${t('How many payments that fee has, in the other table.', 'Cuántos pagos tiene esa cuota, en la otra tabla.')} ${colors}`);
    s += end('end', 725, 376, before ? '' : undone ? 'rollback' : 'commit', t('How the transaction ends: what the proxy decided.', 'Cómo termina la transacción: lo que decidió el proxy.'));
    if (!before) {
      const color = undone ? C.red : C.green;
      s += k.txt(416, 438, undone ? t('back to pending', 'vuelve a pending') : t('confirmed', 'confirmado'), 11.5, color, 'middle');
      s += k.txt(540, 438, undone ? t('back to 0', 'vuelve a 0') : t('confirmed', 'confirmado'), 11.5, color, 'middle');
    }
    if (step === 2) {
      k.toggle('rule', 'The method', 'El método', [['none', 'no rule', 'sin regla'], ['rollbackFor', 'rollbackFor', 'rollbackFor'], ['noRollbackFor', 'noRollbackFor', 'noRollbackFor'], ['both', 'both', 'las dos'], ['catch', 'catches it', 'la atrapa']], rule);
      k.toggle('which', 'What fails', 'Qué falla', [['rejected', 'card rejected', 'tarjeta rechazada'], ['expired', 'expired card', 'tarjeta vencida'], ['down', 'the bank does not answer', 'el banco no contesta']], which);
    }
    return s;
  },

  experiment: B('In the third scene, change the method and what fails. Before each change, say which line of the proxy will decide. With which methods does the fee stay as paid when the card is rejected?', 'En la tercera escena, cambiá el método y lo que falla. Antes de cada cambio, decí qué línea del proxy va a decidir. ¿Con qué métodos queda paga la cuota cuando rechazan la tarjeta?'),

  lab: [
    {
      title: B('The bank does not answer', 'El banco no contesta'),
      text: B('In `FeeService`, every method calls `recordAndCharge`: it writes in the two tables and then charges at a pretend bank. The writes go first on purpose, so that there is something to undo. To the tables of the club, `more-fees.sql` adds what this lab needs: a new member, Diego, and a fee for him and another for Carla. With Carla, the bank throws `GatewayDownException`. In your IDE, put a breakpoint on that line of `PaymentGateway` and run it with Debug.', 'En `FeeService`, todos los métodos llaman a `recordAndCharge`: escribe en las dos tablas y después cobra en un banco de mentira. Las escrituras van primero a propósito, para que haya algo que deshacer. A las tablas del club, `more-fees.sql` les agrega lo que este laboratorio necesita: un socio nuevo, Diego, y una cuota para él y otra para Carla. Con Carla, el banco lanza `GatewayDownException`. En tu IDE, poné un breakpoint en esa línea de `PaymentGateway` y correlo con Debug.'),
      open: ['FeeService.java', 'PaymentGateway.java', 'GatewayDownException.java', 'more-fees.sql'],
      predict: B('Before the charge, the fee is already paid in its table. What will the table say in the end?', 'Antes de cobrar, la cuota ya está paga en su tabla. ¿Qué va a decir la tabla al final?'),
      scene: 0,
      run: 'uncheckedUndoes',
      see: [
        T('The writes were there, and in the end they are not.', 'Las escrituras estaban, y al final no están.', 'before the charge: fee paid, payments: 1', 'the test receives: GatewayDownException', 'in the end: fee pending, payments: 0'),
        I('In the stack of calls, below `charge`, `recordAndCharge` and `pay`, there is `TransactionInterceptor`: the part of the proxy that will receive the exception.', 'En la pila de llamadas, debajo de `charge`, `recordAndCharge` y `pay`, está `TransactionInterceptor`: la parte del proxy que va a recibir la excepción.'),
      ],
      why: B('`GatewayDownException` extends `RuntimeException`. With `@Transactional` and nothing more, the proxy asks for a rollback when a `RuntimeException` or an `Error` leaves the method. Then it lets the exception go on.', '`GatewayDownException` extiende `RuntimeException`. Con `@Transactional` y nada más, el proxy pide un rollback cuando sale del método una `RuntimeException` o un `Error`. Después deja seguir la excepción.'),
      limit: B('This proves it for one exception, and it is an unchecked one. The next step is the same method with an exception of the other kind.', 'Esto lo prueba para una excepción, y es una sin chequear. El paso que sigue es el mismo método con una excepción de la otra clase.'),
    },
    {
      title: B('The bank rejects the card', 'El banco rechaza la tarjeta'),
      text: B('The same method, `pay`, now for Bruno. The bank throws `PaymentRejectedException`. Look at what it extends, and at the `throws` of `pay`.', 'El mismo método, `pay`, ahora por Bruno. El banco lanza `PaymentRejectedException`. Mirá qué extiende, y el `throws` de `pay`.'),
      open: ['PaymentRejectedException.java', 'FeeService.java'],
      predict: B('The bank charged nothing. Will Bruno owe the fee, or will it be paid?', 'El banco no cobró nada. ¿Bruno va a deber la cuota, o va a quedar paga?'),
      scene: 1,
      run: 'checkedKeeps',
      see: [T('It is paid, with its payment, even though the test receives an exception.', 'Queda paga, con su pago, aunque el test recibe una excepción.', 'before the charge: fee paid, payments: 1', 'the test receives: PaymentRejectedException', 'in the end: fee paid, payments: 1')],
      why: B('`PaymentRejectedException` is checked. By default the proxy does not undo for those: it makes the commit, and the exception goes on. Nothing in the terminal says that the data is wrong.', '`PaymentRejectedException` es chequeada. Por defecto el proxy no deshace por esas: hace el commit, y la excepción sigue. Nada en la terminal dice que los datos están mal.'),
      limit: B('The commit is not always an error: a method can throw a checked exception and want to keep what it wrote. Here it is: the club thinks that it collected the fee.', 'El commit no siempre es un error: un método puede lanzar una excepción chequeada y querer conservar lo que escribió. Acá lo es, porque el club cree que cobró.'),
    },
    {
      title: B('Undo for a checked exception too', 'Deshacer también por una chequeada'),
      text: B('`payOrUndo` has the same body as `pay`, and one rule in its annotation: `rollbackFor`. Bruno tries again.', '`payOrUndo` tiene el mismo cuerpo que `pay`, y una regla en su anotación: `rollbackFor`. Bruno prueba de nuevo.'),
      open: ['FeeService.java'],
      predict: B('Which lines change with respect to the previous step: what the test receives, what the tables say, or both?', '¿Qué líneas cambian respecto del paso anterior: lo que recibe el test, lo que dicen las tablas, o las dos?'),
      scene: 2,
      run: 'rollbackForChecked',
      see: [T('Only the last one: the exception is the same, and the writes are gone.', 'Solo la última: la excepción es la misma, y las escrituras no están.', 'before the charge: fee paid, payments: 1', 'the test receives: PaymentRejectedException', 'in the end: fee pending, payments: 0')],
      why: B('The proxy looks for a rule that names the exception before using the default. `rollbackFor` says that this one undoes.', 'El proxy busca una regla que nombre la excepción antes de usar la que viene por defecto. `rollbackFor` dice que esta deshace.'),
      limit: B('The rule belongs to this method. `pay`, in the same class, still makes the commit. Written on the class, the rule holds for the methods without an annotation of their own.', 'La regla es de este método. `pay`, en la misma clase, sigue haciendo el commit. Escrita en la clase, vale para los métodos que no tienen su propia anotación.'),
      change: {
        text: B('In `FeeService`, leave `payOrUndo` with `@Transactional` alone, without its rule, and run it again.', 'En `FeeService`, dejá `payOrUndo` con `@Transactional` solo, sin su regla, y volvé a correr.'),
        result: B('The last line says `fee paid, payments: 1`, as in the step before. It ends with `FAILED`, because the assertion expects the writes to be undone.', 'La última línea dice `fee paid, payments: 1`, como en el paso anterior. Termina con `FAILED`, porque la aserción espera que las escrituras se deshagan.'),
        covered: 'checkedKeeps',
      },
    },
    {
      title: B('Do not undo for an unchecked exception', 'No deshacer por una sin chequear'),
      text: B('When the bank does not answer, the club prefers to keep the payment written and ask tomorrow. `payAndCheckLater` says so with `noRollbackFor`. Carla pays. The drawing is the third scene, before anything fails: after running it, choose `noRollbackFor` and the bank that does not answer.', 'Cuando el banco no contesta, el club prefiere dejar el pago escrito y preguntar mañana. `payAndCheckLater` lo dice con `noRollbackFor`. Paga Carla. El dibujo es la tercera escena, antes de que falle nada: después de correrlo, elegí `noRollbackFor` y el banco que no contesta.'),
      beside: { scene: 2, beat: 0 },
      open: ['FeeService.java'],
      predict: B('`GatewayDownException` is still a `RuntimeException`. Which wins, the default or your rule?', '`GatewayDownException` sigue siendo una `RuntimeException`. ¿Qué gana, lo que viene por defecto o tu regla?'),
      scene: 2,
      run: 'noRollbackForUnchecked',
      see: [T('Your rule: the two writes stay.', 'Tu regla: las dos escrituras quedan.', 'before the charge: fee paid, payments: 1', 'the test receives: GatewayDownException', 'in the end: fee paid, payments: 1')],
      why: B('The rules are looked at first, and one names this exception. The default is only for the exceptions that no rule names.', 'Las reglas se miran primero, y una nombra esta excepción. Lo que viene por defecto es solo para las que no nombra ninguna.'),
      limit: B('It is a rule for one exception. Another `RuntimeException`, for example one from `JdbcTemplate`, would still undo in this method.', 'Es una regla para una excepción. Otra `RuntimeException`, por ejemplo una de `JdbcTemplate`, seguiría deshaciendo en este método.'),
    },
    {
      title: B('Subclasses, and two rules at once', 'Subclases, y dos reglas a la vez'),
      text: B('The card of Diego expired: `ExpiredCardException` extends `PaymentRejectedException`. The experiment calls `payOrUndo`, with one rule, and then `payWithTwoRules`, which has both kinds. The drawing is the third scene, before anything fails: after running it, choose the expired card, and compare `rollbackFor` with both rules.', 'A Diego se le venció la tarjeta: `ExpiredCardException` extiende `PaymentRejectedException`. El experimento llama a `payOrUndo`, con una regla, y después a `payWithTwoRules`, que tiene de las dos clases. El dibujo es la tercera escena, antes de que falle nada: después de correrlo, elegí la tarjeta vencida, y compará `rollbackFor` con las dos reglas.'),
      beside: { scene: 2, beat: 0 },
      open: ['ExpiredCardException.java', 'FeeService.java'],
      predict: B('The rule of `payOrUndo` names `PaymentRejectedException`. Does it reach this one? And with two rules that reach it, which one decides?', 'La regla de `payOrUndo` nombra a `PaymentRejectedException`. ¿Alcanza a esta? Y con dos reglas que la alcanzan, ¿cuál decide?'),
      scene: 2,
      run: 'closestRule',
      see: [T('With one rule it is undone; with two, it stays.', 'Con una regla se deshace; con dos, queda.', 'before the charge: fee paid, payments: 1', 'one rule: fee pending, payments: 0', 'before the charge: fee paid, payments: 1', 'two rules: fee paid, payments: 1')],
      why: B('A rule also reaches the subclasses of the class that it names. If several reach the exception, the closest one decides: here `noRollbackFor`, which names its own class, and not its superclass.', 'Una regla alcanza también a las subclases de la clase que nombra. Si varias alcanzan la excepción, decide la más cercana: acá `noRollbackFor`, que nombra su propia clase, y no su superclase.'),
      limit: B('In this version the rule looks for the name of the class as a text inside the name of the exception. So `rollbackFor = PaymentRejectedException.class` would also reach a `PaymentRejectedExceptionV2` of the same package that does not extend it.', 'En esta versión la regla busca el nombre de la clase como un texto adentro del nombre de la excepción. Por eso `rollbackFor = PaymentRejectedException.class` alcanzaría también a una `PaymentRejectedExceptionV2` del mismo paquete que no la extienda.'),
    },
    {
      title: B('Catch it inside', 'Atraparla adentro'),
      text: B('`payQuietly` puts everything in a `try`, and its `catch` only prints. Carla pays, and the bank does not answer: an unchecked exception, as in the first step. The drawing is the third scene, before anything fails: after running it, choose the bank that does not answer and the method that catches the exception.', '`payQuietly` pone todo en un `try`, y su `catch` solo imprime. Paga Carla, y el banco no contesta: una excepción sin chequear, como en el primer paso. El dibujo es la tercera escena, antes de que falle nada: después de correrlo, elegí el banco que no contesta y el método que atrapa la excepción.'),
      beside: { scene: 2, beat: 0 },
      open: ['FeeService.java', 'RollbackTest.java'],
      predict: B('In the first step this exception undid everything. And now?', 'En el primer paso esta excepción deshizo todo. ¿Y ahora?'),
      scene: 2,
      run: 'caughtInside',
      see: [T('The writes stay, and the test receives no exception.', 'Las escrituras quedan, y el test no recibe ninguna excepción.', 'before the charge: fee paid, payments: 1', 'caught inside: GatewayDownException', 'in the end: fee paid, payments: 1')],
      why: B('The exception never got to the proxy. From there, the method ended normally, and a method that ends normally has a commit.', 'La excepción nunca llegó al proxy. Visto desde ahí, el método terminó normalmente, y un método que termina normalmente tiene commit.'),
      limit: B('The bank of this lab has no `@Transactional`. If it had one and joined your transaction, its own proxy would see the exception before your `catch`, and would mark the transaction: nothing would be saved, and the test would receive `UnexpectedRollbackException`.', 'El banco de este laboratorio no tiene `@Transactional`. Si lo tuviera y se sumara a tu transacción, su propio proxy vería la excepción antes que tu `catch`, y marcaría la transacción: no se guardaría nada, y el test recibiría `UnexpectedRollbackException`.'),
      change: {
        text: B('At the end of the `catch` of `payQuietly`, add `TransactionAspectSupport.currentTransactionStatus().setRollbackOnly();` and let the IDE import the class, from `org.springframework.transaction.interceptor`. Run it again.', 'Al final del `catch` de `payQuietly`, agregá `TransactionAspectSupport.currentTransactionStatus().setRollbackOnly();` y dejá que el IDE importe la clase, de `org.springframework.transaction.interceptor`. Volvé a correr.'),
        result: B('The last line says `fee pending, payments: 0`, and it ends with `FAILED`, because the assertion expects the writes to stay. You asked for the rollback by hand. The documentation prefers the rules: this line ties your class to Spring.', 'La última línea dice `fee pending, payments: 0`, y termina con `FAILED`, porque la aserción espera que las escrituras queden. Pediste el rollback a mano. La documentación prefiere las reglas: esta línea ata tu clase a Spring.'),
        covered: 'markedByHand',
      },
    },
  ],

  takeaway: B(
    'When an exception leaves a `@Transactional` method, the proxy decides by its type: a `RuntimeException` or an `Error` brings a rollback; a checked exception, a commit. `rollbackFor` and `noRollbackFor` change that for the exceptions that you name. If your method catches the exception, the proxy sees nothing, and there is a commit.',
    'Cuando una excepción sale de un método `@Transactional`, el proxy decide por su tipo: una `RuntimeException` o un `Error` traen un rollback; una excepción chequeada, un commit. `rollbackFor` y `noRollbackFor` cambian eso para las que nombres. Si tu método atrapa la excepción, el proxy no ve nada, y hay commit.',
  ),

  source: ['Spring Framework 5.3 · Rolling back a declarative transaction', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/data-access.html#transaction-declarative-rolling-back'],

  changed: {
    since: '6.0',
    text: B('Since Spring Framework 6.0, `rollbackFor` compares types, not names: it reaches the class that you name and its subclasses, and nothing else. Since 6.2, `@EnableTransactionManagement(rollbackOn = ALL_EXCEPTIONS)` makes the checked exceptions undo too, in the whole application; if you do not write it, the default does not change.', 'Desde Spring Framework 6.0, `rollbackFor` compara tipos, no nombres: alcanza a la clase que nombrás y a sus subclases, y a nada más. Desde la 6.2, `@EnableTransactionManagement(rollbackOn = ALL_EXCEPTIONS)` hace que las excepciones chequeadas también deshagan, en toda la aplicación; si no lo escribís, lo que viene por defecto no cambia.'),
    source: ['Spring Framework 6.0 · Transactional', 'https://docs.spring.io/spring-framework/docs/6.0.x/javadoc-api/org/springframework/transaction/annotation/Transactional.html'],
  },

  terms: [
    {
      id: 'rollback',
      short: B('To undo everything that was written in a transaction. The database stays as it was before.', 'Deshacer todo lo que se escribió en una transacción, para que la base quede como estaba antes de ella.'),
      more: B('With `@Transactional`, the proxy asks for it when a `RuntimeException` or an `Error` leaves the method. `rollbackFor` and `noRollbackFor` change for which exceptions.', 'Con `@Transactional`, lo pide el proxy cuando sale del método una `RuntimeException` o un `Error`. `rollbackFor` y `noRollbackFor` cambian por qué excepciones.'),
      match: { en: ['rollback', 'rollbacks'], es: ['rollback', 'rollbacks'] },
      see: ['transaction', 'commit', 'checked-exception'],
      scene: 0,
    },
  ],

  quiz: [
    Q(
      B('A method with `@Transactional`, and nothing more, inserts two rows and then throws a checked exception. What is left in the database?', 'Un método con `@Transactional`, y nada más, inserta dos filas y después lanza una excepción chequeada. ¿Qué queda en la base?'),
      [
        B('The two rows, even if the caller receives the exception', 'Las dos filas, aunque quien llama reciba la excepción'),
        B('Nothing, because any exception that leaves the method undoes', 'Nada, porque deshace cualquier excepción que salga del método'),
        B('Nothing, unless whoever calls the method catches the exception', 'Nada, salvo que quien llama al método atrape la excepción'),
      ],
      0,
      B('By default only a `RuntimeException` or an `Error` brings a rollback. With a checked exception the proxy makes the commit and lets the exception go on.', 'Por defecto solo una `RuntimeException` o un `Error` traen un rollback. Con una excepción chequeada el proxy hace el commit y deja seguir la excepción.'),
      [
        null,
        B('In `checkedKeeps` an exception left the method and the writes were still there. The type matters.', 'En `checkedKeeps` salió una excepción del método y las escrituras seguían ahí. El tipo importa.'),
        B('When the exception reaches the caller, the proxy has already closed the transaction: what the caller does comes too late.', 'Cuando la excepción le llega a quien llama, el proxy ya cerró la transacción: lo que haga después no cambia nada.'),
      ],
      tip(
        2,
        at('The secretary of the club writes two lines in pencil. On the wall there is an instruction: if the alarm rings, erase; with anything else, go over them in ink.', 'La secretaría del club escribe dos líneas en lápiz. En la pared hay una instrucción: si suena la alarma, borrar; con cualquier otra cosa, pasarlas en tinta.', { sheet: P.L(50, 50, 210, 90), l1: P.R(70, 64, ['line 1, pencil', 'línea 1, lápiz'], 'dim', 170), l2: P.R(70, 100, ['line 2, pencil', 'línea 2, lápiz'], 'dim', 170), wall: P.B(350, 50, 240, 60, ['alarm: erase', 'alarma: borrar'], 'hot', ['anything else: ink', 'otra cosa: tinta']) }),
        at('No alarm rings. An envelope arrives, with bad news.', 'No suena ninguna alarma. Llega un sobre, con una mala noticia.', { env: P.R(400, 128, ['envelope: bad news', 'sobre: mala noticia'], 'bad', 150), ...P.Q(['What happens to the two lines?', '¿Qué pasa con las dos líneas?'], 'hot', 200) }),
        at('They go in ink, and the envelope is passed on to whoever it was for. The envelope is the checked exception; the alarm, a RuntimeException.', 'Pasan a tinta, y el sobre sigue hacia quien lo esperaba. El sobre es la excepción chequeada; la alarma, una RuntimeException.', { l1: P.R(70, 64, ['line 1, ink', 'línea 1, tinta'], 'ok', 170), l2: P.R(70, 100, ['line 2, ink', 'línea 2, tinta'], 'ok', 170), ...P.Q(['commit, and the bad news goes on', 'commit, y la mala noticia sigue'], 'ok', 200) }),
      ),
    ),
    Q(
      B('`GatewayDownException` extends `RuntimeException`. You want a method to keep what it wrote when that exception leaves it, and to undo with any other `RuntimeException`. What do you write in `@Transactional`?', '`GatewayDownException` extiende `RuntimeException`. Querés que un método conserve lo que escribió cuando sale esa excepción, y que deshaga con cualquier otra `RuntimeException`. ¿Qué escribís en `@Transactional`?'),
      [
        B('`noRollbackFor = RuntimeException.class, rollbackFor = Exception.class`', '`noRollbackFor = RuntimeException.class, rollbackFor = Exception.class`'),
        B('`noRollbackFor = GatewayDownException.class`', '`noRollbackFor = GatewayDownException.class`'),
        B('Nothing, and a `throws GatewayDownException` in the method', 'Nada, y un `throws GatewayDownException` en el método'),
      ],
      1,
      B('The rule names only that exception. The others are named by no rule, so they follow the default, which undoes with a `RuntimeException`.', 'La regla nombra solo esa excepción. A las demás no las nombra ninguna, así que siguen lo que viene por defecto, que deshace con una `RuntimeException`.'),
      [
        B('A rule reaches the subclasses too: with this one, no `RuntimeException` would undo.', 'Una regla alcanza también a las subclases: con esta, ninguna `RuntimeException` desharía.'),
        null,
        B('Declaring it does not make it checked. The proxy looks at its class, not at the `throws`, and it would undo.', 'Declararla no la vuelve chequeada. El proxy mira su clase, no el `throws`, y desharía.'),
      ],
      tip(
        2,
        at('In the club, rain suspends everything: football, tennis and chess.', 'En el club, la lluvia suspende todo: el fútbol, el tenis y el ajedrez.', { ...P.H(['rain: suspended', 'lluvia: suspendido'], 'bad'), f: P.B(50, 60, 160, 54, ['football', 'fútbol'], 'bad'), te: P.B(240, 60, 160, 54, ['tennis', 'tenis'], 'bad'), c: P.B(430, 60, 160, 54, ['chess', 'ajedrez'], 'bad') }),
        at('Chess is played indoors, and it should go on. There is a blank sign: with rain, this is played anyway.', 'El ajedrez se juega adentro, y tendría que seguir. Hay un cartel en blanco: con lluvia, esto se juega igual.', { sign: P.B(200, 134, 240, 36, ['played anyway: ...', 'se juega igual: ...'], 'hot'), ...P.Q(['What do you write, so that tennis stays suspended?', '¿Qué escribís, para que el tenis siga suspendido?'], 'hot', 202) }),
        at('Only chess. If you write sports, everybody goes out into the rain. The sign is the rule, and what it does not name follows the usual.', 'Solo ajedrez. Si escribís deportes, salen todos a mojarse. El cartel es la regla, y lo que no nombra sigue como siempre.', { sign: P.B(200, 134, 240, 36, ['played anyway: chess', 'se juega igual: ajedrez'], 'ok'), c: P.B(430, 60, 160, 54, ['chess', 'ajedrez'], 'ok'), ...P.Q(['name only the one that is different', 'nombrá solo lo que es distinto'], 'ok', 202) }),
      ),
    ),
    Q(
      B('A method with `@Transactional` writes a row and calls an object that has no transactions. That call throws a `RuntimeException`; the method catches it, prints a line and ends. What does the proxy do?', 'Un método con `@Transactional` escribe una fila y llama a un objeto que no tiene transacciones. Esa llamada lanza una `RuntimeException`; el método la atrapa, imprime una línea y termina. ¿Qué hace el proxy?'),
      [
        B('A rollback, because there was a `RuntimeException` during the transaction', 'Un rollback, porque hubo una `RuntimeException` durante la transacción'),
        B('A commit, because no exception left the method', 'Un commit, porque del método no salió ninguna excepción'),
        B('A rollback, and it throws the exception again to whoever called', 'Un rollback, y le vuelve a lanzar la excepción a quien llamó'),
      ],
      1,
      B('The proxy is around the method and only sees how it ends. It ended normally, so there is a commit, and the row stays.', 'El proxy está alrededor del método y solo ve cómo termina. Terminó normalmente, así que hay commit, y la fila queda.'),
      [
        B('How would the proxy know? The exception was born and died inside your method.', '¿Cómo se enteraría el proxy? La excepción nació y murió adentro de tu método.'),
        null,
        B('The proxy lets an exception go on when it receives one, and here it receives none.', 'El proxy deja seguir una excepción cuando la recibe, y acá no recibe ninguna.'),
      ],
      tip(
        2,
        at('In the corridor of the club there is a smoke detector. If smoke reaches it, it calls off the dinner.', 'En el pasillo del club hay un detector de humo. Si le llega humo, suspende la cena.', { kitchen: P.L(50, 50, 270, 100), kn: P.X(185, 40, ['the kitchen', 'la cocina'], 'dim'), det: P.B(420, 70, 170, 60, ['detector', 'detector'], 'hot', ['in the corridor', 'en el pasillo']) }),
        at('In the kitchen a piece of toast burns. The cook puts it out right there, with the door closed.', 'En la cocina se quema una tostada. Quien cocina la apaga ahí mismo, con la puerta cerrada.', { toast: P.R(75, 87, ['smoke', 'humo'], 'bad', 80), cook: P.R(175, 87, ['put out', 'apagado'], 'gold', 110), ...P.Q(['What does the detector do?', '¿Qué hace el detector?'], 'hot', 195) }),
        at('Nothing: the dinner goes on. The detector is the proxy, the door is your catch, and the dinner that goes on is the commit.', 'Nada: la cena sigue. El detector es el proxy, la puerta es tu catch, y la cena que sigue es el commit.', { det: P.B(420, 70, 170, 60, 'proxy', 'ok', ['nothing came', 'no llegó nada']), cook: P.R(175, 87, 'catch', 'gold', 110), ...P.Q(['what does not come out is not seen', 'lo que no sale no se ve'], 'ok', 195) }),
      ),
    ),
  ],
}));

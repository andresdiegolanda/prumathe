/* 28 @Transactional: a transaction makes several changes count all together or not at all. In Spring
   you declare it, and a proxy opens it before the method and confirms it or undoes it on the way out. */
SPRING_LESSON('transactional', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Collecting a fee takes two changes in the database. Say that they go together, and a proxy makes sure that there is never only one.', 'Cobrar una cuota son dos cambios en la base. Decí que van juntos, y un proxy se ocupa de que nunca quede uno solo.'),

  scenes: [
    F(
      B('Two writes, each one on its own', 'Dos escrituras, cada una por su lado'),
      [
        M('The test asks to collect the first fee of Ana. `charge` makes two writes: it marks the fee as paid, and it saves the payment with its receipt.', 'El test pide cobrar la primera cuota de Ana. `charge` hace dos escrituras: marca la cuota como paga, y guarda el pago con su recibo.', { go: ['charge', 'test', 'service', 'purple'], mark: ['code:2', 'code:3'], at: 'service' }),
        M('The first one arrives at the database, and the database confirms it right there. The fee of Ana is paid.', 'La primera llega a la base, y la base la confirma ahí mismo. La cuota de Ana está paga.', { go: ['UPDATE', 'service', 'fee', 'orange'], add: [['pill', 330, 405, 164, 'Ana: paid = TRUE', 'mint']], mark: ['write1', 'code:2'], at: 'fee' }),
        M('The second one brings the receipt `R-100`, which Bruno already has. The database rejects it, and `charge` ends with a `DuplicateKeyException`.', 'La segunda trae el recibo `R-100`, que ya tiene Bruno. La base la rechaza, y `charge` termina con una `DuplicateKeyException`.', { go: ['INSERT', 'service', 'write2', 'red'], add: [['cross', 613, 360, 9]], mark: ['write2', 'code:3'], at: 'write2' }),
        M('The test receives the exception, but the first write is already confirmed. The club has a fee that is paid, and no payment for it.', 'El test recibe la excepción, pero la primera escritura ya está confirmada. El club tiene una cuota paga, y ningún pago que la respalde.', { go: ['exception', 'service', 'test', 'red'], add: [['text', 494, 397, B('without its payment', 'sin su pago'), 11.5, 'red', 'end']], mark: ['fee', 'payment'], at: 'fee' }),
      ],
      B('An exception stops your code, but it does not take back what the database already confirmed. While nothing fails, nobody notices.', 'Una excepción frena tu código, pero no se lleva lo que la base ya confirmó. Mientras nada falla, nadie se da cuenta.'),
    ),
    F(
      B('A proxy opens, and closes', 'Un proxy abre, y cierra'),
      [
        M('Now `charge` has `@Transactional`, and there is a proxy in front of the bean. The call reaches the proxy first.', 'Ahora `charge` tiene `@Transactional`, y hay un proxy delante del bean. La llamada llega primero al proxy.', { go: ['charge', 'test', 'ring', 'purple'], mark: ['code:1', 'ring'], at: 'ring' }),
        M('Before letting it go on, the proxy asks the transaction manager to open a transaction: that is the blue band, from its opening to its end. Whatever your method writes now goes inside it.', 'Antes de dejarla seguir, el proxy le pide al transaction manager que abra una transacción: es la franja azul, desde que se abre hasta que termina. Lo que tu método escriba ahora va adentro.', { go: [B('open', 'abrir'), 'manager', 'band', 'blue'], mark: ['manager', 'band'], at: 'band' }),
        M('Your method runs and makes its two writes. They are in the database, in yellow, but not confirmed: they can still be undone.', 'Tu método corre y hace sus dos escrituras. Están en la base, en amarillo, pero sin confirmar: todavía se pueden deshacer.', { go: [B('2 writes', '2 escrituras'), 'service', 'band', 'orange'], add: [['pill', 330, 405, 164, 'Ana: paid = TRUE', 'amber'], ['pill', 616, 405, 82, 'R-101 Ana', 'amber']], mark: ['write1', 'write2'], at: 'fee' }),
        M('The method ends well and goes back to the proxy, which asks the manager for a commit. The two changes are confirmed at once: they go from yellow to green.', 'El método termina bien y vuelve al proxy, que le pide al manager un commit. Los dos cambios quedan confirmados a la vez: pasan de amarillo a verde.', { go: ['commit', 'manager', 'end', 'green'], add: [['pill', 635, 260, 78, 'commit', 'mint'], ['pill', 330, 405, 164, 'Ana: paid = TRUE', 'mint'], ['pill', 616, 405, 82, 'R-101 Ana', 'mint'], ['text', 494, 397, B('confirmed', 'confirmado'), 11.5, 'green', 'end'], ['text', 695, 397, B('confirmed', 'confirmado'), 11.5, 'green', 'end']], mark: ['end'], at: 'end' }),
      ],
      B('In your method there is no line that opens or confirms: you declare it, and the proxy does it. So only a call that goes through the proxy has its transaction.', 'En tu método no hay ninguna línea que abra ni confirme: vos lo declarás, y el proxy lo hace. Por eso solo tiene su transacción una llamada que pasa por el proxy.'),
    ),
    F(
      B('It fails, and nothing is left', 'Falla, y no queda nada'),
      [
        M('The same call as at the beginning, with the repeated receipt. The band opens and the first write goes in, not confirmed.', 'La misma llamada del principio, con el recibo repetido. La franja se abre y entra la primera escritura, sin confirmar.', { go: ['UPDATE', 'service', 'fee', 'orange'], add: [['pill', 330, 405, 164, 'Ana: paid = TRUE', 'amber']], mark: ['write1'], at: 'fee' }),
        M('The database rejects the second one. The `DuplicateKeyException` leaves your method and, on its way out, runs into the proxy.', 'La base rechaza la segunda. La `DuplicateKeyException` sale de tu método y, en su camino hacia afuera, se encuentra con el proxy.', { go: ['exception', 'write2', 'ring', 'red'], add: [['cross', 613, 360, 9]], mark: ['write2', 'ring'], at: 'ring' }),
        M('This time the proxy asks the manager to undo: that is a rollback. The first write goes back too, and the fee of Ana is unpaid, as it was.', 'Esta vez el proxy le pide al manager que deshaga: eso es un rollback. La primera escritura también vuelve atrás, y la cuota de Ana queda impaga, como estaba.', { go: ['rollback', 'manager', 'end', 'red'], add: [['pill', 635, 260, 78, 'rollback', 'fail'], ['gone', 336, 417, 152, 5], ['text', 494, 397, B('back to FALSE', 'vuelve a FALSE'), 11.5, 'red', 'end']], mark: ['end', 'fee'], at: 'fee' }),
        M('Then the proxy lets the exception go on, and the test receives it. It is not hidden: whoever called still has to know that the fee was not collected.', 'Después el proxy deja seguir la excepción, y el test la recibe. No la esconde: quien llamó igual tiene que enterarse de que la cuota no se cobró.', { go: ['exception', 'ring', 'test', 'red'], mark: ['test'], at: 'test' }),
      ],
      B('The rollback reaches what was written in the database inside the band. If the method had also sent an email or saved a file, those would stay.', 'El rollback alcanza a lo que se escribió en la base adentro de la franja. Un mail que el método hubiera mandado, o un archivo que hubiera guardado, quedaría.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const receipt = step === 0 ? k.value('receipt', 'used') : 'used';
    const place = step === 1 ? k.value('place', 'method') : 'method';
    const enabled = step === 2 ? k.value('enabled', 'on') : 'on';
    const works = receipt === 'new', onClass = place === 'class', off = enabled === 'off';
    // The states that the reader chooses are drawn as they end; the first one, before its beats.
    const claims = [
      works ? t('Nothing fails: both writes stay.', 'Nada falla: quedan las dos escrituras.') : t('Nothing says that the two writes go together.', 'Nada dice que las dos escrituras van juntas.'),
      onClass ? t('On the class, it holds for its public methods.', 'En la clase, vale para sus métodos públicos.') : t('Whatever is inside the band is confirmed together.', 'Lo que está en la franja se confirma junto.'),
      off ? t('Nobody looks for the annotation: there is no band.', 'Nadie busca la anotación: no hay franja.') : t('One write fails, and both are undone.', 'Falla una escritura, y se deshacen las dos.'),
    ];
    const proxied = step > 0 && !off;
    let s = k.heading('@TRANSACTIONAL', claims[step]) + k.moment('call');

    // Who calls, and the code.
    const newReceipt = works || step === 1;
    s += k.caller('test', 35, 173, 180, t('a test', 'un test'), newReceipt ? 'charge(1, "R-101")' : 'charge(1, "R-100")', { info: t('Who calls. It asks to collect fee number 1, the first one that Ana owes, with a receipt.', 'Quien llama. Pide cobrar la cuota número 1, la primera que debe Ana, con un recibo.') });
    const body = ['void charge(id, receipt) {', '  update("UPDATE fee...");', '  update("INSERT INTO...");', '}'];
    const lines = step === 0 ? body : onClass ? ['@Transactional', 'class FeeService {', '  void charge(...)', '  // every public method', '}'].map((l) => (l.includes('//') ? t(l, '  // cada método público') : l)) : ['@Transactional', ...body];
    s += k.code('code', 35, 234, 245, step === 0 ? 'LooseFeeService.java' : 'FeeService.java', lines, {
      info: step === 0 ? t('The method, shortened: two writes, one after the other.', 'El método, abreviado: dos escrituras, una después de la otra.') : t('The same two writes. The annotation is the only difference.', 'Las mismas dos escrituras. La anotación es la única diferencia.'),
      off: off ? [1] : [],
    });
    if (step === 2) {
      s += k.code('enable', 35, 364, 245, 'ClubConfig.java', ['@EnableTransactionManagement'], {
        off: off ? [1] : [],
        info: t('It makes Spring look for @Transactional in the beans and put a proxy in front of the ones that have it.', 'Hace que Spring busque @Transactional en los beans y ponga un proxy delante de los que la tienen.'),
      });
    }

    // The container: the bean, and what Spring adds.
    s += k.container('container', 300, 108, 425, 138);
    if (proxied) s += k.ring('ring', 312, 146, 200, 91, 'CGLIB proxy', { info: t('The proxy. Inside it has a TransactionInterceptor, which opens the transaction before your method and closes it after.', 'El proxy. Adentro tiene un TransactionInterceptor, que abre la transacción antes de tu método y la cierra después.') });
    s += k.bean('service', 328, 170, 168, step === 0 ? 'looseFeeService' : 'feeService', step === 0 ? 'LooseFeeService' : 'FeeService', { info: t('Your object. It writes with a JdbcTemplate, and knows nothing about transactions.', 'Tu objeto. Escribe con un JdbcTemplate, y no sabe nada de transacciones.') });
    if (step > 0) {
      s += k.bean('manager', 546, 170, 169, 'transactionManager', '', { info: t('A DataSourceTransactionManager, the PlatformTransactionManager for one DataSource. It opens, confirms and undoes.', 'Un DataSourceTransactionManager, el PlatformTransactionManager para un DataSource. Abre, confirma y deshace.') });
      if (proxied) s += k.line(514, 198, 542, 198, C.blue);
    }
    s += k.call(219, 198, proxied ? 308 : 324, 198);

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
    if (proxied) {
      s += band('band', 300, 274, 425, 64, t('transaction', 'transacción'), t('The transaction. The manager opens it before your method; everything that is written inside it is confirmed or undone together.', 'La transacción. El manager la abre antes de tu método; todo lo que se escribe adentro se confirma o se deshace junto.'));
      s += end('end', 725, 274, onClass ? 'commit' : '', t('After your method: a commit if it ended well, a rollback if an unchecked exception came out.', 'Después de tu método: un commit si terminó bien, un rollback si salió una excepción sin chequear.'));
      s += k.line(674, 228, 674, 258, C.blue);
    }

    // The two writes, on their way to the database.
    s += k.route([[412, 228], [412, 290]], C.orange);
    s += k.route([[455, 228], [455, 256], [613, 256], [613, 290]], C.orange);
    const write = (id, x, w, label, info) => {
      k.details(id, info);
      return `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${label}" data-node="${id}"><rect x="${x}" y="294" width="${w}" height="27" rx="6" fill="${C.white}" stroke="${C.orange}" stroke-width="1.5"/>${k.mono(x + w / 2, 312, label, 12, C.orange, 'middle', 'font-weight="700"')}</g>`;
    };
    s += write('write1', 322, 180, '1 UPDATE fee', t('The first write: the fee is now paid.', 'La primera escritura: la cuota pasa a estar paga.'));
    s += write('write2', 523, 180, '2 INSERT payment', t('The second write: the payment, with its receipt.', 'La segunda escritura: el pago, con su recibo.'));
    s += k.zone(300, 354, 425, 96, '');
    s += k.txt(512, 370, t('DATABASE', 'BASE DE DATOS'), 10, C.muted, 'middle', 'letter-spacing="1.2" font-weight="700"');
    s += k.line(412, 322, 412, 374, C.orange) + k.line(613, 322, 613, 374, C.orange, !works && step !== 1);
    const table = (id, x, w, name, info) => {
      k.details(id, info);
      return `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${name}" data-node="${id}"><rect x="${x}" y="379" width="${w}" height="64" rx="6" fill="${C.white}" stroke="${C.ink}" stroke-width="1.5"/>${k.mono(x + 10, 396, name, 11, C.ink, 'start', 'font-weight="700"')}</g>`;
    };
    s += table('fee', 322, 180, 'fee', t('The fees. Yellow is written and not confirmed yet; green, confirmed.', 'Las cuotas. Amarillo es escrito y sin confirmar; verde, confirmado.'));
    s += table('payment', 523, 180, 'payment', t('The payments. Two of them cannot have the same receipt, and Bruno already used R-100. Yellow is written and not confirmed yet; green, confirmed.', 'Los pagos. Dos no pueden tener el mismo recibo, y Bruno ya usó el R-100. Amarillo es escrito y sin confirmar; verde, confirmado.'));
    const paid = works || onClass || off;
    s += k.pill(330, 405, 164, paid ? 'Ana: paid = TRUE' : 'Ana: paid = FALSE', paid ? C.mint : C.panel);
    if (paid) s += k.txt(494, 397, off ? t('without its payment', 'sin su pago') : t('confirmed', 'confirmado'), 11.5, off ? C.red : C.green, 'end');
    if (works || onClass) s += k.txt(695, 397, t('confirmed', 'confirmado'), 11.5, C.green, 'end');
    s += k.pill(530, 405, 82, 'R-100 Bruno', C.panel);
    s += works || onClass ? k.pill(616, 405, 82, 'R-101 Ana', C.mint) : k.txt(657, 424, t('Ana: none', 'Ana: nada'), 11.5, C.muted, 'middle');
    if (off) s += k.cross(613, 360, 9);

    if (step === 0) k.toggle('receipt', 'Receipt', 'Recibo', [['used', 'R-100, already used', 'R-100, ya usado'], ['new', 'R-101, new', 'R-101, nuevo']], receipt);
    if (step === 1) k.toggle('place', '@Transactional on', '@Transactional en', [['method', 'the method', 'el método'], ['class', 'the class', 'la clase']], place);
    if (step === 2) k.toggle('enabled', '@EnableTransactionManagement', '@EnableTransactionManagement', [['on', 'present', 'está'], ['off', 'missing', 'falta']], enabled);
    return s;
  },

  experiment: B('In the third scene, take away `@EnableTransactionManagement`. Which two blue pieces disappear, and how is the fee of Ana left?', 'En la tercera escena, sacá `@EnableTransactionManagement`. ¿Qué dos piezas azules desaparecen, y cómo queda la cuota de Ana?'),

  lab: [
    {
      title: B('A payment that stays halfway', 'Un cobro que queda por la mitad'),
      text: B('`LooseFeeService` collects a fee with two writes. The experiment collects the first fee of Ana with the receipt `R-100`, and looks at the database before and after. To the tables of the club, `receipts.sql` adds what this lab needs: a receipt that nobody can use twice, and the payment of Bruno, who already used `R-100`.', '`LooseFeeService` cobra una cuota con dos escrituras. El experimento cobra la primera cuota de Ana con el recibo `R-100`, y mira la base antes y después. A las tablas del club, `receipts.sql` les agrega lo que este laboratorio necesita: un recibo que nadie puede usar dos veces, y el pago de Bruno, que ya usó el `R-100`.'),
      open: ['LooseFeeService.java', 'receipts.sql', 'schema.sql', 'data.sql'],
      predict: B('The second write fails and `charge` ends with an exception. Is the fee of Ana paid or not?', 'La segunda escritura falla y `charge` termina con una excepción. ¿La cuota de Ana queda paga o no?'),
      scene: 0,
      run: 'looseCharge',
      see: [T('It is paid, and it has no payment.', 'Queda paga, y no tiene ningún pago.', 'before: paid = false, payments = 0', 'DuplicateKeyException', 'after: paid = true, payments = 0')],
      why: B('A JDBC connection, if nobody says otherwise, confirms each statement as soon as it runs. When the `INSERT` failed, the `UPDATE` was already confirmed.', 'Una conexión JDBC, si nadie le dice otra cosa, confirma cada sentencia apenas corre. Cuando falló el `INSERT`, el `UPDATE` ya estaba confirmado.'),
      limit: B('Swapping the two writes would help with this receipt, but not with a failure in the other one, or with a program that dies between the two.', 'Dar vuelta las dos escrituras ayudaría con este recibo, pero no con una falla en la otra, ni con un programa que se cae entre las dos.'),
    },
    {
      title: B('Open and confirm by hand', 'Abrir y confirmar a mano'),
      text: B('Before the annotation, the piece that does the work: the transaction manager. The experiment asks for the bean of the type `PlatformTransactionManager`, opens a transaction, makes the two writes and confirms them. Meanwhile it looks at the fee through another connection.', 'Antes de la anotación, la pieza que hace el trabajo: el transaction manager. El experimento pide el bean de tipo `PlatformTransactionManager`, abre una transacción, hace las dos escrituras y las confirma. Mientras tanto, mira la cuota por otra conexión.'),
      open: ['ClubConfig.java', 'TransactionalTest.java'],
      predict: B('The `UPDATE` has already run, and `commit` has not. Does the other connection see the fee as paid?', 'El `UPDATE` ya corrió, y el `commit` todavía no. ¿La otra conexión ve la cuota paga?'),
      scene: 1,
      run: 'byHand',
      see: [T('Not until the commit. From inside, it does look paid.', 'No, hasta el commit. Desde adentro sí se ve paga.', 'inside the transaction: paid = true, payments = 1', 'another connection, before the commit: paid = false', 'another connection, after the commit: paid = true')],
      why: B('`getTransaction` opened the transaction and kept its connection for this thread, and `JdbcTemplate` used that same one. `commit` confirmed the two writes at once.', '`getTransaction` abrió la transacción y guardó su conexión para este hilo, y `JdbcTemplate` usó esa misma. `commit` confirmó las dos escrituras a la vez.'),
      limit: B('What another connection sees before the commit depends on the isolation level, one more setting of a transaction. Here nobody changed it.', 'Lo que ve otra conexión antes del commit depende del isolation level, otro ajuste de una transacción. Acá nadie lo cambió.'),
    },
    {
      title: B('The same failure, with `@Transactional`', 'La misma falla, con `@Transactional`'),
      text: B('Compare `FeeService` with `LooseFeeService`: the only difference in the code is one annotation. The experiment repeats the failure of the first step.', 'Compará `FeeService` con `LooseFeeService`: la única diferencia en el código es una anotación. El experimento repite la falla del primer paso.'),
      open: ['FeeService.java', 'LooseFeeService.java'],
      predict: B('Which of the three lines will not be the same as in the first step?', '¿Cuál de las tres líneas va a ser distinta de las del primer paso?'),
      scene: 2,
      run: 'failedCharge',
      see: [T('Only the last one: the fee is unpaid, as before.', 'Solo la última: la cuota sigue impaga, como antes.', 'before: paid = false, payments = 0', 'DuplicateKeyException', 'after: paid = false, payments = 0')],
      why: B('The two writes were in one transaction. The exception came out of `charge`, and the proxy undid the transaction, with the `UPDATE` inside.', 'Las dos escrituras estaban en una transacción. La excepción salió de `charge`, y el proxy deshizo la transacción, con el `UPDATE` adentro.'),
      limit: B('`DuplicateKeyException` is an unchecked exception, one that Java does not make you declare. This proves the rollback for that kind, not for every exception.', '`DuplicateKeyException` es una excepción sin chequear, de las que Java no te obliga a declarar. Esto prueba el rollback para una de esas, no para cualquier excepción.'),
      change: {
        text: B('In `FeeService`, delete the line `@Transactional` and run it again.', 'En `FeeService`, borrá la línea `@Transactional` y volvé a correr.'),
        result: B('The last line says `paid = true, payments = 0`, and it ends with `FAILED`. The code of the method did not change, and the fee is halfway again.', 'La última línea dice `paid = true, payments = 0`, y termina con `FAILED`. El código del método no cambió, y la cuota vuelve a quedar por la mitad.'),
        covered: 'looseCharge',
      },
    },
    {
      title: B('Who opens and who closes', 'Quién abre y quién cierra'),
      text: B('The experiment looks at what the container gave, and collects the fee with a new receipt. In your IDE, put a breakpoint on the second `jdbc.update` of `FeeService`, run this method with Debug and look at the stack of calls when it stops.', 'El experimento mira qué le dio el contenedor, y cobra la cuota con un recibo nuevo. En tu IDE, poné un breakpoint en el segundo `jdbc.update` de `FeeService`, corré este método con Debug y mirá la pila de llamadas cuando se detenga.'),
      open: ['FeeService.java', 'ClubConfig.java', 'TransactionalTest.java'],
      predict: B('The two services are beans of the same context. Do both have a proxy?', 'Los dos servicios son beans del mismo contexto. ¿Los dos tienen un proxy?'),
      scene: 1,
      run: 'proxyInFront',
      see: [
        T('Only the one with the annotation. Nothing failed, so the two writes are there.', 'Solo el que tiene la anotación. Y si nada falla, están las dos escrituras.', 'feeService: CGLIB proxy', 'looseFeeService: no proxy', 'after: paid = true, payments = 1'),
        I('In the stack, between the test and `charge`, there is a call to `invoke` of `TransactionInterceptor`: it is the part of the proxy that opens and closes the transaction.', 'En la pila, entre el test y `charge`, hay una llamada a `invoke` de `TransactionInterceptor`: es la parte del proxy que abre y cierra la transacción.'),
      ],
      why: B('`@EnableTransactionManagement` made Spring look for the annotation in the beans, and it put a proxy in front of the one that has it. On each call to `charge`, that proxy uses the `DataSourceTransactionManager` of `ClubConfig`.', '`@EnableTransactionManagement` hizo que Spring buscara la anotación en los beans, y puso un proxy delante del que la tiene. En cada llamada a `charge`, ese proxy usa el `DataSourceTransactionManager` de `ClubConfig`.'),
      limit: B('As it is a proxy, it has the limits of any proxy: a call that `FeeService` made to its own `charge` would not go through it, and would open nothing.', 'Como es un proxy, tiene los límites de cualquier proxy: una llamada de `FeeService` a su propio `charge` no pasaría por él, y no abriría nada.'),
      change: {
        text: B('In `ClubConfig`, delete the whole method `transactionManager`, with its `@Bean`, and run it again.', 'En `ClubConfig`, borrá el método `transactionManager` entero, con su `@Bean`, y volvé a correr.'),
        result: B('The first two lines come out the same: the context started and the proxy is there. What fails is the call to `charge`, with a `NoSuchBeanDefinitionException` that asks for a `TransactionManager`, and it ends with `FAILED`.', 'Las dos primeras líneas salen igual: el contexto arrancó y el proxy está. La que falla es la llamada a `charge`, con una `NoSuchBeanDefinitionException` que pide un `TransactionManager`, y termina con `FAILED`.'),
        covered: 'noManager',
      },
    },
    {
      title: B('On the class, and on the method', 'En la clase, y en el método'),
      text: B('`TreasuryService` has the annotation on the class. One of its methods, `unpaidFees`, also has its own, which says `readOnly = true`: it only reads. Each method prints whether there is a transaction while it runs.', '`TreasuryService` tiene la anotación en la clase. Uno de sus métodos, `unpaidFees`, tiene además la suya, que dice `readOnly = true`: solo lee. Cada método imprime si hay una transacción mientras corre.'),
      open: ['TreasuryService.java', 'CurrentTransaction.java'],
      predict: B('`newMonth` has nothing written above it. Does it run in a transaction? And for `unpaidFees`, which of the two annotations holds?', '`newMonth` no tiene nada escrito arriba. ¿Corre en una transacción? Y para `unpaidFees`, ¿cuál de las dos anotaciones vale?'),
      scene: 1,
      run: 'onTheClass',
      see: [T('Both have one, and the annotation of the method wins. The test, outside, has none.', 'Los dos tienen una, y gana la anotación del método. El test, afuera, no tiene.', 'the test: no transaction', 'newMonth: in a transaction', 'unpaidFees: in a transaction, read only', 'unpaid fees: 3')],
      why: B('On the class, the annotation is the default for all its public methods. If a method has its own annotation, that one holds, because it is closer.', 'En la clase, la anotación es lo que vale por defecto para todos sus métodos públicos. Para un método que tiene la suya, vale la más cercana: la del método.'),
      limit: B('`readOnly` is a hint, not a lock: it lets the database save work if it can, and a write in there does not necessarily fail.', '`readOnly` es un aviso, no un candado: le permite a la base ahorrar trabajo si puede, y una escritura ahí adentro no necesariamente falla.'),
    },
    {
      title: B('An annotation that nobody reads', 'Una anotación que nadie lee'),
      text: B('`NotEnabledConfig`, in the test, has the same `FeeService` and a transaction manager. The only thing missing is `@EnableTransactionManagement`. The experiment repeats the failure.', '`NotEnabledConfig`, en el test, tiene el mismo `FeeService` y un transaction manager. Lo único que falta es `@EnableTransactionManagement`. El experimento repite la falla.'),
      open: ['TransactionalTest.java', 'ClubConfig.java'],
      predict: B('`charge` still has `@Transactional`. Will the context fail, will it warn you, or will nothing happen?', '`charge` sigue teniendo `@Transactional`. ¿Va a fallar el contexto, te va a avisar, o no va a pasar nada?'),
      scene: 2,
      run: 'notEnabled',
      see: [T('No warning: there is no proxy, and the fee stays halfway.', 'Ningún aviso: no hay proxy, y la cuota queda por la mitad.', 'feeService: no proxy', 'DuplicateKeyException', 'after: paid = true, payments = 0')],
      why: B('An annotation does nothing by itself: it is a note that somebody has to read. Nobody looks for this one, so `charge` works as in the first step.', 'Una anotación no hace nada sola: es una nota que alguien tiene que leer. Sin nadie que la busque, `charge` queda tan suelto como el del primer paso.'),
      limit: B('A test in which everything goes well would not notice: the two writes would be there. To see whether there is a transaction, something has to fail in the middle.', 'Un test en el que todo sale bien no lo habría encontrado: las dos escrituras estarían. Para ver si hay transacción, algo tiene que fallar en el medio.'),
      change: {
        text: B('In `TransactionalTest`, write `@EnableTransactionManagement` above `static class NotEnabledConfig` and run it again.', 'En `TransactionalTest`, escribí `@EnableTransactionManagement` arriba de `static class NotEnabledConfig` y volvé a correr.'),
        result: B('Now it says `feeService: CGLIB proxy` and `after: paid = false, payments = 0`. It ends with `FAILED` because the experiment expected no proxy: one line gave the transaction back.', 'Ahora dice `feeService: CGLIB proxy` y `after: paid = false, payments = 0`. Termina con `FAILED` porque el experimento esperaba que no hubiera proxy: una línea devolvió la transacción.'),
        covered: 'failedCharge',
      },
    },
  ],

  takeaway: B(
    'A transaction makes several writes count all together or not at all. With `@Transactional` you declare it, and a proxy opens it before your method and closes it after: a commit if it ended well, a rollback if an unchecked exception came out. It takes `@EnableTransactionManagement` and a transaction manager.',
    'Una transacción hace que varias escrituras valgan todas o ninguna. Con `@Transactional` la declarás, y un proxy la abre antes de tu método y la cierra después: commit si terminó bien, rollback si salió una excepción sin chequear. Hacen falta `@EnableTransactionManagement` y un transaction manager.',
  ),

  source: ['Spring Framework 5.3 · Using @Transactional', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/data-access.html#transaction-declarative-annotations'],

  changed: {
    since: '6.0',
    text: B('In the version of this course, by default, `@Transactional` on a method that is not public is ignored without a warning. Since Spring Framework 6.0 it also works on `protected` and package-visible methods, if the proxy is a subclass.', 'En la versión de este curso, por defecto, `@Transactional` sobre un método que no es público se ignora sin ningún aviso. Desde Spring Framework 6.0 también funciona en métodos `protected` y de paquete, si el proxy es una subclase.'),
    source: ['Spring Framework · Using @Transactional', 'https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html'],
  },

  terms: [
    {
      id: 'transaction',
      short: B('A group of changes in the database that count all together or not at all.', 'Un grupo de cambios en la base que valen todos o ninguno.'),
      more: B('It opens, the changes are made, and it ends in one of two ways: a commit, which confirms them, or a rollback, which undoes them. In Spring you declare it with `@Transactional`.', 'Se abre, se hacen los cambios, y termina de una de dos maneras: un commit, que los confirma, o un rollback, que los deshace. En Spring se declara con `@Transactional`.'),
      match: { en: ['transaction', 'transactions', '@Transactional'], es: ['transacción', 'transacciones', '@Transactional'] },
      see: ['transaction-manager', 'commit'],
      scene: 1,
    },
    {
      id: 'transaction-manager',
      short: B('The bean that opens, confirms and undoes the transactions, when the proxy asks for it.', 'El bean que abre, confirma y deshace las transacciones, cuando el proxy se lo pide. En español, «gestor de transacciones».'),
      more: B('Its interface is `PlatformTransactionManager`, and each way of getting to the data has its own. For JDBC with one `DataSource` it is `DataSourceTransactionManager`.', 'Su interfaz es `PlatformTransactionManager`, y cada manera de llegar a los datos tiene el suyo. Para JDBC con un `DataSource` es `DataSourceTransactionManager`.'),
      match: { en: ['transaction manager', 'transaction managers', 'PlatformTransactionManager', 'DataSourceTransactionManager'], es: ['transaction manager', 'transaction managers', 'PlatformTransactionManager', 'DataSourceTransactionManager'] },
      see: ['transaction', 'proxy'],
      scene: 1,
    },
    {
      id: 'commit',
      short: B('The end of a transaction that went well: its changes are confirmed all at once, and can no longer be undone.', 'El final de una transacción que salió bien: sus cambios se confirman todos a la vez, y ya no se pueden deshacer. En español, «confirmación».'),
      more: B('With `@Transactional` you do not write it: the proxy asks for it when your method returns.', 'Con `@Transactional` no lo escribís: lo pide el proxy cuando tu método vuelve.'),
      match: { en: ['commit', 'commits'], es: ['commit', 'commits'] },
      see: ['transaction', 'transaction-manager'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('`charge` marks a fee as paid and saves its payment. What does `@Transactional` on that method give you?', '`charge` marca una cuota como paga y guarda su pago. ¿Qué te da `@Transactional` sobre ese método?'),
      [
        B('Both writes are confirmed together, or neither one stays', 'Las dos escrituras se confirman juntas, o no queda ninguna'),
        B('If the second write fails, it is tried again until it goes in', 'Si la segunda escritura falla, se reintenta hasta que entre'),
        B('The caller receives no exception if one fails', 'Quien llama no recibe la excepción si una falla'),
      ],
      0,
      B('The two writes go in one transaction. The proxy confirms it if the method ends well, and undoes it whole if an unchecked exception comes out.', 'Las dos escrituras van en una transacción. El proxy la confirma si el método termina bien, y la deshace entera si sale una excepción sin chequear.'),
      [
        null,
        B('Nobody tried again: in `failedCharge` the method ran once. What happened to the first write is what matters.', 'Nadie reintentó: en `failedCharge` el método corrió una sola vez. Lo que importa es qué pasó con la primera escritura.'),
        B('In `failedCharge` the test did receive the `DuplicateKeyException`. The proxy closes the transaction and lets it go on.', 'En `failedCharge` el test sí recibió la `DuplicateKeyException`. El proxy cierra la transacción y la deja seguir.'),
      ],
      tip(
        2,
        at('Ana and Bruno swap stickers. Ana puts her number 10 on the table.', 'Ana y Bruno cambian figuritas. Ana pone su número 10 sobre la mesa.', { ana: P.B(30, 60, 110, 70, 'Ana'), bruno: P.B(500, 60, 110, 70, 'Bruno'), table: P.L(200, 50, 240, 90), s10: P.R(225, 82, ['No. 10', 'n.º 10'], 'gold', 70) }),
        at('Bruno looks in his pockets for the number 7. He does not have it: he lost it on the way.', 'Bruno busca en sus bolsillos la número 7. No la tiene: la perdió en el camino.', { s7: P.R(345, 82, ['No. 7?', '¿n.º 7?'], 'bad', 70), ...P.Q(['What does Ana do with hers?', '¿Qué hace Ana con la suya?'], 'hot', 195) }),
        at('She takes it back: a swap is made whole or not made. The table is the transaction, and the two stickers are the two writes.', 'Se la vuelve a llevar: un cambio se hace entero o no se hace. La mesa es la transacción, y las dos figuritas son las dos escrituras.', { s7: null, s10: P.R(50, 142, ['No. 10', 'n.º 10'], 'ok', 70), ...P.Q(['nothing is left on the table', 'no queda nada en la mesa'], 'ok', 195) }),
      ),
    ),
    Q(
      B('`charge` has `@Transactional`, and the configuration is complete. A test creates its own service, with `new FeeService(jdbc)`, and the second write fails. How is the database left?', '`charge` tiene `@Transactional`, y la configuración está completa. Un test crea su propio servicio, con `new FeeService(jdbc)`, y falla la segunda escritura. ¿Cómo queda la base?'),
      [
        B('As it was before: the annotation is on the method, and works with any object of that class', 'Como estaba antes: la anotación está en el método, y funciona con cualquier objeto de esa clase'),
        B('With the fee paid and with no payment: that object has no proxy to open the transaction', 'Con la cuota paga y sin su pago: ese objeto no tiene un proxy que abra la transacción'),
        B('As it was before: the transaction is opened by the `JdbcTemplate` that both writes share', 'Como estaba antes: la transacción la abre el `JdbcTemplate` que comparten las dos escrituras'),
      ],
      1,
      B('The container puts the proxy in front of its beans. An object that you create with `new` is only your class: the call goes straight, and each write is confirmed on its own.', 'El proxy lo pone el contenedor, delante de sus beans. Un objeto que creás con `new` es solo tu clase: la llamada va directo, y cada escritura se confirma por su lado.'),
      [
        B('In `notEnabled` the annotation was also on the method, and it did nothing. Think about who reads it.', 'En `notEnabled` la anotación también estaba en el método, y no hizo nada. Pensá en quién la lee.'),
        null,
        B('In `looseCharge` both writes also shared a `JdbcTemplate`, and the first one stayed. It uses a transaction if there is one; it does not open it.', 'En `looseCharge` las dos escrituras también compartían un `JdbcTemplate`, y la primera quedó. Usa una transacción si la hay; no la abre.'),
      ],
      tip(
        2,
        at('A box with glasses has a label: fragile. At the counter of the post office, a clerk reads the labels and wraps what is fragile.', 'Una caja con vasos tiene una etiqueta: frágil. En el mostrador del correo, una empleada lee las etiquetas y envuelve lo que es frágil.', { box1: P.B(30, 40, 130, 56, ['Glasses', 'Vasos'], '', ['fragile', 'frágil']), a1: P.A(168, 68, 244, 68), desk: P.B(250, 40, 140, 56, ['Counter', 'Mostrador'], 'hot', ['reads labels', 'lee etiquetas']), a2: P.A(398, 68, 474, 68), out1: P.B(480, 40, 130, 56, ['Wrapped', 'Envuelta'], 'ok') }),
        at('Another box, with the same label. This one you take yourself, by bicycle, without going to the post office.', 'Otra caja, con la misma etiqueta. Esta la llevás vos, en bicicleta, sin pasar por el correo.', { box2: P.B(30, 118, 130, 56, ['Glasses', 'Vasos'], '', ['fragile', 'frágil']), a3: P.A(168, 146, 474, 146), out2: P.B(480, 118, 130, 56, '?', 'hot'), ...P.Q(['How does it arrive?', '¿Cómo llega?'], 'hot', 208) }),
        at('With no wrapping: the label asks for care, but does not wrap anything. The label is the annotation, and the counter is the proxy.', 'Sin envolver: la etiqueta pide cuidado, pero no envuelve nada. La etiqueta es la anotación, y el mostrador es el proxy.', { out2: P.B(480, 118, 130, 56, ['Not wrapped', 'Sin envolver'], 'bad'), desk: P.B(250, 40, 140, 56, 'proxy', 'ok', ['reads labels', 'lee etiquetas']), ...P.Q(['somebody has to read the label', 'alguien tiene que leer la etiqueta'], 'ok', 208) }),
      ),
    ),
    Q(
      B('A configuration has `@EnableTransactionManagement` and a service with `@Transactional`, but no transaction manager. When do you find out?', 'Una configuración tiene `@EnableTransactionManagement` y un servicio con `@Transactional`, pero ningún transaction manager. ¿Cuándo te enterás?'),
      [
        B('At startup: without a manager, the container cannot create the proxy', 'Al arrancar: sin un manager, el contenedor no puede crear el proxy'),
        B('On the first call: the proxy looks for a manager and does not find it', 'En la primera llamada: el proxy busca un manager y no lo encuentra'),
        B('When a write fails: until then, the manager has nothing to undo', 'Cuando falla una escritura: hasta ahí, el manager no tiene nada que deshacer'),
      ],
      1,
      B('The proxy is created without asking for the manager. It needs it when a call arrives, to open the transaction, and there it ends in `NoSuchBeanDefinitionException`.', 'El proxy se crea sin pedir el manager. Lo necesita cuando llega una llamada, para abrir la transacción, y ahí termina en `NoSuchBeanDefinitionException`.'),
      [
        B('In `noManager` the context started, and the experiment printed that `feeService` was a CGLIB proxy.', 'En `noManager` el contexto arrancó, y el experimento imprimió que `feeService` era un CGLIB proxy.'),
        null,
        B('The manager also opens the transaction, before your method runs. In `noManager` not even the first write was made.', 'El manager también abre la transacción, antes de que corra tu método. En `noManager` no se hizo ni la primera escritura.'),
      ],
      tip(
        2,
        at('The bar of the club opens at nine. The waiter is at the door, with the notebook in hand. In the kitchen there is no cook.', 'El bar del club abre a las nueve. El mozo está en la puerta, con la libreta en la mano. En la cocina no hay cocinero.', { waiter: P.B(230, 60, 150, 64, ['Waiter', 'Mozo'], 'ok', ['ready', 'listo']), kitchen: P.B(460, 60, 150, 64, ['Kitchen', 'Cocina'], 'off', ['empty', 'vacía']), ...P.H(['9:00', '9:00'], '', 32) }),
        at('Nobody looked in the kitchen when opening. At ten, the first customer sits down and orders a milanesa.', 'Nadie miró la cocina al abrir. A las diez se sienta el primer cliente y pide una milanesa.', { client: P.B(30, 60, 130, 64, ['Customer', 'Cliente'], 'hot'), a1: P.A(166, 92, 224, 92), a2: P.A(386, 92, 454, 92), ...P.H(['10:00', '10:00'], '', 32), ...P.Q(['At what time does the waiter find out?', '¿A qué hora se entera el mozo?'], 'hot', 190) }),
        at('At ten, when he takes the order to the kitchen. The waiter is the proxy, and the cook, the transaction manager.', 'A las diez, cuando lleva el pedido a la cocina. El mozo es el proxy, y el cocinero, el transaction manager.', { waiter: P.B(230, 60, 150, 64, 'proxy', 'ok'), kitchen: P.B(460, 60, 150, 64, ['Kitchen', 'Cocina'], 'bad', ['no manager', 'sin manager']), ...P.Q(['with the first order', 'con el primer pedido'], 'ok', 190) }),
      ),
    ),
  ],
}));

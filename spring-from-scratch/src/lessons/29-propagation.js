/* 29 Propagation: what happens when a transactional method calls another one. It joins the transaction
   that is already open, or puts it on hold and opens its own. The band of each transaction shows it. */
SPRING_LESSON('propagation', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Two methods ask for a transaction, and one calls the other. Is it one transaction or two? It decides what is left when something fails.', 'Dos métodos piden una transacción, y uno llama al otro. ¿Es una transacción o son dos? De eso depende qué queda cuando algo falla.'),

  scenes: [
    F(
      B('One transaction for both', 'Una transacción para los dos'),
      [
        M('The test charges Bruno. `charge` asks for a transaction and there is none, so its proxy opens one: the blue band. Everything written inside it has the same ending.', 'El test le cobra a Bruno. `charge` pide una transacción y no hay ninguna, así que su proxy abre una: la franja azul. Todo lo que se escribe adentro tiene el mismo final.', { go: ['charge', 'test', 'band', 'purple'], mark: ['fee:1', 'band'], at: 'band' }),
        M('The payment is written inside the band. It is yellow: it is not confirmed yet.', 'Se escribe el pago, adentro de la franja. Está en amarillo: todavía sin confirmar.', { go: ['INSERT', 'fee:3', 'payment', 'orange'], add: [['pill', 215, 284, 72, B('payment', 'pago'), 'amber']], mark: ['fee:3'], at: 'payment' }),
        M('Then `charge` calls `record`, which is in another bean and also asks for a transaction. How it asks is its propagation. This one is `REQUIRED`: there is one open, so it joins it.', 'Después `charge` llama a `record`, que está en otro bean y también pide una transacción. Cómo la pide es su propagación. Esta es `REQUIRED`: ya hay una abierta, así que se suma a ella.', { go: ['record', 'fee:4', 'audit', 'purple'], add: [['pill', 370, 284, 90, B('audit', 'auditoría'), 'amber']], mark: ['log:1'], at: 'audit' }),
        M('The card is declined, and the exception leaves `charge`. The proxy does a rollback: it undoes the whole band, and the audit row that you wanted to keep goes away too.', 'La tarjeta es rechazada, y la excepción sale de `charge`. El proxy hace un rollback: deshace la franja entera, y también se va la fila de auditoría que querías conservar.', { go: ['exception', 'card', 'end', 'red'], add: [['cross', 661, 298, 5], ['pill', 635, 248, 78, 'rollback', 'fail'], ['gone', 221, 296, 60, 5], ['gone', 376, 296, 78, 5], ['text', 578, 388, 'IllegalStateException', 11.5, 'red', 'start'], ['text', 578, 406, 'payments: 0, audit: 0', 11.5, 'ink', 'start']], mark: ['card', 'end', 'payment', 'audit', 'out'], at: 'payment' }),
      ],
      B('`REQUIRED` is the default: join the transaction that is open, or open one if there is none. Whoever joins shares the ending, and that goes both ways: a failure in `record` also condemns the payment.', '`REQUIRED` es lo que vale por defecto: sumarse a la transacción abierta, o abrir una si no hay. Quien se suma comparte el final, y vale para los dos lados: una falla en `record` también condena al pago.'),
    ),
    F(
      B('A transaction of its own', 'Una transacción propia'),
      [
        M('The same charge, with the payment already written, and another audit log. Its `record` asks for `REQUIRES_NEW`: always a transaction of its own, whether there is one open or not.', 'El mismo cobro, con el pago ya escrito, y otro registro de auditoría. Su `record` pide `REQUIRES_NEW`: siempre una transacción propia, haya o no una abierta.', { add: [['pill', 215, 284, 72, B('payment', 'pago'), 'amber']], mark: ['log:1'], at: 'log' }),
        M('When the call arrives, its proxy suspends the transaction of `charge`: it is still open, on hold. And it opens a second one.', 'Cuando llega la llamada, su proxy suspende la transacción de `charge`: sigue abierta, en espera. Y abre una segunda.', { go: ['record', 'fee:4', 'band2', 'purple'], mark: ['wait', 'band2'], at: 'wait' }),
        M('The audit row is written, `record` ends, and its transaction ends with a commit. That row is already saved, and the first transaction goes on where it was.', 'Se escribe la fila de auditoría, `record` termina, y su transacción termina con un commit. Esa fila ya quedó guardada, y la primera transacción sigue donde estaba.', { go: ['commit', 'audit', 'end2', 'green'], add: [['pill', 305, 374, 90, B('audit', 'auditoría'), 'mint'], ['pill', 464, 338, 78, 'commit', 'mint']], mark: ['end2', 'audit'], at: 'band2' }),
        M('Now the card is declined. The rollback undoes the first band, with its payment. It does not reach the second one, which had already ended.', 'Ahora la tarjeta es rechazada. El rollback deshace la primera franja, con su pago. A la segunda no llega: ya había terminado.', { go: ['exception', 'card', 'end', 'red'], add: [['cross', 661, 298, 5], ['pill', 635, 248, 78, 'rollback', 'fail'], ['gone', 221, 296, 60, 5], ['text', 578, 388, 'IllegalStateException', 11.5, 'red', 'start'], ['text', 578, 406, 'payments: 0, audit: 1', 11.5, 'ink', 'start']], mark: ['payment', 'end', 'audit', 'out'], at: 'payment' }),
      ],
      B('Two transactions, two endings. But the exceptions still travel: if `record` fails and `charge` does not catch it, the exception goes through both. And while the first one waits, two connections to the database are in use.', 'Dos transacciones, dos finales. Pero las excepciones siguen viajando: si `record` falla y `charge` no la atrapa, la excepción atraviesa los dos. Y mientras la primera espera, hay dos conexiones a la base en uso.'),
    ),
    F(
      B('The propagation that nobody read', 'La propagación que nadie leyó'),
      [
        M('Somebody put both methods in one class, `FeeDesk`. `record` still asks for `REQUIRES_NEW`, on its line.', 'Alguien juntó los dos métodos en una clase, `FeeDesk`. `record` sigue pidiendo `REQUIRES_NEW`, en su línea.', { mark: ['fee:7', 'fee:8'], at: 'fee' }),
        M('The test calls `charge` through the proxy, which opens the transaction, and the payment is written.', 'El test llama a `charge` a través del proxy, que abre la transacción, y se escribe el pago.', { go: ['charge', 'test', 'desk', 'purple'], add: [['pill', 215, 318, 72, B('payment', 'pago'), 'amber']], mark: ['ring', 'band'], at: 'ring' }),
        M('But `charge` calls `this.record`. That call stays inside the object, and only the proxy reads the annotation. The second transaction is never opened.', 'Pero `charge` llama a `this.record`. Esa llamada queda adentro del objeto, y el que lee la anotación es el proxy. La segunda transacción no se abre nunca.', { go: ['this.record', 'desk', [630, 210], 'purple'], mark: ['fee:4', 'band2'], at: 'band2' }),
        M('So the audit row is written in the only band there is. The card is declined, and the row is lost with the payment.', 'Entonces la fila de auditoría se escribe en la única franja que hay. La tarjeta es rechazada, y la fila se pierde con el pago.', { go: ['exception', 'card', 'end', 'red'], add: [['pill', 370, 318, 90, B('audit', 'auditoría'), 'amber'], ['cross', 661, 332, 5], ['pill', 635, 282, 78, 'rollback', 'fail'], ['gone', 221, 330, 60, 5], ['gone', 376, 330, 78, 5], ['text', 578, 410, 'IllegalStateException', 11.5, 'red', 'start'], ['text', 578, 428, 'payments: 0, audit: 0', 11.5, 'ink', 'start']], mark: ['end', 'payment', 'audit', 'out'], at: 'payment' }),
      ],
      B('The propagation is an instruction for the proxy. In a call within the same class there is no proxy, so there is no error either: the annotation is there and does nothing. If `record` needs its own transaction, put it in another bean.', 'La propagación es una instrucción para el proxy. En una llamada dentro de la misma clase no hay proxy, y tampoco hay error: la anotación está y no hace nada. Si `record` necesita su propia transacción, ponelo en otro bean.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const fails = step < 2 ? k.value('fails', 'card') : 'card';
    const via = step === 2 ? k.value('via', 'self') : 'bean';
    // A state that the reader chooses is drawn as it ends; the first one, before its beats.
    const before = !((step < 2 ? 'fails' : 'via') in k.state);
    const self = via === 'self';
    const two = step === 1 || (step === 2 && !self); // two transactions, or only one
    const logFails = fails === 'log', cardFails = fails === 'card';
    // What is left of each row.
    const paid = fails === 'none' || (logFails && two);
    const logged = fails === 'none' || (cardFails && two);
    const claim = self
      ? t('A call to this opens nothing.', 'Una llamada a this no abre nada.')
      : before
        ? step === 0 ? t('Two methods ask for a transaction.', 'Dos métodos piden una transacción.') : t('record asks for a transaction of its own.', 'record pide una transacción propia.')
        : !two
          ? (fails === 'none' ? t('One transaction: both rows stay.', 'Una transacción: quedan las dos filas.') : t('One transaction: no row stays.', 'Una transacción: no queda ninguna fila.'))
          : fails === 'none' ? t('Two transactions: both rows stay.', 'Dos transacciones: quedan las dos filas.')
            : logFails ? t('Two transactions: the payment stays.', 'Dos transacciones: queda el pago.') : t('Two transactions: the audit row stays.', 'Dos transacciones: queda la auditoría.');
    let s = k.heading(t('PROPAGATION', 'PROPAGACIÓN'), claim) + k.moment('call');
    const names = { charge: t('Where charge asks for its transaction.', 'Donde charge pide su transacción.'), record: t('Where record says how it asks for its transaction.', 'Donde record dice cómo pide su transacción.') };

    // ---- the code
    if (self) {
      s += k.code('fee', 35, 90, 315, 'FeeDesk.java', ['@Transactional', 'void charge(String member) {', '  insertPayment(member);', '  this.record(member);', '  chargeCard(member);', '}', '@Transactional(propagation = REQUIRES_NEW)', 'void record(String member) { ... }'], {
        info: t('Both methods in one class, shortened.', 'Los dos métodos en una clase, abreviados.'),
        lines: { 1: names.charge, 4: t('this is the object itself, not its proxy.', 'this es el propio objeto, no su proxy.'), 7: t('Nobody reads this line when the call comes from the same object.', 'Nadie lee esta línea cuando la llamada viene del mismo objeto.') },
      });
    } else {
      const catches = logFails;
      s += k.code('fee', 35, 90, catches ? 268 : 250, 'FeeService.java', catches
        ? ['@Transactional', 'void chargeEvenIfLogFails(...) {', '  insertPayment(member);', '  try { audit.record(member); }', '  catch (DataAccessException e) {}', '  chargeCard(member);', '}']
        : ['@Transactional', 'void charge(String member) {', '  insertPayment(member);', '  audit.record(member);', '  chargeCard(member);', '}'], {
        info: t('Writes the payment, writes the audit row and charges the card. Shortened.', 'Escribe el pago, escribe la fila de auditoría y le cobra a la tarjeta. Abreviado.'),
        lines: { 1: names.charge },
      });
      if (step < 2) {
        s += k.code('log', 395, 90, 330, two ? 'SeparateAuditLog.java' : 'JoinedAuditLog.java', [two ? '@Transactional(propagation = REQUIRES_NEW)' : t('@Transactional  // REQUIRED, the default', '@Transactional  // REQUIRED, por defecto'), 'void record(String member) {', '  insertAudit(member);', '}'], {
          info: t('The audit log, in another bean. Shortened.', 'El registro de auditoría, en otro bean. Abreviado.'),
          lines: { 1: names.record },
        });
        s += k.call(catches ? 307 : 289, 176, 390, 176);
      }
    }

    // ---- who calls, and the proxies in the third scene
    const y = step === 2 ? 296 : 262, y2 = step === 2 ? 374 : 352;
    const who = { info: t('Who calls. It has the proxy, not the object.', 'Quien llama. Tiene el proxy, no el objeto.') };
    const sub = logFails ? '"Maximiliano"' : fails === 'none' ? 'charge("Ana")' : 'charge("Bruno")';
    if (step < 2) {
      s += k.caller('test', 35, y + 8, 140, t('a test', 'un test'), sub, who);
      s += k.call(177, y + 33, 202, y + 33);
    } else {
      s += k.caller('test', 372, self ? 139 : 126, 135, t('a test', 'un test'), sub, who);
      const kind = 'CGLIB proxy', about = t('The proxy: it reads the annotation, and opens and closes the transaction.', 'El proxy: lee la anotación, y abre y cierra la transacción.');
      if (self) {
        s += k.ring('ring', 535, 108, 190, 150, kind, { info: about });
        s += k.bean('desk', 555, 140, 150, 'feeDesk', 'FeeDesk', { h: 48, info: t('Your object. Its calls to this do not leave it.', 'Tu objeto. Sus llamadas a this no salen de él.') });
        s += k.call(509, 164, 551, 164);
        s += k.route([[600, 190], [600, 210], [660, 210], [660, 191]], C.purple);
        s += k.mono(630, 230, 'this.record(...)', 11.5, C.purple, 'middle', 'font-weight="700"');
      } else {
        s += k.ring('ring', 535, 108, 190, 72, kind, { info: about });
        s += k.bean('desk', 555, 134, 150, 'feeService', '', { h: 32, info: t('Your object. The audit log is another bean.', 'Tu objeto. El registro de auditoría es otro bean.') });
        s += k.ring('ring2', 535, 204, 190, 72, 'JDK dynamic proxy', { info: about });
        s += k.bean('log', 555, 230, 150, 'auditLog', '', { h: 32, info: t('Another bean, with its own proxy: this one does read REQUIRES_NEW.', 'Otro bean, con su propio proxy: este sí lee REQUIRES_NEW.') });
        s += k.call(509, 151, 551, 151);
        s += k.call(701, 168, 701, 226);
      }
    }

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
    const left = (good) => (before ? '' : good ? 'commit' : 'rollback');
    const ended = t('The end of the transaction: a commit confirms what was written in it, a rollback undoes it.', 'El final de la transacción: un commit confirma lo que se escribió en ella, un rollback lo deshace.');
    const auditInfo = logFails ? t('The name does not fit in the column: this INSERT fails.', 'El nombre no entra en la columna: este INSERT falla.') : t('The row of the audit log.', 'La fila del registro de auditoría.');
    const audit = (x, top) => row('audit', x, top, 90, t('audit', 'auditoría'), before || logFails ? '' : logged ? 'kept' : 'gone', auditInfo) + (logFails ? k.cross(x + 82, top + 14, 5) : '');
    s += band('band', 205, y, 520, 66, t('transaction of charge', 'transacción de charge'), t('The transaction that the proxy opened for charge, from its beginning to its end.', 'La transacción que el proxy abrió para charge, desde su principio hasta su final.'));
    s += row('payment', 215, y + 22, 72, t('payment', 'pago'), before ? '' : paid ? 'kept' : 'gone', t('The row of the payment. Yellow is written and not confirmed yet; green, confirmed.', 'La fila del pago. Amarillo es escrito y sin confirmar; verde, confirmado.'));
    if (two) {
      s += hold('wait', 293, y + 22, 261, 30);
      s += band('band2', 293, y2, 261, 66, t('transaction of record', 'transacción de record'), t('A second transaction, only for record.', 'Una segunda transacción, solo para record.'));
      s += audit(305, y2 + 22);
      s += end('end2', 554, y2, left(!logFails), ended);
    } else {
      s += k.line(291, y + 36, 364, y + 36, C.blue) + k.line(464, y + 36, 574, y + 36, C.blue);
      s += audit(370, y + 22);
      if (logFails) s += k.txt(415, y + 84, t('marked: it can only end in rollback', 'marcada: solo puede terminar en rollback'), 11.5, C.red, 'middle', 'font-weight="600"');
      if (self) {
        s += band('band2', 293, y2, 261, 66, t('transaction of record', 'transacción de record'), t('The transaction that record asks for. Nobody opens it.', 'La transacción que pide record. No la abre nadie.'), true);
        s += k.txt(423, y2 + 41, t('it is never opened', 'no se abre nunca'), 12.5, C.muted, 'middle', 'font-weight="600"');
      }
    }
    s += k.box(580, y + 21, 90, 31, t('card', 'tarjeta'), '', C.ink, 'card', cardFails ? t('The card reader. It declines the card of Bruno with an exception.', 'El lector de tarjetas. Rechaza la de Bruno con una excepción.') : t('The card is accepted.', 'La tarjeta es aceptada.'));
    if (cardFails && !before) s += k.cross(661, y + 36, 5);
    s += end('end', 725, y, left(paid), ended);

    // ---- what is left, when the call ends
    s += piece('out', t('in the end', 'al final'), t('What the test receives, and the rows that are left in each table.', 'Lo que recibe el test, y las filas que quedan en cada tabla.'), `<rect x="566" y="${y2}" width="159" height="66" rx="8" fill="${C.white}" stroke="${C.line}" stroke-width="1.5"/>${k.txt(578, y2 + 17, t('IN THE END', 'AL FINAL'), 10, C.muted, 'start', 'letter-spacing="1.2" font-weight="700"')}`);
    if (!before) {
      if (cardFails || (logFails && !two)) s += k.txt(578, y2 + 36, cardFails ? 'IllegalStateException' : 'UnexpectedRollback...', 11.5, C.red);
      s += k.txt(578, y2 + 54, `payments: ${paid ? 1 : 0}, audit: ${logged ? 1 : 0}`, 11.5, C.ink);
    }

    if (step < 2) k.toggle('fails', 'What fails', 'Qué falla', [['card', 'the card, in charge', 'la tarjeta, en charge'], ['log', 'record, and charge catches it', 'record, y charge atrapa la excepción'], ['none', 'nothing', 'nada']], fails);
    else k.toggle('via', 'Where record is', 'Dónde está record', [['self', 'in the same class', 'en la misma clase'], ['bean', 'in another bean', 'en otro bean']], via);
    return s;
  },

  experiment: B('In the first two scenes, change what fails. With one transaction, can one row stay when the other one is lost?', 'En las dos primeras escenas, cambiá lo que falla. Con una sola transacción, ¿puede quedar una fila cuando se pierde la otra?'),

  lab: [
    {
      title: B('Two annotations, one transaction', 'Dos anotaciones, una transacción'),
      text: B('`charge` writes a payment, asks `AuditLog` to write down the attempt, and charges the card. Both methods have `@Transactional`. `Transactions.current()` says in which transaction the code is running: Spring gives it the name of the method that opened it.', '`charge` escribe un pago, le pide a `AuditLog` que anote el intento, y le cobra a la tarjeta. Los dos métodos tienen `@Transactional`. `Transactions.current()` dice en qué transacción corre el código: Spring le pone el nombre del método que la abrió.'),
      open: ['FeeService.java', 'JoinedAuditLog.java', 'JoinedConfig.java'],
      predict: B('Which name will `record` print: its own, or `charge`?', '¿Qué nombre va a imprimir `record`: el suyo, o el de `charge`?'),
      scene: 0,
      run: 'joins',
      see: [T('Both lines say `charge`, and the two rows are there.', 'El de `charge`, en las dos líneas. Y están las dos filas.', 'charge runs in: FeeService.charge', 'record runs in: FeeService.charge', 'payments: 1, audit: 1')],
      why: B('`@Transactional` with nothing in brackets has the propagation `REQUIRED`. The proxy of `record` found a transaction open and joined it, so there was only one commit, at the end of `charge`.', '`@Transactional` sin nada entre paréntesis tiene la propagación `REQUIRED`. El proxy de `record` encontró una transacción abierta y se sumó a ella, así que hubo un solo commit, al final de `charge`.'),
      limit: B('When everything goes well, one transaction or two leave the same rows. The difference appears with a failure.', 'Cuando todo sale bien, una transacción o dos dejan las mismas filas. La diferencia aparece con una falla.'),
    },
    {
      title: B('The card is declined', 'La tarjeta es rechazada'),
      text: B('`CardReader` declines the card of Bruno with an exception, after the payment and the audit row were written. The club wants to know that somebody tried.', '`CardReader` rechaza la tarjeta de Bruno con una excepción, cuando el pago y la fila de auditoría ya se escribieron. El club quiere saber que alguien lo intentó.'),
      open: ['CardReader.java', 'FeeService.java'],
      predict: B('`record` ended well, before the failure. Will its row still be there?', '`record` terminó bien, antes de la falla. ¿Va a seguir estando su fila?'),
      scene: 0,
      run: 'joinedCardFails',
      see: [T('No row in either table.', 'Ninguna fila en ninguna de las dos tablas.', 'charge runs in: FeeService.charge', 'record runs in: FeeService.charge', 'the test receives: IllegalStateException', 'payments: 0, audit: 0')],
      why: B('`record` had ended, but the transaction had not: it belongs to `charge`, and it ended with a rollback. A rollback undoes everything that was written in the transaction, by whatever method.', '`record` había terminado, pero la transacción no: es de `charge`, y terminó con un rollback. Un rollback deshace todo lo que se escribió en la transacción, sea de qué método sea.'),
      limit: B('This is what you want for most pairs of writes. It is only a problem here because the audit row has to outlive the failure.', 'Esto es lo que querés para casi cualquier par de escrituras. Acá es un problema solo porque la fila de auditoría tiene que sobrevivir a la falla.'),
    },
    {
      title: B('A transaction of its own', 'Una transacción propia'),
      text: B('`SeparateAuditLog` is the same class with `REQUIRES_NEW`, and `SeparateConfig` puts it in the container. Compare the two classes: `FeeService` does not change.', '`SeparateAuditLog` es la misma clase con `REQUIRES_NEW`, y `SeparateConfig` la pone en el contenedor. Compará las dos clases: `FeeService` no cambia.'),
      open: ['SeparateAuditLog.java', 'SeparateConfig.java'],
      predict: B('What will the second line say now, and what will be left in each table?', '¿Qué va a decir ahora la segunda línea, y qué va a quedar en cada tabla?'),
      scene: 1,
      run: 'separateCardFails',
      see: [T('Two names, so two transactions. The payment is gone, and the attempt is written down.', 'Dos nombres, o sea dos transacciones. El pago no está, y el intento quedó anotado.', 'charge runs in: FeeService.charge', 'record runs in: SeparateAuditLog.record', 'the test receives: IllegalStateException', 'payments: 0, audit: 1')],
      why: B('The transaction of `record` ended with its commit before the card was declined. The rollback of `charge` only undoes what was written in its own transaction.', 'La transacción de `record` terminó con su commit antes de que rechazaran la tarjeta. El rollback de `charge` solo deshace lo que se escribió en su propia transacción.'),
      limit: B('It has a price: while `charge` waits it keeps its connection, and `record` takes another one. With many calls at once, a small pool of connections can run out, with everybody waiting for the second one.', 'Tiene un precio: mientras `charge` espera conserva su conexión, y `record` toma otra. Con muchas llamadas a la vez, un pool de conexiones chico se puede agotar, con todos esperando la segunda.'),
      change: {
        text: B('In `SeparateAuditLog`, leave `@Transactional` alone, without its propagation, and run it again.', 'En `SeparateAuditLog`, dejá `@Transactional` solo, sin su propagación, y volvé a correr.'),
        result: B('The second line says `FeeService.charge` and the last one, `payments: 0, audit: 0`: there is one transaction again. It ends with `FAILED`, because the assertion expected the audit row.', 'La segunda línea dice `FeeService.charge` y la última, `payments: 0, audit: 0`: vuelve a haber una sola transacción. Termina con `FAILED`, porque la aserción esperaba la fila de auditoría.'),
        covered: 'joinedCardFails',
      },
    },
    {
      title: B('The log fails, and you catch the exception', 'Falla el registro, y atrapás la excepción'),
      text: B('Now `record` fails. To the tables of the club, `audit.sql` adds what this lab needs: the table `audit`, with room for 10 letters, and a new member, Maximiliano, who has 11. `chargeEvenIfLogFails` catches that exception, so as not to lose a payment because of a log. The audit log uses `REQUIRED` again.', 'Ahora falla `record`. A las tablas del club, `audit.sql` les agrega lo que este laboratorio necesita: la tabla `audit`, con lugar para 10 letras, y un socio nuevo, Maximiliano, que tiene 11. `chargeEvenIfLogFails` atrapa esa excepción, para no perder un pago por un registro. El registro de auditoría vuelve a usar `REQUIRED`.'),
      open: ['FeeService.java', 'audit.sql'],
      predict: B('The exception was caught and `chargeEvenIfLogFails` reaches its last line. Is the payment saved?', 'La excepción se atrapó y `chargeEvenIfLogFails` llega a su última línea. ¿Se guarda el pago?'),
      scene: 0,
      run: 'joinedLogFails',
      see: [T('It is not, and the test receives an exception that nobody in the club threw.', 'No, y el test recibe una excepción que no lanzó nadie del club.', 'charge runs in: FeeService.chargeEvenIfLogFails', 'record runs in: FeeService.chargeEvenIfLogFails', 'the log failed, the charge goes on', 'the test receives: UnexpectedRollbackException', 'payments: 0, audit: 0')],
      why: B('The exception went through the proxy of `record` before it reached your `catch`. That proxy marked the transaction: it can only end in a rollback. When `chargeEvenIfLogFails` ended and its proxy asked for the commit, Spring did a rollback and said so with `UnexpectedRollbackException`.', 'La excepción pasó por el proxy de `record` antes de llegar a tu `catch`. Ese proxy marcó la transacción: solo puede terminar en rollback. Cuando `chargeEvenIfLogFails` terminó y su proxy pidió el commit, Spring hizo un rollback y lo avisó con `UnexpectedRollbackException`.'),
      limit: B('An unchecked exception, like this one, marks the transaction when it goes through a proxy. If you throw it and catch it inside the same method, it marks nothing.', 'Una excepción sin chequear, como esta, marca la transacción cuando atraviesa un proxy. Si la lanzás y la atrapás adentro del mismo método, no marca nada.'),
    },
    {
      title: B('The same failure, with two transactions', 'La misma falla, con dos transacciones'),
      text: B('The same call, for the same Maximiliano, with the audit log that has its own transaction.', 'La misma llamada, para el mismo Maximiliano, con el registro de auditoría que tiene su propia transacción.'),
      open: ['PropagationTest.java', 'FeeService.java'],
      predict: B('Which of the two transactions is marked this time?', '¿Cuál de las dos transacciones queda marcada esta vez?'),
      scene: 1,
      run: 'separateLogFails',
      see: [T('Only the transaction of `record`. The payment is saved, and the test receives no exception.', 'Solo la de `record`. El pago se guarda, y el test no recibe ninguna excepción.', 'charge runs in: FeeService.chargeEvenIfLogFails', 'record runs in: SeparateAuditLog.record', 'the log failed, the charge goes on', 'payments: 1, audit: 0')],
      why: B('The proxy of `record` did the rollback of its own transaction and let the exception go on. The first transaction was on hold, without a mark. When it resumed, it ended with a commit.', 'El proxy de `record` hizo el rollback de su propia transacción y dejó seguir la excepción. La primera transacción estaba en espera, sin ninguna marca. Cuando siguió, terminó con un commit.'),
      limit: B('`REQUIRES_NEW` separates the transactions, not the exceptions. The `catch` is still needed.', '`REQUIRES_NEW` separa las transacciones, no las excepciones. El `catch` sigue haciendo falta.'),
      change: {
        text: B('In this experiment, call `charge` instead of `chargeEvenIfLogFails`: it has no `catch`. Run it again.', 'En este experimento, llamá a `charge` en lugar de `chargeEvenIfLogFails`: no tiene `catch`. Volvé a correr.'),
        result: B('It ends with `FAILED`, with the exception of the database in sight. Nobody caught it, so it went through both proxies, and each one did its own rollback: neither row is saved.', 'Termina con `FAILED`, con la excepción de la base a la vista. Nadie la atrapó, así que atravesó los dos proxies, y cada uno hizo su propio rollback: no se guarda ninguna de las dos filas.'),
        covered: 'separateNotCaught',
      },
    },
    {
      title: B('In the same class', 'En la misma clase'),
      text: B('`FeeDesk` has `charge` and `record` together, and `record` asks for `REQUIRES_NEW`. The card of Bruno is declined again. In your IDE, put a breakpoint inside `record`, in `FeeDesk`, and look at the stack of calls when it stops.', '`FeeDesk` tiene `charge` y `record` juntos, y `record` pide `REQUIRES_NEW`. La tarjeta de Bruno vuelve a ser rechazada. En tu IDE, poné un breakpoint adentro de `record`, en `FeeDesk`, y mirá la pila de llamadas cuando se detenga.'),
      open: ['FeeDesk.java', 'PropagationTest.java'],
      predict: B('Will the audit row be left, as in `separateCardFails`?', '¿Va a quedar la fila de auditoría, como en `separateCardFails`?'),
      scene: 2,
      run: 'selfCall',
      see: [
        T('No. `record` runs in the transaction of `charge`.', 'No. `record` corre en la transacción de `charge`.', 'charge runs in: FeeDesk.charge', 'record runs in: FeeDesk.charge', 'the test receives: IllegalStateException', 'payments: 0, audit: 0'),
        I('In the stack, right below `record` is `charge`: there is nothing of Spring between them that could open a transaction.', 'En la pila, justo debajo de `record` está `charge`: entre los dos no hay nada de Spring que pueda abrir una transacción.'),
      ],
      why: B('The call goes to `this`, not to the proxy, and only the proxy reads the propagation. `record` ran as one more piece of `charge`.', 'La llamada va a `this`, no al proxy, y el proxy es el que lee la propagación. `record` corrió como un pedazo más de `charge`.'),
      limit: B('It did not join, as `REQUIRED` does: nobody read its annotation. The rows are the same here, but the next change shows the difference.', 'No es que se haya sumado, como hace `REQUIRED`: nadie leyó su anotación. Acá las filas son las mismas, pero el cambio que sigue muestra la diferencia.'),
      change: {
        text: B('In `FeeDesk`, delete the `@Transactional` of `charge`, but not the one on `record`. Run it again.', 'En `FeeDesk`, borrá el `@Transactional` de `charge` y dejá el de `record`. Volvé a correr.'),
        result: B('Both lines say `no transaction`, and it prints `payments: 1, audit: 1`: Bruno has a payment, and his card was declined. It ends with `FAILED`. The annotation of `record` alone opened nothing.', 'Las dos líneas dicen `no transaction`, e imprime `payments: 1, audit: 1`: Bruno tiene un pago, y su tarjeta fue rechazada. Termina con `FAILED`. La anotación de `record`, sola, no abrió nada.'),
        covered: 'selfCallAlone',
      },
    },
    {
      title: B('The seven values', 'Los siete valores'),
      text: B('There are five more values. `SevenWays` has one method for each of the seven, and each method says what it has when it runs. The experiment calls them twice: without a transaction, and from another bean that has one open.', 'Hay cinco valores más. `SevenWays` tiene un método para cada uno de los siete, y cada método dice qué tiene cuando corre. El experimento los llama dos veces: sin una transacción, y desde otro bean que tiene una abierta.'),
      open: ['SevenWays.java', 'PropagationTest.java'],
      predict: B('Two of them end in an exception, each one in a different column. By their names, which ones?', 'Dos terminan en una excepción, cada uno en una columna distinta. Por el nombre, ¿cuáles?'),
      scene: 1,
      run: 'sevenWays',
      see: [T('`MANDATORY`, when there is none, and `NEVER`, when there is one.', '`MANDATORY`, cuando no hay ninguna, y `NEVER`, cuando hay una.', 'propagation    without one  with one', 'REQUIRED       opens one    joins', 'REQUIRES_NEW   opens one    opens one', 'SUPPORTS       none         joins', 'MANDATORY      exception    joins', 'NOT_SUPPORTED  none         none', 'NEVER          none         exception', 'NESTED         opens one    savepoint')],
      why: B('`SUPPORTS` takes what there is. `MANDATORY` demands one and `NEVER` rejects it, both with `IllegalTransactionStateException`. `NOT_SUPPORTED` suspends the one that is open and runs without any. `NESTED` stays in the same transaction, but sets a savepoint: a point to go back to, without undoing what came before.', '`SUPPORTS` toma lo que haya. `MANDATORY` exige una y `NEVER` la rechaza, los dos con `IllegalTransactionStateException`. `NOT_SUPPORTED` suspende la que está abierta y corre sin ninguna. `NESTED` sigue en la misma transacción, pero marca un savepoint: un punto al que volver, sin deshacer lo anterior.'),
      limit: B('`NESTED` is not `REQUIRES_NEW`: if the outer transaction ends in a rollback, the nested part goes with it. And it depends on the transaction manager: the `DataSourceTransactionManager` of this lab supports it, and others may not.', '`NESTED` no es `REQUIRES_NEW`: si la transacción de afuera termina en rollback, la parte anidada se va con ella. Y depende del transaction manager: el `DataSourceTransactionManager` de este laboratorio lo permite, y otros pueden no hacerlo.'),
    },
  ],

  takeaway: B(
    'Propagation says what a transactional method does with the transaction that is already open. With `REQUIRED`, the default, it joins it, and everything has one ending. With `REQUIRES_NEW` it suspends it and opens its own, with its own commit. The proxy reads it, so a call to `this` opens nothing.',
    'La propagación dice qué hace un método transaccional con la transacción que ya está abierta. Con `REQUIRED`, lo que vale por defecto, se suma, y todo tiene un solo final. Con `REQUIRES_NEW` la suspende y abre la suya, con su propio commit. La lee el proxy: una llamada a `this` no abre nada.',
  ),

  source: ['Spring Framework 5.3 · Transaction Propagation', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/data-access.html#tx-propagation'],

  terms: [
    {
      id: 'propagation',
      short: B('What a transactional method does when it is called: join the transaction that is open, open its own, or work without one.', 'Qué hace un método transaccional cuando lo llaman: sumarse a la transacción abierta, abrir la suya, o trabajar sin ninguna.'),
      more: B('It is written in the annotation, `@Transactional(propagation = ...)`, and the method that is called chooses it, not its caller. It has seven values; `REQUIRED` is the default.', 'Se escribe en la anotación, `@Transactional(propagation = ...)`, y la elige el método al que llaman, no el que llama. Tiene siete valores; `REQUIRED` es el que vale por defecto.'),
      match: { en: ['propagation'], es: ['propagación'] },
      see: ['transaction', 'self-invocation'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('A method with the propagation `REQUIRED` is called from another bean, which already has a transaction open. What does it do?', 'A un método con la propagación `REQUIRED` lo llaman desde otro bean, que ya tiene una transacción abierta. ¿Qué hace?'),
      [
        B('It suspends the open one, and works in another until it returns', 'Suspende la que está abierta, y trabaja en otra hasta que vuelve'),
        B('It works in the open one, and both share the same ending', 'Trabaja en la que está abierta, y los dos comparten el final'),
        B('It opens one inside the other, which can be undone separately', 'Abre una adentro de la otra, que se puede deshacer por separado'),
      ],
      1,
      B('`REQUIRED` asks for a transaction, not for a new one. If there is one, it joins it: there is a single commit or a single rollback, for everything that both methods wrote.', '`REQUIRED` pide una transacción, no una nueva. Si hay una, se suma: hay un solo commit o un solo rollback, para todo lo que escribieron los dos métodos.'),
      [
        B('That is `REQUIRES_NEW`. In `joins`, both lines printed the name of the same transaction.', 'Eso es `REQUIRES_NEW`. En `joins`, las dos líneas imprimieron el nombre de la misma transacción.'),
        null,
        B('That resembles `NESTED`, with its savepoint. With `REQUIRED`, in `joinedCardFails`, nothing could be saved separately.', 'Eso se parece a `NESTED`, con su savepoint. Con `REQUIRED`, en `joinedCardFails`, no se pudo salvar nada por separado.'),
      ],
      tip(
        2,
        at('Ana is on her way to the club in a taxi.', 'Ana va para el club en un taxi.', { taxi: P.L(90, 60, 200, 84), name: P.X(190, 48, 'taxi', 'hot'), ana: P.R(110, 88, 'Ana', 'gold', 70), way: P.A(300, 102, 480, 102), club: P.B(490, 72, 100, 60, 'club') }),
        at('Bruno is going too. His rule: if a taxi is passing, get in; if not, call one.', 'Bruno también va. Su regla: si pasa un taxi, subirse; si no, llamar a uno.', { bruno: P.R(355, 140, 'Bruno', 'gold', 70), ...P.Q(['How many taxis are there? And if one gets a flat tyre?', '¿Cuántos taxis hay? ¿Y si se pincha una rueda?'], 'hot', 210) }),
        at('Only one, with both inside: either both arrive or neither does. The taxi is the transaction, and the rule of Bruno is REQUIRED.', 'Uno solo, con los dos adentro: o llegan los dos, o no llega ninguno. El taxi es la transacción, y la regla de Bruno es REQUIRED.', { bruno: P.R(200, 88, 'Bruno', 'gold', 70), name: P.X(190, 48, ['one transaction', 'una transacción'], 'ok'), ...P.Q(['one trip, one ending', 'un viaje, un final'], 'ok', 210) }),
      ),
    ),
    Q(
      B('`book` saves a booking and calls `notify`, of another bean, which saves a notice with `REQUIRES_NEW`. `notify` ends well. Then `book` ends in a `RuntimeException`. What is left in the database?', '`book` guarda una reserva y llama a `notify`, de otro bean, que guarda un aviso con `REQUIRES_NEW`. `notify` termina bien. Después `book` termina en una `RuntimeException`. ¿Qué queda en la base?'),
      [
        B('Only the notice', 'Solo el aviso'),
        B('Neither of the two', 'Ninguno de los dos'),
        B('Only the booking', 'Solo la reserva'),
      ],
      0,
      B('The notice was written in its own transaction, which ended with a commit when `notify` returned. The rollback of `book` undoes the booking, and does not reach the notice.', 'El aviso se escribió en su propia transacción, que terminó con un commit cuando `notify` volvió. El rollback de `book` deshace la reserva, y no llega al aviso.'),
      [
        null,
        B('That would be so with `REQUIRED`, with everything in one transaction. Look at when the transaction of `notify` ended.', 'Eso sería así con `REQUIRED`, con todo en una transacción. Mirá cuándo terminó la de `notify`.'),
        B('It is the other way around: the exception leaves `book`, so its transaction ends in a rollback, not the one that `notify` opened.', 'Es al revés: la excepción sale de `book`, así que la transacción que termina en rollback es la de `book`.'),
      ],
      tip(
        2,
        at('You are filling in a long form, in pencil. The phone rings: you put it aside, without finishing it.', 'Estás llenando un formulario largo, en lápiz. Suena el teléfono: lo dejás a un lado, sin terminar.', { form: P.B(60, 60, 220, 80, ['form', 'formulario'], 'hot', ['half done', 'a medio llenar']), phone: P.R(400, 40, ['the phone', 'el teléfono'], 'gold', 110) }),
        at('You write down the call in the book of messages, in ink, and close it. Back to the form, you make a mistake and tear it up.', 'Anotás la llamada en el cuaderno de mensajes, con tinta, y lo cerrás. Volvés al formulario, te equivocás y lo rompés.', { phone: null, book: P.B(360, 60, 220, 80, ['book of messages', 'cuaderno'], '', ['closed', 'cerrado']), form: P.B(60, 60, 220, 80, ['form', 'formulario'], 'bad', ['torn up', 'roto']), ...P.Q(['What do you find on the table tomorrow?', '¿Qué encontrás mañana en la mesa?'], 'hot', 190) }),
        at('The book, with the call in it. Tearing up the form did not touch it: it was already closed. The form is the first transaction; the book is the second one, opened with REQUIRES_NEW.', 'El cuaderno, con la llamada anotada. Romper el formulario no lo tocó: ya estaba cerrado. El formulario es la primera transacción, y el cuaderno es la de REQUIRES_NEW.', { form: P.B(60, 60, 220, 80, 'rollback', 'dim'), book: P.B(360, 60, 220, 80, 'commit', 'ok'), ...P.Q(['two endings, each one on its own', 'dos finales, cada uno por su lado'], 'ok', 190) }),
      ),
    ),
    Q(
      B('`charge` and `record` share a transaction, with `REQUIRED`, and are in different beans. `record` ends in a `RuntimeException`, `charge` catches it and ends normally. What happens?', '`charge` y `record` comparten una transacción, con `REQUIRED`, y están en beans distintos. `record` termina en una `RuntimeException`, `charge` la atrapa y termina normalmente. ¿Qué pasa?'),
      [
        B('What `charge` wrote is saved, because the exception was caught before leaving it', 'Lo que escribió `charge` se guarda, porque la excepción se atrapó antes de salir de él'),
        B('Nothing is saved, and whoever called `charge` receives another exception', 'No se guarda nada, y quien llamó a `charge` recibe otra excepción'),
        B('Nothing is saved, and whoever called `charge` does not find out', 'No se guarda nada, y quien llamó a `charge` no se entera'),
      ],
      1,
      B('The proxy of `record` saw the exception first and marked the only transaction there is. The commit of `charge` becomes a rollback, and Spring says so with `UnexpectedRollbackException`.', 'El proxy de `record` vio primero la excepción y marcó la única transacción que hay. El commit de `charge` se convierte en un rollback, y Spring lo avisa con `UnexpectedRollbackException`.'),
      [
        B('Before your `catch`, the exception went through the proxy of `record`, which works on the same transaction. See `joinedLogFails`.', 'Antes de tu `catch`, la excepción pasó por el proxy de `record`, que trabaja sobre la misma transacción. Mirá `joinedLogFails`.'),
        null,
        B('Spring does not let a commit fail in silence: whoever called would believe that the payment was saved.', 'Spring no deja que un commit falle en silencio: quien llamó creería que el pago quedó guardado.'),
      ],
      tip(
        2,
        at('For the dinner of the club there is one pot. The assistant drops the whole salt shaker into it.', 'Para la cena del club hay una sola olla. Al ayudante se le cae adentro el salero entero.', { pot: P.B(230, 60, 180, 80, ['the pot', 'la olla'], 'hot'), salt: P.R(280, 24, ['salt', 'sal'], 'bad', 80), helper: P.X(120, 105, ['the assistant', 'el ayudante'], 'dim') }),
        at('The cook says that it does not matter, adds the vegetables and sends the pot to the table.', 'El cocinero dice que no importa, agrega las verduras y manda la olla a la mesa.', { salt: P.R(240, 146, ['salt', 'sal'], 'bad', 70), veg: P.R(320, 146, ['vegetables', 'verduras'], 'ok', 80), cook: P.X(520, 105, ['the cook', 'el cocinero'], 'dim'), ...P.Q(['Does forgiving the assistant fix the stew?', '¿Perdonar al ayudante arregla el guiso?'], 'hot', 205) }),
        at('No: the pot comes back whole, vegetables included, and with a complaint. The pot is the transaction, forgiving is the catch, and the complaint is UnexpectedRollbackException.', 'No: la olla vuelve entera, con verduras y todo, y con una queja. La olla es la transacción, perdonar es el catch, y la queja es UnexpectedRollbackException.', { pot: P.B(230, 60, 180, 80, 'rollback', 'bad'), veg: P.R(320, 146, ['vegetables', 'verduras'], 'bad', 80), ...P.Q(['one pot: the salt is in everything', 'una sola olla: la sal está en todo'], 'ok', 205) }),
      ),
    ),
  ],
}));

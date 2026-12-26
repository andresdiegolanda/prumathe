/* 52 Security on the methods: the rule is written above the method of a service, and a proxy checks it,
   before the method runs or after it returns. An annotation is read only if its family is enabled. */
SPRING_LESSON('method-security', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('A rule on an address protects one door. Written above the method, it holds for whoever calls the bean, through whichever door they came.', 'Una regla sobre una dirección cuida una puerta. Escrita arriba del método, vale para quien llame al bean, venga por la puerta que venga.'),

  scenes: [
    F(
      B('A rule in front of the method', 'Una regla delante del método'),
      [
        M('Ana asks to collect a fee. `collect` has a rule written above it, so there is a proxy in front of the bean, and the call reaches the proxy first.', 'Ana pide cobrar una cuota. `collect` tiene una regla escrita arriba, así que hay un proxy delante del bean, y la llamada llega primero al proxy.', { go: ['collect', 'test', 'rule', 'purple'], mark: ['code:1', 'ring'], at: 'ring' }),
        M('The proxy needs to know who is calling. It looks in the `SecurityContext`: it is Ana, with the role `MEMBER`.', 'El proxy necesita saber quién llama. Mira en el `SecurityContext`: es Ana, con el rol `MEMBER`.', { go: ['ana: MEMBER', 'context', 'rule', 'blue'], mark: ['context'], at: 'context' }),
        M('The rule asks for `TREASURER`, and Ana does not have it. The call stops there: it does not go on to your object.', 'La regla pide `TREASURER`, y Ana no lo tiene. La llamada se frena ahí: no sigue hasta tu objeto.', { add: [['cross', 521, 230, 9]], mark: ['code:1', 'rule'], at: 'rule' }),
        M('What comes back to Ana is an `AccessDeniedException`. Not one line of `collect` ran, and nothing was collected.', 'Lo que le vuelve a Ana es una `AccessDeniedException`. No corrió ni una línea de `collect`, y no se cobró nada.', { go: ['exception', 'rule', 'test', 'red'], add: [['text', 616, 276, B('it did not run', 'no corrió'), 11.5, 'red']], mark: ['test', 'service'], at: 'test' }),
      ],
      B('The rule holds for every call that goes through the proxy: from a controller, from a test or from another bean. A call to `this`, inside the same object, does not go through it, and nobody checks it.', 'La regla vale para toda llamada que pasa por el proxy: desde un controller, un test u otro bean. Una llamada a `this`, adentro del mismo objeto, no pasa por él, y no la controla nadie.'),
    ),
    F(
      B('A rule after the method', 'Una regla después del método'),
      [
        M('Another rule: each one receives only their own receipt. Whose it is will be known when the receipt exists, so the proxy lets the call of Ana go on without checking.', 'Otra regla: cada uno recibe solo su recibo. De quién es se va a saber cuando el recibo exista, así que el proxy deja seguir la llamada de Ana sin controlar.', { go: ['issueReceipt', 'test', 'service', 'purple'], mark: ['ring'], at: 'service' }),
        M('Your method runs whole. It creates the receipt, which is Carla\'s, and keeps it in its list.', 'Tu método corre entero. Crea el recibo, que es de Carla, y lo guarda en su lista.', { add: [['pill', 540, 238, 152, B('receipts issued: 1', 'recibos emitidos: 1'), 'amber']], mark: ['service', 'code:3'], at: 'service' }),
        M('On the way back, the proxy does check. `returnObject` is what the method returned, and `authentication.name` is who called: `carla` and `ana` are not the same.', 'A la vuelta, el proxy sí controla. `returnObject` es lo que devolvió el método, y `authentication.name` es quien llamó: `carla` y `ana` no son iguales.', { go: [B('receipt', 'recibo'), 'service', 'rule', 'orange'], mark: ['code:1', 'code:2', 'rule'], at: 'rule' }),
        M('Ana receives an `AccessDeniedException` instead of the receipt. But the receipt was issued, and it is still in the list.', 'Ana recibe una `AccessDeniedException` en lugar del recibo. Pero el recibo ya se emitió, y sigue en la lista.', { go: ['exception', 'rule', 'test', 'red'], add: [['cross', 250, 294, 9]], mark: ['test'], at: [616, 252] }),
      ],
      B('`@PostAuthorize` protects what the method returns, not what the method did. If the rule can be decided with what you know before, use `@PreAuthorize`.', '`@PostAuthorize` cuida lo que el método devuelve, no lo que el método hizo. Si la regla se puede decidir con lo que se sabe antes, usá `@PreAuthorize`.'),
    ),
    F(
      B('An annotation that nobody reads', 'Una anotación que nadie lee'),
      [
        M('`OfficeService` says the same thing in three ways: only `ADMIN`. They are three families of annotations, and each one is enabled on its own. Here only the first one is.', '`OfficeService` dice lo mismo de tres maneras: solo `ADMIN`. Son tres familias de anotaciones, y cada una se habilita por su lado. Acá está habilitada solo la primera.', { mark: ['code:1', 'code:3', 'code:5', 'config:2'], at: 'config' }),
        M('Ana calls `closeMonth`. The proxy reads `@PreAuthorize`, and rejects her.', 'Ana llama a `closeMonth`. El proxy lee `@PreAuthorize`, y la rechaza.', { go: ['closeMonth', 'test', 'rule1', 'purple'], add: [['cross', 522, 192, 9]], mark: ['rule1', 'code:1'], at: 'rule1' }),
        M('She calls `changeFee`. `@Secured` is written, but nobody reads it: the call reaches your method, and Ana changes the fee.', 'Llama a `changeFee`. `@Secured` está escrita, pero nadie la lee: la llamada llega a tu método, y Ana cambia la cuota.', { go: ['changeFee', 'test', 'm2', 'purple'], add: [['call', 498, 250, 544, 250]], mark: ['m2', 'code:3', 'config:3'], at: 'm2' }),
        M('With `@RolesAllowed` the same thing happens. There was no error when starting, nor when calling: from outside, everything seems to be in order.', 'Con `@RolesAllowed` pasa lo mismo. No hubo ningún error al arrancar, ni al llamar: visto de afuera, parece todo en orden.', { go: ['removeMember', 'test', 'm3', 'purple'], add: [['call', 498, 308, 544, 308]], mark: ['m3', 'code:5', 'config:4'], at: 'm3' }),
      ],
      B('The three options of `@EnableGlobalMethodSecurity` are `false` until you say otherwise. To know that a rule works, test it with somebody whom it has to reject: with somebody it lets in, you do not notice that it is missing.', 'Las tres opciones de `@EnableGlobalMethodSecurity` valen `false` hasta que digas otra cosa. Para saber si una regla funciona, probala con alguien a quien tenga que rechazar: con alguien a quien deja pasar, no se nota que falta.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const name = t('SECURITY ON THE METHODS', 'SEGURIDAD EN LOS MÉTODOS');
    const contextInfo = t('Who is calling: the name and the role. The proxy reads it here.', 'Quién llama: el nombre y el rol. El proxy lo lee acá.');

    // The rule before the method. The third state is a call that starts inside the object.
    if (step === 0) {
      const who = k.value('who', 'ana');
      const bruno = who === 'bruno', self = who === 'self';
      let s = k.heading(name, bruno ? t('The role is the right one: the call goes on.', 'El rol es el que pide: la llamada sigue.') : self ? t('A call to this does not meet the rule.', 'Una llamada a this no se cruza con la regla.') : t('The rule is above the method, and a proxy reads it.', 'La regla va arriba del método, y la lee un proxy.')) + k.moment('call');
      s += self
        ? k.code('code', 35, 92, 290, 'FeeService.java', ['void collectBoth(a, b) {', '  this.collect(a);', '  this.collect(b);', '}'], { info: t('A method without a rule. It calls collect, which has one, on the same object.', 'Un método sin regla. Llama a collect, que tiene una, sobre el mismo objeto.') })
        : k.code('code', 35, 92, 290, 'FeeService.java', ['@PreAuthorize("hasRole(\'TREASURER\')")', 'void collect(String member)'], { info: t('The rule goes above the method. Inside the method, nobody checks anything.', 'La regla va arriba del método. Adentro del método, nadie controla nada.') });
      s += k.caller('test', 35, 205, 210, bruno ? 'Bruno' : 'Ana', self ? 'collectBoth(...)' : 'collect("Carla")', { info: t('Who calls the bean.', 'Quien llama al bean.') });
      s += k.container('container', 345, 108, 380, 226);
      s += k.ring('ring', 360, 150, 350, 160, 'CGLIB proxy', { info: t('The proxy that Spring puts in front of a bean with rules. Transactions use the same mechanism.', 'El proxy que Spring pone delante de un bean con reglas. Es el mismo mecanismo que el de las transacciones.') });
      s += k.box(378, 202, 122, 56, self ? t('no rule', 'sin regla') : t('the rule', 'la regla'), self ? 'collectBoth' : 'TREASURER?', C.blue, 'rule', self ? t('collectBoth has no annotation: there is nothing to check.', 'collectBoth no tiene ninguna anotación: no hay nada que controlar.') : t('Here the proxy compares who is calling with the annotation.', 'Acá el proxy compara a quien llama con la anotación.'));
      s += k.bean('service', 540, 202, 152, 'feeService', 'FeeService', { info: t('Your object. It does not know that there is a rule.', 'Tu objeto. No sabe que hay una regla.') });
      s += k.call(249, 230, 374, 230);
      if (bruno || self) s += k.call(504, 230, 536, 230);
      if (self) {
        s += k.route([[580, 260], [580, 280], [652, 280], [652, 262]], C.purple);
        s += k.mono(616, 298, 'this.collect(...) x 2', 11.5, C.purple, 'middle', 'font-weight="700"');
      }
      s += k.box(35, 290, 210, 52, 'SecurityContext', bruno ? 'bruno: TREASURER' : 'ana: MEMBER', C.blue, 'context', contextInfo);
      if (!self) s += k.route([[249, 322], [438, 322], [438, 262]], C.blue, true);
      if (bruno) s += k.txt(616, 276, t('it runs', 'corre'), 11.5, C.green, 'middle', 'font-weight="600"');
      k.toggle('who', 'Who calls collect', 'Quién llama a collect', [['ana', 'Ana, MEMBER', 'Ana, MEMBER'], ['bruno', 'Bruno, TREASURER', 'Bruno, TREASURER'], ['self', 'the object itself', 'el mismo objeto']], who);
      return s;
    }

    // The rule after the method: the call goes straight, and what comes back is checked.
    if (step === 1) {
      const own = k.value('owner', 'carla') === 'ana';
      let s = k.heading(name, own ? t('The receipt is hers: the proxy lets it out.', 'El recibo es de ella: el proxy lo deja salir.') : t('Your method runs first, and then the rule.', 'Primero corre tu método, y después la regla.')) + k.moment('call');
      s += k.code('code', 35, 86, 290, 'FeeService.java', ['@PostAuthorize("returnObject.owner', '    == authentication.name")', 'Receipt issueReceipt(String owner)'], {
        info: t('The rule compares the owner of the receipt with who is calling.', 'La regla compara el dueño del recibo con quien llama.'),
      });
      s += k.caller('test', 35, 182, 210, 'Ana', own ? 'issueReceipt("ana")' : 'issueReceipt("carla")', { info: t('Who calls. She asks for a receipt.', 'Quien llama. Pide un recibo.') });
      s += k.container('container', 345, 108, 380, 256);
      s += k.ring('ring', 360, 146, 350, 188, 'CGLIB proxy', { info: t('The proxy. This time it acts on the way back.', 'El proxy. Esta vez actúa a la vuelta.') });
      s += k.bean('service', 540, 178, 152, 'feeService', 'FeeService', { info: t('Your object. When the rule is checked, it has already finished.', 'Tu objeto. Cuando se controla la regla, él ya terminó.') });
      s += k.call(249, 200, 536, 200);
      s += k.pill(540, 238, 152, own ? t('receipts issued: 1', 'recibos emitidos: 1') : t('receipts issued: 0', 'recibos emitidos: 0'), own ? C.amber : C.panel);
      s += k.box(378, 266, 122, 56, t('the rule', 'la regla'), t('is it hers?', '¿es de ella?'), C.blue, 'rule', t('Here the proxy compares what the method returned with who is calling.', 'Acá el proxy compara lo que devolvió el método con quien llama.'));
      s += k.route([[536, 222], [438, 222], [438, 262]], C.purple, true);
      s += k.route([[374, 294], [140, 294], [140, 236]], C.purple, true);
      if (own) s += k.txt(250, 286, t('receipt 1', 'recibo 1'), 11.5, C.purple, 'middle', 'font-weight="600"');
      s += k.box(35, 318, 210, 52, 'SecurityContext', 'ana: MEMBER', C.blue, 'context', contextInfo);
      s += k.route([[249, 348], [438, 348], [438, 326]], C.blue, true);
      k.toggle('owner', 'Whose receipt', 'De quién es el recibo', [['carla', "Carla's", 'de Carla'], ['ana', 'her own', 'de ella misma']], own ? 'ana' : 'carla');
      return s;
    }

    // Three families, each one with its switch.
    const all = k.value('families', 'pre') === 'all';
    let s = k.heading(name, all ? t('All three enabled: the proxy reads them all.', 'Las tres habilitadas: el proxy lee las tres.') : t('Each family is enabled on its own.', 'Cada familia se habilita por su lado.')) + k.moment('call');
    s += k.code('code', 35, 92, 268, 'OfficeService.java', ['@PreAuthorize("hasRole(\'ADMIN\')")', 'void closeMonth()', '@Secured("ROLE_ADMIN")', 'void changeFee()', '@RolesAllowed("ADMIN")', 'void removeMember()'], {
      info: t('The same rule, written with each family.', 'La misma regla, escrita con cada familia.'),
      lines: {
        1: t('An expression in SpEL.', 'Una expresión en SpEL.'),
        3: t('A name, whole, with its prefix ROLE_.', 'Un nombre, entero, con su prefijo ROLE_.'),
        5: t('It comes from JSR-250, a standard of Java. The role goes without the prefix.', 'Viene de JSR-250, un estándar de Java. El rol va sin el prefijo.'),
      },
    });
    s += k.code('config', 35, 240, 268, 'MethodSecurityConfig.java', ['@EnableGlobalMethodSecurity(', '  prePostEnabled = true,', `  securedEnabled = ${all},`, `  jsr250Enabled = ${all})`], {
      info: t('What makes Spring read the annotations. Each family has its option.', 'Lo que hace que Spring lea las anotaciones. Cada familia tiene su opción.'),
    });
    s += k.caller('test', 35, 364, 200, 'Ana, MEMBER', t('three calls', 'tres llamadas'), { info: t('Who calls. She is not an administrator.', 'Quien llama. No es administradora.') });
    s += k.container('container', 335, 108, 390, 250);
    s += k.ring('ring', 350, 138, 360, 204, 'CGLIB proxy', { info: t('One proxy for the bean. It checks only the annotations of the enabled families.', 'Un proxy para el bean. Controla solo las anotaciones de las familias habilitadas.') });
    k.details('service', t('Your object, with its three methods.', 'Tu objeto, con sus tres métodos.'));
    s += `<g class="selectable" tabindex="0" role="button" aria-label="officeService" data-node="service"><rect x="540" y="152" width="156" height="182" rx="12" fill="${C.mint}" stroke="${C.green}" stroke-width="2"/></g>`;
    s += k.mono(618, 168, 'officeService', 12, C.green, 'middle', 'font-weight="700"');
    s += k.route([[239, 389], [319, 389], [319, 192], [360, 192]], C.purple) + k.line(319, 250, 360, 250, C.purple) + k.line(319, 308, 360, 308, C.purple);
    [['@PreAuthorize', 'closeMonth()', true], ['@Secured', 'changeFee()', all], ['@RolesAllowed', 'removeMember()', all]].forEach(([annotation, method, on], i) => {
      const y = 192 + i * 58;
      s += on
        ? k.box(364, y - 22, 132, 44, annotation, 'ADMIN?', C.blue, `rule${i + 1}`, t('The proxy reads this rule, and checks it.', 'El proxy lee esta regla, y la controla.'))
        : k.bean(`rule${i + 1}`, 364, y - 22, 132, annotation, t('not enabled', 'sin habilitar'), { state: 'ghost', h: 44, info: t('The annotation is written in the class, but its family is not enabled.', 'La anotación está escrita en la clase, pero su familia no está habilitada.') });
      s += k.box(548, y - 17, 140, 34, '', '', C.green, `m${i + 1}`, t('A method of your object.', 'Un método de tu objeto.')) + k.mono(618, y + 4.5, method, 12, C.ink, 'middle', 'font-weight="700"');
    });
    k.toggle('families', 'Enabled families', 'Familias habilitadas', [['pre', 'only prePostEnabled', 'solo prePostEnabled'], ['all', 'the three', 'las tres']], all ? 'all' : 'pre');
    if (all) {
      k.story([
        M('Now the three options are `true`, and the proxy reads the three annotations.', 'Ahora las tres opciones valen `true`, y el proxy lee las tres anotaciones.', { mark: ['config:2', 'config:3', 'config:4'], at: 'config' }),
        M('Ana makes the same three calls. The three rules ask for `ADMIN`, and none of the calls reaches your object.', 'Ana hace las mismas tres llamadas. Las tres reglas piden `ADMIN`, y ninguna de las llamadas llega a tu objeto.', { go: ['MEMBER', 'test', 'rule2', 'purple'], add: [['cross', 522, 192, 9], ['cross', 522, 250, 9], ['cross', 522, 308, 9]], mark: ['rule1', 'rule2', 'rule3'], at: 'test' }),
      ]);
    }
    return s;
  },

  experiment: B('In the first scene, let Bruno call, and then the object itself. In which of the three cases does the call get past the rule without anybody comparing the role?', 'En la primera escena, hacé que llame Bruno, y después el mismo objeto. ¿En cuál de los tres casos la llamada pasa sin que nadie compare el rol?'),

  lab: [
    {
      title: B('A member wants to collect', 'Una socia quiere cobrar'),
      text: B('Open `FeeService` and read the rule of `collect`: it is a SpEL expression, and it asks for the role `TREASURER`. Above the experiment is who calls: `@WithMockUser`, from the library `spring-security-test`, leaves that user in the `SecurityContext` before the test begins. That user does not need to exist anywhere.', 'Abrí `FeeService` y leé la regla de `collect`: es una expresión de SpEL, y pide el rol `TREASURER`. Arriba del experimento está quien llama: `@WithMockUser`, de la biblioteca `spring-security-test`, deja a ese usuario en el `SecurityContext` antes de que empiece el test. Ese usuario no necesita existir en ningún lado.'),
      open: ['FeeService.java', 'MethodSecurityTest.java'],
      predict: B('If `collect` runs, it prints `collected: Carla`. Will that line come out before the exception?', 'Si `collect` corre, imprime `collected: Carla`. ¿Va a salir esa línea antes de la excepción?'),
      scene: 0,
      run: 'memberCollects',
      see: [T('No. There is only the rejection.', 'No. Está solo el rechazo.', 'AccessDeniedException: Access is denied')],
      why: B('The rule was checked before the call reached the method. As Ana is a `MEMBER`, `collect` did not start.', 'La regla se controló antes de que la llamada llegara al método. Como Ana es `MEMBER`, `collect` no empezó.'),
      limit: B('There is no web in this lab, nor any address: the rule holds the same for whoever calls the bean from another class. The rules by address do not see that call.', 'En este laboratorio no hay web, ni ninguna dirección: la regla vale igual para quien llame al bean desde otra clase. Las reglas por dirección no ven esa llamada.'),
      change: {
        text: B('In `MethodSecurityTest`, above `memberCollects`, change `roles = "MEMBER"` to `roles = "TREASURER"` and run it again.', 'En `MethodSecurityTest`, arriba de `memberCollects`, cambiá `roles = "MEMBER"` por `roles = "TREASURER"` y volvé a correr.'),
        result: B('It prints `collected: Carla`, and ends with `FAILED` because the experiment expected a rejection. The name is still `ana`: this rule only looks at the role.', 'Imprime `collected: Carla`, y termina con `FAILED` porque el experimento esperaba un rechazo. El nombre sigue siendo `ana`: esta regla solo mira el rol.'),
        covered: 'whoChecks',
      },
    },
    {
      title: B('Who checks', 'Quién controla'),
      text: B('Now the caller is Bruno, the treasurer. The experiment first looks at what `feeService` is. In your IDE, put a breakpoint inside `collect`, run it with Debug and look at the stack of calls when it stops.', 'Ahora llama Bruno, que es el tesorero. El experimento mira primero qué es `feeService`. En tu IDE, poné un breakpoint adentro de `collect`, correlo con Debug y mirá la pila de llamadas cuando se detenga.'),
      open: ['FeeService.java', 'MethodSecurityConfig.java', 'MethodSecurityTest.java'],
      predict: B('No line of `collect` looks at the role. Which class will the stack have, between the test and `collect`?', 'Ninguna línea de `collect` mira el rol. ¿Qué clase va a haber en la pila, entre el test y `collect`?'),
      scene: 0,
      run: 'whoChecks',
      see: [
        T('A proxy, with an interceptor of Spring Security inside.', 'Un proxy, con un interceptor de Spring Security adentro.', 'Is feeService a proxy? true', 'It runs: MethodSecurityInterceptor', 'collected: Carla'),
        I('In the stack, between the test and `collect`, there is a call to `invoke` of `MethodSecurityInterceptor`.', 'En la pila, entre el test y `collect`, hay una llamada a `invoke` de `MethodSecurityInterceptor`.'),
      ],
      why: B('`@EnableGlobalMethodSecurity` made Spring look for rules in the beans, and it put a proxy in front of the ones that have them. It is what `@Transactional` does, with another interceptor.', '`@EnableGlobalMethodSecurity` hizo que Spring buscara reglas en los beans, y puso un proxy delante de los que las tienen. Es lo mismo que pasa con `@Transactional`, con otro interceptor.'),
      limit: B('As it is a proxy, it only protects the bean: a `new FeeService()` of yours has the annotation written and nobody in front.', 'Como es un proxy, solo cuida al bean: un `new FeeService()` tuyo tiene la anotación escrita y a nadie delante.'),
    },
    {
      title: B('A call from nobody', 'Una llamada de nadie'),
      text: B('This experiment has no `@WithMockUser`: when it calls `collect`, the `SecurityContext` is empty.', 'Este experimento no tiene `@WithMockUser`: cuando llama a `collect`, el `SecurityContext` está vacío.'),
      open: ['MethodSecurityTest.java'],
      predict: B('Will the exception be the same one that Ana received?', '¿La excepción va a ser la misma que recibió Ana?'),
      scene: 0,
      run: 'nobodyCollects',
      see: [T('It is another one.', 'Es otra.', 'AuthenticationCredentialsNotFoundException')],
      why: B('Ana was known, and did not have the role: that is authorization. Here it is not even known who is calling: what is missing is the authentication, which goes first.', 'A Ana se la conocía, y no tenía el rol: eso es autorización. Acá ni se sabe quién llama: falta la autenticación, que va primero.'),
      limit: B('In a web application you do not fill the `SecurityContext`: the security filters do it before the request reaches your code. The proxy only reads it.', 'En una aplicación web el `SecurityContext` no lo llenás vos: lo hacen los filtros de seguridad antes de que el request llegue a tu código. El proxy solo lo lee.'),
    },
    {
      title: B('The rule that arrives later', 'La regla que llega después'),
      text: B('`issueReceipt` creates a receipt, keeps it in a list and returns it. Its rule is `@PostAuthorize`: only the owner receives it. Ana asks for her own and then for the receipt of Carla.', '`issueReceipt` crea un recibo, lo guarda en una lista y lo devuelve. Su regla es `@PostAuthorize`: lo recibe solo su dueño. Ana pide el suyo y después el de Carla.'),
      open: ['FeeService.java', 'Receipt.java'],
      predict: B('The second one ends in a rejection. How many receipts will the list have: one or two?', 'El segundo termina en un rechazo. ¿Cuántos recibos va a tener la lista: uno o dos?'),
      scene: 1,
      run: 'afterTheMethod',
      see: [T('Two. The receipt of Carla was issued, and then came the rejection.', 'Dos. El de Carla se emitió, y después vino el rechazo.', 'issued: receipt 1, of ana', 'Ana receives: receipt 1', 'issued: receipt 2, of carla', 'AccessDeniedException', 'receipts issued: 2')],
      why: B('The rule uses `returnObject`, what the method returned. To have it, the proxy had to let the method run whole. The rejection only prevented Ana from receiving the result.', 'La regla usa `returnObject`, lo que devolvió el método. Para tenerlo, el proxy tuvo que dejar correr el método entero. El rechazo solo impidió que Ana recibiera el resultado.'),
      limit: B('In a method that only reads, that is enough. In this one, which leaves something done, the rule arrives late: it would have been better to compare the parameter `owner` before.', 'En un método que solo lee, con eso alcanza. En este, que deja algo hecho, la regla llega tarde: habría convenido comparar antes el parámetro `owner`.'),
    },
    {
      title: B('Three families', 'Tres familias'),
      text: B('`OfficeService` has the same rule written with `@PreAuthorize`, with `@Secured` and with `@RolesAllowed`. `MethodSecurityConfig` enables the three families.', '`OfficeService` tiene la misma regla escrita con `@PreAuthorize`, con `@Secured` y con `@RolesAllowed`. `MethodSecurityConfig` habilita las tres familias.'),
      open: ['OfficeService.java', 'MethodSecurityConfig.java'],
      predict: B('One says `hasRole(\'ADMIN\')`, another one `ROLE_ADMIN` and the other one `ADMIN`. Do the three reject Ana?', 'Una dice `hasRole(\'ADMIN\')`, otra `ROLE_ADMIN` y la otra `ADMIN`. ¿Las tres rechazan a Ana?'),
      scene: 2,
      beside: { scene: 2, state: { families: 'all' } },
      run: 'threeFamilies',
      see: [T('All three.', 'Las tres.', '@PreAuthorize: rejected', '@Secured: rejected', '@RolesAllowed: rejected')],
      why: B('They ask for the same role. `hasRole` and `@RolesAllowed` add the prefix `ROLE_` by themselves; `@Secured` compares the name as you write it. In the model, choose “the three” and play the scene.', 'Piden el mismo rol. `hasRole` y `@RolesAllowed` agregan solos el prefijo `ROLE_`; `@Secured` compara el nombre como lo escribís. En el modelo, elegí «las tres» y mirá la escena.'),
      limit: B('A rejection does not prove that the rule is well written: `@Secured("ADMIN")`, without the prefix, also rejects Ana, and the administrator too.', 'Un rechazo no prueba que la regla esté bien escrita: `@Secured("ADMIN")`, sin el prefijo, también rechaza a Ana, y además a la administradora.'),
      change: {
        text: B('Above `threeFamilies`, change `roles = "MEMBER"` to `roles = "ADMIN"` and run it again.', 'Arriba de `threeFamilies`, cambiá `roles = "MEMBER"` por `roles = "ADMIN"` y volvé a correr.'),
        result: B('It prints `closeMonth ran`, and stops there with `FAILED`, because it expected a rejection. The experiment `administrator` makes the three calls with that role, and the three methods run.', 'Imprime `closeMonth ran`, y se corta ahí con `FAILED`, porque esperaba un rechazo. El experimento `administrator` hace las tres llamadas con ese rol, y los tres métodos corren.'),
        covered: 'administrator',
      },
    },
    {
      title: B('Two families that are not enabled', 'Dos familias sin habilitar'),
      text: B('`OnlyPrePostConfig`, at the end of the test, has the same `OfficeService` and enables only `prePostEnabled`. The experiment starts a container with that configuration, and Ana repeats the three calls.', '`OnlyPrePostConfig`, al final del test, tiene el mismo `OfficeService` y habilita solo `prePostEnabled`. El experimento arranca un contenedor con esa configuración, y Ana repite las tres llamadas.'),
      open: ['OfficeService.java', 'MethodSecurityTest.java'],
      predict: B('With `@Secured` and `@RolesAllowed`, will the container fail, will Ana be rejected, or will the methods run?', 'Con `@Secured` y `@RolesAllowed`, ¿va a fallar el contenedor, va a ser rechazada Ana, o van a correr los métodos?'),
      scene: 2,
      beside: { scene: 2 },
      run: 'onlyPrePost',
      see: [T('They run, and nothing warns you.', 'Corren, y no te avisa nadie.', '@PreAuthorize: rejected', 'changeFee ran', 'removeMember ran')],
      why: B('An annotation is a note, and somebody has to read it. The proxy is there because of `@PreAuthorize`, but it does not look at the other two families.', 'Una anotación es una nota, y alguien la tiene que leer. El proxy está, por `@PreAuthorize`, pero no mira las otras dos familias.'),
      limit: B('A test with the role `ADMIN` would have passed with both configurations. What finds the hole is a test that expects a rejection.', 'Un test con el rol `ADMIN` habría pasado con las dos configuraciones. El que encuentra el agujero es el test de un rechazo.'),
      change: {
        text: B('In `OnlyPrePostConfig`, write `@EnableGlobalMethodSecurity(prePostEnabled = true, securedEnabled = true)` and run it again.', 'En `OnlyPrePostConfig`, escribí `@EnableGlobalMethodSecurity(prePostEnabled = true, securedEnabled = true)` y volvé a correr.'),
        result: B('The second line is now `@Secured: rejected`, and it ends there with `FAILED`, because the experiment expected `changeFee` to run. `OfficeService` did not change.', 'La segunda línea ahora es `@Secured: rejected`, y termina ahí con `FAILED`, porque el experimento esperaba que `changeFee` corriera. `OfficeService` no cambió.'),
        covered: 'threeFamilies',
      },
    },
    {
      title: B('From inside, without a rule', 'Desde adentro, sin regla'),
      text: B('`collectBoth` has no rule, and calls `this.collect` twice. Ana, who is a member, calls `collectBoth` and then `collect`, both on the bean.', '`collectBoth` no tiene regla, y llama dos veces a `this.collect`. Ana, que es socia, llama a `collectBoth` y después a `collect`, las dos sobre el bean.'),
      open: ['FeeService.java', 'MethodSecurityTest.java'],
      predict: B('`collect` asks for `TREASURER` both times. Does Ana manage to collect any fee?', '`collect` pide `TREASURER` en los dos casos. ¿Ana logra cobrar alguna cuota?'),
      scene: 0,
      run: 'internalCall',
      see: [T('Two, through `collectBoth`. The direct call is rejected.', 'Dos, por `collectBoth`. La llamada directa se rechaza.', 'collected: Bruno', 'collected: Carla', 'AccessDeniedException')],
      why: B('The call to `collectBoth` did go through the proxy, which found no rule to check. From then on your object is running, and `this.collect` does not leave it. In the model, choose “the object itself”.', 'La llamada a `collectBoth` sí pasó por el proxy, que no encontró ninguna regla para controlar. De ahí en más corre tu objeto, y `this.collect` no sale de él. En el modelo, elegí «el mismo objeto».'),
      limit: B('It is the trap of every proxy, but here it opens a door. The rule has to be on each method that is called from outside.', 'Es la trampa de todo proxy, pero acá abre una puerta. La regla tiene que estar en cada método al que se llama desde afuera.'),
      change: {
        text: B('In `FeeService`, write `@PreAuthorize("hasRole(\'TREASURER\')")` above `collectBoth` too, and run it again.', 'En `FeeService`, escribí `@PreAuthorize("hasRole(\'TREASURER\')")` también arriba de `collectBoth`, y volvé a correr.'),
        result: B('Neither of the two `collected` lines comes out: Ana is rejected before starting. It ends with `FAILED` because the experiment expected her to get in.', 'No sale ninguna de las dos líneas `collected`: a Ana la rechazan antes de empezar. Termina con `FAILED` porque el experimento esperaba que entrara.'),
        covered: 'memberCollects',
      },
    },
  ],

  takeaway: B(
    'A rule above a method is checked by a proxy: `@PreAuthorize`, before the method; `@PostAuthorize`, when it has already run. `@Secured` and `@RolesAllowed` are other families, and each one is enabled separately. One that is not enabled does not fail: it does nothing.',
    'Una regla arriba de un método la controla un proxy: `@PreAuthorize`, antes del método; `@PostAuthorize`, cuando ya corrió. `@Secured` y `@RolesAllowed` son otras familias, y cada una se habilita por separado. Una que no está habilitada no falla: no hace nada.',
  ),

  source: ['Spring Security 5.5 · Method Security', 'https://docs.spring.io/spring-security/site/docs/5.5.x/reference/html5/#jc-method'],

  changed: {
    since: '5.8',
    text: B('Since Spring Security 5.8, `@EnableGlobalMethodSecurity` is deprecated. Its replacement is `@EnableMethodSecurity`, which already enables `@PreAuthorize` and `@PostAuthorize`; `@Secured` and `@RolesAllowed` still have to be asked for.', 'Desde Spring Security 5.8, `@EnableGlobalMethodSecurity` está deprecada. La reemplaza `@EnableMethodSecurity`, que ya habilita `@PreAuthorize` y `@PostAuthorize`; `@Secured` y `@RolesAllowed` se siguen pidiendo aparte.'),
    source: ['Spring Security 5.8 · Authorization Migrations', 'https://docs.enterprise.spring.io/spring-security/reference/5.8/migration/servlet/authorization.html'],
  },

  terms: [
    {
      id: 'method-security',
      short: B('Rules written on the methods of a bean, which say who may call them. A proxy checks them on each call.', 'Reglas escritas en los métodos de un bean, que dicen quién los puede llamar. Un proxy las controla en cada llamada.'),
      more: B('It has to be enabled with `@EnableGlobalMethodSecurity`, family by family. It does not depend on the web: it also holds for a call from another class.', 'Hay que habilitarla con `@EnableGlobalMethodSecurity`, familia por familia. No depende de la web: vale también para una llamada desde otra clase.'),
      match: { en: ['method security', '@EnableGlobalMethodSecurity'], es: ['seguridad en métodos', 'seguridad en los métodos', '@EnableGlobalMethodSecurity'] },
      see: ['authorization', 'proxy', 'role'],
      scene: 0,
    },
    {
      id: 'pre-authorize',
      term: B('@PreAuthorize', '@PreAuthorize'),
      short: B('The annotation with a rule that is checked before the method runs. If the rule rejects, the method does not start.', 'La anotación con una regla que se controla antes de que corra el método. Si la regla rechaza, el método no empieza.'),
      more: B('The rule is a SpEL expression, for example `hasRole(\'TREASURER\')`. It is enabled with `prePostEnabled = true`.', 'La regla es una expresión de SpEL, por ejemplo `hasRole(\'TREASURER\')`. Se habilita con `prePostEnabled = true`.'),
      match: { en: ['@PreAuthorize'], es: ['@PreAuthorize'] },
      see: ['method-security', 'post-authorize', 'spel'],
      scene: 0,
    },
    {
      id: 'post-authorize',
      term: B('@PostAuthorize', '@PostAuthorize'),
      short: B('The annotation with a rule that is checked when the method has already returned. If the rule rejects, whoever called does not receive the result.', 'La anotación con una regla que se controla cuando el método ya volvió. Si la regla rechaza, quien llamó no recibe el resultado.'),
      more: B('In the rule, `returnObject` is what the method returned. What the method did in the meantime is done.', 'En la regla, `returnObject` es lo que devolvió el método. Lo que el método hizo mientras tanto, hecho está.'),
      match: { en: ['@PostAuthorize'], es: ['@PostAuthorize'] },
      see: ['method-security', 'pre-authorize'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('`collect` has `@PreAuthorize("hasRole(\'TREASURER\')")`, and its family is enabled. Ana, who is a member, calls it on the bean. What happens?', '`collect` tiene `@PreAuthorize("hasRole(\'TREASURER\')")`, y su familia está habilitada. Ana, que es socia, lo llama sobre el bean. ¿Qué pasa?'),
      [
        B('The proxy rejects the call, and `collect` does not start', 'El proxy rechaza la llamada, y `collect` no empieza'),
        B('`collect` starts, and its first line throws the exception', '`collect` empieza, y su primera línea lanza la excepción'),
        B('`collect` runs, and the proxy keeps the result from Ana', '`collect` corre, y el proxy no le entrega el resultado a Ana'),
      ],
      0,
      B('The rule is checked by the proxy, before passing the call on. If the role is not the right one, your object never hears of it.', 'La regla la controla el proxy, antes de dejar seguir la llamada. Si el rol no es el que pide, tu objeto ni se entera.'),
      [
        null,
        B('In `memberCollects` nothing from the method was printed. And `collect` has no line that looks at the role.', 'En `memberCollects` no se imprimió nada del método. Y `collect` no tiene ninguna línea que mire el rol.'),
        B('That is the order of `@PostAuthorize`, which needs the result in order to decide. Look at the name of this one.', 'Ese es el orden de `@PostAuthorize`, que necesita el resultado para decidir. Fijate en el nombre de esta.'),
      ],
      tip(
        2,
        at('In a theatre, an actor is getting ready in the dressing room. On the door there is a sign, artists only, and beside it somebody who enforces it.', 'En un teatro, un actor se prepara en el camarín. En la puerta hay un cartel, solo artistas, y al lado alguien que lo hace cumplir.', { door: P.B(250, 60, 150, 64, ['Door', 'Puerta'], 'hot', ['artists only', 'solo artistas']), actor: P.B(470, 60, 140, 64, ['Actor', 'Actor'], '', ['make-up', 'se maquilla']) }),
        at('A spectator arrives and wants to go in to say hello.', 'Llega un espectador que quiere entrar a saludar.', { fan: P.B(30, 60, 140, 64, ['Spectator', 'Espectador'], 'gold'), a1: P.A(176, 92, 244, 92), ...P.Q(['Does the actor get up?', '¿El actor se levanta?'], 'hot', 190) }),
        at('He does not even find out: it was settled at the door. The door is the proxy, the sign is the annotation, and the actor is your method.', 'Ni se entera: se resolvió en la puerta. La puerta es el proxy, el cartel es la anotación, y el actor es tu método.', { fan: P.B(30, 60, 140, 64, ['Spectator', 'Espectador'], 'bad'), door: P.B(250, 60, 150, 64, 'proxy', 'ok', ['artists only', 'solo artistas']), ...P.Q(['nobody knocked inside', 'adentro no golpeó nadie'], 'ok', 190) }),
      ),
    ),
    Q(
      B('A method with `@PostAuthorize` adds a booking to a list in memory and returns it. The rule rejects whoever called. How is the list left?', 'Un método con `@PostAuthorize` agrega una reserva a una lista en memoria y la devuelve. La regla rechaza a quien llamó. ¿Cómo queda la lista?'),
      [
        B('With the booking: the method had already run', 'Con la reserva: el método ya había corrido'),
        B('Without it: the proxy takes out what was added', 'Sin la reserva: el proxy saca lo que se agregó'),
        B('Without it: the method did not get to start', 'Sin la reserva: el método no llegó a empezar'),
      ],
      0,
      B('The rule needs what the method returns, so the method runs whole. The rejection prevents the result from getting out, and undoes nothing.', 'La regla necesita lo que el método devuelve, así que el método corre entero. El rechazo impide que salga el resultado, y no deshace nada.'),
      [
        null,
        B('The proxy does not know what your method did inside. In `afterTheMethod` the count of receipts did not go down.', 'El proxy no sabe qué hizo tu método adentro. En `afterTheMethod` la cuenta de recibos no bajó.'),
        B('That would be with `@PreAuthorize`. In `afterTheMethod`, the line of the second receipt came out before the rejection.', 'Eso sería con `@PreAuthorize`. En `afterTheMethod`, la línea del segundo recibo salió antes del rechazo.'),
      ],
      tip(
        2,
        at('Ana orders a cake by phone, in the name of Carla. The bakery makes it and puts the name on the box.', 'Ana encarga una torta por teléfono, a nombre de Carla. La panadería la hace y le pone el nombre a la caja.', { ana: P.B(30, 60, 120, 64, 'Ana', 'gold'), a1: P.A(156, 80, 424, 80), oven: P.B(430, 60, 180, 64, ['Kitchen', 'Cocina'], '', ['one cake: Carla', 'una torta: Carla']) }),
        at('At the counter, they hand over each box only to the person whose name it has. They ask Ana who she is.', 'En el mostrador, entregan cada caja solo a la persona que dice el nombre. Le preguntan a Ana quién es.', { a1: null, a2: P.A(424, 92, 366, 92), counter: P.B(220, 60, 140, 64, ['Counter', 'Mostrador'], 'hot', ['your name?', '¿su nombre?']), ...P.Q(['She leaves with no cake. And the cake?', 'Se va sin la torta. ¿Y la torta?'], 'hot', 190) }),
        at('It is made, and the flour is spent. The counter is the rule that is checked at the end, and the cake is what your method did.', 'Está hecha, y la harina, gastada. El mostrador es la regla que se controla al final, y la torta es lo que hizo tu método.', { oven: P.B(430, 60, 180, 64, ['The cake', 'La torta'], 'ok', ['already made', 'ya está hecha']), ana: P.B(30, 60, 120, 64, 'Ana', 'bad'), ...P.Q(['checked at the end: it was done', 'se controló al final: ya estaba hecho'], 'ok', 190) }),
      ),
    ),
    Q(
      B('`removeMember` has `@RolesAllowed("ADMIN")`. The only security configuration is `@EnableGlobalMethodSecurity(prePostEnabled = true)`. Ana, who is a member, calls it on the bean. What happens?', '`removeMember` tiene `@RolesAllowed("ADMIN")`. La única configuración de la seguridad es `@EnableGlobalMethodSecurity(prePostEnabled = true)`. Ana, que es socia, lo llama sobre el bean. ¿Qué pasa?'),
      [
        B('She is rejected: with one family enabled, all of them are read', 'La rechazan: con una familia habilitada, se leen todas'),
        B('The method runs: there, nobody reads that annotation', 'El método corre: ahí esa anotación no la lee nadie'),
        B('The context does not start: that family is not enabled', 'El contexto no arranca: esa familia no está habilitada'),
      ],
      1,
      B('`@RolesAllowed` needs `jsr250Enabled = true`. Without it the annotation is still written in the class, but it is not a rule for anybody, and there is no warning.', '`@RolesAllowed` necesita `jsr250Enabled = true`. Sin eso la anotación sigue escrita en la clase, pero no es una regla para nadie, y no hay ningún aviso.'),
      [
        B('In `onlyPrePost`, `closeMonth` did reject Ana, and the other two methods, with the same proxy, did not.', 'En `onlyPrePost`, `closeMonth` sí rechazó a Ana, y los otros dos métodos, con el mismo proxy, no.'),
        null,
        B('It would be convenient, but in `onlyPrePost` the container started with two families that nobody had enabled.', 'Vendría bien, pero en `onlyPrePost` el contenedor arrancó con dos familias que nadie había habilitado.'),
      ],
      tip(
        2,
        at('A museum has three doors, and on each one a sign that says the same, staff only, in another language. The guard was taught to read only one of them.', 'Un museo tiene tres puertas, y en cada una un cartel que dice lo mismo, solo personal, en otro idioma. Al guardia le enseñaron a leer uno solo.', { d1: P.B(40, 50, 160, 60, 'Staff only', 'hot', ['English', 'inglés']), d2: P.B(240, 50, 160, 60, 'Nur Personal', '', ['German', 'alemán']), d3: P.B(440, 50, 160, 60, 'Solo personale', '', ['Italian', 'italiano']), g: P.R(260, 130, ['guard: reads English', 'guardia: lee inglés'], 'gold', 160) }),
        at('A visitor walks up to the door with the sign in Italian.', 'Una visitante se acerca a la puerta del cartel en italiano.', { v: P.R(475, 130, ['visitor', 'visitante'], 'bad', 90), ...P.Q(['What does the guard do?', '¿Qué hace el guardia?'], 'hot', 195) }),
        at('He lets her in: for him, that sign says nothing. The guard is the proxy, and teaching him a language is enabling a family.', 'La deja pasar: para él, ese cartel no dice nada. El guardia es el proxy, y enseñarle un idioma es habilitar una familia.', { d3: P.B(440, 50, 160, 60, 'Solo personale', 'bad', ['nobody reads it', 'no lo lee nadie']), g: P.R(260, 130, ['proxy: one family', 'proxy: una familia'], 'ok', 160), ...P.Q(['the sign is there; the reader is missing', 'el cartel está; falta quien lo lea'], 'ok', 195) }),
      ),
    ),
  ],
}));

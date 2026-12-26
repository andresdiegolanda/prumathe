/* 19 Pointcut expressions: an expression describes signatures, part by part, and reaches the methods
   that fit in all of them. What each wildcard stands for depends on the part where it is written. */
SPRING_LESSON('pointcuts', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('An expression chooses the methods where an advice runs. Read it part by part, and you will know which ones it reaches.', 'Una expresión elige en qué métodos corre un advice. Leela parte por parte, y vas a saber a cuáles alcanza.'),

  scenes: [
    F(
      B('A signature, part by part', 'Una firma, parte por parte'),
      [
        M('These are eight methods of the club, each one with its signature. A pointcut expression describes signatures, and has the same parts: what the method returns, its package and class, its name and its parameters.', 'Estos son ocho métodos del club, cada uno con su firma. Una pointcut expression describe firmas, y tiene las mismas partes: qué devuelve el método, su paquete y su clase, su nombre y sus parámetros.', { mark: ['expression'], at: 'expression' }),
        M('The first part says `*`. It is a wildcard: it accepts whatever there is in that place. All eight fit, whether they return something or not.', 'La primera parte dice `*`. Es un comodín: acepta lo que haya en ese lugar. Los ocho encajan, devuelvan algo o no.', { go: ['*', 'ret', [77, 215], 'blue'], mark: ['ret'], at: 'ret' }),
        M('The second one names a class, with its whole package. Only the four methods of `FeeService` fit.', 'La segunda nombra una clase, con su paquete entero. Solo encajan los cuatro métodos de `FeeService`.', { go: ['FeeService', 'type', [231, 215], 'blue'], mark: ['type', 'm1', 'm2', 'm3', 'm4'], at: 'type' }),
        M('The name has no wildcard: it has to be `pay`, and there are two. The `(..)` accepts any parameters, so it does not leave either of them out.', 'El nombre no tiene comodín: tiene que ser `pay`, y hay dos. El `(..)` acepta cualquier parámetro, así que no deja afuera a ninguno de los dos.', { go: ['pay', 'name', 'm2', 'blue'], mark: ['name', 'params'], at: 'name' }),
        M('Two methods fit in the four parts, and those are the ones that the expression reaches. On them the advice will run.', 'Dos métodos encajan en las cuatro partes, y esos son los que alcanza la expresión. En ellos va a correr el advice.', { mark: ['m1', 'm2'], at: 'm2' }),
      ],
      B('One part that does not fit is enough to leave a method out. The class can be missing, as in `execution(* pay(..))`: then any class will do. The return type, the name and the parameters are always written.', 'Basta con que una parte no encaje para que el método quede afuera. La clase puede faltar, como en `execution(* pay(..))`: ahí vale cualquiera. El tipo que devuelve, el nombre y los parámetros van siempre.'),
    ),
    F(
      B('How far a wildcard goes', 'Hasta dónde llega un comodín'),
      [
        M('Now there are more wildcards: one in the place of the class, and another one in the place of the name. It asks for any method, of any class of the package `fees`.', 'Ahora hay más comodines: uno en el lugar de la clase y otro en el del nombre. Pide cualquier método, de cualquier clase del paquete `fees`.', { mark: ['type', 'name'], at: 'type' }),
        M('After `fees.` that `*` stands for a single name. `FeeReport` is one package further inside, in `report`, so it does not fit.', 'Después de `fees.` ese `*` vale por un solo nombre. `FeeReport` está un paquete más adentro, en `report`, así que no encaja.', { go: ['FeeReport', 'type', 'm5', 'blue'], mark: ['m5', 'm6'], at: 'm5' }),
        M('Between the parentheses, `*` is one parameter: exactly one, of any type. `pay(String)` and `debtOf(String)` have one.', 'Entre los paréntesis, `*` es un parámetro: exactamente uno, de cualquier tipo. `pay(String)` y `debtOf(String)` tienen uno.', { go: ['(*)', 'params', 'm3', 'blue'], mark: ['params', 'm1', 'm3'], at: 'params' }),
        M('The other `pay` receives two, and `closeYear` none. They are in the right class, and they stay out because of their parameters.', 'El otro `pay` recibe dos, y `closeYear` ninguno. Están en la clase correcta, y quedan afuera por sus parámetros.', { mark: ['m2', 'm4'], at: 'm4' }),
      ],
      B('`*` stands for one thing: a name, a piece of a name, a type, a parameter. `..` stands for any amount, even none: in the package, also the packages inside; between the parentheses, any parameters.', '`*` vale por una cosa: un nombre, un pedazo de un nombre, un tipo, un parámetro. `..` vale por cualquier cantidad, incluso ninguna: en el paquete, también los paquetes de adentro; entre los paréntesis, cualquier parámetro.'),
    ),
    F(
      B('Pointcuts with a name', 'Pointcuts con nombre'),
      [
        M('Not everything is chosen by the signature. `within` only looks at the class where the method is: this one reaches the six of `fees`, with the package inside it.', 'No todo se elige por la firma. `within` solo mira en qué clase está el método: este alcanza a los seis de `fees`, con el paquete de adentro.', { go: ['within', 'code:1', [584, 157], 'blue'], mark: ['code:1'], at: 'code' }),
        M('`@annotation` looks at whether the method has an annotation. The club put `@Audited` on one `pay` and on `cancel`, which are in different classes.', '`@annotation` mira si el método tiene una anotación. El club puso `@Audited` en un `pay` y en `cancel`, que están en clases distintas.', { go: ['@Audited', 'code:3', [636, 179], 'blue'], mark: ['code:3'], at: 'code' }),
        M('With `@Pointcut`, each expression takes the name of the empty method below it. The advice combines them by their names, and `&&` asks for both at once: one method is left.', 'Con `@Pointcut`, cada expresión toma el nombre del método vacío que tiene abajo. El advice las combina por sus nombres, y `&&` pide las dos a la vez: queda un método.', { mark: ['code:2', 'code:4', 'code:5', 'm2'], at: 'm2' }),
        M('A test calls that method, and the advice runs before it.', 'Un test llama a ese método, y el advice corre antes.', { go: ['pay', 'test', [361, 178], 'purple'], mark: ['m2', 'out:2'], at: 'out' }),
      ],
      B('The name saves you from copying the expression; it does not change what it reaches. With `||` one of the two is enough, and `!` asks for the opposite. The advice only runs if the call goes through the proxy.', 'El nombre te ahorra copiar la expresión; no cambia lo que alcanza. Con `||` basta con una de las dos, y `!` pide lo contrario. El advice solo corre si la llamada pasa por el proxy.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const fees = 'club.lab19.fees.FeeService', report = 'club.lab19.fees.report.FeeReport', bookings = 'club.lab19.bookings.BookingService';
    // The eight methods of the lab, in the order in which the experiments call them.
    const methods = [
      ['void', fees, 'pay', ['String'], false],
      ['void', fees, 'pay', ['String', 'int'], true],
      ['int', fees, 'debtOf', ['String'], false],
      ['void', fees, 'closeYear', [], false],
      ['String', report, 'print', [], false],
      ['int', report, 'total', [], false],
      ['void', bookings, 'book', ['String'], false],
      ['void', bookings, 'cancel', ['int'], true],
    ];
    const row = (id, label, y, x, w, h, body, info) => {
      k.details(id, info);
      return `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${label}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${C.white}" stroke="${C.line}" stroke-opacity="0.6"/>${body}</g>`;
    };
    const tick = (x, y, color) => `<path d="M${x} ${y}l3 3.5l5.5 -7" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
    const cell = (x, y, w, h) => `<path d="M${x + 4} ${y}H${x + w - 4}a4 4 0 0 1 4 4V${y + h - 4}a4 4 0 0 1 -4 4H${x + 4}a4 4 0 0 1 -4 -4V${y + 4}a4 4 0 0 1 4 -4z" fill="${C.sky}"/>`;
    const badge = (x, y, w, h, label) => `<path d="M${x + h / 2} ${y}H${x + w - h / 2}a${h / 2} ${h / 2} 0 0 1 0 ${h}H${x + h / 2}a${h / 2} ${h / 2} 0 0 1 0 ${-h}z" fill="${C.blue}"/>${k.txt(x + w / 2, y + h / 2 + 4, label, 11, C.white, 'middle', 'font-weight="700"')}`;

    if (step === 2) {
      const op = k.value('op', 'and');
      const text = { and: 'inFees() && audited()', or: 'inFees() || audited()', not: 'inFees() && !audited()' }[op];
      const joins = { and: (a, b) => a && b, or: (a, b) => a || b, not: (a, b) => a && !b }[op];
      const claims = {
        and: t('The advice asks for both at once.', 'El advice pide las dos a la vez.'),
        or: t('One of the two is enough.', 'Basta con una de las dos.'),
        not: t('The first one, without the second.', 'La primera, sin la segunda.'),
      };
      let s = k.heading('POINTCUT EXPRESSIONS', claims[op]) + k.moment('call');
      s += k.code('code', 35, 92, 318, 'AuditAspect.java', ['@Pointcut("within(club.lab19.fees..*)")', 'void inFees() {}', '@Pointcut("@annotation(club.lab19.Audited)")', 'void audited() {}', `@Before("${text}")`, 'void note() { ... }'], {
        size: 11,
        info: t('The aspect, shortened: two pointcuts with a name, and one advice that uses them.', 'El aspect, abreviado: dos pointcuts con nombre, y un advice que los usa.'),
        lines: {
          2: t('The method is empty: it only gives the pointcut its name.', 'El método está vacío: solo le da el nombre al pointcut.'),
          4: t('The method is empty: it only gives the pointcut its name.', 'El método está vacío: solo le da el nombre al pointcut.'),
        },
      });
      s += k.container('container', 370, 104, 355, 230);
      s += k.mono(584, 137, 'inFees()', 9.5, C.orange, 'middle', 'font-weight="700"') + k.mono(636, 137, 'audited()', 9.5, C.orange, 'middle', 'font-weight="700"');
      s += k.mono(690, 137, { and: '&&', or: '||', not: '&& !' }[op], 12, C.orange, 'middle', 'font-weight="700"');
      methods.forEach(([, type, name, params, audited], i) => {
        const y = 146 + i * 22, a = type.startsWith('club.lab19.fees.'), on = joins(a, audited);
        const label = `${type.split('.').pop()}.${name}(${params.join(', ')})`;
        const about = [
          a ? t('It is in the package of the fees, or inside it.', 'Está en el paquete de las cuotas, o adentro de él.') : t('It is in another package.', 'Está en otro paquete.'),
          audited ? t('It has @Audited.', 'Tiene @Audited.') : t('It does not have @Audited.', 'No tiene @Audited.'),
        ].join(' ');
        s += row('m' + (i + 1), label, y, 380, 337, 20,
          k.mono(386, y + 14, label, 10.5, on ? C.ink : C.muted, 'start', on ? 'font-weight="700"' : '') +
          (a ? cell(561, y + 2, 46, 16) + tick(580, y + 10, C.blue) : '') + (audited ? cell(613, y + 2, 46, 16) + tick(632, y + 10, C.blue) : '') +
          (on ? badge(665, y + 2, 49, 16, 'advice') : ''), about);
      });
      s += k.caller('test', 35, 254, 175, t('a test', 'un test'), 'pay("Ana", 50)', { info: t('Who calls. It has the proxy of feeService, so the call goes through it.', 'Quien llama. Tiene el proxy de feeService, así que la llamada pasa por él.') });
      s += k.route([[214, 279], [361, 279], [361, 178], [377, 178]], C.purple);
      s += k.output('out', 35, 326, 240, 'TERMINAL', op === 'not' ? ['pay(Ana, 50)'] : ['pay(Ana, 50)', '  audit: on record'], { info: t('What is printed: the call that the test makes, and the line of the advice if it runs.', 'Lo que se imprime: la llamada que hace el test, y la línea del advice si corre.') });
      k.toggle('op', 'Combine them with', 'Combinarlas con', [['and', '&&', '&&'], ['or', '||', '||'], ['not', '&& !', '&& !']], op);
      return s;
    }

    // The expression, in its four parts. Each part has a function that says whether a method fits.
    const ret = step === 0 ? k.value('ret', '*') : '*';
    const type = step === 0 ? 'one' : k.value('type', 'star');
    const name = step === 0 ? k.value('name', 'pay') : '*';
    const params = step === 0 ? '(..)' : k.value('params', '(*)');
    const pattern = { one: fees + '.', star: 'club.lab19.fees.*.', dots: 'club.lab19.fees..*.', up: 'club.lab19.*.' }[type];
    const fits = [
      ([r]) => ret === '*' || r === ret,
      ([, c]) => ({ one: c === fees, star: /^club\.lab19\.fees\.\w+$/.test(c), dots: c.startsWith('club.lab19.fees.'), up: /^club\.lab19\.\w+$/.test(c) })[type],
      ([, , n]) => name === '*' || (name === 'p*' ? n.startsWith('p') : n === name),
      ([, , , p]) => ({ '(..)': true, '()': p.length === 0, '(*)': p.length === 1, '(String, ..)': p[0] === 'String' })[params],
    ];
    const reached = methods.filter((m) => fits.every((f) => f(m))).length;
    const claims = [
      t('A method has to fit in every part.', 'Un método tiene que encajar en cada parte.'),
      type === 'star' && params === '(*)' ? t('One asterisk, one thing.', 'Un asterisco, una sola cosa.') : t('What * and .. reach depends on the part.', 'Lo que alcanzan * y .. depende de la parte.'),
    ];
    let s = k.heading('POINTCUT EXPRESSIONS', claims[step]) + k.moment('start');
    k.details('expression', t('The expression: what is inside execution( ) is the description of a signature.', 'La expresión: lo que va adentro de execution( ) es la descripción de una firma.'));
    s += `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="execution" data-node="expression"><rect x="35" y="90" width="690" height="65" rx="8" fill="${C.white}" stroke="${C.orange}" stroke-width="1.5"/>${k.mono(47, 108, `execution(${ret} ${pattern}${name}${params})`, 13, C.orange, 'start', 'font-weight="700"')}</g>`;
    const columns = [
      ['ret', 47, 60, t('returns', 'devuelve'), ret, t('The type that the method returns. void is also a type here.', 'El tipo que devuelve el método. Acá void también es un tipo.')],
      ['type', 111, 240, t('package and class', 'paquete y clase'), pattern, t('The class where the method is, with its package. It ends in a dot, which joins it to the name.', 'La clase donde está el método, con su paquete. Termina en un punto, que la une al nombre.')],
      ['name', 355, 86, t('name', 'nombre'), name, t('The name of the method, or a part of it with an asterisk.', 'El nombre del método, o una parte con un asterisco.')],
      ['params', 445, 112, t('parameters', 'parámetros'), params, t('The types of the parameters, in order.', 'Los tipos de los parámetros, en orden.')],
    ];
    for (const [id, x, w, caption, value, info] of columns) {
      k.details(id, info);
      s += `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${caption}" data-node="${id}"><rect x="${x}" y="116" width="${w}" height="33" rx="5" fill="${C.panel}" stroke="${C.orange}" stroke-opacity="0.6"/>${k.txt(x + 7, 127.5, caption, 10, C.muted)}${k.mono(x + 7, 142.5, value, 12, C.ink, 'start', 'font-weight="700"')}</g>`;
    }
    s += k.txt(637, 137, t(`reaches ${reached} of 8`, `alcanza ${reached} de 8`), 13, C.blue, 'middle', 'font-weight="700"');
    s += k.container('container', 35, 176, 690, 176);
    methods.forEach((m, i) => {
      const y = 193 + i * 19, good = fits.map((f) => f(m)), n = good.filter(Boolean).length;
      const texts = [m[0], m[1], m[2], `(${m[3].join(', ')})`];
      const body = columns.map(([, x, w], c) => (good[c] ? cell(x, y + 1, w, 15) + tick(x + 4, y + 9, C.blue) : '') + k.mono(x + 16, y + 12.5, texts[c], 11, good[c] ? C.ink : C.muted)).join('');
      s += row('m' + (i + 1), `${m[2]}${texts[3]}`, y, 43, 674, 17, body + (n === 4 ? badge(585, y + 1, 104, 15, t('reached', 'alcanzado')) : k.txt(637, y + 12.5, t(`fits in ${n} of 4`, `encaja en ${n} de 4`), 11, C.muted, 'middle')),
        n === 4 ? t('It fits in the four parts: the advice will run on it.', 'Encaja en las cuatro partes: el advice va a correr en él.') : t('Some part does not fit, so the expression does not reach it.', 'Alguna parte no encaja, así que la expresión no lo alcanza.'));
    });
    if (step === 0) {
      k.toggle('ret', 'It returns', 'Devuelve', [['*', '*', '*'], ['void', 'void', 'void'], ['int', 'int', 'int']], ret);
      k.toggle('name', 'Name', 'Nombre', [['pay', 'pay', 'pay'], ['p*', 'p*', 'p*'], ['*', '*', '*']], name);
    } else {
      k.toggle('type', 'Package and class', 'Paquete y clase', [['star', 'fees.*', 'fees.*'], ['dots', 'fees..*', 'fees..*'], ['up', 'club.lab19.*', 'club.lab19.*']], type);
      k.toggle('params', 'Parameters', 'Parámetros', [['(*)', '(*)', '(*)'], ['(..)', '(..)', '(..)'], ['()', '()', '()'], ['(String, ..)', '(String, ..)', '(String, ..)']], params);
    }
    return s;
  },

  experiment: B('In the second scene, change one part at a time. Which change lets `FeeReport` in, and which one leaves all eight out?', 'En la segunda escena, cambiá una parte por vez. ¿Qué cambio deja entrar a `FeeReport`, y cuál deja afuera a los ocho?'),

  lab: [
    {
      title: B('Only the name', 'Solo el nombre'),
      text: B('`Reach` starts the club with an advice on the expression that you give it, calls the eight methods, and prints the ones that the advice saw. Look first at the signatures of the three classes: every experiment uses them.', '`Reach` arranca el club con un advice en la expresión que le des, llama a los ocho métodos, e imprime los que vio el advice. Mirá primero las firmas de las tres clases: las usan todos los experimentos.'),
      open: ['FeeService.java', 'FeeReport.java', 'BookingService.java', 'PointcutsTest.java'],
      predict: B('The expression of the first scene names the class `FeeService`. `execution(* pay(..))` names no class. Will it reach a method of another class?', 'La expresión de la primera escena nombra la clase `FeeService`. `execution(* pay(..))` no nombra ninguna. ¿Va a alcanzar algún método de otra clase?'),
      scene: 0,
      run: 'byName',
      see: [T('None: only the two that are called `pay`. The second one has two parameters, and `(..)` accepts it.', 'Ninguno: solo los dos que se llaman `pay`. El segundo tiene dos parámetros, y `(..)` lo acepta.', 'execution(* pay(..))', '  FeeService.pay(String)', '  FeeService.pay(String, int)')],
      why: B('The return type and the parameters accept anything, and the class is not written. Only the name is left to choose, and no other class of the club has a method called `pay`.', 'El tipo que devuelve y los parámetros aceptan cualquier cosa, y la clase no está escrita. Para elegir queda solo el nombre, y ninguna otra clase del club tiene un método que se llame `pay`.'),
      limit: B('If tomorrow another bean has a method called `pay`, this expression reaches it too, whatever it pays. That is why the package is usually written.', 'Si mañana otro bean tiene un método que se llama `pay`, esta expresión también lo alcanza, pague lo que pague. Por eso se suele escribir el paquete.'),
      change: {
        text: B('In `byName`, change `pay` to `p*`, run it again, and look for the method that came in.', 'En `byName`, cambiá `pay` por `p*`, volvé a correr, y buscá el que entró.'),
        result: B('`FeeReport.print()` appears, because it also starts with p, and the experiment ends with `FAILED`: the assertion expected two methods.', 'Aparece `FeeReport.print()`, porque también empieza con p, y el experimento termina con `FAILED`: la aserción esperaba dos métodos.'),
        covered: 'byPrefix',
      },
    },
    {
      title: B('Only the return type', 'Solo el tipo que devuelve'),
      text: B('Now the name is an asterisk, and the first part says `void`.', 'Ahora el nombre es un asterisco, y la primera parte dice `void`.'),
      open: ['FeeService.java', 'FeeReport.java', 'BookingService.java'],
      predict: B('How many of the eight does `execution(void *(..))` reach? Count them before you run it.', '¿A cuántos de los ocho alcanza `execution(void *(..))`? Contalos antes de correr.'),
      scene: 0,
      run: 'byReturnType',
      see: [T('Five, of two different classes.', 'Cinco, de dos clases distintas.', 'execution(void *(..))', '  FeeService.pay(String)', '  FeeService.pay(String, int)', '  FeeService.closeYear()', '  BookingService.book(String)', '  BookingService.cancel(int)')],
      why: B('`void` is compared like any other type. `debtOf`, `print` and `total` return something, so they do not fit in the first part.', '`void` se compara como cualquier otro tipo. `debtOf`, `print` y `total` devuelven algo, así que no encajan en la primera parte.'),
      limit: B('The five have nothing else in common. An expression can be correct and still mix methods of the fees with methods of the bookings.', 'Los cinco no tienen nada más en común. Una expresión puede estar bien escrita y aun así mezclar métodos de las cuotas con métodos de las reservas.'),
    },
    {
      title: B('Only the parameters', 'Solo los parámetros'),
      text: B('The experiment tries two expressions that differ in one asterisk: `execution(* *())` and `execution(* *(*))`.', 'El experimento prueba dos expresiones que se diferencian en un asterisco: `execution(* *())` y `execution(* *(*))`.'),
      open: ['PointcutsTest.java'],
      predict: B('There is one method that neither of the two reaches. Which one?', 'Hay un método al que no alcanza ninguna de las dos. ¿Cuál es?'),
      scene: 1,
      run: 'byParameters',
      see: [T('`pay(String, int)` is in neither list: the first one asks for none, and the second one for exactly one.', '`pay(String, int)` no está en ninguna lista: la primera pide ninguno, y la segunda exactamente uno.', 'execution(* *())', '  FeeService.closeYear()', '  FeeReport.print()', '  FeeReport.total()', 'execution(* *(*))', '  FeeService.pay(String)', '  FeeService.debtOf(String)', '  BookingService.book(String)', '  BookingService.cancel(int)')],
      why: B('Empty parentheses do not mean "it does not matter": they mean no parameters. What says that it does not matter is `(..)`.', 'Los paréntesis vacíos no quieren decir «da igual»: quieren decir sin parámetros. Lo que dice que da igual es `(..)`.'),
      limit: B('An expression this wide reaches more than what you see here. The last assertion checks that `clubConfig` got a proxy too: its `@Bean` methods have no parameters either.', 'Una expresión tan amplia alcanza más de lo que ves acá. La última aserción comprueba que `clubConfig` también recibió un proxy: sus métodos `@Bean` tampoco tienen parámetros.'),
      change: {
        text: B('In the second expression, change `(*)` to `(String, ..)`: a `String` first, and then whatever there is.', 'En la segunda expresión, cambiá `(*)` por `(String, ..)`: primero un `String`, y después lo que haya.'),
        result: B('`pay(String, int)` comes in, and `cancel(int)` goes out, because its only parameter is not a `String`. It ends with `FAILED`: the list is no longer the one that the assertion expects.', 'Entra `pay(String, int)`, y sale `cancel(int)`, porque su único parámetro no es un `String`. Termina con `FAILED`: la lista ya no es la que espera la aserción.'),
        covered: 'firstIsString',
      },
    },
    {
      title: B('A whole package', 'Un paquete entero'),
      text: B('Read this one slowly: `execution(* club.lab19.fees.*.*(..))`. After the package there are two asterisks, one for the class and one for the method. The experiment also says which beans got a proxy.', 'Leé esta despacio: `execution(* club.lab19.fees.*.*(..))`. Después del paquete hay dos asteriscos, uno por la clase y otro por el método. El experimento dice además qué beans recibieron un proxy.'),
      open: ['PointcutsTest.java', 'ClubConfig.java'],
      predict: B('`FeeReport` is in `club.lab19.fees.report`. Will `print` and `total` be on the list?', '`FeeReport` está en `club.lab19.fees.report`. ¿Van a estar `print` y `total` en la lista?'),
      scene: 1,
      run: 'onePackage',
      see: [T('They are not. And only one of the three beans has a proxy.', 'No están. Y solo uno de los tres beans tiene un proxy.', 'execution(* club.lab19.fees.*.*(..))', '  FeeService.pay(String)', '  FeeService.pay(String, int)', '  FeeService.debtOf(String)', '  FeeService.closeYear()', 'Beans with a proxy: [feeService]')],
      why: B('Each asterisk stands for one name between dots, so `fees.*` is a class that is right there, in `fees`. And Spring compared the expression with each bean at startup: where it reached no method, it put no proxy.', 'Cada asterisco vale por un nombre entre puntos, así que `fees.*` es una clase que está ahí mismo, en `fees`. Y Spring comparó la expresión con cada bean al arrancar: donde no alcanzaba ningún método, no puso un proxy.'),
      limit: B('Naming a package further up does not widen the net. `execution(* club.lab19.*.*(..))` reaches none of the eight, because no class of theirs is directly in `club.lab19`.', 'Nombrar un paquete de más arriba no agranda la red. `execution(* club.lab19.*.*(..))` no alcanza a ninguno de los ocho, porque ninguna de sus clases está directamente en `club.lab19`.'),
      change: {
        text: B('Add one dot: `club.lab19.fees..*.*(..)`.', 'Agregá un punto: `club.lab19.fees..*.*(..)`.'),
        result: B('`print` and `total` come in, and the last line says `[feeService, feeReport]`. The two dots stand for any number of packages in the middle, even none. It ends with `FAILED`, because the assertion expected four methods.', 'Entran `print` y `total`, y la última línea dice `[feeService, feeReport]`. Los dos puntos valen por cualquier cantidad de paquetes en el medio, incluso ninguno. Termina con `FAILED`, porque la aserción esperaba cuatro métodos.'),
        covered: 'withPackagesInside',
      },
    },
    {
      title: B('By annotation', 'Por anotación'),
      text: B('`Audited` is an annotation of the club: it has no code, it only marks. Look for the two methods that have it. The expression names the annotation, with its package.', '`Audited` es una anotación del club: no tiene código, solo marca. Buscá los dos métodos que la tienen. La expresión nombra la anotación, con su paquete.'),
      open: ['Audited.java', 'FeeService.java', 'BookingService.java'],
      predict: B('Could you write one `execution` that reaches those two methods and no other one?', '¿Podrías escribir un solo `execution` que alcance a esos dos métodos y a ningún otro?'),
      scene: 2,
      run: 'byAnnotation',
      see: [T('The two marked ones, of two classes and with different signatures.', 'Los dos marcados, de dos clases y con firmas distintas.', '@annotation(club.lab19.Audited)', '  FeeService.pay(String, int)', '  BookingService.cancel(int)')],
      why: B('`@annotation` does not look at the signature, only at what is written on the method. The decision is now next to each method, and not in the expression.', '`@annotation` no mira la firma, solo lo que está escrito sobre el método. La decisión queda ahora al lado de cada método, y no en la expresión.'),
      limit: B('Whoever writes a new method has to remember the annotation. If they forget it, the advice does not run and nothing warns.', 'Quien escribe un método nuevo tiene que acordarse de la anotación. Si se olvida, el advice no corre y nada avisa.'),
    },
    {
      title: B('By the name of the bean', 'Por el nombre del bean'),
      text: B('`bean(*Service) && !execution(* pay(..))` has two halves. The first one chooses beans by their name; the second one, with `!`, takes away the methods called `pay`.', '`bean(*Service) && !execution(* pay(..))` tiene dos mitades. La primera elige beans por su nombre; la segunda, con `!`, saca a los métodos que se llaman `pay`.'),
      open: ['ClubConfig.java', 'PointcutsTest.java'],
      predict: B('What are the three beans of `ClubConfig` called? Which methods are left, then?', '¿Cómo se llaman los tres beans de `ClubConfig`? ¿Qué métodos quedan, entonces?'),
      scene: 2,
      run: 'byBeanName',
      see: [T('Four: `feeReport` does not end in Service, and the two `pay` were taken away.', 'Cuatro: `feeReport` no termina en Service, y a los dos `pay` los sacó la otra mitad.', 'bean(*Service) && !execution(* pay(..))', '  FeeService.debtOf(String)', '  FeeService.closeYear()', '  BookingService.book(String)', '  BookingService.cancel(int)')],
      why: B('Each half is a complete expression, which says yes or no for each method. `&&` keeps the ones that get a yes from both.', 'Cada mitad es una expresión completa, que dice sí o no para cada método. `&&` se queda con los que reciben un sí de las dos.'),
      limit: B('What counts is the name of the bean, not the name of the class, and capital letters count too. `bean` belongs to Spring: an `@Aspect` that Spring applies can use it, and one that AspectJ weaves cannot.', 'Lo que vale es el nombre del bean, no el de la clase, y también cuentan las mayúsculas. `bean` es de Spring: un `@Aspect` que aplica Spring lo puede usar, y uno que teje AspectJ no.'),
    },
    {
      title: B('In an aspect, with names', 'En un aspect, con nombres'),
      text: B('`AuditAspect` has two methods with `@Pointcut`, and an advice that names them: `inFees() && audited()`. The experiment starts the club with that aspect, and prints each call before making it. In your IDE, put a breakpoint inside `note` and look at the stack of calls when it stops.', '`AuditAspect` tiene dos métodos con `@Pointcut`, y un advice que los nombra: `inFees() && audited()`. El experimento arranca el club con ese aspect, e imprime cada llamada antes de hacerla. En tu IDE, poné un breakpoint adentro de `note` y mirá la pila de llamadas cuando se detenga.'),
      open: ['AuditAspect.java', 'PointcutsTest.java'],
      predict: B('The test calls `pay(Ana)`, `pay(Ana, 50)` and `cancel(7)`. After which of the three will the line of the advice appear?', 'El test llama a `pay(Ana)`, `pay(Ana, 50)` y `cancel(7)`. ¿Después de cuál de las tres va a aparecer la línea del advice?'),
      scene: 2,
      run: 'namedPointcuts',
      see: [
        T('Only the second one is in the fees and also has the annotation.', 'Solo la segunda está en las cuotas y además tiene la anotación.', 'pay(Ana)', 'pay(Ana, 50)', '  audit: on record', 'cancel(7)'),
        I('It stops once. Further down in the stack is the proxy of `FeeService`, and below it, `namedPointcuts`.', 'Se detiene una sola vez. Más abajo en la pila está el proxy de `FeeService`, y debajo de él, `namedPointcuts`.'),
      ],
      why: B('`pay(Ana)` is in the package but has no annotation; `cancel(7)` has it, but is in the bookings. `&&` leaves both out.', '`pay(Ana)` está en el paquete pero no tiene la anotación; `cancel(7)` la tiene, pero está en las reservas. `&&` deja afuera a las dos.'),
      limit: B('A method with `@Pointcut` runs nothing: it is empty, returns `void`, and is only a name. From another class it is written whole, as `oneOrTheOther` does: `club.lab19.AuditAspect.inFees()`.', 'Un método con `@Pointcut` no corre nada: está vacío, devuelve `void`, y es solo un nombre. Desde otra clase se escribe entero, como hace `oneOrTheOther`: `club.lab19.AuditAspect.inFees()`.'),
      change: {
        text: B('In `AuditAspect`, change `&&` to `||` and run it again.', 'En `AuditAspect`, cambiá `&&` por `||` y volvé a correr.'),
        result: B('The line appears after the three calls: now it is enough to be in the fees or to have the annotation. It ends with `FAILED`, because the assertion expected it only once.', 'La línea aparece después de las tres llamadas: ahora basta con estar en las cuotas o con tener la anotación. Termina con `FAILED`, porque la aserción la esperaba una sola vez.'),
        covered: 'oneOrTheOther',
      },
    },
    {
      title: B('Two mistakes', 'Dos errores'),
      text: B('The first expression has a typo in the name of the method: `pya`. The second one writes `FeeService` without its package.', 'La primera expresión tiene un error de tipeo en el nombre del método: `pya`. La segunda escribe `FeeService` sin su paquete.'),
      open: ['PointcutsTest.java'],
      predict: B('Which of the two stops the startup, and which one goes by unnoticed?', '¿Cuál de las dos frena el arranque, y cuál pasa sin que nadie se entere?'),
      scene: 0,
      run: 'mistakes',
      see: [T('The typo reaches nothing, in silence. The class without its package does not let the context start.', 'El error de tipeo no alcanza nada, en silencio. La clase sin su paquete no deja arrancar el contexto.', 'execution(* pya(..))', '  (none)', 'execution(* FeeService.*(..))', '  warning no match for this type name: FeeService [Xlint:invalidAbsoluteTypeName]')],
      why: B('A class without wildcards is looked for, and `FeeService` alone is not found. The name of a method is only compared: that none is called `pya` is a valid answer.', 'Una clase sin comodines se busca, y `FeeService` a secas no se encuentra. El nombre de un método solo se compara: que ninguno se llame `pya` es una respuesta válida.'),
      limit: B('In an aspect of the same package as `FeeService`, the short name does work. The whole name works from everywhere. Against the typo, only a test that checks that the advice runs helps you.', 'En un aspect del mismo paquete que `FeeService`, el nombre corto sí sirve. El nombre entero sirve desde cualquier lado. Contra el error de tipeo, solo te ayuda un test que compruebe que el advice corre.'),
    },
  ],

  takeaway: B(
    'A pointcut expression reaches the methods that fit in all its parts: return type, package and class, name and parameters. `*` stands for one thing and `..` for any amount. `within`, `@annotation` and `bean` choose in other ways, and everything is combined with `&&`, `||` and `!`.',
    'Una pointcut expression alcanza a los métodos que encajan en todas sus partes: tipo que devuelve, paquete y clase, nombre y parámetros. `*` vale por una cosa y `..` por cualquier cantidad. `within`, `@annotation` y `bean` eligen de otra manera, y todo se combina con `&&`, `||` y `!`.',
  ),

  source: ['Spring Framework 5.3 · Declaring a pointcut', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#aop-pointcuts'],

  terms: [
    {
      id: 'pointcut-expression',
      short: B('The text that says which methods a pointcut reaches, for example `execution(* pay(..))`. It is written in the language of AspectJ.', 'El texto que dice a qué métodos alcanza un pointcut, por ejemplo `execution(* pay(..))`. Se escribe en el lenguaje de AspectJ.'),
      more: B('Spring compares it with the methods of each bean, and puts a proxy on the beans where it reaches some. With `@Pointcut` it gets a name, and other expressions can use it.', 'Spring la compara con los métodos de cada bean, y les pone un proxy a los beans donde alcanza alguno. Con `@Pointcut` recibe un nombre, y otras expresiones la pueden usar.'),
      match: { en: ['pointcut expression', 'pointcut expressions'], es: ['pointcut expression', 'pointcut expressions'] },
      see: ['pointcut', 'pointcut-designator'],
      scene: 0,
    },
    {
      id: 'pointcut-designator',
      term: B('Pointcut designator', 'Pointcut designator'),
      short: B('The word that an expression starts with, and that says what it looks at: `execution`, the signature; `within`, the class; `@annotation`, an annotation of the method; `bean`, the name of the bean. All of them come from AspectJ except `bean`, which Spring adds.', 'La palabra con la que empieza una expresión, y que dice qué mira: `execution`, la firma; `within`, la clase; `@annotation`, una anotación del método; `bean`, el nombre del bean. Todas vienen de AspectJ salvo `bean`, que la agrega Spring.'),
      more: B('Spring AOP also has `this`, `target` and `args`, among others. AspectJ has others for other join points, such as `call` or `get`, which fail in Spring: it only works with executions of methods.', 'Spring AOP tiene además `this`, `target` y `args`, entre otros. Los de AspectJ para otros join points, como `call` o `get`, fallan en Spring: solo trabaja con ejecuciones de métodos.'),
      match: { en: ['pointcut designator', 'pointcut designators'], es: ['pointcut designator', 'pointcut designators'] },
      see: ['pointcut-expression', 'join-point'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('What does `execution(* pay(..))` reach?', '¿Qué alcanza `execution(* pay(..))`?'),
      [
        B('The methods called `pay` that have two parameters, one for each dot', 'Los métodos llamados `pay` que tienen dos parámetros, uno por cada punto'),
        B('The methods called `pay` of the classes in the package of the aspect', 'Los métodos llamados `pay` de las clases del paquete del aspect'),
        B('The methods called `pay` of any class, whatever they receive', 'Los métodos llamados `pay` de cualquier clase, reciban lo que reciban'),
      ],
      2,
      B('Only the name chooses. The `*` accepts any return type, `(..)` accepts any parameters, even none, and as there is no class written, any class will do.', 'Elige solo el nombre. El `*` acepta cualquier tipo devuelto, `(..)` acepta cualquier parámetro, incluso ninguno, y como no hay una clase escrita, vale cualquiera.'),
      [
        B('The two dots are a single sign, and do not count parameters. In `byName`, `pay(String)` was also on the list.', 'Los dos puntos son un solo signo, y no cuentan parámetros. En `byName`, `pay(String)` también estaba en la lista.'),
        B('In `byName` nobody wrote a package, and it reached `FeeService`, which is in `fees`. A part that is missing does not restrict.', 'En `byName` nadie escribió un paquete, y alcanzó a `FeeService`, que está en `fees`. Una parte que falta no restringe.'),
        null,
      ],
      tip(
        2,
        at('A list at the door of the party of the club. Tonight it has a single line: first name Juan, any surname, with any company.', 'Una lista en la puerta de la fiesta del club. Hoy tiene un solo renglón: nombre Juan, cualquier apellido, con cualquier compañía.', { list: P.B(190, 20, 260, 54, 'Juan', 'hot', ['any surname, any company', 'cualquier apellido y compañía']) }),
        at('Three groups arrive.', 'Llegan tres grupos.', { g1: P.B(30, 100, 180, 54, 'Juan Paz', '', ['alone', 'solo']), g2: P.B(230, 100, 180, 54, 'Ana Paz', '', ['with Juan', 'con Juan']), g3: P.B(430, 100, 180, 54, 'Juan Rey', '', ['with four friends', 'con cuatro amigos']), ...P.Q(['Who is on the list?', '¿Quién está en la lista?'], 'hot', 195) }),
        at('The two Juans, one alone and the other with four. The list only chose by the first name, and that is what the expression does with pay.', 'Los dos Juanes, uno solo y el otro con cuatro. La lista eligió solo por el nombre, y eso hace la expresión con pay.', { g1: P.B(30, 100, 180, 54, 'pay()', 'ok'), g2: P.B(230, 100, 180, 54, 'debtOf(pay)', 'dim'), g3: P.B(430, 100, 180, 54, 'pay(a, b, c, d)', 'ok'), ...P.Q(['only the name chooses', 'elige solo el nombre'], 'ok', 195) }),
      ),
    ),
    Q(
      B('An advice has `execution(* club.lab19.fees.*.*(..))`. It runs on the methods of `FeeService` and never on those of `FeeReport`, which is in `club.lab19.fees.report`. What do you change so that it runs on both?', 'Un advice tiene `execution(* club.lab19.fees.*.*(..))`. Corre en los métodos de `FeeService` y nunca en los de `FeeReport`, que está en `club.lab19.fees.report`. ¿Qué cambiás para que corra en los dos?'),
      [
        B('`fees.*` to `fees..*`, which also goes into the packages inside', '`fees.*` por `fees..*`, que también entra en los paquetes de adentro'),
        B('`(..)` to `()`, because the methods of the report receive no parameters', '`(..)` por `()`, porque los métodos del reporte no reciben parámetros'),
        B('The first `*` to `String`, which is the type that `print` returns', 'El primer `*` por `String`, que es el tipo que devuelve `print`'),
      ],
      0,
      B('The asterisk after `fees.` stands for one name, and `FeeReport` has one more package in front. Two dots stand for any number of packages, even none, so `FeeService` stays.', 'El asterisco después de `fees.` vale por un solo nombre, y `FeeReport` tiene un paquete más adelante. Dos puntos valen por cualquier cantidad de paquetes, incluso ninguno, así que `FeeService` sigue entrando.'),
      [
        null,
        B('`(..)` already accepts a method without parameters. With `()` you lose almost all of `FeeService`, and the report stays out.', '`(..)` ya acepta un método sin parámetros. Con `()` perdés casi todo `FeeService`, y el reporte sigue afuera.'),
        B('That `*` already accepts `String`. The part that leaves the report out is another one.', 'Ese `*` ya acepta `String`. La parte que deja afuera al reporte es otra.'),
      ],
      tip(
        2,
        at('A cupboard of the club, with one shelf for the balls. On the shelf there are two balls and a bag, and inside the bag, one more ball.', 'Un armario del club, con un estante para las pelotas. En el estante hay dos pelotas y una bolsa, y adentro de la bolsa, una pelota más.', { shelf: P.L(60, 50, 520, 90), b1: P.R(90, 82, ['ball 1', 'pelota 1'], 'gold', 80), b2: P.R(190, 82, ['ball 2', 'pelota 2'], 'gold', 80), bag: P.L(330, 62, 210, 66), bn: P.X(385, 100, ['bag', 'bolsa'], 'dim'), b3: P.R(430, 82, ['ball 3', 'pelota 3'], 'gold', 80) }),
        at('Somebody is asked to bring each ball that is on the shelf, without opening anything.', 'A alguien le piden que traiga cada pelota que esté sobre el estante, sin abrir nada.', { ...P.Q(['How many does this person bring? What would you ask for to get the three?', '¿Cuántas trae? ¿Qué le pedirías para tener las tres?'], 'hot', 185) }),
        at('Two. For the three, you have to ask to look inside the bags too. The shelf is the package fees, the bag is report, and looking inside is the second dot.', 'Dos. Para las tres, hay que pedir que mire también adentro de las bolsas. El estante es el paquete fees, la bolsa es report, y mirar adentro es el segundo punto.', { b1: P.R(90, 82, ['ball 1', 'pelota 1'], 'ok', 80), b2: P.R(190, 82, ['ball 2', 'pelota 2'], 'ok', 80), b3: P.R(430, 82, ['ball 3', 'pelota 3'], 'ok', 80), bn: P.X(385, 100, 'report', 'dim'), ...P.Q(['fees..* also looks inside', 'fees..* mira también adentro'], 'ok', 185) }),
      ),
    ),
    Q(
      B('An aspect of the package `club.lab19` has `@Before("execution(* FeeService.*(..))")`. The class `FeeService` is in `club.lab19.fees`. What happens?', 'Un aspect del paquete `club.lab19` tiene `@Before("execution(* FeeService.*(..))")`. La clase `FeeService` está en `club.lab19.fees`. ¿Qué pasa?'),
      [
        B('The advice runs on every class called `FeeService`, in any package', 'El advice corre en toda clase llamada `FeeService`, en cualquier paquete'),
        B('The context starts, and the advice never runs on any method', 'El contexto arranca, y el advice no corre nunca en ningún método'),
        B('The context does not start, because that class is not found', 'El contexto no arranca, porque esa clase no se encuentra'),
      ],
      2,
      B('A class without wildcards has to exist, and with the short name it is not found from another package. Its whole name is missing: `club.lab19.fees.FeeService`.', 'Una clase sin comodines tiene que existir, y con el nombre corto no se la encuentra desde otro paquete. Le falta el nombre entero: `club.lab19.fees.FeeService`.'),
      [
        B('That happens with the name of a method, which is only compared. To ask for any package you would have to write `*..FeeService`.', 'Eso pasa con el nombre de un método, que solo se compara. Para pedir cualquier paquete habría que escribir `*..FeeService`.'),
        B('That was the other expression of `mistakes`, the one with the typo in the name of the method. Here the mistake is in the class.', 'Esa era la otra expresión de `mistakes`, la del error de tipeo en el nombre del método. Acá el error está en la clase.'),
        null,
      ],
      tip(
        2,
        at('Two orders for the messenger of the club. The first one: go to every house in the town where a Mr. Pya lives.', 'Dos encargos para el mensajero del club. El primero: ir a toda casa del pueblo donde viva un señor Pya.', { o1: P.B(40, 30, 270, 54, ['houses of a Pya', 'casas de un Pya']), r1: P.R(100, 100, ['he looked: none', 'buscó: ninguna'], 'dim', 150) }),
        at('The second one: take this parcel to number 742. There is no street written.', 'El segundo: llevar este paquete al número 742. No dice en qué calle.', { o2: P.B(330, 30, 270, 54, ['number 742', 'número 742'], 'hot', ['street: ?', 'calle: ?']), ...P.Q(['Can he set out with the second order?', '¿Puede salir con el segundo encargo?'], 'hot', 185) }),
        at('No: he gives it back before leaving. The first one is a search that can find nobody; the second one names one place, and it is not known which. The street is the package of the class.', 'No: lo devuelve antes de salir. El primero es una búsqueda, que puede no encontrar a nadie; el segundo nombra un lugar, y no se sabe cuál. La calle es el paquete de la clase.', { o2: P.B(330, 30, 270, 54, 'FeeService', 'bad', ['package: ?', 'paquete: ?']), r2: P.R(390, 100, ['given back', 'devuelto'], 'bad', 150), o1: P.B(40, 30, 270, 54, 'pya'), ...P.Q(['a class is looked for before starting', 'una clase se busca antes de arrancar'], 'ok', 185) }),
      ),
    ),
  ],
}));

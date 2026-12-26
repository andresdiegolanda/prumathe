/* 17 What AOP solves: some code is needed in many methods and belongs to none of them. An aspect has
   it once, with a rule that says where it applies. The five names: aspect, advice, pointcut, join point, weaving. */
SPRING_LESSON('why-aop', ({ B, M, F, Q, T, I, tip, at, P, svg, box, label, arrow, fig }) => ({
  intro: B('Some code is needed in many methods and belongs to none of them. Write it once, and say where it goes.', 'Hay código que hace falta en muchos métodos y no es de ninguno. Escribilo una vez, y decí dónde va.'),

  scenes: [
    F(
      B('The same line in three classes', 'La misma línea en tres clases'),
      [
        M('The club wants a log: one line for each thing that is done. Ana pays, and `pay` first writes its line and then does its job.', 'El club quiere un log: una línea por cada cosa que se hace. Ana paga, y `pay` primero escribe su línea y después hace su trabajo.', { go: ['pay', 'test', 'fees:1', 'purple'], mark: ['fees:2', 'out:1', 'out:2'], at: 'fees' }),
        M('Booking a court and signing up a member need it too. The line is copied into the other two classes.', 'Reservar una cancha y anotar a un socio también lo necesitan. La línea se copia en las otras dos clases.', { go: ['println("log: ...")', 'fees:2', 'members:2', 'orange'], mark: ['fees:2', 'bookings:2', 'members:2'], at: 'members' }),
        M('Writing the log is not the job of any of the three, and it cuts across all of them. That is a cross-cutting concern.', 'Escribir el log no es el trabajo de ninguna de las tres, y las atraviesa a todas. Eso es un cross-cutting concern.', { mark: ['fees:2', 'bookings:2', 'members:2'], add: [['card', 270, 300, 220, 46, B('the log', 'el log'), B('in all, owned by none', 'en todas, y de ninguna')], ['arrow', 268, 322, 215, 206, 'orange'], ['arrow', 380, 298, 380, 257, 'orange'], ['arrow', 492, 322, 545, 206, 'orange']], at: [380, 340] }),
        M('In `cancel`, somebody forgot the copy. The booking is cancelled, the log does not say it, and nothing fails.', 'En `cancel`, alguien se olvidó de la copia. La reserva se cancela, el log no lo dice, y no falla nada.', { go: ['cancel', 'test', 'bookings:5', 'purple'], mark: ['bookings:5', 'bookings:6', 'out:5'], at: 'out' }),
      ],
      B('Three copies are not a disaster. The problem grows with them: each new method has to remember the line, and changing it means opening every class.', 'Tres copias no son un desastre. El problema crece con ellas: cada método nuevo se tiene que acordar de la línea, y cambiarla es abrir todas las clases.'),
    ),
    F(
      B('Once, and with a rule', 'Una sola vez, y con una regla'),
      [
        M('The line leaves the three classes and is written once, in a class of its own. That class is an aspect.', 'La línea sale de las tres clases y se escribe una sola vez, en una clase propia. Esa clase es un aspect.', { go: ['println("log: ...")', 'clean', 'aspect:5', 'orange'], mark: ['aspect:5'], at: 'aspect' }),
        M('An aspect says two things. What to do is the advice: here, writing the name of the method that was called.', 'Un aspect dice dos cosas. Qué hacer es el advice: acá, escribir el nombre del método que se llamó.', { mark: ['aspect:4', 'aspect:5'], at: 'aspect' }),
        M('Where to do it is the pointcut, a rule. This one chooses the beans whose name ends in `Service`: three of the four.', 'Dónde hacerlo es el pointcut, una regla. Esta elige los beans con un nombre que termina en `Service`: tres de los cuatro.', { mark: ['aspect:3', 'feeService', 'bookingService', 'memberService'], at: 'aspect:3' }),
        M('While it starts, Spring reads the rule and puts a proxy with the advice in front of those three. Joining the aspect and the objects is called weaving.', 'Mientras arranca, Spring lee la regla y pone un proxy con el advice delante de esos tres. Unir el aspect con los objetos se llama weaving.', { go: ['weaving', 'aspect', 'bookingService', 'blue'], add: [['ring', 'r1', 352, 132, 176, 98, 'CGLIB proxy'], ['ring', 'r2', 538, 132, 176, 98, 'CGLIB proxy'], ['ring', 'r3', 538, 246, 176, 98, 'CGLIB proxy']], at: 'r3' }),
      ],
      B('The three classes do not mention the log any more, and that has a price: whoever reads `FeeService` does not see there that each call leaves a line.', 'Las tres clases ya no nombran el log, y eso tiene un precio: quien lee `FeeService` no ve ahí que cada llamada deja una línea.'),
    ),
    F(
      B('Which calls the rule reaches', 'A qué llamadas llega la regla'),
      [
        M('The test calls `book`, and the call reaches the proxy. A method that is about to run is a join point: a point where an aspect can step in.', 'El test llama a `book`, y la llamada llega al proxy. Un método que está por correr es un join point: un punto donde un aspect puede intervenir.', { go: ['book', 'test', [352, 186], 'purple'], mark: ['ring-bookingService'], at: 'ring-bookingService' }),
        M('The pointcut chose this join point, so the advice runs: it writes `log: book`.', 'El pointcut eligió este join point, así que corre el advice: escribe `log: book`.', { go: ['log: book', 'aspect:3', 'out:1', 'blue'], mark: ['aspect:1', 'out:1'], at: 'aspect' }),
        M('Then the method of your object runs, and it only books the court.', 'Después corre el método de tu objeto, que solo reserva la cancha.', { go: ['book', [352, 186], 'bookingService', 'purple'], mark: ['out:2'], at: 'bookingService' }),
        M('Now `cancel`, the forgotten one. It is a method of the same bean, so the rule reaches it: nobody had to remember anything.', 'Ahora `cancel`, el olvidado. Es un método del mismo bean, así que la regla lo alcanza: nadie se tuvo que acordar de nada.', { go: ['cancel', 'test', 'bookingService', 'purple'], mark: ['out:3', 'out:4'], at: 'out' }),
        M('And `read`, of `noticeBoard`. The pointcut does not choose it: there is no proxy and no line of the log.', 'Y `read`, de `noticeBoard`. El pointcut no lo elige: no hay proxy ni línea del log.', { go: ['read', 'test', 'noticeBoard', 'purple'], mark: ['noticeBoard', 'out:5'], at: 'noticeBoard' }),
      ],
      B('In Spring AOP, a join point is always the execution of a method of a bean. Reading a field is not one, so no aspect of Spring AOP can step in there.', 'En Spring AOP, un join point es siempre la ejecución de un método de un bean. Leer un campo no lo es, así que ahí no puede intervenir ningún aspect de Spring AOP.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('One line, copied where it does not belong.', 'Una línea, copiada donde no corresponde.'),
      t('What to do and where, in one class.', 'Qué hacer y dónde, en una sola clase.'),
      t('The rule chooses; nobody has to remember.', 'La regla elige; nadie se tiene que acordar.'),
    ];
    let s = k.heading(t('WHAT AOP SOLVES', 'QUÉ RESUELVE AOP'), claims[step]) + k.moment(step === 1 ? 'start' : 'call');

    if (step === 0) {
      const copy = t('The line of the log. It is the same in every method, except for the name.', 'La línea del log. Es igual en todos los métodos, salvo por el nombre.');
      s += k.code('fees', 35, 98, 220, 'FeesWithLog.java', ['void pay(String member) {', '  println("log: pay");', t('  // collects the fee', '  // cobra la cuota'), '}'], {
        info: t('Collects the fees, and also writes the log.', 'Cobra las cuotas, y además escribe el log.'), lines: { 2: copy },
      });
      s += k.code('bookings', 270, 98, 220, 'BookingsWithLog.java', ['void book(String member) {', '  println("log: book");', t('  // books the court', '  // reserva la cancha'), '}', 'void cancel(String member) {', t('  // frees the court', '  // libera la cancha'), '}'], {
        info: t('Books the court. One of its two methods does not have the line.', 'Reserva la cancha. Uno de sus dos métodos no tiene la línea.'), lines: { 2: copy, 6: t('The line of the log is missing here, and nothing says so.', 'Acá falta la línea del log, y nada lo avisa.') },
      });
      s += k.code('members', 505, 98, 220, 'MembersWithLog.java', ['void join(String member) {', '  println("log: join");', t('  // signs up the member', '  // anota al socio'), '}'], {
        info: t('Signs up the members, and also writes the log.', 'Anota a los socios, y además escribe el log.'), lines: { 2: copy },
      });
      s += k.caller('test', 35, 250, 150, t('a test', 'un test'), 'pay, book, cancel', { info: t('Who calls the methods of the three classes.', 'Quien llama a los métodos de las tres clases.') });
      s += k.output('out', 530, 262, 195, 'TERMINAL', ['log: pay', 'paid: Ana', 'log: book', 'booked: Ana', 'cancelled: Ana'], { info: t('What is printed. The cancellation has no line of the log.', 'Lo que se imprime. La cancelación no tiene su línea del log.') });
      return s;
    }

    const rule = step === 2 ? k.value('rule', '*Service') : '*Service';
    const reaches = (name) => (rule === '*Service' ? name !== 'noticeBoard' : rule === name);
    const cells = [
      ['bookingService', 'BookingService', 352, 132, t('It books and cancels, and does not mention the log.', 'Reserva y cancela, y no nombra el log.')],
      ['feeService', 'FeeService', 538, 132, t('It collects the fees, and does not mention the log.', 'Cobra las cuotas, y no nombra el log.')],
      ['noticeBoard', 'NoticeBoard', 352, 246, t('Another bean of the club. Its name does not end in Service.', 'Otro bean del club. Su nombre no termina en Service.')],
      ['memberService', 'MemberService', 538, 246, t('It signs up the members, and does not mention the log.', 'Anota a los socios, y no nombra el log.')],
    ];
    s += k.container('container', 340, 108, 385, 250);
    for (const [name, type, x, y, info] of cells) {
      if (step === 2 && reaches(name)) s += k.ring(`ring-${name}`, x, y, 176, 98, 'CGLIB proxy', { info: t('The proxy that Spring put here because the pointcut chooses this bean. It runs the advice.', 'El proxy que Spring puso acá porque el pointcut elige este bean. Corre el advice.') });
      s += k.bean(name, x + 16, y + 26, 144, name, type, { info });
    }

    if (step === 1) {
      s += k.code('aspect', 35, 96, 265, 'CallLog.java', ['@Aspect', 'class CallLog {', '  @Before("bean(*Service)")', '  void write(JoinPoint call) {', '    println("log: " + name);', '  }', '}'], {
        info: t('The aspect: what to do and where, together. The code is shortened.', 'El aspect: qué hacer y dónde, juntos. El código está abreviado.'),
        lines: {
          3: t('Between the quotes, the pointcut: the beans whose name ends in Service.', 'Entre las comillas, el pointcut: los beans con un nombre que termina en Service.'),
          5: t('The advice: the line that used to be copied. name is the name of the method that was called.', 'El advice: la línea que antes estaba copiada. name es el nombre del método que se llamó.'),
        },
      });
      s += k.line(304, 200, 336, 200, C.blue);
      s += k.code('clean', 35, 262, 265, 'FeeService.java', ['void pay(String member) {', t('  // collects the fee', '  // cobra la cuota'), '}'], { info: t('Without the line. The other two are the same: only their job is left.', 'Sin la línea. Las otras dos, igual: solo queda su trabajo.') });
      return s;
    }

    s += k.code('aspect', 35, 96, 265, 'CallLog.java', [`@Before("bean(${rule})")`, 'void write(JoinPoint call) {', '  println("log: " + name);', '}'], {
      info: t('The aspect, shortened: the rule on top, and what to do below.', 'El aspect, abreviado: arriba la regla, y abajo qué hacer.'),
      lines: { 1: t('The pointcut. Change it below the drawing.', 'El pointcut. Cambialo debajo del dibujo.') },
    });
    s += k.caller('test', 35, 222, 175, t('a test', 'un test'), 'book, cancel, read', { info: t('It calls two methods of bookingService and one of noticeBoard.', 'Llama a dos métodos de bookingService y a uno de noticeBoard.') });
    s += k.call(214, 240, reaches('bookingService') ? 348 : 364, 186);
    s += k.call(214, 254, reaches('noticeBoard') ? 348 : 364, 300);
    const lines = [];
    for (const [bean, method, did] of [['bookingService', 'book', 'booked: Ana'], ['bookingService', 'cancel', 'cancelled: Ana'], ['noticeBoard', 'read', 'notice: closed on Monday']]) {
      if (reaches(bean)) lines.push(`log: ${method}`);
      lines.push(did);
    }
    s += k.output('out', 35, 300, 235, 'TERMINAL', lines, { info: t('What is printed: the line of the log appears only in the calls that the rule reaches.', 'Lo que se imprime: la línea del log aparece solo en las llamadas que la regla alcanza.') });
    k.toggle('rule', 'Pointcut', 'Pointcut', [['*Service', 'bean(*Service)', 'bean(*Service)'], ['bookingService', 'bean(bookingService)', 'bean(bookingService)'], ['noticeBoard', 'bean(noticeBoard)', 'bean(noticeBoard)']], rule);
    return s;
  },

  experiment: B('In the third scene, change the pointcut. Which rings appear and which ones leave, and what happens to the lines of the log? The classes of the beans are always the same.', 'En la tercera escena, cambiá el pointcut. ¿Qué anillos aparecen y cuáles se van, y qué pasa con las líneas del log? Las clases de los beans son siempre las mismas.'),

  lab: [
    {
      title: B('Three copies', 'Tres copias'),
      text: B('Open the three classes and look for the line that starts with `log:`. The experiment creates the objects with `new` and calls one method of each: there is no Spring yet.', 'Abrí las tres clases y buscá la línea que empieza con `log:`. El experimento crea los objetos con `new` y llama a un método de cada uno: todavía no hay Spring.'),
      open: ['FeesWithLog.java', 'BookingsWithLog.java', 'MembersWithLog.java'],
      predict: B('If tomorrow the line has to say `audit:` instead of `log:`, how many files do you open?', 'Si mañana la línea tiene que decir `audit:` en lugar de `log:`, ¿cuántos archivos abrís?'),
      scene: 0,
      run: 'copiedThreeTimes',
      see: [T('Three calls, and each one writes its line before its job.', 'Tres llamadas, y cada una escribe su línea antes de su trabajo.', 'log: pay', 'paid: Ana', 'log: book', 'booked: Ana', 'log: join', 'joined: Zoe')],
      why: B('Three files, because the line is written three times. Collecting, booking and signing up have nothing in common, except this line that is not about any of them.', 'Tres archivos, porque la línea está escrita tres veces. Cobrar, reservar y anotar no tienen nada en común, salvo esta línea que no trata de ninguno.'),
      limit: B('The log is right: copied code works. What it lacks is somebody to keep the copies equal.', 'El log está bien: el código copiado funciona. Lo que le falta es alguien que mantenga iguales las copias.'),
    },
    {
      title: B('The copy that is missing', 'La copia que falta'),
      text: B('`BookingsWithLog` has two methods. The experiment books a court and then cancels.', '`BookingsWithLog` tiene dos métodos. El experimento reserva una cancha y después cancela.'),
      open: ['BookingsWithLog.java'],
      predict: B('What will tell you that something is missing in `cancel`: the compiler, an exception, or nothing?', '¿Qué te va a avisar que en `cancel` falta algo: el compilador, una excepción, o nada?'),
      scene: 0,
      run: 'forgottenCopy',
      see: [T('The cancellation is there, without its line of the log.', 'La cancelación está, sin su línea del log.', 'log: book', 'booked: Ana', 'cancelled: Ana')],
      why: B('Nothing. For Java, `cancel` is a correct method. That every method has to write in the log is a rule of the club, and it is not written anywhere.', 'Nada. Para Java, `cancel` es un método correcto. Que todo método tiene que escribir en el log es una regla del club, y no está escrita en ningún lado.'),
      limit: B('Moving the line to a shared method, such as `Log.write`, leaves one text to change. Each method would still have to remember to call it.', 'Pasar la línea a un método compartido, como `Log.write`, deja un solo texto para cambiar. Pero cada método se tendría que seguir acordando de llamarlo.'),
    },
    {
      title: B('One aspect', 'Un solo aspect'),
      text: B('`FeeService`, `BookingService` and `MemberService` do the same jobs without the line. `CallLog` has it: read there what it does and where. For now, take `@Aspect`, `@Before` and `@EnableAspectJAutoProxy` as they are.', '`FeeService`, `BookingService` y `MemberService` hacen los mismos trabajos sin la línea. La tiene `CallLog`: leé ahí qué hace y dónde. Por ahora, tomá `@Aspect`, `@Before` y `@EnableAspectJAutoProxy` como están.'),
      open: ['CallLog.java', 'FeeService.java', 'ClubConfig.java'],
      predict: B('What will be different in the output, compared with the output of `copiedThreeTimes`?', '¿Qué va a tener de distinto la salida, comparada con la de `copiedThreeTimes`?'),
      scene: 1,
      run: 'oneAspect',
      see: [T('Nothing: they are the same six lines.', 'Nada: son las mismas seis líneas.', 'log: pay', 'paid: Ana', 'log: book', 'booked: Ana', 'log: join', 'joined: Zoe')],
      why: B('`bean(*Service)` is the pointcut: it chooses the calls to beans whose name ends in `Service`. The method `write` is the advice, and it runs before each chosen call. `call` tells it which one it is.', '`bean(*Service)` es el pointcut: elige las llamadas a los beans con un nombre que termina en `Service`. El método `write` es el advice, y corre antes de cada llamada elegida. `call` le dice cuál es.'),
      limit: B('The aspect knows the name of the method, not what it means. If each line of the log had to say something different, one text for all would not be enough.', 'El aspect sabe el nombre del método, no qué significa. Si cada línea del log tuviera que contar algo propio, un solo texto para todas no alcanzaría.'),
      change: {
        text: B('In `CallLog`, change the rule to `bean(bookingService)` and run it again.', 'En `CallLog`, cambiá la regla por `bean(bookingService)` y volvé a correr.'),
        result: B('Only `log: book` is left of the three lines of the log, and it ends with `FAILED` because the assertion expects all three. You changed where, and did not touch what, nor any service.', 'De las tres líneas del log queda solo `log: book`, y termina con `FAILED` porque la aserción espera las tres. Cambiaste el dónde, y no tocaste el qué, ni ningún servicio.'),
        covered: 'narrowRule',
      },
    },
    {
      title: B('Nobody has to remember', 'Nadie se tiene que acordar'),
      text: B('Again a booking and a cancellation, now with `BookingService`. Look at its `cancel`: it does not have the line either.', 'Otra vez una reserva y una cancelación, ahora con `BookingService`. Mirá su `cancel`: tampoco tiene la línea.'),
      open: ['BookingService.java', 'CallLog.java'],
      predict: B('`CallLog` does not mention `cancel`. Will there be a line for it?', '`CallLog` no nombra a `cancel`. ¿Va a haber una línea para él?'),
      scene: 2,
      run: 'nothingForgotten',
      see: [T('Yes. Compare it with `forgottenCopy`.', 'Sí. Comparala con la de `forgottenCopy`.', 'log: book', 'booked: Ana', 'log: cancel', 'cancelled: Ana')],
      why: B('The rule names beans, not methods. Each call to a method of `bookingService` is a join point that it chooses, and that includes the methods that are added later.', 'La regla nombra beans, no métodos. Cada llamada a un método de `bookingService` es un join point que ella elige, y eso incluye los métodos que se agreguen después.'),
      limit: B('It reaches both the methods that you want and the ones that you do not. A rule that is too wide fills the log with lines that nobody asked for.', 'Alcanza a los métodos que querés y también a los que no. Una regla demasiado amplia llena el log de líneas que nadie pidió.'),
    },
    {
      title: B('Out of reach of the rule', 'Fuera del alcance de la regla'),
      text: B('`noticeBoard` is in the same container as the others. The experiment collects a fee and then reads the notice.', '`noticeBoard` está en el mismo contenedor que los demás. El experimento cobra una cuota y después lee el aviso.'),
      open: ['NoticeBoard.java', 'ClubConfig.java', 'CallLog.java'],
      predict: B('Two calls to two beans. How many lines of the log?', 'Dos llamadas a dos beans. ¿Cuántas líneas del log?'),
      scene: 2,
      run: 'outOfReach',
      see: [T('One. The notice has none.', 'Una. El aviso no tiene.', 'log: pay', 'paid: Ana', 'notice: closed on Monday')],
      why: B('The name `noticeBoard` does not end in `Service`, so the pointcut does not choose its calls. Being a bean is not enough: the rule has to reach it.', 'El nombre `noticeBoard` no termina en `Service`, así que el pointcut no elige sus llamadas. No alcanza con ser un bean: la regla lo tiene que alcanzar.'),
      limit: B('Nothing warned you here either. A service that somebody names in another way is left without a log, in silence. It is still possible to forget, but now there is only one place to check.', 'Acá tampoco te avisó nada. Un servicio al que alguien le pone otro nombre queda sin log, en silencio. El olvido no desapareció: ahora hay un solo lugar para revisar.'),
    },
    {
      title: B('When they are joined', 'Cuándo se unen'),
      text: B('This experiment starts the context and calls no method of the club. It only looks at two beans. In your IDE, put a breakpoint on the first `println` and look at the types of `fees` and `board`.', 'Este experimento arranca el contexto y no llama a ningún método del club. Solo mira dos beans. En tu IDE, poné un breakpoint en el primer `println` y mirá los tipos de `fees` y `board`.'),
      open: ['WhyAopTest.java', 'ClubConfig.java'],
      predict: B('Nobody has called `pay` yet. Is there already a proxy in front of `feeService`? And in front of `noticeBoard`?', 'Nadie llamó todavía a `pay`. ¿Ya hay un proxy delante de `feeService`? ¿Y delante de `noticeBoard`?'),
      scene: 1,
      run: 'wovenAtStartup',
      see: [
        T('The first one already has a proxy; the second one will not get one.', 'El primero ya lo tiene; el segundo no lo va a tener.', 'feeService is a proxy? true', 'noticeBoard is a proxy? false'),
        I('The class of `fees` starts with `FeeService$$EnhancerBySpringCGLIB$$`. The class of `board` is `NoticeBoard`, as you wrote it.', 'La clase de `fees` empieza con `FeeService$$EnhancerBySpringCGLIB$$`. La de `board` es `NoticeBoard`, la que escribiste.'),
      ],
      why: B('Spring did the weaving while it created the beans: it compared each one with the pointcut, and put a proxy only in front of the chosen ones. Your compiled classes did not change.', 'Spring hizo el weaving mientras creaba los beans: comparó cada uno con el pointcut, y puso un proxy solo delante de los elegidos. Tus clases compiladas no cambiaron.'),
      limit: B('This is how Spring AOP does it. AspectJ, the tool that these annotations come from, can also do the weaving when compiling or when loading the classes.', 'Esta es la manera de Spring AOP. AspectJ, la herramienta de la que vienen estas anotaciones, también puede hacer el weaving al compilar o al cargar las clases.'),
    },
  ],

  takeaway: B(
    'A cross-cutting concern is needed in many methods and belongs to none. An aspect writes it once: the advice says what to do, and the pointcut, at which join points. Spring joins it with your beans at startup, which is the weaving, and your classes do not mention it.',
    'Un cross-cutting concern hace falta en muchos métodos y no es de ninguno. Un aspect lo escribe una sola vez: el advice dice qué hacer, y el pointcut, en qué join points. Spring lo une con tus beans al arrancar, que es el weaving, y tus clases no lo nombran.',
  ),

  source: ['Spring Framework 5.3 · AOP concepts', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#aop-introduction-defn'],

  terms: [
    {
      id: 'cross-cutting-concern',
      short: B('Something that many classes need and that is not the job of any of them: writing a log, measuring, checking permissions, opening a transaction.', 'Algo que muchas clases necesitan y que no es el trabajo de ninguna: escribir un log, medir, revisar permisos, abrir una transacción. En español, «responsabilidad transversal».'),
      more: B('Without AOP, its code ends up repeated in each of those classes, mixed with what each one does.', 'Sin AOP, su código termina repetido en cada una de esas clases, mezclado con lo que hace cada una.'),
      match: { en: ['cross-cutting concern', 'cross-cutting concerns'], es: ['cross-cutting concern', 'cross-cutting concerns'] },
      see: ['aspect'],
      scene: 0,
    },
    {
      id: 'aspect',
      short: B('A class that holds one cross-cutting concern: what has to be done, and where.', 'Una clase que reúne un cross-cutting concern: qué hay que hacer, y dónde. En español, «aspecto».'),
      more: B('The what is its advice and the where is its pointcut. An aspect can have several of each.', 'El qué es su advice y el dónde es su pointcut. Un aspect puede tener varios de cada uno.'),
      match: { en: ['aspect', 'aspects'], es: ['aspect', 'aspects'] },
      see: ['advice', 'pointcut', 'weaving'],
      scene: 1,
    },
    {
      id: 'join-point',
      short: B('A point of the running program where an aspect can step in. In Spring AOP, always the execution of a method of a bean.', 'Un punto del programa en marcha donde un aspect puede intervenir. En Spring AOP, siempre la ejecución de un método de un bean. En español, «punto de unión».'),
      more: B('They are all the possible places. The pointcut chooses some of them.', 'Son todos los lugares posibles. El pointcut elige algunos.'),
      match: { en: ['join point', 'join points'], es: ['join point', 'join points'] },
      see: ['pointcut', 'advice'],
      figure: fig((t) => svg(360, 118,
        label(8, 14, t('Join points: all the calls', 'Join points: todas las llamadas'), 'gl-s') +
        box(8, 22, 78, 28, 'pay', 'gl-hot') + box(96, 22, 78, 28, 'book', 'gl-hot') + box(184, 22, 78, 28, 'cancel', 'gl-hot') + box(272, 22, 78, 28, 'read') +
        arrow(47, 84, 47, 54) + arrow(135, 84, 135, 54) + arrow(223, 84, 223, 54) +
        box(8, 86, 254, 26, [[t('pointcut: these three', 'pointcut: estos tres'), 'gl-b']]),
      ), B('The four calls are join points. The pointcut chooses three, and only there the advice runs.', 'Las cuatro llamadas son join points. El pointcut elige tres, y solo ahí corre el advice.')),
    },
    {
      id: 'pointcut',
      short: B('The rule that chooses at which join points an advice runs.', 'La regla que elige en qué join points corre un advice. En español, «punto de corte».'),
      more: B('It is written as an expression. The expression of this lab, `bean(*Service)`, chooses by the name of the bean; others choose by the class, the method or an annotation.', 'Se escribe como una expresión. La de este laboratorio, `bean(*Service)`, elige por el nombre del bean; otras eligen por la clase, el método o una anotación.'),
      match: { en: ['pointcut', 'pointcuts'], es: ['pointcut', 'pointcuts'] },
      see: ['join-point', 'advice'],
      scene: 2,
    },
    {
      id: 'advice',
      short: B('What an aspect does at a join point that its pointcut chose. In the code, a method of the aspect.', 'Lo que hace un aspect en un join point que eligió su pointcut. En el código, un método del aspect. En español, «consejo».'),
      more: B('You never call it: the proxy runs it, here before the method of your bean.', 'Vos nunca lo llamás: lo corre el proxy, acá antes del método de tu bean.'),
      match: { en: ['advice'], es: ['advice'] },
      see: ['pointcut', 'aspect'],
      scene: 1,
    },
    {
      id: 'weaving',
      short: B('Joining the aspects with the objects that they reach.', 'Unir los aspects con los objetos que alcanzan. En español, «entretejido».'),
      more: B('Spring AOP does it with the program running, by putting a proxy in front of each bean that a pointcut reaches. AspectJ can also do it when compiling or when loading the classes.', 'Spring AOP lo hace con el programa en marcha, poniendo un proxy delante de cada bean que alcanza un pointcut. AspectJ también puede hacerlo al compilar o al cargar las clases.'),
      match: { en: ['weaving'], es: ['weaving'] },
      see: ['aspect', 'proxy'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('Thirty methods write the same line in the log. What changes when an aspect does it?', 'Treinta métodos escriben la misma línea en el log. ¿Qué cambia cuando lo hace un aspect?'),
      [
        B('The line goes to a shared class, and each method calls that class', 'La línea pasa a una clase compartida, y cada método llama a esa clase'),
        B('The line is written once, and a rule says in which methods it runs', 'La línea se escribe una vez, y una regla dice en qué métodos corre'),
        B('The line is still in all thirty, but Spring writes the copies for you', 'La línea sigue en los treinta, pero las copias las escribe Spring por vos'),
      ],
      1,
      B('The aspect has the line and the rule. The thirty methods are left with their own job, and none of them mentions the log.', 'El aspect tiene la línea y la regla. Los treinta métodos quedan con su propio trabajo, y ninguno nombra el log.'),
      [
        B('That gathers the text, but there are still thirty calls to write, and the one that is forgotten leaves no trace.', 'Eso junta el texto, pero siguen siendo treinta llamadas para escribir, y la que se olvida no deja rastro.'),
        null,
        B('Your classes stay as you compiled them. Look at `wovenAtStartup`: what was added is another object, in front.', 'Tus clases quedan como las compilaste. Mirá `wovenAtStartup`: lo que se agregó es otro objeto, delante.'),
      ],
      tip(
        2,
        at('The club has three courts. On each one there is a handwritten sign with the closing time.', 'El club tiene tres canchas. En cada una hay un cartel escrito a mano con la hora de cierre.', { c1: P.B(30, 50, 170, 90, ['Court 1', 'Cancha 1']), c2: P.B(235, 50, 170, 90, ['Court 2', 'Cancha 2']), c3: P.B(440, 50, 170, 90, ['Court 3', 'Cancha 3']), s1: P.R(50, 146, ['closes at 9', 'cierra a las 9'], 'gold', 130), s2: P.R(255, 146, ['closes at 9', 'cierra a las 9'], 'gold', 130), s3: P.R(460, 146, ['closes at 9', 'cierra a las 9'], 'gold', 130) }),
        at('In summer it closes at 10. Somebody goes with a marker, and does not get to the third one.', 'En verano cierra a las 10. Alguien va con un marcador, y a la tercera no llega.', { s1: P.R(50, 146, ['closes at 10', 'cierra a las 10'], 'ok', 130), s2: P.R(255, 146, ['closes at 10', 'cierra a las 10'], 'ok', 130), s3: P.R(460, 146, ['closes at 9', 'cierra a las 9'], 'bad', 130), ...P.Q(['Where would you put the time?', '¿Dónde pondrías la hora?'], 'hot', 205) }),
        at('On one sign, at the entrance: every court closes at 10. The sign is the aspect, and its words "every court" are the rule.', 'En un solo cartel, a la entrada: todas las canchas cierran a las 10. El cartel es el aspect, y sus palabras "todas las canchas" son la regla.', { s1: null, s2: null, s3: null, sign: P.R(190, 12, ['every court: closes at 10', 'todas las canchas: a las 10'], 'ok', 260), ...P.Q(['one text, and where it applies', 'un texto, y dónde vale'], 'ok', 205) }),
      ),
    ),
    Q(
      B('In an aspect, what does the pointcut say, and what does the advice say?', 'En un aspect, ¿qué dice el pointcut, y qué dice el advice?'),
      [
        B('The pointcut, at which calls; the advice, what is done there', 'El pointcut, en qué llamadas; el advice, qué se hace ahí'),
        B('The pointcut, what is done; the advice, at which calls it is done', 'El pointcut, qué se hace; el advice, en qué llamadas se hace'),
        B('The pointcut, which bean; the advice, which proxy', 'El pointcut, qué bean; el advice, qué proxy'),
      ],
      0,
      B('They are where and what. In `CallLog`, `bean(*Service)` chooses the calls, and the method `write` writes the line.', 'Son el dónde y el qué. En `CallLog`, `bean(*Service)` elige las llamadas, y el método `write` escribe la línea.'),
      [
        null,
        B('Look at `CallLog` again: what is between the quotes does nothing by itself, and the method below is code that runs.', 'Mirá otra vez `CallLog`: lo que está entre las comillas no hace nada por sí solo, y el método de abajo es código que corre.'),
        B('The beans come from the configuration, with an aspect or without it. And Spring chooses the kind of proxy.', 'Los beans salen de la configuración, con un aspect o sin él. Y la clase de proxy la elige Spring.'),
      ],
      tip(
        2,
        at('The alarm of your phone has two settings.', 'La alarma de tu teléfono tiene dos ajustes.', { phone: P.L(150, 40, 340, 110), d: P.R(180, 58, ['Monday to Friday', 'lunes a viernes'], 'gold', 280), r: P.R(180, 104, ['play the bell', 'tocar la campana'], 'gold', 280) }),
        at('You change the first one to Saturday. The bell sounds the same as before.', 'Cambiás el primero por el sábado. La campana suena igual que antes.', { d: P.R(180, 58, ['Saturday', 'sábado'], 'hot', 280), ...P.Q(['What does each setting decide?', '¿Qué decide cada ajuste?'], 'hot', 190) }),
        at('One chooses the days; the other says what happens on them. The days are the pointcut, and the bell is the advice.', 'Uno elige las ocasiones; el otro es lo que pasa en ellas. Los días son el pointcut, y la campana es el advice.', { d: P.R(180, 58, ['pointcut: when it applies', 'pointcut: cuándo vale'], 'ok', 280), r: P.R(180, 104, ['advice: what happens', 'advice: qué pasa'], 'ok', 280), ...P.Q(['each one changes on its own', 'cada uno cambia por su lado'], 'ok', 190) }),
      ),
    ),
    Q(
      B('The rule is `bean(*Service)`. Somebody adds the method `refund` to `FeeService`, and a new bean, `courtPlanner`. Which calls get the line of the log?', 'La regla es `bean(*Service)`. Alguien agrega el método `refund` a `FeeService`, y un bean nuevo, `courtPlanner`. ¿Qué llamadas reciben la línea del log?'),
      [
        B('Calls to `refund`, with no change in the aspect', 'Las de `refund`, sin tocar el aspect'),
        B('Both, because the two beans are in the container', 'Las dos, porque los dos beans están en el contenedor'),
        B('Neither, until the aspect mentions their methods', 'Ninguna, hasta que el aspect nombre sus métodos'),
      ],
      0,
      B('`refund` is a method of `feeService`, whose name ends in `Service`: the rule already reaches it. The name `courtPlanner` does not fit the rule.', '`refund` es un método de `feeService`, que termina en `Service`: la regla ya lo alcanza. El nombre `courtPlanner` no cumple la regla.'),
      [
        null,
        B('`noticeBoard` was also in the container, and in `outOfReach` its call left no line.', '`noticeBoard` también estaba en el contenedor, y en `outOfReach` su llamada no dejó ninguna línea.'),
        B('In `nothingForgotten`, the aspect did not mention `cancel` either. Look at what the rule names.', 'En `nothingForgotten`, el aspect tampoco nombraba a `cancel`. Mirá qué nombra la regla.'),
      ],
      tip(
        2,
        at('Next to the pool there is a cooler, and a sign: water for whoever wears a blue cap.', 'Al lado de la pileta hay una heladera, y un cartel: agua para quien lleve gorra azul.', { cooler: P.B(30, 70, 170, 70, ['Water', 'Agua'], 'hot', ['for blue caps', 'para gorras azules']), a: P.R(280, 70, ['Ana: blue', 'Ana: azul'], 'ok', 130), b: P.R(280, 114, ['Bruno: red', 'Bruno: roja'], 'dim', 130) }),
        at('Two people that nobody knew arrive: Zoe, with a blue cap, and Leo, with a green one. Nobody touches the sign.', 'Llegan dos que nadie conocía: Zoe, con gorra azul, y Leo, con una verde. Nadie toca el cartel.', { z: P.R(450, 70, ['Zoe: blue', 'Zoe: azul'], 'gold', 130), l: P.R(450, 114, ['Leo: green', 'Leo: verde'], 'gold', 130), ...P.Q(['Is there water for them?', '¿Hay agua para ellos?'], 'hot', 190) }),
        at('For Zoe, yes; for Leo, no. The sign names no person: it names a colour. That is what a pointcut does.', 'Para Zoe, sí; para Leo, no. El cartel no nombra personas: nombra un color. Eso hace un pointcut.', { z: P.R(450, 70, ['Zoe: blue', 'Zoe: azul'], 'ok', 130), l: P.R(450, 114, ['Leo: green', 'Leo: verde'], 'dim', 130), ...P.Q(['the rule chooses, also the new ones', 'la regla elige, también a los nuevos'], 'ok', 190) }),
      ),
    ),
  ],
}));

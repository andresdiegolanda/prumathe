/* 20 The five types of advice: five moments around a call. Which ones run depends on how the method
   ends, and only @Around can avoid the call, stop an exception or change what comes back. */
SPRING_LESSON('advice-types', ({ B, M, F, Q, T, I, tip, at, P }) => {
  // The number of each moment, beside its place in the drawing.
  const PLACE = { in: [234, 169], before: [362, 173], method: [586, 174], returning: [433, 230], throwing: [433, 304], after: [350, 247], out: [234, 309] };
  const nth = (n, where) => [['dot', ...PLACE[where], 10, where === 'method' ? 'green' : 'blue'], ['text', PLACE[where][0], PLACE[where][1] + 4.5, String(n), 12.5, 'white']];
  const EXCEPTION = B('exception', 'excepción');

  // The two ways in which the method can end. The first two scenes tell one each, and can change to the other.
  const returns = [
    M('The test calls `pay`, and the proxy receives the call. First comes `@Around`, which wraps all the rest: its code runs until it reaches `proceed()`.', 'El test llama a `pay`, y el proxy recibe la llamada. Primero va `@Around`, que envuelve todo lo demás: su código corre hasta llegar a `proceed()`.', { go: ['pay', 'test', 'around', 'purple'], add: [...nth(1, 'in')], mark: ['code:1', 'code:2'], at: 'around' }),
    M('`proceed()` lets the call go on. `@Before` runs, and right after it, the method.', '`proceed()` deja seguir la llamada. Corre `@Before` y, enseguida, el método.', { go: ['pay', 'around', 'service', 'purple'], add: [...nth(2, 'before'), ...nth(3, 'method')], mark: ['before', 'service'], at: 'before' }),
    M('The method returned its receipt, so it is the turn of `@AfterReturning`, which can read it. `@AfterThrowing` stays off.', 'El método devolvió su recibo, así que le toca a `@AfterReturning`, que lo puede leer. `@AfterThrowing` queda apagado.', { go: [B('receipt', 'recibo'), 'service', 'returning', 'green'], add: [...nth(4, 'returning')], mark: ['returning'], at: 'returning' }),
    M('Then `@After` runs, which does not ask how the method ended.', 'Después corre `@After`, que no pregunta cómo terminó el método.', { go: [B('receipt', 'recibo'), 'returning', 'after', 'green'], add: [...nth(5, 'after')], mark: ['after'], at: 'after' }),
    M('The receipt comes out of `proceed()`, and `@Around` goes on from there. What it returns is what the test receives.', 'El recibo sale de `proceed()`, y `@Around` sigue desde ahí. Lo que él devuelve es lo que recibe el test.', { go: [B('receipt', 'recibo'), 'around', 'test', 'green'], add: [...nth(6, 'out')], mark: ['code:3', 'code:4', 'out:1'], at: 'around' }),
  ];
  const throws = [
    M('The test wants to pay 0. On the way in nothing changes: `@Around`, `@Before` and the method.', 'El test quiere pagar 0. A la ida no cambia nada: `@Around`, `@Before` y el método.', { go: ['pay', 'test', 'service', 'purple'], add: [...nth(1, 'in'), ...nth(2, 'before'), ...nth(3, 'method')], mark: ['code:1', 'code:2', 'service'], at: 'service' }),
    M('The method throws an exception. Now it is the turn of `@AfterThrowing`, which can read it, and `@AfterReturning` stays off.', 'El método lanza una excepción. Ahora le toca a `@AfterThrowing`, que la puede leer, y `@AfterReturning` queda apagado.', { go: [EXCEPTION, 'service', 'throwing', 'red'], add: [...nth(4, 'throwing')], mark: ['throwing'], at: 'throwing' }),
    M('`@After` runs just the same. It is like a `finally`: it is the place to release what was taken before.', '`@After` corre igual. Es como un `finally`: es el lugar para soltar lo que se tomó antes.', { go: [EXCEPTION, 'throwing', 'after', 'red'], add: [...nth(5, 'after')], mark: ['after'], at: 'after' }),
    M('The exception comes out of `proceed()`. This `@Around` has no `catch`, so its last two lines never run.', 'La excepción sale de `proceed()`. Este `@Around` no tiene un `catch`, así que sus dos últimas líneas no corren nunca.', { go: [EXCEPTION, 'after', 'around', 'red'], mark: ['code:3', 'code:4'], at: 'around' }),
    M('And it reaches the test. `@AfterThrowing` saw it go by, and did not stop it.', 'Y llega al test. `@AfterThrowing` la vio pasar, y no la frenó.', { go: [EXCEPTION, 'around', 'test', 'red'], mark: ['out:1', 'out:2'], at: 'test' }),
  ];
  // What an @Around can do and the others cannot.
  const stops = [
    M('Another aspect: the desk is closed. The call reaches its `@Around`, which has something before the method, as always.', 'Otro aspect: la caja está cerrada. La llamada llega a su `@Around`, que tiene algo para hacer antes del método, como siempre.', { go: ['pay', 'test', 'around', 'purple'], add: [...nth(1, 'in')], mark: ['code:1'], at: 'around' }),
    M('But its next line is a `return`. It never calls `proceed()`, and the call ends there.', 'Pero su línea siguiente es un `return`. Nunca llama a `proceed()`, y la llamada termina ahí.', { add: [['cross', 340, 193, 9]], mark: ['code:2'], at: 'code' }),
    M('The method does not run, and neither do the other two of this aspect: not even `@After`. For them, there was no call.', 'El método no corre, y los otros dos de este aspect tampoco: ni siquiera `@After`. Para ellos, no hubo llamada.', { mark: ['before', 'after', 'service'], at: 'service' }),
    M('The test receives `closed today`, as if `pay` had answered it.', 'El test recibe `closed today`, como si lo hubiera contestado `pay`.', { go: ['closed today', 'around', 'test', 'blue'], mark: ['out:1'], at: 'test' }),
  ];
  const catches = [
    M('This `@Around` calls `proceed()` inside a `try`. The method runs, and throws an exception.', 'Este `@Around` llama a `proceed()` adentro de un `try`. El método corre, y lanza una excepción.', { go: ['pay', 'test', 'service', 'purple'], add: [...nth(1, 'in'), ...nth(2, 'method')], mark: ['code:1', 'service'], at: 'service' }),
    M('`@AfterThrowing` sees it go by, as always.', '`@AfterThrowing` la ve pasar, como siempre.', { go: [EXCEPTION, 'service', 'throwing', 'red'], add: [...nth(3, 'throwing')], mark: ['throwing'], at: 'throwing' }),
    M('The exception comes out of `proceed()`, and the `catch` stops it. The test receives `not paid`, and does not know that something failed.', 'La excepción sale de `proceed()`, y el `catch` la frena. El test recibe `not paid`, y no sabe que algo falló.', { go: [EXCEPTION, 'throwing', 'around', 'red'], add: [...nth(4, 'out')], mark: ['code:2', 'code:3', 'out:1'], at: 'around' }),
  ];
  const changes = [
    M('This `@Around` lets the call go on, and the method returns its receipt.', 'Este `@Around` deja seguir la llamada, y el método devuelve su recibo.', { go: ['pay', 'test', 'service', 'purple'], add: [...nth(1, 'in'), ...nth(2, 'method')], mark: ['code:1', 'service'], at: 'service' }),
    M('`@AfterReturning` reads the receipt of the method. It cannot put another one in its place.', '`@AfterReturning` lee el recibo del método. No puede poner otro en su lugar.', { go: [B('receipt', 'recibo'), 'service', 'returning', 'green'], add: [...nth(3, 'returning')], mark: ['returning'], at: 'returning' }),
    M('`@Around` can: it returns another text, and that is the one that the test receives.', '`@Around` sí puede: devuelve otro texto, y ese es el que recibe el test.', { go: [B('receipt', 'recibo'), 'around', 'test', 'blue'], add: [...nth(4, 'out')], mark: ['code:2', 'out:1', 'out:2'], at: 'around' }),
  ];

  return {
    intro: B('An advice runs at a moment of the call. There are five, and only one of them has the call in its hands.', 'Un advice corre en un momento de la llamada. Hay cinco, y uno solo tiene la llamada en sus manos.'),

    scenes: [
      F(
        B('The method returns', 'El método devuelve'),
        returns,
        B('This is the order inside one aspect. If two aspects reach the same method, Spring promises no order between them, unless you give each one its number with `@Order`: the lowest goes in first and comes out last.', 'Este es el orden adentro de un aspect. Si dos aspects alcanzan el mismo método, Spring no promete ningún orden entre ellos, salvo que le des a cada uno su número con `@Order`: el más bajo entra primero y sale último.'),
      ),
      F(
        B('The method throws an exception', 'El método lanza una excepción'),
        throws,
        B('`@AfterThrowing` finds out, and nothing more: the exception goes on to whoever called. To stop it you need a `catch`, and the only one that can have it around the call is `@Around`.', '`@AfterThrowing` se entera, y nada más: la excepción sigue hasta quien llamó. Para frenarla hace falta un `catch`, y el único que lo puede tener alrededor de la llamada es `@Around`.'),
      ),
      F(
        B('Only one decides', 'Uno solo decide'),
        stops,
        B('Whoever can avoid the call can also avoid it by mistake: without `proceed()` the method does not run, and nobody warns you. If a `@Before` is enough, use a `@Before`.', 'Quien puede evitar la llamada también la puede evitar sin querer: sin `proceed()` el método no corre, y nadie te avisa. Si te alcanza con un `@Before`, usá un `@Before`.'),
      ),
    ],

    model(k) {
      const { step, t, C } = k;
      const first = step === 1 ? 'throws' : 'returns';
      const ends = step === 2 ? '' : k.value('ends' + step, first);
      const does = step === 2 ? k.value('does', 'stops') : '';
      const mode = ends || does;
      const failed = mode === 'throws' || mode === 'catches';

      /* What each state draws: the claim, the code of its @Around, the advice that its aspect has, the
         ones that run, in order, what the test receives and the story. */
      const of = {
        returns: { claim: t('It returned: this is the order.', 'Devolvió: este es el orden.'), order: ['in', 'before', 'method', 'returning', 'after', 'out'], gets: ['receipt for Ana'], told: returns },
        throws: { claim: t('It threw: @After runs all the same.', 'Lanzó una excepción: @After corre igual.'), order: ['in', 'before', 'method', 'throwing', 'after'], gets: ['IllegalArgument', 'Exception'], told: throws },
        stops: { claim: t('Without proceed(), nothing behind it runs.', 'Sin proceed(), no corre nada de lo que sigue.'), file: 'ClosedDesk.java', code: ['println("@Around: in");', 'return "closed today";'], has: ['before', 'after'], order: ['in'], gets: ['closed today'], told: stops },
        catches: { claim: t('@Around can stop the exception.', '@Around puede frenar la excepción.'), file: 'NotPaid.java', code: ['try { return call.proceed(); }', 'catch (IllegalArgumentException failure) {', '  return "not paid";', '}'], has: ['throwing'], order: ['in', 'method', 'throwing', 'out'], gets: ['not paid'], told: catches },
        changes: { claim: t('@Around can change what comes back.', '@Around puede cambiar lo que vuelve.'), file: 'ThankYou.java', code: ['Object receipt = call.proceed();', 'return receipt + ", thanks";'], has: ['returning'], order: ['in', 'method', 'returning', 'out'], gets: ['receipt for Ana,', 'thanks'], told: changes },
      }[mode];
      const has = of.has || ['before', 'returning', 'throwing', 'after'];
      const runs = (x) => of.order.includes(x);
      const code = of.code || ['println("@Around: in");', 'Object result = call.proceed();', 'println("@Around: out");', 'return result;'];

      let s = k.heading(t('THE FIVE TYPES OF ADVICE', 'LOS CINCO TIPOS DE ADVICE'), of.claim) + k.moment('call');
      s += k.container('container', 200, 108, 525, 228);
      s += k.ring('ring', 212, 144, 501, 180, 'proxy', { info: t('The proxy: it receives the call, and runs the advice of the aspect around the method.', 'El proxy: recibe la llamada, y corre los advice del aspect alrededor del método.') });
      s += k.caller('test', 35, 210, 148, t('a test', 'un test'), failed ? 'pay("Ana", 0)' : 'pay("Ana", 30)', { info: t('Who calls. It only sees what comes back: a value or an exception.', 'Quien llama. Solo ve lo que vuelve: un valor o una excepción.') });

      // A moment: blue when it runs, grey when it does not.
      const moment = (id, x, y, w, h, name, info) => {
        if (!has.includes(id)) return;
        const on = runs(id);
        s += k.box(x, y, w, h, '', '', on ? C.blue : C.line, id, info).replace('aria-label=""', `aria-label="${name}"`);
        s += k.txt(x + w / 2, y + h / 2 + 4.5, name, 13, on ? C.blue : C.muted, 'middle', 'font-weight="700"');
      };
      moment('before', 360, 172, 104, 42, '@Before', t('Before the method. It cannot avoid it, unless it throws an exception.', 'Antes del método. No lo puede evitar, salvo que lance una excepción.'));
      moment('returning', 434, 230, 130, 32, '@AfterReturning', t('Only if the method returned. With returning it receives the result.', 'Solo si el método devolvió. Con returning recibe el resultado.'));
      moment('throwing', 434, 272, 130, 32, '@AfterThrowing', t('Only if the method threw. With throwing it receives the exception.', 'Solo si el método lanzó una excepción. Con throwing recibe la excepción.'));
      moment('after', 348, 246, 70, 42, '@After', t('Whether it returned or threw, like a finally.', 'Haya devuelto o lanzado una excepción, como un finally.'));

      // @Around has two halves, and proceed() between them.
      s += k.box(232, 168, 90, 142, '', '', C.blue, 'around', t('It wraps the call: what is before proceed(), and what is after.', 'Envuelve la llamada: lo que está antes de proceed(), y lo que está después.')).replace('aria-label=""', 'aria-label="@Around"');
      const proceeds = mode !== 'stops';
      s += k.txt(277, 192, '@Around', 13, C.blue, 'middle', 'font-weight="700"') + k.txt(277, 211, t('before', 'antes'), 11.5, C.ink, 'middle');
      s += k.mono(277, 243, 'proceed()', 11, proceeds ? C.blue : C.muted, 'middle', proceeds ? 'font-weight="700"' : 'text-decoration="line-through"');
      s += k.txt(277, 277, t('after', 'después'), 11.5, runs('out') ? C.ink : C.muted, 'middle', runs('out') ? '' : 'text-decoration="line-through"');

      s += k.bean('service', 584, 172, 116, 'feeService', 'pay(...)', { h: 138, info: t('Your object, with the method that the aspect reaches.', 'Tu objeto, con el método que alcanza el aspect.') });

      // The way in, above, and the way back, below.
      const back = failed ? C.red : C.green;
      s += k.call(187, 226, 228, 226);
      if (proceeds) {
        s += has.includes('before') ? k.line(326, 193, 356, 193, C.purple) + k.line(468, 193, 580, 193, C.purple) : k.line(326, 193, 580, 193, C.purple);
        const y = failed ? 288 : 246;
        s += k.line(580, y, 568, y, back);
        s += has.includes('after') ? k.line(431, y, 421, failed ? 278 : 256, back) + k.line(345, 267, 326, 267, back) : k.line(430, y, 326, y, back);
      }
      s += k.line(228, 246, 187, 246, mode === 'throws' ? C.red : proceeds && mode === 'returns' ? C.green : C.blue);
      s += k.output('out', 35, 276, 148, t('THE TEST RECEIVES', 'EL TEST RECIBE'), of.gets, { info: t('What reaches whoever called.', 'Lo que le llega a quien llamó.') });
      s += k.code('code', 35, 348, 330, of.file || 'FiveAdvice.java', code, {
        off: mode === 'throws' ? [3, 4] : [],
        info: t('The body of @Around, shortened. call is the ProceedingJoinPoint.', 'El cuerpo de @Around, abreviado. call es el ProceedingJoinPoint.'),
      });

      // Over another state than the one of the scene, the drawing says the order by itself, and has its own story.
      if (mode !== first && mode !== 'stops') {
        of.order.forEach((where, i) => {
          const [x, y] = PLACE[where];
          s += `<circle cx="${x}" cy="${y}" r="10" fill="${where === 'method' ? C.green : C.blue}"/>` + k.txt(x, y + 4.5, i + 1, 12.5, C.white, 'middle');
        });
        k.story(of.told.map((b) => ({ ...b, add: [] })));
      }
      if (step < 2) k.toggle('ends' + step, 'The method', 'El método', [['returns', 'returns', 'devuelve'], ['throws', 'throws an exception', 'lanza una excepción']], ends);
      else k.toggle('does', '@Around', '@Around', [['stops', 'does not proceed', 'no deja seguir'], ['catches', 'stops the exception', 'frena la excepción'], ['changes', 'changes the result', 'cambia el resultado']], does);
      return s;
    },

    experiment: B('In the first scene, make the method throw an exception. Which number disappears, and which box changes places with another one?', 'En la primera escena, hacé que el método lance una excepción. ¿Qué número desaparece, y qué caja le deja su lugar a otra?'),

    lab: [
      {
        title: B('The five, when it returns', 'Los cinco, cuando devuelve'),
        text: B('`FiveAdvice` has the five types on the same method, `pay`, and each one prints a line. They are written in another order on purpose. In your IDE, put a breakpoint inside `before` and look at its parameter `call`.', '`FiveAdvice` tiene los cinco tipos sobre el mismo método, `pay`, y cada uno imprime una línea. Están escritos en otro orden a propósito. En tu IDE, poné un breakpoint adentro de `before` y mirá su parámetro `call`.'),
        open: ['FiveAdvice.java', 'FeeService.java', 'AdviceTypesTest.java'],
        predict: B('The first scene has the five in one order, and the file has them in another. Which of the two orders will the lines follow?', 'La primera escena tiene a los cinco en un orden, y el archivo los tiene en otro. ¿Cuál de los dos órdenes van a seguir las líneas?'),
        scene: 0,
        run: 'normalReturn',
        see: [
          T('The order of the scene: `@Around` opens and closes, and `@AfterThrowing` is missing.', 'El de la escena: `@Around` abre y cierra, y falta `@AfterThrowing`.', '@Around: in', '@Before: pay [Ana, 30]', 'pay runs', '@AfterReturning: receipt for Ana', '@After', '@Around: out', 'the test received: receipt for Ana'),
          I('`call` is a `JoinPoint`: it knows which call this is. `call.getArgs()` has `Ana` and `30`, the values that the line of `@Before` prints.', '`call` es un `JoinPoint`: sabe de qué llamada se trata. `call.getArgs()` tiene `Ana` y `30`, lo mismo que imprime la línea de `@Before`.'),
        ],
        why: B('The type of each advice decides its place, and not the order in the file. `@AfterReturning` receives the result because its annotation says `returning = "receipt"`, the name of its parameter.', 'El tipo de cada advice decide su lugar, y no el orden en el archivo. `@AfterReturning` recibe el resultado porque su anotación dice `returning = "receipt"`, el nombre de su parámetro.'),
        limit: B('Spring fixes this order by type since version 5.2.7. For two of the same type in one aspect, such as two `@After`, it still promises none.', 'Spring fija este orden por tipo desde la versión 5.2.7. Para dos del mismo tipo en un aspect, como dos `@After`, sigue sin prometer ninguno.'),
      },
      {
        title: B('The five, when it throws', 'Los cinco, cuando lanza una excepción'),
        text: B('The same aspect and the same method, but Ana pays 0 and `pay` throws an `IllegalArgumentException`. The test catches it and prints its class.', 'El mismo aspect y el mismo método, pero Ana paga 0 y `pay` lanza una `IllegalArgumentException`. El test la atrapa e imprime su clase.'),
        open: ['FeeService.java', 'FiveAdvice.java'],
        predict: B('Two lines of the previous step will not come out. Which ones?', 'Dos líneas del paso anterior no van a salir. ¿Cuáles?'),
        scene: 1,
        run: 'withException',
        see: [T('The line of `@AfterReturning`, and the second line of `@Around`.', 'La de `@AfterReturning`, y la segunda de `@Around`.', '@Around: in', '@Before: pay [Ana, 0]', 'pay runs', '@AfterThrowing: IllegalArgumentException', '@After', 'the test received: IllegalArgumentException')],
        why: B('`@AfterThrowing` takes the place of `@AfterReturning`, and `@After` runs in both cases. `@Around` is a method like any other: when the exception comes out of `proceed()`, what follows does not run.', '`@AfterThrowing` ocupa el lugar de `@AfterReturning`, y `@After` corre en los dos casos. `@Around` es un método como cualquier otro: cuando la excepción sale de `proceed()`, lo que sigue no corre.'),
        limit: B('If your `@Around` measures how long a call takes, this is how it loses the calls that fail: what always has to run goes in a `finally`.', 'Si tu `@Around` mide cuánto tarda una llamada, así es como pierde las que fallan: lo que tiene que correr siempre va en un `finally`.'),
      },
      {
        title: B('Only some exceptions', 'Solo algunas excepciones'),
        text: B('`FailureLog` has two `@AfterThrowing`. One asks for an `IllegalArgumentException` in its parameter; the other, for an `IllegalStateException`. Ana pays 0 again.', '`FailureLog` tiene dos `@AfterThrowing`. El parámetro de uno es una `IllegalArgumentException`; el del otro, una `IllegalStateException`. Ana vuelve a pagar 0.'),
        open: ['FailureLog.java'],
        predict: B('How many of the two run? And after that, does the test still receive the exception?', '¿Cuántos de los dos corren? Y después de eso, ¿al test le sigue llegando la excepción?'),
        scene: 1,
        run: 'byExceptionType',
        see: [T('Only one, and the exception arrives all the same.', 'Uno solo, y la excepción llega igual.', 'pay runs', 'wrongAmount saw it: amount: 0', 'the test received: IllegalArgumentException')],
        why: B('`throwing = "failure"` does two things: it hands over the exception, and the type of that parameter chooses which ones the advice wants. None of that catches it.', '`throwing = "failure"` hace dos cosas: entrega la excepción, y el tipo de ese parámetro elige cuáles quiere el advice. Nada de eso la atrapa.'),
        limit: B('It is a good place to write down a failure, not to solve it. Whoever called still has to do something with the exception.', 'Es un buen lugar para anotar una falla, no para resolverla. Quien llamó sigue teniendo que hacer algo con la excepción.'),
      },
      {
        title: B('An `@Around` that does not proceed', 'Un `@Around` que no deja seguir'),
        text: B('The `@Around` of `ClosedDesk` returns a text without calling `proceed()`. The same aspect has a `@Before` and an `@After`, and Ana wants to pay 30.', 'El `@Around` de `ClosedDesk` devuelve un texto sin llamar a `proceed()`. El mismo aspect tiene un `@Before` y un `@After`, y Ana quiere pagar 30.'),
        open: ['ClosedDesk.java'],
        predict: B('The method will not run. And `@After`, which runs whether it returns or throws?', 'El método no va a correr. ¿Y `@After`, que corre devuelva o lance una excepción?'),
        scene: 2,
        run: 'withoutProceed',
        see: [T('It does not run either. The test receives an answer that `pay` never gave.', 'Tampoco corre. El test recibe una respuesta que `pay` nunca dio.', '@Around: in', 'the test received: closed today')],
        why: B('`proceed()` is the door to all that is behind: the other advice of the aspect and the method. Nobody opened it, so for them there was no call.', '`proceed()` es la puerta a todo lo que está detrás: los otros advice del aspect y el método. Nadie la abrió, así que para ellos no hubo llamada.'),
        limit: B('Here it was on purpose. If you forget `proceed()`, it looks exactly the same: there is no error, and the method does nothing.', 'Acá fue a propósito. Si te olvidás de `proceed()`, se ve exactamente igual: no hay error, y el método no hace nada.'),
        change: {
          text: B('In the `@Around` of `ClosedDesk`, replace `return "closed today";` with `return call.proceed();` and run it again.', 'En el `@Around` de `ClosedDesk`, cambiá `return "closed today";` por `return call.proceed();` y volvé a correr.'),
          result: B('Now `@Before`, `pay runs` and `@After` come out, and the test receives the receipt. It ends with `FAILED`, because the assertion expects the desk to be closed.', 'Ahora salen `@Before`, `pay runs` y `@After`, y el test recibe el recibo. Termina con `FAILED`, porque la aserción espera la caja cerrada.'),
          covered: 'normalReturn',
        },
      },
      {
        title: B('An `@Around` that stops the exception', 'Un `@Around` que frena la excepción'),
        text: B('`NotPaid` has an `@Around` with a `try` and a `catch`, and also an `@AfterThrowing`. Ana pays 0.', '`NotPaid` tiene un `@Around` con un `try` y un `catch`, y también un `@AfterThrowing`. Ana paga 0.'),
        open: ['NotPaid.java'],
        predict: B('If `@Around` catches the exception, does `@AfterThrowing` get to see it?', 'Si `@Around` atrapa la excepción, ¿`@AfterThrowing` llega a verla?'),
        scene: 2,
        beside: { scene: 2 },
        run: 'aroundCatches',
        see: [T('It does see it, and the test receives a text instead of an exception.', 'Sí la ve, y el test recibe un texto en lugar de una excepción.', 'pay runs', '@AfterThrowing', 'the test received: not paid')],
        why: B('`@AfterThrowing` is inside, closer to the method: the exception goes by there first. Then it comes out of `proceed()`, and the `catch` replaces it with a `return`. To see that order, choose "stops the exception" in the drawing of the third scene.', '`@AfterThrowing` está adentro, más cerca del método: la excepción pasa primero por ahí. Después sale de `proceed()`, y el `catch` la cambia por un `return`. Para ver ese orden, elegí «frena la excepción» en el dibujo de la tercera escena.'),
        limit: B('The test cannot know that something failed. Hiding an exception is a decision about whoever calls, and here another class takes it without telling them.', 'El test no puede saber que algo falló. Esconder una excepción es una decisión que afecta a quien llama, y acá la toma otra clase sin avisarle.'),
        change: {
          text: B('In the `catch` of `NotPaid`, replace `return "not paid";` with `throw failure;` and run it again.', 'En el `catch` de `NotPaid`, cambiá `return "not paid";` por `throw failure;` y volvé a correr.'),
          result: B('The test receives `IllegalArgumentException` again, and ends with `FAILED` because the assertion expects `not paid`. A `catch` only stops what you do not throw again.', 'El test vuelve a recibir `IllegalArgumentException`, y termina con `FAILED` porque la aserción espera `not paid`. Un `catch` solo frena lo que no volvés a lanzar.'),
          covered: 'withException',
        },
      },
      {
        title: B('Another result', 'Otro resultado'),
        text: B('In `ThankYou`, `@AfterReturning` prints the receipt that it reads, and `@Around` returns that receipt with something added.', 'En `ThankYou`, `@AfterReturning` imprime el recibo que lee, y `@Around` devuelve ese recibo con algo agregado.'),
        open: ['ThankYou.java'],
        predict: B('Will `@AfterReturning` print the receipt of the method or the one with the thanks?', '¿`@AfterReturning` va a imprimir el recibo del método o el que lleva las gracias?'),
        scene: 2,
        beside: { scene: 2 },
        run: 'aroundChanges',
        see: [T('The receipt of the method. Only the test sees the thanks.', 'El del método. Las gracias solo las ve el test.', 'pay runs', '@AfterReturning: receipt for Ana', 'the test received: receipt for Ana, thanks')],
        why: B('When `@AfterReturning` runs, `@Around` is still waiting for `proceed()` to come back. What it returns afterwards is what reaches whoever called. In the drawing of the third scene, choose "changes the result".', 'Cuando corre `@AfterReturning`, `@Around` todavía está esperando que vuelva `proceed()`. Lo que devuelve después es lo que le llega a quien llamó. En el dibujo de la tercera escena, elegí «cambia el resultado».'),
        limit: B('`@AfterReturning` cannot put another object in the place of the result. If the result were a list, it could still add something to it, because it is the same list.', '`@AfterReturning` no puede poner otro objeto en el lugar del resultado. Si el resultado fuera una lista, igual le podría agregar algo, porque es la misma lista.'),
      },
      {
        title: B('The receipt that gets lost', 'El recibo que se pierde'),
        text: B('`LostReceipt` has a mistake that is easy to make: its `@Around` calls `proceed()`, but the method is `void`.', '`LostReceipt` tiene un error fácil de cometer: su `@Around` llama a `proceed()`, pero el método es `void`.'),
        open: ['LostReceipt.java'],
        predict: B('The fee gets paid. What does the test receive?', 'La cuota se paga. ¿Qué recibe el test?'),
        scene: 0,
        run: 'lostResult',
        see: [T('`null`. The receipt reached the advice, and went no further.', '`null`. El recibo llegó al advice, y no pasó de ahí.', 'pay runs', '@Around has: receipt for Ana', 'the test received: null')],
        why: B('`proceed()` gives the result to the advice, not to the test. If the advice returns nothing, whoever called `pay` receives `null`. That is why an `@Around` returns `Object`, and almost always what `proceed()` gave it.', '`proceed()` le da el resultado al advice, no al test. Si el advice no devuelve nada, quien llamó a `pay` recibe `null`. Por eso un `@Around` devuelve `Object`, y casi siempre lo que le dio `proceed()`.'),
        limit: B('Over a method that is `void` nobody would notice. The mistake shows up the day that the pointcut reaches one that returns something. If that one returns an `int`, there is no `null` to receive: the call fails with `AopInvocationException`.', 'Sobre un método que es `void` nadie lo notaría. El error aparece el día que el pointcut alcanza uno que devuelve algo. Si ese devuelve un `int`, no hay `null` posible: la llamada falla con `AopInvocationException`.'),
      },
    ],

    takeaway: B(
      '`@Before` runs before the method; `@AfterReturning`, if it returned; `@AfterThrowing`, if it threw; `@After`, in both cases. `@Around` wraps them all, and with `proceed()` decides whether the call goes on, what comes back and whether an exception stops there. Use the simplest advice that is enough.',
      '`@Before` corre antes del método; `@AfterReturning`, si devolvió; `@AfterThrowing`, si lanzó una excepción; `@After`, en los dos casos. `@Around` los envuelve a todos, y con `proceed()` decide si la llamada sigue, qué vuelve y si una excepción se frena ahí. Usá el advice más simple que te alcance.',
    ),

    source: ['Spring Framework 5.3 · Declaring advice', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#aop-advice'],

    terms: [
      {
        id: 'proceeding-join-point',
        short: B('What an `@Around` advice receives: the call, stopped, with `proceed()` to let it go on.', 'Lo que recibe un advice `@Around`: la llamada, detenida, con `proceed()` para dejarla seguir.'),
        more: B('It can be called once, several times or never, and it returns what the method returned. It is also a `JoinPoint`, the type that the other four can ask for to know the method and its arguments.', 'Se puede llamar una vez, varias o ninguna, y devuelve lo que devolvió el método. También es un `JoinPoint`, el tipo que los otros cuatro pueden pedir para saber el método y sus argumentos.'),
        match: { en: ['ProceedingJoinPoint', 'proceed()'], es: ['ProceedingJoinPoint', 'proceed()'] },
        see: ['around-advice', 'join-point', 'advice'],
        scene: 2,
      },
      {
        id: 'around-advice',
        term: B('@Around', '@Around'),
        short: B('The advice that wraps the call. It has code before and after, and the call only goes on if it asks for it.', 'El advice que envuelve la llamada. Tiene código antes y después, y la llamada solo sigue si él lo pide.'),
        more: B('It can avoid the method, change what it returns or catch its exception. What it returns is what whoever called receives.', 'Puede evitar el método, cambiar lo que devuelve o atrapar su excepción. Lo que devuelve es lo que recibe quien llamó.'),
        match: { en: ['@Around'], es: ['@Around'] },
        see: ['proceeding-join-point', 'advice'],
        scene: 2,
      },
      {
        id: 'before-advice',
        term: B('@Before', '@Before'),
        short: B('The advice that runs before the method. When it ends, the call goes on.', 'El advice que corre antes del método. Cuando termina, la llamada sigue.'),
        more: B('It can only keep the method from running by throwing an exception.', 'Solo puede impedir que el método corra lanzando una excepción.'),
        match: { en: ['@Before'], es: ['@Before'] },
        see: ['advice', 'after-advice'],
        scene: 0,
      },
      {
        id: 'after-returning-advice',
        term: B('@AfterReturning', '@AfterReturning'),
        short: B('The advice that runs if the method returned. It can read the result, but not put another one in its place.', 'El advice que corre si el método devolvió. Puede leer el resultado, pero no poner otro en su lugar.'),
        more: B('`returning` says which parameter receives the result. Its type also chooses: with another type, the advice does not run.', '`returning` dice qué parámetro recibe el resultado. Su tipo también elige: con otro tipo, el advice no corre.'),
        match: { en: ['@AfterReturning'], es: ['@AfterReturning'] },
        see: ['after-throwing-advice', 'after-advice'],
        scene: 0,
      },
      {
        id: 'after-throwing-advice',
        term: B('@AfterThrowing', '@AfterThrowing'),
        short: B('The advice that runs if the method threw an exception. It can read it, and does not stop it.', 'El advice que corre si el método lanzó una excepción. La puede leer, y no la frena.'),
        more: B('`throwing` says which parameter receives the exception, and its type chooses which ones the advice wants.', '`throwing` dice qué parámetro recibe la excepción, y su tipo elige cuáles quiere el advice.'),
        match: { en: ['@AfterThrowing'], es: ['@AfterThrowing'] },
        see: ['after-returning-advice', 'around-advice'],
        scene: 1,
      },
      {
        id: 'after-advice',
        term: B('@After', '@After'),
        short: B('The advice that runs when the method ends, whether it returned or threw an exception.', 'El advice que corre cuando el método termina, haya devuelto o lanzado una excepción.'),
        more: B('The documentation calls it after finally advice, because it works like a `finally`. It is typical to release resources in it.', 'La documentación lo llama after finally advice, porque funciona como un `finally`. Es típico usarlo para liberar recursos.'),
        match: { en: ['@After'], es: ['@After'] },
        see: ['after-returning-advice', 'after-throwing-advice'],
        scene: 1,
      },
    ],

    quiz: [
      Q(
        B('On holidays, `pay` has to answer `closed today` without running. Which advice can do it?', 'Los feriados, `pay` tiene que contestar `closed today` sin correr. ¿Qué advice lo puede hacer?'),
        [
          B('`@Around`, which decides whether to call `proceed()`', '`@Around`, que decide si llama a `proceed()`'),
          B('`@Before`, which returns the answer before the method starts', '`@Before`, que devuelve la respuesta antes de que el método empiece'),
          B('`@AfterReturning`, which replaces what the method returned', '`@AfterReturning`, que reemplaza lo que el método devolvió'),
        ],
        0,
        B('The call goes on only if `@Around` calls `proceed()`. If it returns something without calling it, the method does not run, and that something is what whoever called receives.', 'La llamada sigue solo si `@Around` llama a `proceed()`. Si devuelve algo sin llamarlo, el método no corre, y ese algo es lo que recibe quien llamó.'),
        [
          null,
          B('It runs earlier, but when it ends the method runs anyway. It could only avoid it by throwing an exception, and that is not an answer.', 'Corre antes, pero cuando termina el método corre igual. Solo lo podría evitar lanzando una excepción, y eso no es una respuesta.'),
          B('When its turn comes, the method has already run. And it can read the result, not put another one in its place.', 'Cuando le toca, el método ya corrió. Y puede leer el resultado, no poner otro en su lugar.'),
        ],
        tip(
          2,
          at('Sunday, final at the club. Somebody announces the match, somebody takes the photo at the end, and the referee has the whistle.', 'Domingo, final en el club. Alguien anuncia el partido, alguien saca la foto del final, y el árbitro tiene el silbato.', { m: P.L(20, 40, 600, 110), v: P.B(50, 70, 140, 54, ['Announcer', 'Locutor']), r: P.B(250, 70, 140, 54, ['Referee', 'Árbitro'], '', ['whistle', 'silbato']), f: P.B(450, 70, 140, 54, ['Photographer', 'Fotógrafo']) }),
          at('It is pouring with rain, and the match should not start.', 'Llueve a cántaros, y el partido no debería empezar.', { ...P.H(['rain', 'lluvia'], 'bad', 28), ...P.Q(['On which of the three does it depend?', '¿De cuál de los tres depende?'], 'hot', 190) }),
          at('On the referee: with no whistle, there is no match. The announcer speaks before and the photographer arrives after, but neither starts it. The whistle is proceed().', 'Del árbitro: sin silbato no hay partido. El locutor habla antes y el fotógrafo llega después, pero ninguno lo empieza. El silbato es proceed().', { v: P.B(50, 70, 140, 54, '@Before', 'dim'), r: P.B(250, 70, 140, 54, '@Around', 'ok', 'proceed()'), f: P.B(450, 70, 140, 54, '@AfterReturning', 'dim'), ...P.Q(['who has the whistle decides', 'decide quien tiene el silbato'], 'ok', 190) }),
        ),
      ),
      Q(
        B('An aspect has the five types on `pay`, and its `@Around` has no `catch`. `pay` throws an exception. What runs after it, and what does the test receive?', 'Un aspect tiene los cinco tipos sobre `pay`, y su `@Around` no tiene un `catch`. `pay` lanza una excepción. ¿Qué corre después, y qué recibe el test?'),
        [
          B('`@AfterThrowing` and the rest of `@Around`; the test receives `null`', '`@AfterThrowing` y el resto de `@Around`; el test recibe `null`'),
          B('Only `@AfterThrowing`, which stops it; the test receives nothing', 'Solo `@AfterThrowing`, que la frena; el test no recibe nada'),
          B('`@AfterThrowing` and `@After`; the test receives the exception', '`@AfterThrowing` y `@After`; el test recibe la excepción'),
        ],
        2,
        B('`@AfterThrowing` sees the exception and `@After` runs however the method ends. Neither stops it, and `@Around`, with no `catch`, does not either: it goes on to the test.', '`@AfterThrowing` ve la excepción y `@After` corre termine como termine el método. Ninguno la frena, y `@Around`, sin un `catch`, tampoco: sigue hasta el test.'),
        [
          B('The exception comes out of `proceed()`. With no `catch`, the lines that follow are skipped, as in any method.', 'La excepción sale de `proceed()`. Sin un `catch`, las líneas que siguen se saltean, como en cualquier método.'),
          B('It finds out about the exception, but it does not catch it. And one type is missing, the one that works like a `finally`.', 'Se entera de la excepción, pero no la atrapa. Y falta un tipo, el que funciona como un `finally`.'),
          null,
        ],
        tip(
          2,
          at('Party at the club. For the end there is a toast. The cleaners come whatever happens, and an electrician is on call in case the lights go out.', 'Fiesta en el club. Para el final hay un brindis. La limpieza viene pase lo que pase, y hay un electricista de guardia por si se corta la luz.', { party: P.B(20, 70, 130, 60, ['Party', 'Fiesta'], 'hot'), a1: P.A(156, 100, 196, 100), t: P.B(204, 76, 120, 48, ['toast', 'brindis']), e: P.B(344, 76, 130, 48, ['electrician', 'electricista']), c: P.B(494, 76, 120, 48, ['cleaning', 'limpieza']) }),
          at('In the middle of the party, the lights go out.', 'En la mitad de la fiesta, se corta la luz.', { party: P.B(20, 70, 130, 60, ['Party', 'Fiesta'], 'bad', ['no lights', 'sin luz']), ...P.Q(['Which of the three happen now?', '¿Cuáles de los tres ocurren ahora?'], 'hot', 180) }),
          at('The electrician comes, and then the cleaners. The toast was for a party that ended well. And the lights did go out: that somebody came does not undo it.', 'Viene el electricista, y después la limpieza. El brindis era para una fiesta que terminaba bien. Y la luz se cortó: que alguien haya venido no lo deshace.', { t: P.B(204, 76, 120, 48, ['toast', 'brindis'], 'off'), e: P.B(344, 76, 130, 48, '@AfterThrowing', 'ok'), c: P.B(494, 76, 120, 48, '@After', 'ok'), ...P.Q(['the exception still goes on', 'la excepción igual sigue'], 'ok', 180) }),
        ),
      ),
      Q(
        B('An `@Around` calls `proceed()` over `pay`, which returns a receipt, but the advice method is `void`. What does whoever called `pay` receive?', 'Un `@Around` llama a `proceed()` sobre `pay`, que devuelve un recibo, pero el método del advice es `void`. ¿Qué recibe quien llamó a `pay`?'),
        [
          B('The receipt, because `proceed()` already returned it', 'El recibo, porque `proceed()` ya lo devolvió'),
          B('`null`, although `pay` ran and the fee was paid', '`null`, aunque `pay` corrió y la cuota se pagó'),
          B('An exception, because `void` does not match the receipt', 'Una excepción, porque `void` no coincide con el recibo'),
        ],
        1,
        B('What whoever called receives is what the advice returns. `proceed()` gave the receipt to the advice, and there it stayed: a `void` method hands over nothing.', 'Lo que recibe quien llamó es lo que devuelve el advice. `proceed()` le dio el recibo al advice, y ahí quedó: un método `void` no entrega nada.'),
        [
          B('It returned it to the advice, which is the one that called `proceed()`. From there on, handing it over is its job.', 'Se lo devolvió al advice, que es el que llamó a `proceed()`. De ahí en más, entregarlo es trabajo suyo.'),
          null,
          B('Nothing fails: the context starts, and the call ends well. That is why this mistake is hard to notice.', 'No falla nada: el contexto arranca, y la llamada termina bien. Por eso cuesta notar este error.'),
        ],
        tip(
          2,
          at('Ana asks Bruno to go and pay her fee at the desk of the club.', 'Ana le pide a Bruno que vaya a pagar su cuota a la caja del club.', { ana: P.B(20, 70, 130, 60, 'Ana'), a1: P.A(156, 90, 244, 90), bruno: P.B(250, 70, 130, 60, 'Bruno'), a2: P.A(386, 90, 474, 90), desk: P.B(480, 70, 130, 60, ['Desk', 'Caja']) }),
          at('At the desk they charge the fee and give Bruno the receipt. He puts it in his pocket and goes home.', 'En la caja cobran la cuota y le dan el recibo a Bruno. Se lo guarda en el bolsillo y se va a su casa.', { r: P.R(270, 136, ['receipt', 'recibo'], 'gold', 90), desk: P.B(480, 70, 130, 60, ['Desk', 'Caja'], 'ok', ['paid', 'pagada']), a3: P.A(474, 112, 386, 112), ...P.Q(['What does Ana have in her hand?', '¿Qué tiene Ana en la mano?'], 'hot', 195) }),
          at('Nothing. The fee is paid, and the receipt never reached her. Bruno is the advice: it was up to him to hand it over.', 'Nada. La cuota está pagada, y el recibo nunca le llegó. Bruno es el advice: le tocaba a él entregarlo.', { ana: P.B(20, 70, 130, 60, 'Ana', 'bad', 'null'), bruno: P.B(250, 70, 130, 60, '@Around', 'hot', 'void'), ...P.Q(['a return was missing', 'faltaba un return'], 'ok', 195) }),
        ),
      ),
    ],
  };
});

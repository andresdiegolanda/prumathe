/* 18 An aspect at work: an aspect is a bean, and Spring applies it by putting a proxy in front of the
   beans that its pointcut reaches. Its advice runs only for the calls that arrive through that proxy. */
SPRING_LESSON('first-aspect', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('An aspect does nothing by itself. Somebody has to find it, put a proxy where it says, and send the calls through there.', 'Un aspect no hace nada por sí solo. Alguien lo tiene que encontrar, poner un proxy donde él dice, y hacer pasar las llamadas por ahí.'),

  scenes: [
    F(
      B('From the aspect to the proxy', 'Del aspect al proxy'),
      [
        M('`CallLog` is an aspect: `@Aspect` says so. The scan does not look for that annotation, but for `@Component`. With both of them, the aspect is one more bean.', '`CallLog` es un aspect: lo dice `@Aspect`. Component scanning no busca esa anotación, sino `@Component`. Con las dos, el aspect es un bean más.', { go: ['callLog', 'log:2', 'aspect', 'green'], mark: ['log:1', 'log:2'], at: 'aspect' }),
        M('`@EnableAspectJAutoProxy` brings into the container a post processor that knows how to read aspects.', '`@EnableAspectJAutoProxy` trae al contenedor un post processor que sabe leer aspects.', { go: ['post processor', 'config:3', 'creator', 'blue'], mark: ['config:3'], at: 'creator' }),
        M('It looks at each bean and compares it with the pointcut. `feeService` has a method named `pay`, so it puts a proxy in front.', 'Mira cada bean y lo compara con el pointcut. `feeService` tiene un método que se llama `pay`, así que le pone un proxy delante.', { go: ['proxy', 'creator', 'service', 'blue'], add: [['ring', 'ring', 366, 218, 204, 108, 'JDK dynamic proxy']], mark: ['log:4', 'ring'], at: 'ring' }),
        M('`bookingDesk` has none, and it stays as it was: your object, with nothing in front.', '`bookingDesk` no tiene ninguno, y queda como estaba: tu objeto, sin nada delante.', { go: ['pay?', 'creator', 'desk', 'blue'], mark: ['desk'], at: 'desk' }),
      ],
      B('Two things are needed: that the aspect is a bean, and that somebody applies it. If either one is missing, there is no proxy, and Spring does not warn you.', 'Hacen falta dos cosas: que el aspect sea un bean, y que alguien lo aplique. Si falta cualquiera de las dos, no hay proxy, y Spring no te avisa.'),
    ),
    F(
      B('A call with advice on its way', 'Una llamada con un advice en el camino'),
      [
        M('The context is ready. A test calls `pay` on the bean, and the call arrives at the proxy, not at your object.', 'El contexto está listo. Un test llama a `pay` sobre el bean, y la llamada llega al proxy, no a tu objeto.', { go: ['pay', 'test', 'advice', 'purple'], mark: ['ring'], at: 'ring' }),
        M('The pointcut names `pay`, so the proxy first runs the advice: it calls the method `write` of `callLog`.', 'El pointcut nombra a `pay`, así que el proxy corre primero el advice: llama al método `write` de `callLog`.', { go: ['write', 'advice', 'aspect', 'blue'], mark: ['log:1', 'log:3', 'out:1'], at: 'aspect' }),
        M('Then the call goes on to your object, which collects the fee. `ClubFeeService` does not have one line about the aspect.', 'Después la llamada sigue hasta tu objeto, que cobra la cuota. `ClubFeeService` no tiene ni una línea sobre el aspect.', { go: ['pay', 'advice', 'service', 'purple'], mark: ['service', 'out:2'], at: 'service' }),
      ],
      B('It is the proxy that runs the advice. The aspect does not watch your method: if a call does not go through the proxy, the aspect never hears of it.', 'El que corre el advice es el proxy. El aspect no vigila tu método: si una llamada no pasa por el proxy, el aspect nunca se entera.'),
    ),
    F(
      B('Two ways around the proxy', 'Dos caminos que esquivan el proxy'),
      [
        M('This test creates a `ClubFeeService` with `new` and calls `pay`. The container did not take part, so nobody put a proxy in front.', 'Este test crea un `ClubFeeService` con `new` y llama a `pay`. El contenedor no participó, así que nadie le puso un proxy delante.', { go: ['pay', 'testNew', 'mine', 'purple'], mark: ['mine', 'out:1'], at: 'mine' }),
        M('This other one does use the bean, but calls `payBoth`. The pointcut only names `pay`: the proxy lets the call go on without running the advice.', 'Este otro sí usa el bean, pero llama a `payBoth`. El pointcut solo nombra a `pay`: el proxy deja seguir la llamada sin correr el advice.', { go: ['payBoth', 'testBean', 'service', 'purple'], mark: ['code:1', 'advice'], at: 'advice' }),
        M('Inside, `payBoth` calls `this.pay` twice. Those are calls to `pay`, but from your object to itself: they do not go back to the proxy.', 'Adentro, `payBoth` llama dos veces a `this.pay`. Son llamadas a `pay`, pero de tu objeto a sí mismo: no vuelven a pasar por el proxy.', { go: ['this.pay', 'service', [585, 314], 'purple'], mark: ['code:2', 'code:3'], at: 'service' }),
        M('Three payments, and not one line of the aspect. Nothing failed either.', 'Tres pagos, y ni una línea del aspect. Tampoco falló nada.', { mark: ['out:1', 'out:2', 'out:3'], at: 'out' }),
      ],
      B('Spring AOP works with proxies: it only reaches methods of beans, called from outside. AspectJ, the tool from which it takes the annotations, puts the advice into the class itself, and does not have these two limits.', 'Spring AOP trabaja con proxies: solo alcanza métodos de beans, llamados desde afuera. AspectJ, la herramienta de la que toma las anotaciones, mete el advice en la propia clase, y no tiene estos dos límites.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;

    // At startup: the aspect, what applies it, and the two beans it looks at.
    if (step === 0) {
      const missing = k.value('missing', 'none');
      const enabled = missing !== 'enable', found = missing !== 'component', applied = enabled && found;
      // The proxy arrives with its beat: until then, or until the reader touches the control, it is not drawn.
      const touched = k.state.missing !== undefined;
      let s = k.heading(t('AN ASPECT AT WORK', 'UN ASPECT ANDANDO'), !touched ? t('The aspect is a bean. Who applies it?', 'El aspect es un bean. ¿Quién lo aplica?') : applied ? t('The aspect is a bean, and Spring puts the proxy.', 'El aspect es un bean, y Spring pone el proxy.') : enabled ? t('The aspect is not a bean: there is no proxy.', 'El aspect no es un bean: no hay proxy.') : t('Nobody applies the aspect: there is no proxy.', 'Nadie aplica el aspect: no hay proxy.')) + k.moment('start');
      s += k.code('log', 35, 92, 285, 'CallLog.java', ['@Aspect', '@Component', 'class CallLog {', '  @Before("execution(* pay(..))")', '  void write() { ... }', '}'], {
        off: found ? [] : [2],
        info: t('The aspect: a class of yours with its advice.', 'El aspect: una clase tuya con su advice.'),
        lines: {
          2: t('Without this line, the scan passes it by.', 'Sin esta línea, component scanning la pasa de largo.'),
          4: t('The advice runs before each execution of a method named pay.', 'El advice corre antes de cada ejecución de un método que se llama pay.'),
        },
      });
      s += k.code('config', 35, 240, 285, 'ClubConfig.java', ['@Configuration', '@ComponentScan', '@EnableAspectJAutoProxy', 'class ClubConfig { }'], {
        off: enabled ? [] : [3],
        info: t('The configuration of the club.', 'La configuración del club.'),
        lines: { 3: t('It asks Spring to apply the aspects that are beans.', 'Le pide a Spring que aplique los aspects que son beans.') },
      });
      s += k.container('container', 350, 108, 375, 236);
      s += k.bean('aspect', 370, 134, 150, 'callLog', 'CallLog', { state: found ? '' : 'ghost', info: found ? t('The aspect is a bean like the others.', 'El aspect es un bean como los demás.') : t('Without @Component there is no bean of this class.', 'Sin @Component no hay ningún bean de esta clase.') });
      s += enabled
        ? k.box(546, 134, 162, 56, 'post processor', t('puts the proxies', 'pone los proxies'), C.blue, 'creator', t('It came with @EnableAspectJAutoProxy. It compares each bean with the pointcuts.', 'Vino con @EnableAspectJAutoProxy. Compara cada bean con los pointcuts.'))
        : k.bean('creator', 546, 134, 162, 'post processor', '', { state: 'ghost', info: t('Without @EnableAspectJAutoProxy nobody brings it.', 'Sin @EnableAspectJAutoProxy no lo trae nadie.') });
      if (applied && touched) s += k.ring('ring', 366, 218, 204, 108, 'JDK dynamic proxy', { info: t('The proxy of feeService. It is a JDK one because the class has an interface.', 'El proxy de feeService. Es de JDK porque la clase tiene una interfaz.') });
      s += k.bean('service', 386, 246, 164, 'feeService', 'ClubFeeService', { info: t('It has a method named pay: the pointcut reaches it.', 'Tiene un método que se llama pay: el pointcut lo alcanza.') });
      s += k.bean('desk', 588, 246, 122, 'bookingDesk', 'BookingDesk', { info: t('It has no method named pay: the pointcut does not reach it.', 'No tiene ningún método que se llame pay: el pointcut no lo alcanza.') });
      k.toggle('missing', 'What is missing', 'Qué falta', [['none', 'nothing', 'nada'], ['enable', '@EnableAspectJAutoProxy', '@EnableAspectJAutoProxy'], ['component', '@Component', '@Component']], missing);
      return s;
    }

    // On a call: the advice is on the way, inside the proxy.
    if (step === 1) {
      const enabled = k.value('enabled', 'yes') === 'yes';
      let s = k.heading(t('AN ASPECT AT WORK', 'UN ASPECT ANDANDO'), enabled ? t('The proxy runs the advice, and then your method.', 'El proxy corre el advice, y después tu método.') : t('With no proxy, nobody runs the advice.', 'Sin proxy, nadie corre el advice.')) + k.moment('call');
      s += k.code('log', 35, 92, 250, 'CallLog.java', ['@Before("execution(* pay(..))")', 'void write() {', '  println("aspect: before pay");', '}'], {
        info: t('The advice of the aspect: a method, and when it runs.', 'El advice del aspect: un método, y cuándo corre.'),
      });
      s += k.caller('test', 35, 253, 175, t('a test', 'un test'), 'pay("Ana")', { info: t('Who calls. It asked the container for the bean.', 'Quien llama. Le pidió el bean al contenedor.') });
      s += k.container('container', 310, 108, 415, 246);
      s += k.bean('aspect', 340, 130, 170, 'callLog', 'CallLog', { info: enabled ? t('The aspect. The proxy calls its method write.', 'El aspect. El proxy llama a su método write.') : t('The aspect is still a bean, and nobody calls it.', 'El aspect sigue siendo un bean, y nadie lo llama.') });
      if (enabled) {
        s += k.ring('ring', 326, 216, 384, 122, 'JDK dynamic proxy', { info: t('The proxy: what the container gives when you ask for feeService.', 'El proxy: lo que da el contenedor cuando pedís feeService.') });
        s += k.box(344, 250, 108, 56, 'advice', t('goes first', 'va primero'), C.blue, 'advice', t('Here the proxy runs the advice whose pointcut names pay.', 'Acá el proxy corre el advice cuyo pointcut nombra a pay.'));
        s += k.line(376, 246, 376, 191, C.blue);
      }
      s += k.bean('service', 492, 250, 200, 'feeService', 'ClubFeeService', { info: t('Your object. It does not know that there is an aspect.', 'Tu objeto. No sabe que hay un aspect.') });
      s += enabled ? k.call(214, 278, 340, 278) + k.call(456, 278, 488, 278) : k.call(214, 278, 488, 278);
      s += k.output('out', 35, 322, 250, 'TERMINAL', enabled ? ['aspect: before pay', 'paid: Ana'] : ['paid: Ana'], { info: t('What is printed when the test calls pay.', 'Lo que se imprime cuando el test llama a pay.') });
      k.toggle('enabled', '@EnableAspectJAutoProxy', '@EnableAspectJAutoProxy', [['yes', 'it is there', 'está'], ['no', 'it is missing', 'falta']], enabled ? 'yes' : 'no');
      return s;
    }

    // Two calls that end in pay without going through the proxy.
    let s = k.heading(t('AN ASPECT AT WORK', 'UN ASPECT ANDANDO'), t('Three payments, and the aspect sees none.', 'Tres pagos, y el aspect no ve ninguno.')) + k.moment('call');
    s += k.caller('testNew', 35, 99, 190, t('a test', 'un test'), 'mine.pay("Ana")', { info: t('It calls the object that it created.', 'Llama al objeto que creó él.') });
    s += k.object('mine', 280, 96, 190, 'mine', 'ClubFeeService', { info: t('Another object of the same class. It is not a bean, and has no proxy.', 'Otro objeto de la misma clase. No es un bean, y no tiene proxy.') });
    s += k.call(229, 124, 276, 124);
    s += k.output('out', 500, 88, 225, 'TERMINAL', ['paid: Ana', 'paid: Bruno', 'paid: Carla'], { info: t('What is printed: the three payments, and nothing from the aspect.', 'Lo que se imprime: los tres pagos, y nada del aspect.') });
    s += k.caller('testBean', 35, 243, 190, t('a test', 'un test'), 'bean.payBoth(...)', { info: t('It calls the bean, so what it has in its hand is the proxy.', 'Llama al bean, así que lo que tiene en la mano es el proxy.') });
    s += k.code('code', 35, 304, 190, 'ClubFeeService.java', ['void payBoth(a, b) {', '  this.pay(a);', '  this.pay(b);', '}'], { info: t('Your method. It calls pay on the same object.', 'Tu método. Llama a pay sobre el mismo objeto.') });
    s += k.container('container', 270, 188, 455, 168);
    s += k.ring('ring', 290, 218, 415, 128, 'JDK dynamic proxy', { info: t('The proxy of feeService. It only sees the calls that come from outside.', 'El proxy de feeService. Solo ve las llamadas que vienen de afuera.') });
    s += k.box(308, 240, 112, 56, 'advice', t('only for pay', 'solo para pay'), C.blue, 'advice', t('Its pointcut names pay. For payBoth it does not run.', 'Su pointcut nombra a pay. Para payBoth no corre.'));
    s += k.bean('service', 480, 240, 206, 'feeService', 'ClubFeeService', { info: t('Your object. Here this is this object, not the proxy.', 'Tu objeto. Acá this es este objeto, no el proxy.') });
    s += k.call(229, 268, 304, 268) + k.call(424, 268, 476, 268);
    s += k.route([[545, 298], [545, 314], [625, 314], [625, 300]], C.purple);
    s += k.mono(585, 330, 'this.pay(...) x 2', 11.5, C.purple, 'middle', 'font-weight="700"');
    return s;
  },

  experiment: B('In the first scene, take away `@EnableAspectJAutoProxy`, and then `@Component`. What disappears in each case, besides the ring?', 'En la primera escena, sacá `@EnableAspectJAutoProxy`, y después `@Component`. ¿Qué desaparece en cada caso, además del anillo?'),

  lab: [
    {
      title: B('An aspect at work', 'Un aspect andando'),
      text: B('Open `CallLog`, the aspect. Read its expression like this: before each execution of a method named `pay`, with any parameters. The experiment asks for the service and calls `pay`. In your IDE, put a breakpoint inside `write`, in `CallLog`.', 'Abrí `CallLog`, el aspect. Su expresión se lee así: antes de cada ejecución de un método que se llame `pay`, con los parámetros que sea. El experimento pide el servicio y llama a `pay`. En tu IDE, poné un breakpoint adentro de `write`, en `CallLog`.'),
      open: ['CallLog.java', 'ClubConfig.java', 'ClubFeeService.java'],
      predict: B('`ClubFeeService` does not name `CallLog` anywhere. What will be printed, and in which order?', '`ClubFeeService` no nombra a `CallLog` en ningún lado. ¿Qué se va a imprimir, y en qué orden?'),
      scene: 1,
      run: 'aspectApplied',
      see: [
        T('First the aspect, and then the payment.', 'Primero el aspect, y después el pago.', 'aspect: before pay', 'paid: Ana'),
        I('When it stops inside `write`, Ana has not paid yet: her line appears when you let the program go on.', 'Cuando se detiene adentro de `write`, Ana todavía no pagó: su línea aparece cuando dejás seguir el programa.'),
      ],
      why: B('What the container gave you is a proxy. It received the call, ran the advice because the pointcut names `pay`, and then passed the call on to the service.', 'Lo que te dio el contenedor es un proxy. Recibió la llamada, corrió el advice porque el pointcut nombra a `pay`, y después le pasó la llamada al servicio.'),
      limit: B('The library `aspectjweaver` is in the `pom.xml` of this lab. `spring-context` does not bring it, and `@EnableAspectJAutoProxy` needs it.', 'La biblioteca `aspectjweaver` está en el `pom.xml` de este laboratorio. `spring-context` no la trae, y `@EnableAspectJAutoProxy` la necesita.'),
    },
    {
      title: B('Who has a proxy', 'Quién tiene un proxy'),
      text: B('The container has two beans of the club besides the aspect. The experiment asks for both and looks at whether each one is a proxy. In your IDE, put a breakpoint on the first `println` and look at the types of `fees` and `desk`.', 'El contenedor tiene dos beans del club además del aspect. El experimento pide los dos y mira si cada uno es un proxy. En tu IDE, poné un breakpoint en el primer `println` y mirá el tipo de `fees` y el de `desk`.'),
      open: ['BookingDesk.java', 'FirstAspectTest.java'],
      predict: B('There is one aspect in the container. Do both beans have a proxy, or only one?', 'Hay un aspect en el contenedor. ¿Tienen proxy los dos beans, o uno solo?'),
      scene: 0,
      run: 'whoHasProxy',
      see: [
        T('Only the one that has a method named `pay`.', 'Solo el que tiene un método que se llama `pay`.', 'feeService has a proxy? true', 'bookingDesk has a proxy? false'),
        I('The class of `fees` is called `$Proxy` and a number. The class of `desk` is `BookingDesk`, as you wrote it.', 'La clase de `fees` se llama `$Proxy` y un número. La de `desk` es `BookingDesk`, la que escribiste vos.'),
      ],
      why: B('`@EnableAspectJAutoProxy` registered a post processor. It compares the methods of each bean with the pointcuts, and wraps the bean only when at least one matches.', '`@EnableAspectJAutoProxy` registró un post processor. Compara los métodos de cada bean con los pointcuts, y envuelve al bean solo cuando coincide al menos uno.'),
      limit: B('The proxy is a JDK one because the class has an interface. With `@EnableAspectJAutoProxy(proxyTargetClass = true)` it would be a subclass, and the advice would be the same.', 'El proxy es de JDK porque la clase tiene una interfaz. Con `@EnableAspectJAutoProxy(proxyTargetClass = true)` sería una subclase, y el advice sería el mismo.'),
    },
    {
      title: B('Nobody applies it', 'No lo aplica nadie'),
      text: B('`NotEnabledConfig`, at the end of the test, has the same three beans and does not have `@EnableAspectJAutoProxy`. The experiment looks for the aspect, looks at the service and calls `pay`.', '`NotEnabledConfig`, al final del test, tiene los mismos tres beans y no tiene `@EnableAspectJAutoProxy`. El experimento busca el aspect, mira el servicio y llama a `pay`.'),
      open: ['FirstAspectTest.java'],
      predict: B('Will there be an error at startup, an error when calling, or none?', '¿Va a haber un error al arrancar, un error al llamar, o ninguno?'),
      scene: 0,
      run: 'notEnabled',
      see: [T('None. The aspect is in the container, and the service has no proxy.', 'Ninguno. El aspect está en el contenedor, y el servicio no tiene proxy.', 'Beans of type CallLog: 1', 'feeService has a proxy? false', 'paid: Ana')],
      why: B('For the container, `CallLog` is an object like any other. Without the post processor nobody reads its annotations, so nobody creates a proxy.', 'Para el contenedor, `CallLog` es un objeto como cualquiera. Sin el post processor nadie lee sus anotaciones, así que nadie crea un proxy.'),
      limit: B('The output does not say that something is missing. When an aspect does nothing, the first thing to look at is whether the bean has a proxy. In an application with Spring Boot you do not write the annotation: by default, Boot applies the aspects by itself.', 'La salida no dice que falte algo. Cuando un aspect no hace nada, lo primero que hay que mirar es si el bean tiene un proxy. En una aplicación con Spring Boot la anotación no la escribís: por defecto, Boot aplica los aspects solo.'),
      change: {
        text: B('In `notEnabled`, change `NotEnabledConfig.class` to `ClubConfig.class`, which does have the annotation, and run it again.', 'En `notEnabled`, cambiá `NotEnabledConfig.class` por `ClubConfig.class`, que sí tiene la anotación, y volvé a correr.'),
        result: B('There is still one aspect, but now the service has a proxy, and `aspect: before pay` comes out before the payment. It ends with `FAILED`, because the assertion expects a service without a proxy.', 'El aspect sigue siendo uno, pero ahora el servicio tiene un proxy, y antes del pago sale `aspect: before pay`. Termina con `FAILED`, porque la aserción espera un servicio sin proxy.'),
        covered: 'aspectApplied',
      },
    },
    {
      title: B('An aspect that nobody found', 'Un aspect que nadie encontró'),
      text: B('`ForgottenLog`, at the end of the test, is in the package that `ClubConfig` scans. It is the same as `CallLog`, with one difference: it has `@Aspect` and does not have `@Component`.', '`ForgottenLog`, al final del test, está en el paquete que recorre `ClubConfig`. Es igual a `CallLog`, con una diferencia: tiene `@Aspect` y no tiene `@Component`.'),
      open: ['CallLog.java', 'FirstAspectTest.java'],
      predict: B('When calling `pay`, will one of the two aspects write its line, or both?', 'Al llamar a `pay`, ¿va a escribir su línea uno de los dos aspects, o los dos?'),
      scene: 0,
      run: 'onlyAspect',
      see: [T('One. The other aspect has no bean.', 'Uno. Del otro no hay ningún bean.', 'Beans of type CallLog: 1', 'Beans of type ForgottenLog: 0', 'aspect: before pay', 'paid: Ana')],
      why: B('The scan collects classes marked with `@Component` or with an annotation made on top of it. `@Aspect` comes from AspectJ and is not one of those.', 'Component scanning recoge las clases marcadas con `@Component` o con una anotación hecha sobre ella. `@Aspect` viene de AspectJ y no es una de esas.'),
      limit: B('`@Component` is not the only way: a `@Bean` method that returns the aspect also makes it a bean. What matters is that it is in the container.', '`@Component` no es la única manera: un método `@Bean` que devuelva el aspect también lo hace un bean. Lo que importa es que esté en el contenedor.'),
    },
    {
      title: B('An object created with `new`', 'Un objeto creado con `new`'),
      text: B('The experiment has two services of the same class: `mine`, created with `new`, collects the fee of Ana; `bean`, from the container, collects the fee of Bruno.', 'El experimento tiene dos servicios de la misma clase: `mine`, creado con `new`, cobra la cuota de Ana; `bean`, del contenedor, la de Bruno.'),
      open: ['FirstAspectTest.java'],
      predict: B('The pointcut names the method `pay`, and both objects have it. Before which payment will the aspect write?', 'El pointcut nombra al método `pay`, y los dos objetos lo tienen. ¿Antes de qué pago va a escribir el aspect?'),
      scene: 2,
      run: 'createdWithNew',
      see: [T('Only before the payment of Bruno.', 'Solo antes del de Bruno.', 'paid: Ana', 'aspect: before pay', 'paid: Bruno')],
      why: B('The proxy is put by the container on what it creates. It never saw `mine`, so that call goes straight to your object.', 'El proxy lo pone el contenedor sobre lo que crea él. A `mine` nunca lo vio, así que esa llamada va directo a tu objeto.'),
      limit: B('This limit belongs to Spring AOP. For objects that the container does not manage, the documentation sends you to AspectJ, which does not need proxies.', 'Este límite es de Spring AOP. Para objetos que el contenedor no administra, la documentación te manda a AspectJ, que no necesita proxies.'),
    },
    {
      title: B('An internal call', 'Una llamada interna'),
      text: B('Now everything goes to the bean: one call to `pay` and one to `payBoth`, which calls `this.pay` twice. The proxy is there, and the pointcut names `pay`.', 'Ahora todo va al bean: una llamada a `pay` y una a `payBoth`, que llama dos veces a `this.pay`. El proxy está, y el pointcut nombra a `pay`.'),
      open: ['ClubFeeService.java', 'FirstAspectTest.java'],
      predict: B('There will be three payments. How many lines of the aspect?', 'Va a haber tres pagos. ¿Cuántas líneas del aspect?'),
      scene: 2,
      run: 'internalCall',
      see: [T('One, for the payment of Ana.', 'Una, la de Ana.', 'aspect: before pay', 'paid: Ana', 'paid: Bruno', 'paid: Carla')],
      why: B('From the test two calls arrived at the proxy: `pay`, with advice, and `payBoth`, without it. The two calls to `this.pay` started inside your object and stayed there.', 'Del test llegaron dos llamadas al proxy: `pay`, con advice, y `payBoth`, sin él. Las dos llamadas a `this.pay` empezaron adentro de tu objeto y se quedaron ahí.'),
      limit: B('Changing the pointcut so that it also names `payBoth` would add one line, not two: it would still not see each payment. For that, the simplest thing is that another bean calls `pay`.', 'Cambiar el pointcut para que también nombre a `payBoth` agregaría una línea, no dos: seguiría sin ver cada pago. Para eso, lo más simple es que a `pay` lo llame otro bean.'),
    },
  ],

  takeaway: B(
    'An aspect is a bean with `@Aspect`. With `@EnableAspectJAutoProxy`, Spring puts a proxy in front of the beans that its pointcut reaches, and the proxy runs the advice. An object created with `new` and a call to `this` do not go through any proxy, so the aspect does not see them.',
    'Un aspect es un bean con `@Aspect`. Con `@EnableAspectJAutoProxy`, Spring pone un proxy delante de los beans que alcanza su pointcut, y ese proxy corre el advice. Un objeto creado con `new` y una llamada a `this` no pasan por ningún proxy, así que el aspect no los ve.',
  ),

  source: ['Spring Framework 5.3 · @AspectJ support', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#aop-ataspectj'],

  terms: [
    {
      id: 'enable-aspectj-auto-proxy',
      term: B('@EnableAspectJAutoProxy', '@EnableAspectJAutoProxy'),
      short: B('The annotation that asks Spring to apply the aspects. It goes on a configuration class.', 'La anotación que le pide a Spring que aplique los aspects. Va en una clase de configuración.'),
      more: B('It registers a post processor that puts a proxy in front of each bean that a pointcut reaches. Without it, an aspect is a bean that nobody calls. Spring Boot does the same by default, without the annotation.', 'Registra un post processor que pone un proxy delante de cada bean que alcanza un pointcut. Sin ella, un aspect es un bean al que nadie llama. Spring Boot hace lo mismo por defecto, sin la anotación.'),
      match: { en: ['@EnableAspectJAutoProxy'], es: ['@EnableAspectJAutoProxy'] },
      see: ['aspect', 'proxy', 'bean-post-processor'],
      scene: 0,
    },
    {
      id: 'aspectj',
      term: B('AspectJ', 'AspectJ'),
      short: B('A tool for AOP, separate from Spring. Spring AOP takes from it the annotations, such as `@Aspect`, and the language of the pointcuts.', 'Una herramienta de AOP, aparte de Spring. Spring AOP toma de ella las anotaciones, como `@Aspect`, y el lenguaje de los pointcuts.'),
      more: B('It does not use proxies, so it also reaches internal calls and objects that are not beans. In exchange, it has to be added to how the project is compiled or how its classes are loaded.', 'No usa proxies, así que también alcanza las llamadas internas y los objetos que no son beans. A cambio, hay que sumarla a cómo se compila el proyecto o a cómo se cargan sus clases.'),
      match: { en: ['AspectJ'], es: ['AspectJ'] },
      see: ['weaving', 'proxy', 'self-invocation'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('`CallLog` is an aspect whose pointcut names `pay`, and it is working. When does its advice run?', '`CallLog` es un aspect cuyo pointcut nombra a `pay`, y está funcionando. ¿Cuándo corre su advice?'),
      [
        B('Each time `pay` runs, on any object of that class', 'Cada vez que corre `pay`, sobre cualquier objeto de esa clase'),
        B('Each time `pay` is called on the bean, even with `this`', 'Cada vez que se llama a `pay` sobre el bean, incluso con `this`'),
        B('When a call to `pay` reaches the proxy of the bean', 'Cuando una llamada a `pay` llega al proxy del bean'),
      ],
      2,
      B('It is the proxy that runs the advice. For that, there has to be a proxy, and the call has to go through it.', 'El que corre el advice es el proxy. Para eso tiene que haber un proxy, y la llamada tiene que pasar por él.'),
      [
        B('In `createdWithNew` there were two objects of the class, and `pay` ran on one of them without a line of the aspect.', 'En `createdWithNew` había dos objetos de la clase, y en uno de ellos `pay` corrió sin ninguna línea del aspect.'),
        B('In `internalCall`, `payBoth` called `this.pay` twice on the bean, and those two payments had no line of the aspect.', 'En `internalCall`, `payBoth` llamó dos veces a `this.pay` sobre el bean, y esos dos pagos no tuvieron línea del aspect.'),
        null,
      ],
      tip(
        2,
        at('A letter for the treasurer arrives at reception. There they stamp it, and take it to the treasurer.', 'Una carta para tesorería llega a la recepción. Ahí la sellan, y se la llevan.', { l1: P.R(30, 57, ['letter 1', 'carta 1'], 'gold', 80), a1: P.A(116, 70, 210, 70), rec: P.B(216, 40, 150, 60, ['Reception', 'Recepción'], 'hot', ['stamps', 'sella']), a2: P.A(372, 70, 454, 70), tr: P.B(460, 40, 150, 120, ['Treasurer', 'Tesorería']) }),
        at('Ana brings another letter, and hands it over in the corridor.', 'Ana trae otra carta, y la entrega en el pasillo.', { l2: P.R(30, 127, ['letter 2', 'carta 2'], 'gold', 80), a3: P.A(116, 140, 454, 140), ...P.Q(['Which one has the stamp?', '¿Cuál tiene el sello?'], 'hot', 200) }),
        at('Only the first one. Reception is the proxy and the stamp is the advice: it depends on the way in, not on who receives.', 'Solo la primera. La recepción es el proxy y el sello es el advice: depende de por dónde se entra, no de quién recibe.', { rec: P.B(216, 40, 150, 60, 'proxy', 'ok', 'advice'), l1: P.R(30, 57, ['stamped', 'sellada'], 'ok', 80), l2: P.R(30, 127, ['no stamp', 'sin sello'], 'bad', 80), ...P.Q(['what does not go through, is not stamped', 'lo que no pasa por ahí, no se sella'], 'ok', 200) }),
      ),
    ),
    Q(
      B('`CallLog` has `@Aspect` and `@Component`, and its pointcut names `pay`. `ClubConfig` only has `@Configuration` and `@ComponentScan`. The context starts, `pay` works, and the aspect writes nothing. What is missing?', '`CallLog` tiene `@Aspect` y `@Component`, y su pointcut nombra a `pay`. `ClubConfig` solo tiene `@Configuration` y `@ComponentScan`. El contexto arranca, `pay` funciona, y el aspect no escribe nada. ¿Qué falta?'),
      [
        B('A `@Bean` method for `CallLog`, because the scan leaves the aspects out', 'Un método `@Bean` para `CallLog`, porque component scanning deja afuera los aspects'),
        B('`@EnableAspectJAutoProxy` on `ClubConfig`, so that Spring applies it', '`@EnableAspectJAutoProxy` en `ClubConfig`, para que Spring lo aplique'),
        B('To inject `CallLog` into `ClubFeeService`, so that it calls it in `pay`', 'Inyectar `CallLog` en `ClubFeeService`, para que lo llame en `pay`'),
      ],
      1,
      B('The aspect is already a bean, but nobody reads its annotations. `@EnableAspectJAutoProxy` brings the post processor that reads them and puts the proxies.', 'El aspect ya es un bean, pero nadie lee sus anotaciones. `@EnableAspectJAutoProxy` trae el post processor que las lee y pone los proxies.'),
      [
        B('With `@Component` the scan does find it: in `onlyAspect` there was one bean of type `CallLog`, and no `@Bean` method.', 'Con `@Component`, component scanning sí lo encuentra: en `onlyAspect` había un bean de tipo `CallLog`, y ningún método `@Bean`.'),
        null,
        B('Then the service would have the line that an aspect lets you take out. In `aspectApplied` it did not name it.', 'Entonces el servicio tendría la línea que un aspect permite sacar. En `aspectApplied` no lo nombraba.'),
      ],
      tip(
        2,
        at('In the office of the club there is a sheet: before each match, paint the lines of the court.', 'En la oficina del club hay una hoja: antes de cada partido, pintar las líneas de la cancha.', { sheet: P.B(40, 60, 220, 70, ['The sheet', 'La hoja'], 'gold', ['before a match: paint', 'antes del partido: pintar']), court: P.B(400, 60, 200, 70, ['The court', 'La cancha'], '', ['no lines', 'sin líneas']) }),
        at('The sheet is well written, and it is in its place. The players come in. Reading the sheets is a job that was given to nobody.', 'La hoja está bien escrita, y está en su lugar. Entran los jugadores. Leer las hojas es una tarea que no le dieron a nadie.', { who: P.R(290, 82, ['who?', '¿quién?'], 'dim', 80), ...P.Q(['Are there lines when the match starts?', '¿Hay líneas cuando empieza el partido?'], 'hot', 190) }),
        at('No, and nobody complains about the sheet. The sheet is the aspect; the job of reading it is what the annotation brings.', 'No, y nadie se queja de la hoja. La hoja es el aspect; la tarea de leerla es lo que trae la anotación.', { who: P.R(285, 82, ['reader', 'lector'], 'ok', 90), a1: P.A(378, 95, 396, 95), court: P.B(400, 60, 200, 70, ['The court', 'La cancha'], 'ok', ['with lines', 'con líneas']), ...P.Q('@EnableAspectJAutoProxy', 'ok', 190) }),
      ),
    ),
    Q(
      B('The pointcut names only `pay`, and `payBoth` calls `this.pay` twice. A test calls `pay` once and `payBoth` once on the bean, and `pay` twice on a `new ClubFeeService()`. How many times does the advice run?', 'El pointcut nombra solo a `pay`, y `payBoth` llama dos veces a `this.pay`. Un test llama una vez a `pay` y una a `payBoth` sobre el bean, y dos veces a `pay` sobre un `new ClubFeeService()`. ¿Cuántas veces corre el advice?'),
      [
        B('Five: once for each payment that was made', 'Cinco: una por cada pago que se hizo'),
        B('Three: once for each payment made by the bean', 'Tres: una por cada pago que hizo el bean'),
        B('Once: for the only `pay` that got to the proxy', 'Una: por el único `pay` que llegó al proxy'),
      ],
      2,
      B('The two calls to the object created with `new` have no proxy in front. `payBoth` does go through the proxy, but its two calls to `this.pay` do not. Only the direct call to `pay` is left.', 'Las dos llamadas al objeto creado con `new` no tienen un proxy delante. `payBoth` sí pasa por el proxy, pero sus dos llamadas a `this.pay` no. Queda solo la llamada directa a `pay`.'),
      [
        B('The five payments are made, but two of them on an object that the container never saw.', 'Los cinco pagos se hacen, pero dos de ellos sobre un objeto que el contenedor nunca vio.'),
        B('That would be so if each payment came to the bean from outside. Look at who calls `pay` inside `payBoth`.', 'Eso sería así si cada pago le llegara al bean desde afuera. Mirá quién llama a `pay` adentro de `payBoth`.'),
        null,
      ],
      tip(
        2,
        at('At the bar of the club, whoever is at the counter writes down each coffee before serving it. Bruno orders one.', 'En el bar del club, quien atiende el mostrador anota cada café antes de servirlo. Bruno pide uno.', { br: P.R(30, 77, 'Bruno', 'gold', 70), a1: P.A(106, 90, 154, 90), bar: P.L(160, 40, 270, 110), cnt: P.B(175, 60, 110, 60, ['Counter', 'Mostrador'], 'hot', ['notes: 1', 'anota: 1']), kit: P.B(305, 60, 110, 60, ['Kitchen', 'Cocina']) }),
        at('The cook makes two for the kitchen, without going to the counter. And Ana makes two at home.', 'Quien cocina se hace dos en la cocina, sin ir al mostrador. Y Ana se hace dos en su casa.', { k2: P.R(320, 122, ['2 coffees', '2 cafés'], 'gold', 80), home: P.B(480, 60, 130, 60, ['Home of Ana', 'Casa de Ana'], '', ['2 coffees', '2 cafés']), ...P.Q(['How many are written down?', '¿Cuántos hay anotados?'], 'hot', 195) }),
        at('One. The counter is the proxy; the kitchen, your object that calls itself; the home of Ana, an object created with new.', 'Uno. El mostrador es el proxy; la cocina, tu objeto que se llama a sí mismo; la casa de Ana, un objeto creado con new.', { cnt: P.B(175, 60, 110, 60, 'proxy', 'ok', ['notes: 1', 'anota: 1']), k2: P.R(320, 122, 'this', 'bad', 80), home: P.B(480, 60, 130, 60, 'new', 'bad', ['2 coffees', '2 cafés']), ...P.Q(['only what goes over the counter', 'solo lo que pasa por el mostrador'], 'ok', 195) }),
      ),
    ),
  ],
}));

/* 15 Proxies: Spring adds behaviour by putting another object in front of yours. There are two kinds
   of proxy, and each one has something it cannot do. Only the calls that arrive through it are seen. */
SPRING_LESSON('proxies', ({ B, M, F, Q, T, I, tip, at, P, svg, box, label, arrow, fig }) => ({
  intro: B('You ask for a bean and get another object, which stands in front of yours. What it can do depends on which way each call goes.', 'Pedís un bean y te dan otro objeto, que está delante del tuyo. Lo que puede hacer depende de por dónde va cada llamada.'),

  scenes: [
    F(
      B('Another object in front of yours', 'Otro objeto delante del tuyo'),
      [
        M('A test asked for `feeService`. The container did not give it your object, but the blue ring: a proxy, which a post processor put in its place at startup.', 'Un test pidió `feeService`. El contenedor no le dio tu objeto, sino el anillo azul: un proxy, que un post processor puso en su lugar al arrancar.', { mark: ['ring'], at: 'ring' }),
        M('The test calls `pay`. The call reaches the proxy first, and the proxy runs what it was told to add: here, writing a line.', 'El test llama a `pay`. La llamada llega primero al proxy, y el proxy corre lo que le dijeron que agregue: acá, escribir una línea.', { go: ['pay', 'test', [387, 189], 'purple'], mark: ['code:1', 'out:1'], at: 'logger' }),
        M('Then the proxy lets the call go on to your object, which does the usual: it collects the fee.', 'Después el proxy deja seguir la llamada hasta tu objeto, que hace lo de siempre: cobra la cuota.', { go: ['pay', 'logger', [587, 189], 'purple'], mark: ['code:2', 'out:2'], at: 'service' }),
        M('Neither end noticed. The test called a `FeeService`, and `ClubFeeService` does not have one line about the proxy.', 'Ninguna de las dos puntas se enteró. El test llamó a un `FeeService`, y `ClubFeeService` no tiene ni una línea sobre el proxy.', { mark: ['test', 'service'], at: 'test' }),
      ],
      B('The proxy does not change your class: it is another object, on the way to yours. A call that takes another way does not see it.', 'El proxy no cambia tu clase: es otro objeto, en el camino hacia el tuyo. Una llamada que va por otro camino no lo ve.'),
    ),
    F(
      B('Two ways to look like your object', 'Dos maneras de parecerse a tu objeto'),
      [
        M('To take the place of your object, the proxy has to look like it. `ClubFeeService` has an interface, so the proxy implements the same one: it is a JDK dynamic proxy.', 'Para ocupar el lugar de tu objeto, el proxy se le tiene que parecer. `ClubFeeService` tiene una interfaz, así que el proxy implementa la misma: es un JDK dynamic proxy.', { go: ['FeeService', 'fee:2', [403, 189], 'blue'], mark: ['fee:2'], at: 'feeRing' }),
        M('It is a `FeeService`, but not a `ClubFeeService`: they only share the interface. Whoever asks for the class does not find it.', 'Es un `FeeService`, pero no un `ClubFeeService`: solo comparten la interfaz. Quien pide la clase no la encuentra.', { mark: ['feeRing', 'fee:1'], at: 'feeRing' }),
        M('`BookingDesk` has no interface. There the proxy is a subclass of it, which Spring generates at startup with CGLIB: it is a CGLIB proxy.', '`BookingDesk` no tiene interfaz. Ahí el proxy es una subclase suya, que Spring genera al arrancar con CGLIB: es un CGLIB proxy.', { go: ['BookingDesk', 'desk:1', [403, 291], 'blue'], mark: ['desk:1'], at: 'deskRing' }),
        M('A subclass overrides the methods in order to be in front. Java does not let it override a `final` one, so the proxy never sees the calls to `finalCourt`.', 'Una subclase redefine los métodos para estar delante. Java no la deja redefinir uno `final`, así que el proxy nunca ve las llamadas a `finalCourt`.', { mark: ['desk:3', 'warning'], at: 'warning' }),
      ],
      B('Each kind has its limit: the JDK one only has the methods of the interfaces; the CGLIB one needs a class and methods that are not `final`. With `proxyTargetClass` you ask for a subclass even if there is an interface.', 'Cada uno de los dos proxies tiene su límite: el de JDK solo tiene los métodos de las interfaces; el de CGLIB necesita una clase y métodos que no sean `final`. Con `proxyTargetClass` pedís una subclase aunque haya interfaz.'),
    ),
    F(
      B('A call that does not go through the proxy', 'Una llamada que no pasa por el proxy'),
      [
        M('The test calls `payBoth`, which collects two fees. This call comes from outside: it goes through the proxy, which writes its line.', 'El test llama a `payBoth`, que cobra dos cuotas. Esta llamada viene de afuera: pasa por el proxy, que escribe su línea.', { go: ['payBoth', 'test', [387, 189], 'purple'], mark: ['out:1'], at: 'logger' }),
        M('The proxy passes it on to your object, and now the code that runs is yours, inside the ring.', 'El proxy se la pasa a tu objeto, y ahora el código que corre es el tuyo, adentro del anillo.', { go: ['payBoth', 'logger', [587, 189], 'purple'], mark: ['code:1'], at: 'service' }),
        M('Your method calls `this.pay` twice. `this` is your object, not the proxy: the call goes out of the object and back into it without touching the ring.', 'Tu método llama dos veces a `this.pay`. `this` es tu objeto, no el proxy: la llamada sale del objeto y vuelve a él sin tocar el anillo.', { go: ['this.pay', 'service', [585, 270], 'purple'], mark: ['code:2', 'code:3'], at: 'service' }),
        M('Both fees were paid, and the proxy wrote nothing about them. Nothing failed: that is why this is hard to notice.', 'Las dos cuotas se pagaron, y el proxy no escribió nada sobre ellas. No falló nada: por eso cuesta darse cuenta.', { mark: ['out:2', 'out:3'], at: 'out' }),
      ],
      B('The proxy sees the calls that reach it, not the ones an object makes to itself. If each `pay` has to go through it, the simplest thing is that another bean calls it.', 'El proxy ve las llamadas que le llegan, no las que un objeto se hace a sí mismo. Si cada `pay` tiene que pasar por él, lo más simple es que lo llame otro bean.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      k.value('front', 'proxy') === 'proxy' ? t('The call reaches the proxy, and then your object.', 'La llamada llega al proxy, y después a tu objeto.') : t('With no proxy, the call goes straight.', 'Sin proxy, la llamada va directo.'),
      k.value('kind', 'false') === 'false' ? t('With an interface or as a subclass.', 'Con una interfaz o como subclase.') : t('Both of them, as a subclass.', 'Los dos, como subclase.'),
      k.value('who', 'self') === 'self' ? t('The calls to this stay inside.', 'Las llamadas a this quedan adentro.') : t('The calls from another bean go through.', 'Las llamadas de otro bean lo atraviesan.'),
    ];
    let s = k.heading('PROXIES', claims[step]) + k.moment(step === 1 ? 'start' : 'call');

    // Two objects of the club, each one with its code and its proxy.
    if (step === 1) {
      const kind = k.value('kind', 'false');
      const forced = kind === 'true';
      s += k.code('fee', 35, 90, 265, 'ClubFeeService.java', ['class ClubFeeService', '    implements FeeService {', '  void pay(String member)', '}'], {
        info: t('A class with an interface.', 'Una clase con una interfaz.'),
      });
      s += k.code('desk', 35, 199, 265, 'BookingDesk.java', ['class BookingDesk {', '  String court()', '  final String finalCourt()', '}'], {
        info: t('A class without an interface. One of its methods is final.', 'Una clase sin interfaz. Uno de sus métodos es final.'),
        lines: { 3: t('A final method: no subclass can override it.', 'Un método final: ninguna subclase lo puede redefinir.') },
      });
      s += k.code('option', 35, 308, 265, 'ProxyingPostProcessor.java', [`setProxyTargetClass(${kind});`], {
        info: t('false, the default of Spring Framework: with an interface, a JDK proxy. true: always a subclass.', 'false, lo que vale por defecto en Spring Framework: con interfaz, un proxy de JDK. true: siempre una subclase.'),
      });
      s += k.container('container', 335, 104, 390, 250);
      const row = (id, y, cglib, type, info) => {
        s += k.ring(id, 350, y, 360, 88, cglib ? 'CGLIB proxy' : 'JDK dynamic proxy', { info });
        s += k.txt(368, y + 45, cglib ? 'extends' : 'implements', 11.5, C.muted);
        s += k.mono(368, y + 63, type, 11.5, C.blue, 'start', 'font-weight="700"');
      };
      row('feeRing', 130, forced, forced ? 'ClubFeeService' : 'FeeService', forced
        ? t('A subclass of ClubFeeService: it is a FeeService and also a ClubFeeService.', 'Una subclase de ClubFeeService: es un FeeService y también un ClubFeeService.')
        : t('It implements FeeService, like your class. It is not a ClubFeeService.', 'Implementa FeeService, como tu clase. No es un ClubFeeService.'));
      s += k.bean('feeService', 494, 152, 196, 'feeService', 'ClubFeeService', { info: t('Your object, behind the proxy.', 'Tu objeto, detrás del proxy.') });
      row('deskRing', 232, true, 'BookingDesk', t('A subclass of BookingDesk, generated at startup.', 'Una subclase de BookingDesk, generada al arrancar.'));
      s += k.bean('bookingDesk', 494, 254, 196, 'bookingDesk', 'BookingDesk', { info: t('Your object, behind the proxy.', 'Tu objeto, detrás del proxy.') });
      s += k.line(304, 141, 346, 164, C.orange) + k.line(304, 250, 346, 268, C.orange);
      s += k.box(352, 326, 356, 22, '', '', C.red, 'warning', t('finalCourt cannot be overridden, so the proxy does not see its calls.', 'finalCourt no se puede redefinir, así que el proxy no ve sus llamadas.'));
      s += k.txt(530, 341, t('finalCourt() is final: it is not overridden', 'finalCourt() es final: no se redefine'), 11.5, C.red, 'middle', 'font-weight="600"');
      k.toggle('kind', 'proxyTargetClass', 'proxyTargetClass', [['false', 'false', 'false'], ['true', 'true', 'true']], kind);
      return s;
    }

    // Who calls, the proxy and the object. The same places in the first scene and in the third one.
    const front = step === 0 ? k.value('front', 'proxy') : 'proxy';
    const who = step === 2 ? k.value('who', 'self') : 'self';
    const proxy = front === 'proxy', other = who === 'bean', self = step === 2 && !other;
    const panel = step === 0
      ? ['CallLogger.java', ['println("proxy: " + name);', 'return call.proceed();'], t('What the proxy runs on each call, shortened.', 'Lo que corre el proxy en cada llamada, abreviado.')]
      : other
        ? ['FeeCollector.java', ['void collect(a, b) {', '  fees.pay(a);', '  fees.pay(b);', '}'], t('Another bean. In fees it has the proxy, because that is what the container gave it.', 'Otro bean. En fees tiene el proxy, porque eso le dio el contenedor.')]
        : ['ClubFeeService.java', ['void payBoth(a, b) {', '  this.pay(a);', '  this.pay(b);', '}'], t('Your method. It calls another method of the same object.', 'Tu método. Llama a otro método del mismo objeto.')];
    if (proxy) s += k.code('code', 35, 92, 235, panel[0], panel[1], { info: panel[2] });

    const label = other ? 'feeCollector' : t('a test', 'un test');
    s += k.caller('test', 35, 205, 175, label, step === 0 ? 'pay("Ana")' : other ? 'fees.pay(...) x 2' : 'payBoth(...)', {
      info: other ? t('Who calls is another bean, so it is drawn outside.', 'Quien llama es otro bean, así que se dibuja afuera.') : t('Who calls. What it has in its hand is the proxy.', 'Quien llama. Lo que tiene en la mano es el proxy.'),
    });
    s += k.container('container', 290, 108, 435, step === 0 ? 200 : 222);
    if (proxy) {
      s += k.ring('ring', 315, 150, 395, step === 0 ? 135 : 160, 'JDK dynamic proxy', { info: t('The proxy: another object. It is what the container gives when you ask for feeService.', 'El proxy: otro objeto. Es lo que da el contenedor cuando pedís feeService.') });
      s += k.box(333, 202, 108, 56, 'CallLogger', t('writes a line', 'escribe'), C.blue, 'logger', t('What this proxy adds: it writes the name of the method.', 'Lo que agrega este proxy: escribe el nombre del método.'));
    }
    s += k.bean('service', 484, 202, 206, 'feeService', 'ClubFeeService', { info: t('Your object. It does not know that there is a proxy.', 'Tu objeto. No sabe que hay un proxy.') });
    if (!proxy) s += k.call(214, 230, 480, 230);
    else if (other) s += k.call(214, 222, 329, 222) + k.call(214, 240, 329, 240) + k.call(445, 222, 480, 222) + k.call(445, 240, 480, 240);
    else s += k.call(214, 230, 329, 230) + k.call(445, 230, 480, 230);
    if (self) {
      s += k.route([[545, 260], [545, 280], [625, 280], [625, 262]], C.purple);
      s += k.mono(585, 298, 'this.pay(...) x 2', 11.5, C.purple, 'middle', 'font-weight="700"');
    }
    const lines = step === 0 ? (proxy ? ['proxy: pay', 'paid: Ana'] : ['paid: Ana']) : other ? ['proxy: pay', 'paid: Ana', 'proxy: pay', 'paid: Bruno'] : ['proxy: payBoth', 'paid: Ana', 'paid: Bruno'];
    s += k.output('out', 35, 285, 235, 'TERMINAL', lines, { info: t('What is printed: one line for each call that goes through the proxy, and one for each fee.', 'Lo que se imprime: una línea por cada llamada que pasa por el proxy, y una por cada cuota.') });
    if (step === 0) k.toggle('front', 'In front of the bean', 'Delante del bean', [['proxy', 'a proxy', 'un proxy'], ['none', 'nothing', 'nada']], front);
    else k.toggle('who', 'Who calls pay', 'Quién llama a pay', [['self', 'the object itself', 'el mismo objeto'], ['bean', 'another bean', 'otro bean']], who);
    return s;
  },

  experiment: B('In the third scene, let another bean call `pay`. How many lines does the proxy write now, and which arrows cross the ring?', 'En la tercera escena, hacé que otro bean llame a `pay`. ¿Cuántas líneas escribe ahora el proxy, y qué flechas cruzan el anillo?'),

  lab: [
    {
      title: B('A proxy made by hand', 'Un proxy hecho a mano'),
      text: B('There is no container yet. `ProxyFactory` is the class of Spring that creates proxies: the experiment gives it a `ClubFeeService` and a `CallLogger`, which writes a line for each call. Then it calls `pay` on the real object, for Ana, and on the proxy, for Bruno.', 'Todavía no hay contenedor. `ProxyFactory` es la clase de Spring que crea proxies: el experimento le da un `ClubFeeService` y un `CallLogger`, que escribe una línea por llamada. Después llama a `pay` sobre el objeto real, para Ana, y sobre el proxy, para Bruno.'),
      open: ['ClubFeeService.java', 'CallLogger.java', 'ProxiesTest.java'],
      predict: B('How many lines that start with `proxy:` will there be, and before which payment?', '¿Cuántas líneas que empiezan con `proxy:` va a haber, y antes de qué pago?'),
      scene: 0,
      run: 'byHand',
      see: [T('Only one, before the payment of Bruno.', 'Una sola, antes del pago de Bruno.', 'paid: Ana', 'proxy: pay', 'paid: Bruno')],
      why: B('They are two objects. The call for Ana went straight to the real one; the one for Bruno reached the proxy, which wrote its line and passed the call on with `proceed()`.', 'Son dos objetos. La llamada de Ana fue directo al real; la de Bruno llegó al proxy, que escribió su línea y dejó seguir la llamada con `proceed()`.'),
      limit: B('Here you chose which of the two objects to call. In an application you do not choose: the container gives you one of them.', 'Acá elegiste a cuál de los dos objetos llamar. En una aplicación no elegís: el contenedor te da uno.'),
    },
    {
      title: B('The real class of the bean', 'La clase real del bean'),
      text: B('Now `ProxyingPostProcessor` does the same inside the container, for the beans that `ClubConfig` names. The experiment asks for `feeService` and looks at what it is. In your IDE, put a breakpoint on the first `println` and look at the type of the variable `fees`.', 'Ahora `ProxyingPostProcessor` hace lo mismo adentro del contenedor, con los beans que nombra `ClubConfig`. El experimento pide `feeService` y mira qué es. En tu IDE, poné un breakpoint en el primer `println` y mirá el tipo de la variable `fees`.'),
      open: ['ProxyingPostProcessor.java', 'ClubConfig.java', 'ProxiesTest.java'],
      predict: B('`feeService()` returns a `new ClubFeeService()`. Is the bean that you get a `ClubFeeService`?', '`feeService()` devuelve un `new ClubFeeService()`. ¿El bean que te dan es un `ClubFeeService`?'),
      scene: 1,
      run: 'jdkProxy',
      see: [
        T('It is not. It is a proxy that shares the interface with it.', 'No lo es. Es un proxy que comparte la interfaz con él.', 'Kind: JDK dynamic proxy', 'Is it a FeeService? true', 'Is it a ClubFeeService? false'),
        I('The class of `fees` is called `$Proxy` and a number: nobody wrote it.', 'La clase de `fees` se llama `$Proxy` y un número: no la escribió nadie.'),
      ],
      why: B('The post processor received the object already created and returned the proxy, and the container kept what it returned. As the class has an interface, the proxy implements that interface and nothing more of the class.', 'El post processor recibió el objeto ya creado y devolvió el proxy, y el contenedor guardó lo que devolvió. Como la clase tiene una interfaz, el proxy implementa esa interfaz y nada más de la clase.'),
      limit: B('That is why the experiment also checks that `getBean(ClubFeeService.class)` ends in `NoSuchBeanDefinitionException`. Whoever asks for the interface notices nothing.', 'Por eso el experimento comprueba también que `getBean(ClubFeeService.class)` termina en `NoSuchBeanDefinitionException`. Quien pide la interfaz no nota nada.'),
    },
    {
      title: B('A bean without an interface', 'Un bean sin interfaz'),
      text: B('`BookingDesk` implements nothing, and the same post processor also gives it a proxy. Put the breakpoint on the first `println` of this method and look at the type of `desk`.', '`BookingDesk` no implementa nada, y el mismo post processor también le pone un proxy. Poné el breakpoint en el primer `println` de este método y mirá el tipo de `desk`.'),
      open: ['BookingDesk.java', 'ProxiesTest.java'],
      predict: B('With no interface to share, how can the proxy pass for a `BookingDesk`?', 'Sin una interfaz para compartir, ¿cómo puede el proxy pasar por un `BookingDesk`?'),
      scene: 1,
      run: 'cglibProxy',
      see: [
        T('It is a subclass.', 'Es una subclase.', 'Kind: CGLIB proxy', 'Its class extends: BookingDesk'),
        I('The class of `desk` starts with `BookingDesk$$EnhancerBySpringCGLIB$$`.', 'La clase de `desk` empieza con `BookingDesk$$EnhancerBySpringCGLIB$$`.'),
      ],
      why: B('Spring generated a subclass while the program was running, with CGLIB, a library that it carries inside. An object of a subclass can go wherever a `BookingDesk` is asked for.', 'Spring generó una subclase con el programa en marcha, con CGLIB, una biblioteca que trae adentro. Un objeto de una subclase puede ir donde se pida un `BookingDesk`.'),
      limit: B('You already knew a class like this: the one that Spring generates for a `@Configuration` class. A name with `$$` tells you that the class was generated, not what it adds.', 'Ya conocías una clase así: la que Spring genera para una clase `@Configuration`. Un nombre con `$$` te dice que la clase es generada, no qué agrega.'),
    },
    {
      title: B('Ask for a subclass', 'Pedir una subclase'),
      text: B('`SubclassConfig`, in the test, creates the same `ClubFeeService`, but gives `true` to the post processor. That value reaches `setProxyTargetClass`.', '`SubclassConfig`, en el test, crea el mismo `ClubFeeService`, pero le da `true` al post processor. Ese valor llega a `setProxyTargetClass`.'),
      open: ['ProxyingPostProcessor.java', 'ProxiesTest.java'],
      predict: B('Which of the three lines of `jdkProxy` change?', '¿Cuáles de las tres líneas de `jdkProxy` cambian?'),
      scene: 1,
      run: 'forcedCglib',
      see: [T('The first and the last one. Now it is also a `ClubFeeService`.', 'La primera y la última. Ahora también es un `ClubFeeService`.', 'Kind: CGLIB proxy', 'Is it a FeeService? true', 'Is it a ClubFeeService? true')],
      why: B('With `proxyTargetClass` in `true` the proxy is made from the class, whether it has interfaces or not. It is still a `FeeService` because the class that it extends is one.', 'Con `proxyTargetClass` en `true` el proxy se hace a partir de la clase, tenga interfaces o no. Sigue siendo un `FeeService` porque la clase que extiende lo es.'),
      limit: B('It gives you back the class, and also the limits of a subclass: the next step shows one. Spring Boot asks for `true` by default, so in an application with Boot a bean with an interface usually gets a CGLIB proxy too.', 'Te devuelve la clase, y también te trae los límites de una subclase: el paso que sigue muestra uno. Spring Boot pide `true` por defecto, así que en una aplicación con Boot un bean con interfaz suele recibir también un CGLIB proxy.'),
    },
    {
      title: B('A `final` method', 'Un método `final`'),
      text: B('`court()` and `finalCourt()` have the same body: they return the field `court`. The experiment calls both on the CGLIB proxy.', '`court()` y `finalCourt()` tienen el mismo cuerpo: devuelven el campo `court`. El experimento llama a los dos sobre el CGLIB proxy.'),
      open: ['BookingDesk.java', 'ProxiesTest.java'],
      predict: B('The proxy will not see one of the two calls. Will that one return `court 1` anyway?', 'El proxy no va a ver una de las dos llamadas. ¿Esa va a devolver igual `court 1`?'),
      scene: 1,
      run: 'finalMethod',
      see: [T('The final one has no line of the proxy, and it returns `null`.', 'La final no tiene línea del proxy, y además devuelve `null`.', 'proxy: court', 'court() = court 1', 'finalCourt() = null')],
      why: B('The subclass overrides `court()`, and passes the call on to your object. It cannot override `finalCourt()`, so that method runs on the proxy itself. The proxy has its own field `court`, and it is empty: Spring creates it without running the constructor.', 'La subclase redefine `court()`, y le pasa la llamada a tu objeto. No puede redefinir `finalCourt()`, así que ese método corre sobre el propio proxy. El proxy tiene su propio campo `court`, y está vacío: Spring lo crea sin correr el constructor.'),
      limit: B('There was no error and no warning in the terminal. If the final method did not read any field, you would only notice that the line of the proxy is missing.', 'No hubo ningún error ni ningún aviso en la terminal. Si el método final no leyera ningún campo, solo notarías que falta la línea del proxy.'),
      change: {
        text: B('In `BookingDesk`, make the whole class final: `public final class BookingDesk`. Run it again.', 'En `BookingDesk`, hacé final la clase entera: `public final class BookingDesk`. Volvé a correr.'),
        result: B('It ends with `FAILED`, and none of the three lines appears: the context does not start. A final class cannot have a subclass, so creating the bean fails with `AopConfigException`. This time you do find out.', 'Termina con `FAILED`, y no aparece ninguna de las tres líneas: el contexto no arranca. Una clase final no puede tener una subclase, así que crear el bean falla con `AopConfigException`. Esta vez sí te enterás.'),
        covered: 'finalClass',
      },
    },
    {
      title: B('A call to `this`', 'Una llamada a `this`'),
      text: B('`payBoth` collects two fees by calling `this.pay` twice. The experiment calls it once, on the bean. In your IDE, put a breakpoint inside `pay`, in `ClubFeeService`, and look at the stack of calls when it stops.', '`payBoth` cobra dos cuotas llamando dos veces a `this.pay`. El experimento la llama una vez, sobre el bean. En tu IDE, poné un breakpoint adentro de `pay`, en `ClubFeeService`, y mirá la pila de llamadas cuando se detenga.'),
      open: ['ClubFeeService.java', 'ProxiesTest.java'],
      predict: B('There are three calls: one to `payBoth` and two to `pay`. How many lines does the proxy write?', 'Hay tres llamadas: una a `payBoth` y dos a `pay`. ¿Cuántas líneas escribe el proxy?'),
      scene: 2,
      run: 'selfCall',
      see: [
        T('One. The two payments are there, and the proxy does not mention them.', 'Una. Los dos pagos están, y el proxy no los nombra.', 'proxy: payBoth', 'paid: Ana', 'paid: Bruno'),
        I('In the stack, right below `pay` is `payBoth`, with nothing of the proxy between them. The proxy is further down, before `payBoth`.', 'En la pila, justo debajo de `pay` está `payBoth`, sin nada del proxy entre los dos. El proxy está más abajo, antes de `payBoth`.'),
      ],
      why: B('When `payBoth` runs, the call has already gone through the proxy and is in your object. There `this` is your object, so `this.pay` goes straight to it. Writing `pay(first)`, without `this`, is the same.', 'Cuando corre `payBoth`, la llamada ya pasó por el proxy y está en tu objeto. Ahí `this` es tu objeto, así que `this.pay` va directo a él. Escribir `pay(first)`, sin `this`, es lo mismo.'),
      limit: B('Here a line in the terminal is missing, and nothing more. Everything that is added with a proxy is lost in the same way, even when it matters more than a line.', 'Acá falta una línea en la terminal, y nada más. Todo lo que se agrega con un proxy se pierde de la misma forma, aunque importe más que una línea.'),
    },
    {
      title: B('The same, from another bean', 'Lo mismo, desde otro bean'),
      text: B('`FeeCollector` also collects two fees, but it is another bean: it received `feeService` in its constructor, and calls `pay` on it.', '`FeeCollector` también cobra dos cuotas, pero es otro bean: recibió `feeService` en su constructor, y llama a `pay` sobre él.'),
      open: ['FeeCollector.java', 'ClubConfig.java'],
      predict: B('What did the container give to `FeeCollector`: your object or the proxy? What will be printed, then?', '¿Qué le dio el contenedor a `FeeCollector`: tu objeto o el proxy? ¿Qué se va a imprimir, entonces?'),
      scene: 2,
      run: 'anotherBean',
      see: [T('Each payment has its line of the proxy.', 'Cada pago tiene su línea del proxy.', 'proxy: pay', 'paid: Ana', 'proxy: pay', 'paid: Bruno')],
      why: B('The container injects the bean that it keeps, and what it keeps is the proxy. The two calls go from one object to another, so both go through it.', 'El contenedor inyecta el bean que guarda, y lo que guarda es el proxy. Las dos llamadas van de un objeto a otro, así que las dos pasan por él.'),
      limit: B('`collect` has no line of its own: `feeCollector` is not in the list of `ClubConfig`, so it has no proxy. Not every bean has one.', '`collect` no tiene su propia línea: `feeCollector` no está en la lista de `ClubConfig`, así que no tiene proxy. No todos los beans tienen uno.'),
    },
  ],

  takeaway: B(
    'A proxy is another object in front of your bean, and it only sees the calls that reach it. By default, Spring Framework makes a JDK dynamic proxy if there is an interface; if not, a CGLIB proxy, a subclass that cannot override what is `final`. A call to `this` never goes through it.',
    'Un proxy es otro objeto delante de tu bean, y solo ve las llamadas que le llegan. Por defecto, Spring Framework hace un JDK dynamic proxy si hay una interfaz; si no, un CGLIB proxy, una subclase que no puede redefinir lo que es `final`. Una llamada a `this` nunca pasa por él.',
  ),

  source: ['Spring Framework 5.3 · Proxying mechanisms', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#aop-proxying'],

  changed: {
    since: '6.0',
    text: B('Since Spring Framework 6.0, the class of a CGLIB proxy has another name in the debugger: it carries `$$SpringCGLIB$$` instead of `$$EnhancerBySpringCGLIB$$`.', 'Desde Spring Framework 6.0, la clase de un CGLIB proxy tiene otro nombre en el debugger: lleva `$$SpringCGLIB$$` en lugar de `$$EnhancerBySpringCGLIB$$`.'),
    source: ['Spring Framework · SpringNamingPolicy', 'https://docs.spring.io/spring-framework/docs/current/javadoc-api/org/springframework/cglib/core/SpringNamingPolicy.html'],
  },

  terms: [
    {
      id: 'proxy',
      short: B('An object that stands in front of another one, receives the calls in its place, adds something and passes them on.', 'Un objeto que está delante de otro, recibe las llamadas en su lugar, agrega algo y las deja seguir.'),
      more: B('When a bean has a proxy, the container keeps the proxy and gives it to whoever asks for the bean. Your object is behind, and does not know it.', 'Cuando un bean tiene un proxy, el contenedor guarda el proxy y se lo da a quien pide el bean. Tu objeto está detrás, y no lo sabe.'),
      match: { en: ['proxy', 'proxies'], es: ['proxy', 'proxies'] },
      see: ['jdk-proxy', 'cglib-proxy', 'self-invocation'],
      scene: 0,
    },
    {
      id: 'jdk-proxy',
      short: B('A proxy that implements the same interfaces as your object. It is what Spring Framework creates by default when the class has at least one.', 'Un proxy que implementa las mismas interfaces que tu objeto. Es lo que crea Spring Framework por defecto cuando la clase tiene al menos una.'),
      more: B('Java itself makes it, with no other library. It is not an object of your class, so it has to be asked for by its interface.', 'Lo hace el propio Java, sin otra biblioteca. No es un objeto de tu clase, así que hay que pedirlo por su interfaz.'),
      match: { en: ['JDK dynamic proxy', 'JDK dynamic proxies'], es: ['JDK dynamic proxy', 'JDK dynamic proxies'] },
      see: ['proxy', 'cglib-proxy'],
      scene: 1,
    },
    {
      id: 'cglib-proxy',
      short: B('A proxy that is a subclass of your class, generated while the program runs. Spring creates it when there is no interface, or when `proxyTargetClass` is `true`.', 'Un proxy que es una subclase de tu clase, generada con el programa en marcha. Spring lo crea cuando no hay interfaz, o cuando `proxyTargetClass` es `true`.'),
      more: B('As it works by overriding methods, it cannot be in front of a `final` method, and a `final` class cannot have one.', 'Como funciona redefiniendo métodos, no puede estar delante de un método `final`, y una clase `final` no puede tener uno.'),
      match: { en: ['CGLIB proxy', 'CGLIB proxies'], es: ['CGLIB proxy', 'CGLIB proxies'] },
      see: ['proxy', 'jdk-proxy'],
      scene: 1,
    },
    {
      id: 'self-invocation',
      term: B('Self-invocation', 'Llamada dentro de la misma clase'),
      short: B('A method that calls another one of the same object, with `this` or with nothing in front. It does not go through the proxy.', 'Un método que llama a otro del mismo objeto, con `this` o sin nada adelante. No pasa por el proxy.'),
      more: B('The documentation calls it self-invocation, and recommends arranging the code so that it does not happen: for example, moving one of the two methods to another bean.', 'La documentación la llama self-invocation, y recomienda ordenar el código para que no ocurra: por ejemplo, pasar uno de los dos métodos a otro bean.'),
      match: { en: ['self-invocation'], es: ['llamada dentro de la misma clase', 'self-invocation'] },
      see: ['proxy'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('A bean of yours has a proxy. When you ask the container for it, what does it give you?', 'Un bean tuyo tiene un proxy. Cuando se lo pedís al contenedor, ¿qué te da?'),
      [
        B('Your object, with the code of the proxy added to its methods', 'Tu objeto, con el código del proxy agregado a sus métodos'),
        B('Your object, and it calls the proxy before each method', 'Tu objeto, que llama al proxy antes de cada método'),
        B('Another object, which passes the calls on to yours', 'Otro objeto, que le pasa las llamadas al tuyo'),
      ],
      2,
      B('The proxy is a separate object. The container keeps it in the place of the bean, and it receives the calls, adds its part and lets them go on to your object.', 'El proxy es un objeto aparte. El contenedor lo guarda en el lugar del bean, y él recibe las llamadas, agrega lo suyo y las deja seguir hasta tu objeto.'),
      [
        B('Nobody touched your class. In `byHand` the real object was still there, and calling it wrote no line of the proxy.', 'Nadie tocó tu clase. En `byHand` el objeto real seguía ahí, y llamarlo no escribió ninguna línea del proxy.'),
        B('It is the other way around: your object does not know that there is a proxy, and has nothing with which to call it.', 'Es al revés: tu objeto no sabe que hay un proxy, y no tiene con qué llamarlo.'),
        null,
      ],
      tip(
        2,
        at('On the board of the club is the number of the coach. You dial it.', 'En la cartelera del club está el número del entrenador. Lo marcás.', { you: P.B(30, 70, 120, 60, ['You', 'Vos']), a1: P.A(156, 100, 250, 100), phone: P.B(256, 70, 130, 60, ['the number', 'el número'], 'hot'), coach: P.B(490, 70, 120, 60, ['Coach', 'Entrenador']) }),
        at('Somebody answers, writes in a notebook that you called, and puts you through.', 'Alguien atiende, anota en un cuaderno que llamaste, y te comunica.', { note: P.R(276, 146, ['1 call', '1 llamada'], 'gold', 90), a2: P.A(392, 100, 484, 100), ...P.Q(['Who answered that number?', '¿Quién atendió ese número?'], 'hot', 205) }),
        at('The office of the club, not the coach. The office is the proxy: it has the number that you know. The coach works the same as always.', 'La secretaría del club, no el entrenador. La secretaría es el proxy: tiene el número que vos conocés. El entrenador trabaja igual que siempre.', { phone: P.B(256, 70, 130, 60, 'proxy', 'ok'), coach: P.B(490, 70, 120, 60, ['your object', 'tu objeto']), ...P.Q(['one answers, another one works', 'uno atiende, otro trabaja'], 'ok', 205) }),
      ),
    ),
    Q(
      B('`BookingDesk` implements no interface. Which proxy does Spring create for it, and what is its limit?', '`BookingDesk` no implementa ninguna interfaz. ¿Qué proxy le crea Spring, y cuál es su límite?'),
      [
        B('A JDK dynamic proxy, which cannot be converted to `BookingDesk`', 'Un JDK dynamic proxy, que no se puede convertir a `BookingDesk`'),
        B('A CGLIB proxy, which does not see the calls to `final` methods', 'Un CGLIB proxy, que no ve las llamadas a los métodos `final`'),
        B('None, because without an interface there is nothing to implement', 'Ninguno, porque sin una interfaz no hay nada que implementar'),
      ],
      1,
      B('Without an interface, the proxy is a subclass generated with CGLIB. It gets in front of a method by overriding it, and Java does not allow that with a `final` one.', 'Sin interfaz, el proxy es una subclase generada con CGLIB. Se pone delante de un método redefiniéndolo, y Java no lo permite con uno `final`.'),
      [
        B('That proxy is made from the interfaces, and `BookingDesk` has none. That limit belongs to the proxy of `ClubFeeService`.', 'Ese proxy se hace a partir de las interfaces, y `BookingDesk` no tiene. Ese límite es el del proxy de `ClubFeeService`.'),
        null,
        B('In `cglibProxy` the bean had a proxy: a class can also be extended, not only an interface implemented.', 'En `cglibProxy` el bean tenía un proxy: además de implementar una interfaz, se puede extender una clase.'),
      ],
      tip(
        2,
        at('A grandmother has a notebook of recipes. Her grandson starts his own: whatever he does not rewrite stays as in hers.', 'Una abuela tiene un cuaderno de recetas. El nieto empieza el suyo: lo que no reescribe queda como en el de ella.', { gn: P.X(165, 32, ['hers', 'el de ella'], 'dim'), g: P.L(60, 44, 210, 100), g1: P.R(80, 54, ['cake', 'torta'], '', 170), g2: P.R(80, 82, ['soup', 'sopa'], '', 170), g3: P.R(80, 110, ['stew', 'guiso'], '', 170), nn: P.X(475, 32, ['his', 'el de él'], 'dim'), n: P.L(370, 44, 210, 100), n1: P.R(390, 54, ['cake', 'torta'], 'dim', 170), n2: P.R(390, 82, ['soup', 'sopa'], 'dim', 170), n3: P.R(390, 110, ['stew', 'guiso'], 'dim', 170) }),
        at('He wants to add a note to each recipe. On the stew she wrote: this one is not to be touched.', 'Quiere agregarle una nota a cada receta. En el guiso ella escribió: esta no se toca.', { g3: P.R(80, 110, ['stew: do not touch', 'guiso: no se toca'], 'bad', 170), n1: P.R(390, 54, ['cake + note', 'torta + nota'], 'ok', 170), ...P.Q(['How many recipes will have a note?', '¿Cuántas recetas van a tener nota?'], 'hot', 195) }),
        at('Two. The stew stays as it was. His notebook is the subclass, the note is what the proxy adds, and what is not to be touched is the final method.', 'Dos. El guiso queda como estaba. El cuaderno de él es la subclase, la nota es lo que agrega el proxy, y lo que no se toca es el método final.', { n2: P.R(390, 82, ['soup + note', 'sopa + nota'], 'ok', 170), n3: P.R(390, 110, ['stew', 'guiso'], 'bad', 170), ...P.Q(['final: no note', 'final: sin nota'], 'ok', 195) }),
      ),
    ),
    Q(
      B('A proxy writes a line for each call that goes through it. `payYear` calls `this.pay` twelve times, and a test calls `payYear` once on the bean. How many lines does the proxy write?', 'Un proxy escribe una línea por cada llamada que pasa por él. `payYear` llama doce veces a `this.pay`, y un test llama una vez a `payYear` sobre el bean. ¿Cuántas líneas escribe el proxy?'),
      [
        B('Thirteen: one for `payYear` and one for each `pay`', 'Trece: una por `payYear` y una por cada `pay`'),
        B('Twelve: one for each `pay`, which is what gets paid', 'Doce: una por cada `pay`, que es lo que se paga'),
        B('One: only `payYear` came from outside the object', 'Una: solo `payYear` vino de afuera del objeto'),
      ],
      2,
      B('The call to `payYear` goes through the proxy. From then on your object is running, and `this` is your object: the twelve calls to `pay` do not leave it.', 'La llamada a `payYear` pasa por el proxy. De ahí en más corre tu objeto, y `this` es tu objeto: las doce llamadas a `pay` no salen de él.'),
      [
        B('That would be so if each `pay` were called by another bean, which has the proxy. Look at who calls it here.', 'Eso sería así si a cada `pay` lo llamara otro bean, que tiene el proxy. Mirá quién lo llama acá.'),
        B('The twelve payments are made, but the proxy does not count payments: it counts the calls that reach it.', 'Los doce pagos se hacen, pero el proxy no cuenta pagos: cuenta las llamadas que le llegan.'),
        null,
      ],
      tip(
        2,
        at('At the gate of the club there is a guard who counts everybody who comes in. Ana comes in.', 'En el portón del club hay un guardia que cuenta a cada persona que entra. Entra Ana.', { club: P.L(210, 40, 390, 110), gate: P.B(170, 65, 80, 60, ['Guard', 'Guardia'], 'hot', ['counts: 1', 'cuenta: 1']), ana: P.R(290, 82, 'Ana', 'gold', 50) }),
        at('Inside, Ana goes to the pool, to the bar and to the court.', 'Adentro, Ana va a la pileta, al bar y a la cancha.', { p1: P.R(370, 48, ['pool', 'pileta'], '', 70), p2: P.R(450, 82, 'bar', '', 70), p3: P.R(520, 116, ['court', 'cancha'], '', 70), ana: P.R(440, 116, 'Ana', 'gold', 50), ...P.Q(['How much does the guard count now?', '¿Cuánto cuenta ahora el guardia?'], 'hot', 195) }),
        at('Still one: nobody came in again. The guard is the proxy, and the walks inside are the calls to this.', 'Sigue en uno: nadie volvió a entrar. El guardia es el proxy, y los paseos de adentro son las llamadas a this.', { gate: P.B(170, 65, 80, 60, 'proxy', 'ok', ['counts: 1', 'cuenta: 1']), ...P.Q(['only what comes through the gate', 'solo lo que pasa por el portón'], 'ok', 195) }),
      ),
    ),
  ],
}));

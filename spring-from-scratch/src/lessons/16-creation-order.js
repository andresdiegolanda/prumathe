/* 16 The order in which beans are created: a singleton is created at startup, after what it asks for.
   @DependsOn declares a need that the code does not show, @Lazy waits until somebody asks, and two
   beans that need each other in the constructor cannot be created. */
SPRING_LESSON('creation-order', ({ B, M, F, Q, T, I, tip, at, P }) => {
  // The number of a bean in the order of creation, on its corner: two drawings of a beat.
  const badge = (x, y, n) => [['dot', x, y, 11, 'green'], ['text', x, y + 4.5, n, 12.5, 'white']];

  return {
    intro: B('Nobody tells the container where to start, and still each bean finds what it needs. Unless nobody said that it needed it.', 'Nadie le dice al contenedor por dónde empezar, y aun así cada bean encuentra lo que necesita. Salvo que nadie haya dicho que lo necesitaba.'),

    scenes: [
      F(
        B('First, what it asks for', 'Primero, lo que pide'),
        [
          M('At startup, the container goes through the recipes of the configuration class to create the singletons. It starts with `bookingService`, which asks for a `CourtList`, and there is none yet.', 'Al arrancar, el contenedor recorre las recetas de la clase de configuración para crear los singletons. Empieza por `bookingService`, que pide un `CourtList`, y todavía no hay ninguno.', { mark: ['config:2', 'config:3'], at: 'config' }),
          M('So it creates `courtList` first, although its recipe is written last. The number says in which order each bean was created.', 'Entonces crea primero `courtList`, aunque su receta esté escrita última. El número dice en qué orden se creó cada bean.', { go: ['courtList', 'config:8', 'slot-list', 'green'], add: [['bean', 'list', 466, 136, 170, 'courtList', 'CourtList'], ...badge(470, 140, '1')], mark: ['config:8'], at: 'list' }),
          M('Now it can create `bookingService` and give it the list. When it is created, it counts the courts, and it sees 0.', 'Ahora puede crear `bookingService` y darle la lista. Al crearse, cuenta las canchas, y ve 0.', { go: ['courtList', 'list', 'slot-booking', 'green'], add: [['bean', 'booking', 385, 262, 142, 'bookingService', 'BookingService'], ['inject', 510, 192, 456, 259], ...badge(389, 266, '2'), ['text', 456, 338, B('it sees 0 courts', 've 0 canchas'), 12, 'red']], at: 'booking' }),
          M('`courtLoader` comes third, and puts two courts in the list. It is late: nothing failed, and `bookingService` already counted.', '`courtLoader` llega tercero, y pone dos canchas en la lista. Llega tarde: no falló nada, y `bookingService` ya contó.', { go: ['courtList', 'list', 'slot-loader', 'green'], add: [['bean', 'loader', 575, 262, 142, 'courtLoader', 'CourtLoader'], ['inject', 592, 192, 646, 259], ...badge(579, 266, '3'), ['text', 646, 338, B('it adds 2 courts', 'agrega 2 canchas'), 12, 'green']], at: 'loader' }),
        ],
        B('What a bean asks for is created before it. Between `bookingService` and `courtLoader` nobody asked for the other one: their order came from how the configuration class is written, and moving a method changes it.', 'Lo que un bean pide se crea antes que él. Entre `bookingService` y `courtLoader` ninguno pidió al otro: su orden salió de cómo está escrita la clase de configuración, y mover un método lo cambia.'),
      ),
      F(
        B('Say who goes first, and who can wait', 'Decir quién va primero, y quién puede esperar'),
        [
          M('Now `bookingService` has `@DependsOn` with the name of another bean. It says that `courtLoader` has to be created first, and nothing more: it does not receive it.', 'Ahora `bookingService` tiene `@DependsOn` con el nombre de otro bean. Dice que `courtLoader` se tiene que crear antes, y nada más: no lo recibe.', { mark: ['config:1'], add: [['arrow', 571, 276, 532, 276, 'orange', true], ['text', 551, 250, '@DependsOn', 12, 'orange']], at: 'config' }),
          M('The container starts again with `bookingService`, reads the annotation and goes for `courtLoader`, which asks for the list. The list is still number 1.', 'El contenedor empieza otra vez por `bookingService`, lee la anotación y va a buscar a `courtLoader`, que pide la lista. La lista sigue siendo la número 1.', { go: ['courtList', 'config:6', 'slot-list', 'green'], add: [['bean', 'list', 466, 136, 170, 'courtList', 'CourtList'], ...badge(470, 140, '1')], at: 'list' }),
          M('Then comes `courtLoader`, now number 2, which fills the list. Only after that comes `bookingService`, and it sees 2 courts.', 'Después viene `courtLoader`, ahora el número 2, que llena la lista. Recién entonces viene `bookingService`, y ve 2 canchas.', { go: ['courtLoader', 'slot-loader', 'slot-booking', 'orange'], add: [['bean', 'loader', 575, 262, 142, 'courtLoader', 'CourtLoader'], ['inject', 592, 192, 646, 259], ...badge(579, 266, '2'), ['bean', 'booking', 385, 262, 142, 'bookingService', 'BookingService'], ['inject', 510, 192, 456, 259], ...badge(389, 266, '3'), ['text', 456, 338, B('it sees 2 courts', 've 2 canchas'), 12, 'green'], ['text', 646, 338, B('it adds 2 courts', 'agrega 2 canchas'), 12, 'green']], at: 'booking' }),
          M('The context is ready, and `yearReport` has no number. With `@Lazy`, the container leaves it for when somebody asks for it.', 'El contexto está listo, y `yearReport` no tiene número. Con `@Lazy`, el contenedor lo deja para cuando alguien lo pida.', { mark: ['config:7', 'slot-report'], at: 'config' }),
        ],
        B('`@Lazy` delays, but does not forbid: if a bean that is not lazy asks for the report in its constructor, the container creates the report at startup, before that bean.', '`@Lazy` demora, pero no prohíbe: si un bean que no es lazy pide el informe en su constructor, el contenedor crea el informe al arrancar, antes que ese bean.'),
      ),
      F(
        B('Two that need each other', 'Dos que se necesitan'),
        [
          M('Another configuration. The container starts with `memberService`, whose constructor asks for a `FeeService`. There is none, so it leaves this one half done and goes for the other.', 'Otra configuración. El contenedor empieza por `memberService`, que en su constructor pide un `FeeService`. No hay, así que lo deja por la mitad y va a buscar el otro.', { go: ['FeeService', 'slot-member', 'slot-fee', 'orange'], add: [['arrow', 531, 198, 570, 198, 'orange', true], ['text', 551, 170, B('asks for', 'pide'), 12, 'orange']], mark: ['config:3'], at: 'slot-member' }),
          M('The constructor of `feeService` asks for a `MemberService`. The only one there could be is half done, waiting for this one.', 'El constructor de `feeService` pide un `MemberService`. El único que podría haber está por la mitad, esperando a este.', { go: ['MemberService', 'slot-fee', 'slot-member', 'orange'], add: [['arrow', 571, 222, 532, 222, 'orange', true], ['text', 551, 260, B('asks for', 'pide'), 12, 'orange']], mark: ['config:6'], at: 'slot-fee' }),
          M('Neither can go first. The container notices, throws `BeanCurrentlyInCreationException`, and the context does not start.', 'Ninguno puede ir primero. El contenedor se da cuenta, lanza `BeanCurrentlyInCreationException`, y el contexto no arranca.', { add: [['cross', 516, 182, 9], ['cross', 706, 182, 9]], mark: ['out:1', 'out:2'], at: 'out' }),
        ],
        B('It happens because both ask in the constructor. With `@Lazy` on one of the parameters, or with setters, the context starts, but the two classes still need each other.', 'Pasa porque los dos piden en el constructor. Con `@Lazy` en uno de los parámetros, o con setters, el contexto arranca, pero las dos clases se siguen necesitando.'),
      ),
    ],

    model(k) {
      const { step, t, C } = k;
      const title = t('THE ORDER OF CREATION', 'EL ORDEN DE CREACIÓN');
      const number = (x, y, n) => `<circle cx="${x}" cy="${y}" r="11" fill="${C.green}"/>${k.txt(x, y + 4.5, n, 12.5, C.white, 'middle')}`;
      const later = t('Still to be created.', 'Todavía sin crear.');

      if (step === 2) {
        const how = k.value('how', 'constructor'), lazy = how === 'lazy';
        let s = k.heading(title, lazy ? t('One of them receives a proxy, and both exist.', 'Uno recibe un proxy, y los dos existen.') : t('Neither of the two can go first.', 'Ninguno de los dos puede ir primero.')) + k.moment('start');
        s += k.code('config', 35, 96, 315, 'CycleConfig.java', ['@Bean', 'MemberService memberService(', lazy ? '    @Lazy FeeService fees)' : '    FeeService fees)', '@Bean', 'FeeService feeService(', '    MemberService members)'], {
          mark: lazy ? [3] : [],
          info: t('The configuration class, shortened: each method passes its parameter to the constructor.', 'La clase de configuración, abreviada: cada método le pasa su parámetro al constructor.'),
          lines: { 3: lazy ? t('With @Lazy here, the container passes a proxy and does not look for the bean yet.', 'Con @Lazy acá, el contenedor pasa un proxy y todavía no busca el bean.') : t('What memberService needs in order to exist.', 'Lo que memberService necesita para existir.'), 6: t('What feeService needs in order to exist.', 'Lo que feeService necesita para existir.') },
        });
        s += k.container('container', 365, 108, 360, 186, 'ApplicationContext', lazy ? {} : { state: 'off', info: t('This context does not get to start.', 'Este contexto no llega a arrancar.') });
        if (lazy) {
          s += k.box(490, 128, 122, 34, 'proxy', '', C.blue, 'proxy', t('It passes for a FeeService. On the first call it looks for the real bean.', 'Se hace pasar por un FeeService. En la primera llamada busca el bean real.'));
          s += k.bean('member', 385, 206, 142, 'memberService', 'MemberService', { info: t('It was created first, with the proxy inside.', 'Se creó primero, con el proxy adentro.') }) + number(389, 210, '1');
          s += k.bean('fee', 575, 206, 142, 'feeService', 'FeeService', { info: t('It was created second, and received the real memberService.', 'Se creó segundo, y recibió el memberService real.') }) + number(579, 210, '2');
          s += k.inject(510, 164, 470, 203) + k.inject(529, 236, 572, 236) + k.line(594, 164, 634, 202, C.blue, true);
          s += k.txt(628, 176, t('on a call', 'al llamar'), 11.5, C.blue, 'start', 'font-weight="600"');
        } else {
          s += k.bean('slot-member', 385, 180, 142, 'memberService', 'MemberService', { state: 'ghost', info: t('It cannot be created without a FeeService.', 'No se puede crear sin un FeeService.') });
          s += k.bean('slot-fee', 575, 180, 142, 'feeService', 'FeeService', { state: 'ghost', info: t('It cannot be created without a MemberService.', 'No se puede crear sin un MemberService.') });
        }
        s += k.output('out', 365, 318, 360, 'TERMINAL', lazy ? ['memberService created', 'feeService created', 'Did it receive a proxy? true', 'Ana: up to date'] : ['The context did not start', 'Cause: BeanCurrentlyInCreationException'], { info: t('What the experiment prints.', 'Lo que imprime el experimento.') });
        k.toggle('how', 'FeeService fees', 'FeeService fees', [['constructor', 'as it is', 'así como está'], ['lazy', 'with @Lazy', 'con @Lazy']], how);
        return s;
      }

      // The three beans of the courts, in the same places in the first two scenes.
      const second = step === 1;
      const first = second ? 'booking' : k.value('first', 'booking');
      const depends = second && k.value('depends', 'yes') === 'yes';
      const lazy = second && k.value('lazy', 'yes') === 'yes';
      const touched = second ? k.state.depends !== undefined || k.state.lazy !== undefined : k.state.first !== undefined;
      const loaderFirst = depends || first === 'loader';
      const claim = second
        ? touched && !depends ? t('Without the annotation, the loader is late again.', 'Sin la anotación, courtLoader llega tarde otra vez.') : t('One goes first, and another one can wait.', 'Uno va primero, y otro puede esperar.')
        : t('What a bean asks for goes before it.', 'Lo que un bean pide va antes que él.');
      let s = k.heading(title, claim) + k.moment('start');

      const booking = ['@Bean', 'BookingService bookingService(', '    CourtList courts)'], loader = ['@Bean', 'CourtLoader courtLoader(', '    CourtList courts)'];
      if (second) {
        s += k.code('config', 35, 96, 315, t('The configuration class', 'La clase de configuración'), [depends ? '@Bean @DependsOn("courtLoader")' : '@Bean', 'BookingService bookingService(...)', '@Bean', 'CourtLoader courtLoader(...)', '@Bean', 'CourtList courtList()', lazy ? '@Bean @Lazy' : '@Bean', 'YearReport yearReport()'], {
          info: t('The configuration class, shortened, with one more bean. The lab has it in parts.', 'La clase de configuración, abreviada, con un bean más. El laboratorio la tiene en partes.'),
          lines: {
            1: depends ? t('The name of the bean that has to be created first.', 'El nombre del bean que se tiene que crear antes.') : t('Nothing says that the loader goes first.', 'Nada dice que courtLoader va primero.'),
            7: lazy ? t('This bean waits until somebody asks for it.', 'Este bean espera a que alguien lo pida.') : t('Without @Lazy, it is created at startup.', 'Sin @Lazy, se crea al arrancar.'),
          },
        });
      } else {
        s += k.code('config', 35, 96, 315, 'ClubConfig.java', [...(first === 'loader' ? [...loader, ...booking] : [...booking, ...loader]), '@Bean', 'CourtList courtList()'], {
          info: t('The configuration class, shortened: three methods, one for each bean.', 'La clase de configuración, abreviada: tres métodos, uno por bean.'),
          lines: { 8: t('It asks for nothing, and it is written last.', 'No pide nada, y está escrito último.') },
        });
      }
      s += k.container('container', 365, 108, 360, second ? 326 : 250);

      if (touched) {
        s += k.bean('list', 466, 136, 170, 'courtList', 'CourtList', { info: t('The first one: the other two ask for it.', 'El primero: los otros dos lo piden.') }) + number(470, 140, '1');
        s += k.bean('booking', 385, 262, 142, 'bookingService', 'BookingService', { info: t('It counts the courts when it is created.', 'Cuenta las canchas al crearse.') }) + number(389, 266, loaderFirst ? '3' : '2');
        s += k.bean('loader', 575, 262, 142, 'courtLoader', 'CourtLoader', { info: t('It fills the list when it is created.', 'Llena la lista al crearse.') }) + number(579, 266, loaderFirst ? '2' : '3');
        s += k.inject(510, 192, 456, 259) + k.inject(592, 192, 646, 259);
        s += k.txt(456, 338, loaderFirst ? t('it sees 2 courts', 've 2 canchas') : t('it sees 0 courts', 've 0 canchas'), 12, loaderFirst ? C.green : C.red, 'middle');
        s += k.txt(646, 338, t('it adds 2 courts', 'agrega 2 canchas'), 12, C.green, 'middle');
        if (depends) s += k.line(571, 276, 532, 276, C.orange, true) + k.txt(551, 250, '@DependsOn', 12, C.orange, 'middle');
      } else {
        s += k.bean('slot-list', 466, 136, 170, 'courtList', '', { state: 'ghost', info: later });
        s += k.bean('slot-booking', 385, 262, 142, 'bookingService', '', { state: 'ghost', info: later });
        s += k.bean('slot-loader', 575, 262, 142, 'courtLoader', '', { state: 'ghost', info: later });
      }
      if (second) {
        s += lazy
          ? k.bean('slot-report', 466, 370, 170, 'yearReport', t('when asked for', 'cuando lo pidan'), { state: 'ghost', info: t('It is not created with the context. The first getBean creates it.', 'No se crea con el contexto. Lo crea el primer getBean.') })
          : k.bean('report', 466, 370, 170, 'yearReport', 'YearReport', { info: t('It is created at startup, though nobody asks for it.', 'Se crea al arrancar, aunque nadie lo pida.') }) + number(470, 374, '4');
        k.toggle('depends', '@DependsOn', '@DependsOn', [['yes', 'with it', 'con ella'], ['no', 'without it', 'sin ella']], depends ? 'yes' : 'no');
        k.toggle('lazy', '@Lazy', '@Lazy', [['yes', 'with it', 'con ella'], ['no', 'without it', 'sin ella']], lazy ? 'yes' : 'no');
      } else {
        k.toggle('first', 'Written first', 'Escrito primero', [['booking', 'bookingService', 'bookingService'], ['loader', 'courtLoader', 'courtLoader']], first);
      }
      return s;
    },

    experiment: B('In the second scene, take away `@DependsOn` and then `@Lazy`. Which numbers change, and which bean has the same number in every case?', 'En la segunda escena, sacá `@DependsOn` y después `@Lazy`. ¿Qué números cambian, y qué bean tiene el mismo número en todos los casos?'),

    lab: [
      {
        title: B('Three beans that say when they are created', 'Tres beans que avisan cuando se crean'),
        text: B('Open `ClubConfig`: `courtList` is written last. Each constructor prints a line, and the experiment only starts the context and prints that it is ready.', 'Abrí `ClubConfig`: `courtList` está escrito último. Cada constructor imprime una línea, y el experimento solo arranca el contexto e imprime que está listo.'),
        open: ['ClubConfig.java', 'BookingService.java', 'CourtLoader.java'],
        predict: B('In which order will the three lines come out, and how many courts will `bookingService` see?', '¿En qué orden van a salir las tres líneas, y cuántas canchas va a ver `bookingService`?'),
        scene: 0,
        run: 'startupOrder',
        see: [T('`courtList` is the first one. `bookingService` counts before the loader adds, and all of it happens before the context is ready.', '`courtList` es el primero. `bookingService` cuenta antes de que `courtLoader` agregue, y todo pasa antes de que el contexto esté listo.', 'courtList created: empty', 'bookingService created: it sees 0 courts', 'courtLoader created: it adds 2 courts', 'The context is ready')],
        why: B('The container started with `bookingService`, found that it asks for a `CourtList`, and created that one first. Nobody told it that `bookingService` also needs `courtLoader` to have finished.', 'El contenedor empezó por `bookingService`, vio que pide un `CourtList`, y creó ese primero. Nadie le dijo que `bookingService` también necesita que `courtLoader` haya terminado.'),
        limit: B('The order says that `courtList` goes before the other two, because they ask for it. That one of those two goes before the other is only a consequence of how this class is written.', 'Que `courtList` vaya antes que los otros dos es porque lo piden. Que uno de esos dos vaya antes que el otro es solo consecuencia de cómo está escrita esta clase.'),
      },
      {
        title: B('Declare what the code does not show', 'Declarar lo que el código no muestra'),
        text: B('`OrderedConfig`, in the test class, has the same three methods in the same order. The only difference is `@DependsOn("courtLoader")` on `bookingService`.', '`OrderedConfig`, en la clase de test, tiene los mismos tres métodos en el mismo orden. La única diferencia es `@DependsOn("courtLoader")` en `bookingService`.'),
        open: ['CreationOrderTest.java'],
        predict: B('Which bean will be created first: `courtLoader`, which the annotation names, or `courtList`?', '¿Qué bean se va a crear primero: `courtLoader`, que es el que nombra la anotación, o `courtList`?'),
        scene: 1,
        run: 'withDependsOn',
        see: [T('`courtList` again, then the loader, and only then `bookingService`, which sees 2 courts.', '`courtList` otra vez, después `courtLoader`, y recién entonces `bookingService`, que ve 2 canchas.', 'courtList created: empty', 'courtLoader created: it adds 2 courts', 'bookingService created: it sees 2 courts', 'The context is ready')],
        why: B('Before creating `bookingService`, the container has to create `courtLoader`; and before that one, what it asks for, which is the list.', 'Antes de crear `bookingService`, el contenedor tiene que crear `courtLoader`; y antes que ese, lo que pide, que es la lista.'),
        limit: B('`@DependsOn` only gives an order. `bookingService` does not receive the loader. If it needed to call it, it would ask for it in its constructor, and this annotation would not be needed.', '`@DependsOn` solo da un orden. `bookingService` no recibe a `courtLoader`. Si necesitara llamarlo, lo pediría en su constructor, y esta anotación no haría falta.'),
        change: {
          text: B('In `OrderedConfig`, delete the line with `@DependsOn`, move the whole method `courtLoader` above `bookingService`, and run it again.', 'En `OrderedConfig`, borrá la línea con `@DependsOn`, pasá el método `courtLoader` entero arriba de `bookingService`, y volvé a correr.'),
          result: B('The same four lines come out, and it ends with `OK`. It looks as good as the annotation, but now the order is not written anywhere: whoever tidies up the class can break it without noticing.', 'Salen las mismas cuatro líneas, y termina con `OK`. Parece igual de bueno que la anotación, pero ahora el orden no está escrito en ningún lado: quien ordene la clase lo puede romper sin darse cuenta.'),
          covered: 'loaderWrittenFirst',
        },
      },
      {
        title: B('A name that no bean has', 'Un nombre que ningún bean tiene'),
        text: B('`WrongNameConfig`, in the test class, says `@DependsOn("loader")`. The bean is called `courtLoader`, so that name belongs to nobody, and the class compiles all the same.', '`WrongNameConfig`, en la clase de test, dice `@DependsOn("loader")`. El bean se llama `courtLoader`, así que ese nombre no es de nadie, y la clase compila igual.'),
        open: ['CreationOrderTest.java'],
        predict: B('Will the container ignore a name that it does not find, or will the context not start?', '¿El contenedor va a pasar por alto un nombre que no encuentra, o el contexto no va a arrancar?'),
        scene: 1,
        run: 'wrongName',
        see: [T('It does not start, and the cause says that there is no such bean.', 'No arranca, y la causa dice que ese bean no existe.', 'Cause: NoSuchBeanDefinitionException')],
        why: B('To create `bookingService`, the container has to create first the bean that the annotation names. There is no recipe with that name, so it cannot go on.', 'Para crear `bookingService`, el contenedor tiene que crear antes el bean que nombra la anotación. No hay ninguna receta con ese nombre, así que no puede seguir.'),
        limit: B('The compiler does not check that name: it is only a text. If somebody renames the bean, you find out at the next startup.', 'El compilador no revisa ese nombre: es solo un texto. Si alguien le cambia el nombre al bean, te enterás en el próximo arranque.'),
      },
      {
        title: B('A bean that waits', 'Un bean que espera'),
        text: B('In `ReportConfig`, `yearReport` has `@Lazy`. The experiment starts the context, prints that it is ready, and only then asks for the report, twice.', 'En `ReportConfig`, `yearReport` tiene `@Lazy`. El experimento arranca el contexto, imprime que está listo, y recién ahí pide el informe, dos veces.'),
        open: ['ReportConfig.java', 'YearReport.java', 'CreationOrderTest.java'],
        predict: B('Will `yearReport created` come out before or after `The context is ready`? And once or twice?', '¿`yearReport created` va a salir antes o después de `The context is ready`? ¿Y una vez o dos?'),
        scene: 1,
        run: 'lazyBean',
        see: [T('After, and only once.', 'Después, y una sola vez.', 'The context is ready', 'yearReport created', 'Same report twice? true')],
        why: B('With `@Lazy`, the container keeps the definition and does not create the bean until the first request. It is still a singleton: the second request receives the same object.', 'Con `@Lazy`, el contenedor guarda la definición y no crea el bean hasta el primer pedido. Sigue siendo un singleton: el segundo pedido recibe el mismo objeto.'),
        limit: B('Waiting has a price: if creating the report fails, you find out when somebody asks for it, and not at startup.', 'Esperar tiene un precio: si crear el informe falla, te enterás cuando alguien lo pide, y no al arrancar.'),
        change: {
          text: B('In `ReportConfig`, delete the line with `@Lazy` and run it again.', 'En `ReportConfig`, borrá la línea con `@Lazy` y volvé a correr.'),
          result: B('`yearReport created` comes out before `The context is ready`, and it ends with `FAILED` because the assertion expects it after. Without the annotation, a singleton is created with the context, even if nobody ever uses it.', '`yearReport created` sale antes que `The context is ready`, y termina con `FAILED` porque la aserción lo espera después. Sin la anotación, un singleton se crea con el contexto, aunque nadie lo use nunca.'),
          covered: 'notLazy',
        },
      },
      {
        title: B('Lazy, but somebody needs it', 'Lazy, pero alguien lo necesita'),
        text: B('`MeetingConfig`, in the test class, has the same lazy report and another bean, `annualMeeting`, which is not lazy and asks for it in its constructor. The experiment asks for nothing.', '`MeetingConfig`, en la clase de test, tiene el mismo informe lazy y otro bean, `annualMeeting`, que no es lazy y lo pide en su constructor. El experimento no pide nada.'),
        open: ['CreationOrderTest.java'],
        predict: B('The report still has its `@Lazy`. Will it wait this time?', 'El informe sigue teniendo su `@Lazy`. ¿Esta vez va a esperar?'),
        scene: 1,
        run: 'lazyButNeeded',
        see: [T('No. It is created at startup, and before `annualMeeting`.', 'No. Se crea al arrancar, y antes que `annualMeeting`.', 'yearReport created', 'annualMeeting created', 'The context is ready')],
        why: B('`annualMeeting` has to exist when the context is ready, and it cannot exist without its report. That bean is the one that asked for it.', '`annualMeeting` tiene que existir cuando el contexto está listo, y no puede existir sin su informe. El que lo pidió fue ese bean.'),
        limit: B('It works like this because `@Lazy` is on the bean. On the parameter that receives it, it does something else, which you will see in this lab.', 'Funciona así porque `@Lazy` está en el bean. En el parámetro que lo recibe hace otra cosa, que vas a ver en este laboratorio.'),
      },
      {
        title: B('Two beans that need each other', 'Dos beans que se necesitan uno al otro'),
        text: B('Open `CycleConfig`: the constructor of `MemberService` asks for a `FeeService`, and the constructor of `FeeService` asks for a `MemberService`. The experiment tries to start the context and prints the cause of the failure.', 'Abrí `CycleConfig`: el constructor de `MemberService` pide un `FeeService`, y el de `FeeService` pide un `MemberService`. El experimento intenta arrancar el contexto e imprime la causa de la falla.'),
        open: ['CycleConfig.java', 'MemberService.java', 'FeeService.java'],
        predict: B('Each constructor prints a line. Will either of the two get to print it?', 'Cada constructor imprime una línea. ¿Alguno de los dos va a llegar a imprimirla?'),
        scene: 2,
        run: 'cycle',
        see: [T('Neither. There is no line of a created bean, and the cause has a name.', 'Ninguno. No hay ninguna línea de un bean creado, y la causa tiene nombre.', 'The context did not start', 'Cause: BeanCurrentlyInCreationException')],
        why: B('To call a constructor you need its parameter. The container went from `memberService` to `feeService` and came back to `memberService`, which was still being created. This is a circular dependency.', 'Para llamar a un constructor hace falta su parámetro. El contenedor fue de `memberService` a `feeService` y volvió a `memberService`, que todavía se estaba creando. Esto es una dependencia circular.'),
        limit: B('It is not a limit of Spring: with two `new` you could not write it either. The way out that removes the problem is a third class with what both need.', 'No es un límite de Spring: con dos `new` tampoco lo podrías escribir. La salida que elimina el problema es una tercera clase con lo que necesitan las dos.'),
      },
      {
        title: B('`@Lazy` on the parameter', '`@Lazy` en el parámetro'),
        text: B('`LazyCycleConfig`, in the test class, has the same two methods, with one difference: `memberService(@Lazy FeeService fees)`. Choose it under the drawing too. In your IDE, put a breakpoint on the first `println` of the experiment and open the field `fees` of `members`.', '`LazyCycleConfig`, en la clase de test, tiene los mismos dos métodos, con una diferencia: `memberService(@Lazy FeeService fees)`. Elegila también debajo del dibujo. En tu IDE, poné un breakpoint en el primer `println` del experimento y abrí el campo `fees` de `members`.'),
        open: ['CreationOrderTest.java'],
        predict: B('`memberService` is created first. What did it receive, if there was no `feeService` yet?', '`memberService` se crea primero. ¿Qué recibió, si todavía no había ningún `feeService`?'),
        scene: 2,
        beside: { scene: 2, beat: 1 },
        run: 'lazyParameter',
        see: [
          T('A proxy. The context starts, and the call works.', 'Un proxy. El contexto arranca, y la llamada funciona.', 'memberService created', 'feeService created', 'Did it receive a proxy? true', 'Ana: up to date'),
          I('The class of `fees` starts with `FeeService$$EnhancerBySpringCGLIB$$`: it is a CGLIB proxy, not your object.', 'La clase de `fees` empieza con `FeeService$$EnhancerBySpringCGLIB$$`: es un CGLIB proxy, no tu objeto.'),
        ],
        why: B('On a parameter, `@Lazy` makes the container pass a proxy instead of looking for the bean. When `card` calls `status`, the proxy looks for the real `feeService`, which by then exists.', 'En un parámetro, `@Lazy` hace que el contenedor pase un proxy en vez de buscar el bean. Cuando `card` llama a `status`, el proxy busca el `feeService` real, que para entonces ya existe.'),
        limit: B('The proxy is passed even if the bean does not exist: in that case the context starts, and the exception comes with the first call.', 'El proxy se pasa aunque el bean no exista: en ese caso el contexto arranca, y la excepción llega con la primera llamada.'),
        change: {
          text: B('In `LazyCycleConfig`, delete the whole method `feeService` and run it again.', 'En `LazyCycleConfig`, borrá el método `feeService` entero y volvé a correr.'),
          result: B('The context starts, and `Did it receive a proxy? true` comes out again. It fails later, with `FAILED`, when `card` calls the proxy: `No qualifying bean of type`.', 'El contexto arranca, y vuelve a salir `Did it receive a proxy? true`. Falla después, con `FAILED`, cuando `card` llama al proxy: `No qualifying bean of type`.'),
          covered: 'lazyMissing',
        },
      },
      {
        title: B('The same, with setters', 'Lo mismo, con setters'),
        text: B('`MemberDesk` and `FeeDesk`, in the test class, also need each other, but each one receives the other in a setter with `@Autowired`. The setters print what they receive.', '`MemberDesk` y `FeeDesk`, en la clase de test, también se necesitan, pero cada uno recibe al otro en un setter con `@Autowired`. Los setters imprimen lo que reciben.'),
        open: ['CreationOrderTest.java'],
        predict: B('The constructors ask for nothing. Will the context start, and will both receive a complete object?', 'Los constructores no piden nada. ¿Va a arrancar el contexto, y los dos van a recibir un objeto completo?'),
        scene: 2,
        run: 'cycleWithSetters',
        see: [T('It starts, but `feeDesk` received a `memberDesk` that was still missing its part.', 'Arranca, pero `feeDesk` recibió un `memberDesk` al que todavía le faltaba lo suyo.', 'memberDesk created', 'feeDesk created', 'feeDesk receives memberDesk, which has no fees yet', 'memberDesk receives feeDesk, which is complete', 'The context is ready')],
        why: B('With both objects already created, Spring Framework can give one of them before it finishes connecting it. With constructors there is no object to give.', 'Con los dos objetos ya creados, Spring Framework puede dar uno antes de terminar de conectarlo. Con constructores no hay ningún objeto para dar.'),
        limit: B('The documentation allows it and does not recommend it: if `setMembers` used the fees of `memberDesk`, it would find a `null`.', 'La documentación lo permite y no lo recomienda: si `setMembers` usara las cuotas de `memberDesk`, se encontraría con un `null`.'),
      },
    ],

    takeaway: B(
      'A singleton is created at startup, after what it asks for. If it needs another bean and its code does not show it, declare it with `@DependsOn`; if it can wait, with `@Lazy` it is created when somebody asks for it. Two beans that ask for each other in the constructor end in `BeanCurrentlyInCreationException`.',
      'Un singleton se crea al arrancar, después de lo que pide. Si necesita otro bean y su código no lo muestra, declaralo con `@DependsOn`; si puede esperar, con `@Lazy` se crea cuando alguien lo pide. Dos beans que se piden uno al otro en el constructor terminan en `BeanCurrentlyInCreationException`.',
    ),

    source: ['Spring Framework 5.3 · Using depends-on', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-factory-dependson'],

    changed: {
      since: '2.6',
      text: B('Since Spring Boot 2.6, circular dependencies are forbidden by default: in an application with Boot, two beans that ask for each other with setters do not start either, unless you set `spring.main.allow-circular-references` to `true`.', 'Desde Spring Boot 2.6, las dependencias circulares están prohibidas por defecto: en una aplicación con Boot, dos beans que se piden con setters tampoco arrancan, salvo que pongas `spring.main.allow-circular-references` en `true`.'),
      source: ['Spring Boot 2.6 · Release notes', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-2.6-Release-Notes'],
    },

    terms: [
      {
        id: 'depends-on',
        short: B('An annotation with the names of the beans that have to be created before this one, although this one does not receive them.', 'Una anotación con los nombres de los beans que se tienen que crear antes que este, aunque este no los reciba.'),
        more: B('With singletons it also counts when the context closes: this bean is destroyed before the ones that it names.', 'Con singletons vale también al cerrar el contexto: este bean se destruye antes que los que nombra.'),
        match: { en: ['@DependsOn'], es: ['@DependsOn'] },
        see: ['lazy', 'dependency'],
        scene: 1,
      },
      {
        id: 'lazy',
        short: B('On a bean, it makes the container create it the first time somebody asks for it, and not at startup.', 'En un bean, hace que el contenedor lo cree la primera vez que alguien lo pide, y no al arrancar.'),
        more: B('On a parameter or a field, it injects a proxy, which looks for the real bean when it is called. On a `@Configuration` class, it counts for all its `@Bean` methods.', 'En un parámetro o en un campo, inyecta un proxy, que busca el bean real cuando lo llaman. En una clase `@Configuration`, vale para todos sus métodos `@Bean`.'),
        match: { en: ['@Lazy'], es: ['@Lazy'] },
        see: ['singleton', 'proxy', 'circular-dependency'],
        scene: 1,
      },
      {
        id: 'circular-dependency',
        term: B('Circular dependency', 'Dependencia circular'),
        short: B('Two or more beans that need each other. If they ask in the constructor, none can go first, and the context fails with `BeanCurrentlyInCreationException`.', 'Dos o más beans que se necesitan entre sí. Si se piden en el constructor, ninguno puede ir primero, y el contexto falla con `BeanCurrentlyInCreationException`.'),
        more: B('With setters, Spring Framework connects them by giving one of them before it is complete. Its documentation does not recommend it.', 'Con setters, Spring Framework los conecta dando uno de ellos antes de que esté completo. Su documentación no lo recomienda.'),
        match: { en: ['circular dependency', 'circular dependencies', 'BeanCurrentlyInCreationException'], es: ['dependencia circular', 'dependencias circulares', 'BeanCurrentlyInCreationException'] },
        see: ['dependency', 'lazy'],
        scene: 2,
      },
    ],

    quiz: [
      Q(
        B('In a context of singletons, some beans have `@Lazy`, and other beans ask for some of those in the constructor. The context has just started, and nobody has called `getBean`. Which beans already exist?', 'En un contexto de singletons, algunos beans tienen `@Lazy`, y otros beans piden a algunos de esos en el constructor. El contexto acaba de arrancar, y nadie llamó a `getBean`. ¿Qué beans ya existen?'),
        [
          B('None: each one is created the first time that it is asked for', 'Ninguno: cada uno se crea la primera vez que alguien lo pide'),
          B('All the singletons, except the ones that have `@Lazy`', 'Todos los singletons, menos los que tienen `@Lazy`'),
          B('Those without `@Lazy`, and whatever they ask for', 'Los que no tienen `@Lazy`, y lo que esos piden'),
        ],
        2,
        B('A singleton is created with the context, and before it, what it asks for. If what it asks for has `@Lazy`, it is created anyway: the other one cannot exist without it.', 'Un singleton se crea con el contexto, y antes que él, lo que pide. Si lo que pide tiene `@Lazy`, se crea igual: el otro no puede existir sin eso.'),
        [
          B('That is what `@Lazy` does. In `startupOrder` nobody asked for anything, and the three beans had been created.', 'Eso es lo que hace `@Lazy`. En `startupOrder` nadie pidió nada, y los tres beans ya se habían creado.'),
          B('In `lazyButNeeded` the report had `@Lazy`, and it was created before the context was ready.', 'En `lazyButNeeded` el informe tenía `@Lazy`, y se creó antes de que el contexto estuviera listo.'),
          null,
        ],
        tip(
          2,
          at('Before the bar of the club opens, the cook prepares the stew and the salad. The note on the flan says: only if somebody orders it.', 'Antes de que abra la cantina del club, el cocinero prepara el guiso y la ensalada. El papel del flan dice: solo si alguien lo pide.', { stew: P.B(40, 50, 120, 50, ['Stew', 'Guiso'], 'ok'), salad: P.B(190, 50, 120, 50, ['Salad', 'Ensalada'], 'ok'), flan: P.B(480, 50, 120, 50, 'Flan', 'dim', ['if ordered', 'si lo piden']) }),
          at('The broth has the same note: only if somebody orders it. And the stew is made with broth.', 'El caldo tiene el mismo papel: solo si alguien lo pide. Y el guiso se hace con caldo.', { broth: P.B(340, 50, 120, 50, ['Broth', 'Caldo'], 'hot', ['if ordered', 'si lo piden']), a: P.R(40, 118, ['needs broth', 'lleva caldo'], 'gold', 120), ...P.Q(['The door opens. What is ready?', 'Se abre la puerta. ¿Qué está listo?'], 'hot', 190) }),
          at('The stew, the salad and the broth: the stew ordered it. Only the flan is still waiting. The note is the annotation, and opening the door is the context being ready.', 'El guiso, la ensalada y el caldo: lo pidió el guiso. Solo el flan sigue esperando. El papel es la anotación, y abrir la puerta es el contexto listo.', { broth: P.B(340, 50, 120, 50, ['Broth', 'Caldo'], 'ok', ['the stew ordered it', 'lo pidió el guiso']), ...P.Q(['only the flan waits', 'solo espera el flan'], 'ok', 190) }),
        ),
      ),
      Q(
        B('When it is created, `fileExporter` writes a file, and `feeReport` reads it. Neither class mentions the other. How do you make sure that the file is there in time?', 'Al crearse, `fileExporter` escribe un archivo, y `feeReport` lo lee. Ninguna de las dos clases nombra a la otra. ¿Cómo te asegurás de que el archivo esté a tiempo?'),
        [
          B('By writing the method `fileExporter` above `feeReport`', 'Escribiendo el método `fileExporter` arriba de `feeReport`'),
          B('With `@DependsOn("fileExporter")` on `feeReport`', 'Con `@DependsOn("fileExporter")` en `feeReport`'),
          B('With `@DependsOn("feeReport")` on `fileExporter`', 'Con `@DependsOn("feeReport")` en `fileExporter`'),
        ],
        1,
        B('The annotation goes on the bean that needs, with the name of the one that has to go first. That way the order is declared, wherever each method is written.', 'La anotación va en el bean que necesita, con el nombre del que tiene que ir antes. Así el orden queda declarado, esté donde esté escrito cada método.'),
        [
          B('It can work today, as in `loaderWrittenFirst`. Nothing says that it matters, and moving a method breaks it.', 'Puede andar hoy, como en `loaderWrittenFirst`. Nada dice que importe, y mover un método lo rompe.'),
          null,
          B('Read it aloud: the exporter depends on the report. That creates the report first, when there is no file yet.', 'Leelo en voz alta: el exportador depende del informe. Eso crea primero el informe, cuando todavía no hay archivo.'),
        ],
        tip(
          2,
          at('On Saturday there are two jobs in the court, each one on its sheet: Ana paints the lines, and Bruno sweeps.', 'El sábado hay dos trabajos en la cancha, cada uno en su hoja: Ana pinta las líneas, y Bruno barre.', { ana: P.B(70, 60, 200, 60, ['Ana: paint', 'Ana: pintar']), bruno: P.B(370, 60, 200, 60, ['Bruno: sweep', 'Bruno: barrer']) }),
          at('If you paint over the dust, the lines come off. The sheets say nothing about that, and you can add one line to one of them.', 'Si se pinta sobre el polvo, las líneas se salen. Las hojas no dicen nada de eso, y podés agregar una línea en una de ellas.', { n1: P.R(110, 132, '?', 'gold', 120), n2: P.R(410, 132, '?', 'gold', 120), ...P.Q(['On whose sheet, and what does it say?', '¿En la hoja de quién, y qué dice?'], 'hot', 195) }),
          at('On the sheet of Ana, who needs the clean floor: after Bruno. She is the bean with the annotation, and the name in it says who goes first.', 'En la de Ana, que necesita el piso limpio: después de Bruno. Ella es el bean con la anotación, y el nombre que lleva es el de quien va primero.', { n1: P.R(110, 132, ['after Bruno', 'después de Bruno'], 'ok', 120), n2: null, ...P.Q(['it is said by the one who needs', 'lo dice quien necesita'], 'ok', 195) }),
        ),
      ),
      Q(
        B('`A` asks for `B` in its constructor, and `B` asks for `A` in its own. Neither uses `@Lazy`. What does Spring Framework do at startup?', '`A` pide `B` en su constructor, y `B` pide `A` en el suyo. Ninguno usa `@Lazy`. ¿Qué hace Spring Framework al arrancar?'),
        [
          B('It creates `A` with a `null`, and gives it `B` afterwards', 'Crea `A` con un `null`, y le da `B` más tarde'),
          B('It fails, because neither can be created first', 'Falla, porque ninguno se puede crear primero'),
          B('It starts, and fails on the first call to `A` or to `B`', 'Arranca, y falla en la primera llamada a `A` o a `B`'),
        ],
        1,
        B('To call one constructor the other object is needed, and the other way around. The container detects it while it creates them, and throws `BeanCurrentlyInCreationException`.', 'Para llamar a un constructor hace falta el otro objeto, y al revés. El contenedor lo detecta mientras los crea, y lanza `BeanCurrentlyInCreationException`.'),
        [
          B('A constructor is called once, with everything it asks for. Giving things later is what setters do.', 'Un constructor se llama una sola vez, con todo lo que pide. Dar las cosas después es lo que hacen los setters.'),
          null,
          B('They are singletons that are not lazy: they are created at startup. In `cycle` nobody got to call them.', 'Son singletons que no son lazy: se crean al arrancar. En `cycle` nadie llegó a llamarlos.'),
        ],
        tip(
          2,
          at('The club has a shed and a locker, both locked.', 'El club tiene un galpón y un armario, los dos con llave.', { shed: P.L(60, 50, 210, 90), sn: P.X(165, 40, ['the shed', 'el galpón'], 'dim'), locker: P.L(370, 50, 210, 90), ln: P.X(475, 40, ['the locker', 'el armario'], 'dim') }),
          at('The key of the shed was left in the locker. The key of the locker, in the shed.', 'La llave del galpón quedó en el armario. La del armario, en el galpón.', { k1: P.R(395, 82, ['key of the shed', 'llave del galpón'], 'gold', 160), k2: P.R(85, 82, ['key of the locker', 'llave del armario'], 'gold', 160), ...P.Q(['Which one do you open first?', '¿Cuál abrís primero?'], 'hot', 190) }),
          at('Neither, and you know it before the day begins. Each door is a constructor, and the key is what it asks for in order to open.', 'Ninguno, y lo sabés antes de empezar el día. Cada puerta es un constructor, y la llave es lo que pide para abrirse.', { k1: P.R(395, 82, ['key of the shed', 'llave del galpón'], 'bad', 160), k2: P.R(85, 82, ['key of the locker', 'llave del armario'], 'bad', 160), ...P.Q(['neither can go first', 'ninguno puede ir primero'], 'ok', 190) }),
        ),
      ),
    ],
  };
});

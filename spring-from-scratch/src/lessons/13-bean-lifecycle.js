/* 13 The life cycle of a bean: the whole line, with its nine stations. The context loads the definitions
   and post processes them; then, for each bean, it instantiates, injects and initializes it. After that
   the bean is used, and at the end it is destroyed. Each station says who acts. */
SPRING_LESSON('bean-lifecycle', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('From the recipe to the last goodbye: nine stations, always in the same order. Follow one bean through all of them.', 'De la receta a la despedida: nueve estaciones, siempre en el mismo orden. Seguí a un bean por todas.'),

  scenes: [
    F(
      B('First, only definitions', 'Primero, solo definiciones'),
      [
        M('The context starts by reading your configuration class. From each `@Bean` method it keeps a recipe: that recipe is a bean definition.', 'El contexto empieza por leer tu clase de configuración. De cada método `@Bean` guarda una receta: esa receta es la definición de un bean.', { go: [B('definitions', 'definiciones'), 'config', [540, 254], 'orange'], add: [['recipe', 'def-members', 377, 226, 150, 'memberRepository', B('definition', 'definición')], ['recipe', 'def-fees', 553, 226, 150, 'feeService', B('definition', 'definición')]], mark: ['st1', 'config'], at: 'config' }),
        M('The definition says how to make the bean: which method creates it, its scope, which method initializes it. There is no `FeeService` yet, only the way to get one.', 'La definición dice cómo hacer el bean: qué método lo crea, su scope, qué método lo inicializa. Todavía no hay ningún `FeeService`, solo la manera de conseguir uno.', { mark: ['def-fees', 'config:3', 'config:4'], at: 'def-fees' }),
        M('With all the definitions loaded, Spring calls each `BeanFactoryPostProcessor`. It can read them and change them, and it arrives in time: no service of the club was created yet.', 'Con todas las definiciones cargadas, Spring llama a cada `BeanFactoryPostProcessor`. Las puede leer y cambiar, y llega a tiempo: todavía no se creó ningún servicio del club.', { go: [B('definitions', 'definiciones'), 'def-fees', [555, 363], 'blue'], mark: ['st2', 'bfpp'], at: 'bfpp' }),
      ],
      B('A definition is not a bean: you cannot call it. These two stations happen once in each startup, for all the definitions together.', 'Una definición no es un bean: no la podés llamar. Estas dos estaciones pasan una vez en cada arranque, para todas las definiciones juntas.'),
    ),
    F(
      B('Then, each bean', 'Después, cada bean'),
      [
        M('Now the container makes `feeService`. It instantiates it: the constructor runs, and the object exists. Nobody has given it its members yet.', 'Ahora el contenedor hace `feeService`. Lo instancia: corre el constructor, y el objeto existe. Todavía nadie le dio sus socios.', { go: ['new', 'fee:1', 'slot-fees', 'orange'], add: [['bean', 'fees', 561, 226, 152, 'feeService', 'FeeService']], mark: ['st3', 'fee:1'], at: 'fee' }),
        M('Then it injects what it asked for: the setter receives the repository, which was already finished. With `@Autowired`, the one that calls the setter is a `BeanPostProcessor` that Spring brings.', 'Después le inyecta lo que pidió: el setter recibe el repositorio, que ya estaba terminado. Con `@Autowired`, el que llama al setter es un `BeanPostProcessor` que trae Spring.', { go: ['memberRepository', 'members', 'fees', 'green'], add: [['inject', 511, 254, 558, 254], ['chip', 585, 292, 'members: ready', 'mint']], mark: ['st4', 'fee:2'], at: 'fee' }),
        M('Already injected, and before its init, the bean goes through each `BeanPostProcessor`. This is another of their methods, the first of the two that surround the init.', 'Ya inyectado, y antes de inicializarse, el bean pasa por cada `BeanPostProcessor`. Este es otro de sus métodos, el primero de los dos que rodean la inicialización.', { go: ['feeService', 'fees', [555, 369], 'blue'], mark: ['st5', 'bpp'], at: 'bpp' }),
        M('It initializes it: it calls `prepare`, the `initMethod` of its recipe. As the members are already there, it can work out how much there is to collect.', 'Lo inicializa: llama a `prepare`, el `initMethod` de su receta. Como los socios ya están, puede calcular cuánto hay para cobrar.', { go: ['prepare', 'fee:3', 'fees', 'orange'], add: [['chip', 585, 320, 'due: 40', 'mint']], mark: ['st6', 'fee:3'], at: 'fee' }),
        M('It goes through the post processors again. Whatever they return, the same object or another one, is what the container keeps as the bean.', 'Vuelve a pasar por los post processors. Lo que ellos devuelven, el mismo objeto u otro, es lo que el contenedor guarda como bean.', { go: ['feeService', 'bpp', [637, 212], 'blue'], mark: ['st7', 'bpp'], at: 'bpp' }),
      ],
      B('These five stations are repeated for each bean, and not for all of them at once: the container finishes one and goes on to the next. If one fails here, the context does not start.', 'Estas cinco estaciones se repiten por cada bean, y no para todos a la vez: el contenedor termina uno y sigue con el otro. Si uno falla acá, el contexto no arranca.'),
    ),
    F(
      B('Use, and the end', 'El uso, y el final'),
      [
        M('The context was ready, and the longest part of the line went by: the test called `due` as many times as it wanted, always on the same object.', 'El contexto quedó listo, y pasó el tramo más largo de la línea: el test llamó a `due` las veces que quiso, siempre al mismo objeto.', { go: ['due()', 'test:2', [637, 212], 'purple'], mark: ['st8', 'test:2'], at: 'test' }),
        M('The answer was already worked out: the initialization did that, once, at startup.', 'La respuesta ya estaba calculada: eso lo hizo la inicialización, una sola vez, al arrancar.', { go: ['40', 'fees', [300, 324], 'green'], mark: ['st6', 'out:1'], at: 'out' }),
        M('Now the test closes the context. Before letting the bean go, the container calls `finish`, its `destroyMethod`: the last chance to leave things in order.', 'Ahora el test cierra el contexto. Antes de soltar el bean, el contenedor llama a `finish`, su `destroyMethod`: la última oportunidad de dejar todo en orden.', { go: ['finish()', 'test:3', [637, 212], 'orange'], mark: ['st9', 'test:3', 'out:2'], at: 'out' }),
        M('And there the line ends. A bean does not go back to an earlier station: another context would make another object, from the beginning.', 'Y ahí termina la línea. Un bean no vuelve a una estación anterior: otro contexto haría otro objeto, desde el principio.', { add: [['cross', 710, 229, 10]], mark: ['st9'], at: 'container' }),
      ],
      B('The initialization and the destruction happen once; in between go all the calls. The last station is not guaranteed: if nobody closes the context, nobody calls `finish`.', 'La inicialización y la destrucción pasan una vez; en el medio van todas las llamadas. La última estación no está asegurada: si nadie cierra el contexto, nadie llama a `finish`.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const members = step === 1 ? k.value('members', 'two') : 'two', touched = k.state.members !== undefined, fails = members === 'none';
    const claims = [
      t('Each recipe is read before its bean is created.', 'Cada receta se lee antes de crear su bean.'),
      fails ? t('It fails in the init, and nothing starts.', 'Falla al inicializar, y nada arranca.') : t('Create, inject, initialize: one by one.', 'Crear, inyectar, inicializar: uno por uno.'),
      t('Many calls, and one goodbye.', 'Muchas llamadas, y una despedida.'),
    ];
    let s = k.heading(t('THE LIFE CYCLE OF A BEAN', 'EL CICLO DE VIDA DE UN BEAN'), claims[step]) + k.moment(step === 2 ? 'stop' : 'start');

    // The line, the same in the three scenes: nine stations, with the color of who acts in each one.
    const W = 73, GAP = 4.125, X = (n) => 35 + (n - 1) * (W + GAP);
    const phase = (from, to, label, on) => {
      const x = X(from), w = X(to) + W - x, c = on ? C.ink : C.muted;
      return `<path d="M${x} 109V104H${x + w}V109" fill="none" stroke="${c}" stroke-width="1.5"/>` + k.txt(x + w / 2, 99, label, 11, c, 'middle', 'font-weight="700"');
    };
    s += phase(1, 7, t('1. STARTUP', '1. ARRANQUE'), step < 2) + phase(8, 8, t('2. USE', '2. USO'), step === 2) + phase(9, 9, t('3. END', '3. FINAL'), step === 2);
    const station = (n, name, who, color, fill, info) => {
      const mine = step === 0 ? n <= 2 : step === 1 ? n >= 3 && n <= 7 : n >= 8, bad = fails && n === 6, never = fails && n === 7;
      const c = bad ? C.red : mine && !never ? color : C.line;
      k.details('st' + n, info);
      return `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${name}" data-node="st${n}"><rect x="${X(n)}" y="113" width="${W}" height="40" rx="8" fill="${bad ? C.fail : mine && !never ? fill : C.white}" stroke="${c}" stroke-width="1.5"/>${k.txt(X(n) + W / 2, 130, name, 11, mine && !never ? C.ink : C.muted, 'middle', 'font-weight="700"')}${k.txt(X(n) + W / 2, 145, who, 9.5, mine && !never ? C.ink : C.muted, 'middle')}</g>`;
    };
    const pp = 'post processor';
    s += station(1, t('load', 'cargar'), t('the container', 'el contenedor'), C.green, C.mint, t('The container reads your configuration class and keeps one recipe for each bean: its definition.', 'El contenedor lee tu clase de configuración y guarda una receta por bean: su definición.'));
    s += station(2, t('adjust', 'ajustar'), pp, C.blue, C.sky, t('Each BeanFactoryPostProcessor can read and change the definitions. There are no services yet.', 'Cada BeanFactoryPostProcessor puede leer y cambiar las definiciones. Todavía no hay servicios.'));
    s += station(3, t('instantiate', 'instanciar'), t('constructor', 'tu constructor'), C.orange, C.amber, t('Your constructor runs: the object exists.', 'Corre tu constructor: el objeto existe.'));
    s += station(4, t('inject', 'inyectar'), t('the container', 'el contenedor'), C.green, C.mint, t('The container gives it what it asked for in its setters and fields. For @Autowired it uses a BeanPostProcessor that Spring brings. What the constructor asks for arrives one station earlier.', 'El contenedor le da lo que pidió en sus setters y en sus campos. Para @Autowired usa un BeanPostProcessor que trae Spring. Lo que pide el constructor llega una estación antes.'));
    s += station(5, t('before', 'antes'), pp, C.blue, C.sky, t('Each BeanPostProcessor receives the bean before its initialization.', 'Cada BeanPostProcessor recibe el bean antes de su inicialización.'));
    s += station(6, t('initialize', 'inicializar'), t('your method', 'tu método'), C.orange, C.amber, t('Your init method runs, with everything already injected.', 'Corre tu método de inicialización, con todo ya inyectado.'));
    s += station(7, t('after', 'después'), pp, C.blue, C.sky, t('Each BeanPostProcessor receives it again, and can return another object.', 'Cada BeanPostProcessor lo recibe otra vez, y puede devolver otro objeto.'));
    s += station(8, t('use', 'usar'), t('who calls', 'quien llama'), C.purple, C.lilac, t('All the calls of the life of the application.', 'Todas las llamadas de la vida de la aplicación.'));
    s += station(9, t('destroy', 'destruir'), t('your method', 'tu método'), C.orange, C.amber, t('The context closes, and your destroy method runs.', 'El contexto se cierra, y corre tu método de destrucción.'));
    const under = (from, to, label, on) => k.txt((X(from) + X(to) + W) / 2, 170, label, 11, on ? C.ink : C.muted, 'middle');
    s += under(1, 2, t('once, for all of them', 'una vez, para todas'), step === 0) + under(3, 7, t('for each bean, one after another', 'por cada bean, uno después de otro'), step === 1);

    if (step === 0) {
      s += k.code('config', 35, 190, 300, 'ClubConfig.java', ['@Bean', 'MemberRepository memberRepository() {...}', '@Bean(initMethod = "prepare")', 'FeeService feeService() {...}'], {
        size: 11.5,
        info: t('The configuration class, shortened: the one in the lab also has a destroyMethod.', 'La clase de configuración, abreviada: la del laboratorio tiene además un destroyMethod.'),
        lines: { 3: t('This also goes in the definition: which method to call to initialize it.', 'Esto también va en la definición: a qué método llamar para inicializarlo.') },
      });
      s += k.container('container', 355, 200, 370, 150);
      s += k.line(339, 241, 351, 241, C.orange);
      s += k.recipe('slot-members', 377, 226, 150, t('a definition', 'una definición'), '', { state: 'ghost', info: t('The place of the first definition.', 'El lugar de la primera definición.') });
      s += k.recipe('slot-def', 553, 226, 150, t('another one', 'otra'), '', { state: 'ghost', info: t('The place of the second definition.', 'El lugar de la segunda definición.') });
      s += k.txt(540, 320, t('Services created: none', 'Servicios creados: ninguno'), 13, C.muted, 'middle');
      s += k.box(425, 376, 260, 54, 'BeanFactoryPostProcessor', t('receives definitions', 'recibe definiciones'), C.blue, 'bfpp', t('A piece of Spring, or yours, that takes part before the beans exist.', 'Una pieza de Spring, o tuya, que participa antes de que existan los beans.'));
      s += k.line(555, 374, 555, 354, C.blue);
      return s;
    }

    if (step === 1) {
      s += k.code('fee', 35, 190, 300, 'FeeService.java', ['FeeService()', '@Autowired setMembers(members)', fails ? 'prepare()  // members: 0' : 'prepare()  // due = members x 20'], {
        size: 11.5,
        mark: fails ? [3] : [],
        info: t('The three methods of yours that take part in the startup, shortened.', 'Los tres métodos tuyos que participan del arranque, abreviados.'),
        lines: { 3: t('The initMethod: it uses the members, so it needs them already injected.', 'El initMethod: usa los socios, así que los necesita ya inyectados.') },
      });
      s += k.container('container', 355, 200, 370, 154, 'ApplicationContext', fails ? { state: 'off', info: t('The context did not start.', 'El contexto no arrancó.') } : {});
      s += k.line(339, 232, 351, 232, C.orange);
      s += k.bean('members', 367, 226, 144, 'memberRepository', 'MemberRepository', { state: fails ? 'ghost' : '', info: t('The container finished it before: it went through the same stations.', 'El contenedor lo terminó antes: pasó por las mismas estaciones.') });
      if (touched && !fails) {
        s += k.bean('fees', 561, 226, 152, 'feeService', 'FeeService', { info: t('Finished: injected and initialized.', 'Terminado: inyectado e inicializado.') });
        s += k.inject(511, 254, 558, 254) + k.chip(585, 292, 'members: ready') + k.chip(585, 320, 'due: 40');
      } else {
        s += k.bean('slot-fees', 561, 226, 152, 'feeService', '', { state: fails ? 'gone' : 'ghost', info: fails ? t('It was not finished: nobody can ask for it.', 'No se terminó: nadie lo puede pedir.') : t('The place of the bean that is about to be made.', 'El lugar del bean que está por hacerse.') });
      }
      if (fails) s += k.output('out', 35, 396, 300, 'TERMINAL', ['there are no members to collect from'], { info: t('The reason that prepare gives.', 'La razón que da prepare.') });
      s += k.box(425, 384, 260, 54, 'BeanPostProcessor', t('receives each bean, twice', 'recibe cada bean, dos veces'), C.blue, 'bpp', t('A piece of Spring, or yours, through which every bean goes, before and after its initialization.', 'Una pieza de Spring, o tuya, por la que pasa cada bean, antes y después de inicializarse.'));
      s += k.line(555, 382, 555, 358, C.blue);
      k.toggle('members', 'Members of the club', 'Socios del club', [['two', 'Ana and Bruno', 'Ana y Bruno'], ['none', 'None', 'Ninguno']], members);
      return s;
    }

    s += k.code('test', 35, 190, 300, t('a test', 'un test'), ['fees = context.getBean(FeeService.class);', 'fees.due();', 'context.close();'], {
      size: 11.5,
      color: C.purple,
      info: t('Who calls: it asks for the bean, uses it and closes the context.', 'Quien llama: pide el bean, lo usa y cierra el contexto.'),
      lines: { 3: t('Closing the context is what starts the last station.', 'Cerrar el contexto es lo que pone en marcha la última estación.') },
    });
    s += k.container('container', 355, 200, 370, 154);
    s += k.bean('members', 367, 226, 144, 'memberRepository', 'MemberRepository', { info: t('It is in use too: FeeService received it.', 'También está en uso: FeeService lo recibió.') });
    s += k.bean('fees', 561, 226, 152, 'feeService', 'FeeService', { info: t('The same object from the startup until the close.', 'El mismo objeto desde el arranque hasta el cierre.') });
    s += k.inject(511, 254, 558, 254) + k.chip(585, 292, 'members: ready') + k.chip(585, 320, 'due: 40');
    s += k.route([[335, 242], [345, 242], [345, 214], [637, 214], [637, 223]], C.purple);
    s += k.output('out', 35, 292, 300, 'TERMINAL', ['in use: 40 to collect', 'destroy: accounts closed'], { info: t('What the bean prints in its last two stations.', 'Lo que imprime el bean en sus dos últimas estaciones.') });
    return s;
  },

  experiment: B('In the second scene, leave the club without members. At which station does the line stop, and what is left in the container?', 'En la segunda escena, dejá al club sin socios. ¿En qué estación se corta la línea, y qué queda en el contenedor?'),

  lab: [
    {
      title: B('Definitions first', 'Primero las definiciones'),
      text: B('`CourtsConfig`, at the end of the test class, declares two courts. `DefinitionReader` is a `BeanFactoryPostProcessor`: it asks whether there is a definition of each court, and whether there is already an object.', '`CourtsConfig`, al final de la clase de test, declara dos canchas. `DefinitionReader` es un `BeanFactoryPostProcessor`: pregunta si hay una definición de cada cancha, y si ya hay un objeto.'),
      open: ['DefinitionReader.java', 'Court.java', 'BeanLifecycleTest.java'],
      predict: B('Each court prints a line in its constructor and another one in its init. Will the two constructors come first, or a whole court and then the other?', 'Cada cancha imprime una línea en su constructor y otra al inicializarse. ¿Van a salir primero los dos constructores, o una cancha entera y después la otra?'),
      scene: 0,
      run: 'definitionsFirst',
      see: [T('Two definitions and no object. Then one whole court, and then the other.', 'Dos definiciones y ningún objeto. Después una cancha entera, y después la otra.', 'definition of court1? true, object? false', 'definition of court2? true, object? false', 'court 1: constructor', 'court 1: init', 'court 2: constructor', 'court 2: init')],
      why: B('The container loads all the definitions before it creates your beans. Then it takes them one by one, and does not go on to the next until it has finished the one in its hands.', 'El contenedor carga todas las definiciones antes de crear tus beans. Después las toma de a una, y no pasa a la siguiente hasta terminar la que tiene en las manos.'),
      limit: B('These two courts do not need each other. If the first one asked for the second one, the container would have to stop halfway to make it.', 'Estas dos canchas no se necesitan. Si la primera pidiera a la segunda, el contenedor tendría que parar a la mitad para hacerla.'),
    },
    {
      title: B('Three breakpoints', 'Tres breakpoints'),
      text: B('Open `FeeService` and put three breakpoints: on the `println` of the constructor, of `setMembers` and of `prepare`. Run the experiment with Debug and, at each stop, look at `members` inside `this`.', 'Abrí `FeeService` y poné un breakpoint en el `println` del constructor, en el de `setMembers` y en el de `prepare`. Corré el experimento con Debug y, en cada parada, mirá `members` adentro de `this`.'),
      open: ['FeeService.java', 'ClubConfig.java'],
      predict: B('At which of the three stops will `members` have something for the first time?', '¿En cuál de las tres paradas va a tener algo `members` por primera vez?'),
      scene: 1,
      run: 'createdInOrder',
      see: [
        T('The three stations, in order.', 'Las tres estaciones, en orden.', 'constructor: members received? false', 'setter: members received? true', 'init: 40 to collect'),
        I('In the constructor, `members` is `null`. In `setMembers` and in `prepare` it is a `MemberRepository`, the same object in both.', 'En el constructor, `members` es `null`. En `setMembers` y en `prepare` es un `MemberRepository`, el mismo objeto en los dos.'),
      ],
      why: B('A setter can only be called on an object that already exists: that is why the constructor goes first. And `prepare` counts the members, so it goes when the injection is over.', 'Un setter solo se puede llamar sobre un objeto que ya existe: por eso el constructor va primero. Y `prepare` cuenta los socios, así que va cuando terminó la inyección.'),
      limit: B('Here the repository arrives through a setter. If the constructor asked for it, it would already be there at the first stop.', 'Acá el repositorio llega por un setter. Si lo pidiera el constructor, ya estaría en la primera parada.'),
    },
    {
      title: B('A bean that is not finished', 'Un bean que no se termina'),
      text: B('`NoMembersConfig`, in the test class, has the same two beans, but its club has no members. `prepare` throws an exception in that case. The experiment tries to start the context and catches what comes out.', '`NoMembersConfig`, en la clase de test, tiene los mismos dos beans, pero su club no tiene socios. En ese caso `prepare` lanza una excepción. El experimento intenta arrancar el contexto y atrapa lo que sale.'),
      open: ['FeeService.java', 'BeanLifecycleTest.java'],
      predict: B('Will the context start without `feeService`, or will it not start? And will `finish` run?', '¿Va a arrancar el contexto sin `feeService`, o no va a arrancar? ¿Y va a correr `finish`?'),
      scene: 1,
      run: 'failsInInit',
      see: [T('It does not start, and it says which bean and why. There is no `destroy` line.', 'No arranca, y dice qué bean y por qué. No hay ninguna línea `destroy`.', 'constructor: members received? false', 'setter: members received? true', 'bean that failed: feeService', 'reason: there are no members to collect from')],
      why: B('A singleton that cannot be finished stops the whole startup, with a `BeanCreationException`. And `finish` is for beans that were initialized: this one was not.', 'Un singleton que no se puede terminar frena todo el arranque, con una `BeanCreationException`. Y `finish` es para los beans que se inicializaron: este no.'),
      limit: B('It is a good place to check what the bean needs, because it is noticed at startup. What breaks later, during the use, is not seen here.', 'Es un buen lugar para comprobar lo que el bean necesita, porque se nota al arrancar. Lo que se rompe después, durante el uso, acá no se ve.'),
      change: {
        text: B('In `NoMembersConfig`, put somebody in the club: `new MemberRepository("Ana")`. Run it again.', 'En `NoMembersConfig`, poné a alguien en el club: `new MemberRepository("Ana")`. Volvé a correr.'),
        result: B('Now `init: 20 to collect` comes out, and the context starts. It ends with `FAILED` because the experiment was waiting for an exception.', 'Ahora sale `init: 20 to collect`, y el contexto arranca. Termina con `FAILED` porque el experimento esperaba una excepción.'),
        covered: 'createdInOrder',
      },
    },
    {
      title: B('Three ways to say the same', 'Tres maneras de decir lo mismo'),
      text: B('Besides `@PostConstruct` and `initMethod` there is a third way: implementing the interface `InitializingBean`, with its method `afterPropertiesSet`. For the end, the interface is `DisposableBean`. `CourtLights` uses the three at once.', 'Además de `@PostConstruct` e `initMethod` hay una tercera manera: implementar la interfaz `InitializingBean`, con su método `afterPropertiesSet`. Para el final, la interfaz es `DisposableBean`. `CourtLights` usa las tres a la vez.'),
      open: ['CourtLights.java', 'BeanLifecycleTest.java'],
      predict: B('In which order will the three init methods run? And the three of the end: in the same order, or in reverse?', '¿En qué orden van a correr los tres métodos de inicialización? ¿Y los tres del final: en el mismo orden, o al revés?'),
      scene: 1,
      run: 'threeWays',
      see: [T('Annotation, interface, configuration. And at the end, the same order.', 'Anotación, interfaz, configuración. Y al final, el mismo orden.', 'init 1: @PostConstruct', 'init 2: afterPropertiesSet', 'init 3: initMethod', 'destroy 1: @PreDestroy', 'destroy 2: destroy', 'destroy 3: destroyMethod')],
      why: B('It is the order that Spring documents, and it does not depend on how the methods are written in the class. The method with the annotation goes first because a post processor of Spring calls it.', 'Es el orden que documenta Spring, y no depende de cómo estén escritos los métodos en la clase. El de la anotación va primero porque lo llama un post processor de Spring.'),
      limit: B('In a class of yours, one is enough. The documentation recommends the annotations, because the interfaces tie your class to Spring.', 'En una clase tuya, alcanza con una. La documentación recomienda las anotaciones, porque las interfaces atan tu clase a Spring.'),
    },
    {
      title: B('The whole line', 'La línea entera'),
      text: B('`PostProcessorsConfig` adds the two post processors, and the experiment also uses the bean and closes the context. Before running, write these eight in order: after init, constructor, destroy, before init, definition, in use, setter, init.', '`PostProcessorsConfig` agrega los dos post processors, y el experimento además usa el bean y cierra el contexto. Antes de correr, anotá en orden estas ocho: after init, constructor, destroy, before init, definition, in use, setter, init.'),
      open: ['PostProcessorsConfig.java', 'InitWatcher.java', 'DefinitionReader.java'],
      predict: B('What does your list say? And where does the context become ready?', '¿Qué dice tu lista? ¿Y en qué lugar queda listo el contexto?'),
      scene: 2,
      run: 'wholeLine',
      see: [T('One bean, from its definition to its end.', 'Un bean, desde su definición hasta su final.', 'definition of feeService? true, object? false', 'constructor: members received? false', 'setter: members received? true', 'post processor: before init', 'init: 40 to collect', 'post processor: after init', '-- the context is ready', 'in use: 40 to collect', '-- the context closes', 'destroy: accounts closed')],
      why: B('Everything up to the first mark is the startup: when the context is ready, the bean is already finished. After that come only the calls and, with `close()`, the destruction.', 'Todo lo que está hasta la primera marca es el arranque: cuando el contexto está listo, el bean ya está terminado. Después vienen solo las llamadas y, con `close()`, la destrucción.'),
      limit: B('This is the line of a singleton. A prototype is made when somebody asks for it, and the container does not take it to the last station.', 'Esta es la línea de un singleton. Un prototype se hace cuando alguien lo pide, y el contenedor no lo lleva a la última estación.'),
    },
  ],

  takeaway: B(
    'The life cycle of a singleton has three phases. At startup the context loads the definitions, post processes them and, bean by bean, instantiates, injects and initializes. Then the bean is used. When the context closes, it is destroyed.',
    'El ciclo de vida de un singleton tiene tres fases. Al arrancar, el contexto carga las definiciones, las post procesa y, bean por bean, instancia, inyecta e inicializa. Después el bean se usa. Cuando el contexto se cierra, se destruye.',
  ),

  source: ['Spring Framework 5.3 · Customizing the nature of a bean: lifecycle callbacks', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-factory-lifecycle'],

  terms: [
    {
      id: 'life-cycle',
      short: B('Everything that happens to a bean, in order: the startup, in which it is created, injected and initialized; its use; and its destruction, when the context closes.', 'Todo lo que le pasa a un bean, en orden: el arranque, en el que se crea, se inyecta y se inicializa; su uso; y su destrucción, cuando el contexto se cierra.'),
      more: B('The container drives it, and your class can take part at two points: when it is initialized and when it is destroyed.', 'Lo maneja el contenedor, y tu clase puede participar en dos puntos: cuando se inicializa y cuando se destruye.'),
      match: { en: ['life cycle'], es: ['ciclo de vida'] },
      see: ['bean-definition', 'bean'],
      scene: 1,
    },
    {
      id: 'bean-definition',
      short: B('What the container notes down about a bean before creating it: how to create it, its scope, whether it has init and destroy methods.', 'Lo que el contenedor anota sobre un bean antes de crearlo: cómo crearlo, su scope, si tiene métodos de inicialización y de destrucción.'),
      more: B('In the code it is an object of the type `BeanDefinition`. It is the same whether it came from a `@Bean` method, from an annotated class or from an XML file.', 'En el código es un objeto del tipo `BeanDefinition`. Da igual si salió de un método `@Bean`, de una clase anotada o de un archivo XML.'),
      match: { en: ['bean definition', 'bean definitions', 'definition', 'definitions', 'BeanDefinition'], es: ['definición de un bean', 'definición', 'definiciones', 'BeanDefinition'] },
      see: ['configuration', 'life-cycle'],
      scene: 0,
    },
  ],

  quiz: [
    Q(
      B('The init method of a bean is about to run. What has already happened?', 'Está por correr el método de inicialización de un bean. ¿Qué pasó antes?'),
      [
        B('It was instantiated, and its dependencies arrive after the init', 'Se lo instanció, y sus dependencias llegan después de inicializarlo'),
        B('It was instantiated and injected, and so were all the other beans', 'Se lo instanció y se le inyectó todo, y a los demás beans también'),
        B('It was instantiated, and it received its dependencies', 'Se lo instanció, y recibió sus dependencias'),
      ],
      2,
      B('Instantiate, inject, initialize: in that order. That is why the init method is the first one of yours that can use everything the bean asked for.', 'Instanciar, inyectar, inicializar: en ese orden. Por eso el método de inicialización es el primero tuyo que puede usar todo lo que el bean pidió.'),
      [
        B('In `createdInOrder`, `prepare` counted the members. If they arrived later, it would have had nothing to count.', 'En `createdInOrder`, `prepare` contó los socios. Si llegaran más tarde, no habría tenido qué contar.'),
        B('In `definitionsFirst`, the first court was initialized before the second one existed.', 'En `definitionsFirst`, la primera cancha se inicializó antes de que existiera la segunda.'),
        null,
      ],
      tip(
        2,
        at('The bar of the club bought a coffee machine and an oven. The machine comes out of its box: it is whole, and it cannot make coffee.', 'La cantina del club compró una cafetera y un horno. La cafetera sale de su caja: está entera, y no puede hacer café.', { m: P.B(40, 50, 170, 60, ['Coffee machine', 'Cafetera'], 'hot', ['out of the box', 'fuera de la caja']), o: P.B(430, 50, 170, 60, ['Oven', 'Horno'], 'dim', ['in its box', 'en su caja']) }),
        at('Somebody has to do the first coffee, to test it. There are also a plug and a water pipe, still loose.', 'Alguien tiene que hacer el primer café, para probarla. También hay un enchufe y un caño de agua, todavía sueltos.', { w: P.R(40, 130, ['water', 'agua'], 'gold', 80), e: P.R(130, 130, ['plug', 'enchufe'], 'gold', 80), c: P.R(280, 67, ['first coffee', 'primer café'], 'dim', 100), ...P.Q(['What goes just before the first coffee? And the oven?', '¿Qué va justo antes del primer café? ¿Y el horno?'], 'hot', 200) }),
        at('The connections go before the test, and the oven can stay in its box meanwhile. The box is the constructor, the connections are the injection, and the first coffee is the init.', 'Las conexiones van antes de la prueba, y el horno puede seguir en su caja mientras tanto. La caja es el constructor, las conexiones son la inyección, y el primer café es la inicialización.', { w: P.R(40, 114, ['water', 'agua'], 'ok', 80), e: P.R(130, 114, ['plug', 'enchufe'], 'ok', 80), c: P.R(280, 67, ['first coffee', 'primer café'], 'ok', 100), a: P.A(215, 80, 274, 80, 'ok'), ...P.Q(['box, connections, first coffee', 'caja, conexiones, primer café'], 'ok', 200) }),
      ),
    ),
    Q(
      B('`prepare` is the init method of a singleton that is not lazy. The context starts, a test calls `due` a hundred times, and the context closes. How many times did `prepare` run?', '`prepare` es el método de inicialización de un singleton que no es lazy. El contexto arranca, un test llama cien veces a `due`, y el contexto se cierra. ¿Cuántas veces corrió `prepare`?'),
      [
        B('A hundred times: once before each call to `due`', 'Cien veces: una antes de cada llamada a `due`'),
        B('Once: when the first call to `due` arrived', 'Una vez: cuando llegó la primera llamada a `due`'),
        B('Once: at startup, before any of the calls', 'Una vez: al arrancar, antes de todas las llamadas'),
      ],
      2,
      B('The init is a station of the startup, and each bean goes through it only once. The calls come after, all on the same object, which is already prepared.', 'La inicialización es una estación del arranque, y cada bean pasa por ella una sola vez. Las llamadas vienen después, todas al mismo objeto, que ya está preparado.'),
      [
        B('`due` only returns a number that was already worked out. To run `prepare` again, the bean would have to go back to an earlier station.', '`due` solo devuelve un número que ya estaba calculado. Para volver a correr `prepare`, el bean tendría que volver a una estación anterior.'),
        B('In `createdInOrder` nobody called `due`, and the line of the init came out all the same.', 'En `createdInOrder` nadie llamó a `due`, y la línea de la inicialización salió igual.'),
        null,
      ],
      tip(
        2,
        at('On Saturday, Ana arrives at the club early and writes the prices of the courts on the board. The door is still closed.', 'El sábado, Ana llega temprano al club y escribe en la pizarra los precios de las canchas. La puerta todavía está cerrada.', { ana: P.R(60, 77, 'Ana', 'gold', 60), a: P.A(126, 90, 204, 90), board: P.B(210, 55, 170, 70, ['The board', 'La pizarra'], 'hot', ['prices', 'precios']), door: P.B(460, 55, 130, 70, ['The door', 'La puerta'], 'dim', ['closed', 'cerrada']) }),
        at('The door opens. During the day, forty people ask how much a court costs, and Ana points at the board.', 'Se abre la puerta. Durante el día, cuarenta personas preguntan cuánto cuesta una cancha, y Ana señala la pizarra.', { door: P.B(460, 55, 130, 70, ['The door', 'La puerta'], '', ['open', 'abierta']), n: P.R(460, 134, ['40 questions', '40 preguntas'], 'gold', 130), ...P.Q(['How many times did she write the prices, and when?', '¿Cuántas veces escribió los precios, y cuándo?'], 'hot', 200) }),
        at('Only one, with the door closed. Writing the board is the init, the open door is the context ready, and the questions are the calls.', 'Una sola, con la puerta cerrada. Escribir la pizarra es la inicialización, la puerta abierta es el contexto listo, y las preguntas son las llamadas.', { board: P.B(210, 55, 170, 70, ['The board', 'La pizarra'], 'ok', ['written once', 'escrita una vez']), ...P.Q(['first it is prepared, then it is used', 'primero se prepara, después se usa'], 'ok', 200) }),
      ),
    ),
    Q(
      B('At startup, the init method of a singleton throws an exception. What happens?', 'Al arrancar, el método de inicialización de un singleton lanza una excepción. ¿Qué pasa?'),
      [
        B('The context starts with the other beans, and leaves that one out', 'El contexto arranca con los demás beans, y deja afuera a ese'),
        B('The bean is not finished, and the context does not start', 'El bean no se termina, y el contexto no arranca'),
        B('The context starts, and the first call to that bean is the one that fails', 'El contexto arranca, y la que falla es la primera llamada a ese bean'),
      ],
      1,
      B('The initialization is part of the startup. If it fails, a `BeanCreationException` comes out with the name of the bean, and there is no context to use.', 'La inicialización es parte del arranque. Si falla, sale una `BeanCreationException` con el nombre del bean, y no hay contexto para usar.'),
      [
        B('In `failsInInit` there was no context left to ask for anything. Spring does not go on with a half finished bean.', 'En `failsInInit` no quedó ningún contexto al que pedirle algo. Spring no sigue con un bean a medio hacer.'),
        null,
        B('The init does not wait for the first call: it runs while the context is being built, and the failure is seen there.', 'La inicialización no espera a la primera llamada: corre mientras se arma el contexto, y la falla se ve ahí.'),
      ],
      tip(
        2,
        at('Before opening the pool, the club goes through a list. The rule: the gate opens when the whole list is done.', 'Antes de abrir la pileta, el club recorre una lista. La regla: el portón se abre cuando está hecha toda la lista.', { l1: P.R(60, 50, ['showers', 'duchas'], 'ok', 110), l2: P.R(60, 84, ['water', 'agua'], 'dim', 110), l3: P.R(60, 118, ['lifeguard', 'guardavidas'], 'dim', 110), gate: P.B(400, 60, 170, 70, ['The gate', 'El portón'], '', ['closed', 'cerrado']) }),
        at('The showers are fine. The test of the water comes out wrong.', 'Las duchas están bien. El análisis del agua da mal.', { l2: P.R(60, 84, ['water', 'agua'], 'bad', 110), ...P.Q(['What do the people waiting outside see?', '¿Qué ve la gente que espera afuera?'], 'hot', 195) }),
        at('A closed gate, with a sign that says what went wrong. The list is the startup, the test of the water is the init of a bean, and the sign is the exception.', 'Un portón cerrado, con un cartel que dice qué salió mal. La lista es el arranque, el análisis del agua es la inicialización de un bean, y el cartel es la excepción.', { gate: P.B(400, 60, 170, 70, ['The gate', 'El portón'], 'bad', ['closed: the water', 'cerrado: el agua']), ...P.Q(['one fails, and nobody goes in', 'falla una, y no entra nadie'], 'ok', 195) }),
      ),
    ),
  ],
}));

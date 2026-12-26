/* 09 Component scanning and stereotypes: you mark the class, and the container finds it by going through
   packages. A stereotype is @Component with the name of a layer. What you cannot mark, because its
   code is not yours, still needs its @Bean method. */
SPRING_LESSON('component-scanning', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Mark your classes, and let the container go and find them.', 'Marcá tus clases, y que el contenedor las salga a buscar.'),

  scenes: [
    F(
      B('A mark on the class', 'Una marca en la clase'),
      [
        M('`ClubConfig` has no `@Bean` method. It has `@ComponentScan`, which asks the container to look for classes in the packages. Here each package is a drawer.', '`ClubConfig` no tiene ningún método `@Bean`. Tiene `@ComponentScan`, que le pide al contenedor que busque clases en los paquetes. Acá cada paquete es un cajón.', { mark: ['config:1'], at: 'config' }),
        M('In the drawer `members`, the container finds a class with a mark, `@Repository`. It creates its object and keeps it as a bean.', 'En el cajón `members`, el contenedor encuentra una clase con una marca, `@Repository`. Crea su objeto y lo guarda como bean.', { go: ['@Repository', 'repository:1', 'slot-repository', 'green'], add: [['bean', 'bean-repository', 432, 134, 270, 'inMemoryMemberRepository', 'InMemoryMemberRepository']], mark: ['repository:1'], at: 'bean-repository' }),
        M('`MemberService` has a mark too, `@Service`. It also goes in, and receives the repository through its constructor.', '`MemberService` también tiene una marca, `@Service`. Entra también, y recibe el repositorio por su constructor.', { go: ['@Service', 'service:1', 'slot-service', 'green'], add: [['bean', 'bean-service', 432, 246, 270, 'memberService', 'MemberService'], ['inject', 567, 192, 567, 243]], mark: ['service:1'], at: 'bean-service' }),
        M('The next drawer is opened as well. `WaitingList` is there, but it has no mark: the scan passes by and leaves it where it is.', 'El cajón siguiente también se abre. `WaitingList` está ahí, pero no tiene marca: el recorrido pasa de largo y la deja donde está.', { go: [B('scan', 'recorrido'), 'service', 'waiting', 'blue'], mark: ['waiting:1'], at: 'waiting' }),
      ],
      B('Being in the drawer is not enough, and neither is having the mark: the class needs both. An unmarked class is still a class that you can create with `new`.', 'Con estar en el cajón no alcanza, y con tener la marca tampoco: la clase necesita las dos cosas. Una clase sin marca sigue siendo una clase que podés crear con `new`.'),
    ),
    F(
      B('Where the scan starts', 'De dónde sale el recorrido'),
      [
        M('`SetupConfig` also says `@ComponentScan`, but it lives in another drawer, `setup`. With no package written, the scan starts from the package of the class that has the annotation.', '`SetupConfig` también dice `@ComponentScan`, pero vive en otro cajón, `setup`. Si no se escribe ningún paquete, el recorrido sale del paquete de la clase que tiene la anotación.', { add: [['chip', 238, 97, B('1 · starts here', '1 · sale de acá'), 'sky']], mark: ['config:1', 'setup'], at: 'config' }),
        M('It goes down from there, never up or to the side. `app` is beside it, so nobody opens it. The container is left with one bean of yours: the configuration itself.', 'Desde ahí baja; nunca sube ni va al costado. `app` está al lado, así que nadie lo abre. El contenedor se queda con un solo bean tuyo: la propia configuración.', { go: ['setupConfig', 'config', [465, 137], 'green'], add: [['chip', 418, 126, 'setupConfig']], mark: ['app'], at: 'app' }),
        M('Now you write the package in `basePackages` and start another container, the second one. This time the scan starts from `app`, wherever the configuration class is.', 'Ahora escribís el paquete en `basePackages` y arrancás otro contenedor, el segundo. Esta vez el recorrido sale de `app`, esté donde esté la clase de configuración.', { go: [B('scan', 'recorrido'), 'config', 'app', 'blue'], add: [['pill', 47, 189, 264, '2 · basePackages = "club.lab09.app"', 'amber'], ['chip', 238, 240, B('2 · starts here', '2 · sale de acá'), 'sky']], mark: ['app'], at: 'app' }),
        M('It opens `app` and all the drawers inside it, and each marked class becomes a bean. `clock` is the only one that comes from a method: the next scene tells why.', 'Abre `app` y todos los cajones que tiene adentro, y cada clase marcada pasa a ser un bean. `clock` es el único que viene de un método: la próxima escena cuenta por qué.', { go: [B('7 beans', '7 beans'), 'members', [560, 240], 'green'], add: [['chip', 418, 202, 'inMemoryMemberRepository'], ['chip', 608, 202, 'frontDesk'], ['chip', 418, 230, 'setupConfig'], ['chip', 517, 230, 'memberService'], ['chip', 630, 230, 'feeService'], ['chip', 418, 258, 'clubConfig'], ['chip', 510, 258, 'clockConfig'], ['chip', 609, 258, 'clock']], mark: ['members', 'bookings', 'fees'], at: 'second' }),
      ],
      B('A class that the scan does not reach gives no warning: the bean is simply not there. Before looking for an error in the class, look at where the scan starts.', 'Una clase a la que el recorrido no llega no avisa nada: el bean simplemente no está. Antes de buscar un error en la clase, mirá de dónde sale el recorrido.'),
    ),
    F(
      B('What counts as a mark, and what cannot have one', 'Qué cuenta como marca, y qué no la puede tener'),
      [
        M('The mark on `FeeService` does not come from Spring. `@ClubService` is an annotation that the club wrote.', 'La marca de `FeeService` no es una de Spring. `@ClubService` es una anotación que escribió el club.', { mark: ['fee:1'], at: 'fee' }),
        M('But it has `@Service` written on top, and `@Service` has `@Component`. That is what the container looks for: `@Component`, on the class or on one of its annotations.', 'Pero arriba tiene escrito `@Service`, y `@Service` tiene `@Component`. Eso es lo que busca el contenedor: `@Component`, en la clase o en alguna de sus anotaciones.', { go: ['@Component', 'service:1', 'fee:1', 'blue'], mark: ['own:1', 'service:1'], at: 'own' }),
        M('So `FeeService` goes in, like any class with `@Component`.', 'Entonces `FeeService` entra, como cualquier clase con `@Component`.', { go: ['feeService', 'fee', 'slot-fee', 'green'], add: [['bean', 'bean-fee', 530, 130, 175, 'feeService', 'FeeService']], at: 'bean-fee' }),
        M('`Clock` is a Java class. You cannot open its code to write a mark on it, so no scan is going to find it.', '`Clock` es una clase de Java. No podés abrir su código para escribirle una marca, así que ningún recorrido la va a encontrar.', { mark: ['clock', 'clock:1'], at: 'clock' }),
        M('For that there is the `@Bean` method: the method is yours, even if the class is not. The scan finds `ClockConfig`, because `@Configuration` has `@Component` too, and its method gives the clock.', 'Para eso está el método `@Bean`: el método es tuyo, aunque la clase no lo sea. El recorrido encuentra a `ClockConfig`, porque `@Configuration` también tiene `@Component`, y su método da el reloj.', { go: ['clock', 'clockConfig:2', 'slot-clock', 'green'], add: [['bean', 'bean-clock', 530, 214, 175, 'clock', 'Clock']], mark: ['clockConfig:1'], at: 'bean-clock' }),
      ],
      B('Mark the classes that you write; declare with `@Bean` the ones that you cannot annotate. Both ways end in the same container, and the bean is the same either way.', 'Marcá las clases que escribís; declará con `@Bean` las que no podés anotar. Los dos caminos terminan en el mismo contenedor, y el bean es igual por cualquiera de los dos.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('COMPONENT SCANNING', 'COMPONENT SCANNING');
    // A package is a drawer: blue when the scan opens it, dashed when it stays closed. plain: a drawer
    // before any scan, or with two scans to compare.
    const drawer = (id, x, y, w, h, name, { open = false, base = false, plain = false, classes = '', info = '' } = {}) => {
      k.details(id, info);
      const color = open ? C.blue : plain ? C.muted : C.line;
      return `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${name}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${open ? C.sky : C.panel}" fill-opacity="${open ? 0.45 : 0.7}" stroke="${color}" stroke-width="${open ? 2 : 1.5}" ${open || plain ? '' : 'stroke-dasharray="5 5"'}/>${k.mono(x + 12, y + 17, name, 11.5, open ? C.blue : C.muted, 'start', 'font-weight="700"')}${classes ? k.mono(x + 12, y + 35, classes, 10.5, C.ink) : ''}</g>${base ? k.chip(x + w - (18 + t('starts here', 'sale de acá').length * 6.9) - 6, y + 5, t('starts here', 'sale de acá'), C.sky) : ''}`;
    };

    if (step === 0) {
      let s = k.heading(title, t('The scan opens one package after another.', 'El recorrido abre un paquete tras otro.')) + k.moment('start');
      s += drawer('app', 35, 92, 330, 344, 'club.lab09.app', { open: true, base: true, info: t('The package where the scan starts: the package of ClubConfig.', 'El paquete de donde sale el recorrido: el de ClubConfig.') });
      s += k.code('config', 47, 122, 306, 'ClubConfig', ['@ComponentScan'], { info: t('The configuration class. It declares no bean: it asks to look for them.', 'La clase de configuración. No declara ningún bean: pide que los busquen.') });
      s += drawer('members', 47, 182, 306, 144, 'app.members', { open: true, info: t('A package inside app: the scan goes down to it.', 'Un paquete adentro de app: el recorrido baja hasta él.') });
      s += k.code('repository', 59, 206, 282, 'InMemoryMemberRepository', ['@Repository'], { info: t('A class of yours, with the mark of the classes that reach the data.', 'Una clase tuya, con la marca de las clases que llegan a los datos.') });
      s += k.code('service', 59, 265, 282, 'MemberService', ['@Service'], { info: t('A class of yours, with the mark of the services.', 'Una clase tuya, con la marca de los servicios.') });
      s += drawer('bookings', 47, 336, 306, 88, 'app.bookings', { open: true, info: t('Another package inside app. It has one more class, which is not drawn here.', 'Otro paquete adentro de app. Tiene una clase más, que acá no se dibuja.') });
      s += k.code('waiting', 59, 362, 282, 'WaitingList', [t('// no mark', '// sin marca')], { info: t('A class of yours with no mark: the scan leaves it out.', 'Una clase tuya sin marca: el recorrido la deja afuera.') });
      s += k.container('container', 410, 108, 315, 214);
      s += k.bean('slot-repository', 432, 134, 270, t('one bean', 'un bean'), '', { state: 'ghost', info: t('The place of the first bean that comes from the scan.', 'El lugar del primer bean que salga del recorrido.') });
      s += k.bean('slot-service', 432, 246, 270, t('another bean', 'otro bean'), '', { state: 'ghost', info: t('The place of the second bean that comes from the scan.', 'El lugar del segundo bean que salga del recorrido.') });
      return s;
    }

    if (step === 1) {
      const base = k.value('base', 'both'), touched = k.state.base !== undefined, both = base === 'both', app = base === 'app', members = base === 'members', bare = both || base === 'setup';
      const claims = {
        both: t('Where it starts decides what it finds.', 'De dónde sale decide qué encuentra.'),
        setup: t('With no package, it starts from its own.', 'Sin un paquete escrito, sale del propio.'),
        app: t('It starts from app, and goes down.', 'Sale de app, y baja.'),
        members: t('It starts from members: the rest stays out.', 'Sale de members: el resto queda afuera.'),
      };
      let s = k.heading(title, claims[base]) + k.moment('start');
      s += drawer('setup', 35, 92, 330, 132, 'club.lab09.setup', { open: base === 'setup', base: base === 'setup', plain: both, info: t('The package of SetupConfig. It has no other class.', 'El paquete de SetupConfig. No tiene ninguna otra clase.') });
      s += k.code('config', 47, 117, 306, 'SetupConfig.java', bare ? ['@ComponentScan', 'class SetupConfig { }'] : ['@ComponentScan(basePackages =', `    "club.lab09.app${members ? '.members' : ''}")`, 'class SetupConfig { }'], {
        mark: bare ? [] : [2],
        info: t('The configuration class with which this container starts.', 'La clase de configuración con la que arranca este contenedor.'),
        lines: { 1: bare ? t('No package written: the package of this class counts.', 'Ningún paquete escrito: vale el de esta clase.') : t('With the package written, the package of this class does not count.', 'Con el paquete escrito, el de esta clase no cuenta.') },
      });
      s += drawer('app', 35, 235, 330, 205, 'club.lab09.app', { open: app, base: app, plain: both, classes: 'ClubConfig  ClockConfig', info: t('The package of the application, with three more inside.', 'El paquete de la aplicación, con tres más adentro.') });
      s += drawer('members', 47, 280, 306, 46, 'app.members', { open: app || members, base: members, plain: both, classes: 'InMemoryMemberRepository  MemberService', info: t('Two marked classes, @Repository and @Service.', 'Dos clases marcadas, @Repository y @Service.') });
      s += drawer('bookings', 47, 332, 306, 46, 'app.bookings', { open: app, plain: both, classes: 'BookingService  WaitingList', info: t('BookingService has a mark; WaitingList does not.', 'BookingService tiene una marca; WaitingList no.') });
      s += drawer('fees', 47, 384, 306, 46, 'app.fees', { open: app, plain: both, classes: 'FeeService', info: t('One marked class.', 'Una clase marcada.') });
      // The beans of a container that opened app, with the first row at y: the same places as in the beats.
      const found = (y, all) => k.chip(418, y, 'inMemoryMemberRepository') + k.chip(418, y + 28, 'setupConfig') + k.chip(517, y + 28, 'memberService')
        + (all ? k.chip(608, y, 'frontDesk') + k.chip(630, y + 28, 'feeService') + k.chip(418, y + 56, 'clubConfig') + k.chip(510, y + 56, 'clockConfig') + k.chip(609, y + 56, 'clock') : '');
      if (both) {
        s += k.container('container', 410, 108, 315, 48, '1 · @ComponentScan', { info: t('The first container: the scan starts from the package of SetupConfig.', 'El primer contenedor: el recorrido sale del paquete de SetupConfig.') });
        s += k.container('second', 410, 184, 315, 106, '2 · basePackages', { info: t('The second container: the scan starts from the package that you wrote.', 'El segundo contenedor: el recorrido sale del paquete que escribiste.') });
        if (touched) {
          s += k.chip(238, 97, t('1 · starts here', '1 · sale de acá'), C.sky) + k.chip(418, 126, 'setupConfig');
          s += k.pill(47, 189, 264, '2 · basePackages = "club.lab09.app"', C.amber) + k.chip(238, 240, t('2 · starts here', '2 · sale de acá'), C.sky) + found(202, true);
        }
      } else {
        s += k.container('container', 410, 108, 315, app ? 106 : members ? 78 : 48, 'ApplicationContext', { info: t('The container, with the names of your beans.', 'El contenedor, con los nombres de tus beans.') });
        s += app || members ? found(126, app) : k.chip(418, 126, 'setupConfig');
      }
      k.toggle('base', 'Base package', 'Paquete base', [['both', 'Two containers', 'Dos contenedores'], ['setup', 'None written', 'Ninguno escrito'], ['app', 'club.lab09.app', 'club.lab09.app'], ['members', 'club.lab09.app.members', 'club.lab09.app.members']], base);
      return s;
    }

    const own = k.value('own', 'service'), touched = k.state.own !== undefined, plain = own === 'plain';
    let s = k.heading(title, plain ? t('Without @Service, it is no longer a mark.', 'Sin @Service, deja de ser una marca.') : t('Mark what is yours; declare what is not.', 'Marcá lo tuyo; declará lo que no lo es.')) + k.moment('start');
    s += k.code('fee', 35, 92, 215, 'FeeService.java', ['@ClubService', 'class FeeService'], { info: t('A class of yours, with an annotation of yours.', 'Una clase tuya, con una anotación tuya.') });
    s += k.code('own', 35, 178, 215, 'ClubService.java', plain ? [t('// nothing on top', '// nada arriba'), '@interface ClubService'] : ['@Service', '@interface ClubService'], { info: t('How an annotation is written in Java: with @interface. This one has another one on top.', 'Así se escribe una anotación en Java: con @interface. Esta tiene otra arriba.') });
    s += k.code('service', 35, 264, 215, 'Service.java', ['@Component', '@interface Service'], { color: C.blue, info: t('A Spring annotation. It has @Component on top, and so do @Repository, @Controller and @Configuration.', 'Una anotación de Spring. Tiene @Component arriba, igual que @Repository, @Controller y @Configuration.') });
    s += k.line(142, 162, 142, 176, C.orange) + (plain ? '' : k.line(142, 248, 142, 262, C.orange));
    s += k.code('clock', 280, 178, 205, 'java.time.Clock', [t('// code of Java', '// código de Java')], { color: C.muted, info: t('A class that comes with Java. Its code is not in your project.', 'Una clase que viene con Java. Su código no está en tu proyecto.') });
    s += k.code('clockConfig', 280, 246, 205, 'ClockConfig.java', ['@Bean', 'Clock clock() { ... }'], { info: t('Your method: it creates the clock, and the container keeps what it returns.', 'Tu método: crea el reloj, y el contenedor guarda lo que devuelve.') });
    s += k.container('container', 510, 108, 215, 182);
    s += plain ? k.line(254, 126, 506, 156, C.line, true) : k.line(254, 126, 506, 156, C.orange);
    s += k.line(489, 270, 506, 250, C.orange);
    if (touched) {
      s += plain
        ? k.bean('bean-fee', 530, 130, 175, t('not there', 'no está'), '', { state: 'ghost', info: t('The scan passed by FeeService: it has an annotation, and it is not a mark.', 'El recorrido pasó de largo por FeeService: tiene una anotación, y no es una marca.') })
        : k.bean('bean-fee', 530, 130, 175, 'feeService', 'FeeService', { info: t('Found by the scan.', 'Lo encontró el recorrido.') });
      s += k.bean('bean-clock', 530, 214, 175, 'clock', 'Clock', { info: t('Declared by a method.', 'Lo declaró un método.') });
    } else {
      s += k.bean('slot-fee', 530, 130, 175, t('by its mark', 'por su marca'), '', { state: 'ghost', info: t('The place of the bean that the scan finds.', 'El lugar del bean que encuentra el recorrido.') });
      s += k.bean('slot-clock', 530, 214, 175, t('by a method', 'por un método'), '', { state: 'ghost', info: t('The place of the bean that a method declares.', 'El lugar del bean que declara un método.') });
    }
    k.toggle('own', 'On top of @ClubService', 'Arriba de @ClubService', [['service', '@Service', '@Service'], ['plain', 'Nothing', 'Nada']], own);
    return s;
  },

  experiment: B('In the second scene, move the base package and look at which drawers are opened. In the third one, take `@Service` away from `@ClubService`.', 'En la segunda escena, mové el paquete base y mirá qué cajones se abren. En la tercera, sacale `@Service` a `@ClubService`.'),

  lab: [
    {
      title: B('Beans without a method', 'Beans sin un método'),
      text: B('Open `ClubConfig`: it is empty, with two annotations on top. Then look at what each of the other three classes has over its name. The experiment starts a container with `ClubConfig` and asks whether each class has a bean.', 'Abrí `ClubConfig`: está vacía, con dos anotaciones arriba. Después mirá qué tiene cada una de las otras tres clases arriba de su nombre. El experimento arranca un contenedor con `ClubConfig` y pregunta si cada clase tiene un bean.'),
      open: ['ClubConfig.java', 'InMemoryMemberRepository.java', 'MemberService.java', 'WaitingList.java'],
      predict: B('Of the three classes, which ones will have a bean?', 'De las tres clases, ¿cuáles van a tener un bean?'),
      scene: 0,
      run: 'scanFromHere',
      see: [T('The two that have a mark. And the greeting says that they are connected.', 'Las dos que tienen una marca. Y el saludo dice que están conectadas.', 'InMemoryMemberRepository? true', 'MemberService? true', 'WaitingList? false', 'Hello, Ana')],
      why: B('`@ComponentScan` sent the container through the packages. It took the classes with a mark, created an object of each one, and gave the repository to the constructor of the service.', '`@ComponentScan` mandó al contenedor a recorrer los paquetes. Tomó las clases con una marca, creó un objeto de cada una, y le dio el repositorio al constructor del servicio.'),
      limit: B('Reading `ClubConfig` you no longer know which beans there are. That is the price of not writing them one by one: the list is spread over the classes.', 'Leyendo `ClubConfig` ya no sabés qué beans hay. Es el precio de no escribirlos uno por uno: la lista queda repartida entre las clases.'),
    },
    {
      title: B('What they are called', 'Cómo se llaman'),
      text: B('There is no method to take the name from. Compare the annotation on `MemberService` with the one on `BookingService`, which carries a text. The experiment prints each class and the name of its bean.', 'No hay un método del que sacar el nombre. Compará la anotación de `MemberService` con la de `BookingService`, que trae un texto. El experimento escribe cada clase y el nombre de su bean.'),
      open: ['InMemoryMemberRepository.java', 'MemberService.java', 'BookingService.java'],
      predict: B('The first class implements `MemberRepository`. Will its bean be named after the interface or after the class?', 'La primera clase implementa `MemberRepository`. ¿Su bean va a tomar el nombre de la interfaz o el de la clase?'),
      scene: 0,
      run: 'beanNames',
      see: [T('After the class, with its first letter in lower case. The third one takes the name written in its annotation.', 'El de la clase, con la primera letra en minúscula. El tercero tiene el nombre de su anotación.', 'InMemoryMemberRepository -> inMemoryMemberRepository', 'MemberService -> memberService', 'BookingService -> frontDesk')],
      why: B('The container builds the name from the class that it found. If the annotation brings one, as in `@Service("frontDesk")`, it uses that one.', 'El contenedor arma el nombre a partir de la clase que encontró. Si la anotación trae uno, como en `@Service("frontDesk")`, usa ese.'),
      limit: B('If the name of the class starts with two capital letters, it stays as it is: the bean of a class `URLReader` is called `URLReader`.', 'Si el nombre de la clase empieza con dos mayúsculas, queda como está: el bean de una clase `URLReader` se llama `URLReader`.'),
    },
    {
      title: B('The same annotation, somewhere else', 'La misma anotación, en otro lugar'),
      text: B('`SetupConfig` has the same two annotations as `ClubConfig`, but it is in the package `club.lab09.setup`. The experiment starts a container with it and lists your beans.', '`SetupConfig` tiene las mismas dos anotaciones que `ClubConfig`, pero está en el paquete `club.lab09.setup`. El experimento arranca un contenedor con ella y lista tus beans.'),
      open: ['SetupConfig.java', 'ClubConfig.java'],
      predict: B('Will it find the classes of `club.lab09.app`? And if it does not, will it fail?', '¿Va a encontrar las clases de `club.lab09.app`? Y si no las encuentra, ¿va a fallar?'),
      scene: 1,
      run: 'scanFromSetup',
      see: [T('It starts without a complaint, and your only bean is the configuration.', 'Arranca sin quejarse, y el único bean tuyo es la configuración.', '[setupConfig]')],
      why: B('With no package written, the scan starts from the package of the class that has `@ComponentScan`, and goes down. `app` is not inside `setup`.', 'Si no se escribe ningún paquete, el recorrido sale del paquete de la clase que tiene `@ComponentScan`, y baja. `app` no está adentro de `setup`.'),
      limit: B('It did not fail because nobody asked for a bean that was missing. In an application, the error appears later and somewhere else, when one is needed.', 'No falló porque nadie pidió un bean de los que faltan. En una aplicación, el error aparece después y en otro lado, cuando alguno hace falta.'),
      change: {
        text: B('In `SetupConfig`, write `@ComponentScan(basePackages = "club.lab09.app")` and run it again.', 'En `SetupConfig`, escribí `@ComponentScan(basePackages = "club.lab09.app")` y volvé a correr.'),
        result: B('The list has `setupConfig` and seven more names, and it ends with `FAILED` because the assertion expects only one.', 'La lista tiene `setupConfig` y siete nombres más, y termina con `FAILED` porque la aserción espera uno solo.'),
        covered: 'scanNamedPackage',
      },
    },
    {
      title: B('One drawer and nothing else', 'Un cajón y nada más'),
      text: B('`MembersConfig`, at the end of the test class, writes a package that is further down: `club.lab09.app.members`.', '`MembersConfig`, al final de la clase de test, escribe un paquete que está más abajo: `club.lab09.app.members`.'),
      open: ['ComponentScanningTest.java'],
      predict: B('Look at the classes in each package of the drawing. Which ones will have a bean in the list?', 'Mirá las clases de cada paquete del dibujo. ¿Cuáles van a tener un bean en la lista?'),
      scene: 1,
      beside: { scene: 1 },
      run: 'scanOnePackage',
      see: [T('The two marked classes of that package.', 'Las dos clases marcadas de ese paquete.', '[inMemoryMemberRepository, memberService]')],
      why: B('The base package is where the scan starts, not a filter over everything. The scan does not look at what is above it or beside it.', 'El paquete base es de dónde sale el recorrido, no un filtro sobre todo lo que hay: lo que está arriba o al lado no se mira.'),
      limit: B('The experiment leaves out of the list the beans of Spring and the configuration class of the test itself. They are in the container too.', 'El experimento deja afuera de la lista los beans de Spring y la clase de configuración del propio test. También están en el contenedor.'),
    },
    {
      title: B('What is inside a mark', 'Qué hay adentro de una marca'),
      text: B('An annotation is also written in a file, and it can have other annotations on top. The experiment asks four Spring annotations whether they have `@Component`. In your IDE, open `@Service` with Ctrl or Cmd and a click on it.', 'Una anotación también se escribe en un archivo, y puede tener otras anotaciones arriba. El experimento les pregunta a cuatro anotaciones de Spring si tienen `@Component`. En tu IDE, abrí `@Service` con Ctrl o Cmd y un clic encima.'),
      open: ['ComponentScanningTest.java'],
      predict: B('Is `@Configuration`, the annotation of the class where the recipes are written, in the same family as `@Service`?', '¿`@Configuration`, la anotación de la clase donde se escriben las recetas, es de la misma familia que `@Service`?'),
      scene: 2,
      run: 'stereotypes',
      see: [
        T('All four have it.', 'Las cuatro lo tienen.', '@Service has @Component? true', '@Repository has @Component? true', '@Controller has @Component? true', '@Configuration has @Component? true'),
        I('Over `public @interface Service` there is a line that says `@Component`.', 'Arriba de `public @interface Service` hay una línea que dice `@Component`.'),
      ],
      why: B('`@Service`, `@Repository` and `@Controller` are `@Component` with the name of a layer: the rules of the club, the data and the web. For the scan they are all the same.', '`@Service`, `@Repository` y `@Controller` son `@Component` con el nombre de una capa: las reglas del club, los datos y la web. Para el recorrido son todas iguales.'),
      limit: B('They are the same for the scan, but not for all of Spring: other parts do look at the name. `@Repository`, for example, is the mark that lets Spring translate the errors of the database.', 'Iguales para el recorrido, no para todo Spring: otras partes sí miran el nombre. `@Repository`, por ejemplo, es la marca que le permite a Spring traducir los errores de la base de datos.'),
    },
    {
      title: B('A mark of your own', 'Una marca propia'),
      text: B('`FeeService` has no Spring annotation: it has `@ClubService`, which is a file of the club. Open both and follow the marks upwards.', '`FeeService` no tiene ninguna anotación de Spring: tiene `@ClubService`, que es un archivo del club. Abrí los dos y seguí las marcas hacia arriba.'),
      open: ['FeeService.java', 'ClubService.java'],
      predict: B('`@ClubService` does not have `@Component` on top. Will the scan find `FeeService` anyway?', '`@ClubService` no tiene `@Component` arriba. ¿El recorrido va a encontrar igual a `FeeService`?'),
      scene: 2,
      run: 'ownAnnotation',
      see: [T('No, but it has `@Service`, and that is enough.', 'No lo tiene, tiene `@Service`, y con eso alcanza.', '@ClubService has @Component? false', '@ClubService has @Service? true', 'FeeService? true')],
      why: B('The container follows the annotations of each annotation. From `@ClubService` it gets to `@Service`, and from there to `@Component`. An annotation that is put on top of another one is called a meta-annotation.', 'El contenedor sigue las anotaciones de cada anotación. De `@ClubService` llega a `@Service`, y de ahí a `@Component`. A una anotación que se pone arriba de otra se la llama meta anotación.'),
      limit: B('A mark of your own is useful when many classes repeat the same group of annotations. For a single one, `@Service` says the same and everybody knows it.', 'Una marca propia sirve cuando muchas clases repiten el mismo grupo de anotaciones. Para una sola, `@Service` dice lo mismo y todo el mundo la conoce.'),
      change: {
        text: B('In `ClubService`, delete the line that says `@Service` and run it again.', 'En `ClubService`, borrá la línea que dice `@Service` y volvé a correr.'),
        result: B('The last two answers become `false`, and it ends with `FAILED`. `FeeService` still has its annotation, but it no longer leads to `@Component`.', 'Las dos últimas respuestas pasan a `false`, y termina con `FAILED`. `FeeService` sigue teniendo su anotación, pero ya no lleva a `@Component`.'),
        covered: 'markWithoutStereotype',
      },
    },
    {
      title: B('A class that you cannot mark', 'Una clase que no podés marcar'),
      text: B('To know what day it is, `BookingService` asks for a `Clock`, a Java class. `ClockConfig` gives it with a `@Bean` method, and nobody names `ClockConfig` in `ClubConfig`.', 'Para saber qué día es, `BookingService` pide un `Clock`, una clase de Java. `ClockConfig` lo da con un método `@Bean`, y en `ClubConfig` nadie nombra a `ClockConfig`.'),
      open: ['ClockConfig.java', 'BookingService.java'],
      predict: B('How does the container get to know about `ClockConfig`?', '¿Cómo se entera el contenedor de que existe `ClockConfig`?'),
      scene: 2,
      run: 'libraryClass',
      see: [T('`Clock` has no mark and there is a clock all the same. The booking uses it.', '`Clock` no tiene marca y hay un reloj igual. La reserva lo usa.', 'Clock has @Component? false', 'Is there a clock? true', 'Court 1, 2026-03-14')],
      why: B('The scan found `ClockConfig`, because `@Configuration` is a mark, and the container called its method. The bean is declared by a method of yours, so the class did not have to be touched.', 'El recorrido encontró a `ClockConfig`, porque `@Configuration` es una marca, y el contenedor llamó a su método. El bean lo declara un método tuyo, así que no hizo falta tocar la clase.'),
      limit: B('The method also works for a class of yours, when you want to decide how it is created. This clock, for example, is always on the same day: that decision is in the method.', 'El método también sirve para una clase tuya, cuando querés decidir cómo se crea. Este reloj, por ejemplo, está siempre en el mismo día: esa decisión está en el método.'),
    },
  ],

  takeaway: B(
    'With component scanning you mark the class and the container finds it, from the base package down. The mark is `@Component`, or a stereotype that has it on top, such as `@Service`. What you write, you mark; what you cannot annotate, you declare with a `@Bean` method.',
    'Con component scanning marcás la clase y el contenedor la encuentra, del paquete base para abajo. La marca es `@Component`, o un stereotype que lo tiene arriba, como `@Service`. Lo que escribís, lo marcás; lo que no podés anotar, lo declarás con un método `@Bean`.',
  ),

  source: ['Spring Framework 5.3 · Classpath scanning and managed components', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-classpath-scanning'],

  changed: {
    since: '6.1',
    text: B('This matters if an annotation of your own accepts the name of the bean. Since Spring Framework 6.1, its attribute has to say with `@AliasFor` that it stands for the one in `@Component`. An attribute that is only called `value` still works, but that way is deprecated.', 'Importa si una anotación tuya acepta el nombre del bean. Desde Spring Framework 6.1, su atributo tiene que decir con `@AliasFor` que es el de `@Component`; que se llame `value` todavía funciona, pero está marcado como obsoleto.'),
    source: ['Spring Framework 6.1 · Release notes', 'https://github.com/spring-projects/spring-framework/wiki/Spring-Framework-6.1-Release-Notes'],
  },

  terms: [
    {
      id: 'component-scanning',
      short: B('The container goes through packages, looks for the classes that have a mark, and creates a bean for each one.', 'El contenedor recorre paquetes, busca las clases que tienen una marca, y crea un bean por cada una.'),
      more: B('You ask for it with `@ComponentScan`. It starts from the packages of `basePackages` or, if there are none, from the package of the class that has the annotation, and goes down from there.', 'Se pide con `@ComponentScan`. Sale de los paquetes de `basePackages` o, si no hay ninguno, del paquete de la clase que tiene la anotación, y desde ahí baja.'),
      match: { en: ['component scanning', '@ComponentScan'], es: ['component scanning', '@ComponentScan'] },
      see: ['stereotype', 'bean', 'bean-method'],
      scene: 1,
    },
    {
      id: 'stereotype',
      short: B('An annotation that says what role a class has, and that makes component scanning find it: `@Component`, `@Service`, `@Repository`, `@Controller`.', 'Una anotación que dice qué papel cumple una clase, y que hace que component scanning la encuentre: `@Component`, `@Service`, `@Repository`, `@Controller`.'),
      more: B('`@Component` is the general one. The others have it on top and name a layer: the services, the access to data and the web. You can make one of your own in the same way.', '`@Component` es el general. Los demás lo tienen arriba y nombran una capa: los servicios, el acceso a datos y la web. De la misma manera podés hacer uno propio.'),
      match: { en: ['stereotype', 'stereotypes', '@Component', '@Service', '@Repository'], es: ['stereotype', 'stereotypes', '@Component', '@Service', '@Repository'] },
      see: ['component-scanning', 'annotation'],
      scene: 2,
    },
    {
      id: 'annotation',
      short: B('A note that is written on a class, a method or a field, with an `@` in front. It does nothing by itself: it is there for whoever reads it.', 'Una nota que se escribe sobre una clase, un método o un campo, con una `@` adelante. No hace nada sola: está para quien la lea.'),
      more: B('The container reads the Spring annotations at startup. An annotation can have others on top, which are called meta-annotations: that is how `@Service` is also a `@Component`.', 'El contenedor lee las de Spring al arrancar. Una anotación puede tener otras arriba, que se llaman meta anotaciones: así es como `@Service` también es un `@Component`.'),
      match: { en: ['annotation', 'annotations'], es: ['anotación', 'anotaciones'] },
      see: ['stereotype', 'component-scanning'],
      scene: 0,
    },
  ],

  quiz: [
    Q(
      B('What does a class of yours need for component scanning to turn it into a bean?', '¿Qué necesita una clase tuya para que component scanning la convierta en un bean?'),
      [
        B('A stereotype, and to be in a package that the scan goes through', 'Un stereotype, y estar en un paquete por el que pasa el recorrido'),
        B('A stereotype, and it does not matter in which package the class is', 'Un stereotype, y no importa en qué paquete esté la clase'),
        B('To be in a package that the scan goes through, marked or not', 'Estar en un paquete por el que pasa el recorrido, con marca o sin ella'),
      ],
      0,
      B('It needs the two things. The scan only opens the base package and what is inside it, and there it only takes the classes with `@Component` or with an annotation that has it on top.', 'Necesita las dos cosas. El recorrido solo abre el paquete base y lo que tiene adentro, y ahí solo toma las clases con `@Component` o con una anotación que lo tenga arriba.'),
      [
        null,
        B('In the experiment `scanFromSetup` the classes of the club had their marks, and not one of them was a bean.', 'En el experimento `scanFromSetup` las clases del club tenían sus marcas, y ninguna de ellas fue un bean.'),
        B('`WaitingList` was in an opened package, and the experiment `scanFromHere` answered `false` for it.', '`WaitingList` estaba en un paquete que se abrió, y para ella el experimento `scanFromHere` contestó `false`.'),
      ],
      tip(
        2,
        at('On Mondays the club washes the shirts that have a yellow label. Whoever does it opens the lockers of the changing room, one by one. Shirt 7 has its label.', 'Los lunes el club lava las camisetas que tienen una etiqueta amarilla. Quien se ocupa abre los armarios del vestuario, uno por uno. La camiseta 7 tiene su etiqueta.', { room: P.L(40, 50, 360, 100), rname: P.X(220, 40, ['changing room', 'vestuario'], 'dim'), s1: P.R(65, 87, ['7, with label', '7, con etiqueta'], 'gold', 145) }),
        at('In another locker is shirt 9, with no label. And shirt 10, with its label on, stayed in the car of Bruno.', 'En otro armario está la camiseta 9, sin etiqueta. Y la camiseta 10, con su etiqueta puesta, quedó en el auto de Bruno.', { s2: P.R(230, 87, ['9, no label', '9, sin etiqueta'], '', 145), car: P.L(440, 50, 170, 100), cname: P.X(525, 40, ['the car', 'el auto'], 'dim'), s3: P.R(452, 87, ['10, with label', '10, con etiqueta'], 'gold', 146), ...P.Q(['Which ones are clean on Tuesday?', '¿Cuáles están limpias el martes?'], 'hot', 195) }),
        at('Only the 7. The 9 was seen and left, and nobody looked in the car. The label is the stereotype, and the changing room is the base package.', 'Solo la 7. A la 9 la vieron y la dejaron, y en el auto no miró nadie. La etiqueta es el stereotype, y el vestuario es el paquete base.', { s1: P.R(65, 87, ['7, with label', '7, con etiqueta'], 'ok', 145), s2: P.R(230, 87, ['9, no label', '9, sin etiqueta'], 'dim', 145), s3: P.R(452, 87, ['10, with label', '10, con etiqueta'], 'dim', 146), ...P.Q(['the label, and in the right place', 'la etiqueta, y en el lugar que se revisa'], 'ok', 195) }),
      ),
    ),
    Q(
      B('A configuration class in the package `club.setup` has `@ComponentScan`, with nothing between parentheses. The marked services are in `club.app`. What does the container find?', 'Una clase de configuración del paquete `club.setup` tiene `@ComponentScan`, sin nada entre paréntesis. Los servicios marcados están en `club.app`. ¿Qué encuentra el contenedor?'),
      [
        B('None of the services, because it starts from `club.setup` and goes down', 'Ninguno de los servicios, porque sale de `club.setup` y de ahí baja'),
        B('All of the services, because it starts from `club`, which is above both', 'Todos los servicios, porque sale de `club`, que está arriba de los dos'),
        B('All of the services, because with no package it goes through the whole project', 'Todos los servicios, porque sin un paquete recorre el proyecto entero'),
      ],
      0,
      B('With no package written, the package of the class with the annotation counts. To reach the services, you write `basePackages = "club.app"` or move the class to a package that is above them.', 'Si no se escribe ningún paquete, vale el de la clase que tiene la anotación. Para llegar a los servicios, escribís `basePackages = "club.app"` o movés la clase a un paquete que esté arriba de ellos.'),
      [
        null,
        B('The scan never goes up. For it to start from `club`, somebody has to write that package, or the class has to be in it.', 'El recorrido nunca sube. Para que salga de `club`, alguien tiene que escribir ese paquete, o la clase tiene que estar ahí.'),
        B('Leaving the package out does not remove the limit: it sets one by default, which depends on where the class is.', 'No escribir el paquete no saca el límite: pone uno por defecto, que depende de dónde está la clase.'),
      ],
      tip(
        2,
        at('The club has two buildings, side by side. Each one has a ground floor and a basement.', 'El club tiene dos edificios, uno al lado del otro. Cada uno tiene una planta baja y un sótano.', { a0: P.B(60, 40, 200, 50, ['Office', 'Oficina']), a1: P.B(60, 100, 200, 50, ['basement', 'sótano']), b0: P.B(380, 40, 200, 50, ['Gym', 'Gimnasio']), b1: P.B(380, 100, 200, 50, ['basement', 'sótano']) }),
        at('The painter gets an order that says only: start where you are standing, and work your way down. The painter is standing in the office.', 'A quien va a pintar le dan una orden que dice solamente: empezá por donde estás, y seguí para abajo. En ese momento está en la oficina.', { a0: P.B(60, 40, 200, 50, ['Office', 'Oficina'], 'hot', ['the painter is here', 'quien pinta está acá']), go: P.A(280, 65, 280, 140, 'hot'), ...P.Q(['What is painted at the end of the day?', '¿Qué queda pintado al final del día?'], 'hot', 195) }),
        at('The office and its basement. For the gym, the order had to name it. Whoever paints is the scan, and where they stand is the package of the configuration class.', 'La oficina y su sótano. Para el gimnasio, la orden lo tenía que nombrar. Quien pinta es el recorrido, y el lugar de donde sale es el paquete de la clase de configuración.', { a0: P.B(60, 40, 200, 50, ['Office', 'Oficina'], 'ok'), a1: P.B(60, 100, 200, 50, ['basement', 'sótano'], 'ok'), b0: P.B(380, 40, 200, 50, ['Gym', 'Gimnasio'], 'dim'), b1: P.B(380, 100, 200, 50, ['basement', 'sótano'], 'dim'), ...P.Q(['downwards, not sideways', 'para abajo, no para el costado'], 'ok', 195) }),
      ),
    ),
    Q(
      B('You want a bean of a class that comes in a library, and you cannot change its code. What do you do?', 'Querés un bean de una clase que viene en una biblioteca, y no podés cambiar su código. ¿Qué hacés?'),
      [
        B('Add the package of the library to `basePackages`, so that the scan finds it', 'Agregás el paquete de la biblioteca a `basePackages`, para que el recorrido la encuentre'),
        B('Write a `@Bean` method that creates the object and returns it', 'Escribís un método `@Bean` que crea el objeto y lo devuelve'),
        B('Write `@Component` over the field of your class that is going to use it', 'Escribís `@Component` arriba del campo de tu clase que la va a usar'),
      ],
      1,
      B('The method is yours, so the annotation goes on the method and the class is not touched. That is what `ClockConfig` does with the `Clock` of Java.', 'El método es tuyo, así que la anotación va en el método y la clase no se toca. Eso hace `ClockConfig` con el `Clock` de Java.'),
      [
        B('The scan would get there, but it only takes marked classes, and this one has no mark. `WaitingList` was in an opened package too.', 'El recorrido llegaría, pero solo toma clases marcadas, y esta no tiene marca. `WaitingList` también estaba en un paquete que se abrió.'),
        null,
        B('`@Component` goes on a class, and marks that class. On a field, it does not even compile.', '`@Component` va sobre una clase, y marca esa clase. Sobre un campo, ni siquiera compila.'),
      ],
      tip(
        2,
        at('The club puts a sticker on each thing it owns. At the end of the year, whatever has a sticker goes on the inventory.', 'El club le pega una etiqueta a cada cosa que tiene. A fin de año, lo que tiene etiqueta entra al inventario.', { t1: P.B(40, 60, 150, 60, ['Table', 'Mesa'], 'ok', ['with a sticker', 'con etiqueta']), a1: P.A(200, 90, 390, 90), inv: P.L(400, 40, 200, 110), iname: P.X(500, 32, ['inventory', 'inventario'], 'dim'), r1: P.R(420, 55, ['table', 'mesa'], 'gold', 160) }),
        at('This year there is a piano on loan. It also has to be on the inventory, but nothing can be stuck on it.', 'Este año hay un piano prestado. También tiene que figurar en el inventario, pero no se le puede pegar nada.', { t2: P.B(40, 130, 150, 50, ['Piano', 'Piano'], 'hot', ['do not touch', 'no tocar']), ...P.Q(['How does the piano get on the list?', '¿Cómo entra el piano en la lista?'], 'hot', 207) }),
        at('Somebody writes a line by hand: one piano. The piano is not touched, and it is on the list like the table. The line written by hand is the method, and the sticker is the stereotype.', 'Alguien escribe un renglón a mano: un piano. Al piano no se lo toca, y figura en la lista igual que la mesa. El renglón escrito a mano es el método, y la etiqueta es el stereotype.', { r2: P.R(420, 95, ['piano, by hand', 'piano, a mano'], 'ok', 160), ...P.Q(['what cannot be marked is declared', 'lo que no se puede marcar se declara'], 'ok', 207) }),
      ),
    ),
  ],
}));

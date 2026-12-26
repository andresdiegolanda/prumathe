/* 01 Who creates the objects: a class that creates what it needs is tied to it; a class that declares
   it can receive another one. The container creates the objects and connects them, from a class
   with one recipe for each bean. */
SPRING_LESSON('who-creates-objects', ({ B, M, F, Q, T, I, tip, at, P, svg, box, label, arrow, fig }) => ({
  intro: B('Stop creating what you need. Say what it is, and let somebody give it to you.', 'Dejá de crear lo que necesitás. Decí qué es, y que alguien te lo dé.'),

  scenes: [
    F(
      B('A class that creates what it needs', 'Una clase que crea lo que necesita'),
      [
        M('To greet a member, this service needs a repository that finds them. It creates it itself: the `new` is inside the class.', 'Para saludar a un socio, este servicio necesita un repositorio que lo encuentre. Lo crea él mismo: el `new` está adentro de la clase.', { mark: ['tied:2', 'tied:3'], at: 'tied' }),
        M('So each service that is created brings its own repository, and always of the class that is written there.', 'Entonces cada servicio que se crea trae su propio repositorio, y siempre de la clase que está escrita ahí.', { go: ['new', 'tied:3', 'slot'], add: [['object', 'own', 430, 268, 230, 'repository', 'InMemoryMemberRepository'], ['arrow', 545, 192, 545, 264, 'orange'], ['text', 557, 232, 'new', 11.5, 'orange', 'start']], at: 'own' }),
        M('Now a test wants another repository, one that answers Zoe for any number. There is no way in: nobody asked for it, and the class already chose for everybody.', 'Ahora un test quiere otro repositorio, uno que contesta Zoe para cualquier número. No hay por dónde entrar: nadie lo pidió, y la clase ya eligió por todos.', { go: ['onlyZoe', 'zoe', [345, 326], 'red'], add: [['cross', 362, 326, 12]], mark: ['zoe'], at: 'zoe' }),
      ],
      B('A class that creates what it needs is tied to it: to give it another repository, you have to open the class and change it.', 'Una clase que crea lo que necesita queda atada a eso: para darle otro repositorio, hay que abrir la clase y cambiarla.'),
    ),
    F(
      B('The container creates and connects', 'El contenedor crea y conecta'),
      [
        M('This other service creates nothing. Its constructor says what it needs: some `MemberRepository`. That is its dependency.', 'Este otro servicio no crea nada. Su constructor dice lo que necesita: algún `MemberRepository`. Esa es su dependencia.', { mark: ['member:2', 'member:3'], at: 'member' }),
        M('A configuration class holds the recipes, one for each object. Each recipe is a method: it says how to create that object, and what it asks for.', 'Una clase de configuración tiene las recetas, una por objeto. Cada receta es un método: dice cómo crear ese objeto, y qué pide.', { mark: ['config'], at: 'config' }),
        M('At startup, the container, which in your code is an `ApplicationContext`, reads the recipes and creates the repository, which asks for nothing. An object that the container creates and connects is a bean; this one, besides, it keeps.', 'Al arrancar, el contenedor, que en tu código es un `ApplicationContext`, lee las recetas y crea el repositorio, que no pide nada. Un objeto que el contenedor crea y conecta es un bean; a este, además, lo guarda.', { go: ['memberRepository', 'config:2', 'slot-repository', 'green'], add: [['bean', 'repository', 450, 140, 230, 'memberRepository', 'InMemoryMemberRepository']], at: 'repository' }),
        M('Then it creates the service and gives it that repository through the constructor. That is dependency injection, or inversion of control: the class no longer decides.', 'Después crea el servicio y le da ese repositorio por el constructor. Eso es la inyección de dependencias, o inversión de control: ya no decide la clase.', { go: ['memberRepository', 'repository', 'slot-service', 'green'], add: [['bean', 'service', 450, 284, 230, 'memberService', 'MemberService'], ['inject', 565, 199, 565, 281, B('injection', 'inyección')]], at: 'service' }),
      ],
      B('The class says what it needs, and somebody else gives it. The container does it for you, but the idea works without it: you can also do it by hand, with two `new`.', 'La clase dice qué necesita, y otro se lo da. El contenedor lo hace por vos, pero la idea funciona sin él: también lo podés hacer a mano, con dos `new`.'),
    ),
    F(
      B('Another repository, the same service', 'Otro repositorio, el mismo servicio'),
      [
        M('A test brings another configuration. It has the same two beans, but its recipe for the repository is another one: it answers Zoe for any number.', 'Un test trae otra configuración. Tiene los mismos dos beans, pero su receta del repositorio es otra: contesta Zoe para cualquier número.', { mark: ['config:3'], at: 'config' }),
        M('The container followed that recipe: it created this repository and gave it to the service. `MemberService` is the same class, with not one letter changed.', 'El contenedor siguió esa receta: creó este repositorio y se lo dio al servicio. `MemberService` es la misma clase, sin una letra cambiada.', { go: ['memberRepository', 'config:3', 'repository', 'green'], mark: ['repository', 'member'], at: 'member' }),
        M('The test calls `greet`. The service asks the repository that it was given, and does not know which one it is.', 'El test llama a `greet`. El servicio le pregunta al repositorio que le dieron, y no sabe cuál es.', { go: ['greet(1)', 'test', 'service', 'purple'], mark: ['service'], at: 'service' }),
        M('The answer is `Hello, Zoe`. With the other recipe it was `Hello, Ana`, and the service did exactly the same.', 'La respuesta es `Hello, Zoe`. Con la otra receta era `Hello, Ana`, y el servicio hizo exactamente lo mismo.', { go: ['Hello, Zoe', 'service', 'out', 'green'], add: [['chip', 41, 411, 'Hello, Zoe', 'mint']], mark: ['out'], at: 'out' }),
      ],
      B('It can be changed because `MemberService` asks for the interface. If its constructor asked for `InMemoryMemberRepository`, only that class and its subclasses would fit, and the repository of the test would not.', 'Se puede cambiar porque `MemberService` pide la interfaz. Si su constructor pidiera `InMemoryMemberRepository`, solo entrarían esa clase y sus subclases, y el repositorio del test no.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('The service creates its own repository.', 'El servicio crea su propio repositorio.'),
      t('The service asks; the container gives.', 'El servicio pide; el contenedor da.'),
      t('One recipe changes; the service does not.', 'Cambia una receta; el servicio no.'),
    ];
    let s = k.heading(t('WHO CREATES THE OBJECTS', 'QUIÉN CREA LOS OBJETOS'), claims[step]) + k.moment(step === 2 ? 'call' : 'start');

    if (step === 0) {
      s += k.code('tied', 35, 100, 290, 'TiedMemberService.java', ['class TiedMemberService {', '  MemberRepository repository =', '      new InMemoryMemberRepository();', '', '  String greet(int id) { ... }', '}'], {
        info: t('A service that creates its repository. To use another one, you change this class.', 'Un servicio que crea su repositorio. Para usar otro, cambiás esta clase.'),
        lines: { 3: t('The decision is written here: always this class.', 'La decisión está escrita acá: siempre esta clase.') },
      });
      s += k.zone(385, 92, 340, 262, t('NO CONTAINER HERE', 'ACÁ NO HAY CONTENEDOR'));
      s += k.object('service', 430, 134, 230, 'service', 'TiedMemberService', { info: t('An object that your code creates with new.', 'Un objeto que crea tu código con new.') });
      s += k.object('slot', 430, 268, 230, t('its repository', 'su repositorio'), '', { state: 'ghost', tag: '', info: t('The place of the repository that the service is about to create.', 'El lugar del repositorio que el servicio está por crear.') });
      s += k.object('zoe', 35, 298, 230, 'onlyZoe', 'id -> new Member(id, "Zoe")', { info: t('Another repository, for a test: it answers Zoe for any number.', 'Otro repositorio, para un test: contesta Zoe para cualquier número.') });
      s += k.route([[269, 326], [344, 326]], C.red, true);
      s += k.txt(35, 398, t('A test has another repository, and nowhere to put it.', 'Un test tiene otro repositorio, y ningún lugar donde ponerlo.'), 13, C.muted);
      return s;
    }

    const member = () => k.code('member', 35, 238, 290, 'MemberService.java', ['class MemberService {', '  MemberService(', '      MemberRepository repository) {', '    this.repository = repository;', '  }', '}'], {
      info: t('A service that declares what it needs in its constructor. There is not one new.', 'Un servicio que declara lo que necesita en su constructor. No hay ni un new.'),
    });
    const by = step === 1 ? k.value('by', 'container') : 'container';
    if (step === 1) k.toggle('by', 'Who gives', 'Quién da', [['container', 'The container', 'El contenedor'], ['hand', 'You, with new', 'Vos, con new']], by);
    if (by === 'hand') {
      s = k.heading(t('WHO CREATES THE OBJECTS', 'QUIÉN CREA LOS OBJETOS'), t('The service asks; you give, by hand.', 'El servicio pide; vos le das, a mano.')) + k.moment('start');
      s += k.code('config', 35, 96, 290, t('Your code', 'Tu código'), ['repository =', '    new InMemoryMemberRepository();', 'service =', '    new MemberService(repository);'], {
        info: t('Whoever creates the service passes the repository to it: another one fits in the same place.', 'Quien crea el servicio le pasa el repositorio: en el mismo lugar entra otro.'),
      });
      s += member();
      s += k.zone(385, 92, 340, 316, t('NO CONTAINER HERE', 'ACÁ NO HAY CONTENEDOR'));
      s += k.line(329, 155, 381, 155, C.orange);
      s += k.object('repository', 450, 140, 230, 'repository', 'InMemoryMemberRepository', { info: t('It goes first, because the service needs it. It is not a bean: your code created it.', 'Va primero, porque el servicio lo necesita. No es un bean: lo creó tu código.') });
      s += k.object('service', 450, 284, 230, 'service', 'MemberService', { info: t('The same class as with the container. It is not a bean: your code created it.', 'La misma clase que con el contenedor. No es un bean: lo creó tu código.') });
      s += k.inject(565, 199, 565, 273, { label: t('injection', 'inyección'), color: C.orange });
      return s;
    }

    const which = step === 2 ? k.value('which', 'zoe') : 'memory';
    const zoe = which === 'zoe';
    s += k.container('container', 385, 108, 340, 300);
    if (step === 1) {
      s += k.code('config', 35, 96, 290, 'ClubConfig.java', ['@Bean', 'MemberRepository memberRepository()', '@Bean', 'MemberService memberService(', '    MemberRepository repository)'], {
        info: t('The configuration, shortened: two methods, the recipe of each object. The lab shows the whole class.', 'La configuración, abreviada: dos métodos, la receta de cada objeto. El laboratorio muestra la clase entera.'),
        lines: { 5: t('What the service asks for: the container looks for a bean of this type and passes it.', 'Lo que pide el servicio: el contenedor busca un bean de este tipo y lo pasa.') },
      });
      s += member();
      s += k.line(329, 155, 381, 155, C.orange);
      s += k.bean('slot-repository', 450, 140, 230, t('first', 'primero'), '', { state: 'ghost', info: t('The repository goes first, because the service needs it.', 'El repositorio va primero, porque el servicio lo necesita.') });
      s += k.bean('slot-service', 450, 284, 230, t('then', 'después'), '', { state: 'ghost', info: t('The service is created when what it needs already exists.', 'El servicio se crea cuando ya existe lo que necesita.') });
      return s;
    }

    s += k.code('config', 35, 96, 290, zoe ? 'TestClubConfig' : 'ClubConfig.java', ['@Bean', 'MemberRepository memberRepository() {', zoe ? '  return id -> new Member(id, "Zoe");' : '  return new InMemoryMemberRepository();', '}'], {
      size: 11.5,
      mark: [3],
      info: t('The recipe of the repository in this configuration. The one of the service is the same in both.', 'La receta del repositorio en esta configuración. La del servicio es igual en las dos.'),
    });
    s += k.code('member', 35, 214, 290, 'MemberService.java', ['class MemberService {', t('  // not one letter changed', '  // ni una letra cambiada'), '}'], { info: t('The same class with one recipe and with the other.', 'La misma clase con una receta y con la otra.') });
    s += k.line(329, 155, 381, 155, C.orange);
    s += k.bean('repository', 450, 140, 230, 'memberRepository', zoe ? 'id -> new Member(...)' : 'InMemoryMemberRepository', { info: zoe ? t('The repository of the test: it answers Zoe for any number.', 'El repositorio del test: contesta Zoe para cualquier número.') : t('The repository of the application: 1 is Ana, and 2 is Bruno.', 'El repositorio de la aplicación: 1 es Ana, y 2 es Bruno.') });
    s += k.bean('service', 450, 306, 230, 'memberService', 'MemberService', { info: t('It calls the repository that it was given. It never says new.', 'Llama al repositorio que le dieron. Nunca dice new.') });
    s += k.inject(565, 199, 565, 303, { label: t('injection', 'inyección') });
    s += k.caller('test', 35, 316, 150, t('a test', 'un test'), 'greet(1)', { info: t('Who calls. It asks the container for the service, and calls it.', 'Quien llama. Le pide el servicio al contenedor, y lo llama.') });
    s += k.call(189, 341, 444, 341);
    s += k.output('out', 35, 388, 290, 'TERMINAL', [k.state.which === undefined ? '' : zoe ? 'Hello, Zoe' : 'Hello, Ana'], { info: t('What the test prints.', 'Lo que imprime el test.') });
    k.toggle('which', 'Configuration', 'Configuración', [['memory', 'ClubConfig', 'ClubConfig'], ['zoe', 'TestClubConfig', 'TestClubConfig']], which);
    return s;
  },

  experiment: B('In the second scene, give the repository yourself: the service stays the same. In the third one, change the configuration. Which boxes change, and which one stays the same?', 'En la segunda escena, dale vos el repositorio: el servicio queda igual. En la tercera, cambiá la configuración. ¿Qué cajas cambian, y cuál queda igual?'),

  lab: [
    {
      title: B('The service that creates its own', 'El servicio que crea el suyo'),
      text: B('Open `TiedMemberService` and look for the `new`. The experiment creates two services, and asks each one for its repository.', 'Abrí `TiedMemberService` y buscá el `new`. El experimento crea dos servicios, y le pide a cada uno su repositorio.'),
      open: ['TiedMemberService.java', 'InMemoryMemberRepository.java'],
      predict: B('Two services: one repository for both, or one for each?', 'Dos servicios: ¿un repositorio para los dos, o uno para cada uno?'),
      scene: 0,
      run: 'createsItsOwn',
      see: [T('The greeting, and the answer: they do not share it.', 'El saludo, y la respuesta: no lo comparten.', 'Hello, Ana', 'Same repository in both? false')],
      why: B('The `new` is inside the class, so it runs once for each service. Nobody outside took part in that decision.', 'El `new` está adentro de la clase, así que corre una vez por cada servicio. Nadie de afuera participó en esa decisión.'),
      limit: B('Two maps with two members hurt nobody. If each repository opened its own connections to a database, it would be another story.', 'Dos mapas con dos socios no molestan a nadie. Si cada repositorio abriera sus propias conexiones a una base de datos, sería otra historia.'),
    },
    {
      title: B('Give it from outside, by hand', 'Dáselo desde afuera, a mano'),
      text: B('`MemberService` asks for its repository in the constructor. Here the experiment creates both objects and connects them. There is no Spring yet.', '`MemberService` pide su repositorio en el constructor. Acá el experimento crea los dos objetos y los conecta. Todavía no hay Spring.'),
      open: ['MemberService.java', 'MemberRepository.java'],
      predict: B('Which of the two objects has to be created first, and why?', '¿Cuál de los dos objetos hay que crear primero, y por qué?'),
      scene: 1,
      run: 'withNew',
      see: [T('The same greeting as before.', 'El mismo saludo que antes.', 'Hello, Ana')],
      why: B('The repository goes first, because the constructor of the service asks for it. This is already dependency injection: the one who gives is you.', 'El repositorio va primero, porque el constructor del servicio lo pide. Esto ya es inyección de dependencias: el que da sos vos.'),
      limit: B('With two objects it is two lines. With two hundred, somebody has to keep the order and the connections up to date.', 'Con dos objetos son dos líneas. Con doscientos, alguien tiene que mantener al día el orden y las conexiones.'),
    },
    {
      title: B('Another repository, by hand', 'Otro repositorio, a mano'),
      text: B('Now the experiment gives the service a repository of one line, made for the test: whatever number you ask for, it answers Zoe.', 'Ahora el experimento le da al servicio un repositorio de una línea, hecho para el test: le pidas el número que le pidas, contesta Zoe.'),
      open: ['MemberService.java', 'WhoCreatesTest.java'],
      predict: B('What do you have to change in `MemberService` for this to work?', '¿Qué hay que cambiar en `MemberService` para que esto funcione?'),
      scene: 1,
      run: 'testRepository',
      see: [T('Another name, with the same class.', 'Otro nombre, con la misma clase.', 'Hello, Zoe')],
      why: B('Nothing. `MemberService` asks for a `MemberRepository`, which is an interface, and the one of the test is one too.', 'Nada. `MemberService` pide un `MemberRepository`, que es una interfaz, y el del test también es uno.'),
      limit: B('This proves that the service greets well with what it receives. It says nothing about the real repository.', 'Esto prueba que el servicio saluda bien con lo que recibe. No dice nada del repositorio de verdad.'),
    },
    {
      title: B('Let the container do it', 'Que lo haga el contenedor'),
      text: B('`ClubConfig` has the recipes. The experiment starts a container with it and asks for the service and the repository. In your IDE, put a breakpoint on the first `println` of this method, run it with Debug and open `service` and `repository` in the panel of variables.', '`ClubConfig` tiene las recetas. El experimento arranca un contenedor con ella y le pide el servicio y el repositorio. En tu IDE, poné un breakpoint en el primer `println` de este método, correlo con Debug y abrí `service` y `repository` en el panel de variables.'),
      open: ['ClubConfig.java', 'WhoCreatesTest.java'],
      predict: B('Is the repository that the service has inside the same object that the container gives you when you ask for it?', '¿El repositorio que el servicio tiene adentro es el mismo objeto que te da el contenedor cuando se lo pedís?'),
      scene: 1,
      run: 'withContainer',
      see: [
        T('The greeting, and yes: it is the same object.', 'El saludo, y sí: es el mismo objeto.', 'Hello, Ana', 'Is its repository the bean? true'),
        I('The field `repository` of `service` and the variable `repository` are the same object: your debugger shows the same identity number in both.', 'El campo `repository` de `service` y la variable `repository` son el mismo objeto: tu debugger muestra el mismo número de identidad en los dos.'),
      ],
      why: B('The container created the repository once, kept it, and passed it to the method that creates the service, because its parameter asks for that type.', 'El contenedor creó el repositorio una vez, lo guardó, y se lo pasó al método que crea el servicio, porque su parámetro pide ese tipo.'),
      limit: B('Here the test asks the container with `getBean` because it is outside. The classes of the club never do it: they receive what they need.', 'Acá el test le pide al contenedor con `getBean` porque está afuera. Las clases del club nunca lo hacen: reciben lo que necesitan.'),
    },
    {
      title: B('Another configuration, the same service', 'Otra configuración, el mismo servicio'),
      text: B('The test has its own configuration, `TestClubConfig`, at the end of the class. The container of this experiment starts with that one.', 'El test tiene su propia configuración, `TestClubConfig`, al final de la clase. El contenedor de este experimento arranca con esa.'),
      open: ['WhoCreatesTest.java'],
      predict: B('Who will it greet, and how many lines of the classes of the club did it take?', '¿A quién va a saludar, y cuántas líneas de las clases del club hizo falta tocar?'),
      scene: 2,
      run: 'testRepositoryInContainer',
      see: [T('Zoe, and not one line of the club changed.', 'A Zoe, y no cambió ni una línea del club.', 'Hello, Zoe')],
      why: B('Each container follows the recipes of the configuration with which it was started. The service is created in the same way in both; what it receives is different.', 'Cada contenedor sigue las recetas de la configuración con la que lo arrancaron. El servicio se crea igual en los dos; lo que recibe es distinto.'),
      limit: B('These are two separate containers. In one container with two repositories, the type alone would not be enough to know which one to give to the service.', 'Son dos contenedores separados. En un contenedor con dos repositorios, el tipo solo no alcanzaría para saber cuál darle al servicio.'),
      change: {
        text: B('Now in the configuration of the club: in `ClubConfig`, make `memberRepository` return `id -> new Member(id, "Zoe")`, and run the experiment of the previous step, `withContainer`.', 'Ahora en la configuración del club: en `ClubConfig`, hacé que `memberRepository` devuelva `id -> new Member(id, "Zoe")`, y corré el experimento del paso anterior, `withContainer`.'),
        result: B('It greets Zoe, and ends with `FAILED` because that assertion expects Ana. You changed one recipe, and `MemberService` did not notice.', 'Saluda a Zoe, y termina con `FAILED` porque esa aserción espera a Ana. Cambiaste una receta, y `MemberService` no se enteró.'),
        covered: 'testRepositoryInContainer',
      },
    },
  ],

  takeaway: B(
    'A class that creates what it needs is tied to it. With dependency injection it declares what it needs in its constructor, and somebody else gives it: you, with `new`, or the container, which creates the beans from a configuration and connects them.',
    'Una clase que crea lo que necesita queda atada a eso. Con inyección de dependencias declara en su constructor lo que necesita, y otro se lo da: vos, con `new`, o el contenedor, que crea los beans a partir de una configuración y los conecta.',
  ),

  source: ['Spring Framework 5.3 · Introduction to the Spring IoC container and beans', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-introduction'],

  terms: [
    {
      id: 'bean',
      short: B('An object that the container creates, connects with others and manages.', 'Un objeto que el contenedor crea, conecta con otros y administra.'),
      more: B('What makes it a bean is not its class, but who manages it: another object of the same class, created by your code with `new`, is not one.', 'Lo que lo hace un bean no es su clase, sino quién lo administra: otro objeto de la misma clase, que tu código creó con `new`, no lo es.'),
      match: { en: ['bean', 'beans'], es: ['bean', 'beans'] },
      see: ['container', 'configuration'],
      scene: 2,
    },
    {
      id: 'container',
      short: B('The part of Spring that reads your configuration, creates the beans, connects them and manages them.', 'La parte de Spring que lee tu configuración, crea los beans, los conecta y los administra.'),
      more: B('In your code it is an object of the type `ApplicationContext`. It is not a Docker container: they only share the word.', 'En tu código es un objeto del tipo `ApplicationContext`. No es un contenedor de Docker: solo comparten la palabra.'),
      match: { en: ['container', 'containers'], es: ['contenedor', 'contenedores'] },
      skip: { en: ['new container', 'removes that container', 'container with a JDK 17', 'the container, or your JDK', 'skips the container'], es: ['contenedor nuevo', 'Borra ese contenedor', 'contenedor con un JDK 17', 'el contenedor, o tu JDK', 'se ahorra el contenedor', 'contenedor de Docker'] },
      see: ['application-context', 'bean'],
      scene: 1,
    },
    {
      id: 'application-context',
      short: B('The interface of Spring that represents the container. The experiments create one from a configuration class and close it at the end.', 'La interfaz de Spring que representa el contenedor. Los experimentos crean uno a partir de una clase de configuración y lo cierran al final.'),
      more: B('It extends `BeanFactory`, the basic interface of the container, and adds more on top: events, messages in several languages, support for AOP and for web applications.', 'Extiende `BeanFactory`, la interfaz básica del contenedor, y le suma más cosas: eventos, mensajes en varios idiomas, soporte para AOP y para aplicaciones web.'),
      match: { en: ['ApplicationContext'], es: ['ApplicationContext'] },
      see: ['container'],
      scene: 1,
    },
    {
      id: 'dependency',
      short: B('An object that another one needs to do its job. The repository is a dependency of the service.', 'Un objeto que otro necesita para hacer su trabajo. El repositorio es una dependencia del servicio.'),
      more: B('Maven uses the same word for something else: a library that your project uses.', 'Maven usa la misma palabra para otra cosa: una biblioteca que usa tu proyecto.'),
      match: { en: ['dependency', 'dependencies'], es: ['dependencia', 'dependencias'] },
      see: ['dependency-injection'],
      scene: 0,
    },
    {
      id: 'dependency-injection',
      short: B('A class declares what it needs, for example in its constructor, and somebody else gives it when creating it.', 'Una clase declara lo que necesita, por ejemplo en su constructor, y otro se lo da al crearla.'),
      more: B('The one who gives can be you, by hand, or the container. The class does not change, and in a test it can receive something else.', 'El que da podés ser vos, a mano, o el contenedor. La clase no cambia, y en un test puede recibir otra cosa.'),
      match: { en: ['dependency injection'], es: ['inyección de dependencias'] },
      see: ['dependency', 'inversion-of-control'],
      scene: 1,
    },
    {
      id: 'inversion-of-control',
      short: B('The object does not look for what it needs, nor create it: it receives it. The decision passes from the class to whoever creates it.', 'El objeto no busca lo que necesita, ni lo crea: lo recibe. La decisión pasa de la clase a quien la crea.'),
      more: B('The documentation of Spring uses this name, IoC, and dependency injection for the same process; that is why it calls its container the IoC container.', 'La documentación de Spring usa este nombre, IoC, y el de inyección de dependencias para el mismo proceso; por eso llama a su contenedor el IoC container.'),
      match: { en: ['inversion of control', 'IoC'], es: ['inversión de control', 'IoC'] },
      see: ['dependency-injection', 'container'],
      figure: fig((t) => svg(360, 124,
        label(8, 16, t('Without it: the class decides', 'Sin ella: decide la clase'), 'gl-s') +
        box(8, 24, 110, 28, [[t('service', 'servicio'), 'gl-b']], 'gl-hot') + arrow(118, 38, 236, 38, 'gl-warn') + label(177, 33, 'new', 'gl-s gl-m', 'middle') + box(238, 24, 114, 28, [t('repository', 'repositorio')]) +
        label(8, 78, t('With it: whoever creates it decides', 'Con ella: decide quien la crea'), 'gl-s') +
        box(8, 86, 90, 28, [[t('container', 'contenedor'), 'gl-b']], 'gl-hot') + arrow(98, 100, 128, 100) + box(130, 86, 96, 28, [t('repository', 'repositorio')]) + arrow(226, 100, 260, 100, 'gl-ok') + box(262, 86, 90, 28, [t('service', 'servicio')]),
      ), B('The arrow turns around: the service no longer goes to the repository; the repository comes to the service.', 'La flecha se da vuelta: el servicio ya no va al repositorio; el repositorio llega al servicio.')),
    },
    {
      id: 'configuration',
      short: B('What you write so that the container knows which beans to create and how to connect them. In this lab, a class with one recipe for each bean, written as a method.', 'Lo que escribís para que el contenedor sepa qué beans crear y cómo conectarlos. En este laboratorio, una clase con una receta por bean, escrita como un método.'),
      more: B('Spring also reads it from annotations on your own classes and from XML files.', 'Spring también la lee de anotaciones en tus propias clases y de archivos XML.'),
      match: { en: ['configuration', 'configuration class'], es: ['configuración', 'clase de configuración'] },
      skip: { en: ['auto-configuration'], es: ['auto-configuración'] },
      see: ['bean', 'container'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('What changes in a class when it starts using dependency injection?', '¿Qué cambia en una clase cuando empieza a usar inyección de dependencias?'),
      [
        B('It creates what it needs later, when the first call arrives', 'Crea más tarde lo que necesita, cuando llega la primera llamada'),
        B('It declares what it needs, and somebody else gives it', 'Declara lo que necesita, y otro se lo da'),
        B('It asks the container for what it needs, by calling `getBean`', 'Le pide al contenedor lo que necesita, llamando a `getBean`'),
      ],
      1,
      B('The class only says what it needs, for example in its constructor. Creating it and passing it is the job of whoever creates the class: the container, or you with `new`.', 'La clase solo dice qué necesita, por ejemplo en su constructor. Crearlo y pasárselo es trabajo de quien crea la clase: el contenedor, o vos con `new`.'),
      [
        B('Sooner or later, if the `new` is inside, the class still decides which one, and stays tied to it.', 'Antes o después, si el `new` está adentro, la clase sigue decidiendo cuál, y sigue atada a eso.'),
        null,
        B('Then the class goes looking for it, and is tied to the container. With injection it does not even know that there is one.', 'Ahí la clase sale a buscarlo, y queda atada al contenedor. Con la inyección ni sabe que hay uno.'),
      ],
      tip(
        2,
        at('A lamp that comes with its bulb welded: the factory chose it, and it is part of the lamp.', 'Una lámpara que viene con la bombita soldada: la eligió la fábrica, y es parte de la lámpara.', { l1: P.B(50, 50, 210, 90, ['Lamp A', 'Lámpara A']), b1: P.R(127, 146, ['white', 'blanca'], 'bad', 56) }),
        at('This other one comes with an empty socket, and a label that says E27.', 'Esta otra viene con un portalámparas vacío, y una etiqueta que dice E27.', { l2: P.B(380, 50, 210, 90, ['Lamp B', 'Lámpara B'], 'hot'), b2: P.R(457, 146, 'E27', 'dim', 56), ...P.Q(['What does lamp B say, and what does it not?', '¿Qué dice la lámpara B, y qué no?'], 'hot', 205) }),
        at('It says what kind of bulb it needs, and leaves to somebody else which one it gets. That label is the constructor of the class.', 'Dice qué clase de bombita necesita, y le deja a otro cuál le toca. Esa etiqueta es el constructor de la clase.', { b2: P.R(457, 146, ['red', 'roja'], 'ok', 56), ...P.Q(['it asks; somebody else gives', 'ella pide; otro da'], 'ok', 205) }),
      ),
    ),
    Q(
      B('`MemberService` receives a `MemberRepository`, an interface, in its constructor. A test wants to use a repository of its own. What has to change?', '`MemberService` recibe en su constructor un `MemberRepository`, que es una interfaz. Un test quiere usar un repositorio propio. ¿Qué tiene que cambiar?'),
      [
        B('`MemberService`, which needs a second constructor for the tests', '`MemberService`, que necesita un segundo constructor para los tests'),
        B('`InMemoryMemberRepository`, which has to load the data of the test', '`InMemoryMemberRepository`, que tiene que cargar los datos del test'),
        B('Only what is given to the service when it is created', 'Solo lo que se le da al servicio cuando se lo crea'),
      ],
      2,
      B('The service asks for an interface, so any class that implements it fits. The test passes its own with `new`, or starts a container with another configuration.', 'El servicio pide una interfaz, así que entra cualquier clase que la implemente. El test pasa la suya con `new`, o arranca un contenedor con otra configuración.'),
      [
        B('The constructor that it has is enough: it does not say which repository, only that it needs one.', 'Con el constructor que tiene alcanza: no dice qué repositorio, solo que necesita uno.'),
        B('That is the one that the test does not want to use. If it is not passed, it takes no part.', 'Ese es justamente el que el test no quiere usar. Si no se lo pasan, no participa.'),
        null,
      ],
      tip(
        2,
        at('Lamp B is lit, with a white bulb in its socket.', 'La lámpara B está prendida, con una bombita blanca en su portalámparas.', { lamp: P.B(60, 60, 190, 80, ['Lamp B', 'Lámpara B'], 'ok'), bulb: P.R(127, 146, ['white', 'blanca'], 'ok', 56) }),
        at('For the party of the club you want a red light. In the drawer there is a red bulb, also E27.', 'Para la fiesta del club querés una luz roja. En el cajón hay una bombita roja, también E27.', { drawer: P.L(380, 60, 200, 80), red: P.R(440, 87, ['red, E27', 'roja, E27'], 'bad', 80), ...P.Q(['Do you call an electrician?', '¿Llamás a un electricista?'], 'hot', 205) }),
        at('You change the bulb. The lamp stays as it is, because it asked for an E27 and not for the white one.', 'Cambiás la bombita. La lámpara queda como está, porque pedía una E27 y no la blanca.', { red: null, bulb: P.R(127, 146, ['red', 'roja'], 'bad', 56), ...P.Q(['the lamp is not touched', 'la lámpara no se toca'], 'ok', 205) }),
      ),
    ),
    Q(
      B('Two objects are of the same class, `MemberService`. One is a bean and the other one is not. What is the difference?', 'Dos objetos son de la misma clase, `MemberService`. Uno es un bean y el otro no. ¿Cuál es la diferencia?'),
      [
        B('The bean has an annotation written on its class', 'El bean tiene una anotación escrita en su clase'),
        B('The container created one of them, and manages it', 'A uno lo creó el contenedor, y lo administra'),
        B('The bean received its repository in the constructor', 'El bean recibió su repositorio por el constructor'),
      ],
      1,
      B('A bean is an object that the container creates, connects and manages. The class is the same, and in this lab it does not even mention Spring.', 'Un bean es un objeto que el contenedor crea, conecta y administra. La clase es la misma, y en este laboratorio ni siquiera menciona a Spring.'),
      [
        B('They are of the same class, so whatever is written on it is on both. And `MemberService` has no annotation.', 'Son de la misma clase, así que lo que tenga escrito lo tienen los dos. Y `MemberService` no tiene ninguna anotación.'),
        null,
        B('The other one can also receive it: in the experiment `withNew` you passed it by hand.', 'El otro también lo puede recibir: en el experimento `withNew` se lo pasaste a mano.'),
      ],
      tip(
        2,
        at('Two balls of the same brand, just bought. One goes to the storeroom of the club; the other one, home with you.', 'Dos pelotas de la misma marca, recién compradas. Una va al depósito del club; la otra, a tu casa.', { store: P.L(50, 50, 230, 90), sname: P.X(165, 40, ['the club', 'el club'], 'dim'), home: P.L(360, 50, 230, 90), hname: P.X(475, 40, ['your home', 'tu casa'], 'dim'), b1: P.R(135, 82, ['ball', 'pelota'], 'gold', 60), b2: P.R(445, 82, ['ball', 'pelota'], 'gold', 60) }),
        at('At the end of the year the club takes stock, inflates its balls and puts them away.', 'A fin de año el club hace el inventario, infla sus pelotas y las guarda.', { list: P.B(80, 150, 170, 34, ['stock: 1 ball', 'inventario: 1 pelota'], 'hot'), ...P.Q(['Why does nobody inflate the other one?', '¿Por qué a la otra no la infla nadie?'], 'hot', 208) }),
        at('Because the club does not have it: the balls are equal, and only one is in its care. The container is the club, and the bean is the ball that it takes care of.', 'Porque el club no la tiene: las pelotas son iguales, y solo una está a su cuidado. El contenedor es el club, y el bean es la pelota que cuida.', { b1: P.R(135, 82, 'bean', 'ok', 60), b2: P.R(445, 82, 'new', 'dim', 60), ...P.Q(['the same class, another owner', 'la misma clase, otro dueño'], 'ok', 208) }),
      ),
    ),
  ],
}));

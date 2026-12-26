/* 12 @PostConstruct and @PreDestroy: a bean can ask the container to call one of its methods when it
   already has everything it asked for, and another one before the context closes. The second notice
   needs somebody to close the context, and a prototype never receives it. */
SPRING_LESSON('lifecycle-callbacks', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('A bean can ask for two notices: one when it is ready to work, and one before the context closes.', 'Un bean puede pedir dos avisos: uno cuando está listo para trabajar, y otro antes de que el contexto se cierre.'),

  scenes: [
    F(
      B('The constructor is too early', 'En el constructor es demasiado pronto'),
      [
        M('This board shows the bookings of the day, and asks for the repository in a field. The container calls its constructor, and the object exists.', 'Este tablero muestra las reservas del día, y pide el repositorio en un campo. El contenedor llama a su constructor, y el objeto ya existe.', { go: ['new', 'code:4', 'slot-board', 'green'], add: [['bean', 'board', 440, 218, 240, 'bookingBoard', 'BookingBoard']], mark: ['code:4', 'created'], at: 'board' }),
        M('But the field is still `null`. If the constructor tried to use the repository, it would find nothing there.', 'Pero el campo todavía es `null`. Si el constructor quisiera usar el repositorio, ahí no encontraría nada.', { add: [['pill', 408, 186, 136, 'repository = null', 'fail']], mark: ['code:3', 'code:4'], at: 'board' }),
        M('Only then does the container put the repository in the field.', 'Recién después el contenedor pone el repositorio en el campo.', { go: ['bookingRepository', 'repository', 'board', 'green'], add: [['inject', 560, 184, 560, 215], ['gone', 408, 186, 136, 29]], mark: ['code:2', 'code:3', 'connected'], at: 'board' }),
        M('Now the board has what it asked for, and the container calls the method marked with `@PostConstruct`. That is the first notice: `load()` reads the two bookings.', 'Ahora el tablero tiene lo que pidió, y el contenedor llama al método marcado con `@PostConstruct`. Ese es el primer aviso: `load()` lee las dos reservas.', { go: ['load()', 'container', 'board', 'blue'], add: [['pill', 584, 186, 124, B('2 bookings', '2 reservas'), 'amber']], mark: ['code:5', 'code:6', 'code:7', 'load'], at: 'code' }),
      ],
      B('What is late is what arrives in a field or through a setter. What the constructor receives as a parameter is already there, and it can use it.', 'Lo que llega tarde es lo que entra por un campo o por un setter. Lo que el constructor recibe como parámetro ya está, y lo puede usar.'),
    ),
    F(
      B('Before closing, another notice', 'Antes de cerrar, otro aviso'),
      [
        M('The program uses the board: Carla books a court, and now there are three bookings. The repository still has two.', 'El programa usa el tablero: Carla reserva una cancha, y ahora hay tres reservas. El repositorio sigue teniendo dos.', { go: [B('Carla', 'Carla'), 'app:2', 'board', 'purple'], add: [['pill', 584, 186, 124, B('3 bookings', '3 reservas'), 'amber']], mark: ['app:2', 'use'], at: 'board' }),
        M('The program has finished, and calls `close()` on the context. The container is about to let go of its beans.', 'El programa terminó, y llama a `close()` en el contexto. El contenedor está por soltar sus beans.', { go: ['close()', 'app:3', 'container', 'purple'], mark: ['app:3', 'container'], at: 'app' }),
        M('But first it calls the method marked with `@PreDestroy`. That is the second notice: `save()` leaves the three bookings in the repository.', 'Pero primero llama al método marcado con `@PreDestroy`. Ese es el segundo aviso: `save()` deja las tres reservas en el repositorio.', { go: ['save()', 'container', 'board', 'blue'], add: [['arrow', 560, 217, 560, 185, 'orange']], mark: ['code:1', 'code:2', 'code:3', 'save'], at: 'code' }),
        M('Now it does let go of them, and the context is closed. Closing it again does nothing.', 'Ahora sí los suelta, y el contexto queda cerrado. Volver a cerrarlo no hace nada.', { add: [['cross', 664, 142, 7], ['cross', 664, 234, 7]], mark: ['container'], at: 'container' }),
      ],
      B('The second notice needs somebody to close the context. If the program ends and nobody closed it, `save()` does not run. `registerShutdownHook()` asks the JVM to close it when the program ends.', 'El segundo aviso necesita que alguien cierre el contexto. Si el programa termina y nadie lo cerró, `save()` no corre. `registerShutdownHook()` le pide a la JVM que lo cierre cuando termine el programa.'),
    ),
    F(
      B('A prototype does not receive the second one', 'Un prototype no recibe el segundo'),
      [
        M('Now the recipe of the board says prototype. A test asks for one: the container creates it, connects it, calls `load()` and hands it over.', 'Ahora la receta del tablero dice prototype. Un test pide uno: el contenedor lo crea, lo conecta, llama a `load()` y lo entrega.', { go: ['bookingBoard', 'recipe', 'slot-first', 'green'], add: [['bean', 'first', 50, 226, 145, 'bookingBoard', B('the first', 'el primero')]], mark: ['recipe', 'created', 'connected', 'load'], at: 'first' }),
        M('The test asks for another one. It is another object, and it also receives its first notice.', 'El test pide otro. Es otro objeto, y también recibe su primer aviso.', { go: ['bookingBoard', 'recipe', 'slot-second', 'green'], add: [['bean', 'second', 205, 226, 145, 'bookingBoard', B('the second', 'el segundo')]], mark: ['recipe', 'load'], at: 'second' }),
        M('The context closes. The container handed over the two boards and kept neither, so it has nobody to notify: `save()` does not run in either one.', 'El contexto se cierra. El contenedor entregó los dos tableros y no se guardó ninguno, así que no tiene a quién avisarle: `save()` no corre en ninguno de los dos.', { go: ['close()', 'test', 'container', 'purple'], add: [['cross', 702, 415, 6]], mark: ['save', 'empty'], at: 'empty' }),
      ],
      B('The scope takes away the second notice, never the first one. With a prototype, whoever asked for the object has to clean up.', 'El scope quita el segundo aviso, nunca el primero. Con un prototype, tiene que limpiar quien pidió el objeto.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('TWO NOTICES', 'DOS AVISOS');

    // The line of a bean, the same one in the three scenes. off: stations that it does not reach; bad: where it fails.
    const life = ({ off = [], bad = [] } = {}) => {
      const stations = [
        ['created', t('created', 'creado'), 'constructor', C.green, t('The container calls the constructor.', 'El contenedor llama al constructor.')],
        ['connected', t('connected', 'conectado'), '@Autowired', C.green, t('The container puts in the fields what the bean asked for.', 'El contenedor pone en los campos lo que pidió el bean.')],
        ['load', 'load()', '@PostConstruct', C.orange, t('The first notice: you have everything that you asked for.', 'El primer aviso: ya tenés todo lo que pediste.')],
        ['use', t('in use', 'en uso'), '', C.purple, t('The rest of the program calls the bean.', 'El resto del programa llama al bean.')],
        ['save', 'save()', '@PreDestroy', C.orange, t('The second notice: the context is about to close.', 'El segundo aviso: el contexto está por cerrarse.')],
      ];
      return stations.map(([id, name, sub, color, info], i) => {
        const x = 35 + i * 142, c = bad.includes(id) ? C.red : off.includes(id) ? C.line : color;
        return (i ? k.line(x - 18, 428, x - 3, 428, C.muted) : '') + k.box(x, 406, 122, 44, name, sub, c, id, info) + (bad.includes(id) ? k.cross(x + 109, 415, 6) : '');
      }).join('');
    };

    // The repository above and the board below it, in the same places in the first two scenes. What is
    // free under them is for the bubble.
    if (step === 0) {
      const where = k.value('where', 'method'), touched = k.state.where !== undefined, hasty = where === 'constructor';
      let s = k.heading(title, hasty ? t('In the constructor, the field is still null.', 'En el constructor, el campo todavía es null.') : t('First what it asked for, then the notice.', 'Primero lo que pidió, después el aviso.')) + k.moment('start');
      s += k.container('container', 395, 104, 330, 180, 'ApplicationContext', hasty ? { state: 'off', info: t('The context did not start: one of its beans could not be created.', 'El contexto no arrancó: uno de sus beans no se pudo crear.') } : {});
      s += k.code('code', 35, 96, 325, 'BookingBoard.java', hasty
        ? ['class BookingBoard {', '  @Autowired', '  BookingRepository repository;', '  BookingBoard() {', '    today = repository.findToday();', '  }', '}']
        : ['class BookingBoard {', '  @Autowired', '  BookingRepository repository;', '  BookingBoard() { }', '  @PostConstruct', '  void load() {', '    today = repository.findToday();', '  }', '}'], {
        mark: hasty ? [5] : [],
        info: t('The board of the club, shortened. The lab has the whole class.', 'El tablero del club, abreviado. El laboratorio tiene la clase entera.'),
        lines: hasty
          ? { 5: t('It uses the field before anybody has put something in it.', 'Usa el campo antes de que alguien haya puesto algo.') }
          : { 3: t('The container fills it in after the constructor.', 'El contenedor lo completa después del constructor.'), 7: t('Here the repository is already in its field.', 'Acá el repositorio ya está en su campo.') },
      });
      s += k.bean('repository', 440, 126, 240, 'bookingRepository', 'BookingRepository', { info: t('It has two bookings: Ana and Bruno have one each.', 'Tiene dos reservas, las de Ana y Bruno.') });
      if (hasty) {
        s += k.bean('failed', 440, 218, 240, 'bookingBoard', '', { state: 'ghost', info: t('It could not be created.', 'No se pudo crear.') }) + k.cross(664, 234, 7);
        s += k.pill(408, 186, 136, 'repository = null', C.fail);
        s += k.output('out', 35, 262, 325, 'TERMINAL', ['Cause: NullPointerException'], { info: t('Why the startup fails.', 'Por qué falla el arranque.') });
        s += life({ bad: ['created'], off: ['connected', 'load', 'use', 'save'] });
      } else {
        if (touched) {
          s += k.bean('board', 440, 218, 240, 'bookingBoard', 'BookingBoard', { info: t('It has its repository, and it read the bookings.', 'Tiene su repositorio, y leyó las reservas.') });
          s += k.inject(560, 184, 560, 215) + k.pill(584, 186, 124, t('2 bookings', '2 reservas'), C.amber);
        } else s += k.bean('slot-board', 440, 218, 240, t('the board', 'el tablero'), '', { state: 'ghost', info: t('The place of the board.', 'El lugar del tablero.') });
        s += life();
      }
      k.toggle('where', 'It reads the bookings', 'Lee las reservas', [['method', 'in @PostConstruct', 'en @PostConstruct'], ['constructor', 'in the constructor', 'en el constructor']], where);
      return s;
    }

    if (step === 1) {
      const end = k.value('end', 'close'), touched = k.state.end !== undefined;
      const claims = {
        close: t('Somebody closes the context, and the bean finds out.', 'Alguien cierra el contexto, y el bean se entera.'),
        hook: t('The JVM ends, and closes the context.', 'La JVM termina, y cierra el contexto.'),
        none: t('Nobody closes the context: there is no notice.', 'Nadie cierra el contexto: no hay aviso.'),
      };
      const program = {
        close: ['var context = new ...(ClubConfig.class);', 'board.add(carla);', 'context.close();'],
        hook: ['var context = new ...(ClubConfig.class);', 'context.registerShutdownHook();', 'board.add(carla);'],
        none: ['var context = new ...(ClubConfig.class);', 'board.add(carla);'],
      };
      let s = k.heading(title, claims[end]) + k.moment(end === 'none' ? 'call' : 'stop');
      s += k.container('container', 395, 104, 330, 180);
      s += k.code('app', 35, 96, 325, t('Your program', 'Tu programa'), program[end], {
        mark: touched ? { close: [3], hook: [2], none: [] }[end] : [],
        info: t('A program that starts the container, uses the board and ends.', 'Un programa que arranca el contenedor, usa el tablero y termina.'),
        lines: { 1: t('Shortened: in the lab it is new AnnotationConfigApplicationContext(ClubConfig.class).', 'Abreviado: en el laboratorio es new AnnotationConfigApplicationContext(ClubConfig.class).') },
      });
      s += k.code('code', 35, 190, 325, 'BookingBoard.java', ['@PreDestroy', 'void save() {', '  repository.saveAll(today);', '}'], {
        info: t('The method that the container calls before closing.', 'El método al que llama el contenedor antes de cerrarse.'),
      });
      s += k.bean('repository', 440, 126, 240, 'bookingRepository', 'BookingRepository', { info: t('It keeps what the board saves.', 'Guarda lo que le deja el tablero.') });
      s += k.bean('board', 440, 218, 240, 'bookingBoard', 'BookingBoard', { info: t('It has the bookings of the day.', 'Tiene las reservas del día.') });
      if (touched) {
        s += k.pill(584, 186, 124, t('3 bookings', '3 reservas'), C.amber);
        if (end === 'none') s += k.txt(572, 205, t('they are lost', 'se pierden'), 13, C.red, 'end', 'font-weight="650"');
        else s += k.arrow(560, 217, 560, 185, C.orange);
      }
      if (end !== 'close') {
        s += k.caller('jvm', 95, 324, 205, t('the JVM ends', 'la JVM termina'), '', { h: 40, info: t('The program finished its work, and the JVM ends.', 'El programa terminó su trabajo, y la JVM termina.') });
        if (end === 'hook') s += k.call(304, 340, 430, 289, { label: 'close()' });
      }
      s += life(end === 'none' ? { bad: ['save'] } : {});
      k.toggle('end', 'How it ends', 'Cómo termina', [['close', 'close()', 'close()'], ['hook', 'registerShutdownHook()', 'registerShutdownHook()'], ['none', 'Neither', 'Ninguno']], end);
      return s;
    }

    const scope = k.value('scope', 'prototype'), touched = k.state.scope !== undefined, proto = scope === 'prototype';
    let s = k.heading(title, proto ? t('It hands over a prototype, and does not keep it.', 'Entrega un prototype, y no se lo guarda.') : t('It keeps the singleton, and notifies it.', 'Se guarda el singleton, y le avisa.')) + k.moment('stop');
    s += k.container('container', 435, 108, 290, 186);
    s += k.zone(35, 96, 330, 198, t('OUTSIDE THE CONTAINER', 'AFUERA DEL CONTENEDOR'));
    s += k.caller('test', 120, 130, 160, t('a test', 'un test'), 'getBean(...)', { info: t('It asks for a board twice, and then closes the context.', 'Pide un tablero dos veces, y después cierra el contexto.') });
    s += k.call(284, 155, 476, 155);
    s += k.recipe('recipe', 480, 134, 200, 'bookingBoard', 'BookingBoard', { scope, info: t('The recipe of the board, with its scope.', 'La receta del tablero, con su scope.') });
    if (proto) {
      s += k.bean('empty', 480, 226, 200, t('it keeps none', 'no guarda ninguno'), '', { state: 'ghost', info: t('The container does not write down the prototypes that it hands over.', 'El contenedor no anota los prototypes que entrega.') });
      for (const [id, x, en, es] of [['first', 50, 'the first', 'el primero'], ['second', 205, 'the second', 'el segundo']])
        s += touched
          ? k.bean(id, x, 226, 145, 'bookingBoard', t(en, es), { info: t('The test has it. It received the first notice, and will not receive the second one.', 'Lo tiene el test. Recibió el primer aviso, y no va a recibir el segundo.') })
          : k.bean('slot-' + id, x, 226, 145, t(en, es), '', { state: 'ghost', info: t('The place of an object that the test will ask for.', 'El lugar de un objeto que el test va a pedir.') });
      s += life(touched ? { bad: ['save'] } : {});
    } else {
      s += k.bean('kept', 480, 226, 200, 'bookingBoard', t('the only one', 'el único'), { info: t('The two requests receive this one. The container has it, so it can notify it.', 'Los dos pedidos reciben este. El contenedor lo tiene, así que le puede avisar.') });
      s += k.txt(200, 262, t('The two requests give the same board.', 'Los dos pedidos dan el mismo tablero.'), 13, C.muted, 'middle');
      s += life();
    }
    k.toggle('scope', 'Scope', 'Scope', [['prototype', 'prototype', 'prototype'], ['singleton', 'singleton', 'singleton']], scope);
    return s;
  },

  experiment: B('In the second scene, change how the program ends and look at `save()`. In the third one, change the scope.', 'En la segunda escena, cambiá cómo termina el programa y mirá `save()`. En la tercera, cambiá el scope.'),

  lab: [
    {
      title: B('One field, at two moments', 'Un campo, en dos momentos'),
      text: B('Open `BookingBoard`: the repository goes in a field with `@Autowired`, and the constructor and `load()` ask whether it is `null`. In your IDE, put a breakpoint on each of those two `println` and run it with Debug. The annotations come from the library `jakarta.annotation-api`, which is in `pom.xml`: since Java 11, the JDK does not include them. The library is called jakarta, but in this version the package that you import is still `javax.annotation`.', 'Abrí `BookingBoard`: el repositorio va en un campo con `@Autowired`, y el constructor y `load()` preguntan si es `null`. En tu IDE, poné un breakpoint en cada uno de esos dos `println` y correlo con Debug. Las anotaciones vienen de la biblioteca `jakarta.annotation-api`, que está en `pom.xml`: desde Java 11, el JDK no las trae. La biblioteca se llama jakarta, pero en esta versión el paquete que importás todavía es `javax.annotation`.'),
      open: ['BookingBoard.java', 'ClubConfig.java', 'pom.xml'],
      predict: B('What will each of the two answer?', '¿Qué va a contestar cada uno de los dos?'),
      scene: 0,
      run: 'nullThenReady',
      see: [
        T('In the constructor it is `null`; in `load()` it is not, and the board has its two bookings. The last line comes out when the context closes.', 'En el constructor es `null`; en `load()` ya no, y el tablero tiene sus dos reservas. La última línea sale cuando se cierra el contexto.', 'constructor: is the repository null? true', 'load(): is the repository null? false', 'On the board: 2 bookings', 'save(): 2 bookings saved'),
        I('At the first breakpoint, the field `repository` of `this` is `null`. At the second one, it is a `BookingRepository`.', 'En el primer breakpoint, el campo `repository` de `this` es `null`. En el segundo, es un `BookingRepository`.'),
      ],
      why: B('To put something in a field, the object has to exist, and it exists after its constructor. The container calls `load()` when it has finished connecting the bean.', 'Para poner algo en un campo, el objeto tiene que existir, y existe después de su constructor. El contenedor llama a `load()` cuando terminó de conectar el bean.'),
      limit: B('This board uses a field to show the difference. If it received the repository as a parameter of its constructor, it could already use it there.', 'Este tablero usa un campo para mostrar la diferencia. Si recibiera el repositorio como parámetro de su constructor, ya lo podría usar ahí.'),
    },
    {
      title: B('Working in the constructor', 'Trabajar en el constructor'),
      text: B('`HastyBoard`, almost at the end of the test class, reads the bookings in its constructor. The experiment tries to start a container with it.', '`HastyBoard`, casi al final de la clase de test, lee las reservas en su constructor. El experimento intenta arrancar un contenedor con ella.'),
      open: ['LifecycleCallbacksTest.java'],
      predict: B('Will the board be empty, or will something else happen?', '¿El tablero va a quedar vacío, o va a pasar otra cosa?'),
      scene: 0,
      run: 'loadInConstructor',
      see: [T('The container does not start. Spring first writes a long WARN, which ends by saying that `this.repository` is null, and then the experiment prints two lines.', 'El contenedor no arranca. Primero Spring escribe un WARN largo, que termina diciendo que `this.repository` es null, y después el experimento imprime dos líneas.', 'Bean that failed: hastyBoard', 'Cause: NullPointerException')],
      why: B('The constructor used a field that nobody had filled in yet. The bean could not be created, and with one bean that fails the whole startup is cancelled.', 'El constructor usó un campo que nadie había completado todavía. El bean no se pudo crear, y con un bean que falla se cancela todo el arranque.'),
      limit: B('`@Autowired` is well written, and the repository is in the container. What is wrong is the moment.', '`@Autowired` está bien escrito, y el repositorio está en el contenedor. Lo que está mal es el momento.'),
    },
    {
      title: B('Close the context', 'Cerrar el contexto'),
      text: B('The experiment adds the booking of Carla to the board and calls `close()` twice. Then it asks the board how many times `save()` ran.', 'El experimento agrega al tablero la reserva de Carla y llama dos veces a `close()`. Después le pregunta al tablero cuántas veces corrió `save()`.'),
      open: ['BookingBoard.java', 'LifecycleCallbacksTest.java'],
      predict: B('Nobody calls `save()` in the experiment. How many times will it run?', 'En el experimento nadie llama a `save()`. ¿Cuántas veces va a correr?'),
      scene: 1,
      run: 'closeContext',
      see: [T('Once, after `Closing`, and with the three bookings.', 'Una, después de `Closing`, y con las tres reservas.', 'constructor: is the repository null? true', 'load(): is the repository null? false', 'Closing', 'save(): 3 bookings saved', 'Times that save() ran: 1')],
      why: B('When it closes, the context calls the method with `@PreDestroy` of each singleton that it keeps. The second `close()` finds it already closed, and does nothing.', 'Al cerrarse, el contexto llama al método con `@PreDestroy` de cada singleton que guarda. El segundo `close()` lo encuentra ya cerrado, y no hace nada.'),
      limit: B('Other experiments use `try (var context = ...)`, which calls `close()` at the end by itself. A real program does not always have where to write that.', 'Otros experimentos usan `try (var context = ...)`, que al final llama solo a `close()`. Un programa de verdad no siempre tiene dónde escribir eso.'),
    },
    {
      title: B('Let the JVM close it', 'Que lo cierre la JVM'),
      text: B('`ClubApp` is a whole program: it starts the container, works and ends, and does not call `close()`. It does call `registerShutdownHook()`. The experiment runs it in a JVM of its own and shows what it printed.', '`ClubApp` es un programa entero: arranca el contenedor, trabaja y termina, y no llama a `close()`. Sí llama a `registerShutdownHook()`. El experimento lo corre en una JVM propia y muestra lo que imprimió.'),
      open: ['ClubApp.java', 'LifecycleCallbacksTest.java'],
      predict: B('Will `save()` run before `main ends`, after it, or never?', '¿`save()` va a correr antes de `main ends`, después, o nunca?'),
      scene: 1,
      run: 'programWithHook',
      see: [T('After it: `main` had already finished.', 'Después: `main` ya había terminado.', 'constructor: is the repository null? true', 'load(): is the repository null? false', 'main ends', 'save(): 3 bookings saved')],
      why: B('A shutdown hook is a task that the JVM runs when it is about to end. The one that Spring registers closes the context, if nobody has closed it before.', 'Un shutdown hook es una tarea que la JVM corre cuando está por terminar. El que registra Spring cierra el contexto, si nadie lo cerró antes.'),
      limit: B('It works when the JVM gets to say goodbye. If the operating system kills the process, for example with `SIGKILL`, there is no guarantee that it runs. In an application with Spring Boot you do not write that line: `SpringApplication` registers the hook by default.', 'Funciona cuando la JVM llega a despedirse. Si el sistema operativo mata el proceso, por ejemplo con `SIGKILL`, no hay garantía de que corra. En una aplicación con Spring Boot esa línea no la escribís: `SpringApplication` registra el hook por defecto.'),
      change: {
        text: B('In `ClubApp`, delete the line `context.registerShutdownHook();` and run it again.', 'En `ClubApp`, borrá la línea `context.registerShutdownHook();` y volvé a correr.'),
        result: B('The program ends in `main ends`, and `save()` does not appear: the booking of Carla is lost. The experiment ends with `FAILED`, because it expects that line.', 'El programa termina en `main ends`, y `save()` no aparece: la reserva de Carla se pierde. El experimento termina con `FAILED`, porque espera esa línea.'),
        covered: 'programWithoutHook',
      },
    },
    {
      title: B('A class that you cannot annotate', 'Una clase que no podés anotar'),
      text: B('Imagine that `CourtLights` comes in a library: you cannot write annotations in it. Its recipe, in `LightsConfig`, says the names of its two methods in `initMethod` and `destroyMethod`.', 'Imaginá que `CourtLights` viene en una biblioteca: no le podés escribir anotaciones. Su receta, en `LightsConfig`, dice los nombres de sus dos métodos en `initMethod` y `destroyMethod`.'),
      open: ['CourtLights.java', 'LightsConfig.java'],
      predict: B('Which method will run before `Closing`, and which one after it?', '¿Qué método va a correr antes de `Closing`, y cuál después?'),
      scene: 1,
      run: 'methodsInTheRecipe',
      see: [T('The same two notices, now with other names.', 'Los mismos dos avisos, ahora con otros nombres.', 'turnOn(): lights on', 'Closing', 'turnOff(): lights off', 'Still on? false')],
      why: B('The container needs to know which method to call. The annotation says it inside the class; the two attributes of `@Bean` say it from outside, by name.', 'El contenedor necesita saber a qué método llamar. La anotación lo dice adentro de la clase; los dos atributos de `@Bean` lo dicen desde afuera, por el nombre.'),
      limit: B('They are names written as text: the compiler does not check them. In your own classes, the annotation goes over the method and moves with it.', 'Son nombres escritos como texto: el compilador no los controla. En tus propias clases, la anotación va arriba del método y se muda con él.'),
      change: {
        text: B('In `LightsConfig`, leave only `@Bean(initMethod = "turnOn")` and run it again.', 'En `LightsConfig`, dejá solo `@Bean(initMethod = "turnOn")` y volvé a correr.'),
        result: B('After `Closing` comes `Still on? true`: nobody turned off the lights. It ends with `FAILED`, because the assertion expects them off.', 'Después de `Closing` viene `Still on? true`: nadie apagó las luces. Termina con `FAILED`, porque la aserción las espera apagadas.'),
        covered: 'withoutDestroyMethod',
      },
    },
    {
      title: B('A method called close()', 'Un método llamado close()'),
      text: B('`Gate`, in the test class, has a public method `close()`, with no annotation. Its recipe, in `GateConfig`, says only `@Bean`.', '`Gate`, en la clase de test, tiene un método público `close()`, sin ninguna anotación. Su receta, en `GateConfig`, dice solo `@Bean`.'),
      open: ['LifecycleCallbacksTest.java'],
      predict: B('Nobody named that method. Will it run when the context closes?', 'Nadie nombró ese método. ¿Va a correr cuando se cierre el contexto?'),
      scene: 1,
      run: 'closeIsFound',
      see: [T('Yes: the gate was closed.', 'Sí: el portón quedó cerrado.', 'Closing', 'close(): gate closed')],
      why: B('If a `@Bean` does not say its `destroyMethod`, Spring looks in the object for a public method with no parameters called `close` or `shutdown`, and calls it when closing.', 'Si un `@Bean` no dice su `destroyMethod`, Spring busca en el objeto un método público y sin parámetros que se llame `close` o `shutdown`, y lo llama al cerrar.'),
      limit: B('It only looks for those two names: that is why `turnOff` had to be written. And if you do not want that call, `@Bean(destroyMethod = "")` turns off the search.', 'Busca solo esos dos nombres: por eso `turnOff` hubo que escribirlo. Y si no querés esa llamada, `@Bean(destroyMethod = "")` apaga la búsqueda.'),
    },
    {
      title: B('Two prototypes, and a context that closes', 'Dos prototypes, y un contexto que se cierra'),
      text: B('`PrototypeConfig`, at the end of the test class, declares the same board with `@Scope("prototype")`. The experiment asks for two, closes the context and adds up how many times `save()` ran.', '`PrototypeConfig`, al final de la clase de test, declara el mismo tablero con `@Scope("prototype")`. El experimento pide dos, cierra el contexto y suma cuántas veces corrió `save()`.'),
      open: ['LifecycleCallbacksTest.java'],
      predict: B('How many times will `load()` run, and how many times `save()`?', '¿Cuántas veces va a correr `load()`, y cuántas `save()`?'),
      scene: 2,
      run: 'prototypeBoards',
      see: [T('`load()` twice, once for each object. `save()`, never.', '`load()` dos veces, una por cada objeto. `save()`, ninguna.', 'constructor: is the repository null? true', 'load(): is the repository null? false', 'constructor: is the repository null? true', 'load(): is the repository null? false', 'Closing', 'Times that save() ran: 0')],
      why: B('The container creates a prototype, gets it ready and hands it over, without keeping a record of it. When it closes, it does not know that those two boards exist.', 'El contenedor crea un prototype, lo deja listo y lo entrega, sin anotarlo en ningún lado. Cuando se cierra, no sabe que esos dos tableros existen.'),
      limit: B('Spring does not warn that this `@PreDestroy` will never run. If a prototype opens something that has to be closed, that is the job of whoever asked for it.', 'Spring no avisa que este `@PreDestroy` no va a correr nunca. Si un prototype abre algo que hay que cerrar, le toca a quien lo pidió.'),
    },
  ],

  takeaway: B(
    'The container calls the `@PostConstruct` method when the bean already has everything it asked for, and the `@PreDestroy` one before the context closes. The second notice needs somebody to close the context, with `close()` or with a shutdown hook, and a prototype never receives it.',
    'El contenedor llama al método `@PostConstruct` cuando el bean ya tiene todo lo que pidió, y al `@PreDestroy` antes de que el contexto se cierre. El segundo aviso necesita que alguien cierre el contexto, con `close()` o con un shutdown hook, y un prototype nunca lo recibe.',
  ),

  source: ['Spring Framework 5.3 · Using @PostConstruct and @PreDestroy', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-postconstruct-and-predestroy-annotations'],

  changed: {
    since: '7.0',
    text: B('Since Spring Framework 7.0, the annotations of the package `javax.annotation` are no longer supported: `@PostConstruct` and `@PreDestroy` are imported from `jakarta.annotation`.', 'Desde Spring Framework 7.0, las anotaciones del paquete `javax.annotation` ya no tienen soporte: `@PostConstruct` y `@PreDestroy` se importan de `jakarta.annotation`.'),
    source: ['Spring Framework 7.0 · Release notes', 'https://github.com/spring-projects/spring-framework/wiki/Spring-Framework-7.0-Release-Notes'],
  },

  terms: [
    {
      id: 'post-construct',
      short: B('The annotation of a method that the container calls once in each object, when it has already given it everything it asked for.', 'La anotación de un método al que el contenedor llama una vez en cada objeto, cuando ya le dio todo lo que pidió.'),
      more: B('The method has no parameters, and it can be private. For a class that you cannot annotate, `@Bean(initMethod = "...")` does the same.', 'El método no lleva parámetros, y puede ser privado. Para una clase que no podés anotar, `@Bean(initMethod = "...")` hace lo mismo.'),
      match: { en: ['@PostConstruct'], es: ['@PostConstruct'] },
      see: ['pre-destroy', 'autowired', 'bean-method'],
      scene: 0,
    },
    {
      id: 'pre-destroy',
      short: B('The annotation of a method that the container calls before the context closes, so that the bean saves or closes what it has open.', 'La anotación de un método al que el contenedor llama antes de que el contexto se cierre, para que el bean guarde o cierre lo que tiene abierto.'),
      more: B('It runs if somebody closes the context, and not in a prototype. For a class that you cannot annotate, `@Bean(destroyMethod = "...")` does the same.', 'Corre si alguien cierra el contexto, y no en un prototype. Para una clase que no podés anotar, `@Bean(destroyMethod = "...")` hace lo mismo.'),
      match: { en: ['@PreDestroy'], es: ['@PreDestroy'] },
      see: ['post-construct', 'application-context', 'prototype'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('A bean receives its repository in a field with `@Autowired`, and at startup it has to read data from it. Why does it do that in a `@PostConstruct` method and not in its constructor?', 'Un bean recibe su repositorio en un campo con `@Autowired`, y al arrancar tiene que leer datos de él. ¿Por qué lo hace en un método `@PostConstruct` y no en su constructor?'),
      [
        B('Because the constructor runs again each time that somebody asks for the bean', 'Porque el constructor vuelve a correr cada vez que alguien pide el bean'),
        B('Because the field is filled in after the constructor and before that method', 'Porque el campo se completa después del constructor y antes de ese método'),
        B('Because that method waits until the first call to the bean arrives', 'Porque ese método espera hasta que llega la primera llamada al bean'),
      ],
      1,
      B('The container creates the object, then puts the repository in the field, and then calls the `@PostConstruct` method. In the constructor, the field is still `null`.', 'El contenedor crea el objeto, después pone el repositorio en el campo, y después llama al método `@PostConstruct`. En el constructor, el campo todavía es `null`.'),
      [
        B('A constructor runs once for each object, and a singleton has only one. The number of times is not the problem.', 'Un constructor corre una vez por objeto, y un singleton tiene uno solo. El problema no es cuántas veces corre.'),
        null,
        B('In the experiment `nullThenReady`, `load()` printed its line at startup, before anybody used the board.', 'En el experimento `nullThenReady`, `load()` imprimió su línea al arrancar, antes de que alguien usara el tablero.'),
      ],
      tip(
        2,
        at('First day of the canteen of the club. At 8 the cook arrives. The kitchen is empty: the food has not been delivered yet.', 'Primer día de la cantina del club. A las 8 llega quien cocina. La cocina está vacía: todavía no trajeron la comida.', { h8: P.B(40, 60, 160, 54, ['8:00 the cook', '8:00 quien cocina'], 'hot'), k1: P.R(80, 122, ['no food', 'sin comida'], 'dim', 80) }),
        at('At 9 the food arrives, and at 10 somebody rings a bell.', 'A las 9 llega la comida, y a las 10 alguien toca un timbre.', { a1: P.A(204, 87, 236, 87), h9: P.B(240, 60, 160, 54, ['9:00 the food', '9:00 la comida']), a2: P.A(404, 87, 436, 87), h10: P.B(440, 60, 160, 54, ['10:00 the bell', '10:00 el timbre']), ...P.Q(['When can the first sandwich be made?', '¿Cuándo se puede hacer el primer sándwich?'], 'hot', 200) }),
        at('With the bell, which rings when everything is there. The arrival is the constructor, the food is the repository in its field, and the bell is @PostConstruct.', 'Con el timbre, que suena cuando ya está todo. La llegada es el constructor, la comida es el repositorio en su campo, y el timbre es @PostConstruct.', { h8: P.B(40, 60, 160, 54, 'constructor', 'dim'), k1: P.R(80, 122, 'null', 'bad', 80), h9: P.B(240, 60, 160, 54, '@Autowired'), h10: P.B(440, 60, 160, 54, '@PostConstruct', 'ok'), ...P.Q(['first what is needed, then the work', 'primero lo que hace falta, después el trabajo'], 'ok', 200) }),
      ),
    ),
    Q(
      B('The `main` of a program creates an `AnnotationConfigApplicationContext`, uses its beans and ends. It never calls `close()` or `registerShutdownHook()`. What happens with the `@PreDestroy` method of a singleton?', 'El `main` de un programa crea un `AnnotationConfigApplicationContext`, usa sus beans y termina. Nunca llama a `close()` ni a `registerShutdownHook()`. ¿Qué pasa con el método `@PreDestroy` de un singleton?'),
      [
        B('It runs at the end of `main`, because the variable of the context goes away', 'Corre al final de `main`, porque desaparece la variable del contexto'),
        B('It does not run, because nobody closed the context that had to call it', 'No corre, porque nadie cerró el contexto que lo tenía que llamar'),
        B('It runs when the JVM ends, because Spring always watches for that moment', 'Corre cuando termina la JVM, porque Spring siempre vigila ese momento'),
      ],
      1,
      B('The context calls that method while it closes, and here it never closes. The JVM ends, and the bean does not find out.', 'El contexto llama a ese método mientras se cierra, y acá no se cierra nunca. La JVM termina, y el bean no se entera.'),
      [
        B('In Java nothing is called when a variable goes away. For that there is `try (var context = ...)`, which does call `close()`.', 'En Java no se llama a nada cuando desaparece una variable. Para eso está `try (var context = ...)`, que sí llama a `close()`.'),
        null,
        B('It watches only if you ask for it, with `registerShutdownHook()`. In `programWithoutHook` the last line was `main ends`.', 'Lo vigila solo si se lo pedís, con `registerShutdownHook()`. En `programWithoutHook` la última línea fue `main ends`.'),
      ],
      tip(
        2,
        at('Every night, whoever is in charge of the club says on the loudspeaker: we are closing. The gardener hears it, and puts away the tools.', 'Todas las noches, quien está a cargo del club dice por el altavoz: estamos cerrando. Quien cuida el jardín lo escucha, y guarda las herramientas.', { boss: P.B(40, 60, 170, 60, ['the loudspeaker', 'el altavoz'], 'ok'), a: P.A(216, 90, 400, 90, 'ok'), word: P.X(308, 80, ['we are closing', 'estamos cerrando']), g: P.B(410, 60, 180, 60, ['the gardener', 'quien cuida el jardín']), tools: P.R(445, 130, ['put away', 'guardadas'], 'ok', 110) }),
        at('One night there is a power cut and everybody goes home. Nobody spoke on the loudspeaker.', 'Una noche se corta la luz y se van todos. Nadie habló por el altavoz.', { boss: P.B(40, 60, 170, 60, ['the loudspeaker', 'el altavoz'], 'dim'), a: null, word: P.X(308, 95, ['silence', 'silencio'], 'dim'), tools: P.R(445, 130, '?', 'dim', 110), ...P.Q(['How do the tools end up?', '¿Cómo quedan las herramientas?'], 'hot', 204) }),
        at('Out in the rain. The message on the loudspeaker is the close of the context, and putting away the tools is the @PreDestroy method.', 'Afuera, bajo la lluvia. El mensaje por el altavoz es el cierre del contexto, y guardar las herramientas es el método @PreDestroy.', { tools: P.R(445, 130, ['left outside', 'quedan afuera'], 'bad', 110), ...P.Q(['without the message, nobody puts them away', 'sin el mensaje, no las guarda nadie'], 'ok', 204) }),
      ),
    ),
    Q(
      B('A bean of scope prototype has a `@PostConstruct` method and a `@PreDestroy` method. Somebody asks for it twice, and then closes the context. How many times does each method run?', 'Un bean de scope prototype tiene un método `@PostConstruct` y uno `@PreDestroy`. Alguien lo pide dos veces, y después cierra el contexto. ¿Cuántas veces corre cada método?'),
      [
        B('The first one, twice; the second one, never', 'El primero, dos veces; el segundo, ninguna'),
        B('The first one, twice; the second one, twice too', 'El primero, dos veces; el segundo, también dos'),
        B('The first one, once; the second one, once too', 'El primero, una vez; el segundo, también una'),
      ],
      0,
      B('There are two objects, and the container gets each one ready. But it hands them over without keeping them, so when it closes it calls nobody.', 'Hay dos objetos, y el contenedor deja listo a cada uno. Pero los entrega sin guardárselos, así que al cerrarse no llama a nadie.'),
      [
        null,
        B('To call them at the end it would need to have them, and it does not keep the prototypes that it hands over.', 'Para llamarlos al final tendría que tenerlos, y no se guarda los prototypes que entrega.'),
        B('That is what happens with a singleton, which is one object and stays in the container.', 'Eso es lo que pasa con un singleton, que es un solo objeto y queda en el contenedor.'),
      ],
      tip(
        2,
        at('The shop of the club inflates each ball before selling it. Today Ana and Bruno bought one each, and took it home.', 'La tienda del club infla cada pelota antes de venderla. Hoy Ana y Bruno compraron una cada uno, y se la llevaron.', { shop: P.L(40, 50, 230, 90), sn: P.X(155, 40, ['the shop', 'la tienda'], 'dim'), own: P.R(115, 82, ['its ball', 'la suya'], 'gold', 80), b1: P.R(400, 60, ['of Ana', 'de Ana'], 'ok', 100), b2: P.R(400, 104, ['of Bruno', 'de Bruno'], 'ok', 100), a1: P.A(276, 80, 392, 73), a2: P.A(276, 108, 392, 117) }),
        at('At the end of the season, the shop deflates the balls that it has and puts them away.', 'Al final de la temporada, la tienda desinfla las pelotas que tiene y las guarda.', { a1: null, a2: null, own: P.R(105, 82, ['deflated', 'desinflada'], 'dim', 100), ...P.Q(['And the balls of Ana and Bruno?', '¿Y las de Ana y Bruno?'], 'hot', 200) }),
        at('They stay as they are: the shop does not have them, nor a list of who bought. Inflating is @PostConstruct, deflating is @PreDestroy, and the balls sold are the prototypes.', 'Quedan como están: la tienda no las tiene, ni anotó quién compró. Inflar es @PostConstruct, desinflar es @PreDestroy, y las pelotas vendidas son los prototypes.', { b1: P.R(400, 60, 'prototype', 'hot', 100), b2: P.R(400, 104, 'prototype', 'hot', 100), own: P.R(105, 82, 'singleton', 'ok', 100), ...P.Q(['it only takes care of what it keeps', 'solo se ocupa de lo que se guarda'], 'ok', 200) }),
      ),
    ),
  ],
}));

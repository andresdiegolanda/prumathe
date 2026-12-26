/* 53 Actuator and its endpoints: a starter that adds addresses to look at the application from inside
   while it runs. Almost all are enabled, but over HTTP only health is exposed until a property says
   more. One of them, loggers, also changes something. */
SPRING_LESSON('actuator', ({ B, M, F, Q, T, W, tip, at, P }) => ({
  intro: B('Windows to look at your application from inside, while it runs.', 'Ventanas para mirar tu aplicación por dentro, mientras corre.'),

  scenes: [
    F(
      B('A dependency, and windows', 'Una dependencia, y ventanas'),
      [
        M('Which beans does the application of the club have, right now, while it runs? From outside it cannot be seen. To be able to ask, the club adds the Actuator starter to its `pom.xml` and starts it again.', '¿Qué beans tiene la aplicación del club, ahora mismo, mientras corre? Desde afuera no se ve. Para poder preguntarle, el club agrega el starter de Actuator a su `pom.xml` y la vuelve a arrancar.', { mark: ['pom:2'], at: 'pom' }),
        M('With it come the endpoints: each one answers a question about the application itself. `beans` looks at the container, `env` at the properties and `loggers` at the levels of the log.', 'Con él vienen los endpoints: cada uno contesta una pregunta sobre la aplicación misma. `beans` mira el contenedor, `env` las propiedades y `loggers` los niveles del log.', { go: ['endpoints', 'pom:2', 'w-info', 'blue'], mark: ['w-beans', 'w-env', 'w-loggers'], at: 'w-beans' }),
        M('Over HTTP they all go under `/actuator`. The browser asks for `health`, which says whether the application is well, and gets an answer.', 'Por HTTP van todos debajo de `/actuator`. El navegador pide `health`, que dice si la aplicación está bien, y recibe una response.', { go: ['UP', 'w-health', 'browser', 'green'], add: [['text', 35, 396, '/actuator/health: 200', 12.5, 'green', 'start'], ['dot', 496, 135, 6, 'green']], mark: ['w-health'], at: 'browser' }),
        M('Then it asks for `beans`, and gets a 404, as if it did not exist. It is enabled, but over HTTP that window is closed: at the start, only `health` is open.', 'Después pide `beans`, y recibe un 404, como si no existiera. Está habilitado, pero por HTTP esa ventana está cerrada: de entrada, la única abierta es `health`.', { go: ['beans?', 'browser', 'w-beans', 'purple'], add: [['text', 35, 418, '/actuator/beans: 404', 12.5, 'red', 'start'], ['cross', 496, 197, 6]], mark: ['w-beans'], at: 'w-beans' }),
      ],
      B('Being closed is the starting point, not a failure. These windows show too much for Boot to open them without asking you.', 'Que estén cerradas es el punto de partida, no una falla. Estas ventanas muestran demasiado para que Boot las abra sin preguntarte.'),
    ),
    F(
      B('You say which ones open', 'Vos decís cuáles se abren'),
      [
        M('The club writes in a property the list of endpoints that it wants over HTTP. That list replaces the default list of Boot, which only said `health`: that is why `health` is written again.', 'El club escribe en una propiedad la lista de los que quiere por HTTP. Esa lista reemplaza a la de Boot, que solo decía `health`: por eso `health` está escrito otra vez.', { mark: ['file:1', 'file:2'], at: 'file' }),
        M('At startup, Boot reads it and opens those four. That is exposing an endpoint: letting it be reached from outside.', 'Al arrancar, Boot la lee y abre esas cuatro. Eso es exponer un endpoint: dejar que se llegue a él desde afuera.', { go: [B('open', 'abrir'), 'file:2', 'w-env', 'orange'], mark: ['w-health', 'w-beans', 'w-env', 'w-loggers'], at: 'w-env' }),
        M('Now `env` shows the properties to whoever reaches the port, and not only to you. Opening a window does not say who can look through it.', 'Ahora `env` le muestra las propiedades a cualquiera que llegue al puerto, y no solo a vos. Abrir una ventana no dice quién puede mirar por ella.', { go: ['server.port', 'props', 'w-env', 'green'], mark: ['w-env', 'props'], at: 'props' }),
        M('The last one is different. `shutdown` turns the application off, and it comes disabled: even if the list named it, it would not open. An endpoint answers when it is enabled and exposed.', 'La última es distinta. `shutdown` apaga la aplicación, y viene deshabilitado: aunque la lista lo nombrara, no se abriría. Un endpoint contesta cuando está habilitado y expuesto.', { mark: ['w-shutdown'], at: 'w-shutdown' }),
      ],
      B('This list is only for HTTP. JMX, the standard way in Java to manage a program from outside, has its own list, and there they are all exposed. But in Boot JMX comes switched off.', 'Esta lista vale solo para HTTP. JMX, la manera estándar de Java de administrar un programa desde afuera, tiene su propia lista, y ahí están todos expuestos. Pero en Boot JMX viene apagado.'),
    ),
    F(
      B('A window that also changes something', 'Una ventana que además cambia algo'),
      [
        M('Somebody asks for Ana. The controller writes a line of level `DEBUG`, but the log is set to `WARN`: what is less serious than a warning is not shown. The terminal stays empty.', 'Alguien pide a Ana. El controller escribe una línea de nivel `DEBUG`, pero el log está en `WARN`: lo que es menos grave que un aviso no se muestra. La terminal queda vacía.', { go: ['GET /members/1', 'browser', 'bean', 'purple'], mark: ['code:1', 'logger'], at: 'logger' }),
        M('Today that line is needed, and nobody wants to stop the application. A `POST` goes to `loggers`, with the name of the logger in the address and the new level in the body.', 'Hoy hace falta esa línea, y nadie quiere frenar la aplicación. Va un `POST` a `loggers`, con el nombre del logger en la dirección y el nivel nuevo en el cuerpo.', { go: ['DEBUG', 'post:1', 'w-loggers', 'purple'], mark: ['post:1', 'w-loggers'], at: 'post' }),
        M('The endpoint changes the level of `club.lab53`, the package of the club, right there. No file was touched, and the application did not start again.', 'El endpoint le cambia el nivel a `club.lab53`, el paquete del club, ahí mismo. No se tocó ningún archivo, y la aplicación no volvió a arrancar.', { go: ['DEBUG', 'w-loggers', 'logger', 'blue'], add: [['cross', 567, 371, 7], ['chip', 634, 360, 'DEBUG', 'mint']], mark: ['logger'], at: 'logger' }),
        M('Somebody asks for Ana again. The same line of code runs, and this time it reaches the terminal.', 'Alguien vuelve a pedir a Ana. Corre la misma línea de código, y esta vez llega a la terminal.', { go: ['GET /members/1', 'browser', 'bean', 'purple'], add: [['chip', 42, 387, 'DEBUG MemberController: found Ana', 'mint']], mark: ['out', 'code:1'], at: 'out' }),
      ],
      B('The change lives in this process, and lasts as long as it does: when the application starts again, the level comes from its configuration once more.', 'El cambio vive en este proceso, y dura lo que dura él: cuando la aplicación vuelve a arrancar, el nivel es otra vez el de su configuración.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('One dependency, and windows to look inside.', 'Una dependencia, y ventanas para mirar adentro.'),
      t('Only the ones that the list says are open.', 'Se abren solo las que dice la lista.'),
      t('A level changes, and nothing starts again.', 'Cambia un nivel, y nada vuelve a arrancar.'),
    ];
    let s = k.heading(t('ACTUATOR AND ITS ENDPOINTS', 'ACTUATOR Y SUS ENDPOINTS'), claims[step]) + k.moment(step === 1 ? 'start' : 'call');

    const about = {
      health: t('health: whether the application is well.', 'health: si la aplicación está bien.'),
      info: t('info: what you want to tell about the application. It starts empty.', 'info: lo que quieras contar de la aplicación. Arranca vacío.'),
      beans: t('beans: every bean of the container, with its class and its scope.', 'beans: todos los beans del contenedor, con su clase y su scope.'),
      conditions: t('conditions: the conditions report of the auto-configuration.', 'conditions: el informe de condiciones de la auto-configuración.'),
      mappings: t('mappings: which method answers each address.', 'mappings: qué método contesta cada dirección.'),
      env: t('env: the properties, and which source each one comes from.', 'env: las propiedades, y de qué fuente sale cada una.'),
      loggers: t('loggers: the level of each logger. With a POST, it changes it.', 'loggers: el nivel de cada logger. Con un POST, lo cambia.'),
      metrics: t('metrics: what the application measures about itself.', 'metrics: lo que la aplicación mide de sí misma.'),
      shutdown: t('shutdown: turns the application off. It is the only one that comes disabled.', 'shutdown: apaga la aplicación. Es el único que viene deshabilitado.'),
    };
    const ids = Object.keys(about);
    const mode = step === 1 ? k.value('open', 'list') : 'list';
    const open = { list: ['health', 'beans', 'env', 'loggers'], none: ['health'], all: ids.filter((id) => !['env', 'beans', 'shutdown'].includes(id)) }[mode];

    // The little window of each endpoint: open, closed with its shutter, disabled, or not said yet.
    const glass = (x, y, state) => {
      const c = state === 'open' ? C.blue : C.muted;
      const inside = { open: `M${x + 8} ${y}V${y + 14}M${x} ${y + 7}H${x + 16}`, closed: `M${x} ${y + 3.5}H${x + 16}M${x} ${y + 7}H${x + 16}M${x} ${y + 10.5}H${x + 16}`, off: `M${x} ${y}L${x + 16} ${y + 14}M${x + 16} ${y}L${x} ${y + 14}` }[state] || '';
      return `<rect x="${x}" y="${y}" width="16" height="14" rx="2" fill="${state === 'open' ? C.sky : 'none'}" stroke="${c}" stroke-width="1.5"/><path d="${inside || `M${x} ${y}`}" stroke="${c}" stroke-width="1.5" fill="none"/>`;
    };
    const names = { open: t('Open: it answers over HTTP.', 'Abierta: contesta por HTTP.'), closed: t('Closed: over HTTP, 404.', 'Cerrada: por HTTP, 404.'), off: t('Disabled: naming it in the list is not enough.', 'Deshabilitada: no alcanza con nombrarla en la lista.') };

    // The application, the same in the three scenes: its windows and what is behind them.
    s += k.zone(350, 92, 375, 320, step === 1 ? t('THE APPLICATION', 'LA APLICACIÓN') : t('THE APPLICATION, RUNNING', 'LA APLICACIÓN, CORRIENDO'));
    s += k.container('container', 530, 132, 182, 170);
    s += k.bean('bean', 541, 156, 160, 'memberController', 'MemberController', { info: t('A bean of the club: it answers the members.', 'Un bean del club: contesta los socios.') });
    s += k.sources(541, 236, 160, [{ id: 'props', name: t('properties', 'propiedades'), rows: [['server.port', '8080']], info: t('The properties of the application. The endpoint env shows all of them.', 'Las propiedades de la aplicación. El endpoint env las muestra todas.') }]);
    s += k.box(530, 326, 182, 64, 'club.lab53', ' ', C.ink, 'logger', t('The logger of the package of the club, with its level. It belongs to the logging library, not to the container.', 'El logger del paquete del club, con su nivel. Es de la biblioteca de logs, no del contenedor.'));
    s += k.chip(541, 360, 'WARN', C.amber);
    ids.forEach((id, i) => {
      const y = 122 + i * 31;
      const state = step === 0 ? '' : id === 'shutdown' ? 'off' : open.includes(id) ? 'open' : 'closed';
      s += k.box(365, y, 145, 26, id, '', step === 0 || state === 'open' ? C.blue : C.muted, 'w-' + id, about[id] + (state ? ' ' + names[state] : ''));
      s += glass(372, y + 6, state);
    });
    s += k.line(512, 197, 538, 197, C.line) + k.line(512, 290, 538, 272, C.line) + k.line(512, 321, 527, 340, C.line);
    if (step > 0) {
      s += glass(365, 424, 'open') + k.txt(388, 436, t('open', 'abierta'), 12, C.muted);
      s += glass(465, 424, 'closed') + k.txt(488, 436, t('closed', 'cerrada'), 12, C.muted);
      s += glass(565, 424, 'off') + k.txt(588, 436, t('disabled', 'deshabilitada'), 12, C.muted);
    }

    if (step === 0) {
      s += k.code('pom', 35, 96, 300, 'pom.xml', ['<artifactId>', '  spring-boot-starter-actuator', '</artifactId>'], {
        info: t('The dependency, shortened: it also has its groupId. The version comes from the BOM of Boot.', 'La dependencia, abreviada: también lleva su groupId. La versión sale del BOM de Boot.'),
      });
      s += k.caller('browser', 35, 320, 220, t('the browser', 'el navegador'), 'GET /actuator/...', { info: t('Whoever asks over HTTP. Actuator does not know whether it is you.', 'Quien pregunta por HTTP. Actuator no sabe si sos vos.') });
      s += k.call(259, 345, 346, 345);
      return s;
    }

    if (step === 1) {
      const lines = {
        list: ['management.endpoints.web.exposure.include=\\', '  health,beans,env,loggers'],
        none: [t('# nobody wrote the property', '# nadie escribió la propiedad')],
        all: ['management.endpoints.web.exposure.include=*', 'management.endpoints.web.exposure.exclude=\\', '  env,beans'],
      }[mode];
      s += k.code('file', 35, 96, 300, 'application.properties', lines, {
        size: 10.5,
        info: t('The property that says which endpoints are exposed over HTTP. The backslash only continues the line below.', 'La propiedad que dice qué endpoints se exponen por HTTP. La barra invertida solo sigue en la línea de abajo.'),
      });
      if (mode === 'none')
        k.story([
          M('Nobody wrote the property, so the value of Boot rules: `health`, and nothing else.', 'Nadie escribió la propiedad, así que manda el valor de Boot: `health`, y nada más.', { mark: ['file:1', 'w-health'], at: 'w-health' }),
          M('The rest is still enabled, but over HTTP nobody can reach it.', 'Lo demás sigue habilitado, pero por HTTP nadie puede llegar.', { mark: ['w-info', 'w-beans', 'w-env', 'w-loggers'], at: 'w-env' }),
        ]);
      if (mode === 'all')
        k.story([
          M('The asterisk means all of them, and the second property takes two out. When both name the same one, `exclude` wins.', 'El asterisco quiere decir todos, y la segunda propiedad saca dos. Cuando las dos nombran al mismo, gana `exclude`.', { go: [B('close', 'cerrar'), 'file:3', 'w-env', 'orange'], mark: ['file:1', 'file:3', 'w-env', 'w-beans'], at: 'w-env' }),
          M('And `shutdown` stays shut, even with the asterisk: it is not enabled, and the list does not enable anything.', 'Y `shutdown` sigue sin abrirse, incluso con el asterisco: no está habilitado, y la lista no habilita nada.', { mark: ['w-shutdown'], at: 'w-shutdown' }),
        ]);
      k.toggle('open', 'What the file says', 'Qué dice el archivo', [['list', 'a list', 'una lista'], ['none', 'nothing', 'nada'], ['all', 'all but two', 'todos menos dos']], mode);
      return s;
    }

    s += k.code('post', 35, 96, 300, 'POST /actuator/loggers/club.lab53', ['{"configuredLevel":"DEBUG"}'], { color: C.purple, info: t('The request that changes the level: the logger goes in the address, and the level in the body.', 'El request que cambia el nivel: el logger va en la dirección, y el nivel en el cuerpo.') });
    s += k.code('code', 35, 168, 300, 'MemberController.java', ['log.debug("found {}", member.name());'], { info: t('The line that the controller runs each time it finds a member.', 'La línea que corre el controller cada vez que encuentra un socio.') });
    s += k.caller('browser', 35, 290, 220, t('who asks', 'quien pide'), 'GET /members/1', { info: t('The same request, before and after the change.', 'El mismo request, antes y después del cambio.') });
    s += k.call(259, 315, 346, 315);
    s += k.output('out', 35, 364, 300, 'TERMINAL', [''], { info: t('What the application writes. It starts empty.', 'Lo que escribe la aplicación. Arranca vacía.') });
    return s;
  },

  experiment: B('In the second scene, choose «all but two». Which windows are still not open, and is the reason the same for the three?', 'En la segunda escena, elegí «todos menos dos». ¿Qué ventanas siguen sin abrirse, y es por el mismo motivo en las tres?'),

  lab: [
    {
      title: B('Without touching anything', 'Sin tocar nada'),
      text: B('Look in `pom.xml` for the Actuator starter. The experiment starts the application without reading `application.properties`, so nobody has said anything about the endpoints. The page `/actuator` has a link to each one that is exposed.', 'Buscá en `pom.xml` el starter de Actuator. El experimento arranca la aplicación sin leer `application.properties`, así que nadie dijo nada de los endpoints. La página `/actuator` tiene un enlace a cada uno de los expuestos.'),
      open: ['pom.xml', 'ActuatorTest.java'],
      predict: B('Which endpoints will answer over HTTP: all, some or none?', '¿Qué endpoints van a contestar por HTTP: todos, algunos o ninguno?'),
      scene: 0,
      run: 'untouched',
      see: [T('Only `health`. The other two answer 404, the code for what does not exist.', 'Solo `health`. Los otros dos contestan 404, el código de lo que no existe.', 'Listed in /actuator: [health]', 'health: 200', 'info: 404', 'beans: 404', 'Is there a beansEndpoint in the container? false')],
      why: B('For HTTP, the list of Boot has one name. And the last line says something more: Boot creates the bean of an endpoint only if it is enabled and also exposed in some way. `beans` is enabled, but over HTTP it is not exposed, and JMX, the other way, comes switched off. So there is no bean.', 'Para HTTP, la lista de Boot tiene un solo nombre. Y la última línea dice algo más: Boot crea el bean de un endpoint solo si está habilitado y además expuesto de alguna manera. `beans` está habilitado, pero por HTTP no está expuesto, y JMX, el otro camino, viene apagado. Así que no hay bean.'),
      limit: B('It is what this version of Boot does. Up to 2.4, `info` was also open from the start.', 'Es lo que hace esta versión de Boot. Hasta la 2.4, `info` también estaba abierto de entrada.'),
    },
    {
      title: B('Walk through them in the browser', 'Recorrelos en el navegador'),
      text: B('Open `application.properties`: its first property names eight endpoints. This line starts the application and leaves it running. Open `http://127.0.0.1:18100/actuator` in your browser and visit the addresses that it lists. When you finish, stop it with Ctrl+C.', 'Abrí `application.properties`: su primera propiedad nombra ocho endpoints. Esta línea arranca la aplicación y la deja andando. Abrí `http://127.0.0.1:18100/actuator` en tu navegador y visitá las direcciones que lista. Cuando termines, frenala con Ctrl+C.'),
      open: ['application.properties', 'MemberController.java'],
      predict: B('`threaddump`, which shows what each thread is doing, is not in the list. What will the browser get?', '`threaddump`, que muestra qué está haciendo cada hilo, no está en la lista. ¿Qué va a recibir el navegador?'),
      scene: 1,
      app: true,
      see: [
        T('Boot says how many it exposed, and under which address.', 'Boot dice cuántos expuso, y debajo de qué dirección.', "INFO  EndpointLinksResolver: Exposing 8 endpoint(s) beneath base path '/actuator'"),
        W('The links, one for each endpoint of the list.', 'Los enlaces, uno para cada endpoint de la lista.', '/actuator', { text: ['http://127.0.0.1:18100/actuator/beans', 'http://127.0.0.1:18100/actuator/mappings'] }),
        W('The application is well.', 'La aplicación está bien.', '/actuator/health', { text: '{"status":"UP"}' }),
        W('Empty: `info` tells what you put in it, and the club put nothing.', 'Vacío: `info` cuenta lo que le pongas, y el club no le puso nada.', '/actuator/info', { text: '{}' }),
        W('The level of the club: nobody set it, so it takes the general one.', 'El nivel del club: nadie se lo fijó, así que toma el general.', '/actuator/loggers/club.lab53', { text: '{"configuredLevel":null,"effectiveLevel":"INFO"}' }),
        W('The one that is not in the list.', 'El que no está en la lista.', '/actuator/threaddump', { status: 404 }),
      ],
      why: B('The property `management.endpoints.web.exposure.include` replaces the list of Boot. What it names is exposed, and what it does not name answers 404, although it is enabled.', 'La propiedad `management.endpoints.web.exposure.include` reemplaza la lista de Boot. Lo que nombra queda expuesto, y lo que no nombra contesta 404, aunque esté habilitado.'),
      limit: B('In the kit you can open eight because the port only listens on your machine. In an application that others reach, each name on that list is information that you hand over.', 'En el kit podés abrir ocho porque el puerto solo escucha en tu máquina. En una aplicación a la que llegan otros, cada nombre de esa lista es información que entregás.'),
    },
    {
      title: B('All of them, except two', 'Todos, menos dos'),
      text: B('The experiment starts the application with `include=*` and `exclude=env,beans`. It passes them as arguments, which win over the file. Then it counts the endpoints of `/actuator` and looks for five of them.', 'El experimento arranca la aplicación con `include=*` y `exclude=env,beans`. Los pasa como argumentos, que le ganan al archivo. Después cuenta los endpoints de `/actuator` y busca cinco de ellos.'),
      open: ['ActuatorTest.java'],
      predict: B('`env` is in the asterisk and in the `exclude`. Which one wins? And `shutdown`, which nobody excludes, will it be there?', '`env` está en el asterisco y en el `exclude`. ¿Cuál gana? Y `shutdown`, que nadie excluye, ¿va a estar?'),
      scene: 1,
      run: 'allButTwo',
      see: [T('Eleven. The two excluded ones are missing, and so is `shutdown`.', 'Once. Faltan los dos excluidos, y también `shutdown`.', 'How many? 11', 'mappings: true', 'threaddump: true', 'env: false', 'beans: false', 'shutdown: false')],
      why: B('`exclude` wins over `include`. `shutdown` is missing for another reason: it is the only one that comes disabled, and exposing does not enable. To answer, an endpoint needs both things.', '`exclude` le gana a `include`. `shutdown` falta por otro motivo: es el único que viene deshabilitado, y exponer no habilita. Para contestar, un endpoint necesita las dos cosas.'),
      limit: B('They are eleven with the libraries of this lab. There are endpoints that only appear if their library is there, such as the `flyway` endpoint, for the library that migrates databases.', 'Son once con las bibliotecas de este laboratorio. Hay endpoints que solo aparecen si está su biblioteca, como el endpoint `flyway`, de la biblioteca que migra bases de datos.'),
      change: {
        text: B('In `allButTwo`, add a third argument to `start`: `"--management.endpoint.shutdown.enabled=true"`. Run it again.', 'En `allButTwo`, agregale a `start` un tercer argumento: `"--management.endpoint.shutdown.enabled=true"`. Volvé a correr.'),
        result: B('It prints `How many? 12` and `shutdown: true`, and ends with `FAILED` because the assertion expects 11. Now it is enabled, and the asterisk exposes it. Take the argument out before you go on.', 'Imprime `How many? 12` y `shutdown: true`, y termina con `FAILED` porque la aserción espera 11. Ahora está habilitado, y el asterisco lo expone. Sacá el argumento antes de seguir.'),
        covered: 'shutdownEnabled',
      },
    },
    {
      title: B('Three questions about the inside', 'Tres preguntas sobre el adentro'),
      text: B('The experiment asks three endpoints over HTTP. The answers are JSON, and very long: from each one it takes a single line.', 'El experimento les pregunta a tres endpoints por HTTP. Las responses son JSON, y muy largas: de cada una saca una sola línea.'),
      open: ['ActuatorTest.java', 'MemberController.java'],
      predict: B('You want to know which method answers `GET /members/1`. Which of the three do you ask: `beans`, `conditions` or `mappings`?', 'Querés saber qué método contesta `GET /members/1`. ¿A cuál de los tres le preguntás: `beans`, `conditions` o `mappings`?'),
      scene: 1,
      run: 'lookInside',
      see: [T('What is there, why Boot put it there, and who answers.', 'Qué hay, por qué lo puso Boot, y quién contesta.', 'beans: memberController, singleton, club.lab53.MemberController', "conditions: @ConditionalOnClass found required class 'org.springframework.web.servlet.DispatcherServlet'", 'mappings: GET /members/{id} -> club.lab53.MemberController#byId(int)')],
      why: B('`mappings` has the table of addresses and methods. `beans` lists the container, and `conditions` is the conditions report of the auto-configuration, here the entry of `DispatcherServletAutoConfiguration`.', '`mappings` tiene la tabla de direcciones y métodos. `beans` lista el contenedor, y `conditions` es el informe de condiciones de la auto-configuración, acá la entrada de `DispatcherServletAutoConfiguration`.'),
      limit: B('They tell how the application was put together. That `mappings` shows an address does not mean that it answers well.', 'Cuentan cómo quedó armada la aplicación. Que `mappings` muestre una dirección no quiere decir que conteste bien.'),
    },
    {
      title: B('Two secrets', 'Dos secretos'),
      text: B('In `application.properties` there are two invented secrets with the same value: `club.door-password` and `club.door-code`. The experiment asks `env` for each one.', 'En `application.properties` hay dos secretos inventados con el mismo valor: `club.door-password` y `club.door-code`. El experimento le pide a `env` cada uno.'),
      open: ['application.properties', 'ActuatorTest.java'],
      predict: B('Will `env` show the two values, one or none?', '¿`env` va a mostrar los dos valores, uno o ninguno?'),
      scene: 1,
      run: 'twoSecrets',
      see: [T('One is covered and the other one is in full view.', 'Uno está tapado y el otro quedó a la vista.', 'club.door-password: ******', 'club.door-code: 1234')],
      why: B('In this version `env` decides by the name of the property: it covers the ones that end in `password`, `secret`, `key` or `token`, and a few more. `code` is not one of those words.', 'En esta versión `env` decide por el nombre de la propiedad: tapa las que terminan en `password`, `secret`, `key` o `token`, y algunas más. `code` no es una de esas palabras.'),
      limit: B('It is a help, not a guarantee. The names of your properties are visible in any case, and also every value whose name gives nothing away.', 'Es una ayuda, no una garantía. Los nombres de tus propiedades se ven igual, y también todo valor cuyo nombre no lo delate.'),
    },
    {
      title: B('Another log level, without restarting', 'Otro nivel de log, sin reiniciar'),
      text: B('Look in `MemberController` for the line `log.debug`. The experiment asks for Ana, changes the level of `club.lab53` with a `POST` to `loggers`, asks for Ana again and, at the end, starts the application a second time. In the tests of the kit, the general level is `WARN`.', 'Buscá en `MemberController` la línea `log.debug`. El experimento pide a Ana, le cambia el nivel a `club.lab53` con un `POST` a `loggers`, vuelve a pedir a Ana y, al final, arranca la aplicación por segunda vez. En los tests del kit, el nivel general es `WARN`.'),
      open: ['MemberController.java', 'ActuatorTest.java'],
      predict: B('Ana is asked for twice. How many times will `found Ana` come out? And what level will there be after starting again?', 'A Ana la piden dos veces. ¿Cuántas veces va a salir `found Ana`? ¿Y qué nivel va a haber después de volver a arrancar?'),
      scene: 2,
      run: 'changeLogLevel',
      see: [T('Only once, after the `POST`. And when it starts again, the change is gone.', 'Una sola, después del `POST`. Y al volver a arrancar, el cambio ya no está.', 'Level: WARN', 'POST: 204', 'Level: DEBUG', 'DEBUG MemberController: found Ana', 'Started again: WARN')],
      why: B('The endpoint asks the logging library to change the level in memory. 204 means that it did it and has nothing to tell. No file knows about it, so the second startup begins from the configuration.', 'El endpoint le pide a la biblioteca de logs que cambie el nivel en memoria. 204 quiere decir que lo hizo y no tiene nada que contar. Ningún archivo se enteró, así que el segundo arranque sale de la configuración.'),
      limit: B('It changes only the process that receives the `POST`. If the club has three copies of the application running, the other two stay as they were.', 'Cambia solo el proceso que recibe el `POST`. Si el club tiene tres copias de la aplicación corriendo, las otras dos quedan como estaban.'),
    },
    {
      title: B('The other way in', 'La otra entrada'),
      text: B('JMX is the standard way in Java to manage a program from outside, with tools such as JConsole. In Boot it comes switched off. The experiment switches it on with `spring.jmx.enabled=true`, again without reading `application.properties`, and lists the endpoints that can be reached by each way.', 'JMX es la manera estándar de Java de administrar un programa desde afuera, con herramientas como JConsole. En Boot viene apagado. El experimento lo prende con `spring.jmx.enabled=true`, otra vez sin leer `application.properties`, y lista los endpoints a los que se llega por cada camino.'),
      open: ['ActuatorTest.java'],
      predict: B('Over HTTP there is only `health`. Will there be only one over JMX too?', 'Por HTTP está solo `health`. ¿Por JMX también va a haber uno solo?'),
      scene: 1,
      run: 'overJmx',
      see: [T('One over HTTP and twelve over JMX, in the same application.', 'Uno por HTTP y doce por JMX, en la misma aplicación.', 'Over HTTP: [health]', 'Over JMX: [Beans, Caches, Conditions, Configprops, Env, Health, Info, Loggers, Mappings, Metrics, Scheduledtasks, Threaddump]')],
      why: B('They are two lists, with two properties: the HTTP list starts with `health`, and the JMX list, `management.endpoints.jmx.exposure.include`, starts with the asterisk.', 'Son dos listas, con dos propiedades: la de HTTP arranca con `health`, y la de JMX, `management.endpoints.jmx.exposure.include`, arranca con el asterisco.'),
      limit: B('The experiment looks from inside the same process. For another machine to reach the application over JMX, Java itself has to be started with that option.', 'El experimento mira desde adentro del mismo proceso. Para que otra máquina llegue a la aplicación por JMX, hay que arrancar Java mismo con esa opción.'),
    },
  ],

  takeaway: B(
    'Actuator adds endpoints to look at the application while it runs. To answer, an endpoint has to be enabled, and all are except `shutdown`, and exposed: over HTTP, only `health` until `management.endpoints.web.exposure.include` says more. Exposing is not protecting: open only what you need.',
    'Actuator agrega endpoints para mirar la aplicación mientras corre. Para contestar, un endpoint tiene que estar habilitado, y lo están todos menos `shutdown`, y expuesto: por HTTP, solo `health` hasta que `management.endpoints.web.exposure.include` diga más. Exponer no es proteger: abrí solo lo que necesites.',
  ),

  source: ['Spring Boot 2.5 · Exposing Endpoints', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/actuator.html#actuator.endpoints.exposing'],

  changed: {
    since: '3.0',
    text: B('Over HTTP it is still only `health`. Since Spring Boot 3.0, over JMX it is also only `health`, and `env` covers all the values, whatever the property is called, unless you ask it to show them. Since 3.4, `management.endpoint.shutdown.enabled=true` is deprecated: you write `management.endpoint.shutdown.access=unrestricted`. And since 3.5, `heapdump` comes disabled too, like `shutdown`.', 'Por HTTP sigue siendo solo `health`. Desde Spring Boot 3.0, por JMX también es solo `health`, y `env` tapa todos los valores, se llame como se llame la propiedad, salvo que le pidas que los muestre. Desde la 3.4, `management.endpoint.shutdown.enabled=true` está deprecada: se escribe `management.endpoint.shutdown.access=unrestricted`. Y desde la 3.5, `heapdump` también viene deshabilitado, como `shutdown`.'),
    source: ['Spring Boot 3.0 Migration Guide', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide'],
  },

  terms: [
    {
      id: 'actuator',
      short: B('The part of Spring Boot that lets you look at an application while it runs, and change a few things in it.', 'La parte de Spring Boot que te deja mirar una aplicación mientras corre, y cambiarle algunas cosas.'),
      more: B('It arrives with a starter, `spring-boot-starter-actuator`, and everything that it offers, it offers through its endpoints.', 'Llega con un starter, `spring-boot-starter-actuator`, y todo lo que ofrece lo ofrece por sus endpoints.'),
      match: { en: ['Actuator'], es: ['Actuator'] },
      see: ['endpoint', 'starter'],
      scene: 0,
    },
    {
      id: 'endpoint',
      short: B('In Actuator, each of the questions that can be asked to a running application: `health`, `beans`, `env`...', 'En Actuator, cada una de las preguntas que se le pueden hacer a una aplicación que está corriendo: `health`, `beans`, `env`...'),
      more: B('It answers if it is enabled and exposed. Over HTTP it has its address under `/actuator`. Outside Actuator, many people call any address of an API an endpoint.', 'Contesta si está habilitado y expuesto. Por HTTP tiene su dirección debajo de `/actuator`. Fuera de Actuator, mucha gente llama endpoint a cualquier dirección de una API.'),
      match: { en: ['endpoint', 'endpoints'], es: ['endpoint', 'endpoints'] },
      see: ['actuator'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('You add `spring-boot-starter-actuator` to a web application with Boot 2.5, and touch nothing else. What answers under `/actuator`?', 'Agregás `spring-boot-starter-actuator` a una aplicación web con Boot 2.5, y no tocás nada más. ¿Qué contesta debajo de `/actuator`?'),
      [
        B('Only `health`, although almost all the others are enabled', 'Solo `health`, aunque casi todos los demás están habilitados'),
        B('All of them, except `shutdown`, which comes disabled', 'Todos, menos `shutdown`, que viene deshabilitado'),
        B('None, until a property gives the list of the exposed ones', 'Ninguno, hasta que una propiedad dé la lista de los expuestos'),
      ],
      0,
      B('Enabled and exposed are two different things. Over HTTP, the list of the exposed ones starts with `health` alone; almost all the rest is enabled, and waits for you to name it.', 'Habilitado y expuesto son dos cosas distintas. Por HTTP, la lista de los expuestos arranca con `health` solo; casi todo lo demás está habilitado, y espera que lo nombres.'),
      [
        null,
        B('That describes which ones are enabled. In `untouched`, `beans` is enabled and even so it answered 404.', 'Eso describe cuáles están habilitados. En `untouched`, `beans` está habilitado y sin embargo contestó 404.'),
        B('That property exists, but it has a starting value: without writing it, there was one link in `/actuator`.', 'Esa propiedad existe, pero tiene un valor de partida: sin escribirla, había un enlace en `/actuator`.'),
      ],
      tip(
        2,
        at('A shop opens in the square. It has four windows, and the four work: nobody has to repair anything.', 'Abre un local en la plaza. Tiene cuatro ventanas, y las cuatro funcionan: no hay que arreglar nada.', { shop: P.L(60, 45, 520, 110), w0: P.B(80, 70, 110, 60, ['door bell', 'timbre']), w1: P.B(205, 70, 110, 60, ['stock', 'depósito']), w2: P.B(330, 70, 110, 60, ['till', 'caja']), w3: P.B(455, 70, 110, 60, ['office', 'oficina']) }),
        at('On the first day, the owner lowers the shutters of the windows that show the inside of the business.', 'El primer día, el dueño baja las persianas de las que dan a lo de adentro del negocio.', { w1: P.B(205, 70, 110, 60, ['stock', 'depósito'], 'dim', ['shutter', 'persiana']), w2: P.B(330, 70, 110, 60, ['till', 'caja'], 'dim', ['shutter', 'persiana']), w3: P.B(455, 70, 110, 60, ['office', 'oficina'], 'dim', ['shutter', 'persiana']), ...P.Q(['Do they work? And what is seen from the street?', '¿Funcionan? ¿Y qué se ve desde la calle?'], 'hot', 200) }),
        at('They work, but from the street only the bell is seen. Working is being enabled; having the shutter up is being exposed.', 'Funcionan, pero desde la calle se ve solo el timbre. Funcionar es estar habilitado; tener la persiana levantada es estar expuesto.', { w0: P.B(80, 70, 110, 60, 'health', 'ok'), w1: P.B(205, 70, 110, 60, 'beans', 'dim', '404'), w2: P.B(330, 70, 110, 60, 'env', 'dim', '404'), w3: P.B(455, 70, 110, 60, 'loggers', 'dim', '404'), ...P.Q(['enabled, and not exposed', 'habilitados, y no expuestos'], 'ok', 200) }),
      ),
    ),
    Q(
      B('With `management.endpoints.web.exposure.include=*`, `/actuator/shutdown` still answers 404. Why?', 'Con `management.endpoints.web.exposure.include=*`, `/actuator/shutdown` sigue contestando 404. ¿Por qué?'),
      [
        B('Because the asterisk only covers the endpoints that just read data', 'Porque el asterisco abarca solo a los endpoints que leen datos'),
        B('Because `shutdown` exists only over JMX, and never over HTTP', 'Porque `shutdown` existe solo por JMX, y nunca por HTTP'),
        B('Because it is not enabled, and exposing it does not enable it', 'Porque no está habilitado, y exponerlo no lo habilita'),
      ],
      2,
      B('It is the only one that comes disabled. With `management.endpoint.shutdown.enabled=true`, the same asterisk exposes it, as `shutdownEnabled` shows.', 'Es el único que viene deshabilitado. Con `management.endpoint.shutdown.enabled=true`, el mismo asterisco lo expone, como muestra `shutdownEnabled`.'),
      [
        B('The asterisk covers all of them: it also opens `loggers`, which changes levels with a `POST`.', 'El asterisco abarca a todos: también abre `loggers`, que cambia niveles con un `POST`.'),
        B('It can be exposed over HTTP: with one more property, it appeared in the list of `/actuator`.', 'Se puede exponer por HTTP: con una propiedad más, apareció en la lista de `/actuator`.'),
        null,
      ],
      tip(
        2,
        at('In the club, the light of a court needs two switches: the general switch, on the board, and the switch of the court.', 'En el club, la luz de una cancha necesita dos llaves: la general, en el tablero, y la de la cancha.', { b: P.B(60, 70, 150, 60, ['the board', 'el tablero']), a1: P.A(215, 100, 255, 100), c: P.B(260, 70, 150, 60, ['the switch', 'la llave']), a2: P.A(415, 100, 455, 100), l: P.B(460, 70, 120, 60, ['the light', 'la luz'], 'dim') }),
        at('On court 4 the board is off. Bruno turns on the switches of all the courts, one after another.', 'En la cancha 4 el tablero está bajo. Bruno prende las llaves de todas las canchas, una atrás de otra.', { b: P.B(60, 70, 150, 60, ['the board', 'el tablero'], 'dim', ['court 4: off', 'cancha 4: bajo']), c: P.B(260, 70, 150, 60, ['the switch', 'la llave'], 'hot', ['all: on', 'todas: prendidas']), ...P.Q(['Does court 4 light up?', '¿Se prende la cancha 4?'], 'hot', 190) }),
        at('No: one switch does not do the work of the other. The board is enabling, and the switch is exposing.', 'No: una llave no hace el trabajo de la otra. El tablero es habilitar, y la llave es exponer.', { b: P.B(60, 70, 150, 60, 'enabled', 'bad', 'false'), c: P.B(260, 70, 150, 60, 'include', 'ok', '*'), l: P.B(460, 70, 120, 60, 'shutdown', 'dim', '404'), ...P.Q(['the two are needed', 'hacen falta las dos'], 'ok', 190) }),
      ),
    ),
    Q(
      B('With a `POST` to `loggers` you set `club.lab53` to `DEBUG`. At night the application starts again. What level does it have in the morning?', 'Con un `POST` a `loggers` pusiste `club.lab53` en `DEBUG`. A la noche la aplicación vuelve a arrancar. ¿Qué nivel tiene a la mañana?'),
      [
        B('The one in its configuration: the change was in memory', 'El de su configuración: el cambio estaba en memoria'),
        B('`DEBUG`, because the endpoint wrote it in `application.properties`', '`DEBUG`, porque el endpoint lo escribió en `application.properties`'),
        B('`DEBUG`, until another `POST` sends that logger a `null` level', '`DEBUG`, hasta que otro `POST` le mande a ese logger un nivel `null`'),
      ],
      0,
      B('The endpoint changes the level inside the running process. A new process reads the configuration again, and there nobody wrote `DEBUG`.', 'El endpoint cambia el nivel adentro del proceso que está corriendo. Un proceso nuevo vuelve a leer la configuración, y ahí nadie escribió `DEBUG`.'),
      [
        null,
        B('That file travels inside the application, and the endpoint does not touch it. In the lab, the second startup said `WARN`.', 'Ese archivo viaja adentro de la aplicación, y el endpoint no lo toca. En el laboratorio, el segundo arranque dijo `WARN`.'),
        B('A `null` does remove the level that you set, but only while the process is alive. Nobody sent it in the lab, and the level went back.', 'Un `null` sí saca el nivel que pusiste, pero mientras vive el proceso. En el laboratorio no lo mandó nadie, y el nivel volvió.'),
      ],
      tip(
        2,
        at('The alarm clock of the changing room has the time of training written on a label: 9:00. When it is plugged in, it is set by the label.', 'El despertador del vestuario tiene la hora del entrenamiento escrita en una etiqueta: 9:00. Cuando se enchufa, se pone solo según la etiqueta.', { label: P.B(80, 70, 200, 60, '9:00', '', ['the label', 'la etiqueta']), a: P.A(285, 100, 355, 100), clock: P.B(360, 70, 200, 60, '9:00', 'ok', ['the clock', 'el reloj']) }),
        at('Today, with the buttons, you move it to 7:30. At night the power goes out, and then comes back.', 'Hoy, con los botones, lo corrés a las 7:30. A la noche se corta la luz, y después vuelve.', { clock: P.B(360, 70, 200, 60, '7:30', 'hot', ['the clock', 'el reloj']), ...P.Q(['At what time does it ring tomorrow?', '¿A qué hora suena mañana?'], 'hot', 190) }),
        at('At 9:00: it looked at the label again, and nobody had written on it. The label is the configuration, and the buttons are the endpoint.', 'A las 9:00: volvió a mirar la etiqueta, y ahí nadie había escrito nada. La etiqueta es la configuración, y los botones son el endpoint.', { label: P.B(80, 70, 200, 60, 'WARN', '', ['the configuration', 'la configuración']), clock: P.B(360, 70, 200, 60, 'WARN', 'ok', ['the process', 'el proceso']), ...P.Q(['a new process, the same label', 'un proceso nuevo, la misma etiqueta'], 'ok', 190) }),
      ),
    ),
  ],
}));

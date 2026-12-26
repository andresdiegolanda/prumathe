/* 57 The capstone: the whole application of the club, with five things that do not work as the club
   expects. A practice without a guide: each case starts from what somebody noticed, and ends when its
   experiment passes. The scenes tell how to look for a cause from its symptom, and name none of the five. */
SPRING_LESSON('capstone', ({ B, M, F, Q, T, I, W, tip, at, P }) => ({
  intro: B('The whole club in one application, and five complaints. Nobody tells you where to look.', 'El club entero en una aplicación, y cinco quejas. Nadie te dice dónde mirar.'),

  scenes: [
    F(
      B('What shows at startup', 'Lo que se ve al arrancar'),
      [
        M('At startup, Spring reads what you write, once: classes, configuration and properties. Boot adds its own, and all of it ends in definitions.', 'Al arrancar, Spring lee lo que escribís, una sola vez: clases, configuración y propiedades. Boot suma lo suyo, y todo termina en definiciones.', { go: [B('recipes', 'recetas'), 'classes', 'defs', 'orange'], mark: ['classes', 'config', 'props'], at: 'defs' }),
        M('From them, the container creates the beans one by one, and gives each one what it asks for.', 'A partir de ellas, el contenedor crea los beans de a uno, y a cada uno le da lo que pide.', { go: ['1', 'defs', 'b1', 'green'], add: [['bean', 'done', 345, 130, 200, B('a bean', 'un bean'), B('created', 'creado')]], at: 'done' }),
        M('If it cannot give it to one of them, it stops there. The application does not start, and the message names the bean that could not be created, and says why.', 'Si a uno no se lo puede dar, se detiene ahí. La aplicación no arranca, y el mensaje nombra el bean que quedó sin crear, y dice por qué.', { go: ['2', 'defs', 'b2', 'red'], add: [['cross', 527, 242, 8], ['output', 'out', 49, 330, 400, 'TERMINAL', ['APPLICATION FAILED TO START', 'Description: ...']]], mark: ['b2'], at: 'out' }),
        M('Then there is no server that answers, no Actuator, and no request to try. That is why a failure at startup is repaired first: it hides all the others.', 'Entonces no hay servidor que conteste, ni Actuator, ni request que probar. Por eso una falla del arranque se arregla primero: tapa a todas las demás.', { add: [['cross', 700, 423, 9]], mark: ['server'], at: 'server' }),
      ],
      B('That the application starts proves only one thing: that the beans that are created at startup could be created. It does not say whether they do what the club expects. That shows only on a call.', 'Que la aplicación arranque prueba una sola cosa: que los beans que se crean al arrancar se pudieron crear. No dice si hacen lo que el club espera. Eso se ve recién al llamar.'),
    ),
    F(
      B('What shows on a call', 'Lo que se ve al llamar'),
      [
        M('The application started, and a request arrives. The filters see it first. If a rule says no, they answer 401 or 403, and your code does not even find out.', 'La aplicación arrancó, y llega un request. Primero lo ven los filtros. Si una regla dice que no, contestan ellos 401 o 403, y tu código ni se entera.', { go: ['request', 'client', 'filters', 'purple'], mark: ['filters'], at: 'filters' }),
        M('If they let it go on, the `DispatcherServlet` finds the method of the controller that answers it.', 'Si lo dejan seguir, el `DispatcherServlet` encuentra el método del controller que lo atiende.', { go: ['request', 'filters', 'controller', 'purple'], mark: ['dispatcher', 'controller'], at: 'controller' }),
        M('The controller calls a bean. If there is a proxy in front, the call goes through it: there begins and ends the transaction, if the method declares one.', 'El controller llama a un bean. Si adelante hay un proxy, la llamada pasa por él: ahí empieza y termina la transacción, si el método la declara.', { go: [B('call', 'llamada'), 'controller', 'proxy', 'purple'], mark: ['proxy', 'txm'], at: 'proxy' }),
        M('Each call leaves two traces: the rows that stayed in the database, and the status that the client received.', 'Cada llamada deja dos huellas: las filas que quedaron en la base, y el código de estado que recibió el cliente.', { go: [B('rows', 'filas'), 'bean', 'db', 'green'], add: [['chip', 43, 382, B('a status', 'un código'), 'lilac']], mark: ['db', 'client'], at: 'db' }),
      ],
      B('The status says what the one who called received; the rows, what was left. Neither of the two replaces the other: to describe a symptom, look at both.', 'El código de estado dice qué recibió quien llamó; las filas, qué quedó. Ninguna de las dos huellas reemplaza a la otra: para describir un síntoma, mirá las dos.'),
    ),
    F(
      B('Which evidence closes a case', 'Qué evidencia cierra un caso'),
      [
        M('Somebody of the club tells you a symptom. Turn it into an experiment: a test that starts the application, does the same thing and says what it expected.', 'Alguien del club te cuenta un síntoma. Convertilo en un experimento: un test que arranca la aplicación, hace lo mismo y dice qué esperaba.', { go: [B('symptom', 'síntoma'), 'client', 'test', 'purple'], add: [['output', 'before', 465, 388, 250, 'TERMINAL', ['FAILED']]], at: 'before' }),
        M('If the symptom is not enough, ask the application how it was put together. `beans`, `mappings` and `health` answer while it runs.', 'Si con el síntoma no alcanza, preguntale a la aplicación cómo quedó armada. `beans`, `mappings` y `health` contestan mientras corre.', { go: ['beans', 'actuator', 'container', 'blue'], mark: ['actuator'], at: 'actuator' }),
        M('With a cause in mind, change one thing in what you write, and run the same experiment. If it passes, that output is your evidence.', 'Con una causa en mente, cambiá una sola cosa en lo que escribís, y corré el mismo experimento. Si pasa, esa salida es tu evidencia.', { go: [B('a change', 'un cambio'), 'classes', 'test', 'orange'], add: [['output', 'now', 465, 388, 250, 'TERMINAL', ['OK']]], mark: ['classes', 'config', 'props'], at: 'now' }),
        M('And before you close the case, run all the others: a repair can break what already worked.', 'Y antes de cerrar el caso, corré todos los demás: un arreglo puede romper lo que ya andaba.', { mark: ['test', 'now'], at: 'test' }),
      ],
      B('A test proves what it asks, and nothing else. Actuator shows how the application was put together, not whether it does the right thing. A cause is confirmed when changing it changes the output.', 'Un test prueba lo que pregunta, y nada más. Actuator muestra cómo quedó armada la aplicación, no si hace lo correcto. Una causa se confirma cuando cambiarla cambia la salida.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('THE CAPSTONE', 'LA INTEGRADORA');
    // A small piece of the whole system: its name, a second line, and the text of whoever selects it.
    const card = (id, x, y, w, h, label, sub, color, info, { ghost = false, size = 12.5 } = {}) => {
      k.details(id, info);
      return `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${label}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${ghost ? 'none' : C.white}" stroke="${ghost ? C.line : color}" stroke-width="1.5"${ghost ? ' stroke-dasharray="5 5"' : ''}/>${k.txt(x + w / 2, y + h / 2 + (sub ? -3 : 4.5), label, size, ghost ? C.muted : color, 'middle', 'font-weight="650"')}${sub ? k.txt(x + w / 2, y + h / 2 + 13, sub, 10, C.muted, 'middle') : ''}</g>`;
    };
    const written = () =>
      k.zone(35, 92, 138, 200, t('What you write', 'Lo que escribís'), C.orange) +
      card('classes', 43, 122, 122, 46, t('Your classes', 'Tus clases'), '@Service, @Entity', C.orange, t('The members, the fees, the payments and the bookings: entities, repositories, services and controllers.', 'Los socios, las cuotas, los pagos y las reservas: entidades, repositorios, servicios y controllers.')) +
      card('config', 43, 176, 122, 46, t('Configuration', 'Configuración'), '@Configuration', C.orange, t('The users and the security rules.', 'Los usuarios y las reglas de seguridad.')) +
      card('props', 43, 230, 122, 46, t('Properties', 'Propiedades'), 'application.properties', C.orange, t('The values that Boot reads: the database, Actuator, the log.', 'Los valores que lee Boot: la base, Actuator, el log.'));
    const startup = () =>
      k.zone(181, 92, 138, 200, t('The startup', 'El arranque'), C.blue) +
      card('autoconf', 189, 122, 122, 46, t('Auto-configuration', 'Auto-configuración'), t('what Boot adds', 'lo que suma Boot'), C.blue, t('The server, the DataSource, the EntityManager, the transaction manager, the filters: you wrote none of them.', 'El servidor, el DataSource, el EntityManager, el transaction manager, los filtros: no escribiste ninguno.'), { size: 11.5 }) +
      card('defs', 189, 176, 122, 46, t('Definitions', 'Definiciones'), t('one recipe per bean', 'una receta por bean'), C.blue, t('How to create each bean, and what it asks for.', 'Cómo crear cada bean, y qué pide.')) +
      card('env', 189, 230, 122, 46, 'Environment', t('the values', 'los valores'), C.blue, t('Where each property is looked for.', 'Donde se busca cada propiedad.'));
    const data = () =>
      k.zone(571, 92, 154, 200, t('The data', 'Los datos')) +
      card('repo', 579, 122, 138, 40, t('Repository', 'Repositorio'), '', C.orange, t('An interface of yours that Spring Data implements.', 'Una interfaz tuya que implementa Spring Data.')) +
      card('em', 579, 170, 138, 40, 'EntityManager', '', C.blue, t('It turns objects into rows, and rows into objects.', 'Convierte objetos en filas, y filas en objetos.')) +
      k.cyl(579, 218, 138, 66, 'H2', t('the tables', 'las tablas'), C.ink, 'db', t('The database, in memory: members, fees, payments and bookings.', 'La base de datos, en memoria: socios, cuotas, pagos y reservas.'));
    const faded = (s) => `<g opacity="0.45">${s}</g>`;
    const whole = () => t('The container: every bean of the application, yours and the ones of Boot.', 'El contenedor: todos los beans de la aplicación, los tuyos y los de Boot.');

    if (step === 0) {
      const end = k.value('end', 'stops'), touched = k.state.end !== undefined, opens = end === 'opens';
      let s = k.heading(title, opens ? t('Every bean was created: the club opens.', 'Se crearon todos los beans: el club abre.') : t('One bean cannot be created: nothing starts.', 'Un bean no se puede crear: no arranca nada.')) + k.moment('start');
      s += written() + startup() + k.container('container', 327, 108, 236, 184, t('The container', 'El contenedor'), { info: whole() }) + faded(data());
      const bean = (id, y, name, there) => k.bean(id, 345, y, 200, name, there ? t('created', 'creado') : '', { state: there ? '' : 'ghost', info: t('Any bean of the application: when its turn comes, the container gives it what it asks for.', 'Un bean cualquiera de la aplicación: cuando le toca, el contenedor le da lo que pide.') });
      s += bean('b1', 130, t('a bean', 'un bean'), touched) + bean('b2', 214, t('another bean', 'otro bean'), opens);
      s += k.zone(35, 302, 690, 146, t('The web', 'La web'), C.blue);
      if (touched) s += k.output('said', 49, 330, 400, 'TERMINAL', opens ? ['Tomcat started on port(s): 18100', ''] : ['APPLICATION FAILED TO START', 'Description: ...'], { info: t('The last thing that the startup says.', 'Lo último que dice el arranque.') });
      if (touched && !opens) s += k.cross(527, 242, 8);
      s += card('server', 489, 404, 190, 36, t('Embedded server', 'Servidor embebido'), '', C.blue, t('It answers requests only if the whole startup ended well.', 'Atiende requests solo si todo el arranque terminó bien.'), { ghost: !opens });
      k.toggle('end', 'The startup', 'El arranque', [['stops', 'one bean fails', 'falla un bean'], ['opens', 'all are created', 'se crean todos']], end);
      return s;
    }

    const rule = step === 1 ? k.value('rule', 'yes') : 'yes', goes = rule === 'yes';
    const claim = step === 2 ? t('A symptom, an experiment, a change.', 'Un síntoma, un experimento, un cambio.') : goes ? t('What a call goes through.', 'Lo que atraviesa una llamada.') : t('The filters say no: nobody else finds out.', 'Los filtros dicen que no: nadie más se entera.');
    let s = k.heading(title, claim) + k.moment('call');
    s += step === 1 ? faded(written() + startup()) : written() + faded(startup());
    s += k.container('container', 327, 108, 236, 184, t('The container', 'El contenedor'), { info: whole() });
    s += k.ring('proxy', 343, 136, 204, 92, 'proxy', { info: t('What Spring puts in front of a bean that declares transactions. Not every bean has one.', 'Lo que Spring pone delante de un bean que declara transacciones. No todos los beans tienen uno.') });
    s += k.bean('bean', 361, 163, 168, t('a service', 'un servicio'), '@Service', { h: 50, info: t('A bean of yours, with the work of the club.', 'Un bean tuyo, con el trabajo del club.') });
    s += card('txm', 383, 242, 154, 34, 'Transaction manager', '', C.blue, t('It opens, commits and rolls back, when the proxy asks for it.', 'Abre, confirma y deshace, cuando el proxy se lo pide.'), { size: 11.5 });
    s += data();
    s += k.zone(35, 302, 410, 146, t('The web', 'La web'), C.blue);
    s += k.caller('client', 43, 334, 100, t('client', 'cliente'), '', { h: 44, info: t('Who sends the request: nobody, ana, bruno or carla.', 'Quien manda el request: nadie, ana, bruno o carla.') });
    s += k.gate('filters', 163, 328, 54, t('filters', 'filtros'), { open: goes, info: t('The filter chain: who you are, and which rule decides.', 'La cadena de filtros: quién sos, y qué regla decide.') });
    s += card('dispatcher', 223, 336, 122, 40, 'DispatcherServlet', '', C.blue, t('It finds the method that answers.', 'Encuentra el método que contesta.'), { size: 11.5 });
    s += card('controller', 361, 336, 78, 40, 'Controller', '', C.orange, t('Your method: it receives the request and calls a bean.', 'Tu método: recibe el request y llama a un bean.'), { size: 11.5 });
    s += card('server', 43, 410, 394, 30, t('Embedded server', 'Servidor embebido'), '', C.blue, t('Everything of the web runs inside it, and it runs inside your application.', 'Todo lo de la web corre adentro de él, y él corre adentro de tu aplicación.'));
    s += k.call(145, 356, 160, 356);
    if (goes) s += k.call(204, 356, 220, 356) + k.call(346, 356, 358, 356) + k.call(368, 334, 368, 231) + k.call(549, 182, 576, 144);
    else s += k.chip(43, 382, '401 / 403', C.fail);
    const look = k.zone(453, 302, 272, 146, t('Test and look', 'Probar y mirar'), C.purple) +
      k.caller('test', 465, 334, 116, t('your test', 'tu test'), '', { h: 44, info: t('It starts the application, asks from outside and compares.', 'Arranca la aplicación, pide desde afuera y compara.') }) +
      card('actuator', 597, 334, 118, 44, 'Actuator', '/actuator', C.blue, t('It answers questions about the application while it runs.', 'Contesta preguntas sobre la aplicación mientras corre.'));
    s += step === 1 ? faded(look) : look;
    if (step === 1) k.toggle('rule', 'The rule', 'La regla', [['yes', 'lets it go on', 'lo deja seguir'], ['no', 'says no', 'dice que no']], rule);
    return s;
  },

  experiment: B('In the first scene, let every bean be created: what appears that was not there? In the second one, make the rule say no: how far does the request get?', 'En la primera escena, hacé que se creen todos los beans: ¿qué aparece que no estaba? En la segunda, hacé que la regla diga que no: ¿hasta dónde llega el request?'),

  lab: [
    {
      title: B('Read the application', 'Leé la aplicación'),
      text: B('It is the whole club: members, fees, payments and bookings, in one Spring Boot application. Read it once from end to end before you look for anything. The bank is simulated, and what it answers depends on who pays: Ana can always pay, the card of Bruno has no funds, and the bank does not answer for the one of Carla. The tables are the usual ones, with two changes: Carla owes a fee, number 4, and the database numbers payments and bookings. In `ana`, `bruno` and `carla` the password is `club`. The big picture, on the home page of the course, has every piece that appears here.', 'Es el club entero: socios, cuotas, pagos y reservas, en una sola aplicación de Spring Boot. Leela una vez de punta a punta antes de buscar nada. El banco es simulado, y lo que contesta depende de quién paga: Ana siempre puede pagar, la tarjeta de Bruno no tiene fondos, y por la de Carla el banco no contesta. Las tablas son las de siempre, con dos cambios: Carla debe una cuota, la 4, y la base numera los pagos y las reservas. La contraseña de `ana`, `bruno` y `carla` es `club`. El panorama, en la portada del curso, tiene todas las piezas que aparecen acá.'),
      open: ['pom.xml', 'schema.sql', 'data.sql', 'FeeController.java', 'BookingController.java', 'CapstoneTest.java'],
      predict: B('Write down three lists: which beans are yours and which ones Boot puts, which methods open a transaction, and which rule decides each request of the controllers.', 'Anotá tres listas: qué beans son tuyos y cuáles pone Boot, qué métodos abren una transacción, y qué regla decide cada request de los controllers.'),
      ide: B('Open the module `lab57` and go from the controllers to the tables: each controller, the bean that it calls, and the repository at the end. Do not run anything yet.', 'Abrí el módulo `lab57` y andá de los controllers a las tablas: cada controller, el bean al que llama, y el repositorio del final. Todavía no corras nada.'),
      see: [I('Your three lists. They are what you are going to compare with the output in each case.', 'Tus tres listas. Son lo que vas a comparar con la salida en cada caso.')],
    },
    {
      title: B('The club does not open', 'El club no abre'),
      text: B('Yesterday it opened. This morning, after the last change, the application does not start. As long as it does not, there is nothing else to look at: that is why this case goes first. When it opens again, the fees have to be charged through the bank, as always.', 'Ayer abría. Esta mañana, después del último cambio, la aplicación no arranca. Mientras no arranque no hay nada más que mirar: por eso este caso va primero. Cuando vuelva a abrir, las cuotas se tienen que cobrar con el banco, como siempre.'),
      predict: B('Before you open a class, read the whole output. Which sentence says what is missing?', 'Antes de abrir una clase, leé la salida entera. ¿Qué oración dice qué falta?'),
      scene: 0,
      case: 'clubOpens',
      fails: ['APPLICATION FAILED TO START', 'FAILED clubOpens (CapstoneTest.java:128)', '  The club does not open. The reason is above.'],
      hints: [
        B('The terminal already says it. Read what is under `Description`, and leave `Action` for later.', 'La terminal ya lo dice. Leé lo que está debajo de `Description`, y dejá `Action` para después.'),
        B('Write down which class could not be created and which names the message gives. Then look for who else in the application asks for the same thing.', 'Anotá qué clase quedó sin crear y qué nombres da el mensaje. Después buscá quién más pide lo mismo en la aplicación.'),
        B('The container looks by type, and here the type is not enough. There is a way to say it only once for everybody who asks, and another one that has to be repeated in each one.', 'El contenedor busca por tipo, y acá el tipo no alcanza. Hay una manera de decirlo una sola vez para todos los que piden, y otra que hay que repetir en cada uno.'),
      ],
      see: [T('The club opens, the bank charges, and `health` looks at that same bank.', 'El club abre, el banco cobra, y `health` mira ese mismo banco.', 'bruno collects fee 1: 204', 'Charged by the bank: 50', 'Health looks at a gateway that says: ready')],
      why: B('There were two beans of the type `PaymentGateway`, the bank and the one to practise, and two classes that ask for one: `FeeService` and the health indicator. Nothing said which, so the container did not guess. `@Primary` on the bank decides for both. With `@Qualifier` it is written in each one: if you change only the service, the application now stops at the indicator.', 'Había dos beans del tipo `PaymentGateway`, el banco y el de práctica, y dos clases que piden uno: `FeeService` y el health indicator. Nada decía cuál, así que el contenedor no adivinó. `@Primary` en el banco decide por las dos. Con `@Qualifier` se escribe en cada una: si cambiás solo el servicio, la aplicación se detiene ahora en el indicador.'),
      limit: B('`@Primary` also decides for the classes that somebody writes tomorrow. And that it starts does not say that the right one was chosen: with the mark on the other bean it starts too, and the bank charges nothing.', '`@Primary` decide también por las clases que alguien escriba mañana. Y que arranque no dice que se eligió bien: con la marca en el otro bean también arranca, y el banco no cobra nada.'),
    },
    {
      title: B('Ask the application', 'Preguntale a la aplicación'),
      text: B('Now it starts, so you can ask it how it was put together. In your browser, sign in as `carla`, who is the administrator. Keep these addresses at hand: you will need them in the cases that follow.', 'Ahora arranca, así que le podés preguntar cómo quedó armada. En tu navegador, autenticate como `carla`, que es la administradora. Tené a mano estas direcciones: te sirven para los casos que siguen.'),
      predict: B('In front of which of your own beans did Spring put a proxy? Will the class that the list shows be enough to tell?', '¿Delante de cuáles de tus beans puso Spring un proxy? ¿Te va a alcanzar con la clase que muestra la lista para saberlo?'),
      scene: 2,
      beside: { scene: 2 },
      app: true,
      after: 1,
      see: [
        T('The last line of the startup.', 'La última línea del arranque.', "INFO  TomcatWebServer: Tomcat started on port(s): 18100 (http) with context path ''"),
        W('Whether the club is well, for anybody.', 'Si el club está bien, para cualquiera.', '/actuator/health', { text: '"status":"UP"' }),
        W('The part of the bank, only for the administrator.', 'La parte del banco, solo para la administradora.', '/actuator/health/paymentGateway', { text: '"answer":"ready"', user: 'carla:club' }),
        W('Every bean with its class. `$$` marks a class that Spring generated, and nothing more: `FeeService` has it because of its proxy, and `SecurityConfig`, because it is a configuration class. `Treasury` is as you wrote it. The repositories are proxies too, and the list shows only their interface.', 'Todos los beans con su clase. `$$` marca una clase que generó Spring, y nada más: `FeeService` lo tiene por su proxy, y `SecurityConfig`, porque es una clase de configuración. `Treasury` está como la escribiste. Los repositorios también son proxies, y la lista muestra solo su interfaz.', '/actuator/beans', { text: ['"type":"club.lab57.FeeService$$EnhancerBySpringCGLIB$$', '"type":"club.lab57.SecurityConfig$$EnhancerBySpringCGLIB$$', '"type":"club.lab57.Treasury"', '"type":"club.lab57.FeeRepository"'], user: 'carla:club' }),
        W('Every address, with its verb and the method that answers it.', 'Todas las direcciones, con su verbo y el método que las atiende.', '/actuator/mappings', { text: ['{DELETE [/bookings/{id}]}', '{POST [/month-end]}'], user: 'carla:club' }),
        W('The fees, as the club shows them: none is paid yet.', 'Las cuotas, como las muestra el club: todavía no hay ninguna paga.', '/fees', { text: '{"id":4,"memberId":3,"amount":50,"paid":false}', user: 'carla:club' }),
      ],
      why: B('`beans` tells what is in the container, and `mappings`, which method answers each address. They are two of your three lists, told by the application itself.', '`beans` cuenta qué hay en el contenedor, y `mappings`, qué método atiende cada dirección. Son dos de tus tres listas, contadas por la misma aplicación.'),
      limit: B('A proxy that is there does not say which calls go through it, and `mappings` does not say who may call. The rules are in the code, and what they do is seen with a request.', 'Que un proxy esté no dice qué llamadas pasan por él, y `mappings` no dice quién puede llamar. Las reglas están en el código, y lo que hacen se ve con un request.'),
    },
    {
      title: B('Paid, and nobody charged it', 'Paga, y nadie la cobró'),
      text: B('Bruno, the treasurer, closed the month. The report is right: fees 3 and 4 were not collected. But the list of the club shows number 4, the one of Carla, as paid, and it even has a recorded payment. The bank took nothing from her. What is odd: when Bruno collects that same fee alone, the bank does not answer either, and the fee stays pending, as it should.', 'Bruno, el tesorero, cerró el mes. El informe está bien: quedaron sin cobrar las cuotas 3 y 4. Pero la lista del club da por paga la 4, la de Carla, y hasta tiene un pago registrado. A ella el banco no le sacó nada. Lo curioso: cuando Bruno cobra esa misma cuota sola, el banco tampoco contesta, y la cuota queda pendiente, como corresponde.'),
      predict: B('The same fee and the same silence of the bank, with two results. What is different between the two ways of collecting it?', 'La misma cuota y el mismo silencio del banco, con dos resultados. ¿Qué cambia entre las dos maneras de cobrarla?'),
      scene: 1,
      beside: { scene: 1 },
      case: 'monthEnd',
      after: 1,
      fails: ['The report: {"left":[3,4],"collected":80}', 'Fee 1: paid, payments: 1', 'Fee 4: paid, payments: 1', 'FAILED monthEnd (CapstoneTest.java:59)', '  Fee 4, for which the bank did not answer ==> expected: <pending, payments: 0> but was: <paid, payments: 1>'],
      hints: [
        B('Follow both ways from the controller, class by class, until the line that calls the bank. Write down in which one they join.', 'Seguí los dos caminos desde el controller, clase por clase, hasta la línea que llama al banco. Anotá en cuál se juntan.'),
        B('Let the application tell its transactions: in `application.properties`, set the level of `org.springframework.transaction.interceptor` to `TRACE`, with `logging.level.` in front, and run it again. It writes the name of each method for which it opens one. Which name do you expect, and is it there?', 'Que la aplicación cuente sus transacciones: en `application.properties`, poné en `TRACE` el nivel de `org.springframework.transaction.interceptor`, con `logging.level.` adelante, y volvé a correr. Escribe el nombre de cada método para el que abre una. ¿Qué nombre esperás, y está?'),
        B('A proxy sees the calls that arrive from outside. Look at which object calls and which one is called, and whether they are two.', 'Un proxy ve las llamadas que le llegan de afuera. Fijate qué objeto llama y a cuál llama, y si son dos.'),
      ],
      see: [T('The report is the same. Now the tables say the same as the report: number 1 was collected whole, and number 4 stayed as it was.', 'El informe es el mismo. Ahora las tablas dicen lo mismo que el informe: la 1 se cobró entera, y la 4 quedó como estaba.', 'The report: {"left":[3,4],"collected":80}', 'Fee 1: paid, payments: 1', 'Fee 4: pending, payments: 0')],
      why: B('`collectPending` called `collect` of its own object: that call did not go through the proxy, so `@Transactional` opened nothing, and each `save` committed on its own. Moving the loop to `Treasury` makes it a call from one bean to another: each fee has its transaction, and the exception undoes only that one.', '`collectPending` llamaba al `collect` de su propio objeto: esa llamada no pasaba por el proxy, así que `@Transactional` no abría nada, y cada `save` se confirmaba solo. Llevar el bucle a `Treasury` la convierte en una llamada de un bean a otro: cada cuota tiene su transacción, y la excepción deshace solo esa.'),
      limit: B('`@Transactional` on `collectPending` does not repair it: there is one transaction for the whole month, the exceptions are caught inside, and everything is committed. Charging the bank before writing does pass this experiment, but the writes are still loose: if one fails afterwards, the bank already charged and the club has it half recorded. And look at fee 3, which this experiment does not ask about: it has a story of its own.', '`@Transactional` en `collectPending` no lo arregla: queda una sola transacción para todo el mes, las excepciones se atrapan adentro, y se confirma todo. Cobrar en el banco antes de escribir sí pasa este experimento, pero las escrituras siguen sueltas: si después falla una, el banco ya cobró y al club le queda anotado a medias. Y mirá la cuota 3, por la que este experimento no pregunta: tiene su propia historia.'),
    },
    {
      title: B('The bank said no', 'El banco dijo que no'),
      text: B('Bruno tried to pay his own fee, number 3, with a card without funds. The response was the right one: 402, the payment was not made. The next day, the list shows his fee as paid, with its payment and all. He collected it alone, not at the end of the month.', 'Bruno quiso pagar su propia cuota, la 3, con una tarjeta sin fondos. La response fue la correcta: 402, el pago no se hizo. Al día siguiente, la lista muestra su cuota como paga, con su pago y todo. La cobró sola, no al cerrar el mes.'),
      predict: B('The one who called received the failure. Why is that not enough to know what was left in the tables?', 'Quien llamó recibió la falla. ¿Por qué eso no alcanza para saber qué quedó en las tablas?'),
      scene: 1,
      beside: { scene: 1 },
      case: 'rejectedCard',
      after: 1,
      fails: ['bruno collects fee 3: 402', 'Fee 3: paid, payments: 1', 'FAILED rejectedCard (CapstoneTest.java:74)', '  Fee 3, which the bank rejected ==> expected: <pending, payments: 0> but was: <paid, payments: 1>'],
      hints: [
        B('Compare it with the fee of Carla, collected alone: there the bank fails too, and the tables stay as they were. What is different between a bank that does not answer and one that says no?', 'Comparala con la cuota de Carla, cobrada sola: ahí el banco también falla, y las tablas quedan como estaban. ¿Qué tienen de distinto un banco que no contesta y uno que dice que no?'),
        B('Look at how the transaction ends: in `application.properties`, with `logging.level.` in front, set the level of `org.springframework.orm.jpa` to `DEBUG`, run it again and look for the line that says `Initiating transaction`.', 'Mirá cómo termina la transacción: en `application.properties`, con `logging.level.` adelante, poné en `DEBUG` el nivel de `org.springframework.orm.jpa`, volvé a correr y buscá la línea que dice `Initiating transaction`.'),
        B('This time the call does go through the proxy. When an exception goes out, the proxy decides by its type, and the compiler of Java also treats those two types differently.', 'Esta vez la llamada sí pasa por el proxy. Cuando sale una excepción, el proxy decide por su tipo, y el compilador de Java también trata distinto a esos dos tipos.'),
      ],
      see: [T('The same response, and now nothing was left written.', 'La misma response, y ahora no quedó nada escrito.', 'bruno collects fee 3: 402', 'Fee 3: pending, payments: 0')],
      why: B('`PaymentRejectedException` is a checked exception, and by default the proxy commits when one of those goes out. `rollbackFor` says that this one undoes. The one of Carla, `GatewayDownException`, is unchecked: with it, there was a rollback from the beginning.', '`PaymentRejectedException` es una excepción chequeada, y por defecto el proxy hace el commit cuando sale una de esas. `rollbackFor` dice que esta deshace. La de Carla, `GatewayDownException`, es sin chequear: con ella había rollback desde el principio.'),
      limit: B('A rollback undoes what was written in the database, not what the bank did. Charging before writing also passes this experiment and the previous one, but changes the problem: if a write fails afterwards, the bank already charged and the club has no record.', 'Un rollback deshace lo que se escribió en la base, no lo que hizo el banco. Cobrar antes de escribir también pasa este experimento y el anterior, pero cambia el problema: si después falla una escritura, el banco ya cobró y el club no tiene registro.'),
    },
    {
      title: B('A booking that disappeared', 'Una reserva que desapareció'),
      text: B('Carla had booking 2, and it is not there any more. Ana, who is a member, deleted it, and the application answered 204. Cancelling is a task of the administrator. Anybody can see the list of bookings, and whoever signs in can book a court or look at one booking. All of that has to stay like that.', 'Carla tenía la reserva 2, y ya no está. La borró Ana, que es socia, y la aplicación le contestó 204. Cancelar es tarea de la administradora. La lista de reservas la ve cualquiera, y quien se autentica puede reservar una cancha o mirar una reserva. Todo eso tiene que seguir así.'),
      predict: B('Which status should Ana have received, and who should have given it to her?', '¿Qué código de estado tendría que haber recibido Ana, y de parte de quién?'),
      scene: 1,
      beside: { scene: 2 },
      case: 'cancelBooking',
      after: 1,
      fails: ['ana DELETE /bookings/2: 204', 'FAILED cancelBooking (CapstoneTest.java:83)', '  Ana cancels the booking of Carla ==> expected: <403> but was: <204>'],
      hints: [
        B('The request reached the controller, and the controller did its job. Who had to stop it before?', 'El request llegó al controller, y el controller hizo su trabajo. ¿Quién lo tenía que frenar antes?'),
        B('Write down the verb and the path of that request, and go down the list of rules with your finger, from the top, until the first one that matches.', 'Anotá el verbo y el camino de ese request, y bajá por la lista de reglas con el dedo, desde arriba, hasta la primera que coincide.'),
        B('The rule that you need is already written. What has to be found out is why nobody reads it.', 'La regla que hace falta ya está escrita. Lo que hay que averiguar es por qué nadie la lee.'),
      ],
      see: [T('Ana cannot cancel, with a slash at the end or without it, and can still do the rest. Carla can.', 'Ana no puede cancelar, ni con una barra al final ni sin ella, y sigue pudiendo lo demás. Carla puede.', 'ana DELETE /bookings/2: 403', 'ana DELETE /bookings/2/: 403', 'nobody GET /bookings: 200', 'ana GET /bookings/2: 200', 'ana POST /bookings: 201', 'carla DELETE /bookings/2: 204')],
      why: B('`/bookings/**` without a verb matches a `DELETE` too, and it was above. The first rule that matches decides, so the one that asks for `ADMIN` was never read. The particular one goes first.', '`/bookings/**` sin un verbo coincide también con un `DELETE`, y estaba arriba. Decide la primera regla que coincide, así que la que pide `ADMIN` no se leía nunca. La particular va primero.'),
      limit: B('Asking for `ADMIN` in the general rule also stops Ana, and leaves the members without booking. And no rule by path looks at whose the booking is: Ana can still change the court of Carla with a `PUT`.', 'Pedir `ADMIN` en la regla general también frena a Ana, y deja a los socios sin reservar. Y ninguna regla por camino mira de quién es la reserva: Ana todavía puede cambiarle la cancha a Carla con un `PUT`.'),
    },
    {
      title: B('Ana knows too much', 'Ana sabe demasiado'),
      text: B('On the court, Ana told everybody the address of the bank where the club charges its cards. It is not on any screen: she found it with her browser and her member password. Of what looks inside the application, a member should see only whether the club is well.', 'En la cancha, Ana contó la dirección del banco donde el club cobra las tarjetas. No está en ninguna pantalla: la encontró con el navegador y su contraseña de socia. De lo que mira la aplicación por dentro, una socia tendría que ver solo si el club está bien.'),
      predict: B('From how many places does an application tell something about itself without anybody having written a controller?', '¿Por cuántos lugares cuenta algo de sí misma una aplicación sin que nadie haya escrito un controller?'),
      scene: 2,
      beside: { scene: 2 },
      case: 'curiousMember',
      after: 1,
      fails: ['Does ana find where the bank charges? true', 'FAILED curiousMember (CapstoneTest.java:112)', '  Ana finds the address of the bank ==> expected: <false> but was: <true>'],
      hints: [
        B('Start the application, sign in as `carla` and open `/actuator`: it answers with the list of everything that can be asked. Then open the same addresses as `ana`, in a private window.', 'Levantá la aplicación, autenticate como `carla` y abrí `/actuator`: contesta con la lista de todo lo que se le puede preguntar. Después abrí las mismas direcciones como `ana`, en una ventana privada.'),
        B('Which ones answer and who may see them are two lists, in two files. Write the names of one beside the names of the other.', 'Cuáles contestan y quién los puede ver son dos listas, en dos archivos. Escribí los nombres de una al lado de los nombres de la otra.'),
        B('One name is in the first list, and no rule names it in the second. A request that nobody names ends in the last rule, which asks only to sign in.', 'Un nombre está en la primera lista, y en la segunda ninguna regla lo nombra. Un request que nadie nombra termina en la última regla, que solo pide autenticarse.'),
      ],
      see: [T('Ana finds nothing. `health` is still open, and the administrator still has what she needs.', 'Ana no encuentra nada. `health` sigue abierto, y la administradora conserva lo que necesita.', 'Does ana find where the bank charges? false', 'What ana opens, besides health: []', 'nobody GET /actuator/health: 200', 'carla GET /actuator/beans: 200')],
      why: B('`env` shows the properties, and somebody had added it to the exposed ones. The rules of Actuator name `health`, `beans`, `mappings` and the page that lists them, so `env` fell into `anyRequest().authenticated()`. If nobody needs it, it is not exposed.', '`env` muestra las propiedades, y alguien lo había sumado a los expuestos. Las reglas de Actuator nombran `health`, `beans`, `mappings` y la página que los lista, así que `env` caía en `anyRequest().authenticated()`. Si nadie lo necesita, no se expone.'),
      limit: B('The next endpoint that somebody exposes will fall into the same place. With `EndpointRequest.toAnyEndpoint()` instead of naming them one by one, the rule covers the ones to come too; the experiment also accepts that repair. A rule for the path `/actuator/env` alone is not enough: each property has its own address below it.', 'El próximo endpoint que alguien exponga va a caer en el mismo lugar. Con `EndpointRequest.toAnyEndpoint()` en vez de nombrarlos uno por uno, la regla cubre también los que vengan; el experimento acepta también ese arreglo. Una regla solo para el camino `/actuator/env` no alcanza: cada propiedad tiene su propia dirección debajo.'),
    },
    {
      title: B('Close the five cases', 'Cerrá los cinco casos'),
      text: B('Run the whole lab with your five repairs. Then write four lines for each case: the symptom, the cause, what you changed, and which line of the output proves it. If a repair broke another case, you find out here.', 'Corré el laboratorio entero con tus cinco arreglos. Después escribí cuatro líneas por caso: el síntoma, la causa, qué cambiaste, y qué línea de la salida lo prueba. Si un arreglo rompió otro caso, te enterás acá.'),
      predict: B('Which of your repairs could change the result of another case?', '¿Cuál de tus arreglos podría cambiar el resultado de otro caso?'),
      scene: 2,
      beside: { scene: 2 },
      all: true,
      after: 5,
      see: [
        T('The five, one after the other, and the count at the end.', 'Los cinco, uno atrás del otro, y la cuenta al final.', '== clubOpens', 'Charged by the bank: 50', '== monthEnd', 'Fee 4: pending, payments: 0', '== rejectedCard', 'Fee 3: pending, payments: 0', '== cancelBooking', 'ana DELETE /bookings/2: 403', '== curiousMember', 'Does ana find where the bank charges? false', 'OK: lab 57 (5 passed)'),
      ],
      why: B('Each experiment starts the application again with its data as new, so none depends on what another one left. Two of the cases touch the same class, and each one has its own cause.', 'Cada experimento arranca la aplicación otra vez con sus datos como nuevos, así que ninguno depende de lo que dejó otro. Dos de los casos tocan la misma clase, y cada uno tiene su propia causa.'),
      limit: B('Five that pass say that these five things work. What nobody asked, such as two people collecting the same fee at once, remains unproved.', 'Cinco que pasan dicen que estas cinco cosas andan. Lo que nadie preguntó, como dos personas que cobran la misma cuota a la vez, queda sin probar.'),
    },
  ],

  takeaway: B(
    'Start with the symptom, not with the code. If the application does not start, read which bean could not be created. If it starts, look at the status and at the rows. Change one thing, and let the same test tell you whether that was the cause.',
    'Empezá por el síntoma, no por el código. Si la aplicación no arranca, leé qué bean no se pudo crear. Si arranca, mirá el código de estado y las filas. Cambiá una sola cosa, y que el mismo test te diga si esa era la causa.',
  ),

  source: ['Spring Boot 2.5 · Startup Failure', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.spring-application.startup-failure'],

  quiz: [
    Q(
      B('The application starts without a warning. Bruno, the treasurer, signs in with the right password, asks for `/fees` and receives a 403. Which cause explains both things?', 'La aplicación arranca sin un aviso. Bruno, el tesorero, se autentica con la contraseña correcta, pide `/fees` y recibe un 403. ¿Qué causa explica las dos cosas?'),
      [
        B('The rule of `/fees` asks for a role that no user has', 'La regla de `/fees` pide un rol que no tiene ningún usuario'),
        B('The controller of the fees could not receive its repository', 'El controller de las cuotas no pudo recibir su repositorio'),
        B('No method of the controllers answers the address `/fees`', 'Ningún método de los controllers atiende la dirección `/fees`'),
      ],
      0,
      B('Spring Security does not know which roles exist, so it warns about nothing at startup. It shows on a call: it knows who Bruno is, the rule asks for something that he does not have, and it answers 403.', 'Spring Security no sabe qué roles existen, así que al arrancar no avisa nada. Se ve al llamar: sabe quién es Bruno, la regla pide algo que no tiene, y contesta 403.'),
      [
        null,
        B('A constructor that does not receive what it asks for stops the startup. This application started.', 'Un constructor que no recibe lo que pide frena el arranque. Esta aplicación arrancó.'),
        B('That would be a 404, and only if the filters let the request go on. Here somebody stopped it before.', 'Eso sería un 404, y solo si los filtros dejaran seguir el request. Acá alguien lo frenó antes.'),
      ],
      tip(
        2,
        at('The club opened on time: the lights work, the doors open. At the entrance, the doorman has a list: the storeroom is for whoever wears a silver badge.', 'El club abrió a horario: andan las luces, abren las puertas. En la entrada, el portero tiene una lista: al depósito pasa quien lleva una credencial plateada.', { door: P.B(230, 60, 180, 70, ['doorman', 'portero'], 'hot'), list: P.R(260, 140, ['silver', 'plateada'], 'gold', 120) }),
        at('The club printed only two kinds of badges, green and red. At ten, the treasurer arrives with his.', 'El club imprimió solo dos clases de credencial, verde y roja. A las diez llega el tesorero con la suya.', { who: P.B(30, 60, 150, 70, ['treasurer', 'tesorero']), badge: P.R(60, 140, ['green', 'verde'], 'ok', 90), ...P.Q(['Could anybody notice it when the club opened?', '¿Alguien lo podía notar cuando abrió el club?'], 'hot', 205) }),
        at('No: the list is read when somebody arrives. The doorman knows him, and cannot let him in. With the rules it is the same: they are read on a call.', 'No: la lista se lee cuando llega alguien. El portero lo conoce, y no lo puede dejar pasar. Con las reglas es igual: se leen al llamar.', { who: P.B(30, 60, 150, 70, ['treasurer', 'tesorero'], 'bad'), ...P.Q(['known, and stopped: 403', 'conocido, y frenado: 403'], 'bad', 205) }),
      ),
    ),
    Q(
      B('The bank fails, and the payment stays recorded. Spring can log each transaction that it opens and closes; if an exception goes out of the method, the closing line names it. Here the log says only `Getting transaction for [...FeeService.pay]` and `Completing transaction for [...FeeService.pay]`. What happened?', 'El banco falla, y el pago queda registrado. Spring puede anotar en el log cada transacción que abre y que cierra; si del método sale una excepción, la línea del cierre la nombra. Acá el log dice solo `Getting transaction for [...FeeService.pay]` y `Completing transaction for [...FeeService.pay]`. ¿Qué pasó?'),
      [
        B('Somebody called `pay` from its own object, without the proxy', 'Alguien llamó a `pay` desde su propio objeto, sin el proxy'),
        B('A checked exception went out of `pay`, and there was a commit', 'De `pay` salió una excepción chequeada, y hubo un commit'),
        B('The method `pay` caught the exception and ended normally', 'El método `pay` atrapó la excepción y terminó normalmente'),
      ],
      2,
      B('The proxy took part: it opened a transaction for `pay` and closed it. If an exception had gone out, the line would name it. It saw a normal end, so it committed.', 'El proxy participó: abrió una transacción para `pay` y la cerró. Si hubiera salido una excepción, la línea la nombraría. Vio un final normal, así que hizo el commit.'),
      [
        B('Then the proxy would not have found out, and there would not be a line with the name of `pay`.', 'Entonces el proxy no se habría enterado, y no habría ninguna línea con el nombre de `pay`.'),
        B('The rows would also stay, but the second line would end with `after exception` and its name.', 'Las filas también quedarían, pero la segunda línea terminaría con `after exception` y su nombre.'),
        null,
      ],
      tip(
        2,
        at('A clerk notes down in a book who goes into the office and who comes out. If somebody comes out complaining, he writes the complaint.', 'Un empleado anota en un libro quién entra a la oficina y quién sale. Si alguien sale quejándose, anota la queja.', { room: P.L(330, 50, 270, 100), name: P.X(465, 42, ['the office', 'la oficina'], 'dim'), clerk: P.B(40, 50, 150, 60, ['clerk', 'empleado'], 'hot') }),
        at('In the book there are two lines for Ana: went in, came out. Inside, on the floor, there is a broken vase.', 'En el libro hay dos líneas de Ana: entró, salió. Adentro, en el piso, hay un florero roto.', { in: P.R(40, 118, ['went in', 'entró'], 'ok', 72), out: P.R(118, 118, ['came out', 'salió'], 'ok', 72), vase: P.R(400, 95, ['broken vase', 'florero roto'], 'bad', 130), ...P.Q(['Why does the book not say anything about the vase?', '¿Por qué el libro no dice nada del florero?'], 'hot', 205) }),
        at('Because Ana said nothing when she came out: she kept it inside. The clerk is the proxy, and he closes with what he sees at the door.', 'Porque Ana no dijo nada al salir: se lo guardó adentro. El empleado es el proxy, y cierra con lo que ve en la puerta.', { vase: P.R(400, 95, ['caught inside', 'atrapada adentro'], 'gold', 130), ...P.Q(['a normal end: commit', 'un final normal: commit'], 'ok', 205) }),
      ),
    ),
    Q(
      B('Carla has the role `ADMIN`. `/actuator/health` answers her 200, and `/actuator/metrics`, 404. The rule for all of Actuator is `hasRole("ADMIN")`. What is the cause?', 'Carla tiene el rol `ADMIN`. `/actuator/health` le contesta 200, y `/actuator/metrics`, 404. La regla para todo Actuator es `hasRole("ADMIN")`. ¿Cuál es la causa?'),
      [
        B('`metrics` is not among the endpoints exposed over HTTP', '`metrics` no está entre los endpoints expuestos por HTTP'),
        B('A rule placed above that one asks for a role that she lacks', 'Una regla puesta arriba de esa pide un rol que a ella le falta'),
        B('`metrics` is exposed, but nobody has measured anything yet', '`metrics` está expuesto, pero todavía nadie midió nada'),
      ],
      0,
      B('A 404 says that nothing answers at that address. The rules let her go on; it is the list of exposed endpoints that leaves `metrics` out.', 'Un 404 dice que en esa dirección no contesta nada. Las reglas la dejaron seguir; es la lista de endpoints expuestos la que deja afuera a `metrics`.'),
      [
        null,
        B('A rule that says no to somebody who signed in gives a 403. She got past the rules.', 'Una regla que le dice que no a alguien que se autenticó da un 403. Ella pasó las reglas.'),
        B('An exposed endpoint answers 200 with whatever it has, and Boot measures several things by itself from the startup.', 'Un endpoint expuesto contesta 200 con lo que tenga, y Boot mide varias cosas por su cuenta desde el arranque.'),
      ],
      tip(
        2,
        at('Carla has the master key of the club. She wants to look into the storeroom through its window.', 'Carla tiene la llave maestra del club. Quiere mirar adentro del depósito por su ventana.', { carla: P.B(30, 60, 140, 60, 'Carla', 'ok'), key: P.R(50, 128, ['master key', 'llave maestra'], 'gold', 100), wall: P.L(260, 50, 350, 100), w1: P.R(290, 85, ['hall', 'salón'], 'ok', 90) }),
        at('The hall has a window, and she looks through it. Where the one of the storeroom would go, there is only wall. Nobody stopped her on the way.', 'El salón tiene ventana, y mira por ella. Donde iría la del depósito, hay solo pared. En el camino no la frenó nadie.', { w2: P.R(470, 85, ['wall', 'pared'], 'off', 110), ...P.Q(['What is missing, the key or the window?', '¿Qué falta, la llave o la ventana?'], 'hot', 205) }),
        at('The window. A better key changes nothing: first somebody has to open it. The key is the role, and the window, the exposed endpoint.', 'La ventana. Una llave mejor no cambia nada: primero alguien la tiene que abrir. La llave es el rol, y la ventana, el endpoint expuesto.', { w2: P.R(470, 85, ['not exposed', 'sin exponer'], 'bad', 110), ...P.Q(['no window: 404', 'sin ventana: 404'], 'bad', 205) }),
      ),
    ),
  ],
}));

/* 46 Integration tests with Boot: webEnvironment says what the test starts. MOCK, the default, has the
   web beans and no server; RANDOM_PORT and DEFINED_PORT open a real port; NONE has nothing of the web.
   With a server, TestRestTemplate talks to the application over HTTP. */
SPRING_LESSON('boot-integration-tests', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Your test starts the application. Does it also open a port? You decide it, with one word.', 'Tu test levanta la aplicación. ¿Abre también un puerto? Lo decidís vos, con una palabra.'),

  scenes: [
    F(
      B('All of the web, except the server', 'Todo lo de la web, menos el servidor'),
      [
        M('The club wants to check its booking application. The test has only `@SpringBootTest`, and the context starts with the beans of the application: its controller, and the `DispatcherServlet` that Boot declares.', 'El club quiere comprobar su aplicación de reservas. El test tiene solo `@SpringBootTest`, y el contexto arranca con los beans de la aplicación: su controller, y el `DispatcherServlet` que declara Boot.', { go: ['@SpringBootTest', 'test:1', 'slot-servlet', 'orange'], add: [['bean', 'controller', 430, 126, 275, 'bookingController', 'BookingController'], ['bean', 'servlet', 430, 250, 275, 'dispatcherServlet', 'DispatcherServlet']], mark: ['test:1'], at: 'servlet' }),
        M('But the place of the server stays empty. Nobody said anything about it, and then the value is `MOCK`: a simulated web environment, without a Tomcat.', 'Pero el lugar del servidor queda vacío. Nadie dijo nada sobre él, y entonces vale `MOCK`: un entorno web simulado, sin un Tomcat.', { mark: ['slot-server'], at: 'slot-server' }),
        M('Somebody asks for a booking on port 18110, the one in `application.properties`. Nobody listens there: the request does not get in.', 'Alguien pide una reserva en el puerto 18110, el de `application.properties`. Ahí no escucha nadie: el request no entra.', { go: ['GET /bookings/1', 'http', [262, 278], 'red'], add: [['cross', 248, 278, 11]], mark: ['http'], at: 'http' }),
        M('The test does get in, by another way: it is inside the same program, and receives the beans by injection.', 'El test sí entra, por otro lado: está adentro del mismo programa, y recibe los beans por inyección.', { go: ['context', 'controller', 'test:4', 'green'], add: [['inject', 407, 160, 341, 160]], mark: ['test:4'], at: 'test' }),
      ],
      B('No server does not mean no web: the `DispatcherServlet` is there, and there is a tool to hand it a request without a port. What is missing is the trip over HTTP.', 'Sin servidor no quiere decir sin web: el `DispatcherServlet` está, y hay una herramienta para darle un request sin pasar por un puerto. Lo que falta es el viaje por HTTP.'),
    ),
    F(
      B('A real server, and a client that finds it', 'Un servidor de verdad, y un cliente que lo encuentra'),
      [
        M('Now the test asks for `RANDOM_PORT`. The same beans start, and this time so does a Tomcat, on a port that was free.', 'Ahora el test pide `RANDOM_PORT`. Arrancan los mismos beans, y esta vez también un Tomcat, en un puerto que estaba libre.', { go: ['RANDOM_PORT', 'test:2', 'slot-server', 'orange'], add: [['card', 270, 222, 110, 112, 'Tomcat', ':40613', 'blue']], mark: ['test:2'], at: 'slot-server' }),
        M('Which one? You only know when it has started. `@LocalServerPort` leaves the number in a field of the test.', '¿Cuál? Se sabe recién cuando arrancó. `@LocalServerPort` deja el número en un campo del test.', { go: ['40613', 'slot-server', 'test:3', 'blue'], mark: ['test:3'], at: 'test' }),
        M('Spring also adds a client to the context, `TestRestTemplate`, which already knows that port. The test receives it by injection.', 'Spring agrega también un cliente al contexto, `TestRestTemplate`, que ya conoce ese puerto. El test lo recibe por inyección.', { go: ['40613', 'slot-server', 'slot-client', 'blue'], add: [['card', 35, 250, 190, 56, 'TestRestTemplate', B('knows the port', 'conoce el puerto'), 'blue']], mark: ['test:4'], at: 'slot-client' }),
        M('The test writes only the path. The request goes out over HTTP, enters through Tomcat and reaches the controller, like a request from any other client.', 'El test escribe solo el camino. El request sale por HTTP, entra por Tomcat y llega al controller, como el de cualquier otro cliente.', { go: ['GET /bookings/1', 'slot-client', 'servlet', 'purple'], add: [['call', 229, 278, 266, 278], ['call', 384, 278, 426, 278], ['call', 567, 248, 567, 186]], mark: ['test:5', 'controller'], at: 'controller' }),
        M('The response comes back the same way, as JSON, and the client turns it into a `Booking`. The test looks at what somebody who uses the API would see.', 'La response vuelve por el mismo camino, como JSON, y el cliente la convierte en un `Booking`. El test mira lo que vería quien usa la API.', { go: ['200', 'controller', 'out', 'green'], mark: ['out'], at: 'out' }),
      ],
      B('The port 40613 is only an example. A test that writes the number by hand works by chance: it has to ask for it, or leave it to the client.', 'El puerto 40613 es solo un ejemplo. Un test que escribe el número a mano anda de casualidad: tiene que pedirlo, o dejárselo al cliente.'),
    ),
    F(
      B('Four values, two questions', 'Cuatro valores, dos preguntas'),
      [
        M('Two questions tell them apart: is it a web application, and is there a server. `MOCK` is web, without a server. `RANDOM_PORT` has both, and that is why it also has the client.', 'Dos preguntas los distinguen: si la aplicación es web, y si hay un servidor. `MOCK` es web y sin servidor. `RANDOM_PORT` tiene las dos cosas, y por eso tiene también el cliente.', { go: ['RANDOM_PORT', 'row-random', 'server-random', 'orange'], add: [['bean', 'b1', 200, 114, 170, 'dispatcherServlet', ''], ['bean', 'b2', 200, 172, 170, 'dispatcherServlet', ''], ['cross', 403, 142, 7], ['cross', 568, 142, 7], ['card', 385, 172, 150, 56, 'Tomcat', B('any free port', 'uno libre'), 'blue'], ['card', 550, 172, 175, 56, 'TestRestTemplate', '', 'blue']], mark: ['row-mock', 'row-random'], at: 'server-random' }),
        M('`DEFINED_PORT` also has both. The difference is who says the port: here it is `server.port`, as when the application starts by itself.', '`DEFINED_PORT` también tiene las dos. La diferencia es quién dice el puerto: acá es `server.port`, como cuando la aplicación arranca sola.', { go: ['18110', 'file:1', 'server-defined', 'orange'], add: [['bean', 'b3', 200, 230, 170, 'dispatcherServlet', ''], ['card', 385, 230, 150, 56, 'Tomcat', ':18110', 'blue'], ['card', 550, 230, 175, 56, 'TestRestTemplate', '', 'blue']], mark: ['row-defined', 'file:1'], at: 'server-defined' }),
        M('`NONE` has neither. The application starts as if it were not a web application: without a server, and without a `DispatcherServlet`.', '`NONE` no tiene ninguna. La aplicación arranca como si no fuera web: sin servidor, y sin `DispatcherServlet`.', { go: ['NONE', 'row-none', 'servlet-none', 'red'], add: [['cross', 218, 316, 7], ['cross', 403, 316, 7], ['cross', 568, 316, 7]], mark: ['row-none'], at: 'servlet-none' }),
      ],
      B('The beans that the club wrote are in all four. And the context cache still applies: each environment is a different key, so classes that ask for different ones do not share a context.', 'Los beans que escribió el club están en los cuatro. Y el caché de contextos sigue mandando: cada entorno es otra clave, así que las clases que piden entornos distintos no comparten contexto.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('A TEST AND ITS WEB ENVIRONMENT', 'UN TEST Y SU ENTORNO WEB');

    if (step === 2) {
      let s = k.heading(title, t('Is it web? Is there a server?', '¿Es web? ¿Hay un servidor?')) + k.moment('start');
      s += k.txt(110, 106, 'webEnvironment', 12, C.muted, 'middle') + k.txt(285, 106, t('the web beans', 'los beans web'), 12, C.muted, 'middle') + k.txt(460, 106, t('the server', 'el servidor'), 12, C.muted, 'middle') + k.txt(637, 106, t('the client', 'el cliente'), 12, C.muted, 'middle');
      const row = (id, y, name, sub, info) =>
        k.box(35, y, 150, 56, name, sub, C.orange, `row-${id}`, info) +
        k.bean(`servlet-${id}`, 200, y, 170, t('empty', 'vacío'), '', { state: 'ghost', info: t('The place of the DispatcherServlet. If it stays empty, this context is not a web context.', 'El lugar del DispatcherServlet. Si queda vacío, este contexto no es web.') }) +
        k.bean(`server-${id}`, 385, y, 150, t('empty', 'vacío'), '', { state: 'ghost', info: t('The place of the server. If it stays empty, nobody listens on any port.', 'El lugar del servidor. Si queda vacío, nadie escucha en ningún puerto.') }) +
        k.bean(`client-${id}`, 550, y, 175, t('empty', 'vacío'), '', { state: 'ghost', info: t('The place of TestRestTemplate. Spring adds it only if there is a server to talk to.', 'El lugar de TestRestTemplate. Spring lo agrega solo si hay un servidor con quien hablar.') });
      s += row('mock', 114, 'MOCK', t('if you say nothing', 'si no decís nada'), t('A web context, with a simulated web environment.', 'Un contexto web, con un entorno web simulado.'));
      s += row('random', 172, 'RANDOM_PORT', t('a free port', 'un puerto libre'), t('A real server. Boot sets server.port=0, which means any port that is free.', 'Un servidor de verdad. Boot pone server.port=0, que quiere decir cualquier puerto libre.'));
      s += row('defined', 230, 'DEFINED_PORT', t('the port of the file', 'el puerto del archivo'), t('A real server, on the port that server.port says, or on 8080 if nobody says it.', 'Un servidor de verdad, en el puerto que dice server.port, o en el 8080 si nadie la dice.'));
      s += row('none', 288, 'NONE', t('not web', 'no es web'), t('The application starts with the type NONE: it is not a web application.', 'La aplicación arranca con el tipo NONE: no es web.'));
      s += k.sources(35, 372, 300, [{ id: 'file', name: 'application.properties', rows: [['server.port', '18110']], info: t('The file of the application.', 'El archivo de la aplicación.') }]);
      return s;
    }

    const env = step === 0 ? 'MOCK' : k.value('env', 'RANDOM_PORT');
    const server = env === 'RANDOM_PORT' || env === 'DEFINED_PORT', web = env !== 'NONE';
    const told = step === 1 && k.state.env !== undefined;
    const claims = {
      MOCK: t('The web beans are there, and nobody listens.', 'Los beans web están, y no escucha nadie.'),
      RANDOM_PORT: t('The test talks to the application from outside, over HTTP.', 'El test le habla a la aplicación desde afuera, por HTTP.'),
      DEFINED_PORT: t('The same, on the port that the file says.', 'Lo mismo, en el puerto que dice el archivo.'),
      NONE: t('Only the beans that have nothing to do with the web.', 'Solo los beans que no son de la web.'),
    };
    let s = k.heading(title, claims[env]) + k.moment(step === 0 ? 'start' : 'call');

    const lines = step === 0
      ? ['@SpringBootTest', 'class DefaultEnvironmentTest {', '  @Autowired', '  ApplicationContext context;', '}']
      : ['@SpringBootTest(webEnvironment =', `    WebEnvironment.${env})`, ...(server ? ['@LocalServerPort int port;', '@Autowired TestRestTemplate client;', 'client.getForEntity("/bookings/1", ...)'] : ['@Autowired', 'ApplicationContext context;'])];
    s += k.code('test', 35, 96, 300, step === 0 ? 'DefaultEnvironmentTest.java' : t('the test, shortened', 'el test, abreviado'), lines, {
      size: 11.5,
      info: t('The test. What it writes in webEnvironment decides whether there is a server.', 'El test. Lo que escribe en webEnvironment decide si hay un servidor.'),
    });

    s += k.container('container', 410, 108, 315, 214);
    const beans = {
      controller: [126, 'bookingController', 'BookingController', t('The bean of the club: it answers the bookings.', 'El bean del club: contesta las reservas.')],
      servlet: [250, 'dispatcherServlet', 'DispatcherServlet', t('It receives every request and looks for who answers it. Boot declares it if this is a web application.', 'Recibe todos los requests y busca quién los contesta. Lo declara Boot si la aplicación es web.')],
    };
    for (const [id, [y, name, type, info]] of Object.entries(beans)) {
      if (step === 0) s += k.bean(`slot-${id}`, 430, y, 275, name, '', { state: 'ghost', info });
      else s += k.bean(id, 430, y, 275, name, id === 'servlet' && !web ? '' : type, { state: id === 'servlet' && !web ? 'gone' : '', info });
    }

    const port = env === 'DEFINED_PORT' ? ':18110' : ':40613';
    const noServer = t('The place of the server. Without one, no port is open.', 'El lugar del servidor. Sin uno, no hay ningún puerto abierto.');
    s += told && server
      ? k.box(270, 222, 110, 112, 'Tomcat', port, C.blue, 'slot-server', t('The embedded server, started by the test.', 'El servidor embebido, que arrancó el test.'))
      : k.bean('slot-server', 270, 222, 110, t('server?', '¿servidor?'), '', { state: 'ghost', h: 112, info: noServer });

    if (step === 0) {
      s += k.caller('http', 35, 253, 190, t('a client', 'un cliente'), ':18110/bookings/1', { info: t('Any program that asks over HTTP, from outside.', 'Cualquier programa que pide por HTTP, desde afuera.') });
      return s;
    }

    s += told && server
      ? k.box(35, 250, 190, 56, 'TestRestTemplate', t('knows the port', 'conoce el puerto'), C.blue, 'slot-client', t('A bean that Spring adds to the context of the test. Its calls go out over HTTP.', 'Un bean que Spring agrega al contexto del test. Sus llamadas salen por HTTP.')) + k.call(229, 278, 266, 278) + k.call(384, 278, 426, 278) + k.call(567, 248, 567, 186)
      : k.bean('slot-client', 35, 250, 190, t('client?', '¿cliente?'), '', { state: 'ghost', info: t('The place of the test client. Spring adds it only if there is a server.', 'El lugar del cliente de pruebas. Spring lo agrega solo si hay un servidor.') });
    if (!server) s += k.inject(407, 160, 341, 160);
    s += k.output('out', 35, 350, 345, 'TERMINAL', server ? ['Status: 200', 'Body: Booking[id=1, memberId=1, court=2]'] : [`Is there a dispatcherServlet? ${web}`, 'Is a server listening? false'], { info: t('What the experiment prints.', 'Lo que imprime el experimento.') });
    k.toggle('env', 'webEnvironment', 'webEnvironment', ['RANDOM_PORT', 'DEFINED_PORT', 'MOCK', 'NONE'].map((v) => [v, v, v]), env);
    return s;
  },

  experiment: B('In the second scene, go through the four values of `webEnvironment`. In which ones can a request arrive, and which one also loses the `dispatcherServlet`?', 'En la segunda escena, recorré los cuatro valores de `webEnvironment`. ¿En cuáles puede llegar un request, y cuál pierde además el `dispatcherServlet`?'),

  lab: [
    {
      title: B('The default environment', 'El entorno por defecto'),
      text: B('`DefaultEnvironmentTest` has `@SpringBootTest` and nothing else. The experiment looks for three beans in its context, and then tries to connect to the port of `application.properties`, 18110. All that is in `WebParts`.', '`DefaultEnvironmentTest` tiene `@SpringBootTest` y nada más. El experimento busca tres beans en su contexto, y después prueba conectarse al puerto de `application.properties`, el 18110. Todo eso está en `WebParts`.'),
      open: ['DefaultEnvironmentTest.java', 'WebParts.java', 'application.properties'],
      predict: B('The application has the web starter. Will there be a server listening?', 'La aplicación tiene el starter web. ¿Va a haber un servidor escuchando?'),
      scene: 0,
      run: 'defaultEnvironment',
      see: [T('The web beans are there. The server is not, and neither is the test client.', 'Los beans web están. El servidor no, y el cliente de pruebas tampoco.', 'Is there a dispatcherServlet? true', 'Is there a bookingController? true', 'Is there a TestRestTemplate? false', 'Is a server listening? false')],
      why: B('If the test does not say which environment it wants, it is `MOCK`: a web context, with a simulated web environment, and no server started.', 'Si el test no dice qué entorno quiere, es `MOCK`: un contexto web, con un entorno web simulado, y ningún servidor arrancado.'),
      limit: B('It depends on the libraries: without the web ones, `MOCK` starts an ordinary context, with no web beans.', 'Depende de las bibliotecas: sin las de la web, `MOCK` arranca un contexto común, sin beans web.'),
    },
    {
      title: B('A server on a random port', 'Un servidor en un puerto al azar'),
      text: B('`RandomPortTest` asks for `RANDOM_PORT`, and has a field with `@LocalServerPort`. The experiment asks the same as before, and then tries two ports: the one in that field and the one in the file. In your IDE, put a breakpoint on the first line of the method and run it with Debug.', '`RandomPortTest` pide `RANDOM_PORT`, y tiene un campo con `@LocalServerPort`. El experimento pregunta lo mismo que antes, y después prueba dos puertos: el de ese campo y el del archivo. En tu IDE, poné un breakpoint en la primera línea del método y correlo con Debug.'),
      open: ['RandomPortTest.java', 'application.properties'],
      predict: B('The file still says `server.port=18110`. Will the server listen there too?', 'El archivo sigue diciendo `server.port=18110`. ¿El servidor va a escuchar también ahí?'),
      scene: 1,
      run: 'randomPort',
      see: [
        T('There is a server, and there is a client. The port of the file does not count.', 'Hay servidor, y hay cliente. El puerto del archivo no cuenta.', 'Is there a dispatcherServlet? true', 'Is there a bookingController? true', 'Is there a TestRestTemplate? true', 'Is a server listening? true', 'On the port of @LocalServerPort? true', 'On 18110, the port in the file? false'),
        I('The field `port` already has a number. If you run it again, it can be another one.', 'El campo `port` ya tiene un número. Si lo volvés a correr, puede ser otro.'),
      ],
      why: B('`RANDOM_PORT` sets `server.port=0` for this test, and 0 means any port that is free. That value wins over the one in the file.', '`RANDOM_PORT` pone `server.port=0` para este test, y 0 quiere decir cualquier puerto que esté libre. Ese valor le gana al del archivo.'),
      limit: B('`@LocalServerPort` needs a server that has started. With `MOCK` or `NONE` there is no number to give.', '`@LocalServerPort` necesita un servidor que haya arrancado. Con `MOCK` o `NONE` no hay ningún número para dar.'),
    },
    {
      title: B('Talk to it over HTTP', 'Hablarle por HTTP'),
      text: B('The same class receives a `TestRestTemplate` with `@Autowired`. Look for the address that this experiment asks for: it has neither a machine nor a port.', 'La misma clase recibe un `TestRestTemplate` con `@Autowired`. Buscá la dirección que pide este experimento: no tiene ni máquina ni puerto.'),
      open: ['RandomPortTest.java', 'BookingController.java', 'Booking.java'],
      predict: B('The controller returns a Java object and the test receives a Java object. Is it the same object?', 'El controller devuelve un objeto Java y el test recibe un objeto Java. ¿Es el mismo objeto?'),
      scene: 1,
      run: 'overHttp',
      see: [T('All good, and the booking of Ana on court 2.', 'Todo bien, y la reserva de Ana en la cancha 2.', 'Status: 200', 'Body: Booking[id=1, memberId=1, court=2]')],
      why: B('It is another one, with the same data: the first one was written as JSON and travelled over HTTP, and the client built a new one. The address is completed by `TestRestTemplate`, which adds the machine and the port.', 'Es otro, con los mismos datos: el primero se escribió como JSON y viajó por HTTP, y el cliente armó uno nuevo. La dirección la completa `TestRestTemplate`, que le agrega la máquina y el puerto.'),
      limit: B('A thread of the server handles the request, not the thread of the test. If the test is `@Transactional`, what that request writes in a database is not undone at the end.', 'Al request lo atiende un hilo del servidor, no el del test. Si el test es `@Transactional`, lo que ese request escriba en una base no se deshace al final.'),
    },
    {
      title: B('When it answers 404', 'Cuando contesta 404'),
      text: B('Now the test asks for booking 99, which does not exist. It asks twice: with `TestRestTemplate`, and with an ordinary `RestTemplate`.', 'Ahora el test pide la reserva 99, que no existe. La pide dos veces: con `TestRestTemplate`, y con un `RestTemplate` común.'),
      open: ['RandomPortTest.java', 'BookingController.java'],
      predict: B('`RestTemplate` turns a 404 into an exception. Will the test client do the same?', '`RestTemplate` convierte un 404 en una excepción. ¿El cliente de pruebas va a hacer lo mismo?'),
      scene: 1,
      run: 'notFound',
      see: [T('One returns the 404, and the other one throws it.', 'Uno devuelve el 404, y el otro lo lanza.', 'TestRestTemplate returns: 404', 'RestTemplate throws: HttpClientErrorException, 404')],
      why: B('In a test, a 404 can be just what you want to check. `TestRestTemplate` does not throw with 4xx or 5xx codes: it leaves them in the `ResponseEntity`.', 'En un test, un 404 puede ser justo lo que querés comprobar. `TestRestTemplate` no lanza excepciones con los códigos 4xx ni 5xx: los deja en la `ResponseEntity`.'),
      limit: B('That is why it does not warn you either: a test that does not look at the status passes even if the server failed.', 'Por eso tampoco te avisa: un test que no mira el código pasa aunque el servidor haya fallado.'),
    },
    {
      title: B('The port of the file', 'El puerto del archivo'),
      text: B('`DefinedPortTest` asks for `DEFINED_PORT`. The experiment asks the same questions, and at the end tries port 18110.', '`DefinedPortTest` pide `DEFINED_PORT`. El experimento hace las mismas preguntas, y al final prueba el puerto 18110.'),
      open: ['DefinedPortTest.java', 'application.properties'],
      predict: B('The test does not say any number. On which port will the server listen?', 'El test no dice ningún número. ¿En qué puerto va a escuchar el servidor?'),
      scene: 2,
      run: 'definedPort',
      see: [T('The same as with the random port, but now on 18110.', 'Lo mismo que con el puerto al azar, pero ahora en el 18110.', 'Is there a dispatcherServlet? true', 'Is there a bookingController? true', 'Is there a TestRestTemplate? true', 'Is a server listening? true', 'On 18110, the port in the file? true')],
      why: B('`DEFINED_PORT` does not touch `server.port`. The value of the application applies and, if there is none, 8080.', '`DEFINED_PORT` no toca `server.port`. Manda la de la aplicación y, si nadie la dice, el 8080.'),
      limit: B('A context in the cache keeps its server on. That is why this class has `@DirtiesContext`: when it ends, the context closes and the port is free again.', 'Un contexto que está en el caché sigue con su servidor prendido. Por eso esta clase tiene `@DirtiesContext`: cuando termina, el contexto se cierra y el puerto queda libre.'),
      change: {
        text: B('In `DefinedPortTest`, write `RANDOM_PORT` instead of `DEFINED_PORT` and run it again.', 'En `DefinedPortTest`, escribí `RANDOM_PORT` en lugar de `DEFINED_PORT` y volvé a correr.'),
        result: B('The last line says `false`, and it ends with `FAILED`: there is a server, but not on 18110. Put `DEFINED_PORT` back before you go on.', 'La última línea dice `false`, y termina con `FAILED`: hay un servidor, pero no en el 18110. Volvé a poner `DEFINED_PORT` antes de seguir.'),
        covered: 'randomPort',
      },
    },
    {
      title: B('Two for one port', 'Dos para un puerto'),
      text: B('While the server of the test listens on 18110, this experiment starts the same application a second time, with its `application.properties`.', 'Mientras el servidor del test escucha en el 18110, este experimento arranca la misma aplicación por segunda vez, con su `application.properties`.'),
      open: ['DefinedPortTest.java'],
      predict: B('Will the second one look for another port, or will it not start?', '¿La segunda va a buscar otro puerto, o no va a arrancar?'),
      scene: 2,
      run: 'portTaken',
      see: [T('It does not start, and it says why.', 'No arranca, y dice por qué.', 'A second application: Port 18110 is already in use')],
      why: B('A defined port is an order, not a preference. The same happens if you have the application open on that port while you run the tests. That is why the documentation of Boot recommends the random one.', 'Un puerto definido es una orden, no una preferencia. Pasa lo mismo si tenés la aplicación abierta en ese puerto mientras corrés los tests. Por eso la documentación de Boot recomienda el puerto al azar.'),
      limit: B('`DEFINED_PORT` is useful when somebody outside the test has to know the port beforehand. The price is that only one can run at a time.', '`DEFINED_PORT` sirve cuando alguien de afuera del test tiene que saber el puerto de antemano. El precio es que corre uno solo a la vez.'),
    },
    {
      title: B('Without the web', 'Sin la web'),
      text: B('`NoWebTest` asks for `NONE`. The application is the same, with the same web starter and the same controller.', '`NoWebTest` pide `NONE`. La aplicación es la misma, con el mismo starter web y el mismo controller.'),
      open: ['NoWebTest.java', 'BookingController.java'],
      predict: B('With `MOCK` there was no server either. Which bean will be missing here that was there?', 'Con `MOCK` tampoco había servidor. ¿Qué bean que ahí estaba va a faltar acá?'),
      scene: 2,
      run: 'withoutWeb',
      see: [T('The `dispatcherServlet`. The controller of the club is still there.', 'El `dispatcherServlet`. El controller del club sigue estando.', 'Is there a dispatcherServlet? false', 'Is there a bookingController? true', 'Is there a TestRestTemplate? false', 'Is a server listening? false')],
      why: B('With `NONE` the application does not start as a web application, so the web auto-configurations do not apply. The controller was found by component scanning, which does not look at that.', 'Con `NONE` la aplicación no arranca como web, así que las auto-configuraciones de la web no se aplican. Al controller lo encontró el component scanning, que no mira eso.'),
      limit: B('It is good for testing what does not depend on the web, such as a service or a repository. A controller here is an ordinary object: nobody brings it requests.', 'Sirve para probar lo que no depende de la web, como un servicio o un repositorio. Un controller acá es un objeto común: nadie le trae requests.'),
      change: {
        text: B('In `NoWebTest`, write `MOCK` instead of `NONE` and run it again.', 'En `NoWebTest`, escribí `MOCK` en lugar de `NONE` y volvé a correr.'),
        result: B('The first line changes to `true`, and it ends with `FAILED`. The four answers are those of the first experiment: writing `MOCK` is the same as writing nothing.', 'La primera línea cambia a `true`, y termina con `FAILED`. Las cuatro respuestas son las del primer experimento: escribir `MOCK` es lo mismo que no escribir nada.'),
        covered: 'defaultEnvironment',
      },
    },
  ],

  takeaway: B(
    '`webEnvironment` says what `@SpringBootTest` starts. `MOCK`, the default, has the web beans and no server; `NONE` has no web part. `RANDOM_PORT` and `DEFINED_PORT` start a real server, and `TestRestTemplate` talks to it over HTTP. If you need the port, ask for it with `@LocalServerPort`.',
    '`webEnvironment` dice qué levanta `@SpringBootTest`. `MOCK`, el valor por defecto, tiene los beans web y ningún servidor; `NONE` no tiene nada de la web. `RANDOM_PORT` y `DEFINED_PORT` levantan un servidor de verdad, y `TestRestTemplate` le habla por HTTP. Si necesitás el puerto, pedilo con `@LocalServerPort`.',
  ),

  source: ['Spring Boot 2.5 · Testing with a running server', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.testing.spring-boot-applications.with-running-server'],

  changed: {
    since: '4.0',
    text: B('Since Spring Boot 4.0, `@SpringBootTest` no longer brings a `TestRestTemplate`: you ask for it with `@AutoConfigureTestRestTemplate`, and with two more dependencies. The migration guide suggests considering its replacement, `RestTestClient`.', 'Desde Spring Boot 4.0, `@SpringBootTest` ya no trae un `TestRestTemplate`: se pide con `@AutoConfigureTestRestTemplate`, y con dos dependencias más. La guía de migración sugiere evaluar su reemplazo, `RestTestClient`.'),
    source: ['Spring Boot 4.0 Migration Guide', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide'],
  },

  terms: [
    {
      id: 'test-rest-template',
      short: B('An HTTP client for tests. In a `@SpringBootTest` with a real server, you receive it by injection, and it already knows the port.', 'Un cliente HTTP para tests. En un `@SpringBootTest` con un servidor de verdad lo recibís por inyección, y ya conoce el puerto.'),
      more: B('Its methods have the same names as those of `RestTemplate`, but it does not throw an exception with a 4xx or 5xx code: the code is in the response.', 'Sus métodos se llaman como los de `RestTemplate`, pero no lanza una excepción con un código 4xx o 5xx: el código queda en la response.'),
      match: { en: ['TestRestTemplate'], es: ['TestRestTemplate'] },
      see: ['rest-template', 'web-environment', 'local-server-port'],
      scene: 1,
    },
    {
      id: 'web-environment',
      term: B('webEnvironment', 'webEnvironment'),
      short: B('The attribute of `@SpringBootTest` that says which part of the web starts: `MOCK`, `RANDOM_PORT`, `DEFINED_PORT` or `NONE`.', 'El atributo de `@SpringBootTest` que dice qué arranca de la web: `MOCK`, `RANDOM_PORT`, `DEFINED_PORT` o `NONE`.'),
      more: B('Only `RANDOM_PORT` and `DEFINED_PORT` start a server. The default is `MOCK`.', 'Solo `RANDOM_PORT` y `DEFINED_PORT` arrancan un servidor. El valor por defecto es `MOCK`.'),
      match: { en: ['webEnvironment', 'RANDOM_PORT', 'DEFINED_PORT'], es: ['webEnvironment', 'RANDOM_PORT', 'DEFINED_PORT'] },
      see: ['spring-boot-test', 'embedded-server', 'context-cache'],
      scene: 2,
    },
    {
      id: 'local-server-port',
      term: B('@LocalServerPort', '@LocalServerPort'),
      short: B('An annotation that puts in a field of the test the port that the server really opened.', 'Una anotación que pone en un campo del test el puerto que el servidor abrió de verdad.'),
      more: B('It is a short way of writing `@Value` with the property `local.server.port`, which exists only once the server has started.', 'Es una manera corta de escribir `@Value` con la propiedad `local.server.port`, que existe recién cuando el servidor arrancó.'),
      match: { en: ['@LocalServerPort'], es: ['@LocalServerPort'] },
      see: ['web-environment', 'value'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('An application with the web starter has a test with `@SpringBootTest` and nothing else. What does that test start?', 'Una aplicación con el starter web tiene un test con `@SpringBootTest` y nada más. ¿Qué levanta ese test?'),
      [
        B('The beans of the application, web ones included, and no server', 'Los beans de la aplicación, también los web, y ningún servidor'),
        B('The beans of the application, and a Tomcat on the port of the file', 'Los beans de la aplicación, y un Tomcat en el puerto del archivo'),
        B('The beans of the application, except those that belong to the web', 'Los beans de la aplicación, salvo los que son de la parte web'),
      ],
      0,
      B('It is `MOCK`, the default: a web context with a simulated environment. The `dispatcherServlet` is there, and no port is open.', 'Es `MOCK`, el valor por defecto: un contexto web con un entorno simulado. El `dispatcherServlet` está, y no hay ningún puerto abierto.'),
      [
        null,
        B('That is `DEFINED_PORT`, and you have to write it. In `defaultEnvironment` nobody was listening on 18110.', 'Eso es `DEFINED_PORT`, y hay que escribirlo. En `defaultEnvironment` nadie escuchaba en el 18110.'),
        B('That is `NONE`, and you have to write it. In `defaultEnvironment` the `dispatcherServlet` was there.', 'Eso es `NONE`, y hay que escribirlo. En `defaultEnvironment` el `dispatcherServlet` estaba.'),
      ],
      tip(
        2,
        at('Tuesday, rehearsal at the theatre of the club. The actors, the set and the prompter are all on stage.', 'Martes, ensayo en el teatro del club. En el escenario están los actores, la escenografía y el apuntador.', { stage: P.L(40, 45, 330, 110), sname: P.X(205, 36, ['the stage', 'el escenario'], 'dim'), a: P.R(55, 87, ['actors', 'actores'], 'gold', 90), b: P.R(158, 87, ['set', 'decorado'], 'gold', 90), c: P.R(261, 87, ['prompter', 'apuntador'], 'gold', 95) }),
        at('Somebody wants to come in from the street to watch. The box office is closed.', 'Alguien quiere entrar desde la calle a mirar. La boletería está cerrada.', { door: P.B(450, 65, 140, 70, ['box office', 'boletería'], 'bad', ['closed', 'cerrada']), ...P.Q(['Does the director need it to be open?', '¿La directora necesita que esté abierta?'], 'hot', 205) }),
        at('No: the director works from inside. The director is the test, the stage is the context, and the box office is the port.', 'No: ella trabaja desde adentro. La directora es el test, el escenario es el contexto, y la boletería es el puerto.', { b: P.R(158, 87, 'servlet', 'ok', 90), a: P.R(55, 87, 'controller', 'ok', 90), door: P.B(450, 65, 140, 70, ['the port', 'el puerto'], 'dim', ['closed', 'cerrado']), ...P.Q(['everything on stage, nobody at the door', 'todo en escena, nadie en la puerta'], 'ok', 205) }),
      ),
    ),
    Q(
      B('A test uses `RANDOM_PORT` and calls the application with an HTTP client of its own. Where does it get the port from?', 'Un test usa `RANDOM_PORT` y llama a la aplicación con un cliente HTTP propio. ¿De dónde saca el puerto?'),
      [
        B('From the property `server.port`, read with `@Value` in the test', 'De la propiedad `server.port`, leída con `@Value` en el test'),
        B('From a field of the test annotated with `@LocalServerPort`', 'De un campo del test anotado con `@LocalServerPort`'),
        B('From `application.properties`, where Boot writes it down at startup', 'De `application.properties`, donde Boot lo anota al arrancar'),
      ],
      1,
      B('The number exists only once the server has opened its port, and `@LocalServerPort` brings that one. With `TestRestTemplate` it is not even needed.', 'El número existe recién cuando el servidor abrió su puerto, y `@LocalServerPort` trae ese. Con `TestRestTemplate` ni siquiera hace falta.'),
      [
        B('That property says what was asked for, not what came out. With `RANDOM_PORT` it is 0: any one that is free.', 'Esa propiedad dice qué se pidió, no qué salió. Con `RANDOM_PORT` vale 0: cualquiera que esté libre.'),
        null,
        B('Boot reads that file and does not write in it. It said 18110 during the whole experiment, and nobody was there.', 'Boot lee ese archivo y no lo escribe. Decía 18110 durante todo el experimento, y ahí no había nadie.'),
      ],
      tip(
        2,
        at('Ana books by phone and says: any court that is free. On the sheet they write just that.', 'Ana reserva por teléfono y dice: cualquier cancha que esté libre. En la planilla anotan eso mismo.', { sheet: P.B(40, 55, 220, 70, ['the sheet', 'la planilla'], 'gold', ['Ana: any free one', 'Ana: cualquiera libre']) }),
        at('At six, Bruno looks at which one is empty and opens court 7. Ana arrives with her racket.', 'A las seis, Bruno mira cuál está vacía y abre la cancha 7. Ana llega con su raqueta.', { court: P.B(400, 55, 190, 70, ['Court 7', 'Cancha 7'], 'ok', ['open', 'abierta']), ...P.Q(['If she reads the sheet, does she know where to go?', 'Si lee la planilla, ¿sabe adónde ir?'], 'hot', 200) }),
        at('No: the sheet has the request. Whoever opened the court has the number. Bruno is the server that has started.', 'No: la planilla tiene el pedido. El número lo dice quien abrió la cancha. Bruno es el servidor que ya arrancó.', { sheet: P.B(40, 55, 220, 70, 'server.port', 'dim', ['0: any free one', '0: cualquiera libre']), arrow: P.A(394, 90, 268, 90), court: P.B(400, 55, 190, 70, 'local.server.port', 'ok', ['the one that opened', 'el que se abrió']), ...P.Q(['ask for the one that opened', 'preguntá por el que se abrió'], 'ok', 200) }),
      ),
    ),
    Q(
      B('Your test uses `DEFINED_PORT`. You run it while the same application is open on your machine, on that port. What happens?', 'Tu test usa `DEFINED_PORT`. Lo corrés mientras la misma aplicación está abierta en tu máquina, en ese puerto. ¿Qué pasa?'),
      [
        B('The context of the test does not start: the port is in use', 'El contexto del test no arranca: el puerto está ocupado'),
        B('The context of the test starts, on the next port that is free', 'El contexto del test arranca, en el siguiente puerto libre'),
        B('The test uses the server that was open, without starting another', 'El test usa el servidor que estaba abierto, sin arrancar otro'),
      ],
      0,
      B('A port belongs to one program at a time, and `DEFINED_PORT` asks for that one and no other. With `RANDOM_PORT` the two could be open together.', 'Un puerto es de un programa a la vez, y `DEFINED_PORT` pide ese y ningún otro. Con `RANDOM_PORT` podrían estar abiertos los dos.'),
      [
        null,
        B('Looking for a free one is what `RANDOM_PORT` does. In `portTaken`, the second application had `server.port`, and did not try another.', 'Buscar uno libre es lo que hace `RANDOM_PORT`. En `portTaken`, la segunda aplicación tenía `server.port`, y no probó con otro.'),
        B('`@SpringBootTest` starts its own application, with its own context. It does not look for one that is already running.', '`@SpringBootTest` levanta su propia aplicación, con su propio contexto. No busca una que ya esté andando.'),
      ],
      tip(
        2,
        at('The van of the club has an order: park in place 12. It arrives and parks.', 'La camioneta del club tiene una orden: estacionar en el lugar 12. Llega y estaciona.', { p11: P.B(60, 60, 150, 70, ['Place 11', 'Lugar 11'], 'dim', ['free', 'libre']), p12: P.B(230, 60, 150, 70, ['Place 12', 'Lugar 12'], 'ok', ['van 1', 'camioneta 1']), p13: P.B(400, 60, 150, 70, ['Place 13', 'Lugar 13'], 'dim', ['free', 'libre']) }),
        at('A second van arrives, with the same order in writing: place 12, and no other.', 'Llega una segunda camioneta, con la misma orden por escrito: lugar 12, y ningún otro.', { van: P.R(240, 145, ['van 2: to 12', 'camioneta 2: al 12'], 'gold', 160), ...P.Q(['There are free places beside it. Do they help?', 'Hay lugares libres al lado. ¿Le sirven?'], 'hot', 205) }),
        at('Not with that order: it goes back. With "any free one", both would fit. The place is the port, and the order is the environment that you chose.', 'Con esa orden, no: se vuelve. Con «cualquiera libre» entrarían las dos. El lugar es el puerto, y la orden es el entorno que elegiste.', { van: P.R(240, 145, ['does not park', 'no estaciona'], 'bad', 160), ...P.Q(['one place, one van', 'un lugar, una camioneta'], 'ok', 205) }),
      ),
    ),
  ],
}));

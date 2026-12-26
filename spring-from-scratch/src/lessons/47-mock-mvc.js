/* 47 MockMvc: the path of a request without the server. The test hands its request to the
   DispatcherServlet, in memory, and checks the response. What the server does is left out. */
SPRING_LESSON('mock-mvc', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Test the web layer without opening a port.', 'Probá la capa web sin abrir ningún puerto.'),

  scenes: [
    F(
      B('The same path, without the server', 'El mismo camino, sin el servidor'),
      [
        M('In the running application, a request arrives at a port. The server receives it and hands it to the `DispatcherServlet`, which looks for who handles it.', 'En la aplicación andando, un request llega a un puerto. El servidor lo recibe y se lo pasa al `DispatcherServlet`, que busca quién lo atiende.', { go: ['GET /bookings/1', 'request', 'server', 'purple'], mark: ['server'], at: 'server' }),
        M('A test with `@SpringBootTest`, as it comes, does not start that server. The whole context is there, with its beans, but there is no port to arrive at.', 'Un test con `@SpringBootTest`, así como viene, no arranca ese servidor. El contexto está entero, con sus beans, pero no hay ningún puerto al que llegar.', { add: [['gone', 200, 205, 94, 84], ['cross', 316, 247, 8]], mark: ['test:1', 'container'], at: 'server' }),
        M('`@AutoConfigureMockMvc` adds one more bean to that context, `MockMvc`, and the test receives it with `@Autowired`.', '`@AutoConfigureMockMvc` le suma un bean a ese contexto, `MockMvc`, y el test lo recibe con `@Autowired`.', { go: ['MockMvc', 'test:2', 'slot-mvc', 'green'], add: [['bean', 'mvc', 346, 346, 165, 'mockMvc', 'MockMvc']], mark: ['test:2', 'test:4'], at: 'mvc' }),
        M('That is the way in. The test gives its request to `MockMvc`, which hands it to the `DispatcherServlet`. From there on, the path is the usual one.', 'Esa es la entrada. El test le da su request a `MockMvc`, que se lo pasa al `DispatcherServlet`. De ahí en adelante, el camino es el de siempre.', { go: ['GET /bookings/1', 'tester', 'servlet', 'purple'], add: [['call', 189, 374, 342, 374], ['call', 428, 344, 428, 279]], mark: ['servlet'], at: 'servlet' }),
      ],
      B('Without a server does not mean without an application: the context has all its beans. To start only the web layer there is another annotation, `@WebMvcTest`.', 'Sin servidor no quiere decir sin aplicación: el contexto tiene todos sus beans. Para levantar solo la capa web hay otra anotación, `@WebMvcTest`.'),
    ),
    F(
      B('A request, and what you expect', 'Un request, y lo que esperás'),
      [
        M('`perform` receives the request: `get` builds it, with its verb and its address. It is an object in memory, and nothing travels over the network.', '`perform` recibe el request: lo arma `get`, con su verbo y su dirección. Es un objeto en memoria, y no viaja nada por la red.', { go: ['get(...)', 'test:1', 'slot-request', 'purple'], add: [['card', 35, 346, 270, 56, 'GET /bookings/1', 'MockHttpServletRequest', 'purple']], mark: ['test:1'], at: 'slot-request' }),
        M('`MockMvc` hands it to the `DispatcherServlet`, which asks the `HandlerMapping` who handles that address. It is the method `one` of `BookingController`.', '`MockMvc` se lo pasa al `DispatcherServlet`, que le pregunta al `HandlerMapping` quién atiende esa dirección. Es el método `one` de `BookingController`.', { go: ['GET /bookings/1', 'slot-request', 'servlet', 'purple'], mark: ['mapping', 'controller'], at: 'mapping' }),
        M('The controller returns booking 1, and the converter writes it as JSON, as it would for a browser. The response also stays in memory.', 'El controller devuelve la reserva 1, y el conversor la escribe como JSON, igual que para un navegador. La response también queda en memoria.', { go: ['JSON', 'converter', 'slot-response', 'green'], add: [['card', 35, 252, 270, 56, '200', '{"id":1,"memberId":1,"court":2}', 'green']], mark: ['converter'], at: 'slot-response' }),
        M('Each `andExpect` looks at one thing in that response: here the status, and then a piece of the JSON. `$.court` reads: from the root, the field `court`.', 'Cada `andExpect` mira una cosa de esa response: acá el código de estado, y después un pedazo del JSON. `$.court` se lee: desde la raíz, el campo `court`.', { go: ['court: 2', 'slot-response', 'test:3', 'green'], add: [['dot', 294, 148, 5, 'green'], ['dot', 294, 182, 5, 'green']], mark: ['test:2', 'test:3', 'test:4'], at: 'test' }),
      ],
      B('The expectations are checked in order, and the first one that fails ends the test: about the ones that follow you know nothing.', 'Lo que esperás se comprueba en orden, y lo primero que falla corta el test: de lo que seguía no sabés nada.'),
    ),
    F(
      B('A body that goes in', 'Un cuerpo que entra'),
      [
        M('To create a booking, the request carries a body: `content` puts the text, and `contentType` says that this text is JSON.', 'Para crear una reserva, el request lleva un cuerpo: `content` pone el texto, y `contentType` dice que ese texto es JSON.', { go: ['JSON', 'test:3', 'slot-request', 'purple'], add: [['card', 35, 346, 270, 56, 'POST /bookings', '{"memberId":2,"court":3}', 'purple']], mark: ['test:2', 'test:3'], at: 'slot-request' }),
        M('Now the converter works on the way in: it reads the text and builds the `Booking` that the method `create` asks for.', 'Ahora el conversor trabaja a la entrada: lee el texto y arma el `Booking` que pide el método `create`.', { go: ['Booking', 'converter', 'controller', 'green'], mark: ['converter', 'controller'], at: 'converter' }),
        M('The controller keeps it and answers 201, which means created. The header `Location` says where the new booking is.', 'El controller la guarda y contesta 201, que quiere decir creado. La cabecera `Location` dice dónde quedó la reserva nueva.', { go: ['201', 'servlet', 'slot-response', 'green'], add: [['card', 35, 252, 270, 56, '201', 'Location: /bookings/3', 'green']], at: 'slot-response' }),
        M('The test checks both things, the status and the header.', 'El test comprueba las dos cosas, el código y la cabecera.', { go: ['/bookings/3', 'slot-response', 'test:6', 'green'], add: [['dot', 294, 182, 5, 'green'], ['dot', 294, 199, 5, 'green']], mark: ['test:4', 'test:5', 'test:6'], at: 'test' }),
      ],
      B('This proves what happens from the `DispatcherServlet` inwards. What the server does is left out: listening on a port, or asking for the error page when something goes wrong.', 'Esto prueba lo que pasa del `DispatcherServlet` para adentro. Lo que hace el servidor queda afuera: escuchar en un puerto, o pedir la página de error cuando algo sale mal.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('The test goes in through the servlet.', 'El test entra por el servlet.'),
      t('A request in memory, and a response to check.', 'Un request en memoria, y una response para mirar.'),
      t('The body goes in as text, with its type.', 'El cuerpo entra como texto, con su tipo.'),
    ];
    let s = k.heading('MOCKMVC', claims[step]) + k.moment('call');
    const typed = step === 2 ? k.value('typed', 'yes') === 'yes' : true;
    const want = step === 1 ? k.value('want', '2') : '2';

    if (step === 0) {
      s += k.code('test', 35, 96, 259, 'MockMvcTest.java', ['@SpringBootTest', '@AutoConfigureMockMvc', 'class MockMvcTest {', '  @Autowired MockMvc mvc;'], {
        info: t('The beginning of the test class. It is the one of the lab.', 'El comienzo de la clase de test. Es la del laboratorio.'),
        lines: {
          1: t('It starts the context of the application. By default, without a server.', 'Levanta el contexto de la aplicación. Por defecto, sin servidor.'),
          2: t('It asks Boot to configure a MockMvc.', 'Le pide a Boot que configure un MockMvc.'),
        },
      });
      s += k.caller('request', 35, 222, 135, t('a request', 'un request'), '', { info: t('What a browser or another program sends to the running application.', 'Lo que un navegador u otro programa le manda a la aplicación andando.') });
      s += k.box(200, 205, 94, 84, 'Tomcat', ':18147', C.blue, 'server', t('The embedded server. It is there when the application starts with its main method, and not in this test.', 'El servidor embebido. Está cuando la aplicación arranca con su main, y no en este test.'));
      s += k.caller('tester', 35, 349, 150, t('the test', 'el test'), 'mvc.perform(...)', { info: t('The test runs in the same process as the application.', 'El test corre en el mismo proceso que la aplicación.') });
      s += k.call(173, 247, 197, 247);
    } else if (step === 1) {
      s += k.code('test', 35, 96, 270, 'getBooking', ['mvc.perform(get("/bookings/1"))', '  .andExpect(status().isOk())', '  .andExpect(jsonPath("$.court")', `      .value(${want}));`], {
        info: t('The test, shortened: the one of the lab also checks the type of the content.', 'El test, abreviado: el del laboratorio comprueba también el tipo del contenido.'),
      });
      if (want !== '2') s += k.mono(35, 218, 'JSON path "$.court" expected:<5> but was:<2>', 10.5, C.red);
      k.toggle('want', 'The court that you expect', 'La cancha que esperás', [['2', '2', '2'], ['5', '5', '5']], want);
    } else {
      s += k.code('test', 35, 96, 270, 'createBooking', ['mvc.perform(post("/bookings")', '    .contentType(APPLICATION_JSON)', '    .content(json))', '  .andExpect(status().isCreated())', '  .andExpect(header()', '    .string("Location", "/bookings/3"))'], {
        size: 11,
        off: typed ? [] : [2],
        info: t('The test, shortened. In the lab, the JSON is written in the content.', 'El test, abreviado. En el laboratorio, el JSON está escrito en el content.'),
      });
      k.toggle('typed', 'The line with contentType', 'La línea de contentType', [['yes', 'written', 'escrita'], ['no', 'missing', 'falta']], typed ? 'yes' : 'no');
    }

    if (step > 0) {
      s += typed
        ? k.bean('slot-response', 35, 252, 270, t('the response', 'la response'), '', { state: 'ghost', info: t('The place of the response: another object in memory.', 'El lugar de la response: otro objeto en memoria.') })
        : k.box(35, 252, 270, 56, '415', 'Unsupported Media Type', C.red, 'slot-response', t('Nobody knows how to read that body, so the method create is not called.', 'Nadie sabe leer ese cuerpo, así que no se llama al método create.'));
      s += k.bean('slot-request', 35, 346, 270, t('the request', 'el request'), '', { state: 'ghost', info: t('The place of the request that the test builds.', 'El lugar del request que arma el test.') });
    }

    s += k.container('container', 330, 108, 395, 312, 'ApplicationContext', { info: t('The context of the test: the same beans as the application, and MockMvc.', 'El contexto del test: los mismos beans que la aplicación, y MockMvc.') });
    if (step === 0) s += k.call(297, 247, 342, 247);
    else s += k.call(309, 374, 342, 374) + k.call(342, 262, 309, 274, { back: true }) + k.call(428, 344, 428, 279);
    s += k.bean('servlet', 346, 219, 165, 'DispatcherServlet', t('all requests', 'todos los requests'), { info: t('It receives every request. It is the same piece with a server and without it.', 'Recibe todos los requests. Es la misma pieza con servidor y sin él.') });
    s += k.bean('mapping', 541, 134, 176, 'HandlerMapping', t('who handles it?', '¿quién lo atiende?'), { info: t('It says which method handles this verb and this address.', 'Dice qué método atiende este verbo y esta dirección.') });
    s += k.bean('controller', 541, 219, 176, 'BookingController', step === 2 ? 'create(Booking)' : 'one(1)', { state: typed ? '' : 'ghost', info: typed ? t('The code of the club. It does not know that a test is calling.', 'El código del club. No sabe que lo llama un test.') : t('Its method is not called: there is no Booking to give it.', 'A su método no lo llaman: no hay un Booking para darle.') });
    s += k.bean('converter', 541, 304, 176, 'HttpMessageConverter', step === 2 ? 'JSON -> Booking' : 'Booking -> JSON', { info: t('It turns a Booking into JSON, and JSON into a Booking.', 'Convierte un Booking en JSON, y JSON en un Booking.') });
    s += k.call(513, 236, 538, 178) + (typed ? k.call(513, 247, 538, 247) : '') + k.call(513, 258, 538, 316);
    if (!typed) s += k.cross(526, 330, 8);
    s += step === 0
      ? k.bean('slot-mvc', 346, 346, 165, '?', '', { state: 'ghost', info: t('The place of one more bean, which the test asks for.', 'El lugar de un bean más, que pide el test.') })
      : k.bean('mvc', 346, 346, 165, 'mockMvc', 'MockMvc', { info: t('It hands the request to the DispatcherServlet and gives back the response.', 'Le pasa el request al DispatcherServlet y devuelve la response.') });
    return s;
  },

  experiment: B('In the third scene, take away the line with `contentType`. How far does the request get, and which piece is not used?', 'En la tercera escena, sacá la línea de `contentType`. ¿Hasta dónde llega el request, y qué pieza no se usa?'),

  lab: [
    {
      title: B('Is there a port?', '¿Hay un puerto?'),
      text: B('Look at the two annotations of `MockMvcTest`, and at the port in `application.properties`. The experiment asks for booking 1 with `MockMvc`; then it tries to connect to that port, and at the end it tries to take it for itself.', 'Mirá las dos anotaciones de `MockMvcTest`, y el puerto en `application.properties`. El experimento pide la reserva 1 con `MockMvc`; después prueba conectarse a ese puerto, y al final prueba tomarlo para él.'),
      open: ['MockMvcTest.java', 'application.properties'],
      predict: B('The application answers the request. Is somebody listening on its port?', 'La aplicación contesta el request. ¿Hay alguien escuchando en su puerto?'),
      scene: 0,
      run: 'noServer',
      see: [T('It answers 200, and the port is free.', 'Contesta 200, y el puerto está libre.', 'GET /bookings/1: 200', 'Is anybody listening on port 18147? false', 'Can the test take that port? true')],
      why: B('By default, `@SpringBootTest` starts the context without a server, even though Tomcat is among the libraries. The request did not go through the network: `MockMvc` handed it to the `DispatcherServlet`, inside the same process.', 'Por defecto, `@SpringBootTest` arranca el contexto sin servidor, aunque Tomcat esté entre las bibliotecas. El request no pasó por la red: `MockMvc` se lo dio al `DispatcherServlet`, adentro del mismo proceso.'),
      limit: B('It looks at one port, the one that the application would use. And if another program of your machine has it, this experiment ends with `FAILED`, with no fault of `MockMvc`.', 'Mira un solo puerto, el que usaría la aplicación. Y si lo tiene otro programa de tu máquina, este experimento termina con `FAILED` sin que `MockMvc` tenga la culpa.'),
    },
    {
      title: B('A GET, with its status and its body', 'Un GET, con su código y su cuerpo'),
      text: B('Read the experiment from top to bottom: `perform` makes the request, and each `andExpect` checks one thing. `status()` looks at the status, `content()` at the body and its type, and `jsonPath` at one piece of the JSON. `andReturn` gives you the result, to look at it yourself.', 'Leé el experimento de arriba abajo: `perform` hace el request, y cada `andExpect` comprueba una cosa. `status()` mira el código de estado, `content()` el cuerpo y su tipo, y `jsonPath` un pedazo del JSON. `andReturn` te da el resultado, para mirarlo vos.'),
      open: ['BookingController.java', 'MockMvcTest.java'],
      predict: B('The method `one` returns a `Booking`. What does the test find in the body: that object, or a text?', 'El método `one` devuelve un `Booking`. ¿Qué encuentra el test en el cuerpo: ese objeto, o un texto?'),
      scene: 1,
      run: 'getBooking',
      see: [T('The status, and the booking already written as JSON.', 'El código, y la reserva ya escrita como JSON.', 'Status: 200', 'Body: {"id":1,"memberId":1,"court":2}')],
      why: B('A text. There is no server, but the converter did its work: the test receives what a client would receive.', 'Un texto. No hay servidor, pero el conversor hizo su trabajo: el test recibe lo que recibiría un cliente.'),
      limit: B('`$.court` checks one field. If tomorrow the JSON brings a field too many, `jsonPath` says nothing; the last assertion, which compares the whole text, does.', '`$.court` comprueba un campo. Si mañana el JSON trae un campo de más, `jsonPath` no dice nada; la última aserción, que compara el texto entero, sí.'),
    },
    {
      title: B('Two expectations that are false', 'Dos cosas que no se cumplen'),
      text: B('Booking 9 does not exist. The experiment asks for it, and expects two things that will not be true: that the status is 200, and that the court is 2. It catches the failure and prints its message.', 'La reserva 9 no existe. El experimento la pide, y espera dos cosas que no van a ser ciertas: que el código sea 200, y que la cancha sea la 2. Atrapa la falla e imprime su mensaje.'),
      open: ['MockMvcTest.java'],
      predict: B('Does the message speak about the status, about the court, or about both?', '¿El mensaje habla del código, de la cancha, o de los dos?'),
      scene: 1,
      run: 'firstFailure',
      see: [T('Only about the first one.', 'Solo de lo primero.', 'Status expected:<200> but was:<404>')],
      why: B('A false `andExpect` throws an `AssertionError`, like any assertion, and the line ends there. The one about the court was never checked.', 'Un `andExpect` que no se cumple tira un `AssertionError`, como cualquier aserción, y la línea termina ahí. Lo de la cancha no se llegó a comprobar.'),
      limit: B('That is how `andExpect` works. `andExpectAll` receives several expectations together, and reports all the ones that fail.', 'Así funciona `andExpect`. `andExpectAll` recibe varias cosas juntas, y avisa de todas las que fallan.'),
    },
    {
      title: B('A POST, with a body', 'Un POST, con cuerpo'),
      text: B('The experiment books court 3 for Bruno, who is member 2. The club starts with two bookings, and gives the next number to each new one. Look at `create`, in the controller.', 'El experimento le reserva la cancha 3 a Bruno, que es el socio 2. El club arranca con dos reservas, y a cada una nueva le da el número que sigue. Mirá `create`, en el controller.'),
      open: ['BookingController.java', 'BookingRepository.java', 'MockMvcTest.java'],
      predict: B('What status will it answer, and where in the response will the number of the new booking be?', '¿Qué código va a contestar, y en qué parte de la response va a estar el número de la reserva nueva?'),
      scene: 2,
      run: 'createBooking',
      see: [T('201, and the address of the new booking in a header.', '201, y la dirección de la reserva nueva en una cabecera.', 'Status: 201', 'Location: /bookings/3')],
      why: B('The converter turned the text into a `Booking`, and the controller kept it. `header()` checks the header, and then a `GET` to that address finds the booking.', 'El conversor pasó el texto a un `Booking`, y el controller lo guardó. `header()` comprueba la cabecera, y después un `GET` a esa dirección encuentra la reserva.'),
      limit: B('The booking stays in the context, and the other tests of this class share it. If another one created a booking first, here it would be number 4.', 'La reserva queda en el contexto, y los demás tests de esta clase lo comparten. Si otro creara una reserva antes, acá le tocaría el número 4.'),
      change: {
        text: B('Delete the line of `.contentType(...)` in `createBooking`, and run it again.', 'Borrá la línea de `.contentType(...)` en `createBooking`, y volvé a correr.'),
        result: B('It ends with `FAILED`: it expected 201 and got 415, which means that nobody knows how to read that body. `create` was not even called. Besides, Boot printed the whole exchange, because the test failed. Put the line back before you go on.', 'Termina con `FAILED`: esperaba 201 y llegó 415, que quiere decir que nadie sabe leer ese cuerpo. A `create` ni lo llamaron. Además, Boot imprimió el intercambio entero, porque el test falló. Volvé a poner la línea antes de seguir.'),
        covered: 'withoutContentType',
      },
    },
    {
      title: B('Print the request and the response', 'Imprimir el request y la response'),
      text: B('`andDo` does something with the result, without checking it; `print()` writes it in the terminal. It is long: look for the parts `MockHttpServletRequest`, `Handler` and `MockHttpServletResponse`.', '`andDo` hace algo con el resultado, sin comprobarlo; `print()` lo escribe en la terminal. Es largo: buscá las partes `MockHttpServletRequest`, `Handler` y `MockHttpServletResponse`.'),
      open: ['MockMvcTest.java'],
      predict: B('An HTTP client only sees the response. Can this test also know which method of the club answered it?', 'Un cliente HTTP solo ve la response. ¿Este test puede saber, además, qué método del club la contestó?'),
      scene: 1,
      run: 'printExchange',
      see: [
        T('Among many others, these lines: what came in, who handled it, and what went out.', 'Entre muchas otras, estas líneas: qué entró, quién lo atendió, y qué salió.', 'MockHttpServletRequest:', '      HTTP Method = GET', '      Request URI = /bookings/1', 'Handler:', '           Method = club.lab47.BookingController#one(int)', 'MockHttpServletResponse:', '           Status = 200', '             Body = {"id":1,"memberId":1,"court":2}'),
      ],
      why: B('Yes. The test is inside the process, on the side of the server: it sees the path and not only the result. `handler()` checks that same piece of data.', 'Sí. El test está adentro del proceso, del lado del servidor: ve el camino y no solo el resultado. `handler()` comprueba ese mismo dato.'),
      limit: B('You do not need to leave `print()` written: with `@AutoConfigureMockMvc`, when a test fails, Boot prints all this by itself. And what matters most to check is still the response.', 'No hace falta dejar escrito el `print()`: con `@AutoConfigureMockMvc`, cuando un test falla, Boot imprime todo esto solo. Y lo que más importa comprobar sigue siendo la response.'),
    },
    {
      title: B('What is missing without a server', 'Lo que falta sin servidor'),
      text: B('Nobody in the club handles `/courts`. In the running application, Boot answers that with a 404 and a body that describes the error. The experiment asks for that address with `MockMvc`.', 'Nadie en el club atiende `/courts`. En la aplicación andando, Boot contesta eso con un 404 y un cuerpo que describe el error. El experimento pide esa dirección con `MockMvc`.'),
      open: ['MockMvcTest.java'],
      predict: B('Will the 404 arrive? And the body with the description?', '¿Va a llegar el 404? ¿Y el cuerpo con la descripción?'),
      scene: 0,
      run: 'emptyErrorBody',
      see: [T('The status, yes; the body, no.', 'El código sí; el cuerpo no.', 'Status: 404', 'Is the body empty? true')],
      why: B('Spring MVC decides the 404. The body comes later: the server sees the error and asks the application for its error page. Here there is no server to ask for it.', 'El 404 lo decide Spring MVC. El cuerpo viene después: el servidor ve el error y le pide a la aplicación su página de error. Acá no hay un servidor que la pida.'),
      limit: B('It does not mean that errors cannot be tested: the status and what your own controllers answer are there. To see the error page, start a real server, with `RANDOM_PORT`.', 'No quiere decir que los errores no se puedan probar: el código y lo que contestan tus controllers están. Para ver la página de error, levantá un servidor de verdad, con `RANDOM_PORT`.'),
    },
  ],

  takeaway: B(
    '`MockMvc` tests the web layer without a server: `perform` hands a request to the `DispatcherServlet`, in memory, and each `andExpect` checks one thing in the response. With `@AutoConfigureMockMvc`, the test receives it like any bean. What the server does, such as the port or the error page, is not tested there.',
    '`MockMvc` prueba la capa web sin servidor: `perform` le da un request al `DispatcherServlet`, en memoria, y cada `andExpect` comprueba una cosa de la response. Con `@AutoConfigureMockMvc`, el test lo recibe como a cualquier bean. Lo que hace el servidor, como el puerto o la página de error, ahí no se prueba.',
  ),

  source: ['Spring Boot 2.5 · Testing with a mock environment', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.testing.spring-boot-applications.with-mock-environment'],

  changed: {
    since: '4.0',
    text: B('Since Spring Boot 4.0, the tests of Spring MVC have their own starter, `spring-boot-starter-webmvc-test`, and `@AutoConfigureMockMvc` is in another package, so its import changes. Since 3.4 there is also `MockMvcTester`, which does the same with the assertions of AssertJ.', 'Desde Spring Boot 4.0, los tests de Spring MVC tienen su propio starter, `spring-boot-starter-webmvc-test`, y `@AutoConfigureMockMvc` está en otro paquete, así que cambia su import. Desde la 3.4 existe además `MockMvcTester`, que hace lo mismo con las aserciones de AssertJ.'),
    source: ['Spring Boot 4.0 Migration Guide', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide'],
  },

  terms: [
    {
      id: 'mock-mvc',
      short: B('The tool of Spring to test the web layer without a server: it hands a request to the `DispatcherServlet` and lets you check the response.', 'La herramienta de Spring para probar la capa web sin servidor: le da un request al `DispatcherServlet` y te deja comprobar la response.'),
      more: B('The request and the response are objects in memory, made for tests; the controllers and the converters are the real ones. In a test with Boot you ask for it with `@AutoConfigureMockMvc`.', 'El request y la response son objetos en memoria, hechos para los tests; los controllers y los conversores son los de verdad. En un test con Boot lo pedís con `@AutoConfigureMockMvc`.'),
      match: { en: ['MockMvc'], es: ['MockMvc'] },
      see: ['dispatcher-servlet', 'spring-boot-test'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('A test with `@SpringBootTest` and `@AutoConfigureMockMvc` calls `mvc.perform(get("/bookings/1"))`. What does that request go through?', 'Un test con `@SpringBootTest` y `@AutoConfigureMockMvc` llama a `mvc.perform(get("/bookings/1"))`. ¿Por dónde pasa ese request?'),
      [
        B('Through the `DispatcherServlet` and what follows, without a server', 'Por el `DispatcherServlet` y lo que sigue, sin ningún servidor'),
        B('Through a Tomcat that Boot starts for the test on a random port', 'Por un Tomcat que Boot levanta para el test en un puerto al azar'),
        B('Straight to the method of the controller, which `MockMvc` calls', 'Directo al método del controller, al que `MockMvc` llama'),
      ],
      0,
      B('It goes in through the servlet, so the mapping, the controller and the converter work as always. The only thing missing in front is the server, with its port.', 'Entra por el servlet, así que el mapping, el controller y el conversor trabajan como siempre. Lo único que falta adelante es el servidor, con su puerto.'),
      [
        null,
        B('In `noServer` the port was free. A random one is started by `RANDOM_PORT`, and this test does not ask for it.', 'En `noServer` el puerto estaba libre. Uno al azar lo levanta `RANDOM_PORT`, y este test no lo pide.'),
        B('Then nobody would have looked for who handles the address, nor written the JSON. The body that you saw was already a text.', 'Entonces nadie habría buscado quién atiende la dirección, ni escrito el JSON. El cuerpo que viste ya era un texto.'),
      ],
      tip(
        2,
        at('To book a court, a member comes in through the street door. The porter takes them to the desk, and the desk sends them to the right person.', 'Para reservar una cancha, un socio entra por la puerta de calle. El portero lo lleva al mostrador, y el mostrador lo manda con quien corresponde.', { door: P.B(30, 60, 150, 60, ['street door', 'puerta de calle'], '', ['the porter', 'el portero']), a1: P.A(184, 90, 246, 90), desk: P.B(250, 60, 150, 60, ['the desk', 'el mostrador']), a2: P.A(404, 90, 466, 90), who: P.B(470, 60, 140, 60, ['bookings', 'reservas']) }),
        at('Before opening, with the street door closed, an employee who is already inside asks at the desk for a court.', 'Antes de abrir, con la puerta de calle cerrada, un empleado que ya está adentro pide una cancha en el mostrador.', { door: P.B(30, 60, 150, 60, ['closed', 'cerrada'], 'off'), a1: null, emp: P.R(275, 150, ['employee', 'empleado'], 'gold', 100), a3: P.A(325, 146, 325, 126, 'hot'), ...P.Q(['Which part of the walk is he testing?', '¿Qué parte del recorrido está probando?'], 'hot', 205) }),
        at('All of it, except the door and the porter. The employee is the test, the desk is the DispatcherServlet, and the closed door is the server.', 'Todo, menos la puerta y el portero. El empleado es el test, el mostrador es el DispatcherServlet, y la puerta cerrada es el servidor.', { desk: P.B(250, 60, 150, 60, ['the servlet', 'el servlet'], 'ok'), who: P.B(470, 60, 140, 60, ['the rest', 'lo que sigue'], 'ok'), door: P.B(30, 60, 150, 60, ['the server', 'el servidor'], 'off'), emp: P.R(275, 150, ['the test', 'el test'], 'gold', 100), ...P.Q(['the same path, without the door', 'el mismo camino, sin la puerta'], 'ok', 205) }),
      ),
    ),
    Q(
      B('This request, whose body is a well written JSON, gets a 415: `post("/bookings").content(json)`. What is it missing?', 'Este request, que lleva en el cuerpo un JSON bien escrito, recibe un 415: `post("/bookings").content(json)`. ¿Qué le falta?'),
      [
        B('Saying that the body is JSON, with `contentType`', 'Decir que el cuerpo es JSON, con `contentType`'),
        B('Asking for the response in JSON, with `accept`', 'Pedir que la response sea JSON, con `accept`'),
        B('A real server, which knows how to read the request body', 'Un servidor real, que sepa leer el cuerpo del request'),
      ],
      0,
      B('The converters are chosen by the type of the body. Without a `Content-Type`, none of them knew how to turn it into a `Booking`, and `create` was not called.', 'Los conversores se eligen por el tipo del cuerpo. Sin un `Content-Type`, ninguno supo convertirlo en un `Booking`, y a `create` no lo llamaron.'),
      [
        null,
        B('That speaks about what comes back. Here the problem is on the way in, before the controller.', 'Eso habla de lo que vuelve. Acá el problema está a la entrada, antes del controller.'),
        B('In `createBooking` there was no server either, and the booking was created: a converter reads the body.', 'En `createBooking` tampoco había servidor, y la reserva se creó: el cuerpo lo lee un conversor.'),
      ],
      tip(
        2,
        at('The club receives letters in several languages. It has two translators, and the envelope says who gets each letter.', 'El club recibe cartas en varios idiomas. Tiene dos traductores, y el sobre dice a cuál le toca cada carta.', { l1: P.B(40, 45, 190, 50, ['letter', 'carta'], 'hot', ['in Italian', 'en italiano']), a1: P.A(236, 70, 384, 70), it: P.B(390, 45, 200, 50, ['Italian', 'italiano']), pt: P.B(390, 115, 200, 50, ['Portuguese', 'portugués']) }),
        at('Another letter arrives, very well written, but the envelope says nothing.', 'Llega otra carta, muy bien escrita, pero el sobre no dice nada.', { l1: P.B(40, 115, 190, 50, ['letter', 'carta'], 'bad', '?'), a1: P.A(236, 140, 330, 140, 'bad'), ...P.Q(['Who do they give it to?', '¿A quién se la dan?'], 'hot', 200) }),
        at('To nobody: they send it back unopened. What it lacks is on the envelope, not in the letter. The translators are the converters, and the envelope is the Content-Type.', 'A nadie: la devuelven sin abrir. Lo que le falta está en el sobre, no en la carta. Los traductores son los conversores, y el sobre es el Content-Type.', { l1: P.B(40, 115, 190, 50, 'JSON', 'ok', 'Content-Type'), a1: P.A(236, 140, 384, 140, 'ok'), it: P.B(390, 45, 200, 50, ['another one', 'otro'], 'dim'), pt: P.B(390, 115, 200, 50, ['reads JSON', 'lee JSON'], 'ok'), ...P.Q(['the type says who reads it', 'el tipo dice quién lo lee'], 'ok', 200) }),
      ),
    ),
    Q(
      B('You want to check these three things of the club. For which one is `MockMvc` not enough?', 'Querés comprobar estas tres cosas del club. ¿Para cuál no alcanza `MockMvc`?'),
      [
        B('That asking for a booking that does not exist answers 404', 'Que pedir una reserva que no existe conteste 404'),
        B('That the JSON of a booking has the number of its court', 'Que el JSON de una reserva traiga el número de su cancha'),
        B('That after an error the error page of the club is shown', 'Que después de un error se vea la página de error del club'),
      ],
      2,
      B('The error page is asked for by the server, when it sees that the response is an error. With no server, the status is there and the body is empty, as in `emptyErrorBody`.', 'La página de error la pide el servidor, cuando ve que la response es un error. Sin servidor, el código está y el cuerpo queda vacío, como en `emptyErrorBody`.'),
      [
        B('That status is written by the controller, which is inside the path. You saw it in the message of `firstFailure`.', 'Ese código lo pone el controller, que está adentro del camino. Lo viste en el mensaje de `firstFailure`.'),
        B('The converter takes part as always, and `jsonPath` looks at a field of what it wrote.', 'El conversor participa como siempre, y `jsonPath` mira un campo de lo que escribió.'),
        null,
      ],
      tip(
        2,
        at('The theatre group of the club rehearses in the hall: the actors, the text and the lights are the ones of the opening night.', 'El grupo de teatro del club ensaya en el salón: los actores, el texto y las luces son los del estreno.', { hall: P.L(40, 50, 330, 100), hname: P.X(205, 40, ['the hall', 'el salón'], 'dim'), r1: P.R(60, 87, ['actors', 'actores'], 'ok', 90), r2: P.R(160, 87, ['text', 'texto'], 'ok', 90), r3: P.R(260, 87, ['lights', 'luces'], 'ok', 90) }),
        at('On the pavement, the box office is closed: today nobody sells tickets.', 'En la vereda, la boletería está cerrada: hoy nadie vende entradas.', { office: P.B(430, 65, 170, 70, ['box office', 'boletería'], 'off', ['closed', 'cerrada']), ...P.Q(['What will this rehearsal not tell you?', '¿Qué no te va a decir este ensayo?'], 'hot', 195) }),
        at('Whether the box office works. The hall is what goes from the DispatcherServlet inwards; the box office is what the server does.', 'Si la boletería anda. El salón es lo que va del DispatcherServlet para adentro; la boletería es lo que hace el servidor.', { r1: P.R(60, 87, 'servlet', 'ok', 90), r2: P.R(160, 87, 'controller', 'ok', 90), r3: P.R(260, 87, 'JSON', 'ok', 90), office: P.B(430, 65, 170, 70, ['the server', 'el servidor'], 'bad', ['port, error page', 'puerto, página de error']), ...P.Q(['what is not there is not tested', 'lo que no está, no se prueba'], 'ok', 195) }),
      ),
    ),
  ],
}));

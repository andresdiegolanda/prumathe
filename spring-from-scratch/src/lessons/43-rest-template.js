/* 43 RestTemplate: the client side of a REST API. One line makes the request, turns the JSON of the
   response into an object, and turns an error status into an exception. */
SPRING_LESSON('rest-template', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Now you are the one who asks: a request in one line, and an object back.', 'Ahora el que pide sos vos: un request en una línea, y un objeto de vuelta.'),

  scenes: [
    F(
      B('One line, a round trip', 'Una línea, un viaje de ida y vuelta'),
      [
        M('Another application of the club needs a booking, and it does not have it: the server does. It is the client, the one who asks. It declares a `RestTemplate`, with the builder that Boot gives it, and says where the server is.', 'Otra aplicación del club necesita una reserva, y no la tiene: la tiene el servidor. Es el cliente, el que pide. Declara un `RestTemplate`, con el builder que le da Boot, y dice dónde está el servidor.', { mark: ['recipe:4', 'template'], at: 'recipe' }),
        M('Then it asks in one line: which address, which class it wants, and which number. The `RestTemplate` puts the 1 in the place of `{id}` and sends the request.', 'Después pide en una línea: qué dirección, qué clase quiere, y qué número. El `RestTemplate` pone el 1 en el lugar de `{id}` y manda el request.', { go: ['GET /bookings/1', 'line:2', 'controller', 'purple'], mark: ['line:2', 'line:3'], add: [['call', 295, 247, 462, 247, 'GET /bookings/1']], at: 'controller' }),
        M('The controller of the server answers, and what travels back is not an object: it is text, in JSON.', 'El controller del servidor contesta, y lo que vuelve no es un objeto: es texto, en JSON.', { go: ['JSON', 'controller', 'converter', 'green'], add: [['call', 462, 319, 295, 319, '', true], ['text', 380, 309, '{"id":1,"memberId":1,', 11, 'green'], ['text', 380, 338, '"court":2}', 11, 'green']], at: 'converter' }),
        M('A message converter, of the same kind that the server uses, reads that text and builds a `Booking`. Your line receives an object, and never saw the JSON.', 'Un message converter, de los mismos que usa el servidor, lee ese texto y arma un `Booking`. Tu línea recibe un objeto, y nunca vio el JSON.', { go: ['Booking', 'converter', 'line:1', 'green'], mark: ['converter', 'line:1'], at: 'line' }),
      ],
      B('It looks like any call, but it crosses the network. Your code stops at that line until the response arrives, and it can fail for reasons that a local call does not have.', 'Parece una llamada cualquiera, pero cruza la red. Tu código se queda en esa línea hasta que llega la response, y puede fallar por motivos que una llamada local no tiene.'),
    ),
    F(
      B('One method for each verb', 'Un método para cada verbo'),
      [
        M('Now the client wants to create a booking: Bruno, on court 3. The method has the name of the verb and of what it gives back: `postForLocation`.', 'Ahora el cliente quiere crear una reserva: Bruno, en la cancha 3. El método lleva el nombre del verbo y de lo que devuelve: `postForLocation`.', { mark: ['use:1'], at: 'use' }),
        M('On the way out, the converter works the other way around: it writes your object as JSON, and that is the body of the `POST`.', 'A la ida, el conversor trabaja al revés: escribe tu objeto como JSON, y ese es el cuerpo del `POST`.', { go: ['POST', 'use:2', 'row3', 'purple'], add: [['call', 222, 216, 462, 216, 'POST /bookings'], ['text', 342, 234, '{"id":0,"memberId":2,"court":3}', 11, 'purple'], ['card', 485, 284, 220, 32, B('3: Bruno, court 3', '3: Bruno, cancha 3'), '', 'green']], at: 'row3' }),
        M('The server chose the number 3, and answers 201 with a header, `Location`, which says where the new booking is. That address is all that your line receives.', 'El servidor eligió el número 3, y contesta 201 con una cabecera, `Location`, que dice dónde quedó la reserva nueva. Esa dirección es todo lo que recibe tu línea.', { go: ['/bookings/3', 'row3', 'result', 'green'], add: [['call', 462, 286, 222, 286, '', true], ['text', 342, 277, '201', 12, 'green'], ['text', 342, 304, 'Location: /bookings/3', 11, 'green'], ['card', 35, 264, 184, 62, '/bookings/3', B('what your line receives', 'lo que recibe tu línea'), 'green']], at: 'result' }),
      ],
      B('Each short method gives one thing: `getForObject`, the body; `getForEntity`, the whole response; `put` and `delete`, nothing. For what does not fit in any of them there is `exchange`: you say the verb, and the whole response comes back.', 'Cada método corto da una cosa: `getForObject`, el cuerpo; `getForEntity`, la response entera; `put` y `delete`, nada. Para lo que no entra en ninguno está `exchange`: vos decís el verbo, y vuelve la response entera.'),
    ),
    F(
      B('An error arrives as an exception', 'Un error llega como una excepción'),
      [
        M('The client asks for booking 99, which nobody made. The server receives the request, looks for it, and does not find it.', 'El cliente pide la reserva 99, que nadie hizo. El servidor recibe el request, la busca, y no la encuentra.', { go: ['GET /bookings/99', 'ask:2', 'server', 'purple'], mark: ['ask:3'], at: 'server' }),
        M('It answers 404. For HTTP it is one more response: it went and came back like the others.', 'Contesta 404. Para HTTP es una response más: fue y volvió como las otras.', { go: ['404', 'server', 'template', 'red'], add: [['call', 597, 150, 444, 150, '', true], ['text', 520, 168, '404', 13, 'red']], at: 'template' }),
        M('But your line was waiting for a `Booking`, and there is none. With a 4xx or a 5xx, the `RestTemplate` returns nothing: it throws an exception.', 'Pero tu línea esperaba un `Booking`, y no hay. Con un 4xx o un 5xx, el `RestTemplate` no devuelve nada: lanza una excepción.', { go: ['NotFound', 'template', 'ask', 'red'], add: [['arrow', 278, 136, 257, 136, 'red'], ['cross', 266, 136, 9], ['card', 35, 364, 230, 44, 'NotFound', '404', 'red']], mark: ['ask'], at: 'exact' }),
        M('Its class says what happened, and its parents say it more and more broadly: an error in the request, a server that answered with an error, any failure of the client. You catch the level that you need.', 'Su clase dice qué pasó, y sus madres lo dicen cada vez más en general: un error en el request, un servidor que contestó con un error, cualquier falla del cliente. Atrapás el nivel que necesitás.', { add: [['card', 35, 306, 230, 44, 'HttpClientErrorException', '4xx', 'red'], ['card', 135, 248, 250, 44, 'HttpStatusCodeException', B('the server answered', 'el servidor contestó'), 'red'], ['card', 260, 190, 230, 44, 'RestClientException', B('any failure', 'cualquier falla'), 'red']], mark: ['client-error', 'status-error', 'root'], at: 'root' }),
      ],
      B('An exception of the 4xx or of the 5xx proves that somebody answered. If there is nobody on the other side there is no status: another class comes, `ResourceAccessException`, and only `RestClientException` covers them all.', 'Una excepción de los 4xx o de los 5xx prueba que alguien contestó. Si del otro lado no hay nadie, no hay código de estado: viene otra clase, `ResourceAccessException`, y solo `RestClientException` las abarca a todas.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('You ask for a class; an object arrives.', 'Pedís una clase; llega un objeto.'),
      t('Each method: a verb, and what it gives back.', 'Cada método: un verbo, y lo que devuelve.'),
      t('An error status arrives as an exception.', 'Un código de error llega como una excepción.'),
    ];
    let s = k.heading('RESTTEMPLATE', claims[step]) + k.moment('call');

    if (step === 0) {
      s += k.code('recipe', 35, 92, 330, 'ClientApplication.java', ['@Bean', 'RestTemplate restTemplate(', '    RestTemplateBuilder builder, ...) {', '  return builder.rootUri(url).build();', '}'], {
        info: t('The recipe of the RestTemplate, shortened. Boot gives the builder, already configured; the RestTemplate is declared by you.', 'La receta del RestTemplate, abreviada. Boot da el builder, ya configurado; el RestTemplate lo declarás vos.'),
        lines: { 4: t('url is a property with the address of the server. From here on, an address that starts with / is of that server.', 'url es una propiedad con la dirección del servidor. De acá en adelante, una dirección que empieza con / es de ese servidor.') },
      });
      s += k.code('line', 395, 92, 330, t('your line', 'tu línea'), ['Booking booking =', '    template.getForObject("/bookings/{id}",', '        Booking.class, 1);'], {
        size: 11.5,
        info: t('The request, in one line: the address, the class that you want back, and the value of {id}.', 'El request, en una línea: la dirección, la clase que querés de vuelta, y el valor de {id}.'),
      });
      s += k.container('client', 35, 232, 258, 126, t('the client', 'el cliente'), { info: t('The ApplicationContext of the application that asks. It has no bookings.', 'El ApplicationContext de la aplicación que pide. No tiene reservas.') });
      s += k.bean('template', 49, 250, 230, 'restTemplate', '', { h: 40, info: t('The bean that makes the requests. One is enough for the whole application.', 'El bean que hace los requests. Con uno alcanza para toda la aplicación.') });
      s += k.bean('converter', 49, 304, 230, 'message converter', '', { h: 40, info: t('It turns the JSON that arrives into an object, and the object that leaves into JSON.', 'Convierte en objeto el JSON que llega, y en JSON el objeto que sale.') });
      s += k.container('server', 467, 232, 258, 126, t('the server', 'el servidor'), { info: t('The ApplicationContext of the club: another application, in another place.', 'El ApplicationContext del club: otra aplicación, en otro lugar.') });
      s += k.bean('controller', 481, 250, 230, 'bookingController', '', { h: 40, info: t('It has the bookings, and answers the requests.', 'Tiene las reservas, y contesta los requests.') });
      s += k.bean('converter-server', 481, 304, 230, 'message converter', '', { h: 40, info: t('The same work, on the other side: here it writes the JSON of the response.', 'El mismo trabajo, del otro lado: acá escribe el JSON de la response.') });
      return s;
    }

    if (step === 1) {
      const chosen = k.value('method', 'postForLocation');
      const told = k.state.method !== undefined;
      const court = (n) => t(`court ${n}`, `cancha ${n}`);
      const nothing = t('nothing', 'nada');
      const all = {
        postForLocation: { code: ['URI location = template.postForLocation(', '    "/bookings", new Booking(0, 2, 3));'], ask: 'POST /bookings', body: '{"id":0,"memberId":2,"court":3}', status: '201', back: 'Location: /bookings/3', result: '/bookings/3' },
        getForObject: { code: ['Booking booking = template.getForObject(', '    "/bookings/{id}", Booking.class, 1);'], ask: 'GET /bookings/1', status: '200', back: '{"id":1,"memberId":1,"court":2}', result: 'Booking' },
        getForEntity: { code: ['ResponseEntity<Booking> response = template.getForEntity(', '    "/bookings/{id}", Booking.class, 1);'], ask: 'GET /bookings/1', status: '200', back: '{"id":1,"memberId":1,"court":2}', result: 'ResponseEntity' },
        put: { code: ['template.put(', '    "/bookings/{id}", new Booking(1, 1, 4), 1);'], ask: 'PUT /bookings/1', body: '{"id":1,"memberId":1,"court":4}', status: '204', result: nothing },
        delete: { code: ['template.delete(', '    "/bookings/{id}", 2);'], ask: 'DELETE /bookings/2', status: '204', result: nothing },
        exchange: { code: ['ResponseEntity<Void> response = template.exchange(', '    "/bookings/{id}", HttpMethod.DELETE, null, Void.class, 2);'], ask: 'DELETE /bookings/2', status: '204', result: 'ResponseEntity' },
      };
      const m = all[chosen];
      s += k.code('use', 35, 92, 690, t('your line', 'tu línea'), m.code, { info: t('The call. Choose another method below the drawing.', 'La llamada. Elegí otro método debajo del dibujo.') });
      s += k.bean('template', 35, 190, 184, 'restTemplate', 'RestTemplate', { info: t('The same object for every verb.', 'El mismo objeto para todos los verbos.') });
      s += k.container('server', 467, 184, 258, 144, t('the server', 'el servidor'), { info: t('The application of the club, with its bookings.', 'La aplicación del club, con sus reservas.') });
      const gone = told && (chosen === 'delete' || chosen === 'exchange');
      s += k.box(485, 204, 220, 32, `1: Ana, ${court(told && chosen === 'put' ? 4 : 2)}`, '', told && chosen === 'put' ? C.orange : C.green, 'row1', t('The booking 1.', 'La reserva 1.'));
      s += k.box(485, 244, 220, 32, `2: Carla, ${court(1)}`, '', gone ? C.line : C.green, 'row2', t('The booking 2.', 'La reserva 2.'));
      if (gone) s += k.cross(690, 260, 7);
      const third = told && chosen === 'postForLocation';
      s += k.box(485, 284, 220, 32, third ? `3: Bruno, ${court(3)}` : t('empty', 'vacío'), '', third ? C.green : C.line, 'row3', t('The place of the next booking.', 'El lugar de la próxima reserva.'));
      s += k.box(35, 264, 184, 62, told ? m.result : '?', t('what your line receives', 'lo que recibe tu línea'), told ? C.green : C.line, 'result', t('What the method gives back to your code.', 'Lo que el método le devuelve a tu código.'));
      if (told) {
        s += k.call(222, 216, 462, 216, { label: m.ask });
        if (m.body) s += k.txt(342, 234, m.body, 11, C.purple, 'middle');
        s += k.call(462, 286, 222, 286, { back: true });
        s += k.txt(342, 277, m.status, 12, C.green, 'middle');
        s += k.txt(342, 304, m.back || t('no body', 'sin cuerpo'), 11, C.green, 'middle');
      }
      k.toggle('method', 'The method', 'El método', Object.keys(all).map((name) => [name, name, name]), chosen);
      return s;
    }

    const why = k.value('failure', 'missing');
    const told = k.state.failure !== undefined;
    const missing = why === 'missing', broken = why === 'broken', nobody = why === 'nobody';
    const path = broken ? '/report' : '/bookings/99';
    s += k.code('ask', 35, 92, 218, t('your line', 'tu línea'), broken ? ['template.getForObject(', '    "/report",', '    String.class);'] : ['template.getForObject(', '    "/bookings/{id}",', '    Booking.class, 99);'], {
      info: t('It waits for an object. If an exception comes, this line gives nothing back.', 'Espera un objeto. Si viene una excepción, esta línea no devuelve nada.'),
    });
    s += k.bean('template', 281, 108, 160, 'restTemplate', 'RestTemplate', { info: t('It looks at the status before converting the body.', 'Mira el código de estado antes de convertir el cuerpo.') });
    s += k.box(600, 108, 125, 56, t('the server', 'el servidor'), nobody && told ? t('stopped', 'frenado') : '', nobody && told ? C.line : C.green, 'server', t('The application of the club.', 'La aplicación del club.'));
    s += k.call(444, 124, 597, 124, { label: `GET ${path}` });
    if (told) {
      s += k.line(278, 136, 257, 136, C.red);
      if (nobody) s += k.cross(585, 124, 9);
      else {
        s += k.call(597, 150, 444, 150, { back: true });
        s += k.txt(520, 168, missing ? '404' : '500', 13, C.red, 'middle');
      }
      s += k.cross(266, 136, 9);
    }
    const link = (x, y, x2, y2) => k.route([[x, y], [x, (y + y2) / 2], [x2, (y + y2) / 2], [x2, y2]], C.line);
    s += link(150, 364, 150, 351) + link(150, 306, 210, 293) + link(400, 306, 310, 293) + link(260, 248, 325, 235) + link(560, 248, 425, 235);
    const rung = (id, x, y, w, name, sub, on, info) => k.box(x, y, w, 44, told ? name : '?', told ? sub : '', told && on ? C.red : C.line, id, told ? info : t('A class of exception. Which one?', 'Una clase de excepción. ¿Cuál?'));
    s += rung('root', 260, 190, 230, 'RestClientException', t('any failure', 'cualquier falla'), true, t('The parent of all: whoever catches this one catches any failure of the RestTemplate.', 'La madre de todas: quien atrapa esta atrapa cualquier falla del RestTemplate.'));
    s += rung('status-error', 135, 248, 250, 'HttpStatusCodeException', t('the server answered', 'el servidor contestó'), !nobody, t('It has the status of the response. Between it and RestClientException there is one more class, which the lab prints: RestClientResponseException.', 'Tiene el código de estado de la response. Entre ella y RestClientException hay una clase más, que el laboratorio imprime: RestClientResponseException.'));
    s += rung('no-answer', 445, 248, 230, 'ResourceAccessException', t('nobody answered', 'nadie contestó'), nobody, t('There was no response, so there is no status.', 'No hubo response, así que no hay código de estado.'));
    s += rung('client-error', 35, 306, 230, 'HttpClientErrorException', '4xx', missing, t('The 4xx: the server says that the problem is in the request.', 'Los 4xx: el servidor dice que el problema está en el request.'));
    s += rung('server-error', 285, 306, 230, 'HttpServerErrorException', '5xx', broken, t('The 5xx: the server says that the problem is its own.', 'Los 5xx: el servidor dice que el problema es suyo.'));
    s += rung('exact', 35, 364, 230, 'NotFound', '404', missing, t('Its full name is HttpClientErrorException.NotFound. Other known statuses also have their class.', 'Su nombre completo es HttpClientErrorException.NotFound. Otros códigos conocidos también tienen su clase.'));
    k.toggle('failure', 'What goes wrong', 'Qué sale mal', [['missing', 'it does not exist', 'no existe'], ['broken', 'the server fails', 'falla el servidor'], ['nobody', 'there is no server', 'no hay servidor']], why);
    return s;
  },

  experiment: B('In the second scene, go through the six methods. Which ones give you the status, and which ones give you nothing? In the third one, stop the server: how far up does the path of the exception change?', 'En la segunda escena, recorré los seis métodos. ¿Cuáles te dan el código de estado, y cuáles no te dan nada? En la tercera, frená el servidor: ¿hasta qué altura cambia el camino de la excepción?'),

  lab: [
    {
      title: B('The same response, two ways', 'La misma response, de dos maneras'),
      text: B('This lab has two applications: `ServerApplication`, which has the bookings, and `ClientApplication`, which asks for them. Look in the second one for the recipe of the `RestTemplate`. The experiment starts both and asks for booking 1 twice: as `String.class` and as `Booking.class`.', 'Este laboratorio tiene dos aplicaciones: `ServerApplication`, que tiene las reservas, y `ClientApplication`, que las pide. Buscá en la segunda la receta del `RestTemplate`. El experimento arranca las dos y pide la reserva 1 dos veces: como `String.class` y como `Booking.class`.'),
      open: ['ClientApplication.java', 'Booking.java'],
      predict: B('The address is the same in both. What changes: what the server sends, or what the client does with it?', 'La dirección es la misma en las dos. ¿Qué cambia: lo que manda el servidor, o lo que hace el cliente con eso?'),
      scene: 0,
      run: 'readBooking',
      see: [T('The text that travelled, and the object that the client built with it.', 'El texto que viajó, y el objeto que el cliente armó con él.', 'As text: {"id":1,"memberId":1,"court":2}', 'As an object: Booking[id=1, memberId=1, court=2]')],
      why: B('What the client does. The class that you ask for decides which message converter reads the body: with `String` the text stays as it came, and with `Booking` it becomes an object.', 'Lo que hace el cliente. La clase que pedís decide qué message converter lee el cuerpo: con `String` el texto queda como vino, y con `Booking` se convierte en un objeto.'),
      limit: B('Here both applications share the class `Booking`, to keep the lab short. Only text crosses the network: a client can have its own class, and it does not even have to be Java.', 'Acá las dos aplicaciones comparten la clase `Booking`, para que el laboratorio sea corto. Por la red cruza solo texto: un cliente puede tener su propia clase, y ni siquiera hace falta que sea Java.'),
    },
    {
      title: B('Ask for the whole response', 'Pedí la response entera'),
      text: B('`getForObject` gives you only the body. This experiment makes the same request with `getForEntity`, which returns a `ResponseEntity`: the status, the headers and the body.', '`getForObject` te da solo el cuerpo. Este experimento hace el mismo request con `getForEntity`, que devuelve un `ResponseEntity`: el código de estado, las cabeceras y el cuerpo.'),
      open: ['RestTemplateTest.java', 'BookingController.java'],
      predict: B('In the `ResponseEntity`, will the body be the text of the JSON or a `Booking`?', 'En el `ResponseEntity`, ¿el cuerpo va a ser el texto del JSON o un `Booking`?'),
      scene: 1,
      beside: { scene: 1, state: { method: 'getForObject' } },
      run: 'wholeResponse',
      see: [T('The three parts of the response, with the body already converted.', 'Las tres partes de la response, con el cuerpo ya convertido.', 'Status: 200 OK', 'Content-Type: application/json', 'Body: Booking[id=1, memberId=1, court=2]')],
      why: B('You asked for `Booking.class`, so the body goes through the same converter as before. The difference is what is kept around it.', 'Pediste `Booking.class`, así que el cuerpo pasa por el mismo conversor que antes. La diferencia es lo que se conserva alrededor.'),
      limit: B('If the body is all that you use, `getForObject` is enough. The whole response is for when a header or the exact status matters.', 'Si lo único que usás es el cuerpo, con `getForObject` alcanza. La response entera es para cuando importa una cabecera o el código exacto.'),
    },
    {
      title: B('Create a booking', 'Creá una reserva'),
      text: B('The experiment sends a booking of Bruno with `postForLocation`. It goes with the number 0, because the client does not know which one it will get. Then it reads the address that came back.', 'El experimento manda una reserva de Bruno con `postForLocation`. Va con el número 0, porque el cliente no sabe cuál le va a tocar. Después lee la dirección que volvió.'),
      open: ['BookingController.java', 'RestTemplateTest.java'],
      predict: B('There are already two bookings. What number will this one have, and how does the client find out?', 'Ya hay dos reservas. ¿Qué número va a tener esta, y cómo se entera el cliente?'),
      scene: 1,
      beside: { scene: 1 },
      run: 'createBooking',
      see: [T('Where the new booking is, and what is there.', 'Dónde quedó, y qué hay ahí.', 'Location: /bookings/3', 'Created: Booking[id=3, memberId=2, court=3]')],
      why: B('The server chooses the number and says it in the header `Location`. `postForLocation` returns only that header, as a `URI`. It is `/bookings/3`, with no server in it, so the experiment turns it into text for the next request: the `rootUri` of the builder completes only the addresses that are text.', 'El número lo elige el servidor, y lo dice en la cabecera `Location`. `postForLocation` devuelve solo esa cabecera, como un `URI`. Es `/bookings/3`, sin el servidor, y por eso el experimento la pasa a texto para el request siguiente: el `rootUri` del builder completa solo las direcciones que son texto.'),
      limit: B('It works because this server sends that header. If a server answers with the created object in the body, the method for that is `postForObject`.', 'Funciona porque este servidor manda esa cabecera. Si un servidor contesta con el objeto creado en el cuerpo, el método para eso es `postForObject`.'),
      change: {
        text: B('In `createBooking`, delete `.toString()`, so that `getForObject` receives the `URI` as it came. Run it again.', 'En `createBooking`, borrá `.toString()`, así `getForObject` recibe el `URI` como vino. Volvé a correr.'),
        result: B('It ends with `FAILED`, and the exception says `URI is not absolute`. The booking was created; what fails is the next request, because nobody added the server to that address. Put `.toString()` back before you go on.', 'Termina con `FAILED`, y la excepción dice `URI is not absolute`. La reserva se creó; lo que falla es el request siguiente, porque nadie le agregó el servidor a esa dirección. Volvé a poner `.toString()` antes de seguir.'),
        covered: 'locationAsUri',
      },
    },
    {
      title: B('Change one and delete another', 'Cambiá una y borrá otra'),
      text: B('Now `put` moves the booking of Ana to court 4, and `delete` takes away the booking of Carla. Look at their lines in the experiment: neither of them is assigned to a variable, because both methods are `void`.', 'Ahora `put` pasa la reserva de Ana a la cancha 4, y `delete` saca la de Carla. Mirá sus líneas en el experimento: ninguna se asigna a una variable, porque los dos métodos son `void`.'),
      open: ['RestTemplateTest.java'],
      predict: B('If they give nothing back, how do you know whether they worked?', 'Si no devuelven nada, ¿cómo sabés si anduvieron?'),
      scene: 1,
      beside: { scene: 1 },
      run: 'changeAndDelete',
      see: [T('One booking is left, and it is on its new court.', 'Queda una reserva, y está en su cancha nueva.', 'Bookings left: 1', 'The first one: Booking[id=1, memberId=1, court=4]')],
      why: B('If the server had answered with an error, that line would have thrown an exception and the experiment would have stopped there. It went on, so the server accepted.', 'Si el servidor hubiera contestado con un error, esa línea habría lanzado una excepción y el experimento se habría cortado ahí. Que siguiera ya dice que el servidor aceptó.'),
      limit: B('The server only says that it accepted. To see which bookings are left, you have to ask for them, as the experiment does.', 'Que aceptó es lo que dice el servidor. Para ver qué quedó ahí, hay que leerlo, como hace el experimento.'),
    },
    {
      title: B('When you need the status', 'Cuando necesitás el código de estado'),
      text: B('The experiment deletes booking 2 again, on a server that has just started, but with `exchange`. You tell it the verb, what to send, here nothing, and the class of the body, here none: `Void`.', 'El experimento borra otra vez la reserva 2, en un servidor recién arrancado, pero con `exchange`. Le decís el verbo, qué mandar, acá nada, y la clase del cuerpo, acá ninguna: `Void`.'),
      open: ['RestTemplateTest.java', 'BookingController.java'],
      predict: B('The server deletes and has nothing to tell. With which status will it answer?', 'El servidor borra y no tiene nada que contar. ¿Con qué código va a contestar?'),
      scene: 1,
      beside: { scene: 1 },
      run: 'deleteWithExchange',
      see: [T('All good, and without a body.', 'Todo bien, y sin cuerpo.', 'Status: 204 NO_CONTENT', 'Body: null')],
      why: B('It is the same `DELETE` as in the previous step. With `delete`, that 204 also arrived, but the method did not give it to you.', 'Es el mismo `DELETE` del paso anterior. Con `delete` ese 204 también llegó, pero el método no te lo daba.'),
      limit: B('`exchange` can do what the others do, with more to write. It is worth it when a short method leaves out something that you need, such as a header of yours in the request.', '`exchange` puede hacer lo que hacen los otros, escribiendo más. Vale la pena cuando un método corto deja afuera algo que necesitás, como una cabecera tuya en el request.'),
    },
    {
      title: B('A booking that does not exist', 'Una reserva que no existe'),
      text: B('The experiment asks for booking 99. After the status and the message, it prints the class of what arrived and its parents. In your IDE, put a breakpoint on the first `println` of this method and run it with Debug.', 'El experimento pide la reserva 99. Después del código de estado y del mensaje, imprime la clase de lo que llegó y sus madres. En tu IDE, poné un breakpoint en el primer `println` de este método y correlo con Debug.'),
      open: ['RestTemplateTest.java', 'BookingController.java'],
      predict: B('If you wanted to catch this 404 and any other 4xx, but not a 500, which class would you write in the `catch`?', 'Si quisieras atrapar este 404 y cualquier otro 4xx, pero no un 500, ¿qué clase escribirías en el `catch`?'),
      scene: 2,
      beside: { scene: 2 },
      run: 'notFound',
      see: [
        T('The status, the message, and the family of the exception.', 'El código de estado, el mensaje, y la familia de la excepción.', 'Status: 404 NOT_FOUND', 'Message: 404 : [no body]', 'NotFound', 'HttpClientErrorException', 'HttpStatusCodeException', 'RestClientResponseException', 'RestClientException'),
        I('In the variable `error`, the field `statusCode` holds `NOT_FOUND`: the exception carries the response with it.', 'En la variable `error`, el campo `statusCode` tiene `NOT_FOUND`: la excepción lleva la response encima.'),
      ],
      why: B('`HttpClientErrorException`, the second one. `NotFound` is only for the 404, and from the third one up they also cover the 5xx.', '`HttpClientErrorException`, la segunda. `NotFound` es solo para el 404, y de la tercera para arriba abarcan también los 5xx.'),
      limit: B('The message says `[no body]` because this server sends its 404 without a body, and not every server does. And that a 4xx and a 5xx throw is the default behaviour. A `RestTemplate` can have another error handler, which decides something else.', 'El mensaje dice `[no body]` porque este servidor manda su 404 sin cuerpo, y no todos hacen lo mismo. Y que un 4xx y un 5xx lancen una excepción es el comportamiento por defecto. Un `RestTemplate` puede tener otro error handler, que decida otra cosa.'),
      change: {
        text: B('In `notFound`, write `getForEntity` in the place of `getForObject`, and run it again. The whole response has a place for the status: will it bring the 404?', 'En `notFound`, escribí `getForEntity` en el lugar de `getForObject`, y volvé a correr. La response entera tiene un lugar para el código: ¿va a traer el 404?'),
        result: B('It prints the same, and passes. The exception comes out before there is a `ResponseEntity` to return: the choice of method does not avoid it.', 'Imprime lo mismo, y pasa. La excepción sale antes de que haya un `ResponseEntity` para devolver: elegir otro método no la evita.'),
        covered: 'notFoundWithEntity',
      },
    },
    {
      title: B('It failed, or there is nobody', 'Falló, o no hay nadie'),
      text: B('The server of the lab has an address that always answers 500, `/report`. The experiment asks for it, then stops the server, and asks again on the same port. For each failure, it prints its class and its parents.', 'El servidor del laboratorio tiene una dirección que siempre contesta 500, `/report`. El experimento la pide, después frena el servidor, y la pide otra vez en el mismo puerto. De cada falla imprime la clase y sus madres.'),
      open: ['BookingController.java', 'RestTemplateTest.java'],
      predict: B('Without a server there is no 404 nor 500. Will the second exception be able to tell you a status?', 'Sin servidor no hay 404 ni 500. ¿La segunda excepción te va a poder decir un código de estado?'),
      scene: 2,
      beside: { scene: 2, beat: 3 },
      run: 'otherFailures',
      see: [T('Two families, which only share the last class.', 'Dos familias, que comparten solo la última clase.', 'It failed: [InternalServerError, HttpServerErrorException, HttpStatusCodeException, RestClientResponseException, RestClientException]', 'Nobody there: [ResourceAccessException, RestClientException]', 'Cause: ConnectException')],
      why: B('No: a status is something that somebody answers. The first one descends from `HttpStatusCodeException`, which has it; the second one only wraps the failure of the connection.', 'No: un código de estado es algo que alguien contesta. La primera desciende de `HttpStatusCodeException`, que lo tiene; la segunda solo envuelve la falla de la conexión.'),
      limit: B('Here the port was closed, and the failure was immediate. A server that receives the request and takes too long is another case: how long to wait is set in the builder, with `setConnectTimeout` and `setReadTimeout`.', 'Acá el puerto estaba cerrado, y la falla fue inmediata. Un servidor que recibe el request y tarda demasiado es otro caso: cuánto esperar se fija en el builder, con `setConnectTimeout` y `setReadTimeout`.'),
    },
  ],

  takeaway: B(
    '`RestTemplate` is the client: it makes the request, waits, and turns the body into the class that you asked for. You build it with the `RestTemplateBuilder` of Boot. By default, a 4xx or a 5xx arrives as an exception with its status, and a server that is not there, as another one without it.',
    '`RestTemplate` es el cliente: hace el request, espera, y convierte el cuerpo en la clase que pediste. Lo armás con el `RestTemplateBuilder` de Boot. Por defecto, un 4xx o un 5xx llega como una excepción con su código, y un servidor que no está, como otra que no lo tiene.',
  ),

  source: ['Spring Framework 5.3 · RestTemplate', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/integration.html#rest-resttemplate'],

  changed: {
    since: '7.1',
    text: B('Spring Framework 7.1, which comes with Spring Boot 4.2, deprecates `RestTemplate` and announces its removal in 8.0. Its replacement is `RestClient`, which exists since 6.1. And since Spring Boot 4.0 the web starter does not bring `RestTemplateBuilder`: it comes with `spring-boot-starter-restclient`.', 'Spring Framework 7.1, el de Spring Boot 4.2, depreca `RestTemplate` y anuncia que lo saca en la 8.0. Su reemplazo es `RestClient`, que existe desde la 6.1. Y desde Spring Boot 4.0 el starter web no trae `RestTemplateBuilder`: viene con `spring-boot-starter-restclient`.'),
    source: ['Spring Framework 7.1 · RestTemplate (Javadoc)', 'https://docs.spring.io/spring-framework/docs/7.1.x/javadoc-api/org/springframework/web/client/RestTemplate.html'],
  },

  terms: [
    {
      id: 'rest-template',
      short: B('A client of Spring for HTTP: one method makes the request, waits for the response and converts its body into the class that you ask for.', 'Un cliente HTTP de Spring: un método hace el request, espera la response y convierte su cuerpo en la clase que le pidas.'),
      more: B('Boot does not declare one: it declares a `RestTemplateBuilder`, with which you create yours. Its methods are named after the verb and what they return, and `exchange` is the general one. Since Spring Framework 5.0 it only receives small changes, and the documentation of 5.3 suggests `WebClient`.', 'Boot no declara ninguno: declara un `RestTemplateBuilder`, con el que creás el tuyo. Sus métodos llevan el nombre del verbo y de lo que devuelven, y `exchange` es el general. Desde Spring Framework 5.0 recibe solo cambios chicos, y la documentación de la 5.3 sugiere `WebClient`.'),
      match: { en: ['RestTemplate'], es: ['RestTemplate'] },
      see: ['message-converter', 'response-entity', 'rest-client-exception'],
      scene: 0,
    },
    {
      id: 'rest-client-exception',
      term: B('RestClientException', 'RestClientException'),
      short: B('The parent of the exceptions that a `RestTemplate` throws. It is unchecked: nothing forces you to catch it.', 'La madre de las excepciones que lanza un `RestTemplate`. Como es sin chequear, nadie te obliga a atraparla.'),
      more: B('If the server answered with an error, a subclass comes, with the status: `HttpClientErrorException` for the 4xx, `HttpServerErrorException` for the 5xx. If there was no connection, `ResourceAccessException`.', 'Si el servidor contestó con un error, viene una hija con su código: `HttpClientErrorException` para los 4xx, `HttpServerErrorException` para los 5xx. Si no hubo conexión, `ResourceAccessException`.'),
      match: { en: ['RestClientException'], es: ['RestClientException'] },
      see: ['rest-template'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('A client runs `template.getForObject("/bookings/{id}", Booking.class, 1)`, and the server answers 200. What does that line receive?', 'Un cliente corre `template.getForObject("/bookings/{id}", Booking.class, 1)`, y el servidor contesta 200. ¿Qué recibe esa línea?'),
      [
        B('The text of the JSON, for your code to convert into a `Booking`', 'El texto del JSON, para que tu código lo convierta en un `Booking`'),
        B('The same `Booking` object that the server keeps in its memory', 'El mismo objeto `Booking` que el servidor guarda en su memoria'),
        B('A new `Booking`, which the client built from the JSON body', 'Un `Booking` nuevo, que el cliente armó con el JSON del cuerpo'),
      ],
      2,
      B('Text crosses the network. On arrival, a message converter reads it and builds an object of the class that you asked for.', 'Por la red cruza texto. Al llegar, un message converter lo lee y arma un objeto de la clase que pediste.'),
      [
        B('That is what happens if you ask for `String.class`. Here the second argument asks for another class.', 'Eso pasa si pedís `String.class`. Acá el segundo argumento pide otra clase.'),
        B('That object lives in another process, and does not leave it. If you change yours, the server does not notice.', 'Ese objeto vive en otro proceso, y no sale de ahí. Si cambiás el tuyo, el servidor no se entera.'),
        null,
      ],
      tip(
        2,
        at('Another club has a flag that you like. By phone, they read you its description: two stripes, one green and one white.', 'Otro club tiene una bandera que te gusta. Por teléfono te leen su descripción: dos franjas, una verde y una blanca.', { far: P.B(430, 55, 170, 60, ['their flag', 'su bandera'], 'gold'), said: P.R(245, 72, ['green, white', 'verde, blanca'], 'hot', 130), a1: P.A(425, 85, 382, 85) }),
        at('On your side, a seamstress listens to the description and starts to sew.', 'De tu lado, una modista escucha la descripción y se pone a coser.', { near: P.B(40, 55, 160, 60, ['seamstress', 'modista'], 'hot'), a2: P.A(240, 85, 206, 85), ...P.Q(['When it is finished, how many flags are there?', 'Cuando termine, ¿cuántas banderas hay?'], 'hot', 180) }),
        at('Two, equal and separate. The description is the JSON, and the seamstress is the message converter.', 'Dos, iguales y separadas. La descripción es el JSON, y la modista es el message converter.', { near: P.B(40, 55, 160, 60, ['your Booking', 'tu Booking'], 'ok'), far: P.B(430, 55, 170, 60, ['their Booking', 'su Booking'], 'gold'), said: P.R(245, 72, 'JSON', 'dim', 130), ...P.Q(['only the description travelled', 'solo viajó la descripción'], 'ok', 180) }),
      ),
    ),
    Q(
      B('You read a booking and, besides the object, you need a header of the response. What do you call?', 'Leés una reserva y, además del objeto, necesitás una cabecera de la response. ¿A qué llamás?'),
      [
        B('`getForEntity`, which returns the response with its parts', 'A `getForEntity`, que devuelve la response con sus partes'),
        B('`getForObject`, and then you ask the template for the header', 'A `getForObject`, y después le pedís la cabecera al template'),
        B('`postForLocation`, which is the method that returns headers', 'A `postForLocation`, que es el método que devuelve cabeceras'),
      ],
      0,
      B('`getForEntity` returns a `ResponseEntity`: the status, the headers, and the body already converted. `exchange` would also do, with the verb `GET`.', '`getForEntity` devuelve un `ResponseEntity`: el código de estado, las cabeceras, y el cuerpo ya convertido. También serviría `exchange`, con el verbo `GET`.'),
      [
        null,
        B('The template does not keep the last response: the same object serves many requests. What the method did not return is lost.', 'El template no guarda la última response: el mismo objeto atiende muchos requests. Lo que el método no devolvió, se perdió.'),
        B('That one makes a `POST`, so it would create a booking, and of the headers it only returns `Location`.', 'Ese hace un `POST`, así que crearía una reserva, y de las cabeceras devuelve solo `Location`.'),
      ],
      tip(
        2,
        at('A parcel arrives at the club: a ball in a box, and on the box a label with the date and the sender.', 'Llega un paquete al club: una pelota en una caja, y en la caja una etiqueta con la fecha y el remitente.', { parcel: P.L(220, 45, 200, 105), ball: P.R(285, 105, ['ball', 'pelota'], 'gold', 70), tag: P.R(245, 58, ['date, sender', 'fecha, remitente'], 'hot', 150) }),
        at('Somebody opened it for you: they left the ball on your desk, and threw away the box.', 'Alguien lo abrió por vos: te dejó la pelota en el escritorio, y tiró la caja.', { parcel: P.L(60, 45, 200, 105, 'off'), tag: P.R(85, 58, ['date, sender', 'fecha, remitente'], 'off', 150), ball: P.R(465, 85, ['ball', 'pelota'], 'gold', 70), desk: P.L(400, 45, 200, 105), ...P.Q(['And now you want to know who sent it.', 'Y ahora querés saber quién la mandó.'], 'hot', 190) }),
        at('You had to ask for the parcel whole. The ball is the body, and the label is the status and the headers.', 'Había que pedir el paquete entero. La pelota es el cuerpo, y la etiqueta es el código de estado y las cabeceras.', { desk: null, parcel: P.L(220, 45, 200, 105, 'ok'), ball: P.R(265, 105, ['body', 'cuerpo'], 'gold', 110), tag: P.R(245, 58, ['headers', 'cabeceras'], 'ok', 150), ...P.Q(['ResponseEntity: the whole parcel', 'ResponseEntity: el paquete entero'], 'ok', 190) }),
      ),
    ),
    Q(
      B('A client calls `getForEntity` for booking 99, with a `RestTemplate` as Boot gives it. The server answers 404. What happens in the client?', 'Un cliente llama a `getForEntity` por la reserva 99, con un `RestTemplate` tal como sale de Boot. El servidor contesta 404. ¿Qué pasa en el cliente?'),
      [
        B('It receives a `ResponseEntity` with the 404 and an empty body', 'Recibe un `ResponseEntity` con el 404 y el cuerpo vacío'),
        B('It receives an `HttpClientErrorException` that carries the 404', 'Recibe una `HttpClientErrorException` que lleva el 404 adentro'),
        B('It receives a `ResourceAccessException`, without any status', 'Recibe una `ResourceAccessException`, sin código de estado'),
      ],
      1,
      B('By default every 4xx is thrown, whatever the method. What arrives is `NotFound`, a subclass of `HttpClientErrorException`.', 'Por defecto todo 4xx se lanza, sea cual sea el método. Lo que llega es `NotFound`, una hija de `HttpClientErrorException`.'),
      [
        B('It would be reasonable, and it is what you tried in the lab by changing the method: the line did not get to return anything.', 'Sería razonable, y es lo que probaste en el laboratorio al cambiar el método: la línea no llegó a devolver nada.'),
        null,
        B('That one is for when there is nobody on the other side. Here the server was there, and it said what happened.', 'Esa es para cuando del otro lado no hay nadie. Acá el servidor estaba, y dijo qué pasó.'),
      ],
      tip(
        2,
        at('A messenger of the club goes with your orders and leaves the replies in your tray. There is one rule: a reply that says no is not left in the tray; the bell is rung.', 'Un mensajero del club lleva tus pedidos y te deja las respuestas en la bandeja. Hay una regla: una respuesta que dice que no, no va a la bandeja; se toca el timbre.', { tray: P.B(60, 60, 180, 70, ['tray', 'bandeja'], ''), bell: P.B(400, 60, 180, 70, ['bell', 'timbre'], '') }),
        at('Today the messenger comes back from the shop with a note: we do not have that model.', 'Hoy el mensajero vuelve del negocio con una nota: ese modelo no lo tenemos.', { note: P.R(255, 82, ['there is none', 'no hay'], 'bad', 130), ...P.Q(['Where does the note go? And did anybody answer the messenger?', '¿Adónde va la nota? ¿Y al mensajero lo atendió alguien?'], 'hot', 185) }),
        at('The bell rings, and the note comes with it, because somebody did answer. The tray is what your line returns; the bell is the exception, with its 404.', 'Suena el timbre, y la nota viene con él, porque alguien sí contestó. La bandeja es lo que devuelve tu línea; el timbre es la excepción, con su 404.', { bell: P.B(400, 60, 180, 70, ['exception', 'excepción'], 'bad'), tray: P.B(60, 60, 180, 70, ['nothing returned', 'no vuelve nada'], 'dim'), note: P.R(425, 136, '404', 'bad', 130), ...P.Q(['somebody answered, and said no', 'alguien contestó, y dijo que no'], 'ok', 200) }),
      ),
    ),
  ],
}));

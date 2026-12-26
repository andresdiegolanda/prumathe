/* 42 The other verbs: creating answers 201 and says where the new thing is, changing and deleting
   answer 204 with no body, and what is not there is a 404, once somebody says what the exception means. */
SPRING_LESSON('other-verbs', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Create, change and delete, and say with the response how it went.', 'Crear, cambiar y borrar, y decir con la response cómo salió.'),

  scenes: [
    F(
      B('Create, and say where it is', 'Crear, y decir dónde quedó'),
      [
        M('Bruno wants court 3. The client, which is the program that asks, sends a `POST` to `/bookings`, the address of the list. The body carries the booking as JSON, with no id: it does not have one yet.', 'Bruno quiere la cancha 3. El cliente, que es el programa que pide, manda un `POST` a `/bookings`, la dirección de la lista. El cuerpo lleva la reserva en JSON, sin id: todavía no tiene.', { mark: ['request:1', 'request:4'], at: 'request' }),
        M('`@PostMapping` ties that verb to this method. `@RequestBody` asks for the body, already turned from JSON into a `Booking`.', '`@PostMapping` ata ese verbo a este método. `@RequestBody` pide el cuerpo, ya convertido de JSON en un `Booking`.', { go: ['Booking', 'request:4', 'controller:3', 'purple'], mark: ['controller:1', 'controller:3'], at: 'controller' }),
        M('The club saves the booking and gives it its number, 3. That number is known here, and the client does not have it.', 'El club guarda la reserva y le da su número, el 3. Ese número se sabe acá, y el cliente no lo tiene.', { go: ['3', 'controller:4', 'slot', 'green'], add: [['card', 385, 387, 300, 24, B('booking 3: Bruno, court 3', 'reserva 3: Bruno, cancha 3'), '', 'green']], mark: ['controller:4'], at: 'slot' }),
        M('So the method returns a `ResponseEntity`: a response in which it also chooses the status and the headers. The 201 says that something was created, and the header `Location` says where it is.', 'Por eso el método devuelve un `ResponseEntity`: una response en la que elige también el código de estado y las cabeceras. El 201 dice que se creó algo, y la cabecera `Location` dice dónde está.', { go: ['201', 'controller:5', 'response', 'blue'], add: [['chip', 46, 378, '201 Created', 'mint'], ['chip', 46, 404, 'Location: /bookings/3', 'sky']], mark: ['controller:5'], at: 'response' }),
      ],
      B('You need a `ResponseEntity` when the method has to choose something besides the body, such as a header. If it returns only the object, the status is 200: it went well, without saying that something new exists.', 'Un `ResponseEntity` hace falta cuando el método tiene que elegir algo más que el cuerpo, como una cabecera. Si devuelve solo el objeto, el código es 200: salió bien, sin decir que existe algo nuevo.'),
    ),
    F(
      B('Change and delete, with nothing to return', 'Cambiar y borrar, sin nada que devolver'),
      [
        M('Ana moves to court 4. Her booking already has an address, so the client sends a `PUT` to `/bookings/1`: put this in the place of what is there. The body carries the whole booking, as it has to be.', 'Ana se muda a la cancha 4. Su reserva ya tiene dirección, así que el cliente manda un `PUT` a `/bookings/1`: poné esto en el lugar de lo que hay. El cuerpo lleva la reserva entera, como tiene que quedar.', { mark: ['put:1', 'put:2'], at: 'put' }),
        M('`@PutMapping` receives it. The number comes from the address, the rest from the body, and the booking 1 is replaced.', 'Lo recibe `@PutMapping`. El número sale de la dirección, lo demás del cuerpo, y la reserva 1 queda reemplazada.', { go: [B('court 4', 'cancha 4'), 'put:2', 'b1', 'purple'], add: [['card', 385, 333, 300, 24, B('booking 1: Ana, court 4', 'reserva 1: Ana, cancha 4'), '', 'green']], mark: ['controller:1', 'controller:3'], at: 'b1' }),
        M('There is nothing new to tell the client. The method returns `void`, and `@ResponseStatus` says the status: 204, it went well and there is no body.', 'No hay nada para contarle al cliente que no sepa. El método devuelve `void`, y `@ResponseStatus` dice el código de estado: 204, salió bien y no hay cuerpo.', { go: ['204', 'controller:2', 'response', 'blue'], add: [['chip', 46, 378, '204 No Content', 'mint'], ['chip', 46, 404, B('no body', 'sin cuerpo'), 'sky']], mark: ['controller:2'], at: 'response' }),
        M('Carla cancels: a `DELETE` to `/bookings/2`. `@DeleteMapping` takes it away, and the response is another 204. From now on there is nothing at that address.', 'Carla cancela: un `DELETE` a `/bookings/2`. `@DeleteMapping` la saca, y la response es otro 204. Desde ahora en esa dirección no hay nada.', { go: ['DELETE', 'delete:1', 'b2', 'purple'], add: [['gone', 385, 360, 300, 24]], mark: ['controller:5'], at: 'b2' }),
      ],
      B('A 204 is a success, not a response that came out empty by mistake. And in this API both ask for a booking that exists: with the number 9 there is nothing to change or to delete.', 'Un 204 es un éxito, no una response que salió vacía por error. Y en esta API los dos piden una reserva que exista: con el número 9 no hay nada que cambiar ni que borrar.'),
    ),
    F(
      B('What is not there', 'Lo que no está'),
      [
        M('The client asks for the booking 9. There is none, so the method has nothing to return, and throws a `BookingNotFoundException`.', 'El cliente pide la reserva 9. No hay, así que el método no tiene qué devolver, y lanza una `BookingNotFoundException`.', { go: ['9', 'request:1', 'controller:4', 'purple'], mark: ['controller:4'], at: 'controller' }),
        M('An exception belongs to Java: HTTP knows nothing about it. If nobody says what it means, the client receives a 500, which says that the server failed, and Boot writes the body.', 'Una excepción es cosa de Java: HTTP no la conoce. Si nadie dice qué significa, el cliente recibe un 500, falló el servidor, y el cuerpo lo escribe Boot.', { go: [B('exception', 'excepción'), 'controller:4', 'nobody', 'red'], add: [['chip', 388, 166, '500', 'fail'], ['chip', 436, 166, B('body: from Boot', 'cuerpo: el de Boot'), 'panelAlt']], at: 'nobody' }),
        M('`@ResponseStatus` on the class of the exception says it: this is a 404, not found. The server did not fail; the client asked for something that is not there. Boot still writes the body.', '`@ResponseStatus` sobre la clase de la excepción lo dice: esto es un 404, no encontrado. El servidor no falló; el cliente pidió algo que no está. El cuerpo lo sigue escribiendo Boot.', { go: [B('exception', 'excepción'), 'controller:4', 'annotated', 'red'], add: [['chip', 388, 277, '404', 'fail'], ['chip', 436, 277, B('body: from Boot', 'cuerpo: el de Boot'), 'panelAlt']], mark: ['annotated:1'], at: 'annotated' }),
        M('An `@ExceptionHandler` is a method that receives the exception and returns the response. It chooses the status and also the body, in the words of the club.', 'Un `@ExceptionHandler` es un método que recibe la excepción y devuelve la response. Elige el código de estado y también el cuerpo, con las palabras del club.', { go: [B('exception', 'excepción'), 'controller:4', 'handler', 'red'], add: [['chip', 388, 407, '404', 'fail'], ['chip', 436, 407, B('body: yours', 'cuerpo: el que escribís'), 'amber']], mark: ['handler:1', 'handler:3'], at: 'handler' }),
      ],
      B('An `@ExceptionHandler` written in a controller only handles the exceptions of that controller. To handle those of every controller, it goes in a class with `@RestControllerAdvice`.', 'Un `@ExceptionHandler` escrito en un controller atiende solo las excepciones de ese controller. Para atender las de todos, va en una clase con `@RestControllerAdvice`.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const twice = step === 1 ? k.value('twice', 'no') : 'no';
    const claims = [
      t('POST creates, and the response tells how it went.', 'POST crea, y la response cuenta cómo salió.'),
      twice === 'no'
        ? t('PUT and DELETE: 204, and no body.', 'PUT y DELETE: 204, y sin cuerpo.')
        : t('The same request, sent twice.', 'El mismo request, mandado dos veces.'),
      t('Somebody has to say that it is a 404.', 'Alguien tiene que decir que es un 404.'),
    ];
    let s = k.heading(t('THE OTHER VERBS', 'LOS DEMÁS VERBOS'), claims[step]) + k.moment('call');

    const mine = t('request of the client', 'request del cliente');

    if (step === 2) {
      s += k.code('request', 35, 96, 310, mine, ['GET /bookings/9'], { color: C.purple, info: t('It asks for a booking that does not exist.', 'Pide una reserva que no existe.') });
      s += k.code('controller', 35, 164, 310, 'BookingController', ['@GetMapping("/{id}")', 'Booking one(@PathVariable int id) {', '  return bookings.find(id)', '      .orElseThrow(...);', '}'], {
        info: t('The method that looks for one booking, shortened.', 'El método que busca una reserva, abreviado.'),
        lines: { 4: t('If there is none, it throws a BookingNotFoundException.', 'Si no hay, lanza una BookingNotFoundException.') },
      });
      s += k.zone(372, 92, 353, 352, t('WHO SAYS WHAT IT MEANS IN HTTP?', '¿QUIÉN DICE QUÉ SIGNIFICA EN HTTP?'));
      s += k.line(349, 224, 369, 224, C.red);
      s += k.box(388, 122, 321, 38, t('nobody', 'nadie'), '', C.muted, 'nobody', t('No annotation and no handler: the exception goes all the way out.', 'Sin anotación y sin handler: la excepción sigue de largo hasta afuera.'));
      s += k.code('annotated', 388, 204, 321, 'BookingNotFoundException', ['@ResponseStatus(HttpStatus.NOT_FOUND)', 'class BookingNotFoundException ...'], { info: t('The exception carries its own status. HttpStatus has the name of each number: NOT_FOUND is 404.', 'La excepción lleva su propio código de estado. HttpStatus tiene el nombre de cada número: NOT_FOUND es 404.') });
      s += k.code('handler', 388, 316, 321, 'BookingErrors', ['@ExceptionHandler', 'ResponseEntity<...> notFound(', '    BookingNotFoundException e)'], { info: t('A method that Spring calls when a controller throws that exception.', 'Un método que Spring llama cuando un controller lanza esa excepción.') });
      return s;
    }

    s += k.container('container', 345, 262, 380, 188);
    s += k.bean('bean', 385, 277, 300, 'bookingController', '', { h: 24, info: t('The bean of that class. The request reaches this object, and its method runs.', 'El bean de esa clase. El request llega a este objeto, y corre su método.') });
    s += k.zone(365, 306, 340, 138, t('THE BOOKINGS', 'LAS RESERVAS'));
    s += k.line(620, 248, 620, 274, C.orange);
    s += k.route([[309, 147], [325, 147], [325, 289], [381, 289]], C.purple);
    s += k.call(362, 390, 309, 390, { back: true });
    const row = (id, n, who, court, info, state = '') => {
      const y = 333 + 27 * (n - 1);
      s += k.box(385, y, 300, 24, t(`booking ${n}: ${who}, court ${court}`, `reserva ${n}: ${who}, cancha ${court}`), '', C.green, id, info);
      if (state === 'gone') s += k.ghost(385, y, 300, 24);
    };
    const response = (lines, info) => {
      s += k.code('response', 35, 350, 270, 'response', ['', '', ''], { color: C.blue, info });
      lines.forEach(([text, color], i) => (s += k.chip(46, 378 + 26 * i, text, color)));
    };

    if (step === 0) {
      s += k.code('request', 35, 96, 270, mine, ['POST /bookings', 'Content-Type: application/json', '', '{"memberId":2,"court":3}'], {
        color: C.purple,
        info: t('The request: the verb and the address, a header that says that the body is JSON, and the body.', 'El request: el verbo y la dirección, una cabecera que dice que el cuerpo es JSON, y el cuerpo.'),
        lines: { 4: t('The body. The member 2 is Bruno.', 'El cuerpo. El socio 2 es Bruno.') },
      });
      s += k.code('controller', 365, 92, 340, 'BookingController', ['@PostMapping', 'ResponseEntity<Void> create(', '    @RequestBody Booking booking) {', '  Booking saved = bookings.add(...);', '  return ResponseEntity.created(...)', '      .build();', '}'], {
        info: t('The method that creates, shortened. The lab shows it whole.', 'El método que crea, abreviado. El laboratorio lo muestra entero.'),
        lines: { 5: t('created receives the address of the new booking: it puts the 201 and the header Location.', 'created recibe la dirección de la reserva nueva: pone el 201 y la cabecera Location.') },
      });
      row('b1', 1, 'Ana', 2, t('The booking 1, of the member 1.', 'La reserva 1, del socio 1.'));
      row('b2', 2, 'Carla', 1, t('The booking 2, of the member 3.', 'La reserva 2, del socio 3.'));
      s += k.bean('slot', 385, 387, 300, '', '', { state: 'ghost', h: 24, info: t('The place of the booking that is about to be created.', 'El lugar de la reserva que se está por crear.') });
      response([], t('What the client receives: a status, headers and, sometimes, a body.', 'Lo que recibe el cliente: un código de estado, cabeceras y, a veces, un cuerpo.'));
      return s;
    }

    const sent = { put: ['PUT /bookings/1', '{"memberId":1,"court":4}'], post: ['POST /bookings', '{"memberId":2,"court":3}'], delete: ['DELETE /bookings/2'] };
    if (twice === 'no') {
      s += k.code('put', 35, 96, 270, mine, sent.put, { color: C.purple, info: t('It replaces the booking 1. The body says how the booking has to be from now on.', 'Reemplaza la reserva 1. El cuerpo dice cómo tiene que quedar.') });
      s += k.code('delete', 35, 172, 270, mine, sent.delete, { color: C.purple, info: t('It takes away the booking 2. It has no body.', 'Saca la reserva 2. No lleva cuerpo.') });
    } else {
      const about = t('The same request, letter by letter.', 'El mismo request, letra por letra.');
      s += k.code('first', 35, 96, 270, t('request, the first time', 'request, la primera vez'), sent[twice], { color: C.purple, info: about });
      s += k.code('second', 35, 172, 270, t('request, again', 'request, otra vez'), sent[twice], { color: C.purple, info: about });
    }
    s += k.code('controller', 365, 92, 340, 'BookingController', twice === 'post'
      ? ['@PostMapping', 'ResponseEntity<Void> create(', '    @RequestBody Booking booking) {', '  Booking saved = bookings.add(...);', '  return ResponseEntity.created(...)', '      .build();', '}']
      : ['@PutMapping("/{id}")', '@ResponseStatus(HttpStatus.NO_CONTENT)', 'void change(@PathVariable int id,', '            @RequestBody Booking booking)', '@DeleteMapping("/{id}")', '@ResponseStatus(HttpStatus.NO_CONTENT)', 'void cancel(@PathVariable int id)'], {
      info: twice === 'post' ? t('Each call adds a booking with a new number.', 'Cada llamada agrega una reserva con un número nuevo.') : t('The two methods, without the code inside them.', 'Los dos métodos, sin lo que tienen adentro.'),
    });
    row('b1', 1, 'Ana', twice === 'put' ? 4 : 2, t('The booking of Ana.', 'La reserva de Ana.'));
    row('b2', 2, 'Carla', 1, t('The booking of Carla.', 'La reserva de Carla.'), twice === 'delete' ? 'gone' : '');
    row('b3', 3, 'Bruno', 3, t('The booking of Bruno.', 'La reserva de Bruno.'));
    if (twice === 'post') row('b4', 4, 'Bruno', 3, t('The same booking, created again with another number.', 'La misma reserva, creada otra vez con otro número.'));
    const first = t('first: ', 'primero: '), then = t('then: ', 'después: ');
    const codes = { no: [], put: [[first + '204', C.mint], [then + '204', C.mint]], post: [[first + '201', C.mint], [then + '201', C.mint]], delete: [[first + '204', C.mint], [then + '404', C.fail]] };
    response(codes[twice], t('What the client receives.', 'Lo que recibe el cliente.'));
    k.toggle('twice', 'Send twice', 'Mandar dos veces', [['no', 'the scene', 'la escena'], ['put', 'PUT', 'PUT'], ['post', 'POST', 'POST'], ['delete', 'DELETE', 'DELETE']], twice);
    return s;
  },

  experiment: B('In the second scene, send each request twice. Which one leaves a booking that nobody wanted?', 'En la segunda escena, mandá dos veces cada request. ¿Cuál deja una reserva que nadie quería?'),

  lab: [
    {
      title: B('Create a booking', 'Crear una reserva'),
      text: B('Open `BookingController` and look for `create`. The experiment sends a `POST` with a booking for Bruno, the member 2, reads the header `Location` and asks for that address. In your IDE, put a breakpoint on the first line of `create` and run it with Debug.', 'Abrí `BookingController` y buscá `create`. El experimento manda un `POST` con una reserva para Bruno, el socio 2, lee la cabecera `Location` y pide esa dirección. En tu IDE, poné un breakpoint en la primera línea de `create` y correlo con Debug.'),
      open: ['BookingController.java', 'Booking.java'],
      predict: B('The body that is sent has no id. How does the client find out the number of its booking?', 'El cuerpo que se manda no tiene id. ¿Cómo se entera el cliente del número de su reserva?'),
      scene: 0,
      run: 'createsBooking',
      see: [
        T('The status, the address of the new booking, and what is there.', 'El código de estado, la dirección de la reserva nueva, y lo que hay ahí.', 'POST: 201', 'Location: /bookings/3', 'GET /bookings/3: {"id":3,"memberId":2,"court":3}'),
        I('In `create`, the parameter `booking` is already an object, with `id` in 0 because the JSON did not say one.', 'En `create`, el parámetro `booking` ya es un objeto, con el `id` en 0 porque el JSON no decía ninguno.'),
      ],
      why: B('`ResponseEntity.created(...)` receives an address, and makes a response with the status 201 and that address in the header `Location`. `build()` finishes it without a body.', '`ResponseEntity.created(...)` recibe una dirección, y arma una response con el código de estado 201 y esa dirección en la cabecera `Location`. `build()` la termina sin cuerpo.'),
      limit: B('Nobody checks what arrives: a booking for the member 99 would be saved too. A 201 says that it was created, not that it makes sense.', 'Nadie controla lo que llega: una reserva para el socio 99 también se guardaría. Un 201 dice que se creó, no que tenga sentido.'),
    },
    {
      title: B('Change it', 'Cambiarla'),
      text: B('Look for `change` in the same class. The experiment sends a `PUT` to `/bookings/1` with the whole booking of Ana, now on court 4, and then asks for it.', 'Buscá `change` en la misma clase. El experimento manda un `PUT` a `/bookings/1` con la reserva entera de Ana, ahora en la cancha 4, y después la pide.'),
      open: ['BookingController.java', 'BookingRepository.java'],
      predict: B('Does the response of the `PUT` bring the booking, already changed?', 'La response del `PUT`, ¿trae la reserva ya cambiada?'),
      scene: 1,
      run: 'changesBooking',
      see: [T('It went well, there is no body, and the booking did change.', 'Salió bien, no hay cuerpo, y la reserva sí cambió.', 'PUT: 204', 'Is there a body? false', 'GET /bookings/1: {"id":1,"memberId":1,"court":4}')],
      why: B('The method returns `void`, and `@ResponseStatus(HttpStatus.NO_CONTENT)` puts the 204. `HttpStatus` is the list of the statuses, each one with its name.', 'El método devuelve `void`, y `@ResponseStatus(HttpStatus.NO_CONTENT)` pone el 204. `HttpStatus` es la lista de los códigos de estado, cada uno con su nombre.'),
      limit: B('That a `PUT` answers 204 is a decision of this API. HTTP also allows a 200 with the booking in the body.', 'Que un `PUT` conteste 204 es una decisión de esta API. HTTP permite también un 200 con la reserva en el cuerpo.'),
      change: {
        text: B('In `BookingController`, delete the `@ResponseStatus` of `change` and run it again.', 'En `BookingController`, borrá el `@ResponseStatus` de `change` y volvé a correr.'),
        result: B('It prints `PUT: 200`, still with no body, and ends with `FAILED` because the assertion expects 204. The booking changes all the same: what is lost is saying that there is nothing to read. Put the line back before you go on.', 'Imprime `PUT: 200`, igual sin cuerpo, y termina con `FAILED` porque la aserción espera 204. La reserva cambia lo mismo: lo que se pierde es avisar que no hay nada para leer. Volvé a poner la línea antes de seguir.'),
        covered: 'withoutStatus',
      },
    },
    {
      title: B('Delete it', 'Borrarla'),
      text: B('The experiment deletes the booking 2, asks for it, deletes it again, and at the end asks for the whole list.', 'El experimento borra la reserva 2, la pide, la borra otra vez, y al final pide la lista entera.'),
      open: ['BookingController.java', 'OtherVerbsTest.java'],
      predict: B('What does the second `DELETE` answer, when the booking is no longer there?', '¿Qué contesta el segundo `DELETE`, cuando la reserva ya no está?'),
      scene: 1,
      beside: { scene: 1 },
      run: 'deletesBooking',
      see: [T('A 204 the first time, and from then on a 404.', 'Un 204 la primera vez, y después 404 a todo.', 'DELETE: 204', 'GET /bookings/2: 404', 'DELETE again: 404', 'Left: [{"id":1,"memberId":1,"court":2}]')],
      why: B('`remove` says whether there was something to take away. If there was not, the method throws `BookingNotFoundException`, the same exception as the `GET`.', '`remove` dice si había algo que sacar. Si no había, el método lanza `BookingNotFoundException`, la misma excepción que el `GET`.'),
      limit: B('The 404 to the second `DELETE` is also a decision. Another API could answer 204, because the booking is already gone, and that is what the client wanted.', 'El 404 al segundo `DELETE` también es una decisión: otra API podría contestar 204, porque lo que se pidió, que no esté, ya se cumple.'),
    },
    {
      title: B('The same request, twice', 'El mismo request, dos veces'),
      text: B('Sometimes a response gets lost on the way, and the client sends the request again without knowing whether the first one arrived. The experiment sends the same `PUT` twice, and then the same `POST` twice.', 'A veces una response se pierde en el camino, y el cliente manda el request otra vez sin saber si el primero llegó. El experimento manda dos veces el mismo `PUT`, y después dos veces el mismo `POST`.'),
      open: ['OtherVerbsTest.java', 'BookingRepository.java'],
      predict: B('It starts with 2 bookings. How many are there after the two `PUT`, and how many after the two `POST`?', 'Arranca con 2 reservas. ¿Cuántas hay después de los dos `PUT`, y cuántas después de los dos `POST`?'),
      scene: 1,
      beside: { scene: 1 },
      run: 'sendsTwice',
      see: [T('The `PUT` adds nothing; each `POST` adds one.', 'El `PUT` no agrega nada; cada `POST` agrega una.', 'Bookings at the start: 2', 'After the same PUT twice: 2', 'After the same POST twice: 4')],
      why: B('A `PUT` says how something has to be, and saying it twice changes nothing more. HTTP calls that idempotent, and `DELETE` is too. A `POST` asks to create, and it creates each time.', 'Un `PUT` dice cómo tiene que quedar algo, y decirlo dos veces lo deja igual. HTTP llama a eso idempotente, y `DELETE` también lo es. Un `POST` pide crear, y crea cada vez.'),
      limit: B('Idempotent is about what is left on the server, not about the response: the second `DELETE` of the previous step answered something else. And it depends on the method that you write: Spring does not make a `PUT` idempotent.', 'Idempotente habla de lo que queda en el servidor, no de la response: el segundo `DELETE` del paso anterior contestó otra cosa. Y depende del método que escribís: Spring no vuelve idempotente a un `PUT`.'),
    },
    {
      title: B('An exception that nobody converts', 'Una excepción que nadie convierte'),
      text: B('`DraftController` is a first draft, at `/draft/bookings`. When the booking is not there, its `orElseThrow()` throws a `NoSuchElementException`, a class of Java, and nobody says what to do with it. The experiment asks for the booking 9.', '`DraftController` es un primer borrador, en `/draft/bookings`. Cuando la reserva no está, su `orElseThrow()` lanza una `NoSuchElementException`, una clase de Java, y nadie dice qué hacer con ella. El experimento pide la reserva 9.'),
      open: ['DraftController.java', 'OtherVerbsTest.java'],
      predict: B('What status arrives, and who do you think writes the body?', '¿Qué código de estado llega, y quién te parece que escribe el cuerpo?'),
      scene: 2,
      beside: { scene: 2 },
      run: 'nobodyConverts',
      see: [T('According to this response, the server failed.', 'Según esta response, falló el servidor.', 'Status: 500', 'Body: {"status":500,"error":"Internal Server Error","path":"/draft/bookings/9"}')],
      why: B('The exception went out of the controller and no piece of Spring MVC recognized it. Boot has a response ready for that, at the address `/error`: a JSON with the status, its name and the path.', 'La excepción salió del controller y ninguna pieza de Spring MVC la reconoció. Boot tiene una response lista para eso, en la dirección `/error`: un JSON con el código de estado, su nombre y el camino.'),
      limit: B('The real body also brings the time, which the experiment takes away because it changes. And if a browser asks, Boot answers the same data as an HTML page.', 'El cuerpo de verdad trae además la hora, que el experimento saca porque cambia. Y si pide un navegador, Boot contesta los mismos datos en una página HTML.'),
    },
    {
      title: B('The status, on the exception', 'El código de estado, sobre la excepción'),
      text: B('Now the good controller. Open `BookingNotFoundException`: it is an exception of the club with one annotation. The experiment asks for the booking 9 at `/bookings/9`.', 'Ahora el controller bueno. Abrí `BookingNotFoundException`: es una excepción del club con una anotación. El experimento pide la reserva 9 en `/bookings/9`.'),
      open: ['BookingNotFoundException.java', 'BookingController.java'],
      predict: B('The message of the exception says `There is no booking 9`. Will it arrive at the client?', 'El mensaje de la excepción dice `There is no booking 9`. ¿Le va a llegar al cliente?'),
      scene: 2,
      beside: { scene: 2, beat: 1 },
      run: 'statusOnException',
      see: [T('The right status, and the message is not there.', 'El código de estado correcto, y el mensaje no está.', 'Status: 404', 'Body: {"status":404,"error":"Not Found","path":"/bookings/9"}')],
      why: B('Spring MVC sees `@ResponseStatus` on the class of the exception and uses that status. Boot still writes the body, and by default it leaves the message out.', 'Spring MVC ve `@ResponseStatus` sobre la clase de la excepción y usa ese código de estado. El cuerpo sigue siendo el de Boot, que de fábrica deja el mensaje afuera.'),
      limit: B('It only works for exceptions whose class you can annotate. `NoSuchElementException` comes with Java, and you cannot write anything on it.', 'Sirve solo para excepciones cuya clase podés anotar. En `NoSuchElementException`, que es de Java, no podés escribir nada.'),
      change: {
        text: B('In `BookingNotFoundException`, delete the line with `@ResponseStatus` and run it again.', 'En `BookingNotFoundException`, borrá la línea de `@ResponseStatus` y volvé a correr.'),
        result: B('It prints `Status: 500`, and ends with `FAILED` because the assertion expects 404. The exception is the same; only that line said that it was a 404. Put it back before you go on.', 'Imprime `Status: 500`, y termina con `FAILED` porque la aserción espera 404. La excepción es la misma; lo único que sabía que era un 404 era esa línea. Volvé a ponerla antes de seguir.'),
        covered: 'nobodyConverts',
      },
    },
    {
      title: B('A response in your own words', 'Una response con tus palabras'),
      text: B('Open `BookingErrors`: its method has `@ExceptionHandler`, and its parameter says which exception it handles. The class only enters the context with the profile `own-errors`, and the experiment activates it. The controller and the exception did not change.', 'Abrí `BookingErrors`: su método tiene `@ExceptionHandler`, y su parámetro dice qué excepción atiende. La clase entra al contexto solo con el perfil `own-errors`, y el experimento lo activa. El controller y la excepción no cambiaron.'),
      open: ['BookingErrors.java', 'BookingNotFoundException.java'],
      predict: B('The exception still has its `@ResponseStatus`. Which of the two writes the response?', 'La excepción sigue teniendo su `@ResponseStatus`. ¿Cuál de los dos escribe la response?'),
      scene: 2,
      beside: { scene: 2, beat: 2 },
      run: 'handlerConverts',
      see: [T('The same status, and now the club writes the body.', 'El mismo código de estado, y ahora el cuerpo es el del club.', 'Status: 404', 'Body: {"problem":"There is no booking 9"}')],
      why: B('Spring MVC looks first for an `@ExceptionHandler`, and only if there is none does it look at `@ResponseStatus` on the exception. The method returned a `ResponseEntity`, with its status and its body.', 'Spring MVC busca primero un `@ExceptionHandler`, y solo si no hay mira el `@ResponseStatus` de la excepción. El método devolvió un `ResponseEntity`, con su código de estado y su cuerpo.'),
      limit: B('This method handles `BookingNotFoundException` and its subclasses. The draft of the fifth step throws another exception, and would still answer 500.', 'Este método atiende `BookingNotFoundException` y sus subclases. El borrador del quinto paso, que lanza otra, seguiría contestando 500.'),
    },
  ],

  takeaway: B(
    'Creating answers 201 and says in `Location` where the new thing is; changing and deleting can answer 204, with no body. With `ResponseEntity` or `@ResponseStatus` you choose the status. An exception is a 500 until somebody says something else: an annotation on its class, or an `@ExceptionHandler`.',
    'Crear contesta 201 y dice en `Location` dónde quedó lo nuevo; cambiar y borrar pueden contestar 204, sin cuerpo. Con `ResponseEntity` o `@ResponseStatus` elegís el código de estado. Una excepción es un 500 hasta que alguien diga otra cosa: una anotación en su clase, o un `@ExceptionHandler`.',
  ),

  source: ['Spring Framework 5.3 · Web on Servlet Stack: ResponseEntity', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/web.html#mvc-ann-responseentity'],

  changed: {
    since: '6.0',
    text: B('Since Spring Framework 6.0 there is `ProblemDetail`, an object with the standard format of HTTP to describe an error. An `@ExceptionHandler` can return it instead of a body of its own invention.', 'Desde Spring Framework 6.0 existe `ProblemDetail`, un objeto con el formato estándar de HTTP para describir un error. Un `@ExceptionHandler` lo puede devolver en lugar de un cuerpo inventado.'),
    source: ['Spring Framework · Error Responses', 'https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-ann-rest-exceptions.html'],
  },

  terms: [
    {
      id: 'response-entity',
      short: B('An object of Spring that is a whole response: its status, its headers and its body.', 'Un objeto de Spring que es una response entera: su código de estado, sus cabeceras y su cuerpo.'),
      more: B('A method of a controller returns it when it has to choose more than the body. `ResponseEntity.created(...)` puts a 201 and the header `Location`.', 'Un método de un controller lo devuelve cuando tiene que elegir algo más que el cuerpo. `ResponseEntity.created(...)` pone un 201 y la cabecera `Location`.'),
      match: { en: ['ResponseEntity'], es: ['ResponseEntity'] },
      see: ['response', 'response-status'],
      scene: 0,
    },
    {
      id: 'response-status',
      term: B('@ResponseStatus', '@ResponseStatus'),
      short: B('An annotation that says which status to answer. It goes on a method of a controller, or on the class of an exception.', 'Una anotación que dice qué código de estado contestar. Va en un método de un controller, o en la clase de una excepción.'),
      more: B('On an exception, it chooses the status and nothing else: Boot writes the same kind of body as for every error.', 'En una excepción, elige el código de estado y nada más: con Boot, el cuerpo es el que Boot escribe para todos los errores.'),
      match: { en: ['@ResponseStatus'], es: ['@ResponseStatus'] },
      see: ['response-entity', 'exception-handler'],
      scene: 1,
    },
    {
      id: 'exception-handler',
      term: B('@ExceptionHandler', '@ExceptionHandler'),
      short: B('A method that Spring calls when a controller throws an exception. What it returns is the response.', 'Un método que Spring llama cuando un controller lanza una excepción. Lo que devuelve es la response.'),
      more: B('Written in a controller, it handles the exceptions of that controller. In a class with `@RestControllerAdvice`, those of every controller.', 'Escrito en un controller, atiende las excepciones de ese controller. En una clase con `@RestControllerAdvice`, las de todos.'),
      match: { en: ['@ExceptionHandler'], es: ['@ExceptionHandler'] },
      see: ['response-status', 'response-entity'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('In this API, a client creates a booking with `POST /bookings`. How does it find out the address of the new one?', 'En esta API, un cliente crea una reserva con `POST /bookings`. ¿Cómo se entera de la dirección de la nueva?'),
      [
        B('It reads the header `Location`, which came with the 201', 'Lee la cabecera `Location`, que vino con el 201'),
        B('It is the address of the `POST`, which is now that booking', 'Es la dirección del `POST`, que ahora es esa reserva'),
        B('It asks for the list, and keeps the booking that is last', 'Pide la lista, y se queda con la reserva que está última'),
      ],
      0,
      B('The number was given by the server, so the server has to say it. That is what `ResponseEntity.created(...)` is for: 201, something was created, and `Location`, it is here.', 'El número lo puso el servidor, así que lo tiene que decir el servidor. Para eso está `ResponseEntity.created(...)`: 201, se creó algo, y `Location`, está acá.'),
      [
        null,
        B('`/bookings` is still the list, before and after. Each booking has its own address, with its number.', '`/bookings` sigue siendo la lista, antes y después. Cada reserva tiene su propia dirección, con su número.'),
        B('If somebody else creates one at the same moment, the last one is not yours. And it takes another request to find out.', 'Si otro crea una en el mismo momento, la última no es la tuya. Y hace falta otro request para enterarte.'),
      ],
      tip(
        2,
        at('At the party of the club you leave your coat at the counter. There are three hooks, and two are taken.', 'En la fiesta del club dejás el abrigo en el mostrador. Hay tres ganchos, y dos están ocupados.', { rail: P.L(300, 55, 290, 60), h1: P.R(320, 72, '1', 'dim', 70), h2: P.R(410, 72, '2', 'dim', 70), h3: P.R(500, 72, '3', '', 70), coat: P.R(70, 72, ['your coat', 'tu abrigo'], 'gold', 90) }),
        at('Somebody takes it to the back and hangs it on the free hook. You do not see which one.', 'Alguien se lo lleva al fondo y lo cuelga en el gancho libre. Vos no ves cuál.', { coat: P.R(490, 72, ['your coat', 'tu abrigo'], 'gold', 90), h3: null, ...P.Q(['What do you need before you walk away?', '¿Qué necesitás antes de irte del mostrador?'], 'hot', 175) }),
        at('A ticket with the number, given by whoever chose the hook. The hook is the number of the booking, and the ticket is the header Location.', 'Un papelito con el número, que te da quien eligió el gancho. El gancho es el número de la reserva, y el papelito es la cabecera Location.', { ticket: P.B(50, 58, 180, 54, '3', 'ok', ['the ticket: Location', 'el papelito: Location']), ...P.Q(['who chose the number says it', 'quien eligió el número lo dice'], 'ok', 175) }),
      ),
    ),
    Q(
      B('A controller throws an exception of yours, with no annotation, and there is no `@ExceptionHandler`. What does the client receive from Boot?', 'Un controller lanza una excepción tuya, sin ninguna anotación, y no hay ningún `@ExceptionHandler`. ¿Qué recibe el cliente de parte de Boot?'),
      [
        B('A 404, because its name says that it was not found', 'Un 404, porque su nombre dice que no se encontró'),
        B('A 200 with no body, because nothing was returned', 'Un 200 sin cuerpo, porque no se devolvió nada'),
        B('A 500, because nobody said what it means in HTTP', 'Un 500, porque nadie dijo qué significa en HTTP'),
      ],
      2,
      B('For HTTP it is a failure of the server until you say something else. You can say it with `@ResponseStatus` on the exception, or with an `@ExceptionHandler` that returns the response.', 'Para HTTP es una falla del servidor hasta que digas otra cosa. Lo podés decir con `@ResponseStatus` sobre la excepción, o con un `@ExceptionHandler` que devuelva la response.'),
      [
        B('Spring does not read names. When you deleted the annotation of `BookingNotFoundException`, its name was still the same.', 'Spring no lee los nombres. Cuando borraste la anotación de `BookingNotFoundException`, el nombre seguía siendo el mismo.'),
        B('That is a method that ended well and returned `void`. This one did not end: it was cut short by the exception.', 'Eso es un método que terminó bien y devolvió `void`. Este no terminó: lo cortó la excepción.'),
        null,
      ],
      tip(
        2,
        at('The kitchen of the club sends notes to the waiter. On the wall there is a list with what to tell the table for each note.', 'La cocina del club le manda papelitos al mozo. En la pared hay una lista con qué decirle a la mesa por cada papelito.', { list: P.B(330, 50, 270, 62, ['no soup', 'no hay sopa'], 'hot', ['say: choose another dish', 'decir: elegí otro plato']), note: P.R(60, 68, ['no soup', 'no hay sopa'], 'ok', 130), link: P.A(195, 81, 322, 81) }),
        at('Today another note arrives, and it is not on the list.', 'Hoy llega otro papelito, y no está en la lista.', { note: P.R(60, 68, ['zx-7', 'zx-7'], 'bad', 130), link: null, ...P.Q(['What can the waiter tell the table?', '¿Qué le puede decir el mozo a la mesa?'], 'hot', 175) }),
        at('Only that something went wrong in the kitchen. The note is the exception, and the list is what you write: annotations and handlers.', 'Solo que algo salió mal en la cocina. El papelito es la excepción, y la lista es lo que escribís vos: anotaciones y handlers.', { note: P.R(60, 68, ['exception', 'excepción'], 'bad', 130), list: P.B(330, 50, 270, 62, ['not on the list', 'no está en la lista'], 'dim', '@ResponseStatus, @ExceptionHandler'), say: P.B(60, 118, 130, 34, '500', 'bad'), ...P.Q(['without a meaning, it is a failure', 'sin un significado, es una falla'], 'ok', 190) }),
      ),
    ),
    Q(
      B('The network fails before the response arrives, and the client sends the same request to this API again. When can a booking be repeated?', 'La red falla antes de que llegue la response, y el cliente le manda otra vez el mismo request a esta API. ¿Cuándo puede quedar una reserva repetida?'),
      [
        B('With `PUT /bookings/1`, because it saves one more copy', 'Con `PUT /bookings/1`, porque guarda una copia más'),
        B('With `POST /bookings`, because each one creates another', 'Con `POST /bookings`, porque cada uno crea otra más'),
        B('Never, because Spring discards the one that is repeated', 'Nunca, porque Spring descarta el que está repetido'),
      ],
      1,
      B('If the first `POST` had arrived, the second one creates another booking with another number. In the experiment `sendsTwice`, the two `POST` left two more, and the two `PUT` none.', 'Si el primer `POST` había llegado, el segundo crea otra reserva con otro número. En el experimento `sendsTwice`, los dos `POST` dejaron dos más, y los dos `PUT` ninguna.'),
      [
        B('It writes on the booking that is at that address. The second time it writes the same thing in the same place.', 'Escribe sobre la reserva que está en esa dirección. La segunda vez escribe lo mismo en el mismo lugar.'),
        null,
        B('For Spring they are two requests, and it calls your method twice. In `sendsTwice` the letters were the same, and both counted.', 'Para Spring son dos requests, y llama dos veces a tu método. En `sendsTwice` las letras eran las mismas, y valieron los dos.'),
      ],
      tip(
        2,
        at('Two notes for the caretaker of the club: one says to leave the heating at 20 degrees; the other one, to bring one more chair.', 'Dos notas para el casero del club: una dice que deje la calefacción en 20 grados; la otra, que traiga una silla más.', { n1: P.B(50, 45, 240, 44, ['leave it at 20 degrees', 'dejala en 20 grados'], 'gold'), n2: P.B(350, 45, 240, 44, ['bring one more chair', 'traé una silla más'], 'gold') }),
        at('By mistake, each note reaches him twice, and he does what they say both times.', 'Por error, cada nota le llega dos veces, y él hace lo que dicen las dos veces.', { m1: P.B(50, 95, 240, 44, ['leave it at 20 degrees', 'dejala en 20 grados'], 'gold'), m2: P.B(350, 95, 240, 44, ['bring one more chair', 'traé una silla más'], 'gold'), ...P.Q(['How does the room end up?', '¿Cómo queda el salón?'], 'hot', 180) }),
        at('At 20 degrees, and with two more chairs. The first note says how the room has to be, like a PUT; the second one asks to add, like a POST.', 'En 20 grados, y con dos sillas más. La primera nota dice cómo tiene que quedar, como un PUT; la segunda pide agregar, como un POST.', { r1: P.R(120, 148, ['20 degrees', '20 grados'], 'ok', 100), r2: P.R(420, 148, ['+ 2 chairs', '+ 2 sillas'], 'bad', 100), ...P.Q(['PUT: the same. POST: one more', 'PUT: igual. POST: una de más'], 'ok', 204) }),
      ),
    ),
  ],
}));

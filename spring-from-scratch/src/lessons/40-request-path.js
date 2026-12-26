/* 40 The path of a request: everything enters through one servlet, the DispatcherServlet. It asks which
   method serves the request, has it called, and what the method returns is written by a converter. */
SPRING_LESSON('request-path', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('From the door of the server to your method, and back as text.', 'De la puerta del servidor a tu método, y de vuelta como texto.'),

  scenes: [
    F(
      B('One door, and a list', 'Una puerta, y una lista'),
      [
        M('The club wrote three methods in its controller, the class that answers the requests. Over each one, `@GetMapping` says which address it serves.', 'El club escribió tres métodos en su controller, la clase que contesta los requests. Arriba de cada uno, `@GetMapping` dice qué dirección atiende.', { mark: ['code:3', 'code:5', 'code:7'], at: 'code' }),
        M('At startup, a bean of Spring reads those annotations and writes a list: this address, that method. It is the `HandlerMapping`.', 'Al arrancar, un bean de Spring lee esas anotaciones y escribe una lista: esta dirección, aquel método. Es el `HandlerMapping`.', { go: ['@GetMapping', 'code', 'mapping', 'orange'], add: [['text', 443, 249.5, 'GET /members/1 -> first()', 13, 'ink', 'start'], ['text', 443, 266.5, 'GET /greeting -> greeting()', 13, 'ink', 'start'], ['text', 443, 283.5, 'GET /members -> all()', 13, 'ink', 'start']], at: 'mapping' }),
        M('Tomcat does not see that list. Boot gives it only one servlet, the `DispatcherServlet`, and tells it to hand over the requests for any address.', 'Tomcat no ve esa lista. Boot le da un solo servlet, el `DispatcherServlet`, y le dice que le pase los requests de cualquier dirección.', { go: ['/', 'servlet', 'server', 'blue'], add: [['call', 399, 149, 427, 149], ['pill', 436, 177, 130, B('any address', 'cualquier dirección'), 'sky']], mark: ['servlet'], at: 'servlet' }),
      ],
      B('One door for everything does not mean that everything has an answer. The list has only the addresses that the controllers declare.', 'Que haya una puerta para todo no quiere decir que todo tenga respuesta. En la lista están solo las direcciones que declaran los controllers.'),
    ),
    F(
      B('There and back', 'Ida y vuelta'),
      [
        M('A request arrives. It says which address it wants and, in `Accept`, in which format. Tomcat receives it and hands it to the `DispatcherServlet`.', 'Llega un request. Dice qué dirección quiere y, en `Accept`, en qué formato. Tomcat lo recibe y se lo pasa al `DispatcherServlet`.', { go: ['GET /members/1', 'caller', 'servlet', 'purple'], mark: ['server', 'servlet'], at: 'servlet' }),
        M('The servlet knows nothing about members. It asks the `HandlerMapping` who serves this, and it answers: the method `first()` of `MemberController`.', 'El servlet no sabe nada de socios. Le pregunta al `HandlerMapping` quién atiende esto, y él contesta: el método `first()` de `MemberController`.', { go: ['first()', 'mapping', 'servlet', 'blue'], mark: ['mapping'], at: 'mapping' }),
        M('Then it passes the job to the `HandlerAdapter`, which knows how to call a method like this one. The method runs and returns a `Member`, a Java object.', 'Entonces le pasa el trabajo al `HandlerAdapter`, que sabe cómo llamar a un método como este. El método corre y devuelve un `Member`, un objeto Java.', { go: ['Member(1, Ana)', 'controller', 'converter', 'green'], mark: ['adapter', 'controller'], at: 'controller' }),
        M('An object cannot travel over the network. The `HandlerAdapter` looks for an `HttpMessageConverter` that can write a `Member` in the format of the `Accept`, and that one writes it as JSON.', 'Un objeto no puede viajar por la red. El `HandlerAdapter` busca un `HttpMessageConverter` que sepa escribir un `Member` en el formato del `Accept`, y ese lo escribe como JSON.', { go: ['JSON', 'converter', 'servlet', 'blue'], mark: ['req:3', 'converter'], at: 'converter' }),
        M('And the response goes back through the same door. It brings a number, 200, which means that all went well; in `Content-Type`, the format it was written in; and the body.', 'Y la response vuelve por la misma puerta. Trae un número, 200, que quiere decir que salió bien; en `Content-Type`, el formato en que quedó escrita; y el cuerpo.', { go: ['200', 'servlet', 'res', 'green'], add: [['text', 46, 301.5, '200', 12, 'ink', 'start'], ['text', 46, 318.5, 'Content-Type:', 12, 'ink', 'start'], ['text', 58, 335.5, 'application/json', 12, 'ink', 'start'], ['text', 46, 352.5, '{"id":1,"name":"Ana"}', 12, 'ink', 'start']], mark: ['res'], at: 'res' }),
      ],
      B('This is the path when what the method returns is the body, as in a class with `@RestController`. A method can also return the name of a page: then the last step is another one, and it is a `ViewResolver` that looks for the page.', 'Este es el camino cuando lo que devuelve el método es el cuerpo, como en una clase con `@RestController`. Un método también puede devolver el nombre de una página: ahí el último paso es otro, y es un `ViewResolver` el que busca la página.'),
    ),
    F(
      B('Two requests that do not get there', 'Dos requests que no llegan'),
      [
        M('Now two requests that will not end well. One asks for `/nothing`; the other one, for Ana, but in XML. Both enter through the same door.', 'Ahora dos requests que no van a terminar bien. Uno pide `/nothing`; el otro, a Ana, pero en XML. Los dos entran por la misma puerta.', { go: ['GET /nothing', 'one', 'servlet', 'purple'], mark: ['one', 'two'], at: 'one' }),
        M('The first one: `/nothing` is not on the list of the `HandlerMapping`. There is no method of the club to call.', 'El primero: `/nothing` no está en la lista del `HandlerMapping`. No hay ningún método del club para llamar.', { go: ['/nothing', 'servlet', 'mapping', 'red'], add: [['cross', 491, 158, 9]], mark: ['mapping'], at: 'mapping' }),
        M('The response is a 404: nobody serves that address. The controller did not even find out.', 'La response es un 404: esa dirección no la atiende nadie. El controller ni se enteró.', { go: ['404', 'servlet', [118, 200], 'red'], add: [['pill', 35, 186, 166, '404 Not Found', 'fail']], mark: ['one'], at: 'one' }),
        M('The second one gets further. Its address is on the list, so the method runs and returns its `Member`, as always.', 'El segundo llega más lejos. Su dirección está en la lista, así que el método corre y devuelve su `Member`, como siempre.', { go: ['Member(1, Ana)', 'controller', 'converter', 'green'], mark: ['two', 'controller'], at: 'controller' }),
        M('But no converter of this application can write a `Member` as XML. The response is a 406: what you ask for exists, but not in that format.', 'Pero ningún conversor de esta aplicación sabe escribir un `Member` como XML. La response es un 406: lo que pedís existe, pero no en ese formato.', { go: ['406', 'converter', [118, 336], 'red'], add: [['cross', 491, 318, 9], ['pill', 35, 322, 166, '406 Not Acceptable', 'fail']], mark: ['converter'], at: 'converter' }),
      ],
      B('The number says where to look: with a 404, at the address; with a 405, at the verb; with a 406, at the format. It does not say whether your method ran: if `@GetMapping` also declares its format, the 406 comes out of the list.', 'El número dice dónde mirar: con un 404, la dirección; con un 405, el verbo; con un 406, el formato. No dice si tu método corrió: si `@GetMapping` declara además su formato, el 406 sale de la lista.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('Who serves each address is known at startup.', 'Quién atiende cada dirección se sabe al arrancar.'),
      t('Find the method, call it, write what it returns.', 'Buscar el método, llamarlo, escribir lo que devuelve.'),
      t('The same path, with two requests that go wrong.', 'El mismo camino, con dos requests que salen mal.'),
    ];
    let s = k.heading(t('THE PATH OF A REQUEST', 'EL CAMINO DE UN REQUEST'), claims[step]) + k.moment(step === 0 ? 'start' : 'call');
    const tomcat = t('The embedded server. It listens on the port and hands each request to the DispatcherServlet.', 'El servidor embebido. Escucha en el puerto y le pasa cada request al DispatcherServlet.');
    const front = t('The only servlet of the club. It receives every request and directs the work: it does none of it itself.', 'El único servlet del club. Recibe todos los requests y reparte el trabajo: él no hace ninguno.');

    if (step === 0) {
      s += k.code('code', 35, 96, 260, 'MemberController.java', ['@RestController', 'class MemberController {', '  @GetMapping("/members/1")', '  Member first() { ... }', '  @GetMapping("/greeting")', '  String greeting() { ... }', '  @GetMapping("/members")', '  List<Member> all() { ... }', '}'], {
        info: t('The controller of the club, shortened. In the lab, the last method also declares its format.', 'El controller del club, abreviado. En el laboratorio, el último método declara además su formato.'),
      });
      s += k.box(330, 122, 66, 172, 'Tomcat', '', C.blue, 'server', tomcat);
      s += k.container('container', 412, 108, 313, 200);
      s += k.bean('servlet', 430, 126, 277, 'DispatcherServlet', '', { h: 46, info: front });
      s += k.code('mapping', 430, 210, 277, 'HandlerMapping', ['', '', ''], {
        color: C.green,
        info: t('A bean of Spring. It has the list of addresses, with the method that serves each one, and writes it at startup.', 'Un bean de Spring. Tiene la lista de direcciones, con el método que atiende cada una, y la escribe al arrancar.'),
      });
      s += k.line(640, 172, 640, 207, C.blue);
      return s;
    }

    const what = step === 1 ? k.value('what', 'member') : 'member';
    const text = what === 'text';
    const method = text ? 'greeting()' : 'first()';

    if (step === 1) {
      s += k.code('req', 35, 96, 166, 'request', [text ? 'GET /greeting' : 'GET /members/1', 'Accept:', text ? '  */*' : '  application/json'], {
        color: C.purple,
        info: t('What is asked for: an address and, in Accept, the format. */* means any format.', 'Lo que se pide: una dirección y, en Accept, el formato. */* quiere decir cualquier formato.'),
      });
      s += k.caller('caller', 35, 194, 166, t('who asks', 'quien pide'), '', { info: t('A browser, another program or a test: whoever speaks HTTP.', 'Un navegador, otro programa o un test: cualquiera que hable HTTP.') });
      const full = k.state.what !== undefined;
      s += k.code('res', 35, 262, 166, 'response', full ? (text ? ['200', 'Content-Type:', '  text/plain', 'Hello, Ana'] : ['200', 'Content-Type:', '  application/json', '{"id":1,"name":"Ana"}']) : ['', '', '', ''], {
        size: 11.5,
        color: C.purple,
        info: t('What comes back: a number, the format in Content-Type, and the body.', 'Lo que vuelve: un número, el formato en Content-Type, y el cuerpo.'),
      });
      s += k.call(203, 219, 227, 219);
      s += k.call(230, 318, 205, 318, { back: true });
    } else {
      s += k.code('one', 35, 96, 166, t('request 1', 'request 1'), ['GET /nothing', 'Accept:', '  application/json'], { color: C.purple, info: t('It asks for an address that no controller declares.', 'Pide una dirección que no declara ningún controller.') });
      s += k.code('two', 35, 232, 166, t('request 2', 'request 2'), ['GET /members/1', 'Accept:', '  application/xml'], { color: C.purple, info: t('It asks for an address that exists, in a format that nobody writes.', 'Pide una dirección que existe, en un formato que nadie escribe.') });
      s += k.call(203, 138, 227, 138);
      s += k.call(203, 274, 227, 274);
    }

    s += k.box(230, 124, 66, 216, 'Tomcat', '', C.blue, 'server', tomcat);
    s += k.container('container', 312, 108, 413, 248);
    s += k.bean('servlet', 322, 124, 152, 'DispatcherServlet', '', { h: 216, info: front });
    s += k.bean('mapping', 512, 124, 203, 'HandlerMapping', t('who serves it?', '¿quién lo atiende?'), { h: 46, info: t('It has the list of addresses and methods. It answers which method serves this request.', 'Tiene la lista de direcciones y métodos. Contesta qué método atiende este request.') });
    s += k.zone(506, 178, 215, 170, '', C.green);
    s += k.bean('adapter', 512, 184, 203, 'HandlerAdapter', '', { h: 25, info: t('A bean of Spring. It calls the method that the list said, and has its result written.', 'Un bean de Spring. Llama al método que dijo la lista, y hace escribir su resultado.') });
    s += k.bean('controller', 512, 228, 203, 'MemberController', method, { h: 44, info: t('The code of the club. It returns an object, and does not know in which format it will travel.', 'El código del club. Devuelve un objeto, y no sabe en qué formato va a viajar.') });
    s += k.bean('converter', 512, 296, 203, 'HttpMessageConverter', step === 2 ? t('writes the object', 'escribe el objeto') : text ? t('writes text', 'escribe texto') : t('writes JSON', 'escribe JSON'), { h: 44, info: t('There are several. The first one that can write this object, in a format that serves whoever asks, writes the body.', 'Hay varios. El primero que sabe escribir este objeto, en un formato que le sirve a quien pide, escribe el cuerpo.') });

    s += k.call(298, 219, 319, 219);
    if (step === 1) s += k.call(320, 318, 299, 318, { back: true });
    s += k.call(476, 140, 509, 140);
    s += k.call(510, 158, 477, 158, { back: true });
    s += k.call(476, 197, 509, 197);
    s += k.call(560, 209, 560, 225);
    s += k.call(560, 272, 560, 293, { label: text ? 'String' : 'Member', color: C.green });
    s += k.call(510, 318, 477, 318, { back: true });
    // The order of the path.
    [[272, 113, 1], [444, 113, 2], [684, 113, 3], [684, 217, 4], [684, 285, 5]].forEach(([x, y, n]) => { s += k.chip(x, y, n, C.lilac); });

    if (step === 1) {
      k.toggle('what', 'The method returns', 'El método devuelve', [['member', 'a Member', 'un Member'], ['text', 'a String', 'un String']], what);
      if (text) {
        k.story([
          M('Now the request is for `/greeting`, and its `Accept` says that any format will do.', 'Ahora el request es para `/greeting`, y su `Accept` dice que cualquier formato sirve.', { go: ['GET /greeting', 'caller', 'servlet', 'purple'], mark: ['req:3'], at: 'req' }),
          M('The list answers with another method, `greeting()`, which returns a `String`.', 'La lista contesta con otro método, `greeting()`, que devuelve un `String`.', { go: ['Hello, Ana', 'controller', 'converter', 'green'], mark: ['controller'], at: 'controller' }),
          M('So another converter writes it, the one for text, and `Content-Type` says `text/plain`. The path is the same.', 'Entonces lo escribe otro conversor, el de texto, y `Content-Type` dice `text/plain`. El camino es el mismo.', { go: ['text/plain', 'converter', 'res', 'blue'], mark: ['converter', 'res:3'], at: 'res' }),
        ]);
      }
    }
    return s;
  },

  experiment: B('In the second scene, make the method return a String. Which pieces of the path stay the same, and what changes in the response?', 'En la segunda escena, hacé que el método devuelva un String. ¿Qué piezas del camino quedan igual, y qué cambia en la response?'),

  lab: [
    {
      title: B('The list, before any request', 'La lista, antes de cualquier request'),
      text: B('Open `MemberController`: it has three methods, each one with its address. The experiment starts the application, asks for nothing over HTTP, and prints which addresses the `DispatcherServlet` takes and the lines of the club in the list of the `HandlerMapping`.', 'Abrí `MemberController`: tiene tres métodos, cada uno con su dirección. El experimento arranca la aplicación, no pide nada por HTTP, e imprime qué direcciones recibe el `DispatcherServlet` y los renglones del club en la lista del `HandlerMapping`.'),
      open: ['MemberController.java', 'RequestPathTest.java'],
      predict: B('Three addresses in the controller. How many does the `DispatcherServlet` have to know?', 'Tres direcciones en el controller. ¿Cuántas tiene que conocer el `DispatcherServlet`?'),
      scene: 0,
      run: 'listAtStartup',
      see: [T('The servlet takes `/`, which is everything. The three addresses are on the list, each one with its method.', 'El servlet recibe `/`, que es todo. Las tres direcciones están en la lista, cada una con su método.', 'DispatcherServlet takes: [/]', 'GET /greeting -> greeting()', 'GET /members -> all()', 'GET /members/1 -> first()')],
      why: B('For Tomcat there is one servlet, and one rule. Which method serves each address is up to Spring, and it was already written when the startup ended.', 'Para Tomcat hay un servlet, y una regla. Qué método atiende cada dirección es asunto de Spring, y ya estaba escrito cuando terminó el arranque.'),
      limit: B('The experiment shows only the lines of the club: Boot adds others of its own, for the errors. And `/` is the default value of the property `spring.mvc.servlet.path`: it can be changed.', 'El experimento muestra solo los renglones del club: Boot agrega otros suyos, para los errores. Y `/` es el valor por defecto de la propiedad `spring.mvc.servlet.path`: se puede cambiar.'),
    },
    {
      title: B('Stop in the controller', 'Frená en el controller'),
      text: B('In your IDE, put a breakpoint on the `return` of `first()`, in `MemberController`, and run this experiment with Debug. When it stops, look at the call stack: the list of the methods that are waiting for this one to finish. `CallLog` keeps those same names, so that the experiment can check them.', 'En tu IDE, poné un breakpoint en el `return` de `first()`, en `MemberController`, y corré este experimento con Debug. Cuando frene, mirá la pila de llamadas: la lista de los métodos que están esperando que termine este. `CallLog` guarda esos mismos nombres, para que el experimento los pueda comprobar.'),
      open: ['MemberController.java', 'CallLog.java'],
      predict: B('The `HandlerMapping` took part before the controller. Will it be on the stack?', 'El `HandlerMapping` participó antes que el controller. ¿Va a estar en la pila?'),
      scene: 1,
      beside: { scene: 1 },
      run: 'whoIsWaiting',
      see: [
        T('Four of the classes on the stack, from the outside in. `CoyoteAdapter` belongs to Tomcat. The other two pieces are not there.', 'Cuatro de las clases que están en la pila, de afuera hacia adentro. `CoyoteAdapter` es de Tomcat. Las otras dos piezas no están.', 'CoyoteAdapter', 'DispatcherServlet', 'RequestMappingHandlerAdapter', 'MemberController', 'Is a HandlerMapping there? false', 'Is a message converter there? false'),
        I('`first` is at the top. Going down you find `RequestMappingHandlerAdapter`, `DispatcherServlet` and, further down, the classes of Tomcat, in `org.apache.catalina`.', 'Arriba está `first`. Bajando aparecen `RequestMappingHandlerAdapter`, `DispatcherServlet` y, más abajo, las clases de Tomcat, en `org.apache.catalina`.'),
      ],
      why: B('The stack shows who is waiting, not who took part. The `HandlerMapping` already answered, and its call ended. The converter has not started: there is no object to write yet.', 'La pila muestra quién está esperando, no quién participó. El `HandlerMapping` ya contestó, y su llamada terminó. El conversor no empezó: todavía no hay objeto para escribir.'),
      limit: B('The real stack is much longer. Between Tomcat and the servlet you will also see filters, in `ApplicationFilterChain`: they run before the `DispatcherServlet`, and the drawing leaves them out.', 'La pila de verdad es mucho más larga. Entre Tomcat y el servlet vas a ver también filtros, en `ApplicationFilterChain`: corren antes que el `DispatcherServlet`, y el dibujo los deja afuera.'),
    },
    {
      title: B('Who writes the body', 'Quién escribe el cuerpo'),
      text: B('One method of the controller returns a `Member` and another one a `String`. The experiment asks for both with `Accept: */*`, which means any format, and looks for the first converter of the application that can write each type.', 'Un método del controller devuelve un `Member` y otro un `String`. El experimento pide los dos con `Accept: */*`, que quiere decir cualquier formato, y busca el primer conversor de la aplicación que sabe escribir cada tipo.'),
      open: ['MemberController.java', 'RequestPathTest.java'],
      predict: B('Nobody asks for a format. Will the two responses have the same `Content-Type`?', 'Nadie pide un formato. ¿Las dos responses van a tener el mismo `Content-Type`?'),
      scene: 1,
      beside: { scene: 1 },
      run: 'twoConverters',
      see: [T('No: the object went as JSON and the text as text, each one with its converter.', 'No: el objeto fue como JSON y el texto como texto, cada uno con su conversor.', 'Member: application/json | {"id":1,"name":"Ana"}', 'Written by: MappingJackson2HttpMessageConverter', 'String: text/plain;charset=UTF-8 | Hello, Ana', 'Written by: StringHttpMessageConverter')],
      why: B('The converter depends on two things: the type of what the method returned and the format that the request accepts. If any format will do, the type decides.', 'El conversor depende de dos cosas: el tipo de lo que devolvió el método y el formato que acepta el request. Si cualquier formato sirve, decide el tipo.'),
      limit: B('These are the converters that came with the web starter. With another library in the `pom.xml`, for example one that writes XML, the list would be different.', 'Estos son los conversores que vinieron con el starter web. Con otra biblioteca en el `pom.xml`, por ejemplo una que escriba XML, la lista sería otra.'),
    },
    {
      title: B('A format that is not there', 'Un formato que no hay'),
      text: B('The experiment asks for `/members/1`, which is on the list, with `Accept: application/xml`. In this application nobody can write a `Member` as XML. `CallLog` tells whether the method ran.', 'El experimento pide `/members/1`, que está en la lista, con `Accept: application/xml`. En esta aplicación nadie sabe escribir un `Member` como XML. `CallLog` cuenta si el método corrió.'),
      open: ['MemberController.java', 'CallLog.java'],
      predict: B('The response will be an error. Does the method of the controller run, or is the request stopped before?', 'La response va a ser un error. ¿El método del controller corre, o al request lo frenan antes?'),
      scene: 2,
      beside: { scene: 1 },
      run: 'formatThatIsNotThere',
      see: [T('Spring warns that it found no acceptable way of writing it. The response is a 406 with an empty body, and the method did run.', 'Spring avisa que no encontró una forma aceptable de escribirlo. La response es un 406 con el cuerpo vacío, y el método sí corrió.', 'WARN  DefaultHandlerExceptionResolver: Resolved [org.springframework.web.HttpMediaTypeNotAcceptableException: Could not find acceptable representation]', 'Status: 406', 'Did the controller run? true', 'Characters in the body: 0')],
      why: B('The list only had the address, and the address was right. The format mattered when there was already a `Member` to write, and by then the method had run.', 'La lista solo tenía la dirección, y la dirección estaba bien. El formato importó cuando ya había un `Member` para escribir, y para entonces el método había corrido.'),
      limit: B('Here the method only reads. If it had saved something, that would be done, even though whoever asked got an error.', 'Acá el método solo lee. Si hubiera guardado algo, eso quedaría hecho, aunque quien pidió haya recibido un error.'),
      change: {
        text: B('In `MemberController`, write over `first()` the format that it produces, as in `all()`: `@GetMapping(path = "/members/1", produces = "application/json")`. Run it again.', 'En `MemberController`, escribí arriba de `first()` el formato que produce, como en `all()`: `@GetMapping(path = "/members/1", produces = "application/json")`. Volvé a correr.'),
        result: B('It is still a 406, but now the controller did not run, and the experiment ends with `FAILED` because it expects that it did. With `produces`, the list has the address and the format, and the request stops there.', 'Sigue siendo un 406, pero ahora el controller no corrió, y el experimento termina con `FAILED` porque espera que sí. Con `produces`, la lista tiene la dirección y el formato, y el request se frena ahí.'),
        covered: 'refusedByTheList',
      },
    },
    {
      title: B('An address that nobody serves', 'Una dirección que nadie atiende'),
      text: B('The experiment asks for `/nothing`, which is not in any controller. Then it asks each `HandlerMapping` of the servlet who takes that address, because there is more than one.', 'El experimento pide `/nothing`, que no está en ningún controller. Después le pregunta a cada `HandlerMapping` del servlet quién se queda con esa dirección, porque hay más de uno.'),
      open: ['RequestPathTest.java', 'MemberController.java'],
      predict: B('Who answers that it does not exist: Tomcat, before entering, or Spring?', '¿Quién contesta que no existe: Tomcat, antes de entrar, o Spring?'),
      scene: 2,
      beside: { scene: 1 },
      run: 'addressNobodyServes',
      see: [T('A 404, without the controller. And somebody did take the request: a class of Spring.', 'Un 404, sin el controller. Y alguien sí se quedó con el request: una clase de Spring.', 'Status: 404', 'Did the controller run? false', 'Who took it? ResourceHttpRequestHandler')],
      why: B('Spring. Tomcat handed it over, because the `DispatcherServlet` takes every address. The list of the controllers did not have it, and Boot sends what is left over to the one that serves files, `ResourceHttpRequestHandler`. There is no file with that name either: 404.', 'Spring. Tomcat lo pasó, porque el `DispatcherServlet` recibe todas las direcciones. La lista de los controllers no lo tenía, y Boot le manda lo que sobra al que sirve archivos, `ResourceHttpRequestHandler`. Tampoco hay un archivo con ese nombre: 404.'),
      limit: B('A method of yours can also answer 404, for example when the member that is asked for does not exist. And if the address is on the list, but with another verb, the response is a 405: that is what a POST to `/members/1` gets here.', 'Un método tuyo también puede contestar 404, por ejemplo cuando no existe el socio que piden. Y si la dirección está en la lista, pero con otro verbo, la response es un 405: es lo que recibe acá un POST a `/members/1`.'),
    },
  ],

  takeaway: B(
    'Every request enters through the `DispatcherServlet`. It asks the `HandlerMapping` which method serves it, the `HandlerAdapter` calls that method, and an `HttpMessageConverter` writes what it returns in a format that the request accepts. An address that is not on the list gets a 404; a verb that it does not take, a 405; a format that nobody writes, a 406.',
    'Todo request entra por el `DispatcherServlet`. Le pregunta al `HandlerMapping` qué método lo atiende, el `HandlerAdapter` llama a ese método, y un `HttpMessageConverter` escribe lo que devuelve en un formato que el request acepta. Una dirección que no está en la lista recibe un 404; un verbo que no atiende, un 405; un formato que nadie escribe, un 406.',
  ),

  source: ['Spring Framework 5.3 · DispatcherServlet', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/web.html#mvc-servlet'],

  changed: {
    since: '7.0',
    text: B('Since Spring Framework 7.0, JSON is written by default with Jackson 3, and its converter is `JacksonJsonHttpMessageConverter`. `MappingJackson2HttpMessageConverter`, which this lab uses, is deprecated. The path is the same.', 'Desde Spring Framework 7.0, el JSON se escribe por defecto con Jackson 3, y su conversor es `JacksonJsonHttpMessageConverter`. `MappingJackson2HttpMessageConverter`, el de este laboratorio, está deprecado. El camino es el mismo.'),
    source: ['Spring Framework 7.0 · MappingJackson2HttpMessageConverter', 'https://docs.spring.io/spring-framework/docs/7.0.x/javadoc-api/org/springframework/http/converter/json/MappingJackson2HttpMessageConverter.html'],
  },

  terms: [
    {
      id: 'dispatcher-servlet',
      short: B('The servlet of Spring MVC through which the requests enter. It finds who serves each one, has it called, and answers.', 'El servlet de Spring MVC por el que entran los requests. Encuentra quién atiende cada uno, lo hace llamar, y contesta.'),
      more: B('It does none of those jobs itself: it asks other beans for them, the `HandlerMapping` and the `HandlerAdapter`. Boot declares it and gives it every address.', 'No hace ninguno de esos trabajos: se los pide a otros beans, el `HandlerMapping` y el `HandlerAdapter`. Boot lo declara y le da todas las direcciones.'),
      match: { en: ['DispatcherServlet'], es: ['DispatcherServlet'] },
      see: ['servlet', 'handler-mapping'],
      scene: 1,
    },
    {
      id: 'request',
      short: B('What somebody asks a server for over HTTP: a verb, such as GET, an address, some headers and, sometimes, a body.', 'Lo que alguien le pide a un servidor por HTTP: un verbo, como GET, una dirección, unas cabeceras y, a veces, un cuerpo.'),
      more: B('A header is a line with a name and a value. `Accept` says which formats whoever asks can read.', 'Una cabecera es una línea con un nombre y un valor. `Accept` dice qué formatos sabe leer quien pide.'),
      match: { en: ['request', 'requests'], es: ['request', 'requests'] },
      see: ['response', 'dispatcher-servlet'],
      scene: 1,
    },
    {
      id: 'response',
      short: B('What the server answers to a request: a number that says how it went, some headers and, almost always, a body.', 'Lo que el servidor contesta a un request: un número que dice cómo salió, unas cabeceras y, casi siempre, un cuerpo.'),
      more: B('The number is the status: 200 is all good, 404 is that the address was not found. The header `Content-Type` says the format of the body.', 'El número es el código de estado: 200 es que salió bien, 404 es que no se encontró la dirección. La cabecera `Content-Type` dice el formato del cuerpo.'),
      match: { en: ['response', 'responses'], es: ['response', 'responses'] },
      see: ['request', 'message-converter'],
      scene: 1,
    },
    {
      id: 'handler-mapping',
      short: B('The piece that tells the `DispatcherServlet` who serves a request. The one for the controllers keeps a list of addresses and methods.', 'La pieza que le dice al `DispatcherServlet` quién atiende un request. La de los controllers tiene una lista de direcciones y métodos.'),
      more: B('That one is `RequestMappingHandlerMapping`, and it writes its list at startup, from annotations such as `@GetMapping`. There are others: they are asked in order, until one answers.', 'Esa es `RequestMappingHandlerMapping`, y escribe su lista al arrancar, a partir de anotaciones como `@GetMapping`. Hay otras: se les pregunta en orden, hasta que una contesta.'),
      match: { en: ['HandlerMapping'], es: ['HandlerMapping'] },
      see: ['dispatcher-servlet', 'handler-adapter'],
      scene: 0,
    },
    {
      id: 'handler-adapter',
      term: B('HandlerAdapter', 'HandlerAdapter'),
      short: B('The piece that calls whoever the `HandlerMapping` chose, so that the `DispatcherServlet` does not need to know how it is done.', 'La pieza que llama a quien eligió el `HandlerMapping`, para que el `DispatcherServlet` no tenga que saber cómo se hace.'),
      more: B('The one for the methods with `@GetMapping` and the like is `RequestMappingHandlerAdapter`. It also has the converters that write what the method returns.', 'La de los métodos con `@GetMapping` y parecidas es `RequestMappingHandlerAdapter`. También tiene los conversores que escriben lo que devuelve el método.'),
      match: { en: ['HandlerAdapter'], es: ['HandlerAdapter'] },
      see: ['handler-mapping', 'message-converter'],
      scene: 1,
    },
    {
      id: 'message-converter',
      short: B('The piece that writes an object as the body of a response, in one format, or reads it from the body of a request.', 'La pieza que escribe un objeto como el cuerpo de una response, en un formato, o lo lee del cuerpo de un request.'),
      more: B('There are several, and each one says which types and which formats it can handle. If none of them can write the object in a format that `Accept` admits, the response is a 406.', 'Hay varias, y cada una dice qué tipos y qué formatos maneja. Si ninguna sabe escribir el objeto en un formato que `Accept` admita, la response es un 406.'),
      match: { en: ['HttpMessageConverter', 'message converter', 'message converters', 'converter', 'converters'], es: ['HttpMessageConverter', 'message converter', 'message converters', 'conversor', 'conversores'] },
      see: ['response', 'handler-adapter'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('A request arrives for `GET /members/1`. Who finds out that the method `first()` has to serve it?', 'Llega un request para `GET /members/1`. ¿Quién averigua que lo tiene que atender el método `first()`?'),
      [
        B('Tomcat, which at startup received the three addresses of the controller', 'Tomcat, que al arrancar recibió las tres direcciones del controller'),
        B('The `DispatcherServlet`, which asks the `HandlerMapping` for it', 'El `DispatcherServlet`, que se lo pregunta al `HandlerMapping`'),
        B('`MemberController`, which receives it and chooses among its methods', '`MemberController`, que lo recibe y elige entre sus métodos'),
      ],
      1,
      B('Every request enters through the `DispatcherServlet`, and the `HandlerMapping` has the list of addresses and methods. With that answer, the `HandlerAdapter` calls the method.', 'Todo request entra por el `DispatcherServlet`, y el `HandlerMapping` tiene la lista de direcciones y métodos. Con esa respuesta, el `HandlerAdapter` llama al método.'),
      [
        B('In `listAtStartup` it received only one rule: `/`, everything to the same servlet. The addresses of the club are somewhere else.', 'En `listAtStartup` recibió una sola regla: `/`, todo al mismo servlet. Las direcciones del club están en otro lado.'),
        null,
        B('It has no code to choose: only methods with an annotation. When its turn comes, it is already known which one to call.', 'No tiene código para elegir: solo métodos con una anotación. Cuando le toca, ya se sabe a cuál llamar.'),
      ],
      tip(
        2,
        at('Everybody enters the club through the same gate. The guard lets them all in, and does not ask where they are going.', 'Al club todos entran por el mismo portón. El guardia los deja pasar a todos, y no pregunta adónde van.', { gate: P.B(40, 70, 130, 70, ['gate', 'portón'], '', ['everybody in', 'pasan todos']), you: P.R(20, 30, ['you', 'vos'], 'gold', 60), a1: P.A(174, 105, 240, 105), desk: P.B(246, 70, 140, 70, ['reception', 'recepción'], 'hot') }),
        at('You say at reception that you come for the swimming class. The receptionist does not know every class by heart: there is a sheet beside them.', 'En recepción decís que venís a la clase de natación. Quien atiende no sabe todas las clases de memoria: al lado hay una hoja.', { you: P.R(286, 30, ['you', 'vos'], 'gold', 60), sheet: P.B(440, 60, 170, 90, ['the sheet', 'la hoja'], '', ['class: teacher', 'clase: profe']), ...P.Q(['What happens now, before anybody calls a teacher?', '¿Qué pasa ahora, antes de que alguien llame a un profe?'], 'hot', 195) }),
        at('Reception looks at the sheet, and then calls the right teacher. The gate is Tomcat, reception is the servlet, and the sheet is the list.', 'Recepción mira la hoja, y después llama al profe que corresponde. El portón es Tomcat, recepción es el servlet, y la hoja es la lista.', { gate: P.B(40, 70, 130, 70, 'Tomcat', 'dim'), desk: P.B(236, 70, 160, 70, 'DispatcherServlet', 'ok'), a2: P.A(400, 105, 434, 105, 'ok'), sheet: P.B(440, 60, 170, 90, 'HandlerMapping', 'ok'), ...P.Q(['it asks, and then has it called', 'pregunta, y después lo hace llamar'], 'ok', 195) }),
      ),
    ),
    Q(
      B('`@GetMapping("/members/1")` says only the address, and its method returns a `Member`. A request arrives with `Accept: application/xml`, and no converter writes XML. What happens?', '`@GetMapping("/members/1")` dice solo la dirección, y su método devuelve un `Member`. Llega un request con `Accept: application/xml`, y ningún conversor escribe XML. ¿Qué pasa?'),
      [
        B('A 404: in that format the address is not found, and the method does not run', 'Un 404: en ese formato la dirección no se encuentra, y el método no corre'),
        B('A 200: the method runs, and it goes as JSON, which is the format that there is', 'Un 200: el método corre, y sale como JSON, que es el formato que hay'),
        B('A 406: the method runs, and then nobody can write what it returned', 'Un 406: el método corre, y después nadie puede escribir lo que devolvió'),
      ],
      2,
      B('The address is on the list, so the method is called. The format matters when its result has to be written, and there the path ends with a 406.', 'La dirección está en la lista, así que el método se llama. El formato importa cuando hay que escribir su resultado, y ahí el camino termina con un 406.'),
      [
        B('A 404 speaks of the address, and this one is on the list. In `formatThatIsNotThere` the controller did run.', 'Un 404 habla de la dirección, y esta está en la lista. En `formatThatIsNotThere` el controller sí corrió.'),
        B('`Accept` says what whoever asks can read. Spring does not send another format: it says that it does not have that one.', '`Accept` dice qué sabe leer quien pide. Spring no manda otro formato: avisa que ese no lo tiene.'),
        null,
      ],
      tip(
        2,
        at('The kitchen of the club receives an order: a chocolate cake. It is on the menu, so they bake it.', 'La cocina del club recibe un pedido: una torta de chocolate. Está en el menú, así que la hornean.', { menu: P.B(30, 60, 150, 70, ['menu', 'menú'], '', ['chocolate cake', 'torta de chocolate']), a1: P.A(184, 95, 240, 95), oven: P.B(246, 60, 150, 70, ['kitchen', 'cocina'], 'hot'), cake: P.R(281, 136, ['cake', 'torta'], 'gold', 80) }),
        at('When it is time to pack it, they read the rest of the order: only in a glass box. There are cardboard boxes.', 'A la hora de envolverla, leen el resto del pedido: solo en caja de vidrio. Hay cajas de cartón.', { a2: P.A(400, 95, 454, 95), pack: P.B(460, 60, 150, 70, ['packing', 'envoltorio'], 'hot', ['only cardboard', 'solo cartón']), cake: P.R(495, 136, ['cake', 'torta'], 'gold', 80), ...P.Q(['Was the cake baked? Does it leave?', '¿La torta se hizo? ¿Sale?'], 'hot', 200) }),
        at('It was baked, and it does not leave: the format was looked at in the end. The kitchen is your method, and the boxes are the converters.', 'Se hizo, y no sale: el envase se miró al final. La cocina es tu método, y las cajas son los conversores.', { oven: P.B(246, 60, 150, 70, ['method', 'método'], 'ok', ['it ran', 'corrió']), pack: P.B(460, 60, 150, 70, ['converters', 'conversores'], 'bad', ['no XML', 'no hay XML']), cake: P.R(495, 136, '406', 'bad', 80), menu: P.B(30, 60, 150, 70, ['the list', 'la lista'], 'ok', ['the address is there', 'la dirección está']), ...P.Q(['made, and with no way out', 'hecho, y sin manera de salir'], 'ok', 200) }),
      ),
    ),
    Q(
      B('You stop at a breakpoint in a method of the controller. On the call stack you see the `DispatcherServlet` and the `HandlerAdapter`, but no `HandlerMapping`. Why?', 'Frenás en un breakpoint, en un método del controller. En la pila de llamadas ves el `DispatcherServlet` y el `HandlerAdapter`, pero ningún `HandlerMapping`. ¿Por qué?'),
      [
        B('Because it works only at startup, and no request goes through it', 'Porque trabaja solo al arrancar, y ningún request pasa por él'),
        B('Because it already answered, and its call ended before this one', 'Porque ya contestó, y su llamada terminó antes de esta'),
        B('Because its turn comes later, when the method returns its object', 'Porque le toca más tarde, cuando el método devuelve su objeto'),
      ],
      1,
      B('The stack has the calls that did not finish yet. The call to the `HandlerMapping` finished when it said which method it was; the servlet and the adapter are still waiting for yours.', 'La pila tiene las llamadas que todavía no terminaron. La del `HandlerMapping` terminó cuando dijo qué método era; el servlet y el adapter siguen esperando al tuyo.'),
      [
        B('At startup it writes the list. But for each request somebody has to look for the address on it.', 'Al arrancar escribe la lista. Pero con cada request alguien tiene que buscar la dirección en ella.'),
        null,
        B('The converter is the one that comes later. Without knowing which method it is, nobody could have called yours.', 'El que falta todavía es el conversor. Sin saber qué método es, no habrían podido llamar al tuyo.'),
      ],
      tip(
        2,
        at('You phone the club and ask for the swimming teacher. The operator puts you on hold, and calls the office to ask for the extension.', 'Llamás al club y pedís por el profe de natación. Quien atiende te deja en espera, y llama a la oficina para preguntar el interno.', { you: P.B(30, 80, 120, 56, ['you', 'vos'], 'gold'), a1: P.A(154, 108, 220, 108), op: P.B(226, 80, 150, 56, ['operator', 'operador'], 'hot'), a2: P.A(380, 95, 454, 62), office: P.B(460, 34, 150, 50, ['office', 'oficina'], 'hot') }),
        at('The office says extension 12, and the operator dials it. The teacher picks up and starts talking.', 'La oficina dice interno 12, y quien atiende lo marca. El profe levanta el tubo y empieza a hablar.', { a2: P.A(380, 121, 454, 146), office: P.B(460, 34, 150, 50, ['office', 'oficina']), coach: P.B(460, 122, 150, 50, ['teacher', 'profe'], 'hot'), ...P.Q(['Who is on the line at this moment?', '¿Quiénes están en línea en este momento?'], 'hot', 205) }),
        at('You, the operator and the teacher. The office helped, and hung up. The line is the stack, and the office is the list.', 'Vos, quien atendió y el profe. La oficina ayudó, y cortó. La línea es la pila, y la oficina es la lista.', { you: P.B(30, 80, 120, 56, 'Tomcat', 'ok'), op: P.B(226, 80, 150, 56, 'DispatcherServlet', 'ok'), office: P.B(460, 34, 150, 50, 'HandlerMapping', 'dim', ['it hung up', 'ya cortó']), coach: P.B(460, 122, 150, 50, ['your method', 'tu método'], 'ok'), ...P.Q(['the stack is who is waiting', 'la pila es quién espera'], 'ok', 205) }),
      ),
    ),
  ],
}));

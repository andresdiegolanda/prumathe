/* 41 A controller that answers GET: a method is tied to a path and to a verb. Its parameters come from
   the path or from the query string, already converted, and what it returns goes to the body. */
SPRING_LESSON('get-controller', ({ B, M, F, Q, T, I, W, tip, at, P, svg, box, label, arrow, fig }) => ({
  intro: B('Each piece of an address reaches a parameter of your method.', 'Cada pieza de una dirección llega a un parámetro de tu método.'),

  scenes: [
    F(
      B('An address, cut into pieces', 'Una dirección, cortada en piezas'),
      [
        M('The browser asks for `/members/1`. In the controller, `@RequestMapping` on the class says how all its addresses start: with `/members`.', 'El navegador pide `/members/1`. En el controller, el `@RequestMapping` de la clase dice cómo empiezan todas sus direcciones: con `/members`.', { go: ['/members', 'm-class', 'member:2', 'purple'], mark: ['m-class', 'member:2'], at: 'member:2' }),
        M('`@GetMapping` ties the method to the verb GET and to the rest of the path. What goes between braces changes from one request to another: here it is a 1. `@PathVariable` gives it to the parameter `id`, as an `int`.', '`@GetMapping` ata el método al verbo GET y al resto del camino. Lo que va entre llaves cambia de un request a otro: acá es un 1. `@PathVariable` se lo da al parámetro `id`, como un `int`.', { go: ['1', 'm-id', 'member:5', 'purple'], add: [['chip', 640, 188, 'id = 1', 'lilac']], mark: ['m-id', 'member:3', 'member:5'], at: 'member:5' }),
        M('This other address has a `?`. The path ends there, and it is all in the annotations: `/bookings` in the class, `/search` in the method.', 'Esta otra dirección tiene un `?`. El camino termina ahí, y está todo en las anotaciones: `/bookings` en la clase, `/search` en el método.', { mark: ['b-class', 'b-method', 'booking:2', 'booking:3'], at: 'b-method' }),
        M('After the `?` comes the query string: names with their values. `@RequestParam` looks for the one with the name of the parameter, `court`, and gives the parameter its value.', 'Después del `?` viene la query string: nombres con su valor. `@RequestParam` busca el que se llama como el parámetro, `court`, y le da su valor.', { go: ['court=2', 'b-court', 'booking:5', 'purple'], add: [['chip', 636, 321, 'court = 2', 'lilac']], mark: ['b-court', 'booking:5'], at: 'booking:5' }),
      ],
      B('The query string does not choose the method: here the path and the verb do. That is why `/bookings/search` is the same method with any court.', 'La query string no elige el método: acá lo eligen el camino y el verbo. Por eso `/bookings/search` es el mismo método con cualquier cancha.'),
    ),
    F(
      B('When a piece is missing', 'Cuando falta una pieza'),
      [
        M('This request asks for the members, and does not say in which order. The method has a parameter for that, `order`, and it is declared with a default value.', 'Este request pide los socios, y no dice en qué orden. El método tiene un parámetro para eso, `order`, y está declarado con un valor por defecto.', { mark: ['r-members', 'members:3'], at: 'r-members' }),
        M('Before calling the method, Spring fills in its parameters. As `order` did not come, it puts `asc`, and the method is called as if somebody had asked for it.', 'Antes de llamar al método, Spring completa sus parámetros. Como `order` no vino, pone `asc`, y el método se llama como si alguien lo hubiera pedido.', { go: ['asc', 'args', 'members:3', 'blue'], add: [['chip', 411, 186, 'order = asc', 'sky']], mark: ['args'], at: 'members' }),
        M('This other one looks for bookings, and does not say the court. `court` has no default value, so it is required. Spring answers 400, which in HTTP means that the request is wrong.', 'Este otro busca reservas, y no dice la cancha. `court` no tiene valor por defecto, así que es obligatorio. Spring contesta 400, que en HTTP quiere decir que el request está mal.', { go: ['400', 'args', 'r-missing', 'red'], add: [['chip', 268, 212, '400', 'fail'], ['cross', 384, 244, 9]], mark: ['r-missing', 'booking:3'], at: 'r-missing' }),
        M('And this one brings a court, but `two` is not a number and the parameter is an `int`. It cannot be converted: 400 too.', 'Y este trae una cancha, pero `two` no es un número y el parámetro es un `int`. No se puede convertir: 400 también.', { go: ['400', 'args', 'r-wrong', 'red'], add: [['chip', 268, 282, '400', 'fail'], ['cross', 384, 300, 9]], mark: ['r-wrong', 'booking:3'], at: 'r-wrong' }),
      ],
      B('Spring checks that the value is there and that it can be converted, and nothing else. Court 9 is a good `int`: the method is called, and whether that court exists is up to your code.', 'Spring comprueba que el valor esté y que se pueda convertir, y nada más. La cancha 9 es un buen `int`: el método se llama, y si esa cancha existe es cosa de tu código.'),
    ),
    F(
      B('What the method returns', 'Lo que devuelve el método'),
      [
        M('The method has its `id`, and returns a `Member`. It is a Java object: somebody has to say what to do with it.', 'El método tiene su `id`, y devuelve un `Member`. Es un objeto Java: alguien tiene que decir qué hacer con él.', { go: ['Member(1, Ana)', 'code:6', 'controller', 'green'], mark: ['code:6', 'controller'], at: 'controller' }),
        M('`@ResponseBody` says it: what this method returns is the body of the response. A converter writes it as JSON, and that travels to the browser.', '`@ResponseBody` lo dice: lo que devuelve este método es el cuerpo de la response. Un conversor lo escribe como JSON, y eso viaja al navegador.', { go: ['JSON', 'converter', 'slot-body', 'green'], add: [['card', 395, 340, 330, 56, '{"id":1,"name":"Ana"}', B('the body of the response', 'el cuerpo de la response'), 'green']], mark: ['code:5', 'converter'], at: 'slot-body' }),
        M('`@RestController` is the two in one: `@Controller`, and `@ResponseBody` for every method of the class.', '`@RestController` es las dos en una: `@Controller`, y `@ResponseBody` para todos los métodos de la clase.', { add: [['card', 35, 401, 330, 49, '@RestController', '@Controller + @ResponseBody', 'orange']], mark: ['code:1', 'code:5'], at: 'code:1' }),
      ],
      B('`@RestController` is for an API, where almost every method returns the body. `@Controller` alone is not a mistake: it is for applications that answer with pages. There, what a method returns is used to choose a page and fill it in, not as the body.', '`@RestController` es para una API, donde casi todos los métodos devuelven el cuerpo. `@Controller` solo no es un error: es para aplicaciones que contestan con páginas. Ahí, lo que devuelve un método sirve para elegir una página y completarla, no es el cuerpo.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('Each piece goes to its place in the method.', 'Cada pieza va a su lugar en el método.'),
      t('Before the call, Spring fills in the parameters.', 'Antes de llamar, Spring completa los parámetros.'),
      t('An annotation sends the object to the body.', 'Una anotación manda el objeto al cuerpo.'),
    ];
    let s = k.heading(t('A CONTROLLER THAT ANSWERS GET', 'UN CONTROLLER QUE RESPONDE GET'), claims[step]) + k.moment('call');

    if (step === 0) {
      const piece = (id, y, text, info) => k.box(222, y, 118, 26, text, '', C.purple, id, info);
      s += k.caller('browser', 35, 96, 150, t('the browser', 'el navegador'), 'GET', { info: t('It asks for http://127.0.0.1:18100/members/1. The machine and the port already did their work.', 'Pide http://127.0.0.1:18100/members/1. La máquina y el puerto ya hicieron su trabajo.') });
      s += k.mono(35, 170, '/members/1', 13, C.purple, 'start', 'font-weight="700"');
      s += piece('m-class', 135, '/members', t('The start of the path: the same for all the addresses of members.', 'El principio del camino: igual para todas las direcciones de socios.'));
      s += piece('m-id', 186, '/1', t('The piece of the path that changes: which member.', 'La pieza del camino que cambia: qué socio.'));
      s += k.code('member', 400, 96, 325, 'MemberController.java', ['@RestController', '@RequestMapping("/members")', '  @GetMapping("/{id}")', '  Member byId(', '    @PathVariable int id)'], {
        info: t('The controller of the members, shortened. Each annotation receives one piece of the address.', 'El controller de los socios, abreviado. Cada anotación recibe una pieza de la dirección.'),
        lines: { 5: t('The name of the parameter, id, is the one between braces.', 'El nombre del parámetro, id, es el que está entre llaves.') },
      });
      s += k.line(343, 148, 397, 148, C.purple);
      s += k.line(343, 199, 397, 199, C.purple);

      s += k.caller('browser2', 35, 229, 150, t('the browser', 'el navegador'), 'GET', { info: t('Another request: the bookings of court 2.', 'Otro request: las reservas de la cancha 2.') });
      s += k.mono(35, 303, '/bookings/search', 13, C.purple, 'start', 'font-weight="700"');
      s += k.mono(35, 321, '?court=2', 13, C.purple, 'start', 'font-weight="700"');
      s += piece('b-class', 253, '/bookings', t('The start of the path, from the class.', 'El principio del camino, el de la clase.'));
      s += piece('b-method', 286, '/search', t('The rest of the path, from the method.', 'El resto del camino, el del método.'));
      s += piece('b-court', 319, 'court=2', t('The query string: a name and its value.', 'La query string: un nombre y su valor.'));
      s += k.code('booking', 400, 229, 325, 'BookingController.java', ['@RestController', '@RequestMapping("/bookings")', '  @GetMapping("/search")', '  List<Booking> ofCourt(', '    @RequestParam int court)'], {
        info: t('The controller of the bookings, shortened.', 'El controller de las reservas, abreviado.'),
        lines: { 5: t('The name of the parameter, court, is the one that is looked for in the query string.', 'El nombre del parámetro, court, es el que se busca en la query string.') },
      });
      s += k.line(343, 266, 397, 280, C.purple);
      s += k.line(343, 299, 397, 299, C.purple);
      s += k.line(343, 332, 397, 332, C.purple);
      return s;
    }

    if (step === 1) {
      const court = k.value('court', 'required'), required = court === 'required';
      const request = (id, y, address, info) => k.caller(id, 35, y, 225, t('a request', 'un request'), address, { info });
      s += request('r-members', 100, '/members', t('It could have said ?order=desc. It says nothing.', 'Podría haber dicho ?order=desc. No dice nada.'));
      s += request('r-missing', 205, '/bookings/search', t('It does not say the court.', 'No dice la cancha.'));
      s += request('r-wrong', 275, '/bookings/search?court=two', t('It says the court with a text that is not a number.', 'Dice la cancha con un texto que no es un número.'));
      s += k.gate('args', 318, 96, 232, 'Spring', { sub: t('fills in the parameters', 'completa los parámetros'), info: t('Spring MVC looks for the value of each parameter and converts it to its type. Then it calls the method.', 'Spring MVC busca el valor de cada parámetro y lo convierte a su tipo. Después llama al método.') });
      s += k.code('members', 400, 96, 325, 'MemberController.java', ['@GetMapping', 'List<Member> all(@RequestParam(', '    defaultValue = "asc") String order)'], {
        info: t('The method that lists the members.', 'El método que lista los socios.'),
        lines: { 3: t('A default value makes the parameter optional.', 'Un valor por defecto hace que el parámetro sea opcional.') },
      });
      s += k.code('booking', 400, 225, 325, 'BookingController.java', required
        ? ['@GetMapping("/search")', 'List<Booking> ofCourt(', '    @RequestParam int court)']
        : ['@GetMapping("/search")', 'List<Booking> ofCourt(@RequestParam(', '    defaultValue = "1") int court)'], {
        info: t('The method that looks for the bookings of a court.', 'El método que busca las reservas de una cancha.'),
        lines: { 3: required ? t('Without a default value, the parameter is required.', 'Sin un valor por defecto, el parámetro es obligatorio.') : t('Now it is optional: if it does not come, it is 1.', 'Ahora es opcional: si no viene, es 1.') },
      });
      s += k.call(263, 125, 315, 125);
      s += k.call(361, 125, 397, 125);
      s += k.call(263, 242, 315, 242);
      s += k.call(263, 312, 315, 312);
      if (!required) {
        s += k.call(361, 244, 397, 244);
        s += k.chip(411, 316, 'court = 1', C.sky);
        s += k.chip(268, 212, '200', C.mint);
        s += k.chip(268, 282, '400', C.fail);
        s += k.cross(384, 300, 9);
      }
      k.toggle('court', 'The parameter court', 'El parámetro court', [['required', 'required', 'obligatorio'], ['default', 'with a default value', 'con valor por defecto']], court);
      return s;
    }

    const way = k.value('way', 'two'), none = way === 'none';
    const texts = {
      two: ['LongFormController.java', ['@Controller', '@RequestMapping("/long/members")', 'class LongFormController {', '  @RequestMapping(path = "/{id}", ...)', '  @ResponseBody', '  Member byId(@PathVariable int id)']],
      rest: ['MemberController.java', ['@RestController', '@RequestMapping("/members")', 'class MemberController {', '  @GetMapping("/{id}")', '', '  Member byId(@PathVariable int id)']],
      none: ['ForgetfulController.java', ['@Controller', '@RequestMapping("/forgetful/members")', 'class ForgetfulController {', '  @GetMapping("/{id}")', '', '  Member byId(@PathVariable int id)']],
    }[way];
    s += k.code('code', 35, 96, 330, texts[0], texts[1], {
      mark: way === 'rest' ? [1] : [],
      info: {
        two: t('Each annotation written apart. The dots say that this method answers only GET.', 'Cada anotación escrita aparte. Los puntos dicen que este método contesta solo GET.'),
        rest: t('The short way: @RestController brings @ResponseBody for every method.', 'La manera corta: @RestController trae @ResponseBody para todos los métodos.'),
        none: t('Nobody says that what it returns is the body.', 'Nadie dice que lo que devuelve es el cuerpo.'),
      }[way],
    });
    const name = texts[0].replace('.java', '');
    s += k.container('container', 395, 108, 330, 206);
    s += k.bean('controller', 420, 136, 280, name[0].toLowerCase() + name.slice(1), t('returns a Member', 'devuelve un Member'), { info: t('Component scanning found it, because @Controller is a stereotype.', 'Lo encontró el component scanning, porque @Controller es un stereotype.') });
    s += k.bean('converter', 420, 240, 280, t('the converter', 'el conversor'), t('object to JSON', 'de objeto a JSON'), { state: none ? 'ghost' : '', info: none ? t('It takes no part: nobody asked to write the object in the body.', 'No participa: nadie pidió escribir el objeto en el cuerpo.') : t('It writes in the body the object that the method returned.', 'Escribe en el cuerpo el objeto que devolvió el método.') });
    if (!none) {
      s += k.line(560, 195, 560, 236, C.green);
      s += k.line(560, 299, 560, 336, C.green);
    }
    if (way === 'two') s += k.bean('slot-body', 395, 340, 330, t('the body', 'el cuerpo'), '', { state: 'ghost', info: t('The body of the response: what the browser shows.', 'El cuerpo de la response: lo que muestra el navegador.') });
    else if (none) s += k.box(395, 340, 330, 56, '404', t('it looked for a page, and there is none', 'buscó una página, y no hay'), C.red, 'slot-body', t('Without @ResponseBody, Spring MVC looks for a page to show the object.', 'Sin @ResponseBody, Spring MVC busca una página para mostrar el objeto.'));
    else s += k.box(395, 340, 330, 56, '{"id":1,"name":"Ana"}', t('the body of the response', 'el cuerpo de la response'), C.green, 'slot-body', t('The same body as with the two annotations.', 'El mismo cuerpo que con las dos anotaciones.'));
    s += k.caller('browser', 35, 343, 200, t('the browser', 'el navegador'), 'GET', { info: t('It receives the response.', 'Recibe la response.') });
    s += k.call(391, 368, 239, 368, { back: true });
    k.toggle('way', 'Annotations', 'Anotaciones', [['two', '@Controller + @ResponseBody', '@Controller + @ResponseBody'], ['rest', '@RestController', '@RestController'], ['none', 'only @Controller', 'solo @Controller']], way);
    return s;
  },

  experiment: B('In the second scene, give `court` a default value. Which of the two requests that failed is fixed, and which one is not?', 'En la segunda escena, dale a `court` un valor por defecto. De los dos requests que fallaban, ¿cuál se arregla y cuál no?'),

  lab: [
    {
      title: B('A piece of the path', 'Una pieza del camino'),
      text: B('Open `MemberController` and look for `@PathVariable`. The experiment starts the application and asks for two addresses. In your IDE, put a breakpoint inside `byId` and run it with Debug.', 'Abrí `MemberController` y buscá `@PathVariable`. El experimento arranca la aplicación y pide dos direcciones. En tu IDE, poné un breakpoint adentro de `byId` y correlo con Debug.'),
      open: ['MemberController.java', 'GetControllerTest.java'],
      predict: B('Two addresses, `/members/1` and `/members/3`. How many methods are needed to answer them?', 'Dos direcciones, `/members/1` y `/members/3`. ¿Cuántos métodos hacen falta para contestarlas?'),
      scene: 0,
      run: 'fromThePath',
      see: [
        T('Each address, with its status and its body.', 'Cada dirección, con su código de estado y su cuerpo.', 'GET /members/1 -> 200', '{"id":1,"name":"Ana"}', 'GET /members/3 -> 200', '{"id":3,"name":"Carla"}'),
        I('It stops twice in the same method. The first time `id` is 1, and the second time it is 3: they are already numbers, not text.', 'Para dos veces en el mismo método. La primera vez `id` es 1, y la segunda es 3: ya son números, no texto.'),
      ],
      why: B('One. `/{id}` accepts any piece in that place of the path, and `@PathVariable` gives it to the parameter with the same name. As it is an `int`, Spring converts it.', 'Uno. `/{id}` acepta cualquier pieza en ese lugar del camino, y `@PathVariable` se la da al parámetro del mismo nombre. Como es un `int`, Spring la convierte.'),
      limit: B('This asks for members that exist. For member 99, `byId` returns `null`, and this controller answers 200 with an empty body: saying that something is not there is another subject.', 'Acá se piden socios que existen. Para el socio 99, `byId` devuelve `null`, y este controller contesta 200 con el cuerpo vacío: decir que algo no está es otro tema.'),
    },
    {
      title: B('A value of the query string', 'Un valor de la query string'),
      text: B('`BookingController` has two methods. The experiment asks for all the bookings, and then for those of court 2.', '`BookingController` tiene dos métodos. El experimento pide todas las reservas, y después las de la cancha 2.'),
      open: ['BookingController.java', 'Booking.java'],
      predict: B('In `/bookings/search?court=2`, which part chooses the method, and which part reaches its parameter?', 'En `/bookings/search?court=2`, ¿qué parte elige el método, y qué parte llega a su parámetro?'),
      scene: 0,
      run: 'fromTheQuery',
      see: [T('The two bookings, and then only the booking of court 2.', 'Las dos reservas, y después solo la de la cancha 2.', 'GET /bookings -> 200', '[{"id":1,"memberId":1,"court":2},{"id":2,"memberId":3,"court":1}]', 'GET /bookings/search?court=2 -> 200', '[{"id":1,"memberId":1,"court":2}]')],
      why: B('The path, `/bookings/search`, chooses `ofCourt`. What comes after the `?` reaches the parameter `court`, because `@RequestParam` looks for a value with that name.', 'El camino, `/bookings/search`, elige `ofCourt`. Lo que viene después del `?` llega al parámetro `court`, porque `@RequestParam` busca un valor con ese nombre.'),
      limit: B('Spring brings the value; the method does the filtering. An annotation does not look for bookings.', 'Spring trae el valor; el que filtra es el método. Una anotación no busca reservas.'),
    },
    {
      title: B('An optional parameter', 'Un parámetro opcional'),
      text: B('The method `all` of `MemberController` sorts the members by name. Its parameter `order` has a `defaultValue`. The experiment asks for the list with `?order=desc`, and then without it.', 'El método `all` de `MemberController` ordena los socios por nombre. Su parámetro `order` tiene un `defaultValue`. El experimento pide la lista con `?order=desc`, y después sin nada.'),
      open: ['MemberController.java'],
      predict: B('When the address does not say `order`, what does the method receive: `null`, an empty text or something else?', 'Cuando la dirección no dice `order`, ¿qué recibe el método: `null`, un texto vacío u otra cosa?'),
      scene: 1,
      run: 'defaultValue',
      see: [T('From Carla to Ana when it is asked for, and from Ana to Carla when nothing is said.', 'De Carla a Ana cuando se lo piden, y de Ana a Carla cuando no se dice nada.', 'GET /members?order=desc -> 200', '[{"id":3,"name":"Carla"},{"id":2,"name":"Bruno"},{"id":1,"name":"Ana"}]', 'GET /members -> 200', '[{"id":1,"name":"Ana"},{"id":2,"name":"Bruno"},{"id":3,"name":"Carla"}]')],
      why: B('It receives `asc`, the text of `defaultValue`. The method does not know whether it came in the address or not: it sorts with what it was given.', 'Recibe `asc`, el texto de `defaultValue`. El método no sabe si vino en la dirección o no: ordena con lo que le dieron.'),
      limit: B('The default value takes the place of a value that did not come, or that came empty. It does not correct a wrong one: with `?order=up`, this method receives `up`.', 'El valor por defecto ocupa el lugar de un valor que no vino, o que vino vacío. No corrige uno equivocado: con `?order=up`, este método recibe `up`.'),
    },
    {
      title: B('The required one is missing', 'Falta el obligatorio'),
      text: B('Compare the `@RequestParam` of `ofCourt` with the one in the previous step: this one has no `defaultValue`. The experiment asks for `/bookings/search` and does not say the court.', 'Compará el `@RequestParam` de `ofCourt` con el del paso anterior: este no tiene `defaultValue`. El experimento pide `/bookings/search` y no dice la cancha.'),
      open: ['BookingController.java'],
      predict: B('All the bookings, none, or an error? And if it is an error, whose fault does it say it is?', '¿Todas las reservas, ninguna, o un error? Y si es un error, ¿de quién dice que es la culpa?'),
      scene: 1,
      run: 'missingParameter',
      see: [T('The log says what is missing, and the response is a 400: the request is wrong, not the application.', 'El log dice qué falta, y la response es un 400: está mal el request, no la aplicación.', "WARN  DefaultHandlerExceptionResolver: Resolved [org.springframework.web.bind.MissingServletRequestParameterException: Required request parameter 'court' for method parameter type int is not present]", 'GET /bookings/search -> 400')],
      why: B('A `@RequestParam` is required unless you say otherwise. Spring has no value to call `ofCourt` with, so it throws that exception, and Spring MVC itself turns it into a 400.', 'Un `@RequestParam` es obligatorio salvo que digas otra cosa. Spring no tiene con qué valor llamar a `ofCourt`, así que lanza esa excepción, y el mismo Spring MVC la convierte en un 400.'),
      limit: B('You can also make it optional with `required = false`, but then a missing value is `null`, and an `int` cannot be `null`: the parameter would have to be an `Integer`.', 'También se puede hacer opcional con `required = false`, pero ahí un valor que falta es `null`, y un `int` no puede ser `null`: el parámetro tendría que ser un `Integer`.'),
      change: {
        text: B('In `BookingController`, write `@RequestParam(defaultValue = "1") int court` and run it again.', 'En `BookingController`, escribí `@RequestParam(defaultValue = "1") int court` y volvé a correr.'),
        result: B('It answers 200 with the booking of court 1, which belongs to member 3, and ends with `FAILED` because the assertion expects 400. Put the line back as it was before you go on.', 'Contesta 200 con la reserva de la cancha 1, la del socio 3, y termina con `FAILED` porque la aserción espera 400. Volvé a dejar la línea como estaba antes de seguir.'),
        covered: 'defaultValue',
      },
    },
    {
      title: B('It came, but it is not a number', 'Vino, pero no es un número'),
      text: B('Now the value is there and it does not fit. The experiment asks for the court `two`, and for the member `ana`. Both parameters are an `int`.', 'Ahora el valor está y no entra. El experimento pide la cancha `two`, y el socio `ana`. Los dos parámetros son un `int`.'),
      open: ['BookingController.java', 'MemberController.java'],
      predict: B('One value comes in the query string and the other one in the path. Will they get the same status?', 'Un valor viene en la query string y el otro en el camino. ¿Van a recibir el mismo código de estado?'),
      scene: 1,
      beside: { scene: 1, beat: 2 },
      run: 'wrongType',
      see: [T('400 for both. At the end of each warning is the text that could not be converted.', '400 para los dos. Al final de cada aviso está el texto que no se pudo convertir.', "WARN  DefaultHandlerExceptionResolver: Resolved [org.springframework.web.method.annotation.MethodArgumentTypeMismatchException: Failed to convert value of type 'java.lang.String' to required type 'int'; nested exception is java.lang.NumberFormatException: For input string: \"two\"]", 'GET /bookings/search?court=two -> 400', "WARN  DefaultHandlerExceptionResolver: Resolved [org.springframework.web.method.annotation.MethodArgumentTypeMismatchException: Failed to convert value of type 'java.lang.String' to required type 'int'; nested exception is java.lang.NumberFormatException: For input string: \"ana\"]", 'GET /members/ana -> 400')],
      why: B('In an address everything is text. Spring converts it to the type of the parameter, wherever it came from, and when it cannot, it answers 400 without your code taking part.', 'En una dirección todo es texto. Spring lo convierte al tipo del parámetro, venga de donde venga, y cuando no puede, contesta 400 sin que participe tu código.'),
      limit: B('The type is all that is checked. If the parameter were a `String`, `two` would get in without a problem.', 'Lo único que se controla es el tipo. Si el parámetro fuera un `String`, `two` entraría sin problema.'),
    },
    {
      title: B('Two ways of writing it', 'Dos maneras de escribirlo'),
      text: B('Put `LongFormController` beside `MemberController`. One has `@Controller`, `@ResponseBody` and a `@RequestMapping` that says GET; the other one, `@RestController` and `@GetMapping`. The experiment asks both for member 1.', 'Poné `LongFormController` al lado de `MemberController`. Uno tiene `@Controller`, `@ResponseBody` y un `@RequestMapping` que dice GET; el otro, `@RestController` y `@GetMapping`. El experimento les pide a los dos el socio 1.'),
      open: ['LongFormController.java', 'MemberController.java'],
      predict: B('Will you see any difference from the outside, apart from the address?', '¿Vas a ver alguna diferencia desde afuera, aparte de la dirección?'),
      scene: 2,
      beside: { scene: 2 },
      run: 'twoWays',
      see: [T('The same status and the same body. The test also checks that the type of the content is the same.', 'El mismo código de estado y el mismo cuerpo. El test comprueba además que el tipo del contenido sea el mismo.', 'GET /members/1 -> 200', '{"id":1,"name":"Ana"}', 'GET /long/members/1 -> 200', '{"id":1,"name":"Ana"}')],
      why: B('They are shortcuts. `@RestController` is an annotation that carries `@Controller` and `@ResponseBody`, and `@GetMapping` is a `@RequestMapping` with the verb GET already said.', 'Son atajos. `@RestController` es una anotación que lleva adentro `@Controller` y `@ResponseBody`, y `@GetMapping` es un `@RequestMapping` con el verbo GET ya dicho.'),
      limit: B('A `@RequestMapping` on a method that does not say the verb answers all of them, not only GET. On the class it is normal: there it says the start that all share.', 'Un `@RequestMapping` en un método que no dice el verbo los contesta todos, no solo GET. En la clase es lo normal: ahí dice el principio que comparten todos.'),
    },
    {
      title: B('And without `@ResponseBody`', 'Y sin `@ResponseBody`'),
      text: B('`ForgetfulController` has `@Controller`, and nobody wrote `@ResponseBody`. Its method also counts how many times it was called. The application starts without a complaint, and the experiment asks for member 1.', '`ForgetfulController` tiene `@Controller`, y nadie escribió `@ResponseBody`. Su método cuenta además cuántas veces lo llamaron. La aplicación arranca sin quejarse, y el experimento pide el socio 1.'),
      open: ['ForgetfulController.java'],
      predict: B('Is the method called? And what reaches whoever asked?', '¿Se llama al método? ¿Y qué le llega a quien pidió?'),
      scene: 2,
      beside: { scene: 2 },
      run: 'withoutResponseBody',
      see: [T('404, which in HTTP is «not found», although the method was called.', '404, que en HTTP es «no encontrado», aunque al método lo llamaron.', 'GET /forgetful/members/1 -> 404', 'Calls to its method: 1')],
      why: B('The `Member` was taken as data for a page. Spring MVC looked for the page with a name that it takes from the address, and there is none: that is what was not found.', 'El `Member` se tomó como datos para una página. Spring MVC buscó la página con un nombre que saca de la dirección, y no hay ninguna: eso es lo que no se encontró.'),
      limit: B('You get a 404 because this application has no pages. In one that has them, the same mistake can give another result.', 'El 404 es el de esta aplicación, que no tiene páginas. En una que las tenga, el mismo error puede dar otro resultado.'),
      change: {
        text: B('In `ForgetfulController`, write `@ResponseBody` above `@GetMapping`, with its import, and run it again.', 'En `ForgetfulController`, escribí `@ResponseBody` arriba de `@GetMapping`, con su import, y volvé a correr.'),
        result: B('It answers 200 with `{"id":1,"name":"Ana"}`, and ends with `FAILED` because the assertion expects 404. One annotation was missing.', 'Contesta 200 con `{"id":1,"name":"Ana"}`, y termina con `FAILED` porque la aserción espera 404. Faltaba una anotación.'),
        covered: 'twoWays',
      },
    },
    {
      title: B('Play with the address', 'Jugá con la dirección'),
      text: B('The line starts the application and leaves it running. Wait for `Tomcat started`, open `http://127.0.0.1:18100/members/2` in your browser, and change the address by hand. When you finish, stop it with Ctrl+C.', 'La línea arranca la aplicación y la deja andando. Esperá `Tomcat started`, abrí `http://127.0.0.1:18100/members/2` en tu navegador, y cambiá la dirección a mano. Cuando termines, frenala con Ctrl+C.'),
      open: ['MemberController.java', 'BookingController.java'],
      predict: B('Before each address, say which method answers it and with which values. Which of these three gives an error?', 'Antes de cada dirección, decí qué método la contesta y con qué valores. ¿Cuál de estas tres da un error?'),
      scene: 0,
      app: true,
      see: [
        T('The port, when it starts.', 'El puerto, al arrancar.', "INFO  TomcatWebServer: Tomcat started on port(s): 18100 (http) with context path ''"),
        W('`byId`, with the `id` 2.', '`byId`, con el `id` 2.', '/members/2', { text: '{"id":2,"name":"Bruno"}' }),
        W('`ofCourt`, with the court 1.', '`ofCourt`, con la cancha 1.', '/bookings/search?court=1', { text: '[{"id":2,"memberId":3,"court":1}]' }),
        W('The error page of Boot, with the 400. The terminal says why.', 'La página de error de Boot, con el 400. La terminal dice por qué.', '/members/ana', { status: 400, text: 'Whitelabel Error Page' }),
      ],
      why: B('What you write in the bar of the browser goes out as a GET. So any address of this lab can be tried by hand.', 'Lo que escribís en la barra del navegador sale como un GET. Así que cualquier dirección de este laboratorio se puede probar a mano.'),
      limit: B('With the bar of the browser you cannot create or delete a booking: that takes other verbs.', 'Con la barra del navegador no podés crear ni borrar una reserva: para eso hacen falta otros verbos.'),
    },
  ],

  takeaway: B(
    'A controller ties a method to a path and to a verb. `@PathVariable` takes a value from the path, and `@RequestParam` from the query string. If a required one is missing, or cannot be converted, Spring answers 400. With `@RestController`, what the method returns is the body of the response.',
    'Un controller ata un método a un camino y a un verbo. `@PathVariable` saca un valor del camino, y `@RequestParam`, de la query string. Si falta uno obligatorio, o no se puede convertir, Spring contesta 400. Con `@RestController`, lo que devuelve el método es el cuerpo de la response.',
  ),

  source: ['Spring Framework 5.3 · Request Mapping', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/web.html#mvc-ann-requestmapping'],

  changed: {
    since: '6.1',
    text: B('`@PathVariable int id` does not write the name: Spring takes it from the parameter. Since Spring Framework 6.1 that needs code compiled with the option `-parameters`; the debug information of the class is no longer enough. If not, write it: `@PathVariable("id")`.', '`@PathVariable int id` no escribe el nombre: Spring lo saca del parámetro. Desde Spring Framework 6.1 eso necesita código compilado con la opción `-parameters`; ya no alcanza con la información de depuración de la clase. Si no, escribilo: `@PathVariable("id")`.'),
    source: ['Spring Framework 6.1 Release Notes', 'https://github.com/spring-projects/spring-framework/wiki/Spring-Framework-6.1-Release-Notes'],
  },

  terms: [
    {
      id: 'controller',
      short: B('A bean whose methods answer requests. Each one says which path and which verb it answers.', 'Un bean cuyos métodos contestan requests. Cada uno dice qué camino y qué verbo contesta.'),
      more: B('It is marked with `@Controller`, a stereotype, or with `@RestController`, which also sends what each method returns to the body of the response.', 'Se marca con `@Controller`, un stereotype, o con `@RestController`, que además manda lo que devuelve cada método al cuerpo de la response.'),
      match: { en: ['controller', 'controllers', '@Controller', '@RestController'], es: ['controller', 'controllers', '@Controller', '@RestController'] },
      see: ['stereotype', 'path-variable', 'request-param'],
      scene: 0,
    },
    {
      id: 'path-variable',
      term: B('@PathVariable', '@PathVariable'),
      short: B('The annotation of a parameter that takes its value from a piece of the path, the one written between braces.', 'La anotación de un parámetro que saca su valor de una pieza del camino, la que está escrita entre llaves.'),
      more: B('With `/members/{id}`, the address `/members/1` gives a 1 to the parameter `id`.', 'Con `/members/{id}`, la dirección `/members/1` le da un 1 al parámetro `id`.'),
      match: { en: ['@PathVariable'], es: ['@PathVariable'] },
      see: ['request-param', 'controller'],
      scene: 0,
    },
    {
      id: 'request-param',
      term: B('@RequestParam', '@RequestParam'),
      short: B('The annotation of a parameter that takes its value from the query string, by its name.', 'La anotación de un parámetro que saca su valor de la query string, por su nombre.'),
      more: B('It is required, unless it has a `defaultValue` or says `required = false`. It also reads the data of a form.', 'Es obligatorio, salvo que tenga un `defaultValue` o diga `required = false`. También lee los datos de un formulario.'),
      match: { en: ['@RequestParam'], es: ['@RequestParam'] },
      see: ['query-string', 'path-variable'],
      scene: 1,
    },
    {
      id: 'query-string',
      term: B('Query string', 'Query string'),
      short: B('The part of an address that comes after the `?`: names with their values, joined by `&`.', 'La parte de una dirección que viene después del `?`: nombres con su valor, unidos por `&`.'),
      more: B('It has nothing to do with a query to a database: they only share the word.', 'No tiene nada que ver con una consulta a una base de datos: solo comparten la palabra en inglés.'),
      match: { en: ['query string'], es: ['query string'] },
      see: ['request-param'],
      figure: fig((t) => svg(360, 92,
        label(8, 16, t('One address, two parts', 'Una dirección, dos partes'), 'gl-s') +
        box(8, 26, 160, 28, [['/bookings/search', 'gl-m']]) + label(180, 45, '?', 'gl-b', 'middle') + box(192, 26, 160, 28, [['court=2', 'gl-b gl-m']], 'gl-hot') +
        label(88, 74, t('the path', 'el camino'), 'gl-s', 'middle') + label(272, 74, t('the query string', 'la query string'), 'gl-s', 'middle'),
      ), B('The path says what is asked for; the query string adds values to that request.', 'El camino dice qué se pide; la query string le suma valores a ese request.')),
    },
  ],

  quiz: [
    Q(
      B('In a controller with `@RequestMapping("/members")`, a method has `@GetMapping("/{id}/bookings")` and receives `@PathVariable int id, @RequestParam int court`. Which address calls it?', 'En un controller con `@RequestMapping("/members")`, un método tiene `@GetMapping("/{id}/bookings")` y recibe `@PathVariable int id, @RequestParam int court`. ¿Qué dirección lo llama?'),
      [
        B('`/members/bookings?id=1&court=2`', '`/members/bookings?id=1&court=2`'),
        B('`/members/1/bookings/court/2`', '`/members/1/bookings/court/2`'),
        B('`/members/1/bookings?court=2`', '`/members/1/bookings?court=2`'),
      ],
      2,
      B('The `id` is a piece of the path, in the place of the braces. The court comes in the query string, after the `?`, with its name.', 'El `id` es una pieza del camino, en el lugar de las llaves. La cancha viene en la query string, después del `?`, con su nombre.'),
      [
        B('Here the path has no piece in the place of the braces: `id` came as if it were a `@RequestParam`.', 'Acá el camino no tiene ninguna pieza en el lugar de las llaves: `id` vino como si fuera un `@RequestParam`.'),
        B('This path has two more pieces than the path of the method, so it is another path. `@RequestParam` does not look there.', 'Este camino tiene dos piezas más que el del método, así que es otro camino. `@RequestParam` no busca ahí.'),
        null,
      ],
      tip(
        2,
        at('A letter arrives at the club. On the envelope there is a drawer number: 12. The mail carrier needs it to know where to put it.', 'Llega una carta al club. En el sobre hay un número de casillero: 12. El cartero lo necesita para saber dónde dejarla.', { env: P.B(40, 50, 230, 90, ['Drawer 12', 'Casillero 12'], 'hot', ['on the envelope', 'en el sobre']) }),
        at('Inside there is a note with two lines, each one with its name: day and time.', 'Adentro hay una nota con dos renglones, cada uno con su nombre: día y hora.', { note: P.L(370, 50, 230, 90), n1: P.R(395, 66, ['day = Monday', 'día = lunes'], 'gold', 180), n2: P.R(395, 100, ['time = 18', 'hora = 18'], 'gold', 180), ...P.Q(['Where do you look for the drawer? And for the time?', '¿Dónde buscás el casillero? ¿Y la hora?'], 'hot', 190) }),
        at('The drawer, by its place on the envelope; the time, by its name in the note. The envelope is the path, and the note is the query string.', 'El casillero, por su lugar en el sobre; la hora, por su nombre en la nota. El sobre es el camino, y la nota es la query string.', { env: P.B(40, 50, 230, 90, '@PathVariable', 'ok', ['by its place', 'por su lugar']), n1: P.R(395, 66, '@RequestParam', 'ok', 180), n2: P.R(395, 100, ['by its name', 'por su nombre'], 'ok', 180), ...P.Q(['a place, and a name', 'un lugar, y un nombre'], 'ok', 190) }),
      ),
    ),
    Q(
      B('A method receives `@RequestParam int court`, and a request arrives with `?court=two`. What happens?', 'Un método recibe `@RequestParam int court`, y llega un request con `?court=two`. ¿Qué pasa?'),
      [
        B('Spring calls the method with a 0, the value of an empty `int`', 'Spring llama al método con un 0, el valor de un `int` vacío'),
        B('Spring answers 400, because the value is not a number', 'Spring contesta 400, porque el valor no es un número'),
        B('Spring answers 404, because no method accepts that address', 'Spring contesta 404, porque ningún método acepta esa dirección'),
      ],
      1,
      B('The method was found, but its parameter could not be filled in: `two` cannot be converted to an `int`. The one who asked has to correct the request, and that is what a 400 says.', 'El método se encontró, pero no se pudo completar su parámetro: `two` no se puede convertir a un `int`. Quien pidió tiene que corregir el request, y eso dice un 400.'),
      [
        B('Spring does not invent a value. Only a `defaultValue` puts one, and only when none came or it came empty.', 'Spring no inventa un valor. Solo un `defaultValue` pone uno, y solo cuando no vino ninguno o vino vacío.'),
        null,
        B('The address is found by its path, and the path is right. The trouble comes later, with the value.', 'La dirección se encuentra por su camino, y el camino está bien. El problema viene después, con el valor.'),
      ],
      tip(
        2,
        at('At the bar of the club, the order slip has a box: how many. The cashier passes the slips to the kitchen.', 'En el bar del club, la comanda tiene un casillero: cuántos. La caja le pasa las comandas a la cocina.', { slip: P.B(30, 65, 170, 70, ['how many: 2', 'cuántos: 2'], 'gold', ['the slip', 'la comanda']), cash: P.B(250, 65, 140, 70, ['cashier', 'caja'], 'hot'), kitchen: P.B(450, 65, 150, 70, ['kitchen', 'cocina']), a1: P.A(205, 100, 244, 100), a2: P.A(395, 100, 444, 100) }),
        at('Another slip arrives. In the box somebody wrote: a lot.', 'Llega otra comanda. En el casillero alguien escribió: muchos.', { slip: P.B(30, 65, 170, 70, ['how many: a lot', 'cuántos: muchos'], 'bad', ['the slip', 'la comanda']), a2: null, ...P.Q(['What can the cashier do with it?', '¿Qué puede hacer la caja con eso?'], 'hot', 190) }),
        at('It gives it back to whoever wrote it. The bar exists and the kitchen is fine: the slip is wrong. The cashier is Spring, and the kitchen is your method.', 'Se la devuelve a quien la escribió. El bar existe y la cocina anda bien: está mal la comanda. La caja es Spring, y la cocina es tu método.', { a1: P.A(244, 100, 205, 100, 'bad'), cash: P.B(250, 65, 140, 70, 'Spring', 'ok', '400'), kitchen: P.B(450, 65, 150, 70, ['your method', 'tu método'], 'dim'), ...P.Q(['it goes back to whoever asked', 'vuelve a quien pidió'], 'ok', 190) }),
      ),
    ),
    Q(
      B('A class has `@Controller`, and its method with `@GetMapping` returns a `Member`. Nobody wrote `@ResponseBody`. What does Spring MVC do with that object?', 'Una clase tiene `@Controller`, y su método con `@GetMapping` devuelve un `Member`. Nadie escribió `@ResponseBody`. ¿Qué hace Spring MVC con ese objeto?'),
      [
        B('It writes it as JSON, because it is not a text', 'Lo escribe como JSON, porque no es un texto'),
        B('Nothing: the application fails when it starts', 'Nada: la aplicación falla cuando arranca'),
        B('It takes it as data for a page, and looks for it', 'Lo toma como datos para una página, y la busca'),
      ],
      2,
      B('Without `@ResponseBody` the object is not the body. It is kept as data for a page, whose name comes from the address. In the lab there was no page, and the response was a 404.', 'Sin `@ResponseBody` el objeto no es el cuerpo. Queda como datos para una página, cuyo nombre sale de la dirección. En el laboratorio no había página, y la response fue un 404.'),
      [
        B('That is what happens when somebody says that it goes in the body. The type of the object does not say it.', 'Eso pasa cuando alguien dice que va en el cuerpo. El tipo del objeto no lo dice.'),
        B('In the lab it started without a complaint, and the method was called once. The trouble appeared with the request.', 'En el laboratorio arrancó sin quejarse, y el método se llamó una vez. El problema apareció con el request.'),
        null,
      ],
      tip(
        2,
        at('In the office of the club, whoever brings a photo with the label «send» sees it go out in an envelope.', 'En la oficina del club, quien trae una foto con la etiqueta «enviar» la ve salir en un sobre.', { photo: P.B(40, 45, 150, 44, ['photo', 'foto'], 'gold'), tag: P.R(75, 14, ['send', 'enviar'], 'hot', 80), a1: P.A(200, 67, 400, 67), env: P.B(410, 45, 190, 44, ['envelope', 'sobre'], 'ok') }),
        at('This other photo has no label. The old custom of the office: a photo goes in a frame, on the wall.', 'Esta otra foto no tiene etiqueta. La vieja costumbre de la oficina: una foto va en un marco, en la pared.', { photo2: P.B(40, 130, 150, 44, ['photo', 'foto'], 'gold'), a2: P.A(200, 152, 400, 152), ...P.Q(['What does the office go out to look for?', '¿Qué sale a buscar la oficina?'], 'hot', 208) }),
        at('A frame, and if there is none, it says that it did not find it. The label is @ResponseBody, the frame is the page, and the photo is the object.', 'Un marco, y si no hay, dice que no lo encontró. La etiqueta es @ResponseBody, el marco es la página, y la foto es el objeto.', { tag: P.R(60, 14, '@ResponseBody', 'ok', 110), env: P.B(410, 45, 190, 44, ['the body', 'el cuerpo'], 'ok'), frame: P.B(410, 130, 190, 44, ['a page?', '¿una página?'], 'bad'), ...P.Q(['without a label, a page', 'sin etiqueta, una página'], 'ok', 208) }),
      ),
    ),
  ],
}));

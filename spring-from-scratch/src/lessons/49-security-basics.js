/* 49 Who you are and what you may do: with the security starter, a chain of filters in front of the
   DispatcherServlet asks two questions, in this order: who are you, and may you pass. What it finds
   out about the first one stays in the security context, where your code reads it. */
SPRING_LESSON('security-basics', ({ B, M, F, Q, T, I, W, tip, at, P }) => ({
  intro: B('Two questions, always in the same order, before a request reaches your code.', 'Dos preguntas, siempre en el mismo orden, antes de que un request llegue a tu código.'),

  scenes: [
    F(
      B('Somebody at the door', 'Alguien en la puerta'),
      [
        M('Until today, whoever asked for a member of the club got it. In its `pom.xml` the club writes one more dependency: the security starter.', 'Hasta hoy, cualquiera que pedía un socio del club lo recibía. En su `pom.xml` el club escribe una dependencia más: el starter de seguridad.', { mark: ['pom:2'], at: 'pom' }),
        M('Boot sees it, and puts filters between the server and the `DispatcherServlet`. A filter is an object that the server calls first: it lets the request go on, or answers it itself.', 'Boot lo ve, y pone filtros entre el servidor y el `DispatcherServlet`. Un filtro es un objeto al que el servidor llama primero: deja seguir el request, o lo contesta él mismo.', { go: [B('filters', 'filtros'), 'pom:2', 'gate', 'blue'], mark: ['gate'], at: 'gate' }),
        M('A program asks for `/members/1` and does not say who it is. The request enters through the server and arrives at the filters.', 'Un programa pide `/members/1` y no dice quién es. El request entra por el servidor y llega a los filtros.', { go: ['GET /members/1', 'caller', 'gate', 'purple'], mark: ['caller'], at: 'gate' }),
        M('It goes no further. The filters answer 401, which in HTTP asks for credentials, such as a user and a password. The controller never found out.', 'De ahí no pasa. Los filtros contestan 401, que en HTTP pide credenciales, por ejemplo un usuario y una contraseña. El controller ni se enteró.', { go: ['401', 'gate', 'caller', 'red'], add: [['cross', 300, 317, 13], ['pill', 55, 352, 100, '401', 'fail']], mark: ['gate'], at: 'caller' }),
      ],
      B('The club wrote no rule: asking everybody for credentials is what Boot does when nobody says otherwise. Which users there are, and which address is open, is decided with configuration.', 'El club no escribió ninguna regla: pedirle credenciales a todo el mundo es lo que hace Boot cuando nadie dice otra cosa. Qué usuarios hay, y qué dirección queda abierta, se decide con configuración.'),
    ),
    F(
      B('Two questions, in this order', 'Dos preguntas, en este orden'),
      [
        M('Open the door and look inside. Of Spring Security, the server sees only one filter, the `DelegatingFilterProxy`, which passes the work to a bean, the `FilterChainProxy`. That one goes through the filters of its `SecurityFilterChain`, a list with an order. Here are two of them.', 'Abrí la puerta y mirá adentro. De Spring Security, el servidor ve un solo filtro, el `DelegatingFilterProxy`, que le pasa el trabajo a un bean, el `FilterChainProxy`. Ese recorre los filtros de su `SecurityFilterChain`, una lista con un orden. Acá hay dos.', { mark: ['bridge', 'proxy'], at: 'proxy' }),
        M('Ana sends her user and her password. The first filter compares them with what the application knows, and they match: she is Ana. That is authentication.', 'Ana manda su usuario y su contraseña. El primer filtro los compara con lo que sabe la aplicación, y coinciden: es Ana. Eso es la autenticación.', { go: ['ana : club', 'caller', 'who', 'purple'], mark: ['who', 'result'], at: 'who' }),
        M('The last filter does not look at the password. It takes who she is, and decides if she may ask for this address. That is authorization, and here the rule is short: whoever is authenticated passes.', 'El último filtro no mira la contraseña. Toma quién es, y decide si puede pedir esta dirección. Eso es la autorización, y acá la regla es corta: pasa quien esté autenticado.', { go: ['ana', 'result', 'may', 'green'], mark: ['may'], at: 'may' }),
        M('Only now does the request reach the `DispatcherServlet`, which calls the controller as in any other application.', 'Recién ahora el request llega al `DispatcherServlet`, que llama al controller como en cualquier otra aplicación.', { go: ['GET /members/1', 'may', 'servlet', 'purple'], mark: ['servlet'], at: 'servlet' }),
      ],
      B('First who you are, then what you may do. To be authenticated is not to have permission: here it is enough only because the rule of Boot asks for nothing else.', 'Primero quién sos, después qué podés hacer. Estar autenticado no es tener permiso: acá alcanza solo porque la regla de Boot no pide nada más.'),
    ),
    F(
      B('Who you are is written down', 'Quién sos queda anotado'),
      [
        M('When the filter knows that she is Ana, it writes it down in an `Authentication`: the principal, who she is, and her authorities, what she was granted. The role `MEMBER` is written `ROLE_MEMBER`.', 'Cuando el filtro sabe que es Ana, lo anota en un `Authentication`: el principal, quién es, y sus authorities, lo que se le concedió. El rol `MEMBER` se escribe `ROLE_MEMBER`.', { go: ['Ana', 'who', 'slot', 'blue'], add: [['card', 432, 152, 262, 86, 'Authentication', '', 'blue'], ['text', 563, 217, 'principal: ana', 12, 'ink'], ['text', 563, 232, 'authorities: ROLE_MEMBER', 12, 'ink']], at: 'slot' }),
        M('That note goes in a `SecurityContext`, and the `SecurityContextHolder` keeps it at hand for the thread that is working on this request.', 'Esa nota va en un `SecurityContext`, y el `SecurityContextHolder` la tiene a mano para el hilo que está atendiendo este request.', { mark: ['holder', 'context'], at: 'holder' }),
        M('The controller asks the holder who is calling. It sees no password and compares nothing: that was already done.', 'El controller le pregunta al holder quién llama. No ve ninguna contraseña ni compara nada: eso ya está hecho.', { go: ['Authentication', 'slot', 'code:3', 'green'], mark: ['code:3', 'code:4'], at: 'code' }),
        M('The answer leaves with her name. Then the `FilterChainProxy` empties the holder, so that the next request of that thread does not find Ana there.', 'La response sale con su nombre. Después el `FilterChainProxy` vacía el holder, para que el próximo request de ese hilo no encuentre ahí a Ana.', { go: ['ana', 'code', 'caller', 'green'], add: [['pill', 578, 96, 134, B('then, empty', 'después, vacío'), 'sky']], mark: ['holder'], at: 'caller' }),
      ],
      B('It is per thread: code that you send to another thread does not find Ana there, unless somebody takes the context to it.', 'Es por hilo: el código que mandás a otro hilo no encuentra ahí a Ana, salvo que alguien le lleve el contexto.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('The filters are in front of your code.', 'Los filtros van delante de tu código.'),
      t('Who are you? And then: may you pass?', '¿Quién sos? Y después: ¿podés pasar?'),
      t('A filter writes it down; your code reads it.', 'Un filtro lo anota; tu código lo lee.'),
    ];
    let s = k.heading(t('SECURITY', 'SEGURIDAD'), claims[step]) + k.moment('call');
    const tomcat = t('The embedded server: it calls the filters first, and the servlet after them.', 'El servidor embebido: llama primero a los filtros, y después al servlet.');

    if (step === 0) {
      s += k.code('pom', 35, 92, 290, 'pom.xml', ['<artifactId>', '  spring-boot-starter-security', '</artifactId>'], {
        info: t('The dependency, shortened: it also has its groupId.', 'La dependencia, abreviada: también lleva su groupId.'),
      });
      s += k.caller('caller', 35, 292, 140, t('a program', 'un programa'), 'GET /members/1', { info: t('It asks for a member and brings no credentials.', 'Pide un socio y no trae credenciales.') });
      s += k.box(198, 216, 60, 216, 'Tomcat', '', C.blue, 'server', tomcat);
      s += k.gate('gate', 280, 216, 202, t('filters', 'filtros'), { info: t('What the starter put here: the filters of Spring Security.', 'Lo que puso acá el starter: los filtros de Spring Security.') });
      s += k.container('container', 336, 200, 389, 248);
      s += k.bean('servlet', 346, 216, 150, 'DispatcherServlet', '', { h: 216, info: t('It receives what the filters let through. From here on, the path is the one of any web application.', 'Recibe lo que dejan pasar los filtros. De acá en más, el camino es el de cualquier aplicación web.') });
      s += k.bean('mapping', 528, 216, 187, 'HandlerMapping', t('who serves it?', '¿quién lo atiende?'), { h: 46, info: t('It has the list of addresses and methods. Without credentials, nobody gets to ask it.', 'Tiene la lista de direcciones y métodos. Sin credenciales, nadie llega a preguntarle.') });
      s += k.zone(522, 270, 199, 170, '', C.blue);
      s += k.box(528, 276, 187, 25, 'HandlerAdapter', '', C.blue, 'adapter', t('It calls the method that the list said, and has its result written.', 'Llama al método que dijo la lista, y hace escribir su resultado.'));
      s += k.bean('controller', 528, 320, 187, 'MemberController', 'first()', { h: 44, info: t('The code of the club. It never asks who is calling.', 'El código del club. Nunca pregunta quién llama.') });
      s += k.bean('converter', 528, 388, 187, 'HttpMessageConverter', t('writes JSON', 'escribe JSON'), { h: 44, info: t('It writes the body of the response.', 'Escribe el cuerpo de la response.') });
      s += k.call(178, 309, 195, 309) + k.call(260, 309, 277, 309) + k.call(322, 309, 343, 309);
      s += k.call(343, 325, 322, 325, { back: true }) + k.call(277, 325, 260, 325, { back: true }) + k.call(195, 325, 178, 325, { back: true });
      s += k.call(498, 232, 525, 232) + k.call(526, 250, 499, 250, { back: true });
      s += k.call(498, 289, 525, 289);
      s += k.call(576, 301, 576, 317);
      s += k.call(576, 364, 576, 385, { label: 'Member', color: C.green });
      s += k.call(526, 410, 499, 410, { back: true });
      // The order of the path: the one of an application without security, with the filters in second place.
      [[234, 205, 1], [296, 205, 2], [466, 205, 3], [686, 205, 4], [686, 309, 5], [686, 377, 6]].forEach(([x, y, n]) => { s += k.chip(x, y, n, C.lilac); });
      return s;
    }

    if (step === 1) {
      const sent = k.value('sent', 'right');
      const right = sent === 'right', wrong = sent === 'wrong';
      s += k.caller('caller', 35, 181, 110, right || wrong ? 'Ana' : t('nobody', 'nadie'), right ? 'ana : club' : wrong ? 'ana : tennis' : t('no user', 'sin usuario'), { info: t('The request, with the user and the password that it brings.', 'El request, con el usuario y la contraseña que trae.') });
      s += k.pill(35, 242, 110, right ? '200' : '401', right ? C.mint : C.fail);
      s += k.box(166, 124, 60, 174, 'Tomcat', '', C.blue, 'server', tomcat);
      s += k.gate('bridge', 246, 100, 212, 'DelegatingFilterProxy', { info: t('A filter of the server, not a bean. It looks for the bean in the context, and passes the request to it.', 'Un filtro del servidor, no un bean. Busca el bean en el contexto, y le pasa el request.') });
      s += k.container('container', 300, 108, 425, 204);
      s += k.box(310, 124, 236, 174, '', '', C.blue, 'proxy', t('FilterChainProxy, a bean of Spring Security. Its SecurityFilterChain has 15 filters in this application; here you see two.', 'FilterChainProxy, un bean de Spring Security. Su SecurityFilterChain tiene 15 filtros en esta aplicación; acá ves dos.'));
      s += k.mono(324, 151, 'FilterChainProxy', 13, C.blue, 'start', 'font-weight="700"') + k.chip(490, 134, 'bean', C.mint);
      s += k.gate('who', 326, 171, 70, t('who are you?', '¿quién sos?'), { open: !wrong, info: t('Authentication. It reads the credentials of the request. If there are none, it lets it go on; if they are wrong, it stops it.', 'Autenticación. Lee las credenciales del request. Si no hay, lo deja seguir; si están mal, lo frena.') });
      s += k.gate('may', 482, 171, 70, t('may you pass?', '¿podés pasar?'), { open: right, info: t('Authorization. The last filter: it decides with who you are, not with the password.', 'Autorización. El último filtro: decide con quién sos, no con la contraseña.') });
      s += k.txt(320, 273, 'BasicAuthenticationFilter', 10.5, C.muted) + k.txt(536, 287, 'FilterSecurityInterceptor', 10.5, C.muted, 'end');
      const result = right ? 'ana' : wrong ? '?' : t('anonymous', 'anónimo');
      if (!wrong) s += k.call(368, 206, 479, 206);
      s += k.box(385, 188, 74, 36, '', '', wrong ? C.line : C.blue, 'result', t('What the first question left: who is calling. A request without credentials goes on as anonymous.', 'Lo que dejó la primera pregunta: quién llama. Un request sin credenciales sigue como anónimo.'));
      s += k.mono(422, 210, result, 12, wrong ? C.muted : C.blue, 'middle', 'font-weight="700"');
      s += k.bean('servlet', 568, 124, 147, 'DispatcherServlet', '', { h: 174, info: t('It works only when both questions went well. From here on, the path is the one of always: HandlerMapping, controller and converter.', 'Trabaja recién cuando las dos preguntas salieron bien. De acá en más, el camino es el de siempre: HandlerMapping, controller y conversor.') });
      s += k.txt(641, 272, t('then 4, 5 and 6', 'después, 4, 5 y 6'), 11.5, C.muted, 'middle');
      s += k.call(147, 199, 163, 199) + k.call(228, 199, 243, 199) + k.call(288, 199, 323, 199);
      s += k.call(323, 213, 288, 213, { back: true }) + k.call(243, 213, 228, 213, { back: true }) + k.call(163, 213, 147, 213, { back: true });
      if (right) s += k.call(524, 206, 565, 206);
      [[202, 113, 1], [261, 89, 2], [686, 113, 3]].forEach(([x, y, n]) => { s += k.chip(x, y, n, C.lilac); });
      k.toggle('sent', 'The request brings', 'El request trae', [['right', 'ana : club', 'ana : club'], ['wrong', 'a wrong password', 'una contraseña mal'], ['none', 'nothing', 'nada']], sent);
      return s;
    }

    s += k.caller('caller', 35, 150, 125, 'Ana', 'GET /me', { info: t('Her request, with her user and her password.', 'Su request, con su usuario y su contraseña.') });
    s += k.gate('who', 250, 135, 80, t('who are you?', '¿quién sos?'), { sub: 'BasicAuthenticationFilter', info: t('The filter that authenticated her leaves the result in the context.', 'El filtro que la autenticó deja el resultado en el contexto.') });
    s += k.box(385, 92, 340, 170, '', '', C.blue, 'holder', t('SecurityContextHolder: where Spring Security keeps who is authenticated. By default, one context for each thread.', 'SecurityContextHolder: donde Spring Security guarda quién está autenticado. Por defecto, un contexto por hilo.'));
    s += k.mono(399, 114, 'SecurityContextHolder', 12, C.blue, 'start', 'font-weight="700"');
    s += k.box(418, 129, 290, 119, '', '', C.blue, 'context', t('SecurityContext: it holds the Authentication.', 'SecurityContext: tiene adentro el Authentication.'));
    s += k.mono(432, 146, 'SecurityContext', 12, C.blue, 'start', 'font-weight="700"');
    s += k.bean('slot', 432, 152, 262, t('nobody yet', 'nadie todavía'), '', { state: 'ghost', h: 86, info: t('The Authentication: the principal and its authorities.', 'El Authentication: el principal y sus authorities.') });
    s += k.code('code', 385, 296, 340, 'WhoController.java', ['@GetMapping("/me")', 'Who me() {', '  who = SecurityContextHolder', '    .getContext().getAuthentication();', '  // its name and its authorities', '}'], {
      info: t('The controller, shortened. The lab shows the whole class.', 'El controller, abreviado. El laboratorio muestra la clase entera.'),
    });
    s += k.call(163, 175, 247, 175);
    s += k.line(293, 175, 381, 175, C.blue);
    s += k.line(555, 264, 555, 292, C.green);
    return s;
  },

  experiment: B('In the second scene, change what the request brings. Two of the three end in 401: does the same filter stop them?', 'En la segunda escena, cambiá lo que trae el request. Dos de los tres terminan en 401: ¿los frena el mismo filtro?'),

  lab: [
    {
      title: B('Nobody wrote a rule', 'Nadie escribió una regla'),
      text: B('In `pom.xml` look for the security starter, and check that `MemberController` asks nothing about who calls. The user of this lab comes from three properties, `spring.security.user.*`, at the top of the test: `ana`, with the password `club` and the role `MEMBER`. The experiment asks for `/members/1`, and for `/nothing`, an address that no controller answers.', 'En `pom.xml` buscá el starter de seguridad, y fijate que `MemberController` no pregunta nada sobre quién llama. El usuario de este laboratorio sale de tres propiedades, `spring.security.user.*`, arriba de todo en el test: `ana`, con la contraseña `club` y el rol `MEMBER`. El experimento pide `/members/1`, y también `/nothing`, una dirección que no atiende ningún controller.'),
      open: ['pom.xml', 'MemberController.java', 'SecurityBasicsTest.java'],
      predict: B('Without credentials, will `/nothing` answer 404, which is “it is not here”?', 'Sin credenciales, ¿`/nothing` va a contestar 404, que es «acá no está»?'),
      scene: 0,
      run: 'withoutCredentials',
      see: [T('No: 401 for both. The 404 appears only when Ana says who she is.', 'No: 401 para las dos. El 404 aparece recién cuando Ana dice quién es.', '/members/1, no credentials: 401', 'WWW-Authenticate: Basic realm="Realm"', '/nothing, no credentials: 401', '/nothing, as Ana: 404')],
      why: B('The filters are before the `DispatcherServlet`, which is the one that knows which addresses exist. Without credentials the request does not reach it. The header `WWW-Authenticate` says how to send them: `Basic`, a user and a password in each request.', 'Los filtros están antes del `DispatcherServlet`, que es el que sabe qué direcciones existen. Sin credenciales, el request no le llega. La cabecera `WWW-Authenticate` dice cómo mandarlas: `Basic`, un usuario y una contraseña en cada request.'),
      limit: B('It is what happens when nobody configures security. An application can leave addresses open. And no server is needed for it: `MockMvc` also goes through these filters, and gets the same 401.', 'Es lo que pasa cuando nadie configura la seguridad. Una aplicación puede dejar direcciones abiertas. Y no hace falta un servidor: `MockMvc` también pasa por estos filtros, y recibe el mismo 401.'),
    },
    {
      title: B('A password that nobody chose', 'Una contraseña que no eligió nadie'),
      text: B('This experiment starts the application twice, without the three properties: nobody said which users there are. Look in the output for the two lines that begin with `Using generated security password`.', 'Este experimento arranca la aplicación dos veces, sin las tres propiedades: nadie dijo qué usuarios hay. Buscá en la salida las dos líneas que empiezan con `Using generated security password`.'),
      open: ['SecurityBasicsTest.java'],
      predict: B('Will the password be the same in both startups?', '¿La contraseña va a ser la misma en los dos arranques?'),
      scene: 0,
      run: 'generatedPassword',
      see: [T('A user called `user`, and another password each time. Nobody else has yours.', 'Un usuario que se llama `user`, y otra contraseña cada vez. Las tuyas no son las de nadie más.', 'User: user', 'Did Boot make up its password? true', 'The same one in both startups? false')],
      why: B('So as not to leave the door open, Boot creates one user in memory, makes up its password and writes it in the log. If `spring.security.user.password` has a value, it uses that one and writes nothing.', 'Para no dejar la puerta abierta, Boot crea un usuario en memoria, inventa su contraseña y la escribe en el log. Si `spring.security.user.password` tiene un valor, usa ese y no escribe nada.'),
      limit: B('It is only for development: the log itself says so. A real application says where its users are.', 'Es solo para desarrollar: lo dice el mismo log. Una aplicación de verdad dice dónde están sus usuarios.'),
    },
    {
      title: B('The door, in the browser', 'La puerta, en el navegador'),
      text: B('Now the application stays running, also without the properties. Copy the password from the terminal, open `http://127.0.0.1:18100/me` in your browser and enter with the user `user`. Stop it with Ctrl+C when you finish.', 'Ahora la aplicación queda andando, también sin las propiedades. Copiá la contraseña de la terminal, abrí `http://127.0.0.1:18100/me` en tu navegador y entrá con el usuario `user`. Cuando termines, frenala con Ctrl+C.'),
      open: ['ClubApplication.java', 'WhoController.java'],
      predict: B('The experiment got a 401. What will your browser show?', 'El experimento recibió un 401. ¿Qué va a mostrar tu navegador?'),
      scene: 0,
      app: true,
      see: [
        T('The password is in the terminal, and changes in each startup. Do not be frightened by the first of these two lines: in this version of Spring Security that message comes out the wrong way round, and the next step shows that the chain has its filters.', 'La contraseña está en la terminal, y cambia en cada arranque. Que no te asuste la primera de estas dos líneas: en esta versión de Spring Security ese mensaje sale al revés, y el próximo paso muestra que la cadena tiene sus filtros.', 'INFO  DefaultSecurityFilterChain: Will not secure any request', "INFO  TomcatWebServer: Tomcat started on port(s): 18100 (http) with context path ''"),
        W('A form that nobody in the club wrote. When you enter, you arrive at the address that you had asked for: `{"name":"user","authorities":[]}`.', 'Un formulario que nadie del club escribió. Cuando entrás, llegás a la dirección que habías pedido: `{"name":"user","authorities":[]}`.', '/me', { text: 'Please sign in' }),
      ],
      why: B('The client says what it accepts. A browser asks for a page, and Boot sends it to one with a form; a program that does not ask for one gets the 401. The filter that makes that page is in the chain of the next step.', 'El cliente dice qué acepta. Un navegador pide una página, y Boot lo manda a una con un formulario; un programa que no la pide recibe el 401. El filtro que arma esa página está en la cadena del próximo paso.'),
      limit: B('Load the page again and it does not ask you anymore: the server remembers you in the session of your browser. The program of the experiments has no session, and sends the password in each request.', 'Recargá la página y ya no te pregunta: el servidor te recuerda en la sesión de tu navegador. El programa de los experimentos no tiene sesión, y manda la contraseña en cada request.'),
    },
    {
      title: B('The whole chain', 'La cadena entera'),
      text: B('The experiment asks the container for the bean `springSecurityFilterChain`, which is the `FilterChainProxy`, and lists the filters of its chain.', 'El experimento le pide al contenedor el bean `springSecurityFilterChain`, que es el `FilterChainProxy`, y lista los filtros de su cadena.'),
      open: ['SecurityBasicsTest.java'],
      predict: B('The one that reads the user and the password, and the one that decides if you pass: which one is last on the list?', 'El que lee el usuario y la contraseña, y el que decide si pasás: ¿cuál es el último de la lista?'),
      scene: 1,
      run: 'filterChain',
      see: [T(
        'One chain with 15 filters. You do not have to learn them: look for `BasicAuthenticationFilter`, and for the last one.',
        'Una cadena con 15 filtros. No hay que aprenderlos: buscá `BasicAuthenticationFilter`, y el último.',
        'Chains: 1',
        'WebAsyncManagerIntegrationFilter',
        'SecurityContextPersistenceFilter',
        'HeaderWriterFilter',
        'CsrfFilter',
        'LogoutFilter',
        'UsernamePasswordAuthenticationFilter',
        'DefaultLoginPageGeneratingFilter',
        'DefaultLogoutPageGeneratingFilter',
        'BasicAuthenticationFilter',
        'RequestCacheAwareFilter',
        'SecurityContextHolderAwareRequestFilter',
        'AnonymousAuthenticationFilter',
        'SessionManagementFilter',
        'ExceptionTranslationFilter',
        'FilterSecurityInterceptor',
      )],
      why: B('`FilterSecurityInterceptor` decides if you pass, and it goes last because it needs to know who you are. The ones that find it out go before. `UsernamePasswordAuthenticationFilter` reads the form; `BasicAuthenticationFilter`, the header.', '`FilterSecurityInterceptor` decide si pasás, y va último porque necesita saber quién sos. Los que lo averiguan van antes. `UsernamePasswordAuthenticationFilter` lee el formulario; `BasicAuthenticationFilter`, la cabecera.'),
      limit: B('This is the list for the configuration that Boot brings. Another configuration adds filters and takes others away.', 'Es la lista de esta configuración, la de Boot. Otra configuración agrega filtros y saca otros.'),
    },
    {
      title: B('The chain, under your breakpoint', 'La cadena, debajo de tu breakpoint'),
      text: B('Each filter calls the next one, so while the controller works they are all waiting. The experiment reads that stack of calls from inside a controller of its own, and prints six of its classes, the outermost first. In your IDE, put a breakpoint inside the method `me` of `WhoController` and run `whoAmI` with Debug.', 'Cada filtro llama al siguiente, así que mientras el controller trabaja están todos esperando. El experimento lee esa pila de llamadas desde adentro de un controller propio, e imprime seis de sus clases, la de más afuera primero. En tu IDE, poné un breakpoint adentro del método `me` de `WhoController` y corré `whoAmI` con Debug.'),
      open: ['WhoController.java', 'SecurityBasicsTest.java'],
      predict: B('Put them in order: `DispatcherServlet`, `FilterChainProxy`, `BasicAuthenticationFilter`, `DelegatingFilterProxy`.', 'Ponelos en orden: `DispatcherServlet`, `FilterChainProxy`, `BasicAuthenticationFilter`, `DelegatingFilterProxy`.'),
      scene: 1,
      run: 'stackOfARequest',
      see: [
        T('From the server to the controller.', 'Desde el servidor hasta el controller.', 'DelegatingFilterProxy', 'FilterChainProxy', 'BasicAuthenticationFilter', 'FilterSecurityInterceptor', 'DispatcherServlet', 'StackController'),
        I('The panel of the stack shows the same classes the other way around: `WhoController` above, and the filters below, among many more.', 'El panel de la pila muestra las mismas clases al revés: `WhoController` arriba, y los filtros abajo, entre muchas más.'),
      ],
      why: B('The server only knows its own filters, not the beans. `DelegatingFilterProxy` is the bridge: the server calls it, and it looks for the bean in the context and passes the request to it.', 'El servidor solo conoce sus propios filtros, no los beans. `DelegatingFilterProxy` es el puente: el servidor lo llama, y él busca el bean en el contexto y le pasa el request.'),
      limit: B('In spite of their names, these two are not the proxies that Spring puts around a bean to add something to it: they are filters that pass the work to another one.', 'A pesar de sus nombres, estos dos no son los proxies que Spring pone alrededor de un bean para agregarle algo: son filtros que le pasan el trabajo a otro.'),
    },
    {
      title: B('Two 401s that are not the same', 'Dos 401 que no son lo mismo'),
      text: B('Spring Security publishes an event when it refuses somebody. The experiment listens to them and writes down which filter was working at that moment, for two requests: one with a wrong password, and one with no credentials.', 'Spring Security publica un evento cuando rechaza a alguien. El experimento los escucha y anota qué filtro estaba trabajando en ese momento, para dos requests: uno con la contraseña mal, y uno sin credenciales.'),
      open: ['SecurityBasicsTest.java'],
      predict: B('Does the same filter say no to both?', '¿Les dice que no el mismo filtro?'),
      scene: 1,
      run: 'whoSaidNo',
      see: [T('Two different filters.', 'Dos filtros distintos.', 'Wrong password: 401, BasicAuthenticationFilter', 'No credentials: 401, FilterSecurityInterceptor')],
      why: B('With a wrong password, authentication fails and it ends there. With no credentials there is nothing to compare: the request goes on as anonymous until the end of the chain, and it is authorization that does not let it pass.', 'Con la contraseña mal, falla la autenticación y ahí termina. Sin credenciales no hay nada que comparar: el request sigue como anónimo hasta el final de la cadena, y es la autorización la que no lo deja pasar.'),
      limit: B('That is why an address can be open: if the rule lets anybody pass, the request without credentials arrives. Here the rule asks for somebody authenticated.', 'Por eso una dirección puede estar abierta: si la regla deja pasar a cualquiera, el request sin credenciales llega. Acá la regla pide alguien autenticado.'),
    },
    {
      title: B('Read who is calling', 'Leer quién llama'),
      text: B('Open `WhoController`: it asks the `SecurityContextHolder` for the current `Authentication`, and returns its name and its authorities. After the request, the experiment asks the same thing from the thread of the test.', 'Abrí `WhoController`: le pide al `SecurityContextHolder` el `Authentication` actual, y devuelve su nombre y sus authorities. Después del request, el experimento pregunta lo mismo desde el hilo del test.'),
      open: ['WhoController.java', 'SecurityBasicsTest.java'],
      predict: B('The test and the server are in the same process. Will the test find Ana too?', 'El test y el servidor están en el mismo proceso. ¿El test también va a encontrar a Ana?'),
      scene: 2,
      run: 'whoAmI',
      see: [T('The controller knows that it is Ana. In the thread of the test there is nobody.', 'El controller sabe que es Ana. En el hilo del test no hay nadie.', '{"name":"ana","authorities":["ROLE_MEMBER"]}', 'In the thread of the test: null')],
      why: B('By default the holder keeps one context for each thread. The filters filled the one for the thread that handled the request, which is a thread of the server.', 'Por defecto, el holder guarda un contexto por hilo. Los filtros llenaron el del hilo que atendió el request, que es un hilo del servidor.'),
      limit: B('The authority says that Ana is a member, and here nobody looks at it: the rule of Boot only asks for somebody authenticated.', 'La authority dice que Ana es socia, y acá no la mira nadie: la regla de Boot solo pide alguien autenticado.'),
      change: {
        text: B('In `SecurityBasicsTest`, in the properties of `ANA`, change the role to `TREASURER` and run it again.', 'En `SecurityBasicsTest`, en las propiedades de `ANA`, cambiá el rol a `TREASURER` y volvé a correr.'),
        result: B('It prints `ROLE_TREASURER`, and ends with `FAILED` because the assertion expects `ROLE_MEMBER`. `WhoController` did not change: it reads what the filter left.', 'Imprime `ROLE_TREASURER`, y termina con `FAILED` porque la aserción espera `ROLE_MEMBER`. `WhoController` no cambió: lee lo que dejó el filtro.'),
        covered: 'anotherUser',
      },
    },
  ],

  takeaway: B(
    'Authentication says who you are; authorization, what you may do; always in that order. Spring Security resolves both in a chain of filters, before the `DispatcherServlet`, and leaves who you are in the `SecurityContext`, where your code reads it. With only the starter, every address asks for credentials.',
    'La autenticación dice quién sos; la autorización, qué podés hacer; siempre en ese orden. Spring Security resuelve las dos en una cadena de filtros, antes del `DispatcherServlet`, y deja quién sos en el `SecurityContext`, donde lo lee tu código. Con solo el starter, toda dirección pide credenciales.',
  ),

  source: ['Spring Security 5.5 · Servlet Security: The Big Picture', 'https://docs.spring.io/spring-security/site/docs/5.5.x/reference/html5/#servlet-architecture'],

  changed: {
    since: '6.0',
    text: B('In Spring Security 6.0, which comes with Spring Boot 3.0, `AuthorizationFilter` is the last filter of this chain, instead of `FilterSecurityInterceptor`, and `SecurityContextHolderFilter` replaces `SecurityContextPersistenceFilter`. `SessionManagementFilter` is no longer there, and the first one is now `DisableEncodeUrlFilter`.', 'En Spring Security 6.0, la de Spring Boot 3.0, el último filtro de esta cadena es `AuthorizationFilter`, en lugar de `FilterSecurityInterceptor`, y `SecurityContextHolderFilter` reemplaza a `SecurityContextPersistenceFilter`. `SessionManagementFilter` ya no está, y el primero ahora es `DisableEncodeUrlFilter`.'),
    source: ['Spring Security 6.0 · Architecture', 'https://docs.enterprise.spring.io/spring-security/reference/6.0/servlet/architecture.html'],
  },

  terms: [
    {
      id: 'authentication',
      short: B('To find out who is calling, and check it: for example, with a user and a password.', 'Averiguar quién llama, y comprobarlo: por ejemplo, con un usuario y una contraseña.'),
      more: B('The result is an object of the type `Authentication`. It has the principal, who it is, and the authorities, what was granted to it; a role is an authority that begins with `ROLE_`.', 'El resultado es un objeto del tipo `Authentication`. Tiene el principal, quién es, y las authorities, lo que se le concedió; un rol es una authority que empieza con `ROLE_`.'),
      match: { en: ['authentication'], es: ['autenticación'] },
      see: ['authorization', 'security-context'],
      scene: 1,
    },
    {
      id: 'authorization',
      short: B('To decide if somebody may do what they ask for. It comes after authentication.', 'Decidir si alguien puede hacer lo que pide. Viene después de la autenticación.'),
      more: B('It does not look at the password: it compares a rule with who is calling. With only the starter there is one rule, that whoever calls is authenticated.', 'No mira la contraseña: compara una regla con quién llama. Con solo el starter hay una regla, que quien llama esté autenticado.'),
      match: { en: ['authorization'], es: ['autorización'] },
      see: ['authentication'],
      scene: 1,
    },
    {
      id: 'filter',
      short: B('An object that the web server calls before the servlet. It can let the request go on, change it, or answer it itself.', 'Un objeto al que el servidor web llama antes que al servlet. Puede dejar seguir el request, cambiarlo, o contestarlo él mismo.'),
      more: B('Like the servlet, it is a standard of Java. Several filters make a chain, and their order matters: each one sees only what the ones before it let through.', 'Como el servlet, es un estándar de Java. Varios filtros forman una cadena, y su orden importa: cada uno ve solo lo que dejaron pasar los anteriores.'),
      match: { en: ['filter', 'filters'], es: ['filtro', 'filtros'] },
      see: ['servlet', 'security-filter-chain'],
      scene: 0,
    },
    {
      id: 'security-filter-chain',
      term: B('SecurityFilterChain', 'SecurityFilterChain'),
      short: B('The list, with its order, of the filters of Spring Security that a request goes through.', 'La lista, con su orden, de los filtros de Spring Security por los que pasa un request.'),
      more: B('The server calls a `DelegatingFilterProxy`; this one, the bean `FilterChainProxy`; and that one chooses the chain that corresponds to the request. There can be more than one chain.', 'El servidor llama a un `DelegatingFilterProxy`; este, al bean `FilterChainProxy`; y ese elige la cadena que le toca al request. Puede haber más de una cadena.'),
      match: { en: ['SecurityFilterChain'], es: ['SecurityFilterChain'] },
      see: ['filter'],
      scene: 1,
    },
    {
      id: 'security-context',
      short: B('Where Spring Security leaves who is authenticated while a request is being handled. You reach it with `SecurityContextHolder.getContext()`.', 'Donde Spring Security deja quién está autenticado mientras se atiende un request. Se llega con `SecurityContextHolder.getContext()`.'),
      more: B('By default there is one for each thread, and the `FilterChainProxy` empties it when the request ends. It is not the context of the container: they only share the word.', 'Por defecto hay uno por hilo, y el `FilterChainProxy` lo vacía cuando termina el request. No es el contexto del contenedor: solo comparten la palabra.'),
      match: { en: ['SecurityContext', 'security context'], es: ['SecurityContext', 'contexto de seguridad'] },
      see: ['authentication'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('Bruno sends his user and his correct password, and asks for something that only an administrator may do. The answer is no. Which step said it?', 'Bruno manda su usuario y su contraseña correcta, y pide algo que solo puede hacer un administrador. La respuesta es no. ¿Qué paso lo dijo?'),
      [
        B('Authentication, because his password is not enough for that', 'La autenticación, porque su contraseña no alcanza para eso'),
        B('Authentication, because for that address Bruno is anonymous', 'La autenticación, porque para esa dirección Bruno es anónimo'),
        B('Authorization, because it knows who he is and he may not', 'La autorización, porque sabe quién es y él no puede'),
      ],
      2,
      B('Authentication went well: he is Bruno. Then authorization compared the rule of that address with what Bruno was granted, and he did not meet it.', 'La autenticación salió bien: es Bruno. Después la autorización comparó la regla de esa dirección con lo que Bruno tiene concedido, y no la cumple.'),
      [
        B('A password only proves who you are. It is right or wrong, the same for every address.', 'Una contraseña solo prueba quién sos. Está bien o está mal, igual para todas las direcciones.'),
        B('Anonymous is a request without credentials. Bruno sent his, and they were right.', 'Anónimo es un request sin credenciales. Bruno mandó las suyas, y estaban bien.'),
        null,
      ],
      tip(
        2,
        at('At the airport they look at your passport, and at your face. It is you: go on.', 'En el aeropuerto te miran el pasaporte, y la cara. Sos vos: adelante.', { pass: P.B(50, 65, 210, 76, ['passport control', 'control de pasaportes'], 'ok', ['yes, it is you', 'sí, sos vos']) }),
        at('You arrive at gate 7, and your boarding pass says gate 4. They do not let you board.', 'Llegás a la puerta 7, y tu tarjeta de embarque dice puerta 4. No te dejan subir.', { a: P.A(266, 103, 370, 103), gate: P.B(380, 65, 210, 76, ['gate 7', 'puerta 7'], 'bad', ['your pass says 4', 'tu tarjeta dice 4']), ...P.Q(['Do they doubt who you are?', '¿Dudan de quién sos?'], 'hot', 190) }),
        at('No: they know, and that plane is not yours. The passport is authentication, and the gate is authorization.', 'No: lo saben, y ese avión no es el tuyo. El pasaporte es la autenticación, y la puerta es la autorización.', { pass: P.B(50, 65, 210, 76, ['authentication', 'autenticación'], 'ok', ['who you are', 'quién sos']), gate: P.B(380, 65, 210, 76, ['authorization', 'autorización'], 'ok', ['what you may do', 'qué podés hacer']), ...P.Q(['two questions, in this order', 'dos preguntas, en este orden'], 'ok', 190) }),
      ),
    ),
    Q(
      B('An application has the security starter and no configuration. A program asks for `/members/1` without credentials and gets a 401. What did `MemberController` do?', 'Una aplicación tiene el starter de seguridad y ninguna configuración. Un programa pide `/members/1` sin credenciales y recibe un 401. ¿Qué hizo `MemberController`?'),
      [
        B('It looked for the member, and a filter then threw away the answer', 'Buscó al socio, y después un filtro descartó la response'),
        B('Nothing, because a filter answered before it was called', 'Nada, porque un filtro contestó antes de que lo llamaran'),
        B('It saw that the security context was empty, and returned the 401', 'Vio que el contexto de seguridad estaba vacío, y devolvió el 401'),
      ],
      1,
      B('The filters are in front of the `DispatcherServlet`, and it is the one that calls the controllers. That is why in the lab even an address that does not exist answered 401.', 'Los filtros están delante del `DispatcherServlet`, y es él quien llama a los controllers. Por eso en el laboratorio hasta una dirección que no existe contestó 401.'),
      [
        B('Then an order to delete would delete, and refuse later. The decision is taken on the way in, not on the way out.', 'Así, un request para borrar borraría, y recién después lo rechazarían. La decisión se toma a la ida, no a la vuelta.'),
        null,
        B('Open its code: it does not mention security. The club did not have to touch it for the door to close.', 'Abrí su código: no menciona la seguridad. El club no tuvo que tocarlo para que la puerta se cerrara.'),
      ],
      tip(
        2,
        at('An office on the third floor. On the ground floor there is a porter, who asks everybody for a document.', 'Una oficina en el tercer piso. En la planta baja hay un portero, que le pide el documento a todo el mundo.', { office: P.B(380, 40, 200, 50, ['third floor', 'tercer piso'], '', ['the office', 'la oficina']), porter: P.B(60, 105, 200, 50, ['ground floor', 'planta baja'], 'hot', ['the porter', 'el portero']), a: P.A(266, 120, 374, 75) }),
        at('Somebody comes without a document, and leaves the way they came.', 'Llega alguien sin documento, y se va por donde vino.', { visit: P.R(60, 160, ['no document', 'sin documento'], 'bad', 110), a: null, ...P.Q(['What do they know on the third floor?', '¿Qué saben en el tercer piso?'], 'hot', 208) }),
        at('Nothing: nobody rang their bell. The porter is the chain of filters, and the office is your controller.', 'Nada: nadie les tocó el timbre. El portero es la cadena de filtros, y la oficina es tu controller.', { office: P.B(380, 40, 200, 50, 'controller', 'dim', ['nobody called it', 'nadie lo llamó']), porter: P.B(60, 105, 200, 50, ['filters', 'filtros'], 'ok', '401'), ...P.Q(['it is answered before', 'se contesta antes'], 'ok', 208) }),
      ),
    ),
    Q(
      B('A controller needs the name of whoever made the request, who already entered with user and password. Where does it get it from?', 'Un controller necesita el nombre de quien hizo el request, que ya entró con usuario y contraseña. ¿De dónde lo saca?'),
      [
        B('From the security context, where a filter left it', 'Del contexto de seguridad, donde lo dejó un filtro'),
        B('From the request, after comparing the password again', 'Del request, después de comparar otra vez la contraseña'),
        B('From the container, which has a bean for each user who entered', 'Del contenedor, que tiene un bean por cada usuario que entró'),
      ],
      0,
      B('The filter that authenticated left an `Authentication` in the `SecurityContext`, and any code of that same thread reads it with `SecurityContextHolder`.', 'El filtro que autenticó dejó un `Authentication` en el `SecurityContext`, y cualquier código de ese mismo hilo lo lee con `SecurityContextHolder`.'),
      [
        null,
        B('Comparing was the work of the filter. `WhoController` answers the name and does not see a password.', 'Comparar fue trabajo del filtro. `WhoController` contesta el nombre y no ve ninguna contraseña.'),
        B('The beans are created at startup, and those who enter change with each request. It is written down for each thread.', 'Los beans se crean al arrancar, y quien entra cambia con cada request. Eso se anota por hilo.'),
      ],
      tip(
        2,
        at('At the entrance of the club party they look at your ticket and put a wristband on you.', 'En la entrada de la fiesta del club te miran la entrada y te ponen una pulsera.', { door: P.B(40, 65, 170, 70, ['entrance', 'la puerta'], 'hot', ['looks at the ticket', 'mira la entrada']), you: P.R(265, 87, ['wristband', 'pulsera'], 'gold', 90), a: P.A(216, 100, 258, 100) }),
        at('Inside, at the bar, you ask for a drink.', 'Adentro, en la barra, pedís algo para tomar.', { bar: P.B(430, 65, 170, 70, ['bar', 'la barra'], '', ['what does it look at?', '¿qué mira?']), b: P.A(361, 100, 424, 100), ...P.Q(['Do they ask you for the ticket again?', '¿Te piden la entrada otra vez?'], 'hot', 190) }),
        at('They look at the wristband. The entrance is the filter, the wristband is the security context, and the bar is your controller.', 'Miran la pulsera. La puerta es el filtro, la pulsera es el contexto de seguridad, y la barra es tu controller.', { door: P.B(40, 65, 170, 70, ['the filter', 'el filtro'], 'ok', ['checks once', 'comprueba una vez']), you: P.R(265, 87, 'Ana', 'ok', 90), bar: P.B(430, 65, 170, 70, 'controller', 'ok', ['reads', 'lee']), ...P.Q(['checked once, read many times', 'se comprueba una vez, se lee muchas'], 'ok', 190) }),
      ),
    ),
  ],
}));

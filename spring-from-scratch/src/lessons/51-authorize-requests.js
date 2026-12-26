/* 51 Authorizing requests: a list of rules, read from top to bottom. The first one that matches the
   request decides, alone. If it does not let the request in, 401 says that nobody knows who it is,
   and 403 that the user is known and may not. */
SPRING_LESSON('authorize-requests', ({ B, M, F, Q, T, tip, at, P }) => ({
  intro: B('A list of rules for the requests. The first one that matches decides.', 'Una lista de reglas para los requests. Decide la primera que coincide.'),

  scenes: [
    F(
      B('Down the list, until the first match', 'Lista abajo, hasta la primera que coincide'),
      [
        M('The club writes four rules. Each one says two things: which requests it is for, and what it asks of whoever sends them.', 'El club escribe cuatro reglas. Cada una dice dos cosas: para qué requests es, y qué le pide a quien los manda.', { mark: ['r1', 'r2', 'r3', 'r4'], at: 'r2' }),
        M('Ana asks for the list of members. The first rule is for another path, and the second one for another verb: they do not match, and the request goes on down.', 'Ana pide la lista de socios. La primera regla es para otro camino, y la segunda para otro verbo: no coinciden, y el request sigue bajando.', { go: ['GET /members', 'ana', 'r2', 'purple'], add: [['chip', 488, 128, 'no', 'sky'], ['chip', 488, 182, 'no', 'sky']], at: 'r2' }),
        M('The third one is for `/members/**`, that path and everything below it. It matches, and the search ends here.', 'La tercera es para `/members/**`, ese camino y todo lo que cuelga de él. Coincide, y la búsqueda termina acá.', { go: ['GET /members', 'r2', 'r3', 'purple'], add: [['chip', 488, 236, B('yes', 'sí'), 'mint']], mark: ['r3'], at: 'r3' }),
        M('The fourth one would also match, and it asks for less: any user. But nobody reads it: the third one decides alone, and it asks for a role.', 'La cuarta también coincidiría, y pide menos: un usuario cualquiera. Pero nadie la lee: decide la tercera sola, y pide un rol.', { add: [['chip', 488, 290, '-', 'amber']], mark: ['r4'], at: 'r4' }),
      ],
      B('One rule decides each request: the first one that matches. The rules do not add up, and the strictest one does not win. A request that no rule matches is not protected by this list; that is why the last rule is for all the rest.', 'A cada request lo decide una sola regla: la primera que coincide. Las reglas no se suman, y no gana la más estricta. A un request que no coincide con ninguna esta lista no lo protege; por eso la última regla es para todo el resto.'),
    ),
    F(
      B('Two ways of saying no', 'Dos maneras de decir que no'),
      [
        M('The third rule asks for the role `TREASURER` or `ADMIN`. The first request comes with no user and no password. The filter does not know who it is, and the answer is 401: say who you are.', 'La tercera regla pide el rol `TREASURER` o `ADMIN`. El primer request llega sin usuario ni contraseña. El filtro no sabe quién es, y la response es 401: decí quién sos.', { go: ['GET /members', 'nobody', 'gate', 'red'], add: [['pill', 222, 178, 140, B('401: who are you?', '401: ¿quién sos?'), 'fail']], mark: ['nobody'], at: 'nobody' }),
        M('The second one is from Ana, with the right password. Now the filter knows who it is, and also that the role is another one. The answer is 403: I know who you are, and you may not.', 'El segundo es de Ana, con la contraseña correcta. Ahora el filtro sabe quién es, y también que el rol es otro. La response es 403: sé quién sos, y no podés.', { go: ['GET /members', 'ana', 'gate', 'red'], add: [['pill', 222, 234, 140, B('403: you may not', '403: no podés'), 'fail']], mark: ['ana'], at: 'ana' }),
        M('The third one is from Bruno, who has `ROLE_TREASURER`. `hasAnyRole` puts that `ROLE_` in front by itself, so it matches. The request goes through to the `DispatcherServlet`, which calls the controller.', 'El tercero es de Bruno, que tiene `ROLE_TREASURER`. `hasAnyRole` agrega por su cuenta ese `ROLE_`, y por eso coincide. El request pasa al `DispatcherServlet`, que llama al controller.', { go: ['GET /members', 'bruno', 'members', 'purple'], add: [['call', 418, 286, 556, 204], ['call', 639, 220, 639, 251], ['pill', 222, 290, 140, B('200: the list', '200: la lista'), 'mint']], mark: ['rule', 'bruno'], at: 'members' }),
      ],
      B('A 401 can be solved by sending credentials. A 403 cannot: with the same user, the answer will be the same until a rule or a role changes.', 'Un 401 se puede resolver mandando credenciales. Un 403 no: con el mismo usuario, la response va a ser la misma hasta que cambie una regla o un rol.'),
    ),
    F(
      B('The same rules, in another order', 'Las mismas reglas, en otro orden'),
      [
        M('Somebody moved the general rule to the top. Its path is `/**`: any request matches it.', 'Alguien pasó la regla general arriba de todo. Su camino es `/**`: cualquier request coincide con ella.', { mark: ['r1'], at: 'r1' }),
        M('Ana asks for the members again. The first rule already matches, and it only asks for a user who signed in. That is enough: the list of members goes out.', 'Ana pide otra vez los socios. Ya coincide la primera regla, y solo pide un usuario autenticado. Alcanza: la lista de socios sale.', { go: ['GET /members', 'ana', 'members', 'purple'], add: [['chip', 488, 128, B('yes', 'sí'), 'mint'], ['pill', 563, 190, 152, B('200: the list', '200: la lista'), 'fail']], mark: ['r1'], at: 'members' }),
        M('The rule that asked for a role is still written, in the fourth place. It is right, and it protects nothing: no request reaches it.', 'La regla que pedía un rol sigue escrita, en el cuarto lugar. Está bien, y no protege nada: no le llega ningún request.', { add: [['chip', 488, 182, '-', 'amber'], ['chip', 488, 236, '-', 'amber'], ['chip', 488, 290, '-', 'amber']], mark: ['r4'], at: 'r4' }),
        M('And what was open closed: whoever looks at the bookings without signing in also stops at the first rule, and gets a 401.', 'Y lo que estaba abierto se cerró: quien mira las reservas sin autenticarse también se queda en la primera regla, y recibe un 401.', { go: ['GET /bookings', 'nobody', 'r1', 'red'], add: [['pill', 45, 276, 130, B('401', '401'), 'fail']], mark: ['r2'], at: 'nobody' }),
      ],
      B('Write the particular rules first and the general one last. If the general one is `anyRequest()`, Spring Security accepts no rule after it and the application does not start. With `/**` it says nothing.', 'Escribí primero las reglas particulares y al final la general. Si la general es `anyRequest()`, Spring Security no acepta ninguna regla después y la aplicación no arranca. Con `/**` no dice nada.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('The first rule that matches decides, alone.', 'La primera regla que coincide decide, sola.'),
      t('401: who are you? 403: you may not.', '401: ¿quién sos? 403: no podés.'),
      t('The general rule first: the others are never read.', 'La general primero: las otras no se leen nunca.'),
    ];
    const order = step === 2 ? k.value('order', 'general') : 'particular';
    const claim = step === 2 && order === 'particular' ? t('The general rule last: each one has its turn.', 'La general al final: a cada una le llega su turno.') : claims[step];
    let s = k.heading(t('AUTHORIZING REQUESTS', 'AUTORIZAR REQUESTS'), claim) + k.moment('call');

    const members = (y) => k.bean('members', 559, y, 160, 'memberController', 'GET /members', { info: t('The controller of the members. It does not know that there are rules.', 'El controller de los socios. No sabe que hay reglas.') });

    if (step === 1) {
      s += k.object('rule', 280, 92, 230, '/members/**', 'hasAnyRole("TREASURER","ADMIN")', { h: 42, tag: '3', info: t('The rule that decides this request. hasAnyRole looks for ROLE_TREASURER or ROLE_ADMIN among what the user has.', 'La regla que decide este request. hasAnyRole busca ROLE_TREASURER o ROLE_ADMIN entre lo que tiene el usuario.') });
      s += k.line(395, 136, 395, 147, C.orange);
      s += k.caller('nobody', 35, 152, 175, 'nobody', t('no credentials', 'sin credenciales'), { h: 44, info: t('A request without user or password.', 'Un request sin usuario ni contraseña.') });
      s += k.caller('ana', 35, 208, 175, 'Ana', 'ROLE_MEMBER', { h: 44, info: t('A known user, with the role of the members.', 'Un usuario conocido, con el rol de los socios.') });
      s += k.caller('bruno', 35, 264, 175, 'Bruno', 'ROLE_TREASURER', { h: 44, info: t('A known user, with the role of the treasurer.', 'Un usuario conocido, con el rol de tesorero.') });
      s += k.gate('gate', 375, 150, 172, 'FilterSecurityInterceptor', { info: t('The filter that reads the rules, almost at the end of the chain. When it says no, the request does not reach any controller.', 'El filtro que lee las reglas, casi al final de la cadena. Cuando dice que no, el request no llega a ningún controller.') });
      s += k.call(214, 174, 371, 174);
      s += k.call(214, 230, 371, 230);
      s += k.call(214, 286, 371, 286);
      s += k.container('container', 553, 150, 172, 172);
      s += k.bean('servlet', 559, 174, 160, 'DispatcherServlet', '', { h: 44, info: t('It receives only what the filter lets through.', 'Recibe solo lo que deja pasar el filtro.') });
      s += members(254);
      return s;
    }

    const list = [
      ['GET /bookings', 'permitAll()', t('Anybody may look at the bookings, also without signing in.', 'Cualquiera puede mirar las reservas, también sin autenticarse.')],
      ['DELETE /bookings/**', 'hasRole("ADMIN")', t('Only for the verb DELETE: the other verbs on that path go on down.', 'Solo para el verbo DELETE: los demás verbos sobre ese camino siguen bajando.')],
      ['/members/**', 'hasAnyRole("TREASURER","ADMIN")', t('For any verb: the rule does not name one.', 'Para cualquier verbo: la regla no nombra ninguno.')],
    ];
    const general = [step === 2 ? '/**' : 'anyRequest()', 'authenticated()', t('The general rule: any request, from any user who signed in.', 'La regla general: cualquier request, de cualquier usuario autenticado.')];
    const rules = order === 'general' ? [general, ...list] : [...list, general];
    s += k.zone(240, 90, 292, 244, t('THE RULES, FROM TOP TO BOTTOM', 'LAS REGLAS, DE ARRIBA ABAJO'));
    rules.forEach(([name, asks, info], i) => {
      s += k.object('r' + (i + 1), 254, 118 + 54 * i, 228, name, asks, { h: 42, tag: String(i + 1), info });
    });
    s += k.container('container', 553, 108, 172, 226);
    s += members(130);
    s += k.bean('bookings', 559, 262, 160, 'bookingController', 'GET, POST, DELETE...', { info: t('The controller of the bookings. It does not know that there are rules.', 'El controller de las reservas. No sabe que hay reglas.') });

    // Where a request stops: "no" until its rule, and nobody reads the ones after it.
    const stops = (n) => {
      for (let i = 1; i <= 4; i++) s += k.chip(488, 74 + 54 * i, i < n ? 'no' : i === n ? t('yes', 'sí') : '-', i < n ? C.sky : i === n ? C.mint : C.amber);
    };

    if (step === 0) {
      const asked = k.value('request', 'members');
      const [verb, n] = { members: ['GET /members', 3], list: ['GET /bookings', 1], remove: ['DELETE /bookings/2', 2], one: ['GET /bookings/1', 4] }[asked];
      s += k.caller('ana', 35, 114, 170, 'Ana', verb, { info: t('A user with the role MEMBER.', 'Un usuario con el rol MEMBER.') });
      s += k.call(120, 168, 120, 326);
      s += k.txt(132, 252, t('down the list', 'lista abajo'), 12, C.purple);
      if (asked !== 'members') {
        stops(n);
        s += k.txt(240, 362, t(`Rule ${n} decides.`, `Decide la regla ${n}.`), 14, C.ink);
      }
      k.toggle('request', 'What Ana asks for', 'Qué pide Ana', [['members', 'GET /members', 'GET /members'], ['list', 'GET /bookings', 'GET /bookings'], ['remove', 'DELETE /bookings/2', 'DELETE /bookings/2'], ['one', 'GET /bookings/1', 'GET /bookings/1']], asked);
      return s;
    }

    s += k.caller('ana', 35, 114, 170, 'Ana', 'GET /members', { info: t('A user with the role MEMBER.', 'Un usuario con el rol MEMBER.') });
    s += k.caller('nobody', 35, 222, 170, 'nobody', 'GET /bookings', { info: t('A request without user or password.', 'Un request sin usuario ni contraseña.') });
    s += k.call(209, 139, 236, 139);
    s += k.call(209, 247, 236, 247);
    if (order === 'particular') {
      stops(3);
      s += k.pill(45, 168, 130, '403', C.mint);
      s += k.pill(45, 276, 130, '200', C.mint);
      s += k.txt(240, 362, t('Ana stops at rule 3, and nobody at rule 1.', 'Ana se queda en la regla 3, y nobody en la 1.'), 14, C.ink);
    }
    k.toggle('order', 'The rule /**', 'La regla /**', [['general', 'first', 'primera'], ['particular', 'last', 'última']], order);
    return s;
  },

  experiment: B('In the first scene, change what Ana asks for: which rule decides each time? In the third one, put the rule `/**` last and look at who gets in.', 'En la primera escena, cambiá lo que pide Ana: ¿qué regla decide cada vez? En la tercera, poné última la regla `/**` y mirá quién entra.'),

  lab: [
    {
      title: B('Open, or for whoever signed in', 'Abierto, o para quien se autenticó'),
      text: B('Open `SecurityConfig` and read its four rules, after `authorizeRequests`. The one that ends in `permitAll` lets everybody through; `authenticated` asks for a user, with any role. In this lab the users are `ana`, `bruno` and `carla`, and the password of the three is `club`; `nobody` is a request without credentials.', 'Abrí `SecurityConfig` y leé sus cuatro reglas, después de `authorizeRequests`. La que termina en `permitAll` deja pasar a todos; `authenticated` pide un usuario, con cualquier rol. En este laboratorio los usuarios son `ana`, `bruno` y `carla`, y la contraseña de los tres es `club`; `nobody` es un request sin credenciales.'),
      open: ['SecurityConfig.java', 'ClubUsers.java', 'AuthorizeRequestsTest.java'],
      predict: B('`GET /bookings` is open. Is `GET /bookings/1` open too?', '`GET /bookings` está abierto. ¿`GET /bookings/1` también?'),
      scene: 0,
      run: 'openOrSignedIn',
      see: [T('The list is open; one booking is not.', 'La lista está abierta; una reserva, no.', 'nobody GET /bookings: 200', 'nobody GET /bookings/1: 401', 'ana GET /bookings/1: 200')],
      why: B('The first rule is for the path `/bookings`, with nothing after it. `/bookings/1` does not match it or the next two, and reaches `anyRequest()`, which asks for a user.', 'La primera regla es para el camino `/bookings`, sin nada después. `/bookings/1` no coincide con ella ni con las dos que siguen, y llega a `anyRequest()`, que pide un usuario.'),
      limit: B('`authenticated` says nothing about whose booking it is: Ana can read the bookings of Carla too. A rule by path does not look at the data.', '`authenticated` no dice nada de quién es la reserva: Ana también puede leer las de Carla. Una regla por camino no mira los datos.'),
    },
    {
      title: B('Four callers, the same request', 'Cuatro que piden lo mismo'),
      text: B('In `ClubUsers`, look at the role of each user. In `SecurityConfig`, look for the rule of `/members/**`: `hasAnyRole` accepts any of the roles that it names, and `hasRole` only one.', 'En `ClubUsers`, mirá el rol de cada usuario. En `SecurityConfig`, buscá la regla de `/members/**`: `hasAnyRole` acepta cualquiera de los roles que nombra, y `hasRole` uno solo.'),
      open: ['SecurityConfig.java', 'ClubUsers.java'],
      predict: B('Two of the four stay out. Will they get the same status?', 'Dos de los cuatro quedan afuera. ¿Van a recibir el mismo código?'),
      scene: 1,
      run: 'byRole',
      see: [T('Two ways of staying out, and two of getting in.', 'Dos maneras de quedar afuera, y dos de entrar.', 'nobody GET /members: 401', 'ana GET /members: 403', 'bruno GET /members: 200', 'carla GET /members: 200')],
      why: B('In both cases the rule says no. Then another filter, the `ExceptionTranslationFilter`, looks at who was asking: if nobody signed in, it asks for credentials, 401; if there is a known user, it denies access, 403.', 'En los dos casos la regla dice que no. Después otro filtro, el `ExceptionTranslationFilter`, mira quién pedía: si no se autenticó nadie, pide credenciales, 401; si hay un usuario conocido, niega el acceso, 403.'),
      limit: B('This 401 comes from this configuration, with `httpBasic()`. With a login form, a browser that did not sign in is sent to the login page.', 'El 401 es de esta configuración, con `httpBasic()`. Con un formulario de login, a un navegador sin autenticar se lo manda a la página de login.'),
    },
    {
      title: B('One path, two verbs', 'Un camino, dos verbos'),
      text: B('The rule of `DELETE` names its verb: Ana can create a booking and read it, and then tries to delete it. `csrf().disable()` turns off the protection against CSRF, requests that a page of another site sends through your browser; the documentation suggests turning it off for a service that no browser uses. Without that line, a filter refuses this `POST` with a 403, before anybody reads the password. But Ana receives a 401: the server looks for its error page, `/error`, and your last rule asks for a user there too.', 'La regla de `DELETE` nombra su verbo: Ana puede crear una reserva y leerla, y después prueba borrarla. `csrf().disable()` apaga la protección contra CSRF, los requests que una página de otro sitio manda por tu navegador; la documentación sugiere apagarla en un servicio que no usa ningún navegador. Sin esa línea, un filtro rechaza este `POST` con un 403, antes de que nadie lea la contraseña. Pero a Ana le llega un 401: el servidor busca su página de error, `/error`, y tu última regla también ahí pide un usuario.'),
      open: ['SecurityConfig.java', 'BookingController.java'],
      predict: B('It is the booking that Ana has just created. Can Ana delete it?', 'Es la reserva que Ana acaba de crear. ¿La puede borrar?'),
      scene: 0,
      run: 'byVerb',
      see: [T('Only Carla, who has the role `ADMIN`, deletes it.', 'La borra solo Carla, que tiene el rol `ADMIN`.', 'ana POST /bookings: 201', 'ana GET /bookings/3: 200', 'ana DELETE /bookings/3: 403', 'carla DELETE /bookings/3: 204')],
      why: B('The `POST` and the `GET` do not match the rule of `DELETE`, and go down to `anyRequest()`. The `DELETE` matches it, and it asks for `ADMIN`.', 'El `POST` y el `GET` no coinciden con la regla de `DELETE`, y bajan hasta `anyRequest()`. El `DELETE` sí coincide, y ella pide `ADMIN`.'),
      limit: B('`ADMIN` is not above the other roles: here each rule names all the roles that it accepts. If it named only `TREASURER`, Carla would stay out.', '`ADMIN` no está por encima de los otros roles: acá cada regla nombra todos los que acepta. Si nombrara solo `TREASURER`, Carla quedaría afuera.'),
    },
    {
      title: B('The general rule, first', 'La regla general, primero'),
      text: B('At the end of the test class, look at `GeneralFirst`: it has the same rules, with the general one at the top and written as `/**`. The experiment starts the club with that list.', 'Al final de la clase de test, mirá `GeneralFirst`: tiene las mismas reglas, con la general arriba y escrita como `/**`. El experimento arranca el club con esa lista.'),
      open: ['AuthorizeRequestsTest.java', 'SecurityConfig.java'],
      predict: B('Ana asks for the members, and then to delete the booking 2. And `nobody` asks for the bookings. What does each one get?', 'Ana pide los socios, y después borrar la reserva 2. Y `nobody` pide las reservas. ¿Qué recibe cada uno?'),
      scene: 2,
      run: 'generalFirst',
      see: [T('What asked for a role is open to Ana, and what was open is closed.', 'Lo que pedía un rol quedó abierto para Ana, y lo que estaba abierto se cerró.', 'ana GET /members: 200', 'ana DELETE /bookings/2: 204', 'nobody GET /bookings: 401')],
      why: B('`/**` matches the three requests, so the first rule decides all of them. The other three are written, and none of them is ever read.', '`/**` coincide con los tres requests, así que los decide a todos la primera regla. Las otras tres están escritas, y ninguna se lee nunca.'),
      limit: B('The application started without a warning. That a rule is in the list does not prove that it works: a request that should stay out does.', 'La aplicación arrancó sin un aviso. Que una regla esté en la lista no prueba que funcione: lo prueba un request que tiene que quedar afuera.'),
      change: {
        text: B('Now in `SecurityConfig`: move `.anyRequest().authenticated()` to the first place of the list, leave the `;` at the end of the last rule, and run `openOrSignedIn`.', 'Ahora en `SecurityConfig`: pasá `.anyRequest().authenticated()` al primer lugar de la lista, dejá el `;` al final de la última regla, y corré `openOrSignedIn`.'),
        result: B('It ends with `FAILED`, and its message has the reason: `Can\'t configure mvcMatchers after anyRequest`. The application does not even start. Put the rule back in its place before you go on.', 'Termina con `FAILED`, y su mensaje trae el motivo: `Can\'t configure mvcMatchers after anyRequest`. La aplicación ni siquiera arranca. Volvé a poner la regla en su lugar antes de seguir.'),
        covered: 'anyRequestFirst',
      },
    },
    {
      title: B('A slash at the end', 'Una barra al final'),
      text: B('Look at `WithAntMatchers` and `WithMvcMatchers`, in the test class. Both protect the path `/members`, and leave the rest to `anyRequest().authenticated()`. What changes is the method that says which requests the rule is for: `antMatchers` or `mvcMatchers`. The experiment asks for `/members` and for `/members/`.', 'Mirá `WithAntMatchers` y `WithMvcMatchers`, en la clase de test. Las dos protegen el camino `/members`, y le dejan el resto a `anyRequest().authenticated()`. Cambia el método que dice para qué requests es la regla: `antMatchers` o `mvcMatchers`. El experimento pide `/members` y `/members/`.'),
      open: ['AuthorizeRequestsTest.java', 'MemberController.java'],
      predict: B('Ana does not have the role. In which of the four requests does Ana get in?', 'Ana no tiene el rol. ¿En cuál de los cuatro requests entra?'),
      scene: 0,
      run: 'trailingSlash',
      see: [T('With `antMatchers`, one character is enough to get in.', 'Con `antMatchers`, alcanza un carácter para entrar.', 'antMatchers("/members")', 'ana GET /members: 403', 'ana GET /members/: 200', 'mvcMatchers("/members")', 'ana GET /members: 403', 'ana GET /members/: 403')],
      why: B('`antMatchers` compares the path with the pattern as it is written: `/members/` is another one, and the request goes down to the general rule. But Spring MVC, in this version, takes it to the same method. `mvcMatchers` compares as Spring MVC does, so both agree.', '`antMatchers` compara el camino con el patrón tal como está escrito: `/members/` es otro, y el request baja hasta la regla general. Pero Spring MVC, en esta versión, lo lleva al mismo método. `mvcMatchers` compara como lo hace Spring MVC, y así los dos coinciden.'),
      limit: B('The hole needs two things: a rule that protects one exact path, and another one below that asks for less. If the last rule were `denyAll()`, Ana would stay out.', 'El agujero necesita dos cosas: una regla que protege un camino exacto, y otra más abajo que pide menos. Si la última regla fuera `denyAll()`, Ana quedaría afuera.'),
    },
    {
      title: B('A role is an authority with a prefix', 'Un rol es una authority con prefijo'),
      text: B('What a user is allowed to do is kept as a list of texts, the authorities. `RoleOrAuthority`, in the test class, asks for the role of Bruno in three ways, one for each member: `hasRole("TREASURER")` for member 1, `hasAuthority("TREASURER")` for member 2 and `hasAuthority("ROLE_TREASURER")` for member 3.', 'Lo que un usuario puede hacer se guarda como una lista de textos, las authorities. `RoleOrAuthority`, en la clase de test, pide el rol de Bruno de tres maneras, una por socio: `hasRole("TREASURER")` para el 1, `hasAuthority("TREASURER")` para el 2 y `hasAuthority("ROLE_TREASURER")` para el 3.'),
      open: ['AuthorizeRequestsTest.java', 'ClubUsers.java'],
      predict: B('Bruno was created with `roles("TREASURER")`. Which of the three rules leaves Bruno out?', 'A Bruno lo crearon con `roles("TREASURER")`. ¿Cuál de las tres reglas lo deja afuera?'),
      scene: 1,
      run: 'rolePrefix',
      see: [T('What is kept has the prefix, and the second rule does not find it.', 'Lo que se guarda tiene el prefijo, y la segunda regla no lo encuentra.', 'bruno has [ROLE_TREASURER]', 'bruno GET /members/1: 200', 'bruno GET /members/2: 403', 'bruno GET /members/3: 200')],
      why: B('`roles` adds `ROLE_` when the user is created, and `hasRole` adds it when it asks: that is why neither of them writes it. `hasAuthority` adds nothing, and looks for the exact text.', '`roles` agrega `ROLE_` al crear el usuario, y `hasRole` lo agrega al preguntar: por eso ninguno de los dos lo escribe. `hasAuthority` no agrega nada, y busca el texto exacto.'),
      limit: B('It is a 403, not a failure of startup: Spring Security does not know which authorities exist, and does not warn that nobody has `TREASURER`.', 'Es un 403, no una falla al arrancar: Spring Security no sabe qué authorities existen, y no avisa que nadie tiene `TREASURER`.'),
    },
  ],

  takeaway: B(
    'The rules of `authorizeRequests` are read from top to bottom, and the first one that matches decides alone: it opens, asks for a user or asks for a role. The particular ones go first and `anyRequest()` last. A 401 says that nobody knows who you are; a 403, that they know and you may not.',
    'Las reglas de `authorizeRequests` se leen de arriba hacia abajo, y la primera que coincide decide sola: abre, pide un usuario o pide un rol. Las particulares van primero y `anyRequest()` al final. Un 401 dice que no se sabe quién sos; un 403, que se sabe y no podés.',
  ),

  source: ['Spring Security 5.5 · Authorize HttpServletRequest with FilterSecurityInterceptor', 'https://docs.spring.io/spring-security/site/docs/5.5.x/reference/html5/#servlet-authorization-filtersecurityinterceptor'],

  changed: {
    since: '6.0',
    text: B('Since Spring Framework 6.0, which comes with Spring Boot 3.0, Spring MVC no longer accepts the slash at the end by default: `GET /members/` gets a 404. In Spring Security, `requestMatchers` took the place of `antMatchers` and `mvcMatchers`, removed in 6.0, and `authorizeHttpRequests` that of `authorizeRequests`, removed in 7.0.', 'Desde Spring Framework 6.0, el de Spring Boot 3.0, Spring MVC ya no acepta por defecto la barra al final: `GET /members/` recibe un 404. En Spring Security, `requestMatchers` ocupó el lugar de `antMatchers` y `mvcMatchers`, eliminados en la 6.0, y `authorizeHttpRequests` el de `authorizeRequests`, eliminado en la 7.0.'),
    source: ['Spring Boot 3.0 Migration Guide', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide'],
  },

  terms: [
    {
      id: 'csrf',
      term: B('CSRF', 'CSRF'),
      short: B('An attack: a page of another site makes your browser send a request to an application where you already signed in.', 'Un ataque: una página de otro sitio hace que tu navegador le mande un request a una aplicación donde ya entraste.'),
      more: B('Against it, Spring Security asks the requests that change something for a token, which the other page does not have. A service that no browser uses does not need it.', 'Para frenarlo, Spring Security les pide un token a los requests que cambian algo, y la otra página no lo tiene. Un servicio que no usa ningún navegador no lo necesita.'),
      match: { en: ['CSRF'], es: ['CSRF'] },
      see: ['filter', 'request'],
    },
    {
      id: 'role',
      short: B('A name that groups what a user may do, such as `TREASURER`. A rule can ask for it.', 'Un nombre que agrupa lo que puede hacer un usuario, como `TREASURER`. Una regla lo puede pedir.'),
      more: B('For Spring Security it is an authority whose name starts with `ROLE_`. `hasRole` and `hasAnyRole` add that prefix by themselves; `hasAuthority` does not.', 'Para Spring Security es una authority cuyo nombre empieza con `ROLE_`. `hasRole` y `hasAnyRole` agregan solos ese prefijo; `hasAuthority`, no.'),
      match: { en: ['role', 'roles'], es: ['rol', 'roles'] },
      see: ['authorization', 'authentication'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('Two rules of the list match the same request. Which one decides?', 'Dos reglas de la lista coinciden con el mismo request. ¿Cuál decide?'),
      [
        B('The strictest of the two, so that nothing is left open', 'La más estricta de las dos, para que nada quede abierto'),
        B('The one with the most exact path, wherever it is on the list', 'La del camino más exacto, esté escrita donde esté'),
        B('The one that is written first, and the other is not read', 'La que está escrita primero, y la otra no se lee'),
      ],
      2,
      B('The list is read from top to bottom and the search ends at the first match. That is why the order is part of the rules: the particular ones go first.', 'La lista se lee de arriba hacia abajo y la búsqueda termina en la primera que coincide. Por eso el orden es parte de las reglas: las particulares van primero.'),
      [
        B('In `generalFirst` the strictest one asked for a role, and Ana got in without it.', 'En `generalFirst` la más estricta pedía un rol, y Ana entró sin tenerlo.'),
        B('In `generalFirst`, `/members/**` was more exact than `/**`, and it protected nothing.', 'En `generalFirst`, `/members/**` era más exacto que `/**`, y no protegió nada.'),
        null,
      ],
      tip(
        2,
        at('A ramp with three holes. The balls roll down from the left.', 'Una rampa con tres agujeros. Las pelotas bajan desde la izquierda.', { ramp: P.L(110, 90, 500, 60), h1: P.R(190, 107, ['golf', 'golf'], 'gold', 90), h2: P.R(320, 107, ['tennis', 'tenis'], 'gold', 90), h3: P.R(450, 107, ['any', 'cualquiera'], 'gold', 90), ball: P.R(20, 50, ['tennis', 'tenis'], 'hot', 70) }),
        at('A tennis ball does not fit in the first hole. Now somebody changes the holes: the widest one is the first.', 'Una pelota de tenis no entra en el primer agujero. Ahora alguien cambia los agujeros: el más ancho queda primero.', { h3: P.R(190, 107, ['any', 'cualquiera'], 'gold', 90), h1: P.R(320, 107, ['golf', 'golf'], 'gold', 90), h2: P.R(450, 107, ['tennis', 'tenis'], 'gold', 90), ...P.Q(['And now, where does the tennis ball fall?', 'Y ahora, ¿dónde cae la pelota de tenis?'], 'hot', 195) }),
        at('In the first one, and it never gets to its own. The holes are the rules, and the widest one is /**.', 'En el primero, y nunca llega al suyo. Los agujeros son las reglas, y el más ancho es /**.', { ball: P.R(200, 50, ['tennis', 'tenis'], 'hot', 70), h3: P.R(190, 107, '/**', 'ok', 90), h1: P.R(320, 107, '/bookings', 'dim', 90), h2: P.R(450, 107, '/members', 'dim', 90), ...P.Q(['the first one where it fits', 'el primero donde entra'], 'ok', 195) }),
      ),
    ),
    Q(
      B('Ana sends the right password and asks for `GET /members`, whose rule is `hasRole("TREASURER")`. Ana has the role `MEMBER`. What does the server answer?', 'Ana manda la contraseña correcta y pide `GET /members`, cuya regla es `hasRole("TREASURER")`. Ana tiene el rol `MEMBER`. ¿Qué contesta el servidor?'),
      [
        B('401, because those credentials are not enough for that path', '401, porque esas credenciales no alcanzan para ese camino'),
        B('403, because it knows who is asking and the role is missing', '403, porque sabe quién pide y le falta el rol'),
        B('404, because for that user the list of members does not exist', '404, porque para ese usuario la lista de socios no existe'),
      ],
      1,
      B('Authentication went well: the user is known. What failed is authorization, and its status is 403. Sending the password again changes nothing.', 'La autenticación salió bien: el usuario es conocido. Lo que falló es la autorización, y su código es 403. Mandar otra vez la contraseña no cambia nada.'),
      [
        B('That status asks for credentials that are missing or wrong. These are right.', 'Ese código pide credenciales que faltan o que están mal. Estas están bien.'),
        null,
        B('That one is answered when nobody handles the path or the thing is not there. Here the request stopped before, at a rule.', 'Ese se contesta cuando nadie atiende el camino o lo que se pide no está. Acá el request se frenó antes, en una regla.'),
      ],
      tip(
        2,
        at('Two people ring at the door of the storeroom of the club. To the first one, a voice says: who is it?', 'Dos personas tocan el timbre del depósito del club. A la primera, una voz le dice: ¿quién es?', { door: P.B(270, 40, 100, 120, ['storeroom', 'depósito']), p1: P.R(40, 60, ['person 1', 'persona 1'], 'gold', 90), v1: P.X(195, 78, ['who is it?', '¿quién es?'], 'hot') }),
        at('To the second one, it says: hello, Marta; only those who keep the keys come in here.', 'A la segunda le dice: hola, Marta; acá entran solo los que tienen las llaves.', { p2: P.R(510, 60, ['Marta', 'Marta'], 'gold', 90), v2: P.X(440, 110, ['hello, Marta', 'hola, Marta'], 'hot'), ...P.Q(['To which of the two does it help to say the name again?', '¿A cuál de las dos le sirve decir de nuevo su nombre?'], 'hot', 195) }),
        at('Not to Marta: the voice already knows who it is. The first answer is a 401, and the second one a 403.', 'A Marta no: la voz ya sabe quién es. La primera respuesta es un 401, y la segunda un 403.', { v1: P.X(195, 78, '401', 'hot'), v2: P.X(440, 110, '403', 'hot'), ...P.Q(['not knowing who, or knowing and saying no', 'no saber quién, o saber y decir que no'], 'ok', 195) }),
      ),
    ),
    Q(
      B('The list is `antMatchers("/members").hasRole("ADMIN")` and then `anyRequest().authenticated()`. Ana, who is not an administrator, asks for `GET /members/`, with the slash. What happens, in the version of this course?', 'La lista es `antMatchers("/members").hasRole("ADMIN")` y después `anyRequest().authenticated()`. Ana, que no tiene el rol `ADMIN`, pide `GET /members/`, con la barra. ¿Qué pasa, en la versión de este curso?'),
      [
        B('403: the first rule also matches the path with the slash', '403: la primera regla coincide también con la barra al final'),
        B('200: the last rule decides, and the controller answers', '200: decide la última regla, y el controller contesta'),
        B('404: the controller has no method for a path with a slash', '404: el controller no tiene un método para el camino con barra'),
      ],
      1,
      B('For `antMatchers` that path is another one, and the request goes down to `authenticated()`. For Spring MVC it is the same method. With `mvcMatchers` the two compare in the same way, and Ana stays out.', 'Para `antMatchers` ese camino es otro, y el request baja hasta `authenticated()`. Para Spring MVC es el mismo método. Con `mvcMatchers` los dos comparan igual, y Ana queda afuera.'),
      [
        B('That is what `mvcMatchers` does, because it compares as Spring MVC does. This list uses the other method.', 'Eso lo hace `mvcMatchers`, que compara como Spring MVC. Esta lista usa el otro método.'),
        null,
        B('In the experiment `trailingSlash`, Spring MVC took the path with the slash to the same method.', 'En el experimento `trailingSlash`, Spring MVC llevó el camino con la barra al mismo método.'),
      ],
      tip(
        2,
        at('At the entrance, a guard has a note: to “Room 3”, only with a key. The guard compares letter by letter.', 'En la entrada, un guardia tiene una nota: a la «Sala 3», solo con llave. El guardia compara letra por letra.', { guard: P.B(40, 60, 210, 80, ['the guard', 'el guardia'], 'hot', ['Room 3: with a key', 'Sala 3: con llave']) }),
        at('Further in, a guide takes each visitor. For the guide, “Room 3” and “Room three” are the same door. A visitor without a key asks for “Room three”.', 'Más adentro, un guía acompaña a cada visita. Para el guía, «Sala 3» y «Sala tres» son la misma puerta. Una visita sin llave pide la «Sala tres».', { way: P.A(256, 100, 372, 100), asks: P.X(314, 88, ['Room three', 'Sala tres'], 'hot'), guide: P.B(380, 60, 210, 80, ['the guide', 'el guía'], 'gold', ['3 = three', '3 = tres']), ...P.Q(['What does the guard do? And the guide?', '¿Qué hace el guardia? ¿Y el guía?'], 'hot', 195) }),
        at('The guard does not find that name in the note, and the guide opens the door. The guard is antMatchers, and the guide is Spring MVC.', 'El guardia no encuentra ese nombre en la nota, y el guía abre la puerta. El guardia es antMatchers, y el guía es Spring MVC.', { asks: P.X(314, 88, '/members/', 'hot'), guard: P.B(40, 60, 210, 80, 'antMatchers', 'bad', '/members'), guide: P.B(380, 60, 210, 80, 'Spring MVC', 'ok', '/members/ = /members'), ...P.Q(['two that compare differently', 'dos que comparan distinto'], 'ok', 195) }),
      ),
    ),
  ],
}));

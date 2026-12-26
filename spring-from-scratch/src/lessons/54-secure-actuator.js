/* 54 Securing the endpoints: Boot brings a list of rules for Actuator, and it leaves as soon as you
   write yours. The rules of the endpoints go in your list, above the ones of the application, and
   health can answer more or less depending on who asks. */
SPRING_LESSON('secure-actuator', ({ B, M, F, Q, T, tip, at, P }) => ({
  intro: B('What looks inside your application needs its own rules, above the others.', 'Lo que mira tu aplicación por dentro necesita sus propias reglas, arriba de las demás.'),

  scenes: [
    F(
      B('The rules that Boot brings', 'Las reglas que trae Boot'),
      [
        M('The club adds two starters, Actuator and security, and writes no rule. Boot puts its own list. The first rule opens `health`: a request without credentials gets the status.', 'El club suma dos starters, el de Actuator y el de seguridad, y no escribe ninguna regla. Boot pone su propia lista. La primera regla abre `health`: un request sin credenciales recibe el estado.', { go: ['health', 'nobody', 'health', 'purple'], add: [['call', 498, 166, 546, 158], ['chip', 35, 165, 'health 200', 'mint']], mark: ['rules:1', 'rules:2'], at: 'rules' }),
        M('The same visitor asks for `env`, which shows the properties of the application. The first rule does not name it. The second one covers all the rest, and asks for an authenticated user: 401.', 'El mismo visitante pide `env`, que muestra las propiedades de la aplicación. La primera regla no lo nombra. La segunda cubre todo el resto, y pide un usuario autenticado: 401.', { go: ['env', 'nobody', 'rules:3', 'red'], add: [['chip', 126, 165, 'env 401', 'fail']], mark: ['rules:3', 'rules:4'], at: 'rules:3' }),
        M('Ana sends her credentials, and the list lets her through. She still gets a 404: the file exposes only `health`, so there is nothing at that address.', 'Ana manda sus credenciales, y la lista la deja pasar. Igual recibe un 404: el archivo expone solo `health`, así que en esa dirección no hay nada.', { go: ['env', 'ana', 'env', 'purple'], add: [['call', 498, 210, 546, 232], ['chip', 35, 275, 'env 404', 'fail'], ['text', 630, 279, B('not exposed', 'sin exponer'), 12, 'muted']], mark: ['file:1'], at: 'file' }),
      ],
      B('They are two different things: the file says which endpoints answer over HTTP, and the list says who gets to them. With the list of Boot, an exposed endpoint is open to any authenticated user, whatever their role. And the 401 is for a program: a browser gets a 302 to the login form.', 'Son dos cosas distintas: el archivo dice qué endpoints contestan por HTTP, y la lista dice quién llega. Con la lista de Boot, un endpoint expuesto queda abierto para cualquier usuario autenticado, tenga el rol que tenga. Y el 401 es para un programa: un navegador recibe un 302 al formulario de login.'),
    ),
    F(
      B('Your list, with Actuator on top', 'Tu lista, con Actuator arriba'),
      [
        M('The file now exposes `env` too, and the club writes its own list. The list of Boot leaves, whole. If the club wrote only its last rule, `health` would ask for credentials, and any user would read `env`.', 'Ahora el archivo expone también `env`, y el club escribe su propia lista. La de Boot se va, entera. Si el club escribiera solo su última regla, `health` pediría credenciales, y cualquier usuario leería `env`.', { mark: ['rules:5', 'rules:6'], at: 'rules:5' }),
        M('That is why two rules go above it. The first one opens `health` again, for whoever watches from outside whether the club is up.', 'Por eso arriba van dos reglas. La primera vuelve a abrir `health`, para quien mira desde afuera si el club está en pie.', { go: ['health', 'nobody', 'health', 'purple'], add: [['call', 498, 166, 546, 158], ['chip', 35, 157, 'health 200', 'mint']], mark: ['rules:1', 'rules:2'], at: 'rules:1' }),
        M('Ana asks for `env`. The first rule does not match; the second one does, because `toAnyEndpoint()` covers every endpoint. It asks for the role `ADMIN`, and Ana is `MEMBER`: 403.', 'Ana pide `env`. La primera regla no coincide; la segunda sí, porque `toAnyEndpoint()` cubre todos los endpoints. Pide el rol `ADMIN`, y Ana es `MEMBER`: 403.', { go: ['env', 'ana', 'rules:3', 'red'], add: [['chip', 35, 239, 'env 403', 'fail']], mark: ['rules:3', 'rules:4'], at: 'rules:3' }),
        M('Carla asks for the same and stops at the same rule, but she has the role. The request arrives.', 'Carla pide lo mismo, se detiene en la misma regla, y tiene el rol. El request llega.', { go: ['env', 'carla', 'env', 'purple'], add: [['call', 498, 210, 546, 232], ['chip', 35, 321, 'env 200', 'mint']], mark: ['rules:3', 'rules:4', 'env'], at: 'env' }),
      ],
      B('The first rule that matches decides, and the rest are not read. That is why `health` goes above `toAnyEndpoint()`, and both go above the rules of the application.', 'Decide la primera regla que coincide, y las demás no se leen. Por eso `health` va arriba de `toAnyEndpoint()`, y las dos van arriba de las de la aplicación.'),
    ),
    F(
      B('The same health, for each one', 'El mismo health, para cada uno'),
      [
        M('`health` is open, so anybody gets an answer. But the file says that the detail is only for authorized users. A request without credentials receives one word.', '`health` está abierto, así que le contesta a cualquiera. Pero el archivo dice que el detalle es solo para usuarios autorizados. Un request sin credenciales recibe una palabra.', { go: ['UP', 'health', 'out-nobody', 'green'], add: [['card', 470, 108, 255, 54, 'UP', B('only the status', 'solo el estado'), 'green']], mark: ['file:1'], at: 'out-nobody' }),
        M('Ana is authenticated, but she does not have the role that the file names. She receives the same as a request without credentials: no error, and no clue that there is more.', 'Ana está autenticada, pero no tiene el rol que nombra el archivo. Recibe lo mismo que un request sin credenciales: ni un error ni una pista de que hay más.', { go: ['UP', 'health', 'out-ana', 'green'], add: [['card', 470, 188, 255, 54, 'UP', B('only the status', 'solo el estado'), 'green']], mark: ['file:2', 'ana'], at: 'out-ana' }),
        M('Carla is `ADMIN`. The address is the same, and her answer also brings the components: each thing that `health` checks, such as the disk.', 'Carla es `ADMIN`. La dirección es la misma, y su response trae además los componentes: cada cosa que revisa `health`, como el disco.', { go: ['UP', 'health', 'out-carla', 'green'], add: [['card', 470, 268, 255, 54, 'UP', B('and the components: diskSpace, ping', 'y los componentes: diskSpace, ping'), 'green']], mark: ['file:2', 'carla'], at: 'out-carla' }),
      ],
      B('The list decides whether the request arrives; these two properties, how much `health` tells. They do not replace a rule: they only count for `health`.', 'La lista decide si el request llega; estas dos propiedades, cuánto cuenta `health`. No reemplazan a una regla: valen solo para `health`.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('SECURING THE ENDPOINTS', 'ASEGURAR LOS ENDPOINTS');
    const who = (id, y) => k.caller(id, 35, y, 150, id === 'nobody' ? t('nobody', 'nadie') : id, { nobody: t('no credentials', 'sin credenciales'), ana: 'MEMBER', carla: 'ADMIN' }[id], {
      info: { nobody: t('A request without a user name or a password.', 'Un request sin nombre de usuario ni contraseña.'), ana: t('A request with the credentials of Ana. Her role is MEMBER.', 'Un request con las credenciales de Ana. Su rol es MEMBER.'), carla: t('A request with the credentials of Carla. Her role is ADMIN.', 'Un request con las credenciales de Carla. Su rol es ADMIN.') }[id],
    });
    const INCLUDE = 'management.endpoints.web.exposure.include';
    const file = (rows, info) => k.sources(35, 384, 440, [{ id: 'file', name: 'application.properties', rows, info }]);

    // The application: two endpoints of Actuator, blue because Boot adds them, and an address of the club.
    const application = (env) => {
      let s = k.container('container', 535, 108, 190, 252);
      s += k.box(550, 130, 160, 56, 'health', '/actuator/health', C.blue, 'health', t('An endpoint of Actuator: it says whether the application is well.', 'Un endpoint de Actuator: dice si la aplicación está bien.'));
      s += k.box(550, 208, 160, 56, 'env', '/actuator/env', env ? C.blue : C.muted, 'env', env ? t('An endpoint of Actuator: it shows the properties, such as the address of the payments.', 'Un endpoint de Actuator: muestra las propiedades, como la dirección de los pagos.') : t('It is not exposed: over HTTP this address does not exist.', 'No está expuesto: por HTTP esta dirección no existe.'));
      s += k.bean('bookings', 550, 286, 160, 'bookingController', '/bookings', { info: t('The code of the club. It is not of Actuator.', 'El código del club. No es de Actuator.') });
      return s;
    };
    const chips = (list) => list.map(([x, y, label]) => k.chip(x, y, label, label.endsWith('200') ? C.mint : C.fail)).join('');

    if (step === 0) {
      const exposed = k.value('exposed', 'health'), all = exposed === 'both';
      let s = k.heading(title, all ? t('Exposed, and any user can read it.', 'Expuesto, y lo lee cualquier usuario.') : t('With no rule of yours, Boot puts its list.', 'Sin una regla tuya, Boot pone su lista.')) + k.moment('call');
      s += who('nobody', 112) + who('ana', 222);
      s += k.code('rules', 225, 130, 270, t('the list of Boot', 'la lista de Boot'), ['health', '    permitAll()', 'anyRequest()', '    authenticated()'], {
        color: C.blue,
        info: t('What Boot does when you add both starters and write no rule.', 'Lo que hace Boot cuando sumás los dos starters y no escribís ninguna regla.'),
        lines: { 1: t('health is open to anybody.', 'health está abierto para cualquiera.'), 2: t('health is open to anybody.', 'health está abierto para cualquiera.'), 3: t('All the rest asks for an authenticated user, with any role.', 'Todo el resto pide un usuario autenticado, con cualquier rol.'), 4: t('All the rest asks for an authenticated user, with any role.', 'Todo el resto pide un usuario autenticado, con cualquier rol.') },
      });
      s += k.call(188, 137, 222, 150) + k.call(188, 247, 222, 218);
      s += application(all);
      s += file([[INCLUDE, all ? 'health,env' : 'health']], t('Which endpoints answer over HTTP. If nobody says it, only health.', 'Qué endpoints contestan por HTTP. Si nadie lo dice, solo health.'));
      if (k.state.exposed !== undefined && !all) s += k.txt(630, 279, t('not exposed', 'sin exponer'), 12, C.muted, 'middle');
      if (k.state.exposed !== undefined) s += chips([[35, 165, 'health 200'], [126, 165, 'env 401'], [35, 275, all ? 'env 200' : 'env 404']]);
      k.toggle('exposed', 'Exposed', 'Expuestos', [['health', 'only health', 'solo health'], ['both', 'health and env', 'health y env']], exposed);
      return s;
    }

    if (step === 1) {
      const list = k.value('list', 'full');
      const claim = { full: t('The rules of Actuator go on top.', 'Las reglas de Actuator van arriba.'), club: t('Without them, any user reads env.', 'Sin ellas, cualquier usuario lee env.'), wide: t('The wide one, on top, covers health too.', 'La amplia, arriba, tapa también a health.') }[list];
      let s = k.heading(title, claim) + k.moment('call');
      s += who('nobody', 104) + who('ana', 186) + who('carla', 268);
      const health = ['requestMatchers(to("health"))', '    .permitAll()'], any = ['requestMatchers(toAnyEndpoint())', '    .hasRole("ADMIN")'], rest = ['anyRequest()', '    .authenticated()'];
      const lines = { full: [...health, ...any, ...rest], club: rest, wide: [...any, ...health, ...rest] }[list];
      s += k.code('rules', 225, 130, 270, 'SecurityConfig.java', lines, { info: t('The list of the club, shortened. It is read from top to bottom.', 'La lista del club, abreviada. Se lee de arriba hacia abajo.') });
      const [first, second, third] = list === 'club' ? [160, 172, 184] : [162, 204, 218];
      s += k.call(188, 129, 222, first) + k.call(188, 211, 222, second) + k.call(188, 293, 222, third);
      s += application(true);
      s += file([[INCLUDE, 'health,env']], t('The club exposes env too. This line says nothing about who can see it.', 'El club expone también env. Esta línea no dice nada de quién lo puede ver.'));
      if (k.state.list !== undefined) {
        const open = list === 'full' ? 200 : 401;
        s += chips([[35, 157, 'health ' + open], [126, 157, 'env 401'], [35, 239, list === 'club' ? 'env 200' : 'env 403'], [35, 321, 'env 200']]);
      }
      k.toggle('list', 'The list', 'La lista', [['full', 'Actuator on top', 'Actuator arriba'], ['club', 'only the club', 'solo la del club'], ['wide', 'the wide one first', 'la amplia primero']], list);
      return s;
    }

    const show = k.value('show', 'role');
    const sees = { role: [0, 0, 1], login: [0, 1, 1], never: [0, 0, 0], always: [1, 1, 1] }[show];
    const claim = { role: t('The same request; the answer depends on who asks.', 'El mismo request; la response depende de quién pide.'), login: t('With no role written, any user is enough.', 'Sin un rol escrito, alcanza con autenticarse.'), never: t('Never: it is what happens if you write nothing.', 'Nunca: es lo que pasa si no escribís nada.'), always: t('Always: also without credentials.', 'Siempre: también sin credenciales.') }[show];
    let s = k.heading(title, claim) + k.moment('call');
    const ids = ['nobody', 'ana', 'carla'];
    s += k.container('container', 235, 108, 190, 214);
    s += k.box(250, 187, 160, 56, 'health', '/actuator/health', C.blue, 'health', t('One endpoint. It looks at who asks before it answers.', 'Un solo endpoint. Mira quién pide antes de contestar.'));
    ids.forEach((id, i) => {
      const y = 110 + i * 80, middle = [203, 215, 227][i];
      s += who(id, y);
      s += k.call(188, y + 25, 246, middle) + k.call(413, middle, 466, y + 25, { back: true });
      k.details('out-' + id, t('What this one receives.', 'Lo que recibe este.'));
      s += `<g data-node="out-${id}">${k.zone(470, y - 2, 255, 54, '')}</g>`;
      if (k.state.show !== undefined) s += k.box(470, y - 2, 255, 54, 'UP', sees[i] ? t('and the components: diskSpace, ping', 'y los componentes: diskSpace, ping') : t('only the status', 'solo el estado'), C.green);
    });
    const DETAILS = 'management.endpoint.health.show-details', value = { role: 'when-authorized', login: 'when-authorized', never: 'never', always: 'always' }[show];
    s += k.sources(35, 366, 440, [{ id: 'file', name: 'application.properties', rows: [[DETAILS, value], ...(show === 'role' ? [['management.endpoint.health.roles', 'ADMIN']] : [])], info: t('Who sees the detail of health. Without these lines, nobody.', 'Quién ve el detalle de health. Sin estas líneas, nadie.') }]);
    k.toggle('show', 'The detail', 'El detalle', [['role', 'for a role', 'para un rol'], ['login', 'without the role line', 'sin la línea del rol'], ['never', 'never', 'never'], ['always', 'always', 'always']], show);
    return s;
  },

  experiment: B('In the second scene, leave only the rule of the club. Who gains access to `env`, and who loses `health`?', 'En la segunda escena, dejá solo la regla del club. ¿Quién gana acceso a `env`, y quién pierde `health`?'),

  lab: [
    {
      title: B('Only the two starters', 'Solo los dos starters'),
      text: B('Look in `pom.xml` for the two starters, and in `ClubUsers` for the three users: the password of all three is `club`. The experiment starts the club without `SecurityConfig`, and exposing only `health`, as if the file said nothing.', 'Buscá en `pom.xml` los dos starters, y en `ClubUsers` los tres usuarios: la contraseña de los tres es `club`. El experimento arranca el club sin `SecurityConfig`, y exponiendo solo `health`, como si el archivo no dijera nada.'),
      open: ['pom.xml', 'ClubUsers.java', 'SecureActuatorTest.java'],
      predict: B('Ana asks for `env` with the right password. What does she receive?', 'Ana pide `env` con la contraseña correcta. ¿Qué recibe?'),
      scene: 0,
      run: 'onlyStarters',
      see: [
        T('`health` is open. `env` answers 401 to a request without credentials, which the lab calls `nobody`. For Ana, it does not exist.', '`health` está abierto. `env` le contesta 401 a un request sin credenciales, que el laboratorio llama `nobody`. Para Ana, no existe.', '/actuator/health, nobody: 200', '/actuator/env, nobody: 401', '/actuator/env, ana: 404'),
        T('The same request without credentials, made as a browser makes it: it does not get the 401.', 'El mismo request sin credenciales, hecho como lo hace un navegador: no recibe el 401.', '/actuator/env, nobody, in a browser: 302 to /login'),
      ],
      why: B('With both starters and no rule of yours, Boot opens `health` and asks for an authenticated user for all the rest. Ana got past that rule, but `env` is not exposed. Boot accepts two ways to say who you are: it sends a browser, which asks for a page, to the login form, and it answers a program with a 401.', 'Con los dos starters y ninguna regla tuya, Boot abre `health` y pide un usuario autenticado para el resto. Ana pasó esa regla, pero `env` no está expuesto. Boot acepta dos maneras de decir quién sos: a un navegador, que pide una página, lo manda al formulario de login, y a un programa le contesta 401.'),
      limit: B('These users belong to the club. If it declared none, Boot would create one with a random password, and it would pass these same rules.', 'Los usuarios son los del club. Si no declarara ninguno, Boot crearía uno con una contraseña al azar, y pasaría estas mismas reglas.'),
    },
    {
      title: B('Expose one more', 'Exponer uno más'),
      text: B('Open `application.properties`: the first line exposes `health` and `env`. The club still has no rule of its own. The experiment asks for `env` again, and then for one property.', 'Abrí `application.properties`: la primera línea expone `health` y `env`. El club sigue sin una regla propia. El experimento vuelve a pedir `env`, y después una sola propiedad.'),
      open: ['application.properties', 'SecureActuatorTest.java'],
      predict: B('Ana is only a member. Will she be able to read where the club charges its fees?', 'Ana es solo una socia. ¿Va a poder leer dónde cobra el club las cuotas?'),
      scene: 0,
      run: 'exposedWithoutRules',
      see: [T('Yes, with the address and all.', 'Sí, con dirección y todo.', '/actuator/env, nobody: 401', '/actuator/env, ana: 200', 'What ana read: club.gateway.url=http://10.0.0.7/pay')],
      why: B('The list of Boot asks for an authenticated user, and nothing else. It does not know which of your roles should look inside the application: that is for you to say.', 'La lista de Boot pide un usuario autenticado, y nada más. No sabe cuál de tus roles debería mirar la aplicación por dentro: eso lo tenés que decir vos.'),
      limit: B('`env` hides the whole value of some keys because of their name, such as the ones that end in `password`. In one that ends in `url` it hides only the password written inside the address, and here there is none.', '`env` tapa el valor entero de algunas claves por su nombre, como las que terminan en `password`. En una que termina en `url` tapa solo la contraseña escrita adentro de la dirección, y acá no hay ninguna.'),
    },
    {
      title: B('Your first rule', 'Tu primera regla'),
      text: B('In the test, look at `ClubRuleOnly`: it is the first list that anybody would write, with one rule, `anyRequest().authenticated()`. It says nothing about Actuator.', 'En el test, mirá `ClubRuleOnly`: es la primera lista que escribiría cualquiera, con una sola regla, `anyRequest().authenticated()`. No dice nada de Actuator.'),
      open: ['SecureActuatorTest.java'],
      predict: B('`health` was open to anybody. Is it still open?', '`health` estaba abierto para cualquiera. ¿Sigue abierto?'),
      scene: 1,
      run: 'clubRuleOnly',
      see: [T('No: now it asks for credentials. And Ana still reads `env`.', 'No: ahora pide credenciales. Y Ana sigue leyendo `env`.', '/bookings, ana: 200', '/actuator/health, nobody: 401', '/actuator/env, ana: 200')],
      why: B('As soon as there is a list of yours, Boot takes its own away, whole. For your rule, `/bookings`, `health` and `env` are three equal addresses.', 'Apenas hay una lista tuya, Boot saca la suya, entera. Para tu regla, `/bookings`, `health` y `env` son tres direcciones iguales.'),
      limit: B('Nothing warns you: the application starts, and the bookings work. You find out when whoever watches `health` from outside starts to receive a 401.', 'Nada te avisa: la aplicación arranca, y las reservas andan. Te enterás cuando quien mira `health` desde afuera empieza a recibir un 401.'),
    },
    {
      title: B('The rules of Actuator, on top', 'Las reglas de Actuator, arriba'),
      text: B('Open `SecurityConfig`. `EndpointRequest.to("health")` matches that endpoint, and `EndpointRequest.toAnyEndpoint()`, all of them. The rule of the previous step is still there, at the end.', 'Abrí `SecurityConfig`. `EndpointRequest.to("health")` coincide con ese endpoint, y `EndpointRequest.toAnyEndpoint()`, con todos. La regla del paso anterior sigue ahí, al final.'),
      open: ['SecurityConfig.java'],
      predict: B('For each of the five requests of the experiment, which rule decides?', 'Para cada uno de los cinco requests del experimento, ¿qué regla decide?'),
      scene: 1,
      beside: { scene: 1 },
      run: 'actuatorRulesFirst',
      see: [T('The first rule, three times the second one, and the last one.', 'La primera regla, tres veces la segunda, y la última.', '/actuator/health, nobody: 200', '/actuator/env, nobody: 401', '/actuator/env, ana: 403', '/actuator/env, carla: 200', '/bookings, ana: 200')],
      why: B('The second rule asks for a role. A request without credentials receives 401, which means "say who you are"; Ana, 403, "I know who you are, and you cannot". This list has only `httpBasic()` and no form, so here a browser gets the 401 too.', 'La segunda regla pide un rol. Un request sin credenciales recibe 401, que quiere decir «decime quién sos»; Ana, 403, «sé quién sos, y no podés». Esta lista tiene solo `httpBasic()` y ningún formulario, así que acá un navegador también recibe el 401.'),
      limit: B('This list is about HTTP requests. The endpoints can also be looked at over JMX, which does not go through these filters.', 'Esta lista es de requests HTTP. Los endpoints también se pueden mirar por JMX, que no pasa por estos filtros.'),
      change: {
        text: B('In `SecurityConfig`, put the line of `toAnyEndpoint()` above the line of `health`, and run it again.', 'En `SecurityConfig`, poné la línea de `toAnyEndpoint()` arriba de la de `health`, y volvé a correr.'),
        result: B('The first line says `/actuator/health, nobody: 401`, and it ends with `FAILED` because the assertion expects 200. `health` is an endpoint too: the wide rule matched first. Put the lines back before you go on.', 'La primera línea dice `/actuator/health, nobody: 401`, y termina con `FAILED` porque la aserción espera 200. `health` también es un endpoint: la regla amplia coincidió antes. Volvé las líneas a su lugar antes de seguir.'),
        covered: 'wideRuleFirst',
      },
    },
    {
      title: B('Why not write the path', 'Por qué no escribir el camino'),
      text: B('The endpoints can move: `management.endpoints.web.base-path` changes `/actuator` for another path. The experiment moves them to `/manage` with two lists: `SecurityConfig`, and `RulesByPath`, which says the same with `antMatchers("/actuator/**")`.', 'Los endpoints se pueden mudar: `management.endpoints.web.base-path` cambia `/actuator` por otro camino. El experimento los muda a `/manage` con dos listas: `SecurityConfig`, y `RulesByPath`, que dice lo mismo con `antMatchers("/actuator/**")`.'),
      open: ['SecurityConfig.java', 'SecureActuatorTest.java'],
      predict: B('Ana asks for `/manage/env` with each list. Do both stop her?', 'Ana pide `/manage/env` con cada lista. ¿La frenan las dos?'),
      scene: 1,
      beside: { scene: 1 },
      run: 'movedEndpoints',
      see: [T('Only the one that uses `EndpointRequest`.', 'Solo la que usa `EndpointRequest`.', 'With EndpointRequest', '/manage/env, ana: 403', 'With /actuator/**', '/manage/env, ana: 200')],
      why: B('`EndpointRequest` asks Actuator where its endpoints are. The other list keeps an address where there is nothing left, so `/manage/env` falls to the last rule, which only asks for an authenticated user.', '`EndpointRequest` le pregunta a Actuator dónde están sus endpoints. La otra lista cuida una dirección donde ya no hay nada, así que `/manage/env` cae en la última regla, que solo pide un usuario autenticado.'),
      limit: B('Moving the endpoints does not protect them: it only changes the address. What stopped Ana was the rule.', 'Mudar los endpoints no los protege: solo cambia la dirección. Lo que frenó a Ana fue la regla.'),
    },
    {
      title: B('How much health tells', 'Cuánto cuenta health'),
      text: B('In `application.properties`, look for the two lines of `management.endpoint.health`. The experiment makes the same request three times, and prints which fields each answer brings.', 'En `application.properties`, buscá las dos líneas de `management.endpoint.health`. El experimento hace tres veces el mismo request, y muestra qué campos trae cada response.'),
      open: ['application.properties', 'SecureActuatorTest.java'],
      predict: B('What does Ana receive: an error, the status, or the status with its detail?', '¿Qué recibe Ana: un error, el estado, o el estado con su detalle?'),
      scene: 2,
      run: 'healthDetails',
      see: [T('The status, the same as without credentials. Only Carla sees the components.', 'El estado, lo mismo que sin credenciales. Solo Carla ve los componentes.', 'nobody: [status]', 'ana: [status]', 'carla: [status, components]', 'components: [diskSpace, ping]')],
      why: B('With `when-authorized`, `health` checks whether whoever asks has one of the roles of `roles`. The rule `permitAll()` lets everybody in, but if the request brings a user, `health` knows who it is.', 'Con `when-authorized`, `health` se fija si quien pide tiene alguno de los roles de `roles`. La regla `permitAll()` deja entrar a todos, pero si el request trae un usuario, `health` sabe quién es.'),
      limit: B('If you write nothing, `show-details` is `never`, and not even Carla sees the detail.', 'Si no escribís nada, `show-details` vale `never`, y el detalle no lo ve ni Carla.'),
      change: {
        text: B('In `application.properties`, delete the line `management.endpoint.health.roles=ADMIN` and run it again.', 'En `application.properties`, borrá la línea `management.endpoint.health.roles=ADMIN` y volvé a correr.'),
        result: B('Now it says `ana: [status, components]`, and it ends with `FAILED` because the assertion expects only the status. With no role written, any authenticated user is authorized.', 'Ahora dice `ana: [status, components]`, y termina con `FAILED` porque la aserción espera solo el estado. Sin ningún rol escrito, está autorizado cualquier usuario autenticado.'),
        covered: 'detailsWithoutRoles',
      },
    },
  ],

  takeaway: B(
    'Exposing an endpoint and deciding who sees it are two things. As soon as you write your rules, the rules of Boot leave: put `EndpointRequest.to("health")` and then `EndpointRequest.toAnyEndpoint()` with a role, above the rules of your application. `show-details` says how much `health` tells.',
    'Exponer un endpoint y decidir quién lo ve son dos cosas. Apenas escribís tus reglas, las de Boot se van: poné `EndpointRequest.to("health")` y después `EndpointRequest.toAnyEndpoint()` con un rol, arriba de las de tu aplicación. Cuánto cuenta `health` lo dice `show-details`.',
  ),

  source: ['Spring Boot 2.5 · Securing HTTP Endpoints', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/actuator.html#actuator.endpoints.security'],

  changed: {
    since: '3.0',
    text: B('Since Spring Boot 3.0, which brings Spring Security 6.0, `WebSecurityConfigurerAdapter` does not exist: these rules go in a `SecurityFilterChain` bean. Since 4.0, `EndpointRequest` is in another package, `org.springframework.boot.security.autoconfigure.actuate.web.servlet`.', 'Desde Spring Boot 3.0, que trae Spring Security 6.0, `WebSecurityConfigurerAdapter` no existe: estas reglas van en un bean `SecurityFilterChain`. Desde la 4.0, `EndpointRequest` está en otro paquete, `org.springframework.boot.security.autoconfigure.actuate.web.servlet`.'),
    source: ['Spring Boot · Endpoints, Security', 'https://docs.spring.io/spring-boot/reference/actuator/endpoints.html#actuator.endpoints.security'],
  },

  terms: [
    {
      id: 'endpoint-request',
      term: B('EndpointRequest', 'EndpointRequest'),
      short: B('The class of Spring Boot that writes, in a list of security rules, "the requests to these endpoints of Actuator".', 'La clase de Spring Boot que escribe, en una lista de reglas de seguridad, «los requests a estos endpoints de Actuator».'),
      more: B('`to("health")` names one or several endpoints, and `toAnyEndpoint()`, all of them, with the page `/actuator` that lists them. It follows the endpoints if their path changes, which a rule with a written path does not do.', '`to("health")` nombra uno o varios endpoints, y `toAnyEndpoint()`, todos, con la página `/actuator` que los lista. Sigue a los endpoints si cambia su camino, cosa que no hace una regla con el camino escrito.'),
      match: { en: ['EndpointRequest'], es: ['EndpointRequest'] },
      see: ['endpoint', 'role', 'authorization'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('The club exposes `env` and writes its first security list, with one rule: `anyRequest().authenticated()`. Who can read `env`?', 'El club expone `env` y escribe su primera lista de seguridad, con una sola regla: `anyRequest().authenticated()`. ¿Quién puede leer `env`?'),
      [
        B('Nobody, because Boot keeps its rules for the endpoints', 'Nadie, porque Boot mantiene sus reglas para los endpoints'),
        B('Any authenticated user, whatever their role is', 'Cualquier usuario autenticado, tenga el rol que tenga'),
        B('Only an `ADMIN`, the role that Actuator asks for by default', 'Solo un `ADMIN`, el rol que Actuator pide por defecto'),
      ],
      1,
      B('The list of Boot leaves when yours arrives, and yours treats `env` as one more address. It is what the experiment `clubRuleOnly` showed with Ana.', 'La lista de Boot se va cuando llega la tuya, y la tuya trata a `env` como una dirección más. Es lo que mostró con Ana el experimento `clubRuleOnly`.'),
      [
        B('In the experiment `clubRuleOnly`, `health` started to ask for credentials: nothing was left of the list of Boot.', 'En el experimento `clubRuleOnly`, `health` empezó a pedir credenciales: de la lista de Boot no quedó nada.'),
        null,
        B('Actuator asks for no role by itself. `ADMIN` is a name that the club chose, and here no rule mentions it.', 'Actuator no pide ningún rol por su cuenta. `ADMIN` es un nombre que eligió el club, y acá ninguna regla lo menciona.'),
      ],
      tip(
        2,
        at('The club rents a hall. It comes with a doorman, and the doorman with a sheet from the owner.', 'El club alquila un salón. Viene con un portero, y el portero con una hoja del dueño.', { door: P.B(40, 50, 170, 90, ['the doorman', 'el portero'], 'hot'), old: P.B(260, 50, 160, 90, ['the owner\'s sheet', 'la hoja del dueño'], 'gold', ['boiler room: ask me', 'caldera: preguntame']) }),
        at('For the party, the club gives him its own sheet, with one line. He throws the other one away.', 'Para la fiesta, el club le da su propia hoja, con una línea. Él tira la otra.', { old: P.B(260, 50, 160, 90, ['the owner\'s sheet', 'la hoja del dueño'], 'dim', ['in the bin', 'en la basura']), own: P.B(450, 50, 160, 90, ['the club\'s sheet', 'la hoja del club'], 'gold', ['with a ticket, go in', 'con entrada, pasa']), ...P.Q(['A guest with a ticket walks to the boiler room. What does he do?', 'Un invitado con entrada va hacia la caldera. ¿Qué hace el portero?'], 'hot', 190) }),
        at('He lets them in: they have a ticket, and nothing else is written. The owner is Boot, the boiler room is env, and the ticket is being authenticated.', 'Lo deja pasar: tiene entrada, y no hay nada más escrito. El dueño es Boot, la caldera es env, y la entrada es estar autenticado.', { own: P.B(450, 50, 160, 90, ['your list', 'tu lista'], 'ok', 'authenticated()'), old: P.B(260, 50, 160, 90, ['the list of Boot', 'la lista de Boot'], 'dim', ['it left', 'se fue']), ...P.Q(['the new sheet has to name the boiler room', 'la hoja nueva tiene que nombrar la caldera'], 'ok', 190) }),
      ),
    ),
    Q(
      B('A list with `httpBasic()` has, in this order: `toAnyEndpoint()` with `hasRole("ADMIN")`, `to("health")` with `permitAll()`, and `anyRequest()` with `authenticated()`. Somebody asks for `health` without credentials. What do they receive?', 'Una lista con `httpBasic()` tiene, en este orden: `toAnyEndpoint()` con `hasRole("ADMIN")`, `to("health")` con `permitAll()`, y `anyRequest()` con `authenticated()`. Alguien pide `health` sin credenciales. ¿Qué recibe?'),
      [
        B('200, because there is a more precise rule for `health`', '200, porque hay una regla más precisa para `health`'),
        B('200, because one rule that opens is enough to let them in', '200, porque con una regla que abra alcanza para entrar'),
        B('401, because the first rule also covers `health`', '401, porque la primera regla también cubre `health`'),
      ],
      2,
      B('`health` is one of the endpoints of `toAnyEndpoint()`. That rule matches first and asks for a role, and the one below is not read.', '`health` es uno de los endpoints de `toAnyEndpoint()`. Esa regla coincide primero y pide un rol, y la de abajo no se lee.'),
      [
        B('Nobody compares which one is more precise: the list is read from top to bottom. The order is up to whoever writes it.', 'Nadie compara cuál es más precisa: la lista se lee de arriba hacia abajo. El orden corre por cuenta de quien la escribe.'),
        B('The rules are not added up. One of them decides, and the request does not get to see the others.', 'Las reglas no se suman. Decide una sola, y el request no llega a ver las otras.'),
        null,
      ],
      tip(
        2,
        at('To sort the balls, the club has a ramp with two holes. The first one says: any ball. The second one: tennis balls.', 'Para ordenar las pelotas, el club tiene una rampa con dos agujeros. El primero dice: cualquier pelota. El segundo: pelotas de tenis.', { h1: P.B(170, 90, 180, 54, ['any ball', 'cualquier pelota'], 'gold', ['first hole', 'primer agujero']), h2: P.B(400, 90, 180, 54, ['tennis balls', 'pelotas de tenis'], '', ['second hole', 'segundo agujero']) }),
        at('A tennis ball comes rolling down from the left.', 'Una pelota de tenis viene rodando desde la izquierda.', { ball: P.R(40, 50, ['tennis', 'tenis'], 'hot', 70), way: P.A(116, 63, 600, 63), ...P.Q(['Which hole does it fall into?', '¿En qué agujero cae?'], 'hot', 190) }),
        at('Into the first one, because a tennis ball is a ball. The second hole stays empty for ever. The ramp is the list, and the tennis ball is health.', 'En el primero, porque una pelota de tenis es una pelota. El segundo agujero queda vacío para siempre. La rampa es la lista, y la pelota de tenis es health.', { ball: P.R(225, 56, 'health', 'ok', 70), way: null, h1: P.B(170, 90, 180, 54, 'toAnyEndpoint()', 'ok', ['matches first', 'coincide primero']), h2: P.B(400, 90, 180, 54, 'to("health")', 'dim', ['never reached', 'nunca se llega']), ...P.Q(['the precise one has to go before', 'la precisa tiene que ir antes'], 'ok', 190) }),
      ),
    ),
    Q(
      B('`health` has `permitAll()`. The file says `show-details=when-authorized` and `roles=ADMIN`. Ana, who is `MEMBER`, asks for `health` with her credentials. What does she receive?', '`health` tiene `permitAll()`. El archivo dice `show-details=when-authorized` y `roles=ADMIN`. Ana, que es `MEMBER`, pide `health` con sus credenciales. ¿Qué recibe?'),
      [
        B('A 403, because she does not have the role that the file asks for', 'Un 403, porque no tiene el rol que pide el archivo'),
        B('A 200 with the status, and nothing about the detail', 'Un 200 con el estado, y nada sobre el detalle'),
        B('A 200 with the status and the detail, as she is authenticated', 'Un 200 con el estado y el detalle, porque está autenticada'),
      ],
      1,
      B('The rule lets her in, and that is why it is 200. The role of the file decides only how much the answer tells: she gets the same as a request without credentials.', 'La regla la deja entrar, y por eso es 200. El rol del archivo decide solo cuánto cuenta la response: recibe lo mismo que un request sin credenciales.'),
      [
        B('The list says who gets in, and there `health` is open. This property does not close anything.', 'Quién entra lo dice la lista, y ahí `health` está abierto. Esta propiedad no cierra nada.'),
        null,
        B('That would happen without the line of `roles`, as in the experiment `detailsWithoutRoles`. Here there is one.', 'Eso pasaría sin la línea de `roles`, como en el experimento `detailsWithoutRoles`. Acá está escrita.'),
      ],
      tip(
        2,
        at('At the window of the club anybody can ask how the pool is. Somebody from the street asks, and hears: open.', 'En la ventanilla del club cualquiera puede preguntar cómo está la pileta. Pregunta alguien de la calle, y escucha: abierta.', { win: P.B(240, 60, 160, 90, ['the window', 'la ventanilla'], 'hot'), a: P.B(30, 40, 150, 44, ['from the street', 'de la calle']), ra: P.R(460, 49, ['open', 'abierta'], 'ok', 80) }),
        at('The technician asks, with a badge, and also gets the sheet: temperature and chlorine. Now Bruno comes, and shows his member card.', 'Pregunta el técnico, con su credencial, y además recibe la planilla: temperatura y cloro. Ahora viene Bruno, y muestra su carné de socio.', { b: P.B(30, 90, 150, 44, ['the technician', 'el técnico']), rb: P.R(460, 99, ['open + sheet', 'abierta + planilla'], 'ok', 140), c: P.B(30, 140, 150, 44, ['Bruno, member', 'Bruno, socio'], 'gold'), ...P.Q(['What do they tell Bruno?', '¿Qué le dicen a Bruno?'], 'hot', 208) }),
        at('Open, the same as anybody hears. They do not send him away, and they do not give him the sheet either. The badge is the role, and the sheet is the detail.', 'Abierta, como a cualquiera. No lo echan, y tampoco le dan la planilla. La credencial es el rol, y la planilla es el detalle.', { rc: P.R(460, 149, ['open', 'abierta'], 'ok', 80), ...P.Q(['the door is one thing, the sheet is another', 'una cosa es la puerta, y otra la planilla'], 'ok', 208) }),
      ),
    ),
  ],
}));

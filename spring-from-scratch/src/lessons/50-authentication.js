/* 50 Authenticating: a UserDetailsService finds the user, a PasswordEncoder compares the password with
   the hash that is stored, and there are two ways of asking for both: a form and HTTP Basic. */
SPRING_LESSON('authentication', ({ B, M, F, Q, T, W, tip, at, P, svg, box, label, arrow, fig }) => ({
  intro: B('Somebody says that they are Ana. Find Ana, and compare the password without knowing it.', 'Alguien dice que es Ana. Buscá a Ana, y compará la contraseña sin saberla.'),

  scenes: [
    F(
      B('Find the user, compare the password', 'Buscar al usuario, comparar la contraseña'),
      [
        M('A request arrives and says who sends it: `ana`, with the password `club`. A filter takes both and hands them to the `DaoAuthenticationProvider`, the piece of Spring Security that checks them.', 'Llega un request y dice quién lo manda: `ana`, con la contraseña `club`. Un filtro toma las dos cosas y se las pasa al `DaoAuthenticationProvider`, la pieza de Spring Security que las comprueba.', { go: ['ana, club', 'caller', 'provider', 'purple'], mark: ['gate'], at: 'provider' }),
        M('First it asks your `UserDetailsService`: who is `ana`? It gives back a `UserDetails`: the name, the stored password and the roles.', 'Primero le pregunta a tu `UserDetailsService`: ¿quién es `ana`? Le devuelve un `UserDetails`: el nombre, la contraseña guardada y los roles.', { go: ['UserDetails', 'users', 'provider', 'green'], mark: ['config:2', 'users'], at: 'users' }),
        M('Then it asks your `PasswordEncoder`: does `club` match what is stored? The stored text is not `club`, and nobody can read `club` in it.', 'Después le pregunta a tu `PasswordEncoder`: ¿`club` coincide con lo guardado? El texto guardado no es `club`, y nadie puede leer `club` ahí.', { go: ['matches', 'provider', 'encoder', 'blue'], mark: ['config:4', 'encoder', 'stored'], at: 'encoder' }),
        M('It matches: Ana is authenticated. Only now does the filter let the request go on to your controller.', 'Coincide: Ana queda autenticada. Recién ahora el filtro deja seguir el request hacia tu controller.', { go: ['OK', 'provider', 'gate', 'green'], add: [['pill', 60, 178, 120, '200', 'mint']], mark: ['gate'], at: 'gate' }),
      ],
      B('One finds, and the other one compares. `UserDetailsService` is an interface with one method: if your users live somewhere else, you write another one, and the comparison stays as it is.', 'Uno busca, y el otro compara. `UserDetailsService` es una interfaz con un solo método: si tus usuarios viven en otro lado, escribís otro, y la comparación queda como está.'),
    ),
    F(
      B('What is stored', 'Lo que se guarda'),
      [
        M('The password is not stored as it is. The `PasswordEncoder` turns it into a hash, and that is what the club keeps: a text calculated from it, with no simple way back.', 'La contraseña no se guarda tal cual. El `PasswordEncoder` la convierte en un hash, y eso es lo que guarda el club: un texto calculado a partir de ella, sin una manera simple de volver.', { go: ['club', 'typed', 'encoder', 'purple'], mark: ['encoder', 'result'], at: 'encoder' }),
        M('Before calculating, BCrypt mixes in the salt: a random piece, a new one each time. So the same password gives another hash each time, and the salt is stored in the same text.', 'Antes de calcular, BCrypt mezcla la sal: un pedazo al azar, nuevo cada vez. Por eso la misma contraseña da otro hash cada vez, y la sal queda guardada en el mismo texto.', { go: [B('salt', 'sal'), 'bcrypt', 'salt', 'blue'], mark: ['salt'], at: 'salt' }),
        M('To compare, `matches` takes the salt from what is stored, repeats the calculation with the password that was typed, and looks at whether it gives the same.', 'Para comparar, `matches` toma la sal de lo guardado, repite el cálculo con la contraseña que escribieron, y mira si da lo mismo.', { go: [B('salt', 'sal'), 'salt', 'bcrypt', 'blue'], mark: ['bcrypt', 'result'], at: 'bcrypt' }),
        M('How does it know that BCrypt made this one? By the prefix. The `DelegatingPasswordEncoder` compares nothing itself: it reads the prefix and hands the work to the encoder with that name.', '¿Cómo sabe que este es de BCrypt? Por el prefijo. El `DelegatingPasswordEncoder` no compara nada él mismo: lee el prefijo y le pasa el trabajo al encoder de ese nombre.', { go: ['{bcrypt}', 'prefix', 'bcrypt', 'orange'], mark: ['prefix'], at: 'prefix' }),
      ],
      B('A hash protects what is stored, not a password that is easy to guess: whoever steals the hash can try one word after another. BCrypt is slow on purpose, so that trying costs.', 'Un hash protege lo guardado, no una contraseña fácil de adivinar: quien se roba el hash puede probar una palabra detrás de otra. BCrypt es lento a propósito, para que probar cueste.'),
    ),
    F(
      B('Two ways of asking who you are', 'Dos maneras de preguntar quién sos'),
      [
        M('A person in a browser and a program ask for the same address, and neither says who it is. Your configuration asks for an authenticated user in every request, so none of the two reaches the controller.', 'Una persona en un navegador y un programa piden la misma dirección, y ninguno dice quién es. Tu configuración pide un usuario autenticado en todos los requests, así que ninguno de los dos llega al controller.', { mark: ['config:1', 'browser', 'program'], at: 'config' }),
        M('The browser asks for a page. For it there is `formLogin()`: it is sent to `/login`, a page with a form that Spring Security writes for you.', 'El navegador pide una página. Para él está `formLogin()`: lo mandan a `/login`, una página con un formulario que Spring Security escribe por vos.', { go: ['/login', 'form', 'browser', 'blue'], add: [['text', 135, 184, B('302, go to /login', '302, andá a /login'), 12.5, 'blue']], mark: ['config:2'], at: 'form' }),
        M('The program asks for JSON. For it there is `httpBasic()`: a 401 with the header `WWW-Authenticate: Basic`, which says how to identify itself.', 'El programa pide JSON. Para él está `httpBasic()`: un 401 con la cabecera `WWW-Authenticate: Basic`, que dice cómo identificarse.', { go: ['401', 'basic', 'program', 'blue'], add: [['text', 135, 308, '401, WWW-Authenticate: Basic', 12.5, 'blue']], mark: ['config:3'], at: 'basic' }),
        M('Each one comes back with `ana` and `club`: the browser in the fields of the form, the program in a header. Both go to the same check. If it goes well, the filters let the request go on.', 'Cada uno vuelve con `ana` y `club`: el navegador en los campos del formulario, el programa en una cabecera. Los dos van a la misma comprobación. Si sale bien, los filtros dejan seguir el request.', { go: ['ana, club', 'browser', 'provider', 'purple'], add: [['call', 367, 124, 326, 124, 'ana', true], ['call', 326, 285, 386, 285]], mark: ['provider', 'controller'], at: 'provider' }),
      ],
      B('They change how the password travels, not how it is checked. And neither of the two hides it on the way: in HTTP Basic it goes in Base64, which anybody can undo. That is the job of HTTPS.', 'Cambia cómo viaja la contraseña, no cómo se comprueba. Y ninguna de las dos la esconde en el camino: en HTTP Basic va en Base64, que cualquiera puede deshacer. De eso se ocupa HTTPS.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('AUTHENTICATING', 'AUTENTICAR');

    if (step === 0) {
      const attempt = k.value('attempt', 'right'), from = k.value('from', 'memory');
      const right = attempt === 'right', unknown = attempt === 'unknown', own = from === 'own';
      const said = right ? 'ana, club' : unknown ? 'zoe, club' : 'ana, tennis';
      let s = k.heading(title, t('One finds the user, and the other one compares.', 'Uno busca al usuario, y el otro compara.')) + k.moment('call');
      s += k.caller('caller', 35, 116, 170, t('a request', 'un request'), said, { info: t('It brings a name and a password. Until they are checked, it is only somebody who says so.', 'Trae un nombre y una contraseña. Hasta que se comprueben, es solo alguien que lo dice.') });
      s += k.gate('gate', 238, 100, 82, t('filter', 'filtro'), { open: right, info: t('The filter of Spring Security that takes the name and the password from the request.', 'El filtro de Spring Security que toma el nombre y la contraseña del request.') });
      s += k.call(208, 141, 234, 141);
      s += k.call(282, 141, 306, 141);
      s += k.box(310, 108, 415, 66, 'DaoAuthenticationProvider', t('asks one, then the other', 'le pregunta a uno, después al otro'), C.blue, 'provider', t('It belongs to Spring Security: you do not write it. It uses your two beans.', 'Es de Spring Security: no lo escribís vos. Usa tus dos beans.'));
      s += k.container('container', 310, 240, 415, 118);
      s += k.call(498, 176, 498, 262, { label: t('1. who is it?', '1. ¿quién es?'), color: C.blue });
      s += k.call(622, 176, 622, 262, { label: t('2. does it match?', '2. ¿coincide?'), color: unknown ? C.line : C.blue });
      s += k.bean('users', 322, 266, 190, own ? t('the one you wrote', 'el que escribiste') : 'users', own ? 'AccountUserDetailsService' : 'InMemoryUserDetailsManager', { info: own ? t('AccountUserDetailsService, written by the club: it looks in its own accounts.', 'AccountUserDetailsService, escrito por el club: busca en sus propias cuentas.') : t('A UserDetailsService of Spring Security, with its users in memory.', 'Un UserDetailsService de Spring Security, con sus usuarios en memoria.') });
      s += k.bean('encoder', 526, 266, 188, 'passwordEncoder', 'DelegatingPasswordEncoder', { info: t('It compares what was typed with what is stored.', 'Compara lo que escribieron con lo guardado.') });
      s += k.mono(322, 344, unknown ? t('zoe: not found', 'zoe: no está') : 'ana  {bcrypt}$2a$10$...', 11.5, unknown ? C.red : C.green, 'start', 'data-node="stored"');
      s += k.code('config', 35, 232, 252, own ? t('your two beans', 'tus dos beans') : 'SecurityConfig.java', [own ? '@Component' : '@Bean', own ? 'class AccountUserDetailsService' : 'UserDetailsService users(...)', '@Bean', 'PasswordEncoder passwordEncoder()'], {
        size: 11.5,
        info: t('The two beans that you write, shortened.', 'Los dos beans que escribís vos, abreviados.'),
        lines: { 2: t('Who finds the users.', 'Quién busca a los usuarios.'), 4: t('Who compares the passwords.', 'Quién compara las contraseñas.') },
      });
      if (!right) s += k.pill(60, 178, 120, '401', C.fail);
      k.toggle('attempt', 'What the request says', 'Lo que dice el request', [['right', 'ana, club', 'ana, club'], ['wrong', 'ana, tennis', 'ana, tennis'], ['unknown', 'zoe, club', 'zoe, club']], attempt);
      k.toggle('from', 'Who finds the users', 'Quién busca a los usuarios', [['memory', 'in memory', 'en memoria'], ['own', 'one that you write', 'uno que escribís']], from);
      return s;
    }

    if (step === 1) {
      const kept = k.value('kept', 'bcrypt');
      const noop = kept === 'noop', none = kept === 'none';
      const claim = none ? t('Without a prefix, nobody knows how to compare.', 'Sin prefijo, nadie sabe cómo comparar.') : noop ? t('{noop} compares as it is: it protects nothing.', '{noop} compara tal cual: no protege nada.') : t('A hash is stored, and its prefix says how.', 'Se guarda un hash, y su prefijo dice cómo.');
      let s = k.heading(title, claim) + k.moment('call');
      s += k.caller('typed', 35, 150, 170, t('what is typed', 'lo que se escribe'), 'club', { info: t('The password, as the person writes it. It is not stored anywhere.', 'La contraseña, como la escribe la persona. No se guarda en ningún lado.') });
      s += k.call(208, 175, 264, 175);
      s += k.container('container', 270, 108, 455, 142);
      s += k.bean('encoder', 288, 126, 419, 'passwordEncoder', 'DelegatingPasswordEncoder', { info: t('It reads the prefix, and hands the work to one of the encoders below.', 'Lee el prefijo, y le pasa el trabajo a uno de los encoders de abajo.') });
      s += k.box(288, 192, 212, 46, 'BCryptPasswordEncoder', '{bcrypt}', kept === 'bcrypt' ? C.blue : C.line, 'bcrypt', t('It calculates hashes with BCrypt, and compares them.', 'Calcula hashes con BCrypt, y los compara.'));
      s += k.box(512, 192, 195, 46, 'NoOpPasswordEncoder', '{noop}', noop ? C.blue : C.line, 'noop', t('It calculates nothing: it compares the two texts as they are. Only for tests and old data.', 'No calcula nada: compara los dos textos como están. Solo para tests y datos viejos.'));
      s += k.txt(35, 270, t('WHAT IS STORED FOR ana', 'LO QUE SE GUARDA PARA ana'), 11, C.muted, 'start', 'letter-spacing="1.2" font-weight="700"');
      if (none) {
        s += k.box(35, 279, 118, 52, '?', t('no prefix', 'sin prefijo'), C.red, 'prefix', t('There is nothing here, so no encoder is chosen.', 'Acá no hay nada, así que no se elige ningún encoder.'));
        s += k.box(159, 279, 130, 52, 'club', t('as it is', 'tal cual'), C.orange, 'result', t('The password, stored as text.', 'La contraseña, guardada como texto.'));
        s += k.output('error', 35, 350, 480, 'IllegalArgumentException', ['There is no PasswordEncoder mapped for the id "null"'], { info: t('What the encoder throws. The lab prints it.', 'Lo que lanza el encoder. El laboratorio lo imprime.') });
      } else if (noop) {
        s += k.box(35, 279, 118, 52, '{noop}', t('prefix', 'prefijo'), C.orange, 'prefix', t('It says: compare it as it is.', 'Dice: comparalo tal cual.'));
        s += k.box(159, 279, 130, 52, 'club', t('as it is', 'tal cual'), C.red, 'result', t('The password, readable by anybody who sees it.', 'La contraseña, que lee cualquiera que la vea.'));
      } else {
        s += k.box(35, 279, 118, 52, '{bcrypt}', t('prefix', 'prefijo'), C.orange, 'prefix', t('Which encoder made it.', 'Qué encoder lo hizo.'));
        s += k.box(159, 279, 118, 52, '$2a$10$', t('version and cost', 'versión y costo'), C.green, 'cost', t('The version of BCrypt, and how much work each calculation takes: 10 by default.', 'La versión de BCrypt, y cuánto trabajo lleva cada cálculo: 10 por defecto.'));
        s += k.box(283, 279, 170, 52, t('salt', 'sal'), t('random, new each time', 'al azar, nueva cada vez'), C.green, 'salt', t('The random piece that was mixed in. It is not secret.', 'El pedazo al azar que se mezcló. No es secreto.'));
        s += k.box(459, 279, 266, 52, t('result', 'resultado'), t('calculated with the password and the salt', 'calculado con la contraseña y la sal'), C.green, 'result', t('What is compared.', 'Lo que se compara.'));
      }
      k.toggle('kept', 'What is stored', 'Lo que está guardado', [['bcrypt', '{bcrypt} and a hash', '{bcrypt} y un hash'], ['noop', '{noop}club', '{noop}club'], ['none', 'club, no prefix', 'club, sin prefijo']], kept);
      return s;
    }

    let s = k.heading(title, t('A form for people, a header for programs.', 'Un formulario para personas, una cabecera para programas.')) + k.moment('call');
    s += k.caller('browser', 35, 112, 200, t('a browser', 'un navegador'), 'Accept: text/html', { info: t('It asks for /members/1, and it would like a page.', 'Pide /members/1, y le gustaría una página.') });
    s += k.caller('program', 35, 236, 200, t('a program', 'un programa'), 'Accept: application/json', { info: t('It asks for /members/1, and it wants JSON.', 'Pide /members/1, y quiere JSON.') });
    s += k.zone(241, 88, 82, 252, '', C.blue) + k.txt(282, 333, t('the filters', 'los filtros'), 11, C.muted, 'middle');
    s += k.gate('form', 262, 98, 78, 'formLogin()', { info: t('It sends whoever did not say who they are to a form, and reads the form when it comes back.', 'Manda a un formulario a quien no dijo quién es, y lee el formulario cuando vuelve.') });
    s += k.gate('basic', 262, 222, 78, 'httpBasic()', { info: t('It asks for a name and a password in a header of the request, and reads them there.', 'Pide un nombre y una contraseña en una cabecera del request, y los lee ahí.') });
    s += k.call(238, 137, 258, 137);
    s += k.call(238, 261, 258, 261);
    s += k.route([[305, 137], [366, 137]], C.blue);
    s += k.route([[305, 261], [340, 261], [340, 162], [366, 162]], C.blue);
    s += k.box(370, 118, 355, 66, 'DaoAuthenticationProvider', t('the same check for both', 'la misma comprobación para los dos'), C.blue, 'provider', t('It finds the user and compares the password, wherever they came from.', 'Busca al usuario y compara la contraseña, vengan de donde vengan.'));
    s += k.container('container', 370, 226, 355, 88);
    s += k.bean('controller', 390, 246, 315, 'memberController', 'GET /members/1', { info: t('Your code. A request only gets here once it is authenticated.', 'Tu código. Un request llega acá recién cuando está autenticado.') });
    s += k.code('config', 35, 346, 382, t('SecurityConfig.java, in configure(http)', 'SecurityConfig.java, en configure(http)'), ['http.authorizeRequests().anyRequest().authenticated();', 'http.formLogin();', 'http.httpBasic();'], {
      size: 11,
      info: t('The method configure of the class that extends WebSecurityConfigurerAdapter.', 'El método configure de la clase que extiende WebSecurityConfigurerAdapter.'),
      lines: {
        1: t('Every request has to come from an authenticated user.', 'Todo request tiene que venir de un usuario autenticado.'),
        2: t('It turns on the form.', 'Prende el formulario.'),
        3: t('It turns on HTTP Basic.', 'Prende HTTP Basic.'),
      },
    });
    return s;
  },

  experiment: B('In the second scene, change what is stored. Which encoder works in each case, and when does none of them?', 'En la segunda escena, cambiá lo que está guardado. ¿Qué encoder trabaja en cada caso, y cuándo ninguno?'),

  lab: [
    {
      title: B('Three users in memory', 'Tres usuarios en memoria'),
      text: B('Open `SecurityConfig`. It extends `WebSecurityConfigurerAdapter`, the class where this version configures security, and declares three users in an `InMemoryUserDetailsManager`: `ana`, `bruno` and `carla`. In this lab the password of the three is `club`. The experiment sends four requests to `/members/1`.', 'Abrí `SecurityConfig`. Extiende `WebSecurityConfigurerAdapter`, la clase donde esta versión configura la seguridad, y declara tres usuarios en un `InMemoryUserDetailsManager`: `ana`, `bruno` y `carla`. En este laboratorio la contraseña de los tres es `club`. El experimento manda cuatro requests a `/members/1`.'),
      open: ['SecurityConfig.java', 'MemberController.java'],
      predict: B('A wrong password and a user who does not exist: do they get different answers?', 'Una contraseña equivocada y un usuario que no existe: ¿reciben responses distintas?'),
      scene: 0,
      run: 'usersInMemory',
      see: [T('Only one gets in. The other three get the same 401.', 'Entra uno solo. Los otros tres reciben el mismo 401.', 'without credentials: 401', 'ana, club: 200', 'ana, tennis: 401', 'zoe, club: 401')],
      why: B('Spring Security does not say which of the two things failed, on purpose: if it did, somebody could try names until finding out which ones exist.', 'Spring Security no dice cuál de las dos cosas falló, a propósito: si lo dijera, alguien podría probar nombres hasta averiguar cuáles existen.'),
      limit: B('Users in memory are lost when the application stops, and changing one means changing the code. They are good for a lab, not for the members of a club.', 'Los usuarios en memoria se pierden cuando la aplicación se frena, y cambiar uno es cambiar el código. Sirven para un laboratorio, no para los socios de un club.'),
    },
    {
      title: B('The same password, hashed twice', 'La misma contraseña, dos veces'),
      text: B('There is no web here: only the `PasswordEncoder`. The experiment gives it `club` twice and compares the two results. It shows how they start and how long they are, because the rest changes in each run.', 'Acá no hay web: solo el `PasswordEncoder`. El experimento le da `club` dos veces y compara los dos resultados. Muestra cómo empiezan y cuánto miden, porque el resto cambia en cada corrida.'),
      open: ['AuthenticationTest.java'],
      predict: B('The same password twice. Will the two hashes be equal?', 'La misma contraseña dos veces. ¿Los dos hashes van a ser iguales?'),
      scene: 1,
      run: 'hashedTwice',
      see: [T('Two different texts, and the password matches both.', 'Dos textos distintos, y la contraseña coincide con los dos.', 'Starts with: {bcrypt}$2a$10$', 'Length after the prefix: 60', 'Are the two equal? false', 'Does club match the first? true', 'And the second? true', 'Does Club match? false')],
      why: B('Each one took its own salt, at random, and has it written inside. That is why you do not compare a hash with `equals`: you ask `matches`, which uses the salt of the stored one.', 'Cada uno tomó su propia sal, al azar, y la lleva escrita adentro. Por eso un hash no se compara con `equals`: se le pregunta a `matches`, que usa la sal del guardado.'),
      limit: B('With the salt, two people with the same password do not have the same hash. It does not make a weak password strong.', 'Con la sal, dos personas con la misma contraseña no tienen el mismo hash. No vuelve fuerte una contraseña débil.'),
    },
    {
      title: B('The prefix decides', 'Decide el prefijo'),
      text: B('The encoder of the club is a `DelegatingPasswordEncoder`: it has several inside, each one with a name. `{bcrypt}` is for the hashes, and `{noop}` compares the text as it is. The experiment asks about three stored texts, and in the third one the prefix lies.', 'El encoder del club es un `DelegatingPasswordEncoder`: adentro tiene varios, cada uno con un nombre. `{bcrypt}` es el de los hashes, y `{noop}` compara el texto tal cual. El experimento pregunta por tres textos guardados, y en el tercero el prefijo miente.'),
      open: ['SecurityConfig.java', 'AuthenticationTest.java'],
      predict: B('A good hash of `club`, but with the prefix `{noop}`. Does `club` match?', 'Un hash bueno de `club`, pero con el prefijo `{noop}`. ¿`club` coincide?'),
      scene: 1,
      run: 'prefixDecides',
      see: [T('The third one does not match.', 'El tercero no coincide.', '{bcrypt} and the hash: true', '{noop} and the word club: true', '{noop} and the hash: false')],
      why: B('With `{noop}` it compares `club` with the text of the hash, letter by letter, and they are different texts. The encoder does not look at what the hash seems to be: it believes the prefix.', 'Con `{noop}` compara `club` con el texto del hash, letra por letra, y son textos distintos. El encoder no mira qué parece ser el hash: le cree al prefijo.'),
      limit: B('`{noop}` is a password stored as text: whoever reads the table knows it. It is there for tests and to live with old data.', '`{noop}` es una contraseña guardada como texto: quien lee la tabla la sabe. Está para tests y para convivir con datos viejos.'),
    },
    {
      title: B('A password without a prefix', 'Una contraseña sin prefijo'),
      text: B('It happens when somebody writes a password by hand, or brings a table from an older application. The experiment asks the same encoder whether `club` matches the stored text `club`.', 'Pasa cuando alguien escribe una contraseña a mano, o trae una tabla de una aplicación más vieja. El experimento le pregunta al mismo encoder si `club` coincide con el texto guardado `club`.'),
      open: ['AuthenticationTest.java'],
      predict: B('The two texts are equal, letter by letter. True, false, or something else?', 'Los dos textos son iguales, letra por letra. ¿Verdadero, falso, u otra cosa?'),
      scene: 1,
      run: 'withoutPrefix',
      see: [T('Something else: an exception.', 'Otra cosa: una excepción.', 'IllegalArgumentException', 'There is no PasswordEncoder mapped for the id "null"')],
      why: B('The `id` is the name between braces. There is none, so it is `null`, and no encoder has that name. It prefers to fail rather than guess.', 'El `id` es el nombre entre llaves. No hay ninguno, así que es `null`, y ningún encoder se llama así. Prefiere fallar antes que adivinar.'),
      limit: B('This is how the `DelegatingPasswordEncoder` works. A `BCryptPasswordEncoder` alone neither writes nor expects a prefix: if you declare that one as your bean, the stored hashes go without it.', 'Es así con el `DelegatingPasswordEncoder`. Un `BCryptPasswordEncoder` solo no escribe ni espera un prefijo: si declarás ese como tu bean, los hashes guardados van sin él.'),
    },
    {
      title: B('How the credentials are asked for', 'Cómo se piden las credenciales'),
      text: B('In `SecurityConfig`, look at the three lines of `configure`: every request has to be authenticated, and there are a form and HTTP Basic. The experiment asks for the same address twice without saying who it is. The only thing that changes is the header `Accept`.', 'En `SecurityConfig`, mirá las tres líneas de `configure`: todo request tiene que estar autenticado, y hay un formulario y HTTP Basic. El experimento pide dos veces la misma dirección sin decir quién es. Lo único que cambia es la cabecera `Accept`.'),
      open: ['SecurityConfig.java', 'AuthenticationTest.java'],
      predict: B('Will the one that asks for a page and the one that asks for JSON get the same answer?', '¿El que pide una página y el que pide JSON van a recibir la misma response?'),
      scene: 2,
      run: 'twoWaysOfAsking',
      see: [T('One is sent to the form, and the other one gets a 401 that says how to identify itself.', 'A uno lo mandan al formulario, y el otro recibe un 401 que dice cómo identificarse.', 'Accept text/html: 302, Location /login', 'Accept application/json: 401, WWW-Authenticate Basic realm="Realm"')],
      why: B('With the two turned on, Spring Security chooses by what the client says that it accepts. A program would not know what to do with a page that has a form.', 'Con las dos prendidas, Spring Security elige por lo que el cliente dice que acepta. Un programa no sabría qué hacer con una página que tiene un formulario.'),
      limit: B('Choosing how to ask does not limit how to answer: a browser that sends the header of HTTP Basic also gets in.', 'Que elija cómo preguntar no limita cómo contestar: un navegador que manda la cabecera de HTTP Basic también entra.'),
    },
    {
      title: B('The form, in the browser', 'El formulario, en el navegador'),
      text: B('Start the application, wait for the line that says `Tomcat started` and open `http://127.0.0.1:18100/members/1`. Sign in with `ana` and a wrong password, and then with `club`. Stop the application with Ctrl+C when you finish.', 'Arrancá la aplicación, esperá la línea que dice `Tomcat started` y abrí `http://127.0.0.1:18100/members/1`. Entrá con `ana` y una contraseña equivocada, y después con `club`. Cuando termines, frenala con Ctrl+C.'),
      open: ['SecurityConfig.java'],
      predict: B('You asked for `/members/1` and they sent you to `/login`. After signing in, where do you end up?', 'Pediste `/members/1` y te mandaron a `/login`. Después de entrar, ¿dónde terminás?'),
      scene: 2,
      app: true,
      see: [
        T('The port, when it starts.', 'El puerto, al arrancar.', "INFO  TomcatWebServer: Tomcat started on port(s): 18100 (http) with context path ''"),
        W('The form, which nobody at the club wrote.', 'El formulario, que nadie del club escribió.', '/login', { text: 'Please sign in' }),
        W('After signing in, the member that you had asked for.', 'Después de entrar, el socio que habías pedido.', '/members/1', { text: '{"id":1,"name":"Ana"}', user: 'ana:club' }),
      ],
      why: B('Spring Security kept the request that it had stopped, and takes you back to it. Then a cookie identifies your session: that is why, if you reload the page, it does not ask you again.', 'Spring Security guardó el request que había frenado, y te devuelve a él. Después una cookie identifica tu sesión: por eso, si recargás la página, no te vuelve a preguntar.'),
      limit: B('This page is to get started: an application for people brings its own. It takes its styles from the Internet, so without a connection it looks bare, and works the same.', 'Esta página es para arrancar: una aplicación para personas trae la suya. Toma sus estilos de Internet, así que sin conexión se ve pelada, y funciona igual.'),
    },
    {
      title: B('The users of the club', 'Los usuarios del club'),
      text: B('`AccountUserDetailsService` implements the interface `UserDetailsService`: it looks for the name in `Accounts` and gives back a `UserDetails` with what it found. The experiment turns on the profile `accounts`, which uses this one instead of the one in memory.', '`AccountUserDetailsService` implementa la interfaz `UserDetailsService`: busca el nombre en `Accounts` y devuelve un `UserDetails` con lo que encontró. El experimento activa el perfil `accounts`, que hace entrar a este y deja afuera al de memoria.'),
      open: ['AccountUserDetailsService.java', 'Accounts.java', 'SecurityConfig.java'],
      predict: B('Ana is stored with a hash and Bruno with `{noop}`. Can both get in, in the same application?', 'Ana está guardada con un hash y Bruno con `{noop}`. ¿Pueden entrar los dos, en la misma aplicación?'),
      scene: 0,
      run: 'ownUsers',
      see: [T('Both. And nobody touched the filters, the encoder or the controller.', 'Los dos. Y nadie tocó los filtros, el encoder ni el controller.', 'Who finds the users: AccountUserDetailsService', 'ana, stored with {bcrypt}: 200', 'bruno, stored with {noop}: 200', 'zoe, not in the accounts: 401')],
      why: B('Spring Security looks for a bean of the type `UserDetailsService` and uses it. The one that the club wrote only finds the user and hands it over: the prefix of each account says how it is compared.', 'Spring Security busca un bean del tipo `UserDetailsService` y lo usa. El del club solo busca y entrega: el prefijo de cada cuenta dice cómo se compara.'),
      limit: B('If the user is not there, the method throws `UsernameNotFoundException`: it does not return `null`. And here `Accounts` is a list; with a table, the only thing that changes is how it looks for the name.', 'Si el usuario no está, el método lanza `UsernameNotFoundException`: no devuelve `null`. Y acá `Accounts` es una lista; con una tabla, lo único que cambia es cómo busca el nombre.'),
      change: {
        text: B('In `Accounts`, take the prefix away from the password of Bruno: leave `"club"` instead of `"{noop}club"`, and run it again.', 'En `Accounts`, sacale el prefijo a la contraseña de Bruno: dejá `"club"` en lugar de `"{noop}club"`, y volvé a correr.'),
        result: B('Now Bruno gets a 401, as if the password were wrong, and it ends with `FAILED`. The reason is only in the log, above those lines: the exception of the encoder that found no prefix. The exception ends in a 500, but the server looks for its error page, `/error`, and your rule asks for a user there too: that is where the 401 comes from. Put `{noop}` back when you finish.', 'Ahora Bruno recibe un 401, como si la contraseña estuviera mal, y termina con `FAILED`. El motivo está solo en el log, arriba de esas líneas: la excepción del encoder que no encontró prefijo. La excepción termina en un 500, pero el servidor busca su página de error, `/error`, y tu regla también ahí pide un usuario: de ahí sale el 401. Volvé a poner `{noop}` cuando termines.'),
        covered: 'withoutPrefix',
      },
    },
  ],

  takeaway: B(
    'To authenticate, a `UserDetailsService` finds the user and a `PasswordEncoder` compares the password with a stored hash, whose prefix says how it was made. `formLogin()` and `httpBasic()` are two ways of asking for the same data. You write where the users are; Spring Security does the rest.',
    'Para autenticar, un `UserDetailsService` busca al usuario y un `PasswordEncoder` compara la contraseña con un hash guardado, cuyo prefijo dice cómo se hizo. `formLogin()` y `httpBasic()` son dos maneras de pedir los mismos datos. Vos escribís dónde están los usuarios; el resto lo hace Spring Security.',
  ),

  source: ['Spring Security 5.5 · Username/Password Authentication', 'https://docs.spring.io/spring-security/site/docs/5.5.x/reference/html5/#servlet-authentication-unpwd'],

  changed: {
    since: '6.0',
    text: B('In Spring Security 6.0 `WebSecurityConfigurerAdapter` was removed; 5.7 had already deprecated it. In its place you declare a bean of the type `SecurityFilterChain`, in a method that receives the `HttpSecurity`.', 'En Spring Security 6.0 se eliminó `WebSecurityConfigurerAdapter`, que ya estaba deprecada desde la 5.7. En su lugar se declara un bean del tipo `SecurityFilterChain`, en un método que recibe el `HttpSecurity`.'),
    source: ['Spring Security 5.8 · Configuration Migrations', 'https://docs.enterprise.spring.io/spring-security/reference/5.8/migration/servlet/config.html'],
  },

  terms: [
    {
      id: 'user-details-service',
      short: B('The interface that finds a user by name. Its only method, `loadUserByUsername`, returns a `UserDetails`: the name, the stored password and what the user may do.', 'La interfaz que busca un usuario por su nombre. Su único método, `loadUserByUsername`, devuelve un `UserDetails`: el nombre, la contraseña guardada y lo que el usuario puede hacer.'),
      more: B('It compares no password. Spring Security brings one with the users in memory, `InMemoryUserDetailsManager`, and another one that reads them from a database.', 'No compara ninguna contraseña. Spring Security trae uno con los usuarios en memoria, `InMemoryUserDetailsManager`, y otro que los lee de una base de datos.'),
      match: { en: ['UserDetailsService'], es: ['UserDetailsService'] },
      see: ['password-encoder', 'authentication'],
      scene: 0,
    },
    {
      id: 'password-encoder',
      short: B('The interface that turns a password into what is stored, with `encode`, and says whether another one matches it, with `matches`.', 'La interfaz que convierte una contraseña en lo que se guarda, con `encode`, y dice si otra coincide, con `matches`.'),
      more: B('`BCryptPasswordEncoder` calculates a hash. `DelegatingPasswordEncoder` has several and chooses by the prefix, such as `{bcrypt}`: that is how old and new hashes live in the same table.', '`BCryptPasswordEncoder` calcula un hash. `DelegatingPasswordEncoder` tiene varios y elige por el prefijo, como `{bcrypt}`: así conviven en la misma tabla los hashes viejos y los nuevos.'),
      match: { en: ['PasswordEncoder'], es: ['PasswordEncoder'] },
      see: ['hash', 'user-details-service'],
      scene: 1,
    },
    {
      id: 'hash',
      term: B('Hash', 'Hash'),
      short: B('A text calculated from another one, from which there is no simple way back. It lets you check a password without keeping it.', 'Un texto calculado a partir de otro, desde el que no hay una manera simple de volver. Permite comprobar una contraseña sin guardarla.'),
      more: B('It is not encryption: there is no key that undoes it. For passwords a slow one is used, such as BCrypt, with a salt.', 'No es cifrar: no hay una clave que lo deshaga. Para contraseñas se usa uno lento, como BCrypt, con una sal.'),
      match: { en: ['hash', 'hashes'], es: ['hash', 'hashes'] },
      see: ['salt', 'password-encoder'],
      figure: fig((t) => svg(360, 110,
        box(8, 14, 84, 28, 'club') + arrow(92, 28, 130, 28) + box(132, 14, 96, 28, [['BCrypt', 'gl-b']], 'gl-hot') + arrow(228, 28, 262, 28, 'gl-ok') + box(264, 14, 88, 28, '$2a$10$...') +
        label(180, 74, t('and there is no arrow back', 'y no hay flecha de vuelta'), 'gl-s', 'middle') +
        label(180, 96, t('to check: calculate again, and compare', 'para comprobar: calcular otra vez, y comparar'), 'gl-s', 'middle'),
      ), B('The password goes in and a text comes out. To check another password, the same path is walked again.', 'Entra la contraseña y sale un texto. Para comprobar otra contraseña, se recorre el mismo camino otra vez.')),
    },
    {
      id: 'salt',
      term: B('Salt', 'Sal'),
      short: B('A random piece that is mixed with the password before calculating its hash, so that the same password does not always give the same one.', 'Un pedazo al azar que se mezcla con la contraseña antes de calcular su hash, para que la misma contraseña no dé siempre el mismo.'),
      more: B('It is not secret: BCrypt writes it in the same text as the hash. It makes useless a table of hashes calculated beforehand.', 'No es secreta: BCrypt la escribe en el mismo texto que el hash. Vuelve inútil una tabla de hashes calculados de antemano.'),
      match: { en: ['salt'], es: ['sal'] },
      see: ['hash'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('What does an application keep so that it can check the password of Ana?', '¿Qué guarda una aplicación para poder comprobar la contraseña de Ana?'),
      [
        B('The password, encrypted with a key that only the application knows', 'La contraseña, cifrada con una clave que solo sabe la aplicación'),
        B('The password as it is, in a table that only the application reads', 'La contraseña tal cual, en una tabla que solo lee la aplicación'),
        B('A hash with its salt, from which the password does not come back', 'Un hash con su sal, desde el que no se vuelve a la contraseña'),
      ],
      2,
      B('To check it, nobody has to know it: the calculation is repeated with what was typed, and the results are compared. If the table is stolen, the passwords are not written there.', 'Para comprobarla nadie tiene que saberla: se repite el cálculo con lo que escribieron, y se comparan los resultados. Si se roban la tabla, las contraseñas no están escritas ahí.'),
      [
        B('Whoever gets the key gets all the passwords. What `BCryptPasswordEncoder` does has no key that undoes it.', 'Quien consigue la clave consigue todas las contraseñas. Lo que hace `BCryptPasswordEncoder` no tiene una clave que lo deshaga.'),
        B('It is what `{noop}` does, and a stolen copy of the table is enough to read them all.', 'Es lo que hace `{noop}`, y alcanza con una copia robada de la tabla para leerlas todas.'),
        null,
      ],
      tip(
        2,
        at('The bar of the club keeps a glass of the juice that somebody invented. They never said which fruits it has.', 'El bar del club guarda un vaso del jugo que inventó alguien. Nunca dijo qué frutas tiene.', { shelf: P.L(60, 45, 200, 110), sname: P.X(160, 36, ['the bar', 'el bar'], 'dim'), glass: P.R(110, 87, ['juice', 'jugo'], 'gold', 100) }),
        at('One day a person arrives and says: it is mine, it has orange and peach.', 'Un día llega una persona y dice: es mío, tiene naranja y durazno.', { who: P.B(380, 60, 210, 80, ['orange, peach', 'naranja, durazno'], 'hot', ['says the person', 'dice la persona']), ...P.Q(['How does the bar check it, if it never knew the fruits?', '¿Cómo lo comprueba el bar, si nunca supo las frutas?'], 'hot', 200) }),
        at('It makes the juice again with those fruits, and compares the two glasses. Nobody gets the fruits back from a juice: the glass is the hash.', 'Hace otra vez el jugo con esas frutas, y compara los dos vasos. De un jugo nadie saca las frutas de vuelta: el vaso es el hash.', { glass: P.R(110, 87, 'hash', 'ok', 100), who: P.B(380, 60, 210, 80, ['another juice', 'otro jugo'], 'ok', ['made with what they said', 'hecho con lo que dijo']), same: P.A(372, 100, 268, 100, 'ok'), ...P.Q(['do it again, and compare', 'hacerlo de nuevo, y comparar'], 'ok', 200) }),
      ),
    ),
    Q(
      B('In a table, the stored password of Bruno is the text `club`, with nothing in front. The encoder is a `DelegatingPasswordEncoder`, and Bruno types `club`. What happens?', 'En una tabla, la contraseña guardada de Bruno es el texto `club`, sin nada adelante. El encoder es un `DelegatingPasswordEncoder`, y Bruno escribe `club`. ¿Qué pasa?'),
      [
        B('It throws an exception, because there is no prefix to choose by', 'Lanza una excepción, porque no hay un prefijo por el cual elegir'),
        B('It matches, because the two texts are equal letter by letter', 'Coincide, porque los dos textos son iguales letra por letra'),
        B('It does not match, because BCrypt compares it by default as a hash', 'No coincide, porque BCrypt la compara por defecto como un hash'),
      ],
      0,
      B('That encoder reads the prefix, and then hands over the work. Without a prefix the name is `null`, no encoder is called that, and it throws an `IllegalArgumentException`. For a text as it is, the prefix is `{noop}`.', 'Ese encoder lee el prefijo, y recién ahí pasa el trabajo. Sin prefijo el nombre es `null`, ningún encoder se llama así, y lanza una `IllegalArgumentException`. Para un texto tal cual, el prefijo es `{noop}`.'),
      [
        null,
        B('Somebody would have to decide to compare them like that, and that is what `{noop}` says. Here nothing says it.', 'Alguien tendría que decidir compararlos así, y eso es lo que dice `{noop}`. Acá no lo dice nada.'),
        B('It uses BCrypt to write new hashes. To compare, it does not assume any encoder.', 'BCrypt es el que usa para escribir hashes nuevos. Para comparar no da ninguno por supuesto.'),
      ],
      tip(
        2,
        at('In the storeroom of the club each locker has a label: it says whether it opens with a key or with a number.', 'En el depósito del club cada casillero tiene una etiqueta: dice si se abre con llave o con un número.', { l1: P.B(40, 50, 160, 90, ['locker 1', 'casillero 1']), t1: P.R(70, 146, ['key', 'llave'], 'gold', 100), l2: P.B(240, 50, 160, 90, ['locker 2', 'casillero 2']), t2: P.R(270, 146, ['number', 'número'], 'gold', 100) }),
        at('They bring a third one, and it has no label. The caretaker has the keys and the list of numbers.', 'Traen un tercero, y no tiene etiqueta. El encargado tiene las llaves y la lista de números.', { l3: P.B(440, 50, 160, 90, ['locker 3', 'casillero 3'], 'hot'), t3: P.R(470, 146, '?', 'bad', 100), ...P.Q(['Which of the two does the caretaker try?', '¿Cuál de las dos cosas prueba el encargado?'], 'hot', 205) }),
        at('Neither: the caretaker does not guess, and says that this one cannot be opened. The label is the prefix, and the caretaker is the encoder.', 'Ninguna: el encargado no adivina, y avisa que ese no se puede abrir. La etiqueta es el prefijo, y el encargado es el encoder.', { t1: P.R(70, 146, '{bcrypt}', 'ok', 100), t2: P.R(270, 146, '{noop}', 'ok', 100), t3: P.R(470, 146, 'null', 'bad', 100), ...P.Q(['without a label, it is not opened', 'sin etiqueta, no se abre'], 'ok', 205) }),
      ),
    ),
    Q(
      B('The users were in memory, and now they are in a table of your own. The passwords already have their hash with its prefix. What do you have to write?', 'Los usuarios estaban en memoria, y ahora están en una tabla tuya. Las contraseñas ya tienen su hash con su prefijo. ¿Qué tenés que escribir?'),
      [
        B('A `PasswordEncoder` that reads the hash of the user from the table', 'Un `PasswordEncoder` que lea de la tabla el hash del usuario'),
        B('A filter that looks for the user in the table before the controller', 'Un filtro que busque al usuario en la tabla antes del controller'),
        B('A `UserDetailsService` that looks for the user in the table', 'Un `UserDetailsService` que busque al usuario en la tabla'),
      ],
      2,
      B('The only thing that changed is where the users are, and finding them is its only job. Declared as a bean, it is what `AccountUserDetailsService` did in the lab, without touching a line of the rest.', 'Lo único que cambió es dónde están los usuarios, y buscarlos es su único trabajo. Declarado como bean, es lo que hizo `AccountUserDetailsService` en el laboratorio, sin tocar una línea del resto.'),
      [
        B('That one receives two texts and compares them: it does not know whose they are, or where they came from.', 'Ese recibe dos textos y los compara: no sabe de qué usuario son, ni de dónde salieron.'),
        B('The filters that read the name and the password are already there, and they do not know where the users are.', 'Los filtros que leen el nombre y la contraseña ya están, y no saben dónde están los usuarios.'),
        null,
      ],
      tip(
        2,
        at('At the door of the club there are three people: one asks your name, another one brings your card, and the third one compares the photo.', 'En la puerta del club hay tres personas: una te pregunta el nombre, otra trae tu ficha, y la tercera compara la foto.', { ...P.chain([['asks', 'pregunta'], ['brings the card', 'trae la ficha', 'hot'], ['compares', 'compara']], { y: 40 }), store: P.B(230, 130, 180, 40, ['a box of cards', 'una caja de fichas'], 'gold') }),
        at('The club throws away the box, and puts the cards in a cabinet in another room.', 'El club tira la caja, y pone las fichas en un armario de otra sala.', { store: P.B(230, 130, 180, 40, ['a cabinet', 'un armario'], 'bad'), ...P.Q(['Which of the three has to learn something new?', '¿Cuál de las tres tiene que aprender algo nuevo?'], 'hot', 205) }),
        at('Only the one who brings the card. The other two do not notice: the one who asks is the filter, and the one who compares is the encoder.', 'Solo la que trae la ficha. Las otras dos ni se enteran: la que pregunta es el filtro, y la que compara es el encoder.', { b0: P.B(20, 40, 160, 54, ['filter', 'filtro'], 'dim'), b1: P.B(240, 40, 160, 54, 'UserDetailsService', 'ok'), b2: P.B(460, 40, 160, 54, 'PasswordEncoder', 'dim'), store: P.B(230, 130, 180, 40, ['the table', 'la tabla'], 'ok'), ...P.Q(['one change, in one place', 'un cambio, en un solo lugar'], 'ok', 205) }),
      ),
    ),
  ],
}));

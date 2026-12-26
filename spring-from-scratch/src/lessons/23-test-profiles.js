/* 23 Profiles and properties in a test: the test class says which profiles its context starts with, and
   puts its own trays on top of the pile of property sources, without touching the recipe of the
   application. What it writes in the annotation goes above its file, and both above everything else. */
SPRING_LESSON('test-profiles', ({ B, M, F, Q, T, I, tip, at, P, svg, box, label, arrow, fig }) => ({
  intro: B('Test the real recipe of the club, without charging a card and with the fee that suits the test.', 'Probá la receta de verdad del club, sin cobrarle a ninguna tarjeta y con la cuota que le conviene al test.'),

  scenes: [
    F(
      B('The test chooses the profile', 'El test elige el perfil'),
      [
        M('The club charges fees through a gateway, and its recipe has two. The one of `prod` charges the card of the member; the one of `dev` answers the same and charges nobody. A test wants the second one.', 'El club cobra las cuotas por una pasarela, y su receta tiene dos. La de `prod` le cobra a la tarjeta del socio; la de `dev` contesta igual y no le cobra a nadie. Un test quiere la segunda.', { mark: ['config:1', 'config:3'], at: 'config' }),
        M('The test does not change the recipe. It writes `@ActiveProfiles("dev")` on its own class, and that is the profile with which Spring starts its context.', 'El test no cambia la receta. Escribe `@ActiveProfiles("dev")` en su propia clase, y ese es el perfil con el que Spring arranca su contexto.', { go: ['dev', 'test:2', 'config:1', 'blue'], mark: ['test:2', 'config:1'], at: 'test' }),
        M('The gateway of `dev` enters the container. The label of the other one does not match, so it stays outside.', 'La pasarela de `dev` entra al contenedor. La etiqueta de la otra no coincide, así que queda afuera.', { go: ['practiceGateway', 'config:2', 'slot-gateway', 'green'], add: [['arrow', 359, 267, 391, 267, 'orange'], ['cross', 375, 301, 9], ['bean', 'gateway', 440, 136, 240, 'practiceGateway', 'PracticeGateway']], mark: ['config:2'], at: 'gateway' }),
        M('`feeService` receives the only gateway there is, and Spring passes that service to the field of the test. When the test charges a fee, nobody pays.', '`feeService` recibe la única pasarela que hay, y Spring le pasa ese servicio al campo del test. Cuando el test cobra una cuota, nadie paga.', { go: ['feeService', 'slot-fees', 'test:4', 'green'], add: [['bean', 'fees', 440, 252, 240, 'feeService', 'FeeService'], ['inject', 560, 195, 560, 249], ['inject', 437, 268, 360, 184]], mark: ['test:4'], at: 'fees' }),
      ],
      B('`@ActiveProfiles` decides which beans the context of this test has. It does not decide whether the test runs, and the application still starts with the profile that somebody chooses for it.', '`@ActiveProfiles` decide qué beans tiene el contexto de este test. No decide si el test corre, y la aplicación sigue arrancando con el perfil que alguien elija para ella.'),
    ),
    F(
      B('One more tray, on top', 'Una bandeja más, arriba'),
      [
        M('The recipe also brings its pile of sources: the system properties, the environment variables and the file of the club, where the fee is 20. It is read from the top.', 'La receta trae también su pila de fuentes: las propiedades del sistema, las variables de entorno y el archivo del club, donde la cuota es 20. Se lee desde arriba.', { mark: ['sys', 'env', 'club:1'], at: 'club' }),
        M('This test needs a fee of 1. It says so with `@TestPropertySource`, on its class, and Spring adds a tray for it on top of all the others.', 'Este test necesita una cuota de 1. Lo dice con `@TestPropertySource`, en su clase, y Spring suma una bandeja para eso arriba de todas las demás.', { go: ['fee.amount=1', 'test:4', 'slot-top', 'orange'], add: [['card', 400, 146, 303, 44, 'Inlined Test Properties', 'fee.amount=1', 'orange']], mark: ['test:3', 'test:4'], at: 'slot-top' }),
        M('The container needs `fee.amount`. The search begins at the top, finds it in the tray of the test and ends there. The bean receives 1.', 'El contenedor necesita `fee.amount`. La búsqueda empieza por arriba, la encuentra en la bandeja del test y termina ahí. El bean recibe 1.', { go: ['1', 'slot-top', 'slot-fees', 'green'], add: [['bean', 'fees', 437, 384, 220, 'feeService', '1 EUR'], ['inject', 547, 350, 547, 381, '1']], at: 'fees' }),
        M('The file still says 20. Nobody changed it: this time, nobody got down there to read that line.', 'El archivo sigue diciendo 20. Nadie lo cambió: esta vez, nadie llegó hasta abajo a leer esa línea.', { mark: ['club:1'], at: 'club' }),
      ],
      B('The tray exists only in the context of the tests that ask for it. The application does not have it, and a test without the annotation still reads 20.', 'La bandeja existe solo en el contexto de los tests que la piden. La aplicación no la tiene, y un test sin la anotación sigue leyendo 20.'),
    ),
    F(
      B('A file and a line, at once', 'Un archivo y una línea, a la vez'),
      [
        M('A test can also bring a file of its own, with `locations`. This one uses both forms. And whoever runs the tests has given `-Dfee.amount=25`.', 'Un test también puede traer un archivo propio, con `locations`. Este usa las dos formas. Y quien corre los tests pasó `-Dfee.amount=25`.', { mark: ['test:4', 'test:5', 'run:1'], at: 'test' }),
        M('Each one has its tray. What is written in the annotation goes first, the file of the test goes second, and the system properties come below both.', 'Cada uno tiene su bandeja. Lo que está escrito en la anotación va primero, el archivo del test va segundo, y las propiedades del sistema quedan debajo de los dos.', { mark: ['inline', 'file', 'sys'], at: 'inline' }),
        M('`fee.amount` is in four trays. The first one has it, so the amount is 1, and the 25 of `-D` is not read.', '`fee.amount` está en cuatro bandejas. La primera la tiene, así que el importe es 1, y el 25 de `-D` no se lee.', { go: ['1', 'inline:1', 'slot-fees', 'green'], add: [['inject', 502, 180, 451, 196]], mark: ['inline:1'], at: 'inline' }),
        M('`fee.currency` is searched on its own. The first tray does not have it, the second one does: `UYU`.', '`fee.currency` se busca aparte. La primera bandeja no la tiene, la segunda sí: `UYU`.', { go: ['UYU', 'file:2', 'slot-fees', 'green'], add: [['inject', 502, 249, 451, 222], ['bean', 'fees', 330, 180, 118, 'feeService', '1 UYU']], mark: ['file:2'], at: 'file' }),
      ],
      B('A tray covers keys, not whole files. What the test does not write still comes from below: another key that is only in `club.properties` would be read from there.', 'Una bandeja tapa claves, no archivos enteros. Lo que el test no escribe sigue saliendo de abajo: otra clave que esté solo en `club.properties` se leería de ahí.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('PROFILES AND PROPERTIES IN A TEST', 'PERFILES Y PROPIEDADES EN UN TEST');

    if (step === 0) {
      const active = k.value('active', 'dev'), touched = k.state.active !== undefined;
      const dev = active === 'dev', prod = active === 'prod', none = active === 'none';
      let s = k.heading(title, none ? t('Nobody chose a profile: the context does not start.', 'Nadie eligió un perfil: el contexto no arranca.') : prod ? t('Another annotation, and the same recipe gives the other gateway.', 'Otra anotación, y la misma receta da la otra pasarela.') : t('The test says with which profile its context starts.', 'El test dice con qué perfil arranca su contexto.')) + k.moment('start');
      const name = prod ? 'ProdProfileTest' : 'DevProfileTest';
      s += k.container('container', 395, 108, 330, 224, 'ApplicationContext', touched && none ? { state: 'off', info: t('The context of the test did not start.', 'El contexto del test no arrancó.') } : { info: t('The context of the test. Spring starts it before the test runs.', 'El contexto del test. Spring lo arranca antes de que corra el test.') });
      s += k.code('test', 35, 96, 320, `${name}.java`, ['@SpringJUnitConfig(ClubConfig.class)', none ? t('// no @ActiveProfiles', '// sin @ActiveProfiles') : `@ActiveProfiles("${active}")`, `class ${name} {`, '  @Autowired FeeService fees;', '}'], {
        info: t('The test class, shortened: the lab shows the whole one.', 'La clase de test, abreviada: el laboratorio muestra la entera.'),
        lines: {
          1: t('Which recipe to start: the one of the application.', 'Qué receta arrancar: la de la aplicación.'),
          2: t('Which profiles are active in the context of this test.', 'Qué perfiles están activos en el contexto de este test.'),
        },
      });
      s += k.code('config', 35, 232, 320, 'ClubConfig.java', ['@Bean @Profile("dev")', 'PaymentGateway practiceGateway() {...}', '@Bean @Profile("prod")', 'PaymentGateway cardGateway() {...}', '@Bean', 'FeeService feeService(', '    PaymentGateway gateway, ...) {...}'], {
        off: touched ? [...(dev ? [] : [1, 2]), ...(prod ? [] : [3, 4])] : [],
        info: t('The recipe of the application, shortened. The test does not touch it.', 'La receta de la aplicación, abreviada. El test no la toca.'),
        lines: { 1: t('It enters only if dev is active.', 'Entra solo si dev está activo.'), 3: t('It enters only if prod is active.', 'Entra solo si prod está activo.') },
      });
      if (touched) {
        s += dev ? k.arrow(359, 267, 391, 267, C.orange) : k.cross(375, 267, 9);
        s += prod ? k.arrow(359, 301, 391, 301, C.orange) : k.cross(375, 301, 9);
      }
      if (touched && !none) {
        s += k.bean('gateway', 440, 136, 240, dev ? 'practiceGateway' : 'cardGateway', dev ? 'PracticeGateway' : 'CardGateway', { info: dev ? t('It answers, and charges nobody.', 'Contesta, y no le cobra a nadie.') : t('The one that charges cards.', 'La que les cobra a las tarjetas.') });
        s += k.bean('fees', 440, 252, 240, 'feeService', 'FeeService', { info: t('It receives the gateway that entered.', 'Recibe la pasarela que haya entrado.') });
        s += k.inject(560, 195, 560, 249) + k.inject(437, 268, 360, 184);
      } else {
        s += k.bean('slot-gateway', 440, 136, 240, t('a gateway', 'una pasarela'), '', { state: 'ghost', info: t('The place of the gateway. Which one enters depends on the profile.', 'El lugar de la pasarela. Cuál entra depende del perfil.') });
        s += k.bean('slot-fees', 440, 252, 240, 'feeService', '', { state: 'ghost', info: t('The place of the service, which needs a gateway.', 'El lugar del servicio, que necesita una pasarela.') });
        if (touched) {
          s += k.cross(654, 164, 11);
          s += k.output('out', 395, 350, 330, 'TERMINAL', ['Failed to load ApplicationContext', 'NoSuchBeanDefinitionException'], { info: t('What the failure says, and the reason under it.', 'Lo que dice la falla, y la razón que hay debajo.') });
        }
      }
      k.toggle('active', 'Profile of the test', 'Perfil del test', [['dev', 'dev', 'dev'], ['prod', 'prod', 'prod'], ['none', 'none', 'ninguno']], active);
      return s;
    }

    if (step === 1) {
      const top = k.value('top', 'inline'), touched = k.state.top !== undefined;
      const inline = top === 'inline', none = top === 'none';
      let s = k.heading(title, none ? t('Without the annotation, the pile is the one of the application.', 'Sin la anotación, la pila es la de la aplicación.') : t('What the test writes goes on top of the pile.', 'Lo que escribe el test va arriba de la pila.')) + k.moment('start');
      const name = inline ? 'InlinePropertyTest' : none ? 'DevProfileTest' : 'TestFileTest';
      s += k.code('test', 35, 96, 300, `${name}.java`, ['@SpringJUnitConfig(ClubConfig.class)', '@ActiveProfiles("dev")', ...(none ? [t('// no @TestPropertySource', '// sin @TestPropertySource'), ''] : ['@TestPropertySource(', inline ? '    properties = "fee.amount=1")' : '    locations = "/test.properties")']), `class ${name} { ... }`], {
        size: 11.5,
        info: t('The test class, shortened.', 'La clase de test, abreviada.'),
        lines: { 4: inline ? t('A property written in the annotation itself.', 'Una propiedad escrita en la misma anotación.') : none ? '' : t('A file of the test. The slash says: from the root of the classpath.', 'Un archivo del test. La barra dice: desde la raíz del classpath.') },
      });
      s += k.container('container', 365, 108, 360, 340, 'ApplicationContext', { info: t('The context of the test.', 'El contexto del test.') });
      s += k.zone(375, 121, 340, 233, 'ENVIRONMENT', C.blue);
      const empty = [[t('(no fee.amount here)', '(acá no hay fee.amount)')]];
      if (touched) {
        s += k.sources(400, 146, 303, [{
          id: 'slot-top',
          name: inline ? 'Inlined Test Properties' : none ? t('the test adds nothing', 'el test no suma nada') : 'test.properties',
          off: none,
          mark: none ? 0 : 1,
          rows: none ? [['-']] : [['fee.amount', inline ? '1' : '5']],
          info: none ? t('Without the annotation, this tray does not exist.', 'Sin la anotación, esta bandeja no existe.') : t('The tray of the test: it is looked at first.', 'La bandeja del test: se mira primero.'),
        }]);
      } else {
        s += k.bean('slot-top', 400, 146, 303, t('the tray of the test', 'la bandeja del test'), '', { state: 'ghost', h: 44, info: t('The place of what the test writes: on top of everything.', 'El lugar de lo que escribe el test: arriba de todo.') });
      }
      s += k.sources(400, 198, 303, [
        { id: 'sys', name: 'systemProperties', rows: empty, info: t('The system properties of Java: what is given with -D.', 'Las propiedades del sistema de Java: lo que se pasa con -D.') },
        { id: 'env', name: 'systemEnvironment', rows: empty, info: t('The environment variables of the machine.', 'Las variables de entorno de la máquina.') },
        { id: 'club', name: 'club.properties', rows: [['fee.amount', '20']], mark: touched && none ? 1 : 0, info: t('The file of the application. The drawing shows only the key of this scene.', 'El archivo de la aplicación. El dibujo muestra solo la clave de esta escena.') },
      ]);
      const y = none ? 324 : 168;
      s += k.route([[386, 150], [386, y], [398, y]], C.blue);
      if (touched) {
        s += k.bean('fees', 437, 384, 220, 'feeService', inline ? '1 EUR' : none ? '20 EUR' : '5 UYU', { info: t('It received one value for each key, and does not know which tray it came from.', 'Recibió un valor por cada clave, y no sabe de qué bandeja salió.') });
        s += k.inject(547, 350, 547, 381, { label: inline ? '1' : none ? '20' : '5' });
      } else {
        s += k.bean('slot-fees', 437, 384, 220, 'feeService', '', { state: 'ghost', info: t('The place of the bean, which is waiting for its values.', 'El lugar del bean, que espera sus valores.') });
      }
      k.toggle('top', 'What the test brings', 'Qué trae el test', [['inline', 'A line', 'Una línea'], ['file', 'A file', 'Un archivo'], ['none', 'Nothing', 'Nada']], top);
      return s;
    }

    const brings = k.value('brings', 'both'), touched = k.state.brings !== undefined;
    const both = brings === 'both', none = brings === 'none';
    let s = k.heading(title, both ? t('Each key is searched on its own, from the top.', 'Cada clave se busca aparte, desde arriba.') : none ? t('Without trays of the test, -D wins over the file.', 'Sin bandejas del test, -D le gana al archivo.') : t('The file of the test also wins over -D.', 'El archivo del test también le gana a -D.')) + k.moment('start');
    s += k.code('test', 35, 96, 265, t('the test class', 'la clase de test'), ['@SpringJUnitConfig(ClubConfig.class)', '@ActiveProfiles("dev")', ...(none ? [t('// no @TestPropertySource', '// sin @TestPropertySource'), '', ''] : ['@TestPropertySource(', both ? '  locations = "/test.properties",' : '  locations = "/test.properties")', both ? '  properties = "fee.amount=1")' : '']), 'class ... { ... }'], {
      size: 11,
      info: t('The annotations of the test class.', 'Las anotaciones de la clase de test.'),
      lines: { 4: none ? '' : t('A file of the test.', 'Un archivo del test.'), 5: both ? t('And one property more, written here.', 'Y una propiedad más, escrita acá.') : '' },
    });
    s += k.code('run', 35, 250, 265, t('how the tests are run', 'cómo se corren los tests'), ['-Dfee.amount=25'], { info: t('A system property, given when running the tests.', 'Una propiedad del sistema, que se pasa al correr los tests.') });
    s += k.container('container', 320, 108, 405, 334, 'ApplicationContext', { info: t('The context of the test.', 'El contexto del test.') });
    s += k.zone(497, 126, 219, 304, 'ENVIRONMENT', C.blue);
    s += k.sources(505, 150, 203, [
      { id: 'inline', name: 'Inlined Test Properties', off: !both, rows: [both ? ['fee.amount', '1'] : ['-']], mark: touched && both ? 1 : 0, info: t('What is written in the annotation, in properties. It is looked at first.', 'Lo que está escrito en la anotación, en properties. Se mira primero.') },
      { id: 'file', name: 'test.properties', off: none, rows: none ? [['-'], ['-']] : [['fee.amount', '5'], ['fee.currency', 'UYU']], mark: touched && !none ? (both ? 2 : 1) : 0, info: t('The file that the test names in locations.', 'El archivo que el test nombra en locations.') },
      { id: 'sys', name: 'systemProperties', rows: [['fee.amount', '25']], mark: touched && none ? 1 : 0, info: t('What came with -D.', 'Lo que vino con -D.') },
      { id: 'env', name: 'systemEnvironment', rows: [], info: t('The environment variables: neither of the two keys is there.', 'Las variables de entorno: no está ninguna de las dos claves.') },
      { id: 'club', name: 'club.properties', rows: [['fee.amount', '20'], ['fee.currency', 'EUR']], mark: touched && none ? 2 : 0, info: t('The file of the application.', 'El archivo de la aplicación.') },
    ]);
    if (touched) {
      s += k.bean('fees', 330, 180, 118, 'feeService', both ? '1 UYU' : none ? '25 EUR' : '5 UYU', { info: t('One value for each key, each from the first tray that has it.', 'Un valor por cada clave, cada uno de la primera bandeja que la tiene.') });
      s += both ? k.inject(502, 180, 451, 196) + k.inject(502, 249, 451, 222) : none ? k.inject(502, 301, 430, 240) + k.inject(502, 405, 370, 240) : k.inject(502, 232, 451, 200) + k.inject(502, 249, 451, 224);
    } else {
      s += k.bean('slot-fees', 330, 180, 118, 'feeService', '', { state: 'ghost', info: t('The place of the bean, which needs an amount and a currency.', 'El lugar del bean, que necesita un importe y una moneda.') });
    }
    k.toggle('brings', 'What the test brings', 'Qué trae el test', [['both', 'The file and the line', 'El archivo y la línea'], ['file', 'Only the file', 'Solo el archivo'], ['none', 'Nothing', 'Nada']], brings);
    return s;
  },

  experiment: B('In the first scene, leave the test without a profile. In the third one, take away the line and then the file, and look at where each key comes from.', 'En la primera escena, dejá al test sin perfil. En la tercera, sacá la línea y después el archivo, y mirá de dónde sale cada clave.'),

  lab: [
    {
      title: B('A test with dev', 'Un test con dev'),
      text: B('Read `ClubConfig`: there are two gateways, each with its `@Profile`, and a service that needs one. `DevProfileTest` starts that recipe and chooses `dev`. In your IDE, put a breakpoint on the first `println`, run it with Debug and, in the panel of variables, open `this` and then `fees`.', 'Leé `ClubConfig`: hay dos pasarelas, cada una con su `@Profile`, y un servicio que necesita una. `DevProfileTest` arranca esa receta y elige `dev`. En tu IDE, poné un breakpoint en el primer `println`, correlo con Debug y, en el panel de variables, abrí `this` y después `fees`.'),
      open: ['ClubConfig.java', 'DevProfileTest.java'],
      predict: B('Which gateway will charge Ana, and is the other one in the context?', '¿Qué pasarela le va a cobrar a Ana, y está la otra en el contexto?'),
      scene: 0,
      run: 'devProfile',
      see: [
        T('The one that charges nobody. The other one did not even enter.', 'La que no le cobra a nadie. La otra ni siquiera entró.', 'practice: Ana pays 20 EUR', 'Is there a cardGateway? false'),
        I('Inside `fees`, the field `gateway` holds a `PracticeGateway`.', 'Adentro de `fees`, el campo `gateway` tiene un `PracticeGateway`.'),
      ],
      why: B('Before running the test, Spring reads the annotations of its class, activates `dev` and only then starts the context. From there on, `@Profile` works as in any other startup.', 'Antes de correr el test, Spring lee las anotaciones de su clase, activa `dev` y recién entonces arranca el contexto. De ahí en más, `@Profile` funciona como en cualquier otro arranque.'),
      limit: B('This proves that the service charges with the gateway it receives. It says nothing about the one that charges cards.', 'Esto prueba que el servicio cobra con la pasarela que recibe. No dice nada de la que les cobra a las tarjetas.'),
      change: {
        text: B('In `DevProfileTest`, delete the line of `@ActiveProfiles` and run it again.', 'En `DevProfileTest`, borrá la línea de `@ActiveProfiles` y volvé a correr.'),
        result: B('It ends with `FAILED`, and your test method did not even begin: `Failed to load ApplicationContext`. The terminal fills up; the reason is in the last `Caused by`, a `NoSuchBeanDefinitionException`. No profile is active, so there is no gateway.', 'Termina con `FAILED`, y tu método de test ni empezó: `Failed to load ApplicationContext`. La terminal se llena; la razón está en el último `Caused by`, una `NoSuchBeanDefinitionException`. No hay ningún perfil activo, así que no hay pasarela.'),
        covered: 'noProfile',
      },
    },
    {
      title: B('The same test with prod', 'El mismo test con prod'),
      text: B('`ProdProfileTest` starts the same recipe and prints the same two things. Compare its annotations with those of the previous one.', '`ProdProfileTest` arranca la misma receta e imprime las mismas dos cosas. Compará sus anotaciones con las del anterior.'),
      open: ['ProdProfileTest.java', 'ClubConfig.java'],
      predict: B('What changes in the output, and how many lines of the application did it take?', '¿Qué cambia en la salida, y cuántas líneas de la aplicación hizo falta tocar?'),
      scene: 0,
      run: 'prodProfile',
      see: [T('The other gateway, and not one line of the application changed.', 'La otra pasarela, y no cambió ni una línea de la aplicación.', 'card: Ana pays 20 EUR', 'Is there a cardGateway? true')],
      why: B('The annotation is the only thing that decides here. Each test class has its own, and starts with its own profile.', 'La anotación es lo único que decide acá. Cada clase de test tiene la suya, y arranca con su propio perfil.'),
      limit: B('`CardGateway` only writes a text. With a real one, this test would charge somebody every time it runs.', '`CardGateway` solo escribe un texto. Con una de verdad, este test le cobraría a alguien cada vez que corre.'),
    },
    {
      title: B('Somebody else activates prod', 'Otro activa prod'),
      text: B('Now the system property `spring.profiles.active` says `prod`, as if you had run the tests with `-Dspring.profiles.active=prod`. The experiment asks Spring for the context of two small classes, `WithDev` and `WithoutProfile`, which are at the end of the file. It is what Spring does when JUnit runs a test class.', 'Ahora la propiedad del sistema `spring.profiles.active` dice `prod`, como si hubieras corrido los tests con `-Dspring.profiles.active=prod`. El experimento le pide a Spring el contexto de dos clases chicas, `WithDev` y `WithoutProfile`, que están al final del archivo. Es lo que hace Spring cuando JUnit corre una clase de test.'),
      open: ['WhichContextTest.java'],
      predict: B('For the class with `@ActiveProfiles("dev")`, who wins: the annotation or the property?', 'Para la clase con `@ActiveProfiles("dev")`, ¿quién gana: la anotación o la propiedad?'),
      scene: 0,
      run: 'profileFromOutside',
      see: [T('The annotation. The class that says nothing does follow the property.', 'La anotación. La clase que no dice nada sí le hace caso a la propiedad.', 'With @ActiveProfiles("dev"): practice: Ana pays 20 EUR', 'Without the annotation: card: Ana pays 20 EUR')],
      why: B('The property is only looked at when nobody activated a profile from the code. The annotation already did it, so this test starts with `dev` on any machine.', 'La propiedad se mira solo cuando nadie activó un perfil desde el código. La anotación ya lo hizo, así que este test arranca con `dev` en cualquier máquina.'),
      limit: B('The two do not add up: `prod` is not active next to `dev`. If a test needs several profiles, its annotation names them all: `@ActiveProfiles({"dev", "demo"})`.', 'Las dos no se suman: `prod` no queda activo al lado de `dev`. Si un test necesita varios perfiles, su anotación los nombra a todos: `@ActiveProfiles({"dev", "demo"})`.'),
    },
    {
      title: B('A property for this test', 'Una propiedad para este test'),
      text: B('`InlinePropertyTest` has one annotation more: `@TestPropertySource(properties = "fee.amount=1")`. The experiment goes through the sources in their order and asks each one for `fee.amount`.', '`InlinePropertyTest` tiene una anotación más: `@TestPropertySource(properties = "fee.amount=1")`. El experimento recorre las fuentes en su orden y le pide `fee.amount` a cada una.'),
      open: ['InlinePropertyTest.java', 'club.properties'],
      predict: B('In which place of the pile will the property of the test be?', '¿En qué lugar de la pila va a estar la propiedad del test?'),
      scene: 1,
      run: 'inlineProperty',
      see: [T('In the first one. The file is still there, with its 20, and the currency still comes from it.', 'En el primero. El archivo sigue ahí, con su 20, y la moneda sigue saliendo de él.', 'Inlined Test Properties: 1', 'systemProperties: null', 'systemEnvironment: null', 'class path resource [club.properties]: 20', 'practice: Ana pays 1 EUR')],
      why: B('Spring gathers what is written in `properties` in one source, puts it on top and then starts the context. The recipe looks for its keys as always, and finds that one first.', 'Spring junta lo que está escrito en `properties` en una fuente, la pone arriba y después arranca el contexto. La receta busca sus claves como siempre, y encuentra esa primero.'),
      limit: B('Nobody checks that the key exists. If you write `fee.amont=1`, it is one more key that nobody asks for, and the fee is still 20.', 'Nadie controla que la clave exista. Si escribís `fee.amont=1`, es una clave más que nadie pide, y la cuota sigue en 20.'),
    },
    {
      title: B('A file of the test', 'Un archivo del test'),
      text: B('`TestFileTest` names a file, `test.properties`, which is with the tests and not with the application. Before the context starts, its method with `@BeforeAll` also sets the system property `fee.amount` to 25.', '`TestFileTest` nombra un archivo, `test.properties`, que está con los tests y no con la aplicación. Antes de que arranque el contexto, su método con `@BeforeAll` pone además la propiedad del sistema `fee.amount` en 25.'),
      open: ['TestFileTest.java', 'test.properties'],
      predict: B('A system property wins over the file of the application. Does it also win over the file of the test?', 'Una propiedad del sistema le gana al archivo de la aplicación. ¿También le gana al archivo del test?'),
      scene: 2,
      run: 'testFile',
      see: [T('No: the file of the test is above it, and both values of the fee come from there. Beside it, the drawing has one tray more, for the next step.', 'No: el archivo del test está arriba de ella, y los dos valores de la cuota salen de ahí. Al lado, el dibujo tiene una bandeja más, la del paso que sigue.', 'class path resource [test.properties]: 5', 'systemProperties: 25', 'systemEnvironment: null', 'class path resource [club.properties]: 20', 'practice: Ana pays 5 UYU')],
      why: B('Both are files, but they arrive by different doors. `@PropertySource` adds its file below those of the system; `@TestPropertySource` adds its own above them.', 'Los dos son archivos, pero entran por puertas distintas. `@PropertySource` suma el suyo debajo de las fuentes del sistema; `@TestPropertySource` suma el suyo arriba de ellas.'),
      limit: B('It is on top for this context, not for the whole program: outside it, `System.getProperty("fee.amount")` still answers 25.', 'Está arriba para este contexto, no para todo el programa: afuera de él, `System.getProperty("fee.amount")` sigue contestando 25.'),
      change: {
        text: B('In `TestFileTest`, take the slash out of the name: `locations = "test.properties"`. Run it again.', 'En `TestFileTest`, sacale la barra al nombre: `locations = "test.properties"`. Volvé a correr.'),
        result: B('It ends with `FAILED`, with `Failed to load ApplicationContext`. The last `Caused by` says that `club/lab23/test.properties` does not exist: without the slash, the file is looked for in the package of the test class.', 'Termina con `FAILED`, con `Failed to load ApplicationContext`. El último `Caused by` dice que no existe `club/lab23/test.properties`: sin la barra, el archivo se busca en el paquete de la clase de test.'),
        covered: 'withoutSlash',
      },
    },
    {
      title: B('The file and the line, together', 'El archivo y la línea, juntos'),
      text: B('`FileAndInlineTest` uses `locations` and `properties` in the same annotation, and the system property is still 25. The experiment shows the whole pile for `fee.amount`, and then the first two sources for `fee.currency`.', '`FileAndInlineTest` usa `locations` y `properties` en la misma anotación, y la propiedad del sistema sigue en 25. El experimento muestra la pila entera para `fee.amount`, y después las dos primeras fuentes para `fee.currency`.'),
      open: ['FileAndInlineTest.java', 'test.properties', 'club.properties'],
      predict: B('Write down the amount and the currency before running it.', 'Anotá el importe y la moneda antes de correrlo.'),
      scene: 2,
      run: 'fileAndInline',
      see: [T('The amount comes from the annotation, and the currency from the file of the test.', 'El importe sale de la anotación, y la moneda del archivo del test.', 'Inlined Test Properties: 1', 'class path resource [test.properties]: 5', 'systemProperties: 25', 'systemEnvironment: null', 'class path resource [club.properties]: 20', 'And the first two, for fee.currency:', 'Inlined Test Properties: null', 'class path resource [test.properties]: UYU', 'practice: Ana pays 1 UYU')],
      why: B('What is written in the annotation always goes above the files of the test. And each key is searched on its own, so the file still answers for the one that the annotation does not have.', 'Lo que está escrito en la anotación va siempre arriba de los archivos del test. Y cada clave se busca aparte, así que el archivo sigue contestando por la que la anotación no tiene.'),
      limit: B('Five places for one number are hard to follow. A file suits what several tests share; the line in the annotation, what matters in this one.', 'Cinco lugares para un número cuestan de seguir. Un archivo sirve para lo que comparten varios tests; la línea en la anotación, para lo que importa en este.'),
      change: {
        text: B('In `FileAndInlineTest`, leave only the file: `@TestPropertySource(locations = "/test.properties")`. Run it again.', 'En `FileAndInlineTest`, dejá solo el archivo: `@TestPropertySource(locations = "/test.properties")`. Volvé a correr.'),
        result: B('The first tray disappears, and Ana pays `5 UYU`. It ends with `FAILED`, because the assertions expected the pile with the line.', 'Desaparece la primera bandeja, y Ana paga `5 UYU`. Termina con `FAILED`, porque las aserciones esperaban la pila con la línea.'),
        covered: 'testFile',
      },
    },
    {
      title: B('What each difference costs', 'Lo que cuesta cada diferencia'),
      text: B('Spring keeps the contexts of the tests and reuses them. The experiment compares the context of a class with `dev` with those of three others: one with the same annotations, one with another profile and one with another property.', 'Spring guarda los contextos de los tests y los vuelve a usar. El experimento compara el contexto de una clase con `dev` con los de otras tres: una con las mismas anotaciones, una con otro perfil y una con otra propiedad.'),
      open: ['WhichContextTest.java'],
      predict: B('Which of the three share the context with the first one?', '¿Cuáles de las tres comparten el contexto con la primera?'),
      scene: 1,
      run: 'oneContextEach',
      see: [T('Only the one that asks for exactly the same.', 'Solo la que pide exactamente lo mismo.', 'The same annotations: same context? true', 'Another profile: same context? false', 'Another property: same context? false')],
      why: B('The profiles and the test properties are part of what identifies a context, together with its configuration. If one of them is different, the beans can be different, and Spring starts another one.', 'Los perfiles y las propiedades del test son parte de lo que identifica a un contexto, junto con su configuración. Si alguno es distinto, los beans pueden ser distintos, y Spring arranca otro.'),
      limit: B('Here each context has a handful of beans. In a large application, a property that is different in each test class means starting the whole application many times.', 'Acá cada contexto tiene un puñado de beans. En una aplicación grande, una propiedad distinta en cada clase de test es arrancar la aplicación entera muchas veces.'),
    },
  ],

  takeaway: B(
    'The test class adapts the context without touching the application. `@ActiveProfiles` says which profiles are active, and wins over `spring.profiles.active`. `@TestPropertySource` puts trays on top of the pile: first `properties`, then the files of `locations`, and below them the system, the environment and the application.',
    'La clase de test adapta el contexto sin tocar la aplicación. `@ActiveProfiles` dice qué perfiles están activos, y le gana a `spring.profiles.active`. `@TestPropertySource` pone bandejas arriba de la pila: primero `properties`, después los archivos de `locations`, y debajo el sistema, el entorno y la aplicación.',
  ),

  source: ['Spring Framework 5.3 · Context Configuration with Test Property Sources', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/testing.html#testcontext-ctx-management-property-sources'],

  changed: {
    since: '6.1',
    text: B(
      'Since 6.1, `properties` also accepts several properties in a single text block, and `locations` accepts patterns such as `*.properties`. In 5.3 each location has to be exactly one file.',
      'Desde 6.1, `properties` acepta también varias propiedades en un solo text block, y `locations` acepta patrones como `*.properties`. En 5.3 cada ubicación tiene que ser exactamente un archivo.',
    ),
    source: ['Spring Framework · Context Configuration with Test Property Sources', 'https://docs.spring.io/spring-framework/reference/testing/testcontext-framework/ctx-management/property-sources.html'],
  },

  terms: [
    {
      id: 'active-profiles',
      short: B('The annotation that goes on a test class and says which profiles are active in the context of that test.', 'La anotación que va en una clase de test y dice qué perfiles están activos en el contexto de ese test.'),
      more: B('It accepts one or several: `@ActiveProfiles({"dev", "demo"})`. A test class also inherits the profiles of its superclass, unless it says `inheritProfiles = false`. It does not replace `@Profile`, which goes on the beans: one chooses, the other one labels.', 'Acepta uno o varios: `@ActiveProfiles({"dev", "demo"})`. Una clase de test hereda además los perfiles de su superclase, salvo que diga `inheritProfiles = false`. No reemplaza a `@Profile`, que va en los beans: una elige, la otra etiqueta.'),
      match: { en: ['@ActiveProfiles'], es: ['@ActiveProfiles'] },
      see: ['profile', 'context-cache', 'test-property-source'],
      scene: 0,
    },
    {
      id: 'test-property-source',
      term: B('@TestPropertySource', '@TestPropertySource'),
      short: B('The annotation that adds properties to the context of a test, above all those of the application: from files, with `locations`, or written there, with `properties`.', 'La anotación que suma propiedades al contexto de un test, arriba de todas las de la aplicación: desde archivos, con `locations`, o escritas ahí mismo, con `properties`.'),
      more: B('With neither of the two, it looks for a file with the name of the class, in its package: `DevProfileTest.properties`. If it is not there, the test fails.', 'Sin ninguna de las dos, busca un archivo con el nombre de la clase, en su paquete: `DevProfileTest.properties`. Si no está, el test falla.'),
      match: { en: ['@TestPropertySource'], es: ['@TestPropertySource'] },
      see: ['property-source', 'environment', 'active-profiles'],
      figure: fig((t) => svg(360, 146,
        label(8, 16, t('It is looked for from the top', 'Se busca desde arriba'), 'gl-s') +
        box(34, 24, 190, 24, 'properties = "..."', 'gl-hot') + box(34, 52, 190, 24, 'locations = "..."', 'gl-hot') + box(34, 84, 190, 24, t('system and environment', 'sistema y entorno')) + box(34, 112, 190, 24, '@PropertySource') +
        arrow(18, 26, 18, 128) + label(236, 54, t('of the test', 'del test'), 'gl-s') + label(236, 114, t('the usual ones', 'las de siempre'), 'gl-s'),
      ), B('The test adds its two trays above the ones that were already there.', 'El test suma sus dos bandejas arriba de las que ya estaban.')),
    },
  ],

  quiz: [
    Q(
      B('A test class has `@SpringJUnitConfig(ClubConfig.class)` and `@ActiveProfiles("dev")`. What does the second annotation do?', 'Una clase de test tiene `@SpringJUnitConfig(ClubConfig.class)` y `@ActiveProfiles("dev")`. ¿Qué hace la segunda anotación?'),
      [
        B('It makes the test run only on the machines where `dev` is active', 'Hace que el test corra solo en las máquinas donde `dev` está activo'),
        B('It starts the context of that test with `dev` active', 'Arranca el contexto de ese test con `dev` activo'),
        B('It leaves only the beans with `@Profile("dev")` in the context', 'Deja en el contexto solo los beans que tienen `@Profile("dev")`'),
      ],
      1,
      B('The test chooses the profile of its own context, and the recipe is read with that choice. The test always runs, and the application is not affected.', 'El test elige el perfil de su propio contexto, y la receta se lee con esa elección. El test corre siempre, y a la aplicación no le pasa nada.'),
      [
        B('In `profileFromOutside` the machine said `prod`, and the class with this annotation got its context all the same.', 'En `profileFromOutside` la máquina decía `prod`, y la clase con esta anotación tuvo su contexto igual.'),
        null,
        B('`feeService` has no `@Profile`, and in `devProfile` it was there. A bean without a label always enters.', '`feeService` no tiene `@Profile`, y en `devProfile` estaba. Un bean sin etiqueta entra siempre.'),
      ],
      tip(
        2,
        at('The theatre group of the club keeps its props with a label: rain, sun, or none.', 'El grupo de teatro del club guarda su utilería con una etiqueta: lluvia, sol, o ninguna.', { a: P.B(20, 30, 180, 48, ['Umbrella', 'Paraguas'], '', ['rain', 'lluvia']), b: P.B(20, 88, 180, 48, ['Parasol', 'Sombrilla'], '', ['sun', 'sol']), c: P.B(20, 146, 180, 48, ['Bench', 'Banco'], '', ['no label', 'sin etiqueta']) }),
        at('The sheet of the rehearsal on Tuesday has one word written on it: rain.', 'La hoja del ensayo del martes tiene una palabra escrita: lluvia.', { sheet: P.B(240, 30, 150, 48, ['Tuesday', 'Martes'], 'hot', ['rain', 'lluvia']), stage: P.L(430, 30, 190, 130), sname: P.X(525, 22, ['the stage', 'el escenario'], 'dim'), ...P.Q(['What does that word decide?', '¿Qué decide esa palabra?'], 'hot', 208) }),
        at('What there is on the stage that day. The rehearsal takes place anyway, and the opening night has its own sheet. The sheet is the test class, and the stage is its context.', 'Qué hay en el escenario ese día. El ensayo se hace igual, y el estreno tiene su propia hoja. La hoja es la clase de test, y el escenario es su contexto.', { a: P.B(440, 40, 170, 48, ['Umbrella', 'Paraguas'], 'ok', ['rain', 'lluvia']), b: P.B(20, 88, 180, 48, ['Parasol', 'Sombrilla'], 'dim', ['sun', 'sol']), c: P.B(440, 100, 170, 48, ['Bench', 'Banco'], 'ok', ['no label', 'sin etiqueta']), ...P.Q(['the sheet sets the stage of that day', 'la hoja arma el escenario de ese día'], 'ok', 208) }),
      ),
    ),
    Q(
      B('`club.properties` says `fee.amount=20`. The tests are run with `-Dfee.amount=25`, and one class has `@TestPropertySource("/test.properties")`, a file that says 5. What does `@Value("${fee.amount}")` receive in that test?', '`club.properties` dice `fee.amount=20`. Los tests se corren con `-Dfee.amount=25`, y una clase tiene `@TestPropertySource("/test.properties")`, un archivo que dice 5. ¿Qué recibe `@Value("${fee.amount}")` en ese test?'),
      [
        B('5, because the sources of a test go above the others', '5, porque las fuentes de un test van arriba de las demás'),
        B('25, because system properties are above any file', '25, porque las propiedades del sistema van arriba de todo archivo'),
        B('20, because it is the file that the recipe names', '20, porque ese es el archivo que nombra la receta'),
      ],
      0,
      B('What `@TestPropertySource` adds goes on top of the whole pile, files included. That is why that amount is the same however the tests are run.', 'Lo que suma `@TestPropertySource` va arriba de toda la pila, archivos incluidos. Por eso ese importe es el mismo, se corran como se corran los tests.'),
      [
        null,
        B('They are above the files that the recipe adds with `@PropertySource`. This one arrives by another door.', 'Van arriba de los archivos que suma la receta con `@PropertySource`. Este entra por otra puerta.'),
        B('The recipe adds that file to the pile, but `@Value` does not say from which tray to take the key.', 'La receta suma ese archivo a la pila, pero `@Value` no dice de qué bandeja sacar la clave.'),
      ],
      tip(
        2,
        at('How long is a match? The rules of the club say 90 minutes. Today there is a sign at the entrance, for everybody: 70.', '¿Cuánto dura un partido? El reglamento del club dice 90 minutos. Hoy hay un cartel en la entrada, para todo el mundo: 70.', { r: P.B(30, 120, 250, 48, ['Rules of the club', 'Reglamento del club'], '', ['90 minutes', '90 minutos']), s: P.B(30, 66, 250, 48, ['Sign at the entrance', 'Cartel de la entrada'], '', ['70 minutes', '70 minutos']) }),
        at('A coach brings a group to train, and gives them a sheet made only for this training: 20.', 'Una entrenadora trae a un grupo a practicar, y les da una hoja hecha solo para esta práctica: 20.', { c: P.B(30, 12, 250, 48, ['Sheet of the coach', 'Hoja de la entrenadora'], 'hot', ['20 minutes', '20 minutos']), g: P.B(400, 66, 200, 48, ['The group', 'El grupo'], 'hot', ['how long?', '¿cuánto?']), ...P.Q(['How long does this group play?', '¿Cuánto juega este grupo?'], 'hot', 204) }),
        at('20 minutes: what was made for this training goes first. The others in the club go on with the sign. The sheet is the file of the test, and the sign is -D.', '20 minutos: lo que se hizo para esta práctica va primero. Los demás en el club siguen con el cartel. La hoja es el archivo del test, y el cartel es -D.', { a: P.A(286, 36, 394, 84, 'ok'), c: P.B(30, 12, 250, 48, ['Sheet of the coach', 'Hoja de la entrenadora'], 'ok', ['20 minutes', '20 minutos']), g: P.B(400, 66, 200, 48, ['The group', 'El grupo'], 'ok', ['20 minutes', '20 minutos']), ...P.Q(['the sheet of this group goes on top', 'la hoja de este grupo va arriba'], 'ok', 204) }),
      ),
    ),
    Q(
      B('`test.properties` has `fee.amount=5` and `fee.currency=UYU`. A test has `@TestPropertySource(locations = "/test.properties", properties = "fee.amount=1")`. Which fee does it see?', '`test.properties` tiene `fee.amount=5` y `fee.currency=UYU`. Un test tiene `@TestPropertySource(locations = "/test.properties", properties = "fee.amount=1")`. ¿Qué cuota ve?'),
      [
        B('1 EUR: the line replaces the file, and the currency is the one of the application', '1 EUR: la línea reemplaza al archivo, y la moneda es la de la aplicación'),
        B('1 UYU: the line covers one key, and the file of the test answers for the other', '1 UYU: la línea tapa una clave, y por la otra contesta el archivo del test'),
        B('5 UYU: the file is loaded after the line, so its two values are the ones left', '5 UYU: el archivo se carga después de la línea, así que quedan sus dos valores'),
      ],
      1,
      B('They are two trays, with the line on top. Each key goes down until the first tray that has it: the amount stops in the line, and the currency in the file.', 'Son dos bandejas, con la línea arriba. Cada clave baja hasta la primera bandeja que la tiene: el importe frena en la línea, y la moneda en el archivo.'),
      [
        B('Nothing is replaced: in `fileAndInline` the file was in the pile, right below the line.', 'No se reemplaza nada: en `fileAndInline` el archivo estaba en la pila, justo debajo de la línea.'),
        null,
        B('What counts is the place in the pile, not when each one was loaded. Which of the two is on top?', 'Cuenta el lugar en la pila, no cuándo se cargó cada uno. ¿Cuál de los dos está arriba?'),
      ],
      tip(
        2,
        at('Lunch at the club. There is a menu for everybody, and the rugby team sent its own list.', 'Almuerzo en el club. Hay un menú para todo el mundo, y el equipo de rugby mandó su propia lista.', { m: P.B(20, 124, 90, 44, ['Menu', 'Menú']), m0: P.R(130, 133, ['pasta', 'fideos'], '', 120), m1: P.R(270, 133, ['water', 'agua'], '', 120), m2: P.R(410, 133, ['fruit', 'fruta'], '', 120), t: P.B(20, 72, 90, 44, ['Team', 'Equipo']), t0: P.R(130, 81, ['rice', 'arroz'], '', 120), t1: P.R(270, 81, ['juice', 'jugo'], '', 120) }),
        at('Ana plays in that team, and left a note with one single thing: salad as the main dish.', 'Ana juega en ese equipo, y dejó una nota con una sola cosa: ensalada de plato principal.', { n: P.B(20, 20, 90, 44, ['Ana', 'Ana'], 'hot'), n0: P.R(130, 29, ['salad', 'ensalada'], 'hot', 120), ...P.Q(['What is on her tray? Go column by column.', '¿Qué hay en su bandeja? Andá columna por columna.'], 'hot', 204) }),
        at('Salad, juice and fruit: in each column, the first one from the top. Her note did not erase the list of the team. The note is properties, and the list is locations.', 'Ensalada, jugo y fruta: en cada columna, lo primero desde arriba. Su nota no borró la lista del equipo. La nota es properties, y la lista es locations.', { n0: P.R(130, 29, ['salad', 'ensalada'], 'ok', 120), t0: P.R(130, 81, ['rice', 'arroz'], 'dim', 120), t1: P.R(270, 81, ['juice', 'jugo'], 'ok', 120), m0: P.R(130, 133, ['pasta', 'fideos'], 'dim', 120), m1: P.R(270, 133, ['water', 'agua'], 'dim', 120), m2: P.R(410, 133, ['fruit', 'fruta'], 'ok', 120), ...P.Q(['each thing is looked for on its own', 'cada cosa se busca aparte'], 'ok', 204) }),
      ),
    ),
  ],
}));

/* 07 Profiles: a profile is a name for a group of beans, which enter the context only if that profile is
   active when it starts. A bean without a profile always enters; default is the one that is active while
   nobody chose another; and ! asks for a profile not to be active. */
SPRING_LESSON('profiles', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('The same application, with one database while you develop and another one in production. You choose at startup, without touching the code.', 'La misma aplicación, con una base de datos mientras desarrollás y otra en producción. Elegís al arrancar, sin tocar el código.'),

  scenes: [
    F(
      B('Classes with a label', 'Clases con una etiqueta'),
      [
        M('The club has two databases, and one class for each. `@Profile` puts a label on each class: `dev` for whoever develops, `prod` for production.', 'El club tiene dos bases de datos, y una clase para cada una. `@Profile` le pone una etiqueta a cada clase: `dev` para quien desarrolla, `prod` para producción.', { mark: ['dev:1', 'prod:1'], at: 'dev' }),
        M('A profile is that name. When you start the application you say which one is active: here, `dev`. The container compares it with each label.', 'Un profile es ese nombre. Al arrancar la aplicación decís cuál está activo: acá, `dev`. El contenedor lo compara con cada etiqueta.', { go: ['dev', 'active:1', 'dev:1', 'blue'], mark: ['active:1', 'dev:1'], at: 'active' }),
        M('The first label matches, so the class enters and its bean is created: a `DataSource`, the object that gives connections to a database.', 'La primera etiqueta coincide, así que la clase entra y se crea su bean: un `DataSource`, el objeto que da conexiones a una base de datos.', { go: ['dataSource', 'dev:2', 'slot-data', 'green'], add: [['arrow', 359, 192, 391, 192, 'orange'], ['bean', 'data', 440, 136, 240, 'dataSource', 'jdbc:h2:mem:club']], mark: ['dev'], at: 'data' }),
        M('The other one does not match, and the container skips the whole class. Its `DataSource` is not waiting anywhere: it was never created.', 'La otra no coincide, y el contenedor saltea la clase entera. Su `DataSource` no está esperando en ningún lado: nunca se creó.', { add: [['cross', 375, 286, 9]], mark: ['prod:1'], at: 'prod' }),
        M('`ClubConfig` has no label, so it always enters. Its repository asks for some `DataSource`, and receives the only one there is.', '`ClubConfig` no tiene etiqueta, así que entra siempre. Su repositorio pide algún `DataSource`, y recibe el único que hay.', { go: ['memberRepository', 'club:1', 'slot-repository', 'green'], add: [['arrow', 359, 372, 391, 312, 'orange'], ['bean', 'repository', 440, 252, 240, 'memberRepository', 'MemberRepository'], ['inject', 560, 195, 560, 249]], mark: ['club'], at: 'repository' }),
      ],
      B('A profile decides which beans exist, not which ones are used. If the active one were `prod`, the repository would receive the other database, and its code would be the same.', 'Un profile decide qué beans existen, no cuáles se usan. Si el activo fuera `prod`, el repositorio recibiría la otra base, y su código sería el mismo.'),
    ),
    F(
      B('When nobody chooses', 'Cuando nadie elige'),
      [
        M('Now the application starts and nobody says which profile is active. Neither label matches, so neither class enters.', 'Ahora la aplicación arranca y nadie dice qué profile está activo. No coincide ninguna etiqueta, así que no entra ninguna de las dos clases.', { add: [['cross', 375, 186, 9], ['cross', 375, 264, 9]], mark: ['active:1', 'dev:1', 'prod:1'], at: 'active' }),
        M('The repository still enters, because it has no profile, and it asks for a `DataSource` that is not there. The container does not start: it throws an `UnsatisfiedDependencyException`, and its cause is a `NoSuchBeanDefinitionException`.', 'El repositorio entra igual, porque no tiene profile, y pide un `DataSource` que no está. El contenedor no arranca: lanza una `UnsatisfiedDependencyException`, y su causa es una `NoSuchBeanDefinitionException`.', { go: ['DataSource?', 'slot-repository', 'slot-data', 'red'], add: [['cross', 654, 164, 11]], mark: ['slot-repository'], at: 'slot-data' }),
        M('You can prepare for that case with a third class, labelled `default`. Spring reserves that name: it is the profile that is active when nobody chose any.', 'Para ese caso podés sumar una tercera clase, con la etiqueta `default`. Spring reserva ese nombre: es el profile que está activo cuando nadie eligió ninguno.', { go: ['default', 'active:1', 'default:1', 'blue'], mark: ['default:1'], at: 'default' }),
        M('With that class, the same startup finds its `DataSource`, and the repository receives it.', 'Con esa clase, el mismo arranque encuentra su `DataSource`, y el repositorio lo recibe.', { go: ['dataSource', 'default:2', 'slot-data', 'green'], add: [['arrow', 359, 376, 391, 312, 'orange'], ['bean', 'data', 440, 136, 240, 'dataSource', 'jdbc:h2:mem:default'], ['bean', 'repository', 440, 252, 240, 'memberRepository', 'MemberRepository'], ['inject', 560, 195, 560, 249]], mark: ['default'], at: 'data' }),
      ],
      B('`default` does not mean "if a bean is missing". As soon as you activate any profile, even one that has nothing to do with databases, `default` stops being active.', '`default` no quiere decir «si falta un bean». Apenas activás cualquier profile, aunque no tenga nada que ver con bases de datos, `default` deja de estar activo.'),
    ),
    F(
      B('Two at once, and one that is not', 'Dos a la vez, y uno que no'),
      [
        M('The label can also go on one method, and then it is only about that bean. And there can be several active profiles, separated by commas: here, `prod` and `demo`.', 'La etiqueta también puede ir en un método, y entonces vale solo para ese bean. Y puede haber varios profiles activos, separados por comas: acá, `prod` y `demo`.', { mark: ['active:1', 'notice:1', 'notice:3', 'notice:5'], at: 'active' }),
        M('`prod` is active, so the notifier that writes emails enters.', '`prod` está activo, así que entra el que avisa por mail.', { go: ['prod', 'active:1', 'notice:1', 'blue'], add: [['bean', 'email', 409, 140, 146, 'emailNotifier', 'EmailNotifier']], mark: ['notice:1', 'notice:2'], at: 'email' }),
        M('The next label has a `!` in front: it asks for `prod` not to be active. It is active, so this one stays outside.', 'La etiqueta que sigue tiene un `!` adelante: pide que `prod` no esté activo. Está activo, así que este queda afuera.', { go: ['prod', 'active:1', 'notice:3', 'red'], add: [['cross', 638, 186, 6]], mark: ['notice:3'], at: 'slot-console' }),
        M('`demo` is active too, and brings some invented members. The two profiles do not compete: what each one brings adds up.', '`demo` también está activo, y trae unos socios inventados. Los dos profiles no compiten: lo que trae cada uno se suma.', { go: ['demo', 'active:1', 'notice:5', 'blue'], add: [['bean', 'sample', 565, 270, 146, 'sampleMembers', 'SampleMembers']], mark: ['notice:5', 'notice:6'], at: 'sample' }),
        M('The last method has no label, so its bean always enters. It asks for a `Notifier`, and there is exactly one.', 'El último método no tiene etiqueta, así que su bean entra siempre. Pide un `Notifier`, y hay exactamente uno.', { go: ['noticeService', 'notice:8', 'slot-service', 'green'], add: [['bean', 'service', 409, 270, 146, 'noticeService', 'NoticeService'], ['inject', 482, 199, 482, 267]], mark: ['notice:7', 'notice:8'], at: 'service' }),
      ],
      B('All this is decided once, at startup. If the active profiles change with the context already built, no bean enters and none leaves.', 'Todo esto se decide una sola vez, al arrancar. Si los profiles activos cambian con el contexto ya armado, no entra ni sale ningún bean.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('PROFILES', 'PROFILES'), KEY = 'spring.profiles.active';
    const chosen = t('WHAT YOU SAY AT STARTUP', 'LO QUE DECÍS AL ARRANCAR');
    const nobody = t('(nobody chose a profile)', '(nadie eligió un profile)');
    const trayInfo = t('The property that says which profiles are active. It comes from outside the code.', 'La property que dice qué profiles están activos. Viene de afuera del código.');
    const label = (name) => t(`The label: this class enters only if ${name} is active.`, `La etiqueta: esta clase entra solo si ${name} está activo.`);
    const all = (n) => Array.from({ length: n }, (_, i) => i + 1);

    if (step === 0) {
      const active = k.value('active', 'dev'), touched = k.state.active !== undefined, dev = active === 'dev';
      let s = k.heading(title, dev ? t('Only the class of the active profile enters.', 'Solo entra la clase del profile activo.') : t('Another profile, another database.', 'Otro profile, otra base de datos.')) + k.moment('start');
      s += k.container('container', 395, 108, 330, 224);
      const data = (id, file, name, y, on) => k.code(id, 35, y, 320, file, [`@Profile("${name}") class ${file.replace('.java', '')} {`, '  @Bean DataSource dataSource() {...}', '}'], {
        off: touched && !on ? all(3) : [],
        info: name === 'dev' ? t('The class of whoever develops, shortened: a database in memory.', 'La clase de quien desarrolla, abreviada: una base en memoria.') : t('The class of production, shortened: the real database of the club.', 'La clase de producción, abreviada: la base de verdad del club.'),
        lines: { 1: label(name) },
      });
      s += data('dev', 'DevDataConfig.java', 'dev', 150, dev) + data('prod', 'ProdDataConfig.java', 'prod', 244, !dev);
      s += k.code('club', 35, 338, 320, 'ClubConfig.java', ['@Bean MemberRepository memberRepository(', '    DataSource dataSource) {...}'], {
        info: t('A class without a profile, shortened: it enters with any of them, and with none.', 'Una clase sin profile, abreviada: entra con cualquiera, y con ninguno.'),
        lines: { 2: t('It asks for a DataSource, and does not say which one.', 'Pide un DataSource, y no dice cuál.') },
      });
      s += k.sources(35, 96, 320, [{ id: 'active', name: chosen, rows: [[KEY, active]], info: trayInfo }]);
      if (touched) {
        s += k.arrow(359, dev ? 192 : 286, 391, dev ? 192 : 286, C.orange) + k.cross(375, dev ? 286 : 192, 9) + k.arrow(359, 372, 391, 312, C.orange);
        s += k.bean('data', 440, 136, 240, 'dataSource', dev ? 'jdbc:h2:mem:club' : 'jdbc:postgresql://...', { info: dev ? t('The database in memory.', 'La base en memoria.') : t('The real database.', 'La base de verdad.') });
        s += k.bean('repository', 440, 252, 240, 'memberRepository', 'MemberRepository', { info: t('It is the same with one database and with the other.', 'Es el mismo con una base y con la otra.') });
        s += k.inject(560, 195, 560, 249);
      } else {
        s += k.bean('slot-data', 440, 136, 240, t('a DataSource', 'un DataSource'), '', { state: 'ghost', info: t('The place of the DataSource. Which one enters depends on the profile.', 'El lugar del DataSource. Cuál entra depende del profile.') });
        s += k.bean('slot-repository', 440, 252, 240, t('the repository', 'el repositorio'), '', { state: 'ghost', info: t('The place of the repository, which needs a DataSource.', 'El lugar del repositorio, que necesita un DataSource.') });
      }
      k.toggle('active', 'Active profile', 'Profile activo', [['dev', 'dev', 'dev'], ['prod', 'prod', 'prod']], active);
      return s;
    }

    if (step === 1) {
      const active = k.value('chosen', 'none'), touched = k.state.chosen !== undefined;
      const none = active === 'none', dev = active === 'dev', fails = active === 'demo';
      let s = k.heading(title, fails ? t('With demo active, default no longer counts.', 'Con demo activo, default ya no cuenta.') : dev ? t('With dev active, default stays out.', 'Con dev activo, default queda afuera.') : t('Nobody chose: only default can match.', 'Nadie eligió: solo puede coincidir default.')) + k.moment('start');
      s += k.sources(35, 96, 320, [{ id: 'active', name: chosen, off: none, rows: [none ? [nobody] : [KEY, active]], info: trayInfo }]);
      const small = (id, x, y, w, file, name, on, info) => k.code(id, x, y, w, file, [`@Profile("${name}")`, `class ${file.replace('.java', '')} {...}`], { off: touched && !on ? all(2) : [], info, lines: { 1: label(name) } });
      s += small('dev', 35, 152, 320, 'DevDataConfig.java', 'dev', dev, t('The class with the database in memory.', 'La clase con la base en memoria.'));
      s += small('prod', 35, 230, 320, 'ProdDataConfig.java', 'prod', false, t('The class with the real database.', 'La clase con la base de verdad.'));
      s += k.zone(35, 312, 320, 112, t('AND IF YOU ADD THIS CLASS?', '¿Y SI SUMÁS ESTA CLASE?'));
      s += small('default', 47, 342, 296, 'DefaultDataConfig.java', 'default', none, t('A class for when nobody chose a profile.', 'Una clase para cuando nadie eligió un profile.'));
      s += k.container('container', 395, 108, 330, 224, 'ApplicationContext', touched && fails ? { state: 'off', info: t('The context did not start: it has no beans.', 'El contexto no arrancó: no tiene beans.') } : {});
      if (touched) {
        s += dev ? k.arrow(359, 186, 391, 186, C.orange) : k.cross(375, 186, 9);
        s += k.cross(375, 264, 9) + (none ? k.arrow(359, 376, 391, 312, C.orange) : k.cross(375, 376, 9));
      }
      if (touched && !fails) {
        s += k.bean('data', 440, 136, 240, 'dataSource', dev ? 'jdbc:h2:mem:club' : 'jdbc:h2:mem:default', { info: dev ? t('The one of the active profile.', 'El del profile activo.') : t('The one of default, because nobody chose.', 'El de default, porque nadie eligió.') });
        s += k.bean('repository', 440, 252, 240, 'memberRepository', 'MemberRepository', { info: t('It received the only DataSource there is.', 'Recibió el único DataSource que hay.') });
        s += k.inject(560, 195, 560, 249);
      } else {
        s += k.bean('slot-data', 440, 136, 240, 'DataSource', '', { state: 'ghost', info: t('The place of the DataSource that the repository asks for.', 'El lugar del DataSource que pide el repositorio.') });
        s += k.bean('slot-repository', 440, 252, 240, 'memberRepository', '', { state: 'ghost', info: t('It has no profile, so the container always tries to create it.', 'No tiene profile, así que el contenedor siempre intenta crearlo.') });
        if (touched) {
          s += k.cross(654, 164, 11);
          s += k.output('out', 395, 350, 330, t('THE CAUSE', 'LA CAUSA'), ['NoSuchBeanDefinitionException:', '  javax.sql.DataSource'], { info: t('The cause of the UnsatisfiedDependencyException with which the startup failed.', 'La causa de la UnsatisfiedDependencyException con la que falló el arranque.') });
        }
      }
      k.toggle('chosen', 'Active profile', 'Profile activo', [['none', 'none', 'ninguno'], ['dev', 'dev', 'dev'], ['demo', 'demo', 'demo']], active);
      return s;
    }

    const list = k.value('list', 'prod,demo'), touched = k.state.list !== undefined;
    const prod = list.includes('prod'), demo = list.includes('demo');
    let s = k.heading(title, prod && demo ? t('Each label is checked on its own.', 'Cada etiqueta se mira por separado.') : prod ? t('Without demo, there are no invented members.', 'Sin demo, no hay socios inventados.') : t('If prod is not active, !prod matches.', 'Si prod no está activo, !prod coincide.')) + k.moment('start');
    s += k.sources(35, 96, 320, [{ id: 'active', name: chosen, off: list === 'none', rows: [list === 'none' ? [nobody] : [KEY, list]], info: trayInfo }]);
    s += k.code('notice', 35, 158, 320, 'NoticeConfig.java', ['@Bean @Profile("prod")', 'Notifier emailNotifier() {...}', '@Bean @Profile("!prod")', 'Notifier consoleNotifier() {...}', '@Bean @Profile("demo")', 'SampleMembers sampleMembers() {...}', '@Bean', 'NoticeService noticeService(Notifier n)'], {
      off: touched ? [...(prod ? [3, 4] : [1, 2]), ...(demo ? [] : [5, 6])] : [],
      info: t('One class without a profile, shortened. Three of its methods have a label.', 'Una clase sin profile, abreviada. Tres de sus métodos tienen etiqueta.'),
      lines: {
        1: t('It enters if prod is active.', 'Entra si prod está activo.'),
        3: t('It enters if prod is not active.', 'Entra si prod no está activo.'),
        5: t('It enters if demo is active.', 'Entra si demo está activo.'),
        7: t('Without a label: it always enters.', 'Sin etiqueta: entra siempre.'),
      },
    });
    s += k.container('container', 395, 108, 330, 236);
    const place = (id, x, y, name, type, on, info) => (touched && on ? k.bean(id, x, y, 146, name, type, { info }) : k.bean('slot-' + id, x, y, 146, name, '', { state: 'ghost', info }));
    s += place('email', 409, 140, 'emailNotifier', 'EmailNotifier', prod, t('It writes emails to the members.', 'Les escribe mails a los socios.'));
    s += place('console', 565, 140, 'consoleNotifier', 'ConsoleNotifier', !prod, t('It only writes in the console: no member receives anything.', 'Solo escribe en la consola: ningún socio recibe nada.'));
    s += place('service', 409, 270, 'noticeService', 'NoticeService', true, t('It has no profile. It receives the notifier that entered.', 'No tiene profile. Recibe el que haya entrado para avisar.'));
    s += place('sample', 565, 270, 'sampleMembers', 'SampleMembers', demo, t('Invented members, to show the application.', 'Socios inventados, para mostrar la aplicación.'));
    if (touched) s += prod ? k.inject(482, 199, 482, 267) : k.inject(620, 199, 510, 267);
    k.toggle('list', 'Active profiles', 'Profiles activos', [['prod,demo', 'prod,demo', 'prod,demo'], ['prod', 'prod', 'prod'], ['dev', 'dev', 'dev'], ['none', 'none', 'ninguno']], list);
    return s;
  },

  experiment: B('In the second scene, activate `demo` and look at what happens with `default`. In the third one, look for the lists in which `consoleNotifier` enters.', 'En la segunda escena, activá `demo` y mirá qué pasa con `default`. En la tercera, buscá con qué listas entra `consoleNotifier`.'),

  lab: [
    {
      title: B('Activate a profile', 'Activar un profile'),
      text: B('`ClubConfig` imports two classes, each with its `@Profile` and its `DataSource`. The experiment creates an empty context, activates `dev`, gives it `ClubConfig` and starts it with `refresh()`. In your IDE, put a breakpoint on the first `println`, run it with Debug and look at the variable `active`.', '`ClubConfig` importa dos clases, cada una con su `@Profile` y su `DataSource`. El experimento crea un contexto vacío, activa `dev`, le da `ClubConfig` y lo arranca con `refresh()`. En tu IDE, poné un breakpoint en el primer `println`, correlo con Debug y mirá la variable `active`.'),
      open: ['ClubConfig.java', 'DevDataConfig.java', 'ProdDataConfig.java'],
      predict: B('Is the class of `prod` in the container, even if nobody uses it?', '¿La clase de `prod` está en el contenedor, aunque nadie la use?'),
      scene: 0,
      run: 'devProfile',
      see: [
        T('The database in memory, and no trace of the other class.', 'La base en memoria, y ni rastro de la otra clase.', 'Database: jdbc:h2:mem:club', 'Is there a DevDataConfig? true', 'Is there a ProdDataConfig? false'),
        I('`active` is an array with one element, `dev`.', '`active` es un array con un elemento, `dev`.'),
      ],
      why: B('`@Import` names both classes, but the container looks at the label of each one before reading it. As `prod` is not active, it skips the class with everything that it declares.', '`@Import` nombra las dos clases, pero el contenedor mira la etiqueta de cada una antes de leerla. Como `prod` no está activo, saltea la clase con todo lo que declara.'),
      limit: B('`dev` and `prod` mean nothing to Spring: they are names that this club chose. And nobody connects to a database here, only the address is seen.', 'Para Spring, `dev` y `prod` no significan nada: son nombres que eligió este club. Y acá nadie se conecta a una base, solo se ve la dirección.'),
    },
    {
      title: B('Choose from outside the code', 'Elegir desde afuera del código'),
      text: B('Now nobody calls `setActiveProfiles`. The experiment writes the property `spring.profiles.active` in the system properties of Java, as if you had started the program with `-Dspring.profiles.active=prod`.', 'Ahora nadie llama a `setActiveProfiles`. El experimento escribe la property `spring.profiles.active` en las properties del sistema de Java, como si hubieras arrancado el programa con `-Dspring.profiles.active=prod`.'),
      open: ['ProfilesTest.java', 'ProdDataConfig.java'],
      predict: B('Which database will the repository receive, and what changed in the classes of the club?', '¿Qué base va a recibir el repositorio, y qué cambió en las clases del club?'),
      scene: 0,
      run: 'fromProperty',
      see: [T('The one of production, with the same classes.', 'La de producción, con las mismas clases.', 'Database: jdbc:postgresql://db.club.example/club')],
      why: B('If the code activates none, the container looks for that property in the `Environment`. That is why the same program can start on each machine with its own profile.', 'Si el código no activa ninguno, el contenedor busca esa property en el `Environment`. Por eso el mismo programa puede arrancar en cada máquina con su profile.'),
      limit: B('It can also be an environment variable, `SPRING_PROFILES_ACTIVE`. But if the code calls `setActiveProfiles`, that call wins and the property is not looked at.', 'También puede ser una variable de entorno, `SPRING_PROFILES_ACTIVE`. Pero si el código llama a `setActiveProfiles`, gana esa llamada y la property no se mira.'),
      change: {
        text: B('In the experiment, change `"prod"` to `"prod,dev"`, which activates both, and run it again.', 'En el experimento, cambiá `"prod"` por `"prod,dev"`, que activa los dos, y volvé a correr.'),
        result: B('It says the same. Both classes entered, but the two beans are called `dataSource`: the one of the class that `@Import` names last took the place of the other, without a warning. An application with Spring Boot does not start in this case: by default it does not accept two definitions with the same name.', 'Dice lo mismo. Entraron las dos clases, pero los dos beans se llaman `dataSource`: el de la clase que `@Import` nombra última ocupó el lugar del otro, sin ningún aviso. Una aplicación con Spring Boot no arranca en este caso: por defecto no acepta dos definiciones con el mismo nombre.'),
        covered: 'bothDatabases',
      },
    },
    {
      title: B('No active profile', 'Ningún profile activo'),
      text: B('The same `ClubConfig`, and nobody activates anything. The drawing already has the class of `default`; `ClubConfig` does not import it yet. The experiment prints what happened when it tried to start.', 'La misma `ClubConfig`, y nadie activa nada. El dibujo ya tiene la clase de `default`; `ClubConfig` todavía no la importa. El experimento imprime qué pasó al intentar arrancar.'),
      open: ['ClubConfig.java', 'ProfilesTest.java'],
      predict: B('With no active profile, do all the classes enter, or none of the two?', 'Sin ningún profile activo, ¿entran todas las clases, o ninguna de las dos?'),
      scene: 1,
      run: 'noProfile',
      see: [T('None of the two: the repository was left without its `DataSource`. The second line is the cause of the exception.', 'Ninguna de las dos: el repositorio se quedó sin su `DataSource`. La segunda línea es la causa de la excepción.', 'It did not start. Bean: memberRepository', 'NoSuchBeanDefinitionException: javax.sql.DataSource')],
      why: B('A label asks for its profile to be active, and there is none. The repository has no label, so the container tries to create it, looks for a `DataSource` and finds zero. It throws an `UnsatisfiedDependencyException`, which carries inside the one that you see.', 'Una etiqueta pide que su profile esté activo, y no hay ninguno. El repositorio no tiene etiqueta, así que el contenedor intenta crearlo, busca un `DataSource` y encuentra cero. Lanza una `UnsatisfiedDependencyException`, que lleva adentro la que ves.'),
      limit: B('It failed because somebody needed that bean. If nobody asked for a `DataSource`, the context would start without it, and without saying anything.', 'Falló porque alguien necesitaba ese bean. Si nadie pidiera un `DataSource`, el contexto arrancaría sin él, y sin decir nada.'),
    },
    {
      title: B('The profile default', 'El profile default'),
      text: B('`DefaultDataConfig` has the label `default`. The experiment adds it to `ClubConfig` and starts twice: first with no active profile, and then with `demo`, which brings no database.', '`DefaultDataConfig` tiene la etiqueta `default`. El experimento la suma a `ClubConfig` y arranca dos veces: primero sin ningún profile activo, y después con `demo`, que no trae ninguna base.'),
      open: ['DefaultDataConfig.java', 'ProfilesTest.java'],
      predict: B('With `demo` there is still no `DataSource`. Will the one of `default` cover for it?', 'Con `demo` sigue sin haber un `DataSource`. ¿Lo va a cubrir el de `default`?'),
      scene: 1,
      run: 'defaultProfile',
      see: [T('The first time, yes. With `demo` it does not start, and the cause is the same as before.', 'La primera vez, sí. Con `demo` no arranca, y la causa es la misma de antes.', 'With no profile: jdbc:h2:mem:default', 'With demo: NoSuchBeanDefinitionException')],
      why: B('`default` is active only while no other one is. The container does not look at whether `demo` brings a database: somebody chose, and that is enough.', '`default` está activo solo mientras no haya otro. El contenedor no mira si `demo` trae una base: alguien eligió, y con eso alcanza.'),
      limit: B('`default` is only the initial name. It can be another one, with `setDefaultProfiles` or the property `spring.profiles.default`.', '`default` es solo el nombre inicial. Puede ser otro, con `setDefaultProfiles` o la property `spring.profiles.default`.'),
      change: {
        text: B('In `DefaultDataConfig`, change the label `default` to `nobody`, and run it again.', 'En `DefaultDataConfig`, cambiá la etiqueta `default` por `nobody`, y volvé a correr.'),
        result: B('It ends with `FAILED` in the first of the two starts: the repository has no `DataSource`. `nobody` is a name like any other, and nobody activated it; the reserved one is `default`.', 'Termina con `FAILED` en el primero de los dos arranques: el repositorio no tiene `DataSource`. `nobody` es un nombre como cualquier otro, y nadie lo activó; el reservado es `default`.'),
        covered: 'noProfile',
      },
    },
    {
      title: B('Two active profiles', 'Dos profiles activos'),
      text: B('In `NoticeConfig` the label goes on the methods. Read its four beans and their labels. The experiment activates `prod` and `demo`, and lists the names that ended up in the container.', 'En `NoticeConfig` la etiqueta va en los métodos. Leé sus cuatro beans y sus etiquetas. El experimento activa `prod` y `demo`, y lista los nombres que quedaron en el contenedor.'),
      open: ['NoticeConfig.java', 'ProfilesTest.java'],
      predict: B('Write down which of the four beans enter, before running it.', 'Anotá cuáles de los cuatro beans entran, antes de correrlo.'),
      scene: 2,
      run: 'twoProfiles',
      see: [T('The class, the one of `prod`, the one of `demo`, and the one without a label.', 'La clase, el de `prod`, el de `demo`, y el que no tiene etiqueta.', 'noticeConfig', 'emailNotifier', 'sampleMembers', 'noticeService')],
      why: B('Each label is compared with the whole list of active profiles. The order of the list does not matter, and one profile does not turn off another.', 'Cada etiqueta se compara con la lista entera de profiles activos. El orden de la lista no importa, y un profile no apaga a otro.'),
      limit: B('Here each label names one profile. `@Profile({"prod", "demo"})` accepts either of the two; to ask for both at once it is written `@Profile("prod & demo")`.', 'Acá cada etiqueta nombra un solo profile. `@Profile({"prod", "demo"})` acepta cualquiera de los dos; para pedir los dos juntos se escribe `@Profile("prod & demo")`.'),
    },
    {
      title: B('Everywhere but in production', 'En todos lados menos en producción'),
      text: B('`consoleNotifier` has the label `!prod`. The experiment starts three contexts, with no profile, with `dev` and with `prod`, and asks each one to tell Ana that her fee is due.', '`consoleNotifier` tiene la etiqueta `!prod`. El experimento arranca tres contextos, sin profile, con `dev` y con `prod`, y le pide a cada uno que le avise a Ana que vence su cuota.'),
      open: ['NoticeConfig.java', 'NoticeService.java'],
      predict: B('In which of the three does Ana receive an email?', '¿En cuál de los tres Ana recibe un mail?'),
      scene: 2,
      run: 'notProd',
      see: [T('Only in the one of `prod`. With no profile at all, `!prod` also matches.', 'Solo en el de `prod`. Sin ningún profile, `!prod` también coincide.', 'none: console, for Ana: your fee is due', 'dev:  console, for Ana: your fee is due', 'prod: email to Ana: your fee is due')],
      why: B('`!prod` does not ask for some other profile: it asks for `prod` not to be there. Between `prod` and `!prod` there is always exactly one that matches, so the service never lacks its `Notifier`.', '`!prod` no pide algún otro profile: pide que `prod` no esté. Entre `prod` y `!prod` siempre hay exactamente uno que coincide, así que al servicio nunca le falta su `Notifier`.'),
      limit: B('If you forget to activate `prod` on the real server, nothing fails: the club starts, and nobody receives emails.', 'Si te olvidás de activar `prod` en el servidor de verdad, no falla nada: el club arranca, y nadie recibe mails.'),
      change: {
        text: B('Before the first `println`, write `dev.getEnvironment().setActiveProfiles("prod");` and run it again.', 'Antes del primer `println`, escribí `dev.getEnvironment().setActiveProfiles("prod");` y volvé a correr.'),
        result: B('The three lines are the same. The context `dev` had already started, and its beans were already chosen.', 'Las tres líneas son iguales. El contexto `dev` ya había arrancado, y sus beans ya estaban elegidos.'),
        covered: 'tooLate',
      },
    },
  ],

  takeaway: B(
    'A profile is a name for a group of beans, which enter the context only if that profile is active at startup. A bean without `@Profile` always enters. `default` is active while nobody chooses another one, and `!prod` matches when `prod` is not active.',
    'Un profile es un nombre para un grupo de beans, que entran al contexto solo si ese profile está activo al arrancar. Un bean sin `@Profile` entra siempre. `default` está activo mientras nadie elija otro, y `!prod` coincide cuando `prod` no está activo.',
  ),

  source: ['Spring Framework 5.3 · Bean Definition Profiles', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-definition-profiles'],

  changed: {
    since: '6.2',
    text: B('Since Spring Framework 6.2, when a bean takes the place of another one with the same name, as with `prod` and `dev` both active, the container writes it in the log, with the level INFO.', 'Desde Spring Framework 6.2, cuando un bean ocupa el lugar de otro con el mismo nombre, como con `prod` y `dev` activos a la vez, el contenedor lo escribe en el log, con el nivel INFO.'),
    source: ['Spring Framework 6.2 Release Notes', 'https://github.com/spring-projects/spring-framework/wiki/Spring-Framework-6.2-Release-Notes'],
  },

  terms: [
    {
      id: 'profile',
      short: B('A name for a group of beans. They enter the container only if that profile is active when it starts.', 'Un nombre para un grupo de beans. Entran al contenedor solo si ese profile está activo cuando arranca. En español, «perfil».'),
      more: B('`@Profile` goes on a class or on a `@Bean` method, and accepts `!` for "not", `&` for "and", and `|` for "or"; to mix the last two you need parentheses. The active ones are said with `spring.profiles.active` or with `setActiveProfiles`. If nobody says any, `default` is active.', '`@Profile` va en una clase o en un método `@Bean`, y acepta `!` para «no», `&` para «y», y `|` para «o»; para mezclar los dos últimos hacen falta paréntesis. Los activos se dicen con `spring.profiles.active` o con `setActiveProfiles`. Si nadie dice ninguno, está activo `default`.'),
      match: { en: ['profile', 'profiles', '@Profile'], es: ['profile', 'profiles', '@Profile'] },
      see: ['environment', 'property', 'bean-method'],
      scene: 0,
    },
  ],

  quiz: [
    Q(
      B('A configuration class has `@Profile("prod")`, and the application starts with only `dev` active. What happens with the beans that this class declares?', 'Una clase de configuración tiene `@Profile("prod")`, y la aplicación arranca solo con `dev` activo. ¿Qué pasa con los beans que declara esa clase?'),
      [
        B('They are created, and stay turned off until `prod` is activated', 'Se crean, y quedan apagados hasta que se active `prod`'),
        B('They are created only if some other bean asks for one of them', 'Se crean solamente si algún otro bean pide uno de ellos'),
        B('They do not exist in that context: the class was skipped', 'No existen en ese contexto: la clase se salteó'),
      ],
      2,
      B('The container compares the label at startup and skips the whole class. In the experiment `devProfile` there was not even a `ProdDataConfig`.', 'El contenedor compara la etiqueta al arrancar y saltea la clase entera. En el experimento `devProfile` no había ni siquiera un `ProdDataConfig`.'),
      [
        B('There is no such thing as a bean turned off. And activating `prod` later moves nothing, as the experiment `tooLate` showed.', 'No existe un bean apagado. Y activar `prod` después no mueve nada, como mostró el experimento `tooLate`.'),
        B('If somebody asked for one, it would fail as in the experiment `noProfile`: asking for it does not make it enter.', 'Si alguien pidiera uno, fallaría como en el experimento `noProfile`: que lo pidan no lo hace entrar.'),
        null,
      ],
      tip(
        2,
        at('In the storeroom of the club there are three boxes for the trips. Two have a sticker, summer or winter; the third one has none.', 'En el depósito del club hay tres cajas para los viajes. Dos tienen un sticker, verano o invierno; la tercera no tiene ninguno.', { sum: P.B(30, 30, 190, 44, ['Balls', 'Pelotas'], 'gold', ['summer', 'verano']), win: P.B(30, 84, 190, 44, ['Scarves', 'Bufandas'], '', ['winter', 'invierno']), any: P.B(30, 138, 190, 44, ['First aid', 'Botiquín'], '', ['no sticker', 'sin sticker']) }),
        at('This trip is a summer one. Whoever loads the bus looks at the stickers, and the bus leaves.', 'Este viaje es de verano. Quien carga la combi mira los stickers, y la combi sale.', { bus: P.L(390, 30, 220, 130), busn: P.X(500, 22, ['the bus', 'la combi'], 'dim'), sum: P.B(405, 42, 190, 44, ['Balls', 'Pelotas'], 'gold', ['summer', 'verano']), any: P.B(405, 98, 190, 44, ['First aid', 'Botiquín'], '', ['no sticker', 'sin sticker']), ...P.Q(['On the road somebody asks for a scarf. What is there to give?', 'En la ruta alguien pide una bufanda. ¿Qué hay para darle?'], 'hot', 208) }),
        at('Nothing to give: that box never got on, and asking for it does not bring it. The bus is the context, the sticker is the profile, and the season is what you say at startup.', 'Nada para dar: esa caja nunca subió, y pedirla no la trae. La combi es el contexto, el sticker es el profile, y la estación es lo que decís al arrancar.', { win: P.B(30, 84, 190, 44, ['Scarves', 'Bufandas'], 'dim', ['stayed at the club', 'quedó en el club']), ...P.Q(['what did not get on is not there', 'lo que no subió no está'], 'ok', 208) }),
      ),
    ),
    Q(
      B('Three classes bring a `DataSource`, with the labels `dev`, `prod` and `default`. A repository without a profile needs one. You start with only `demo` active. Which one does it receive?', 'Tres clases traen un `DataSource`, con las etiquetas `dev`, `prod` y `default`. Un repositorio sin profile necesita uno. Arrancás solo con `demo` activo. ¿Cuál recibe?'),
      [
        B('The one of `default`, because `demo` does not bring any', 'El de `default`, porque `demo` no trae ninguno'),
        B('The one of `dev`, the first class read', 'El de `dev`, la primera que se lee'),
        B('None of the three, and the context does not start', 'Ninguno de los tres, y el contexto no arranca'),
      ],
      2,
      B('With `demo` active, `default` stops being active, and `dev` and `prod` never were. There are zero candidates, and the repository cannot be created.', 'Con `demo` activo, `default` deja de estar activo, y `dev` y `prod` nunca lo estuvieron. Hay cero candidatos, y el repositorio no se puede crear.'),
      [
        B('`default` does not fill gaps: it depends on whether somebody activated a profile, not on what that profile brings.', '`default` no tapa huecos: depende de si alguien activó un profile, no de lo que ese profile trae.'),
        B('The order does not matter if the label does not match: a class of `dev` needs `dev` to be active.', 'El orden no importa si la etiqueta no coincide: una clase de `dev` necesita que `dev` esté activo.'),
        null,
      ],
      tip(
        2,
        at('Dinner at the club. Each member gets a form to mark things, and the kitchen has a rule for each plate.', 'Cena en el club. Cada socio recibe un formulario para marcar cosas, y la cocina tiene una regla para cada plato.', { meat: P.B(30, 40, 180, 48, ['Meat', 'Carne'], '', ['if it is marked', 'si está marcada']), fish: P.B(230, 40, 180, 48, ['Fish', 'Pescado'], '', ['if it is marked', 'si está marcado']), house: P.B(430, 40, 180, 48, ['Omelette', 'Tortilla'], 'gold', ['if the form is blank', 'si el formulario está en blanco']) }),
        at('Ana marks a single thing on her form: without salt.', 'Ana marca una sola cosa en su formulario: sin sal.', { ana: P.B(200, 120, 240, 48, ['Ana: without salt', 'Ana: sin sal'], 'hot', ['the only mark', 'la única marca']), ...P.Q(['Which rule applies to her?', '¿Qué regla se cumple con ella?'], 'hot', 204) }),
        at('None. Her form is not blank, so there is no omelette, and what she marked is not a plate. The omelette is default, and the mark is demo.', 'Ninguna. Su formulario no está en blanco, así que no hay tortilla, y lo que marcó no es un plato. La tortilla es default, y la marca es demo.', { meat: P.B(30, 40, 180, 48, ['Meat', 'Carne'], 'dim'), fish: P.B(230, 40, 180, 48, ['Fish', 'Pescado'], 'dim'), house: P.B(430, 40, 180, 48, ['Omelette', 'Tortilla'], 'bad', ['the form is not blank', 'no está en blanco']), ...P.Q(['any mark turns off the plate of the house', 'cualquier marca saca el plato de la casa'], 'ok', 204) }),
      ),
    ),
    Q(
      B('Four `@Bean` methods have these labels: `prod`, `!prod`, `demo` and none. You start with `spring.profiles.active=prod,demo`. Which beans enter?', 'Cuatro métodos `@Bean` tienen estas etiquetas: `prod`, `!prod`, `demo` y ninguna. Arrancás con `spring.profiles.active=prod,demo`. ¿Qué beans entran?'),
      [
        B('The one of `prod`, the one of `demo` and the one without a label', 'El de `prod`, el de `demo` y el que no tiene etiqueta'),
        B('The one of `prod` and the one without a label, because the first of the list wins', 'El de `prod` y el que no tiene etiqueta, porque gana el primero de la lista'),
        B('All four, because `demo` is a profile other than `prod` and satisfies `!prod`', 'Los cuatro, porque `demo` es un profile distinto de `prod` y cumple `!prod`'),
      ],
      0,
      B('Each label is compared with the whole list. `prod` and `demo` are in it, `!prod` asks for `prod` not to be there, and what has no label always enters.', 'Cada etiqueta se compara con la lista entera. `prod` y `demo` están, `!prod` pide que `prod` no esté, y lo que no tiene etiqueta entra siempre.'),
      [
        null,
        B('Active profiles do not compete. In the experiment `twoProfiles` the second one of the list also brought its bean.', 'Los profiles activos no compiten. En el experimento `twoProfiles` el segundo de la lista también trajo su bean.'),
        B('`!prod` does not look for a different profile: it looks at whether `prod` is in the list, and it is.', '`!prod` no busca un profile distinto: mira si `prod` está en la lista, y está.'),
      ],
      tip(
        2,
        at('What to bring to the club on Saturday, according to what you signed up for.', 'Qué llevar el sábado al club, según a qué te anotaste.', { a: P.B(15, 40, 145, 52, ['Racket', 'Raqueta'], '', ['tennis', 'tenis']), b: P.B(170, 40, 145, 52, ['Book', 'Libro'], '', ['not tennis', 'sin tenis']), c: P.B(325, 40, 145, 52, ['Swimsuit', 'Malla'], '', ['swimming', 'natación']), d: P.B(480, 40, 145, 52, ['Water', 'Agua'], '', ['everybody', 'todo el mundo']) }),
        at('Carla signed up for two things: tennis and swimming.', 'Carla se anotó en dos cosas: tenis y natación.', { carla: P.B(190, 122, 260, 40, ['Carla: tennis, swimming', 'Carla: tenis, natación'], 'hot'), ...P.Q(['Go through the four, one by one. What is in her bag?', 'Repasá las cuatro, una por una. ¿Qué lleva en el bolso?'], 'hot', 204) }),
        at('Racket, swimsuit and water. The book stays at home: swimming does not erase that she plays tennis. The book is the bean of !prod.', 'Raqueta, malla y agua. El libro queda en casa: nadar no borra que juega al tenis. El libro es el bean de !prod.', { a: P.B(15, 40, 145, 52, ['Racket', 'Raqueta'], 'ok', ['tennis', 'tenis']), b: P.B(170, 40, 145, 52, ['Book', 'Libro'], 'dim', ['not tennis', 'sin tenis']), c: P.B(325, 40, 145, 52, ['Swimsuit', 'Malla'], 'ok', ['swimming', 'natación']), d: P.B(480, 40, 145, 52, ['Water', 'Agua'], 'ok', ['everybody', 'todo el mundo']), ...P.Q(['each condition looks at the whole list', 'cada condición mira la lista entera'], 'ok', 204) }),
      ),
    ),
  ],
}));

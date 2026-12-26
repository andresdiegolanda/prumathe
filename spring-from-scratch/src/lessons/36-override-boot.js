/* 36 Changing what Boot decided: four levers, from the lightest to the strongest. A property changes the
   values of the bean from Boot; a bean of yours takes its place; an exclusion takes out a whole
   auto-configuration; another dependency changes what Boot sees when it decides.
   The order Tomcat, Jetty, Undertow is in the code of Boot 2.5.15, in the @Import of this class:
   https://raw.githubusercontent.com/spring-projects/spring-boot/v2.5.15/spring-boot-project/spring-boot-autoconfigure/src/main/java/org/springframework/boot/autoconfigure/web/servlet/ServletWebServerFactoryAutoConfiguration.java
   Which wrong exclusions stop the startup is in checkExcludedClasses:
   https://raw.githubusercontent.com/spring-projects/spring-boot/v2.5.15/spring-boot-project/spring-boot-autoconfigure/src/main/java/org/springframework/boot/autoconfigure/AutoConfigurationImportSelector.java
   The change to Jetty, with servlet-api.version:
   https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/howto.html#howto.webserver.use-another */
SPRING_LESSON('override-boot', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Boot decides when nobody else does. Four ways of having the last word, from the lightest to the strongest.', 'Boot decide cuando no decide nadie más. Cuatro maneras de tener la última palabra, de la más liviana a la más fuerte.'),

  scenes: [
    F(
      B('Two lines, and the bean is still Boot\'s', 'Dos líneas, y el bean sigue siendo el de Boot'),
      [
        M('The club has the JDBC starter and nobody wrote a `DataSource`. The condition is met, so the auto-configuration declares one: a pool, which keeps connections open and lends them.', 'El club tiene el starter de JDBC y nadie escribió un `DataSource`. La condición se cumple, así que la auto-configuración declara uno: un pool, que tiene conexiones abiertas y las presta.', { go: ['DataSource', 'auto:2', 'slot-source', 'blue'], add: [['bean', 'source', 415, 134, 285, 'dataSource', 'HikariDataSource']], mark: ['auto:1'], at: 'source' }),
        M('Which database, and how many connections? Boot has its answers, but it looks for properties first. The club wrote two, and Boot creates its bean with them. That is the first lever.', '¿Qué base, y cuántas conexiones? Boot tiene sus respuestas, pero antes busca propiedades. El club escribió dos, y ese bean se crea con ellas. Es la primera palanca.', { go: [B('two values', 'dos valores'), 'props:1', 'source', 'orange'], add: [['pill', 415, 198, 145, 'jdbc:h2:mem:club', 'amber'], ['pill', 568, 198, 132, B('3 connections', '3 conexiones'), 'amber']], mark: ['props:1', 'props:2', 'lever-1'], at: 'source' }),
        M('Everything else stays the same. Boot also declares the `JdbcTemplate`, and gives it that `DataSource`.', 'Todo lo demás sigue igual. Boot declara también el `JdbcTemplate`, y le da ese `DataSource`.', { go: ['JdbcTemplate', 'source', 'slot-template', 'blue'], add: [['bean', 'template', 415, 306, 285, 'jdbcTemplate', 'JdbcTemplate'], ['inject', 557, 230, 557, 303]], at: 'template' }),
      ],
      B('A property changes the values of what Boot declares, not who declares it. It reaches only what Boot left open: if what you want has no property, you need another lever.', 'Una propiedad cambia los valores de lo que declara Boot, no quién lo declara. Llega solo a lo que Boot dejó abierto: si lo que querés no tiene una propiedad, hace falta otra palanca.'),
    ),
    F(
      B('A bean of yours, and Boot backs away', 'Un bean tuyo, y Boot se retira'),
      [
        M('Now the club wants a `DataSource` of another class, without a pool. The club writes it in a `@Bean` method, as always. That is the second lever.', 'Ahora el club quiere un `DataSource` de otra clase, sin pool. Lo escribe en un método `@Bean`, como siempre. Es la segunda palanca.', { go: ['clubDataSource', 'own:2', 'slot-club', 'orange'], add: [['bean', 'club', 415, 126, 285, 'clubDataSource', 'DriverManagerDataSource']], mark: ['own:1', 'own:2', 'lever-2'], at: 'club' }),
        M('Boot looks at its auto-configurations after your configuration. This one requires that there is no `DataSource` yet. There is one, so it does not declare its own.', 'Boot mira sus auto-configuraciones después de tu configuración. Esta pide que no haya ningún `DataSource`, y ya hay uno: no declara el suyo.', { go: [B('is there one?', '¿hay uno?'), 'auto:1', 'club', 'blue'], add: [['cross', 684, 322, 8]], mark: ['auto:1', 'slot-boot'], at: 'slot-boot' }),
        M('That is all it gives up. The `JdbcTemplate` is still Boot\'s, and it receives your `DataSource`.', 'Se retira solo de eso. El `JdbcTemplate` sigue siendo el de Boot, y recibe tu `DataSource`.', { go: ['clubDataSource', 'club', 'slot-template', 'green'], add: [['bean', 'template', 415, 216, 285, 'jdbcTemplate', 'JdbcTemplate'], ['inject', 557, 184, 557, 213]], at: 'template' }),
        M('And the two properties? They are still in the file, but they were for Boot\'s bean. Yours has its own address, and nothing changes it.', '¿Y las dos propiedades? Siguen en el archivo, pero eran para el bean de Boot. El tuyo dice su propia dirección, y nadie se la corrige.', { go: [B('two values', 'dos valores'), 'props:1', [452, 334], 'red'], mark: ['props:1', 'props:2', 'own:4'], at: 'props' }),
      ],
      B('Boot backs away because its condition asks for the type to be missing. What you replace becomes entirely yours, values included.', 'Boot se retira porque su condición pide que falte ese tipo. Lo que reemplazás pasa a ser tuyo entero: también sus valores.'),
    ),
    F(
      B('Take it out, or change what Boot sees', 'Sacarla, o cambiar lo que Boot ve'),
      [
        M('Another application of the club uses no database. It excludes the auto-configuration by its name: Boot does not even look at its condition. That is the third lever.', 'Otra aplicación del club no usa ninguna base. Excluye la auto-configuración por su nombre: Boot ni siquiera mira su condición. Es la tercera palanca.', { go: ['exclude', 'app:2', 'slot-source', 'red'], add: [['cross', 543, 145, 7]], mark: ['app:2', 'lever-3'], at: 'slot-source' }),
        M('Nobody put anything in its place. Without a `DataSource`, the condition of the `JdbcTemplate` is not met either. The H2 library is still there.', 'Nadie puso nada en su lugar. Sin un `DataSource`, tampoco se cumple la condición del `JdbcTemplate`. H2, la biblioteca, no se movió.', { add: [['cross', 705, 145, 7]], mark: ['slot-template', 'h2'], at: 'slot-template' }),
        M('Boot also decides by looking at the libraries. The web starter brings Tomcat, a web server; the club wants Jetty, and adds its starter. That is not enough: with both, Boot 2.5 keeps Tomcat.', 'Boot también decide mirando las bibliotecas. El starter web trae Tomcat, un servidor web; el club quiere Jetty, y agrega su starter. No alcanza: con los dos, Boot 2.5 se queda con Tomcat.', { mark: ['pom:1', 'pom:3', 'tomcat', 'jetty'], at: 'tomcat' }),
        M('So the club writes line 2, which takes Tomcat out. Boot sees only Jetty, and that is the server it creates. That is the fourth lever.', 'Entonces el club escribe la línea 2, que saca a Tomcat. Boot ve solo a Jetty, y ese es el servidor que crea. Es la cuarta palanca.', { go: ['Jetty', 'jetty', 'slot-server', 'blue'], add: [['text', 60, 348, 'exclusion: spring-boot-starter-tomcat', 12.5, 'ink', 'start'], ['cross', 594, 336, 7], ['card', 405, 200, 305, 50, 'Jetty', B('the server', 'el servidor'), 'blue']], mark: ['pom:2', 'lever-4'], at: 'slot-server' }),
      ],
      B('The stronger the lever, the more it takes away, and the more is left in your hands. Use the first one that is enough.', 'Cuanto más fuerte es la palanca, más saca, y más queda en tus manos. Usá la primera que alcance.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('A property changes the values, not the bean.', 'Una propiedad cambia los valores, no el bean.'),
      t('Your bean takes the place of Boot\'s.', 'Tu bean ocupa el lugar del de Boot.'),
      t('What Boot does not see, it does not declare.', 'Lo que Boot no ve, no lo declara.'),
    ];
    let s = k.heading(t('CHANGING WHAT BOOT DECIDED', 'CAMBIAR LO QUE BOOT DECIDIÓ'), claims[step]) + k.moment('start');

    // The four levers, always in view: those of this scene are lit.
    const lit = [[1], [2], [3, 4]][step];
    s += k.txt(35, 431, t('lighter', 'liviana'), 12, C.muted);
    [
      [t('a property', 'una propiedad'), t('It changes the values of Boot\'s bean.', 'Cambia los valores del bean de Boot.')],
      [t('your bean', 'tu bean'), t('It takes the place of Boot\'s, and the rest stays.', 'Ocupa el lugar del de Boot, y el resto queda.')],
      [t('exclude', 'excluir'), t('It takes out a whole auto-configuration.', 'Saca una auto-configuración entera.')],
      [t('dependency', 'dependencia'), t('It changes the libraries that Boot sees when it decides.', 'Cambia las bibliotecas que Boot ve cuando decide.')],
    ].forEach(([name, info], i) => {
      const on = lit.includes(i + 1), x = 92 + i * 146, id = `lever-${i + 1}`;
      k.details(id, info);
      s += `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${i + 1}. ${name}" data-node="${id}"><rect x="${x}" y="412" width="138" height="29" rx="14" fill="${on ? C.amber : 'none'}" stroke="${on ? C.orange : C.line}"/>${k.txt(x + 69, 431, `${i + 1}. ${name}`, 12, on ? C.ink : C.muted, 'middle', on ? 'font-weight="700"' : '')}</g>`;
    });
    s += k.txt(725, 431, t('stronger', 'fuerte'), 12, C.muted, 'end');

    const urlLine = 'spring.datasource.url=jdbc:h2:mem:club', poolLine = 'spring.datasource.hikari.maximum-pool-size=3';
    const auto = (y) => k.code('auto', 35, y, 330, t('Boot\'s auto-configuration', 'auto-configuración de Boot'), ['@ConditionalOnMissingBean(DataSource)', 'HikariDataSource dataSource()'], {
      size: 11.5,
      color: C.blue,
      info: t('Boot\'s auto-configuration, shortened: only its condition and what it declares.', 'La auto-configuración de Boot, abreviada: solo su condición y lo que declara.'),
      lines: { 1: t('The condition: there is no bean of the type DataSource yet.', 'La condición: todavía no hay ningún bean del tipo DataSource.') },
    });
    const ghost = (id, x, y, w, name, info) => k.bean(id, x, y, w, name, '', { state: 'ghost', info });

    if (step === 0) {
      const lines = k.value('lines', 'yes'), touched = k.state.lines !== undefined, yes = lines === 'yes';
      s += auto(104);
      s += k.code('props', 35, 222, 330, 'application.properties', [urlLine, poolLine], {
        size: 11,
        off: yes ? [] : [1, 2],
        info: t('The file that Boot reads by itself. These two keys are for its DataSource.', 'El archivo que Boot lee solo. Estas dos claves son para su DataSource.'),
        lines: {
          1: t('Which database to connect to. Without it, Boot uses an embedded one with a new made-up name at each startup.', 'A qué base conectarse. Sin ella, Boot usa una embebida, con un nombre que inventa en cada arranque.'),
          2: t('How many connections the pool can have, at most. Without it, 10.', 'Cuántas conexiones puede tener el pool, como máximo. Sin ella, 10.'),
        },
      });
      s += k.container('container', 390, 108, 335, 270);
      s += k.line(369, 138, 387, 138, C.blue) + k.line(369, 256, 387, 256, C.orange);
      if (touched) {
        s += k.bean('source', 415, 134, 285, 'dataSource', 'HikariDataSource', { info: t('Boot\'s bean, with the lines or without them. HikariCP is the library of the pool.', 'El bean de Boot, con las líneas o sin ellas. HikariCP es la biblioteca del pool.') });
        s += k.pill(415, 198, 145, yes ? 'jdbc:h2:mem:club' : t('a made-up name', 'un nombre inventado'), yes ? C.amber : C.sky);
        s += k.pill(568, 198, 132, yes ? t('3 connections', '3 conexiones') : t('10 connections', '10 conexiones'), yes ? C.amber : C.sky);
        s += k.inject(557, 230, 557, 303);
        s += k.bean('template', 415, 306, 285, 'jdbcTemplate', 'JdbcTemplate', { info: t('Also Boot\'s. The change does not affect it.', 'También de Boot. No nota el cambio.') });
      } else {
        s += ghost('slot-source', 415, 134, 285, 'dataSource', t('The place of a DataSource, which nobody in the club declared.', 'El lugar de un DataSource, que nadie del club declaró.'));
        s += ghost('slot-template', 415, 306, 285, 'jdbcTemplate', t('It needs a DataSource, so it comes after.', 'Necesita un DataSource, así que viene después.'));
      }
      k.toggle('lines', 'The two properties', 'Las dos propiedades', [['yes', 'written', 'escritas'], ['no', 'without them', 'sin ellas']], lines);
      return s;
    }

    if (step === 1) {
      const own = k.value('own', 'yes'), touched = k.state.own !== undefined, yes = own === 'yes';
      s += k.code('own', 35, 96, 330, 'OwnDataSourceConfig.java', ['@Bean', 'DataSource clubDataSource() {', '  return new DriverManagerDataSource(', '      "jdbc:h2:mem:own");', '}'], {
        off: yes ? [] : [1, 2, 3, 4, 5],
        info: t('The configuration of the club, shortened: the lab shows the whole class.', 'La configuración del club, abreviada: el laboratorio muestra la clase entera.'),
        lines: { 3: t('A DataSource without a pool: it opens a new connection each time.', 'Un DataSource sin pool: abre una conexión nueva cada vez.') },
      });
      s += auto(228);
      s += k.code('props', 35, 312, 330, 'application.properties', [urlLine, poolLine], { size: 11, info: t('The same two lines as before. They are for Boot\'s DataSource.', 'Las mismas dos líneas que antes. Le hablan al DataSource de Boot.') });
      s += k.container('container', 390, 102, 335, 290);
      s += k.line(369, 154, 387, 154, C.orange) + k.line(369, 262, 387, 262, C.blue);
      if (touched) {
        s += yes
          ? k.bean('club', 415, 126, 285, 'clubDataSource', 'DriverManagerDataSource', { info: t('The bean of the club. Its address is jdbc:h2:mem:own.', 'El bean del club. Su dirección es jdbc:h2:mem:own.') })
          : k.bean('club', 415, 126, 285, 'clubDataSource', '', { state: 'ghost', info: t('Without the method, this bean does not exist.', 'Sin el método, este bean no existe.') });
        s += k.bean('template', 415, 216, 285, 'jdbcTemplate', 'JdbcTemplate', { info: t('Boot\'s, with whichever DataSource there is.', 'El de Boot, con el DataSource que haya.') });
        s += yes ? k.inject(557, 184, 557, 213) : k.inject(557, 304, 557, 275);
        s += yes
          ? k.bean('slot-boot', 415, 306, 285, 'dataSource', 'HikariDataSource', { state: 'gone', info: t('Boot did not declare it.', 'Boot no lo declaró.') })
          : k.bean('slot-boot', 415, 306, 285, 'dataSource', 'HikariDataSource', { info: t('Boot\'s is back, with the two properties.', 'Vuelve el de Boot, con las dos propiedades.') });
      } else {
        s += ghost('slot-club', 415, 126, 285, 'clubDataSource', t('The place of the bean of the club.', 'El lugar del bean del club.'));
        s += ghost('slot-template', 415, 216, 285, 'jdbcTemplate', t('It needs a DataSource, whoever declares it.', 'Necesita un DataSource, lo declare quien lo declare.'));
        s += k.bean('slot-boot', 415, 306, 285, 'dataSource', 'HikariDataSource', { state: 'ghost', info: t('The place of the DataSource that Boot declares when there is no other.', 'El lugar del DataSource que declara Boot cuando no hay otro.') });
      }
      k.toggle('own', 'The bean of the club', 'El bean del club', [['yes', 'declared', 'declarado'], ['no', 'without it', 'sin él']], own);
      return s;
    }

    const pom = k.value('pom', 'jetty'), touched = k.state.pom !== undefined, onlyJetty = pom === 'jetty';
    s += k.code('app', 35, 100, 330, 'ClubApplication.java', ['@SpringBootApplication(exclude =', '    DataSourceAutoConfiguration.class)', 'class ClubApplication { ... }'], {
      info: t('The exclusion, in the annotation. The property spring.autoconfigure.exclude does the same without touching the code.', 'La exclusión, en la anotación. La propiedad spring.autoconfigure.exclude hace lo mismo sin tocar el código.'),
    });
    // Line 2 is empty until the last beat, which writes it.
    s += k.code('pom', 35, 292, 330, 'pom.xml', ['spring-boot-starter-web', touched ? '  exclusion: spring-boot-starter-tomcat' : '', 'spring-boot-starter-jetty'], {
      off: onlyJetty ? [] : [2],
      info: t('Two dependencies, shortened to their names. The lab shows the whole file.', 'Dos dependencias, abreviadas a su nombre. El laboratorio muestra el archivo entero.'),
      lines: { 2: t('The starter comes in, but without this part of what it brings.', 'El starter entra, pero sin esta parte de lo que trae.') },
    });
    s += k.container('container', 390, 108, 335, 158);
    s += k.line(369, 150, 387, 150, C.orange);
    s += k.bean('slot-source', 405, 132, 150, 'dataSource', '', { state: touched ? 'gone' : 'ghost', h: 48, info: t('With its auto-configuration excluded, nobody declares it.', 'Con su auto-configuración excluida, nadie lo declara.') });
    s += k.bean('slot-template', 567, 132, 150, 'jdbcTemplate', '', { state: touched ? 'gone' : 'ghost', h: 48, info: t('Its auto-configuration asks for a DataSource, and there is none.', 'Su auto-configuración pide un DataSource, y no hay.') });
    s += touched
      ? k.box(405, 200, 305, 50, onlyJetty ? 'Jetty' : 'Tomcat', t('the server', 'el servidor'), C.blue, 'slot-server', t('The server that Boot created inside the application.', 'El servidor que creó Boot adentro de la aplicación.'))
      : k.bean('slot-server', 405, 200, 305, t('the server', 'el servidor'), '', { state: 'ghost', h: 50, info: t('The place of the server that Boot creates inside the application.', 'El lugar del servidor que Boot crea adentro de la aplicación.') });
    s += k.zone(390, 292, 335, 96, t('THE LIBRARIES THAT BOOT SEES', 'LAS BIBLIOTECAS QUE VE BOOT'));
    s += k.line(369, 334, 387, 334, C.orange) + k.line(557, 290, 557, 254, C.blue);
    s += k.box(405, 325, 92, 48, 'H2', '', C.ink, 'h2', t('The embedded database. Excluding an auto-configuration does not take a library out.', 'La base embebida. Excluir una auto-configuración no saca ninguna biblioteca.'));
    s += k.box(511, 325, 92, 48, 'Tomcat', '', C.ink, 'tomcat', t('A web server. It comes with the web starter.', 'Un servidor web. Viene con el starter web.'));
    s += k.box(617, 325, 92, 48, 'Jetty', '', C.ink, 'jetty', t('Another web server, with its own starter.', 'Otro servidor web, con su propio starter.'));
    if (touched && onlyJetty) s += k.cross(594, 336, 7);
    k.toggle('pom', 'In the pom.xml', 'En el pom.xml', [['jetty', 'Tomcat is taken out', 'se saca a Tomcat'], ['both', 'both are there', 'están los dos']], pom);
    return s;
  },

  experiment: B('In the second scene, take away the club\'s bean. Which one comes back, and with which values? In the third, keep both servers.', 'En la segunda escena, sacá el bean del club. ¿Quién vuelve, y con qué valores? En la tercera, dejá los dos servidores.'),

  lab: [
    {
      title: B('Boot decides alone', 'Boot decide solo'),
      text: B('Check that no class of the club mentions a connection, and that `application.properties` says nothing about a database. The experiment starts the application and looks at its `DataSource`.', 'Fijate que ninguna clase del club nombra una conexión, y que `application.properties` no dice nada de una base. El experimento arranca la aplicación y mira su `DataSource`.'),
      open: ['ClubApplication.java', 'application.properties', 'pom.xml'],
      predict: B('Will there be a `DataSource`? If there is, how many connections will it allow?', '¿Va a haber un `DataSource`? Si lo hay, ¿cuántas conexiones va a permitir?'),
      scene: 0,
      run: 'bootDecides',
      see: [T('There is one, a class of Boot declared it, and it allows 10 connections.', 'Hay uno, lo declaró una clase de Boot, y permite 10 conexiones.', 'DataSource: HikariDataSource', 'Declared by: DataSourceConfiguration', 'Connections at most: 10')],
      why: B('The starter brought HikariCP, the library of the pool, and `pom.xml` brings H2. With those two, and no `DataSource` of yours, the condition was met.', 'El starter trajo HikariCP, la biblioteca del pool, y `pom.xml` trae H2. Con eso, y sin un `DataSource` tuyo, se cumplió la condición.'),
      limit: B('It is an embedded database: it is fine to begin with, and it disappears with the program. Nobody told Boot which database is the real one.', 'Es una base embebida: sirve para empezar, y desaparece con el programa. Nadie le dijo a Boot cuál es la de verdad.'),
    },
    {
      title: B('First lever: a property', 'Primera palanca: una propiedad'),
      text: B('The experiment starts the same application with two properties, `spring.datasource.url` and `spring.datasource.hikari.maximum-pool-size`. It passes them as arguments; they could also be in `application.properties`.', 'El experimento arranca la misma aplicación con dos propiedades, `spring.datasource.url` y `spring.datasource.hikari.maximum-pool-size`. Las pasa como argumentos; también podrían estar en `application.properties`.'),
      open: ['OverrideBootTest.java'],
      predict: B('Compare four things: the class of the bean, who declares it, the database and the number of connections. Which ones change?', 'De la clase del bean, quién lo declara, la base y la cantidad de conexiones, ¿qué cambia?'),
      scene: 0,
      run: 'withProperties',
      see: [T('The same bean, declared by the same class of Boot, with your two values.', 'El mismo bean, de la misma clase de Boot, con tus dos valores.', 'DataSource: HikariDataSource', 'Declared by: DataSourceConfiguration', 'Database: jdbc:h2:mem:club', 'Connections at most: 3')],
      why: B('Boot declares its `DataSource` with the properties of `spring.datasource`. Those that begin with `spring.datasource.hikari` go to the pool itself.', 'Boot declara su `DataSource` con las propiedades de `spring.datasource`. Las que empiezan con `spring.datasource.hikari` van al pool mismo.'),
      limit: B('A property works only if some part of the application asks for it by that name. Writing it does not prove that anybody read it.', 'Una propiedad sirve solo si alguna parte de la aplicación la pide con ese nombre. Que esté escrita no prueba que alguien la haya leído.'),
      change: {
        text: B('In `THREE_CONNECTIONS`, at the top of the test class, take one letter out: `maximum-pol-size`. Run it again.', 'En `THREE_CONNECTIONS`, al principio de la clase de test, sacá una letra: `maximum-pol-size`. Volvé a correr.'),
        result: B('It starts without a warning, and the last line says 10: by default, Boot ignores a property that its bean does not have. It ends with `FAILED` because the assertion expects 3. Put the letter back before you go on.', 'Arranca sin avisar, y la última línea dice 10: por defecto, Boot ignora una propiedad que su bean no tiene. Termina con `FAILED` porque la aserción espera 3. Volvé a poner la letra antes de seguir.'),
        covered: 'misspelledProperty',
      },
    },
    {
      title: B('Second lever: a bean of yours', 'Segunda palanca: un bean tuyo'),
      text: B('Open `OwnDataSourceConfig`: it declares a `DataSource` without a pool, and takes part only with the profile `own`. The experiment activates that profile and passes the same two properties.', 'Abrí `OwnDataSourceConfig`: declara un `DataSource` sin pool, y participa solo con el perfil `own`. El experimento activa ese perfil y pasa las dos propiedades de antes.'),
      open: ['OwnDataSourceConfig.java', 'OverrideBootTest.java'],
      predict: B('The property says `jdbc:h2:mem:club` and the bean says `jdbc:h2:mem:own`. Which one wins?', 'La propiedad dice `jdbc:h2:mem:club` y el bean dice `jdbc:h2:mem:own`. ¿Cuál gana?'),
      scene: 1,
      run: 'ownBean',
      see: [T('The club\'s, with its own address. The conditions report says why Boot did not declare its own.', 'El del club, con su propia dirección. El informe de condiciones dice por qué Boot no declaró el suyo.', 'DataSource: DriverManagerDataSource', 'Declared by: OwnDataSourceConfig', 'Database: jdbc:h2:mem:own', "Why Boot did not declare its own: found beans of type 'javax.sql.DataSource' clubDataSource", 'Does the JdbcTemplate from Boot use it? true')],
      why: B('The condition looks at the type, not at the name: yours is called `clubDataSource`, and that was enough. The properties were not overruled: the bean that reads them was not there.', 'La condición mira el tipo, no el nombre: el tuyo se llama `clubDataSource` y alcanzó. Las propiedades no perdieron; no tuvieron a quién llegar.'),
      limit: B('Not everything in Boot backs away like this. It depends on the condition of each auto-configuration, and the report is where you can see it.', 'No todo en Boot se retira así. Depende de la condición de cada auto-configuración, y el informe es el lugar donde mirarla.'),
      change: {
        text: B('In `OwnDataSourceConfig`, delete the line of `@Bean` and run it again.', 'En `OwnDataSourceConfig`, borrá la línea del `@Bean` y volvé a correr.'),
        result: B('Boot\'s is back: `HikariDataSource`, with the address `jdbc:h2:mem:club` of the property. It ends with `FAILED` because the assertions expect yours. Put `@Bean` back before you go on.', 'Vuelve el de Boot: `HikariDataSource`, con la dirección `jdbc:h2:mem:club` de la propiedad. Termina con `FAILED` porque las aserciones esperan el tuyo. Volvé a poner `@Bean` antes de seguir.'),
        covered: 'withProperties',
      },
    },
    {
      title: B('Third lever: exclude', 'Tercera palanca: excluir'),
      text: B('The experiment starts the application with the property `spring.autoconfigure.exclude`, which has the full name of `DataSourceAutoConfiguration`. Then it asks what is left.', 'El experimento arranca la aplicación con la propiedad `spring.autoconfigure.exclude`, que lleva el nombre completo de `DataSourceAutoConfiguration`. Después pregunta qué quedó.'),
      open: ['OverrideBootTest.java'],
      predict: B('You exclude only the auto-configuration of the `DataSource`. What happens to the `JdbcTemplate`?', 'Excluís solo la del `DataSource`. ¿Qué pasa con el `JdbcTemplate`?'),
      scene: 2,
      run: 'excluded',
      see: [T('Neither of the two beans is there. The library is.', 'Ninguno de los dos beans está. La biblioteca, sí.', 'Is there a DataSource? false', 'Is there a JdbcTemplate? false', 'Is H2 still among the libraries? true')],
      why: B('The auto-configuration of the `JdbcTemplate` was not excluded, but it asks for a `DataSource` and there was none.', 'La auto-configuración del `JdbcTemplate` no se excluyó, pero pide un `DataSource` y no había ninguno.'),
      limit: B('The application started because no class of the club asks for those beans. If one did, the startup would fail: excluding replaces nothing.', 'La aplicación arrancó porque ninguna clase del club pide esos beans. Si una los pidiera, el arranque fallaría: excluir no reemplaza nada.'),
      change: {
        text: B('In this experiment, change the end of the name: `DataSourceAutoConfig` instead of `DataSourceAutoConfiguration`. Run it again.', 'En este experimento, cambiá el final del nombre: `DataSourceAutoConfig` en lugar de `DataSourceAutoConfiguration`. Volvé a correr.'),
        result: B('It starts without a complaint, and the two beans are there: no class has that name, so nothing was excluded. It ends with `FAILED` because the assertions expect neither of them. Put the name back before you go on.', 'Arranca sin quejarse, y los dos beans están: ninguna clase tiene ese nombre, así que no se excluyó nada. Termina con `FAILED` porque las aserciones esperan que no estén. Volvé a poner el nombre antes de seguir.'),
        covered: 'misspelledExclusion',
      },
    },
    {
      title: B('The same exclusion, in the code', 'La misma exclusión, en el código'),
      text: B('Look for `WithoutDataSource` in the test class: the exclusion is in its annotation, in the attribute `exclude`. `@SpringBootApplication` has the same attribute. The experiment starts with that class and passes no property.', 'Buscá `WithoutDataSource` en la clase de test: la exclusión está en su anotación, en el atributo `exclude`. `@SpringBootApplication` tiene el mismo. El experimento arranca con esa clase y no pasa ninguna propiedad.'),
      open: ['OverrideBootTest.java'],
      predict: B('Will the result be the same? And what would happen here with a misspelled name?', '¿Va a quedar lo mismo? ¿Y qué pasaría acá con el nombre mal escrito?'),
      scene: 2,
      run: 'excludedInCode',
      see: [T('The same as with the property.', 'Lo mismo que con la propiedad.', 'Is there a DataSource? false', 'Is there a JdbcTemplate? false', 'Is H2 still among the libraries? true')],
      why: B('They are two places to say the same thing, and Boot reads both. Here the name is a class: if it is misspelled, the code does not compile.', 'Son dos lugares para decir lo mismo, y Boot lee los dos. Acá el nombre es una clase: si está mal escrito, el código no compila.'),
      limit: B('In the annotation it holds in every environment. The property can change from one to another, for example with the file of a profile.', 'En la anotación vale en todos los entornos. La propiedad puede cambiar de uno a otro, por ejemplo con el archivo de un perfil.'),
      change: {
        text: B('In `WithoutDataSource`, write `OwnDataSourceConfig.class` in place of `DataSourceAutoConfiguration.class`: a class that exists and is not an auto-configuration. Run it again.', 'En `WithoutDataSource`, escribí `OwnDataSourceConfig.class` en lugar de `DataSourceAutoConfiguration.class`: una clase que existe y no es una auto-configuración. Volvé a correr.'),
        result: B('It compiles, but it does not start, and ends with `FAILED`: the message says that the class `could not be excluded`, because it is not an auto-configuration. The property does the same. Boot ignores only a name that no class has. Put the class back before you go on.', 'Compila, pero no arranca, y termina con `FAILED`: el mensaje dice que la clase no se pudo excluir, `could not be excluded`, porque no es una auto-configuración. Con la propiedad pasa lo mismo. Boot ignora solo un nombre que no tiene ninguna clase. Volvé a poner la clase antes de seguir.'),
        covered: 'notAnAutoConfiguration',
      },
    },
    {
      title: B('Fourth lever: a dependency', 'Cuarta palanca: una dependencia'),
      text: B('In `pom.xml`, look for the web starter and, below it, the Jetty starter. Unlike at the end of the scene, nobody took Tomcat out here. The experiment starts the application with its server and asks which one it is.', 'En `pom.xml`, buscá el starter web y, debajo, el de Jetty. A diferencia del final de la escena, acá nadie sacó a Tomcat. El experimento arranca la aplicación con su servidor y pregunta cuál es.'),
      open: ['pom.xml', 'OverrideBootTest.java'],
      predict: B('The club added Jetty. Which server will start?', 'El club agregó Jetty. ¿Qué servidor va a arrancar?'),
      scene: 2,
      run: 'whichServer',
      see: [T('Tomcat. Adding was not enough.', 'Tomcat. Con agregar no alcanzó.', 'Server: TomcatWebServer')],
      why: B('The web starter brings Tomcat, and it is still there. Boot 2.5 tries the servers in a fixed order, Tomcat, Jetty and Undertow, and creates the first one that it finds. The order is in its class `ServletWebServerFactoryAutoConfiguration`. To change the server, add one and take the other out.', 'El starter web trae a Tomcat, y sigue ahí. Boot 2.5 prueba los servidores en un orden fijo, Tomcat, Jetty y Undertow, y crea el primero que encuentra. El orden está en su clase `ServletWebServerFactoryAutoConfiguration`. Para cambiar el servidor, uno tiene que entrar y el otro tiene que salir.'),
      limit: B('That order is in the code; the documentation does not promise it. Nor does everything work the same with the other server: Jetty 9.4, the one in Boot 2.5, does not support version 4.0 of the servlet standard, and Tomcat 9 does. That is why the official example also sets the Maven property `servlet-api.version` to `3.1.0`. With an imported BOM, as in this kit, that property has no effect.', 'Ese orden está en el código; la documentación no lo promete. Y no todo anda igual con el otro servidor: Jetty 9.4, el de Boot 2.5, no soporta la versión 4.0 del estándar de servlets, y Tomcat 9 sí. Por eso el ejemplo oficial pone además la propiedad de Maven `servlet-api.version` en `3.1.0`. Con el BOM importado, como en este kit, esa propiedad no tiene efecto.'),
      change: {
        text: B('In `pom.xml`, inside the dependency of `spring-boot-starter-web` and after its `artifactId`, write `<exclusions><exclusion><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-tomcat</artifactId></exclusion></exclusions>`. Run it again.', 'En `pom.xml`, adentro de la dependencia de `spring-boot-starter-web` y después de su `artifactId`, escribí `<exclusions><exclusion><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-tomcat</artifactId></exclusion></exclusions>`. Volvé a correr.'),
        result: B('It prints `Server: JettyWebServer`, and ends with `FAILED` because the assertion expects Tomcat. No class changed: Boot saw other libraries and decided something else.', 'Imprime `Server: JettyWebServer`, y termina con `FAILED` porque la aserción espera a Tomcat. No cambió ninguna clase: Boot vio otras bibliotecas y decidió otra cosa.'),
        covered: 'withoutTomcat',
      },
    },
  ],

  takeaway: B(
    'To change what Boot decided there are four levers. A property changes the values of its bean; a bean of yours takes its place, and the rest stays; an exclusion takes out a whole auto-configuration and puts nothing in its place; a dependency changes what Boot sees. Begin with the lightest.',
    'Para cambiar lo que Boot decidió hay cuatro palancas. Una propiedad cambia los valores de su bean; un bean tuyo ocupa su lugar, y el resto queda; una exclusión saca una auto-configuración entera y no pone nada; una dependencia cambia lo que Boot ve. Empezá por la más liviana.',
  ),

  source: ['Spring Boot 2.5 · Gradually Replacing Auto-configuration', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/using.html#using.auto-configuration.replacing'],

  changed: {
    since: '4.0',
    text: B('Since Spring Boot 4.0 the auto-configurations live in other packages: this one is now `org.springframework.boot.jdbc.autoconfigure.DataSourceAutoConfiguration`. An exclusion has to use the new name.', 'Desde Spring Boot 4.0 las auto-configuraciones viven en otros paquetes: esta ahora es `org.springframework.boot.jdbc.autoconfigure.DataSourceAutoConfiguration`. Una exclusión tiene que llevar el nombre nuevo.'),
    source: ['Spring Boot 4.0 Migration Guide', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide'],
  },

  terms: [
    {
      id: 'connection-pool',
      term: B('Connection pool', 'Pool de conexiones'),
      short: B('A `DataSource` that keeps connections open and lends them: whoever finishes returns the connection, and the next one uses it.', 'Un `DataSource` que tiene conexiones abiertas y las presta: quien termina devuelve la suya, y le sirve al siguiente.'),
      more: B('Boot 2.5 prefers HikariCP, which comes with the JDBC starter. Its own settings begin with `spring.datasource.hikari`.', 'Boot 2.5 prefiere HikariCP, que viene con el starter de JDBC. Sus ajustes propios empiezan con `spring.datasource.hikari`.'),
      match: { en: ['pool', 'connection pool'], es: ['pool', 'pool de conexiones'] },
      see: ['data-source', 'auto-configuration'],
      scene: 0,
    },
  ],

  quiz: [
    Q(
      B('What is the difference between setting `spring.datasource.*` and declaring your own `DataSource`?', '¿Qué diferencia hay entre poner `spring.datasource.*` y declarar un `DataSource` propio?'),
      [
        B('With the properties, your values win over any bean; with your bean, Boot\'s values win', 'Con las propiedades, tus valores le ganan a cualquier bean; con tu bean, ganan los de Boot'),
        B('With the properties there is one bean; with your bean there are two, and Boot uses yours', 'Con las propiedades hay un bean; con tu bean hay dos, y Boot usa el tuyo'),
        B('With the properties, the bean is still Boot\'s; with your own, Boot declares none', 'Con las propiedades, el bean sigue siendo el de Boot; con el tuyo, Boot no declara ninguno'),
      ],
      2,
      B('A property changes the values of the `DataSource` that Boot declares. If you declare one, its condition is not met, and the bean that reads those properties is not there.', 'Una propiedad cambia los valores del `DataSource` que declara Boot. Si declarás uno, su condición no se cumple, y esas propiedades se quedan sin un bean al que llegar.'),
      [
        B('In `ownBean` the property and the bean had different addresses, and the one in the bean was used. Those properties are only for Boot\'s bean.', 'En `ownBean` la propiedad y el bean decían direcciones distintas, y quedó la del bean. Esas propiedades le hablan solo al de Boot.'),
        B('The report said that it found a `DataSource`, and that is why the pool was not declared. There were never two.', 'El informe dijo que encontró un `DataSource`, y por eso el pool no se declaró. Nunca hubo dos.'),
        null,
      ],
      tip(
        2,
        at('The club organizes birthdays. In the form you can choose the flavour, and the club bakes the cake.', 'El club organiza cumpleaños. En el formulario podés elegir el gusto, y el club hornea la torta.', { form: P.B(40, 60, 180, 70, ['the form', 'el formulario'], 'hot', ['flavour: lemon', 'gusto: limón']), a1: P.A(226, 95, 334, 95), table: P.L(340, 50, 260, 90), tname: P.X(470, 40, ['the table', 'la mesa'], 'dim'), cake: P.R(360, 82, ['from the club, lemon', 'del club, limón'], 'ok', 220) }),
        at('Another family brings a cake made at home. The rule of the club says: if there is no cake, we bake one.', 'Otra familia trae una torta hecha en casa. La regla del club dice: si no hay torta, horneamos una.', { a1: null, cake: P.R(360, 82, ['made at home', 'hecha en casa'], 'gold', 220), ...P.Q(['And the flavour that the form says?', '¿Y el gusto que dice el formulario?'], 'hot', 185) }),
        at('Nobody reads it: the club did not bake. The form is the properties, the cake made at home is your bean, and the rule is the condition of Boot.', 'No lo lee nadie: el club no horneó. El formulario son las propiedades, la torta de casa es tu bean, y la regla es la condición de Boot.', { form: P.B(40, 60, 180, 70, ['properties', 'propiedades'], 'dim', 'spring.datasource.*'), cake: P.R(360, 82, ['your DataSource', 'tu DataSource'], 'ok', 220), ...P.Q(['one cake, and it is yours', 'una sola torta, y es la tuya'], 'ok', 185) }),
      ),
    ),
    Q(
      B('A `pom.xml` has `spring-boot-starter-web`. You add `spring-boot-starter-jetty` and touch nothing else. Which server starts?', 'Un `pom.xml` tiene `spring-boot-starter-web`. Agregás `spring-boot-starter-jetty` y no tocás nada más. ¿Qué servidor arranca?'),
      [
        B('Jetty, because what you add by hand wins over a starter', 'Jetty, porque lo que agregás a mano le gana a un starter'),
        B('None, because two servers at once make the startup fail', 'Ninguno, porque con dos servidores a la vez falla el arranque'),
        B('Tomcat, because the web starter is still bringing it', 'Tomcat, porque el starter web lo sigue trayendo'),
      ],
      2,
      B('To change the server you have to add the new starter and take Tomcat\'s out, with an exclusion in the web starter. With both, the lab printed `TomcatWebServer`.', 'Para cambiar el servidor hay que agregar el starter nuevo y sacar el de Tomcat, con una exclusión en el starter web. Con los dos, el laboratorio imprimió `TomcatWebServer`.'),
      [
        B('Boot sees libraries, not who asked for them. In `whichServer` that one was added by hand, and it did not start.', 'Boot ve bibliotecas, no quién las pidió. En `whichServer` ese estaba agregado a mano, y no arrancó.'),
        B('They are libraries, not two servers running. The lab had both and started without a complaint.', 'Son bibliotecas, no dos servidores andando. El laboratorio tenía las dos y arrancó sin quejarse.'),
        null,
      ],
      tip(
        2,
        at('In the hall of the club there is a player. It has a fixed list, and it plays the first thing on it that it finds plugged in.', 'En el salón del club hay un equipo de música. Tiene una lista fija, y pone lo primero de la lista que encuentra enchufado.', { list: P.B(40, 55, 200, 76, ['the list', 'la lista'], 'hot', ['1. radio   2. phone', '1. radio   2. teléfono']), plugs: P.L(330, 55, 260, 76), pname: P.X(460, 45, ['plugged in', 'enchufado'], 'dim'), radio: P.R(350, 80, 'radio', 'gold', 100) }),
        at('You want your music, so you plug in your phone. The radio stays where it was.', 'Querés tu música, así que enchufás tu teléfono. La radio queda donde estaba.', { phone: P.R(470, 80, ['phone', 'teléfono'], 'gold', 100), ...P.Q(['What do you hear?', '¿Qué se escucha?'], 'hot', 180) }),
        at('The radio, until you unplug it. The player is Boot, what is plugged in is what the pom.xml brings, and unplugging is the exclusion.', 'La radio, hasta que la desenchufes. El equipo es Boot, lo enchufado es lo que trae el pom.xml, y desenchufar es la exclusión.', { list: P.B(40, 55, 200, 76, 'Boot', 'ok', '1. Tomcat   2. Jetty'), radio: P.R(350, 80, 'Tomcat', 'ok', 100), phone: P.R(470, 80, 'Jetty', 'dim', 100), ...P.Q(['one comes in, the other goes out', 'uno entra, el otro sale'], 'ok', 180) }),
      ),
    ),
    Q(
      B('You exclude `DataSourceAutoConfiguration` and declare nothing in its place. What is left in the context?', 'Excluís `DataSourceAutoConfiguration` y no declarás nada en su lugar. ¿Qué queda en el contexto?'),
      [
        B('No `DataSource`, and no `JdbcTemplate`, which needs one', 'Ningún `DataSource`, y tampoco un `JdbcTemplate`, que lo necesita'),
        B('Boot\'s `DataSource`, with its default values', 'El `DataSource` de Boot, con sus valores por defecto'),
        B('A `JdbcTemplate` with no `DataSource`, which fails the first time you use it', 'Un `JdbcTemplate` sin `DataSource`, que falla la primera vez que lo usás'),
      ],
      0,
      B('Excluding takes a bean away and puts nothing in its place. Whatever had a condition on that bean goes too: that is what `excluded` printed.', 'Excluir saca y no pone nada. Y lo que tenía una condición sobre ese bean se va con él: es lo que imprimió `excluded`.'),
      [
        null,
        B('That is what you get when you take out the properties. The exclusion takes out the class that would declare it.', 'Eso es lo que queda si sacás las propiedades. La exclusión saca la clase que lo declararía.'),
        B('Its auto-configuration also has a condition. Boot does not declare half a bean: if what it asks for is missing, it does not take part.', 'Su auto-configuración también tiene una condición. Boot no declara medio bean: si falta lo que pide, no participa.'),
      ],
      tip(
        2,
        at('For each party, the club has two rules: bake a cake; and if there is a cake, put candles.', 'Para cada fiesta, el club tiene dos reglas: hornear una torta; y si hay torta, poner velitas.', { r1: P.B(40, 45, 220, 46, ['1. bake a cake', '1. hornear una torta'], 'hot'), r2: P.B(40, 105, 220, 46, ['2. if there is a cake: candles', '2. si hay torta: velitas'], 'hot'), table: P.L(360, 50, 240, 95), tname: P.X(480, 40, ['the table', 'la mesa'], 'dim'), cake: P.R(380, 84, ['cake', 'torta'], 'ok', 90), candles: P.R(490, 84, ['candles', 'velitas'], 'ok', 90) }),
        at('For the party on Friday they ask to cross out rule 1. About rule 2, nobody said anything.', 'Para la fiesta del viernes piden tachar la regla 1. De la regla 2, nadie dijo nada.', { r1: P.B(40, 45, 220, 46, ['1. crossed out', '1. tachada'], 'off'), cake: P.R(380, 84, '?', 'dim', 90), candles: P.R(490, 84, '?', 'dim', 90), ...P.Q(['What is on the table?', '¿Qué hay en la mesa?'], 'hot', 190) }),
        at('Nothing: rule 2 is still there, but its condition is not met. The cake is the DataSource, and the candles are the JdbcTemplate.', 'Nada: la regla 2 sigue ahí, pero no se cumple su condición. La torta es el DataSource, y las velitas son el JdbcTemplate.', { cake: P.R(380, 84, 'DataSource', 'off', 90), candles: P.R(484, 84, 'JdbcTemplate', 'off', 100), ...P.Q(['one goes, and takes the other with it', 'se va una, y se lleva a la otra'], 'ok', 190) }),
      ),
    ),
  ],
}));

/* 44 Packaging and deploying: the same application goes out as a jar that starts by itself, with its server
   inside, or as a war for a server that already exists. What changes is who starts it, not its code. */
SPRING_LESSON('package-and-deploy', ({ B, M, F, Q, T, W, tip, at, P }) => ({
  intro: B('One file to take your application to another machine. The question is who starts it there.', 'Un archivo para llevar tu aplicación a otra máquina. La pregunta es quién la arranca allá.'),

  scenes: [
    F(
      B('Everything in one file', 'Todo en un archivo'),
      [
        M('On the machine of the club, the application is two things: the classes that the club wrote, and the libraries that Maven downloaded. To take it to another machine, both have to travel.', 'En la máquina del club, la aplicación son dos cosas: las clases que escribió el club, y las bibliotecas que bajó Maven. Para llevarla a otra máquina, tienen que viajar las dos.', { mark: ['classes', 'libs'], at: 'libs' }),
        M('When the project is packaged, the plugin of Boot puts both in the same jar. Your classes go in one folder. In another one goes each library, whole, as it was.', 'Cuando se empaqueta el proyecto, el plugin de Boot pone las dos en el mismo jar. Tus clases van en una carpeta. En otra va cada biblioteca, entera, como estaba.', { go: ['jars', 'libs', 'slot-lib', 'blue'], add: [['card', 395, 248, 310, 52, 'BOOT-INF/classes/', B('your classes', 'tus clases'), 'orange'], ['card', 395, 312, 310, 52, 'BOOT-INF/lib/', B('28 libraries, Tomcat too', '28 bibliotecas, también Tomcat'), 'blue']], mark: ['pom:3'], at: 'slot-lib' }),
        M('There is a problem: Java alone does not know how to load a jar that is inside another one. So the plugin adds a launcher, a few classes of Boot that do know.', 'Hay un problema: Java solo no sabe cargar un jar que está adentro de otro. Entonces el plugin agrega un lanzador, unas pocas clases de Boot que sí saben.', { go: [B('launcher', 'lanzador'), 'pom:3', 'slot-launcher', 'blue'], add: [['card', 395, 184, 310, 52, 'org/springframework/boot/loader/', B('the launcher', 'el lanzador'), 'blue']], at: 'slot-launcher' }),
        M('The plugin also writes the manifest, the sheet of the jar that Java reads first. It says there to begin with the launcher. A jar like this one is an executable jar.', 'Y en el manifiesto, la hoja del jar que Java mira primero, escribe que se empieza por el lanzador. Un jar así es un jar ejecutable.', { go: ['Main-Class', 'pom:3', 'slot-manifest', 'blue'], add: [['card', 395, 120, 310, 52, 'MANIFEST.MF', B('begin with the launcher', 'empezá por el lanzador'), 'blue']], at: 'slot-manifest' }),
      ],
      B('It brings its libraries and its server, but it does not bring Java. The other machine needs one, and it cannot be older than the version that the project asks for: here, 17.', 'Trae sus bibliotecas y su servidor, pero no trae Java. La otra máquina necesita uno, y no más viejo que el que pide el proyecto: acá, 17.'),
    ),
    F(
      B('`java -jar`, step by step', '`java -jar`, paso a paso'),
      [
        M('On the other machine, somebody writes `java -jar`. Java opens the manifest and looks for `Main-Class`. It does not find your class there, but the launcher.', 'En la otra máquina, alguien escribe `java -jar`. Java abre el manifiesto y busca `Main-Class`. Ahí no encuentra tu clase, sino el lanzador.', { go: ['java -jar', 'who', 'manifest:2', 'purple'], mark: ['manifest:1', 'manifest:2'], at: 'manifest' }),
        M('The launcher starts first, and gets the libraries that are inside the jar ready. It does not unpack them into a folder: it reads them from there.', 'El lanzador arranca primero, y prepara las bibliotecas que están adentro del jar. No las descomprime en una carpeta: las lee desde ahí.', { go: [B('28 libraries', '28 bibliotecas'), 'lib', 'slot-launcher', 'blue'], add: [['card', 395, 122, 310, 54, 'JarLauncher', B('of Boot: it reads the jars inside', 'de Boot: lee los jars de adentro'), 'blue']], at: 'slot-launcher' }),
        M('Then it looks for `Start-Class`, which is your class, and calls its `main`. From here on, it is the startup that you already know.', 'Después busca `Start-Class`, que es tu clase, y llama a su `main`. De acá en adelante, es el arranque que ya conocés.', { go: ['main', 'manifest:4', 'slot-main', 'orange'], add: [['card', 395, 206, 310, 54, 'ClubApplication', B('its main starts the context', 'su main arranca el contexto'), 'orange'], ['arrow', 550, 178, 550, 203, 'blue']], mark: ['manifest:3', 'manifest:4'], at: 'slot-main' }),
        M('Among the libraries there is a Tomcat, so Boot starts it in this same process. On this machine nobody installed a server.', 'Entre las bibliotecas hay un Tomcat, así que Boot lo arranca en este mismo proceso. En esta máquina nadie instaló un servidor.', { go: ['Tomcat', 'lib', 'slot-server', 'blue'], add: [['card', 395, 290, 310, 54, 'Tomcat', B('the embedded server', 'el servidor embebido'), 'blue'], ['arrow', 550, 262, 550, 287, 'orange']], at: 'slot-server' }),
      ],
      B('The order is the whole trick: first the launcher, then your `main`. If the `Main-Class` of this jar were your class, Java would not even find it: it is in `BOOT-INF/classes/`, and only the launcher looks there.', 'El truco es el orden: primero el lanzador, después tu `main`. Si el `Main-Class` de este jar fuera tu clase, Java ni siquiera la encontraría: está en `BOOT-INF/classes/`, y ahí mira solo el lanzador.'),
    ),
    F(
      B('The same application, in a server that already exists', 'La misma aplicación, en un servidor que ya existe'),
      [
        M('Another machine of the club has a Tomcat of its own, already running with another application. What it receives is a war: a file like the jar, with the folders that a Java web server expects.', 'Otra máquina del club tiene un Tomcat propio, que ya está andando con otra aplicación. Lo que recibe es un war: un archivo como el jar, con las carpetas que espera un servidor web de Java.', { mark: ['server', 'other', 'wclasses', 'wlib'], at: 'server' }),
        M('In its `pom.xml` the club writes that it wants a war, and marks its Tomcat as `provided`: the other machine will provide the server. So its own Tomcat travels in a separate folder.', 'En su `pom.xml`, el club escribe que quiere un war, y marca su Tomcat como `provided`: el servidor lo va a poner la otra máquina. Entonces su Tomcat viaja aparte.', { go: ['Tomcat', 'wlib', 'slot-provided', 'orange'], add: [['card', 47, 222, 266, 46, 'WEB-INF/lib-provided/', B('its Tomcat', 'su Tomcat'), 'blue']], at: 'slot-provided' }),
        M('The installed server opens the war, and nobody calls `main`. Spring looks for the class that extends `SpringBootServletInitializer`, and Boot asks its `configure` what to start.', 'El servidor instalado abre el war, y a `main` no lo llama nadie. Spring busca la clase que extiende `SpringBootServletInitializer`, y Boot le pregunta a su `configure` qué hay que arrancar.', { go: [B('what to start?', '¿qué arranco?'), 'server', 'app:4', 'blue'], mark: ['app:2', 'app:4'], at: 'app' }),
        M('The same context comes out, with the same beans. What Boot does not create now is a server: the requests come in through the one that was already there, and go to the `DispatcherServlet` as always.', 'Sale el mismo contexto, con los mismos beans. Lo que Boot no crea ahora es un servidor: los requests entran por el que ya estaba, y van al `DispatcherServlet` como siempre.', { go: ['ClubApplication', 'app:4', 'slot-controller', 'green'], add: [['bean', 'servlet', 560, 274, 148, 'DispatcherServlet', ''], ['bean', 'controller', 392, 274, 148, 'memberController', ''], ['call', 634, 172, 634, 271], ['call', 558, 302, 543, 302]], at: 'controller' }),
      ],
      B('This war does not depend on that server. With `java -jar` it also starts alone: its launcher reads the two folders, and `main` runs again.', 'Este war no depende de ese servidor. Con `java -jar` también arranca solo: su lanzador lee las dos carpetas, y vuelve a correr `main`.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('Two things go in, and one file comes out.', 'Entran dos cosas, y sale un solo archivo.'),
      t('First the launcher; then, your main.', 'Primero el lanzador; después, tu main.'),
      t('Here, the server was there first.', 'Acá, el servidor estaba primero.'),
    ];
    let s = k.heading(t('PACKAGING AND DEPLOYING', 'EMPAQUETAR Y DESPLEGAR'), claims[step]);
    s += step === 0
      ? k.moment(t('at build time', 'al construir'), t('Before any startup: Maven packages the project. What starts later is this file.', 'Antes de cualquier arranque: Maven empaqueta el proyecto. Lo que arranca después es este archivo.'))
      : k.moment('start');
    const slot = (id, x, y, w, h, name, info) => k.bean(id, x, y, w, name, '', { state: 'ghost', h, info });

    if (step === 0) {
      const plugin = k.value('plugin', 'yes'), yes = plugin === 'yes', touched = k.state.plugin !== undefined;
      s += k.code('pom', 35, 96, 290, 'pom.xml', ['<plugin>', '  <artifactId>', '    spring-boot-maven-plugin', '  </artifactId>', '</plugin>'], {
        off: yes ? [] : [1, 2, 3, 4, 5],
        info: t('The plugin of Boot for Maven, shortened: it also has its groupId.', 'El plugin de Boot para Maven, abreviado: también lleva su groupId.'),
      });
      s += k.box(35, 248, 290, 52, t('3 classes', '3 clases'), t('what the club wrote', 'lo que escribió el club'), C.orange, 'classes', t('ClubApplication, Member and MemberController, compiled.', 'ClubApplication, Member y MemberController, compiladas.'));
      s += k.box(35, 312, 290, 52, t('the libraries', 'las bibliotecas'), t('what Maven downloaded', 'lo que bajó Maven'), C.ink, 'libs', t('Spring, Jackson, Tomcat... Each one is a jar.', 'Spring, Jackson, Tomcat... Cada una es un jar.'));
      s += k.zone(375, 92, 350, 290, 'LAB44.JAR');
      s += k.line(329, 274, 391, 274, C.orange);
      s += yes ? k.line(329, 338, 391, 338, C.blue) : k.line(329, 338, 368, 338, C.line, true);
      if (touched && yes) {
        s += k.box(395, 120, 310, 52, 'MANIFEST.MF', t('begin with the launcher', 'empezá por el lanzador'), C.blue, 'slot-manifest', t('Main-Class is the launcher, and Start-Class, your class.', 'Main-Class es el lanzador, y Start-Class, tu clase.'));
        s += k.box(395, 184, 310, 52, 'org/springframework/boot/loader/', t('the launcher', 'el lanzador'), C.blue, 'slot-launcher', t('The classes of Boot that can read a jar inside another one.', 'Las clases de Boot que saben leer un jar adentro de otro.'));
        s += k.box(395, 248, 310, 52, 'BOOT-INF/classes/', t('your classes', 'tus clases'), C.orange, 'slot-classes', t('Your classes and your application.properties.', 'Tus clases y tu application.properties.'));
        s += k.box(395, 312, 310, 52, 'BOOT-INF/lib/', t('28 libraries, Tomcat too', '28 bibliotecas, también Tomcat'), C.blue, 'slot-lib', t('Each library, whole, as Maven downloaded it.', 'Cada biblioteca, entera, como la bajó Maven.'));
      } else if (touched) {
        s += k.box(395, 120, 310, 52, 'MANIFEST.MF', t('it does not say where to begin', 'no dice por dónde empezar'), C.red, 'slot-manifest', t('Without Main-Class, java -jar does not know what to run.', 'Sin Main-Class, java -jar no sabe qué correr.'));
        s += k.bean('slot-launcher', 395, 184, 310, t('no launcher', 'sin lanzador'), '', { state: 'gone', h: 52, info: t('The one who put it was the plugin.', 'El que lo ponía era el plugin.') });
        s += k.box(395, 248, 310, 52, 'club/', t('your classes', 'tus clases'), C.orange, 'slot-classes', t('What Maven packages alone: what the project compiled.', 'Lo que Maven empaqueta solo: lo que compiló el proyecto.'));
        s += k.bean('slot-lib', 395, 312, 310, t('no libraries', 'sin bibliotecas'), '', { state: 'gone', h: 52, info: t('They stay on the machine of the club.', 'Se quedan en la máquina del club.') });
      } else {
        s += slot('slot-manifest', 395, 120, 310, 52, '?', t('The place of the manifest.', 'El lugar del manifiesto.'));
        s += slot('slot-launcher', 395, 184, 310, 52, '?', t('Something that the club did not write.', 'Algo que el club no escribió.'));
        s += slot('slot-classes', 395, 248, 310, 52, '?', t('The place of your classes.', 'El lugar de tus clases.'));
        s += slot('slot-lib', 395, 312, 310, 52, '?', t('The place of the libraries.', 'El lugar de las bibliotecas.'));
      }
      k.toggle('plugin', 'The plugin of Boot', 'El plugin de Boot', [['yes', 'in the pom.xml', 'en el pom.xml'], ['no', 'without it', 'sin él']], plugin);
      return s;
    }

    if (step === 1) {
      s += k.caller('who', 35, 96, 290, t('a terminal', 'una terminal'), 'java -jar lab44.jar', { info: t('A machine with Java and this file. Nothing else.', 'Una máquina con Java y este archivo. Nada más.') });
      s += k.code('manifest', 35, 172, 290, 'MANIFEST.MF', ['Main-Class:', '  JarLauncher', 'Start-Class:', '  ClubApplication'], {
        color: C.blue,
        info: t('Two lines of the manifest, with the names shortened: in the file, each class goes with its package.', 'Dos líneas del manifiesto, con los nombres abreviados: en el archivo, cada clase va con su paquete.'),
      });
      s += k.box(35, 300, 290, 54, 'BOOT-INF/lib/', t('28 libraries', '28 bibliotecas'), C.blue, 'lib', t('The jars that travel inside the jar.', 'Los jars que viajan adentro del jar.'));
      s += k.line(180, 148, 180, 169, C.purple);
      s += k.zone(375, 92, 350, 270, t('ONE PROCESS: YOUR APPLICATION', 'UN PROCESO: TU APLICACIÓN'));
      s += slot('slot-launcher', 395, 122, 310, 54, t('first', 'primero'), t('What Java starts.', 'Lo que arranca Java.'));
      s += slot('slot-main', 395, 206, 310, 54, t('then', 'después'), t('What the first one calls.', 'Lo que llama el primero.'));
      s += slot('slot-server', 395, 290, 310, 54, t('a server?', '¿un servidor?'), t('The place of the server.', 'El lugar del servidor.'));
      return s;
    }

    const who = k.value('who', 'installed'), touched = k.state.who !== undefined, alone = who === 'alone';
    s += k.zone(35, 92, 290, 188, 'LAB44.WAR');
    s += k.box(47, 118, 266, 46, 'WEB-INF/classes/', t('your classes', 'tus clases'), C.orange, 'wclasses', t('The same classes as in the jar, in another folder.', 'Las mismas clases que en el jar, en otra carpeta.'));
    s += k.box(47, 170, 266, 46, 'WEB-INF/lib/', t('the libraries', 'las bibliotecas'), C.blue, 'wlib', t('The libraries that the application needs in both cases.', 'Las bibliotecas que la aplicación necesita en los dos casos.'));
    s += touched
      ? k.box(47, 222, 266, 46, 'WEB-INF/lib-provided/', t('its Tomcat', 'su Tomcat'), C.blue, 'slot-provided', t('Only java -jar uses it.', 'Lo usa solo java -jar.'))
      : slot('slot-provided', 47, 222, 266, 46, '?', t('The place of what the other machine already has.', 'El lugar de lo que la otra máquina ya tiene.'));
    s += k.code('app', 35, 296, 290, 'ClubApplication.java', ['class ClubApplication extends', '    SpringBootServletInitializer {', '  static void main(args)', '  configure(application)', '}'], {
      mark: touched ? [alone ? 3 : 4] : [],
      info: t('The class of the application, shortened. It has two ways in, and only one is used each time.', 'La clase de la aplicación, abreviada. Tiene dos entradas, y cada vez se usa una sola.'),
      lines: { 3: t('The way in of java -jar.', 'La entrada de java -jar.'), 4: t('The way in of an installed server.', 'La entrada de un servidor instalado.') },
    });
    s += k.zone(375, 92, 350, 272, alone ? t('ONE PROCESS: YOUR APPLICATION', 'UN PROCESO: TU APLICACIÓN') : t('THE OTHER MACHINE', 'LA OTRA MÁQUINA'));
    s += alone
      ? k.box(385, 118, 330, 52, 'Tomcat', t('from the war, embedded', 'el del war, embebido'), C.blue, 'server', t('Boot creates it, from WEB-INF/lib-provided.', 'Lo crea Boot, desde WEB-INF/lib-provided.'))
      : k.box(385, 118, 330, 52, 'Tomcat', t('installed, already running', 'instalado, ya andando'), C.purple, 'server', t('Somebody installed it, and it runs several applications.', 'Lo instaló alguien, y lleva varias aplicaciones.'));
    if (!alone) s += k.box(385, 186, 130, 40, t('another app', 'otra app'), '', C.ink, 'other', t('Another application, in the same server.', 'Otra aplicación, en el mismo servidor.'));
    s += k.container('container', 385, 254, 330, 94);
    const front = t('The servlet of Spring: every request goes through it, whoever starts the application.', 'El servlet de Spring: todo request pasa por él, arranque quien arranque la aplicación.');
    s += touched
      ? k.bean('slot-servlet', 560, 274, 148, 'DispatcherServlet', '', { info: front })
        + k.bean('slot-controller', 392, 274, 148, 'memberController', '', { info: t('The same bean in the two cases.', 'El mismo bean en los dos casos.') })
        + k.call(634, 172, 634, 271) + k.call(558, 302, 543, 302)
      : slot('slot-servlet', 560, 274, 148, 56, 'DispatcherServlet', front)
        + slot('slot-controller', 392, 274, 148, 56, 'memberController', t('The place of the bean of the club.', 'El lugar del bean del club.'));
    k.toggle('who', 'Who starts it', 'Quién la arranca', [['installed', 'an installed server', 'un servidor instalado'], ['alone', 'java -jar', 'java -jar']], who);
    return s;
  },

  experiment: B('In the third scene, start the war with `java -jar`. Which way in does it use now, and where does its Tomcat come from?', 'En la tercera escena, arrancá el war con `java -jar`. ¿Qué entrada usa ahora, y de dónde sale su Tomcat?'),

  lab: [
    {
      title: B('Open the jar', 'Abrí el jar'),
      text: B('In `pom.xml`, look for `spring-boot-maven-plugin`. This line runs no experiment: it packages the project, as `mvn package` does, and counts what is inside the file.', 'En `pom.xml`, buscá `spring-boot-maven-plugin`. Esta línea no corre un experimento: empaqueta el proyecto, como hace `mvn package`, y cuenta qué hay adentro del archivo.'),
      open: ['pom.xml', 'ClubApplication.java'],
      predict: B('Maven downloaded each library as a jar. Will they go into the jar of the club like that, whole, or unpacked and mixed with its classes?', 'Maven bajó cada biblioteca como un jar. ¿Van a ir así, enteras, adentro del jar del club, o desarmadas y mezcladas con sus clases?'),
      scene: 0,
      tool: 'package',
      see: [
        T('Whole, and in a folder of their own. The 4 files of `classes` belong to the club: three classes and `application.properties`. The plugin added the 28 libraries and the loader.', 'Enteras, y en una carpeta aparte. Los 4 archivos de `classes` son del club: tres clases y `application.properties`. Las 28 bibliotecas y el loader los puso el plugin.', 'lab44.jar', '  BOOT-INF/classes/  4 files', '  BOOT-INF/lib/  28 libraries', '  org/springframework/boot/loader/  68 files'),
        T('And the two classes of the manifest: where Java begins, and where your application begins.', 'Y las dos clases del manifiesto: por dónde empieza Java, y por dónde empieza tu aplicación.', 'Main-Class: org.springframework.boot.loader.JarLauncher', 'Start-Class: club.lab44.ClubApplication'),
      ],
      why: B('Maven makes a jar with what the project compiled, and then the task `repackage` of the plugin makes it again, with the libraries and the launcher. Among those 28 there are three of Tomcat.', 'Maven arma un jar con lo que compiló el proyecto, y después la tarea `repackage` del plugin lo vuelve a armar, con las bibliotecas y el lanzador. Entre esas 28 hay tres de Tomcat.'),
      limit: B('They are not all the lines of the dependency tree. The libraries of the tests stay out, and so do the starters, which have no code; and the plugin adds a small one of its own.', 'No son todas las líneas del árbol de dependencias. Quedan afuera las bibliotecas de los tests, y también los starters, que no tienen código; y el plugin suma una chica, suya.'),
    },
    {
      title: B('The same jar, without the plugin', 'El mismo jar, sin el plugin'),
      text: B('The experiment makes a jar with the classes of the club and nothing else, as Maven does alone, and runs it with `java -jar`. Then it writes your class in `Main-Class` by hand, and tries again.', 'El experimento arma un jar con las clases del club y nada más, como hace Maven solo, y lo corre con `java -jar`. Después escribe a mano tu clase en `Main-Class`, y prueba otra vez.'),
      open: ['PackageAndDeployTest.java', 'Archives.java'],
      predict: B('Will it be enough to say which class to begin with?', '¿Va a alcanzar con decir por qué clase se empieza?'),
      scene: 0,
      run: 'plainJar',
      see: [T('No. First Java does not know where to begin; then it knows, and a class of Boot is missing.', 'No. Primero Java no sabe por dónde empezar; después sabe, y le falta una clase de Boot.', 'As Maven makes it: no main manifest attribute, in club.jar', 'With a Main-Class: Caused by: java.lang.NoClassDefFoundError: org/springframework/boot/web/servlet/support/SpringBootServletInitializer')],
      why: B('`java -jar` looks for the classes in that jar, and the libraries did not travel. The first one that your class needs is the one that is missing.', '`java -jar` busca las clases en ese jar, y las bibliotecas no viajaron. La primera que necesita tu clase es la que falta.'),
      limit: B('A jar without a launcher is not a broken jar. It is the normal one for a library, which another project uses and nobody starts.', 'Un jar sin lanzador no es un jar roto. Es el normal para una biblioteca, que la usa otro proyecto y no la arranca nadie.'),
      change: {
        text: B('In `pom.xml`, delete the block of the plugin, from `<plugin>` to `</plugin>`, and run the line of the previous step, the one with `package`.', 'En `pom.xml`, borrá el bloque del plugin, de `<plugin>` a `</plugin>`, y corré la línea del paso anterior, la de `package`.'),
        result: B('There is still a `lab44.jar`, but inside it there is only `META-INF/`, `application.properties` and `club/`, and it says `Main-Class: (none)`. Put the plugin back before you go on.', 'Sigue habiendo un `lab44.jar`, pero adentro tiene solo `META-INF/`, `application.properties` y `club/`, y dice `Main-Class: (none)`. Volvé a poner el plugin antes de seguir.'),
        covered: 'plainJar',
      },
    },
    {
      title: B('Run it as on another machine', 'Correlo como en otra máquina'),
      text: B('This line packages the project and runs the file with `java -jar`: Maven takes no part in the startup. Wait for the line that says `Tomcat started` and open `http://127.0.0.1:18100/members/1` in your browser. Stop it with Ctrl+C when you finish.', 'Esta línea empaqueta el proyecto y corre el archivo con `java -jar`: en el arranque Maven no participa. Esperá la línea que dice `Tomcat started` y abrí `http://127.0.0.1:18100/members/1` en tu navegador. Cuando termines, frenalo con Ctrl+C.'),
      open: ['MemberController.java'],
      predict: B('What does a machine need to have installed for this to work?', '¿Qué tiene que tener instalado una máquina para que esto funcione?'),
      scene: 1,
      beside: { scene: 1 },
      tool: 'runjar',
      see: [
        T('The file that is running, and its server, which opens the port.', 'El archivo que corre, y su servidor, que abre el puerto.', 'java -jar lab44.jar on http://127.0.0.1:18100 (stop it with Ctrl+C)', "INFO  TomcatWebServer: Tomcat started on port(s): 18100 (http) with context path ''"),
        W('Ana, written as JSON.', 'Ana, escrita como JSON.', '/members/1', { text: '{"id":1,"name":"Ana"}' }),
      ],
      why: B('Only Java. The launcher read the libraries from inside the jar and called your `main`; Boot found Tomcat among them and started it.', 'Solo Java. El lanzador leyó las bibliotecas desde adentro del jar y llamó a tu `main`; Boot encontró a Tomcat entre ellas y lo arrancó.'),
      limit: B('The port is not in the jar: the kit gives it from outside, with an environment variable. The same file can start on each machine with other values.', 'El puerto no está en el jar: lo pone el kit desde afuera, con una variable de entorno. El mismo archivo puede arrancar en cada máquina con otros valores.'),
    },
    {
      title: B('Now, a war', 'Ahora, un war'),
      text: B('The experiment packages the club as a war, with the same library that the plugin uses, and marks Tomcat as `provided`. It looks for where two libraries ended up, and then runs the war with `java -jar`.', 'El experimento empaqueta el club como un war, con la misma biblioteca que usa el plugin, y marca a Tomcat como `provided`. Busca dónde quedaron dos bibliotecas, y después corre el war con `java -jar`.'),
      open: ['Archives.java', 'pom.xml'],
      predict: B('Its Tomcat is marked as “the other machine provides it”. Will it start alone?', 'Su Tomcat está marcado como «lo pone la otra máquina». ¿Va a arrancar solo?'),
      scene: 2,
      beside: { scene: 2 },
      run: 'warRunsAlone',
      see: [T('Tomcat is in a separate folder, and the war still starts alone.', 'Tomcat está en una carpeta aparte, y el war igual arranca solo.', 'spring-webmvc: WEB-INF/lib/', 'tomcat-embed-core: WEB-INF/lib-provided/', 'Main-Class: org.springframework.boot.loader.WarLauncher', 'java -jar club.war answers {"id":1,"name":"Ana"}')],
      why: B('An installed server reads `WEB-INF/lib`, and does not look at `lib-provided`: that way it does not run into a second Tomcat. The launcher of the war reads both.', 'Un servidor instalado lee `WEB-INF/lib`, y no mira `lib-provided`: así no se cruza con un segundo Tomcat. El lanzador del war lee las dos.'),
      limit: B('The second folder comes from the plugin of Boot. In a war made without it, what is `provided` is left out of the file.', 'La segunda carpeta es una idea del plugin de Boot. En un war armado sin él, lo que es `provided` queda afuera del archivo.'),
      change: {
        text: B('Do it in the project: in `pom.xml`, change `<packaging>jar</packaging>` to `<packaging>war</packaging>` and, in `spring-boot-starter-tomcat`, `compile` to `provided`. Run the line of the first step, the one with `package`.', 'Hacelo en el proyecto: en `pom.xml`, cambiá `<packaging>jar</packaging>` por `<packaging>war</packaging>` y, en `spring-boot-starter-tomcat`, `compile` por `provided`. Corré la línea del primer paso, la de `package`.'),
        result: B('Now it is `lab44.war`, with 25 libraries in `WEB-INF/lib/` and 3 in `WEB-INF/lib-provided/`: the same 28. The `Main-Class` is `WarLauncher`. Leave the `pom.xml` as it was before you go on.', 'Ahora es `lab44.war`, con 25 bibliotecas en `WEB-INF/lib/` y 3 en `WEB-INF/lib-provided/`: las mismas 28. El `Main-Class` es `WarLauncher`. Dejá el `pom.xml` como estaba antes de seguir.'),
        covered: 'warRunsAlone',
      },
    },
    {
      title: B('A server that was already there', 'Un servidor que ya estaba'),
      text: B('In `ClubApplication`, look for `configure`. The experiment starts a Tomcat by hand, without Boot, in the role of the installed one, and gives it the application under the path `/club`.', 'En `ClubApplication`, buscá `configure`. El experimento arranca un Tomcat a mano, sin Boot, que hace de servidor instalado, y le da la aplicación en el camino `/club`.'),
      open: ['ClubApplication.java', 'PackageAndDeployTest.java'],
      predict: B('Nobody calls `main` here. Will the context start?', 'Acá nadie llama a `main`. ¿Va a arrancar el contexto?'),
      scene: 2,
      beside: { scene: 2, beat: 1 },
      run: 'installedServer',
      see: [T('It starts, and answers through the server that was there.', 'Arranca, y contesta por el servidor que ya estaba.', 'Did Boot create a server? false', '/club/members/1 answers {"id":1,"name":"Ana"}')],
      why: B('A Java web server lets a library take part when it opens an application. Spring uses that to find your `SpringBootServletInitializer`, which starts the context with what `configure` says.', 'Un servidor web de Java deja participar a una biblioteca cuando abre una aplicación. Spring aprovecha eso para encontrar tu `SpringBootServletInitializer`, que arranca el contexto con lo que dice `configure`.'),
      limit: B('This server receives the class directly, and does not open a war file. And that class is only needed for this: in a jar that starts alone, `main` is enough.', 'Este servidor recibe la clase directamente, no abre un archivo war. Y esa clase hace falta solo para esto: en un jar que arranca solo, alcanza con `main`.'),
    },
    {
      title: B('Another server inside', 'Otro servidor adentro'),
      text: B('When the server travels with the application, you choose it. The experiment starts the club three times: with Tomcat; without it, so Jetty is left; and without either of them, so Undertow is left.', 'Cuando el servidor viaja con la aplicación, lo elegís vos. El experimento arranca el club tres veces: con Tomcat; sin él, así queda Jetty; y sin ninguno de los dos, así queda Undertow.'),
      open: ['PackageAndDeployTest.java', 'pom.xml'],
      predict: B('What will you have to change in `MemberController` for each server?', '¿Qué va a haber que cambiar en `MemberController` para cada servidor?'),
      scene: 1,
      beside: { scene: 1, beat: 3 },
      run: 'threeServers',
      see: [T('Nothing: three servers, and the same response.', 'Nada: tres servidores, y la misma response.', 'TomcatWebServer answers {"id":1,"name":"Ana"}', 'JettyWebServer answers {"id":1,"name":"Ana"}', 'UndertowServletWebServer answers {"id":1,"name":"Ana"}')],
      why: B('Your controller talks to Spring, not to the server. The three know how to call a servlet, and the `DispatcherServlet` is one.', 'Tu controller habla con Spring, no con el servidor. Los tres saben llamar a un servlet, y el `DispatcherServlet` es uno.'),
      limit: B('Here the experiment hides the libraries of a server. In a project, you exclude `spring-boot-starter-tomcat` and add `spring-boot-starter-jetty` or `spring-boot-starter-undertow`. With an installed server, whoever installed it already chose.', 'Acá el experimento esconde las bibliotecas de un servidor. En un proyecto, excluís `spring-boot-starter-tomcat` y agregás `spring-boot-starter-jetty` o `spring-boot-starter-undertow`. En un servidor instalado, eligió quien lo instaló.'),
    },
  ],

  takeaway: B(
    'An executable jar has your classes, the libraries, with the server, and a launcher: `java -jar` is enough. A war is for a server that already exists, which comes in through `SpringBootServletInitializer` and not through `main`. If the plugin of Boot made it, it also starts alone.',
    'Un jar ejecutable tiene tus clases, las bibliotecas, con el servidor, y un lanzador: alcanza con `java -jar`. Un war es para un servidor que ya existe, que entra por `SpringBootServletInitializer` y no por `main`. Si lo armó el plugin de Boot, también arranca solo.',
  ),

  source: ['Spring Boot 2.5 · The Executable Jar Format', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/executable-jar.html#appendix.executable-jar'],

  changed: {
    since: '3.2',
    text: B('Since Spring Boot 3.2 the two launchers are in another package, `org.springframework.boot.loader.launch`, and that is the name in the manifest. In 4.0, a war for an installed Tomcat uses `spring-boot-starter-tomcat-runtime` instead of `spring-boot-starter-tomcat`, and Undertow is no longer supported.', 'Desde Spring Boot 3.2 los dos lanzadores están en otro paquete, `org.springframework.boot.loader.launch`, y ese es el nombre que va en el manifiesto. En la 4.0, un war para un Tomcat instalado usa `spring-boot-starter-tomcat-runtime` en lugar de `spring-boot-starter-tomcat`, y ya no hay soporte para Undertow.'),
    source: ['Spring Boot 3.2 Release Notes', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.2-Release-Notes'],
  },

  terms: [
    {
      id: 'executable-jar',
      short: B('A jar that starts with `java -jar`: it has your classes, the libraries that they need and a launcher that can read them.', 'Un jar que arranca con `java -jar`: tiene tus clases, las bibliotecas que necesitan y un lanzador que las sabe leer.'),
      more: B('`spring-boot-maven-plugin` makes it. In a web application one of those libraries is the server, so the machine only needs Java.', 'Lo arma `spring-boot-maven-plugin`. En una aplicación web, una de esas bibliotecas es el servidor, así que la máquina solo necesita Java.'),
      match: { en: ['executable jar', 'executable jars'], es: ['jar ejecutable', 'jars ejecutables'] },
      see: ['war', 'embedded-server'],
      scene: 0,
    },
    {
      id: 'war',
      term: B('War', 'War'),
      short: B('The file in which a web application is given to a Java server that already exists, such as an installed Tomcat.', 'El archivo en el que se le da una aplicación web a un servidor Java que ya existe, como un Tomcat instalado.'),
      more: B('It has its classes in `WEB-INF/classes` and its libraries in `WEB-INF/lib`. The one that the plugin of Boot makes also starts with `java -jar`.', 'Tiene sus clases en `WEB-INF/classes` y sus bibliotecas en `WEB-INF/lib`. El que arma el plugin de Boot arranca también con `java -jar`.'),
      match: { en: ['war', 'wars'], es: ['war', 'wars'] },
      see: ['executable-jar', 'servlet-initializer'],
      scene: 2,
    },
    {
      id: 'servlet-initializer',
      term: B('SpringBootServletInitializer', 'SpringBootServletInitializer'),
      short: B('The class of Boot that yours extends so that an installed server can start the application from a war.', 'La clase de Boot que extiende la tuya para que un servidor instalado pueda arrancar la aplicación desde un war.'),
      more: B('Its method `configure` says with which configuration to start. In an application that starts with its `main`, it is not needed.', 'Su método `configure` dice con qué configuración arrancar. En una aplicación que arranca con su `main`, no hace falta.'),
      match: { en: ['SpringBootServletInitializer'], es: ['SpringBootServletInitializer'] },
      see: ['war', 'servlet'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('What does the jar made by the plugin of Boot have that the one made by Maven alone does not?', '¿Qué tiene el jar que arma el plugin de Boot que no tiene el que arma Maven solo?'),
      [
        B('Your classes joined with those of the libraries, all of them unpacked in one folder', 'Tus clases mezcladas con las de las bibliotecas, todas sueltas en una misma carpeta'),
        B('A copy of Java, so that it can start on a machine where nobody installed one', 'Una copia de Java, para que arranque en una máquina donde nadie instaló uno'),
        B('The libraries, each one in its jar, and a launcher that can read them', 'Las bibliotecas, cada una en su jar, y un lanzador que las sabe leer'),
      ],
      2,
      B('Java alone does not load a jar that is inside another one. The plugin leaves the libraries whole, in `BOOT-INF/lib`, and adds the launcher that reads them before calling your `main`.', 'Java solo no carga un jar que está adentro de otro. El plugin deja las bibliotecas enteras, en `BOOT-INF/lib`, y agrega el lanzador que las lee antes de llamar a tu `main`.'),
      [
        B('Other tools do that. In the output of `package`, your 4 files were in one folder and the 28 libraries were counted in another one.', 'Eso lo hacen otras herramientas. En la salida de `package`, tus 4 archivos estaban en una carpeta y las 28 bibliotecas se contaban en otra.'),
        B('In the count of `package` there is no Java. The line that you run already begins with the Java of the machine: `java -jar`.', 'En la cuenta de `package` no hay ningún Java. La línea que corrés ya empieza con el de la máquina: `java -jar`.'),
        null,
      ],
      tip(
        2,
        at('Two people send you a table to put together. In one box there are only the boards.', 'Dos personas te mandan una mesa para armar. En una caja vienen solo las tablas.', { a: P.L(40, 50, 240, 100), an: P.X(160, 40, ['one box', 'una caja'], 'dim'), a1: P.R(60, 87, ['boards', 'tablas'], 'gold', 90) }),
        at('In the other one there are the boards, a bag with the screws, and the key that turns those screws.', 'En la otra vienen las tablas, una bolsa con los tornillos, y la llave para esos tornillos.', { b: P.L(350, 50, 250, 100), bn: P.X(475, 40, ['the other box', 'la otra caja'], 'dim'), b1: P.R(365, 87, ['boards', 'tablas'], 'gold', 70), b2: P.R(443, 87, ['screws', 'tornillos'], 'bad', 74), b3: P.R(525, 87, ['key', 'llave'], 'bad', 60), ...P.Q(['Which one can you put together at home?', '¿Cuál podés armar en tu casa?'], 'hot', 195) }),
        at('The second one: it brings what it needs, and with what to use it. The boards are your classes, the screws are the libraries, and the key is the launcher.', 'La segunda: trae lo que hace falta, y con qué usarlo. Las tablas son tus clases, los tornillos son las bibliotecas, y la llave es el lanzador.', { bn: P.X(475, 40, ['the jar of Boot', 'el jar de Boot'], 'ok'), an: P.X(160, 40, ['the jar of Maven', 'el jar de Maven'], 'dim'), b1: P.R(365, 87, ['classes', 'clases'], 'gold', 70), b2: P.R(443, 87, 'lib', 'ok', 74), b3: P.R(525, 87, 'loader', 'ok', 60), a1: P.R(60, 87, ['classes', 'clases'], 'gold', 90), ...P.Q(['what it needs, and how to use it', 'lo que hace falta, y con qué usarlo'], 'ok', 195) }),
      ),
    ),
    Q(
      B('You give the war of the club to a Tomcat that is already installed. How does the application start?', 'Le das el war del club a un Tomcat que ya está instalado. ¿Cómo arranca la aplicación?'),
      [
        B('The server calls the `main` of `ClubApplication`, as `java -jar` does', 'El servidor llama al `main` de `ClubApplication`, como hace `java -jar`'),
        B('Through `SpringBootServletInitializer`, and without calling `main`', 'Por `SpringBootServletInitializer`, y sin llamar a `main`'),
        B('The Tomcat of the war starts it, inside the one that is installed', 'La arranca el Tomcat del war, adentro del que está instalado'),
      ],
      1,
      B('The server that opens the war is already running, so nobody has to start another one. Spring finds the class that extends `SpringBootServletInitializer`, and its `configure` says what to start.', 'El servidor que abre el war ya está andando, así que nadie tiene que arrancar otro. Spring encuentra la clase que extiende `SpringBootServletInitializer`, y su `configure` dice qué arrancar.'),
      [
        B('In `installedServer` nobody called that method and the club answered. It is the way in when the application has the process for itself.', 'En `installedServer` nadie llamó a ese método y el club contestó. Es la entrada cuando el proceso es solo de la aplicación.'),
        null,
        B('It travels in `lib-provided` so that the installed one does not see it. And the experiment showed that Boot did not create a server.', 'Viaja en `lib-provided` para que el instalado no lo vea. Y el experimento mostró que Boot no creó ningún servidor.'),
      ],
      tip(
        2,
        at('A band of the club plays in the square. It arrives, turns on its own lights and begins when it wants.', 'Una banda del club toca en la plaza. Llega, prende sus propias luces y empieza cuando quiere.', { sq: P.B(40, 60, 230, 80, ['the square', 'la plaza'], 'hot', ['the band turns on the lights', 'las luces las prende la banda']) }),
        at('On Friday it plays in a theatre. The lights are already on, and there is a person in charge, who has the programme in hand.', 'El viernes toca en un teatro. Las luces ya están prendidas, y hay una persona encargada, con el programa en la mano.', { th: P.B(370, 60, 230, 80, ['the theatre', 'el teatro'], 'gold', ['the lights are on', 'las luces están prendidas']), ...P.Q(['What does the person in charge need from the band?', '¿Qué necesita de la banda la persona encargada?'], 'hot', 190) }),
        at('Only to know what to announce. The square is java -jar, the theatre is the installed server, and that answer is what configure gives.', 'Solo saber qué anunciar. La plaza es java -jar, el teatro es el servidor instalado, y esa respuesta es la que da configure.', { sq: P.B(40, 60, 230, 80, 'java -jar', 'dim', 'main'), th: P.B(370, 60, 230, 80, ['installed server', 'servidor instalado'], 'ok', 'configure'), ...P.Q(['who was there asks, and starts', 'el que ya estaba pregunta, y arranca'], 'ok', 190) }),
      ),
    ),
    Q(
      B('The plugin of Boot made a war with Tomcat as `provided`. On a machine that only has Java, you run it with `java -jar`. What happens?', 'El plugin de Boot armó un war con Tomcat como `provided`. En una máquina que solo tiene Java, lo corrés con `java -jar`. ¿Qué pasa?'),
      [
        B('It does not start: a war can only be opened by an installed server', 'No arranca: un war solo lo puede abrir un servidor instalado'),
        B('It starts, with the Tomcat that travels in `WEB-INF/lib-provided`', 'Arranca, con el Tomcat que viaja en `WEB-INF/lib-provided`'),
        B('It starts without a server: `provided` left Tomcat out of the file', 'Arranca sin servidor: `provided` dejó a Tomcat afuera del archivo'),
      ],
      1,
      B('With the plugin of Boot, what is `provided` does travel, in a folder that installed servers do not look at. `WarLauncher` reads that folder and `WEB-INF/lib`.', 'Con el plugin de Boot, lo que es `provided` sí viaja, en una carpeta que los servidores instalados no miran. `WarLauncher` lee esa carpeta y `WEB-INF/lib`.'),
      [
        B('This one also has a launcher and its `Main-Class`. In `warRunsAlone` it answered with no server installed.', 'Este tiene además un lanzador y su `Main-Class`. En `warRunsAlone` contestó sin ningún servidor instalado.'),
        null,
        B('In the lab, 3 libraries were counted in a folder of their own: they changed place, they did not disappear.', 'En el laboratorio se contaron 3 bibliotecas en una carpeta aparte: cambiaron de lugar, no desaparecieron.'),
      ],
      tip(
        2,
        at('The band travels with its loudspeaker in the back of the van, with a label: only if the place has none.', 'La banda viaja con su parlante en el baúl de la camioneta, con una etiqueta: solo si el lugar no tiene.', { van: P.L(40, 55, 250, 90), vn: P.X(165, 45, ['the van', 'la camioneta'], 'dim'), sp: P.R(60, 87, ['loudspeaker: only if needed', 'parlante: solo si falta'], 'gold', 210) }),
        at('In the theatre there was one, and nobody opened the van. Today it plays in a square where there is nothing.', 'En el teatro había uno, y nadie abrió el baúl. Hoy toca en una plaza donde no hay nada.', { place: P.B(370, 60, 220, 80, ['the square', 'la plaza'], 'hot', ['without a loudspeaker', 'sin parlante']), ...P.Q(['Can it play?', '¿Puede tocar?'], 'hot', 195) }),
        at('Yes: it opens the van. The back of the van is lib-provided, the loudspeaker is Tomcat, and the one who knows where to look is the launcher.', 'Sí: abre el baúl. El baúl es lib-provided, el parlante es Tomcat, y el que sabe dónde buscar es el lanzador.', { vn: P.X(165, 45, 'lib-provided', 'ok'), sp: null, sp2: P.R(420, 150, 'Tomcat', 'ok', 120), place: P.B(370, 60, 220, 80, 'java -jar club.war', 'ok', ['only Java installed', 'solo Java instalado']), ...P.Q(['apart, but it travels', 'aparte, pero viaja'], 'ok', 200) }),
      ),
    ),
  ],
}));

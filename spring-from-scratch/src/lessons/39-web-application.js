/* 39 A web application with Boot: with the web starter, the server lives inside the application. Boot
   creates it, registers the DispatcherServlet and what turns objects into JSON, and opens the port. */
SPRING_LESSON('web-application', ({ B, M, F, Q, T, I, W, tip, at, P }) => ({
  intro: B('One more dependency, and your application has a server inside.', 'Una dependencia más, y tu aplicación tiene un servidor adentro.'),

  scenes: [
    F(
      B('The server goes inside', 'El servidor va adentro'),
      [
        M('The club wants to answer over HTTP. In its `pom.xml` it writes one dependency: the web starter. It brings Spring MVC, the part of Spring for the web, and Tomcat, a server.', 'El club quiere contestar por HTTP. En su `pom.xml` escribe una dependencia: el starter web. Trae Spring MVC, la parte de Spring para la web, y Tomcat, un servidor.', { mark: ['pom:3'], at: 'pom' }),
        M('The `main` is the usual one. It starts the context, which creates the beans of the club, as always.', 'El `main` es el de siempre. Arranca el contexto, que crea los beans del club, como siempre.', { go: ['run', 'app:4', 'slot-controller', 'green'], add: [['bean', 'controller', 430, 240, 240, 'memberController', 'MemberController']], at: 'controller' }),
        M('But this time there is a server among the libraries. Boot sees it, and the context also creates a Tomcat, in the same process: nobody installed it on the machine.', 'Pero esta vez hay un servidor entre las bibliotecas. Boot lo ve, y el contexto crea también un Tomcat, en el mismo proceso: nadie lo instaló en la máquina.', { go: ['Tomcat', 'pom:3', 'slot-server', 'blue'], add: [['card', 395, 120, 310, 54, 'Tomcat', B('the embedded server', 'el servidor embebido'), 'blue'], ['arrow', 580, 214, 580, 178, 'blue']], at: 'slot-server' }),
        M('When everything is ready, the server opens its port and stays there, waiting. That is why this program does not end when `main` ends.', 'Cuando está todo listo, el servidor abre su puerto y se queda ahí, esperando. Por eso este programa no termina cuando termina el `main`.', { add: [['pill', 598, 180, 107, B('port 18139', 'puerto 18139'), 'sky']], mark: ['slot-server'], at: 'slot-server' }),
      ],
      B('The server starts and stops with the application. The other way around, with a server that is already installed and receives applications, also exists: it is another way of deploying the same code.', 'El servidor arranca y se frena con la aplicación. Al revés, con un servidor ya instalado que recibe aplicaciones, también se puede: es otra manera de desplegar el mismo código.'),
    ),
    F(
      B('What Boot put in', 'Lo que puso Boot'),
      [
        M('Look inside the container. The club wrote one bean: `memberController`, the class that answers the requests. The other three places are not in its code.', 'Mirá adentro del contenedor. El club escribió un bean: `memberController`, la clase que contesta los requests. Los otros tres lugares no están en su código.', { mark: ['app:3', 'controller'], at: 'controller' }),
        M('The first one is the factory of the server: the context asks it for the Tomcat of the previous scene.', 'El primero es la fábrica del servidor: a ella le pide el contexto el Tomcat de la escena anterior.', { go: [B('server', 'servidor'), 'auto:1', 'slot-factory', 'blue'], add: [['bean', 'factory', 403, 200, 310, 'tomcatServletWebServerFactory', B('creates the server', 'crea el servidor')]], at: 'factory' }),
        M('The second one is the `DispatcherServlet`. A servlet is an object that a Java server calls when a request arrives; this one receives all of them and looks for who answers.', 'El segundo es el `DispatcherServlet`. Un servlet es un objeto que un servidor Java llama cuando llega un request; este los recibe todos y busca quién contesta.', { go: ['servlet', 'auto:2', 'slot-servlet', 'blue'], add: [['bean', 'servlet', 403, 272, 310, 'dispatcherServlet', 'DispatcherServlet']], at: 'servlet' }),
        M('The third one turns objects into JSON, the text format in which the response travels, and JSON into objects.', 'El tercero convierte objetos en JSON, el formato de texto en el que viaja la response, y JSON en objetos.', { go: ['JSON', 'auto:3', 'slot-json', 'blue'], add: [['bean', 'json', 403, 344, 310, 'mappingJackson2HttpMessageConverter', B('object to JSON, and back', 'de objeto a JSON, y al revés')]], at: 'json' }),
      ],
      B('They are common beans, declared by an auto-configuration whose condition was met. They are not all that Boot put in: they are the three that a first request needs.', 'Son beans comunes, que declaró una auto-configuración porque se cumplió su condición. No son todo lo que puso Boot: son los tres que hacen falta para un primer request.'),
    ),
    F(
      B('A port, and a first request', 'Un puerto, y un primer request'),
      [
        M('Which port? The one that the property `server.port` says. Here only the file says it, so Tomcat listens on 18139.', '¿Qué puerto? El que diga la propiedad `server.port`. Acá solo la dice el archivo, así que Tomcat escucha en el 18139.', { go: ['18139', 'file:1', 'server', 'orange'], mark: ['file:1'], at: 'server' }),
        M('The browser asks for `/members/1` on that port. Tomcat receives it and hands it to the `DispatcherServlet`.', 'El navegador pide `/members/1` en ese puerto. Tomcat lo recibe y se lo pasa al `DispatcherServlet`.', { go: ['GET /members/1', 'browser', 'servlet', 'purple'], mark: ['server', 'servlet'], at: 'servlet' }),
        M('The `DispatcherServlet` finds that `memberController` handles that address, and calls it. It gets back an object of the club, a `Member`.', 'El `DispatcherServlet` encuentra que `memberController` atiende esa dirección, y lo llama. Recibe un objeto del club, un `Member`.', { go: ['Member(1, Ana)', 'controller', 'servlet', 'green'], mark: ['controller'], at: 'controller' }),
        M('The converter writes it as JSON, and that is what travels to the browser. The club said which address it answers, and returned an object; the rest was not its work.', 'El conversor lo escribe como JSON, y eso es lo que viaja al navegador. El club dijo qué dirección contesta, y devolvió un objeto; lo demás no fue trabajo suyo.', { go: ['{"id":1,"name":"Ana"}', 'json', 'browser', 'green'], add: [['text', 35, 306, '{"id":1,"name":"Ana"}', 12.5, 'green', 'start']], mark: ['json'], at: 'json' }),
      ],
      B('A port belongs to one program at a time. If another one already has it, the application does not start: Boot says so, with the number of the port.', 'Un puerto es de un programa a la vez. Si ya lo tiene otro, la aplicación no arranca: Boot lo dice, con el número del puerto.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('The server is inside the application.', 'El servidor está adentro de la aplicación.'),
      t('One bean is yours; Boot declared the other three.', 'Un bean es tuyo; los otros tres los declaró Boot.'),
      t('A property opens the port; a request comes in.', 'Una propiedad abre el puerto; entra un request.'),
    ];
    let s = k.heading(t('A WEB APPLICATION', 'UNA APLICACIÓN WEB'), claims[step]) + k.moment(step === 2 ? 'call' : 'start');
    const process = t('ONE PROCESS: YOUR APPLICATION', 'UN PROCESO: TU APLICACIÓN');

    if (step === 0) {
      s += k.code('pom', 35, 96, 300, 'pom.xml', ['<dependency>', '  <artifactId>', '    spring-boot-starter-web', '  </artifactId>', '</dependency>'], {
        info: t('The dependency, shortened: it also has its groupId. The version comes from the BOM of Boot.', 'La dependencia, abreviada: también lleva su groupId. La versión sale del BOM de Boot.'),
        lines: { 3: t('It brings Spring MVC, Jackson for the JSON, and an embedded Tomcat.', 'Trae Spring MVC, Jackson para el JSON y un Tomcat embebido.') },
      });
      s += k.code('app', 35, 232, 300, 'ClubApplication.java', ['@SpringBootApplication', 'class ClubApplication {', '  // main', '  SpringApplication.run(...)', '}'], {
        info: t('The class with the main, shortened. It does not mention a server.', 'La clase con el main, abreviada. No nombra ningún servidor.'),
      });
      s += k.zone(375, 92, 350, 226, process);
      s += k.bean('slot-server', 395, 120, 310, t('a server?', '¿un servidor?'), '', { state: 'ghost', h: 54, info: t('The place of the server. In an application without the web starter, it stays empty.', 'El lugar del servidor. En una aplicación sin el starter web, queda vacío.') });
      s += k.container('container', 395, 218, 310, 88);
      s += k.bean('slot-controller', 430, 240, 240, 'memberController', '', { state: 'ghost', info: t('The place of the bean of the club.', 'El lugar del bean del club.') });
      return s;
    }

    if (step === 1) {
      s += k.code('app', 35, 96, 300, t('what the club wrote', 'lo que escribió el club'), ['@SpringBootApplication', 'class ClubApplication { ... }', 'class MemberController { ... }'], {
        info: t('The two classes of the club that Spring uses. None of them names a server, a servlet or JSON.', 'Las dos clases del club que usa Spring. Ninguna nombra un servidor, un servlet ni JSON.'),
      });
      s += k.code('auto', 35, 204, 300, t('auto-configurations of Boot', 'auto-configuraciones de Boot'), ['ServletWebServerFactoryConfiguration', 'DispatcherServletAutoConfiguration', 'JacksonHttpMessageConvertersConfiguration'], {
        size: 11,
        color: C.blue,
        info: t('The classes of Boot that declare these three beans. The lab prints their names.', 'Las clases de Boot que declaran estos tres beans. El laboratorio imprime sus nombres.'),
      });
      s += k.container('container', 391, 108, 334, 312);
      s += k.bean('controller', 403, 128, 310, 'memberController', 'MemberController', { info: t('The bean of the club: it says what to answer.', 'El bean del club: dice qué contestar.') });
      s += k.bean('slot-factory', 403, 200, 310, '?', '', { state: 'ghost', info: t('A bean that the club did not write.', 'Un bean que el club no escribió.') });
      s += k.bean('slot-servlet', 403, 272, 310, '?', '', { state: 'ghost', info: t('A bean that the club did not write.', 'Un bean que el club no escribió.') });
      s += k.bean('slot-json', 403, 344, 310, '?', '', { state: 'ghost', info: t('A bean that the club did not write.', 'Un bean que el club no escribió.') });
      return s;
    }

    const from = k.value('port', 'file');
    const env = from === 'env', port = env ? '18100' : '18139';
    s += k.sources(35, 96, 180, [
      { id: 'env', name: t('environment variable', 'variable de entorno'), rows: [[env ? 'SERVER_PORT=18100' : 'SERVER_PORT']], off: !env, mark: env ? 1 : 0, info: t('SERVER_PORT is server.port, written as an environment variable. It is looked at before the file.', 'SERVER_PORT es server.port, escrita como variable de entorno. Se mira antes que el archivo.') },
      { id: 'file', name: 'application.properties', rows: [['server.port', '18139']], mark: env ? 0 : 1, info: t('The file of the application. Without this line the port would be 8080.', 'El archivo de la aplicación. Sin esta línea el puerto sería el 8080.') },
    ]);
    s += k.caller('browser', 35, 228, 180, t('the browser', 'el navegador'), 'GET /members/1', { info: t(`It asks for http://127.0.0.1:${port}/members/1`, `Pide http://127.0.0.1:${port}/members/1`) });
    s += k.zone(258, 92, 467, 264, process);
    s += k.box(272, 132, 82, 212, 'Tomcat', ':' + port, C.blue, 'server', t('The embedded server: it listens on the port and hands each request to the DispatcherServlet.', 'El servidor embebido: escucha en el puerto y le pasa cada request al DispatcherServlet.'));
    s += k.container('container', 392, 132, 320, 212);
    s += k.bean('controller', 400, 152, 304, 'memberController', 'MemberController', { h: 46, info: t('The code of the club: it returns a Member.', 'El código del club: devuelve un Member.') });
    s += k.bean('servlet', 400, 220, 304, 'dispatcherServlet', 'DispatcherServlet', { h: 46, info: t('It receives every request and looks for who answers it.', 'Recibe todos los requests y busca quién los contesta.') });
    s += k.bean('json', 400, 288, 304, 'mappingJackson2HttpMessageConverter', t('object to JSON', 'de objeto a JSON'), { h: 46, info: t('It turns the object that the controller returned into JSON.', 'Convierte en JSON el objeto que devolvió el controller.') });
    s += k.call(218, 243, 269, 243);
    s += k.call(269, 262, 218, 262, { back: true });
    s += k.call(357, 236, 397, 236);
    s += k.call(480, 220, 480, 201);
    s += k.call(620, 201, 620, 217, { back: true });
    s += k.call(552, 268, 552, 285);
    // The way back of the response: converter, servlet, Tomcat.
    s += k.call(620, 286, 620, 269, { back: true });
    s += k.call(398, 256, 357, 256, { back: true });
    k.toggle('port', 'Who says the port', 'Quién dice el puerto', [['file', 'only the file', 'solo el archivo'], ['env', 'also a variable', 'también una variable']], from);
    return s;
  },

  experiment: B('In the third scene, let an environment variable say the port too. Which of the two wins, and where does the browser have to ask now?', 'En la tercera escena, hacé que también una variable de entorno diga el puerto. ¿Cuál de las dos gana, y dónde tiene que pedir ahora el navegador?'),

  lab: [
    {
      title: B('A server that nobody installed', 'Un servidor que nadie instaló'),
      text: B('Look in `pom.xml` for the web starter, and check that `ClubApplication` names no server. The experiment starts the application, tries to connect to its port, closes the context and tries again. In your IDE, put a breakpoint on the first `println` of this method and run it with Debug.', 'Buscá en `pom.xml` el starter web, y fijate que `ClubApplication` no nombra ningún servidor. El experimento arranca la aplicación, prueba conectarse a su puerto, cierra el contexto y prueba otra vez. En tu IDE, poné un breakpoint en el primer `println` de este método y correlo con Debug.'),
      open: ['pom.xml', 'ClubApplication.java'],
      predict: B('When the context closes, does the server keep listening?', 'Cuando se cierra el contexto, ¿el servidor sigue escuchando?'),
      scene: 0,
      run: 'startsServer',
      see: [
        T('There is a Tomcat, it listens, and it goes away with the context.', 'Hay un Tomcat, escucha, y se va con el contexto.', 'Server: TomcatWebServer', 'Is it listening? true', 'And with the context closed? false'),
        I('In the variable `context`, the field `webServer` holds a `TomcatWebServer`: the server is one more object of your program.', 'En la variable `context`, el campo `webServer` tiene un `TomcatWebServer`: el servidor es un objeto más de tu programa.'),
      ],
      why: B('With Spring MVC among the libraries, `SpringApplication.run` creates a context that knows how to carry a server. It starts it at the end of its own startup, and stops it when it closes.', 'Con Spring MVC entre las bibliotecas, `SpringApplication.run` crea un contexto que sabe llevar un servidor. Lo arranca al final de su propio arranque, y lo frena cuando se cierra.'),
      limit: B('The experiment asks for the port 0, which means any free one, so as not to clash with another program. An application that others call needs a port that does not change.', 'El experimento pide el puerto 0, que quiere decir cualquiera que esté libre, para no chocar con otro programa. Una aplicación a la que llaman otros necesita un puerto que no cambie.'),
    },
    {
      title: B('Who declared each piece', 'Quién declaró cada pieza'),
      text: B('The experiment looks for three beans that are not in the code of the club, and asks the container which configuration class declared each one.', 'El experimento busca tres beans que no están en el código del club, y le pregunta al contenedor qué clase de configuración declaró cada uno.'),
      open: ['ClubApplication.java', 'WebApplicationTest.java'],
      predict: B('One class of Boot for the three, or one for each?', '¿Una clase de Boot para los tres, o una para cada uno?'),
      scene: 1,
      run: 'whoDeclaredIt',
      see: [T('Each bean, and the class that declared it.', 'Cada bean, y la clase que lo declaró.', 'tomcatServletWebServerFactory: ServletWebServerFactoryConfiguration', 'dispatcherServlet: DispatcherServletAutoConfiguration', 'mappingJackson2HttpMessageConverter: JacksonHttpMessageConvertersConfiguration')],
      why: B('Each subject has its own auto-configuration, with its own condition: the server, Spring MVC, JSON. Two of these names do not say `Auto` because they are classes that an auto-configuration imports.', 'Cada tema tiene su auto-configuración, con su condición: el servidor, Spring MVC, el JSON. Dos de estos nombres no dicen `Auto` porque son clases que importa una auto-configuración.'),
      limit: B('The experiment names three beans because it looks for those three. The context has many more that Boot declared.', 'El experimento nombra tres beans porque busca esos tres. El contexto tiene muchos más que declaró Boot.'),
    },
    {
      title: B('A first request', 'Un primer request'),
      text: B('In `MemberController`, `@RestController` says that this class answers requests, and `@GetMapping` says at which address. Its method returns a `Member`. The experiment asks for that address over HTTP, as a browser would.', 'En `MemberController`, `@RestController` dice que esta clase contesta requests, y `@GetMapping` dice en qué dirección. Su método devuelve un `Member`. El experimento pide esa dirección por HTTP, como lo haría un navegador.'),
      open: ['MemberController.java', 'Member.java'],
      predict: B('The method returns a Java object. What text will arrive at the other side?', 'El método devuelve un objeto Java. ¿Qué texto va a llegar al otro lado?'),
      scene: 2,
      run: 'firstRequest',
      see: [T('All good, which in HTTP is 200, and the member written as JSON.', 'Todo bien, que en HTTP es 200, y el socio escrito como JSON.', 'Status: 200', 'Content-Type: application/json', 'Body: {"id":1,"name":"Ana"}')],
      why: B('The starter also brings Jackson, a library that writes objects as JSON. Boot found it and gave Spring MVC the converter that uses it.', 'El starter trae también Jackson, una biblioteca que escribe objetos como JSON. Boot la encontró y le dio a Spring MVC el conversor que la usa.'),
      limit: B('This controller always answers the same member. How an address is read, and how the member of the address is looked for, is another subject.', 'Este controller contesta siempre el mismo socio. Cómo se lee una dirección, y cómo se busca el socio que pide, es otro tema.'),
    },
    {
      title: B('Another port', 'Otro puerto'),
      text: B('Open `application.properties` and look for `server.port`. This experiment starts the application with no arguments, so nobody contradicts the file.', 'Abrí `application.properties` y buscá `server.port`. Este experimento arranca la aplicación sin argumentos, así que nadie contradice al archivo.'),
      open: ['application.properties', 'WebApplicationTest.java'],
      predict: B('What would you have to change in a Java class to move the server to another port?', '¿Qué habría que cambiar en una clase Java para mudar el servidor a otro puerto?'),
      scene: 2,
      run: 'portFromFile',
      see: [T('The port that the file says.', 'El puerto que dice el archivo.', 'Port: 18139')],
      why: B('Nothing. The server is configured with properties, and `server.port` is one of them. If nobody says it, the port is 8080.', 'Nada. El servidor se configura con propiedades, y `server.port` es una de ellas. Si nadie la dice, el puerto es el 8080.'),
      limit: B('It works if the port is free. If another program has it, the startup fails and this experiment ends with `FAILED`.', 'Funciona si el puerto está libre. Si lo tiene otro programa, el arranque falla y este experimento termina con `FAILED`.'),
      change: {
        text: B('In `application.properties`, write `server.port=18140` and run it again.', 'En `application.properties`, escribí `server.port=18140` y volvé a correr.'),
        result: B('It prints `Port: 18140`, and ends with `FAILED` because the assertion expects 18139. The server moved, and no class changed. Put 18139 back before you go on.', 'Imprime `Port: 18140`, y termina con `FAILED` porque la aserción espera 18139. El servidor se mudó, y no cambió ninguna clase. Volvé a poner 18139 antes de seguir.'),
        covered: 'anotherPort',
      },
    },
    {
      title: B('Look at it in the browser', 'Miralo en el navegador'),
      text: B('Now it is not a test: the line starts the application and leaves it running. Wait for the line that says `Tomcat started` and open `http://127.0.0.1:18100/members/1` in your browser. Stop the application with Ctrl+C when you finish.', 'Ahora no es un test: la línea arranca la aplicación y la deja andando. Esperá la línea que dice `Tomcat started` y abrí `http://127.0.0.1:18100/members/1` en tu navegador. Cuando termines, frenala con Ctrl+C.'),
      open: ['ClubApplication.java', 'application.properties'],
      predict: B('The file says 18139 and the address says 18100. Who told the server?', 'El archivo dice 18139 y la dirección dice 18100. ¿Quién le avisó al servidor?'),
      scene: 2,
      app: true,
      see: [
        T('The port, when it starts. The second line comes out only with the first request.', 'El puerto, al arrancar. La segunda línea sale recién con el primer request.', "INFO  TomcatWebServer: Tomcat started on port(s): 18100 (http) with context path ''", "INFO  DispatcherServlet: Initializing Servlet 'dispatcherServlet'"),
        W('The member, written as JSON.', 'El socio, escrito como JSON.', '/members/1', { text: '{"id":1,"name":"Ana"}' }),
      ],
      why: B('The kit starts it with the environment variable `SERVER_PORT=18100`. For Boot it is the same property, `server.port`, and an environment variable wins over the file. You can see it in the third scene of the model, with the option «also a variable».', 'El kit la arranca con la variable de entorno `SERVER_PORT=18100`. Para Boot es la misma propiedad, `server.port`, y una variable de entorno le gana al archivo. Lo ves en la tercera escena del modelo, con la opción «también una variable».'),
      limit: B('If you run the class `ClubApplication` from your IDE, that variable is not there and the file rules: ask on the port 18139.', 'Si corrés la clase `ClubApplication` desde tu IDE, esa variable no está y manda el archivo: pedí en el puerto 18139.'),
    },
    {
      title: B('The same application, without a server', 'La misma aplicación, sin servidor'),
      text: B('The experiment starts the application with the property `spring.main.web-application-type=none`, which asks Boot not to make it a web one. The code and the libraries are the same.', 'El experimento arranca la aplicación con la propiedad `spring.main.web-application-type=none`, que le pide a Boot que no la haga web. El código y las bibliotecas son los mismos.'),
      open: ['WebApplicationTest.java', 'MemberController.java'],
      predict: B('Of the server, the `dispatcherServlet` and the `memberController`, which one is still there?', 'Del servidor, el `dispatcherServlet` y el `memberController`, ¿cuál sigue estando?'),
      scene: 1,
      run: 'withoutServer',
      see: [T('Only the bean of the club is left.', 'Queda solo el bean del club.', 'Is there a server? false', 'Is there a dispatcherServlet? false', 'Is there a memberController? true')],
      why: B('The auto-configurations of the web ask for a web application, and this one is not. `MemberController` was found by component scanning, which does not look at that.', 'Las auto-configuraciones de la web piden una aplicación web, y esta no lo es. A `MemberController` lo encontró el component scanning, que no mira eso.'),
      limit: B('The controller is a bean, but nobody can reach it over HTTP. That a bean exists does not mean that a request arrives at it.', 'El controller es un bean, pero nadie le puede llegar por HTTP. Que un bean exista no quiere decir que le llegue un request.'),
    },
  ],

  takeaway: B(
    'With the web starter, the server lives inside your application: it is an embedded server that starts and stops with the context. Boot also declares the `DispatcherServlet` and the converter to JSON. You write what to answer and, if 8080 does not suit you, the port, with `server.port`.',
    'Con el starter web, el servidor vive adentro de tu aplicación: es un servidor embebido, que arranca y se frena con el contexto. Boot declara además el `DispatcherServlet` y el conversor a JSON. Vos escribís qué contestar y, si el 8080 no te sirve, el puerto, con `server.port`.',
  ),

  source: ['Spring Boot 2.5 · Embedded Servlet Container Support', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.developing-web-applications.embedded-container'],

  changed: {
    since: '4.0',
    text: B('Since Spring Boot 4.0, the starter is called `spring-boot-starter-webmvc`. The old name, `spring-boot-starter-web`, still works, but it is deprecated.', 'Desde Spring Boot 4.0, el starter se llama `spring-boot-starter-webmvc`. El nombre viejo, `spring-boot-starter-web`, sigue funcionando, pero está deprecado.'),
    source: ['Spring Boot 4.0 Migration Guide', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide'],
  },

  terms: [
    {
      id: 'embedded-server',
      short: B('A web server that is a library of your application: it starts inside its process, and stops with it.', 'Un servidor web que es una biblioteca de tu aplicación: arranca adentro de su proceso, y se frena con ella.'),
      more: B('The web starter brings Tomcat. Boot 2.5 also supports Jetty and Undertow, each one with its own starter.', 'El starter web trae Tomcat. Boot 2.5 soporta también Jetty y Undertow, cada uno con su starter.'),
      match: { en: ['embedded server', 'embedded servers', 'embedded Tomcat'], es: ['servidor embebido', 'servidores embebidos', 'Tomcat embebido'] },
      see: ['starter', 'servlet'],
      scene: 0,
    },
    {
      id: 'servlet',
      term: B('Servlet', 'Servlet'),
      short: B('An object that a Java web server calls when a request arrives, so that it writes the response.', 'Un objeto que un servidor web Java llama cuando llega un request, para que escriba la response.'),
      more: B('It is a standard of Java, older than Spring. With Spring MVC you do not write servlets: there is one, the `DispatcherServlet`, which calls your classes.', 'Es un estándar de Java, anterior a Spring. Con Spring MVC no escribís servlets: hay uno, el `DispatcherServlet`, que llama a tus clases.'),
      match: { en: ['servlet', 'servlets'], es: ['servlet', 'servlets'] },
      see: ['embedded-server', 'dispatcher-servlet'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('An application has `spring-boot-starter-web` and you start it with its `main`. Where does the server that receives the requests run?', 'Una aplicación tiene `spring-boot-starter-web` y la arrancás con su `main`. ¿Dónde corre el servidor que recibe los requests?'),
      [
        B('Inside the process of the application, which starts it and stops it', 'Adentro del proceso de la aplicación, que lo arranca y lo frena'),
        B('In the Tomcat installed on the machine, where Boot copies the application', 'En el Tomcat instalado en la máquina, donde Boot copia la aplicación'),
        B('In a second process, which Boot launches beside your application', 'En un segundo proceso, que Boot lanza al lado de tu aplicación'),
      ],
      0,
      B('The server is a library that came with the starter. The context creates it when it starts, as one more object, and stops it when it closes.', 'El servidor es una biblioteca que vino con el starter. El contexto lo crea al arrancar, como un objeto más, y lo frena al cerrarse.'),
      [
        null,
        B('In the lab nobody installed a Tomcat, and there was one. That other way of deploying exists, but it does not start with your `main`.', 'En el laboratorio nadie instaló un Tomcat, y había uno. Esa otra manera de desplegar existe, pero no arranca con tu `main`.'),
        B('The debugger showed it as a field of the context, the `webServer`. An object of another process could not be there.', 'El debugger lo mostró como un campo del contexto, el `webServer`. Ahí no podría estar un objeto de otro proceso.'),
      ],
      tip(
        2,
        at('To sell food at the fair, one club rents a stall. The kitchen belongs to the fair, and it is there before the club arrives.', 'Para vender comida en la feria, un club alquila un puesto. La cocina es de la feria, y está ahí antes de que llegue el club.', { fair: P.L(40, 45, 240, 110), fname: P.X(160, 36, ['the fair', 'la feria'], 'dim'), kitchen: P.R(60, 87, ['kitchen', 'cocina'], 'dim', 80), club: P.R(180, 87, ['club', 'club'], 'gold', 80) }),
        at('Another club arrives in a food truck. They turn the key, and the stove lights up.', 'Otro club llega en un camión de comidas. Dan arranque, y se prende la hornalla.', { truck: P.B(370, 60, 220, 90, ['the truck', 'el camión'], 'hot'), stove: P.R(440, 120, ['stove', 'hornalla'], 'bad', 80), ...P.Q(['And when the truck leaves, what happens to the stove?', 'Y cuando el camión se va, ¿qué pasa con la hornalla?'], 'hot', 200) }),
        at('It goes with it, because it travels in the truck. The truck is your application, and the stove is the server.', 'Se va con él, porque viaja en el camión. El camión es tu aplicación, y la hornalla es el servidor.', { truck: P.B(370, 60, 220, 90, ['the application', 'la aplicación'], 'ok'), stove: P.R(440, 120, 'Tomcat', 'ok', 80), ...P.Q(['the server travels inside', 'el servidor viaja adentro'], 'ok', 200) }),
      ),
    ),
    Q(
      B('`application.properties` says `server.port=9000`, and the application starts with the environment variable `SERVER_PORT=9100`. Where does it listen?', '`application.properties` dice `server.port=9000`, y la aplicación arranca con la variable de entorno `SERVER_PORT=9100`. ¿Dónde escucha?'),
      [
        B('On 9000, because the file is part of the application', 'En el 9000, porque el archivo es parte de la aplicación'),
        B('On 9100, because the variable wins over the file', 'En el 9100, porque la variable le gana al archivo'),
        B('On 9000 and on 9100, because each source opens its port', 'En el 9000 y en el 9100, porque cada fuente abre su puerto'),
      ],
      1,
      B('They are two sources of one property, and an environment variable is looked at before the file. It is what happened when you started the lab: the file said 18139 and it listened on 18100.', 'Son dos fuentes de una sola propiedad, y una variable de entorno se mira antes que el archivo. Es lo que pasó cuando levantaste el laboratorio: el archivo decía 18139 y escuchó en el 18100.'),
      [
        B('The file that travels inside gives the starting value. What is said from outside, for this startup, is looked at first.', 'El archivo que viaja adentro da el valor de partida. Lo que se dice desde afuera, para este arranque, se mira primero.'),
        null,
        B('`SERVER_PORT` and `server.port` are the same property written in two ways, and a property has one value.', '`SERVER_PORT` y `server.port` son la misma propiedad escrita de dos maneras, y una propiedad tiene un solo valor.'),
      ],
      tip(
        2,
        at('On the board of the club there is a printed sheet: training, at 9. It is the same one all year.', 'En la cartelera del club hay una hoja impresa: entrenamiento, a las 9. Es la misma todo el año.', { board: P.L(170, 40, 300, 120), sheet: P.B(200, 104, 240, 48, ['training: 9:00', 'entrenamiento: 9:00'], '', ['printed', 'impresa']) }),
        at('Today somebody pinned a note above it: training, at 10.', 'Hoy alguien pinchó una nota más arriba: entrenamiento, a las 10.', { note: P.B(200, 48, 240, 48, ['training: 10:00', 'entrenamiento: 10:00'], 'hot', ['only for today', 'solo por hoy']), ...P.Q(['At what time do you come?', '¿A qué hora venís?'], 'hot', 200) }),
        at('You look from the top, and stop at the first one. The sheet is the file, and the note is the variable of this startup.', 'Mirás desde arriba, y te quedás con la primera. La hoja es el archivo, y la nota es la variable de este arranque.', { sheet: P.B(200, 104, 240, 48, '9000', 'dim', ['the file', 'el archivo']), note: P.B(200, 48, 240, 48, '9100', 'ok', ['the variable', 'la variable']), ...P.Q(['one property, one value', 'una propiedad, un valor'], 'ok', 200) }),
      ),
    ),
    Q(
      B('No class of the club declares the bean `dispatcherServlet`, and even so it is in the context. Who put it there?', 'Ninguna clase del club declara el bean `dispatcherServlet`, y sin embargo está en el contexto. ¿Quién lo puso?'),
      [
        B('Tomcat, which creates it when the first request arrives', 'Tomcat, que lo crea cuando llega el primer request'),
        B('Component scanning, which found it in the packages of Spring', 'El component scanning, que lo encontró en los paquetes de Spring'),
        B('An auto-configuration, which Boot applied at startup', 'Una auto-configuración, que Boot aplicó al arrancar'),
      ],
      2,
      B('`DispatcherServletAutoConfiguration` declares it, because this is a web application and Spring MVC is there. In the experiment `withoutServer` the first condition was missing, and there was no `dispatcherServlet`.', 'Lo declara `DispatcherServletAutoConfiguration`, porque esta es una aplicación web y está Spring MVC. En el experimento `withoutServer` faltaba la primera condición, y no hubo `dispatcherServlet`.'),
      [
        B('That request initializes it, as the log says, but the bean was already there: `whoDeclaredIt` finds it without any request.', 'Ese request lo inicializa, como dice el log, pero el bean ya estaba: `whoDeclaredIt` lo encuentra sin que haya ningún request.'),
        B('The scan starts in the package of `ClubApplication`. That is how it found `memberController`, but Spring is not in that package.', 'El recorrido sale del paquete de `ClubApplication`. Así encontró `memberController`, pero Spring no está en ese paquete.'),
        null,
      ],
      tip(
        2,
        at('You rent the hall of the club for a birthday. You bring one thing: the cake.', 'Alquilás el salón del club para un cumpleaños. Llevás una sola cosa: la torta.', { hall: P.L(60, 45, 520, 110), hname: P.X(320, 36, ['the hall', 'el salón'], 'dim'), cake: P.R(90, 87, ['cake', 'torta'], 'gold', 90) }),
        at('When you arrive, there are chairs and lights. In the rules of the hall there is a line: if there is a party, chairs and lights are set.', 'Cuando llegás, hay sillas y luces. En el reglamento del salón hay una línea: si hay fiesta, se ponen sillas y luces.', { chairs: P.R(230, 87, ['chairs', 'sillas'], 'bad', 90), lights: P.R(330, 87, ['lights', 'luces'], 'bad', 90), rule: P.B(440, 65, 125, 70, ['rules', 'reglamento'], 'hot', ['if there is a party...', 'si hay fiesta...']), ...P.Q(['Would they be there for a meeting?', '¿Estarían si fuera una reunión?'], 'hot', 200) }),
        at('No: the rule has a condition. The cake is your controller, the chairs are what you did not declare, and the rules belong to Boot.', 'No: la regla tiene una condición. La torta es tu controller, las sillas son lo que no declaraste, y el reglamento es el de Boot.', { cake: P.R(80, 87, 'controller', 'gold', 90), chairs: P.R(185, 87, 'servlet', 'ok', 105), lights: P.R(305, 87, 'JSON', 'ok', 105), rule: P.B(440, 65, 125, 70, 'Boot', 'ok', ['if it is a web one...', 'si es web...']), ...P.Q(['a rule, with its condition', 'una regla, con su condición'], 'ok', 200) }),
      ),
    ),
  ],
}));

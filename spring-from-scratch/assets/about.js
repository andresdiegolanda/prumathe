/* The "What Spring is" page: what it is, where it came from, the pieces of its family, where it fits
   and where it does not, and which line the course uses. Read once, before the first lesson. aboutView()
   in assets/app.js draws it. The facts come from the sources at the end; the part "Where it does not
   fit" is the judgment of the course, and says so. */
window.SPRING_ABOUT = (() => {
  const B = (en, es) => ({ en, es });
  return {
    eyebrow: B('A FIVE MINUTE READ', 'CINCO MINUTOS DE LECTURA'),
    title: B('What Spring is', 'Qué es Spring'),
    lead: B(
      'What it does for a Java application, who is who in its family, and when it is better to leave it out. You only need to know what a class and an object are.',
      'Qué hace por una aplicación Java, quién es quién en su familia, y cuándo conviene dejarlo afuera. Solo hace falta saber qué es una clase y qué es un objeto.',
    ),

    what: {
      title: B('Somebody has to connect the objects', 'Alguien tiene que conectar los objetos'),
      text: [
        B(
          'An application is made of objects that need each other. The one that greets a member needs the one that finds members, and that one needs a connection to the database. Somebody has to create them, in order, and give each one what it asks for. With two objects, you do it by hand. With two hundred, it is a job of its own.',
          'Una aplicación está hecha de objetos que se necesitan entre sí. El que saluda a un socio necesita al que busca socios, y ese necesita una conexión a la base de datos. Alguien tiene que crearlos, en orden, y darle a cada uno lo que pide. Con dos objetos, lo hacés a mano. Con doscientos, es un trabajo aparte.',
        ),
        B(
          'Spring is an open source framework for Java that does that job. A framework is code that calls yours: you write the pieces, and it decides when to use them. The part that creates the objects and connects them is the container, and each object in its care is a bean. Your class says what it needs, and the container gives it: that is dependency injection.',
          'Spring es un framework open source para Java que hace ese trabajo. Un framework es código que llama al tuyo: vos escribís las piezas, y él decide cuándo usarlas. La parte que crea los objetos y los conecta es el contenedor, y cada objeto a su cuidado es un bean. Tu clase dice qué necesita, y el contenedor se lo da: eso es la inyección de dependencias.',
        ),
        B(
          'As the objects go through its hands, Spring can also put something in front of them: open a transaction, which makes several changes in the database count all together or not at all, or ask who is calling. That code no longer gets mixed with yours.',
          'Como los objetos pasan por sus manos, Spring además puede poner algo delante de ellos: abrir una transacción, que hace que varios cambios en la base valgan todos o ninguno, o preguntar quién llama. Ese código ya no se mezcla con el tuyo.',
        ),
        B(
          'People say Spring for two things: that framework, and the whole family of projects that grew on top of it. These are the four of this course:',
          'Se le dice Spring a dos cosas: a ese framework, y a toda la familia de proyectos que creció encima. Estos son los cuatro de este curso:',
        ),
        B(
          'Spring Framework is the base. It has the container, and also what almost every application needs next: transactions, access to a database, web and tests.',
          'Spring Framework es la base. Tiene el contenedor, y además lo que casi toda aplicación necesita después: transacciones, acceso a una base de datos, web y pruebas.',
        ),
        B(
          'Spring Boot goes on top and saves you configuration. It looks at the libraries in your project and declares the beans that usually go with them. If you declare yours, it steps aside. It is not another framework: the container is still the same one.',
          'Spring Boot va encima y te ahorra configuración. Mira las bibliotecas de tu proyecto y declara los beans que suelen ir con ellas. Si declarás el tuyo, se hace a un lado. No es otro framework: el contenedor sigue siendo el mismo.',
        ),
        B(
          'Spring Data takes care of saving and finding. You write an interface, which is only a list of methods, with no class behind it, and it creates the object that does the work: a repository.',
          'Spring Data se ocupa de guardar y buscar. Escribís una interfaz, que es solo una lista de métodos, sin ninguna clase detrás, y él crea el objeto que hace el trabajo: un repositorio.',
        ),
        B(
          'Spring Security stands at the door. It checks who is calling, which is authentication, and what they may do, which is authorization.',
          'Spring Security está en la puerta. Comprueba quién llama, que es la autenticación, y qué puede hacer, que es la autorización.',
        ),
      ],
      rule: B(
        'Spring Framework has the container. Boot, Data and Security do not replace it: they put beans in it.',
        'Spring Framework tiene el contenedor. Boot, Data y Security no lo reemplazan: le ponen beans adentro.',
      ),
      modelNote: B(
        'The family at work, in one application. Select a piece to see what it does.',
        'La familia trabajando, en una sola aplicación. Seleccioná una pieza para ver qué hace.',
      ),
    },

    // The four projects in one application: orange is what you write, green what the container keeps,
    // blue what Spring adds, purple who calls. The same colors as in the lessons.
    model(k) {
      const { t, C } = k;
      let s = k.heading(t('THE FAMILY', 'LA FAMILIA'), t('One container, and what each project puts in it.', 'Un contenedor, y lo que cada proyecto le pone adentro.'));
      s += k.container('container', 215, 108, 510, 226, t('Spring Framework: the container', 'Spring Framework: el contenedor'), {
        info: t('Spring Framework: the container creates the beans, connects them and keeps them. The other three work with it.', 'Spring Framework: el contenedor crea los beans, los conecta y los guarda. Los otros tres trabajan con él.'),
      });
      s += k.caller('request', 35, 185, 130, t('a request', 'un request'), '', { info: t('Somebody asks for something from outside: a browser, another system.', 'Alguien pide algo desde afuera: un navegador, otro sistema.') });
      s += k.gate('security', 250, 150, 120, 'Spring Security', {
        info: t('Spring Security: a filter in front of your classes. It lets the call go on, or stops it.', 'Spring Security: un filtro delante de tus clases. Deja seguir la llamada, o la frena.'),
      });
      s += k.bean('service', 340, 182, 150, 'memberService', t('your class', 'tu clase'), {
        info: t('A bean made from a class of yours. The container created it and gave it its repository.', 'Un bean hecho con una clase tuya. El contenedor lo creó y le dio su repositorio.'),
      });
      s += k.bean('repository', 545, 182, 160, 'memberRepository', t('your interface', 'tu interfaz'), {
        scope: 'Spring Data',
        info: t('A repository. You wrote the interface; Spring Data created the object that does the work.', 'Un repositorio. Vos escribiste la interfaz; Spring Data creó el objeto que hace el trabajo.'),
      });
      s += k.call(169, 210, 246, 210) + k.call(294, 210, 336, 210) + k.call(494, 210, 541, 210);
      s += k.code('yours', 35, 366, 205, t('What you write', 'Lo que escribís'), ['class MemberService', 'interface MemberRepository'], {
        size: 11,
        info: t('Your code: what is particular to your application.', 'Tu código: lo que es propio de tu aplicación.'),
      });
      s += k.line(228, 362, 228, 340, C.orange);
      s += k.box(265, 366, 270, 68, 'Spring Boot', t('declares what you did not write', 'declara lo que no escribiste'), C.blue, 'boot', t('Spring Boot: it looks at your libraries and declares the beans that usually go with them, such as the connection to the database.', 'Spring Boot: mira tus bibliotecas y declara los beans que suelen ir con ellas, como la conexión a la base de datos.'));
      s += k.line(400, 362, 400, 340, C.blue);
      s += k.cyl(560, 362, 130, 76, t('database', 'base'), '', C.ink, 'database', t('The database is outside the container: it keeps the data, not the beans.', 'La base de datos está afuera del contenedor: guarda los datos, no los beans.'));
      s += k.call(625, 242, 625, 358);
      return s;
    },

    origin: {
      title: B('Where it came from, and which version you will use', 'De dónde salió, y qué versión vas a usar'),
      text: [
        B(
          'Spring was born in 2003, as an answer to how complicated J2EE was at first. J2EE was the set of official Java specifications for business applications. Spring did not discard it: it still uses several of them, such as the ones for web servers and for databases. What it changed was how you program: with ordinary classes, and choosing only the parts that you need.',
          'Spring nació en 2003, como respuesta a lo complicado que era J2EE en sus comienzos. J2EE era el conjunto de especificaciones oficiales de Java para aplicaciones empresariales. Spring no lo descartó: sigue usando varias, como la de los servidores web y la de las bases de datos. Lo que cambió fue la manera de programar: con clases comunes, y eligiendo solo las partes que necesitás.',
        ),
        B(
          'Its founders are Rod Johnson and Juergen Hoeller. The code is free to use, under the Apache 2.0 license.',
          'Sus fundadores son Rod Johnson y Juergen Hoeller. El código se usa libremente, con la licencia Apache 2.0.',
        ),
        B(
          'This course uses Spring Boot 2.5, with Spring Framework 5.3 and Java 17. It is not the latest line, and it is fixed on purpose: the course follows a published guide that takes it as its reference, and this way what you run matches what you read. The frequently asked questions say more. Its open source support is over: in May 2022 for that line of Boot, and in August 2024 for that one of the framework.',
          'Este curso usa Spring Boot 2.5, con Spring Framework 5.3 y Java 17. No es la última línea, y está fijada a propósito: el curso sigue una guía publicada que la toma como referencia, y así lo que corrés coincide con lo que leés. Las preguntas frecuentes cuentan más. Su soporte open source ya terminó: en mayo de 2022 para esa línea de Boot, y en agosto de 2024 para esa del framework.',
        ),
        B(
          'So learn with it, and start a new project with the current one: Spring Boot 4.2, with Spring Framework 7.1. Each lesson where that line does something else that matters closes with What changed later.',
          'Entonces, aprendé con ella, y empezá un proyecto nuevo con la actual: Spring Boot 4.2, con Spring Framework 7.1. Cada lección en la que esa línea hace otra cosa que importa cierra con Qué cambió después.',
        ),
      ],
      timeline: [
        {
          year: '2004',
          label: B('Spring 1.0', 'Spring 1.0'),
          text: B('First final version, in March. The container is already there.', 'Primera versión final, en marzo. El contenedor ya está.'),
        },
        {
          year: '2008',
          label: B('Spring Security', 'Spring Security'),
          text: B('Version 2.0 takes the place of Acegi Security, the project it comes from.', 'La versión 2.0 ocupa el lugar de Acegi Security, el proyecto del que viene.'),
        },
        {
          year: '2011',
          label: B('Spring Data JPA', 'Spring Data JPA'),
          text: B('First final version of the part of Spring Data for relational databases that this course uses.', 'Primera versión final de la parte de Spring Data para bases relacionales que usa este curso.'),
        },
        {
          year: '2014',
          label: B('Spring Boot', 'Spring Boot'),
          text: B('Version 1.0, in April.', 'Versión 1.0, en abril.'),
        },
        {
          year: '2021',
          label: B('Boot 2.5', 'Boot 2.5'),
          text: B('The line of this course comes out, in May.', 'Sale la línea de este curso, en mayo.'),
        },
        {
          year: '2022',
          label: B('Spring 6.0', 'Spring 6.0'),
          text: B(
            'It asks for Java 17 at least, and moves from javax to jakarta the packages of the enterprise specifications, such as Servlet and JPA.',
            'Pide Java 17 como mínimo, y pasa de javax a jakarta los paquetes de las especificaciones empresariales, como Servlet y JPA.',
          ),
        },
        {
          year: '2026',
          label: B('Boot 4.2', 'Boot 4.2'),
          text: B('The current line, since November.', 'La línea actual, desde noviembre.'),
        },
      ],
    },

    fits: {
      title: B('Where it fits', 'Dónde encaja'),
      intro: B(
        'Spring is made of parts, and you take the ones you need. These are the jobs where it saves you the most.',
        'Spring está hecho de partes, y tomás las que necesitás. Estos son los trabajos en los que más te ahorra.',
      ),
      items: [
        {
          title: B('Applications that grow for years', 'Aplicaciones que crecen durante años'),
          text: B(
            'Many classes, many hands. Each class says what it needs, and changing one piece does not force you to open the others.',
            'Muchas clases, muchas manos. Cada clase dice qué necesita, y cambiar una pieza no te obliga a abrir las demás.',
          ),
        },
        {
          title: B('Services on the web', 'Servicios en la web'),
          text: B(
            'Somebody asks for an address: that is a request. Spring receives it, calls your method and sends the response. With Boot, the web server comes inside.',
            'Alguien pide una dirección: eso es un request. Spring lo recibe, llama a tu método y manda la response. Con Boot, el servidor web viene adentro.',
          ),
        },
        {
          title: B('Data that cannot be left halfway', 'Datos que no pueden quedar a medias'),
          text: B(
            'Collecting a fee takes two changes in the database. You declare that they go together, and Spring opens and closes the transaction.',
            'Cobrar una cuota son dos cambios en la base. Declarás que van juntos, y Spring abre y cierra la transacción.',
          ),
        },
        {
          title: B('Code that has to be tested', 'Código que hay que probar'),
          text: B(
            'As a class receives what it needs, a test can give it something else: a repository with two members, instead of the real database.',
            'Como una clase recibe lo que necesita, un test le puede dar otra cosa: un repositorio con dos socios, en lugar de la base de verdad.',
          ),
        },
        {
          title: B('Different users, different permissions', 'Usuarios distintos, permisos distintos'),
          text: B(
            'Members see their fees, and only whoever keeps the accounts can collect them. Those rules are written in one place, with Spring Security.',
            'Cada socio ve sus cuotas, y solo quien lleva las cuentas las puede cobrar. Esas reglas se escriben en un solo lugar, con Spring Security.',
          ),
        },
        {
          title: B('Applications that somebody has to watch', 'Aplicaciones que alguien tiene que vigilar'),
          text: B(
            'Is it healthy? How many requests did it answer? Actuator, a part of Boot, answers that without you writing it.',
            '¿Está sana? ¿Cuántos requests contestó? Actuator, una parte de Boot, lo contesta sin que lo escribas.',
          ),
        },
      ],
    },

    misfits: {
      title: B('Where it does not fit', 'Dónde no encaja'),
      intro: B(
        'This part is the judgment of the course, not official documentation. Spring has a cost: one more thing to learn, a startup with more work, and decisions that somebody else took.',
        'Esta parte es criterio del curso, no documentación oficial. Spring tiene un costo: una cosa más para aprender, un arranque con más trabajo, y decisiones que tomó otro.',
      ),
      headers: [B('The case', 'El caso'), B('Why not', 'Por qué no'), B('Use instead', 'Usá en su lugar')],
      items: [
        {
          title: B('A small program', 'Un programa chico'),
          why: B(
            'With five classes, connecting them by hand takes five lines, all in view. The container would be the biggest piece of the program.',
            'Con cinco clases, conectarlas a mano son cinco líneas, y están a la vista. El contenedor sería la pieza más grande del programa.',
          ),
          instead: B('Plain Java. The idea of dependency injection works the same, with new.', 'Java solo. La idea de la inyección de dependencias funciona igual, con new.'),
        },
        {
          title: B('A process that lives for an instant', 'Un proceso que vive un instante'),
          why: B(
            'By default, the container creates its beans at startup, and that takes time and memory. If the work lasts less than the startup, you pay more for the preparation than for the work.',
            'Por defecto, el contenedor crea sus beans al arrancar, y eso lleva tiempo y memoria. Si el trabajo dura menos que el arranque, pagás más por la preparación que por el trabajo.',
          ),
          instead: B(
            'Plain Java or a lighter tool. Since Boot 3.0 there is another way out: compiling to a native image, which starts much faster.',
            'Java solo o una herramienta más liviana. Desde Boot 3.0 hay otra salida: compilar a una imagen nativa, que arranca mucho más rápido.',
          ),
        },
        {
          title: B('A library for others to use', 'Una biblioteca para que usen otros'),
          why: B(
            'If your library needs Spring, whoever uses it has to bring Spring too, and in a version that suits both.',
            'Si tu biblioteca necesita Spring, quien la usa tiene que traer Spring también, y en una versión que les sirva a los dos.',
          ),
          instead: B(
            'Ordinary classes that receive what they need in their constructor. The integration with Spring, in a separate library.',
            'Clases comunes que reciben lo que necesitan en su constructor. La integración con Spring, en una biblioteca aparte.',
          ),
        },
        {
          title: B('Queries that are the heart of the system', 'Consultas que son el corazón del sistema'),
          why: B(
            'A Spring Data repository saves you the simple queries. A report that crosses ten tables is still SQL, the language of databases, and hiding it does not make it simpler.',
            'Un repositorio de Spring Data te ahorra las consultas simples. Un informe que cruza diez tablas sigue siendo SQL, el lenguaje de las bases de datos, y esconderlo no lo hace más simple.',
          ),
          instead: B(
            'SQL in view, with JdbcTemplate, the piece of Spring Framework that runs it. Both can live in the same application.',
            'SQL a la vista, con JdbcTemplate, la pieza de Spring Framework que lo ejecuta. Los dos pueden convivir en la misma aplicación.',
          ),
        },
        {
          title: B('A team that will not look inside', 'Un equipo que no va a mirar adentro'),
          why: B(
            'Spring decides a lot for you. While everything works, it is time saved. The day something fails, somebody has to know what it decided.',
            'Spring decide mucho por vos. Mientras todo anda, es tiempo ahorrado. El día que algo falla, alguien tiene que saber qué decidió.',
          ),
          instead: B('A smaller tool that the team does understand, or time to learn this one.', 'Una herramienta más chica que el equipo sí entienda, o tiempo para aprender esta.'),
        },
      ],
    },

    decide: {
      title: B('How to decide, and what comes next', 'Cómo decidir, y qué sigue'),
      questions: [
        B('Is it going to have many classes that need each other?', '¿Va a tener muchas clases que se necesitan entre sí?'),
        B('Does it need two or more of these: web, database, security, metrics?', '¿Necesita dos o más de estas cosas: web, base de datos, seguridad, métricas?'),
        B('Will it be running for a long time, and be changed for years?', '¿Va a estar corriendo mucho tiempo, y va a cambiar durante años?'),
        B('Will somebody on the team know what Spring does underneath?', '¿Alguien del equipo va a saber qué hace Spring por debajo?'),
      ],
      closing: B(
        'If most of the answers are yes, Spring earns its place. This course is for the last one: you open the container, and arrive at an application with a database, web, tests, security and metrics, knowing who did each thing. The first lesson gets your machine ready.',
        'Si la mayoría de las respuestas son sí, Spring se gana su lugar. Este curso es para la última: abrís el contenedor, y llegás a una aplicación con base de datos, web, pruebas, seguridad y métricas, sabiendo quién hizo cada cosa. La primera lección deja lista tu máquina.',
      ),
      start: B('Start with the first lesson', 'Empezá por la primera lección'),
      back: B('Back to the course', 'Volver al inicio'),
    },

    sources: {
      title: B('Sources', 'Fuentes'),
      intro: B('Official pages, checked on', 'Páginas oficiales, contrastadas el'),
      items: [
        ['Spring Framework 5.3 · Overview', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/overview.html'],
        ['Spring Framework 5.3 · The IoC container', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans'],
        ['Spring Boot 2.5 · Getting started', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/getting-started.html'],
        ['Spring Boot 2.5 · Auto-configuration', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/using.html#using.auto-configuration'],
        ['Spring Boot 2.5 · Actuator', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/actuator.html'],
        ['Spring Data JPA 2.5 · Repositories', 'https://docs.spring.io/spring-data/jpa/docs/2.5.x/reference/html/#repositories'],
        ['Spring Security 5.5 · Reference', 'https://docs.spring.io/spring-security/site/docs/5.5.x/reference/html5/'],
        ['Spring Framework · Repository and license', 'https://github.com/spring-projects/spring-framework'],
        ['Spring · The founders, 20 years after 1.0 (April 2024)', 'https://spring.io/blog/2024/04/18/a-bootiful-podcast-spring-founders-rod-johnson-and-juergen-hoeller-on-the/'],
        ['Spring Framework 1.0 (March 2004)', 'https://spring.io/blog/2004/03/24/spring-framework-1-0-final-released/'],
        ['Spring Security 2.0 (April 2008)', 'https://spring.io/blog/2008/04/15/spring-security-2-0-0-released/'],
        ['Spring Data JPA 1.0 (July 2011)', 'https://spring.io/blog/2011/07/21/spring-data-jpa-1-0-ga-released/'],
        ['Spring Boot 1.0 (April 2014)', 'https://spring.io/blog/2014/04/01/spring-boot-1-0-ga-released/'],
        ['Spring Boot 2.5 (May 2021)', 'https://spring.io/blog/2021/05/20/spring-boot-2-5-is-now-ga/'],
        ['Spring Framework 6.0 (November 2022)', 'https://spring.io/blog/2022/11/16/spring-framework-6-0-goes-ga/'],
        ['Spring Framework 6.0 · Release notes', 'https://github.com/spring-projects/spring-framework/wiki/Spring-Framework-6.0-Release-Notes'],
        ['Spring Boot 3.0 · Release notes', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Release-Notes'],
        ['Spring Boot 3.0 · Native images', 'https://docs.spring.io/spring-boot/docs/3.0.x/reference/html/native-image.html'],
        ['Spring Boot 4.2 (November 2026)', 'https://spring.io/blog/2026/11/19/spring-boot-4-2-0-available-now/'],
        ['Spring Boot · System requirements of the current line', 'https://docs.spring.io/spring-boot/system-requirements.html'],
        ['Spring Boot · Support dates of each line', 'https://api.spring.io/projects/spring-boot/generations'],
        ['Spring Framework · Support dates of each line', 'https://api.spring.io/projects/spring-framework/generations'],
      ],
    },
  };
})();

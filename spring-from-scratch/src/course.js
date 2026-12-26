/* The course: its versions, its units, the index of its 58 lessons and its frequently asked
   questions. Everything else about a lesson lives in its own file, src/lessons/NN-slug.js.

   This is the only place that declares a version: the interface, the notes and the texts read it
   from here, and scripts/check.mjs compares it with the files whose tools cannot read it
   (package.json, labs/pom.xml, labs/compose.yaml and the two README files).

   A lesson of the index without its source file is planned: the home page shows it as coming soon,
   and neither the build nor the check fails because of it.

   L(unit, slug, title, points): the number of a lesson is its place in the list, and the slug is
   what identifies it everywhere else (its page, the progress, the glossary, the links). points are
   the points of the official guide that the lesson covers; they are not shown to the reader, and
   the check verifies that none is left without its lesson. */
window.SPRING_SOURCE = (() => {
  const B = (en, es) => ({ en, es });

  const versions = {
    // The course, and its lab kit: the kit rises only when something under labs/ changes.
    version: '1.0.0',
    kit: '0.1.0',
    date: '2026-12-26',
    // What the kit pins. boot is declared in labs/pom.xml; framework is the one that it manages.
    boot: '2.5.15',
    framework: '5.3.27',
    java: '17',
  };

  const units = [
    B('Start here', 'Antes de empezar'),
    B('The container', 'El contenedor'),
    B('Annotations and life cycle', 'Anotaciones y ciclo de vida'),
    B('AOP and tests', 'AOP y pruebas'),
    B('Data and transactions', 'Datos y transacciones'),
    B('Spring Boot and JPA', 'Spring Boot y JPA'),
    B('Web and REST', 'Web y REST'),
    B('Boot tests and security', 'Pruebas con Boot y seguridad'),
    B('Actuator and wrap-up', 'Actuator y cierre'),
  ];

  const L = (unit, slug, en, es, points = []) => ({ unit, slug, title: B(en, es), points });
  const lessons = [
    L(0, 'before-you-start', 'Before you start', 'Antes de empezar'),

    L(1, 'who-creates-objects', 'Who creates the objects', 'Quién crea los objetos', ['1.1']),
    L(1, 'bean-methods', 'One bean per method', 'Un bean por método', ['1.2.1']),
    L(1, 'get-bean', 'Asking the context for a bean', 'Pedirle un bean al contexto', ['1.2.2']),
    L(1, 'import-configuration', 'Several configuration classes', 'Varias clases de configuración', ['1.2.3', '1.2.4']),
    L(1, 'scopes', 'How many instances', 'Cuántas instancias', ['1.2.5']),
    L(1, 'external-properties', 'External properties', 'Propiedades externas', ['1.3.1']),
    L(1, 'profiles', 'Profiles', 'Perfiles', ['1.3.2']),
    L(1, 'spel', 'SpEL', 'SpEL', ['1.3.3']),

    L(2, 'component-scanning', 'Component scanning and stereotypes', 'Component scanning y stereotypes', ['1.4.1', '1.4.2', '1.4.4']),
    L(2, 'autowired', '@Autowired', '@Autowired', ['1.4.1', '1.4.2']),
    L(2, 'two-candidates', 'Two candidates for one type', 'Dos candidatos para un tipo', ['1.5.5']),
    L(2, 'lifecycle-callbacks', '@PostConstruct and @PreDestroy', '@PostConstruct y @PreDestroy', ['1.4.3']),
    L(2, 'bean-lifecycle', 'The life cycle of a bean', 'El ciclo de vida de un bean', ['1.5.1']),
    L(2, 'post-processors', 'BeanFactoryPostProcessor and BeanPostProcessor', 'BeanFactoryPostProcessor y BeanPostProcessor', ['1.5.2']),
    L(2, 'proxies', 'Proxies', 'Proxies', ['1.5.3']),
    L(2, 'creation-order', 'The order in which beans are created', 'El orden en que se crean los beans', ['1.5.4']),

    L(3, 'why-aop', 'What AOP solves', 'Qué resuelve AOP', ['1.6.1']),
    L(3, 'first-aspect', 'An aspect at work', 'Un aspect andando', ['1.6.2']),
    L(3, 'pointcuts', 'Pointcut expressions', 'Pointcut expressions', ['1.6.3']),
    L(3, 'advice-types', 'The five types of advice', 'Los cinco tipos de advice', ['1.6.4']),
    L(3, 'junit-5', 'JUnit 5', 'JUnit 5', ['4.1.1']),
    L(3, 'context-tests', 'A test that starts the context', 'Un test que levanta el contexto', ['4.1.2']),
    L(3, 'test-profiles', 'Profiles and properties in a test', 'Perfiles y propiedades en un test', ['4.1.3']),

    L(4, 'jdbc-template', 'JdbcTemplate', 'JdbcTemplate', ['2.1.1']),
    L(4, 'jdbc-callbacks', 'Callbacks', 'Callbacks', ['2.1.2']),
    L(4, 'data-access-exceptions', 'DataAccessException', 'DataAccessException', ['2.1.3']),
    L(4, 'database-tests', 'Tests with a database', 'Pruebas con una base de datos', ['4.1.4']),
    L(4, 'transactional', '@Transactional', '@Transactional', ['2.2.1']),
    L(4, 'propagation', 'Propagation', 'Propagación', ['2.2.2']),
    L(4, 'rollback', 'Rollback', 'Rollback', ['2.2.3']),
    L(4, 'test-transactions', 'Transactions in a test', 'Transacciones en un test', ['2.2.4']),

    L(5, 'why-boot', 'What Spring Boot adds', 'Qué agrega Spring Boot', ['6.1.1']),
    L(5, 'dependency-management', 'Dependency management', 'Dependency management', ['6.1.2']),
    L(5, 'boot-properties', 'Properties in Boot', 'Propiedades en Boot', ['6.2.1']),
    L(5, 'auto-configuration', 'Auto-configuration', 'Auto-configuración', ['6.2.2']),
    L(5, 'override-boot', 'Changing what Boot decided', 'Cambiar lo que Boot decidió', ['6.2.3']),
    L(5, 'jpa-with-boot', 'JPA with Spring Boot', 'JPA con Spring Boot', ['2.3.1']),
    L(5, 'data-repositories', 'Spring Data repositories', 'Repositorios de Spring Data', ['2.3.2']),

    L(6, 'web-application', 'A web application with Boot', 'Una aplicación web con Boot', ['3.1.1']),
    L(6, 'request-path', 'The path of a request', 'El camino de un request', ['3.1.2']),
    L(6, 'get-controller', 'A controller that answers GET', 'Un controller que responde GET', ['3.1.3']),
    L(6, 'other-verbs', 'The other verbs', 'Los demás verbos', ['3.2.1']),
    L(6, 'rest-template', 'RestTemplate', 'RestTemplate', ['3.2.2']),
    L(6, 'package-and-deploy', 'Packaging and deploying', 'Empaquetar y desplegar', ['3.1.4']),

    L(7, 'spring-boot-test', '@SpringBootTest', '@SpringBootTest', ['4.2.1']),
    L(7, 'boot-integration-tests', 'Integration tests with Boot', 'Pruebas de integración con Boot', ['4.2.2']),
    L(7, 'mock-mvc', 'MockMvc', 'MockMvc', ['4.2.3']),
    L(7, 'test-slices', 'Slices', 'Slices', ['4.2.4']),
    L(7, 'security-basics', 'Who you are and what you may do', 'Quién sos y qué podés hacer', ['5.1']),
    L(7, 'authentication', 'Authenticating', 'Autenticar', ['5.2']),
    L(7, 'authorize-requests', 'Authorizing requests', 'Autorizar requests', ['5.2']),
    L(7, 'method-security', 'Security on the methods', 'Seguridad en los métodos', ['5.3']),

    L(8, 'actuator', 'Actuator and its endpoints', 'Actuator y sus endpoints', ['6.3.1']),
    L(8, 'secure-actuator', 'Securing the endpoints', 'Asegurar los endpoints', ['6.3.2']),
    L(8, 'custom-metrics', 'Metrics of your own', 'Métricas propias', ['6.3.3']),
    L(8, 'health-indicators', 'Health indicators of your own', 'Health indicators propios', ['6.3.4']),
    L(8, 'capstone', 'The capstone', 'La integradora'),
  ];

  // Doubts that come up while doing the labs: the question, its answer, the lessons that teach it,
  // by slug, and an optional command to copy.
  const faq = [
    {
      question: B('Do I need an IDE?', '¿Necesito un IDE?'),
      answer: B(
        'Not to run the experiments: with Docker, or with a JDK 17, each one is a line in a terminal. You need it to look inside: a breakpoint shows the real class of an object and what a bean holds, and several steps ask for that. Any IDE that opens a Maven project and runs JUnit 5 works.',
        'No para correr los experimentos: con Docker, o con un JDK 17, cada uno es una línea en una terminal. Lo necesitás para mirar por dentro: un breakpoint muestra la clase real de un objeto y qué guarda un bean, y varios pasos piden eso. Sirve cualquier IDE que abra un proyecto Maven y corra JUnit 5.',
      ),
      see: ['before-you-start'],
    },
    {
      question: B('Docker, a JDK or the IDE: which one do I choose?', 'Docker, un JDK o el IDE: ¿cuál elijo?'),
      answer: B(
        'The three run the same test method of the same kit. Docker asks for nothing else on your machine; a JDK 17 skips the container; the IDE is the one that lets you stop on a line. The lab remembers whether you chose Docker or the JDK for the terminal.',
        'Los tres corren el mismo método de test del mismo kit. Docker no pide nada más en tu máquina; un JDK 17 se ahorra el contenedor; el IDE es el que te deja frenar en una línea. El laboratorio recuerda si elegiste Docker o el JDK para la terminal.',
      ),
      see: ['before-you-start'],
    },
    {
      question: B('I changed the code of a lab. How do I get the original back?', 'Cambié el código de un laboratorio. ¿Cómo vuelvo al original?'),
      answer: B(
        'Undo the change in your editor, or extract the kit again and copy the folder of that lab over yours. No lab depends on what another one left, so the rest of the kit stays as it is.',
        'Deshacé el cambio en tu editor, o descomprimí el kit otra vez y copiá la carpeta de ese laboratorio sobre la tuya. Ningún laboratorio depende de lo que dejó otro, así que el resto del kit queda como está.',
      ),
      see: ['before-you-start'],
    },
    {
      question: B('Why does the course use a line of Spring that is no longer supported?', '¿Por qué el curso usa una línea de Spring que ya no tiene soporte?'),
      answer: B(
        'Because the course covers a published guide point by point, and that guide takes this line as its reference; the README of the course says which guide. It is fixed on purpose. Where a later version does something else that matters, the lesson closes with What changed later, with the version and its source. For a new project, start from the current line.',
        'Porque el curso cubre punto por punto una guía publicada, y esa guía toma esta línea como referencia; el README del curso dice cuál. Está fijada a propósito. Donde una versión posterior hace otra cosa que importa, la lección cierra con Qué cambió después, con la versión y su fuente. Para un proyecto nuevo, empezá por la línea actual.',
      ),
      see: ['before-you-start'],
    },
  ];

  return { ...versions, units, lessons, faq };
})();

/* The big picture of Spring from scratch: what you write, what Spring does with it at startup, the
   container, the data, the web and what looks at the application, on one scene, and fourteen
   journeys through it. Drawn by assets/big-picture.js; checked by scripts/check.mjs. Coordinates
   are on a 1300 by 790 scene. Lessons are named by slug, never by number: the number that a line of
   the lab needs comes from the index of the course. The colors say what they say in the lessons:
   orange is what you write, green what the container keeps, purple who calls, blue what Spring adds
   and decides; assets/big-picture-spring.css has them. Every fact is one that a lesson teaches. */
window.BIG_PICTURE = (() => {
  const B = (en, es) => ({ en, es });
  const course = window.SPRING_COURSE;

  /* The line of an experiment, as assets/commands.js writes it in the lesson; run: '' is every
     experiment of the lab, and 'run' its application. */
  const line = (slug, run) => {
    const id = course.lessons.find((l) => l.slug === slug)?.id;
    return `docker compose run --rm ${run === 'run' ? '--service-ports ' : ''}lab ${id}${run ? ' ' + run : ''}`;
  };
  /* A stop: the piece, the lesson, the experiment that shows it (null: it is in the drawing of that
     lesson), its text in both languages, and the rest: detail, stamp, carries, via, lane, cell, lupa. */
  const S = (node, lesson, run, en, es, more = {}) => ({ node, lesson, tag: run === null ? 'model' : 'lab', ...(run === null ? {} : { lab: line(lesson, run) }), text: B(en, es), ...more });
  const ok = (en, es = en) => ({ text: B(en, es), tone: 'ok' });
  const deny = (en, es = en) => ({ text: B(en, es), tone: 'deny' });
  const info = (en, es = en) => ({ text: B(en, es), tone: 'info' });

  /* The glossary of the course, as the engine reads it: names of code without backticks, the lesson
     of each term, and each word of one term only. */
  const glossary = (() => {
    const plain = (x) => x && B(x.en.replaceAll('`', ''), x.es.replaceAll('`', ''));
    const terms = window.SPRING_GLOSSARY, owned = { en: new Set(), es: new Set() };
    for (const g of terms) for (const lang of ['en', 'es']) for (const w of g.match[lang]) owned[lang].add(w.toLowerCase());
    const used = { en: new Set(), es: new Set() };
    const once = (words, lang, free) => (words || []).filter((w) => {
      const k = w.toLowerCase();
      if (used[lang].has(k) || (free && owned[lang].has(k))) return false;
      used[lang].add(k);
      return true;
    });
    const ids = new Set(terms.map((g) => g.id));
    return terms.map((g) => ({
      id: g.id, term: g.term, short: plain(g.short), more: plain(g.more), lessons: [g.slug],
      match: { en: once(g.match.en, 'en'), es: once(g.match.es, 'es') },
      skip: { en: once(g.skip?.en, 'en', true), es: once(g.skip?.es, 'es', true) },
      see: (g.see || []).filter((x) => ids.has(x) && x !== g.id),
      figure: g.figure && { svg: g.figure.svg, caption: plain(g.figure.caption) },
    }));
  })();

  /* The rows of the database: three fees, and what one charge writes. A row, a box: its card. */
  const FEE_WHAT = B('A row of the table of fees: its id, whose it is and how much. A RowMapper or JPA turns it into a Fee object of Java.', 'Una fila de la tabla de cuotas: su id, de quién es y cuánto. Un RowMapper o JPA la convierte en un objeto Fee de Java.');
  const fee = (id, member, amount) => ({
    top: `id ${id}`, text: `${member} ${amount}`,
    label: B(`Fee ${id}`, `Cuota ${id}`), sub: B(`${member} owes ${amount}`, `${member} debe ${amount}`),
    what: FEE_WHAT, not: B('It is not the object. If an object changes outside a transaction, the row does not find out.', 'No es el objeto. Si un objeto cambia afuera de una transacción, la fila no se entera.'),
    lessons: ['jdbc-callbacks', 'jpa-with-boot'],
  });
  const written = (top, text, label, what, not) => ({ top, text, label, sub: B('written by one charge', 'la escribe un cobro'), what, not, lessons: ['propagation'] });

  const nodes = {
    pom: {
      zone: 'write', x: 26, y: 46, w: 186, h: 60, icon: 'box', label: B('pom.xml', 'pom.xml'), sub: B('the dependencies', 'las dependencias'), short: B('pom.xml', 'pom.xml'),
      what: B('The Maven file: which libraries the application uses. With Spring Boot you write starters, dependencies that bring others, and the versions come already chosen.', 'El archivo de Maven: qué bibliotecas usa la aplicación. Con Spring Boot escribís starters, dependencias que traen a otras, y las versiones ya vienen elegidas.'),
      not: B('A library alone declares no bean. Boot looks at the ones that are there, and decides.', 'Una biblioteca sola no declara ningún bean. Boot mira las que hay, y decide.'),
      lessons: ['dependency-management', 'auto-configuration'],
    },
    config: {
      zone: 'write', x: 26, y: 130, w: 186, h: 62, icon: 'code', label: B('Configuration', 'Configuración'), sub: B('@Configuration, @Bean', '@Configuration, @Bean'), short: B('Configuration', 'Configuración'),
      what: B('The classes where you write recipes: each method with @Bean declares one bean, and the bean takes the name of the method.', 'Las clases donde escribís recetas: cada método con @Bean declara un bean, y el bean toma el nombre del método.'),
      not: B('An annotation does nothing by itself: somebody has to read it. If you create the class with new, they are common methods.', 'Una anotación no hace nada sola: alguien la tiene que leer. Si creás la clase con new, son métodos comunes.'),
      lessons: ['bean-methods', 'import-configuration'],
    },
    classes: {
      zone: 'write', x: 26, y: 216, w: 186, h: 62, icon: 'doc', label: B('Your classes', 'Tus clases'), sub: B('@Service, @Entity...', '@Service, @Entity...'), short: B('Classes', 'Clases'),
      what: B('The classes of the club. With a stereotype, such as @Service, component scanning finds them and each one is a bean. In their constructor they say what they need.', 'Las clases del club. Con un stereotype, como @Service, el component scanning las encuentra y cada una es un bean. En su constructor dicen qué necesitan.'),
      not: B('Not every class is a bean: a Fee marked with @Entity is an object that you create and hand to JPA.', 'No toda clase es un bean: una Fee marcada con @Entity es un objeto que creás vos y le das a JPA.'),
      lessons: ['component-scanning', 'autowired', 'jpa-with-boot'],
    },
    props: {
      zone: 'write', x: 26, y: 370, w: 186, h: 76, icon: 'list', label: B('Properties file', 'Archivo de propiedades'), sub: B('application.properties', 'application.properties'), short: B('Properties', 'Propiedades'),
      what: B('Keys with their value, outside the code: the fee, the port, the address of the database. Boot finds application.properties by its name, and one more file for each active profile.', 'Claves con su valor, afuera del código: la cuota, el puerto, la dirección de la base. Boot encuentra application.properties por su nombre, y un archivo más por cada perfil activo.'),
      not: B('It does not have the last word: an environment variable or an argument of the command line covers it.', 'No tiene la última palabra: una variable de entorno o un argumento de la línea de comandos lo tapan.'),
      lessons: ['external-properties', 'boot-properties'],
    },
    autoconf: {
      zone: 'start', x: 242, y: 42, w: 196, h: 66, icon: 'check', label: B('Auto-configuration', 'Auto-configuración'), sub: B('131 candidates, with conditions', '131 candidatas, con condiciones'), short: B('Auto-config.', 'Auto-config.'),
      what: B('The configuration classes that Spring Boot brings. Almost all of them have a condition, such as a library, a property, a bean that is there or one that is missing, and those declare their beans only if it is met.', 'Las clases de configuración que trae Spring Boot. Casi todas tienen una condición, como una biblioteca, una propiedad, un bean que está o uno que falta, y esas declaran sus beans solo si se cumple.'),
      not: B('It does not beat what you declare: Boot evaluates it after your configuration, and withdraws where there is already a bean of yours.', 'No le gana a lo que declarás vos: Boot la evalúa después de tu configuración, y se retira donde ya hay un bean tuyo.'),
      lessons: ['why-boot', 'auto-configuration', 'override-boot'],
    },
    definitions: {
      zone: 'start', x: 242, y: 130, w: 196, h: 60, icon: 'list', label: B('Definitions', 'Definiciones'), sub: B('one recipe per bean', 'una receta por bean'), short: B('Definitions', 'Definiciones'),
      holds: ['D'],
      what: B('What the context keeps before it creates anything: for each bean, how to make it, its scope and which method initializes it.', 'Lo que el contexto guarda antes de crear nada: para cada bean, cómo hacerlo, su scope y qué método lo inicializa.'),
      not: B('A definition is not a bean: you cannot call it.', 'Una definición no es un bean: no la podés llamar.'),
      lessons: ['bean-lifecycle', 'creation-order'],
    },
    postproc: {
      zone: 'start', x: 242, y: 216, w: 196, h: 60, icon: 'gear', label: B('Post processors', 'Post processors'), sub: B('of definitions, of beans', 'de definiciones, de beans'), short: B('Post proc.', 'Post proc.'),
      what: B('Two kinds of bean that work on the others. A BeanFactoryPostProcessor changes definitions, before the beans. A BeanPostProcessor receives each bean, before and after its initialization, and can return another object in its place.', 'Dos clases de bean que trabajan sobre los demás. Un BeanFactoryPostProcessor cambia definiciones, antes de los beans. Un BeanPostProcessor recibe cada bean, antes y después de su inicialización, y puede devolver otro objeto en su lugar.'),
      not: B('They do not take part in each call: they work at startup. What is left in the way of the calls is the proxy that one of them put there.', 'No participan en cada llamada: trabajan al arrancar. Lo que queda en el camino de las llamadas es el proxy que puso uno de ellos.'),
      lessons: ['post-processors', 'proxies'],
    },
    env: {
      zone: 'start', x: 242, y: 304, w: 196, h: 164, icon: 'layers', label: B('Environment', 'Environment'), sub: B('profiles, and a pile', 'los perfiles, y una pila'), short: B('Environment', 'Environment'),
      holds: ['V'],
      table: {
        rows: [['1', B('command line', 'línea de comandos')], ['2', B('system properties', 'propiedades del sistema')], ['3', B('environment variables', 'variables de entorno')], ['4', B('file of the profile', 'archivo del perfil')], ['5', 'application.properties']],
        label: B('The pile of property sources', 'La pila de fuentes de propiedades'), sub: B('five of the ones that Boot puts, from the top', 'cinco de las que pone Boot, desde arriba'),
        what: B('The places where a value can be, in the order in which they are asked. The search starts at the top and ends at the first source that has the key.', 'Los lugares donde puede estar un valor, en el orden en que se les pregunta. La búsqueda empieza por arriba y termina en la primera fuente que tiene la clave.'),
        not: B('They are not mixed: for each key, the value on top covers the ones below. They are not all of them either: without Boot, only system properties and environment variables are always there.', 'No se mezclan: para cada clave, el valor de arriba tapa a los de abajo. Tampoco son todas: sin Boot, siempre están solo las propiedades del sistema y las variables de entorno.'),
        lessons: ['external-properties', 'boot-properties'],
      },
      what: B('The object of the context that is asked for a value by its key. It keeps the property sources in a pile, and it knows which profiles are active.', 'El objeto del contexto al que se le pide un valor por su clave. Guarda las fuentes de propiedades en una pila, y sabe qué perfiles están activos.'),
      not: B('It does not tell a bean that a value changed: the bean received its own when it was created.', 'No le avisa a un bean que un valor cambió: el bean recibió el suyo cuando se creó.'),
      lessons: ['external-properties', 'profiles', 'boot-properties'],
    },
    beans: {
      zone: 'container', x: 482, y: 42, w: 408, h: 204, icon: 'boxes', label: B('The beans', 'Los beans'), sub: B('your objects, created and connected', 'tus objetos, creados y conectados'), short: B('Beans', 'Beans'),
      holds: ['B'],
      table: {
        head: [B('bean', 'bean'), B('scope', 'scope'), B('how many', 'cuántos')],
        rows: [
          ['feeService', 'singleton', B('one, created at startup', 'uno, creado al arrancar')],
          ['bookingService', 'singleton', B('one, created at startup', 'uno, creado al arrancar')],
          ['yearReport', 'singleton, @Lazy', B('one, when somebody asks', 'uno, cuando alguien lo pide')],
          ['bookingForm', 'prototype', B('a new one per request to the container', 'uno nuevo por cada pedido al contenedor')],
        ],
        label: B('How many of each', 'Cuántos de cada uno'), sub: B('the scope of a bean', 'el scope de un bean'),
        what: B('The scope is in the definition of each bean. With singleton, the one that you get if you say nothing, there is one object for each definition in each container. With prototype, a new one each time somebody asks for it.', 'El scope está en la definición de cada bean. Con singleton, el que te toca si no decís nada, hay un objeto por cada definición en cada contenedor. Con prototype, uno nuevo cada vez que alguien lo pide.'),
        not: B('A prototype injected into a singleton is not renewed on each call. And the container does not keep the prototypes: when it closes, it does not tell them.', 'Un prototype inyectado en un singleton no se renueva en cada llamada. Y el contenedor no se guarda los prototypes: cuando se cierra, no les avisa.'),
        lessons: ['scopes', 'creation-order'],
      },
      what: B('What the container created, connected and keeps: the services of the club, its controllers, the pieces that Boot declared. Whoever needs one receives it.', 'Lo que el contenedor creó, conectó y guarda: los servicios del club, sus controllers, las piezas que declaró Boot. Quien necesita uno lo recibe.'),
      not: B('An object that your code creates with new is not here: nobody injects anything into it, and nobody puts a proxy in front of it.', 'Un objeto que tu código crea con new no está acá: nadie le inyecta nada, y nadie le pone un proxy delante.'),
      lessons: ['who-creates-objects', 'bean-lifecycle', 'scopes'],
    },
    proxy: {
      zone: 'container', x: 482, y: 282, w: 408, h: 64, tone: 'add', icon: 'shield', label: B('The proxy', 'El proxy'), sub: B('another object in front of yours, with its same face', 'otro objeto delante del tuyo, con su misma cara'), short: B('Proxy', 'Proxy'),
      what: B('What the container keeps instead of your object when something has to be added to its calls: an advice, a transaction, a security rule. A JDK dynamic proxy implements its interface; a CGLIB proxy is a subclass.', 'Lo que el contenedor guarda en lugar de tu objeto cuando hay que agregarles algo a sus llamadas: un advice, una transacción, una regla de seguridad. Un JDK dynamic proxy implementa su interfaz; un CGLIB proxy es una subclase.'),
      not: B('It does not see the calls that an object makes to itself with this, nor the ones to an object created with new.', 'No ve las llamadas que un objeto se hace a sí mismo con this, ni las que van a un objeto creado con new.'),
      lessons: ['proxies', 'first-aspect', 'transactional', 'method-security'],
    },
    aspect: {
      zone: 'container', x: 482, y: 400, w: 186, h: 62, icon: 'code', tone: 'write', label: B('An aspect', 'Un aspect'), sub: B('pointcut and advice', 'pointcut y advice'), short: B('Aspect', 'Aspect'),
      what: B('A class of yours, with @Aspect, that is also a bean. The pointcut says at which methods; the advice, what runs there.', 'Una clase tuya, con @Aspect, que también es un bean. El pointcut dice en qué métodos; el advice, qué corre ahí.'),
      not: B('It does not watch your methods: the proxy runs it. Without somebody that applies aspects, @Aspect does nothing, and nobody warns.', 'No vigila tus métodos: lo corre el proxy. Sin alguien que aplique los aspects, @Aspect no hace nada, y nadie avisa.'),
      lessons: ['why-aop', 'first-aspect', 'pointcuts', 'advice-types'],
    },
    txmanager: {
      zone: 'container', x: 704, y: 400, w: 186, h: 62, icon: 'swap', tone: 'add', label: B('Transaction manager', 'Transaction manager'), sub: B('', ''), short: B('Tx manager', 'Tx manager'),
      what: B('The bean that opens, confirms and undoes transactions. The proxy asks it, following what @Transactional says.', 'El bean que abre, confirma y deshace transacciones. Se lo pide el proxy, según lo que dice @Transactional.'),
      not: B('It undoes only what was written in the database inside the transaction: not an email, nor a file.', 'Deshace solo lo que se escribió en la base adentro de la transacción: no un mail, ni un archivo.'),
      lessons: ['transactional', 'propagation', 'rollback'],
    },
    repo: {
      zone: 'data', x: 970, y: 42, w: 304, h: 56, icon: 'table', tone: 'write', label: B('Repository', 'Repositorio'), sub: B('save, findById, findByMemberId', 'save, findById, findByMemberId'), short: B('Repository', 'Repositorio'),
      what: B('The bean that talks to the database for the rest of the club. You write it with JdbcTemplate, or you write only an interface and Spring Data puts a proxy that implements it.', 'El bean que habla con la base por el resto del club. Lo escribís con JdbcTemplate, o escribís solo una interfaz y Spring Data pone un proxy que la implementa.'),
      not: B('It does not have connections in its code, nor does it know which database is behind.', 'No tiene conexiones en su código, ni sabe qué base hay detrás.'),
      lessons: ['jdbc-template', 'data-repositories'],
    },
    jdbc: {
      zone: 'data', x: 970, y: 122, w: 142, h: 50, icon: 'gear', tone: 'add', label: B('JdbcTemplate', 'JdbcTemplate'), sub: B('your SQL', 'tu SQL'), short: B('JdbcTemplate', 'JdbcTemplate'),
      what: B('A class of Spring that does what is the same in every query: asks for the connection, runs the SQL, goes over the rows, closes and translates the error.', 'Una clase de Spring que hace lo que es igual en cualquier consulta: pide la conexión, ejecuta el SQL, recorre las filas, cierra y traduce el error.'),
      not: B('It does not write or correct the SQL, and it does not keep a connection: it keeps the DataSource.', 'No escribe ni corrige el SQL, y no guarda una conexión: guarda el DataSource.'),
      lessons: ['jdbc-template', 'jdbc-callbacks', 'data-access-exceptions'],
    },
    em: {
      zone: 'data', x: 1122, y: 122, w: 152, h: 50, tone: 'add', label: B('EntityManager', 'EntityManager'), sub: B('JPA: your entities', 'JPA: tus entidades'), short: B('EntityManager', 'EntityManager'),
      what: B('The object of JPA that manages your entities during a transaction: it writes the SQL that saves them, searches for them and, before the commit, sends what changed.', 'El objeto de JPA que administra tus entidades durante una transacción: escribe el SQL que las guarda, las busca y, antes del commit, manda lo que cambió.'),
      not: B('It does not look at objects that it does not manage: a change made outside the transaction does not reach the row.', 'No mira los objetos que no administra: un cambio hecho afuera de la transacción no llega a la fila.'),
      lessons: ['jpa-with-boot'],
    },
    ds: {
      zone: 'data', x: 970, y: 198, w: 304, h: 50, icon: 'pool', tone: 'add', label: B('DataSource', 'DataSource'), sub: B('gives connections to whoever asks', 'da conexiones a quien se las pide'), short: B('DataSource', 'DataSource'),
      what: B('The bean that knows where the database is and gives a connection to whoever asks for one. The one that Boot declares is a pool: it lends connections that are already open.', 'El bean que sabe dónde está la base y le da una conexión a quien se la pide. El que declara Boot es un pool: presta conexiones que ya están abiertas.'),
      not: B('It is not the database, and it does not know what SQL is going to run.', 'No es la base, ni sabe qué SQL se va a ejecutar.'),
      lessons: ['jdbc-template', 'override-boot'],
    },
    db: {
      zone: 'data', x: 970, y: 274, w: 304, h: 198, icon: 'database', tone: 'plain', label: B('The database', 'La base de datos'), sub: B('H2, in memory', 'H2, en memoria'), short: B('Database', 'Base'),
      lanes: [
        { id: 'fee', name: 'FEE', title: B('the fees', 'las cuotas'), cells: [fee(1, 'Ana', 50), fee(2, 'Ana', 30), fee(3, 'Bruno', 50)],
          label: B('Table FEE', 'Tabla FEE'), sub: B('one row per fee', 'una fila por cuota'),
          what: B('The table of the fees, with example rows. The queries of the journeys read it, and saving a Fee adds a row to it. The rows are drawn from the start: a stop lights the one that it talks about.', 'La tabla de las cuotas, con filas de ejemplo. Las consultas de los recorridos la leen, y guardar una Fee le agrega una fila. Las filas están dibujadas desde el principio: una parada ilumina la suya.'),
          not: B('Its rows are not objects: somebody has to turn them into one.', 'Sus filas no son objetos: alguien las tiene que convertir.'), lessons: ['jdbc-callbacks', 'data-repositories'] },
        { id: 'charge', name: 'PAYMENT, AUDIT', title: B('one charge', 'un cobro'),
          cells: [
            written('PAYMENT', B('payment', 'pago'), B('The payment', 'El pago'), B('What a charge writes in its own transaction. Until the commit it can still be undone.', 'Lo que un cobro escribe en su propia transacción. Hasta el commit todavía se puede deshacer.'), B('If the transaction ends in a rollback, this row goes away.', 'Si la transacción termina en un rollback, esta fila se va.')),
            written('AUDIT', B('audit', 'auditoría'), B('The audit row', 'La fila de auditoría'), B('What the audit log writes about the same charge. With REQUIRES_NEW it has a transaction of its own, which ends before.', 'Lo que el registro de auditoría escribe sobre el mismo cobro. Con REQUIRES_NEW tiene su propia transacción, que termina antes.'), B('With REQUIRED it would share the ending of the payment, and it would be lost with it.', 'Con REQUIRED compartiría el final del pago, y se perdería con él.')),
          ],
          label: B('What one charge writes', 'Lo que escribe un cobro'), sub: B('two tables, two rows', 'dos tablas, dos filas'),
          what: B('A row in PAYMENT and another one in AUDIT, written by two beans during the same charge. They are drawn from the start; the journey of the transaction lights each one when it is written, and says which one stays.', 'Una fila en PAYMENT y otra en AUDIT, que escriben dos beans durante el mismo cobro. Están dibujadas desde el principio; el recorrido de la transacción ilumina cada una cuando se escribe, y dice cuál queda.'),
          not: B('That both were written does not mean that both are confirmed.', 'Que las dos se hayan escrito no quiere decir que estén confirmadas.'), lessons: ['propagation'] },
      ],
      what: B('Where the data of the club stay. In the lab it is H2, which runs inside the program and starts empty each time.', 'Donde quedan los datos del club. En el laboratorio es H2, que corre adentro del programa y arranca vacía cada vez.'),
      not: B('It does not know about beans or annotations. It is not the database of production either: a query that only another database understands is tested against that one.', 'No sabe de beans ni de anotaciones. Tampoco es la base de producción: una consulta que solo entiende otra base se prueba contra esa.'),
      lessons: ['jdbc-template', 'database-tests'],
    },
    client: {
      zone: 'web', x: 26, y: 614, w: 122, h: 84, icon: 'globe', tone: 'call', label: B('Client', 'Cliente'), sub: B('asks over HTTP', 'pide por HTTP'), short: B('Client', 'Cliente'),
      what: B('Who sends the request: a browser, or another program. A Java program of the club does it with RestTemplate, which turns the JSON of the response into an object.', 'Quien manda el request: un navegador, u otro programa. Un programa Java del club lo hace con RestTemplate, que convierte el JSON de la response en un objeto.'),
      not: B('It does not see the beans or the controller: only an address, a status code and a body.', 'No ve los beans ni el controller: solo una dirección, un código de estado y un cuerpo.'),
      lessons: ['rest-template'],
    },
    server: {
      zone: 'web', x: 172, y: 614, w: 122, h: 84, icon: 'server', label: B('Embedded server', 'Servidor embebido'), sub: B('Tomcat', 'Tomcat'), short: B('Server', 'Servidor'),
      what: B('The web server that starts with the application, in its same process. It listens on the port that server.port says, 8080 if nobody says it.', 'El servidor web que arranca con la aplicación, en su mismo proceso. Escucha en el puerto que dice server.port, el 8080 si nadie lo dice.'),
      not: B('It knows nothing about your controllers: it knows its filters and one servlet.', 'No sabe nada de tus controllers: conoce sus filtros y un servlet.'),
      lessons: ['web-application', 'override-boot'],
    },
    filters: {
      zone: 'web', x: 318, y: 596, w: 126, h: 120, icon: 'filter', label: B('Filter chain', 'Cadena de filtros'), short: B('Filters', 'Filtros'),
      holds: ['A'],
      table: { rows: [['1', B('who you are', 'quién sos')], ['2', B('what you may do', 'qué podés hacer')]] },
      what: B('The filters of Spring Security, in front of the DispatcherServlet and in a fixed order. First they find out who is calling; at the end, one decides whether they may go on.', 'Los filtros de Spring Security, delante del DispatcherServlet y con un orden fijo. Primero averiguan quién llama; al final, uno decide si puede seguir.'),
      not: B('It is there only if the application has the security starter. And it does not know whether the address exists: that comes after.', 'Está solo si la aplicación tiene el starter de seguridad. Y no sabe si la dirección existe: eso viene después.'),
      lessons: ['security-basics', 'authentication', 'authorize-requests'],
    },
    dispatcher: {
      zone: 'web', x: 468, y: 614, w: 176, h: 84, icon: 'route', label: B('DispatcherServlet', 'DispatcherServlet'), sub: B('one door for every address', 'una puerta para todas las direcciones'), short: B('Dispatcher', 'Dispatcher'),
      what: B('The only servlet that receives the requests. It asks who answers, has the method called through the HandlerAdapter, and sends back what comes out.', 'El único servlet que recibe los requests. Pregunta quién contesta, hace llamar al método por medio del HandlerAdapter, y manda de vuelta lo que sale.'),
      not: B('It knows nothing about members or bookings: it distributes the work.', 'No sabe nada de socios ni de reservas: reparte el trabajo.'),
      lessons: ['web-application', 'request-path'],
    },
    mapping: {
      zone: 'web', x: 468, y: 526, w: 176, h: 52, icon: 'list', label: B('HandlerMapping', 'HandlerMapping'), sub: B('address → method', 'dirección → método'), short: B('Mapping', 'Mapping'),
      what: B('The list that says which method answers each address and each verb. It is written at startup, from @GetMapping and the others.', 'La lista que dice qué método contesta cada dirección y cada verbo. Se escribe al arrancar, a partir de @GetMapping y las demás.'),
      not: B('It does not call the method: it answers which one it is, and its work ends there.', 'No llama al método: contesta cuál es, y su trabajo termina ahí.'),
      lessons: ['request-path', 'get-controller'],
    },
    converters: {
      zone: 'web', x: 468, y: 720, w: 176, h: 52, label: B('Message converters', 'Message converters'), sub: B('objects ↔ JSON', 'objetos ↔ JSON'), short: B('Converters', 'Converters'),
      what: B('They write as JSON the object that the method returned, and read the JSON of a body to give you an object. Which one works depends on the type and on the format that the request accepts.', 'Escriben como JSON el objeto que devolvió el método, y leen el JSON de un cuerpo para darte un objeto. Cuál trabaja depende del tipo y del formato que acepta el request.'),
      not: B('They do not choose the method. If none can write the format that was asked for, the response is a 406.', 'No eligen el método. Si ninguno sabe escribir el formato que se pidió, la response es un 406.'),
      lessons: ['request-path', 'other-verbs'],
    },
    controller: {
      zone: 'web', x: 670, y: 592, w: 168, h: 76, icon: 'code', tone: 'write', label: B('Controller', 'Controller'), sub: B('GET, POST, PUT, DELETE', 'GET, POST, PUT, DELETE'), short: B('Controller', 'Controller'),
      what: B('A bean of yours, with @RestController, whose methods answer addresses. It receives values that are already converted, calls the services and returns an object.', 'Un bean tuyo, con @RestController, cuyos métodos contestan direcciones. Recibe los valores ya convertidos, llama a los servicios y devuelve un objeto.'),
      not: B('It does not read the text of the request or write JSON. If the address or the user are not right, it may not even run.', 'No lee el texto del request ni escribe JSON. Si la dirección o el usuario no son los que tienen que ser, puede que ni corra.'),
      lessons: ['get-controller', 'other-verbs'],
    },
    test: {
      zone: 'look', x: 882, y: 526, w: 190, h: 62, icon: 'terminal', tone: 'call', label: B('Your test', 'Tu test'), sub: B('who calls', 'quien llama'), short: B('Test', 'Test'),
      what: B('The JUnit method that asks for a bean, calls it and compares what it received. In the application, whoever calls is another bean or a program.', 'El método de JUnit que pide un bean, lo llama y compara lo que recibió. En la aplicación, quien llama es otro bean o un programa.'),
      not: B('It is not a bean. Its fields with @Autowired are filled because SpringExtension asks for it.', 'No es un bean. Sus campos con @Autowired se llenan porque lo pide SpringExtension.'),
      lessons: ['junit-5', 'context-tests'],
    },
    cache: {
      zone: 'look', x: 1102, y: 526, w: 172, h: 62, icon: 'boxes', tone: 'add', label: B('Context cache', 'Caché de contextos'), sub: B('of the tests', 'de los tests'), short: B('Cache', 'Caché'),
      holds: ['K'],
      what: B('Where Spring keeps the contexts that the tests started. Two tests that ask for the same configuration share one context.', 'Donde Spring guarda los contextos que arrancaron los tests. Dos tests que piden la misma configuración comparten un contexto.'),
      not: B('It lasts what the run lasts: it is in the memory of one JVM. And it does not clean what a test left in a singleton.', 'Dura lo que dura la corrida: está en la memoria de una JVM. Y no limpia lo que un test dejó en un singleton.'),
      lessons: ['context-tests', 'test-profiles'],
    },
    actuator: {
      zone: 'look', x: 882, y: 622, w: 392, h: 142, icon: 'eye', tone: 'add', label: B('Actuator', 'Actuator'), sub: B('windows into the running application, under /actuator', 'ventanas a la aplicación andando, debajo de /actuator'), short: B('Actuator', 'Actuator'),
      table: {
        head: [B('endpoint', 'endpoint'), B('what it answers', 'qué contesta')],
        rows: [['health', B('is it well? One total for all its parts', '¿está bien? Un total de todas sus partes')], ['metrics', B('how many, how long', 'cuántas veces, cuánto tarda')], ['loggers', B('the level of the log, and it changes it', 'el nivel del log, y lo cambia')], ['beans, env', B('the container and the properties', 'el contenedor y las propiedades')]],
      },
      what: B('What the Actuator starter adds: endpoints that answer about the application itself. An endpoint answers over HTTP when it is enabled and exposed; at first, only health is exposed.', 'Lo que agrega el starter de Actuator: endpoints que contestan sobre la aplicación misma. Un endpoint contesta por HTTP cuando está habilitado y expuesto; de entrada, solo health está expuesto.'),
      not: B('To expose one is not to protect it: who may look is decided by the filter chain. And health does not fix anything: it answers when somebody asks.', 'Exponer uno no es protegerlo: quién puede mirar lo decide la cadena de filtros. Y health no arregla nada: contesta cuando alguien pregunta.'),
      lessons: ['actuator', 'secure-actuator', 'custom-metrics', 'health-indicators'],
    },
  };
  delete nodes.txmanager.sub;

  return {
    glossary,
    lupas: window.SPRING_LUPAS,
    config: {
      course: 'SPRING_COURSE',
      name: B('Spring from scratch', 'Spring desde cero'),
      langs: ['en', 'es'],
      themeKey: 'spring-course-theme',
      langKey: 'spring-course-language',
      home: 'index.html',
      items: B('What travels', 'Qué viaja'),
      item: B('Item', 'Elemento'),
      held: B('Where it lives', 'Dónde vive'),
      itemsIntro: B('Each letter rides on the dot when a journey carries it; "Where it lives" marks the pieces that keep them.', 'Cada letra va con el punto cuando un recorrido la lleva; «Dónde vive» marca las piezas que las guardan.'),
    },
    title: B('Big picture', 'Panorama'),
    subtitle: B('From the class that you write to the response that comes out', 'De la clase que escribís a la response que sale'),
    intro: [
      B('The application of the club, whole: what you write on the left, what Spring does with it at startup, the container in the centre, and around it the data, the web and what looks at the application.', 'La aplicación del club, entera: lo que escribís a la izquierda, lo que Spring hace con eso al arrancar, el contenedor en el centro, y alrededor los datos, la web y lo que mira la aplicación.'),
      B('There are two moments. When starting, the context is built. When calling, a call goes through what Spring put in front. And there is an ending: the context closes. Each journey says in which one it happens.', 'Hay dos momentos. Al arrancar, el contexto se arma. Al llamar, una llamada atraviesa lo que Spring puso delante. Y hay un final: el contexto se cierra. Cada recorrido dice en cuál ocurre.'),
      B('Pick a journey: the dot goes from piece to piece and each stop says what happens there, which lesson explains it and how to see it. Click any piece, any area, any row or any table for its card.', 'Elegí un recorrido: el punto va de pieza en pieza y cada parada dice qué pasa ahí, qué lección lo explica y cómo verlo. Hacé clic en cualquier pieza, zona, fila o tabla para ver su ficha.'),
    ],
    tags: {
      lab: { label: B('Lab', 'Laboratorio'), text: B('An experiment of the lab of that lesson shows it: the line is at the bottom of the panel, and runs from the folder labs of the kit.', 'Lo muestra un experimento del laboratorio de esa lección: la línea está al pie del panel, y se corre desde la carpeta labs del kit.') },
      model: { label: B('In the drawing', 'En el dibujo'), text: B('The drawing of that lesson shows it, step by step.', 'Lo muestra el dibujo de esa lección, paso a paso.') },
    },
    legend: {
      edges: {
        call: B('a call, or something that is given to another piece, in the direction of the arrow', 'una llamada, o algo que se le da a otra pieza, en el sentido de la flecha'),
        read: B('looks at it, or asks it', 'la mira, o le pregunta'),
      },
      tones: {
        write: B('orange: what you write', 'naranja: lo que escribís'),
        keep: B('green: what the container keeps', 'verde: lo que el contenedor guarda'),
        call: B('purple: who calls', 'violeta: quien llama'),
        add: B('blue: what Spring adds and decides', 'azul: lo que Spring agrega y decide'),
        plain: B('grey: what is not of Spring', 'gris: lo que no es de Spring'),
      },
      stamps: { ok: B('it went well', 'salió bien'), deny: B('it failed, or was stopped', 'falló, o se frenó'), info: B('only notes', 'solo anota') },
      short: { title: B('Reading the picture', 'Cómo leer el dibujo'), call: B('calls, gives', 'llama, da'), read: B('looks, asks', 'mira, pregunta') },
    },
    scene: { w: 1300, h: 790 },
    // Every zone has a card, like a piece: what it is, what it does not do, and lessons.
    zones: [
      { id: 'write', tone: 'write', x: 12, y: 12, w: 214, h: 468, label: B('What you write', 'Lo que escribís'),
        what: B('The part of the club: the classes, the recipes, the values that change from one place to another and the list of libraries. Everything else in the picture reads it.', 'La parte del club: las clases, las recetas, los valores que cambian de un lugar a otro y la lista de bibliotecas. Todo lo demás del dibujo la lee.'),
        not: B('None of this runs by itself: until a context starts, they are classes and files.', 'Nada de esto anda solo: hasta que arranca un contexto, son clases y archivos.'),
        lessons: ['who-creates-objects', 'bean-methods', 'component-scanning'] },
      { id: 'start', tone: 'add', x: 232, y: 12, w: 216, h: 468, label: B('The startup', 'El arranque'),
        what: B('What Spring does with your code once, when the context starts: it gathers the definitions, decides which auto-configurations apply, finds the values and prepares each bean.', 'Lo que Spring hace con tu código una vez, cuando arranca el contexto: junta las definiciones, decide qué auto-configuraciones se aplican, encuentra los valores y prepara cada bean.'),
        not: B('It does not happen again on each call. If a bean cannot be created here, the context does not start.', 'No se repite en cada llamada. Si un bean no se puede crear acá, el contexto no arranca.'),
        lessons: ['bean-lifecycle', 'post-processors', 'auto-configuration'] },
      { id: 'container', tone: 'keep', x: 470, y: 12, w: 434, h: 468, label: B('The container', 'El contenedor'), note: B('ApplicationContext', 'ApplicationContext'),
        what: B('The object that creates your beans, connects them and keeps them while the application runs. The calls between beans go through the proxies that it keeps.', 'El objeto que crea tus beans, los conecta y los guarda mientras corre la aplicación. Las llamadas entre beans pasan por los proxies que guarda.'),
        not: B('It is not Docker, nor a server: it is an object inside your program. And it does not know the objects that you create with new.', 'No es Docker, ni un servidor: es un objeto adentro de tu programa. Y no conoce los objetos que creás con new.'),
        lessons: ['who-creates-objects', 'get-bean', 'proxies'] },
      { id: 'data', x: 956, y: 12, w: 332, h: 468, label: B('The data', 'Los datos'),
        what: B('The way to the database: the repository, which says what the club wants; JdbcTemplate or the EntityManager, which know how to ask for it; the DataSource, which gives the connection; and the database.', 'El camino a la base: el repositorio, que dice qué quiere el club; JdbcTemplate o el EntityManager, que saben cómo pedirlo; el DataSource, que da la conexión; y la base.'),
        not: B('All of them except the database are beans too: they are drawn apart to see the way, and they live in the container.', 'Menos la base, todos son beans también: están dibujados aparte para ver el camino, y viven en el contenedor.'),
        lessons: ['jdbc-template', 'jpa-with-boot', 'data-repositories'] },
      { id: 'web', tone: 'add', x: 12, y: 496, w: 840, h: 282, label: B('The web', 'La web'),
        what: B('The way of a request, from left to right: the server receives it, the filters let it go on or stop it, the DispatcherServlet finds the method that answers, and a converter writes what it returned.', 'El camino de un request, de izquierda a derecha: el servidor lo recibe, los filtros lo dejan seguir o lo frenan, el DispatcherServlet encuentra el método que contesta, y un conversor escribe lo que devolvió.'),
        not: B('It is there only in a web application. The rest of the picture works the same without it.', 'Está solo en una aplicación web. El resto del dibujo funciona igual sin ella.'),
        lessons: ['web-application', 'request-path', 'security-basics'] },
      { id: 'look', x: 868, y: 496, w: 420, h: 282, labelDx: 76, label: B('Test and look', 'Probar y mirar'),
        what: B('What comes to the application from outside to know whether it is well: the tests, which start a context and call its beans, and Actuator, which answers while it runs.', 'Lo que llega a la aplicación desde afuera para saber si está bien: los tests, que arrancan un contexto y llaman a sus beans, y Actuator, que contesta mientras corre.'),
        not: B('A test does not prove more than what it calls, and Actuator does not know more than what its endpoints look at.', 'Un test no prueba más que lo que llama, y Actuator no sabe más que lo que miran sus endpoints.'),
        lessons: ['context-tests', 'spring-boot-test', 'actuator', 'capstone'] },
    ],
    nodes,
    edges: [
      { from: 'pom', to: 'autoconf', kind: 'call' },
      { from: 'config', to: 'definitions', kind: 'call' },
      { from: 'classes', to: 'definitions', kind: 'call', points: [[227, 247], [227, 178]] },
      { from: 'props', to: 'env', kind: 'call' },
      { from: 'autoconf', to: 'definitions', kind: 'call' },
      { from: 'autoconf', to: 'env', kind: 'read', points: [[234, 92], [234, 322]] },
      { from: 'postproc', to: 'definitions', kind: 'call' },
      { from: 'definitions', to: 'beans', kind: 'call' },
      { from: 'postproc', to: 'beans', kind: 'call' },
      { from: 'postproc', to: 'proxy', kind: 'call', points: [[453, 262], [453, 314]] },
      { from: 'env', to: 'beans', kind: 'call', points: [[463, 386], [463, 190]] },
      { from: 'proxy', to: 'beans', kind: 'call' },
      { from: 'proxy', to: 'aspect', kind: 'call' },
      { from: 'proxy', to: 'txmanager', kind: 'call' },
      { from: 'txmanager', to: 'ds', kind: 'call', points: [[912, 431], [912, 236]] },
      { from: 'beans', to: 'repo', kind: 'call' },
      { from: 'beans', to: 'jdbc', kind: 'call' },
      { from: 'repo', to: 'jdbc', kind: 'call' },
      { from: 'repo', to: 'em', kind: 'call' },
      { from: 'jdbc', to: 'ds', kind: 'call' },
      { from: 'em', to: 'ds', kind: 'call' },
      { from: 'ds', to: 'db', kind: 'call' },
      { from: 'client', to: 'server', kind: 'call' },
      { from: 'server', to: 'filters', kind: 'call' },
      { from: 'filters', to: 'dispatcher', kind: 'call' },
      { from: 'dispatcher', to: 'mapping', kind: 'read' },
      { from: 'dispatcher', to: 'controller', kind: 'call' },
      { from: 'dispatcher', to: 'converters', kind: 'call' },
      { from: 'dispatcher', to: 'actuator', kind: 'call', points: [[750, 685]] },
      { from: 'controller', to: 'proxy', kind: 'call', points: [[686, 530]] },
      { from: 'test', to: 'proxy', kind: 'call', points: [[921, 470], [921, 326]] },
      { from: 'test', to: 'beans', kind: 'call', points: [[930, 470], [930, 166]] },
      { from: 'test', to: 'repo', kind: 'call', points: [[939, 470], [939, 88]] },
      { from: 'test', to: 'cache', kind: 'read' },
      { from: 'actuator', to: 'beans', kind: 'read', points: [[1087, 488], [948, 488], [948, 188]] },
    ],
    items: {
      D: {
        letter: 'D', color: 'c3', name: B('Bean definition', 'Definición de un bean'),
        what: B('The recipe of a bean: how to create it, its scope and which method initializes it.', 'La receta de un bean: cómo crearlo, su scope y qué método lo inicializa.'),
        from: B('A @Bean method, an annotated class or an auto-configuration.', 'Un método @Bean, una clase anotada o una auto-configuración.'), to: B('The bean that the container creates from it.', 'El bean que el contenedor crea con ella.'), lessons: ['bean-lifecycle'],
      },
      B: {
        letter: 'B', color: 'c2', name: B('Bean', 'Bean'),
        what: B('An object that the container created, connected and keeps, or gave to whoever asked for it.', 'Un objeto que el contenedor creó, conectó y guarda, o le dio a quien se lo pidió.'),
        from: B('Its definition.', 'Su definición.'), to: B('The constructors, setters and fields that ask for it.', 'Los constructores, setters y campos que lo piden.'), lessons: ['who-creates-objects'],
      },
      V: {
        letter: 'V', color: 'c7', name: B('Value of a property', 'Valor de una propiedad'),
        what: B('The text that a key has, such as fee.amount: it is converted to the type of whoever receives it.', 'El texto que tiene una clave, como fee.amount: se convierte al tipo de quien lo recibe.'),
        from: B('The first source of the pile that has the key.', 'La primera fuente de la pila que tiene la clave.'), to: B('A @Value, a @ConfigurationProperties object or a condition.', 'Un @Value, un objeto con @ConfigurationProperties o una condición.'), lessons: ['external-properties'],
      },
      C: {
        letter: 'C', color: 'c4', name: B('Call', 'Llamada'),
        what: B('A call to a method of a bean, such as pay or charge, with its parameters.', 'Una llamada a un método de un bean, como pay o charge, con sus parámetros.'),
        from: B('A test, a controller or another bean.', 'Un test, un controller u otro bean.'), to: B('Your object, if nothing in the way stops it.', 'Tu objeto, si nada en el camino la frena.'), lessons: ['proxies'],
      },
      T: {
        letter: 'T', color: 'c1', name: B('Transaction', 'Transacción'),
        what: B('A group of writes that has one ending: all confirmed or all undone.', 'Un grupo de escrituras que tiene un solo final: todas confirmadas o todas deshechas.'),
        from: B('The transaction manager, when the proxy asks for it.', 'El transaction manager, cuando se lo pide el proxy.'), to: B('A commit or a rollback.', 'Un commit o un rollback.'), lessons: ['transactional'],
      },
      S: {
        letter: 'S', color: 'c8', name: B('SQL and its rows', 'El SQL y sus filas'),
        what: B('The statement that goes to the database, and the rows that come back.', 'La sentencia que va a la base, y las filas que vuelven.'),
        from: B('Your repository, or JPA, which writes it for you.', 'Tu repositorio, o JPA, que la escribe por vos.'), to: B('Objects of Java, or a number of rows.', 'Objetos de Java, o una cantidad de filas.'), lessons: ['jdbc-template'],
      },
      R: {
        letter: 'R', color: 'c4', name: B('Request', 'Request'),
        what: B('What a client asks for over HTTP: a verb, an address, headers and, sometimes, a body.', 'Lo que un cliente pide por HTTP: un verbo, una dirección, cabeceras y, a veces, un cuerpo.'),
        from: B('The client.', 'El cliente.'), to: B('The method of the controller, or whoever stops it before.', 'El método del controller, o quien lo frena antes.'), lessons: ['request-path'],
      },
      P: {
        letter: 'P', color: 'c6', name: B('Response', 'Response'),
        what: B('What goes back to the client: a status code, headers and, sometimes, a body.', 'Lo que vuelve al cliente: un código de estado, cabeceras y, a veces, un cuerpo.'),
        from: B('What your method returned, written by a converter; or a filter, if the request did not get in.', 'Lo que devolvió tu método, escrito por un conversor; o un filtro, si el request no entró.'), to: B('The client.', 'El cliente.'), lessons: ['request-path'],
      },
      A: {
        letter: 'A', color: 'c1', name: B('Authentication', 'Authentication'),
        what: B('The note that says who is calling and what was granted to them, such as ROLE_TREASURER.', 'La nota que dice quién llama y qué se le concedió, como ROLE_TREASURER.'),
        from: B('The filter that compared the user and the password.', 'El filtro que comparó el usuario y la contraseña.'), to: B('The SecurityContext of the thread, until the request ends.', 'El SecurityContext del hilo, hasta que termina el request.'), lessons: ['security-basics'],
      },
      X: {
        letter: 'X', color: 'c5', name: B('Exception', 'Excepción'),
        what: B('What comes out when something fails or is not allowed.', 'Lo que sale cuando algo falla o no se permite.'),
        from: B('Your method, the database, or a rule.', 'Tu método, la base, o una regla.'), to: B('Whoever called, or the first one on the way that knows what to do with it.', 'Quien llamó, o el primero en el camino que sabe qué hacer con ella.'), lessons: ['data-access-exceptions', 'rollback'],
      },
      K: {
        letter: 'K', color: 'c2', name: B('Context', 'Contexto'),
        what: B('A whole container, with its beans, started for a test and kept for the next one.', 'Un contenedor entero, con sus beans, arrancado para un test y guardado para el próximo.'),
        from: B('The first test that asks for that configuration.', 'El primer test que pide esa configuración.'), to: B('The tests that ask for the same one; it closes when the run ends or when a test marks it as dirty.', 'Los tests que piden la misma; se cierra cuando termina la corrida o cuando un test lo marca como sucio.'), lessons: ['context-tests'],
      },
    },
    journeys: [
      {
        id: 'A', title: B('A context starts', 'Arranca un contexto'), summary: B('When starting: from the classes to the beans ready', 'Al arrancar: de las clases a los beans listos'),
        outcome: B('First all the definitions, then the beans one by one, each one finished before it is handed out. When the context is ready, all that is left is to call them.', 'Primero todas las definiciones, después los beans de a uno, cada uno terminado antes de que se lo entregue. Cuando el contexto está listo, solo queda llamarlos.'),
        stops: [
          S('config', 'bean-methods', 'listNames', 'You wrote the recipes: a class with @Configuration, and one method with @Bean for each bean. The bean takes the name of its method.', 'Vos escribiste las recetas: una clase con @Configuration, y un método con @Bean por cada bean. El bean toma el nombre de su método.', { detail: B('Classes marked with a stereotype, such as @Service, arrive here too: component scanning finds them.', 'Las clases marcadas con un stereotype, como @Service, también llegan acá: las encuentra el component scanning.') }),
          S('definitions', 'bean-lifecycle', 'definitionsFirst', 'The context reads your class and keeps one definition for each method: how to make the bean, its scope, what initializes it. There is still no object.', 'El contexto lee tu clase y guarda una definición por cada método: cómo hacer el bean, su scope, qué lo inicializa. Todavía no hay ningún objeto.', { carries: ['D'], lupa: ['life-cycle', 0] }),
          S('postproc', 'post-processors', 'changeDefinition', 'With all the definitions loaded, it calls each BeanFactoryPostProcessor. It can read them and change them, and it is in time: no bean of the club exists yet.', 'Con todas las definiciones cargadas, llama a cada BeanFactoryPostProcessor. Las puede leer y cambiar, y llega a tiempo: todavía no existe ningún bean del club.', { carries: ['D'], lupa: ['life-cycle', 1], detail: B('In the experiment, one writes 15 in the definition of feeService. The class did not change, and the bean is born with 15.', 'En el experimento, uno escribe 15 en la definición de feeService. La clase no cambió, y el bean nace con 15.') }),
          S('beans', 'creation-order', 'startupOrder', 'Now it creates the singletons, one by one. What a bean asks for is created before it, wherever its recipe is written.', 'Ahora crea los singletons, de a uno. Lo que un bean pide se crea antes que él, esté donde esté escrita su receta.', { via: ['definitions'], carries: ['B'], detail: B('If nobody asks for it, the order can be said: @DependsOn names a bean that goes first, and @Lazy leaves one for when somebody asks for it.', 'Si nadie lo pide, el orden se puede decir: @DependsOn nombra un bean que va primero, y @Lazy deja uno para cuando alguien lo pida.') }),
          S('beans', 'bean-lifecycle', 'createdInOrder', 'Each one goes through the same steps: its constructor runs, it receives what it asked for, and only then it is initialized.', 'Cada uno pasa por los mismos pasos: corre su constructor, recibe lo que pidió, y recién entonces se inicializa.', { carries: ['B'], lupa: ['life-cycle', 2] }),
          S('postproc', 'post-processors', 'beforeAndAfter', 'Around the initialization, the bean goes twice through each BeanPostProcessor: once before and once after.', 'Alrededor de la inicialización, el bean pasa dos veces por cada BeanPostProcessor: una antes y otra después.', { carries: ['B'], lupa: ['life-cycle', 3] }),
          S('proxy', 'post-processors', 'wrapped', 'What the second pass returns is what the container keeps. It can be the same object, or another one with yours inside: that is how a proxy arrives.', 'Lo que devuelve la segunda pasada es lo que guarda el contenedor. Puede ser el mismo objeto, u otro con el tuyo adentro: así llega un proxy.', { carries: ['B'], stamp: info('another object', 'otro objeto') }),
          S('beans', 'bean-lifecycle', 'wholeLine', 'The context is ready. Every singleton that is not lazy is created, connected and initialized. If one had failed, the context would not have started.', 'El contexto está listo. Cada singleton que no es lazy está creado, conectado e inicializado. Si uno hubiera fallado, el contexto no habría arrancado.', { stamp: ok('ready', 'listo'), lupa: ['life-cycle', 4] }),
        ],
      },
      {
        id: 'B', title: B('Where a value comes from', 'De dónde sale un valor'), summary: B('When starting: a key, a pile of sources, a bean', 'Al arrancar: una clave, una pila de fuentes, un bean'),
        outcome: B('The code has the key; the value comes from the highest source that has it. That is how the same program starts on each machine with its own values.', 'El código tiene la clave; el valor sale de la fuente más alta que la tiene. Así el mismo programa arranca en cada máquina con sus valores.'),
        stops: [
          S('beans', 'external-properties', 'fromFile', 'To create feeService the container needs an amount. The code only says the key, in @Value: fee.amount.', 'Para crear feeService, el contenedor necesita un importe. El código dice solo la clave, en @Value: fee.amount.'),
          S('env', 'external-properties', 'searchOrder', 'The one that answers is the Environment. It keeps its sources in a pile, asks from the top, and stops at the first one that has the key.', 'El que contesta es el Environment. Guarda sus fuentes en una pila, pregunta desde arriba, y se detiene en la primera que tiene la clave.', { lupa: ['environment', 0] }),
          S('props', 'boot-properties', 'fromFile', 'The value is in a file. Without Boot, you name it with @PropertySource. With Boot, nobody names it: it looks for application.properties at startup and adds it to the pile.', 'El valor está en un archivo. Sin Boot, lo nombrás con @PropertySource. Con Boot no lo nombra nadie: busca application.properties al arrancar y lo suma a la pila.', { carries: ['V'], stamp: info('20') }),
          S('env', 'profiles', 'fromProperty', 'Which profile is active can also be said from outside, with one more property: spring.profiles.active. A class or a method with @Profile goes in only if its profile is active.', 'Qué perfil está activo también se puede decir desde afuera, con una propiedad más: spring.profiles.active. Una clase o un método con @Profile entra solo si su perfil está activo.', { detail: B('It is decided once, at startup. If nobody says any, the active one is default.', 'Se decide una sola vez, al arrancar. Si nadie dice ninguno, el activo es default.') }),
          S('props', 'boot-properties', 'profileFile', 'With the profile summer, Boot adds another file, application-summer.properties, on top of the first one. The amount comes from it; what is only in the other one still comes from there.', 'Con el perfil summer, Boot suma otro archivo, application-summer.properties, arriba del primero. El importe sale de él; lo que está solo en el otro sigue saliendo de ahí.', { carries: ['V'], stamp: info('15'), lupa: ['environment', 1] }),
          S('env', 'boot-properties', 'fourPlaces', 'The same key can be in four places at once. The argument of the command line is on top of all, so it answers: 35.', 'La misma clave puede estar en cuatro lugares a la vez. El argumento de la línea de comandos está arriba de todo, así que contesta él: 35.', { carries: ['V'], stamp: ok('35'), lupa: ['environment', 2] }),
          S('beans', 'external-properties', 'systemPropertyWins', 'The bean receives its value when it is created, already converted to its type, and keeps that one. If the source changes later, it does not find out.', 'El bean recibe su valor cuando se crea, ya convertido a su tipo, y se queda con ese. Si la fuente cambia después, no se entera.', { carries: ['V'], lupa: ['environment', 3], detail: B('This experiment has no Boot, and the value that wins is a system property: 25. The rule of the pile is the same.', 'Este experimento no tiene Boot, y el valor que gana es una propiedad del sistema: 25. La regla de la pila es la misma.') }),
          S('beans', 'boot-properties', 'groupOfProperties', 'With Boot, a group of keys can go to one object: @ConfigurationProperties says the prefix, and each field takes its value. That object is a bean, and others ask for it.', 'Con Boot, un grupo de claves puede ir a un objeto: @ConfigurationProperties dice el prefijo, y cada campo toma su valor. Ese objeto es un bean, y otros lo piden.', { carries: ['B'] }),
        ],
      },
      {
        id: 'C', title: B('An injection point chooses its bean', 'Un punto de inyección elige su bean'), summary: B('When starting: the type, the qualifier, the preferred one, the name', 'Al arrancar: el tipo, el calificador, el preferido, el nombre'),
        outcome: B('It looks by type. If several are left, the qualifier goes first, then the preferred one decides, and the name comes last. If that does not leave one, the context does not start.', 'Busca por tipo. Si quedan varios, el calificador va primero, después decide el preferido, y el nombre va último. Si con eso no queda uno, el contexto no arranca.'),
        stops: [
          S('classes', 'autowired', 'threeDoors', 'A class says what it needs in one of three places: its constructor, a setter or a field with @Autowired. Each one is an injection point.', 'Una clase dice qué necesita en uno de tres lugares: su constructor, un setter o un campo con @Autowired. Cada uno es un punto de inyección.'),
          S('beans', 'autowired', 'noCandidate', 'The container looks for a bean of that type. If there is none, the context does not start, and the exception names the type that is missing.', 'El contenedor busca un bean de ese tipo. Si no hay ninguno, el contexto no arranca, y la excepción nombra el tipo que falta.', { via: ['definitions'], carries: ['X'], stamp: deny('none', 'ninguno'), detail: B('Unless you say that it may be missing: a setter with required = false, or a parameter of type Optional.', 'Salvo que digas que puede faltar: un setter con required = false, o un parámetro de tipo Optional.') }),
          S('beans', 'two-candidates', 'twoCandidates', 'The club collects by card and in cash: two beans of the type PaymentChannel. FeeService asks for one and does not say which. It does not start either.', 'El club cobra con tarjeta y en efectivo: dos beans del tipo PaymentChannel. FeeService pide uno y no dice cuál. Tampoco arranca.', { carries: ['X'], stamp: deny('found 2', 'encontró 2') }),
          S('classes', 'two-candidates', 'withQualifier', 'Whoever asks can say it: @Qualifier, on the parameter, leaves out the candidates that do not have that qualifier. A bean without one answers to its name.', 'Lo puede decir quien pide: @Qualifier, en el parámetro, deja afuera a los candidatos que no tienen ese calificador. Un bean sin uno responde a su nombre.', { via: ['definitions'], stamp: ok('cash', 'efectivo') }),
          S('config', 'two-candidates', 'withPrimary', 'Or the configuration can have a preferred one: with @Primary in the recipe of the card, everybody who did not use a qualifier receives the card.', 'O la configuración puede tener un preferido: con @Primary en la receta de la tarjeta, todos los que no usaron un calificador reciben la tarjeta.', { via: ['definitions'], stamp: ok('card', 'tarjeta') }),
          S('classes', 'two-candidates', 'byName', 'And if nothing else decided, the container compares names: a parameter called cashChannel receives the bean cashChannel. It is the last thing that is looked at.', 'Y si ninguna otra cosa decidió, el contenedor compara nombres: un parámetro que se llama cashChannel recibe el bean cashChannel. Es lo último que se mira.', { via: ['definitions'], stamp: info('the last one', 'lo último') }),
          S('beans', 'two-candidates', 'primaryAndQualifier', 'One candidate is left, and the container gives it. With a preferred one and a qualifier at once, the qualifier wins: it leaves the others out first.', 'Queda un candidato, y el contenedor lo da. Con un preferido y un calificador a la vez, gana el calificador: primero deja afuera a los otros.', { via: ['definitions'], carries: ['B'], stamp: ok('injected', 'inyectado') }),
        ],
      },
      {
        id: 'D', title: B('A call goes through a proxy', 'Una llamada pasa por un proxy'), summary: B('When calling: proxy, aspect, your object, and back', 'Al llamar: proxy, aspect, tu objeto, y la vuelta'),
        outcome: B('The one that adds is the proxy, on the way to your object and on the way back. A call that takes another way does not find it, and nothing warns.', 'El que agrega es el proxy, en el camino a tu objeto y en la vuelta. Una llamada que va por otro camino no lo encuentra, y nada avisa.'),
        stops: [
          S('test', 'proxies', 'jdkProxy', 'A test asks for feeService and calls pay. It believes that it has your object, and it has a proxy: a post processor put it there at startup.', 'Un test pide feeService y llama a pay. Cree que tiene tu objeto, y tiene un proxy: lo puso un post processor al arrancar.', { carries: ['C'], lupa: ['proxy', 0], detail: B('Without Boot, if the class has an interface, the proxy implements that interface; if it has none, it is a subclass. With Boot, by default, it is a subclass also when there is an interface.', 'Sin Boot, si la clase tiene una interfaz, el proxy implementa esa interfaz; si no tiene, es una subclase. Con Boot, por defecto, es una subclase también cuando hay interfaz.') }),
          S('proxy', 'proxies', 'byHand', 'The call reaches the proxy first. It runs what it was told to add, and then it lets the call go on.', 'La llamada llega primero al proxy. Corre lo que le dijeron que agregue, y después deja seguir la llamada.', { carries: ['C'], lupa: ['proxy', 2] }),
          S('aspect', 'pointcuts', 'byName', 'At which calls? The pointcut expression says it: it describes the signature of the methods that it reaches.', '¿En qué llamadas? Lo dice la pointcut expression: describe la firma de los métodos que alcanza.', { carries: ['C'], lupa: ['pointcut', 0], detail: B('Spring already compared it with each bean at startup: where it reached no method, it put no proxy.', 'Spring ya la comparó con cada bean al arrancar: donde no alcanzaba ningún método, no puso un proxy.') }),
          S('aspect', 'advice-types', 'normalReturn', 'What runs is the advice. @Around wraps everything else, and proceed() lets the call go on; @Before runs just before the method.', 'Lo que corre es el advice. @Around envuelve todo lo demás, y proceed() deja seguir la llamada; @Before corre justo antes del método.', { carries: ['C'], detail: B('If an @Around does not call proceed(), the method does not run, and nobody warns.', 'Si un @Around no llama a proceed(), el método no corre, y nadie avisa.') }),
          S('beans', 'first-aspect', 'aspectApplied', 'The call arrives at your object, which collects the fee. In its class there is not one line about the aspect.', 'La llamada llega a tu objeto, que cobra la cuota. En su clase no hay ni una línea sobre el aspect.', { via: ['proxy'], carries: ['C'], stamp: ok('paid', 'pagó') }),
          S('aspect', 'advice-types', 'withException', 'On the way back, @AfterReturning runs if the method returned, @AfterThrowing if it threw an exception, and @After in both cases.', 'A la vuelta, @AfterReturning corre si el método devolvió, @AfterThrowing si lanzó una excepción, y @After en los dos casos.', { via: ['proxy'], detail: B('@AfterThrowing sees the exception and does not stop it. Only an @Around can catch it.', '@AfterThrowing ve la excepción y no la frena. Solo un @Around la puede atrapar.') }),
          S('test', 'advice-types', 'aroundChanges', 'The test receives what @Around returned: the same thing that came out of proceed(), or another one.', 'El test recibe lo que devolvió @Around: lo mismo que salió de proceed(), u otra cosa.', { via: ['proxy'] }),
          S('beans', 'proxies', 'selfCall', 'And if your method calls this.pay? That call leaves your object and returns to it without touching the proxy. Nothing is added, and nothing fails.', '¿Y si tu método llama a this.pay? Esa llamada sale de tu objeto y vuelve a él sin tocar el proxy. No se agrega nada, y no falla nada.', { via: ['proxy'], carries: ['C'], stamp: deny('without proxy', 'sin proxy'), lupa: ['proxy', 3] }),
        ],
      },
      {
        id: 'E', title: B('A query with JdbcTemplate', 'Una consulta con JdbcTemplate'), summary: B('When calling: the SQL is yours, the rest is not', 'Al llamar: el SQL es tuyo, el resto no'),
        outcome: B('You wrote the SQL and what to do with each row. The connection was taken and returned, and the error was translated, without a line of yours.', 'Vos escribiste el SQL y qué hacer con cada fila. La conexión se tomó y se devolvió, y el error se tradujo, sin una línea tuya.'),
        stops: [
          S('test', 'jdbc-template', 'oneValue', 'Somebody asks the repository for some data of the club: here, a test.', 'Alguien le pide al repositorio un dato del club: acá, un test.', { carries: ['C'] }),
          S('repo', 'jdbc-template', 'sameQuery', 'The repository says only what belongs to it: the SQL, what it expects back, and the values that go in the place of each ?.', 'El repositorio dice solo lo que es suyo: el SQL, qué espera de vuelta, y los valores que van en el lugar de cada ?.', { carries: ['S'], detail: B('With the ?, the value travels apart from the SQL: it cannot change what the query asks for.', 'Con el ?, el valor viaja aparte del SQL: no puede cambiar lo que pide la consulta.') }),
          S('ds', 'jdbc-template', 'connections', 'Only now does JdbcTemplate ask the DataSource for a connection. It did not keep any: it takes one for this operation.', 'Recién ahora JdbcTemplate le pide una conexión al DataSource. No se había guardado ninguna: toma una para esta operación.', { via: ['jdbc'], carries: ['S'], stamp: info('taken', 'tomada') }),
          S('db', 'jdbc-callbacks', 'oneObjectPerRow', 'The database runs the SQL and answers with rows.', 'La base ejecuta el SQL y contesta con filas.', { lane: 0, cell: false, carries: ['S'] }),
          S('jdbc', 'jdbc-callbacks', 'howManyCalls', 'JdbcTemplate goes over the rows and calls your callback. A RowMapper receives one row and returns one object; a ResultSetExtractor receives the whole result, once.', 'JdbcTemplate recorre las filas y llama a tu callback. Un RowMapper recibe una fila y devuelve un objeto; un ResultSetExtractor recibe el resultado entero, una vez.', { via: ['ds'], carries: ['S'] }),
          S('ds', 'jdbc-template', 'failedQuery', 'Before giving you the answer, it returns the connection. It does the same when the query fails.', 'Antes de darte la respuesta, devuelve la conexión. Hace lo mismo cuando la consulta falla.', { stamp: ok('returned', 'devuelta'), detail: B('It is like this with a query on its own. Inside a transaction, several operations share one connection until it ends.', 'Es así con una consulta suelta. Adentro de una transacción, varias operaciones comparten una conexión hasta que termina.') }),
          S('jdbc', 'data-access-exceptions', 'duplicateKey', 'If the database rejects something, JDBC gives a SQLException with a code of that database. The template translates it: here, a DuplicateKeyException.', 'Si la base rechaza algo, JDBC da una SQLException con un código de esa base. El template la traduce: acá, una DuplicateKeyException.', { carries: ['X'], stamp: deny('23505'), detail: B('The original one goes inside, as its cause. All the ones of this family extend DataAccessException, and they are unchecked.', 'La original va adentro, como su causa. Todas las de esta familia extienden DataAccessException, y son sin chequear.') }),
          S('test', 'data-access-exceptions', 'deskAnswers', 'Whoever called receives objects, or an exception whose class already says what happened. It catches it only where it has an answer.', 'Quien llamó recibe objetos, o una excepción cuya clase ya dice qué pasó. La atrapa solo donde tiene una respuesta.', { via: ['repo'] }),
        ],
      },
      {
        id: 'F', title: B('A transaction opens, spreads and ends', 'Una transacción se abre, se propaga y se cierra'), summary: B('When calling: two writes, a card that is declined', 'Al llamar: dos escrituras, una tarjeta rechazada'),
        outcome: B('The payment was undone and the audit row stayed, because each one had its transaction. The proxy opened them and ended them; the exception reached whoever called all the same.', 'El pago se deshizo y la fila de auditoría quedó, porque cada uno tenía su transacción. El proxy las abrió y las cerró; la excepción igual llegó a quien llamó.'),
        stops: [
          S('test', 'transactional', 'looseCharge', 'A charge writes twice. Without a transaction, the database confirms each write by itself: if the second one fails, the first one stays, and the charge is left half done.', 'Un cobro escribe dos veces. Sin transacción, la base confirma cada escritura por su lado: si la segunda falla, la primera queda, y el cobro queda por la mitad.', { carries: ['C'] }),
          S('proxy', 'transactional', 'proxyInFront', 'With @Transactional there is a proxy in front of the bean. The call to charge, for Bruno, arrives there first.', 'Con @Transactional hay un proxy delante del bean. La llamada a charge, para Bruno, llega primero ahí.', { carries: ['C'], lupa: ['transaction', 0], detail: B('In the experiment the charge is to Ana, and it goes well: look at who has a proxy.', 'En el experimento se le cobra a Ana, y sale bien: mirá quién tiene un proxy.') }),
          S('txmanager', 'transactional', 'byHand', 'The proxy asks the transaction manager to open a transaction. The manager takes a connection and keeps it for this thread.', 'El proxy le pide al transaction manager que abra una transacción. El manager toma una conexión y la guarda para este hilo.', { carries: ['T'], stamp: info('opens', 'abre'), lupa: ['transaction', 1], detail: B('Opened by hand, as in this experiment, or by the proxy, the work of the manager is the same.', 'Abierta a mano, como en este experimento, o por el proxy, el trabajo del manager es el mismo.') }),
          S('db', 'transactional', 'byHand', 'Your method runs and writes the payment. The row is there, but not confirmed: it can still be undone.', 'Tu método corre y escribe el pago. La fila está, pero sin confirmar: todavía se puede deshacer.', { via: ['proxy', 'beans', 'jdbc', 'ds'], lane: 1, cell: 0, carries: ['T', 'S'], detail: B('In the experiment, another connection does not see the change until the commit.', 'En el experimento, otra conexión no ve el cambio hasta el commit.') }),
          S('txmanager', 'propagation', 'separateCardFails', 'Then charge calls record, in another bean. How that one asks for its transaction is its propagation. It says REQUIRES_NEW: the first one waits, and a second one opens.', 'Después charge llama a record, en otro bean. Cómo pide ese su transacción es su propagación. Dice REQUIRES_NEW: la primera espera, y se abre una segunda.', { via: ['ds'], carries: ['T'], stamp: info('a second one', 'una segunda'), lupa: ['transaction', 2], detail: B('With REQUIRED, the one that is used if you say nothing, it would join the first one, and share its ending.', 'Con REQUIRED, la que se usa si no decís nada, se sumaría a la primera, y compartiría su final.') }),
          S('db', 'propagation', 'separateCardFails', 'The audit row is written, record ends, and its transaction is confirmed. That row is already safe.', 'Se escribe la fila de auditoría, record termina, y su transacción se confirma. Esa fila ya quedó guardada.', { via: ['ds'], lane: 1, cell: 1, carries: ['T', 'S'], stamp: ok('commit') }),
          S('proxy', 'rollback', 'uncheckedUndoes', 'The card of Bruno is declined, and an exception comes out of charge. The first one that receives it is the proxy. It is unchecked, so it asks for a rollback.', 'Rechazan la tarjeta de Bruno, y de charge sale una excepción. El primero que la recibe es el proxy. Es sin chequear, así que pide un rollback.', { via: ['ds', 'txmanager'], carries: ['X'], stamp: deny('exception', 'excepción'), lupa: ['transaction', 3], detail: B('Here the exception extends RuntimeException. In the lesson about rollback, the one of a declined card is checked, and there the proxy confirms, unless rollbackFor names it. The unchecked one, which this experiment runs, is of a bank that does not answer, when Carla pays.', 'Acá la excepción extiende RuntimeException. En la lección sobre rollback, la de una tarjeta rechazada es chequeada, y ahí el proxy confirma, salvo que la nombre rollbackFor. La sin chequear, que corre este experimento, es la de un banco que no contesta, cuando paga Carla.') }),
          S('db', 'propagation', 'separateCardFails', 'The rollback undoes what was written in the first transaction: the payment goes away. The audit row stays: its transaction had already ended.', 'El rollback deshace lo que se escribió en la primera transacción: el pago se va. La fila de auditoría queda: su transacción ya había terminado.', { via: ['txmanager', 'ds'], lane: 1, cell: 1, gone: [[1, 0]], stamp: deny('rollback'), carries: ['T'], lupa: ['transaction', 4] }),
          S('test', 'rollback', 'checkedKeeps', 'The proxy lets the exception go on, and whoever called receives it. That alone does not say whether the data were undone: the type of the exception decides it.', 'El proxy deja seguir la excepción, y quien llamó la recibe. Eso solo no dice si los datos se deshicieron: lo decide el tipo de la excepción.', { via: ['ds', 'txmanager', 'proxy'], carries: ['X'], detail: B('This experiment is another charge to Bruno, with the card declined too, but there the exception is checked: the test receives it all the same, and the payment stays.', 'Este experimento es otro cobro a Bruno, también con la tarjeta rechazada, pero ahí la excepción es chequeada: el test la recibe igual, y el pago queda.') }),
        ],
      },
      {
        id: 'G', title: B('Boot decides what to configure', 'Boot decide qué configurar'), summary: B('When starting: a list, conditions, and your part', 'Al arrancar: una lista, condiciones, y tu parte'),
        outcome: B('Boot looks at what there is, libraries, properties and beans, and fills in what is missing. What you declare goes first, and it withdraws only from that.', 'Boot mira lo que hay, bibliotecas, propiedades y beans, y completa lo que falta. Lo que declarás vos va primero, y se retira solo de eso.'),
        stops: [
          S('pom', 'why-boot', 'withBoot', 'The club writes dependencies: the JDBC part of Spring and H2, an embedded database. It writes no @Bean method.', 'El club escribe dependencias: la parte de JDBC de Spring y H2, una base embebida. No escribe ningún método @Bean.'),
          S('autoconf', 'auto-configuration', 'listOfCandidates', 'Boot brings a list of 131 configuration classes. They are candidates: almost all of them have a condition, and those apply only if it is met.', 'Boot trae una lista de 131 clases de configuración. Son candidatas: casi todas tienen una condición, y esas se aplican solo si se cumple.', { lupa: ['auto-configuration', 0], detail: B('@EnableAutoConfiguration, which comes inside @SpringBootApplication, makes it read the list. In the lab there are 132: a library of the club brings one more.', '@EnableAutoConfiguration, que viene adentro de @SpringBootApplication, hace que lea la lista. En el laboratorio hay 132: una biblioteca del club trae una más.') }),
          S('env', 'auto-configuration', 'readReport', 'Some conditions look at a property. Others look for a class among the libraries, for a bean that is there, or for one that is missing.', 'Algunas condiciones miran una propiedad. Otras buscan una clase entre las bibliotecas, un bean que esté, o uno que falte.', { carries: ['V'], stamp: ok('met', 'se cumple'), detail: B('The conditions report says, for each one, whether it was met and why.', 'El informe de condiciones dice, de cada una, si se cumplió y por qué.') }),
          S('definitions', 'auto-configuration', 'withDatabase', 'H2 is there, so Boot declares a DataSource. With it, the conditions of JdbcTemplate and of the transaction manager are met too.', 'H2 está, así que Boot declara un DataSource. Con él, también se cumplen las condiciones del JdbcTemplate y del transaction manager.', { via: ['autoconf'], carries: ['D'], stamp: ok('3 beans'), lupa: ['auto-configuration', 1] }),
          S('ds', 'override-boot', 'bootDecides', 'They are beans like any other. This DataSource is a pool of connections, with the values that Boot chose.', 'Son beans como cualquier otro. Este DataSource es un pool de conexiones, con los valores que eligió Boot.', { via: ['beans', 'jdbc'], carries: ['B'] }),
          S('props', 'override-boot', 'withProperties', 'To change a value, a property is enough: the bean is still the one of Boot, and is created with what you wrote.', 'Para cambiar un valor alcanza con una propiedad: el bean sigue siendo el de Boot, y se crea con lo que escribiste.', { via: ['jdbc', 'beans', 'env'], carries: ['V'], stamp: info('3 connections', '3 conexiones') }),
          S('config', 'override-boot', 'ownBean', 'If the club declares its own DataSource, the condition of Boot asks for it to be missing, and it is not: Boot withdraws from that one.', 'Si el club declara su propio DataSource, la condición de Boot pide que falte, y no falta: Boot se retira de ese.', { via: ['env', 'autoconf', 'definitions'], carries: ['D'], lupa: ['auto-configuration', 2] }),
          S('jdbc', 'override-boot', 'ownBean', 'Only from that one. The JdbcTemplate is still declared by Boot, and it receives your DataSource.', 'Solo de ese. El JdbcTemplate lo sigue declarando Boot, y recibe tu DataSource.', { via: ['definitions', 'beans'], carries: ['B'], stamp: ok('yours', 'el tuyo'), detail: B('There are two more levers: to exclude an auto-configuration by its name, and to change the dependencies that Boot looks at.', 'Hay dos palancas más: excluir una auto-configuración por su nombre, y cambiar las dependencias que mira Boot.') }),
        ],
      },
      {
        id: 'H', title: B('An object is saved by a repository', 'Un objeto se guarda por un repositorio'), summary: B('When starting, the proxy; when calling, the SQL', 'Al arrancar, el proxy; al llamar, el SQL'),
        outcome: B('You wrote a class with @Entity and an interface. The proxy, the queries and the SQL came from Spring Data and JPA, and what was changed inside a transaction reached its row.', 'Escribiste una clase con @Entity y una interfaz. El proxy, las consultas y el SQL salieron de Spring Data y de JPA, y lo que cambió adentro de una transacción llegó a su fila.'),
        stops: [
          S('classes', 'jpa-with-boot', 'seeTheSql', '@Entity says that a class goes to a table, and its other annotations, which field goes to which column. They only say it: they save nothing.', '@Entity dice que una clase va a una tabla, y sus otras anotaciones, qué campo va a qué columna. Solo lo dicen: no guardan nada.'),
          S('repo', 'data-repositories', 'realClass', 'The repository of the club is an interface, with nobody behind it. At startup, Spring Data creates a proxy that implements it, and that proxy is the bean.', 'El repositorio del club es una interfaz, sin nadie detrás. Al arrancar, Spring Data crea un proxy que la implementa, y ese proxy es el bean.', { via: ['definitions', 'beans'], carries: ['B'], lupa: ['repository', 0] }),
          S('repo', 'data-repositories', 'wrongName', 'Also at startup it reads the names of your methods: findByMemberId is already a query. A field that does not exist is discovered here, and the context does not start.', 'También al arrancar lee los nombres de tus métodos: findByMemberId ya es una consulta. Un campo que no existe se descubre acá, y el contexto no arranca.', { lupa: ['repository', 1], detail: B('If the method has @Query, it uses the query that you wrote, and the name is not read.', 'Si el método tiene @Query, usa la consulta que escribiste, y el nombre no se lee.') }),
          S('test', 'data-repositories', 'inherited', 'The context is ready. A test calls save with a new fee, which still has no number.', 'El contexto está listo. Un test llama a save con una cuota nueva, que todavía no tiene número.', { carries: ['C'] }),
          S('em', 'jpa-with-boot', 'saveMember', 'What you inherit from JpaRepository is already written, and works with the EntityManager. It hands it the object, inside a transaction, and from there it is managed.', 'Lo que heredás de JpaRepository ya está escrito, y trabaja con el EntityManager. Le da el objeto, adentro de una transacción, y desde ahí queda administrado.', { via: ['repo'], carries: ['C'], lupa: ['repository', 2], detail: B('In this experiment what is saved is a Member, with a repository written by hand over the EntityManager: the way is the same.', 'En este experimento lo que se guarda es un Member, con un repositorio escrito a mano sobre el EntityManager: el camino es el mismo.') }),
          S('db', 'data-repositories', 'inherited', 'The EntityManager writes the INSERT. The row appears, the database gives it its number, and that number goes back to the id field of your object.', 'El EntityManager escribe el INSERT. Aparece la fila, la base le pone su número, y ese número vuelve al campo id de tu objeto.', { via: ['ds'], lane: 0, cell: 0, carries: ['S'], stamp: ok('id 1') }),
          S('em', 'jpa-with-boot', 'renameMember', 'If inside a transaction you change an object that is managed, you do not have to save it again: before the commit, the EntityManager sees the change and sends the UPDATE.', 'Si adentro de una transacción cambiás un objeto administrado, no hace falta guardarlo otra vez: antes del commit, el EntityManager ve el cambio y manda el UPDATE.', { via: ['ds'], carries: ['T'], stamp: info('UPDATE'), detail: B('In the experiment the one that changes is a Member: Ana becomes Ana Paz, and nobody calls save.', 'En el experimento, el que cambia es un Member: Ana pasa a ser Ana Paz, y nadie llama a save.') }),
          S('test', 'data-repositories', 'byName', 'To search, the same way: findByMemberId comes out as SQL, and what comes back are Fee objects.', 'Para buscar, el mismo camino: findByMemberId sale como SQL, y lo que vuelve son objetos Fee.', { via: ['repo'], carries: ['S'], lupa: ['repository', 3] }),
        ],
      },
      {
        id: 'I', title: B('An HTTP request comes in and goes out', 'Un request HTTP entra y sale'), summary: B('When calling: server, servlet, list, method, JSON', 'Al llamar: servidor, servlet, lista, método, JSON'),
        outcome: B('Your method received an int and returned an object. Finding it, converting what came and writing what went out was done by the pieces in front of it.', 'Tu método recibió un int y devolvió un objeto. Encontrarlo, convertir lo que vino y escribir lo que salió lo hicieron las piezas que tiene delante.'),
        stops: [
          S('client', 'get-controller', 'fromThePath', 'A client asks for GET /members/1. It says the verb, the address and, in Accept, the format that it wants.', 'Un cliente pide GET /members/1. Dice el verbo, la dirección y, en Accept, el formato que quiere.', { carries: ['R'] }),
          S('server', 'web-application', 'firstRequest', 'Tomcat receives it. Nobody installed it: Boot found it among the libraries, and the context started it in the same process.', 'Lo recibe Tomcat. No lo instaló nadie: Boot lo encontró entre las bibliotecas, y el contexto lo arrancó en el mismo proceso.', { carries: ['R'] }),
          S('dispatcher', 'request-path', 'whoIsWaiting', 'Tomcat hands it to the DispatcherServlet, which receives the requests for every address. It knows nothing about members: it asks who does.', 'Tomcat se lo pasa al DispatcherServlet, que recibe los requests de cualquier dirección. No sabe nada de socios: pregunta quién sabe.', { via: ['filters'], carries: ['R'], lupa: ['dispatcher', 0], detail: B('If the application has security, the filter chain goes first: it is the next journey.', 'Si la aplicación tiene seguridad, antes va la cadena de filtros: es el próximo recorrido.') }),
          S('mapping', 'request-path', 'listAtStartup', 'The HandlerMapping has the list, written at startup from the annotations of the controllers. It answers which method takes this address.', 'El HandlerMapping tiene la lista, escrita al arrancar a partir de las anotaciones de los controllers. Contesta qué método atiende esta dirección.', { carries: ['R'], lupa: ['dispatcher', 1] }),
          S('dispatcher', 'get-controller', 'wrongType', 'Before calling it, Spring completes its parameters: @PathVariable takes a piece of the address, @RequestParam a value from after the ?. If one is missing or cannot be converted, the response is a 400.', 'Antes de llamarlo, Spring completa sus parámetros: @PathVariable toma una pieza de la dirección, @RequestParam un valor de después del ?. Si falta uno o no se puede convertir, la response es un 400.', { carries: ['R'], lupa: ['dispatcher', 2] }),
          S('controller', 'get-controller', 'fromThePath', 'Your method runs with an int, and returns a Member. With @RestController, what it returns is the body of the response.', 'Tu método corre con un int, y devuelve un Member. Con @RestController, lo que devuelve es el cuerpo de la response.', { carries: ['C'] }),
          S('converters', 'request-path', 'twoConverters', 'An object cannot travel over the network. A message converter that knows the type and the format of the Accept writes it as JSON.', 'Un objeto no puede viajar por la red. Un message converter que sabe del tipo y del formato del Accept lo escribe como JSON.', { via: ['dispatcher'], carries: ['P'], lupa: ['dispatcher', 3], detail: B('If none knows how to write that format, the response is a 406.', 'Si ninguno sabe escribir ese formato, la response es un 406.') }),
          S('client', 'web-application', 'firstRequest', 'The response goes back through the same door: 200, Content-Type and the body.', 'La response vuelve por la misma puerta: 200, Content-Type y el cuerpo.', { via: ['dispatcher', 'filters', 'server'], carries: ['P'], stamp: ok('200') }),
          S('controller', 'other-verbs', 'createsBooking', 'With a POST, the body travels the other way: @RequestBody gives you the JSON already converted into a Booking. The response is a 201, with the new address in Location.', 'Con un POST, el cuerpo viaja al revés: @RequestBody te da el JSON ya convertido en un Booking. La response es un 201, con la dirección nueva en Location.', { via: ['server', 'filters', 'dispatcher'], carries: ['R'], stamp: ok('201') }),
          S('dispatcher', 'other-verbs', 'handlerConverts', 'And if what they ask for is not there? Your method throws an exception, and Spring MVC turns it into a response: with an @ExceptionHandler, or with the @ResponseStatus of its class.', '¿Y si lo que piden no está? Tu método lanza una excepción, y Spring MVC la convierte en una response: con un @ExceptionHandler, o con el @ResponseStatus de su clase.', { carries: ['X'], stamp: deny('404'), detail: B('If nobody says what the exception means, it is a 500.', 'Si nadie dice qué significa la excepción, es un 500.') }),
          S('client', 'rest-template', 'notFound', 'If the client is a Java program with RestTemplate, a 200 arrives as an object, and this 404, as an exception.', 'Si el cliente es un programa Java con RestTemplate, un 200 llega como un objeto, y este 404, como una excepción.', { via: ['filters', 'server'], carries: ['P'] }),
        ],
      },
      {
        id: 'J', title: B('A request with security', 'Un request con seguridad'), summary: B('When calling: who you are, and then what you may do', 'Al llamar: quién sos, y después qué podés hacer'),
        outcome: B('First who you are, then what you may do. A request that is stopped in the chain does not reach the DispatcherServlet, and your controller does not find out.', 'Primero quién sos, después qué podés hacer. Un request que se frena en la cadena no llega al DispatcherServlet, y tu controller no se entera.'),
        stops: [
          S('client', 'security-basics', 'withoutCredentials', 'The club adds the security starter and writes nothing else. A program that asks for something without saying who it is receives a 401.', 'El club suma el starter de seguridad y no escribe nada más. Un programa que pide algo sin decir quién es recibe un 401.', { carries: ['R'], stamp: deny('401'), detail: B('A browser asks for a page, so Boot answers it with a 302, to the login form.', 'Un navegador pide una página, así que Boot le contesta con un 302, al formulario de login.') }),
          S('server', 'security-basics', 'stackOfARequest', 'Now Bruno asks for GET /members, with his user and his password. Tomcat only knows its own filters: it calls the DelegatingFilterProxy, and this one hands the work to a bean, the FilterChainProxy.', 'Ahora Bruno pide GET /members, con su usuario y su contraseña. Tomcat solo conoce sus propios filtros: llama al DelegatingFilterProxy, y este le pasa el trabajo a un bean, el FilterChainProxy.', { carries: ['R'], lupa: ['filters', 0] }),
          S('filters', 'security-basics', 'filterChain', 'The FilterChainProxy goes over the filters of its SecurityFilterChain, in order. The ones that find out who you are go before the one that decides whether you pass.', 'El FilterChainProxy recorre los filtros de su SecurityFilterChain, en orden. Los que averiguan quién sos van antes que el que decide si pasás.', { carries: ['R'], lupa: ['filters', 1] }),
          S('filters', 'authentication', 'usersInMemory', 'The request brings a user and a password. The UserDetailsService looks for the user, and the PasswordEncoder compares the password with the hash that is kept. That is authentication.', 'El request trae un usuario y una contraseña. El UserDetailsService busca al usuario, y el PasswordEncoder compara la contraseña con el hash guardado. Eso es la autenticación.', { carries: ['R', 'A'], stamp: ok('it is Bruno', 'es Bruno'), lupa: ['filters', 2], detail: B('In the experiment the one who signs in is Ana, and a wrong password ends in a 401.', 'En el experimento, quien se autentica es Ana, y una contraseña mal escrita termina en un 401.') }),
          S('filters', 'authorize-requests', 'byRole', 'The last filter reads the rules from top to bottom, and only the first one that matches decides. For /members it asks for TREASURER or ADMIN, and Bruno is TREASURER. That is authorization.', 'El último filtro lee las reglas de arriba hacia abajo, y decide solo la primera que coincide. Para /members pide TREASURER o ADMIN, y Bruno es TREASURER. Eso es la autorización.', { carries: ['R', 'A'], stamp: ok('passes', 'pasa'), lupa: ['filters', 3] }),
          S('controller', 'security-basics', 'whoAmI', 'Only now does the request reach the DispatcherServlet and your method. If it needs to know who is calling, it asks the SecurityContextHolder: it sees no password.', 'Recién ahora el request llega al DispatcherServlet y a tu método. Si necesita saber quién llama, se lo pregunta al SecurityContextHolder: no ve ninguna contraseña.', { via: ['dispatcher'], carries: ['R', 'A'], detail: B('The experiment asks as Ana: the response has her name and ROLE_MEMBER.', 'El experimento pide como Ana: la response trae su nombre y ROLE_MEMBER.') }),
          S('filters', 'security-basics', null, 'On the way back, the FilterChainProxy empties the holder, so that the next request of that thread does not find Bruno there.', 'A la vuelta, el FilterChainProxy vacía el holder, para que el próximo request de ese hilo no encuentre ahí a Bruno.', { via: ['dispatcher'], carries: ['P'], lupa: ['filters', 4] }),
          S('client', 'authorize-requests', 'byRole', 'Bruno receives a 200. Ana, with the role MEMBER, would receive a 403: it is known who she is, and she may not. A program that does not say who it is, a 401.', 'Bruno recibe un 200. Ana, con el rol MEMBER, recibiría un 403: se sabe quién es, y no puede. Un programa que no dice quién es, un 401.', { via: ['server'], carries: ['P'], stamp: ok('200') }),
        ],
      },
      {
        id: 'K', title: B('A call to a secured method', 'Una llamada a un método asegurado'), summary: B('When calling: the rule goes in the proxy', 'Al llamar: la regla va en el proxy'),
        outcome: B('The rule travels with the method, whoever calls it, as long as the call goes through the proxy and somebody enabled its annotation.', 'La regla va con el método, lo llame quien lo llame, mientras la llamada pase por el proxy y alguien haya habilitado su anotación.'),
        stops: [
          S('test', 'method-security', 'memberCollects', 'Ana, who is a MEMBER, asks to collect a fee. The method has @PreAuthorize: only for TREASURER.', 'Ana, que es MEMBER, pide cobrar una cuota. El método tiene @PreAuthorize: solo para TREASURER.', { carries: ['C', 'A'] }),
          S('proxy', 'method-security', 'memberCollects', 'The proxy looks in the SecurityContext to see who is calling, and checks the rule. Ana does not have the role: an AccessDeniedException comes back, and your method did not even start.', 'El proxy mira en el SecurityContext quién llama, y controla la regla. Ana no tiene el rol: vuelve una AccessDeniedException, y tu método ni empezó.', { carries: ['A', 'X'], stamp: deny('rejected', 'rechazada') }),
          S('beans', 'method-security', 'whoChecks', 'If somebody with the role TREASURER calls, the rule is met, and the call goes on to your object. In the method there is no line that checks anything.', 'Si llama quien tiene el rol TREASURER, la regla se cumple, y la llamada sigue hasta tu objeto. En el método no hay ninguna línea que controle nada.', { carries: ['C'], stamp: ok('collected', 'cobró') }),
          S('proxy', 'method-security', 'afterTheMethod', '@PostAuthorize checks on the way back, with what the method returned. It protects the result, not what was done: the method already ran whole.', '@PostAuthorize controla a la vuelta, con lo que devolvió el método. Cuida el resultado, no lo que se hizo: el método ya corrió entero.', { stamp: info('after', 'después') }),
          S('beans', 'method-security', 'internalCall', 'A method without a rule that calls this.collect goes from your object to your object. It does not go through the proxy, and nobody checks it.', 'Un método sin regla que llama a this.collect va de tu objeto a tu objeto. No pasa por el proxy, y no lo controla nadie.', { carries: ['C'], stamp: deny('without a rule', 'sin regla') }),
          S('config', 'method-security', 'onlyPrePost', 'And somebody has to read the annotations, at startup: each family is enabled on its own, in @EnableGlobalMethodSecurity. The ones that are not enabled do nothing, and nobody warns.', 'Y alguien tiene que leer las anotaciones, al arrancar: cada familia se habilita por su lado, en @EnableGlobalMethodSecurity. Las que no están habilitadas no hacen nada, y nadie avisa.', { via: ['definitions'], detail: B('To know whether a rule works, test it with somebody whom it has to reject.', 'Para saber si una regla funciona, probala con alguien a quien tenga que rechazar.') }),
        ],
      },
      {
        id: 'L', title: B('A test starts its context, and uses it again', 'Un test levanta su contexto y lo vuelve a usar'), summary: B('When starting a test: the same configuration, the same context', 'Al arrancar un test: la misma configuración, el mismo contexto'),
        outcome: B('To start a context costs, so Spring keeps it, and the key is the configuration that the test asks for. The more tests ask for the same one, the fewer contexts start.', 'Arrancar un contexto cuesta, así que Spring lo guarda, y la clave es la configuración que pide el test. Cuantos más tests piden la misma, menos contextos arrancan.'),
        stops: [
          S('test', 'context-tests', 'longForm', 'A test says which configuration it wants, and SpringExtension, the piece that joins JUnit and Spring, asks for a context with it.', 'Un test dice qué configuración quiere, y SpringExtension, la pieza que une a JUnit con Spring, pide un contexto con ella.'),
          S('cache', 'context-tests', 'shortForm', 'First it looks in the cache. The key is what the test asked for. It is the first one of the run, so there is nothing.', 'Primero mira en el caché. La clave es lo que pidió el test. Es el primero de la corrida, así que no hay nada.', { stamp: info('empty', 'vacío'), lupa: ['context-cache', 0] }),
          S('beans', 'context-tests', 'longForm', 'The context starts as in the application: it creates the beans and connects them. Then it is kept in the cache.', 'El contexto arranca como en la aplicación: crea los beans y los conecta. Después queda guardado en el caché.', { via: ['test'], carries: ['K'], stamp: ok('context 1', 'contexto 1') }),
          S('test', 'context-tests', 'longForm', 'The fields of the test with @Autowired receive their bean, and only now does the method run.', 'Los campos del test con @Autowired reciben su bean, y recién ahora corre el método.', { carries: ['B'] }),
          S('cache', 'context-tests', '', 'Another class of tests asks for the same thing, written in another way. Nothing starts: it receives the context that was already there.', 'Otra clase de test pide lo mismo, escrito de otra manera. No arranca nada: recibe el contexto que ya estaba.', { carries: ['K'], stamp: ok('the same one', 'el mismo'), lupa: ['context-cache', 1] }),
          S('cache', 'context-tests', 'rebuilt', 'If a test changes a singleton, the next one finds it changed. With @DirtiesContext, Spring takes that context out of the cache and closes it, and the next one starts another.', 'Si un test cambia un singleton, el siguiente lo encuentra cambiado. Con @DirtiesContext, Spring saca ese contexto del caché y lo cierra, y el siguiente arranca otro.', { stamp: deny('out', 'afuera'), lupa: ['context-cache', 3] }),
          S('definitions', 'spring-boot-test', 'onlyTheAnnotation', 'With Boot, @SpringBootTest names no configuration: it looks for the main class, from the package of the test upwards, and starts the whole application with it.', 'Con Boot, @SpringBootTest no nombra ninguna configuración: busca la clase principal, desde el paquete del test hacia arriba, y arranca la aplicación entera con ella.', { via: ['test', 'beans'], carries: ['D'] }),
          S('autoconf', 'test-slices', 'threeContexts', 'A slice starts only one layer: @WebMvcTest, the web; @DataJpaTest, the data. It looks for fewer classes of yours, and applies fewer auto-configurations.', 'Un slice arranca una sola capa: @WebMvcTest, la web; @DataJpaTest, los datos. Busca menos clases tuyas, y aplica menos auto-configuraciones.', { carries: ['D'], stamp: info('fewer beans', 'menos beans') }),
          S('beans', 'test-slices', 'mockedService', 'What the layer asks for and is not there, the test puts in with @MockBean: a mock that goes into the context as one more bean, and answers what the test tells it.', 'Lo que la capa pide y no está lo pone el test con @MockBean: un mock que entra al contexto como un bean más, y contesta lo que el test le diga.', { via: ['definitions'], carries: ['B'] }),
        ],
      },
      {
        id: 'M', title: B('Actuator looks at the application', 'Actuator mira la aplicación'), summary: B('When calling: a request that asks about the inside', 'Al llamar: un request que pregunta por el adentro'),
        outcome: B('An endpoint answers when it is enabled and exposed, and when the filter chain lets the one who asks go on. What it says about the club, the club wrote it: its metrics and its health indicator.', 'Un endpoint contesta cuando está habilitado y expuesto, y cuando la cadena de filtros deja seguir a quien pregunta. Lo que dice del club lo escribió el club: sus métricas y su health indicator.'),
        stops: [
          S('client', 'actuator', 'untouched', 'A monitor asks for GET /actuator/health: is the application well?', 'Un monitor pide GET /actuator/health: ¿está bien la aplicación?', { carries: ['R'] }),
          S('filters', 'secure-actuator', 'actuatorRulesFirst', 'It is one more request, so it goes through the filters. The rules of the club open health to everybody, and ask for ADMIN for the other endpoints.', 'Es un request más, así que pasa por los filtros. Las reglas del club abren health a todos, y piden ADMIN para los demás endpoints.', { via: ['server'], carries: ['R'], stamp: ok('passes', 'pasa'), detail: B('They go above the ones of the application, because the first one that matches decides.', 'Van arriba de las de la aplicación, porque decide la primera que coincide.') }),
          S('actuator', 'actuator', 'allButTwo', 'An endpoint answers if it is enabled and exposed. At first, only health is exposed over HTTP; which others are, you say it in a property.', 'Un endpoint contesta si está habilitado y expuesto. De entrada, por HTTP está expuesto solo health; cuáles más, lo decís vos en una propiedad.', { via: ['dispatcher'], carries: ['R'], detail: B('One that is not exposed answers 404, as if it did not exist.', 'Uno que no está expuesto contesta 404, como si no existiera.') }),
          S('beans', 'health-indicators', 'oneMore', 'To answer, health asks each health indicator. Some come with Boot, such as the one of the disk; the one of the payment gateway is a bean that the club wrote.', 'Para contestar, health le pregunta a cada health indicator. Algunos vienen con Boot, como el del disco; el de la pasarela de pagos es un bean que escribió el club.', { carries: ['C'] }),
          S('actuator', 'health-indicators', 'gatewayBreaks', 'The total is the most serious status of all. The gateway is DOWN, so the total is DOWN, and the status code says it too: 503.', 'El total es el estado más grave de todos. La pasarela está DOWN, así que el total es DOWN, y el código también lo dice: 503.', { stamp: deny('503') }),
          S('client', 'secure-actuator', 'healthDetails', 'Whoever asks receives the total. The detail of each part is only for whoever has the role that the file names.', 'Quien pregunta recibe el total. El detalle de cada parte es solo para quien tiene el rol que nombra el archivo.', { via: ['dispatcher', 'filters', 'server'], carries: ['P'] }),
          S('beans', 'custom-metrics', 'countsByHand', 'Another request books a court. The service of the club asks a bean, the MeterRegistry, for its counter, and adds one. A tag, court, splits that metric by court.', 'Otro request reserva una cancha. El servicio del club le pide su contador a un bean, el MeterRegistry, y le suma uno. Una etiqueta, court, parte esa métrica por cancha.', { via: ['server', 'filters', 'dispatcher', 'controller', 'proxy'], carries: ['R'], stamp: info('+1'), detail: B('The dot goes past the proxy because it is the way that is drawn. In that lab the service has nothing that asks for one, and the call goes straight to it.', 'El punto pasa por el proxy porque es el camino dibujado. En ese laboratorio el servicio no tiene nada que pida uno, y la llamada va directo a él.') }),
          S('actuator', 'custom-metrics', 'filtersByTag', 'The endpoint metrics reads it: by its name, it adds up all the courts; with ?tag=court:2, only that one.', 'El endpoint metrics lo lee: por su nombre, suma todas las canchas; con ?tag=court:2, solo esa.', { stamp: info('3, and 2', '3, y 2') }),
          S('actuator', 'actuator', 'changeLogLevel', 'And one of them changes something: a POST to loggers changes the level of the log, without starting the application again. The change lasts until it does.', 'Y uno de ellos cambia algo: un POST a loggers cambia el nivel del log, sin volver a arrancar la aplicación. El cambio dura hasta que arranque otra vez.', { carries: ['R'], stamp: ok('204') }),
        ],
      },
      {
        id: 'N', title: B('The context closes', 'El contexto se cierra'), summary: B('When closing: one last notice for each singleton', 'Al cerrar: un último aviso para cada singleton'),
        outcome: B('The container tells its singletons before it lets them go. If nobody closes the context, nobody tells them; and a prototype is never told.', 'El contenedor les avisa a sus singletons antes de soltarlos. Si nadie cierra el contexto, nadie les avisa; y a un prototype no le avisa nunca.'),
        stops: [
          S('test', 'lifecycle-callbacks', 'closeContext', 'The program has finished its work and calls close() on the context. In the lab, the test does it.', 'El programa terminó su trabajo y llama a close() en el contexto. En el laboratorio lo hace el test.', { carries: ['C'] }),
          S('beans', 'lifecycle-callbacks', 'closeContext', 'Before letting its beans go, the container calls the method with @PreDestroy of each singleton that it keeps. They are still connected, and can use what they have.', 'Antes de soltar sus beans, el contenedor llama al método con @PreDestroy de cada singleton que guarda. Todavía están conectados, y pueden usar lo que tienen.', { carries: ['C'], lupa: ['life-cycle', 5] }),
          S('repo', 'lifecycle-callbacks', 'closeContext', 'The board of the club uses that notice: save() leaves in the repository the three bookings that it had in memory.', 'El tablero del club usa ese aviso: save() deja en el repositorio las tres reservas que tenía en memoria.', { stamp: ok('3 saved', '3 guardadas') }),
          S('beans', 'lifecycle-callbacks', 'prototypeBoards', 'A prototype does not receive it: the container handed it out and did not keep it. Whoever asked for it has to clean up.', 'Un prototype no lo recibe: el contenedor lo entregó y no se lo guardó. Tiene que limpiar quien lo pidió.', { stamp: deny('no notice', 'sin aviso') }),
          S('config', 'lifecycle-callbacks', 'methodsInTheRecipe', 'For a class that you cannot annotate, the recipe says it: destroyMethod, in @Bean, names the method that is called when closing.', 'Para una clase que no podés anotar lo dice la receta: destroyMethod, en @Bean, nombra el método que se llama al cerrar.', { via: ['definitions'], detail: B('If you say nothing and the object has a public method called close or shutdown, without parameters, the container calls that one.', 'Si no decís nada y el objeto tiene un método público que se llama close o shutdown, sin parámetros, el contenedor llama a ese.') }),
          S('test', 'lifecycle-callbacks', 'programWithHook', 'And if the program ends without calling close()? With registerShutdownHook(), the JVM closes the context before it ends. Without that, there is no notice.', '¿Y si el programa termina sin llamar a close()? Con registerShutdownHook(), la JVM cierra el contexto antes de terminar. Sin eso, no hay aviso.', { via: ['definitions', 'beans'], detail: B('With Spring Boot you do not write that line: SpringApplication registers the hook by default.', 'Con Spring Boot esa línea no la escribís: SpringApplication registra el hook por defecto.') }),
        ],
      },
    ],
  };
})();

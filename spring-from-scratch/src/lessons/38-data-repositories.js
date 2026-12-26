/* 38 Spring Data repositories: you declare an interface, and at startup Spring Data puts a proxy that
   implements it. Each search method becomes a query, from its name or from the one you write. */
SPRING_LESSON('data-repositories', ({ B, M, F, Q, T, I, tip, at, P, svg, box, label, arrow, fig }) => ({
  intro: B('You write an interface with no class behind it, and it saves, finds and counts. Somebody read the names of its methods.', 'Escribís una interfaz sin ninguna clase detrás, y guarda, busca y cuenta. Alguien leyó los nombres de sus métodos.'),

  scenes: [
    F(
      B('An interface with nobody behind it', 'Una interfaz sin nadie detrás'),
      [
        M('This is all that the club writes to work with its fees: an interface. It says which entity it keeps, `Fee`, and which type its id has, `Long`. No class implements it.', 'Esto es todo lo que escribe el club para trabajar con sus cuotas: una interfaz. Dice qué entidad guarda, `Fee`, y de qué tipo es su id, `Long`. Ninguna clase la implementa.', { mark: ['iface:1', 'iface:2', 'iface:3'], at: 'iface' }),
        M('At startup, Spring Data finds the interface and creates a proxy that implements it. That proxy is the bean `feeRepository`.', 'Al arrancar, Spring Data encuentra la interfaz y crea un proxy que la implementa. Ese proxy es el bean `feeRepository`.', { go: ['FeeRepository', 'iface:1', 'slot', 'blue'], add: [['ring', 'ring', 400, 146, 300, 122, 'feeRepository: JDK dynamic proxy', B('The proxy that implements your interface. It is the bean.', 'El proxy que implementa tu interfaz. Es el bean.')]], at: 'ring' }),
        M('Behind the proxy goes an object of Spring Data, `SimpleJpaRepository`. It brings the code of what you inherit from `JpaRepository`: `save`, `findById`, `count`, `delete`.', 'Detrás del proxy va un objeto de Spring Data, `SimpleJpaRepository`. Trae el código de lo que heredás de `JpaRepository`: `save`, `findById`, `count`, `delete`.', { go: ['save, findById...', 'jpa', 'slot', 'blue'], add: [['card', 425, 180, 250, 56, 'SimpleJpaRepository', B('it is of Spring Data', 'es de Spring Data'), 'blue']], mark: ['jpa', 'paging', 'crud'], at: 'slot' }),
        M('A service of the club asks for a `FeeRepository` in its constructor and gets the proxy, like any other bean.', 'Un servicio del club pide un `FeeRepository` en su constructor y recibe el proxy, como cualquier otro bean.', { go: ['feeRepository', 'ring', 'service', 'green'], add: [['bean', 'feeService', 425, 334, 250, 'feeService', 'FeeService'], ['inject', 550, 271, 550, 331, B('injection', 'inyección')]], at: 'feeService' }),
      ],
      B('The interface that you extend decides which methods you have, not how they are done. With `Repository` you inherit none; with `JpaRepository`, all of these.', 'La interfaz que extendés decide qué métodos tenés, no cómo se hacen. Con `Repository` no heredás ninguno; con `JpaRepository`, todos estos.'),
    ),
    F(
      B('The name of the method is the query', 'El nombre del método es la consulta'),
      [
        M('The context is still starting. This method is not inherited and has no body, so Spring Data takes its name apart. `find...By` says that it is a search; what comes after is the condition.', 'El contexto todavía está arrancando. Este método no se hereda y no tiene cuerpo, así que Spring Data le parte el nombre. `find...By` dice que es una búsqueda; lo que sigue es la condición.', { go: ['find...By', 'method:1', 'word0', 'orange'], mark: ['word0', 'piece0'], at: 'word0' }),
        M('`Member` has to be a field of `Fee`, and it is. With nothing more behind it, it means equal to the first parameter.', '`Member` tiene que ser un campo de `Fee`, y lo es. Sin nada más detrás, quiere decir igual al primer parámetro.', { go: ['member', 'fee:2', 'word1', 'blue'], mark: ['word1', 'piece1', 'fee:2'], at: 'word1' }),
        M('`And` joins two conditions. `Paid` is another field, and `False` is a keyword that already says the value: it takes no parameter.', '`And` une dos condiciones. `Paid` es otro campo, y `False` es una palabra clave que ya dice el valor: no lleva parámetro.', { go: ['paid', 'fee:4', 'word3', 'blue'], mark: ['word2', 'word3', 'word4', 'piece2', 'piece3', 'piece4', 'fee:4'], at: 'word3' }),
        M('The query is ready, and nobody has called the method yet. That is why a name that `Fee` does not have is discovered here: the context does not start.', 'La consulta está lista, y todavía nadie llamó al método. Por eso un nombre que `Fee` no tiene se descubre acá: el contexto no arranca.', { mark: ['query'], at: 'query' }),
      ],
      B('What is checked is that the name can be read and that its fields exist. Nobody checks that it says what you wanted to ask.', 'Lo que se comprueba es que el nombre se entienda y que sus campos existan. Nadie comprueba que diga lo que querías preguntar.'),
    ),
    F(
      B('A call, and the query that it runs', 'Una llamada, y la consulta que corre'),
      [
        M('Who owes more than 50, adding up their fees? A name does not know how to add up, so this method has its query written, with `@Query`.', '¿Quién debe más de 50, sumando sus cuotas? Un nombre no sabe sumar, así que este método tiene su consulta escrita, con `@Query`.', { mark: ['code:1', 'code:2', 'code:3'], at: 'code' }),
        M('A test calls it. The call reaches the proxy, which already knows what each method does: for this one, run the query that you wrote.', 'Un test lo llama. La llamada llega al proxy, que ya sabe qué hace cada método: para este, correr la consulta que escribiste.', { go: ['debtorsOver(50)', 'test', 'rowQuery', 'purple'], mark: ['rowQuery'], at: 'rowQuery' }),
        M('The proxy gives the query to the `EntityManager`, and it goes to the table as SQL.', 'El proxy le da la consulta al `EntityManager`, y sale hacia la tabla como SQL.', { go: ['query', 'em', 'db', 'blue'], mark: ['em', 'db'], at: 'em' }),
        M('Ana owes 30 and 25: neither one passes 50, but the sum does. The answer goes back to the test as a list.', 'Ana debe 30 y 25: ninguna pasa de 50, pero la suma sí. La respuesta vuelve al test como una lista.', { go: ['Ana', 'db', 'out', 'green'], mark: ['out:1'], at: 'out' }),
      ],
      B('For a search method, Spring Data uses the query that you wrote, if there is one, and only without it does it read the name. With `@Query`, a name that promises something else fools whoever reads it, and nobody warns.', 'Para un método de búsqueda, Spring Data usa la consulta que escribiste, si la hay, y solo sin ella lee el nombre. Con `@Query`, un nombre que promete otra cosa engaña a quien lo lee, y nadie avisa.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('SPRING DATA REPOSITORIES', 'REPOSITORIOS DE SPRING DATA');

    if (step === 0) {
      const base = k.value('base', 'jpa');
      const names = { repo: 'Repository', crud: 'CrudRepository', paging: 'PagingAndSortingRepository', jpa: 'JpaRepository' };
      const order = ['repo', 'crud', 'paging', 'jpa'], level = order.indexOf(base);
      let s = k.heading(title, t('You write the interface; Spring Data, the object.', 'Vos escribís la interfaz; Spring Data, el objeto.')) + k.moment('start');
      s += k.code('iface', 35, 92, 300, 'FeeRepository.java', ['interface FeeRepository', `    extends ${names[base]}`, '        <Fee, Long> {', '  List<Fee> findByMember(...);', '}'], {
        info: t('The interface of the club, shortened. No class implements it.', 'La interfaz del club, abreviada. Ninguna clase la implementa.'),
        lines: { 3: t('The entity that it keeps, and the type of its id.', 'La entidad que guarda, y el tipo de su id.') },
      });
      const about = {
        repo: [t('no methods', 'ningún método'), t('It only marks the interface, so that Spring Data finds it.', 'Solo marca la interfaz, para que Spring Data la encuentre.')],
        crud: ['+ save, findById, count, delete...', t('It adds the basic operations: create, read, change and delete.', 'Agrega las operaciones básicas: crear, leer, cambiar y borrar.')],
        paging: ['+ findAll(Sort), findAll(Pageable)', t('It adds sorting and asking for one page.', 'Agrega ordenar y pedir una página.')],
        jpa: ['+ flush, saveAndFlush, List', t('It adds what only makes sense with JPA, and its lists come as List.', 'Agrega lo que solo tiene sentido con JPA, y sus listas vienen como List.')],
      };
      order.forEach((id, i) => {
        s += k.box(35, 222 + i * 49, 300, 44, names[id], about[id][0], i <= level ? C.blue : C.muted, id, about[id][1]);
        if (i > level) s += k.line(47, 244 + i * 49, 75, 244 + i * 49, C.red);
      });
      s += k.txt(35, 434, t('Each one extends the one above it.', 'Cada una extiende a la de arriba.'), 12, C.muted);
      s += k.container('container', 375, 108, 350, 306);
      s += k.bean('slot', 425, 180, 250, t('an object is missing', 'falta un objeto'), '', { state: 'ghost', info: t('Somebody has to implement the interface.', 'Alguien tiene que implementar la interfaz.') });
      s += k.bean('service', 425, 334, 250, 'feeService', '', { state: 'ghost', info: t('A service of the club that needs the repository.', 'Un servicio del club que necesita el repositorio.') });
      k.toggle('base', 'It extends', 'Extiende', [['jpa', 'Jpa', 'Jpa'], ['paging', 'PagingAndSorting', 'PagingAndSorting'], ['crud', 'Crud', 'Crud'], ['repo', 'Repository', 'Repository']], base);
      return s;
    }

    if (step === 1) {
      const name = k.value('name', 'unpaid');
      const select = 'select f from Fee f where';
      // Each case: the method, and its words as [word, piece of the query, width].
      const cases = {
        unpaid: ['findByMemberAndPaidFalse(String member)', [['find...By', select, 200], ['Member', 'f.member = ?1', 150], ['And', 'and', 70], ['Paid', 'f.paid', 110], ['False', '= false', 120]]],
        over: ['findByAmountGreaterThanOrderByAmountDesc(int amount)', [['find...By', select, 200], ['Amount', 'f.amount', 100], ['GreaterThan', '> ?1', 120], ['OrderBy', 'order by', 100], ['AmountDesc', 'f.amount desc', 130]]],
        wrong: ['findByMembre(String member)', [['find...By', select, 200], ['Membre', '?', 150]]],
      };
      const [method, words] = cases[name], wrong = name === 'wrong';
      let s = k.heading(title, wrong ? t('A name that Fee does not have.', 'Un nombre que Fee no tiene.') : t('Each word of the name is a piece of the query.', 'Cada palabra del nombre es un pedazo de la consulta.')) + k.moment('start');
      s += k.code('method', 35, 92, 450, 'FeeRepository.java', [`List<Fee> ${method};`], { size: 11, info: t('A method of the interface, with no body and no query.', 'Un método de la interfaz, sin cuerpo y sin consulta.') });
      s += k.code('fee', 535, 92, 190, 'Fee.java', ['class Fee {', '  String member;', '  int amount;', '  boolean paid;', '}'], { info: t('The entity, shortened. The words of the name are looked up here.', 'La entidad, abreviada. Las palabras del nombre se buscan acá.') });
      let x = 35;
      words.forEach(([word, piece, w], i) => {
        const bad = wrong && i === 1;
        s += k.box(x, 246, w, 36, '', '', bad ? C.red : C.orange, `word${i}`, t('A word of the name of the method.', 'Una palabra del nombre del método.'));
        s += k.mono(x + w / 2, 269, word, 13, bad ? C.red : C.orange, 'middle', 'font-weight="700"');
        s += k.line(x + w / 2, 285, x + w / 2, 316, bad ? C.red : C.blue);
        s += k.box(x, 320, w, 36, '', '', bad ? C.red : C.blue, `piece${i}`, t('What that word says in the query.', 'Lo que dice esa palabra en la consulta.'));
        s += k.mono(x + w / 2, 342, piece, 12, C.ink, 'middle');
        x += w + 10;
      });
      s += wrong
        ? k.code('query', 35, 382, 690, t('the context does not start', 'el contexto no arranca'), ["No property membre found for type Fee! Did you mean 'member'?"], { color: C.red, info: t('The message at the bottom of the exception.', 'El mensaje que está al fondo de la excepción.') })
        : k.code('query', 35, 382, 690, t('the query, ready before the first call', 'la consulta, lista antes de la primera llamada'), [words.map((w) => w[1]).join(' ')], { color: C.blue, info: t('Written in JPQL, the query language of JPA: it names the class and its fields, not the table.', 'Escrita en JPQL, el lenguaje de consultas de JPA: nombra la clase y sus campos, no la tabla.') });
      k.toggle('name', 'Method', 'Método', [['unpaid', 'two conditions', 'dos condiciones'], ['over', 'with an order', 'con un orden'], ['wrong', 'a wrong name', 'un nombre mal escrito']], name);
      return s;
    }

    const which = k.value('which', 'query');
    const cases = {
      query: ['debtorsOver(50)', ['@Query("select f.member from Fee f', '  where f.paid = false ...")', 'List<String> debtorsOver(long amount);'], '[Ana]', t('Your query, run by the proxy.', 'Tu consulta, y la corre el proxy.')],
      name: ['findByMember("Ana")', ['// no query: the name says it', 'List<Fee> findByMember(', '    String member);'], '[Ana 30, Ana 25]', t('The query that came out of the name.', 'La consulta que salió del nombre.')],
      base: ['findById(1L)', ['// nothing: it is inherited', 'interface FeeRepository', '    extends JpaRepository<Fee, Long>'], 'Ana 30', t('An inherited method goes to the object behind.', 'Un método heredado va al objeto de atrás.')],
    };
    const [call, lines, answer, claim] = cases[which];
    let s = k.heading(title, claim) + k.moment('call');
    s += k.caller('test', 35, 180, 170, t('a test', 'un test'), call, { info: t('Who calls. What it has in its hand is the proxy.', 'Quien llama. Lo que tiene en la mano es el proxy.') });
    s += k.container('container', 240, 108, 485, 204);
    s += k.ring('ring', 260, 146, 290, 150, 'feeRepository: JDK dynamic proxy', { info: t('The proxy knows, since startup, what each method of the interface does.', 'El proxy sabe, desde el arranque, qué hace cada método de la interfaz.') });
    const rows = [
      ['base', 'rowBase', 'SimpleJpaRepository', t('The methods that you inherit go here: save, findById, count...', 'Los métodos que heredás van acá: save, findById, count...')],
      ['name', 'rowName', t('query from the name', 'consulta del nombre'), t('The query that Spring Data made from the name of the method.', 'La consulta que Spring Data armó con el nombre del método.')],
      ['query', 'rowQuery', t('query of @Query', 'consulta de @Query'), t('The query that you wrote on the method.', 'La consulta que escribiste sobre el método.')],
    ];
    rows.forEach(([id, node, text, info], i) => {
      const y = 170 + i * 38, on = id === which;
      s += k.box(284, y, 242, 32, '', '', on ? C.blue : C.line, node, info);
      s += k.txt(405, y + 21, text, 13, on ? C.blue : C.muted, 'middle', on ? 'font-weight="700"' : '');
      if (on) s += k.call(209, 205, 280, y + 16) + k.line(530, y + 16, 575, 224, C.blue);
    });
    s += k.box(580, 196, 130, 56, 'EntityManager', '', C.blue, 'em', t('The object of JPA that talks to the database.', 'El objeto de JPA que habla con la base.'));
    s += k.line(645, 255, 645, 346, C.blue);
    s += k.txt(655, 334, 'SQL', 11.5, C.blue, 'start', 'font-weight="700"');
    s += k.cyl(580, 350, 130, 80, 'FEE', t('the table', 'la tabla'), C.ink, 'db', t('Ana 30 and Ana 25, not paid; Bruno 60, paid; Bruno 40, not paid.', 'Ana 30 y Ana 25, sin pagar; Bruno 60, pagada; Bruno 40, sin pagar.'));
    s += k.code('code', 35, 340, 300, 'FeeRepository.java', lines, { info: t('What the club wrote for this method.', 'Lo que escribió el club para este método.') });
    s += k.output('out', 365, 350, 180, 'TERMINAL', [answer], { info: t('What the call returns.', 'Lo que devuelve la llamada.') });
    k.toggle('which', 'Method', 'Método', [['query', 'with @Query', 'con @Query'], ['name', 'by its name', 'por su nombre'], ['base', 'inherited', 'heredado']], which);
    return s;
  },

  experiment: B('In the second scene, choose the wrong name. Which word cannot be found in `Fee`, and what is left in the place of the query?', 'En la segunda escena, elegí el nombre mal escrito. ¿Qué palabra no se encuentra en `Fee`, y qué queda en el lugar de la consulta?'),

  lab: [
    {
      title: B('Methods that you did not write', 'Métodos que no escribiste'),
      text: B('Open `FeeRepository`: it is an interface, and it does not mention `save`, `findById`, `count` or `deleteById`. The experiment starts the application with an empty database and calls the four.', 'Abrí `FeeRepository`: es una interfaz, y no nombra ni `save`, ni `findById`, ni `count`, ni `deleteById`. El experimento arranca la aplicación con una base vacía y llama a los cuatro.'),
      open: ['FeeRepository.java', 'Fee.java', 'DataRepositoriesTest.java'],
      predict: B('Where do those four methods come from, if the club has no class that implements the interface?', '¿De dónde salen esos cuatro métodos, si el club no tiene ninguna clase que implemente la interfaz?'),
      scene: 0,
      run: 'inherited',
      see: [T('The fee was saved, found, counted and deleted.', 'La cuota se guardó, se encontró, se contó y se borró.', 'Saved with id: 1', 'Found: Ana 30', 'How many: 1', 'After deleting it: 0')],
      why: B('`JpaRepository` extends `PagingAndSortingRepository`, which extends `CrudRepository`: the four are declared there. The code is brought by Spring Data. `<Fee, Long>` tells it which entity to work with, and which type its id has.', '`JpaRepository` extiende a `PagingAndSortingRepository`, que extiende a `CrudRepository`: los cuatro están declarados ahí. El código lo trae Spring Data. `<Fee, Long>` le dice con qué entidad trabajar, y de qué tipo es su id.'),
      limit: B('By default, each inherited method has its own transaction. If two calls have to be saved together or not at all, the `@Transactional` goes on the method of your service that makes both.', 'Por defecto, cada método heredado tiene su propia transacción. Si dos llamadas se tienen que guardar juntas o ninguna, el `@Transactional` va en el método de tu servicio que hace las dos.'),
    },
    {
      title: B('Who answers', 'Quién contesta'),
      text: B('The experiment asks the container for a `FeeRepository` and looks at what it got, and at the object behind. In your IDE, put a breakpoint on the first `println` and look at the type of the variable `fees`.', 'El experimento le pide al contenedor un `FeeRepository` y mira qué le dieron, y qué objeto hay detrás. En tu IDE, poné un breakpoint en el primer `println` y mirá el tipo de la variable `fees`.'),
      open: ['ClubApplication.java', 'DataRepositoriesTest.java'],
      predict: B('It is a proxy. Of which of the two kinds, if what there is to imitate is an interface?', 'Es un proxy. ¿De cuál de las dos clases, si lo que hay para imitar es una interfaz?'),
      scene: 0,
      run: 'realClass',
      see: [
        T('A JDK dynamic proxy, with an object of Spring Data behind.', 'Un JDK dynamic proxy, con un objeto de Spring Data detrás.', 'Bean name: feeRepository', 'Is it a JDK dynamic proxy? true', 'Behind it: SimpleJpaRepository', 'Is that one a FeeRepository? false'),
        I('The class of `fees` is called `$Proxy` and a number. There is no file with its code.', 'La clase de `fees` se llama `$Proxy` y un número. No hay ningún archivo con su código.'),
      ],
      why: B('The object behind does not know your interface: it only brings the inherited methods. The one that implements `FeeRepository` is the proxy, and the name of the bean comes from the name of the interface.', 'El objeto de atrás no conoce tu interfaz: solo trae los métodos heredados. El que implementa `FeeRepository` es el proxy, y el nombre del bean sale del nombre de la interfaz.'),
      limit: B('Nobody asked for it because Boot looks for repositories from the package of `ClubApplication` down. In Spring without Boot, or if they are in another package, you ask for it with `@EnableJpaRepositories`.', 'Nadie lo pidió porque Boot busca repositorios desde el paquete de `ClubApplication` hacia abajo. En Spring sin Boot, o si están en otro paquete, se pide con `@EnableJpaRepositories`.'),
    },
    {
      title: B('Three names, three queries', 'Tres nombres, tres consultas'),
      text: B('Now there are four fees: Ana 30 and Ana 25, not paid; Bruno 60, paid; Bruno 40, not paid. The experiment calls three methods and, under each one, prints the condition of the SQL that came out. `fee0_` is the alias that Hibernate gives to the table.', 'Ahora hay cuatro cuotas: Ana 30 y Ana 25, sin pagar; Bruno 60, pagada; Bruno 40, sin pagar. El experimento llama a tres métodos y, debajo de cada uno, imprime la condición del SQL que salió. `fee0_` es el alias que Hibernate le da a la tabla.'),
      open: ['FeeRepository.java', 'DataRepositoriesTest.java'],
      predict: B('Read `findByAmountGreaterThanOrderByAmountDesc` in parts. Which fees will it find with 28, and in which order?', 'Leé `findByAmountGreaterThanOrderByAmountDesc` por partes. ¿Qué cuotas va a encontrar con 28, y en qué orden?'),
      scene: 1,
      run: 'byName',
      see: [T('Each name, what it found and its condition.', 'Cada nombre, lo que encontró y su condición.', 'findByMember: [Ana 30, Ana 25]', '  where fee0_.member=?', 'findByMemberAndPaidFalse: [Bruno 40]', '  where fee0_.member=? and fee0_.paid=0', 'findByAmountGreaterThanOrderByAmountDesc: [Bruno 60, Bruno 40, Ana 30]', '  where fee0_.amount>? order by fee0_.amount desc')],
      why: B('After the first `By` come the fields of `Fee` and the keywords: `And`, `False`, `GreaterThan`, `OrderBy`, `Desc`. Each `?` takes a parameter of the method, in order; `False` leaves the value written.', 'Después del primer `By` vienen los campos de `Fee` y las palabras clave: `And`, `False`, `GreaterThan`, `OrderBy`, `Desc`. Cada `?` toma un parámetro del método, en orden; `False` deja el valor escrito.'),
      limit: B('The third name already takes effort to read. When a name needs one more condition, it is time to write the query.', 'El tercer nombre ya cuesta leerlo. Cuando a un nombre le hace falta una condición más, es hora de escribir la consulta.'),
    },
    {
      title: B('A query that you write', 'Una consulta que escribís vos'),
      text: B('`debtorsOver` looks for the members who owe more than an amount, adding up their unpaid fees. Its query is in `@Query`, in JPQL, the query language of JPA: it names the class `Fee` and its fields, not the table and its columns.', '`debtorsOver` busca a los socios que deben más de un importe, sumando sus cuotas sin pagar. Su consulta está en `@Query`, en JPQL, el lenguaje de consultas de JPA: nombra la clase `Fee` y sus campos, no la tabla y sus columnas.'),
      open: ['FeeRepository.java', 'DataRepositoriesTest.java'],
      predict: B('No unpaid fee is over 50. Will `debtorsOver(50)` come back empty? And does it matter that its name does not start with `find...By`?', 'Ninguna cuota sin pagar pasa de 50. ¿`debtorsOver(50)` va a volver vacío? ¿Y molesta que su nombre no empiece con `find...By`?'),
      scene: 2,
      run: 'written',
      see: [T('Ana: 30 and 25 are 55. Bruno only owes 40.', 'Ana: 30 y 25 son 55. Bruno solo debe 40.', 'debtorsOver: [Ana]', '  where fee0_.paid=0 group by fee0_.member having sum(fee0_.amount)>?')],
      why: B('Spring Data looks first for a query declared for the method. It found the one of `@Query`, so it did not read the name. `?1` is the first parameter.', 'Spring Data busca primero una consulta declarada para el método. Encontró la de `@Query`, así que no leyó el nombre. `?1` es el primer parámetro.'),
      limit: B('With `nativeQuery = true` the annotation takes SQL, with tables and columns. It lets you use everything that your database has, and ties you to it.', 'Con `nativeQuery = true` la anotación lleva SQL, con tablas y columnas. Te deja usar todo lo que tiene tu base, y te ata a ella.'),
      change: {
        text: B('In the query of `debtorsOver`, write `group by f.membre` in place of `group by f.member`. Run it again.', 'En la consulta de `debtorsOver`, escribí `group by f.membre` en lugar de `group by f.member`. Volvé a correr.'),
        result: B('It ends with `FAILED`, and neither of the two lines appears: the context does not start, because `Fee` has no field `membre`. Your query is also checked at startup.', 'Termina con `FAILED`, y no aparece ninguna de las dos líneas: el contexto no arranca, porque `Fee` no tiene un campo `membre`. Tu consulta también se comprueba al arrancar.'),
        covered: 'wrongQuery',
      },
    },
    {
      title: B('A name with a mistake', 'Un nombre con un error'),
      text: B('`WrongNameRepository`, at the end of the test, has a single method: `findByMembre`. It compiles. The experiment starts an application with that repository, and nobody calls the method.', '`WrongNameRepository`, al final del test, tiene un solo método: `findByMembre`. Compila. El experimento arranca una aplicación con ese repositorio, y nadie llama al método.'),
      open: ['DataRepositoriesTest.java', 'Fee.java'],
      predict: B('If nobody calls it, will the application start?', 'Si nadie lo llama, ¿la aplicación va a arrancar?'),
      scene: 1,
      run: 'wrongName',
      see: [T('It does not start, and the message says what is wrong. It calls property what in `Fee` is a field.', 'No arranca, y el mensaje dice qué está mal. Llama property a lo que en `Fee` es un campo.', "Cause: No property membre found for type Fee! Did you mean 'member'?")],
      why: B('The proxy prepares the queries of all its methods when it is created, and it is created at startup. To the compiler, `findByMembre` is a name like any other.', 'El proxy prepara las consultas de todos sus métodos cuando se crea, y se crea al arrancar. Para el compilador, `findByMembre` es un nombre como cualquier otro.'),
      limit: B('It finds fields that do not exist, not wrong questions: if you wanted the unpaid fees and wrote `findByPaidTrue`, everything starts and the answer is another one.', 'Encuentra campos que no existen, no preguntas equivocadas: si querías las cuotas sin pagar y escribiste `findByPaidTrue`, todo arranca y la respuesta es otra.'),
    },
    {
      title: B('One page, not everything', 'Una página, no todo'),
      text: B('`PagingAndSortingRepository` brings two more `findAll`: one that takes an order, `Sort`, and one that takes a page, `Pageable`. The experiment asks for page 0, of two fees, ordered by `amount`.', '`PagingAndSortingRepository` trae dos `findAll` más: uno que recibe un orden, `Sort`, y uno que recibe una página, `Pageable`. El experimento pide la página 0, de dos cuotas, ordenada por `amount`.'),
      open: ['DataRepositoriesTest.java'],
      predict: B('It brings two fees. Can it know how many there are in total?', 'Trae dos cuotas. ¿Puede saber cuántas hay en total?'),
      scene: 0,
      run: 'pages',
      see: [T('The two cheapest ones, and the total.', 'Las dos más baratas, y el total.', 'First page: [Ana 25, Ana 30]', 'Fees in total: 4', 'Pages: 2')],
      why: B('The method returns a `Page`: the fees of that page and also the total. To know the total, Spring Data runs another query that counts.', 'El método devuelve un `Page`: las cuotas de esa página y además el total. Para saber el total, Spring Data corre otra consulta que cuenta.'),
      limit: B('Pages are counted from 0: `PageRequest.of(1, 2)` is the second one. And counting a big table also has its cost.', 'Las páginas se cuentan desde 0: `PageRequest.of(1, 2)` es la segunda. Y contar una tabla grande también tiene su costo.'),
    },
    {
      title: B('Only what you want to offer', 'Solo lo que querés ofrecer'),
      text: B('`FeeReader` is another repository of the same entity, but it extends `Repository`, which has no methods. It declares a single one, `findAll`, copied from `CrudRepository`.', '`FeeReader` es otro repositorio de la misma entidad, pero extiende `Repository`, que no tiene métodos. Declara uno solo, `findAll`, copiado de `CrudRepository`.'),
      open: ['FeeReader.java', 'FeeRepository.java'],
      predict: B('Will `findAll` work, if it was not inherited? And what happens to whoever wants to save with a `FeeReader`?', '¿Va a funcionar `findAll`, si no se heredó? ¿Y qué le pasa a quien quiera guardar con un `FeeReader`?'),
      scene: 0,
      run: 'onlyReads',
      see: [T('It reads the four fees, and it has nothing with which to save.', 'Lee las cuatro cuotas, y no tiene con qué guardar.', 'It reads: [Ana 30, Ana 25, Bruno 60, Bruno 40]', 'Methods of FeeReader: 1', 'Does FeeReader have save? false', 'Does FeeRepository have save? true')],
      why: B('The method has the same signature as the one of `CrudRepository`, so the proxy sends it to `SimpleJpaRepository`. What you do not declare is not in the interface: calling `save` does not even compile.', 'El método tiene la misma firma que el de `CrudRepository`, así que el proxy lo manda a `SimpleJpaRepository`. Lo que no declarás no está en la interfaz: llamar a `save` ni siquiera compila.'),
      limit: B('It limits whoever has a `FeeReader`, not the table: another bean can ask for `FeeRepository` and write.', 'Limita a quien tiene un `FeeReader`, no a la tabla: otro bean puede pedir `FeeRepository` y escribir.'),
    },
  ],

  takeaway: B(
    'You declare an interface, and at startup Spring Data creates a proxy that implements it. What you inherit is done by `SimpleJpaRepository`; what you add becomes a query, the one of `@Query` or the one that its name says. A field that does not exist stops the startup.',
    'Declarás una interfaz, y al arrancar Spring Data crea un proxy que la implementa. Lo que heredás lo hace `SimpleJpaRepository`; lo que agregás se vuelve una consulta, la de `@Query` o la que dice su nombre. Un campo que no existe frena el arranque.',
  ),

  source: ['Spring Data JPA 2.5 · Working with Spring Data repositories', 'https://docs.spring.io/spring-data/jpa/docs/2.5.x/reference/html/#repositories'],

  changed: {
    since: '3.0',
    text: B('Since Spring Data 3.0, `PagingAndSortingRepository` no longer extends `CrudRepository`: whoever extends it and wants `save` also has to extend a CRUD interface. `JpaRepository` still brings both parts.', 'Desde Spring Data 3.0, `PagingAndSortingRepository` ya no extiende a `CrudRepository`: quien la extiende y quiere `save` tiene que extender también una interfaz CRUD. `JpaRepository` sigue trayendo las dos partes.'),
    source: ['Spring · ListCrudRepository and friends for Spring Data 3.0', 'https://spring.io/blog/2022/02/22/announcing-listcrudrepository-friends-for-spring-data-3-0'],
  },

  terms: [
    {
      id: 'repository',
      short: B('The object with which the application saves and finds its entities. With Spring Data you only write its interface.', 'El objeto con el que la aplicación guarda y busca sus entidades. Con Spring Data escribís solo su interfaz.'),
      more: B('The interface extends `Repository` or one of those that extend it: `CrudRepository`, `PagingAndSortingRepository` or `JpaRepository`. The object is a proxy, created at startup.', 'La interfaz extiende `Repository` o alguna de las que la extienden: `CrudRepository`, `PagingAndSortingRepository` o `JpaRepository`. El objeto es un proxy, creado al arrancar.'),
      match: { en: ['repository', 'repositories'], es: ['repositorio', 'repositorios'] },
      see: ['entity', 'proxy', 'derived-query'],
      scene: 0,
    },
    {
      id: 'derived-query',
      term: B('Derived query', 'Consulta derivada'),
      short: B('The query that Spring Data makes from the name of a method, such as `findByMemberAndPaidFalse`.', 'La consulta que Spring Data arma con el nombre de un método, como `findByMemberAndPaidFalse`.'),
      more: B('After the first `By` come fields of the entity and keywords: `And`, `Or`, `Between`, `LessThan`, `Like`, `In`, `OrderBy`. It is made at startup.', 'Después del primer `By` van campos de la entidad y palabras clave: `And`, `Or`, `Between`, `LessThan`, `Like`, `In`, `OrderBy`. Se arma al arrancar.'),
      match: { en: ['derived query', 'derived queries'], es: ['consulta derivada', 'consultas derivadas'] },
      see: ['repository', 'query-annotation'],
      scene: 1,
    },
    {
      id: 'query-annotation',
      term: B('@Query', '@Query'),
      short: B('It goes on a method of a repository and has its query written. The name of the method is no longer read.', 'Va sobre un método de un repositorio y tiene su consulta escrita. El nombre del método ya no se lee.'),
      more: B('It is written in JPQL, which names classes and fields; with `nativeQuery = true`, in the SQL of your database.', 'Se escribe en JPQL, que nombra clases y campos; con `nativeQuery = true`, en el SQL de tu base.'),
      match: { en: ['@Query'], es: ['@Query'] },
      see: ['derived-query', 'repository'],
      scene: 2,
    },
    {
      id: 'enable-jpa-repositories',
      term: B('@EnableJpaRepositories', '@EnableJpaRepositories'),
      short: B('It goes on a configuration class and tells Spring Data to look for repositories, and in which package.', 'Va sobre una clase de configuración y le dice a Spring Data que busque repositorios, y en qué paquete.'),
      more: B('With Boot you usually do not write it: the auto-configuration already looks for them from the package of the main class down.', 'Con Boot casi nunca lo escribís: la auto-configuración ya los busca desde el paquete de la clase principal hacia abajo.'),
      match: { en: ['@EnableJpaRepositories'], es: ['@EnableJpaRepositories'] },
      see: ['repository', 'auto-configuration'],
      figure: fig((t) => svg(360, 96,
        box(8, 34, 122, 30, [['@EnableJpaRepositories', 'gl-s gl-m']], 'gl-hot') + arrow(130, 49, 164, 49) + box(166, 34, 82, 30, [[t('a package', 'un paquete'), 'gl-b']]) + arrow(248, 49, 280, 49, 'gl-ok') + box(282, 34, 70, 30, ['proxies']) +
        label(207, 82, t('interfaces', 'interfaces'), 'gl-s', 'middle') + label(317, 82, 'beans', 'gl-s', 'middle'),
      ), B('It goes through the package and makes a bean for each interface of a repository that it finds.', 'Recorre el paquete y hace un bean por cada interfaz de un repositorio que encuentra.')),
    },
  ],

  quiz: [
    Q(
      B('The club only wrote the interface `FeeRepository`. When a service asks for it, what does it get?', 'El club solo escribió la interfaz `FeeRepository`. Cuando un servicio la pide, ¿qué recibe?'),
      [
        B('An object of a class that is generated on compiling, with a body per method', 'Un objeto de una clase que se genera al compilar, con un cuerpo por método'),
        B('A proxy that Spring Data creates at startup, with those methods', 'Un proxy que Spring Data crea al arrancar, con esos métodos'),
        B('The `EntityManager` of JPA, which already knows how to save and find entities', 'El `EntityManager` de JPA, que ya sabe guardar y buscar entidades'),
      ],
      1,
      B('At startup, Spring Data finds the interface and makes a proxy, which is the bean. It sends what is inherited to `SimpleJpaRepository`, and the search methods to their query.', 'Al arrancar, Spring Data encuentra la interfaz y hace un proxy, que es el bean. Lo heredado se lo manda a `SimpleJpaRepository`, y los métodos de búsqueda, a su consulta.'),
      [
        B('Compiling leaves only your interface. In `realClass`, the class of the object is called `$Proxy`, and it appears with the program running.', 'Al compilar queda solo tu interfaz. En `realClass`, la clase del objeto se llama `$Proxy`, y aparece con el programa en marcha.'),
        null,
        B('It works behind, but it does not have your methods: nobody could call `findByMember` on it.', 'Trabaja atrás, pero no tiene tus métodos: nadie le podría pedir `findByMember`.'),
      ],
      tip(
        2,
        at('The club leaves a list of jobs for the storeroom: put away a ball, look for a ball, count them. It does not say who does them.', 'El club deja una lista de tareas para el depósito: guardar una pelota, buscar una pelota, contarlas. No dice quién las hace.', { list: P.L(40, 40, 200, 110), j1: P.R(55, 50, ['put away', 'guardar'], '', 170), j2: P.R(55, 82, ['look for', 'buscar'], '', 170), j3: P.R(55, 114, ['count', 'contar'], '', 170) }),
        at('In the morning, before opening, an agency sends a person to the counter with that list in hand.', 'A la mañana, antes de abrir, una agencia manda a una persona al mostrador con esa lista en la mano.', { a: P.A(246, 95, 330, 95), who: P.B(340, 65, 190, 60, ['at the counter', 'en el mostrador'], 'hot'), ...P.Q(['Who will you ask for a ball?', '¿A quién le vas a pedir una pelota?'], 'hot', 195) }),
        at('That person, whom the club neither chose nor trained. The list is your interface, the agency is Spring Data, and who attends is the proxy.', 'A esa persona, que el club no eligió ni entrenó. La lista es tu interfaz, la agencia es Spring Data, y quien atiende es el proxy.', { who: P.B(340, 65, 190, 60, 'proxy', 'ok'), ...P.Q(['you write what; somebody else does it', 'vos escribís qué; otro lo hace'], 'ok', 195) }),
      ),
    ),
    Q(
      B('`Fee` has the field `member`, and a repository declares `findByMembre`. When does the mistake come out?', '`Fee` tiene el campo `member`, y un repositorio declara `findByMembre`. ¿Cuándo salta el error?'),
      [
        B('On compiling, because the name does not match any field of `Fee`', 'Al compilar, porque el nombre no coincide con ningún campo de `Fee`'),
        B('On the first call, when the database does not find the column', 'En la primera llamada, cuando la base no encuentra la columna'),
        B('At startup, when Spring Data prepares the queries of the repository', 'Al arrancar, cuando Spring Data prepara las consultas del repositorio'),
      ],
      2,
      B('The queries are made when the proxy is created. `membre` is not a field of `Fee`, so the bean cannot be created and the context does not start.', 'Las consultas se arman cuando se crea el proxy. `membre` no es un campo de `Fee`, así que el bean no se puede crear y el contexto no arranca.'),
      [
        B('The compiler does not read inside names: in the lab, `WrongNameRepository` compiles.', 'El compilador no lee adentro de los nombres: en el laboratorio, `WrongNameRepository` compila.'),
        B('In `wrongName` nobody called the method, and there was a failure anyway. No SQL came out.', 'En `wrongName` nadie llamó al método, e igual hubo una falla. No salió ningún SQL.'),
        null,
      ],
      tip(
        2,
        at('The club travels to play. The list for the bus says Ana, Bruno and Crala.', 'El club viaja a jugar. La lista del micro dice Ana, Bruno y Crala.', { list: P.L(40, 50, 230, 60), n1: P.R(55, 67, 'Ana', '', 60), n2: P.R(125, 67, 'Bruno', '', 60), n3: P.R(195, 67, 'Crala', 'gold', 60), bus: P.B(420, 50, 170, 60, ['the bus', 'el micro']) }),
        at('With the engine off, the driver compares the whole list with the file of members: Ana, Bruno, Carla.', 'Con el motor apagado, el chofer compara la lista entera con el fichero de socios: Ana, Bruno, Carla.', { file: P.L(40, 125, 230, 46), f1: P.R(55, 135, 'Ana', 'dim', 60), f2: P.R(125, 135, 'Bruno', 'dim', 60), f3: P.R(195, 135, 'Carla', 'dim', 60), ...P.Q(['Where is the bus when Crala does not appear?', '¿Dónde está el micro cuando Crala no aparece?'], 'hot', 205) }),
        at('At the door of the club: it did not leave. The list is the names of the methods, the file is the entity, and leaving is the startup of the context.', 'En la puerta del club: no salió. La lista son los nombres de los métodos, el fichero es la entidad, y salir es el arranque del contexto.', { n3: P.R(195, 67, 'Crala', 'bad', 60), bus: P.B(420, 50, 170, 60, ['did not leave', 'no salió'], 'bad'), ...P.Q(['checked before the trip', 'se comprueba antes del viaje'], 'ok', 205) }),
      ),
    ),
    Q(
      B('A method is called `findByPaidTrue`, and has on top `@Query("select f from Fee f where f.paid = false")`. What does it return?', 'Un método se llama `findByPaidTrue`, y tiene arriba `@Query("select f from Fee f where f.paid = false")`. ¿Qué devuelve?'),
      [
        B('The paid fees, because the name of the method wins', 'Las cuotas pagadas, porque el nombre del método gana'),
        B('The unpaid fees, because the written query wins', 'Las cuotas sin pagar, porque la consulta escrita gana'),
        B('Nothing: they contradict each other, and it does not start', 'Nada: se contradicen, y por eso el contexto no arranca'),
      ],
      1,
      B('Spring Data looks first for a declared query, and uses the one of `@Query`. The name is only read when there is none: it can say anything, even something false.', 'Spring Data busca primero una consulta declarada, y usa la de `@Query`. El nombre se lee solo cuando no hay ninguna: puede decir cualquier cosa, hasta algo falso.'),
      [
        B('The name is the second option. If it had to be read, `debtorsOver` could not work: it does not have a `By`.', 'El nombre es la segunda opción. Si hubiera que leerlo, `debtorsOver` no podría funcionar: no tiene ningún `By`.'),
        null,
        B('Nobody compares one with the other. Startup stops for a field that does not exist, and `paid` exists.', 'Nadie compara uno con la otra. El arranque se frena por un campo que no existe, y `paid` existe.'),
      ],
      tip(
        2,
        at('At the bakery of the neighbourhood, the baker makes the cake that the label of the box says.', 'En la panadería del barrio, el panadero hace la torta que dice la etiqueta de la caja.', { b1: P.B(60, 60, 200, 80, ['Box 1', 'Caja 1']), l1: P.R(105, 146, ['chocolate', 'chocolate'], 'gold', 110) }),
        at('If somebody leaves a note with the recipe, the baker follows the note and does not look at the label. Box 2 has both.', 'Si alguien deja una nota con la receta, el panadero sigue la nota y no mira la etiqueta. La caja 2 tiene las dos.', { b2: P.B(380, 60, 200, 80, ['Box 2', 'Caja 2'], 'hot'), l2: P.R(425, 146, ['chocolate', 'chocolate'], 'gold', 110), n2: P.R(405, 34, ['note: lemon', 'nota: limón'], 'hot', 150), ...P.Q(['What will be in box 2?', '¿Qué va a haber en la caja 2?'], 'hot', 208) }),
        at('A lemon cake, in a box that says chocolate. The note is the written query, and the label is the name of the method.', 'Una torta de limón, en una caja que dice chocolate. La nota es la consulta escrita, y la etiqueta es el nombre del método.', { b2: P.B(380, 60, 200, 80, ['lemon', 'limón'], 'ok'), l2: P.R(425, 146, ['chocolate', 'chocolate'], 'dim', 110), ...P.Q(['the label was not read', 'la etiqueta no se leyó'], 'ok', 208) }),
      ),
    ),
  ],
}));

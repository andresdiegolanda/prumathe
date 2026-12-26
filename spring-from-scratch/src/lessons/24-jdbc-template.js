/* 24 JdbcTemplate: every query with plain JDBC repeats the same steps. The template does the repeated
   ones, and leaves you the SQL and what you expect back. It takes a connection from the DataSource for
   each operation, and gives it back at the end. */
SPRING_LESSON('jdbc-template', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Asking a database for something takes seven steps, and five are always the same. Let somebody else do those.', 'Pedirle algo a una base de datos lleva siete pasos, y cinco son siempre iguales. Que esos los haga otro.'),

  scenes: [
    F(
      B('Seven steps for one query', 'Siete pasos para una consulta'),
      [
        M('The club wants the names of its members, which are in a database. With JDBC, the part of Java that talks to databases, the first thing is to open a connection.', 'El club quiere los nombres de sus socios, que están en una base de datos. Con JDBC, la parte de Java que habla con las bases, lo primero es abrir una conexión.', { go: ['getConnection', 'plain:1', 'r1', 'orange'], mark: ['plain:1', 'r1'], at: 'plain' }),
        M('Only two steps are about the club: the SQL, which says what you ask for, and what you do with each row that comes back.', 'Solo dos pasos hablan del club: el SQL, que dice qué pedís, y lo que hacés con cada fila que vuelve.', { add: [['chip', 618, 142, B('yours', 'tuyo'), 'amber'], ['chip', 618, 256, B('yours', 'tuyo'), 'amber']], mark: ['plain:3', 'plain:6', 'r2', 'r5'], at: 'plain' }),
        M('The other five are the same in every query: open, run, go through the rows, close, and deal with the error. Forget to close, and the connection stays taken.', 'Los otros cinco son iguales en cualquier consulta: abrir, ejecutar, recorrer las filas, cerrar y ocuparse del error. Si te olvidás de cerrar, la conexión queda tomada.', { mark: ['plain:1', 'plain:4', 'plain:5', 'plain:7', 'plain:8', 'r1', 'r3', 'r4', 'r6', 'r7'], at: 'plain' }),
        M('`JdbcTemplate` is a class of Spring that does those five. You are left with the two that are yours.', '`JdbcTemplate` es una clase de Spring que hace esos cinco. A vos te quedan los dos que son tuyos.', { add: [['chip', 618, 104, 'JdbcTemplate', 'sky'], ['chip', 618, 180, 'JdbcTemplate', 'sky'], ['chip', 618, 218, 'JdbcTemplate', 'sky'], ['chip', 618, 294, 'JdbcTemplate', 'sky'], ['chip', 618, 332, 'JdbcTemplate', 'sky']], mark: ['r2', 'r5'], at: 'r5' }),
      ],
      B('The template does not write or correct the SQL. If the query asks for the wrong thing, it will bring you the wrong thing, with the connection well closed.', 'El template no escribe ni corrige el SQL. Si la consulta pide lo que no es, te va a traer lo que no es, con la conexión bien cerrada.'),
    ),
    F(
      B('Three beans and a database', 'Tres beans y una base'),
      [
        M('To open connections, somebody has to know where the database is. That is the `DataSource`: an object that gives a connection to whoever asks for one.', 'Para abrir conexiones, alguien tiene que saber dónde está la base. Ese es el `DataSource`: un objeto que le da una conexión a quien se la pide.', { go: ['dataSource', 'config:2', 'slot-data', 'green'], add: [['bean', 'data', 415, 288, 190, 'dataSource', 'EmbeddedDatabase'], ['arrow', 510, 347, 510, 374, 'green']], mark: ['config:2', 'db'], at: 'data' }),
        M('The template is another bean. It receives the `DataSource` as a parameter, and that is all it needs.', 'El template es otro bean. Recibe el `DataSource` como parámetro, y no necesita nada más.', { go: ['jdbcTemplate', 'config:4', 'slot-template', 'green'], add: [['bean', 'template', 415, 208, 190, 'jdbcTemplate', 'JdbcTemplate'], ['inject', 510, 286, 510, 267]], mark: ['config:4'], at: 'template' }),
        M('The repository of the club receives the template. In its code there is SQL, and not one connection.', 'El repositorio del club recibe el template. En su código hay SQL, y ni una conexión.', { go: ['clubRepository', 'config:6', 'slot-repository', 'green'], add: [['bean', 'repository', 415, 128, 190, 'clubRepository', 'ClubRepository'], ['inject', 510, 206, 510, 187]], mark: ['config:6', 'config:7'], at: 'repository' }),
        M('One template is enough for every repository: many calls can use it at the same time. And creating it took no connection: it will ask for one when there is something to do.', 'Con un template alcanza para todos los repositorios: lo pueden usar muchas llamadas a la vez. Y crearlo no tomó ninguna conexión: la va a pedir cuando haya algo que hacer.', { mark: ['template'], at: 'template' }),
      ],
      B('This `DataSource` is for learning: it opens a new connection each time. One for production lends connections that are already open. The other two beans would not notice the change.', 'Este `DataSource` es para aprender: abre una conexión nueva cada vez. Uno de producción presta conexiones que ya están abiertas. Los otros dos beans no notarían el cambio.'),
    ),
    F(
      B('One query, from end to end', 'Una consulta, de punta a punta'),
      [
        M('The test asks for the name of member 1. The repository passes three things to the template: the SQL, the type that it expects, and the value that goes in the place of the `?`.', 'El test pide el nombre del socio 1. El repositorio le pasa tres cosas al template: el SQL, el tipo que espera, y el valor que va en el lugar del `?`.', { go: ['memberName(1)', 'test', 'repository', 'purple'], mark: ['sql:2', 'sql:3'], at: 'sql' }),
        M('Only now does the template ask the `DataSource` for a connection.', 'Recién ahora el template le pide una conexión al `DataSource`.', { go: [B('connection', 'conexión'), 'data', 'template', 'blue'], add: [['card', 613, 284, 99, 30, B('connection', 'conexión'), '', 'blue']], mark: ['data'], at: 'template' }),
        M('With it, it runs the SQL. The database answers with one row.', 'Con ella ejecuta el SQL. La base contesta con una fila.', { go: ['Ana', 'db', 'template', 'green'], mark: ['db'], at: 'db' }),
        M('It has the answer, so it gives the connection back. It does the same when the query fails: you do not have to remember.', 'Ya tiene la respuesta, así que devuelve la conexión. Hace lo mismo cuando la consulta falla: no te tenés que acordar.', { go: [B('connection', 'conexión'), 'template', 'data', 'blue'], add: [['chip', 622, 322, B('returned', 'devuelta'), 'sky']], mark: ['data'], at: 'data' }),
        M('And you get what you asked for: not a row, but a `String`. The next query starts again from the first step.', 'Y te llega lo que pediste: no una fila, sino un `String`. La próxima consulta empieza otra vez desde el primer paso.', { go: ['Ana', 'template', 'out', 'green'], add: [['chip', 41, 302, 'Ana', 'mint']], mark: ['out'], at: 'out' }),
      ],
      B('`queryForObject` and `queryForMap` expect exactly one row: with none, or with two, they throw an exception. `queryForList` accepts any number, even zero.', '`queryForObject` y `queryForMap` esperan exactamente una fila: con ninguna, o con dos, lanzan una excepción. `queryForList` acepta cualquier cantidad, incluso cero.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;

    if (step === 0) {
      // Which steps are yours is said by a beat: until then, or until the reader touches the control, it is not drawn.
      const who = k.value('who', 'plain'), plain = who === 'plain', touched = k.state.who !== undefined;
      let s = k.heading('JDBCTEMPLATE', !touched ? t('One query, seven steps.', 'Una consulta, siete pasos.') : plain ? t('Seven steps, and only two are yours.', 'Siete pasos, y solo dos son tuyos.') : t('The template does what repeats.', 'El template hace lo que se repite.')) + k.moment('call');
      s += plain
        ? k.code('plain', 35, 100, 330, 'PlainClubRepository.java', ['var c = dataSource.getConnection();', 'var s = c.prepareStatement(', '    "SELECT name FROM member");', 'var rows = s.executeQuery();', 'while (rows.next())', '  names.add(rows.getString("name"));', 'rows.close(); s.close(); c.close();', 'catch (SQLException e) { ... }'], {
          info: t('One query with plain JDBC, shortened. The lab has the whole class.', 'Una consulta con JDBC a mano, abreviada. El laboratorio tiene la clase entera.'),
          lines: { 3: t('Yours: what you ask for.', 'Tuya: qué pedís.'), 6: t('Yours: what you do with each row.', 'Tuya: qué hacés con cada fila.') },
        })
        : k.code('plain', 35, 100, 330, 'ClubRepository.java', ['jdbc.queryForList(', '    "SELECT name FROM member",', '    String.class);'], {
          info: t('The same query with the template: the SQL, and what you want from each row.', 'La misma consulta con el template: el SQL, y qué querés de cada fila.'),
        });
      const rows = [
        [t('Open the connection', 'Abrir la conexión'), 0], [t('Say the SQL', 'Decir el SQL'), 1], [t('Run it', 'Ejecutarlo'), 0], [t('Go through the rows', 'Recorrer las filas'), 0],
        [t('Use each row', 'Usar cada fila'), 1], [t('Close everything', 'Cerrar todo'), 0], [t('Deal with the error', 'Ocuparse del error'), 0],
      ];
      rows.forEach(([label, yours], i) => {
        const y = 100 + i * 38;
        s += k.box(400, y, 208, 30, label, '', yours || plain ? C.orange : C.blue, `r${i + 1}`, yours ? t('This one changes with each query: it is yours.', 'Este cambia con cada consulta: es tuyo.') : t('This one is the same in every query.', 'Este es igual en todas las consultas.'));
        if (yours && touched) s += k.chip(618, y + 4, t('yours', 'tuyo'), C.amber);
        else if (!yours && !plain) s += k.chip(618, y + 4, 'JdbcTemplate', C.sky);
      });
      k.toggle('who', 'Written with', 'Escrito con', [['plain', 'plain JDBC', 'JDBC a mano'], ['template', 'JdbcTemplate', 'JdbcTemplate']], who);
      return s;
    }

    // The data zone: who uses the template, the template, the DataSource and, outside, the database.
    const db = () => k.cyl(430, 378, 160, 68, 'H2', t('the tables of the club', 'las tablas del club'), C.ink, 'db', t('The database, outside the container: MEMBER, FEE, PAYMENT and BOOKING. In this lab it lives in memory.', 'La base de datos, afuera del contenedor: MEMBER, FEE, PAYMENT y BOOKING. En este laboratorio vive en memoria.'));

    if (step === 1) {
      let s = k.heading('JDBCTEMPLATE', t('Each bean only knows the next one.', 'Cada bean solo conoce al que sigue.')) + k.moment('start');
      s += k.code('config', 35, 100, 330, 'ClubConfig.java', ['@Bean', 'DataSource dataSource()', '@Bean', 'JdbcTemplate jdbcTemplate(DataSource ds)', '@Bean', 'ClubRepository clubRepository(', '    JdbcTemplate jdbc)'], {
        info: t('The three recipes, shortened: one method for each bean.', 'Las tres recetas, abreviadas: un método por bean.'),
      });
      s += k.container('container', 400, 104, 325, 252);
      s += k.bean('slot-repository', 415, 128, 190, t('third', 'tercero'), '', { state: 'ghost', info: t('The repository needs the template.', 'El repositorio necesita el template.') });
      s += k.bean('slot-template', 415, 208, 190, t('second', 'segundo'), '', { state: 'ghost', info: t('The template needs the DataSource.', 'El template necesita el DataSource.') });
      s += k.bean('slot-data', 415, 288, 190, t('first', 'primero'), '', { state: 'ghost', info: t('The DataSource needs no other bean. This one is an EmbeddedDatabase: a DataSource whose database lives in the memory of your program.', 'El DataSource no necesita otro bean. Este es un EmbeddedDatabase: un DataSource con la base en la memoria de tu programa.') });
      s += k.txt(618, 160, t('has the SQL', 'tiene el SQL'), 12, C.muted);
      s += k.txt(618, 240, t('does the steps', 'hace los pasos'), 12, C.muted);
      s += k.txt(618, 312, t('gives the', 'da las'), 12, C.muted) + k.txt(618, 328, t('connections', 'conexiones'), 12, C.muted);
      return s + db();
    }

    // What comes back, and the connection, appear with their beats; a method chosen by the reader shows them whole.
    const method = k.value('method', 'object'), touched = k.state.method !== undefined;
    const cases = {
      object: { call: 'memberName(1)', sql: ['jdbc.queryForObject(', '  "SELECT name FROM member WHERE id = ?",', '  String.class, 1);'], type: 'String', out: 'Ana', claim: t('One row with one column: a value.', 'Una fila con una columna: un valor.') },
      map: { call: 'fee(1)', sql: ['jdbc.queryForMap(', '  "SELECT id, amount, paid " +', '  "FROM fee WHERE id = ?", 1);'], type: 'Map<String, Object>', out: '{ID=1, AMOUNT=50, PAID=false}', claim: t('One row with several columns: a map.', 'Una fila con varias columnas: un mapa.') },
      list: { call: 'feesOf(1)', sql: ['jdbc.queryForList(', '  "SELECT id, amount FROM fee " +', '  "WHERE member_id = ?", 1);'], type: 'List<Map<String, Object>>', out: '[{ID=1, AMOUNT=50}, {ID=2, AMOUNT=30}]', claim: t('Any number of rows: a list.', 'Cualquier cantidad de filas: una lista.') },
      update: { call: 'markAsPaid(1)', sql: ['jdbc.update(', '  "UPDATE fee SET paid = TRUE WHERE id = ?",', '  1);'], type: 'int', out: '1', claim: t('A write: how many rows it touched.', 'Una escritura: cuántas filas tocó.') },
    };
    const now = cases[method];
    let s = k.heading('JDBCTEMPLATE', now.claim) + k.moment('call');
    s += k.container('container', 400, 104, 325, 252);
    s += k.caller('test', 35, 100, 190, t('a test', 'un test'), now.call, { info: t('Who calls. It asks the repository, and knows nothing about the database.', 'Quien llama. Le pide al repositorio, y no sabe nada de la base.') });
    s += k.code('sql', 35, 176, 335, 'ClubRepository.java', now.sql, {
      info: t('What you write: the SQL, what you expect back, and the value of each ?.', 'Lo que escribís: el SQL, qué esperás que vuelva, y el valor de cada ?.'),
    });
    s += k.output('out', 35, 280, 335, now.type, [touched ? now.out : ''], { info: t('What the template returns, with its type above.', 'Lo que devuelve el template, con su tipo arriba.') });
    s += k.bean('repository', 415, 128, 190, 'clubRepository', 'ClubRepository', { info: t('It has the SQL of the club, and calls the template.', 'Tiene el SQL del club, y llama al template.') });
    s += k.bean('template', 415, 208, 190, 'jdbcTemplate', 'JdbcTemplate', { info: t('It does the steps that repeat, and gives the connection back.', 'Hace los pasos que se repiten, y devuelve la conexión.') });
    s += k.bean('data', 415, 288, 190, 'dataSource', 'EmbeddedDatabase', { info: t('It gives a connection to whoever asks for one. An EmbeddedDatabase is a DataSource whose database lives in the memory of your program.', 'Le da una conexión a quien se la pide. Un EmbeddedDatabase es un DataSource con la base en la memoria de tu programa.') });
    s += k.call(229, 125, 411, 146) + k.call(510, 187, 510, 205) + k.call(510, 267, 510, 285);
    s += k.route([[609, 236], [662, 236], [662, 412], [594, 412]], C.blue, true);
    const open = t('Open only while the template uses it: it belongs to this query and to no other.', 'Abierta solo mientras el template la usa: es de esta consulta y de ninguna otra.');
    s += touched ? k.box(613, 284, 99, 30, t('connection', 'conexión'), '', C.blue, 'conn', open) : k.bean('conn', 613, 284, 99, t('connection', 'conexión'), '', { state: 'ghost', h: 30, info: open });
    k.toggle('method', 'Method of the template', 'Método del template', [['object', 'queryForObject', 'queryForObject'], ['map', 'queryForMap', 'queryForMap'], ['list', 'queryForList', 'queryForList'], ['update', 'update', 'update']], method);
    return s + db();
  },

  experiment: B('In the third scene, go through the four methods. What changes in what comes back, and which part of the path is always the same?', 'En la tercera escena, recorré los cuatro métodos. ¿Qué cambia en lo que vuelve, y qué parte del camino es siempre igual?'),

  lab: [
    {
      title: B('The same query, twice', 'La misma consulta, dos veces'),
      text: B('`PlainClubRepository` reads the names with plain JDBC; `ClubRepository`, with the template. Open both and compare their methods `memberNames`. The tables are in `schema.sql`, and their data in `data.sql`.', '`PlainClubRepository` lee los nombres con JDBC a mano; `ClubRepository`, con el template. Abrí los dos y compará sus métodos `memberNames`. Las tablas están en `schema.sql`, y sus datos en `data.sql`.'),
      open: ['PlainClubRepository.java', 'ClubRepository.java', 'schema.sql', 'data.sql'],
      predict: B('In the class with plain JDBC, which lines would change if you asked for the courts instead of the names?', 'En la clase con JDBC a mano, ¿qué líneas cambiarían si pidieras las canchas en lugar de los nombres?'),
      scene: 0,
      run: 'sameQuery',
      see: [T('The same answer both times.', 'La misma respuesta las dos veces.', 'plain JDBC:   [Ana, Bruno, Carla]', 'JdbcTemplate: [Ana, Bruno, Carla]')],
      why: B('Only the SQL and what is done with each row are about the members. The rest would be the same for the courts, so the template does it. With `String.class` you tell it what you want from each row.', 'Solo el SQL y lo que se hace con cada fila hablan de los socios. El resto sería igual para las canchas, así que lo hace el template. Con `String.class` le decís qué querés de cada fila.'),
      limit: B('The plain class is not wrong: it closes everything. The template does not make the query faster; it takes away code that you can get wrong.', 'La clase a mano no está mal: cierra todo. El template no hace más rápida la consulta; te saca código en el que te podés equivocar.'),
    },
    {
      title: B('One value', 'Un valor'),
      text: B('`queryForObject` returns one value, of the type that you ask for. The experiment asks for a name, and then counts the fees of two members. Member 99 does not exist.', '`queryForObject` devuelve un valor, del tipo que le pedís. El experimento pide un nombre, y después cuenta las cuotas de dos socios. El socio 99 no existe.'),
      open: ['ClubRepository.java', 'JdbcTemplateTest.java'],
      predict: B('What will the count of fees of member 99 be: a number, `null` or an exception?', '¿Qué va a dar la cuenta de cuotas del socio 99: un número, `null` o una excepción?'),
      scene: 2,
      beside: { scene: 2, state: { method: 'object' } },
      run: 'oneValue',
      see: [T('A number: zero.', 'Un número: cero.', 'name of member 1: Ana', 'fees of member 1: 2', 'fees of member 99: 0')],
      why: B('A `COUNT(*)` always answers with one row, even when there is nothing to count. One row with one column is exactly what `queryForObject` expects.', 'Un `COUNT(*)` siempre contesta con una fila, aunque no haya nada para contar. Una fila con una columna es justo lo que espera `queryForObject`.'),
      limit: B('What matters is how many rows come back, not whether the member exists. Another query about the same member can end in another way.', 'Lo que importa es cuántas filas vuelven, no si el socio existe. Otra consulta sobre el mismo socio puede terminar de otra manera.'),
      change: {
        text: B('In `oneValue`, ask for the name of a member who is not there: `club.memberName(99)`. Run it again.', 'En `oneValue`, pedí el nombre de un socio que no está: `club.memberName(99)`. Volvé a correr.'),
        result: B('It ends with `FAILED` and prints none of the three lines. The message is `Incorrect result size: expected 1, actual 0`: that `SELECT` brought no row, and the method expects one.', 'Termina con `FAILED` y no imprime ninguna de las tres líneas. El mensaje es `Incorrect result size: expected 1, actual 0`: ese `SELECT` no trajo ninguna fila, y el método espera una.'),
        covered: 'noRow',
      },
    },
    {
      title: B('A row and a list', 'Una fila y una lista'),
      text: B('When you ask for several columns, one value is not enough. `queryForMap` brings one row and `queryForList` brings all of them. In your IDE, put a breakpoint on the first `println` of this method and open the variable `fee`.', 'Cuando pedís varias columnas, un valor no alcanza. `queryForMap` trae una fila y `queryForList` las trae todas. En tu IDE, poné un breakpoint en el primer `println` de este método y abrí la variable `fee`.'),
      open: ['ClubRepository.java', 'JdbcTemplateTest.java'],
      predict: B('Carla has no fees. What does `queryForList` return for her?', 'Carla no tiene cuotas. ¿Qué devuelve `queryForList` para ella?'),
      scene: 2,
      beside: { scene: 2, state: { method: 'map' } },
      run: 'rowAndList',
      see: [
        T('A map for a row, a list of maps for several, and an empty list for Carla.', 'Un mapa para una fila, una lista de mapas para varias, y una lista vacía para Carla.', 'fee 1: {ID=1, AMOUNT=50, PAID=false}', 'its amount: 50', 'fees of Ana: [{ID=1, AMOUNT=50}, {ID=2, AMOUNT=30}]', 'fees of Carla: []'),
        I('`fee` is a `LinkedCaseInsensitiveMap`: that is why `get("amount")` finds the key `AMOUNT`.', '`fee` es un `LinkedCaseInsensitiveMap`: por eso `get("amount")` encuentra la clave `AMOUNT`.'),
      ],
      why: B('Each row becomes a map, with the name of the column as the key. A list can hold any number of them, so zero rows is a normal answer. To see a list, choose `queryForList` in the drawing beside.', 'Cada fila se vuelve un mapa, con el nombre de la columna como clave. En una lista entra cualquier cantidad, así que cero filas es una respuesta normal. Para ver una lista, elegí `queryForList` en el dibujo de al lado.'),
      limit: B('In a map, the values are `Object`, and a key with a typing mistake gives `null`. It is good for looking at data; it is not a `Fee`.', 'En un mapa, los valores son `Object`, y una clave mal escrita da `null`. Sirve para mirar datos; no es una `Fee`.'),
    },
    {
      title: B('Write', 'Escribir'),
      text: B('`update` runs an `INSERT`, an `UPDATE` or a `DELETE`. The experiment records the payment of fee 1 and marks it as paid.', '`update` corre un `INSERT`, un `UPDATE` o un `DELETE`. El experimento registra el pago de la cuota 1 y la marca como paga.'),
      open: ['ClubRepository.java', 'JdbcTemplateTest.java'],
      predict: B('`update` returns an `int`. Is it the number of the fee, or something else?', '`update` devuelve un `int`. ¿Es el número de la cuota, u otra cosa?'),
      scene: 2,
      beside: { scene: 2, beat: 0 },
      run: 'write',
      see: [T('How many rows each one touched, and the fee read again.', 'Cuántas filas tocó cada uno, y la cuota leída de nuevo.', 'payments inserted: 1', 'fees updated: 1', 'fee 1 is paid: true')],
      why: B('The database says how many rows it changed, and the template passes that number on to you. Each value goes in the place of a `?`, in order. To see it in the drawing beside, choose `update`.', 'La base dice cuántas filas cambió, y el template te pasa ese número. Cada valor va en el lugar de un `?`, en orden. Para verlo en el dibujo de al lado, elegí `update`.'),
      limit: B('They are two separate writes: if the second one failed, the payment would already be there. The experiment changes the data, so `@DirtiesContext` throws its context away, and the database with it.', 'Son dos escrituras separadas: si fallara la segunda, el pago ya estaría. El experimento cambia los datos, así que `@DirtiesContext` descarta su contexto, y la base con él.'),
      change: {
        text: B('In `write`, mark as paid a fee that does not exist: `club.markAsPaid(99)`. Run it again.', 'En `write`, marcá como paga una cuota que no existe: `club.markAsPaid(99)`. Volvé a correr.'),
        result: B('It prints `fees updated: 0`, and ends with `FAILED` because the assertion expected 1. For the database, changing zero rows is not an error: whoever calls has to look at the number.', 'Imprime `fees updated: 0`, y termina con `FAILED` porque la aserción esperaba 1. Para la base, cambiar cero filas no es un error: el que llama tiene que mirar el número.'),
        covered: 'updateNothing',
      },
    },
    {
      title: B('Why the `?`', 'Por qué el `?`'),
      text: B('Somebody types a strange name: `nobody\' OR \'a\' = \'a`. The experiment counts the members with that name in two ways: with a `?`, and gluing the text to the SQL.', 'Alguien escribe un nombre raro: `nobody\' OR \'a\' = \'a`. El experimento cuenta los socios con ese nombre de dos maneras: con un `?`, y pegando el texto al SQL.'),
      open: ['ClubRepository.java', 'JdbcTemplateTest.java'],
      predict: B('The club has three members and nobody has that name. What does each way count?', 'El club tiene tres socios y nadie se llama así. ¿Cuánto cuenta cada manera?'),
      scene: 2,
      beside: { scene: 2, beat: 0 },
      run: 'parameterIsAValue',
      see: [T('With the `?`, none. Glued, everybody.', 'Con el `?`, ninguno. Pegado, todos.', 'as a parameter: 0', 'glued to the SQL: 3')],
      why: B('Glued, the quote closes the name and the rest becomes a condition that is always true. With the `?`, the SQL and the value travel apart, and the value is only a text to compare.', 'Pegado, la comilla cierra el nombre y el resto pasa a ser una condición que siempre se cumple. Con el `?`, el SQL y el valor viajan por separado, y el valor es solo un texto para comparar.'),
      limit: B('The template does not protect you from this by itself: both methods use it. What protects you is the `?`.', 'El template no te protege de esto por sí solo: los dos métodos lo usan. Lo que te protege es el `?`.'),
    },
    {
      title: B('When it takes the connection', 'Cuándo toma la conexión'),
      text: B('`WatchedDataSource` stands in front of the real `DataSource` and writes a line each time a connection is taken or returned. The experiment creates a template over it and makes two queries.', '`WatchedDataSource` se pone delante del `DataSource` real y escribe una línea cada vez que se toma o se devuelve una conexión. El experimento crea un template sobre él y hace dos consultas.'),
      open: ['WatchedDataSource.java', 'JdbcTemplateTest.java'],
      predict: B('Will there be a connection for the template, or one for each query? Will the first line come before or after `template created`?', '¿Va a haber una conexión para el template, o una para cada consulta? ¿La primera línea va a salir antes o después de `template created`?'),
      scene: 2,
      beside: { scene: 2, beat: 0 },
      run: 'connections',
      see: [T('One for each query, and none when the template is created.', 'Una por consulta, y ninguna al crear el template.', 'template created', 'connection 1: taken', 'connection 1: returned', 'name: Ana', 'connection 2: taken', 'connection 2: returned', 'fees: 2')],
      why: B('The template keeps the `DataSource`, not a connection. It takes one when an operation starts and returns it before giving you the answer.', 'El template guarda el `DataSource`, no una conexión. Toma una cuando empieza una operación y la devuelve antes de darte la respuesta.'),
      limit: B('It is like this here, where nothing joins the two queries. Several operations can also share one connection, but somebody has to ask for it: the template does not decide it on its own.', 'Es así acá, donde nada une las dos consultas. Varias operaciones también pueden compartir una conexión, pero alguien lo tiene que pedir: el template no lo decide solo.'),
    },
    {
      title: B('And when the query fails', 'Y cuando la consulta falla'),
      text: B('Now the SQL asks for the column `nickname`, which no table has. The same `WatchedDataSource` is watching.', 'Ahora el SQL pide la columna `nickname`, que no tiene ninguna tabla. El mismo `WatchedDataSource` está mirando.'),
      open: ['WatchedDataSource.java', 'JdbcTemplateTest.java'],
      predict: B('Nobody wrote a `close`, and the query ends in an exception. Does the connection stay taken?', 'Nadie escribió un `close`, y la consulta termina en una excepción. ¿La conexión queda tomada?'),
      scene: 2,
      beside: { scene: 2, beat: 0 },
      run: 'failedQuery',
      see: [T('No: everything that was taken was returned. And there is a second connection.', 'No: todo lo que se tomó se devolvió. Y hay una segunda conexión.', 'connection 1: taken', 'connection 1: returned', 'connection 2: taken', 'connection 2: returned', 'the query failed', 'taken: 2, returned: 2')],
      why: B('The template closes also when something fails. The second connection is for Spring: to explain the error, it asks the database which one it is, because each one has its own codes. It asks only once for each `DataSource`, and remembers the answer.', 'El template cierra también cuando algo falla. La segunda conexión es para Spring: para explicarte el error le pregunta a la base cuál es, porque cada una tiene sus propios códigos. Lo pregunta una sola vez por `DataSource`, y se guarda la respuesta.'),
      limit: B('This is about the connections that the template takes. If you call `getConnection()` yourself, closing it is still your job.', 'Esto vale para las conexiones que toma el template. Si llamás vos a `getConnection()`, cerrarla sigue siendo tu trabajo.'),
    },
  ],

  takeaway: B(
    '`JdbcTemplate` takes a connection from the `DataSource`, runs your SQL, goes through the rows and gives the connection back, even when it fails. You write the SQL, with a `?` for each value, and choose the method for what you expect: one value, one row, a list, or a write.',
    '`JdbcTemplate` toma una conexión del `DataSource`, ejecuta tu SQL, recorre las filas y devuelve la conexión, también cuando falla. Vos escribís el SQL, con un `?` por cada valor, y elegís el método según lo que esperás: un valor, una fila, una lista o una escritura.',
  ),

  source: ['Spring Framework 5.3 · Using JdbcTemplate', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/data-access.html#jdbc-JdbcTemplate'],

  changed: {
    since: '6.1',
    text: B('Since Spring Framework 6.1 there is also `JdbcClient`, which writes the same operations as a chain of calls: the SQL, its parameters and what you expect. Underneath, it uses a `JdbcTemplate`, which is still there.', 'Desde Spring Framework 6.1 está también `JdbcClient`, que escribe las mismas operaciones como una cadena de llamadas: el SQL, sus parámetros y qué esperás. Por debajo usa un `JdbcTemplate`, que sigue estando.'),
    source: ['Spring Framework · JdbcClient', 'https://docs.spring.io/spring-framework/docs/current/javadoc-api/org/springframework/jdbc/core/simple/JdbcClient.html'],
  },

  terms: [
    {
      id: 'data-source',
      short: B('The object that gives connections to a database. It knows the address, the user and the password, so that nobody else has to.', 'El objeto que da conexiones a una base de datos. Sabe la dirección, el usuario y la contraseña, así no los tiene que saber nadie más.'),
      more: B('It is an interface of Java, not of Spring. Some open a new connection each time; the ones for production usually keep several open and lend them: that is a pool.', 'Es una interfaz de Java, no de Spring. Algunos abren una conexión nueva cada vez; los de producción suelen tener varias abiertas y prestarlas: eso es un pool.'),
      match: { en: ['DataSource'], es: ['DataSource'] },
      see: ['jdbc-template'],
      scene: 1,
    },
    {
      id: 'jdbc-template',
      short: B('The class of Spring that runs your SQL and does everything around it: it takes the connection, goes through the rows, closes and translates the errors.', 'La clase de Spring que ejecuta tu SQL y hace todo lo que va alrededor: toma la conexión, recorre las filas, cierra y traduce los errores.'),
      more: B('Once created, many threads can share the same one. It is usually one more bean, which the repositories receive.', 'Una vez creado, muchos hilos pueden compartir el mismo. Suele ser un bean más, que los repositorios reciben.'),
      match: { en: ['JdbcTemplate'], es: ['JdbcTemplate'] },
      see: ['data-source', 'query'],
      scene: 2,
    },
    {
      id: 'query',
      short: B('A question to the database, written in SQL with `SELECT`. It answers with rows, which can be none.', 'Una pregunta a la base, escrita en SQL con `SELECT`. Contesta con filas, que pueden ser ninguna.'),
      more: B('A write (`INSERT`, `UPDATE`, `DELETE`) does not answer with rows, but with how many it touched. That is why the template has other methods for it.', 'Una escritura (`INSERT`, `UPDATE`, `DELETE`) no contesta con filas, sino con cuántas tocó. Por eso el template tiene otros métodos para ella.'),
      match: { en: ['query', 'queries'], es: ['consulta', 'consultas'] },
      see: ['jdbc-template'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('A repository uses `JdbcTemplate`. Who does what in each query?', 'Un repositorio usa `JdbcTemplate`. ¿Quién hace qué en cada consulta?'),
      [
        B('The template writes the SQL from your class, and you choose which class it is', 'El template escribe el SQL a partir de tu clase, y vos elegís qué clase es'),
        B('You write the SQL and say what you expect; the template opens, runs and closes', 'Vos escribís el SQL y decís qué esperás; el template abre, ejecuta y cierra'),
        B('You open and close the connection; the template runs the SQL and reads the rows', 'Vos abrís y cerrás la conexión; el template ejecuta el SQL y lee las filas'),
      ],
      1,
      B('What is different in each query is yours: the SQL, its values and what you want back. What repeats, from taking the connection to returning it, is done by the template.', 'Lo que cambia en cada consulta es tuyo: el SQL, sus valores y qué querés que vuelva. Lo que se repite, desde tomar la conexión hasta devolverla, lo hace el template.'),
      [
        B('Look at `ClubRepository`: each method has its `SELECT` or its `UPDATE` written in full.', 'Mirá `ClubRepository`: cada método tiene su `SELECT` o su `UPDATE` escrito entero.'),
        null,
        B('In `ClubRepository` there is no connection. In `connections` they were taken and returned without a single line of yours.', 'En `ClubRepository` no hay ninguna conexión. En `connections` se tomaron y se devolvieron sin una sola línea tuya.'),
      ],
      tip(
        2,
        at('Washing the shirts of the team by hand: fill the tub, choose the soap, scrub, rinse, wring, empty the tub.', 'Lavar a mano las camisetas del equipo: llenar la pileta, elegir el jabón, fregar, enjuagar, escurrir, vaciar la pileta.', P.tray('p', 70, ['fill|llenar', 'soap|jabón|gold', 'scrub|fregar', 'rinse|enjuagar', 'wring|escurrir', 'empty|vaciar'], { w: 80, x: 55, W: 530 })),
        at('The club buys a washing machine. This week there are shirts, and next week, towels.', 'El club compra un lavarropas. Esta semana hay camisetas, y la que viene, toallas.', { m: P.B(240, 135, 160, 34, ['washing machine', 'lavarropas'], 'hot'), ...P.Q(['What is still up to you each time?', '¿Qué seguís eligiendo vos cada vez?'], 'hot', 205) }),
        at('The soap, which depends on what you wash. The rest is the same for shirts and for towels. The machine is the template, and the soap is your SQL.', 'El jabón, que depende de lo que laves. El resto es igual para camisetas y para toallas. El lavarropas es el template, y el jabón es tu SQL.', { p0: P.R(65, 80, ['fill', 'llenar'], 'dim', 80), p1: P.R(150, 80, ['yours', 'tuyo'], 'ok', 80), p2: P.R(235, 80, ['scrub', 'fregar'], 'dim', 80), p3: P.R(320, 80, ['rinse', 'enjuagar'], 'dim', 80), p4: P.R(405, 80, ['wring', 'escurrir'], 'dim', 80), p5: P.R(490, 80, ['empty', 'vaciar'], 'dim', 80), m: P.B(240, 135, 160, 34, 'JdbcTemplate', 'ok'), ...P.Q(['what changes is yours; what repeats, its own', 'lo que cambia es tuyo; lo que se repite, suyo'], 'ok', 205) }),
      ),
    ),
    Q(
      B('There is no member 99. What does `queryForObject("SELECT name FROM member WHERE id = ?", String.class, 99)` do?', 'No hay ningún socio 99. ¿Qué hace `queryForObject("SELECT name FROM member WHERE id = ?", String.class, 99)`?'),
      [
        B('It returns `null`, because there is no name to convert', 'Devuelve `null`, porque no hay ningún nombre para convertir'),
        B('It returns an empty text, because it was asked for a `String`', 'Devuelve un texto vacío, porque le pidieron un `String`'),
        B('It throws an exception, because it expects one row', 'Lanza una excepción, porque espera una fila'),
      ],
      2,
      B('`queryForObject` expects exactly one row. If the row may not be there, `queryForList` returns an empty list, with no exception.', '`queryForObject` espera exactamente una fila. Si la fila puede no estar, `queryForList` devuelve una lista vacía, sin excepción.'),
      [
        B('It gives `null` when the row is there and its column is empty. Here it is the row that is missing.', 'Da `null` cuando la fila está y su columna está vacía. Acá lo que falta es la fila.'),
        B('The type says what to convert the value to, and here there is no value. It does not make one up.', 'El tipo dice a qué convertir el valor, y acá no hay valor. No inventa uno.'),
        null,
      ],
      tip(
        2,
        at('Two errands to the storeroom of the club. One says: bring the rackets of box 9. The other one: bring racket number 12, that one and no other.', 'Dos encargos al depósito del club. Uno dice: traé las raquetas de la caja 9. El otro: traé la raqueta número 12, esa y no otra.', { e1: P.B(50, 45, 230, 46, ['the rackets of box 9', 'las raquetas de la caja 9']), e2: P.B(360, 45, 230, 46, ['racket number 12', 'la raqueta número 12'], 'hot') }),
        at('Box 9 is empty, and there is no racket 12.', 'La caja 9 está vacía, y no hay raqueta 12.', { b1: P.R(105, 115, ['box 9: nothing', 'caja 9: nada'], 'dim', 120), b2: P.R(415, 115, ['12: not here', '12: no está'], 'bad', 120), ...P.Q(['Can both errands be handed in as done?', '¿Se pueden dar los dos encargos por cumplidos?'], 'hot', 190) }),
        at('Only the first one: an empty bag is still the content of box 9. The second one promised one racket, and comes back as a problem. So does the method that expects one row.', 'Solo el primero: una bolsa vacía sigue siendo el contenido de la caja 9. El segundo prometía una raqueta, y vuelve como un problema. Lo mismo el método que espera una fila.', { b1: P.R(105, 115, '[ ]', 'ok', 120), b2: P.R(415, 115, ['exception', 'excepción'], 'bad', 120), ...P.Q(['a list can be empty; a promised row cannot', 'una lista puede venir vacía; una fila prometida, no'], 'ok', 190) }),
      ),
    ),
    Q(
      B('One method makes two queries with the same `JdbcTemplate`, and nothing joins them. What happens with the connections?', 'Un método hace dos consultas con el mismo `JdbcTemplate`, y nada las une. ¿Qué pasa con las conexiones?'),
      [
        B('One is taken when the template is created, and returned when the context closes', 'Se toma una al crear el template, y se devuelve cuando se cierra el contexto'),
        B('The first query takes one, and the method has to close it after the second one', 'La primera consulta toma una, y el método la tiene que cerrar después de la segunda'),
        B('Each query takes its own from the `DataSource`, and returns it when it ends', 'Cada consulta toma la suya del `DataSource`, y la devuelve cuando termina'),
      ],
      2,
      B('The template keeps the `DataSource`, not a connection. In `connections`, two queries were two connections taken and two returned.', 'El template guarda el `DataSource`, no una conexión. En `connections`, dos consultas fueron dos conexiones tomadas y dos devueltas.'),
      [
        B('In `connections`, the line `template created` came out before any connection was taken.', 'En `connections`, la línea `template created` salió antes de que se tomara ninguna conexión.'),
        B('The method never sees a connection, so it has nothing to close. Look at `ClubRepository`.', 'El método nunca ve una conexión, así que no tiene qué cerrar. Mirá `ClubRepository`.'),
        null,
      ],
      tip(
        2,
        at('The office of the club has the keys of the court. The coach asks for one, trains, and hands it back at the counter.', 'La secretaría del club tiene las llaves de la cancha. El entrenador pide una, entrena, y la devuelve en el mostrador.', { o: P.B(40, 60, 160, 70, ['Office', 'Secretaría'], 'hot'), a: P.A(206, 95, 424, 95), c: P.B(430, 60, 170, 70, ['Coach', 'Entrenador'], '', ['morning', 'a la mañana']), key: P.R(85, 140, ['key', 'llave'], 'gold', 70) }),
        at('In the afternoon there is another training.', 'A la tarde hay otro entrenamiento.', { c: P.B(430, 60, 170, 70, ['Coach', 'Entrenador'], '', ['afternoon', 'a la tarde']), ...P.Q(['How does the coach get in?', '¿Cómo entra?'], 'hot', 200) }),
        at('The coach goes to the office again. What the coach remembers is where to ask; the key was handed back. The office is the DataSource, the key is a connection, and each training is a query.', 'Pasa otra vez por la secretaría: se guardó a dónde pedirla, no la llave. La secretaría es el DataSource, la llave es una conexión, y cada entrenamiento es una consulta.', { o: P.B(40, 60, 160, 70, 'DataSource', 'ok'), key: P.R(480, 140, ['key', 'llave'], 'gold', 70), ...P.Q(['asked for and handed back, each time', 'se pide y se devuelve, cada vez'], 'ok', 200) }),
      ),
    ),
  ],
}));

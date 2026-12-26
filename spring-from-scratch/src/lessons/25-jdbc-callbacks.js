/* 25 Callbacks: JdbcTemplate runs the query, and your callback says what to do with the result: one
   object for each row, one object for all of them, or something done with each row and nothing back. */
SPRING_LESSON('jdbc-callbacks', ({ B, M, F, Q, T, I, tip, at, P, svg, box, label, arrow, fig }) => ({
  intro: B('`JdbcTemplate` brings the rows. You tell it what to do with them, in one of three ways.', '`JdbcTemplate` trae las filas. Vos le decís qué hacer con ellas, de una de tres maneras.'),

  scenes: [
    F(
      B('One object for each row', 'Un objeto por cada fila'),
      [
        M('The repository wants the fees as `Fee` objects. It gives `query` the SELECT and a callback: a piece of code that you write and that somebody else calls.', 'El repositorio quiere las cuotas como objetos `Fee`. Le da a `query` el SELECT y un callback: un pedazo de código que escribís vos y que llama otro.', { go: ['query', 'code:1', 'jdbc', 'orange'], mark: ['code:1'], at: 'jdbc' }),
        M('`JdbcTemplate` runs the SELECT, stands on the first row and calls the callback with it. This one is a `RowMapper`: it reads one row and returns one object.', '`JdbcTemplate` corre el SELECT, se para en la primera fila y llama al callback con ella. Este es un `RowMapper`: lee una fila y devuelve un objeto.', { go: ['1 | Ana | 50', 'row1', 'callback', 'purple'], mark: ['row1', 'code:2', 'code:3', 'code:4'], at: 'callback' }),
        M('`JdbcTemplate` keeps that object in a list. The list is its job, not yours.', '`JdbcTemplate` guarda ese objeto en una lista. La lista es trabajo suyo, no tuyo.', { go: ['Fee', 'callback', 'slot1', 'orange'], add: [['pill', 510, 290, 200, 'Fee(1, Ana, 50)', 'amber']], mark: ['slot1'], at: 'slot1' }),
        M('It does the same with the other two rows: three rows, three calls, three objects. `query` returns the whole list.', 'Hace lo mismo con las otras dos filas: tres filas, tres llamadas, tres objetos. `query` devuelve la lista entera.', { add: [['pill', 510, 326, 200, 'Fee(2, Ana, 30)', 'amber'], ['pill', 510, 362, 200, 'Fee(3, Bruno, 50)', 'amber'], ['text', 397, 247, B('3 calls', '3 llamadas'), 11.5, 'purple', 'start']], mark: ['row2', 'row3'], at: 'slot3' }),
      ],
      B('A `RowMapper` works on the row that it is given: `JdbcTemplate` calls `next()`, not you. To put several rows together in one object, it is not enough.', 'Un `RowMapper` trabaja con la fila que le dan: a `next()` lo llama `JdbcTemplate`, no vos. Para juntar varias filas en un objeto, no alcanza.'),
    ),
    F(
      B('One object for the whole result', 'Un objeto para todo el resultado'),
      [
        M('The treasurer asks how much each member has to pay. Ana has two fees: two rows have to end up in one number.', 'El tesorero pregunta cuánto tiene que pagar cada socio. Ana tiene dos cuotas: dos filas tienen que terminar en un solo número.', { mark: ['row1', 'row2'], at: 'row2' }),
        M('This callback is a `ResultSetExtractor`. `JdbcTemplate` calls it only once, and gives it the whole result, a `ResultSet`, standing before the first row.', 'Este callback es un `ResultSetExtractor`. `JdbcTemplate` lo llama una sola vez, y le da el resultado entero, un `ResultSet`, parado antes de la primera fila.', { go: ['ResultSet', 'jdbc', 'callback', 'purple'], mark: ['code:1'], at: 'callback' }),
        M('So the loop is yours. Each `rs.next()` moves to the next row; with the first one, Ana has 50.', 'Entonces el recorrido es tuyo. Cada `rs.next()` pasa a la fila siguiente; con la primera, Ana tiene 50.', { go: ['1 | Ana | 50', 'row1', 'callback', 'purple'], add: [['pill', 520, 303, 84, 'Ana: 50', 'amber']], mark: ['code:3', 'next'], at: 'next' }),
        M('The second row adds to what was already there, and the third one is from Bruno. What the callback returns, the `Map`, is what `query` returns.', 'La segunda fila se suma a lo que ya había, y la tercera es de Bruno. Lo que devuelve el callback, el `Map`, es lo que devuelve `query`.', { go: ['Map', 'callback', 'map', 'orange'], add: [['pill', 608, 303, 92, '+ 30 = 80', 'amber'], ['pill', 520, 347, 84, 'Bruno: 50', 'amber']], mark: ['row2', 'row3', 'code:6'], at: 'callback' }),
      ],
      B('You control the loop, and nothing else: `JdbcTemplate` still opens and closes. If each row gives one object, a `RowMapper` is simpler.', 'Controlás el recorrido, y nada más: abrir y cerrar sigue siendo de `JdbcTemplate`. Si cada fila da un objeto, un `RowMapper` es más simple.'),
    ),
    F(
      B('Something with each row, and nothing back', 'Algo con cada fila, y nada de vuelta'),
      [
        M('Now the club wants to print the fees, one for each line. Nobody needs the objects afterwards, so this callback returns nothing: it is a `RowCallbackHandler`.', 'Ahora el club quiere imprimir las cuotas, una por línea. Nadie necesita los objetos después, así que este callback no devuelve nada: es un `RowCallbackHandler`.', { go: ['query', 'code:1', 'jdbc', 'orange'], mark: ['code:1', 'callback'], at: 'callback' }),
        M('`JdbcTemplate` stands on the first row and calls it. The callback writes its line and ends.', '`JdbcTemplate` se para en la primera fila y lo llama. El callback escribe su línea y termina.', { go: ['1 | Ana | 50', 'row1', 'callback', 'purple'], add: [['chip', 502, 286, '1;Ana;50', 'mint']], mark: ['row1', 'code:2', 'out'], at: 'out' }),
        M('Two more rows, two more calls, two more lines. As with the `RowMapper`, `JdbcTemplate` is the one that moves on.', 'Dos filas más, dos llamadas más, dos líneas más. Como con el `RowMapper`, el que avanza es `JdbcTemplate`.', { add: [['chip', 502, 310, '2;Ana;30', 'mint'], ['chip', 502, 334, '3;Bruno;50', 'mint'], ['text', 397, 247, B('3 calls', '3 llamadas'), 11.5, 'purple', 'start']], mark: ['row2', 'row3', 'out'], at: 'jdbc' }),
        M('And `query` returns nothing: that method is `void`. What is left is what the callback did, here three lines.', 'Y `query` no devuelve nada: ese método es `void`. Lo que queda es lo que hizo el callback, acá tres líneas.', { mark: ['back'], at: 'back' }),
      ],
      B('If you need something later, this callback has to keep it itself. And if it calls `rs.next()`, it skips the row that it was given.', 'Si después necesitás algo, este callback se lo tiene que guardar él mismo. Y si llama a `rs.next()`, se saltea la fila que le dieron.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const kind = step === 0 ? 'mapper' : step === 1 ? 'extractor' : k.value('callback', 'handler');
    // Until its beats run, or the reader chooses a callback, the drawing does not count the calls or show what comes out.
    const told = step === 2, touched = k.state.callback !== undefined, quiet = step === 0 || (told && !touched);
    const KINDS = {
      mapper: {
        claim: t('Three rows, three calls, a list of three.', 'Tres filas, tres llamadas, una lista de tres.'),
        name: 'RowMapper', method: 'mapRow(rs, rowNum)', calls: 3,
        lines: ['jdbc.query(SQL, (rs, rowNum) ->', '    new Fee(rs.getInt("id"),', '        rs.getString("member"),', '        rs.getInt("amount")));'],
        info: t('A RowMapper: it receives the row where JdbcTemplate stands, and the number of that row.', 'Un RowMapper: recibe la fila donde está parado JdbcTemplate, y el número de esa fila.'),
      },
      extractor: {
        claim: t('Three rows, one call, one object.', 'Tres filas, una llamada, un objeto.'),
        name: 'ResultSetExtractor', method: 'extractData(rs)', calls: 1,
        lines: ['jdbc.query(SQL, rs -> {', '  var total = new TreeMap<...>();', '  while (rs.next())', '    total.merge(rs.getString("member"),', '        rs.getInt("amount"), ...);', '  return total;', '});'],
        info: t('A ResultSetExtractor: it receives the whole result, and goes through it.', 'Un ResultSetExtractor: recibe el resultado entero, y lo recorre.'),
      },
      handler: {
        claim: t('Three rows, three calls, nothing back.', 'Tres filas, tres llamadas, nada de vuelta.'),
        name: 'RowCallbackHandler', method: 'processRow(rs)', calls: 3,
        lines: ['jdbc.query(SQL, rs -> {', '  out.println(rs.getInt("id") + ";"', '      + rs.getString("member") + ";"', '      + rs.getInt("amount"));', '});'],
        info: t('A RowCallbackHandler: it receives one row, does something with it and returns nothing.', 'Un RowCallbackHandler: recibe una fila, hace algo con ella y no devuelve nada.'),
      },
      next: {
        claim: t('One next() too many: the first row is lost.', 'Un next() de más: la primera fila se pierde.'),
        name: 'RowCallbackHandler', method: 'processRow(rs)', calls: 1,
        lines: ['jdbc.query(SQL, rs -> {', '  while (rs.next()) {', '    out.println(rs.getInt("id") ...);', '  }', '});'],
        info: t('It received the first row, and moved on without reading it.', 'Recibió la primera fila, y avanzó sin leerla.'),
      },
    };
    const now = KINDS[kind], lost = kind === 'next', yours = kind === 'extractor' || lost;
    let s = k.heading('CALLBACKS', !quiet ? now.claim : step === 0 ? t('A row goes in, an object comes out.', 'Entra una fila, sale un objeto.') : t('Something with each row, and nothing back.', 'Algo con cada fila, y nada de vuelta.')) + k.moment('call');

    s += k.code('code', 35, 92, 300, 'FeeRepository.java', now.lines, { info: t('What you write: the call to query, with the callback inside.', 'Lo que escribís: la llamada a query, con el callback adentro.'), mark: lost ? [2] : [] });

    s += k.container('container', 360, 108, 365, 98);
    s += k.bean('jdbc', 378, 132, 190, 'jdbcTemplate', 'JdbcTemplate', { info: t('It runs the SELECT and calls your callback.', 'Corre el SELECT y llama a tu callback.') });
    s += k.pill(580, 127, 132, t('opens and closes', 'abre y cierra'), C.sky);
    if (kind !== 'extractor') s += k.pill(580, 164, 132, t('calls next()', 'llama a next()'), C.sky);
    s += k.line(339, 160, 374, 160, C.orange);

    // The result: the same three rows in every scene.
    s += k.zone(35, 262, 235, 140, 'id | member | amount');
    ['1 | Ana | 50', '2 | Ana | 30', '3 | Bruno | 50'].forEach((r, i) => {
      const bad = lost && i === 0;
      s += k.box(50, 288 + i * 36, 205, 32, r, '', bad ? C.red : C.ink, 'row' + (i + 1), bad ? t('Nobody read this row.', 'Esta fila no la leyó nadie.') : t('A row of the result.', 'Una fila del resultado.'));
      if (bad) s += k.cross(240, 304, 6);
    });
    s += k.txt(152, 420, t('what the SELECT brings', 'lo que trae el SELECT'), 12, C.muted, 'middle');

    s += k.object('callback', 300, 306, 165, now.name, now.method, { tag: 'callback', info: now.info });
    s += k.call(385, 192, 385, 294, { label: quiet ? '' : now.calls === 1 ? t('1 call', '1 llamada') : t('3 calls', '3 llamadas') });
    s += k.line(273, 334, 296, 334, C.ink);
    s += k.line(469, 334, 491, 334, C.orange);
    if (yours) s += k.box(310, 376, 145, 28, '', '', lost ? C.red : C.orange, 'next', t('Your code moves to the next row.', 'Tu código pasa a la fila siguiente.')) + k.mono(382, 394, 'rs.next()', 12, lost ? C.red : C.orange, 'middle', 'font-weight="700"');

    // What comes out.
    if (kind === 'handler' || lost) {
      s += k.output('out', 495, 262, 230, 'TERMINAL', lost ? ['2;Ana;30', '3;Bruno;50'] : touched ? ['1;Ana;50', '2;Ana;30', '3;Bruno;50'] : ['', '', '', ''], { info: t('What the callback writes.', 'Lo que escribe el callback.') });
      s += k.box(495, kind === 'handler' && !touched ? 370 : 362, 230, 36, t('query returns nothing', 'query no devuelve nada'), '', C.muted, 'back', t('This query is a void method.', 'Este query es un método void.'));
      s += k.txt(610, 420, t('what is left', 'lo que queda'), 12, C.muted, 'middle');
    } else {
      s += k.zone(495, 262, 230, 140, kind === 'mapper' ? 'List<Fee>' : 'Map<String, Integer>');
      if (kind === 'mapper') {
        ['Fee(1, Ana, 50)', 'Fee(2, Ana, 30)', 'Fee(3, Bruno, 50)'].forEach((f, i) => {
          s += k.object('slot' + (i + 1), 510, 288 + i * 36, 200, told ? f : 'Fee', '', { state: told ? '' : 'ghost', h: 32, tag: '', info: t('The object of this row.', 'El objeto de esta fila.') });
        });
      } else {
        s += k.box(510, 290, 200, 100, told ? 'Ana: 80, Bruno: 50' : '', '', C.orange, 'map', t('One object, with a number for each member.', 'Un solo objeto, con un número por socio.'));
      }
      s += k.txt(610, 420, t('what query returns', 'lo que devuelve query'), 12, C.muted, 'middle');
    }
    if (step === 2)
      k.toggle('callback', 'Callback', 'Callback', [
        ['handler', 'RowCallbackHandler', 'RowCallbackHandler'],
        ['next', 'the same, with rs.next()', 'el mismo, con rs.next()'],
        ['mapper', 'RowMapper', 'RowMapper'],
        ['extractor', 'ResultSetExtractor', 'ResultSetExtractor'],
      ], kind);
    return s;
  },

  experiment: B('In the third scene, change the callback. The three rows are always the same: what comes out, and how many calls are there?', 'En la tercera escena, cambiá el callback. Las tres filas son siempre las mismas: ¿qué sale, y cuántas llamadas hay?'),

  lab: [
    {
      title: B('From rows to objects', 'De filas a objetos'),
      text: B('The tables are the ones that you already know. A fee has the number of its member, so the SELECT also takes the name from `member`. `findAll` passes a `FeeRowMapper` to `query`. In your IDE, put a breakpoint inside `mapRow` and run it with Debug: count how many times it stops.', 'Las tablas son las que ya conocés. Una cuota tiene el número de su socio, así que el SELECT trae además el nombre, de `member`. `findAll` le pasa un `FeeRowMapper` a `query`. En tu IDE, poné un breakpoint adentro de `mapRow` y correlo con Debug: contá cuántas veces se detiene.'),
      open: ['FeeRepository.java', 'FeeRowMapper.java', 'schema.sql', 'data.sql'],
      predict: B('`FeeRowMapper` has no loop and no list. Where will the list of three come from?', '`FeeRowMapper` no tiene ningún recorrido ni ninguna lista. ¿De dónde va a salir la lista de tres?'),
      scene: 0,
      run: 'oneObjectPerRow',
      see: [
        T('One `Fee` for each row, in the order of the SELECT.', 'Una `Fee` por cada fila, en el orden del SELECT.', 'Fee[id=1, member=Ana, amount=50]', 'Fee[id=2, member=Ana, amount=30]', 'Fee[id=3, member=Bruno, amount=50]', 'Objects: 3'),
        I('It stops three times in `mapRow`, once for each row.', 'Se detiene tres veces en `mapRow`, una por cada fila.'),
      ],
      why: B('`JdbcTemplate` goes through the result, calls `mapRow` on each row and puts what it returns in a list. You wrote only what is particular to `Fee`.', '`JdbcTemplate` recorre el resultado, llama a `mapRow` en cada fila y pone lo que devuelve en una lista. Vos escribiste solo lo que es propio de `Fee`.'),
      limit: B('The mapper asks for the columns by name, so it works for any SELECT that brings `id`, `member` and `amount`, and only for those.', 'El mapper pide las columnas por su nombre, así que sirve para cualquier SELECT que traiga `id`, `member` y `amount`, y solo para esos.'),
    },
    {
      title: B('The same mapper, for a single fee', 'El mismo mapper, para una sola cuota'),
      text: B('This other query looks for one fee by its number, with `queryForObject`. The experiment gives it a `FeeRowMapper` too.', 'Esta otra consulta busca una cuota por su número, con `queryForObject`. El experimento también le da un `FeeRowMapper`.'),
      open: ['CallbacksTest.java', 'FeeRowMapper.java'],
      predict: B('Will you get a list with one fee, or the fee?', '¿Te va a dar una lista con una cuota, o la cuota?'),
      scene: 0,
      run: 'sameMapperOneRow',
      see: [T('The fee, with no list around it.', 'La cuota, sin una lista alrededor.', 'Fee[id=3, member=Bruno, amount=50]')],
      why: B('The mapper turns a row into a `Fee`, and does not know how many rows there are. The method that you call decides whether you get a list or an object.', 'El mapper convierte una fila en una `Fee`, y no sabe cuántas filas hay. El método que llamás decide si te da una lista o un objeto.'),
      limit: B('`queryForObject` expects exactly one row. For a search that can bring none or several, use `query`.', '`queryForObject` espera exactamente una fila. Para una búsqueda que puede traer ninguna o varias, usá `query`.'),
    },
    {
      title: B('A lambda as a callback', 'Una lambda como callback'),
      text: B('`RowMapper` is an interface with a single method, so a lambda can take its place. This one has two parameters: the row and its number.', '`RowMapper` es una interfaz con un solo método, así que una lambda puede ocupar su lugar. Esta tiene dos parámetros: la fila y su número.'),
      open: ['CallbacksTest.java'],
      predict: B('What number will the first row have? And does the callback have to return a `Fee`?', '¿Qué número va a tener la primera fila? ¿Y el callback tiene que devolver un `Fee`?'),
      scene: 0,
      run: 'lambdaMapper',
      see: [T('It starts from 0, and here each row became a text.', 'Empieza en 0, y acá cada fila se convirtió en un texto.', 'row 0: Ana', 'row 1: Ana', 'row 2: Bruno')],
      why: B('`rowNum` counts the rows of this result, not the `id` of the table. And a `RowMapper` returns whatever you want: here `query` gives a list of texts.', '`rowNum` cuenta las filas de este resultado, no el `id` de la tabla. Y un `RowMapper` devuelve lo que quieras: acá `query` da una lista de textos.'),
      limit: B('A lambda has no name: if two queries turn rows into `Fee`, a class such as `FeeRowMapper` avoids writing it twice.', 'Una lambda no tiene nombre: si dos consultas convierten filas en `Fee`, una clase como `FeeRowMapper` evita escribirla dos veces.'),
    },
    {
      title: B('One total for each member', 'Un total por socio'),
      text: B('`totalByMember` runs the same SELECT, with another callback: `TotalByMember`, a `ResultSetExtractor`. Look for the loop.', '`totalByMember` corre el mismo SELECT, con otro callback: `TotalByMember`, un `ResultSetExtractor`. Buscá el recorrido.'),
      open: ['TotalByMember.java', 'FeeRepository.java'],
      predict: B('Three rows come in. What will come out, and how many objects will it be?', 'Entran tres filas. ¿Qué va a salir, y cuántos objetos van a ser?'),
      scene: 1,
      run: 'oneForTheWholeResult',
      see: [T('One `Map`, with the two fees of Ana added up.', 'Un solo `Map`, con las dos cuotas de Ana sumadas.', '{Ana=80, Bruno=50}')],
      why: B('The callback received the whole `ResultSet`, so it could remember what it read in one row when it reached the next one. `query` returned what `extractData` returned.', 'El callback recibió el `ResultSet` entero, así que pudo acordarse de lo que leyó en una fila al llegar a la siguiente. `query` devolvió lo que devolvió `extractData`.'),
      limit: B('For a sum, the database can also do it, with `group by`. The extractor is worth it when SQL cannot give you the object that you want, such as a member with the list of their fees inside.', 'Una suma también la puede hacer la base, con `group by`. El extractor vale la pena cuando el objeto es uno que SQL no te puede dar, como un socio con la lista de sus cuotas adentro.'),
      change: {
        text: B('In `TotalByMember`, write `if` instead of `while` and run it again.', 'En `TotalByMember`, escribí `if` en lugar de `while` y volvé a correr.'),
        result: B('It prints `{Ana=50}` and ends with `FAILED`. Your code moved to the first row and stopped there: in an extractor, nobody moves on for you.', 'Imprime `{Ana=50}` y termina con `FAILED`. Tu código pasó a la primera fila y se quedó ahí: en un extractor, nadie avanza por vos.'),
        covered: 'ifInsteadOfWhile',
      },
    },
    {
      title: B('Write each row, and keep nothing', 'Escribir cada fila, y no guardar nada'),
      text: B('`export` receives the place where it has to write. Its callback has one parameter and no `return`: it is a `RowCallbackHandler`.', '`export` recibe el lugar donde tiene que escribir. Su callback tiene un parámetro y ningún `return`: es un `RowCallbackHandler`.'),
      open: ['FeeRepository.java', 'CallbacksTest.java'],
      predict: B('`export` does not store the result of `query` in any variable. Could it?', '`export` no guarda en ninguna variable el resultado de `query`. ¿Podría?'),
      scene: 2,
      run: 'nothingComesBack',
      see: [T('A line for each row, written by the callback.', 'Una línea por fila, escrita por el callback.', '1;Ana;50', '2;Ana;30', '3;Bruno;50')],
      why: B('It could not: with this callback, `query` is `void`. Everything useful happens inside the callback, while its row is there.', 'No podría: con este callback, `query` es `void`. Todo lo útil pasa adentro del callback, mientras tiene su fila.'),
      limit: B('The braces matter. A lambda of one line without them, such as `rs -> list.add(1)`, could be an extractor or a handler, and the compiler answers `reference to query is ambiguous`.', 'Las llaves importan. Una lambda de una línea sin ellas, como `rs -> list.add(1)`, podría ser un extractor o un handler, y el compilador contesta `reference to query is ambiguous`.'),
    },
    {
      title: B('A `next()` too many', 'Un `next()` de más'),
      text: B('Somebody copied the loop of the extractor into a `RowCallbackHandler`. The callback keeps the `id` of each fee that it reads.', 'Alguien copió el recorrido del extractor en un `RowCallbackHandler`. El callback guarda el `id` de cada cuota que lee.'),
      open: ['CallbacksTest.java'],
      predict: B('Will it read each fee once, several times, or will one be missing?', '¿Va a leer cada cuota una vez, varias veces, o va a faltar alguna?'),
      beside: { scene: 2, beat: 0 },
      scene: 2,
      run: 'extraNext',
      see: [T('Fee 1 is missing, and nothing failed.', 'Falta la cuota 1, y no falló nada.', 'Fees seen: [2, 3]')],
      why: B('`JdbcTemplate` had already called `next()` and was standing on fee 1. The first thing that the callback did was move to fee 2. To see it in the drawing beside, choose "the same, with rs.next()".', '`JdbcTemplate` ya había llamado a `next()` y estaba parado en la cuota 1. Lo primero que hizo el callback fue pasar a la cuota 2. Para verlo en el dibujo de al lado, elegí «el mismo, con rs.next()».'),
      limit: B('The loop is right, but in the other callback. The rule: whoever receives one row does not move; whoever receives the whole result does.', 'El recorrido está bien, pero en el otro callback. La regla: el que recibe una fila no avanza; el que recibe el resultado entero, sí.'),
    },
    {
      title: B('Count the calls', 'Contar las llamadas'),
      text: B('The experiment runs the same SELECT three times, each time with a different callback that only counts how many times it is called.', 'El experimento corre tres veces el mismo SELECT, cada vez con un callback distinto que solo cuenta cuántas veces lo llaman.'),
      open: ['CallbacksTest.java'],
      predict: B('Write down the three numbers before running it.', 'Anotá los tres números antes de correrlo.'),
      scene: 2,
      run: 'howManyCalls',
      see: [T('One call for each row in two of them; only one in the other.', 'Una llamada por fila en dos de ellos; una sola en el otro.', 'RowMapper: 3', 'ResultSetExtractor: 1', 'RowCallbackHandler: 3')],
      why: B('The method is always called `query`. The callback that you pass chooses which one runs: with two parameters, a `RowMapper`; with one and a `return`, an extractor; with one and no `return`, a handler.', 'El método se llama siempre `query`. El callback que le pasás elige cuál corre: con dos parámetros, un `RowMapper`; con uno y un `return`, un extractor; con uno y sin `return`, un handler.'),
      limit: B('With no rows, the first and the third one would not be called at all. The extractor would, with an empty result.', 'Sin filas, al primero y al tercero no los llamaría nadie. Al extractor sí, con un resultado vacío.'),
    },
  ],

  takeaway: B(
    'You write the callback and `JdbcTemplate` calls it. A `RowMapper` turns each row into an object, and `query` returns the list. A `ResultSetExtractor` goes through the whole result and returns one object. A `RowCallbackHandler` does something with each row and returns nothing.',
    'Vos escribís el callback y `JdbcTemplate` lo llama. Un `RowMapper` convierte cada fila en un objeto, y `query` devuelve la lista. Un `ResultSetExtractor` recorre todo el resultado y devuelve un objeto. Un `RowCallbackHandler` hace algo con cada fila y no devuelve nada.',
  ),

  source: ['Spring Framework 5.3 · Using JdbcTemplate', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/data-access.html#jdbc-JdbcTemplate'],

  changed: {
    since: '6.1',
    text: B('Since Spring Framework 6.1 there is also `JdbcClient`, which takes the same three callbacks. For the simplest case it needs none: `query(Fee.class)` maps each row to the record.', 'Desde Spring Framework 6.1 también está `JdbcClient`, que recibe los mismos tres callbacks. Para el caso más simple no necesita ninguno: `query(Fee.class)` convierte cada fila en el record.'),
    source: ['Spring Framework · JdbcClient.StatementSpec', 'https://docs.spring.io/spring-framework/docs/current/javadoc-api/org/springframework/jdbc/core/simple/JdbcClient.StatementSpec.html'],
  },

  terms: [
    {
      id: 'callback',
      short: B('Code that you write and pass to somebody else, who calls it when the moment comes.', 'Código que escribís y le pasás a otro, que lo llama cuando llega el momento.'),
      more: B('With `JdbcTemplate`, the callback says what to do with the rows, and the template decides when to call it. It can be a class or a lambda.', 'Con `JdbcTemplate`, el callback dice qué hacer con las filas, y el template decide cuándo llamarlo. Puede ser una clase o una lambda.'),
      match: { en: ['callback', 'callbacks'], es: ['callback', 'callbacks'] },
      see: ['row-mapper', 'result-set-extractor', 'row-callback-handler', 'jdbc-template'],
      figure: fig((t) => svg(360, 104,
        box(8, 12, 120, 34, [[t('your code', 'tu código'), 'gl-b']], 'gl-hot') + arrow(128, 29, 228, 29) + label(178, 23, t('passes it', 'lo pasa'), 'gl-s', 'middle') + box(230, 12, 122, 34, [['JdbcTemplate', 'gl-b']]) +
        box(8, 62, 120, 30, ['callback'], 'gl-hot') + arrow(290, 46, 290, 77) + arrow(290, 77, 130, 77, 'gl-ok') + label(210, 71, t('calls it: row 1, row 2...', 'lo llama: fila 1, fila 2...'), 'gl-s', 'middle'),
      ), B('You pass it once; it is called when there is a row to handle.', 'Lo pasás una vez; lo llaman cuando hay una fila para tratar.')),
    },
    {
      id: 'row-mapper',
      short: B('A callback that receives one row and returns one object. With it, `query` returns a list.', 'Un callback que recibe una fila y devuelve un objeto. Con él, `query` devuelve una lista.'),
      more: B('Its method is `mapRow(rs, rowNum)`, and it does not call `next()`. It usually keeps nothing between two rows, so the same one serves many queries.', 'Su método es `mapRow(rs, rowNum)`, y no llama a `next()`. En general no guarda nada entre dos filas, así que el mismo sirve para muchas consultas.'),
      match: { en: ['RowMapper'], es: ['RowMapper'] },
      see: ['callback', 'result-set-extractor'],
      scene: 0,
    },
    {
      id: 'result-set-extractor',
      term: B('ResultSetExtractor', 'ResultSetExtractor'),
      short: B('A callback that receives the whole result, once, and returns one object made from it.', 'Un callback que recibe el resultado entero, una sola vez, y devuelve un objeto armado con él.'),
      more: B('Its method is `extractData(rs)`. It calls `next()` itself, and does not close the result: `JdbcTemplate` does that.', 'Su método es `extractData(rs)`. Él mismo llama a `next()`, y no cierra el resultado: de eso se ocupa `JdbcTemplate`.'),
      match: { en: ['ResultSetExtractor'], es: ['ResultSetExtractor'] },
      see: ['callback', 'row-mapper'],
      scene: 1,
    },
    {
      id: 'row-callback-handler',
      term: B('RowCallbackHandler', 'RowCallbackHandler'),
      short: B('A callback that receives one row, does something with it and returns nothing.', 'Un callback que recibe una fila, hace algo con ella y no devuelve nada.'),
      more: B('Its method is `processRow(rs)`. It is for writing each row somewhere, or for keeping a count inside the callback itself.', 'Su método es `processRow(rs)`. Sirve para escribir cada fila en algún lado, o para llevar una cuenta adentro del propio callback.'),
      match: { en: ['RowCallbackHandler'], es: ['RowCallbackHandler'] },
      see: ['callback', 'row-mapper'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('What does a `RowMapper` receive, and what does a `ResultSetExtractor` receive?', '¿Qué recibe un `RowMapper`, y qué recibe un `ResultSetExtractor`?'),
      [
        B('The first one, a row in each call; the second one, the whole result', 'El primero, una fila en cada llamada; el segundo, el resultado entero'),
        B('The first one, the whole result; the second one, a row in each call', 'El primero, el resultado entero; el segundo, una fila en cada llamada'),
        B('Both, a row in each call; only what they return is different', 'Los dos, una fila en cada llamada; solo cambia lo que devuelven'),
      ],
      0,
      B('`JdbcTemplate` calls the `RowMapper` once for each row, standing on it. It calls the extractor only once, and the extractor goes through the result.', '`JdbcTemplate` llama al `RowMapper` una vez por fila, parado en ella. Al extractor lo llama una sola vez, y el que recorre el resultado es él.'),
      [
        null,
        B('The names mislead you: the list that you get is put together by `JdbcTemplate`, not by the mapper. Remember which one has the `while`.', 'Los nombres engañan: la lista que te llega la arma `JdbcTemplate`, no el mapper. Acordate de cuál tiene el `while`.'),
        B('In `howManyCalls` the numbers were not equal with the same three rows: one of them was called only once.', 'En `howManyCalls` los números no fueron iguales con las mismas tres filas: a uno lo llamaron una sola vez.'),
      ],
      tip(
        2,
        at('The club takes the photos for the membership cards. Somebody at the door lets the players in one at a time.', 'El club saca las fotos para los carnets. Alguien en la puerta hace pasar a los jugadores de a uno.', { h1: P.X(165, 32, ['cards', 'carnets'], 'dim'), room1: P.B(60, 90, 210, 60, ['photographer', 'fotógrafo'], 'hot'), a: P.R(145, 50, 'Ana', 'gold', 50) }),
        at('Then comes the photo of the team. The photographer is the same one, and there are also three players.', 'Después viene la foto del equipo. El fotógrafo es el mismo, y los jugadores también son tres.', { h2: P.X(475, 32, ['team', 'equipo'], 'dim'), room2: P.B(370, 90, 210, 60, ['photographer', 'fotógrafo'], 'hot'), ...P.Q(['How does each one have to come in, and how many photos are there?', '¿Cómo tienen que entrar, y cuántas fotos hay?'], 'hot', 200) }),
        at('For the cards, one by one: three photos. For the team, all together: one photo. The cards are the RowMapper, and the team is the ResultSetExtractor.', 'Para los carnets, de a uno: tres fotos. Para el equipo, todos juntos: una foto. Los carnets son el RowMapper, y el equipo es el ResultSetExtractor.', { room1: P.B(60, 90, 210, 60, 'RowMapper', 'ok', ['3 photos', '3 fotos']), room2: P.B(370, 90, 210, 60, 'ResultSetExtractor', 'ok', ['1 photo', '1 foto']), t1: P.R(385, 50, 'Ana', 'gold', 54), t2: P.R(448, 50, 'Bruno', 'gold', 54), t3: P.R(511, 50, 'Zoe', 'gold', 54), ...P.Q(['one at a time, or all together', 'de a uno, o todos juntos'], 'ok', 200) }),
      ),
    ),
    Q(
      B('A query brings several bookings for each court. You want `query` to return a single `Map`, with the bookings of each court. What do you pass to it?', 'Una consulta trae varias reservas de cada cancha. Querés que `query` devuelva un solo `Map`, con las reservas de cada cancha. ¿Qué le pasás?'),
      [
        B('A `RowMapper` that returns a `Map`, because `query` joins them all into one', 'Un `RowMapper` que devuelve un `Map`, porque `query` los junta a todos en uno'),
        B('A `RowCallbackHandler`, because `query` returns what it kept from each row', 'Un `RowCallbackHandler`, porque `query` devuelve lo que guardó de cada fila'),
        B('A `ResultSetExtractor`, which fills the `Map` as it goes through the rows', 'Un `ResultSetExtractor`, que llena el `Map` mientras recorre las filas'),
      ],
      2,
      B('One object made from many rows is the job of the extractor: it sees them all in the same call, and `query` returns that object.', 'Un objeto armado con muchas filas es trabajo del extractor: las ve todas en la misma llamada, y `query` devuelve ese objeto.'),
      [
        B('`query` puts them in a list, one for each row, and joins nothing: you would get as many small `Map` objects as bookings.', '`query` los pone en una lista, uno por fila, y no junta nada: te quedarían tantos `Map` chiquitos como reservas.'),
        B('It could fill a `Map` of yours, but you would have to look for it there: with that callback, `query` is `void`.', 'Podría llenar un `Map` tuyo, pero lo tendrías que ir a buscar ahí: con ese callback, `query` es `void`.'),
        null,
      ],
      tip(
        2,
        at('In the bar of the club there are three tickets of the night: two from Ana and one from Bruno.', 'En el bar del club quedaron tres tickets de la noche: dos de Ana y uno de Bruno.', { p0: P.R(60, 50, 'Ana 3', 'gold', 90), p1: P.R(60, 86, 'Ana 2', 'gold', 90), p2: P.R(60, 122, 'Bruno 4', 'gold', 90) }),
        at('Somebody copies each ticket on a clean sheet, without looking at the others.', 'Alguien pasa cada ticket a una hoja limpia, sin mirar los otros.', { a: P.A(160, 99, 250, 99), c0: P.R(265, 50, 'Ana 3', '', 90), c1: P.R(265, 86, 'Ana 2', '', 90), c2: P.R(265, 122, 'Bruno 4', '', 90), ...P.Q(['On which sheet is what Ana owes?', '¿En qué hoja está lo que debe Ana?'], 'hot', 195) }),
        at('On none of them. It takes somebody with all the tickets on the table. That is the extractor, and the bill is its Map.', 'En ninguna. Hace falta alguien con todos los tickets sobre la mesa. Ese es el extractor, y la cuenta es su Map.', { b: P.A(365, 99, 445, 99, 'ok'), bill: P.B(455, 60, 150, 76, ['the bill', 'la cuenta'], 'ok', 'Ana 5, Bruno 4'), ...P.Q(['many tickets, one bill', 'muchos tickets, una cuenta'], 'ok', 195) }),
      ),
    ),
    Q(
      B('The callback of a `RowCallbackHandler` is `rs -> { while (rs.next()) { print(rs); } }`, and the query brings five rows. What is printed?', 'El callback de un `RowCallbackHandler` es `rs -> { while (rs.next()) { print(rs); } }`, y la consulta trae cinco filas. ¿Qué se imprime?'),
      [
        B('Four rows: the first one is missing', 'Cuatro filas: falta la primera'),
        B('Five rows: the loop goes through them all', 'Cinco filas: el recorrido pasa por todas'),
        B('More than five: the loop runs for each row', 'Más de cinco: el recorrido corre por cada fila'),
      ],
      0,
      B('When it is called, `JdbcTemplate` is already standing on the first row. The `next()` of the callback leaves it behind before reading it, and the loop uses up the other four.', 'Cuando lo llaman, `JdbcTemplate` ya está parado en la primera fila. El `next()` del callback la deja atrás antes de leerla, y el recorrido se lleva las otras cuatro.'),
      [
        null,
        B('That would be so in a `ResultSetExtractor`, which starts before the first row. This one is called when somebody has already moved.', 'Eso sería así en un `ResultSetExtractor`, que empieza antes de la primera fila. A este lo llaman cuando alguien ya avanzó.'),
        B('The result is only one and it only goes forward: after the loop there are no rows left for another call.', 'El resultado es uno solo y solo va para adelante: después del recorrido no quedan filas para otra llamada.'),
      ],
      tip(
        2,
        at('In the office of the club there is a queue. The person at the door brings the first one, Ana, to your desk.', 'En la secretaría del club hay una cola. La persona de la puerta trae a la primera, Ana, hasta tu escritorio.', { desk: P.B(60, 90, 150, 50, ['your desk', 'tu escritorio'], 'hot'), q0: P.R(105, 52, 'Ana', 'gold', 60), q1: P.R(300, 100, 'Bruno', '', 60), q2: P.R(370, 100, 'Zoe', '', 60) }),
        at('Without looking up, you shout: next!', 'Sin levantar la vista, gritás: ¡el que sigue!', { shout: P.X(135, 32, ['next!', '¡el que sigue!'], 'bad'), ...P.Q(['Who do you attend first?', '¿A quién atendés primero?'], 'hot', 195) }),
        at('Bruno. Ana had already been called, and she leaves with nobody having attended her. The person at the door is JdbcTemplate, and your shout is the extra next().', 'A Bruno. A Ana ya la habían llamado, y se va sin que nadie la atienda. La persona de la puerta es JdbcTemplate, y tu grito es el next() de más.', { q0: P.R(520, 40, 'Ana', 'bad', 60), q1: P.R(105, 52, 'Bruno', 'gold', 60), q2: P.R(300, 100, 'Zoe', '', 60), ...P.Q(['Ana was already at the desk', 'Ana ya estaba en el escritorio'], 'ok', 195) }),
      ),
    ),
  ],
}));

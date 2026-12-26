/* 26 DataAccessException: JDBC reports every problem with a checked SQLException and a code of that
   database. Spring translates it into an unchecked exception whose class names the problem. */
SPRING_LESSON('data-access-exceptions', ({ B, M, F, Q, T, I, tip, at, P, svg, box, label, arrow, fig }) => ({
  intro: B('When the database says no, what reaches your code is a number. Spring gives you a name in its place.', 'Cuando la base dice que no, lo que llega a tu código es un número. Spring te da un nombre en su lugar.'),

  scenes: [
    F(
      B('What JDBC says when something fails', 'Qué dice JDBC cuando algo falla'),
      [
        M('Diego wants to join the club with number 1. This repository, with plain JDBC, sends the `INSERT`.', 'Diego quiere asociarse con el número 1. Este repositorio, con JDBC a mano, manda el `INSERT`.', { go: ['INSERT', 'plain', 'db', 'purple'], mark: ['code:4'], at: 'plain' }),
        M('Number 1 is already Ana\'s, and the database refuses. JDBC reports it with a `SQLException`, which brings a code: 23505.', 'El número 1 ya es de Ana, y la base lo rechaza. JDBC lo avisa con una `SQLException`, que trae un código: 23505.', { go: ['23505', 'db', 'sql', 'red'], add: [['card', 525, 270, 200, 54, 'SQLException', B('code 23505', 'código 23505'), 'red']], mark: ['sql'], at: 'sql' }),
        M('To know that this means a repeated number, you have to look up the code. And it is the code of H2: another database uses another one.', 'Para saber que eso quiere decir número repetido, hay que buscar el código. Y es el de H2: otra base usa otro.', { mark: ['sql', 'db'], at: 'sql' }),
        M('It is also a checked exception: Java makes whoever calls `add` catch it or declare it, even if there is nothing to be done.', 'Además es una excepción chequeada: Java obliga a quien llama a `add` a atraparla o declararla, aunque no pueda hacer nada.', { go: ['SQLException', 'sql', 'test', 'red'], mark: ['code:2', 'test'], at: 'code' }),
      ],
      B('A `SQLException` does tell you what happened, but in the language of one database, and it reaches everybody who calls, whether they know what to do or not.', 'Una `SQLException` sí dice qué pasó, pero en el idioma de una base, y les llega a todos los que llaman, sepan o no qué hacer con ella.'),
    ),
    F(
      B('A code goes in, a name comes out', 'Entra un código, sale un nombre'),
      [
        M('The same `INSERT`, now with `JdbcTemplate`. The database refuses in the same way, and JDBC throws the same `SQLException`.', 'El mismo `INSERT`, ahora con `JdbcTemplate`. La base lo rechaza igual, y JDBC lanza la misma `SQLException`.', { go: ['SQLException', 'db', 'sql', 'red'], mark: ['sql'], at: 'sql' }),
        M('The template does not let it out. It gives it to a translator, which looks up the code in the list of this database.', 'El template no la deja salir. Se la da a un traductor, que busca el código en la lista de esta base.', { go: ['23505', 'sql', 'list:1', 'red'], mark: ['list:1'], at: 'list' }),
        M('That code means a repeated key, so the translator makes a `DuplicateKeyException`. The original goes inside, as its cause.', 'Ese código quiere decir clave repetida, así que el traductor arma una `DuplicateKeyException`. La original va adentro, como su causa.', { go: ['DuplicateKeyException', 'list:1', 'out', 'blue'], add: [['card', 170, 408, 330, 40, 'DuplicateKeyException', '', 'blue']], mark: ['out'], at: 'out' }),
        M('That is what reaches the test. It is unchecked: no method on the way had to declare it, and its class already says what happened.', 'Eso es lo que le llega al test. Es sin chequear: ningún método del camino la tuvo que declarar, y su clase ya dice qué pasó.', { go: ['DuplicateKeyException', 'out', 'test', 'blue'], mark: ['test', 'out'], at: 'test' }),
      ],
      B('Translating does not fix anything or try again: the member was not added. What changes is what your code receives, and how much it can understand of it.', 'Traducir no arregla nada ni vuelve a intentar: el socio no se agregó. Cambia lo que recibe tu código, y cuánto puede entender de eso.'),
    ),
    F(
      B('A family of exceptions', 'Una familia de excepciones'),
      [
        M('These classes are a family. The one on top is `DataAccessException`, and all the others extend it.', 'Estas clases son una familia. Arriba de todo está `DataAccessException`, y todas las demás la extienden.', { mark: ['root'], at: 'root' }),
        M('This `catch` names `DuplicateKeyException`: it stops the repeated number and nothing else. The other problems go on up.', 'Este `catch` nombra a `DuplicateKeyException`: frena el número repetido y nada más. Los otros problemas siguen hacia arriba.', { go: ['catch', 'code:4', 'duplicate', 'blue'], mark: ['code:4', 'duplicate', 'result:1'], at: 'result' }),
        M('Its parent, `DataIntegrityViolationException`, covers more: everything that breaks a rule of the table, such as a member without a name.', 'Su madre, `DataIntegrityViolationException`, abarca más: todo lo que rompe una regla de la tabla, como un socio sin nombre.', { go: ['parent', 'duplicate', 'integrity', 'blue'], mark: ['integrity', 'duplicate'], at: 'integrity' }),
        M('These two are born in Spring, not in the database. The `SELECT` worked, but `queryForObject` wanted one row and found several, or none.', 'Estas dos nacen en Spring, no en la base. El `SELECT` anduvo, pero `queryForObject` quería una fila y encontró varias, o ninguna.', { mark: ['size', 'empty'], at: 'size' }),
      ],
      B('A `catch` stops the class that it names and its children. As they are unchecked, you only write one where you have an answer: the rest goes on up by itself.', 'Un `catch` frena la clase que nombra y sus hijas. Como son sin chequear, escribís uno solo donde tenés una respuesta: el resto sigue hacia arriba sin ayuda.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('The database refuses, and JDBC reports it.', 'La base lo rechaza, y JDBC avisa.'),
      t('The template turns a code into a class.', 'El template traduce el código a una clase.'),
      t('A catch stops a class and its children.', 'Un catch frena una clase y sus hijas.'),
    ];
    let s = k.heading('DATAACCESSEXCEPTION', claims[step]) + k.moment('call');

    // Plain JDBC: the exception of the database goes straight to whoever called.
    if (step === 0) {
      s += k.caller('test', 35, 148, 155, t('a test', 'un test'), 'add(1, "Diego")', { info: t('Who calls. Java makes it deal with the SQLException.', 'Quien llama. Java lo obliga a ocuparse de la SQLException.') });
      s += k.container('container', 225, 108, 270, 126);
      s += k.bean('plain', 242, 145, 236, 'plainMemberRepository', 'PlainMemberRepository', { info: t('A repository that uses plain JDBC: connection, statement and parameters.', 'Un repositorio que usa JDBC a mano: conexión, sentencia y parámetros.') });
      s += k.cyl(575, 118, 150, 110, 'member', '1 = Ana', C.ink, 'db', t('The table. Its key is the number, which cannot repeat.', 'La tabla. Su clave es el número, que no se puede repetir.'));
      s += k.call(194, 173, 238, 173) + k.call(482, 173, 571, 173);
      s += k.line(650, 232, 650, 266, C.red);
      s += k.bean('sql', 525, 270, 200, t('what comes back', 'lo que vuelve'), '', { state: 'ghost', h: 54, info: t('What JDBC throws. The number is the one that H2 uses for a repeated key.', 'Lo que lanza JDBC. El número es el que usa H2 para una clave repetida.') });
      s += k.route([[521, 297], [410, 297], [410, 262], [112, 262], [112, 202]], C.red);
      s += k.code('code', 35, 290, 300, 'PlainMemberRepository.java', ['void add(int id, String name)', '    throws SQLException {', '  ...', '  insert.executeUpdate();', '}'], {
        info: t('The method, shortened. Its signature has to declare the exception.', 'El método, abreviado. Su firma tiene que declarar la excepción.'),
        lines: { 2: t('A checked exception: whoever calls has to catch it or declare it too.', 'Una excepción chequeada: quien llama la tiene que atrapar, o declararla también.') },
      });
      return s;
    }

    // The template and its translator.
    if (step === 1) {
      const error = k.value('error', 'key'), touched = k.state.error !== undefined;
      const cases = {
        key: { row: 1, code: '23505', sub: 'add(1, "Diego")', out: 'DuplicateKeyException', why: t('Number 1 is already taken.', 'El número 1 ya está ocupado.') },
        name: { row: 2, code: '23502', sub: 'add(5, null)', out: 'DataIntegrityViolationException', why: t('The name cannot be missing.', 'El nombre no puede faltar.') },
        table: { row: 3, code: '42102', sub: 'count()', out: 'BadSqlGrammarException', why: t('The SQL names a table that does not exist.', 'El SQL nombra una tabla que no existe.') },
      };
      const now = cases[error];
      s += k.caller('test', 35, 133, 140, t('a test', 'un test'), now.sub, { info: t('Who calls. It receives the translated exception.', 'Quien llama. Recibe la excepción traducida.') });
      s += k.container('container', 199, 104, 204, 186);
      s += k.bean('members', 214, 130, 174, 'memberRepository', 'MemberRepository', { info: t('It has no try and declares no exception.', 'No tiene ningún try ni declara ninguna excepción.') });
      s += k.bean('template', 214, 222, 174, 'jdbcTemplate', 'JdbcTemplate', { info: t('It runs the SQL. If JDBC throws a SQLException, it catches it.', 'Corre el SQL. Si JDBC lanza una SQLException, la atrapa.') });
      s += k.cyl(575, 195, 150, 100, 'member', '1 = Ana', C.ink, 'db', now.why);
      s += k.call(179, 158, 210, 158) + k.call(301, 190, 301, 218) + k.call(392, 250, 571, 250) + k.line(301, 282, 301, 304, C.blue);
      s += k.line(650, 299, 650, 322, C.red);
      s += k.box(545, 326, 180, 54, 'SQLException', t('code ', 'código ') + now.code, C.red, 'sql', now.why);
      s += k.line(541, 353, 504, 353, C.red);
      s += k.code('list', 170, 308, 330, t('translator: the codes of H2', 'traductor: los códigos de H2'), ['23505  DuplicateKeyException', '23502  DataIntegrityViolationException', '42102  BadSqlGrammarException'], {
        color: C.blue,
        mark: touched ? [now.row] : [],
        info: t('Three of the codes that Spring knows for H2. It has them in a file, sql-error-codes.xml, with a list for each database.', 'Tres de los códigos que Spring conoce de H2. Los tiene en un archivo, sql-error-codes.xml, con una lista por base.'),
      });
      const received = t('What your code receives. The SQLException is inside, as its cause.', 'Lo que recibe tu código. La SQLException está adentro, como su causa.');
      s += touched ? k.box(170, 408, 330, 40, now.out, '', C.blue, 'out', received) : k.bean('out', 170, 408, 330, t('its translation', 'su traducción'), '', { state: 'ghost', h: 40, info: received });
      s += k.line(335, 393, 335, 405, C.blue);
      s += k.route([[166, 428], [112, 428], [112, 187]], C.blue);
      k.toggle('error', 'What fails', 'Qué falla', [['key', 'a repeated number', 'un número repetido'], ['name', 'a missing name', 'falta el nombre'], ['table', 'a wrong table', 'una tabla que no existe']], error);
      return s;
    }

    // The family, and what one catch stops.
    const caught = k.value('caught', 'duplicate');
    const family = [
      ['root', 0, 'DataAccessException', '', t('The root of the family. It extends RuntimeException, so it is unchecked.', 'La raíz de la familia. Extiende RuntimeException, así que es sin chequear.')],
      ['integrity', 1, 'DataIntegrityViolationException', 'root', t('The data breaks a rule of the table: a missing name, a fee of a member that does not exist.', 'Los datos rompen una regla de la tabla: falta un nombre, una cuota de un socio que no existe.')],
      ['duplicate', 2, 'DuplicateKeyException', 'integrity', t('A key that was already there.', 'Una clave que ya estaba.')],
      ['grammar', 1, 'BadSqlGrammarException', 'root', t('The SQL is wrong: for example, a table that does not exist.', 'El SQL está mal: por ejemplo, una tabla que no existe.')],
      ['size', 1, 'IncorrectResultSizeDataAccessException', 'root', t('Another number of rows was expected.', 'Se esperaba otra cantidad de filas.')],
      ['empty', 2, 'EmptyResultDataAccessException', 'size', t('A row was expected, and there was none.', 'Se esperaba una fila, y no hubo ninguna.')],
    ];
    const parent = Object.fromEntries(family.map((f) => [f[0], f[3]]));
    const stops = (id) => id === caught || (!!parent[id] && stops(parent[id]));
    const top = (id) => 96 + family.findIndex((f) => f[0] === id) * 42;
    for (const [id, level, name, up, info] of family) {
      const x = 35 + level * 24, y = top(id), on = stops(id), w = 24 + name.length * 7.3;
      if (up) s += `<path d="M${x - 12} ${top(up) + 30}V${y + 15}H${x}" fill="none" stroke="${C.line}" stroke-width="2"/>`;
      k.details(id, info);
      s += `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${name}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="30" rx="8" fill="${on ? C.sky : C.white}" stroke="${on ? C.blue : C.line}" stroke-width="${on ? 2.5 : 1.5}"/>${k.mono(x + w / 2, y + 19.5, name, 12, on ? C.blue : C.ink, 'middle', on ? 'font-weight="700"' : '')}</g>`;
    }
    s += k.txt(35, 366, t('In blue, what this catch stops.', 'En azul, lo que frena este catch.'), 12, C.muted);
    s += k.txt(35, 384, t('The family has more classes, and', 'La familia tiene más clases, y'), 12, C.muted);
    s += k.txt(35, 401, t('some go between these.', 'algunas van entre medio de estas.'), 12, C.muted);
    const named = family.find((f) => f[0] === caught)[2];
    s += k.code('code', 415, 96, 310, 'try / catch', ['try {', t('  // a call to the repository', '  // una llamada al repositorio'), '} catch (', `    ${named} e) {`, t('  // your answer', '  // tu respuesta'), '}'], {
      mark: [4],
      info: t('The class that you name decides how much this catch stops.', 'La clase que nombrás decide cuánto frena este catch.'),
    });
    const result = (en, es, id) => `${t(en, es)}${stops(id) ? t('caught', 'lo atrapa') : t('goes on up', 'sigue subiendo')}`;
    s += k.output('result', 415, 250, 310, t('WHAT HAPPENS WITH EACH PROBLEM', 'QUÉ PASA CON CADA PROBLEMA'), [
      result('repeated number   ', 'número repetido   ', 'duplicate'),
      result('missing name      ', 'falta el nombre   ', 'integrity'),
      result('wrong table       ', 'tabla equivocada  ', 'grammar'),
      result('no row            ', 'ninguna fila      ', 'empty'),
    ], { info: t('Four problems, and whether this catch stops each one.', 'Cuatro problemas, y si este catch frena cada uno.') });
    k.toggle('caught', 'The catch names', 'El catch nombra', [['duplicate', 'DuplicateKeyException', 'DuplicateKeyException'], ['integrity', 'DataIntegrityViolationException', 'DataIntegrityViolationException'], ['root', 'DataAccessException', 'DataAccessException']], caught);
    return s;
  },

  experiment: B('In the third scene, change the class that the `catch` names. Which is the first one that also stops the wrong table?', 'En la tercera escena, cambiá la clase que nombra el `catch`. ¿Cuál es la primera que frena también la tabla equivocada?'),

  lab: [
    {
      title: B('The error, with plain JDBC', 'El error, con JDBC a mano'),
      text: B('The tables and the data are the ones that you already know. In `schema.sql`, the key of `member` is its number; in `data.sql`, number 1 is Ana. The experiment tries to add Diego with the same number, through a repository that uses JDBC directly.', 'Las tablas y los datos son los que ya conocés. En `schema.sql`, la clave de `member` es su número; en `data.sql`, el 1 es Ana. El experimento intenta agregar a Diego con el mismo número, con un repositorio que usa JDBC directamente.'),
      open: ['schema.sql', 'data.sql', 'PlainMemberRepository.java', 'DataAccessExceptionsTest.java'],
      predict: B('With the `SQLException` in your hand, how would you know that the problem is a repeated number?', 'Con la `SQLException` en la mano, ¿cómo sabrías que el problema es un número repetido?'),
      scene: 0,
      run: 'plainJdbc',
      see: [T('By its code. And it is not unchecked: Java makes you catch it or declare it.', 'Por su código. Y no es sin chequear: Java te obliga a atraparla o a declararla.', 'Error code: 23505', 'Is it unchecked? false')],
      why: B('`SQLException` does not extend `RuntimeException`. That is why `add` has to say `throws SQLException`, and so does every method that calls it and does not catch it.', '`SQLException` no extiende `RuntimeException`. Por eso `add` tiene que decir `throws SQLException`, y también cada método que la llama y no la atrapa.'),
      limit: B('23505 is what H2 says. An `if` with that number would work with this database, and would fail silently with one that uses another.', '23505 es lo que dice H2. Un `if` con ese número andaría con esta base, y con otra que use otro número fallaría sin avisar.'),
    },
    {
      title: B('The same error, translated', 'El mismo error, traducido'),
      text: B('`MemberRepository` sends the same `INSERT` with `JdbcTemplate`. Look at its `add`: there is no `try` and no `throws`. In your IDE, put a breakpoint on the first `println` of this method, run it with Debug and open `e` in the panel of variables.', '`MemberRepository` manda el mismo `INSERT` con `JdbcTemplate`. Mirá su `add`: no hay `try` ni `throws`. En tu IDE, poné un breakpoint en el primer `println` de este método, correlo con Debug y abrí `e` en el panel de variables.'),
      open: ['MemberRepository.java', 'DataAccessExceptionsTest.java'],
      predict: B('Now that the exception is another one, was the code 23505 lost?', 'Ahora que la excepción es otra, ¿se perdió el código 23505?'),
      scene: 1,
      run: 'duplicateKey',
      see: [
        T('It is still there, in the cause.', 'Sigue estando, en la causa.', 'Caught: DuplicateKeyException', 'Is it unchecked? true', 'Error code of its cause: 23505'),
        I('Inside `e`, the field `cause` holds the exception of H2, with its message and its code.', 'Adentro de `e`, el campo `cause` guarda la excepción de H2, con su mensaje y su código.'),
      ],
      why: B('`JdbcTemplate` caught the `SQLException`, its translator found 23505 in the list of H2, among the repeated keys, and the template threw the new one with the original inside.', '`JdbcTemplate` atrapó la `SQLException`, su traductor encontró el 23505 en la lista de H2, entre las claves repetidas, y el template lanzó la nueva con la original adentro.'),
      limit: B('It is the template that translates. The plain JDBC repository of the previous step is also a bean of this context, and nobody translated anything for it.', 'El que traduce es el template. El repositorio a mano del paso anterior también es un bean de este contexto, y a él nadie le tradujo nada.'),
    },
    {
      title: B('A table that does not exist', 'Una tabla que no existe'),
      text: B('`count` asks for the table `members`, and the table is called `member`. This time the data is fine: what is wrong is the SQL.', '`count` pide la tabla `members`, y la tabla se llama `member`. Esta vez los datos están bien: lo que está mal es el SQL.'),
      open: ['MemberRepository.java', 'schema.sql'],
      predict: B('Will it be the same class as before, or another one? What would you like it to tell you?', '¿Va a ser la misma clase que antes, u otra? ¿Qué te gustaría que te dijera?'),
      scene: 1,
      run: 'missingTable',
      see: [T('Another one, and it brings the SQL that failed.', 'Otra, y trae el SQL que falló.', 'Caught: BadSqlGrammarException', 'SQL: SELECT COUNT(*) FROM members', 'Error code of its cause: 42102')],
      why: B('It is another code, and the list of H2 has it among the errors of the SQL. This class also keeps the text of the SQL, which you read with `getSql()`.', 'Es otro código, y la lista de H2 lo tiene entre los errores del SQL. Esta clase guarda además el texto del SQL, que se lee con `getSql()`.'),
      limit: B('No user can solve this: the SQL has to be corrected. That is why it makes little sense to catch it in the code of the club.', 'Esto no lo puede resolver ningún usuario: hay que corregir el SQL. Por eso tiene poco sentido atraparla en el código del club.'),
    },
    {
      title: B('Two rows where you wanted one', 'Dos filas donde querías una'),
      text: B('`idOf` looks for the number of a member by name, with `queryForObject`. This lab adds one row to the club, in `second-ana.sql`: member 4 is called Ana too. The SQL is right, and so is the data.', '`idOf` busca el número de un socio por su nombre, con `queryForObject`. Este laboratorio le agrega una fila al club, en `second-ana.sql`: la socia 4 también se llama Ana. El SQL está bien, y los datos también.'),
      open: ['MemberRepository.java', 'data.sql', 'second-ana.sql'],
      predict: B('Will it return the first Ana, or fail? And if it fails, will there be a `SQLException` behind?', '¿Va a devolver la primera Ana, o va a fallar? Y si falla, ¿va a haber una `SQLException` detrás?'),
      scene: 2,
      run: 'twoRows',
      see: [T('It fails, and with no cause: the database did not complain about anything.', 'Falla, y sin causa: la base no se quejó de nada.', 'Caught: IncorrectResultSizeDataAccessException', 'Expected rows: 1, actual rows: 2', 'Its cause: null')],
      why: B('The database answered with two rows. It was `queryForObject` that counted them, and as it promises one object it did not choose for you.', 'La base contestó con dos filas. Fue `queryForObject` el que las contó, y como promete un solo objeto, no eligió por vos.'),
      limit: B('So not every exception of the family is a translation. This one is thrown by Spring when what came back is not what the method promises.', 'Entonces no toda excepción de la familia es una traducción. Esta la lanza Spring cuando lo que volvió no es lo que el método promete.'),
      change: {
        text: B('In `twoRows`, look for `"Zoe"` instead of `"Ana"`. No member has that name. Run it again.', 'En `twoRows`, buscá a `"Zoe"` en lugar de `"Ana"`. Ningún socio se llama así. Volvé a correr.'),
        result: B('It prints `EmptyResultDataAccessException`, with 0 actual rows, and ends with `FAILED` because the assertion expects the name of the other class. It is a child of that other class, so `assertThrows` accepted it.', 'Imprime `EmptyResultDataAccessException`, con 0 filas, y termina con `FAILED` porque la aserción espera el nombre de la otra clase. Es hija de ella: por eso `assertThrows` la aceptó.'),
        covered: 'noRows',
      },
    },
    {
      title: B('One class for several problems', 'Una clase para varios problemas'),
      text: B('The experiment breaks three rules of the tables: a repeated number, a member without a name and a fee of member 99, who does not exist. It waits for all three with the same class, `DataIntegrityViolationException`, and then prints the real one.', 'El experimento rompe tres reglas de las tablas: un número repetido, un socio sin nombre y una cuota del socio 99, que no existe. A las tres las espera con la misma clase, `DataIntegrityViolationException`, y después imprime la real.'),
      open: ['schema.sql', 'DataAccessExceptionsTest.java'],
      predict: B('Which of the three will have a class of its own?', '¿Cuál de las tres va a tener una clase propia?'),
      scene: 2,
      run: 'catchTheParent',
      see: [T('The repeated number. The other two are the parent class.', 'El número repetido. Las otras dos son la clase madre.', 'Repeated number: DuplicateKeyException', 'No name: DataIntegrityViolationException', 'Fee of nobody: DataIntegrityViolationException')],
      why: B('`DuplicateKeyException` extends `DataIntegrityViolationException`, so whoever waits for the parent also receives the child. The three are a `DataAccessException` as well.', '`DuplicateKeyException` extiende `DataIntegrityViolationException`, así que quien espera a la madre recibe también a la hija. Las tres son, además, una `DataAccessException`.'),
      limit: B('The missing name and the fee of nobody have the same class. To tell them apart there is only the cause, with its code and its message.', 'La falta de nombre y la cuota de nadie tienen la misma clase. Para distinguirlas solo queda la causa, con su código y su mensaje.'),
    },
    {
      title: B('Catch where there is an answer', 'Atrapar donde hay una respuesta'),
      text: B('`MemberDesk` attends to whoever wants to join. It has two `catch`: first the child, and then the parent. The experiment registers Diego, then somebody with a taken number, and then somebody without a name.', '`MemberDesk` atiende a quien se quiere asociar. Tiene dos `catch`: primero la hija, y después la madre. El experimento anota a Diego, después a alguien con un número ocupado, y después a alguien sin nombre.'),
      open: ['MemberDesk.java', 'DataAccessExceptionsTest.java'],
      predict: B('A repeated number fits in both `catch`. Which of the two will answer?', 'Un número repetido entra en los dos `catch`. ¿Cuál de los dos va a contestar?'),
      scene: 2,
      run: 'deskAnswers',
      see: [T('The first one. The one without a name falls into the second.', 'El primero. El que no tiene nombre cae en el segundo.', 'Welcome, Diego', 'Number 1 is taken', 'Some data is missing or wrong')],
      why: B('Java takes the first `catch` that fits, from top to bottom. `MemberDesk` never mentions `SQLException` or a code: it would be the same with another database.', 'Java toma el primer `catch` que sirve, de arriba hacia abajo. `MemberDesk` no nombra nunca a `SQLException` ni un código: con otra base sería igual.'),
      limit: B('The documentation recommends handling `DataIntegrityViolationException` in general, and not depending on its children. Naming the child is worth it when you have another answer to give, as here.', 'La documentación recomienda ocuparse de `DataIntegrityViolationException` en general, y no depender de sus hijas. Nombrar a la hija vale la pena cuando tenés otra respuesta para dar, como acá.'),
      change: {
        text: B('In `MemberDesk`, delete the whole `catch` of `DuplicateKeyException`. Run it again.', 'En `MemberDesk`, borrá entero el `catch` de `DuplicateKeyException`. Volvé a correr.'),
        result: B('The second line becomes `Some data is missing or wrong`, and it ends with `FAILED` because the assertion expects the other answer. The error is still caught: the parent stops it, with a poorer message.', 'La segunda línea pasa a ser `Some data is missing or wrong`, y termina con `FAILED` porque la aserción espera la otra respuesta. El error se atrapa igual: lo frena la madre, con un mensaje más pobre.'),
        covered: 'catchTheParent',
      },
    },
    {
      title: B('Another database, another code', 'Otra base, otro código'),
      text: B('Here there is no SQL. The experiment creates the translator by hand, tells it the name of a database, and gives it a `SQLException` with a code. H2, MySQL and Oracle use different numbers for a repeated key. The last exception also brings a SQL state: a standard code, which goes beside the number of the database.', 'Acá no hay SQL. El experimento crea el traductor a mano, le dice el nombre de una base, y le da una `SQLException` con un código. H2, MySQL y Oracle usan números distintos para una clave repetida. La última excepción trae además un SQL state: un código estándar, que va al lado del número de la base.'),
      open: ['DataAccessExceptionsTest.java'],
      predict: B('What will come out if you give it the code of MySQL and tell it that the database is H2?', '¿Qué va a salir si le das el código de MySQL y le decís que la base es H2?'),
      scene: 1,
      run: 'otherDatabases',
      see: [T('The same class for the three. The mixed one gives nothing, except when it brings a SQL state.', 'La misma clase para las tres. La mezclada no da nada, salvo cuando trae un SQL state.', 'H2 23505: DuplicateKeyException', 'MySQL 1062: DuplicateKeyException', 'Oracle 1: DuplicateKeyException', 'H2 1062: none', 'H2 1062, SQL state 23000: DataIntegrityViolationException')],
      why: B('`SQLErrorCodeSQLExceptionTranslator` reads the file `sql-error-codes.xml`, which comes with Spring and has a list for each database. A number only means something in its own list. If it is not there, a fallback translator takes over: it looks at the type of the `SQLException` and then at its SQL state, where 23 means that the data broke a rule.', '`SQLErrorCodeSQLExceptionTranslator` lee el archivo `sql-error-codes.xml`, que viene con Spring y tiene una lista por base. Un número solo quiere decir algo en su propia lista. Si no está, sigue un traductor de respaldo: mira el tipo de la `SQLException` y después su SQL state, donde 23 quiere decir que los datos rompieron una regla.'),
      limit: B('This tests the translator, not MySQL or Oracle: nobody connected to them. And `none` came out because that exception, made by hand, had no SQL state. With the template you never get nothing: an error that nobody can classify arrives as an `UncategorizedSQLException`.', 'Esto prueba el traductor, no MySQL ni Oracle: nadie se conectó a ellas. Y salió `none` porque esa excepción, hecha a mano, no tenía SQL state. Con el template nunca te quedás sin nada: un error que nadie puede clasificar llega como una `UncategorizedSQLException`.'),
    },
  ],

  takeaway: B(
    'JDBC reports a problem with a checked `SQLException` and a code of that database. `JdbcTemplate` translates it into a `DataAccessException`: unchecked, with a class that names the problem and the original as its cause. Catch only the ones that you can answer.',
    'JDBC avisa un problema con una `SQLException` chequeada y un código de esa base. `JdbcTemplate` la traduce a una `DataAccessException`: sin chequear, con una clase que nombra el problema y la original como causa. Atrapá solo las que puedas contestar.',
  ),

  source: ['Spring Framework 5.3 · Consistent exception hierarchy', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/data-access.html#dao-exceptions'],

  changed: {
    since: '6.0',
    text: B('Since Spring Framework 6.0, what is the fallback here is the default: the translator looks at the type of the `SQLException` and at its SQL state, and not at the codes of each database. The lists of codes come back if you add your own `sql-error-codes.xml`.', 'Desde Spring Framework 6.0, lo que acá es el respaldo pasó a ser lo de siempre: el traductor mira el tipo de la `SQLException` y su SQL state, y no los códigos de cada base. Las listas de códigos vuelven si agregás tu propio `sql-error-codes.xml`.'),
    source: ['Spring Framework 6.0 Release Notes', 'https://github.com/spring-projects/spring-framework/wiki/Spring-Framework-6.0-Release-Notes'],
  },

  terms: [
    {
      id: 'data-access-exception',
      short: B('The root of the exceptions with which Spring reports a problem with the data. It is unchecked, and each child class names one kind of problem.', 'La raíz de las excepciones con las que Spring avisa un problema con los datos. Es sin chequear, y cada clase hija nombra un tipo de problema.'),
      more: B('It does not depend on the database or on the technology used to reach it. With `JdbcTemplate`, the template translates. In other technologies, the documentation recommends marking the class with `@Repository` so that its exceptions are translated.', 'No depende de la base ni de la tecnología con la que se llega a ella. Con `JdbcTemplate`, traduce el template. En otras tecnologías, la documentación recomienda marcar la clase con `@Repository` para que sus excepciones se traduzcan.'),
      match: { en: ['DataAccessException'], es: ['DataAccessException'] },
      see: ['jdbc-template'],
      scene: 2,
    },
    {
      id: 'checked-exception',
      term: B('Checked exception', 'Excepción chequeada'),
      short: B('An exception that the compiler makes you catch or declare with `throws`. The ones that extend `RuntimeException` or `Error` are unchecked: they ask for nothing.', 'Una excepción que el compilador te obliga a atrapar o a declarar con `throws`. Las que extienden `RuntimeException` o `Error` son sin chequear: no piden nada.'),
      more: B('It is a distinction of Java. `SQLException` is checked, and the exceptions into which Spring translates it are not: you catch one only where you have an answer.', 'Es una distinción de Java. `SQLException` es chequeada, y las excepciones a las que la traduce Spring no: atrapás una solo donde tenés una respuesta.'),
      match: { en: ['checked exception', 'checked exceptions', 'unchecked exception', 'unchecked exceptions'], es: ['excepción chequeada', 'excepciones chequeadas', 'excepción sin chequear', 'excepciones sin chequear'] },
      see: ['data-access-exception', 'rollback'],
      figure: fig((t) => svg(360, 132,
        box(120, 6, 120, 26, [['Throwable', 'gl-m']]) +
        arrow(150, 32, 90, 50) + arrow(210, 32, 270, 50) +
        box(30, 52, 120, 26, [['Exception', 'gl-m']], 'gl-hot') + box(210, 52, 120, 26, [['Error', 'gl-m']]) +
        arrow(90, 78, 90, 94) +
        box(20, 96, 140, 26, [['RuntimeException', 'gl-m']]) +
        label(270, 96, t('checked: in color', 'chequeadas: en color'), 'gl-s', 'middle') + label(270, 114, t('unchecked: the rest', 'sin chequear: el resto'), 'gl-s', 'middle'),
      ), B('Every subclass of `Exception` is checked, except the ones that go through `RuntimeException`.', 'Toda subclase de `Exception` es chequeada, salvo las que pasan por `RuntimeException`.')),
    },
  ],

  quiz: [
    Q(
      B('A `JdbcTemplate` receives a `SQLException` from the database. What does your code receive?', 'Un `JdbcTemplate` recibe una `SQLException` de la base. ¿Qué recibe tu código?'),
      [
        B('An unchecked exception, with a class that names the problem', 'Una excepción sin chequear, con una clase que nombra el problema'),
        B('The same `SQLException`, with a clearer message from Spring', 'La misma `SQLException`, con un mensaje más claro de Spring'),
        B('A result with no rows, because the template handled the error', 'Un resultado sin filas, porque el template se ocupó del error'),
      ],
      0,
      B('The template translates the `SQLException` into a class of the `DataAccessException` family, and keeps the original inside, as the cause.', 'El template traduce la `SQLException` a una clase de la familia de `DataAccessException`, y guarda la original adentro, como causa.'),
      [
        null,
        B('Then `add` would have to declare it, because it is checked. Look at the signature of `add` in `MemberRepository`.', 'Entonces `add` la tendría que declarar, porque es chequeada. Mirá la firma de `add` en `MemberRepository`.'),
        B('The template does not hide failures: in `duplicateKey` the call ended with an exception, and Diego was not added.', 'El template no esconde las fallas: en `duplicateKey` la llamada terminó con una excepción, y Diego no se agregó.'),
      ],
      tip(
        2,
        at('The boiler of the club stops, and its screen shows E04.', 'La caldera del club se para, y su pantalla muestra E04.', { boiler: P.B(40, 65, 150, 70, ['Boiler', 'Caldera']), code: P.R(87, 146, 'E04', 'bad', 56) }),
        at('The technician has a manual for each brand. They look up E04 in the one of this boiler, and then call you.', 'El servicio técnico tiene un manual por marca. Busca E04 en el de esta caldera, y después te llama.', { a1: P.A(196, 100, 260, 100), tech: P.B(266, 65, 150, 70, ['Technician', 'Servicio técnico'], 'hot', ['manual of this brand', 'manual de esta marca']), a2: P.A(422, 100, 486, 100), you: P.B(492, 65, 110, 70, ['You', 'Vos']), ...P.Q(['What do you want to hear: E04?', '¿Qué querés escuchar: E04?'], 'hot', 205) }),
        at('There is no water. The boiler is still stopped, but now you know what is wrong. The code is the SQLException, and the technician is the translator.', 'Falta agua. La caldera sigue parada, pero ahora sabés qué le pasa. El código es la SQLException, y el servicio técnico es el traductor.', { said: P.R(492, 146, ['no water', 'falta agua'], 'ok', 110), ...P.Q(['the same problem, with a name', 'el mismo problema, con nombre'], 'ok', 205) }),
      ),
    ),
    Q(
      B('`queryForObject` looks for the number of a member called Zoe, and there is none. What happens?', '`queryForObject` busca el número de una socia que se llama Zoe, y no hay ninguna. ¿Qué pasa?'),
      [
        B('It throws `EmptyResultDataAccessException`: it expected one row', 'Lanza `EmptyResultDataAccessException`: esperaba una fila'),
        B('It returns `null`, because there is no row to make an object from', 'Devuelve `null`, porque no hay fila con la que armar un objeto'),
        B('It throws `BadSqlGrammarException`, because the query found nothing', 'Lanza `BadSqlGrammarException`, porque la consulta no encontró nada'),
      ],
      0,
      B('`queryForObject` promises exactly one row. With none it throws `EmptyResultDataAccessException`, and with two, its parent, `IncorrectResultSizeDataAccessException`.', '`queryForObject` promete exactamente una fila. Con ninguna lanza `EmptyResultDataAccessException`, y con dos, su madre, `IncorrectResultSizeDataAccessException`.'),
      [
        null,
        B('That would leave you with a `null` that you did not expect. In `noRows` the call did not return: it ended with an exception.', 'Eso te dejaría con un `null` que no esperabas. En `noRows` la llamada no volvió: terminó con una excepción.'),
        B('The SQL is well written, and the database ran it with no complaint. That class is for a table that does not exist, for example.', 'El SQL está bien escrito, y la base lo corrió sin quejarse. Esa clase es, por ejemplo, para una tabla que no existe.'),
      ],
      tip(
        2,
        at('You send a helper to the storeroom: bring me the key of court 3. The key, only one.', 'Mandás a un ayudante al depósito: traeme la llave de la cancha 3. La llave, una sola.', { ask: P.B(40, 65, 170, 70, ['The key of 3', 'La llave de la 3'], 'hot', ['one', 'una']), a1: P.A(216, 100, 330, 100), store: P.L(336, 60, 260, 80) }),
        at('The door opens without trouble and the board is in order. There are keys of courts 1 and 2.', 'La puerta abre sin problemas y el tablero está en orden. Hay llaves de las canchas 1 y 2.', { k1: P.R(360, 87, ['court 1', 'cancha 1'], '', 90), k2: P.R(470, 87, ['court 2', 'cancha 2'], '', 90), ...P.Q(['Can they do what you asked?', '¿Puede cumplir lo que le pediste?'], 'hot', 195) }),
        at('No, and they come back to tell you: there is none. The storeroom is the database, which worked well. The complaint comes from the helper, who had promised you one key.', 'No, y vuelve a decírtelo: no hay ninguna. El depósito es la base, que anduvo bien. El que protesta es quien te prometió una llave.', { ask: P.B(40, 65, 170, 70, ['none', 'ninguna'], 'bad', ['expected: 1', 'esperaba: 1']), ...P.Q(['it promised one, and says so', 'prometió una, y avisa'], 'ok', 195) }),
      ),
    ),
    Q(
      B('A `catch` names `DataIntegrityViolationException`. Three calls fail: one repeats a number, another leaves the name out, and the last one asks for a table that does not exist. Which ones does it stop?', 'Un `catch` nombra a `DataIntegrityViolationException`. Fallan tres llamadas: una repite un número, otra no pone el nombre, y la última pide una tabla que no existe. ¿Cuáles frena?'),
      [
        B('Only the missing name, the one that has exactly that class', 'Solo el nombre que falta, el que tiene justo esa clase'),
        B('All three, because they are all errors of the database', 'Las tres, porque las tres son errores de la base de datos'),
        B('The repeated number and the missing name, not the table', 'El número repetido y el nombre que falta, no la tabla'),
      ],
      2,
      B('The missing name has that class, and the repeated number has a child of it, `DuplicateKeyException`. The table gives a `BadSqlGrammarException`, which is on another branch.', 'El nombre que falta tiene esa clase, y el número repetido, una hija suya, `DuplicateKeyException`. La tabla da una `BadSqlGrammarException`, que está en otra rama.'),
      [
        B('A `catch` does not ask for the exact class: it also accepts the ones that extend it. Look at `catchTheParent`.', 'Un `catch` no pide la clase exacta: acepta también las que la extienden. Mirá `catchTheParent`.'),
        B('For that it would have to name the root of the family. This one names one branch.', 'Para eso tendría que nombrar a la raíz de la familia. Este nombra una rama.'),
        null,
      ],
      tip(
        2,
        at('In the storeroom there is a basket with a sign: balls.', 'En el depósito hay un canasto con un cartel: pelotas.', { basket: P.L(360, 50, 230, 100), sign: P.X(475, 40, ['balls', 'pelotas'], 'hot') }),
        at('Left on the floor there are a tennis ball, a ball of no particular sport, and a racket.', 'En el piso quedaron una pelota de tenis, una pelota cualquiera y una raqueta.', { i1: P.R(50, 50, ['tennis ball', 'pelota de tenis'], 'gold', 130), i2: P.R(50, 87, ['ball', 'pelota'], 'gold', 130), i3: P.R(50, 124, ['racket', 'raqueta'], 'gold', 130), ...P.Q(['What goes into the basket?', '¿Qué va al canasto?'], 'hot', 195) }),
        at('Both balls: a tennis ball is a ball. The racket is from the club too, but it is not one. The sign is the class that the catch names.', 'Las dos pelotas: una pelota de tenis es una pelota. La raqueta también es del club, pero no lo es. El cartel es la clase que nombra el catch.', { i1: P.R(410, 66, ['tennis ball', 'pelota de tenis'], 'ok', 130), i2: P.R(410, 106, ['ball', 'pelota'], 'ok', 130), i3: P.R(50, 124, ['racket', 'raqueta'], 'dim', 130), ...P.Q(['the class and its children', 'la clase y sus hijas'], 'ok', 195) }),
      ),
    ),
  ],
}));

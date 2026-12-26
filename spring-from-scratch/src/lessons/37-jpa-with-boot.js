/* 37 JPA with Spring Boot: an entity is a class whose objects are rows. The EntityManager takes them
   from one side to the other, and Boot declares it, with its transaction manager, over the DataSource. */
SPRING_LESSON('jpa-with-boot', ({ B, M, F, Q, T, I, tip, at, P, svg, box, label, arrow, fig }) => ({
  intro: B('You say which class goes with which table. Somebody else writes the SQL.', 'Vos decís qué clase va con qué tabla. El SQL lo escribe otro.'),

  scenes: [
    F(
      B('A class and its table', 'Una clase y su tabla'),
      [
        M('With JDBC you wrote each `INSERT`. JPA, the standard of Java for saving objects in tables, asks for something else: say what goes with what. `@Entity` marks the class, and `@Table` names its table.', 'Con JDBC escribías cada `INSERT`. JPA, el estándar de Java para guardar objetos en tablas, pide otra cosa: decir qué va con qué. `@Entity` marca la clase, y `@Table` nombra su tabla.', { go: ['Member', 'member:3', 'table', 'orange'], mark: ['member:1', 'member:2', 'table'], at: 'member' }),
        M('Each object will be one row. `@Id` says which field is the key, and with `@GeneratedValue` you do not choose the number: here, the database gives it.', 'Cada objeto va a ser una fila. `@Id` dice qué campo es la clave, y con `@GeneratedValue` el número no lo elegís vos: acá, lo pone la base.', { go: ['id', 'member:5', 'colId', 'orange'], mark: ['member:4', 'member:5', 'colId'], at: 'colId' }),
        M('`@Column` says in which column a field is saved: `fullName` goes to `NAME`. If you do not say it, the name comes from the field.', '`@Column` dice en qué columna se guarda un campo: `fullName` va a `NAME`. Si no lo decís, el nombre sale del campo.', { go: ['fullName', 'member:7', 'colName', 'orange'], mark: ['member:6', 'member:7', 'colName'], at: 'colName' }),
        M('JPA is only the agreement. Hibernate does the work. It is a library that implements JPA: at startup it reads these annotations and, in this lab, it also creates the table.', 'JPA es solo el acuerdo. El que hace el trabajo es Hibernate, una biblioteca que lo implementa: al arrancar lee estas anotaciones y, en este laboratorio, también crea la tabla.', { go: ['create table', 'hibernate', 'table', 'blue'], add: [['arrow', 577, 286, 577, 250, 'blue']], mark: ['hibernate'], at: 'hibernate' }),
      ],
      B('The annotations say what goes with what, and save nothing. An object that you create with `new Member("Ana")` is a common object until you give it to JPA.', 'Las anotaciones dicen qué va con qué, y no guardan nada. Un objeto que creás con `new Member("Ana")` es un objeto común hasta que se lo das a JPA.'),
    ),
    F(
      B('What Boot put in', 'Lo que puso Boot'),
      [
        M('To use JPA, the club adds one dependency, `spring-boot-starter-data-jpa`. It brings Hibernate and the part of Spring that knows how to use it.', 'Para usar JPA, el club suma una dependencia, `spring-boot-starter-data-jpa`. Trae Hibernate y la parte de Spring que lo sabe usar.', { mark: ['pom:2'], at: 'pom' }),
        M('Boot starts from below. There is an H2 among the libraries, so it declares the `dataSource`, which gives connections, as with JDBC.', 'Boot empieza por abajo. Hay un H2 entre las bibliotecas, así que declara el `dataSource`: el que da las conexiones, como con JDBC.', { go: ['H2', 'pom', 'slot-source', 'blue'], add: [['bean', 'source', 440, 130, 230, 'dataSource', B('gives connections', 'da conexiones'), 'Boot']], at: 'source' }),
        M('Over it, Boot declares the `entityManagerFactory`, which creates each `EntityManager`. It gets the classes with `@Entity` that are in the package of the application, or below it.', 'Sobre él declara el `entityManagerFactory`, que crea cada `EntityManager`. Recibe las clases con `@Entity` que están en el paquete de la aplicación, o más adentro.', { go: ['DataSource', 'source', 'slot-factory', 'blue'], add: [['bean', 'factory', 440, 222, 230, 'entityManagerFactory', 'EntityManagerFactory', 'Boot'], ['inject', 555, 188, 555, 219]], at: 'factory' }),
        M('And it declares the `transactionManager`, which opens and closes the transactions of your `@Transactional`. With JPA it is a `JpaTransactionManager`.', 'Y declara el `transactionManager`, que abre y cierra las transacciones de tus `@Transactional`. Con JPA es un `JpaTransactionManager`.', { go: ['transactionManager', 'factory', 'slot-manager', 'blue'], add: [['bean', 'manager', 393, 340, 160, 'transactionManager', 'JpaTransactionManager', 'Boot'], ['inject', 500, 280, 474, 337]], at: 'manager' }),
        M('Only the repository is yours. It asks for an `EntityManager` with `@PersistenceContext`, and the container gives it one.', 'El único tuyo es el repositorio. Pide un `EntityManager` con `@PersistenceContext`, y el contenedor se lo da.', { go: ['EntityManager', 'factory', 'slot-repository', 'green'], add: [['bean', 'repository', 561, 340, 156, 'memberRepository', 'MemberRepository', B('yours', 'tuyo')], ['inject', 612, 280, 639, 337]], mark: ['repo:3', 'repo:4'], at: 'repo' }),
      ],
      B('They are common beans of an auto-configuration: if you declare your own `entityManagerFactory`, Boot does not declare its own. And your class names JPA, not Hibernate.', 'Son beans comunes de una auto-configuración: si declarás un `entityManagerFactory` propio, el de Boot se retira. Y tu clase nombra a JPA, no a Hibernate.'),
    ),
    F(
      B('From the object to the row, and back', 'Del objeto a la fila, y al revés'),
      [
        M('A test calls `save` with a new member. Inside a transaction, `persist` gives the object to the `EntityManager`, which manages it from then on.', 'Un test llama a `save` con un socio nuevo. Adentro de una transacción, `persist` le da el objeto al `EntityManager`, que desde ahí lo administra.', { go: ['Ana', 'saver', 'slot-saved', 'purple'], add: [['object', 'saved', 246, 285, 100, 'Member', '"Ana"']], mark: ['code:1', 'code:2', 'code:3'], at: 'saved' }),
        M('The `EntityManager` writes the `INSERT`. The row appears, the database gives it the number 1, and that number comes back to the field `id` of your object.', 'El `EntityManager` escribe el `INSERT`. Aparece la fila, la base le pone el número 1, y ese número vuelve al campo `id` de tu objeto.', { go: ['INSERT', 'saved', 'row', 'purple'], add: [['call', 468, 312, 572, 312, 'INSERT'], ['text', 602, 339, '1', 12.5], ['text', 625, 339, 'Ana', 12.5, 'ink', 'start'], ['chip', 372, 304, 'id = 1', 'mint']], mark: ['code:3'], at: 'row' }),
        M('That transaction ended, and nobody manages that object any more. Now `rename` comes, in its own transaction: `find` turns row 1 into another object, which is managed.', 'Esa transacción terminó, y a ese objeto ya no lo administra nadie. Ahora llega `rename`, en su propia transacción: `find` convierte la fila 1 en otro objeto, que queda administrado.', { go: ['SELECT', 'row', 'slot-found', 'green'], add: [['gone', 243, 274, 106, 70], ['text', 356, 342, B('it ended', 'ya terminó'), 11.5, 'muted', 'start'], ['card', 246, 371, 100, 56, 'Member', '1, "Ana"', 'ink'], ['call', 572, 396, 468, 396, 'SELECT', true]], mark: ['code:4', 'code:6'], at: 'slot-found' }),
        M('The method changes the name of the object, and ends. Nobody called `persist` or wrote an `UPDATE`.', 'El método le cambia el nombre al objeto, y termina. Nadie llamó a `persist` ni escribió un `UPDATE`.', { go: ['Ana Paz', 'code:7', [412, 407], 'orange'], add: [['arrow', 350, 405, 368, 405, 'orange'], ['chip', 372, 394, '"Ana Paz"', 'amber']], mark: ['code:7'], at: 'code:7' }),
        M('But the transaction is about to commit, and the `EntityManager` looks at what it manages. It sees the change, and sends the `UPDATE` itself.', 'Pero la transacción está por hacer commit, y el `EntityManager` revisa lo que administra. Ve el cambio, y el `UPDATE` lo manda él.', { go: ['UPDATE', [412, 407], 'row', 'purple'], add: [['call', 468, 428, 572, 428, 'UPDATE'], ['gone', 622, 327, 26, 17], ['text', 656, 339, 'Ana Paz', 12.5, 'green', 'start']], mark: ['code:4'], at: 'row' }),
      ],
      B('It only looks at the objects that it manages, and it manages them until the transaction ends. If you change an object outside, only the object changes: the row does not.', 'Solo revisa los objetos que administra, y los administra hasta que termina la transacción. Si cambiás un objeto afuera, cambia solo el objeto: la fila no se entera.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    // A cell of a table of the database: its name in the drawing, its place and its text.
    const cell = (id, x, y, w, text, { bold = false, dash = false, info = '' } = {}) => {
      k.details(id, info || text);
      return `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${text || id}" data-node="${id}"><rect x="${x}" y="${y}" width="${w}" height="26" fill="${bold ? C.panelAlt : C.white}" stroke="${C.ink}" stroke-width="1.2" ${dash ? 'stroke-dasharray="4 4"' : ''}/>${text ? k.mono(x + w / 2, y + 17.5, text, 12.5, dash ? C.muted : C.ink, 'middle', bold ? 'font-weight="700"' : '') : ''}</g>`;
    };
    const title = 'JPA';

    if (step === 0) {
      const named = k.value('column', 'yes') === 'yes', column = named ? 'NAME' : 'FULL_NAME';
      let s = k.heading(title, named ? t('Each field goes to its column.', 'Cada campo va a su columna.') : t('Without a name, the column takes the name of the field.', 'Sin nombre, la columna toma el del campo.')) + k.moment('start');
      s += k.code('member', 35, 96, 300, 'Member.java', ['@Entity', '@Table(name = "MEMBER")', 'class Member {', '  @Id @GeneratedValue(...)', '  Long id;', named ? '  @Column(name = "NAME")' : '  @Column', '  String fullName;', '}'], {
        info: t('The entity, shortened. In the lab it also has its constructors and its methods.', 'La entidad, abreviada. En el laboratorio tiene además sus constructores y sus métodos.'),
        lines: {
          1: t('This class is an entity: its objects are saved in a table.', 'Esta clase es una entidad: sus objetos se guardan en una tabla.'),
          4: t('The key, whose value is generated. In the lab, with strategy = GenerationType.IDENTITY: the database gives it.', 'La clave, cuyo valor se genera. En el laboratorio, con strategy = GenerationType.IDENTITY: lo pone la base.'),
        },
      });
      s += k.zone(430, 92, 295, 154, t('THE DATABASE', 'LA BASE DE DATOS'), C.muted);
      s += cell('table', 455, 132, 245, 'MEMBER', { bold: true, info: t('The table of the entity Member.', 'La tabla de la entidad Member.') });
      s += cell('colId', 455, 158, 75, 'ID', { info: t('The key of the table. The database puts the number.', 'La clave de la tabla. El número lo pone la base.') });
      s += cell('colName', 530, 158, 170, column, { info: named ? t('The column that @Column names.', 'La columna que nombra @Column.') : t('fullName, written as Boot asks Hibernate to write it: FULL_NAME.', 'fullName, escrito como Boot le pide a Hibernate: FULL_NAME.') });
      s += cell('empty', 455, 184, 245, t('no rows yet', 'todavía sin filas'), { dash: true, info: t('The table starts empty: the annotations save nothing.', 'La tabla arranca vacía: las anotaciones no guardan nada.') });
      s += k.line(339, 149, 451, 146, C.orange) + k.route([[339, 199], [400, 199], [400, 171], [451, 171]], C.orange) + k.route([[339, 233], [615, 233], [615, 214]], C.orange);
      s += k.box(477, 290, 200, 50, 'Hibernate', t('implements JPA', 'implementa JPA'), C.blue, 'hibernate', t('The library that does the work: it reads the annotations and writes the SQL. It came with the starter.', 'La biblioteca que hace el trabajo: lee las anotaciones y escribe el SQL. Vino con el starter.'));
      s += k.route([[185, 270], [185, 315], [473, 315]], C.blue, true) + k.txt(200, 306, t('reads', 'lee'), 11.5, C.blue, 'start', 'font-weight="600"');
      k.toggle('column', '@Column', '@Column', [['yes', 'with the name', 'con el nombre'], ['no', 'without it', 'sin el nombre']], named ? 'yes' : 'no');
      return s;
    }

    if (step === 1) {
      let s = k.heading(title, t('Three beans from Boot, and one of yours.', 'Tres beans de Boot, y uno tuyo.')) + k.moment('start');
      s += k.code('pom', 35, 96, 300, 'pom.xml', ['<artifactId>', '  spring-boot-starter-data-jpa', '</artifactId>'], {
        info: t('The dependency, shortened. The lab also has H2, the embedded database.', 'La dependencia, abreviada. El laboratorio tiene además la de H2, la base embebida.'),
        lines: { 2: t('It brings Hibernate, Spring ORM and Spring Data JPA.', 'Trae Hibernate, Spring ORM y Spring Data JPA.') },
      });
      s += k.code('repo', 35, 200, 300, 'MemberRepository.java', ['@Repository', 'class MemberRepository {', '  @PersistenceContext', '  EntityManager entityManager;', '}'], {
        info: t('The class of the club that saves and finds, shortened.', 'La clase del club que guarda y busca, abreviada.'),
        lines: { 3: t('The annotation of JPA to ask for an EntityManager. Spring understands it.', 'La anotación de JPA para pedir un EntityManager. Spring la entiende.') },
      });
      s += k.container('container', 385, 108, 340, 310);
      s += k.bean('slot-source', 440, 130, 230, '?', '', { state: 'ghost', info: t('A bean that the club did not write.', 'Un bean que el club no escribió.') });
      s += k.bean('slot-factory', 440, 222, 230, '?', '', { state: 'ghost', info: t('A bean that the club did not write.', 'Un bean que el club no escribió.') });
      s += k.bean('slot-manager', 393, 340, 160, '?', '', { state: 'ghost', info: t('A bean that the club did not write.', 'Un bean que el club no escribió.') });
      s += k.bean('slot-repository', 561, 340, 156, t('yours', 'el tuyo'), '', { state: 'ghost', info: t('The place of the repository of the club.', 'El lugar del repositorio del club.') });
      return s;
    }

    const tx = k.value('tx', 'with') === 'with', touched = k.state.tx !== undefined;
    let s = k.heading(title, tx ? t('The EntityManager writes the SQL.', 'El EntityManager escribe el SQL.') : t('Without a transaction, only the object changes.', 'Sin transacción, solo cambia el objeto.')) + k.moment('call');
    s += k.code('code', 35, 88, 300, 'MemberRepository.java', ['@Transactional', 'void save(Member member) {', '  entityManager.persist(member); }', '@Transactional', 'void rename(Long id, String fullName) {', '  Member member = entityManager.find(...);', '  member.setFullName(fullName); }'], {
      size: 11,
      off: tx ? [] : [4],
      info: t('Two methods, shortened. save gives the member to the EntityManager; rename finds it and changes its name. Nothing else.', 'Dos métodos, abreviados. save le da el socio al EntityManager; rename lo busca y le cambia el nombre. Nada más.'),
      lines: { 1: t('save has its own transaction: persist needs one.', 'save tiene su propia transacción: persist necesita una.'), 4: tx ? t('The proxy opens the transaction before the method, and commits when it ends.', 'El proxy abre la transacción antes del método, y hace commit cuando termina.') : t('Without this line there is no transaction, and nobody watches the object.', 'Sin esta línea no hay transacción, y nadie vigila el objeto.') },
    });
    s += k.caller('saver', 35, 285, 170, t('a test', 'un test'), 'save(ana)', { info: t('It saves a new member.', 'Guarda un socio nuevo.') });
    s += k.caller('renamer', 35, 374, 170, t('a test', 'un test'), 'rename(1, "Ana Paz")', { info: t('It changes the name of member 1.', 'Le cambia el nombre al socio 1.') });
    k.details('em', t('The EntityManager that the container gave to the repository. It takes objects to rows, and rows to objects.', 'El EntityManager que el contenedor le dio al repositorio. Lleva objetos a filas, y filas a objetos.'));
    s += `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="EntityManager" data-node="em"><rect x="227" y="247" width="246" height="203" rx="16" fill="${C.sky}" stroke="${C.blue}" stroke-width="2"/>${k.mono(350, 263, 'EntityManager', 13, C.blue, 'middle', 'font-weight="700"')}</g>`;
    s += k.zone(235, 270, 230, 82, '', C.blue) + k.txt(356, 294, t('a transaction', 'una transacción'), 11.5, C.blue, 'start', 'font-weight="600"');
    s += k.zone(235, 358, 230, 82, '', tx ? C.blue : C.red) + k.txt(356, 382, tx ? t('another one', 'otra') : t('no transaction', 'sin transacción'), 11.5, tx ? C.blue : C.red, 'start', 'font-weight="600"');
    s += k.object('slot-saved', 246, 285, 100, '', '', { state: 'ghost', tag: '', info: t('The place of the member that is saved.', 'El lugar del socio que se guarda.') });
    s += k.bean('slot-found', 246, 371, 100, '', '', { state: 'ghost', info: t('The place of the member that is found.', 'El lugar del socio que se busca.') });
    s += k.zone(575, 242, 150, 206, t('THE DATABASE', 'LA BASE'), C.muted);
    s += cell('table', 585, 270, 130, 'MEMBER', { bold: true, info: t('The table. In the lab it is read with JDBC, to look at it without JPA.', 'La tabla. En el laboratorio se lee con JDBC, para mirarla sin JPA.') });
    s += cell('colId', 585, 296, 34, 'ID') + cell('colName', 619, 296, 96, 'NAME');
    s += cell('row', 585, 322, 130, '', { info: t('The row of the member 1.', 'La fila del socio 1.') });
    s += k.call(209, 310, 242, 310) + k.call(209, 399, 242, 399);
    if (touched) {
      s += k.object('saved', 246, 285, 100, 'Member', '"Ana"', { state: 'ghost', tag: '', info: t('The member that was saved. Its transaction ended, so the EntityManager no longer manages it.', 'El socio que se guardó. Su transacción terminó, así que el EntityManager ya no lo administra.') }) + k.chip(372, 304, 'id = 1', C.mint);
      s += k.txt(356, 342, t('it ended', 'ya terminó'), 11.5, C.muted);
      s += k.box(246, 371, 100, 56, 'Member', '1, "Ana"', C.ink, 'found', t('The member that find brought.', 'El socio que trajo find.'));
      s += k.line(350, 405, 368, 405, C.orange) + k.chip(372, 394, '"Ana Paz"', C.amber);
      s += k.call(468, 312, 572, 312, { label: 'INSERT' }) + k.call(572, 396, 468, 396, { label: 'SELECT', back: true });
      s += k.mono(602, 339, '1', 12.5, C.ink, 'middle');
      if (tx) s += k.call(468, 428, 572, 428, { label: 'UPDATE' }) + k.mono(667, 339, 'Ana Paz', 12.5, C.green, 'middle', 'font-weight="700"');
      else s += k.mono(667, 339, 'Ana', 12.5, C.ink, 'middle') + k.cross(520, 426, 8);
    }
    k.toggle('tx', '@Transactional in rename', '@Transactional en rename', [['with', 'with it', 'con ella'], ['without', 'without it', 'sin ella']], tx ? 'with' : 'without');
    return s;
  },

  experiment: B('In the third scene, take `@Transactional` away from `rename`. Which name does the object have at the end, and which one does the row have?', 'En la tercera escena, sacale `@Transactional` a `rename`. ¿Qué dice al final el objeto, y qué dice la fila?'),

  lab: [
    {
      title: B('Who declared each piece', 'Quién declaró cada pieza'),
      text: B('In `pom.xml` there are two dependencies: the starter of JPA and H2. `ClubApplication` declares nothing. The experiment looks for three beans, and asks the container which configuration class declared each one.', 'En `pom.xml` hay dos dependencias: el starter de JPA y H2. `ClubApplication` no declara nada. El experimento busca tres beans, y le pregunta al contenedor qué clase de configuración declaró cada uno.'),
      open: ['pom.xml', 'ClubApplication.java'],
      predict: B('Does the transaction manager come from the same class as the `dataSource`, or from the JPA class?', '¿El transaction manager sale de la misma clase que el `dataSource`, o de la de JPA?'),
      scene: 1,
      run: 'whatBootPutIn',
      see: [T('One class for the connections, and another one for the two pieces of JPA.', 'Una clase para las conexiones, y otra para las dos piezas de JPA.', 'dataSource: DataSourceConfiguration', 'entityManagerFactory: HibernateJpaConfiguration', 'transactionManager: HibernateJpaConfiguration')],
      why: B('The auto-configuration of JPA needs a `DataSource` and is applied over it. It declares its own transaction manager, because the transaction has to know the `EntityManager`.', 'La auto-configuración de JPA necesita un `DataSource` y se aplica sobre él. Declara su propio transaction manager, porque la transacción tiene que conocer al `EntityManager`.'),
      limit: B('It names three beans because it looks for those three: the starter brings more. These lines do not say either whether a member can be saved.', 'Nombra tres beans porque busca esos tres: el starter trae más. Y estas líneas tampoco dicen si se puede guardar un socio.'),
    },
    {
      title: B('Save an object, find a row', 'Guardar un objeto, encontrar una fila'),
      text: B('Open `Member` and look for the five annotations of JPA. Then look at `save` in `MemberRepository`: one line, with `persist`. The experiment saves Ana, and reads the table with `JdbcTemplate`, to see it without JPA.', 'Abrí `Member` y buscá las cinco anotaciones de JPA. Después mirá `save` en `MemberRepository`: una línea, con `persist`. El experimento guarda a Ana, y lee la tabla con `JdbcTemplate`, para verla sin JPA.'),
      open: ['Member.java', 'MemberRepository.java'],
      predict: B('Nobody calls a `setId`: there is none. What number will the object have before and after it is saved?', 'Nadie llama a un `setId`: no hay. ¿Qué número va a tener el objeto antes y después de guardarlo?'),
      scene: 2,
      run: 'saveMember',
      see: [T('First, no number; then, the number that the database gave. And the row, with its column `NAME`.', 'Primero ningún número; después el que puso la base. Y la fila, con su columna `NAME`.', 'Number before: null', 'Number after: 1', 'Row: {ID=1, NAME=Ana}')],
      why: B('With `GenerationType.IDENTITY` the number comes from the database when the row is inserted. Hibernate reads it and writes it in the field marked with `@Id`, without a setter.', 'Con `GenerationType.IDENTITY` el número sale de la base al insertar la fila. Hibernate lo lee y lo escribe en el campo marcado con `@Id`, sin un setter.'),
      limit: B('`persist` needs a transaction: if you take `@Transactional` away from `save`, it throws an exception and saves nothing.', '`persist` necesita una transacción: si a `save` le sacás `@Transactional`, lanza una excepción y no guarda nada.'),
    },
    {
      title: B('The way back', 'El camino de vuelta'),
      text: B('Here `Member` is a class and not a record, because JPA asks for a constructor without arguments: with it, it creates the object that `find` gives. The experiment looks for number 1 and for number 99, which does not exist. In your IDE, put a breakpoint on the first `println` of this method and run it with Debug.', 'Acá `Member` es una clase y no un record, porque JPA pide un constructor sin argumentos: con él crea el objeto que da `find`. El experimento busca el número 1 y el 99, que no existe. En tu IDE, poné un breakpoint en el primer `println` de este método y correlo con Debug.'),
      open: ['Member.java', 'MemberRepository.java', 'JpaTest.java'],
      predict: B('Is the Ana that `find` gives the same object that you saved? And what does it give for number 99, an exception?', '¿La Ana que da `find` es el mismo objeto que guardaste? Y para el 99, ¿qué da, una excepción?'),
      scene: 2,
      run: 'findMember',
      see: [
        T('The same data in another object, and `null` for the member that does not exist.', 'Los mismos datos en otro objeto, y `null` para el que no existe.', 'Member 1: Ana', 'The same object that was saved? false', 'Member 99: null'),
        I('`ana` and `found` have the same `id` and the same `fullName`, and your debugger shows a different identity number in each one.', '`ana` y `found` tienen el mismo `id` y el mismo `fullName`, y tu debugger muestra un número de identidad distinto en cada uno.'),
      ],
      why: B('The transaction of `save` had already ended, so the `EntityManager` was no longer managing `ana`. `find` read the row and created an object with its data.', 'La transacción de `save` ya había terminado, así que el `EntityManager` ya no administraba a `ana`. `find` leyó la fila y creó un objeto con sus datos.'),
      limit: B('`find` looks by key. To look by name, JPA has a query language, JPQL. It is written like SQL, but it names the classes and their fields, not the tables and their columns.', '`find` busca por la clave. Para buscar por el nombre, JPA tiene un lenguaje de consultas, JPQL. Se escribe parecido a SQL, pero nombra las clases y sus campos, no las tablas y sus columnas.'),
    },
    {
      title: B('The SQL that you did not write', 'El SQL que no escribiste'),
      text: B('The properties that start with `spring.jpa` configure JPA. The experiment starts the application with one of them, `spring.jpa.show-sql=true`, saves Ana and finds her. Hibernate prints everything that you will see.', 'Las propiedades que empiezan con `spring.jpa` configuran JPA. El experimento arranca la aplicación con una de ellas, `spring.jpa.show-sql=true`, guarda a Ana y la busca. Todo lo que vas a ver lo imprimió Hibernate.'),
      open: ['JpaTest.java', 'application.properties', 'Member.java'],
      predict: B('There is no script with a `create table` in this lab. Will there be one in the output?', 'En este laboratorio no hay ningún script con un `create table`. ¿Va a haber uno en la salida?'),
      scene: 0,
      run: 'seeTheSql',
      see: [T('The table is created at startup, used, and dropped at the end. Each `?` stands for a value that is sent separately.', 'La tabla se crea al arrancar, se usa, y se borra al final. Cada `?` es un valor que viaja aparte.', 'Hibernate: drop table if exists member CASCADE', 'Hibernate: create table member (id bigint generated by default as identity, name varchar(255) not null, primary key (id))', 'Hibernate: insert into member (id, name) values (null, ?)', 'Hibernate: select member0_.id as id1_0_0_, member0_.name as name2_0_0_ from member member0_ where member0_.id=?', 'Hibernate: drop table if exists member CASCADE')],
      why: B('With an embedded database and no migration tool such as Flyway, Boot sets `spring.jpa.hibernate.ddl-auto` to `create-drop`: create the tables at startup and drop them at the end. The names are in lower case because Boot configures Hibernate that way.', 'Con una base embebida y sin una herramienta de migraciones como Flyway, Boot pone `spring.jpa.hibernate.ddl-auto` en `create-drop`: crear las tablas al arrancar y borrarlas al final. Los nombres salen en minúscula porque Boot lo configura así.'),
      limit: B('With a database that is not embedded, the value is `none`: Hibernate creates nothing, and the tables have to be there.', 'Con una base que no es embebida, el valor es `none`: Hibernate no crea nada, y las tablas tienen que estar.'),
      change: {
        text: B('In `application.properties`, add the line `spring.jpa.hibernate.ddl-auto=none` and run it again.', 'En `application.properties`, agregá la línea `spring.jpa.hibernate.ddl-auto=none` y volvé a correr.'),
        result: B('It prints only the `insert`, and it ends with `FAILED`: the application started, but there is no table to save in. Take the line out before you go on.', 'Sale solo el `insert`, y termina con `FAILED`: la aplicación arrancó, pero no hay tabla donde guardar. Sacá la línea antes de seguir.'),
        covered: 'withoutTable',
      },
    },
    {
      title: B('Change without saving', 'Cambiar sin guardar'),
      text: B('Look at `rename`: it finds the member, changes its name, and ends. There is no `persist`. The experiment calls it, and then reads the row with JDBC.', 'Mirá `rename`: busca al socio, le cambia el nombre, y termina. No hay ningún `persist`. El experimento lo llama, y después lee la fila con JDBC.'),
      open: ['MemberRepository.java', 'JpaTest.java'],
      predict: B('What name will the row have?', '¿Qué nombre va a tener la fila?'),
      scene: 2,
      run: 'renameMember',
      see: [T('The new one.', 'El nuevo.', 'Row: {ID=1, NAME=Ana Paz}')],
      why: B('An object that `find` brings inside a transaction is managed. Before the commit, the `EntityManager` writes in the database what changed in the objects that it manages.', 'Lo que `find` trae adentro de una transacción queda administrado. Antes del commit, el `EntityManager` escribe en la base lo que cambió en los objetos que administra.'),
      limit: B('This has another side: a change that you made by mistake is saved too, and nothing in the code says so.', 'Vale para los dos lados: un cambio que hiciste sin querer también se guarda, y nada en el código lo dice.'),
      change: {
        text: B('In `MemberRepository`, delete the `@Transactional` of `rename` and run it again.', 'En `MemberRepository`, borrá el `@Transactional` de `rename` y volvé a correr.'),
        result: B('It prints `Row: {ID=1, NAME=Ana}`, and ends with `FAILED`. No exception warned you: the object changed, and nobody was managing it any more. Put the line back before you go on.', 'Imprime `Row: {ID=1, NAME=Ana}`, y termina con `FAILED`. No te avisó ninguna excepción: el objeto cambió, y ya no lo administraba nadie. Volvé a poner la línea antes de seguir.'),
        covered: 'renameOutside',
      },
    },
    {
      title: B('Which transaction manager there is', 'Qué transaction manager hay'),
      text: B('With JDBC, `@Transactional` worked with a `DataSourceTransactionManager`. The experiment asks this context how many transaction managers it has, and of which class.', 'Con JDBC, `@Transactional` trabajaba con un `DataSourceTransactionManager`. El experimento le pregunta a este contexto cuántos transaction managers tiene, y de qué clase.'),
      open: ['JpaTest.java', 'MemberRepository.java'],
      predict: B('There is a `DataSource` and there is JPA. One transaction manager, or two?', 'Hay un `DataSource` y hay JPA. ¿Un transaction manager, o dos?'),
      scene: 1,
      run: 'whichManager',
      see: [T('Only one, the JPA one.', 'Uno solo, el de JPA.', 'Transaction managers: 1', 'Its class: JpaTransactionManager')],
      why: B('When it opens a transaction, `JpaTransactionManager` leaves an `EntityManager` ready for it. Your repository uses that one during the whole method.', 'Cuando abre una transacción, `JpaTransactionManager` deja listo un `EntityManager` para ella. Ese es el que usa tu repositorio durante todo el método.'),
      limit: B('It serves one `EntityManagerFactory`, and also the JDBC code that uses the same `DataSource`. With two databases, you would have to declare the managers yourself.', 'Atiende a un `EntityManagerFactory`, y también al código JDBC que usa su mismo `DataSource`. Con dos bases de datos, los managers los tendrías que declarar vos.'),
    },
  ],

  takeaway: B(
    'An entity is a class whose objects are rows of a table. The `EntityManager` saves them, finds them, and writes the changes at the commit. With `spring-boot-starter-data-jpa` and a `DataSource`, Boot declares the `entityManagerFactory` and a `JpaTransactionManager`: you write the entity and the transactions.',
    'Una entidad es una clase cuyos objetos son filas de una tabla. El `EntityManager` los guarda, los busca, y escribe los cambios en el commit. Con `spring-boot-starter-data-jpa` y un `DataSource`, Boot declara el `entityManagerFactory` y un `JpaTransactionManager`: vos escribís la entidad y las transacciones.',
  ),

  source: ['Spring Boot 2.5 · JPA and Spring Data JPA', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.sql.jpa-and-spring-data'],

  changed: {
    since: '3.0',
    text: B('Since Spring Boot 3.0, the annotations and the `EntityManager` of JPA are in the package `jakarta.persistence`. In this kit they are in `javax.persistence`, so the imports change.', 'Desde Spring Boot 3.0, las anotaciones y el `EntityManager` de JPA están en el paquete `jakarta.persistence`. En este kit están en `javax.persistence`, así que cambian los imports.'),
    source: ['Spring Boot 3.0 Migration Guide · Jakarta EE', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide#jakarta-ee'],
  },

  terms: [
    {
      id: 'jpa',
      short: B('The standard of Java for saving objects in the tables of a database: some annotations and some interfaces.', 'El estándar de Java para guardar objetos en las tablas de una base de datos: unas anotaciones y unas interfaces.'),
      more: B('By itself it does nothing: a library has to implement it. The starter of Boot brings Hibernate.', 'Solo no hace nada: lo tiene que implementar una biblioteca. El starter de Boot trae Hibernate.'),
      match: { en: ['JPA'], es: ['JPA'] },
      see: ['entity', 'hibernate'],
      scene: 0,
    },
    {
      id: 'hibernate',
      term: B('Hibernate', 'Hibernate'),
      short: B('A library that implements JPA: it reads the annotations of your entities and writes the SQL.', 'Una biblioteca que implementa JPA: lee las anotaciones de tus entidades y escribe el SQL.'),
      more: B('It comes with the starter of JPA. Your classes do not need to name it: they use what the standard says.', 'Viene con el starter de JPA. Tus clases no necesitan nombrarla: usan lo que dice el estándar.'),
      match: { en: ['Hibernate'], es: ['Hibernate'] },
      see: ['jpa'],
      scene: 0,
    },
    {
      id: 'jpql',
      term: B('JPQL', 'JPQL'),
      short: B('The query language of JPA. It is written like SQL, but it names the classes and their fields, not the tables and their columns.', 'El lenguaje de consultas de JPA. Se escribe parecido a SQL, pero nombra las clases y sus campos, no las tablas y sus columnas.'),
      more: B('Hibernate translates each query to the SQL of your database.', 'Hibernate traduce cada consulta al SQL de tu base.'),
      match: { en: ['JPQL'], es: ['JPQL'] },
      see: ['jpa', 'entity'],
      figure: fig((t) => svg(360, 96,
        box(4, 32, 126, 32, [['m.fullName', 'gl-s gl-m']], 'gl-hot') + arrow(130, 48, 144, 48) + box(146, 32, 84, 32, [['Hibernate', 'gl-b']]) + arrow(230, 48, 244, 48, 'gl-ok') + box(246, 32, 110, 32, [['NAME', 'gl-s gl-m']]) +
        label(67, 18, t('JPQL: the field', 'JPQL: el campo'), 'gl-s', 'middle') + label(301, 18, t('SQL: the column', 'SQL: la columna'), 'gl-s', 'middle'),
      ), B('You name the field of the class, and Hibernate writes the column.', 'Vos nombrás el campo de la clase, y Hibernate escribe la columna.')),
    },
    {
      id: 'entity',
      short: B('A class marked with `@Entity`: each one of its objects can be saved as a row of a table.', 'Una clase marcada con `@Entity`: cada uno de sus objetos se puede guardar como una fila de una tabla.'),
      more: B('It has a key, marked with `@Id`, and a constructor without arguments. It is not a bean: your code or JPA creates its objects, not the container.', 'Tiene una clave, marcada con `@Id`, y un constructor sin argumentos. No es un bean: a sus objetos los crea tu código o JPA, no el contenedor.'),
      match: { en: ['entity', 'entities'], es: ['entidad', 'entidades'] },
      see: ['jpa', 'entity-manager'],
      scene: 0,
    },
    {
      id: 'entity-manager',
      short: B('The interface of JPA that saves, finds and deletes entities. Inside a transaction it manages them: it writes their changes before the commit.', 'La interfaz de JPA que guarda, busca y borra entidades. Adentro de una transacción las administra: escribe sus cambios antes del commit.'),
      more: B('You ask for it with `@PersistenceContext`. What you receive can be shared by all the calls: in each transaction it uses the `EntityManager` of that transaction.', 'Lo pedís con `@PersistenceContext`. Lo que recibís lo pueden compartir todas las llamadas: en cada transacción usa el `EntityManager` de esa transacción.'),
      match: { en: ['EntityManager'], es: ['EntityManager'] },
      see: ['entity', 'transaction'],
      figure: fig((t) => svg(360, 96,
        box(4, 32, 90, 32, [t('object', 'objeto')], 'gl-hot') + arrow(94, 42, 124, 42) + arrow(126, 56, 96, 56, 'gl-ok') + box(126, 32, 112, 32, [['EntityManager', 'gl-b']]) + arrow(238, 42, 268, 42) + arrow(270, 56, 240, 56, 'gl-ok') + box(270, 32, 84, 32, [t('row', 'fila')]) +
        label(180, 18, t('persist: from the object to the row', 'persist: del objeto a la fila'), 'gl-s', 'middle') + label(180, 86, t('find: from the row to the object', 'find: de la fila al objeto'), 'gl-s', 'middle'),
      ), B('It is in the middle, and it takes the data in both directions.', 'Está en el medio, y lleva los datos para los dos lados.')),
    },
  ],

  quiz: [
    Q(
      B('`Member` has `@Entity`. Your code runs `new Member("Ana")` and nothing more. What happens in the database?', '`Member` tiene `@Entity`. Tu código corre `new Member("Ana")` y nada más. ¿Qué pasa en la base de datos?'),
      [
        B('Hibernate inserts the row at once, because the class is an entity', 'Hibernate inserta la fila enseguida, porque la clase es una entidad'),
        B('Nothing: nobody gave that object to the `EntityManager`', 'Nada: nadie le dio ese objeto al `EntityManager`'),
        B('The container inserts it with the next commit, because it is a bean', 'El contenedor la inserta con el próximo commit, porque es un bean'),
      ],
      1,
      B('The annotation says how the object would be saved. The `EntityManager` saves it, and only if you pass the object to it, for example with `persist`.', 'La anotación dice cómo se guardaría el objeto. Quien lo guarda es el `EntityManager`, y solo lo que le pasás, por ejemplo con `persist`.'),
      [
        B('An annotation does not run anything when you say `new`. In `saveMember` the object was already created, and still had no number.', 'Una anotación no corre nada cuando decís `new`. En `saveMember` el objeto ya estaba creado, y todavía no tenía número.'),
        null,
        B('You created it with `new`, so the container does not know it. An entity is not a bean, and a commit does not look for loose objects.', 'Lo creaste con `new`, así que el contenedor no lo conoce. Una entidad no es un bean, y un commit no busca objetos sueltos.'),
      ],
      tip(
        2,
        at('At home, you fill in the form to join the club: name, address, phone. Not one box is missing.', 'En tu casa, llenás el formulario para asociarte al club: nombre, dirección, teléfono. No falta ni un casillero.', { home: P.L(30, 50, 180, 100), hname: P.X(120, 40, ['your home', 'tu casa'], 'dim'), form: P.B(55, 75, 130, 50, ['form', 'formulario'], 'gold', ['complete', 'completo']) }),
        at('In the club there is a book with the members, and one person at the desk who writes in it.', 'En el club hay un libro con los socios, y una persona en el mostrador que escribe en él.', { club: P.L(280, 50, 330, 100), cname: P.X(445, 40, ['the club', 'el club'], 'dim'), desk: P.B(300, 75, 130, 50, ['desk', 'mostrador'], 'hot'), book: P.B(465, 75, 125, 50, ['the book', 'el libro']), ...P.Q(['Are you in the book?', '¿Estás en el libro?'], 'hot', 200) }),
        at('Not until you hand in the form. The form is your object, the desk is the EntityManager, and the book is the table.', 'No, hasta que entregues el formulario. El formulario es tu objeto, el mostrador es el EntityManager, y el libro es la tabla.', { hand: P.A(190, 100, 294, 100, 'ok'), write: P.A(434, 100, 460, 100, 'ok'), desk: P.B(300, 75, 130, 50, 'EntityManager', 'ok'), ...P.Q(['first somebody has to receive it', 'primero alguien lo tiene que recibir'], 'ok', 200) }),
      ),
    ),
    Q(
      B('A `@Transactional` method finds member 1 with `find`, calls `setFullName` and ends. There is no other call. Which name does the row have afterwards?', 'Un método con `@Transactional` busca al socio 1 con `find`, llama a `setFullName` y termina. No hay otra llamada. ¿Qué dice después su fila?'),
      [
        B('The old name, because after a change you have to call `persist`', 'El nombre viejo, porque después de un cambio hay que llamar a `persist`'),
        B('The old name, because `find` gives a read-only copy', 'El nombre viejo, porque `find` da una copia solo para leer'),
        B('The new name, because the object was being managed', 'El nombre nuevo, porque el objeto estaba administrado'),
      ],
      2,
      B('An object that `find` brings inside a transaction is managed: before the commit, the `EntityManager` sees what changed and writes it. That is what `renameMember` showed.', 'Lo que `find` trae adentro de una transacción queda administrado: antes del commit, el `EntityManager` ve qué cambió y lo escribe. Es lo que mostró `renameMember`.'),
      [
        B('`persist` is for an object that is not in the database yet. `rename` does not call it, and in the lab the row changed.', '`persist` es para un objeto que todavía no está en la base. `rename` no lo llama, y en el laboratorio la fila cambió.'),
        B('It is a common object, and it can be changed. What matters is who is watching it when you change it.', 'Es un objeto común, y se puede cambiar. Lo que importa es quién lo está mirando cuando lo cambiás.'),
        null,
      ],
      tip(
        2,
        at('In the club you ask for the sheet of the team. The person in charge gives it to you, and keeps a photo of how it was.', 'En el club pedís la planilla del equipo. La persona encargada te la da, y se queda con una foto de cómo estaba.', { club: P.L(40, 45, 560, 115), sheet: P.B(70, 78, 160, 50, ['sheet', 'planilla'], 'gold', ['goalkeeper: Leo', 'arquero: Leo']), photo: P.B(410, 78, 160, 50, ['photo', 'foto'], 'dim', ['goalkeeper: Leo', 'arquero: Leo']) }),
        at('At the desk you cross out Leo and write Mia. You say nothing. Before closing, the person in charge takes every sheet and its photo.', 'En el mostrador tachás a Leo y ponés a Mia. No decís nada. Antes de cerrar, la persona encargada toma cada planilla y su foto.', { sheet: P.B(70, 78, 160, 50, ['sheet', 'planilla'], 'hot', ['goalkeeper: Mia', 'arquero: Mia']), cmp: P.A(238, 103, 402, 103), ...P.Q(['What do they see?', '¿Qué ve?'], 'hot', 200) }),
        at('That they are different, so the change goes to the archive. Closing is the commit, and the person in charge is the EntityManager. If you had taken the sheet home, nobody would have compared it.', 'Que son distintas, y pasa el cambio al archivo. Cerrar es el commit, y la persona encargada es el EntityManager. Si te hubieras llevado la planilla a tu casa, no la habría comparado nadie.', { photo: P.B(410, 78, 160, 50, ['archive', 'archivo'], 'ok', ['goalkeeper: Mia', 'arquero: Mia']), cmp: P.A(238, 103, 402, 103, 'ok'), ...P.Q(['compared before the commit', 'se compara antes del commit'], 'ok', 200) }),
      ),
    ),
    Q(
      B('The application works with H2. You change only the connection, to a PostgreSQL that is empty and not embedded, and it starts. What happens with the first `save`?', 'La aplicación anda con H2. Cambiás solo la conexión, a un PostgreSQL vacío que no es embebido, y arranca. ¿Qué pasa con el primer `save`?'),
      [
        B('It works: Hibernate created the table at startup, as with H2', 'Funciona: Hibernate creó la tabla al arrancar, igual que con H2'),
        B('It works: Hibernate creates the table when it sees that it is missing', 'Funciona: Hibernate crea la tabla cuando ve que falta'),
        B('It fails: nobody created the table `MEMBER` in that database', 'Falla: nadie creó la tabla `MEMBER` en esa base'),
      ],
      2,
      B('`spring.jpa.hibernate.ddl-auto` is `create-drop` only with an embedded database. With any other database Boot sets it to `none`, and you have to create the tables.', '`spring.jpa.hibernate.ddl-auto` vale `create-drop` solo con una base embebida. Con cualquier otra, Boot la deja en `none`, y las tablas las tenés que crear vos.'),
      [
        B('That is what Boot decides for an embedded database, which starts empty each time. It decides something else for a database that others use.', 'Eso lo decide Boot para una base embebida, que arranca vacía cada vez. Para una que usan otros no decide lo mismo.'),
        B('In `withoutTable` it was missing, and Hibernate sent the `insert` anyway. It does not look at the tables on each call.', 'En `withoutTable` faltaba, y Hibernate mandó igual el `insert`. No mira las tablas en cada llamada.'),
        null,
      ],
      tip(
        2,
        at('For practice, the club has a field of its own. Each morning somebody paints the lines, and at night they wash them off.', 'Para practicar, el club tiene una cancha propia. Cada mañana alguien pinta las líneas, y a la noche las lava.', { own: P.B(50, 60, 230, 85, ['our field', 'nuestra cancha'], 'ok', ['the lines are painted', 'se pintan las líneas']) }),
        at('The final is in a borrowed stadium, brand new. The same person goes along, with an order: in a field that is not ours, touch nothing.', 'La final es en un estadio prestado, a estrenar. Va la misma persona, con una orden: en una cancha que no es nuestra, no tocar nada.', { other: P.B(360, 60, 230, 85, ['the stadium', 'el estadio'], 'hot', ['touch nothing', 'no tocar nada']), ...P.Q(['And the lines?', '¿Y las líneas?'], 'hot', 200) }),
        at('There are none, and it shows in the first play. Our field is the embedded database, and the order is ddl-auto=none.', 'No hay, y se nota en la primera jugada. Nuestra cancha es la base embebida, y la orden es ddl-auto=none.', { own: P.B(50, 60, 230, 85, 'H2', 'ok', 'create-drop'), other: P.B(360, 60, 230, 85, 'PostgreSQL', 'bad', 'none'), ...P.Q(['somebody has to bring the lines', 'alguien tiene que llevar las líneas'], 'ok', 200) }),
      ),
    ),
  ],
}));

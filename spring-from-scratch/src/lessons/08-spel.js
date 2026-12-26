/* 08 SpEL: ${...} brings the text of a property, and #{...} evaluates an expression, which can read
   other beans and the properties of the system. Together, ${...} goes first and leaves its text inside
   the expression. */
SPRING_LESSON('spel', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('One sign brings a text. The other one works out a result.', 'Un signo trae un texto. El otro calcula un resultado.'),

  scenes: [
    F(
      B('Look up or evaluate', 'Buscar o evaluar'),
      [
        M('Two fields ask for their value with `@Value`. One uses `$` and the other one `#`. It looks like a detail, and it changes who answers.', 'Dos campos piden su valor con `@Value`. Uno usa `$` y el otro `#`. Parece un detalle, y cambia quién contesta.', { mark: ['fee:1', 'fee:4'], at: 'fee' }),
        M('`${...}` looks up a property. It finds the key in the file and brings its text as it is: `20 * 12`. Nobody does the calculation.', '`${...}` busca una propiedad. Encuentra la clave en el archivo y trae su texto tal cual: `20 * 12`. Nadie hace la cuenta.', { go: ['20 * 12', 'props:1', 'slot-found', 'orange'], add: [['card', 410, 226, 140, 60, '20 * 12', 'found', 'orange']], mark: ['fee:1', 'props:1'], at: 'slot-found' }),
        M('`#{...}` holds an expression: something that has to be evaluated. Spring gives it to SpEL, its expression language.', '`#{...}` tiene adentro una expresión: algo que hay que evaluar. Spring se la da a SpEL, su lenguaje de expresiones.', { go: ['20 * 12', 'fee:4', 'spel', 'blue'], mark: ['fee:4', 'spel'], at: 'spel' }),
        M('SpEL does the calculation, and what reaches the field is the result: `240`.', 'SpEL hace la cuenta, y al campo le llega el resultado: `240`.', { go: ['240', 'spel', 'slot-evaluated', 'blue'], add: [['card', 560, 226, 140, 60, '240', 'evaluated', 'blue']], at: 'slot-evaluated' }),
      ],
      B('`${...}` brings a text and works out nothing. `#{...}` works out what it has inside, and here it did not even look at the file.', '`${...}` trae un texto y no calcula nada. `#{...}` calcula lo que tiene adentro, y acá ni miró el archivo.'),
    ),
    F(
      B('An expression, part by part', 'Una expresión, parte por parte'),
      [
        M('An expression can do more than calculate with numbers. This one has three parts, and SpEL solves them one at a time.', 'Una expresión puede hacer más que cuentas con números. Esta tiene tres partes, y SpEL las resuelve de a una.', { mark: ['notice:1', 'part1', 'part2', 'part3'], at: 'notice' }),
        M('`feeTable` is the name of a bean. SpEL asks the container for it.', '`feeTable` es el nombre de un bean. SpEL se lo pide al contenedor.', { go: ['feeTable', 'part1', 'table', 'blue'], add: [['card', 47, 288, 96, 50, B('the bean', 'el bean'), '', 'green']], mark: ['part1', 'table'], at: 'table' }),
        M('`.monthly` reads something from that bean: SpEL calls its method `getMonthly()`, which answers `20`.', '`.monthly` lee algo de ese bean: SpEL llama a su método `getMonthly()`, que contesta `20`.', { go: ['20', 'table', 'part2', 'green'], add: [['card', 152, 288, 96, 50, '20', '', 'green']], mark: ['part2', 'table'], at: 'part2' }),
        M('Only the `* 12` is left. The result, `240`, goes into the field of the bean that asked for it.', 'Queda el `* 12`. El resultado, `240`, va al campo del bean que lo pidió.', { go: ['240', 'part3', 'slot-notice', 'blue'], add: [['card', 257, 288, 96, 50, '240', '', 'blue'], ['bean', 'noticeBean', 450, 292, 225, 'feeNotice', 'yearly = 240']], mark: ['part3'], at: 'noticeBean' }),
      ],
      B('The expression finds the bean by its name, not by its class. If no bean has that name, the container does not start.', 'La expresión encuentra el bean por su nombre, no por su clase. Si ningún bean se llama así, el contenedor no arranca.'),
    ),
    F(
      B('A property inside an expression', 'Una propiedad adentro de una expresión'),
      [
        M('The club has 3 courts and is building another one. The number is in the file, and the sum needs SpEL: the two signs go together.', 'El club tiene 3 canchas y está haciendo otra. El número está en el archivo, y la cuenta necesita a SpEL: van los dos signos juntos.', { mark: ['courts:1', 'props:1'], at: 'courts' }),
        M('`${...}` goes first. It brings the `3` from the file and writes it in its place, so the expression becomes `#{3 + 1}`.', 'Primero va `${...}`. Trae el `3` del archivo y lo escribe en su lugar, así que la expresión queda `#{3 + 1}`.', { go: ['3', 'props:1', 'first', 'orange'], add: [['card', 35, 326, 155, 48, '#{3 + 1}', '', 'orange']], mark: ['first', 'props:1'], at: 'first' }),
        M('Then it is the turn of `#{...}`. SpEL receives the expression already written, with a number inside, and adds.', 'Después le toca a `#{...}`. SpEL recibe la expresión ya escrita, con un número adentro, y suma.', { go: ['#{3 + 1}', 'first', 'second', 'blue'], add: [['card', 210, 326, 155, 48, '4', '', 'blue']], mark: ['second'], at: 'second' }),
        M('The field receives `4`. SpEL never knew that the 3 came from a file.', 'El campo recibe `4`. SpEL nunca supo que el 3 venía de un archivo.', { go: ['4', 'second', 'slot-courts', 'blue'], add: [['bean', 'courtsBean', 450, 170, 225, 'courts', 'withNumber = 4']], at: 'courtsBean' }),
      ],
      B('What `${...}` writes becomes part of the expression. A `3` is a number there, but a word is a name to look for. For a text, put quotes around it: `\'${club.name}\'`.', 'Lo que escribe `${...}` pasa a ser parte de la expresión. Ahí un `3` es un número, pero una palabra es un nombre a buscar. Para un texto, ponele comillas: `\'${club.name}\'`.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('SPEL', 'SPEL');

    if (step === 0) {
      const file = k.value('file', 'sum'), touched = k.state.file !== undefined;
      const text = file === 'sum' ? '20 * 12' : '250';
      let s = k.heading(title, t('$ brings a text; # works out a result.', '$ trae un texto; # calcula un resultado.')) + k.moment('start');
      s += k.container('container', 385, 108, 340, 194);
      s += k.code('fee', 35, 96, 300, 'YearlyFee.java', ['@Value("${club.fee.yearly}")', 'String found;', '', '@Value("#{20 * 12}")', 'String evaluated;'], {
        info: t('Two fields of a bean, each one with its @Value.', 'Dos campos de un bean, cada uno con su @Value.'),
        lines: {
          1: t('$ and a key: look up that property.', '$ y una clave: buscar esa propiedad.'),
          4: t('# and an expression: evaluate it.', '# y una expresión: evaluarla.'),
        },
      });
      s += k.sources(35, 236, 300, [{ id: 'props', name: 'club.properties', rows: [['club.fee.yearly', text]], info: t('The file. For it, everything after the = is a text.', 'El archivo. Para él, todo lo que sigue al = es un texto.') }]);
      s += k.box(35, 306, 300, 56, 'SpEL', t('evaluates expressions', 'evalúa expresiones'), C.blue, 'spel', t('The expression language of Spring: it receives what is inside #{ } and returns a result.', 'El lenguaje de expresiones de Spring: recibe lo que hay adentro de #{ } y devuelve un resultado.'));
      s += k.bean('bean', 440, 138, 230, 'yearlyFee', 'YearlyFee', { info: t('The bean that asks for the two values.', 'El bean que pide los dos valores.') });
      if (touched) {
        s += k.box(410, 226, 140, 60, text, 'found', C.orange, 'slot-found', t('The text of the property, as it is in the file.', 'El texto de la propiedad, como está en el archivo.'));
        s += k.box(560, 226, 140, 60, '240', 'evaluated', C.blue, 'slot-evaluated', t('The result of the expression. The file does not change it.', 'El resultado de la expresión. El archivo no lo cambia.'));
      } else {
        s += k.bean('slot-found', 410, 226, 140, 'found', '', { state: 'ghost', h: 60, info: t('The first field, still without its value.', 'El primer campo, todavía sin su valor.') });
        s += k.bean('slot-evaluated', 560, 226, 140, 'evaluated', '', { state: 'ghost', h: 60, info: t('The second field, still without its value.', 'El segundo campo, todavía sin su valor.') });
      }
      k.toggle('file', 'The file says', 'El archivo dice', [['sum', '20 * 12', '20 * 12'], ['number', '250', '250']], file);
      return s;
    }

    if (step === 1) {
      const which = k.value('expr', 'table'), touched = k.state.expr !== undefined, wrong = which === 'wrong', ready = which === 'ready';
      const claim = wrong ? t('No bean has that name: nothing starts.', 'Ningún bean se llama así: nada arranca.') : ready ? t('Spring brings some names ready.', 'Spring trae algunos nombres listos.') : t('Each part gives something to the next one.', 'Cada parte le da algo a la siguiente.');
      let s = k.heading(title, claim) + k.moment('start');
      s += k.container('container', 400, 108, 325, 264, 'ApplicationContext', wrong ? { state: 'off', info: t('The container did not start.', 'El contenedor no arrancó.') } : {});
      s += k.code('notice', 35, 96, 330, ready ? 'Season.java' : 'FeeNotice.java', ready ? ['@Value("#{systemProperties[\'club.season\']}")', 'String season;'] : [wrong ? '@Value("#{fees.monthly * 12}")' : '@Value("#{feeTable.monthly * 12}")', 'int yearly;'], {
        size: 11.5,
        info: t('The field that asks for the result of an expression.', 'El campo que pide el resultado de una expresión.'),
      });
      s += k.zone(35, 188, 330, 160, 'SpEL', C.blue);
      if (ready) {
        s += k.box(47, 220, 148, 50, 'systemProperties', '', C.blue, 'part1', t('A name that Spring brings ready: the system properties of Java.', 'Un nombre que Spring trae listo: las propiedades del sistema de Java.'));
        s += k.box(205, 220, 148, 50, "['club.season']", '', C.blue, 'part2', t('The key goes in brackets and with quotes, because it has a dot.', 'La clave va entre corchetes y con comillas, porque tiene un punto.'));
        s += k.box(47, 288, 148, 50, t('a map', 'un mapa'), '', C.green) + k.box(205, 288, 148, 50, 'winter', '', C.green);
        s += k.bean('table', 450, 146, 225, 'systemProperties', 'Map<String, Object>', { info: t('The map of the system properties, with its name.', 'El mapa de las propiedades del sistema, con su nombre.') });
        s += k.bean('slot-notice', 450, 292, 225, 'season', 'season = winter', { info: t('The bean that asked for the value.', 'El bean que pidió el valor.') });
      } else {
        const part = (id, x, label, color, info) => k.box(x, 220, 96, 50, label, '', color, id, info);
        s += part('part1', 47, wrong ? 'fees' : 'feeTable', wrong ? C.red : C.blue, wrong ? t('A name that no bean has.', 'Un nombre que no tiene ningún bean.') : t('The name of a bean.', 'El nombre de un bean.'));
        s += part('part2', 152, '.monthly', C.blue, t('What is read from the bean: getMonthly().', 'Lo que se lee del bean: getMonthly().'));
        s += part('part3', 257, '* 12', C.blue, t('The calculation with what was read.', 'La cuenta con lo que se leyó.'));
        s += k.bean('table', 450, 146, 225, 'feeTable', 'FeeTable', { info: t('The bean of the fees. Its method getMonthly() returns 20.', 'El bean de las cuotas. Su método getMonthly() devuelve 20.') });
        if (wrong) {
          s += k.cross(95, 312, 12);
          s += k.bean('slot-notice', 450, 292, 225, 'feeNotice', '', { state: 'ghost', info: t('This bean could not be created.', 'Este bean no se pudo crear.') });
          s += k.output('out', 35, 382, 420, 'TERMINAL', ["Property or field 'fees' cannot be found"], { info: t('Part of the message of the failure.', 'Parte del mensaje de la falla.') });
        } else if (touched) {
          s += k.box(47, 288, 96, 50, t('the bean', 'el bean'), '', C.green) + k.box(152, 288, 96, 50, '20', '', C.green) + k.box(257, 288, 96, 50, '240', '', C.blue);
          s += k.bean('slot-notice', 450, 292, 225, 'feeNotice', 'yearly = 240', { info: t('The bean that asked for the value.', 'El bean que pidió el valor.') });
        } else {
          s += k.bean('slot-notice', 450, 292, 225, 'feeNotice', 'yearly = ?', { state: 'ghost', info: t('The bean that is waiting for its value.', 'El bean que está esperando su valor.') });
        }
      }
      k.toggle('expr', 'Expression', 'Expresión', [['table', 'feeTable...', 'feeTable...'], ['ready', 'systemProperties[...]', 'systemProperties[...]'], ['wrong', 'fees...', 'fees...']], which);
      return s;
    }

    const how = k.value('how', 'dollar'), touched = k.state.how !== undefined, env = how === 'env';
    let s = k.heading(title, env ? t('Here SpEL receives a text, and joins.', 'Acá SpEL recibe un texto, y pega.') : t('First ${ }, then #{ }.', 'Primero ${ }, después #{ }.')) + k.moment('start');
    s += k.container('container', 400, 108, 325, 160);
    s += k.code('courts', 35, 96, 330, 'Courts.java', [env ? '@Value("#{environment[\'club.courts\'] + 1}")' : '@Value("#{${club.courts} + 1}")', env ? 'String withText;' : 'String withNumber;'], {
      size: 11.5,
      info: t('A property and a sum in the same @Value.', 'Una propiedad y una cuenta en el mismo @Value.'),
    });
    s += k.sources(35, 182, 330, [{ id: 'props', name: 'club.properties', rows: [['club.courts', '3']], info: t('The file with the number of courts.', 'El archivo con la cantidad de canchas.') }]);
    s += k.box(35, 252, 155, 60, '1. ${ }', env ? t('there is none', 'no hay ninguno') : t('writes the text', 'escribe el texto'), env ? C.muted : C.orange, 'first', t('The first turn: each ${ } is replaced by the text of its property.', 'El primer turno: cada ${ } se reemplaza por el texto de su propiedad.'));
    s += k.box(210, 252, 155, 60, '2. #{ }', t('SpEL evaluates', 'SpEL evalúa'), C.blue, 'second', t('The second turn: SpEL evaluates what was left.', 'El segundo turno: SpEL evalúa lo que quedó.'));
    s += k.line(191, 282, 207, 282, C.muted);
    if (touched) {
      s += k.box(35, 326, 155, 48, env ? t('the same', 'queda igual') : '#{3 + 1}', '', env ? C.muted : C.orange) + k.box(210, 326, 155, 48, env ? "'3' + 1 = '31'" : '4', '', C.blue);
      s += k.bean('slot-courts', 450, 170, 225, 'courts', env ? 'withText = 31' : 'withNumber = 4', { info: t('The bean that asked for the value.', 'El bean que pidió el valor.') });
    } else {
      s += k.bean('slot-courts', 450, 170, 225, 'courts', 'withNumber = ?', { state: 'ghost', info: t('The bean that is waiting for its value.', 'El bean que está esperando su valor.') });
    }
    k.toggle('how', 'How the 3 arrives', 'Cómo llega el 3', [['dollar', '${club.courts}', '${club.courts}'], ['env', "environment['club.courts']", "environment['club.courts']"]], how);
    return s;
  },

  experiment: B('In the first scene, change what the file says: which of the two fields notices? In the third one, change how the 3 arrives.', 'En la primera escena, cambiá lo que dice el archivo: ¿cuál de los dos campos se entera? En la tercera, cambiá cómo llega el 3.'),

  lab: [
    {
      title: B('The same characters, two signs', 'Los mismos caracteres, dos signos'),
      text: B('In `club.properties`, the yearly fee is written `20 * 12`. `YearlyFee` asks for that property with `$`, and writes the same calculation inside `#{...}`.', 'En `club.properties`, la cuota anual está escrita `20 * 12`. `YearlyFee` pide esa propiedad con `$`, y escribe la misma cuenta adentro de `#{...}`.'),
      open: ['club.properties', 'YearlyFee.java'],
      predict: B('What will each field have: the calculation as it is written, or its result?', '¿Qué va a tener cada campo: la cuenta como está escrita, o su resultado?'),
      scene: 0,
      run: 'lookUpOrEvaluate',
      see: [T('The first one, the text. The second one, the result.', 'El primero, el texto. El segundo, el resultado.', 'With $: 20 * 12', 'With #: 240')],
      why: B('`${...}` only looks up a key and brings what it finds. `#{...}` gives what it has inside to SpEL, which evaluates it.', '`${...}` solo busca una clave y trae lo que encuentra. `#{...}` le da a SpEL lo que tiene adentro, y SpEL lo evalúa.'),
      limit: B('A calculation with two fixed numbers did not need SpEL: Java does it too. It starts to be useful when the expression reads something from outside.', 'Una cuenta con dos números fijos no necesitaba a SpEL: Java también la hace. Empieza a servir cuando la expresión lee algo de afuera.'),
    },
    {
      title: B('Read another bean', 'Leer otro bean'),
      text: B('`FeeNotice` has three expressions that start with `feeTable`, the name of a bean of `ClubConfig`. In your IDE, put a breakpoint on the first `println` of this method, run it with Debug and open `notice`.', '`FeeNotice` tiene tres expresiones que empiezan con `feeTable`, el nombre de un bean de `ClubConfig`. En tu IDE, poné un breakpoint en el primer `println` de este método, correlo con Debug y abrí `notice`.'),
      open: ['FeeNotice.java', 'FeeTable.java', 'ClubConfig.java'],
      predict: B('`FeeTable` has no field called `monthly`. Where will the first number come from?', '`FeeTable` no tiene ningún campo que se llame `monthly`. ¿De dónde va a salir el primer número?'),
      scene: 1,
      run: 'readAnotherBean',
      see: [
        T('The fee, the fee times 12, and what the method with an argument returns.', 'La cuota, la cuota por 12, y lo que devuelve el método con un argumento.', 'Monthly: 20', 'Yearly: 240', 'With a 10% discount: 18'),
        I('The three fields of `notice` already have their numbers: 20, 240 and 18. No line of `FeeNotice` assigns them.', 'Los tres campos de `notice` ya tienen sus números: 20, 240 y 18. Ninguna línea de `FeeNotice` los asigna.'),
      ],
      why: B('For SpEL, `feeTable.monthly` means the method `getMonthly()` of the bean `feeTable`. A method can also be called with its parentheses, like `withDiscount(10)`.', 'Para SpEL, `feeTable.monthly` quiere decir el método `getMonthly()` del bean `feeTable`. También se puede llamar a un método con sus paréntesis, como `withDiscount(10)`.'),
      limit: B('An expression is a text: the compiler does not check it. If you need the whole bean and not one value, inject the bean.', 'Una expresión es un texto: el compilador no la revisa. Si necesitás el bean entero y no un valor, inyectá el bean.'),
    },
    {
      title: B('A name that nobody has', 'Un nombre que no tiene nadie'),
      text: B('`UnknownNameConfig`, at the end of the test class, has a bean of the class `FeeTable`, and an expression that says `fees.monthly`. The experiment tries to start a container with it.', '`UnknownNameConfig`, al final de la clase de test, tiene un bean de la clase `FeeTable`, y una expresión que dice `fees.monthly`. El experimento intenta arrancar un contenedor con ella.'),
      open: ['SpelTest.java'],
      predict: B('There is only one bean with fees. Will Spring find it all the same?', 'Hay un solo bean con cuotas. ¿Spring lo va a encontrar igual?'),
      scene: 1,
      run: 'unknownName',
      see: [T('No. The message says which name it did not find.', 'No. El mensaje dice qué nombre no encontró.', "EL1008E: Property or field 'fees' cannot be found")],
      why: B('SpEL looks for the name, and does not try with the class. The messages of SpEL carry a code, here `EL1008E`: seeing one tells you that the problem is in an expression.', 'SpEL busca el nombre, y no prueba con la clase. Los mensajes de SpEL llevan un código, acá `EL1008E`: ver uno te dice que el problema está en una expresión.'),
      limit: B('It failed at startup because the bean was created at startup. The experiment prints only the last part of a longer message.', 'Falló al arrancar porque el bean se creó al arrancar. El experimento imprime solo la última parte de un mensaje más largo.'),
      change: {
        text: B('In `UnknownNameConfig`, change the name of the method `feeTable()` to `fees()`, and run it again.', 'En `UnknownNameConfig`, cambiá el nombre del método `feeTable()` por `fees()`, y volvé a correr.'),
        result: B('Now the expression finds its bean and the container starts. It ends with `FAILED` because the experiment expected an error that did not happen.', 'Ahora la expresión encuentra su bean y el contenedor arranca. Termina con `FAILED` porque el experimento esperaba un error que no ocurrió.'),
        covered: 'readAnotherBean',
      },
    },
    {
      title: B('The names that Spring brings', 'Los nombres que trae Spring'),
      text: B('Nobody declares `systemProperties`, `systemEnvironment` or `environment` in `ClubConfig`, and `Season` uses the three. Before starting, the experiment sets the system property `club.season`. In the model, choose `systemProperties[...]`.', 'Nadie declara `systemProperties`, `systemEnvironment` ni `environment` en `ClubConfig`, y `Season` usa los tres. Antes de arrancar, el experimento define la propiedad del sistema `club.season`. En el modelo, elegí `systemProperties[...]`.'),
      open: ['Season.java', 'club.properties'],
      predict: B('The key `club.courts` is in the file. Which of the names will find it?', 'La clave `club.courts` está en el archivo. ¿Cuál de los nombres la va a encontrar?'),
      scene: 1,
      run: 'readyNames',
      see: [T('`environment` finds it. `systemProperties` does not, and gives `null` with no error.', 'La encuentra `environment`. `systemProperties` no, y da `null` sin ningún error.', 'Season, in systemProperties: winter', 'Courts, in systemProperties: null', 'Courts, in environment: 3', 'City, in systemEnvironment: no city')],
      why: B('`systemProperties` has the system properties of Java, and `systemEnvironment` the environment variables. `environment` is the `Environment`, which looks in all its sources, the file included.', '`systemProperties` tiene las propiedades del sistema de Java, y `systemEnvironment` las variables de entorno. `environment` es el `Environment`, que busca en todas sus fuentes, el archivo incluido.'),
      limit: B('The city came out like that because nobody defined `CLUB_CITY`. What goes after `?:` is used when what comes before is `null`; without it, the field would be `null` and nobody would warn you.', 'La ciudad salió así porque nadie definió `CLUB_CITY`. Lo que va después de `?:` se usa cuando lo de antes es `null`; sin eso, el campo quedaría en `null` y nadie te avisaría.'),
    },
    {
      title: B('The two signs together', 'Los dos signos juntos'),
      text: B('Go back to `YearlyFee` and look at the third field: `#{${club.fee.yearly}}`. The key is the one of the first field, and now it is inside an expression.', 'Volvé a `YearlyFee` y mirá el tercer campo: `#{${club.fee.yearly}}`. La clave es la del primer campo, y ahora está adentro de una expresión.'),
      open: ['YearlyFee.java', 'club.properties'],
      predict: B('The property is the text `20 * 12`. Will it arrive as a text, or will somebody do the calculation?', 'La propiedad es el texto `20 * 12`. ¿Va a llegar como texto, o alguien va a hacer la cuenta?'),
      scene: 2,
      run: 'propertyInside',
      see: [T('Alone, it is the text. Inside `#{...}`, it is the result.', 'Sola, es el texto. Adentro de `#{...}`, es el resultado.', 'With $: 20 * 12', 'With $ inside #: 240')],
      why: B('There are two turns. First `${...}` is replaced by the text of the property, and `#{20 * 12}` is left. Then SpEL evaluates that. If the order were the other one, there would be no calculation to do.', 'Hay dos turnos. Primero `${...}` se reemplaza por el texto de la propiedad, y queda `#{20 * 12}`. Después SpEL evalúa eso. Si el orden fuera al revés, no habría ninguna cuenta para hacer.'),
      limit: B('This also means that whoever writes the file writes part of the expression. Put a property there only if you control where it comes from.', 'Esto también quiere decir que quien escribe el archivo escribe parte de la expresión. Poné ahí una propiedad solo si controlás de dónde viene.'),
    },
    {
      title: B('Three courts plus one', 'Tres canchas más una'),
      text: B('`Courts` reads `club.courts`, which is `3`, in two ways, and adds 1 in both.', '`Courts` lee `club.courts`, que vale `3`, de dos maneras, y en las dos le suma 1.'),
      open: ['Courts.java', 'club.properties'],
      predict: B('It is the same property and the same `+ 1`. Will the two results be equal?', 'Es la misma propiedad y el mismo `+ 1`. ¿Los dos resultados van a ser iguales?'),
      scene: 2,
      run: 'textOrNumber',
      see: [T('No: one joined, and the other one added.', 'No: uno pegó, y el otro sumó.', 'With environment: 31', 'With $ inside #: 4')],
      why: B('`environment[...]` gives SpEL a text, `3`, and with a text the `+` joins. `${...}` leaves a 3 written in the expression, `#{3 + 1}`, and there it is a number.', '`environment[...]` le da a SpEL un texto, `3`, y con un texto el `+` pega. `${...}` deja un 3 escrito en la expresión, `#{3 + 1}`, y ahí es un número.'),
      limit: B('No error came out, and `31` looks like a number. The mistake is seen only when somebody counts the courts.', 'No salió ningún error, y `31` parece un número. La equivocación se nota recién cuando alguien cuenta las canchas.'),
    },
    {
      title: B('The quotes', 'Las comillas'),
      text: B('The name of the club, `Sur`, is a text. At the end of the test class, two configurations pass it to capital letters inside an expression: one with single quotes and the other one without them.', 'El nombre del club, `Sur`, es un texto. Al final de la clase de test, dos configuraciones lo pasan a mayúsculas adentro de una expresión: una con comillas simples y la otra sin ellas.'),
      open: ['SpelTest.java', 'club.properties'],
      predict: B('Replace `${club.name}` by its text in both expressions. What is left in each one?', 'Reemplazá `${club.name}` por su texto en las dos expresiones. ¿Qué queda en cada una?'),
      scene: 2,
      run: 'quotes',
      see: [T('With quotes, the sign. Without them, a message that you already know.', 'Con comillas, el cartel. Sin ellas, un mensaje que ya conocés.', 'With quotes: CLUB SUR', "Without quotes: EL1008E: Property or field 'Sur' cannot be found")],
      why: B('Without quotes, `#{Sur.toUpperCase()}` is left, and for SpEL a loose word is a name to look for, like `feeTable`. With quotes, `\'club Sur\'` is a text.', 'Sin comillas queda `#{Sur.toUpperCase()}`, y para SpEL una palabra suelta es un nombre a buscar, como `feeTable`. Con comillas, `\'club Sur\'` es un texto.'),
      limit: B('The quotes are needed inside `#{...}`. In `@Value("${club.name}")`, alone, there is no expression and no quotes.', 'Las comillas hacen falta adentro de `#{...}`. En `@Value("${club.name}")`, solo, no hay expresión ni comillas.'),
    },
  ],

  takeaway: B(
    '`${...}` looks up a property and brings its text. `#{...}` evaluates a SpEL expression, which can calculate, read other beans by their name, and use `systemProperties`, `systemEnvironment` and `environment`. Together, `${...}` goes first, and what it writes becomes part of the expression.',
    '`${...}` busca una propiedad y trae su texto. `#{...}` evalúa una expresión SpEL, que puede hacer cuentas, leer otros beans por su nombre, y usar `systemProperties`, `systemEnvironment` y `environment`. Juntos, primero va `${...}`, y lo que escribe pasa a ser parte de la expresión.',
  ),

  source: ['Spring Framework 5.3 · Expressions in Bean Definitions', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#expressions-beandef'],

  terms: [
    {
      id: 'spel',
      short: B('The expression language of Spring. In `@Value` it goes inside `#{...}`, and Spring injects the result.', 'El lenguaje de expresiones de Spring. En `@Value` va adentro de `#{...}`, y Spring inyecta el resultado.'),
      more: B('SpEL is short for Spring Expression Language. An expression reads any bean by its name, and also `environment`, `systemProperties` and `systemEnvironment`, which nobody has to declare.', 'SpEL es la abreviatura de Spring Expression Language. Una expresión lee cualquier bean por su nombre, y también `environment`, `systemProperties` y `systemEnvironment`, que nadie tiene que declarar.'),
      match: { en: ['SpEL'], es: ['SpEL'] },
      see: ['value', 'property', 'environment'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('Inside `@Value`, what is the difference between `${...}` and `#{...}`?', 'Adentro de `@Value`, ¿cuál es la diferencia entre `${...}` y `#{...}`?'),
      [
        B('`${...}` is for fields with a text, and `#{...}` for fields with a number', '`${...}` es para campos con un texto, y `#{...}` para campos con un número'),
        B('`${...}` looks up a property, and `#{...}` evaluates an expression', '`${...}` busca una propiedad, y `#{...}` evalúa una expresión'),
        B('`${...}` reads your files, and `#{...}` reads the system properties', '`${...}` lee tus archivos, y `#{...}` lee las propiedades del sistema'),
      ],
      1,
      B('With `$` you give a key, and the text that it has arrives. With `#` you give something to work out, and the result arrives.', 'Con `$` das una clave, y llega el texto que tiene. Con `#` das algo para calcular, y llega el resultado.'),
      [
        B('The type of the field does not decide it: in `YearlyFee` the fields are all `String`, and they use both signs.', 'El tipo del campo no lo decide: en `YearlyFee` los campos son todos `String`, y usan los dos signos.'),
        null,
        B('An expression can read them by the name `systemProperties`, but it also did calculations and read a bean.', 'Una expresión puede leerlas con el nombre `systemProperties`, pero también hizo cuentas y leyó un bean.'),
      ],
      tip(
        2,
        at('In the notebook of the bar there is a line: 3 dozen eggs. Ana asks Bruno what it says, and he reads it to her.', 'En el cuaderno de la cantina hay una línea: 3 docenas de huevos. Ana le pregunta a Bruno qué dice, y él se la lee.', { book: P.B(30, 70, 190, 60, ['3 dozen', '3 docenas'], 'hot', ['the notebook', 'el cuaderno']), a1: P.A(226, 90, 334, 60), bruno: P.B(340, 35, 110, 48, 'Bruno'), a2: P.A(456, 59, 500, 59), r1: P.R(506, 46, ['3 dozen', '3 docenas'], 'gold', 96) }),
        at('To Carla she asks something else: to work out how many there are.', 'A Carla le pide otra cosa: que calcule cuántos son.', { a3: P.A(226, 110, 334, 140), carla: P.B(340, 115, 110, 48, 'Carla'), a4: P.A(456, 139, 500, 139), r2: P.R(506, 126, '?', 'dim', 96), ...P.Q(['What does Carla answer?', '¿Qué contesta Carla?'], 'hot', 205) }),
        at('36. Bruno brought what was written, and Carla brought a result. Bruno is the $ and Carla is the #.', '36. Bruno trajo lo que estaba escrito, y Carla trajo un resultado. Bruno es el $ y Carla es el #.', { r2: P.R(506, 126, '36', 'ok', 96), ...P.Q(['one reads, the other one works it out', 'uno lee, la otra calcula'], 'ok', 205) }),
      ),
    ),
    Q(
      B('A field has `@Value("#{feeTable.monthly}")`. Somebody renames the `@Bean` method `feeTable()` to `prices()`, without touching the class `FeeTable`. What happens?', 'Un campo tiene `@Value("#{feeTable.monthly}")`. Alguien le cambia el nombre al método `@Bean` `feeTable()` por `prices()`, sin tocar la clase `FeeTable`. ¿Qué pasa?'),
      [
        B('The startup fails, because no bean has that name', 'El arranque falla, porque ningún bean tiene ese nombre'),
        B('It works the same, because the class of the bean did not change', 'Funciona igual, porque la clase del bean no cambió'),
        B('It starts, and the field is left with the value `null`', 'Arranca, y el campo queda con el valor `null`'),
      ],
      0,
      B('The bean is now called `prices`, and the expression still says `feeTable`. SpEL looks by name, finds nothing and the bean that asked for the value cannot be created.', 'Ahora el bean se llama `prices`, y la expresión sigue diciendo `feeTable`. SpEL busca por nombre, no encuentra nada, y el bean que pidió el valor no se puede crear.'),
      [
        null,
        B('In `unknownName` there was a bean of that class, and it was no use: the expression carries a name.', 'En `unknownName` había un bean de esa clase, y no sirvió de nada: la expresión lleva un nombre.'),
        B('That was a key missing in a map, `systemProperties`. Here what is missing is the bean from which to read.', 'Eso fue una clave que faltaba en un mapa, `systemProperties`. Acá lo que falta es el bean del que hay que leer.'),
      ],
      tip(
        2,
        at('At the club, the loudspeaker calls people by the name that is on the list. It calls Nacho, and Nacho comes.', 'En el club, el altoparlante llama a la gente por el nombre que está en la lista. Llama a Nacho, y Nacho viene.', { sp: P.B(30, 60, 170, 56, ['calls: Nacho', 'llama: Nacho'], 'hot'), a: P.A(206, 88, 374, 88), list: P.L(380, 40, 210, 96), lname: P.X(485, 32, ['the list', 'la lista'], 'dim'), n: P.R(425, 75, 'Nacho', 'gold', 120) }),
        at('One day he asks to be written down as Ignacio. He is the same person. Nobody told whoever speaks on the loudspeaker.', 'Un día pide que lo anoten como Ignacio. Es la misma persona. A quien habla por el altoparlante no le avisó nadie.', { n: P.R(425, 75, 'Ignacio', 'gold', 120), ...P.Q(['It calls Nacho again. Who comes?', 'Vuelve a llamar a Nacho. ¿Quién viene?'], 'hot', 195) }),
        at('Nobody: that name is no longer on the list. The list is the container, and the call is the expression.', 'Nadie: ese nombre ya no está en la lista. La lista es el contenedor, y el llamado es la expresión.', { a: P.A(206, 88, 374, 88, 'bad'), ...P.Q(['the same person, another name', 'la misma persona, otro nombre'], 'ok', 195) }),
      ),
    ),
    Q(
      B('The file says `club.courts=3`. What do `#{${club.courts} + 1}` and `#{environment[\'club.courts\'] + 1}` give, in that order?', 'El archivo dice `club.courts=3`. ¿Qué dan `#{${club.courts} + 1}` y `#{environment[\'club.courts\'] + 1}`, en ese orden?'),
      [
        B('`4` and `31`, because only the second one receives a text', '`4` y `31`, porque solo la segunda recibe un texto'),
        B('`4` and `4`, because the two read the same property', '`4` y `4`, porque las dos leen la misma propiedad'),
        B('`31` and `31`, because a property is always a text', '`31` y `31`, porque una propiedad siempre es un texto'),
      ],
      0,
      B('In the first one, `${...}` writes the 3 before SpEL starts, and `#{3 + 1}` adds two numbers. In the second one, SpEL receives the text `3`, and `+` joins it with the 1.', 'En la primera, `${...}` escribe el 3 antes de que SpEL empiece, y `#{3 + 1}` suma dos números. En la segunda, SpEL recibe el texto `3`, y el `+` lo pega con el 1.'),
      [
        null,
        B('They read the same one, but it does not reach SpEL in the same way: one of them is written in before evaluating.', 'Leen la misma, pero no le llega a SpEL de la misma manera: una queda escrita antes de evaluar.'),
        B('In the file it is a text. But when `${...}` leaves it inside an expression with no quotes, SpEL reads a number.', 'En el archivo es un texto. Pero cuando `${...}` la deja adentro de una expresión sin comillas, SpEL lee un número.'),
      ],
      tip(
        2,
        at('At the club, Ana has 2 balls in a box and puts in 5 more. Then she counts them.', 'En el club, Ana tiene 2 pelotas en una caja y pone 5 más. Después las cuenta.', { an: P.X(150, 32, ['Ana, with balls', 'Ana, con pelotas'], 'dim'), box: P.B(40, 50, 100, 56, '2', 'hot', ['balls', 'pelotas']), box2: P.B(160, 50, 100, 56, '+ 5', 'hot', ['balls', 'pelotas']), r1: P.R(120, 126, '7', 'ok', 60) }),
        at('Bruno has a card with a 2 drawn on it, and puts beside it another card with a 5.', 'Bruno tiene un cartón con un 2 dibujado, y le pone al lado otro cartón con un 5.', { bn: P.X(470, 32, ['Bruno, with cards', 'Bruno, con cartones'], 'dim'), c1: P.B(400, 50, 60, 56, '2', 'gold'), c2: P.B(480, 50, 60, 56, '5', 'gold'), r2: P.R(440, 126, '?', 'dim', 60), ...P.Q(['What is read on the cards of Bruno?', '¿Qué se lee en los cartones de Bruno?'], 'hot', 200) }),
        at('25. The balls are numbers and they add up; the cards are texts and they go one beside the other. environment[...] hands over a card.', '25. Las pelotas son números y se suman; los cartones son textos y van uno al lado del otro. environment[...] entrega un cartón.', { c2: P.B(460, 50, 60, 56, '5', 'gold'), r2: P.R(430, 126, '25', 'bad', 60), ...P.Q(['numbers add up; texts are joined', 'los números se suman; los textos se pegan'], 'ok', 200) }),
      ),
    ),
  ],
}));

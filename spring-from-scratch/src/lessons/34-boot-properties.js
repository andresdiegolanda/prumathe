/* 34 Properties in Boot: Boot finds its files by their name and adds trays to the pile of the Environment,
   in a fixed order, with the command line on top. The keys that share a prefix can arrive together, in an
   object with types that is one more bean. */
SPRING_LESSON('boot-properties', ({ B, M, F, Q, T, I, tip, at, P, svg, box, label, arrow, fig }) => ({
  intro: B('Know where each value came from, and receive the ones that go together in one object.', 'Sabé de dónde salió cada valor, y recibí en un solo objeto los que van juntos.'),

  scenes: [
    F(
      B('Two files that nobody named', 'Dos archivos que nadie nombró'),
      [
        M('The fee of the club is in `application.properties`. Look for that name in the code: it is not there, and there is no `@PropertySource`.', 'La cuota del club está en `application.properties`. Buscá ese nombre en el código: no está, y tampoco hay un `@PropertySource`.', { mark: ['main', 'file'], at: 'file' }),
        M('Boot knows that name. At startup it looks for the file and puts it in the `Environment`, as one more source.', 'Ese nombre lo conoce Boot. Al arrancar busca el archivo y lo pone en el `Environment`, como una fuente más.', { go: ['application.properties', 'file', 'slot-file', 'orange'], add: [['card', 440, 212, 245, 54, 'application.properties', '20, EUR', 'orange']], at: 'slot-file' }),
        M('This time the program starts with the profile `summer`. Boot also looks for a file with that word in its name, and puts it above the other one.', 'Esta vez el programa arranca con el perfil `summer`. Boot busca además un archivo con esa palabra en el nombre, y lo pone arriba del otro.', { go: ['summer', 'start:1', 'summer', 'blue'], add: [['card', 440, 152, 245, 54, 'application-summer.properties', '15', 'orange']], mark: ['start:1', 'summer'], at: 'slot-summer' }),
        M('`feeService` receives 15, the amount of the file on top. The currency is only in the file below, and it still comes from there.', '`feeService` recibe 15, el importe del archivo de arriba. La moneda está solo en el archivo de abajo, y sigue saliendo de ahí.', { go: ['15 EUR', 'slot-summer', 'slot-fee', 'green'], add: [['bean', 'fee', 440, 308, 245, 'feeService', '15 EUR'], ['inject', 562, 280, 562, 305]], mark: ['summer:1', 'file:2'], at: 'fee' }),
      ],
      B('The file of a profile does not replace the other one: both are in the pile. Write in it only what changes with that profile.', 'El archivo de un perfil no reemplaza al otro: los dos están en la pila. En él va solo lo que cambia con ese perfil.'),
    ),
    F(
      B('The same pile, taller', 'La misma pila, más alta'),
      [
        M('It is the pile that you know, with the variables of the machine above the files. Boot adds a tray on top: the command line.', 'Es la pila que ya conocés, con las variables de la máquina arriba de los archivos. Boot suma una bandeja arriba de todo: la línea de comandos.', { mark: ['cmd', 'env', 'summer', 'file'], at: 'cmd' }),
        M('Each argument that begins with `--` is a property. With this one, the same key is in four places, and each one says another amount.', 'Cada argumento que empieza con `--` es una propiedad. Con este, la misma clave está en cuatro lugares, y cada uno dice otro importe.', { go: ['fee.amount=35', 'start:3', 'cmd:1', 'orange'], mark: ['start:3', 'cmd:1', 'env:1', 'summer:1', 'file:1'], at: 'cmd' }),
        M('The search does not change: it begins at the top and ends at the first tray that has the key.', 'La búsqueda no cambia: empieza por arriba y termina en la primera bandeja que tiene la clave.', { go: ['fee.amount', 'slot-fee', 'cmd:1', 'blue'], mark: ['cmd:1'], at: 'cmd' }),
        M('The bean receives 35. Take away that argument with the control below, and the next one that has the key will answer.', 'El bean recibe 35. Sacá ese argumento con el control de abajo, y va a contestar la siguiente que tiene la clave.', { go: ['35', 'cmd:1', 'slot-fee', 'green'], add: [['bean', 'fee', 598, 154, 114, 'feeService', '35 EUR'], ['inject', 562, 182, 595, 182]], mark: ['cmd:1'], at: 'fee' }),
      ],
      B('What decides is the place in the pile, not how important a file seems. A forgotten environment variable also wins over your files. And what you add with `@PropertySource` stays below them.', 'Decide el lugar en la pila, no lo importante que parezca un archivo. Una variable de entorno olvidada también les gana a tus archivos. Y lo que sumás con `@PropertySource` queda debajo de ellos.'),
    ),
    F(
      B('A group of keys, one object', 'Un grupo de claves, un objeto'),
      [
        M('There are already four keys that begin with `fee`. This class writes that prefix once, and has a field for each key.', 'Ya hay cuatro claves que empiezan con `fee`. Esta clase escribe ese prefijo una vez, y tiene un campo por cada clave.', { mark: ['props:1', 'file:1', 'file:2', 'file:3', 'file:4'], at: 'props' }),
        M('`@EnableConfigurationProperties` names the class, so at startup Boot creates the object and fills it from the pile. Each text becomes the type of its field: `3d` is now three days.', '`@EnableConfigurationProperties` nombra la clase, así que al arrancar Boot crea el objeto y lo llena desde la pila. Cada texto pasa al tipo de su campo: `3d` ahora son tres días.', { go: ['fee.*', 'file', 'slot-group', 'blue'], add: [['bean', 'group', 432, 140, 265, 'FeeProperties', B('20, EUR, day 10, 3 days', '20, EUR, día 10, 3 días')]], mark: ['app:2'], at: 'group' }),
        M('The file says `due-day` and the field is called `dueDay`. They match anyway: Boot accepts several ways to write the same name. That is relaxed binding.', 'El archivo dice `due-day` y el campo se llama `dueDay`. Coinciden igual: Boot acepta varias maneras de escribir el mismo nombre. Eso es relaxed binding.', { go: ['10', 'file:3', 'props:5', 'blue'], mark: ['file:3', 'props:5'], at: 'props:5' }),
        M('The object is a bean. `reminderService` asks for it in its constructor, like any other, and receives the whole group.', 'El objeto es un bean. `reminderService` lo pide en su constructor, como a cualquier otro, y recibe el grupo entero.', { go: ['FeeProperties', 'group', 'slot-reminder', 'green'], add: [['bean', 'reminder', 432, 250, 265, 'reminderService', 'ReminderService'], ['inject', 565, 199, 565, 247]], at: 'reminder' }),
      ],
      B('`@ConfigurationProperties` says how to fill the object; by itself it does not make it a bean. Somebody has to register the class.', '`@ConfigurationProperties` dice cómo llenar el objeto; sola, no lo convierte en un bean. Alguien tiene que registrar la clase.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('PROPERTIES IN BOOT', 'PROPIEDADES EN BOOT');

    if (step === 0) {
      let s = k.heading(title, t('Boot finds its files by their name.', 'Boot encuentra sus archivos por el nombre.')) + k.moment('start');
      s += k.code('main', 35, 96, 330, 'ClubApplication.java', ['@SpringBootApplication', 'class ClubApplication { ... }'], { info: t('The main class. It does not name any file.', 'La clase principal. No nombra ningún archivo.') });
      s += k.code('start', 35, 174, 330, t('how it starts', 'cómo arranca'), ['--spring.profiles.active=summer'], { info: t('The argument that activates the profile summer.', 'El argumento que activa el perfil summer.') });
      s += k.code('file', 35, 235, 330, 'application.properties', ['fee.amount=20', 'fee.currency=EUR'], { info: t('The file that Boot always looks for. It can also be application.yml.', 'El archivo que Boot busca siempre. También puede ser application.yml.') });
      s += k.code('summer', 35, 313, 330, 'application-summer.properties', ['fee.amount=15'], { info: t('The file of the profile summer: application, a hyphen and the name of the profile.', 'El archivo del perfil summer: application, un guion y el nombre del perfil.') });
      s += k.container('container', 400, 108, 325, 266);
      s += k.zone(420, 126, 285, 152, 'ENVIRONMENT', C.blue);
      s += k.bean('slot-summer', 440, 152, 245, t('the profile, above', 'el perfil, arriba'), '', { state: 'ghost', h: 54, info: t('The place of the file of the profile, above the other one.', 'El lugar del archivo del perfil, arriba del otro.') });
      s += k.bean('slot-file', 440, 212, 245, t('the file', 'el archivo'), '', { state: 'ghost', h: 54, info: t('The place of application.properties.', 'El lugar de application.properties.') });
      s += k.bean('slot-fee', 440, 308, 245, 'feeService', '', { state: 'ghost', info: t('The place of the bean, which needs an amount and a currency.', 'El lugar del bean, que necesita un importe y una moneda.') });
      return s;
    }

    if (step === 1) {
      const top = k.value('top', 'cmd'), touched = k.state.top !== undefined;
      const place = ['cmd', 'env', 'summer', 'file'].indexOf(top);
      const has = (n) => place <= n;
      const amount = [35, 30, 15, 20][place], y = [182, 286, 338, 390][place];
      const none = [[t('(no fee.amount here)', '(acá no hay fee.amount)')]], out = [[t('(not in this start)', '(no en este arranque)')]];
      const lines = [];
      if (has(1)) lines.push('FEE_AMOUNT=30');
      lines.push('java -jar club.jar');
      if (has(0)) lines.push('  --fee.amount=35');
      if (has(2)) lines.push('  --spring.profiles.active=summer');
      let s = k.heading(title, t('More sources, and the same rule: the top wins.', 'Más fuentes, y la misma regla: gana la de arriba.')) + k.moment('start');
      s += k.code('start', 35, 108, 238, t('how it starts', 'cómo arranca'), lines, { size: 10.5, info: t('An environment variable of the machine, and the arguments of the command line.', 'Una variable de entorno de la máquina, y los argumentos de la línea de comandos.') });
      s += k.container('container', 340, 108, 385, 318);
      s += k.zone(349, 124, 220, 290, 'ENVIRONMENT', C.blue);
      s += k.sources(368, 152, 192, [
        { id: 'cmd', name: 'commandLineArgs', rows: has(0) ? [['fee.amount', '35']] : has(2) ? none : out, off: !has(2), mark: touched && top === 'cmd' ? 1 : 0, info: t('The arguments that begin with --. The tray is there when there is at least one.', 'Los argumentos que empiezan con --. La bandeja está cuando hay por lo menos uno.') },
        { id: 'sys', name: 'systemProperties', rows: none, info: t('The system properties of Java, written with -D.', 'Las propiedades del sistema de Java, las de -D.') },
        { id: 'env', name: 'systemEnvironment', rows: has(1) ? [['FEE_AMOUNT', '30']] : none, mark: touched && top === 'env' ? 1 : 0, info: t('The environment variables of the machine.', 'Las variables de entorno de la máquina.') },
        { id: 'summer', name: 'application-summer.properties', rows: has(2) ? [['fee.amount', '15']] : out, off: !has(2), mark: touched && top === 'summer' ? 1 : 0, info: t('The file of the profile. It is in the pile only when the profile is active.', 'El archivo del perfil. Está en la pila solo cuando el perfil está activo.') },
        { id: 'file', name: 'application.properties', rows: [['fee.amount', '20']], mark: touched && top === 'file' ? 1 : 0, info: t('The file that is always there. It answers when nobody above has the key.', 'El archivo de siempre. Contesta cuando nadie de arriba tiene la clave.') },
      ]);
      s += k.route([[358, 154], [358, y], [367, y]], C.blue);
      // The bean is drawn beside the tray that answered.
      if (touched) {
        s += k.bean('fee', 598, y - 28, 114, 'feeService', `${amount} EUR`, { info: t('It received one value, from the highest tray that has the key.', 'Recibió un valor, el de la bandeja más alta que tiene la clave.') });
        s += k.inject(562, y, 595, y);
      } else {
        s += k.bean('slot-fee', 598, 154, 114, 'feeService', '', { state: 'ghost', info: t('The place of the bean, which is waiting for its amount.', 'El lugar del bean, que espera su importe.') });
      }
      k.toggle('top', 'The highest with the key', 'La más alta con la clave', [['cmd', 'Command line', 'Línea de comandos'], ['env', 'Variable', 'Variable'], ['summer', 'Profile', 'Perfil'], ['file', 'Only the file', 'Solo el archivo']], top);
      return s;
    }

    const enabled = k.value('enabled', 'yes'), spelling = k.value('spelling', 'due-day');
    const touched = k.state.enabled !== undefined || k.state.spelling !== undefined, on = enabled === 'yes';
    let s = k.heading(title, on ? t('One prefix, one object with types.', 'Un prefijo, un objeto con tipos.') : t('Nobody registered the class: there is no bean.', 'Nadie registró la clase: no hay bean.')) + k.moment('start');
    s += k.code('app', 35, 92, 345, 'ClubApplication.java', ['@SpringBootApplication', '@EnableConfigurationProperties(FeeProperties.class)'], {
      size: 10.5, off: on ? [] : [2],
      info: t('The main class, shortened.', 'La clase principal, abreviada.'),
      lines: { 2: t('It registers the class: Boot creates the object, fills it and keeps it as a bean.', 'Registra la clase: Boot crea el objeto, lo llena y lo guarda como un bean.') },
    });
    s += k.code('file', 35, 170, 345, 'application.properties', ['fee.amount=20', 'fee.currency=EUR', `fee.${spelling}=10`, 'fee.reminder=3d'], {
      info: t('Four keys with the same prefix. Any source of the pile can have them.', 'Cuatro claves con el mismo prefijo. Las puede tener cualquier fuente de la pila.'),
      lines: { 3: t('With hyphens and in lower case is the way that the documentation recommends for a file.', 'Con guiones y en minúsculas es la manera que la documentación recomienda para un archivo.') },
    });
    s += k.code('props', 35, 282, 345, 'FeeProperties.java', ['@ConfigurationProperties("fee")', 'class FeeProperties {', '  int amount;', '  String currency;', '  int dueDay;', t('  Duration reminder;  // and the setters', '  Duration reminder;  // y los setters'), '}'], {
      info: t('The class, shortened: Boot fills it by calling its setters.', 'La clase, abreviada: Boot la llena llamando a sus setters.'),
      lines: { 1: t('The prefix, written only once.', 'El prefijo, escrito una sola vez.') },
    });
    s += k.container('container', 405, 108, 320, 220, 'ApplicationContext', on ? {} : { state: 'off', info: t('This context did not start.', 'Este contexto no arrancó.') });
    s += k.line(383, 168, 402, 168, C.orange);
    if (on && touched) {
      s += k.bean('group', 432, 140, 265, 'FeeProperties', t('20, EUR, day 10, 3 days', '20, EUR, día 10, 3 días'), { info: t('The object, already full. However the key is written, the day arrived.', 'El objeto, ya lleno. Se escriba como se escriba la clave, el día llegó.') });
      s += k.bean('reminder', 432, 250, 265, 'reminderService', 'ReminderService', { info: t('It received the whole group in its constructor.', 'Recibió el grupo entero en su constructor.') });
      s += k.inject(565, 199, 565, 247);
    } else {
      s += k.bean('slot-group', 432, 140, 265, 'FeeProperties', '', { state: on ? 'ghost' : 'gone', info: t('The place of the group.', 'El lugar del grupo.') });
      s += k.bean('slot-reminder', 432, 250, 265, 'reminderService', '', { state: on ? 'ghost' : 'gone', info: t('The service that needs the group.', 'El servicio que necesita el grupo.') });
    }
    if (!on) s += k.output('out', 405, 350, 320, 'TERMINAL', ['No qualifying bean of type', "'club.lab34.FeeProperties' available"], { info: t('The reason of the startup that failed.', 'La razón del arranque que falló.') });
    k.toggle('spelling', 'The key in the file', 'La clave en el archivo', [['due-day', 'fee.due-day', 'fee.due-day'], ['dueDay', 'fee.dueDay', 'fee.dueDay'], ['due_day', 'fee.due_day', 'fee.due_day']], spelling);
    k.toggle('enabled', '@EnableConfigurationProperties', '@EnableConfigurationProperties', [['yes', 'It is there', 'Está'], ['no', 'Without it', 'Sin ella']], enabled);
    return s;
  },

  experiment: B('In the second scene, take away the source on top, one at a time, and say the amount before looking. In the third one, write the key in another way, and then take away the annotation.', 'En la segunda escena, sacá la fuente de arriba, de a una, y decí el importe antes de mirar. En la tercera, escribí la clave de otra manera, y después sacá la anotación.'),

  lab: [
    {
      title: B('The file that Boot finds', 'El archivo que Boot encuentra'),
      text: B('Open `ClubApplication` and `application.properties`. The method `pile`, near the end of the test class, asks each source for `fee.amount`, in the order in which the `Environment` looks at them.', 'Abrí `ClubApplication` y `application.properties`. El método `pile`, cerca del final de la clase de test, le pide `fee.amount` a cada fuente, en el orden en que las mira el `Environment`.'),
      open: ['ClubApplication.java', 'application.properties', 'FeeService.java', 'BootPropertiesTest.java'],
      predict: B('Nobody wrote the name of the file in the code. Will `feeService` have its amount, or will the startup fail?', 'Nadie escribió el nombre del archivo en el código. ¿`feeService` va a tener su importe, o va a fallar el arranque?'),
      scene: 0,
      run: 'fromFile',
      see: [T('It has it. The file is the last source, below the two of the system. `random` also comes from Boot: it only answers keys that begin with `random.`.', 'Lo tiene. El archivo es la última fuente, debajo de las dos del sistema. `random` también es de Boot: solo contesta claves que empiezan con `random.`.', 'systemProperties: null', 'systemEnvironment: null', 'random: null', 'application.properties: 20', 'Monthly fee: 20 EUR')],
      why: B('Boot looks for `application.properties` at startup, before creating the beans, and adds it to the `Environment`. `@Value` does the same as always.', 'Boot busca `application.properties` al arrancar, antes de crear los beans, y lo suma al `Environment`. `@Value` hace lo mismo de siempre.'),
      limit: B('Here the file is inside the program. Boot also looks for it outside the jar, in the folder where you start it. A value from there wins over every file inside, the files of the profiles included.', 'Acá el archivo está adentro del programa. Boot también lo busca afuera del jar, en la carpeta donde lo arrancás. Un valor de ahí les gana a todos los archivos de adentro, incluidos los de los perfiles.'),
      change: {
        text: B('In `ClubApplication`, add `@PropertySource("classpath:old-club.properties")`, with its import. That file says 18. Run it again.', 'En `ClubApplication`, agregá `@PropertySource("classpath:old-club.properties")`, con su import. Ese archivo dice 18. Volvé a correr.'),
        result: B('It ends with `FAILED`, because the pile has one more line: `old-club.properties: 18`, at the bottom. The fee is still 20.', 'Termina con `FAILED`, porque la pila tiene una línea más: `old-club.properties: 18`, abajo de todo. La cuota sigue en 20.'),
        covered: 'propertySourceGoesBelow',
      },
    },
    {
      title: B('One more file for a profile', 'Un archivo más para un perfil'),
      text: B('`application-summer.properties` has one line, the amount. The experiment starts the application with `--spring.profiles.active=summer`.', '`application-summer.properties` tiene una sola línea, el importe. El experimento arranca la aplicación con `--spring.profiles.active=summer`.'),
      open: ['application-summer.properties', 'application.properties'],
      predict: B('What will the fee say, if the file of the profile has no currency?', '¿Qué va a decir la cuota, si el archivo del perfil no tiene la moneda?'),
      scene: 0,
      run: 'profileFile',
      see: [T('15 from the file of the profile, and `EUR` from the other file. And there is one more tray on top, because this time there was an argument.', '15 del archivo del perfil, y `EUR` del otro. Y hay una bandeja más arriba de todo, porque esta vez hubo un argumento.', 'commandLineArgs: null', 'systemProperties: null', 'systemEnvironment: null', 'random: null', 'application-summer.properties: 15', 'application.properties: 20', 'Monthly fee: 15 EUR')],
      why: B('The two files are in the pile, with the file of the profile above. For each key the search begins again from the top: the amount is found in one file, and the currency in the other.', 'Los dos archivos están en la pila, el del perfil arriba. Para cada clave la búsqueda empieza otra vez desde arriba: el importe aparece en un archivo, y la moneda en el otro.'),
      limit: B('With two active profiles that have the same key, the file of the last one in the list wins.', 'Con dos perfiles activos que tienen la misma clave, gana el archivo del último de la lista.'),
    },
    {
      title: B('The same key in four places', 'La misma clave en cuatro lugares'),
      text: B('Now there are also an environment variable, `FEE_AMOUNT=30`, and an argument, `--fee.amount=35`. Java cannot change its own variables: the method `start` replaces them with a source of the same class that has only this one.', 'Ahora hay además una variable de entorno, `FEE_AMOUNT=30`, y un argumento, `--fee.amount=35`. Java no puede cambiar sus propias variables: el método `start` pone en su lugar una fuente de la misma clase con esa sola.'),
      open: ['BootPropertiesTest.java'],
      predict: B('Before running it, write the four amounts from the top to the bottom.', 'Antes de correrlo, escribí los cuatro importes de arriba hacia abajo.'),
      scene: 1,
      run: 'fourPlaces',
      see: [T('The command line, the variable, the profile and the file.', 'La línea de comandos, la variable, el perfil y el archivo.', 'commandLineArgs: 35', 'systemProperties: null', 'systemEnvironment: 30', 'random: null', 'application-summer.properties: 15', 'application.properties: 20', 'Monthly fee: 35 EUR')],
      why: B('The order goes from what is closest to one start to what is most general. An argument is for this run; a variable, for this machine; the files travel with the program.', 'El orden va de lo más cercano a un arranque a lo más general. Un argumento es para esta corrida; una variable, para esta máquina; los archivos viajan con el programa.'),
      limit: B('These are not all the sources of Boot. The documentation lists the others, among them the properties of a test, which go above the command line.', 'Estas no son todas las fuentes de Boot. La documentación lista las demás, entre ellas las propiedades de un test, que van arriba de la línea de comandos.'),
    },
    {
      title: B('Take away the one on top', 'Sacá la de arriba'),
      text: B('It is the same start without `--fee.amount=35`. The variable, the profile and the file stay as they were.', 'Es el mismo arranque sin `--fee.amount=35`. La variable, el perfil y el archivo quedan como estaban.'),
      open: ['BootPropertiesTest.java'],
      predict: B('The profile `summer` is active. Will the fee be 15?', 'El perfil `summer` está activo. ¿La cuota va a ser 15?'),
      scene: 1,
      run: 'withoutTheTop',
      see: [T('No: it is 30, from the variable.', 'No: es 30, el de la variable.', 'commandLineArgs: null', 'systemProperties: null', 'systemEnvironment: 30', 'random: null', 'application-summer.properties: 15', 'application.properties: 20', 'Monthly fee: 30 EUR')],
      why: B('A profile decides which files enter the pile, not in which place. All the files are below the variables.', 'Un perfil decide qué archivos entran en la pila, no en qué lugar. Todos los archivos están debajo de las variables.'),
      limit: B('That is why a value that "does not change" when you edit the file is usually defined higher up. Look at the pile before looking at the code.', 'Por eso un valor que "no cambia" cuando editás el archivo suele estar definido más arriba. Mirá la pila antes de mirar el código.'),
    },
    {
      title: B('The same in YAML', 'Lo mismo en YAML'),
      text: B('YAML writes the same keys as a tree: `price`, inside `court`, is `court.price`. Here there are two files called `court`, one in each format, and the argument `--spring.config.name=application,court` asks Boot to look for that name too.', 'YAML escribe las mismas claves como un árbol: `price`, adentro de `court`, es `court.price`. Acá hay dos archivos que se llaman `court`, uno en cada formato, y el argumento `--spring.config.name=application,court` le pide a Boot que busque también ese nombre.'),
      open: ['court.yml', 'court.properties'],
      predict: B('The two files have a price. Which one wins, and where does the name of the court come from?', 'Los dos archivos tienen un precio. ¿Cuál gana, y de dónde sale el nombre de la cancha?'),
      scene: 1,
      run: 'twoFormats',
      see: [T('The price comes from the `.properties` file. The name is only in the YAML file.', 'El precio es el del `.properties`. El nombre está solo en el archivo YAML.', 'court.properties: 8', 'court.yml: 9', 'Court 1 costs 8')],
      why: B('Boot reads both formats and turns the tree into keys with dots. When the two are in the same place, the `.properties` file goes above.', 'Boot lee los dos formatos y convierte el árbol en claves con puntos. Cuando los dos están en el mismo lugar, el archivo `.properties` va arriba.'),
      limit: B('Having both formats is only good for this experiment: the documentation recommends one for the whole application. And `@PropertySource` does not read YAML.', 'Tener los dos formatos solo sirve para este experimento: la documentación recomienda uno para toda la aplicación. Y `@PropertySource` no lee YAML.'),
    },
    {
      title: B('Four keys in one object', 'Cuatro claves en un objeto'),
      text: B('Open `FeeProperties`: a prefix, four fields and their setters. `ReminderService` asks for it in its constructor. The experiment compares a value in the file with the same value in the object.', 'Abrí `FeeProperties`: un prefijo, cuatro campos y sus setters. `ReminderService` lo pide en su constructor. El experimento compara un valor en el archivo con el mismo valor en el objeto.'),
      open: ['FeeProperties.java', 'ReminderService.java', 'application.properties'],
      predict: B('The file says `fee.reminder=3d`. What will the object have?', 'El archivo dice `fee.reminder=3d`. ¿Qué va a tener el objeto?'),
      scene: 2,
      run: 'groupOfProperties',
      see: [T('A `Duration` of 72 hours, not a text.', 'Una `Duration` de 72 horas, no un texto.', 'In the file: 3d', 'In the object: 72 hours', 'Pay 20 EUR by day 10, reminder 3 days before')],
      why: B('For each field, Boot looks for the prefix and its name in the whole pile, converts the text to the type of the field and calls the setter.', 'Para cada campo, Boot busca el prefijo y su nombre en toda la pila, convierte el texto al tipo del campo y llama al setter.'),
      limit: B('It is not the only way to register the class: `@ConfigurationPropertiesScan` looks for all the classes like this in your packages, and with `@Component` the class is a bean like any other.', 'No es la única manera de registrar la clase: `@ConfigurationPropertiesScan` busca todas las de tus paquetes, y con `@Component` la clase es un bean como cualquier otro.'),
      change: {
        text: B('In `ClubApplication`, delete the line of `@EnableConfigurationProperties`. Run it again.', 'En `ClubApplication`, borrá la línea de `@EnableConfigurationProperties`. Volvé a correr.'),
        result: B('It ends with `FAILED`: the application does not start, because `reminderService` asks for a `FeeProperties` and there is no bean of that type.', 'Termina con `FAILED`: la aplicación no arranca, porque `reminderService` pide un `FeeProperties` y no hay ningún bean de ese tipo.'),
        covered: 'notEnabled',
      },
    },
    {
      title: B('Four ways to write a key', 'Cuatro maneras de escribir una clave'),
      text: B('The field is `dueDay`. The experiment starts the application four times, and each time the key arrives written in another way, always above the file.', 'El campo es `dueDay`. El experimento arranca la aplicación cuatro veces, y cada vez la clave llega escrita de otra manera, siempre arriba del archivo.'),
      open: ['BootPropertiesTest.java', 'FeeProperties.java'],
      predict: B('Which of the four will reach the field? The others will leave the 10 of the file.', '¿Cuáles de las cuatro van a llegar al campo? Las otras van a dejar el 10 del archivo.'),
      scene: 2,
      run: 'fourSpellings',
      see: [T('All four.', 'Las cuatro.', 'fee.due-day=11: day 11', 'fee.dueDay=12: day 12', 'fee.due_day=13: day 13', 'FEE_DUEDAY=14: day 14')],
      why: B('To fill the object, Boot does not compare the names letter by letter. For a variable, the rule is: dots become underscores, hyphens are taken out, and everything goes in capitals.', 'Para llenar el objeto, Boot no compara los nombres letra por letra. Para una variable, la regla es: los puntos pasan a guiones bajos, los guiones se sacan, y va todo en mayúsculas.'),
      limit: B('`@Value` is stricter. Ask for the key in lower case and with hyphens, `${fee.due-day}`: written like that, it also finds the other ways.', '`@Value` es más estricta. Pedí la clave en minúsculas y con guiones, `${fee.due-day}`: escrita así, también encuentra las otras maneras.'),
      change: {
        text: B('In the constructor of `FeeService`, add a parameter: `@Value("${fee.dueDay}") int dueDay`. Run it again.', 'En el constructor de `FeeService`, agregá un parámetro: `@Value("${fee.dueDay}") int dueDay`. Volvé a correr.'),
        result: B('It ends with `FAILED`: `Could not resolve placeholder \'fee.dueDay\'`. The file says `fee.due-day`, and for `@Value` it is another key. It is an error because Boot already declares a `PropertySourcesPlaceholderConfigurer`.', 'Termina con `FAILED`: `Could not resolve placeholder \'fee.dueDay\'`. El archivo dice `fee.due-day`, y para `@Value` es otra clave. Es un error porque Boot ya declara un `PropertySourcesPlaceholderConfigurer`.'),
        covered: 'valueWithCapital',
      },
    },
  ],

  takeaway: B(
    'Boot finds `application.properties` and the file of each active profile by name. The pile, from the top: command line, system properties, environment variables, files; in the same place, the file of the profile first. The first one that has the key wins. `@ConfigurationProperties` puts the keys of a prefix in one object with types, once the class is registered.',
    'Boot encuentra `application.properties` y el archivo de cada perfil activo por el nombre. La pila, desde arriba: línea de comandos, propiedades del sistema, variables de entorno, archivos; en el mismo lugar, primero el del perfil. Gana la primera que tiene la clave. `@ConfigurationProperties` junta las claves de un prefijo en un objeto con tipos, una vez registrada la clase.',
  ),

  source: ['Spring Boot 2.5 · Externalized Configuration', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/features.html#features.external-config'],

  changed: {
    since: '3.0',
    text: B('In this version, a `@ConfigurationProperties` class that wants its values in the constructor, without setters, needs `@ConstructorBinding`. Since Spring Boot 3.0 it is not needed if the class has only one constructor.', 'En esta versión, una clase con `@ConfigurationProperties` que quiere sus valores en el constructor, sin setters, necesita `@ConstructorBinding`. Desde Spring Boot 3.0 no hace falta si la clase tiene un solo constructor.'),
    source: ['Spring Boot 3.0 Migration Guide', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide'],
  },

  terms: [
    {
      id: 'configuration-properties',
      short: B('The annotation of a class that receives together all the properties of a prefix, each one in its field and with its type.', 'La anotación de una clase que recibe juntas todas las propiedades de un prefijo, cada una en su campo y con su tipo.'),
      more: B('It does not make the class a bean. That is done by `@EnableConfigurationProperties`, which names the class, by `@ConfigurationPropertiesScan`, which looks for them, or by `@Component`.', 'No convierte la clase en un bean. Eso lo hace `@EnableConfigurationProperties`, que nombra la clase, `@ConfigurationPropertiesScan`, que las busca, o `@Component`.'),
      match: { en: ['@ConfigurationProperties', '@EnableConfigurationProperties'], es: ['@ConfigurationProperties', '@EnableConfigurationProperties'] },
      see: ['relaxed-binding', 'property', 'value'],
      scene: 2,
    },
    {
      id: 'application-properties',
      term: B('application.properties', 'application.properties'),
      short: B('The file of properties that Boot looks for by its name when it starts. It can also be written in YAML, as `application.yml`.', 'El archivo de propiedades que Boot busca por su nombre al arrancar. También se puede escribir en YAML, como `application.yml`.'),
      more: B('For each active profile Boot also looks for `application-{profile}.properties`. In the same place, its values win over the file without a profile. But an `application.properties` outside the jar wins over both files inside it.', 'Por cada perfil activo Boot busca además `application-{profile}.properties`. En el mismo lugar, sus valores le ganan al archivo sin perfil. Pero un `application.properties` de afuera del jar les gana a los dos de adentro.'),
      match: { en: ['application.properties', 'application.yml'], es: ['application.properties', 'application.yml'] },
      see: ['property-source', 'environment', 'profile'],
      scene: 0,
    },
    {
      id: 'relaxed-binding',
      term: B('Relaxed binding', 'Relaxed binding'),
      short: B('The rule by which Boot accepts several ways to write a key: `fee.due-day`, `fee.dueDay`, `fee.due_day` or `FEE_DUEDAY` reach the same field.', 'La regla por la que Boot acepta varias maneras de escribir una clave: `fee.due-day`, `fee.dueDay`, `fee.due_day` o `FEE_DUEDAY` llegan al mismo campo.'),
      more: B('It holds for `@ConfigurationProperties`. With `@Value` it is limited: it works if the key is asked for in lower case and with hyphens.', 'Vale para `@ConfigurationProperties`. Con `@Value` es limitada: funciona si la clave se pide en minúsculas y con guiones.'),
      match: { en: ['relaxed binding'], es: ['relaxed binding'] },
      see: ['configuration-properties', 'value'],
      figure: fig((t) => svg(360, 130,
        label(8, 16, t('Four ways, one field', 'Cuatro maneras, un campo'), 'gl-s') +
        box(8, 24, 130, 22, 'fee.due-day') + box(8, 50, 130, 22, 'fee.dueDay') + box(8, 76, 130, 22, 'fee.due_day') + box(8, 102, 130, 22, 'FEE_DUEDAY') +
        arrow(140, 35, 246, 68) + arrow(140, 61, 246, 72) + arrow(140, 87, 246, 78) + arrow(140, 113, 246, 82) + box(248, 60, 104, 30, [['dueDay', 'gl-b']], 'gl-hot'),
      ), B('The last one is the way to write it in an environment variable.', 'La última es la manera de escribirla en una variable de entorno.')),
    },
  ],

  quiz: [
    Q(
      B('`application.properties` says `fee.amount=20`. The active profile `summer` has its own file, with 15. The machine has the variable `FEE_AMOUNT=30`, and there are no arguments. Which amount does `feeService` receive?', '`application.properties` dice `fee.amount=20`. El perfil activo, `summer`, tiene su archivo, con 15. La máquina tiene la variable `FEE_AMOUNT=30`, y no hay argumentos. ¿Qué importe recibe `feeService`?'),
      [
        B('30, because the variables are above all the files', '30, porque las variables están arriba de todos los archivos'),
        B('15, because an active profile has the last word on its keys', '15, porque un perfil activo tiene la última palabra en sus claves'),
        B('20, because that is the file that Boot always looks for', '20, porque ese es el archivo que Boot busca siempre'),
      ],
      0,
      B('The search starts at the top of the pile, and the environment variables are above the files, with a profile or without one. Only the system properties and the command line could win over it here.', 'La búsqueda empieza arriba de la pila, y las variables de entorno están arriba de los archivos, con perfil o sin él. Acá solo le podrían ganar las propiedades del sistema y la línea de comandos.'),
      [
        null,
        B('The profile puts its file above the other file, and nowhere else. Look at the pile of `withoutTheTop`.', 'El perfil pone su archivo arriba del otro archivo, y nada más. Mirá la pila de `withoutTheTop`.'),
        B('Boot always reads it, but it is the last of the three to be asked.', 'Boot lo lee siempre, pero es el último de los tres al que se le pregunta.'),
      ],
      tip(
        2,
        at('The rules of the club say that the courts close at 23. A sheet for the winter, clipped on top, says 21.', 'El reglamento del club dice que las canchas cierran a las 23. Una hoja para el invierno, abrochada encima, dice 21.', { rules: P.B(430, 60, 180, 60, ['Rules', 'Reglamento'], '', ['close at 23', 'cierran a las 23']), winter: P.B(230, 60, 180, 60, ['Winter sheet', 'Hoja de invierno'], '', ['close at 21', 'cierran a las 21']) }),
        at('Today somebody wrote 18 on the board of the entrance. Whoever arrives reads that board first.', 'Hoy alguien escribió 18 en la pizarra de la entrada. Quien llega lee primero esa pizarra.', { board: P.B(30, 60, 180, 60, ['Board', 'Pizarra'], '', ['close at 18', 'cierran a las 18']), walk: P.A(30, 145, 610, 145, 'hot'), ...P.Q(['At what time does a member leave today?', '¿A qué hora se va hoy un socio?'], 'hot', 190) }),
        at('At 18. The winter sheet corrects the rules, and the board comes before both. The board is the variable, and the sheet is the file of the profile.', 'A las 18. La hoja de invierno corrige el reglamento, y la pizarra está antes que los dos. La pizarra es la variable, y la hoja es el archivo del perfil.', { board: P.B(30, 60, 180, 60, ['Board', 'Pizarra'], 'ok', ['close at 18', 'cierran a las 18']), winter: P.B(230, 60, 180, 60, ['Winter sheet', 'Hoja de invierno'], 'dim', ['close at 21', 'cierran a las 21']), rules: P.B(430, 60, 180, 60, ['Rules', 'Reglamento'], 'dim', ['close at 23', 'cierran a las 23']), walk: P.A(30, 145, 120, 145, 'ok'), ...P.Q(['the first one on the way', 'la primera en el camino'], 'ok', 190) }),
      ),
    ),
    Q(
      B('`application.properties` has `fee.amount=20` and `fee.currency=EUR`. `application-summer.properties` has only `fee.amount=15`. With the profile `summer` active, what does `feeService` receive?', '`application.properties` tiene `fee.amount=20` y `fee.currency=EUR`. `application-summer.properties` tiene solo `fee.amount=15`. Con el perfil `summer` activo, ¿qué recibe `feeService`?'),
      [
        B('15 and `EUR`: each key is looked for on its own', '15 y `EUR`: cada clave se busca por separado'),
        B('15 and no currency: one file takes the place of the other', '15 y ninguna moneda: un archivo toma el lugar del otro'),
        B('20 and `EUR`: the file with more keys is the one that counts', '20 y `EUR`: cuenta el archivo que tiene más claves'),
      ],
      0,
      B('The two files stay in the pile, with the file of the profile above. The amount is found in the first one; the currency is not there, and the search goes on to the second one.', 'Los dos archivos quedan en la pila, el del perfil arriba. El importe aparece en el primero; la moneda no está ahí, y la búsqueda sigue en el segundo.'),
      [
        null,
        B('In `profileFile` both files were in the pile. If one replaced the other, you would see only one line.', 'En `profileFile` los dos archivos estaban en la pila. Si uno reemplazara al otro, verías una sola línea.'),
        B('The number of keys is not looked at. What counts is which file is higher up.', 'La cantidad de claves no se mira. Cuenta qué archivo está más arriba.'),
      ],
      tip(
        2,
        at('The menu of the bar has two lines: sandwich 5 and coffee 2.', 'La carta de la cantina tiene dos líneas: sándwich 5 y café 2.', { menu: P.L(200, 50, 240, 110), m1: P.R(220, 78, ['sandwich 5', 'sándwich 5'], '', 200), m2: P.R(220, 116, ['coffee 2', 'café 2'], '', 200) }),
        at('For the tournament they stick a strip over it. The strip has one line: sandwich 4.', 'Para el torneo le pegan encima una tira. La tira tiene una sola línea: sándwich 4.', { m1: P.R(220, 78, ['sandwich 4', 'sándwich 4'], 'gold', 200), ...P.Q(['How much is a coffee during the tournament?', '¿Cuánto sale un café durante el torneo?'], 'hot', 195) }),
        at('Still 2: the strip covers only the line that it has. The strip is the file of the profile, and the menu is application.properties.', 'Sigue en 2: la tira tapa solo la línea que tiene. La tira es el archivo del perfil, y la carta es application.properties.', { m2: P.R(220, 116, ['coffee 2', 'café 2'], 'ok', 200), ...P.Q(['line by line, not the whole menu', 'línea por línea, no la carta entera'], 'ok', 195) }),
      ),
    ),
    Q(
      B('A class has `@ConfigurationProperties("fee")` and a field `dueDay`, and the file has `fee.due-day=10`. A service asks for that class in its constructor. There is no other annotation about it in the whole application. What happens at startup?', 'Una clase tiene `@ConfigurationProperties("fee")` y un campo `dueDay`, y el archivo tiene `fee.due-day=10`. Un servicio pide esa clase en su constructor. En toda la aplicación no hay otra anotación que hable de ella. ¿Qué pasa al arrancar?'),
      [
        B('It starts, and `dueDay` is 0 because the names are not equal', 'Arranca, y `dueDay` es 0 porque los nombres no son iguales'),
        B('It starts, and `dueDay` is 10 because the prefix matches', 'Arranca, y `dueDay` es 10 porque el prefijo coincide'),
        B('It does not start, because there is no bean of that class', 'No arranca, porque no hay ningún bean de esa clase'),
      ],
      2,
      B('The annotation says how to fill the object, not that it has to be created. To register the class there are `@EnableConfigurationProperties`, `@ConfigurationPropertiesScan` or `@Component`.', 'La anotación dice cómo llenar el objeto, no que haya que crearlo. Para registrar la clase están `@EnableConfigurationProperties`, `@ConfigurationPropertiesScan` o `@Component`.'),
      [
        B('In `fourSpellings`, the hyphen was not a problem: the value reached the field.', 'En `fourSpellings`, el guion no fue un problema: el valor llegó al campo.'),
        B('That is what happens when somebody registers the class. In `ClubApplication` there is a line for that, and here nobody wrote it.', 'Eso pasa cuando alguien registra la clase. En `ClubApplication` hay una línea para eso, y acá nadie la escribió.'),
        null,
      ],
      tip(
        2,
        at('The club designed a card for its members. The design says where the name goes and where the number goes.', 'El club diseñó un carné para sus socios. El diseño dice dónde va el nombre y dónde va el número.', { design: P.B(40, 50, 220, 80, ['The design', 'El diseño'], '', ['name, number', 'nombre, número']), list: P.B(380, 50, 220, 80, ['The list', 'La lista'], '', 'Ana, 7') }),
        at('The list has the data of Ana. But nobody took the design to the printer, and today she is asked for her card at the door.', 'La lista tiene los datos de Ana. Pero nadie llevó el diseño a la imprenta, y hoy en la puerta le piden el carné.', { door: P.X(320, 160, ['at the door: your card, please', 'en la puerta: el carné, por favor'], 'dim'), ...P.Q(['What does Ana show?', '¿Qué muestra Ana?'], 'hot', 200) }),
        at('Nothing: there is a design and there is data, but no card. The design is the annotated class, and taking it to the printer is registering it.', 'Nada: hay un diseño y hay datos, pero ningún carné. El diseño es la clase anotada, y llevarlo a la imprenta es registrarla.', { design: P.B(40, 50, 220, 80, ['The design', 'El diseño'], 'dim', ['name, number', 'nombre, número']), list: P.B(380, 50, 220, 80, ['The list', 'La lista'], 'dim', 'Ana, 7'), ...P.Q(['a design is not a card', 'un diseño no es un carné'], 'ok', 200) }),
      ),
    ),
  ],
}));

/* 06 External properties: the code has the key and the value lives outside. The Environment looks for
   the key in a pile of sources, from the top, and the first one that has it wins; @Value passes the value
   to the bean when it is created. */
SPRING_LESSON('external-properties', ({ B, M, F, Q, T, I, tip, at, P, svg, box, label, arrow, fig }) => ({
  intro: B('Take out of the code what changes from one place to another, and decide who has the last word.', 'Sacá del código lo que cambia de un lugar a otro, y decidí quién tiene la última palabra.'),

  scenes: [
    F(
      B('The code has the key; the file, the value', 'El código tiene la clave; el archivo, el valor'),
      [
        M('The monthly fee changes, and the code should not change with it. The recipe has only the key, `fee.amount`; the number is in a file, `club.properties`. A key with its value is a property.', 'La cuota mensual cambia, y el código no debería cambiar con ella. En la receta está solo la clave, `fee.amount`; el número está en un archivo, `club.properties`. Una clave con su valor es una propiedad.', { mark: ['config:5', 'file:1'], at: 'file' }),
        M('`@PropertySource` names the file. At startup, Spring puts it in the `Environment`, the object of the context that you ask for a value by its key.', '`@PropertySource` nombra el archivo. Al arrancar, Spring lo pone en el `Environment`, el objeto del contexto al que se le pide un valor por su clave.', { go: ['club.properties', 'file', 'slot-file', 'orange'], add: [['card', 440, 154, 245, 54, 'club.properties', 'fee.amount=20', 'orange']], mark: ['config:1'], at: 'slot-file' }),
        M('To create `feeService` the container needs an amount. `@Value` says which key to look for, and the `Environment` answers 20.', 'Para crear `feeService`, el contenedor necesita un importe. `@Value` dice qué clave buscar, y el `Environment` contesta 20.', { go: ['20', 'slot-file', 'slot-fee', 'green'], add: [['inject', 562, 224, 562, 287, '20']], mark: ['config:5'], at: 'slot-fee' }),
        M('Nobody defined `fee.currency`. Its key brings a default after the colon, `EUR`, and that is what the bean receives.', 'Nadie definió `fee.currency`. Su clave trae un valor por defecto después de los dos puntos, `EUR`, y eso es lo que recibe el bean.', { go: ['EUR', 'config:6', 'slot-fee', 'orange'], add: [['bean', 'fee', 440, 290, 245, 'feeService', '20 EUR']], mark: ['config:6'], at: 'fee' }),
      ],
      B('The bean receives the value when it is created, and keeps it. If the source changes later, the bean does not find out.', 'El bean recibe el valor cuando se crea, y se queda con ese. Si la fuente cambia después, el bean no se entera.'),
    ),
    F(
      B('A pile that is read from the top', 'Una pila que se lee desde arriba'),
      [
        M('The file is not alone. The `Environment` keeps its sources in a pile, and two are always there: the system properties of Java and the environment variables of the machine. The file goes below them.', 'El archivo no está solo. El `Environment` guarda sus fuentes en una pila, y dos están siempre: las propiedades del sistema de Java y las variables de entorno de la máquina. El archivo va debajo de ellas.', { mark: ['sys', 'env', 'file'], at: 'env' }),
        M('This time somebody starts the program with `-Dfee.amount=25`. That creates a system property, so the same key is now in two trays.', 'Esta vez alguien arranca el programa con `-Dfee.amount=25`. Eso crea una propiedad del sistema, así que ahora la misma clave está en dos bandejas.', { go: ['fee.amount=25', 'start:1', 'sys:1', 'orange'], mark: ['start:1', 'sys:1', 'file:1'], at: 'sys' }),
        M('The container needs `fee.amount`. The `Environment` begins at the top, finds it in the first tray and stops looking.', 'El contenedor necesita `fee.amount`. El `Environment` empieza por arriba, la encuentra en la primera bandeja y deja de buscar.', { go: ['fee.amount', 'slot-fee', 'sys:1', 'blue'], mark: ['sys:1'], at: 'sys' }),
        M('The bean receives 25. The file still says 20: nobody changed it, and nobody read that line.', 'El bean recibe 25. El archivo sigue diciendo 20: nadie lo cambió, y nadie leyó esa línea.', { go: ['25', 'sys:1', 'slot-fee', 'green'], add: [['bean', 'fee', 437, 360, 220, 'feeService', '25 EUR'], ['inject', 547, 308, 547, 357, '25']], mark: ['sys:1'], at: 'fee' }),
      ],
      B('The value on top hides the one below; they are not added or mixed. It is decided key by key: what is only in the file still comes from the file.', 'El valor de arriba tapa al de abajo; no se suman ni se mezclan. Se decide clave por clave: lo que está solo en el archivo sigue saliendo del archivo.'),
    ),
    F(
      B('A key that nobody has', 'Una clave que no tiene nadie'),
      [
        M('Each court has a sign, and its recipe asks for `${court.name}`. The search goes through the whole pile and finds nothing, and this time there is no default.', 'Cada cancha tiene un cartel, y su receta pide `${court.name}`. La búsqueda recorre toda la pila y no encuentra nada, y esta vez no hay valor por defecto.', { mark: ['sign:3'], at: 'sign' }),
        M('By itself, Spring does not complain: it leaves the text as it is written. The context starts, and the sign of the court says `${court.name}`.', 'Por su cuenta, Spring no se queja: deja el texto como está escrito. El contexto arranca, y el cartel de la cancha dice `${court.name}`.', { go: ['${court.name}', 'sign:3', 'slot-sign', 'red'], add: [['bean', 'lenient', 440, 134, 245, 'courtSign', '${court.name}']], at: 'lenient' }),
        M('If you want to find out, declare one more bean: a `PropertySourcesPlaceholderConfigurer`. It looks in the same `Environment`, but it requires each key to have a value.', 'Si te querés enterar, declará un bean más: un `PropertySourcesPlaceholderConfigurer`. Busca en el mismo `Environment`, pero exige que cada clave tenga un valor.', { go: ['configurer', 'strict:2', 'slot-strict', 'blue'], mark: ['strict:1', 'strict:2'], at: 'strict' }),
        M('With it, the same missing key stops the startup, and the message says which one it is.', 'Con él, la misma clave que falta frena el arranque, y el mensaje dice cuál es.', { go: ['court.name', 'slot-strict', [560, 404], 'red'], add: [['cross', 663, 304, 9], ['card', 395, 372, 330, 64, 'Could not resolve placeholder', '\'court.name\' in value "${court.name}"', 'red']], at: [560, 404] }),
      ],
      B('The configurer is not needed for `${...}` to work: without it you already had the 20 of the file. What it adds here is that a missing key is an error. Spring Boot already brings that bean: there, a missing key does stop the startup.', 'El configurer no hace falta para que `${...}` funcione: sin él ya tenías el 20 del archivo. Lo que agrega acá es que una clave que falta sea un error. Spring Boot ya trae ese bean: ahí, una clave que falta sí frena el arranque.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('EXTERNAL PROPERTIES', 'PROPIEDADES EXTERNAS');

    if (step === 0) {
      let s = k.heading(title, t('The key is in the code; the value, outside.', 'La clave está en el código; el valor, afuera.')) + k.moment('start');
      s += k.container('container', 400, 108, 325, 258);
      s += k.code('config', 35, 96, 330, 'ClubConfig.java', ['@PropertySource("classpath:club.properties")', 'class ClubConfig {', '  @Bean', '  FeeService feeService(', '      @Value("${fee.amount}") int amount,', '      @Value("${fee.currency:EUR}")', '      String currency) { ... }', '}'], {
        size: 11.5,
        info: t('The configuration class, shortened: the lab shows it whole.', 'La clase de configuración, abreviada: el laboratorio la muestra entera.'),
        lines: {
          1: t('Which file to add to the Environment. classpath: means among the files of the program.', 'Qué archivo sumar al Environment. classpath: quiere decir entre los archivos del programa.'),
          5: t('The key between ${ and }. The text 20 of the file arrives as an int.', 'La clave entre ${ y }. El texto 20 del archivo llega como un int.'),
          6: t('After the colon goes the default, for when no source has the key.', 'Después de los dos puntos va el valor por defecto, para cuando ninguna fuente tiene la clave.'),
        },
      });
      s += k.code('file', 35, 292, 330, 'club.properties', ['fee.amount=20'], { info: t('A text file: a key and its value on each line.', 'Un archivo de texto: una clave y su valor en cada línea.') });
      s += k.line(369, 180, 396, 180, C.orange);
      s += k.zone(420, 126, 285, 96, 'ENVIRONMENT', C.blue);
      s += k.bean('slot-file', 440, 154, 245, t('a source', 'una fuente'), '', { state: 'ghost', h: 54, info: t('The place of the file inside the Environment.', 'El lugar del archivo adentro del Environment.') });
      s += k.bean('slot-fee', 440, 290, 245, 'feeService', '', { state: 'ghost', info: t('The place of the bean, which needs two values to be created.', 'El lugar del bean, que necesita dos valores para crearse.') });
      return s;
    }

    if (step === 1) {
      const where = k.value('where', 'system'), touched = k.state.where !== undefined;
      const amount = { system: '25', env: '30', file: '20' }[where], y = { system: 171, env: 223, file: 275 }[where];
      const none = [[t('(no fee.amount here)', '(acá no hay fee.amount)')]];
      let s = k.heading(title, t('The first source that has the key wins.', 'Gana la primera fuente que tiene la clave.')) + k.moment('start');
      s += k.code('start', 35, 108, 290, t('how it starts', 'cómo arranca'), where === 'system' ? ['java -Dfee.amount=25 ...'] : where === 'env' ? ['FEE_AMOUNT=30', 'java ...'] : ['java ...'], {
        info: t('The line that starts the program, or the variables that the machine had by then.', 'La línea que arranca el programa, o las variables que ya tenía la máquina.'),
      });
      s += k.container('container', 365, 108, 360, 322);
      s += k.zone(375, 124, 340, 182, 'ENVIRONMENT', C.blue);
      s += k.sources(400, 149, 303, [
        { id: 'sys', name: 'systemProperties', rows: where === 'system' ? [['fee.amount', '25']] : none, mark: touched && where === 'system' ? 1 : 0, info: t('The system properties of Java: what is given with -D when starting the program. They are looked at first.', 'Las propiedades del sistema de Java: lo que se pasa con -D al arrancar el programa. Se miran primero.') },
        { id: 'env', name: 'systemEnvironment', rows: where === 'env' ? [['FEE_AMOUNT', '30']] : none, mark: touched && where === 'env' ? 1 : 0, info: t('The environment variables. The key fee.amount is also looked for as FEE_AMOUNT.', 'Las variables de entorno. La clave fee.amount se busca también como FEE_AMOUNT.') },
        { id: 'file', name: 'club.properties', rows: [['fee.amount', '20']], mark: touched && where === 'file' ? 1 : 0, info: t('The file of the annotation. It is looked at when the two above do not have the key.', 'El archivo de la anotación. Se mira cuando las dos de arriba no tienen la clave.') },
      ]);
      s += k.route([[386, 150], [386, y], [398, y]], C.blue);
      if (touched) {
        s += k.bean('fee', 437, 360, 220, 'feeService', `${amount} EUR`, { info: t('It received one value, and does not know which tray it came from.', 'Recibió un valor, y no sabe de qué bandeja salió.') });
        s += k.inject(547, 308, 547, 357, { label: amount });
      } else {
        s += k.bean('slot-fee', 437, 360, 220, 'feeService', '', { state: 'ghost', info: t('The place of the bean, which is waiting for its value.', 'El lugar del bean, que espera su valor.') });
      }
      k.toggle('where', 'Who else has the key', 'Quién más tiene la clave', [['system', 'A system property', 'Una propiedad del sistema'], ['env', 'An environment variable', 'Una variable de entorno'], ['file', 'Only the file', 'Solo el archivo']], where);
      return s;
    }

    const key = k.value('key', 'missing'), touched = k.state.key !== undefined, given = key === 'default';
    let s = k.heading(title, given ? t('With a default, no key is missing.', 'Con un valor por defecto, no falta ninguna clave.') : t('Nobody has the key: a strange text, or an error.', 'Nadie tiene la clave: un texto raro, o un error.')) + k.moment('start');
    s += k.code('sign', 35, 96, 320, 'SignConfig', ['@Bean', 'CourtSign courtSign(', given ? '    @Value("${court.name:Court 1}")' : '    @Value("${court.name}")', '    String text) { ... }'], {
      mark: given ? [3] : [],
      info: t('The recipe of the sign. The two contexts have this method.', 'La receta del cartel. Los dos contextos tienen este método.'),
      lines: { 3: given ? t('With a default after the colon.', 'Con un valor por defecto después de los dos puntos.') : t('No source has this key, and there is no default.', 'Ninguna fuente tiene esta clave, y no hay valor por defecto.') },
    });
    s += k.code('strict', 35, 254, 320, t('and one bean more', 'y un bean más'), ['@Bean', 'static PropertySourcesPlaceholderConfigurer', '    configurer() { ... }'], {
      size: 11,
      info: t('Only the second context has this bean.', 'Solo el segundo contexto tiene este bean.'),
    });
    s += k.line(359, 162, 391, 162, C.orange) + k.line(359, 304, 391, 304, C.orange);
    s += k.container('container', 395, 108, 330, 102, 'ApplicationContext', { info: t('A context with only the recipe of the sign.', 'Un contexto con la receta del cartel, y nada más.') });
    s += touched
      ? k.bean('lenient', 440, 134, 245, 'courtSign', given ? 'Court 1' : '${court.name}', { info: given ? t('It received the default.', 'Recibió el valor por defecto.') : t('It received the text of the annotation, unchanged.', 'Recibió el texto de la anotación, sin cambios.') })
      : k.bean('slot-sign', 440, 134, 245, 'courtSign', '', { state: 'ghost', info: t('The place of the sign.', 'El lugar del cartel.') });
    s += k.container('container2', 395, 254, 330, 98, t('with the configurer', 'con el configurer'), given ? { info: t('The context with the configurer: it started.', 'El contexto con el configurer: arrancó.') } : { state: 'off', info: touched ? t('The context with the configurer: it did not start.', 'El contexto con el configurer: no arrancó.') : t('The context with the configurer: it has not started yet.', 'El contexto con el configurer: todavía no arrancó.') });
    s += given
      ? k.bean('strictSign', 440, 278, 245, 'courtSign', 'Court 1', { info: t('The configurer accepts the default too.', 'El configurer también acepta el valor por defecto.') })
      : k.bean('slot-strict', 440, 278, 245, 'courtSign', '', { state: touched ? 'gone' : 'ghost', info: touched ? t('This bean was not created.', 'Este bean no se llegó a crear.') : t('The place of the other sign.', 'El lugar del otro cartel.') });
    if (touched && !given) s += k.output('out', 395, 372, 330, 'TERMINAL', ["Could not resolve placeholder 'court.name'", 'in value "${court.name}"'], { info: t('The message of the startup that failed.', 'El mensaje del arranque que falló.') });
    k.toggle('key', 'The key', 'La clave', [['missing', '${court.name}', '${court.name}'], ['default', '${court.name:Court 1}', '${court.name:Court 1}']], key);
    return s;
  },

  experiment: B('In the second scene, move the key to an environment variable, and then leave it only in the file. In the third one, add a default.', 'En la segunda escena, pasá la clave a una variable de entorno, y después dejala solo en el archivo. En la tercera, agregá un valor por defecto.'),

  lab: [
    {
      title: B('A value from a file', 'Un valor desde un archivo'),
      text: B('Open `ClubConfig` and `club.properties`. The recipe of `feeService` asks for two keys, and the file has only one. The experiment prints what `feeService` received and asks the `Environment` for the other key.', 'Abrí `ClubConfig` y `club.properties`. La receta de `feeService` pide dos claves, y el archivo tiene una sola. El experimento imprime lo que recibió `feeService` y le pide la otra clave al `Environment`.'),
      open: ['ClubConfig.java', 'club.properties', 'FeeService.java'],
      predict: B('What will the fee say: with which amount, and in which currency?', '¿Qué va a decir la cuota: qué importe, y en qué moneda?'),
      scene: 0,
      run: 'fromFile',
      see: [T('The 20 of the file and the `EUR` of the default. The `Environment` does not have the currency, and there is no `PropertySourcesPlaceholderConfigurer`.', 'El 20 del archivo y el `EUR` del valor por defecto. El `Environment` no tiene la moneda, y no hay ningún `PropertySourcesPlaceholderConfigurer`.', 'Monthly fee: 20 EUR', 'fee.currency in the Environment: null', 'Configurers in the context: 0')],
      why: B('`@PropertySource` added the file to the `Environment`, and the container looked there for each `${...}`. The default is written in the annotation: it is not one more property.', '`@PropertySource` sumó el archivo al `Environment`, y el contenedor buscó ahí cada `${...}`. El valor por defecto está escrito en la anotación: no es una propiedad más.'),
      limit: B('In the file, 20 is a text. It arrived as an `int` because the parameter asks for one and Spring knows how to convert it.', 'En el archivo, 20 es un texto. Llegó como un `int` porque el parámetro pide uno y Spring sabe convertirlo.'),
      change: {
        text: B('In `ClubConfig`, write the name of the file wrong: `classpath:clubs.properties`. Run it again.', 'En `ClubConfig`, escribí mal el nombre del archivo: `classpath:clubs.properties`. Volvé a correr.'),
        result: B('It ends with `FAILED`: the context does not start, and the message ends by saying that `clubs.properties` does not exist. With `ignoreResourceNotFound = true` in the annotation, you tell Spring that the file is optional.', 'Termina con `FAILED`: el contexto no arranca, y el mensaje termina diciendo que `clubs.properties` no existe. Con `ignoreResourceNotFound = true` en la anotación, le decís a Spring que el archivo es opcional.'),
        covered: 'missingFile',
      },
    },
    {
      title: B('The pile, from the top', 'La pila, desde arriba'),
      text: B('The method `pile`, near the end of the test class, goes through the sources of the `Environment` in their order and asks each one for `fee.amount`.', 'El método `pile`, cerca del final de la clase de test, recorre las fuentes del `Environment` en su orden y le pide `fee.amount` a cada una.'),
      open: ['ExternalPropertiesTest.java'],
      predict: B('How many sources will there be, and in which place is the file?', '¿Cuántas fuentes va a haber, y en qué lugar está el archivo?'),
      scene: 1,
      run: 'searchOrder',
      see: [T('Three, and the file is the last one. The two above do not have the key.', 'Tres, y el archivo es la última. Las dos de arriba no tienen la clave.', 'systemProperties: null', 'systemEnvironment: null', 'class path resource [club.properties]: 20')],
      why: B('The `Environment` of an application like this one starts with those two sources, the system properties and the environment variables, in that order. What `@PropertySource` adds goes after them.', 'El `Environment` de una aplicación como esta empieza con esas dos fuentes, las propiedades del sistema y las variables de entorno, en ese orden. Lo que suma `@PropertySource` va después.'),
      limit: B('In a web application the pile does not start there: Spring adds more sources on top of those two.', 'En una aplicación web la pila no empieza ahí: Spring suma más fuentes arriba de esas dos.'),
    },
    {
      title: B('The same key, higher up', 'La misma clave, más arriba'),
      text: B('Before starting the context, the experiment sets a system property. It has the effect of starting the program with `-Dfee.amount=25`. The file is not touched.', 'Antes de arrancar el contexto, el experimento define una propiedad del sistema. Tiene el efecto de arrancar el programa con `-Dfee.amount=25`. El archivo no se toca.'),
      open: ['ExternalPropertiesTest.java', 'club.properties'],
      predict: B('Two sources have the key. Which value will the bean receive?', 'Dos fuentes tienen la clave. ¿Qué valor va a recibir el bean?'),
      scene: 1,
      run: 'systemPropertyWins',
      see: [T('The two values are in the pile, and the bean received the one on top.', 'Los dos valores están en la pila, y el bean recibió el de arriba.', 'systemProperties: 25', 'systemEnvironment: null', 'class path resource [club.properties]: 20', 'Monthly fee: 25 EUR')],
      why: B('The search goes from top to bottom and ends at the first source that has the key. That is how you change a value for one run, without opening the file.', 'La búsqueda va de arriba hacia abajo y termina en la primera fuente que tiene la clave. Así se cambia un valor para una sola corrida, sin abrir el archivo.'),
      limit: B('A system property belongs to the whole program, not to one context. That is why the test class removes it after each experiment.', 'Una propiedad del sistema es de todo el programa, no de un contexto. Por eso la clase de test la borra después de cada experimento.'),
      change: {
        text: B('In this experiment, move the line of `System.setProperty` to the first line inside the `try`, when the context has already started. Run it again.', 'En este experimento, mové la línea de `System.setProperty` a la primera línea adentro del `try`, cuando el contexto ya arrancó. Volvé a correr.'),
        result: B('The pile already says 25, but the fee is still 20, and it ends with `FAILED`. The bean received its value when it was created, and nobody gives it another one.', 'La pila ya dice 25, pero la cuota sigue en 20, y termina con `FAILED`. El bean recibió su valor cuando se creó, y nadie le da otro.'),
        covered: 'afterStart',
      },
    },
    {
      title: B('With an environment variable', 'Con una variable de entorno'),
      text: B('Java cannot change its own environment variables. So this experiment puts in the place of `systemEnvironment` a source of the same class, with one variable, `FEE_AMOUNT`, and then starts the context.', 'Java no puede cambiar sus propias variables de entorno. Entonces este experimento pone en el lugar de `systemEnvironment` una fuente de la misma clase, con una sola variable, `FEE_AMOUNT`, y después arranca el contexto.'),
      open: ['ExternalPropertiesTest.java'],
      predict: B('The recipe asks for `fee.amount` and the variable is called `FEE_AMOUNT`. Will it find it?', 'La receta pide `fee.amount` y la variable se llama `FEE_AMOUNT`. ¿La va a encontrar?'),
      scene: 1,
      run: 'environmentVariable',
      see: [T('It finds it, and it wins over the file.', 'La encuentra, y le gana al archivo.', 'systemProperties: null', 'systemEnvironment: 30', 'class path resource [club.properties]: 20', 'Monthly fee: 30 EUR')],
      why: B('Many terminals do not accept a dot in the name of a variable. That is why this source also looks for the key in capitals and with an underscore instead of the dot.', 'Muchas terminales no aceptan un punto en el nombre de una variable. Por eso esta fuente busca la clave también en mayúsculas y con guion bajo en lugar del punto.'),
      limit: B('Only this source does that. In the file, `FEE_AMOUNT=30` would be another key.', 'Eso lo hace solo esta fuente. En el archivo, `FEE_AMOUNT=30` sería otra clave.'),
    },
    {
      title: B('Two files with the same key', 'Dos archivos con la misma clave'),
      text: B('`TwoFilesConfig`, in the test class, has two annotations: first `club.properties` and then `summer.properties`. Both files say how much the fee is.', '`TwoFilesConfig`, en la clase de test, tiene dos anotaciones: primero `club.properties` y después `summer.properties`. Los dos archivos dicen cuánto es la cuota.'),
      open: ['ExternalPropertiesTest.java', 'summer.properties'],
      predict: B('Which one goes on top: the first one that is declared, or the last one?', '¿Cuál queda arriba: el primero que se declara, o el último?'),
      scene: 1,
      run: 'twoFiles',
      see: [T('The last one, and that is why the answer is 15.', 'El último, y por eso la respuesta es 15.', 'systemProperties: null', 'systemEnvironment: null', 'class path resource [summer.properties]: 15', 'class path resource [club.properties]: 20', 'The Environment answers: 15')],
      why: B('Each file that is added goes on top of the files that were there. Both stay below the two sources of the system.', 'Cada archivo que se suma va arriba de los archivos que ya estaban. Los dos quedan debajo de las dos fuentes del sistema.'),
      limit: B('Here the order is in view, in one class. When the annotations are in several classes, it depends on the order in which Spring reads them, and it is harder to follow.', 'Acá el orden está a la vista, en una clase. Cuando las anotaciones están en varias clases, depende del orden en que Spring las lee, y es más difícil de seguir.'),
    },
    {
      title: B('A key that nobody defined', 'Una clave que nadie definió'),
      text: B('`SignConfig`, in the test class, asks for `${court.name}`. That key is in no source, and the annotation has no default.', '`SignConfig`, en la clase de test, pide `${court.name}`. Esa clave no está en ninguna fuente, y la anotación no trae un valor por defecto.'),
      open: ['ExternalPropertiesTest.java', 'CourtSign.java'],
      predict: B('An error at startup, a `null`, or something else?', '¿Un error al arrancar, un `null`, u otra cosa?'),
      scene: 2,
      run: 'missingProperty',
      see: [T('The context started, and the sign has the text of the annotation.', 'El contexto arrancó, y el cartel tiene el texto de la anotación.', 'The sign says: ${court.name}')],
      why: B('When nobody declares another thing, Spring resolves `${...}` in a lenient way: if it does not find the key, it leaves the text as it was. For a parameter of type `String`, that text is as good as any other.', 'Cuando nadie declara otra cosa, Spring resuelve `${...}` de manera permisiva: si no encuentra la clave, deja el texto como estaba. Para un parámetro `String`, ese texto es tan bueno como cualquier otro.'),
      limit: B('This holds for a context without Spring Boot, like this one. And it is not that Spring accepts anything: with another type, the same text can make the startup fail for another reason. Try it with the change below.', 'Esto vale para un contexto sin Spring Boot, como este. Y no es que Spring acepte cualquier cosa: con otro tipo, el mismo texto puede hacer fallar el arranque por otra razón. Probalo con el cambio de abajo.'),
      change: {
        text: B('In `SignConfig`, ask for `int text` instead of `String text`, and return `new CourtSign("Court " + text)`. Run it again.', 'En `SignConfig`, pedí `int text` en lugar de `String text`, y devolvé `new CourtSign("Court " + text)`. Volvé a correr.'),
        result: B('It ends with `FAILED`: a `NumberFormatException`, because `${court.name}` is not a number. The message talks about converting, not about a missing key.', 'Termina con `FAILED`: una `NumberFormatException`, porque `${court.name}` no es un número. El mensaje habla de convertir, no de una clave que falta.'),
        covered: 'missingNumber',
      },
    },
    {
      title: B('Let the missing key be an error', 'Que la clave que falta sea un error'),
      text: B('`StrictSignConfig` has the same method for the sign and one bean more, a `PropertySourcesPlaceholderConfigurer`. The experiment tries to start a context with it.', '`StrictSignConfig` tiene el mismo método para el cartel y un bean más, un `PropertySourcesPlaceholderConfigurer`. El experimento intenta arrancar un contexto con ella.'),
      open: ['ExternalPropertiesTest.java'],
      predict: B('What will be different, if the key is still missing?', '¿Qué va a ser distinto, si la clave sigue faltando?'),
      scene: 2,
      run: 'strictConfigurer',
      see: [T('The context does not start, and the message names the key.', 'El contexto no arranca, y el mensaje nombra la clave.', 'Could not resolve placeholder \'court.name\' in value "${court.name}"')],
      why: B('A `${...}` in a text is what Spring calls a placeholder. This bean replaces them before the others are created, with the values of the `Environment`, and does not accept one without a value.', 'Un `${...}` en un texto es lo que Spring llama un placeholder. Este bean los reemplaza antes de que se creen los demás, con los valores del `Environment`, y no acepta uno sin valor.'),
      limit: B('It does its work very early. That is why its method is `static`: the container can call it without creating the configuration class first. In an application with Spring Boot you do not declare it: Boot already brings it, and a missing key stops the startup.', 'Hace su trabajo muy temprano. Por eso su método es `static`: el contenedor lo puede llamar sin crear antes la clase de configuración. En una aplicación con Spring Boot no lo declarás: Boot ya lo trae, y una clave que falta frena el arranque.'),
      change: {
        text: B('In `StrictSignConfig`, give the key a default: `${court.name:Court 1}`. Run it again.', 'En `StrictSignConfig`, dale a la clave un valor por defecto: `${court.name:Court 1}`. Volvé a correr.'),
        result: B('Now the context starts, and the sign would say `Court 1`. The experiment ends with `FAILED` because it expected an error that did not happen.', 'Ahora el contexto arranca, y el cartel diría `Court 1`. El experimento termina con `FAILED` porque esperaba un error que no ocurrió.'),
        covered: 'strictWithDefault',
      },
    },
  ],

  takeaway: B(
    'The code has the key and the value lives outside. The `Environment` looks for it in a pile of sources, from the top: system properties, environment variables and then your files. The first one that has it wins. `@Value` passes it to the bean when it is created, and a default covers the key that nobody has.',
    'El código tiene la clave y el valor vive afuera. El `Environment` lo busca en una pila de fuentes, desde arriba: propiedades del sistema, variables de entorno y después tus archivos. Gana la primera que lo tiene. `@Value` se lo pasa al bean cuando se crea, y un valor por defecto cubre lo que falta.',
  ),

  source: ['Spring Framework 5.3 · PropertySource Abstraction', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-property-source-abstraction'],

  terms: [
    {
      id: 'property',
      short: B('A key with its value, both written as text and outside the code: `fee.amount=20`.', 'Una clave con su valor, los dos escritos como texto y afuera del código: `fee.amount=20`.'),
      more: B('A system property is one that the Java program receives when it starts, with `-D`, or that the code sets with `System.setProperty`.', 'Una propiedad del sistema es la que el programa Java recibe al arrancar, con `-D`, o la que define el código con `System.setProperty`.'),
      match: { en: ['property', 'properties', 'system property', 'system properties'], es: ['propiedad', 'propiedades', 'propiedad del sistema', 'propiedades del sistema'] },
      see: ['property-source', 'environment', 'value'],
      scene: 0,
    },
    {
      id: 'environment',
      short: B('The object of the context that you ask for a property by its key. It looks for it in its sources, in order.', 'El objeto del contexto al que se le pide una propiedad por su clave. La busca en sus fuentes, en orden.'),
      more: B('The context has it from the beginning, with two sources, the system properties and the environment variables; in a web application it has more. It answers `null` when no source has the key.', 'El contexto lo tiene desde el principio, con dos fuentes, las propiedades del sistema y las variables de entorno; en una aplicación web tiene más. Contesta `null` cuando ninguna fuente tiene la clave.'),
      match: { en: ['Environment'], es: ['Environment'] },
      see: ['property-source', 'property', 'application-context'],
      scene: 1,
    },
    {
      id: 'property-source',
      short: B('A place from which the `Environment` takes properties: a file, the system properties or the environment variables.', 'Un lugar del que el `Environment` saca propiedades: un archivo, las propiedades del sistema o las variables de entorno.'),
      more: B('The annotation `@PropertySource` adds a file as one more source, below those of the system. With two files, the last one that is declared goes above the other.', 'La anotación `@PropertySource` suma un archivo como una fuente más, debajo de las del sistema. Con dos archivos, el último que se declara va arriba del otro.'),
      match: { en: ['property source', 'property sources', '@PropertySource'], es: ['fuente de propiedades', 'fuentes de propiedades', '@PropertySource'] },
      see: ['environment', 'property'],
      figure: fig((t) => svg(360, 124,
        label(8, 16, t('It is looked for from the top', 'Se busca desde arriba'), 'gl-s') +
        box(34, 24, 190, 26, 'systemProperties') + box(34, 56, 190, 26, 'systemEnvironment: 30', 'gl-hot') + box(34, 88, 190, 26, 'club.properties: 20') +
        arrow(18, 26, 18, 80) + arrow(226, 69, 288, 69, 'gl-ok') + box(290, 56, 62, 26, [['30', 'gl-b']]),
      ), B('The first source does not have the key; the second one does, and the search ends there.', 'La primera fuente no tiene la clave; la segunda sí, y la búsqueda termina ahí.')),
    },
    {
      id: 'value',
      short: B('The annotation that says which value a parameter or a field receives. With `${fee.amount}`, the one of that property.', 'La anotación que dice qué valor recibe un parámetro o un campo. Con `${fee.amount}`, el de esa propiedad.'),
      more: B('The value arrives when the bean is created, converted to the type that was asked for. After a colon goes a default: `${fee.currency:EUR}`.', 'El valor llega cuando se crea el bean, convertido al tipo que se pidió. Después de dos puntos va un valor por defecto: `${fee.currency:EUR}`.'),
      match: { en: ['@Value'], es: ['@Value'] },
      see: ['property', 'environment', 'placeholder'],
      scene: 0,
    },
    {
      id: 'placeholder',
      term: B('Placeholder', 'Placeholder'),
      short: B('A `${key}` inside a text, which Spring replaces with the value of that property.', 'Un `${clave}` adentro de un texto, que Spring reemplaza por el valor de esa propiedad.'),
      more: B('If no source has the key and there is no default, the text stays as it is, unless the context has a `PropertySourcesPlaceholderConfigurer`: then the startup fails.', 'Si ninguna fuente tiene la clave y no hay valor por defecto, el texto queda como está, salvo que el contexto tenga un `PropertySourcesPlaceholderConfigurer`: ahí falla el arranque.'),
      match: { en: ['placeholder', 'placeholders'], es: ['placeholder', 'placeholders'] },
      see: ['value', 'placeholder-configurer'],
      scene: 2,
    },
    {
      id: 'placeholder-configurer',
      term: B('PropertySourcesPlaceholderConfigurer', 'PropertySourcesPlaceholderConfigurer'),
      short: B('A bean that replaces each `${...}` with the value of the `Environment`, and stops the startup if one has no value.', 'Un bean que reemplaza cada `${...}` por el valor del `Environment`, y frena el arranque si alguno no tiene valor.'),
      more: B('`${...}` also works without it. It is declared to be strict with missing keys, or to change how a placeholder is written. Its `@Bean` method is `static`. Spring Boot already brings one.', '`${...}` también funciona sin él. Se lo declara para ser estricto con las claves que faltan, o para cambiar cómo se escribe un placeholder. Su método `@Bean` es `static`. Spring Boot ya trae uno.'),
      match: { en: ['PropertySourcesPlaceholderConfigurer'], es: ['PropertySourcesPlaceholderConfigurer'] },
      see: ['placeholder', 'environment'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('`club.properties` says `fee.amount=20`, and the program was started with `-Dfee.amount=25`. What does a parameter with `@Value("${fee.amount}")` receive?', '`club.properties` dice `fee.amount=20`, y el programa se arrancó con `-Dfee.amount=25`. ¿Qué recibe un parámetro con `@Value("${fee.amount}")`?'),
      [
        B('25, because that source is looked at first', '25, porque esa fuente se mira primero'),
        B('20, because the configuration names that file', '20, porque la configuración nombra ese archivo'),
        B('20, because the file is read later and replaces it', '20, porque el archivo se lee después y la reemplaza'),
      ],
      0,
      B('The `Environment` looks from the top, and the system properties are above the files. The search ends at the first source that has the key.', 'El `Environment` busca desde arriba, y las propiedades del sistema están arriba de los archivos. La búsqueda termina en la primera fuente que tiene la clave.'),
      [
        null,
        B('The configuration class adds the file to the pile, but `@Value` does not say from which source to take the key.', 'La clase de configuración suma el archivo a la pila, pero `@Value` no dice de qué fuente sacar la clave.'),
        B('Nothing is replaced: in `systemPropertyWins` both values were in the pile. What counts is the place, not which one was loaded last.', 'No se reemplaza nada: en `systemPropertyWins` estaban los dos valores en la pila. Cuenta el lugar, no cuál se cargó último.'),
      ],
      tip(
        2,
        at('In the office of the club there is a pile of papers. Whoever answers the phone reads it from the top.', 'En la secretaría del club hay una pila de papeles. Quien atiende el teléfono la lee desde arriba.', { s1: P.B(190, 14, 260, 44, ['Note of today', 'Nota de hoy'], '', ['the pool closes at 18', 'la pileta cierra a las 18']), s2: P.B(190, 64, 260, 44, ['Notice of the bar', 'Aviso de la cantina'], '', ['nothing about the pool', 'nada de la pileta']), s3: P.B(190, 114, 260, 44, ['Rules of the club', 'Reglamento del club'], '', ['the pool closes at 22', 'la pileta cierra a las 22']) }),
        at('A member calls and asks at what time the pool closes. Two of the papers say it, and they do not agree.', 'Llama un socio y pregunta a qué hora cierra la pileta. Dos de los papeles lo dicen, y no coinciden.', { a: P.A(150, 20, 150, 152, 'hot'), ...P.Q(['What does the member hear?', '¿Qué le contestan al socio?'], 'hot', 200) }),
        at('At 18. The rules still say 22, but nobody got that far. The note is the system property, and the rules are the file.', 'A las 18. El reglamento sigue diciendo 22, pero nadie llegó hasta ahí. La nota es la propiedad del sistema, y el reglamento es el archivo.', { a: P.A(150, 20, 150, 50, 'ok'), s1: P.B(190, 14, 260, 44, ['Note of today', 'Nota de hoy'], 'ok', ['the pool closes at 18', 'la pileta cierra a las 18']), s2: P.B(190, 64, 260, 44, ['Notice of the bar', 'Aviso de la cantina'], 'dim', ['nothing about the pool', 'nada de la pileta']), s3: P.B(190, 114, 260, 44, ['Rules of the club', 'Reglamento del club'], 'dim', ['the pool closes at 22', 'la pileta cierra a las 22']), ...P.Q(['the first one that says it', 'el primero que lo dice'], 'ok', 200) }),
      ),
    ),
    Q(
      B('In a context without Spring Boot, a `String` parameter has `@Value("${court.name}")`. No source has that key, and nobody declared a `PropertySourcesPlaceholderConfigurer`. What happens at startup?', 'En un contexto sin Spring Boot, un parámetro `String` tiene `@Value("${court.name}")`. Ninguna fuente tiene esa clave, y nadie declaró un `PropertySourcesPlaceholderConfigurer`. ¿Qué pasa al arrancar?'),
      [
        B('It does not start, and the message names the missing key', 'No arranca, y el mensaje nombra la clave que falta'),
        B('It starts, and the value is the text `${court.name}`', 'Arranca, y el valor es el texto `${court.name}`'),
        B('It starts, and the value that arrives there is `null`', 'Arranca, y el valor que llega ahí es un `null`'),
      ],
      1,
      B('Without that bean, Spring is lenient: a `${...}` that it cannot resolve stays as it is written. To make it an error, declare the configurer; to avoid it, write a default.', 'Sin ese bean, Spring es permisivo: un `${...}` que no puede resolver queda como está escrito. Para que sea un error, declará el configurer; para evitarlo, escribí un valor por defecto.'),
      [
        B('That is what `strictConfigurer` showed, and there the context had one bean more. Here nobody declared it.', 'Eso es lo que mostró `strictConfigurer`, y ahí el contexto tenía un bean más. Acá nadie lo declaró.'),
        null,
        B('`null` is what `getProperty` answers when you ask the `Environment`. `@Value` starts from a text, and that text is not lost.', '`null` es lo que contesta `getProperty` si le preguntás al `Environment`. `@Value` parte de un texto, y ese texto no se pierde.'),
      ],
      tip(
        2,
        at('The club prints letters from a model that says "Dear NAME". A list says who each one is, and the letter of member 1 comes out like this.', 'El club imprime cartas con un modelo que dice "Hola, NOMBRE". Una lista dice quién es cada uno, y la carta del socio 1 sale así.', { model: P.B(30, 30, 170, 130, ['Dear NAME', 'Hola, NOMBRE'], '', ['the model', 'el modelo']), l1: P.X(298, 45, ['list, 1: Ana', 'lista, 1: Ana']), a1: P.A(208, 55, 390, 55), c1: P.B(400, 30, 200, 50, ['Dear Ana', 'Hola, Ana'], 'ok') }),
        at('Member 7 is not on the list. The printer changes what it finds, and nobody told it to stop.', 'El socio 7 no está en la lista. La impresora cambia lo que encuentra, y nadie le dijo que frenara.', { a2: P.A(208, 135, 390, 135, 'hot'), l2: P.X(298, 125, ['list, 7: nobody', 'lista, 7: nadie']), c2: P.B(400, 110, 200, 50, '?', 'hot'), ...P.Q(['What does the letter of member 7 say?', '¿Qué dice la carta del socio 7?'], 'hot', 200) }),
        at('"Dear NAME", as in the model. The list is the Environment. Somebody who checks each letter before sending it, and stops everything, is the configurer.', '"Hola, NOMBRE", igual que el modelo. La lista es el Environment. Alguien que revisa cada carta antes de mandarla, y frena todo, es el configurer.', { c2: P.B(400, 110, 200, 50, ['Dear NAME', 'Hola, NOMBRE'], 'bad'), ...P.Q(['nobody complained', 'nadie se quejó'], 'ok', 200) }),
      ),
    ),
    Q(
      B('The context started and `feeService` received 20 through `@Value`. Later, the program itself sets the system property `fee.amount` to 25. Which amount does `feeService` have now?', 'El contexto arrancó y `feeService` recibió 20 por `@Value`. Más tarde, el mismo programa pone la propiedad del sistema `fee.amount` en 25. ¿Qué importe tiene ahora `feeService`?'),
      [
        B('25, because it asks the `Environment` each time', '25, porque le pregunta al `Environment` cada vez'),
        B('25, because the `Environment` tells it about the change', '25, porque el `Environment` le avisa del cambio'),
        B('20, the one that it received when it was created', '20, el que recibió cuando se creó'),
      ],
      2,
      B('`@Value` is resolved when the bean is created. The `Environment` would answer 25 from now on, but `feeService` keeps the number that was passed to its constructor.', '`@Value` se resuelve cuando se crea el bean. El `Environment` contestaría 25 de ahora en más, pero `feeService` se queda con el número que le pasaron por el constructor.'),
      [
        B('Look at `FeeService`: it keeps an `int`, and does not know that there is an `Environment`.', 'Mirá `FeeService`: guarda un `int`, y no sabe que existe un `Environment`.'),
        B('The `Environment` answers when somebody asks. It does not keep a list of who asked before.', 'El `Environment` contesta cuando le preguntan. No lleva una lista de quién preguntó antes.'),
        null,
      ],
      tip(
        2,
        at('On Monday the club prints its poster. The price of the court is copied from the blackboard of the treasurer: 8.', 'El lunes el club imprime su afiche. El precio de la cancha se copia del pizarrón del tesorero: 8.', { board: P.B(40, 60, 210, 70, ['Blackboard', 'Pizarrón'], '', ['court: 8', 'cancha: 8']), a: P.A(258, 95, 380, 95), poster: P.B(390, 60, 210, 70, ['Poster', 'Afiche'], 'ok', ['court: 8', 'cancha: 8']) }),
        at('On Thursday the treasurer erases the blackboard and writes 9. The poster is already on the wall.', 'El jueves el tesorero borra el pizarrón y escribe 9. El afiche ya está en la pared.', { board: P.B(40, 60, 210, 70, ['Blackboard', 'Pizarrón'], 'hot', ['court: 9', 'cancha: 9']), a: null, poster: P.B(390, 60, 210, 70, ['Poster', 'Afiche'], 'dim', ['court: ?', 'cancha: ?']), ...P.Q(['What does the poster say on Friday?', '¿Qué dice el afiche el viernes?'], 'hot', 190) }),
        at('Still 8: it was copied once. To say 9, another one has to be printed. The blackboard is the Environment, and the poster is the bean.', 'Sigue diciendo 8: se copió una vez. Para que diga 9 hay que imprimir otro. El pizarrón es el Environment, y el afiche es el bean.', { poster: P.B(390, 60, 210, 70, ['Poster', 'Afiche'], 'ok', ['court: 8', 'cancha: 8']), ...P.Q(['copied once, when it was made', 'copiado una vez, al hacerlo'], 'ok', 190) }),
      ),
    ),
  ],
}));

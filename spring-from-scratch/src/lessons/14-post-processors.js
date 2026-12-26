/* 14 Post processors: two places where the container lets you take part. One changes the definitions
   before there is a bean; the other receives each bean already created and can return another object. */
SPRING_LESSON('post-processors', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('The container lets you take part at two moments: when there are only definitions, and each time a bean has just been created.', 'El contenedor te deja participar en dos momentos: cuando solo hay definiciones, y cada vez que un bean está recién creado.'),

  scenes: [
    F(
      B('Change the definition, before the bean', 'Cambiar la definición, antes del bean'),
      [
        M('The container read your configuration and has two definitions. Each one says what to create and with what values. There is no bean yet.', 'El contenedor leyó tu configuración y tiene dos definiciones. Cada una dice qué crear y con qué valores. Todavía no hay ningún bean.', { mark: ['def-fee', 'def-desk'], at: 'def-fee' }),
        M('Before creating them, it calls your `BeanFactoryPostProcessor` and passes it all the definitions. This one writes a value in the definition of `feeService`.', 'Antes de crearlos, llama a tu `BeanFactoryPostProcessor` y le pasa todas las definiciones. Este escribe un valor en la de `feeService`.', { go: ['amount = 15', 'changer:5', 'def-fee', 'blue'], add: [['chip', 418, 212, 'amount = 15', 'sky']], mark: ['changer:5'], at: 'def-fee' }),
        M('Only now does it create the beans, following the definitions as they were left. `feeService` receives the 15, and not one line of its class changed.', 'Recién ahora crea los beans, siguiendo las definiciones como quedaron. `feeService` recibe el 15, y en su clase no cambió ni una línea.', { go: ['feeService', 'def-fee', 'slot-fee', 'green'], add: [['bean', 'fee', 392, 330, 155, 'feeService', 'amount = 15'], ['bean', 'desk', 555, 330, 155, 'bookingDesk', 'BookingDesk']], at: 'fee' }),
      ],
      B('It works with definitions, not with beans. If it asks for a bean with `getBean`, the container has to create it right there, and that bean misses what comes later.', 'Trabaja con definiciones, no con beans. Si pide un bean con `getBean`, el contenedor lo tiene que crear ahí mismo, y ese bean se pierde lo que viene después.'),
    ),
    F(
      B('Each bean goes through, twice', 'Cada bean pasa, dos veces'),
      [
        M('The container has just created `feeService` and given it its values, and does not keep it yet. First it passes it to a method of each `BeanPostProcessor`. Here it comes out as it went in.', 'El contenedor acaba de crear `feeService` y de darle sus valores, y todavía no lo guarda. Primero se lo pasa a un método de cada `BeanPostProcessor`. Acá sale como entró.', { go: ['feeService', 'born', 'before', 'green'], mark: ['before'], at: 'before' }),
        M('Then comes the initialization of the bean: its method `open()` runs.', 'Después viene la inicialización del bean: corre su método `open()`.', { go: ['feeService', 'before', [369, 146], 'green'], mark: ['init'], at: 'init' }),
        M('Now the second method receives it. This `BeanPostProcessor` does not return the bean that it was given: it returns another object, with yours inside.', 'Ahora lo recibe el segundo método. Este `BeanPostProcessor` no devuelve el bean que le dieron: devuelve otro objeto, con el tuyo adentro.', { go: ['feeService', 'init', 'after', 'green'], mark: ['after', 'wrapper:2'], at: 'after' }),
        M('The container keeps what the method returned. From now on, whoever asks for `feeService` gets the blue one, which passes the calls on to yours.', 'El contenedor guarda lo que devolvió el método. De acá en más, a quien pida `feeService` le toca el azul, que le pasa las llamadas al tuyo.', { go: ['RecordingFeeService', 'after', 'slot', 'blue'], add: [['ring', 'ring', 528, 134, 184, 98, 'RecordingFeeService'], ['bean', 'kept', 546, 162, 148, 'feeService', 'ClubFeeService']], at: 'ring' }),
      ],
      B('The two methods run for each bean that is created after the `BeanPostProcessor`, not for one. That is why it looks first at which one arrived, and returns the others as they are.', 'Los dos métodos corren para cada bean que se crea después del `BeanPostProcessor`, no para uno. Por eso primero mira cuál llegó, y a los demás los devuelve como están.'),
    ),
    F(
      B('Who creates the post processor', 'Quién crea al post processor'),
      [
        M('A post processor is a bean too, and `definitionLister` is one that works with definitions. As it has to run before the rest, the container creates it first.', 'Un post processor también es un bean, y `definitionLister` es uno que trabaja con definiciones. Como tiene que correr antes que el resto, el contenedor lo crea primero.', { mark: ['config:7', 'slot-lister'], at: 'slot-lister' }),
        M('But its method is not `static`: to call it, there has to be an object of the class. So the container creates `listerConfig` right there, out of its turn.', 'Pero su método no es `static`: para llamarlo, tiene que haber un objeto de la clase. Entonces el contenedor crea `listerConfig` ahí mismo, fuera de su turno.', { go: ['listerConfig', 'config:2', 'slot-early', 'red'], add: [['bean', 'early', 561, 150, 155, 'listerConfig', 'ListerConfig'], ['cross', 700, 354, 7]], mark: ['config:7'], at: 'early' }),
        M('With that object it can call the method, and there is the post processor.', 'Con ese objeto puede llamar al método, y ahí está el post processor.', { go: ['definitionLister()', 'early', 'slot-lister', 'green'], add: [['bean', 'lister', 398, 150, 155, 'definitionLister', 'DefinitionLister']], at: 'lister' }),
        M('Filling the `@Value` is the job of a `BeanPostProcessor` that Spring brings, and its turn comes later. When it arrives, `listerConfig` has already been created: `amount` stays `null`.', 'Llenar el `@Value` es trabajo de un `BeanPostProcessor` que trae Spring, y su turno viene después. Cuando llega, `listerConfig` ya está creado: `amount` queda en `null`.', { add: [['chip', 584, 210, 'amount = null', 'fail']], mark: ['values', 'config:3', 'config:4'], at: 'values' }),
      ],
      B('With `static`, the container calls the method without the object, and `listerConfig` waits its turn. In exchange, that method cannot use the fields of the class: there is no object to read them from.', 'Con `static`, el contenedor llama al método sin el objeto, y `listerConfig` espera su turno. A cambio, ese método no puede usar los campos de la clase: no hay un objeto de donde leerlos.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('TWO POST PROCESSORS', 'DOS POST PROCESSORS');
    const lane = (x, y, s) => k.txt(x, y, s, 11, C.muted, 'start', 'letter-spacing="1" font-weight="700"');

    // The definitions above, the beans below, and who changes the definitions at the left.
    if (step === 0) {
      const changer = k.value('changer', 'yes') === 'yes', touched = k.state.changer !== undefined;
      let s = k.heading(title, changer ? t('First the definition changes; then the bean is created.', 'Primero cambia la definición; después se crea el bean.') : t('Nobody touches the definition: the 10 of the class stays.', 'Nadie toca la definición: queda el 10 de la clase.')) + k.moment('start');
      s += k.container('container', 375, 108, 350, 300);
      if (changer) {
        s += k.code('changer', 35, 108, 300, 'AmountChanger.java', ['void postProcessBeanFactory(factory) {', '  factory', '    .getBeanDefinition("feeService")', '    .getPropertyValues()', '    .add("amount", 15);', '}'], {
          mark: touched ? [5] : [],
          info: t('A BeanFactoryPostProcessor, shortened. It receives factory: the container seen from inside, with all its definitions.', 'Un BeanFactoryPostProcessor, abreviado. Recibe factory, la fábrica: el contenedor visto por dentro, con todas sus definiciones.'),
          lines: {
            3: t('It asks for the definition, not for the bean.', 'Pide la definición, no el bean.'),
            5: t('When the bean is created, the container will call setAmount(15).', 'Cuando se cree el bean, el contenedor va a llamar a setAmount(15).'),
          },
        });
        s += k.line(339, 176, 388, 176, C.blue);
      }
      s += lane(392, 138, t('1 · DEFINITIONS', '1 · DEFINICIONES'));
      s += k.recipe('def-fee', 392, 148, 155, 'feeService', 'ClubFeeService', { info: t('The definition of feeService: its class, its initialization method, its values.', 'La definición de feeService: su clase, su método de inicialización, sus valores.') });
      s += k.recipe('def-desk', 555, 148, 155, 'bookingDesk', 'BookingDesk', { info: t('Another definition. This post processor does not touch it.', 'Otra definición. Este post processor no la toca.') });
      if (touched && changer) s += k.chip(418, 212, 'amount = 15', C.sky);
      s += k.line(469, 240, 469, 300, C.line) + k.line(632, 210, 632, 300, C.line);
      s += lane(392, 320, t('2 · BEANS', '2 · BEANS'));
      if (touched) {
        s += k.bean('fee', 392, 330, 155, 'feeService', changer ? 'amount = 15' : 'amount = 10', { info: changer ? t('It received the value of its definition.', 'Recibió el valor de su definición.') : t('It has the value that its class says.', 'Tiene el valor que dice su clase.') });
        s += k.bean('desk', 555, 330, 155, 'bookingDesk', 'BookingDesk', { info: t('The same in both cases.', 'Igual en los dos casos.') });
      } else {
        s += k.bean('slot-fee', 392, 330, 155, t('not yet', 'todavía no'), '', { state: 'ghost', info: t('The place of feeService.', 'El lugar de feeService.') });
        s += k.bean('slot-desk', 555, 330, 155, t('not yet', 'todavía no'), '', { state: 'ghost', info: t('The place of bookingDesk.', 'El lugar de bookingDesk.') });
      }
      k.toggle('changer', 'AmountChanger', 'AmountChanger', [['yes', 'is in the container', 'está en el contenedor'], ['no', 'is not', 'no está']], changer ? 'yes' : 'no');
      return s;
    }

    // One bean goes from left to right: created, first method, initialization, second method, kept.
    if (step === 1) {
      const wraps = k.value('returns', 'wrapper') === 'wrapper', touched = k.state.returns !== undefined;
      let s = k.heading(title, wraps ? t('The container keeps what the method returns.', 'El contenedor guarda lo que devuelve el método.') : t('It returns the same bean, and nothing changes.', 'Devuelve el mismo bean, y no cambia nada.')) + k.moment('start');
      s += k.container('container', 35, 108, 690, 246);
      s += lane(52, 150, t('CREATED', 'CREADO'));
      s += k.bean('born', 52, 160, 150, 'feeService', 'ClubFeeService', { info: t('Just created, and with its values already set.', 'Recién creado, y con sus valores ya puestos.') });
      s += k.gate('before', 238, 142, 92, 'postProcessBeforeInitialization', { info: t('The first method of the BeanPostProcessor. If you do not write it, it returns the same bean.', 'El primer método del BeanPostProcessor. Si no lo escribís, devuelve el mismo bean.') });
      s += k.box(314, 160, 110, 56, 'open()', t('initialization', 'inicialización'), C.orange, 'init', t('The initialization method, the one that initMethod names.', 'El método de inicialización, el que nombra initMethod.'));
      s += k.gate('after', 460, 142, 92, 'postProcessAfterInitialization', { info: t('The second method of the BeanPostProcessor. Its result is what the container keeps.', 'El segundo método del BeanPostProcessor. Su resultado es lo que guarda el contenedor.') });
      s += k.line(204, 188, 235, 188, C.green) + k.line(280, 188, 311, 188, C.green) + k.line(426, 188, 457, 188, C.green) + k.line(502, 188, wraps ? 525 : 543, 188, wraps ? C.blue : C.green);
      if (touched && wraps) s += k.ring('ring', 528, 134, 184, 98, 'RecordingFeeService', { info: t('The object that the method returned. It has yours inside.', 'El objeto que devolvió el método. Tiene el tuyo adentro.') });
      s += touched
        ? k.bean('kept', 546, 162, 148, 'feeService', 'ClubFeeService', { info: wraps ? t('Your object, inside the wrapper.', 'Tu objeto, adentro del que lo envuelve.') : t('Your object, the same one that went in.', 'Tu objeto, el mismo que entró.') })
        : k.bean('slot', 546, 162, 148, t('kept', 'guardado'), '', { state: 'ghost', info: t('What the container will give to whoever asks for feeService.', 'Lo que el contenedor le va a dar a quien pida feeService.') });
      s += k.line(258, 288, 258, 257, C.blue) + k.line(370, 288, 474, 257, C.blue);
      s += k.box(205, 290, 205, 46, wraps ? 'FeeWrapper' : 'BeanLogger', 'BeanPostProcessor', C.blue, 'post', t('Only one object: the container calls its two methods, one before the initialization and the other after it.', 'Un solo objeto: el contenedor llama a sus dos métodos, uno antes de la inicialización y el otro después.'));
      s += k.code('wrapper', 35, 372, 320, wraps ? 'FeeWrapper.java' : 'BeanLogger.java', ['Object postProcessAfterInitialization(...)', wraps ? '  return new RecordingFeeService(bean);' : '  return bean;'], {
        mark: touched ? [2] : [],
        info: t('The second method, shortened.', 'El segundo método, abreviado.'),
        lines: { 2: wraps ? t('Another object, which receives the bean in its constructor.', 'Otro objeto, que recibe el bean en su constructor.') : t('The same object that it was given.', 'El mismo objeto que le dieron.') },
      });
      k.toggle('returns', 'The second method returns', 'El segundo método devuelve', [['wrapper', 'another object', 'otro objeto'], ['same', 'the same bean', 'el mismo bean']], wraps ? 'wrapper' : 'same');
      return s;
    }

    // Three turns, from top to bottom. The configuration belongs to the third one.
    const fixed = k.value('method', 'plain') === 'static', touched = k.state.method !== undefined;
    let s = k.heading(title, fixed ? t('With static, the configuration waits its turn.', 'Con static, la configuración espera su turno.') : t('Without static, the configuration is created too early.', 'Sin static, la configuración se crea antes de tiempo.')) + k.moment('start');
    s += k.container('container', 385, 108, 340, 304);
    s += k.code('config', 35, 108, 320, 'ListerConfig.java', ['@Configuration', 'class ListerConfig {', '  @Value("${fee.amount}")', '  Integer amount;', '', '  @Bean', fixed ? '  static DefinitionLister definitionLister()' : '  DefinitionLister definitionLister()', '}'], {
      size: 11.5,
      mark: touched ? [7] : [],
      info: t('A configuration that declares a BeanFactoryPostProcessor and also needs a value.', 'Una configuración que declara un BeanFactoryPostProcessor y además necesita un valor.'),
      lines: {
        4: fixed ? t('Its value arrives: 15.', 'Su valor llega: 15.') : t('Its value never arrives: null.', 'Su valor nunca llega: null.'),
        7: fixed ? t('It can be called without an object of the class.', 'Se puede llamar sin un objeto de la clase.') : t('To call it, there has to be an object of the class.', 'Para llamarlo, tiene que haber un objeto de la clase.'),
      },
    });
    s += lane(398, 141, t('1 · CHANGE DEFINITIONS', '1 · CAMBIAN DEFINICIONES'));
    s += lane(398, 252, t('2 · RECEIVE BEANS', '2 · RECIBEN BEANS'));
    s += k.box(398, 261, 318, 46, t('fills each @Value', 'llena cada @Value'), 'BeanPostProcessor', C.blue, 'values', t('AutowiredAnnotationBeanPostProcessor, which Spring brings. It fills the @Value and the @Autowired of each bean that is created after it, before the bean reaches the two methods that surround its initialization.', 'AutowiredAnnotationBeanPostProcessor, que trae Spring. Llena los @Value y los @Autowired de cada bean que se crea después de él, antes de que el bean llegue a los dos métodos que rodean su inicialización.'));
    s += lane(398, 330, t('3 · THE OTHER BEANS', '3 · LOS DEMÁS BEANS'));
    const lister = t('Your BeanFactoryPostProcessor: a bean of the first turn.', 'Tu BeanFactoryPostProcessor: un bean del primer turno.');
    const turn = t('The turn of listerConfig: after the ones that receive beans.', 'El turno de listerConfig: después de los que reciben beans.');
    s += touched ? k.bean('lister', 398, 150, 155, 'definitionLister', 'DefinitionLister', { info: lister }) : k.bean('slot-lister', 398, 150, 155, t('goes first', 'va primero'), '', { state: 'ghost', info: lister });
    if (touched && !fixed) s += k.bean('early', 561, 150, 155, 'listerConfig', 'ListerConfig', { info: t('Created out of its turn: nobody fills its amount.', 'Creado fuera de su turno: nadie llena su amount.') }) + k.chip(584, 210, 'amount = null', C.fail);
    else if (!fixed) s += k.bean('slot-early', 561, 150, 155, '', '', { state: 'ghost', info: t('Nothing should be here.', 'Acá no tendría que haber nada.') });
    s += touched && fixed
      ? k.bean('late', 561, 338, 155, 'listerConfig', 'amount = 15', { info: t('Created in its turn, with its value.', 'Creado en su turno, con su valor.') })
      : k.bean('slot-late', 561, 338, 155, 'listerConfig', '', { state: 'ghost', info: turn });
    if (touched && !fixed) s += k.cross(700, 354, 7);
    k.toggle('method', 'The @Bean method', 'El método @Bean', [['plain', 'without static', 'sin static'], ['static', 'with static', 'con static']], fixed ? 'static' : 'plain');
    return s;
  },

  experiment: B('In the third scene, add `static` to the method. In which turn is `listerConfig` created now, and what does `amount` have?', 'En la tercera escena, agregale `static` al método. ¿En qué turno se crea ahora `listerConfig`, y qué tiene `amount`?'),

  lab: [
    {
      title: B('Only definitions', 'Solo definiciones'),
      text: B('`DefinitionLister` is a `BeanFactoryPostProcessor`: it goes through the definitions and says which ones already have their bean. The experiment starts a container with `ClubConfig` and with it. The constructor of `ClubFeeService` prints a line too.', '`DefinitionLister` es un `BeanFactoryPostProcessor`: recorre las definiciones y dice cuáles ya tienen su bean. El experimento arranca un contenedor con `ClubConfig` y con él. El constructor de `ClubFeeService` también imprime una línea.'),
      open: ['DefinitionLister.java', 'ClubConfig.java', 'ClubFeeService.java'],
      predict: B('When the list is printed, will any bean already be created? Which one?', 'Cuando se imprima la lista, ¿va a haber algún bean ya creado? ¿Cuál?'),
      scene: 0,
      run: 'listDefinitions',
      see: [T('Only the one that is printing the list. `feeService` is created afterwards.', 'Solo el que está imprimiendo la lista. `feeService` se crea después.', 'clubConfig: only a definition', 'definitionLister: already created', 'feeService: only a definition', 'bookingDesk: only a definition', 'feeService: created', 'feeService: open()')],
      why: B('The container loads all the definitions, then creates the `BeanFactoryPostProcessor` beans and calls their `postProcessBeanFactory`. The other beans come after.', 'El contenedor carga todas las definiciones, después crea los beans que son `BeanFactoryPostProcessor` y llama a su `postProcessBeanFactory`. Los demás beans vienen después.'),
      limit: B('The list leaves out the definitions that Spring adds for itself. And this one only looks: it did not change any definition.', 'La lista deja afuera las definiciones que Spring agrega para sí. Y este solo mira: no cambió ninguna definición.'),
    },
    {
      title: B('Change a value', 'Cambiar un valor'),
      text: B('In `ClubFeeService`, `amount` is 10, and `ClubConfig` does not touch it. `AmountChanger` receives `factory`, which is the container seen from inside, and writes a 15 in the definition. The experiment then charges Ana.', 'En `ClubFeeService`, `amount` vale 10, y `ClubConfig` no lo toca. `AmountChanger` recibe `factory`, la fábrica, que es el contenedor visto por dentro, y escribe un 15 en la definición. Después el experimento le cobra a Ana.'),
      open: ['AmountChanger.java', 'ClubFeeService.java'],
      predict: B('Will Ana pay 10 or 15? Which will be printed first: the change or `feeService: created`?', '¿Ana va a pagar 10 o 15? ¿Qué se va a imprimir primero: el cambio o `feeService: created`?'),
      scene: 0,
      run: 'changeDefinition',
      see: [T('First the change, then the bean, and Ana pays 15.', 'Primero el cambio, después el bean, y Ana paga 15.', 'definition of feeService: amount = 15', 'feeService: created', 'feeService: open()', 'Ana pays 15')],
      why: B('The definition now has a value for the property `amount`. When the container created the bean, it called `setAmount(15)`, before the initialization.', 'La definición ahora tiene un valor para la propiedad `amount`. Cuando el contenedor creó el bean, llamó a `setAmount(15)`, antes de la inicialización.'),
      limit: B('It worked because the class has that setter. A definition can only give values that the bean has a way to receive.', 'Funcionó porque la clase tiene ese setter. Una definición solo puede dar valores que el bean tenga cómo recibir.'),
    },
    {
      title: B('One that Spring brings', 'Uno que trae Spring'),
      text: B('`PropertySourcesPlaceholderConfigurer` is also a `BeanFactoryPostProcessor`. The experiment first leaves the text `${fee.amount}` in the definition, and looks at it again when the container has finished starting. The property is in `club.properties`.', '`PropertySourcesPlaceholderConfigurer` también es un `BeanFactoryPostProcessor`. El experimento primero deja el texto `${fee.amount}` en la definición, y la vuelve a mirar cuando el contenedor terminó de arrancar. La propiedad está en `club.properties`.'),
      open: ['PostProcessorsTest.java', 'club.properties'],
      predict: B('What will the definition say at the end: the placeholder or the value?', '¿Qué va a decir la definición al final: el placeholder o el valor?'),
      scene: 0,
      run: 'placeholder',
      see: [T('The value: the definition itself changed. The two lines in the middle are the bean, which was created during the startup.', 'El valor: cambió la definición misma. Las dos líneas del medio son del bean, que se creó durante el arranque.', 'definition at first: amount = ${fee.amount}', 'feeService: created', 'feeService: open()', 'definition at the end: amount = 15')],
      why: B('It does the same as `AmountChanger`, but for all of them: it goes through the definitions, and where it finds a placeholder it writes the value of the property.', 'Hace lo mismo que `AmountChanger`, pero para todas: recorre las definiciones, y donde encuentra un placeholder escribe el valor de la propiedad.'),
      limit: B('A `@Value` is not written in the definition: it is on a field of your class. Another post processor takes care of it, and you will meet it in the last step.', 'Un `@Value` no está escrito en la definición: está en un campo de tu clase. De él se ocupa otro post processor, que vas a conocer en el último paso.'),
    },
    {
      title: B('Before and after', 'Antes y después'),
      text: B('Now the other post processor. `BeanLogger` is a `BeanPostProcessor`: it writes a line in each of its two methods and returns the same bean. In your IDE, put a breakpoint in `postProcessAfterInitialization`, run it with Debug, and look at `bean` and `beanName` each time that it stops.', 'Ahora el otro post processor. `BeanLogger` es un `BeanPostProcessor`: escribe una línea en cada uno de sus dos métodos y devuelve el mismo bean. En tu IDE, poné un breakpoint en `postProcessAfterInitialization`, correlo con Debug, y mirá `bean` y `beanName` cada vez que se detenga.'),
      open: ['BeanLogger.java', 'ClubConfig.java', 'PostProcessorsTest.java'],
      predict: B('There are three lines for `feeService` besides `created`: `before`, `open()` and `after`. In what order?', 'Hay tres líneas de `feeService` además de `created`: `before`, `open()` y `after`. ¿En qué orden?'),
      scene: 1,
      run: 'beforeAndAfter',
      see: [
        T('The initialization is in the middle, and each bean goes through the two methods.', 'La inicialización queda en el medio, y cada bean pasa por los dos métodos.', 'before: clubConfig', 'after: clubConfig', 'feeService: created', 'before: feeService', 'feeService: open()', 'after: feeService', 'before: bookingDesk', 'after: bookingDesk'),
        I('It stops three times. In the second one, `beanName` is `feeService` and `bean` is a `ClubFeeService`: an object, not a definition.', 'Se detiene tres veces. En la segunda, `beanName` es `feeService` y `bean` es un `ClubFeeService`: un objeto, no una definición.'),
      ],
      why: B('The container calls `postProcessBeforeInitialization`, then the initialization of the bean, and then `postProcessAfterInitialization`. It does so with each one, even if it has nothing to initialize, like `bookingDesk`.', 'El contenedor llama a `postProcessBeforeInitialization`, después a la inicialización del bean, y después a `postProcessAfterInitialization`. Lo hace con cada uno, aunque no tenga nada que inicializar, como `bookingDesk`.'),
      limit: B('`beanLogger` is a bean, and it is not in its own list: it only receives the ones that are created after it.', '`beanLogger` es un bean, y no está en su propia lista: solo recibe a los que se crean después de él.'),
    },
    {
      title: B('Return another object', 'Devolver otro objeto'),
      text: B('`FeeWrapper` receives the `FeeService` and returns a `RecordingFeeService`, with the first one inside. The experiment asks for the bean and charges Ana. In your IDE, put a breakpoint on the line of `fees.charge` and open the variable `fees`.', '`FeeWrapper` recibe el `FeeService` y devuelve un `RecordingFeeService`, con el primero adentro. El experimento pide el bean y le cobra a Ana. En tu IDE, poné un breakpoint en la línea de `fees.charge` y abrí la variable `fees`.'),
      open: ['FeeWrapper.java', 'RecordingFeeService.java', 'PostProcessorsTest.java'],
      predict: B('`ClubConfig` still says `new ClubFeeService()`. What class will the bean be of?', '`ClubConfig` sigue diciendo `new ClubFeeService()`. ¿De qué clase va a ser el bean?'),
      scene: 1,
      run: 'wrapped',
      see: [
        T('Of the class of the wrapper. Yours keeps working, behind it.', 'De la clase que lo envuelve. El tuyo sigue trabajando, detrás.', 'feeService: created', 'feeService: open()', 'The bean is a RecordingFeeService', 'record: charge Ana', 'Ana pays 10'),
        I('`fees` is a `RecordingFeeService`, and in its field `inside` is your `ClubFeeService`.', '`fees` es un `RecordingFeeService`, y en su campo `inside` está tu `ClubFeeService`.'),
      ],
      why: B('The container does not keep the object that it created, but the one that `postProcessAfterInitialization` returned. Your object was initialized before being wrapped.', 'El contenedor no guarda el objeto que creó, sino el que devolvió `postProcessAfterInitialization`. Tu objeto se inicializó antes de que lo envolvieran.'),
      limit: B('Here you wrote the wrapper by hand, for one interface. Spring uses this same door to put its own in front of your beans, and makes them while the program runs: they are called proxies, and they come next.', 'Acá escribiste a mano el que envuelve, para una interfaz. Spring usa esta misma puerta para poner los suyos delante de tus beans, y los fabrica con el programa en marcha: se llaman proxies, y son lo que sigue.'),
    },
    {
      title: B('Ask for a bean too early', 'Pedir un bean antes de tiempo'),
      text: B('`EarlyAsker` is a `BeanFactoryPostProcessor` that does what it must not: it calls `getBean("feeService")`. `BeanLogger` is in the same container.', '`EarlyAsker` es un `BeanFactoryPostProcessor` que hace lo que no debe: llama a `getBean("feeService")`. En el mismo contenedor está `BeanLogger`.'),
      open: ['EarlyAsker.java', 'BeanLogger.java'],
      predict: B('Which lines of `beforeAndAfter` will be missing?', '¿Qué líneas de `beforeAndAfter` van a faltar?'),
      scene: 0,
      run: 'askedTooEarly',
      see: [T('The `before` and `after` of `feeService`, and also those of `clubConfig`.', 'El `before` y el `after` de `feeService`, y también los de `clubConfig`.', 'feeService: created', 'feeService: open()', 'before: bookingDesk', 'after: bookingDesk')],
      why: B('At that moment there was no `BeanPostProcessor` yet. The container created `feeService`, and before it `clubConfig`, because it needs that object to call its method. When `BeanLogger` arrived, both were ready.', 'En ese momento todavía no había ningún `BeanPostProcessor`. El contenedor creó `feeService`, y antes a `clubConfig`, porque necesita ese objeto para llamar a su método. Cuando llegó `BeanLogger`, los dos estaban listos.'),
      limit: B('Nothing failed: two lines are missing for each bean, and that is all. If the one that arrived late were `FeeWrapper`, `feeService` would be left without its wrapper, also in silence.', 'No falló nada: faltan dos líneas por bean, y es todo. Si el que llegó tarde fuera `FeeWrapper`, `feeService` se quedaría sin el que lo envuelve, también en silencio.'),
    },
    {
      title: B('A method that is not `static`', 'Un método que no es `static`'),
      text: B('`ListerConfig` declares `definitionLister` with a common `@Bean` method, and has a field with `@Value`. The experiment starts a container only with it, and at the end prints that field.', '`ListerConfig` declara `definitionLister` con un método `@Bean` común, y tiene un campo con `@Value`. El experimento arranca un contenedor solo con ella, y al final imprime ese campo.'),
      open: ['ListerConfig.java', 'club.properties'],
      predict: B('In the first step, `clubConfig` was only a definition. Will `listerConfig` be too? What will its `amount` have?', 'En el primer paso, `clubConfig` era solo una definición. ¿`listerConfig` también? ¿Qué va a tener su `amount`?'),
      scene: 2,
      run: 'notStatic',
      see: [T('It is already created, and its field is empty.', 'Ya está creada, y su campo está vacío.', 'listerConfig: already created', 'definitionLister: already created', 'its @Value: null')],
      why: B('To call the method, the container needed the object `listerConfig`, and created it before the `BeanPostProcessor` that fills the `@Value` was there. That one is called `AutowiredAnnotationBeanPostProcessor`, and it also takes care of `@Autowired`. It does so in one more method, `postProcessProperties`, which the container calls before the two you saw.', 'Para llamar al método, el contenedor necesitó el objeto `listerConfig`, y lo creó antes de que estuviera el `BeanPostProcessor` que llena los `@Value`. Ese se llama `AutowiredAnnotationBeanPostProcessor`, y también se ocupa de `@Autowired`. Lo hace en un método más, `postProcessProperties`, al que el contenedor llama antes que a los dos que viste.'),
      limit: B('The post processor worked well: what was damaged is the class that declares it. Spring does warn about it, at the INFO level: it names the method and tells you to add `static`. You did not see it because this lab only shows from WARN up.', 'El post processor funcionó bien: lo que se dañó es la clase que lo declara. Spring lo avisa, con nivel INFO: nombra el método y te dice que le agregues `static`. No lo viste porque este laboratorio muestra solo de WARN para arriba.'),
      change: {
        text: B('In `ListerConfig`, add `static` to the method: `public static DefinitionLister definitionLister()`. Run it again.', 'En `ListerConfig`, agregale `static` al método: `public static DefinitionLister definitionLister()`. Volvé a correr.'),
        result: B('Now it says `listerConfig: only a definition` and `its @Value: 15`. It ends with `FAILED` because the assertion expects the other output, but this is the one you want in your code.', 'Ahora dice `listerConfig: only a definition` e `its @Value: 15`. Termina con `FAILED` porque la aserción espera la otra salida, pero esta es la que querés en tu código.'),
        covered: 'staticMethod',
      },
    },
  ],

  takeaway: B(
    'A `BeanFactoryPostProcessor` changes definitions, before the beans exist; its `@Bean` method goes with `static`. A `BeanPostProcessor` receives each bean already created, before and after its initialization, and the container keeps what it returns: your object or another one.',
    'Un `BeanFactoryPostProcessor` cambia definiciones, antes de que existan los beans; su método `@Bean` va con `static`. Un `BeanPostProcessor` recibe cada bean ya creado, antes y después de su inicialización, y el contenedor guarda lo que devuelve: tu objeto u otro.',
  ),

  source: ['Spring Framework 5.3 · Container extension points', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-factory-extension'],

  terms: [
    {
      id: 'bean-factory-post-processor',
      short: B('A bean that receives all the definitions at startup and can change them, before the other beans are created.', 'Un bean que recibe todas las definiciones al arrancar y puede cambiarlas, antes de que se creen los demás beans.'),
      more: B('Its only method is `postProcessBeanFactory`. If you declare it with a `@Bean` method, that method goes with `static`. Spring brings some, like `PropertySourcesPlaceholderConfigurer`.', 'Su único método es `postProcessBeanFactory`. Si lo declarás con un método `@Bean`, ese método va con `static`. Spring trae algunos, como `PropertySourcesPlaceholderConfigurer`.'),
      match: { en: ['BeanFactoryPostProcessor'], es: ['BeanFactoryPostProcessor'] },
      see: ['bean-definition', 'bean-post-processor'],
      scene: 0,
    },
    {
      id: 'bean-post-processor',
      short: B('A bean that receives each new bean, before and after its initialization, and returns the object that has to be used in its place: the same one or another.', 'Un bean que recibe cada bean nuevo, antes y después de su inicialización, y devuelve el objeto que hay que usar en su lugar: el mismo u otro.'),
      more: B('Its methods are `postProcessBeforeInitialization` and `postProcessAfterInitialization`. With post processors like this one, Spring puts its proxies. The one that fills the `@Autowired` and the `@Value` does it earlier, in one more method, `postProcessProperties`.', 'Sus métodos son `postProcessBeforeInitialization` y `postProcessAfterInitialization`. Con post processors como este, Spring pone sus proxies. El que llena los `@Autowired` y los `@Value` lo hace antes, en un método más, `postProcessProperties`.'),
      match: { en: ['BeanPostProcessor'], es: ['BeanPostProcessor'] },
      see: ['bean-factory-post-processor', 'life-cycle', 'proxy'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('What is the difference between a `BeanFactoryPostProcessor` and a `BeanPostProcessor`?', '¿Cuál es la diferencia entre un `BeanFactoryPostProcessor` y un `BeanPostProcessor`?'),
      [
        B('One receives each bean before its initialization, and the other one after it', 'Uno recibe cada bean antes de su inicialización, y el otro, después'),
        B('One takes care of the beans of Spring, and the other one, of those you declare', 'Uno se ocupa de los beans de Spring, y el otro, de los que declarás vos'),
        B('One changes definitions, and the other one receives beans already created', 'Uno cambia definiciones, y el otro recibe beans ya creados'),
      ],
      2,
      B('The first one runs once, when there are definitions and the other beans do not exist. The second one runs for each bean, when the object is already there.', 'El primero corre una vez, cuando hay definiciones y los demás beans no existen. El segundo corre para cada bean, cuando el objeto ya está.'),
      [
        B('Those are the two methods of the same one: in `beforeAndAfter`, `BeanLogger` wrote both lines.', 'Esos son los dos métodos de uno mismo: en `beforeAndAfter`, `BeanLogger` escribió las dos líneas.'),
        B('Neither of them looks at whose bean it is: in the lab, both post processors worked with `feeService`, which is yours.', 'Ninguno mira de quién es el bean: en el laboratorio, los dos post processors trabajaron con `feeService`, que es tuyo.'),
        null,
      ],
      tip(
        2,
        at('In a bakery, at six, somebody corrects the order sheet with a pencil: the cake for Ana goes without nuts.', 'En una panadería, a las seis, alguien corrige con lápiz la hoja de pedidos: la torta de Ana va sin nueces.', { sheet: P.B(40, 60, 200, 80, ['Sheet: cake for Ana', 'Hoja: torta de Ana'], 'gold', ['without nuts', 'sin nueces']), who1: P.X(140, 46, ['at six', 'a las seis'], 'dim') }),
        at('At nine, another person receives each cake that comes out of the oven, and puts it in a box.', 'A las nueve, otra persona recibe cada torta que sale del horno, y la pone en una caja.', { a: P.A(246, 100, 384, 100), cake: P.B(400, 60, 200, 80, ['Cake for Ana', 'Torta de Ana'], 'hot', ['in a box', 'en una caja']), who2: P.X(500, 46, ['at nine', 'a las nueve'], 'dim'), ...P.Q(['What did each of them have in their hands?', '¿Qué tenía cada uno en las manos?'], 'hot', 195) }),
        at('One had a paper, and there was no cake yet. The other one had a cake. The paper is the definition, and the cake is the bean.', 'Uno tenía un papel, y todavía no había torta. El otro tenía una torta. El papel es la definición, y la torta es el bean.', { sheet: P.B(40, 60, 200, 80, ['definition', 'definición'], 'ok', 'BeanFactoryPostProcessor'), cake: P.B(400, 60, 200, 80, 'bean', 'ok', 'BeanPostProcessor'), ...P.Q(['first the paper, then the cake', 'primero el papel, después la torta'], 'ok', 195) }),
      ),
    ),
    Q(
      B('The method `postProcessAfterInitialization` receives `feeService` and returns another object, with yours inside. `BookingService` asks for a `FeeService` in its constructor. What does it receive?', 'El método `postProcessAfterInitialization` recibe `feeService` y devuelve otro objeto, con el tuyo adentro. `BookingService` pide un `FeeService` en su constructor. ¿Qué recibe?'),
      [
        B('Your object, because it is the one that the `@Bean` method returned', 'Tu objeto, porque es el que devolvió el método `@Bean`'),
        B('The other object, because it is the one that the container kept', 'El otro objeto, porque es el que guardó el contenedor'),
        B('None: with two objects of the same type, the startup fails', 'Ninguno: con dos objetos del mismo tipo, el arranque falla'),
      ],
      1,
      B('The bean is what the method returned. The container gives that object to everybody: to whoever asks for it with `getBean` and to whoever receives it by injection.', 'El bean es lo que devolvió el método. El contenedor le da ese objeto a todos: a quien lo pide con `getBean` y a quien lo recibe por inyección.'),
      [
        B('That object went through one more station before being kept. Look at what came out of it.', 'Ese objeto pasó por una estación más antes de que lo guardaran. Mirá qué salió de ahí.'),
        null,
        B('There are two objects, but one bean: in `wrapped`, asking for the type found only one candidate.', 'Hay dos objetos, pero un solo bean: en `wrapped`, pedir el tipo encontró un solo candidato.'),
      ],
      tip(
        2,
        at('The club buys a racket. Before putting it away, it goes through the workshop.', 'El club compra una raqueta. Antes de guardarla, pasa por el taller.', { racket: P.B(30, 70, 140, 60, ['racket', 'raqueta'], 'gold'), a1: P.A(176, 100, 244, 100), shop: P.B(250, 70, 140, 60, ['workshop', 'taller'], 'hot'), a2: P.A(396, 100, 464, 100), shelf: P.L(470, 60, 150, 80), sn: P.X(545, 48, ['shelf no. 7', 'estante 7'], 'dim') }),
        at('The workshop gives back a case, with the racket inside. The clerk puts on shelf 7 what the workshop gave back.', 'El taller devuelve un estuche, con la raqueta adentro. El encargado pone en el estante 7 lo que devolvió el taller.', { racket: P.B(30, 70, 140, 60, ['racket', 'raqueta'], 'off'), ...P.Q(['Bruno asks for what is on shelf 7: what is he given?', 'Bruno pide lo del estante 7: ¿qué le dan?'], 'hot', 195) }),
        at('The case, and the racket goes inside. The workshop is the BeanPostProcessor, and the shelf is the name of the bean.', 'El estuche, y la raqueta va adentro. El taller es el BeanPostProcessor, y el estante es el nombre del bean.', { box: P.B(484, 74, 122, 52, ['case', 'estuche'], 'ok', ['racket inside', 'raqueta adentro']), ...P.Q(['what came back is what is kept', 'lo que volvió es lo que se guarda'], 'ok', 195) }),
      ),
    ),
    Q(
      B('A configuration class declares a `BeanFactoryPostProcessor` with a `@Bean` method that is not `static`. Its field with `@Value` is `null`, although the property exists. Why?', 'Una clase de configuración declara un `BeanFactoryPostProcessor` con un método `@Bean` que no es `static`. Su campo con `@Value` es `null`, aunque la propiedad existe. ¿Por qué?'),
      [
        B('Because the post processor removed that value from the definition of the class', 'Porque el post processor sacó ese valor de la definición de la clase'),
        B('Because the class was created before the one that fills the `@Value` was there', 'Porque la clase se creó antes de que estuviera el que llena los `@Value`'),
        B('Because in a class with post processors a `@Value` field has to be `static`', 'Porque en una clase con post processors un campo `@Value` tiene que ser `static`'),
      ],
      1,
      B('Calling that method requires the object of the configuration, so it is created at the start of everything. The `BeanPostProcessor` that fills the `@Value` arrives later, and does not go back.', 'Llamar a ese método exige el objeto de la configuración, así que se crea al principio de todo. El `BeanPostProcessor` que llena los `@Value` llega después, y no vuelve atrás.'),
      [
        B('In `notStatic` the post processor only printed a list, and the field was `null` all the same.', 'En `notStatic` el post processor solo imprimía una lista, y el campo quedó en `null` igual.'),
        null,
        B('The word goes somewhere else: in the change of the last step the field stayed as it was, and it did get its 15.', 'La palabra va en otro lado: en el cambio del último paso el campo quedó como estaba, y sí recibió su 15.'),
      ],
      tip(
        2,
        at('On the day of the tournament, whoever arrives after nine goes past the table where badges are handed out.', 'El día del torneo, quien llega después de las nueve pasa por la mesa donde se entregan las credenciales.', { t1: P.X(110, 40, '8:00', 'dim'), t2: P.X(320, 40, '9:00', 'dim'), t3: P.X(530, 40, '10:00', 'dim'), table: P.B(240, 60, 160, 70, ['table', 'mesa'], 'hot', ['gives badges', 'da credenciales']), ana: P.B(460, 60, 140, 70, 'Ana', 'ok', ['with a badge', 'con credencial']) }),
        at('Bruno was going to come at ten, but only he has the key to the storeroom. They called him at eight, and he is already inside.', 'Bruno iba a venir a las diez, pero solo él tiene la llave del depósito. Lo llamaron a las ocho, y ya está adentro.', { bruno: P.B(40, 60, 140, 70, 'Bruno', 'gold', ['has the key', 'tiene la llave']), ...P.Q(['Who is missing a badge, and why?', '¿A quién le falta la credencial, y por qué?'], 'hot', 190) }),
        at('Bruno: when the table was set up, he had already gone in. He is the configuration, the key is the method, and the badge is the value of the field. With static, the key is left at the door.', 'A Bruno: cuando pusieron la mesa, él ya había entrado. Él es la configuración, la llave es el método, y la credencial es el valor del campo. Con static, la llave queda en la puerta.', { bruno: P.B(40, 60, 140, 70, ['configuration', 'configuración'], 'bad', ['no value', 'sin valor']), table: P.B(240, 60, 160, 70, 'BeanPostProcessor', 'ok', ['fills @Value', 'llena @Value']), ...P.Q(['called too early', 'lo llamaron antes de tiempo'], 'ok', 190) }),
      ),
    ),
  ],
}));

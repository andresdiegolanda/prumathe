/* 11 Two candidates for one type: injection looks by type. With two beans of that type Spring does not
   guess: a qualifier, a preferred bean or the name of the parameter says which one, in that order. */
SPRING_LESSON('two-candidates', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('A service asks for a type, and there are two beans of that type. Somebody has to say which one.', 'Un servicio pide un tipo, y hay dos beans de ese tipo. Alguien tiene que decir cuál.'),

  scenes: [
    F(
      B('Two that fit, and nobody chooses', 'Dos que sirven, y nadie elige'),
      [
        M('The club collects its fees by card or in cash. The configuration has two recipes, and both give a bean of the type `PaymentChannel`.', 'El club cobra las cuotas con tarjeta o en efectivo. La configuración tiene dos recetas, y las dos dan un bean del tipo `PaymentChannel`.', { go: ['PaymentChannel', 'config', 'slot-card', 'green'], add: [['bean', 'card', 340, 140, 130, 'cardChannel', 'PaymentChannel'], ['bean', 'cash', 340, 262, 130, 'cashChannel', 'PaymentChannel']], mark: ['config:2', 'config:4'], at: 'config' }),
        M('`FeeService` asks for one `PaymentChannel` in its constructor. It does not say which one.', '`FeeService` pide un `PaymentChannel` en su constructor. No dice cuál.', { go: ['PaymentChannel', 'fee:3', 'slot-fee', 'orange'], mark: ['fee:3'], at: 'slot-fee' }),
        M('The container looks for beans of that type, and finds two. Both fit: they are two candidates for one place.', 'El contenedor busca beans de ese tipo, y encuentra dos. Los dos sirven: son dos candidatos para un lugar.', { add: [['arrow', 473, 168, 521, 214, 'green', true], ['arrow', 473, 290, 521, 244, 'green', true]], mark: ['card', 'cash'], at: 'slot-fee' }),
        M('It does not choose for you. The context does not start, and the error says how many it found and what they are called.', 'No elige por vos. El contexto no arranca, y el error dice cuántos encontró y cómo se llaman.', { add: [['cross', 498, 229, 12], ['card', 35, 362, 265, 48, 'NoUniqueBeanDefinitionException', 'found 2: cardChannel,cashChannel', 'red']], mark: ['card', 'cash'], at: [302, 386] }),
      ],
      B('The problem is not having two beans of a type: it is asking for one without saying which. If nobody asked for a `PaymentChannel`, this configuration would start.', 'El problema no es tener dos beans de un tipo: es pedir uno sin decir cuál. Si nadie pidiera un `PaymentChannel`, esta configuración arrancaría.'),
    ),
    F(
      B('The one who asks says which', 'Lo dice quien pide'),
      [
        M('The configuration is the same. This other service calls its parameter `cashChannel`, exactly like one of the two beans.', 'La configuración es la misma. Este otro servicio llama a su parámetro `cashChannel`, igual que uno de los dos beans.', { mark: ['name:2'], at: 'name' }),
        M('There are two candidates and nothing else to choose with, so the container compares names. This service receives `cashChannel`.', 'Hay dos candidatos y nada más con qué elegir, así que el contenedor compara nombres. Este servicio recibe `cashChannel`.', { go: ['cashChannel', 'name:2', 'cash', 'orange'], add: [['bean', 'by-name', 525, 180, 192, 'feeServiceByName', 'FeeServiceByName'], ['inject', 473, 246, 522, 210]], mark: ['cash'], at: 'by-name' }),
        M('This one says it with an annotation, `@Qualifier`, on the parameter. Of the two candidates, only the one that has that qualifier is left.', 'Este lo dice con una anotación, `@Qualifier`, en el parámetro. De los dos candidatos queda solo el que tiene ese calificador.', { go: ['cashChannel', 'qualifier:2', 'cash', 'orange'], add: [['bean', 'by-qualifier', 525, 264, 192, 'feeServiceByQualifier', 'FeeServiceByQualifier'], ['inject', 473, 266, 522, 290]], mark: ['qualifier:2'], at: 'by-qualifier' }),
      ],
      B('Nobody wrote a qualifier on the bean: without one, it answers to its name. And the name of the parameter is the last thing that is looked at: it only counts when nothing else decided.', 'Nadie escribió un calificador en el bean: sin uno, responde a su nombre. Y el nombre del parámetro es lo último que se mira: solo cuenta cuando ninguna otra cosa decidió.'),
    ),
    F(
      B('The configuration has a preferred one', 'La configuración tiene un preferido'),
      [
        M('Now the recipe of the card has `@Primary`: when several candidates are left, that is the preferred one.', 'Ahora la receta de la tarjeta lleva `@Primary`: cuando quedan varios candidatos, ese es el preferido.', { mark: ['config:1', 'card'], at: 'config' }),
        M('`FeeService`, which stopped the startup before, now receives the card. Its class did not change.', '`FeeService`, el que no arrancaba, ahora recibe la tarjeta. Su clase no cambió.', { go: ['cardChannel', 'card', 'slot-fee', 'green'], add: [['bean', 'fee', 525, 116, 192, 'feeService', 'channel'], ['inject', 473, 160, 522, 145]], mark: ['order:3'], at: 'fee' }),
        M('The service whose parameter is called `cashChannel` receives the card too. The preferred one already decided, and the name was not looked at.', 'El que llama a su parámetro `cashChannel` también recibe la tarjeta. Ya decidió el preferido, y el nombre no se miró.', { go: ['cardChannel', 'card', 'slot-name', 'green'], add: [['bean', 'by-name', 525, 188, 192, 'feeServiceByName', 'cashChannel'], ['inject', 473, 178, 522, 214]], mark: ['order:3', 'order:4'], at: 'by-name' }),
        M('The service with `@Qualifier` receives the cash. The qualifier filters first: the card was already out when it was time to ask which one is preferred.', 'El de `@Qualifier` recibe el efectivo. El calificador filtra primero: la tarjeta ya estaba afuera cuando tocaba preguntar cuál es el preferido.', { go: ['cashChannel', 'cash', 'slot-qualifier', 'green'], add: [['bean', 'by-qualifier', 525, 260, 192, 'feeServiceByQualifier', '@Qualifier("cashChannel")'], ['inject', 473, 292, 522, 292]], mark: ['order:2'], at: 'by-qualifier' }),
      ],
      B('`@Primary` decides for everybody who did not use a qualifier. It works with one preferred bean: with two, there are again two candidates and the context does not start.', '`@Primary` decide por todos los que no usaron un calificador. Funciona con un solo preferido: con dos, otra vez hay dos candidatos y el contexto no arranca.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('TWO CANDIDATES FOR ONE TYPE', 'DOS CANDIDATOS PARA UN TIPO');
    const cardInfo = t('It collects by card. One of the two beans of the type PaymentChannel.', 'Cobra con tarjeta. Uno de los dos beans del tipo PaymentChannel.');
    const cashInfo = t('It collects in cash. The other bean of the type PaymentChannel.', 'Cobra en efectivo. El otro bean del tipo PaymentChannel.');
    const recipe = ['@Bean', 'PaymentChannel cardChannel() {...}', '@Bean', 'PaymentChannel cashChannel() {...}'];

    if (step === 0) {
      const how = k.value('how', 'two'), touched = k.state.how !== undefined, one = how === 'one';
      let s = k.heading(title, one ? t('With one candidate there is nothing to choose.', 'Con un candidato no hay nada que elegir.') : t('Two beans of one type, and one place for them.', 'Dos beans de un tipo, y un solo lugar para ellos.')) + k.moment('start');
      s += k.container('container', 325, 108, 400, 236, 'ApplicationContext', one ? {} : { state: 'off', info: t('This context does not get to start.', 'Este contexto no llega a arrancar.') });
      s += k.code('config', 35, 96, 265, 'ClubConfig.java', recipe, {
        off: one ? [3, 4] : [],
        info: t('The two recipes: two methods that return the same type.', 'Las dos recetas: dos métodos que devuelven el mismo tipo.'),
      });
      s += k.code('fee', 35, 214, 265, 'FeeService.java', ['class FeeService {', '  FeeService(', '      PaymentChannel channel) {', '    ...', '}'], {
        info: t('A service that needs one way to collect.', 'Un servicio que necesita una forma de cobrar.'),
        lines: { 3: t('It says the type, and not which of the two.', 'Dice el tipo, y no cuál de los dos.') },
      });
      s += k.line(303, 147, 322, 147, C.orange);
      if (touched) {
        s += k.bean('card', 340, 140, 130, 'cardChannel', 'PaymentChannel', { info: cardInfo });
        s += k.bean('cash', 340, 262, 130, 'cashChannel', one ? t('not there', 'no está') : 'PaymentChannel', { state: one ? 'ghost' : '', info: one ? t('Without its recipe, it is not there.', 'Sin su receta, no está.') : cashInfo });
      } else {
        s += k.bean('slot-card', 340, 140, 130, t('one', 'uno'), '', { state: 'ghost', info: t('The place of the first bean.', 'El lugar del primer bean.') });
        s += k.bean('slot-cash', 340, 262, 130, t('another', 'otro'), '', { state: 'ghost', info: t('The place of the second bean.', 'El lugar del segundo bean.') });
      }
      if (one) {
        s += k.bean('service', 525, 201, 192, 'feeService', 'FeeService', { info: t('It received the only candidate.', 'Recibió el único candidato.') });
        s += k.inject(473, 168, 522, 222);
      } else {
        s += k.bean('slot-fee', 525, 201, 192, 'feeService', t('which one?', '¿cuál?'), { state: 'ghost', info: t('The service that is about to be created. It needs one channel.', 'El servicio que está por crearse. Necesita un canal.') });
        if (touched) s += k.arrow(473, 168, 521, 214, C.green, true) + k.arrow(473, 290, 521, 244, C.green, true) + k.cross(498, 229, 12) + k.box(35, 362, 265, 48, 'NoUniqueBeanDefinitionException', 'found 2: cardChannel,cashChannel', C.red, 'out', t('The exception with which the startup fails, and the end of its message.', 'La excepción con la que falla el arranque, y el final de su mensaje.'));
      }
      k.toggle('how', 'Beans of the type', 'Beans del tipo', [['two', 'Two', 'Dos'], ['one', 'One', 'Uno']], how);
      return s;
    }

    if (step === 1) {
      const named = k.value('named', 'cashChannel'), touched = k.state.named !== undefined;
      const card = named === 'cardChannel';
      let s = k.heading(title, t('The parameter says which one it needs.', 'El parámetro dice cuál necesita.')) + k.moment('start');
      s += k.container('container', 325, 108, 400, 228);
      s += k.code('config', 35, 96, 265, 'ClubConfig.java', recipe, { info: t('The same configuration: two beans of one type, and no preferred one.', 'La misma configuración: dos beans de un tipo, y ningún preferido.') });
      s += k.code('name', 35, 212, 265, 'FeeServiceByName.java', ['FeeServiceByName(', `    PaymentChannel ${named})`], {
        mark: touched ? [2] : [],
        info: t('It has no annotation: what counts is the name of its parameter.', 'No tiene ninguna anotación: lo que cuenta es cómo se llama su parámetro.'),
      });
      s += k.code('qualifier', 35, 294, 265, 'FeeServiceByQualifier.java', ['FeeServiceByQualifier(', '    @Qualifier("cashChannel")', '    PaymentChannel channel)'], {
        info: t('The annotation says which one. The parameter can be called anything.', 'La anotación dice cuál. El parámetro se puede llamar de cualquier manera.'),
      });
      s += k.line(303, 147, 322, 147, C.orange);
      s += k.bean('card', 340, 140, 130, 'cardChannel', 'PaymentChannel', { info: cardInfo });
      s += k.bean('cash', 340, 228, 130, 'cashChannel', 'PaymentChannel', { info: cashInfo });
      if (touched) {
        s += k.bean('by-name', 525, 180, 192, 'feeServiceByName', 'FeeServiceByName', { info: t('It received the bean that has the name of its parameter.', 'Recibió el bean que se llama como su parámetro.') });
        s += k.bean('by-qualifier', 525, 264, 192, 'feeServiceByQualifier', 'FeeServiceByQualifier', { info: t('It received the bean that its qualifier names.', 'Recibió el de su calificador.') });
        s += (card ? k.inject(473, 168, 522, 206) : k.inject(473, 246, 522, 210)) + k.inject(473, 266, 522, 290);
      } else {
        s += k.bean('slot-name', 525, 180, 192, t('by name', 'por nombre'), '', { state: 'ghost', info: t('The place of the first service.', 'El lugar del primer servicio.') });
        s += k.bean('slot-qualifier', 525, 264, 192, t('by qualifier', 'por calificador'), '', { state: 'ghost', info: t('The place of the second service.', 'El lugar del segundo servicio.') });
      }
      k.toggle('named', 'Name of the parameter', 'Nombre del parámetro', [['cashChannel', 'cashChannel', 'cashChannel'], ['cardChannel', 'cardChannel', 'cardChannel']], named);
      return s;
    }

    const primary = k.value('primary', 'yes') === 'yes', touched = k.state.primary !== undefined;
    let s = k.heading(title, primary ? t('First the qualifier, then the preferred one, then the name.', 'Primero el calificador, después el preferido, después el nombre.') : t('Without a preferred one, the name decides again.', 'Sin un preferido, vuelve a decidir el nombre.')) + k.moment('start');
    s += k.container('container', 325, 108, 400, 224);
    s += k.code('config', 35, 96, 265, primary ? 'PrimaryConfig.java' : 'ClubConfig.java', [primary ? '@Bean @Primary' : '@Bean', ...recipe.slice(1)], {
      info: primary ? t('The same two beans. The card is the preferred one.', 'Los mismos dos beans. La tarjeta es la preferida.') : t('The configuration with no preferred one.', 'La configuración sin ningún preferido.'),
    });
    s += k.code('order', 35, 222, 265, t('HOW IT CHOOSES', 'CÓMO ELIGE'), [t('1  the type', '1  el tipo'), '2  @Qualifier', '3  @Primary', t('4  the name of the parameter', '4  el nombre del parámetro')], {
      color: C.blue,
      off: primary ? [] : [3],
      info: t('What the container looks at, in order. When one candidate is left, it stops.', 'Lo que mira el contenedor, en orden. Cuando queda un solo candidato, se detiene.'),
      lines: {
        1: t('The beans of the type that was asked for: here, two.', 'Los beans del tipo que se pidió: acá, dos.'),
        2: t('If there is a qualifier, only the beans that have it are left.', 'Si hay un calificador, quedan solo los que lo tienen.'),
        3: t('If several are left, the preferred one.', 'Si quedan varios, el preferido.'),
        4: t('If there is no preferred one, the bean with the name of the parameter.', 'Si no hay un preferido, el que se llama como el parámetro.'),
      },
    });
    s += k.line(303, 147, 322, 147, C.orange);
    s += k.bean('card', 340, 140, 130, 'cardChannel', 'PaymentChannel', { scope: primary ? '@Primary' : '', info: cardInfo });
    s += k.bean('cash', 340, 260, 130, 'cashChannel', 'PaymentChannel', { info: cashInfo });
    const feeInfo = t('It asks for a PaymentChannel, and its parameter is called channel.', 'Pide un PaymentChannel, y su parámetro se llama channel.');
    const nameInfo = t('Its parameter is called cashChannel, with no annotation.', 'Su parámetro se llama cashChannel, sin ninguna anotación.');
    const qualifierInfo = t('Its parameter has the qualifier cashChannel.', 'Su parámetro tiene el calificador cashChannel.');
    if (touched) {
      s += k.bean('fee', 525, 116, 192, 'feeService', 'channel', { state: primary ? '' : 'gone', info: primary ? feeInfo : t('Without a preferred one, this service stops the startup: here it was taken out.', 'Sin un preferido, este servicio frena el arranque: acá se lo sacó.') });
      s += k.bean('by-name', 525, 188, 192, 'feeServiceByName', 'cashChannel', { info: nameInfo });
      s += k.bean('by-qualifier', 525, 260, 192, 'feeServiceByQualifier', '@Qualifier("cashChannel")', { info: qualifierInfo });
      s += primary ? k.inject(473, 160, 522, 145) + k.inject(473, 178, 522, 214) : k.inject(473, 276, 522, 222);
      s += k.inject(473, 292, 522, 292);
    } else {
      s += k.bean('slot-fee', 525, 116, 192, 'feeService', 'channel', { state: 'ghost', info: feeInfo });
      s += k.bean('slot-name', 525, 188, 192, 'feeServiceByName', 'cashChannel', { state: 'ghost', info: nameInfo });
      s += k.bean('slot-qualifier', 525, 260, 192, 'feeServiceByQualifier', '@Qualifier("cashChannel")', { state: 'ghost', info: qualifierInfo });
    }
    k.toggle('primary', 'Preferred bean', 'Bean preferido', [['yes', 'The card', 'La tarjeta'], ['no', 'None', 'Ninguno']], primary ? 'yes' : 'no');
    return s;
  },

  experiment: B('In the third scene, take the preferred one away. Which of the three services changes channel, and which one does not notice?', 'En la tercera escena, sacá el preferido. ¿Cuál de los tres servicios cambia de canal, y cuál no se entera?'),

  lab: [
    {
      title: B('Two beans of one type', 'Dos beans de un tipo'),
      text: B('Open `ClubConfig`: its two methods return a `PaymentChannel`. The experiment gives the container that configuration and the class `FeeService`, which asks for one.', 'Abrí `ClubConfig`: sus dos métodos devuelven un `PaymentChannel`. El experimento le da al contenedor esa configuración y la clase `FeeService`, que pide uno.'),
      open: ['ClubConfig.java', 'FeeService.java'],
      predict: B('Which channel will it receive: the first one declared, the last one, or neither?', '¿Qué canal va a recibir: el primero que se declara, el último, o ninguno?'),
      scene: 0,
      run: 'twoCandidates',
      see: [T('Neither. The context does not start, and the experiment prints the cause.', 'Ninguno. El contexto no arranca, y el experimento imprime la causa.', 'NoUniqueBeanDefinitionException', "No qualifying bean of type 'club.lab11.PaymentChannel' available: expected single matching bean but found 2: cardChannel,cashChannel")],
      why: B('The container looks by type, and both fit. The order in which they are declared says nothing about which one you need, so it does not use it: it stops and names them.', 'El contenedor busca por tipo, y los dos sirven. El orden en que están declarados no dice nada sobre cuál necesitás, así que no lo usa: se detiene y los nombra.'),
      limit: B('It fails because `FeeService` needs one and only one. The configuration by itself is right: the next experiment uses it without touching it.', 'Falla porque `FeeService` necesita uno y solo uno. La configuración por sí sola está bien: el próximo experimento la usa sin tocarla.'),
    },
    {
      title: B('The name of the parameter', 'El nombre del parámetro'),
      text: B('`FeeServiceByName` does the same as `FeeService`. Compare the two constructors and look for the only difference that matters. The configuration is still `ClubConfig`.', '`FeeServiceByName` hace lo mismo que `FeeService`. Compará los dos constructores y buscá la única diferencia que importa. La configuración sigue siendo `ClubConfig`.'),
      open: ['FeeServiceByName.java', 'FeeService.java'],
      predict: B('Can the name of a parameter decide which bean arrives?', '¿El nombre de un parámetro puede decidir qué bean llega?'),
      scene: 1,
      run: 'byName',
      see: [T('Yes. The parameter is called `cashChannel`, and the service collects in cash.', 'Sí. El parámetro se llama `cashChannel`, y el servicio cobra en efectivo.', 'Ana pays 30 in cash')],
      why: B('With two candidates and nothing else to choose with, the container looks for the bean with the same name as the parameter. It is its last resort before failing.', 'Con dos candidatos y nada más con qué elegir, el contenedor busca el que se llama como el parámetro. Es su último recurso antes de fallar.'),
      limit: B('It works, but nothing in the code says that this name matters. Whoever renames the parameter does not know what they are breaking.', 'Funciona, pero nada en el código dice que ese nombre importa. Quien renombra el parámetro no sabe lo que está rompiendo.'),
      change: {
        text: B('In the constructor of `FeeServiceByName`, call the parameter `channel`, write `this.channel = channel` and run it again.', 'En el constructor de `FeeServiceByName`, llamá `channel` al parámetro, escribí `this.channel = channel` y volvé a correr.'),
        result: B('It ends with `FAILED`: the context no longer starts, and the reason is the `NoUniqueBeanDefinitionException` of the first step.', 'Termina con `FAILED`: el contexto ya no arranca, y la razón es la `NoUniqueBeanDefinitionException` del primer paso.'),
        covered: 'twoCandidates',
      },
    },
    {
      title: B('A preferred bean', 'Un bean preferido'),
      text: B('`PrimaryConfig` has the same two beans, with `@Primary` on `cardChannel`. The experiment uses it with `FeeService`, which did not start in the first step. Then it asks the container for a `PaymentChannel` with `getBean`, by type.', '`PrimaryConfig` tiene los mismos dos beans, con `@Primary` en `cardChannel`. El experimento la usa con `FeeService`, el que no arrancaba. Después le pide al contenedor un `PaymentChannel` con `getBean`, por tipo.'),
      open: ['PrimaryConfig.java', 'FeeService.java'],
      predict: B('What has to change in `FeeService` for it to start?', '¿Qué tiene que cambiar en `FeeService` para que arranque?'),
      scene: 2,
      run: 'withPrimary',
      see: [T('Nothing. It starts, and collects by card. `getBean` gives the card too.', 'Nada. Arranca, y cobra con tarjeta. `getBean` también da la tarjeta.', 'Ana pays 30 by card', 'getBean gives: CardChannel')],
      why: B('`@Primary` goes on the bean, not on the class that asks. Between several candidates, the container gives the preferred one, and `getBean` by type follows the same rule.', '`@Primary` va en el bean, no en quien pide. Entre varios candidatos, el contenedor da el preferido, y `getBean` por tipo sigue la misma regla.'),
      limit: B('It decides for every class that asks for a `PaymentChannel` and says nothing else, including the ones that somebody writes tomorrow.', 'Decide por todas las clases que piden un `PaymentChannel` y no dicen nada más, incluidas las que alguien escriba mañana.'),
      change: {
        text: B('In `PrimaryConfig`, write `@Primary` also on `cashChannel` and run it again.', 'En `PrimaryConfig`, escribí `@Primary` también en `cashChannel` y volvé a correr.'),
        result: B('It ends with `FAILED`: the context does not start. The exception is the same as in the first step, and its message now says `more than one \'primary\' bean found`.', 'Termina con `FAILED`: el contexto no arranca. La excepción es la misma del primer paso, y su mensaje ahora dice `more than one \'primary\' bean found`.'),
        covered: 'twoPrimaries',
      },
    },
    {
      title: B('The preferred one against the name', 'El preferido contra el nombre'),
      text: B('Now both at once: the configuration is `PrimaryConfig`, which prefers the card, and the service is `FeeServiceByName`, whose parameter is called `cashChannel`.', 'Ahora los dos a la vez: la configuración es `PrimaryConfig`, que prefiere la tarjeta, y el servicio es `FeeServiceByName`, con su parámetro llamado `cashChannel`.'),
      open: ['PrimaryConfig.java', 'FeeServiceByName.java'],
      predict: B('A moment ago this service collected in cash. And now?', 'Hace un momento este servicio cobraba en efectivo. ¿Y ahora?'),
      scene: 2,
      run: 'primaryAndName',
      see: [T('By card, although the parameter says something else.', 'Con tarjeta, aunque el parámetro diga otra cosa.', 'Ana pays 30 by card')],
      why: B('The name is looked at only when there is no preferred bean. Here there is one, so the choice ends before getting to the name.', 'El nombre se mira solo cuando no hay un bean preferido. Acá hay uno, así que la elección termina antes de llegar al nombre.'),
      limit: B('There is no error and no warning: adding `@Primary` in the configuration changed what this service does, and nobody touched its class.', 'No hay ni un error ni un aviso: agregar `@Primary` en la configuración cambió lo que hace este servicio, y nadie tocó su clase.'),
    },
    {
      title: B('Say it with a qualifier', 'Decirlo con un calificador'),
      text: B('In `FeeServiceByQualifier`, the parameter is called `channel` and has `@Qualifier("cashChannel")` in front. The configuration is `ClubConfig` again, with no preferred bean.', 'En `FeeServiceByQualifier`, el parámetro se llama `channel` y tiene adelante `@Qualifier("cashChannel")`. La configuración es otra vez `ClubConfig`, sin ningún preferido.'),
      open: ['FeeServiceByQualifier.java', 'ClubConfig.java'],
      predict: B('In `ClubConfig` nobody wrote `@Qualifier`. Will there be a bean that answers to `cashChannel`?', 'En `ClubConfig` nadie escribió `@Qualifier`. ¿Va a haber un bean que responda a `cashChannel`?'),
      scene: 1,
      run: 'withQualifier',
      see: [T('Yes: it collects in cash.', 'Sí: cobra en efectivo.', 'Ana pays 30 in cash')],
      why: B('A bean without a qualifier of its own answers to its name, and the name of this one is that of its method.', 'Un bean sin un calificador propio responde a su nombre, y el nombre de este es el de su método.'),
      limit: B('The text between quotes is not checked by the compiler. If it is badly written, you find out at startup.', 'El texto entre comillas no lo controla el compilador. Si está mal escrito, te enterás al arrancar.'),
      change: {
        text: B('In `FeeServiceByQualifier`, write `@Qualifier("transferChannel")`, which no bean has, and run it again.', 'En `FeeServiceByQualifier`, escribí `@Qualifier("transferChannel")`, que no tiene ningún bean, y volvé a correr.'),
        result: B('It ends with `FAILED`, with a `NoSuchBeanDefinitionException`: there were two candidates, and the qualifier left none.', 'Termina con `FAILED`, con una `NoSuchBeanDefinitionException`: había dos candidatos, y el calificador no dejó ninguno.'),
        covered: 'unknownQualifier',
      },
    },
    {
      title: B('The preferred one against the qualifier', 'El preferido contra el calificador'),
      text: B('The last combination: the configuration prefers the card, and the service asks for the cash with its qualifier. In your IDE, put a breakpoint on the `println` of this method, run it with Debug and open `service`.', 'El último cruce: la configuración prefiere la tarjeta, y el servicio pide el efectivo con su calificador. En tu IDE, poné un breakpoint en el `println` de este método, correlo con Debug y abrí `service`.'),
      open: ['PrimaryConfig.java', 'FeeServiceByQualifier.java', 'TwoCandidatesTest.java'],
      predict: B('`@Primary` won against the name. Will it also win against `@Qualifier`?', '`@Primary` le ganó al nombre. ¿También le va a ganar a `@Qualifier`?'),
      scene: 2,
      run: 'primaryAndQualifier',
      see: [
        T('No. The qualifier wins, and it collects in cash.', 'No. Gana el calificador, y cobra en efectivo.', 'Ana pays 30 in cash'),
        I('The field `channel` of `service` is an object of the class `CashChannel`.', 'El campo `channel` de `service` es un objeto de la clase `CashChannel`.'),
      ],
      why: B('The qualifier leaves out the candidates that do not have it. Only one was left, so there was nothing to prefer.', 'El calificador deja afuera a los candidatos que no lo tienen. Quedó uno solo, así que no hubo nada que preferir.'),
      limit: B('The two work together: a preferred bean for the usual case, and a qualifier in the class that needs the other one. But if no bean has that qualifier, the preferred one does not come to the rescue: the context does not start.', 'Los dos conviven bien: un bean preferido para el caso habitual, y un calificador en la clase que necesita el otro. Pero si ningún bean tiene ese calificador, el preferido no viene al rescate: el contexto no arranca.'),
    },
  ],

  takeaway: B(
    'Injection looks by type. With two candidates, Spring does not guess: `@Qualifier` filters first, then the bean with `@Primary` is preferred, and the name of the parameter is the last resort. If nothing decides, the context does not start, with a `NoUniqueBeanDefinitionException`.',
    'La inyección busca por tipo. Con dos candidatos, Spring no adivina: primero filtra `@Qualifier`, después se prefiere el bean con `@Primary`, y el nombre del parámetro es el último recurso. Si nada decide, el contexto no arranca, con una `NoUniqueBeanDefinitionException`.',
  ),

  source: ['Spring Framework 5.3 · Fine-tuning annotation-based autowiring with qualifiers', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-autowired-annotation-qualifiers'],

  changed: {
    since: '6.1',
    text: B('Since Spring Framework 6.1, choosing by the name of the parameter requires compiling with the option `-parameters`.', 'Desde Spring Framework 6.1, elegir por el nombre del parámetro requiere compilar con la opción `-parameters`.'),
    source: ['Spring Framework · Fine-tuning annotation-based autowiring with qualifiers', 'https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/autowired-qualifiers.html'],
  },

  terms: [
    {
      id: 'qualifier',
      short: B('The annotation that says which of the candidates of a type is needed. It goes on the parameter or on the field, with a value.', 'La anotación que dice cuál de los candidatos de un tipo hace falta. Va en el parámetro o en el campo, con un valor.'),
      more: B('A bean without a qualifier of its own answers to its name. The value does not have to be unique: it is a filter over the beans of the type, and it is applied before looking for the preferred one.', 'Un bean sin un calificador propio responde a su nombre. El valor no tiene que ser único: es un filtro sobre los beans del tipo, y se aplica antes de buscar el preferido.'),
      match: { en: ['@Qualifier', 'qualifier', 'qualifiers'], es: ['@Qualifier', 'calificador', 'calificadores'] },
      see: ['primary', 'bean-name', 'autowired'],
      scene: 1,
    },
    {
      id: 'primary',
      short: B('The annotation of the bean that is preferred when several candidates of a type are left.', 'La anotación del bean que se prefiere cuando quedan varios candidatos de un tipo.'),
      more: B('It goes on the `@Bean` method or on the class with its stereotype, not on the class that asks. `getBean` by type also gives that bean. If two candidates have it, the container cannot choose.', 'Va en el método `@Bean` o en la clase con su stereotype, no en quien pide. `getBean` por tipo también da ese bean. Si la tienen dos candidatos, el contenedor no puede elegir.'),
      match: { en: ['@Primary', 'preferred bean'], es: ['@Primary', 'bean preferido'] },
      see: ['qualifier', 'autowired'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('There are two beans of the type `PaymentChannel`, and `FeeService` asks for one in its constructor. Nothing says which one. What happens?', 'Hay dos beans del tipo `PaymentChannel`, y `FeeService` pide uno en su constructor. Nada dice cuál. ¿Qué pasa?'),
      [
        B('It receives the first one that the configuration declares', 'Recibe el primero que declara la configuración'),
        B('The context does not start, and the error names both', 'El contexto no arranca, y el error nombra a los dos'),
        B('The context starts, and it fails when a fee is collected', 'El contexto arranca, y falla al cobrar una cuota'),
      ],
      1,
      B('The search is by type, and both fit. Without a qualifier, a preferred bean or a name that matches, Spring throws a `NoUniqueBeanDefinitionException` at startup.', 'La búsqueda es por tipo, y los dos sirven. Sin un calificador, un bean preferido o un nombre que coincida, Spring lanza una `NoUniqueBeanDefinitionException` al arrancar.'),
      [
        B('The order of the recipes is not a way of choosing: in the experiment `twoCandidates` the card came first, and it was not given.', 'El orden de las recetas no es una manera de elegir: en el experimento `twoCandidates` la tarjeta estaba primera, y no la recibió.'),
        null,
        B('The service receives its channel when it is created, and that is at startup. It never gets to collect.', 'El servicio recibe su canal cuando se lo crea, y eso es al arrancar. Nunca llega a cobrar.'),
      ],
      tip(
        2,
        at('Bruno leaves a note for the storekeeper of the club: for the match on Saturday, one ball.', 'Bruno le deja una nota a quien cuida el depósito del club: para el partido del sábado, una pelota.', { note: P.B(30, 65, 200, 70, ['one ball', 'una pelota'], 'hot', ['note of Bruno', 'nota de Bruno']) }),
        at('In the store there are two: one for football and one for volleyball. The rule of the store is never to guess.', 'En el depósito hay dos: una de fútbol y una de vóley. La regla del depósito es no adivinar nunca.', { a: P.A(236, 100, 352, 100), store: P.L(360, 45, 240, 110), b1: P.R(375, 87, ['football', 'fútbol'], 'gold', 100), b2: P.R(485, 87, ['volleyball', 'vóley'], 'gold', 100), ...P.Q(['What does the storekeeper do with the note?', '¿Qué hace con la nota quien cuida el depósito?'], 'hot', 200) }),
        at('Gives it back before Saturday: there are two, football and volleyball; which one? The note is the constructor, the balls are the beans, and the note that comes back is the exception.', 'La devuelve antes del sábado: hay dos, de fútbol y de vóley; ¿cuál? La nota es el constructor, las pelotas son los beans, y la nota devuelta es la excepción.', { a: P.A(352, 100, 236, 100, 'hot'), note: P.B(30, 65, 200, 70, ['there are 2: which one?', 'hay 2: ¿cuál?'], 'bad', ['the note comes back', 'la nota vuelve']), ...P.Q(['two fit, and nobody guesses', 'dos sirven, y nadie adivina'], 'ok', 200) }),
      ),
    ),
    Q(
      B('`cardChannel` has `@Primary`. A service asks for `@Qualifier("cashChannel") PaymentChannel channel`. What does it receive?', '`cardChannel` tiene `@Primary`. Un servicio pide `@Qualifier("cashChannel") PaymentChannel channel`. ¿Qué recibe?'),
      [
        B('The card, because the preferred bean is for the whole context', 'La tarjeta, porque el preferido vale para todo el contexto'),
        B('The cash, because the qualifier filters before that', 'El efectivo, porque el calificador filtra antes'),
        B('Nothing: the two contradict each other and the startup fails', 'Nada: los dos se contradicen y el arranque falla'),
      ],
      1,
      B('The qualifier leaves only the candidates that have it. `cashChannel` is alone, and there is nobody to prefer.', 'El calificador deja solo a los candidatos que lo tienen. `cashChannel` queda solo, y no hay a quién preferir.'),
      [
        B('It is for those who say nothing. This service says exactly what it wants, as in the experiment `primaryAndQualifier`.', 'Vale para quienes no dicen nada. Este servicio dice exactamente lo que quiere, como en el experimento `primaryAndQualifier`.'),
        null,
        B('They do not clash, because they act one after the other. What fails is two beans with `@Primary`, or a qualifier that nobody has.', 'No chocan, porque actúan uno después del otro. Lo que falla es tener dos beans con `@Primary`, o un calificador que no tiene nadie.'),
      ],
      tip(
        2,
        at('In the bar of the club there is coffee and tea. A sign says: if nobody says anything, coffee.', 'En la cantina del club hay café y té. Un cartel dice: si nadie dice nada, café.', { bar: P.L(330, 50, 270, 90), c: P.R(350, 82, ['coffee', 'café'], 'gold', 100), d: P.R(480, 82, ['tea', 'té'], '', 100), sign: P.X(400, 70, ['the usual', 'lo de siempre'], 'dim') }),
        at('Bruno sits down and says nothing: coffee. Ana writes on her order: tea.', 'Bruno se sienta y no dice nada: café. Ana escribe en su pedido: té.', { bruno: P.B(30, 35, 170, 46, 'Bruno', '', '...'), ana: P.B(30, 110, 170, 46, 'Ana', 'hot', ['tea', 'té']), ...P.Q(['Does the sign matter for Ana?', '¿El cartel cuenta para Ana?'], 'hot', 205) }),
        at('No: with her order, tea is the only thing left to serve. The sign is the preferred bean, and the order of Ana is the qualifier.', 'No: con su pedido, lo único que queda para servir es el té. El cartel es el bean preferido, y el pedido de Ana es el calificador.', { a: P.A(206, 133, 474, 108, 'hot'), c: P.R(350, 82, ['coffee', 'café'], 'dim', 100), d: P.R(480, 82, ['tea', 'té'], 'ok', 100), ...P.Q(['Ana said it: no need for the sign', 'quien lo dice no necesita el cartel'], 'ok', 205) }),
      ),
    ),
    Q(
      B('`cardChannel` has `@Primary`. Another service asks for `PaymentChannel cashChannel` in its constructor, with no annotation. What does it receive?', '`cardChannel` tiene `@Primary`. Otro servicio pide `PaymentChannel cashChannel` en su constructor, sin ninguna anotación. ¿Qué recibe?'),
      [
        B('The card, because the name is looked at last', 'La tarjeta, porque el nombre se mira al final'),
        B('The cash, because the parameter has the name of that bean', 'El efectivo, porque el parámetro se llama como ese bean'),
        B('The cash, because the one who asks always has the last word', 'El efectivo, porque quien pide siempre tiene la última palabra'),
      ],
      0,
      B('There are two candidates and one is preferred: the choice ends there. The name of the parameter only counts when there is no preferred bean.', 'Hay dos candidatos y uno es el preferido: la elección termina ahí. El nombre del parámetro solo cuenta cuando no hay un bean preferido.'),
      [
        null,
        B('That is what happened with `ClubConfig`, where there was no preferred bean. With `PrimaryConfig`, `primaryAndName` printed something else.', 'Eso pasó con `ClubConfig`, donde no había un bean preferido. Con `PrimaryConfig`, `primaryAndName` imprimió otra cosa.'),
        B('Only with `@Qualifier`. Every parameter needs some name, and Spring does not take that name as an order.', 'La tiene si usa `@Qualifier`. Un parámetro necesita algún nombre, y Spring no lo toma como una orden.'),
      ],
      tip(
        2,
        at('To choose the ball of a match, the store has two rules, in order. First: is there one marked for today? Second: the one of the color of the bag.', 'Para elegir la pelota de un partido, el depósito tiene dos reglas, en orden. Primera: ¿hay una marcada para hoy? Segunda: la del color del bolso.', { r1: P.B(30, 40, 230, 40, ['1. the marked one', '1. la marcada']), r2: P.B(30, 95, 230, 40, ['2. the color of the bag', '2. el color del bolso']) }),
        at('The bag of Bruno is blue. In the store there are a blue ball and a red one, and the red one is marked for today.', 'El bolso de Bruno es azul. En el depósito hay una pelota azul y una roja, y la roja está marcada para hoy.', { bag: P.B(330, 110, 270, 40, ['blue bag', 'bolso azul'], 'hot'), red: P.R(340, 47, ['red, marked', 'roja, marcada'], 'gold', 120), blue: P.R(475, 47, ['blue', 'azul'], '', 115), ...P.Q(['Does anybody get to look at the bag?', '¿Alguien llega a mirar el bolso?'], 'hot', 200) }),
        at('No: the first rule already gave one, the red. The mark is @Primary, and the color of the bag is the name of the parameter.', 'No: la primera regla ya dio una, la roja. La marca es @Primary, y el color del bolso es el nombre del parámetro.', { r1: P.B(30, 40, 230, 40, ['1. the marked one', '1. la marcada'], 'ok'), r2: P.B(30, 95, 230, 40, ['2. the color of the bag', '2. el color del bolso'], 'dim'), red: P.R(340, 47, ['red, marked', 'roja, marcada'], 'ok', 120), blue: P.R(475, 47, ['blue', 'azul'], 'dim', 115), ...P.Q(['the second rule is not reached', 'a la segunda regla no se llega'], 'ok', 200) }),
      ),
    ),
  ],
}));

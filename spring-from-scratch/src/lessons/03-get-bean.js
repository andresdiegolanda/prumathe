/* 03 Asking the context for a bean: the context starts from a configuration class and hands over its
   beans by type, by name or by both. It hands one over only when there is exactly one candidate;
   with none, or with more than one and none of them preferred, it throws an exception. */
SPRING_LESSON('get-bean', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Start the context, ask it for a bean, and see what it does when there is none, or when there are two.', 'Arrancá el contexto, pedile un bean, y mirá qué hace cuando no hay ninguno, o cuando hay dos.'),

  scenes: [
    F(
      B('First the context starts', 'Primero arranca el contexto'),
      [
        M('This line creates the context: `AnnotationConfigApplicationContext` is a container that reads configuration classes. Between the parentheses goes yours.', 'Esta línea crea el contexto: `AnnotationConfigApplicationContext` es un contenedor que lee clases de configuración. Entre los paréntesis va la tuya.', { mark: ['main:2', 'main:3'], at: 'main' }),
        M('The context reads the three recipes and creates the three beans. Nobody has asked it for anything yet.', 'El contexto lee las tres recetas y crea los tres beans. Todavía nadie le pidió nada.', { go: ['ClubConfig', 'config', 'slot-service', 'green'], add: [['bean', 'service', 450, 140, 230, 'memberService', 'MemberService'], ['bean', 'cash', 450, 226, 230, 'cash', 'CashPayment', 'PaymentMethod'], ['bean', 'card', 450, 312, 230, 'card', 'CardPayment', 'PaymentMethod']], mark: ['config'], at: 'service' }),
        M('Only then does the line end, and the variable `context` holds a context that is ready. From here on, your code can ask it for beans.', 'Recién ahí termina la línea, y la variable `context` tiene un contexto listo. De acá en más, tu código le puede pedir beans.', { go: ['context', 'container', 'main:1', 'green'], mark: ['main:1'], at: 'main' }),
      ],
      B('The beans of this configuration exist before anybody asks for them. That is what Spring does by default; a bean can also be told to wait until the first time somebody needs it.', 'Los beans de esta configuración existen antes de que alguien los pida. Es lo que Spring hace por defecto; a un bean también se le puede decir que espere hasta la primera vez que alguien lo necesite.'),
    ),
    F(
      B('Three ways of asking', 'Tres formas de pedir'),
      [
        M('The context works like a counter: a request arrives and a bean comes out. This one says only a type, `MemberService`, and the context looks for the bean of that type.', 'El contexto funciona como una ventanilla: llega un pedido y sale un bean. Este dice solo un tipo, `MemberService`, y el contexto busca el bean de ese tipo.', { go: ['MemberService', 'ask:2', 'service', 'purple'], mark: ['ask:2', 'service'], at: 'service' }),
        M('There is one, and it hands it over. Your code receives it as a `MemberService`, ready to use.', 'Hay uno, y lo entrega. Tu código lo recibe como un `MemberService`, listo para usar.', { go: ['memberService', 'service', [396, 131], 'green'], mark: ['ask:1'], at: 'ask' }),
        M('This other request says only a name, `card`. The bean comes out, but a name says nothing about the type: Java sees an `Object`, and to use it you have to cast it.', 'Este otro pedido dice solo un nombre, `card`. El bean sale, pero un nombre no dice nada del tipo: Java ve un `Object`, y para usarlo hay que hacer un cast.', { go: ['card', 'ask:3', 'card', 'purple'], mark: ['ask:3', 'card'], at: 'card' }),
        M('With both, the name chooses the bean and the type says what your code expects. It arrives as a `PaymentMethod`, with no cast.', 'Con los dos, el nombre elige el bean y el tipo dice qué espera tu código. Llega como un `PaymentMethod`, sin cast.', { go: ['card', 'card', [375, 182], 'green'], mark: ['ask:4', 'ask:5', 'card'], at: 'ask' }),
      ],
      B('`getBean` is for whoever is outside, like a test. The classes of the club do not call it: they receive what they need, and that way they do not depend on Spring.', '`getBean` es para quien está afuera, como un test. Las clases del club no lo llaman: reciben lo que necesitan, y así no dependen de Spring.'),
    ),
    F(
      B('None, or more than one', 'Ninguno, o más de uno'),
      [
        M('The test asks for a `BookingService`. That class exists in the project, but the configuration declares no bean of that type: there are zero candidates, and the context throws an exception.', 'El test pide un `BookingService`. Esa clase existe en el proyecto, pero la configuración no declara ningún bean de ese tipo: hay cero candidatos, y el contexto lanza una excepción.', { go: ['BookingService', 'ask:1', 'desk', 'purple'], add: [['card', 35, 200, 340, 46, 'NoSuchBeanDefinitionException', B('BookingService: 0 candidates', 'BookingService: 0 candidatos'), 'red']], mark: ['ask:1'], at: 'ask' }),
        M('Now it asks for a `PaymentMethod`, and two beans are of that type. The context does not choose for you: it throws another exception, which says that there is not a single one.', 'Ahora pide un `PaymentMethod`, y dos beans son de ese tipo. El contexto no elige por vos: lanza otra excepción, que dice que no hay uno solo.', { go: ['PaymentMethod', 'ask:2', 'desk', 'purple'], add: [['card', 35, 254, 340, 46, 'NoUniqueBeanDefinitionException', B('PaymentMethod: 2 candidates, cash and card', 'PaymentMethod: 2 candidatos, cash y card'), 'red']], mark: ['ask:2', 'cash', 'card'], at: 'cash' }),
        M('The third request adds the name. Only one bean is called `card`, so there is nothing to choose, and it comes out.', 'El tercer pedido agrega el nombre. Un solo bean se llama `card`, así que no hay nada que elegir, y sale.', { go: ['card', 'card', [375, 166], 'green'], mark: ['ask:3', 'card'], at: 'card' }),
      ],
      B('Two candidates are a failure only while neither has `@Primary`, the mark of the preferred one. A name also removes the doubt, but it is only text: if you misspell it, the code compiles all the same, and you find out when it runs.', 'Dos candidatos son una falla solo mientras ninguno tenga `@Primary`, la marca del preferido. Un nombre también saca la duda, pero es solo texto: si lo escribís mal, el código compila igual, y te enterás cuando corre.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('ASKING THE CONTEXT FOR A BEAN', 'PEDIRLE UN BEAN AL CONTEXTO');
    const info = {
      service: t('The only bean of the type MemberService.', 'El único bean del tipo MemberService.'),
      cash: t('One of the two ways of paying. Its class is CashPayment, and its recipe declares the type PaymentMethod.', 'Una de las dos formas de pagar. Su clase es CashPayment, y su receta declara el tipo PaymentMethod.'),
      card: t('The other way of paying. Its class is CardPayment, and its recipe declares the type PaymentMethod.', 'La otra forma de pagar. Su clase es CardPayment, y su receta declara el tipo PaymentMethod.'),
    };

    if (step === 0) {
      const who = k.value('who', 'spring'), boot = who === 'boot', touched = k.state.who !== undefined;
      let s = k.heading(title, t('The context creates its beans, and then it is ready.', 'El contexto crea sus beans, y después está listo.')) + k.moment('start');
      s += k.container('container', 405, 108, 320, 290);
      s += k.code('main', 35, 96, 330, t('your code', 'tu código'), ['var context =', boot ? '  SpringApplication.run(' : '  new AnnotationConfigApplicationContext(', '    ClubConfig.class);'], {
        mark: touched ? [2] : [],
        info: t('The line that starts the context.', 'La línea que arranca el contexto.'),
        lines: {
          1: t('The variable receives the context when it is ready.', 'La variable recibe el contexto cuando está listo.'),
          2: boot ? t('In an application with Spring Boot, this method creates the context, starts it and returns it.', 'En una aplicación con Spring Boot, este método crea el contexto, lo arranca y lo devuelve.') : t('A context that reads configuration classes.', 'Un contexto que lee clases de configuración.'),
          3: t('Your configuration class. You can pass more than one.', 'Tu clase de configuración. Podés pasar más de una.'),
        },
      });
      s += k.code('config', 35, 212, 330, 'ClubConfig.java', ['@Bean MemberService memberService()', '@Bean PaymentMethod cash()', '@Bean PaymentMethod card()'], { info: t('Three recipes, shortened: three methods, three beans. Two of them are of the same type.', 'Tres recetas, abreviadas: tres métodos, tres beans. Dos de ellos son del mismo tipo.') });
      s += k.line(200, 184, 200, 208, C.orange) + k.line(369, 254, 401, 254, C.orange);
      const beans = [['service', 140, 'memberService', 'MemberService'], ['cash', 226, 'cash', 'CashPayment', 'PaymentMethod'], ['card', 312, 'card', 'CardPayment', 'PaymentMethod']];
      // On the edge of a card, the type that its recipe declares.
      for (const [id, y, name, type, declared] of beans) {
        s += touched
          ? k.bean(id, 450, y, 230, name, type, { info: info[id], scope: declared })
          : k.bean(`slot-${id}`, 450, y, 230, t('not yet', 'todavía no'), '', { state: 'ghost', info: t('The place of a bean that the context is about to create.', 'El lugar de un bean que el contexto está por crear.') });
      }
      k.toggle('who', 'Who creates the context', 'Quién crea el contexto', [['spring', 'Your code, with new', 'Tu código, con new'], ['boot', 'SpringApplication.run', 'SpringApplication.run']], who);
      return s;
    }

    const desk = () => k.box(400, 150, 74, 30, 'getBean', '', C.green, 'desk', t('The counter: a request comes in, and a bean goes out, or an exception.', 'La ventanilla: entra un pedido, y sale un bean, o una excepción.'));

    if (step === 1) {
      const how = k.value('how', 'type'), touched = k.state.how !== undefined;
      let s = k.heading(title, t('By type, by name, or by both.', 'Por tipo, por nombre, o por los dos.')) + k.moment('call');
      s += k.container('container', 437, 108, 288, 290);
      s += k.code('ask', 35, 96, 340, t('a test', 'un test'), ['MemberService service =', '  context.getBean(MemberService.class);', 'Object byName = context.getBean("card");', 'PaymentMethod card =', '  context.getBean("card", PaymentMethod.class);'], {
        size: 11,
        color: C.purple,
        mark: touched ? { type: [1, 2], name: [3], both: [4, 5] }[how] : [],
        info: t('Three requests to the context. Look at the type of each variable.', 'Tres pedidos al contexto. Mirá el tipo de cada variable.'),
        lines: {
          2: t('By type: what comes back already has that type.', 'Por tipo: lo que vuelve ya tiene ese tipo.'),
          3: t('By name: what comes back is an Object.', 'Por nombre: lo que vuelve es un Object.'),
          5: t('By both: the name chooses, and the type checks.', 'Por los dos: el nombre elige, y el tipo comprueba.'),
        },
      });
      s += k.bean('service', 482, 140, 225, 'memberService', 'MemberService', { info: info.service });
      s += k.bean('cash', 482, 226, 225, 'cash', 'CashPayment', { info: info.cash, scope: 'PaymentMethod' });
      s += k.bean('card', 482, 312, 225, 'card', 'CardPayment', { info: info.card, scope: 'PaymentMethod' });
      s += desk();
      if (touched) {
        const type = { type: 'MemberService', name: 'Object', both: 'PaymentMethod' }[how];
        s += k.box(35, 312, 340, 56, type, t('the type that your code receives', 'el tipo que recibe tu código'), C.purple, 'got', t('The bean is the same one that the context keeps; this is how Java sees it.', 'El bean es el mismo que guarda el contexto; así es como lo ve Java.'));
        s += how === 'type' ? k.call(478, 196, 379, 322, { back: true }) : k.call(478, 340, 379, 340, { back: true });
      }
      k.toggle('how', 'Ask', 'Pedir', [['type', 'By type', 'Por tipo'], ['name', 'By name', 'Por nombre'], ['both', 'By both', 'Por los dos']], how);
      return s;
    }

    const count = k.value('count', 'two'), touched = k.state.count !== undefined;
    let s = k.heading(title, t('One candidate comes out. None, or two, is an exception.', 'Un candidato sale. Ninguno, o dos, es una excepción.')) + k.moment('call');
    s += k.container('container', 437, 108, 288, 290);
    s += k.code('ask', 35, 96, 340, t('a test', 'un test'), ['context.getBean(BookingService.class);', 'context.getBean(PaymentMethod.class);', 'context.getBean("card", PaymentMethod.class);'], {
      size: 11,
      color: C.purple,
      mark: touched ? [2] : [],
      info: t('Three requests. How many beans fit each one?', 'Tres pedidos. ¿Cuántos beans le sirven a cada uno?'),
      lines: {
        1: t('No bean has this type.', 'Ningún bean tiene este tipo.'),
        2: t('The beans cash and card are of this type.', 'Los beans cash y card son de este tipo.'),
        3: t('The name leaves only one.', 'El nombre deja uno solo.'),
      },
    });
    s += k.bean('service', 482, 140, 225, 'memberService', 'MemberService', { info: info.service });
    s += k.bean('cash', 482, 226, 225, 'cash', 'CashPayment', { info: info.cash, ...(count === 'none' ? { state: 'gone' } : { scope: 'PaymentMethod' }) });
    s += k.bean('card', 482, 312, 225, 'card', 'CardPayment', { info: info.card, ...(count === 'two' ? { scope: 'PaymentMethod' } : { state: 'gone' }) });
    s += desk();
    if (touched) {
      const answer = {
        two: ['NoUniqueBeanDefinitionException', t('PaymentMethod: 2 candidates, cash and card', 'PaymentMethod: 2 candidatos, cash y card'), C.red],
        one: ['cash', t('PaymentMethod: 1 candidate, and it comes out', 'PaymentMethod: 1 candidato, y sale'), C.green],
        none: ['NoSuchBeanDefinitionException', t('PaymentMethod: 0 candidates', 'PaymentMethod: 0 candidatos'), C.red],
      }[count];
      s += k.box(35, 254, 340, 46, answer[0], answer[1], answer[2], 'answer', t('What the second request gives with this configuration.', 'Lo que da el segundo pedido con esta configuración.'));
    }
    k.toggle('count', 'Beans of the type PaymentMethod', 'Beans del tipo PaymentMethod', [['two', 'Two', 'Dos'], ['one', 'One', 'Uno'], ['none', 'None', 'Ninguno']], count);
    return s;
  },

  experiment: B('In the third scene, leave one bean of the type `PaymentMethod`, and then none. What does the same request give each time?', 'En la tercera escena, dejá un solo bean del tipo `PaymentMethod`, y después ninguno. ¿Qué da cada vez el mismo pedido?'),

  lab: [
    {
      title: B('Before anybody asks', 'Antes de que alguien pida'),
      text: B('`LoudConfig`, at the end of the test class, declares one bean, and its method prints a line when it runs. The experiment starts the context, says that it is ready, and only then asks for the bean.', '`LoudConfig`, al final de la clase de test, declara un solo bean, y su método imprime una línea cuando corre. El experimento arranca el contexto, avisa que está listo, y recién ahí pide el bean.'),
      open: ['GetBeanTest.java', 'MemberService.java'],
      predict: B('Will the line of the method come out before `The context is ready`, or after?', '¿La línea del método va a salir antes de `The context is ready`, o después?'),
      scene: 0,
      run: 'startsFirst',
      see: [T('Before: when the context is ready, the bean already exists.', 'Antes: cuando el contexto está listo, el bean ya existe.', 'Starting the context', 'memberService() runs', 'The context is ready', 'Hello, Ana')],
      why: B('With a class between the parentheses, `new AnnotationConfigApplicationContext(...)` reads its recipes, creates the beans and only then returns. `getBean` hands over what was already there.', 'Con una clase entre los paréntesis, `new AnnotationConfigApplicationContext(...)` lee sus recetas, crea los beans y recién ahí devuelve. `getBean` entrega lo que ya estaba.'),
      limit: B('It is what happens by default. Spring lets you mark a bean so that it is created the first time it is needed, and then the order would be another one.', 'Es lo que pasa por defecto. Spring deja marcar un bean para que se cree la primera vez que hace falta, y ahí el orden sería otro.'),
      change: {
        text: B('In this experiment, leave the parentheses empty, `new AnnotationConfigApplicationContext()`, and run it again.', 'En este experimento, dejá los paréntesis vacíos, `new AnnotationConfigApplicationContext()`, y volvé a correr.'),
        result: B('The method does not run, and `getBean` ends with `FAILED`: the context `has not been refreshed yet`. An empty context has to be given its classes with `register` and be started with `refresh()`.', 'El método no corre, y `getBean` termina con `FAILED`: el contexto `has not been refreshed yet`. A un contexto vacío hay que darle sus clases con `register` y arrancarlo con `refresh()`.'),
        covered: 'emptyContext',
      },
    },
    {
      title: B('Three ways, one bean', 'Tres formas, un bean'),
      text: B('Open `ClubConfig`: it declares three beans. The experiment asks for the same one, `memberService`, by type, by name and by both. Look at the type of each variable.', 'Abrí `ClubConfig`: declara tres beans. El experimento pide el mismo, `memberService`, por tipo, por nombre y por los dos. Mirá el tipo de cada variable.'),
      open: ['ClubConfig.java', 'GetBeanTest.java'],
      predict: B('Only one of the three needs a cast before calling `greet`. Which one?', 'Uno solo de los tres necesita un cast antes de llamar a `greet`. ¿Cuál?'),
      scene: 1,
      run: 'threeWays',
      see: [T('The three greet, and they are the same object.', 'Los tres saludan, y son el mismo objeto.', 'By type: Hello, Ana', 'By name: Hello, Ana', 'By both: Hello, Ana', 'Same object? true')],
      why: B('The one that is asked for by name. `getBean("memberService")` returns an `Object`, because from a text Java cannot know the type. With the class in the request, it can.', 'El que se pide por nombre. `getBean("memberService")` devuelve un `Object`, porque de un texto Java no puede saber el tipo. Con la clase en el pedido, sí.'),
      limit: B('The three requests give the same object because this is a common bean, of which the context keeps one. It does not prove that it is so for every bean.', 'Los tres pedidos dan el mismo objeto porque este es un bean común, del que el contexto guarda uno. No prueba que sea así con todos los beans.'),
    },
    {
      title: B('Something that is not there', 'Algo que no está'),
      text: B('`BookingService` is a class of this lab, and nobody declared it in `ClubConfig`. The experiment asks for it by its type, and then asks for a name that no bean has, `creditCard`.', '`BookingService` es una clase de este laboratorio, y nadie la declaró en `ClubConfig`. El experimento la pide por su tipo, y después pide un nombre que ningún bean tiene, `creditCard`.'),
      open: ['BookingService.java', 'ClubConfig.java'],
      predict: B('What will `getBean` return: `null`, a new object, or nothing at all?', '¿Qué va a devolver `getBean`: `null`, un objeto nuevo, o nada de nada?'),
      scene: 2,
      run: 'noCandidate',
      see: [T('Nothing: it throws an exception both times. These are its two messages.', 'Nada: lanza una excepción las dos veces. Estos son sus dos mensajes.', "No qualifying bean of type 'club.lab03.BookingService' available", "No bean named 'creditCard' available")],
      why: B('The context only hands over beans, and it only has the ones of its configuration. When none fits, it throws `NoSuchBeanDefinitionException`, and the message says what you asked for: a type or a name.', 'El contexto solo entrega beans, y solo tiene los de su configuración. Cuando ninguno sirve, lanza `NoSuchBeanDefinitionException`, y el mensaje dice qué le pediste: un tipo o un nombre.'),
      limit: B('The message says what is missing, not why. It can be a recipe that nobody wrote, or a configuration that was not the one you thought.', 'El mensaje dice qué falta, no por qué. Puede ser una receta que nadie escribió, o una configuración que no era la que creías.'),
    },
    {
      title: B('Two that fit', 'Dos que sirven'),
      text: B('In `ClubConfig`, `cash` and `card` are of the type `PaymentMethod`. The experiment asks for that type. In your IDE, put a breakpoint on the first `println` of this method, run it with Debug and open `problem` in the panel of variables.', 'En `ClubConfig`, `cash` y `card` son del tipo `PaymentMethod`. El experimento pide ese tipo. En tu IDE, poné un breakpoint en el primer `println` de este método, correlo con Debug y abrí `problem` en el panel de variables.'),
      open: ['ClubConfig.java', 'PaymentMethod.java', 'GetBeanTest.java'],
      predict: B('`cash` is declared first. Will the context hand over that one?', '`cash` está declarado primero. ¿El contexto va a entregar ese?'),
      scene: 2,
      run: 'twoCandidates',
      see: [
        T('It hands over none. The exception is another one, and it knows the two names.', 'No entrega ninguno. La excepción es otra, y sabe los dos nombres.', 'NoUniqueBeanDefinitionException', 'Candidates: [cash, card]'),
        I('In `problem`, the field `beanNamesFound` holds `cash` and `card`.', 'En `problem`, el campo `beanNamesFound` tiene `cash` y `card`.'),
      ],
      why: B('A request by type expects a single bean. The order of the methods does not count: with two that fit, choosing one would be guessing.', 'Un pedido por tipo espera un único bean. El orden de los métodos no cuenta: con dos que sirven, elegir uno sería adivinar.'),
      limit: B('It would hand one over if that one were marked as the preferred one, which comes later on. And look at the test: it expects a `NoSuchBeanDefinitionException` and it passes, because `NoUniqueBeanDefinitionException` extends it. A `catch` of the first one also catches this one, so read which one it is.', 'Entregaría uno si ese estuviera marcado como el preferido, que se ve más adelante. Y mirá el test: espera una `NoSuchBeanDefinitionException` y pasa, porque `NoUniqueBeanDefinitionException` la extiende. Un `catch` de la primera también atrapa esta, así que fijate cuál es.'),
    },
    {
      title: B('Say which one', 'Decir cuál'),
      text: B('The experiment asks for `card` twice, by name and type. The first time it says `PaymentMethod`; the second time, `MemberService`, which is a mistake.', 'El experimento pide `card` dos veces, por nombre y tipo. La primera vez dice `PaymentMethod`; la segunda, `MemberService`, que es un error.'),
      open: ['GetBeanTest.java', 'CardPayment.java'],
      predict: B('In the second request the name exists and the type exists too. What will the context do?', 'En el segundo pedido el nombre existe y el tipo también. ¿Qué va a hacer el contexto?'),
      scene: 2,
      run: 'nameAndType',
      see: [T('The first one pays. The second one is an exception, which says what it expected and what it found.', 'El primero paga. El segundo es una excepción, que dice qué esperaba y qué encontró.', 'Ana pays 30 by card', "Bean named 'card' is expected to be of type 'club.lab03.MemberService' but was actually of type 'club.lab03.CardPayment'")],
      why: B('The name chooses the bean, and then the type checks it. As `card` is not a `MemberService`, the context throws `BeanNotOfRequiredTypeException`, instead of giving you something that you cannot use.', 'El nombre elige el bean, y después el tipo lo comprueba. Como `card` no es un `MemberService`, el contexto lanza `BeanNotOfRequiredTypeException`, en vez de darte algo que no podés usar.'),
      limit: B('The check happens when the line runs, not when it compiles: for Java, the name is a text like any other.', 'La comprobación pasa cuando la línea corre, no cuando compila: para Java, el nombre es un texto como cualquier otro.'),
    },
    {
      title: B('The context that Spring Boot starts', 'El contexto que arranca Spring Boot'),
      text: B('Spring Boot is a project of Spring to build and start whole applications, and it starts them with `SpringApplication.run`. Here the experiment passes `ClubConfig` to it and keeps what it returns.', 'Spring Boot es un proyecto de Spring para armar y arrancar aplicaciones enteras, y las arranca con `SpringApplication.run`. Acá el experimento le pasa `ClubConfig` y se queda con lo que devuelve.'),
      open: ['GetBeanTest.java'],
      predict: B('Nobody writes `new` for the context. What will be the class of what `run` returns?', 'Nadie escribe el `new` del contexto. ¿De qué clase va a ser lo que devuelve `run`?'),
      scene: 0,
      run: 'withSpringApplication',
      see: [T('The same class that you created by hand, with the same bean inside.', 'La misma clase que creabas a mano, con el mismo bean adentro.', 'AnnotationConfigApplicationContext', 'Hello, Ana')],
      why: B('`SpringApplication.run` creates a context, starts it and returns it. What you ask it for, and how, does not change.', '`SpringApplication.run` crea un contexto, lo arranca y lo devuelve. Lo que le pedís, y cómo, no cambia.'),
      limit: B('It is that class because this is not a web application. In one, Spring Boot chooses another context, which also starts a server; `getBean` is the same.', 'Es esa clase porque esta no es una aplicación web. En una, Spring Boot elige otro contexto, que además levanta un servidor; `getBean` es el mismo.'),
    },
  ],

  takeaway: B(
    'The context starts from a configuration class, and `getBean` hands over a bean by type, by name or by both. There has to be exactly one candidate: with none it throws `NoSuchBeanDefinitionException`, and with several of that type and none preferred, `NoUniqueBeanDefinitionException`. By name alone you receive an `Object`.',
    'El contexto arranca a partir de una clase de configuración, y `getBean` entrega un bean por tipo, por nombre o por los dos. Tiene que haber exactamente un candidato: con ninguno lanza `NoSuchBeanDefinitionException`, y con varios de ese tipo y ninguno preferido, `NoUniqueBeanDefinitionException`. Solo por nombre recibís un `Object`.',
  ),

  source: ['Spring Framework 5.3 · Using the container', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-factory-client'],

  terms: [
    {
      id: 'get-bean',
      short: B('The method with which you ask the context for a bean: by its type, by its name or by both.', 'El método con el que le pedís un bean al contexto: por su tipo, por su nombre o por los dos.'),
      more: B('It returns one bean or throws an exception: `NoSuchBeanDefinitionException` when there is none, and `NoUniqueBeanDefinitionException` when several are of that type and none is marked as the preferred one. It is for whoever is outside, like a test; the classes of an application receive what they need.', 'Devuelve un bean o lanza una excepción: `NoSuchBeanDefinitionException` cuando no hay ninguno, y `NoUniqueBeanDefinitionException` cuando varios son de ese tipo y ninguno está marcado como el preferido. Es para quien está afuera, como un test; las clases de una aplicación reciben lo que necesitan.'),
      match: { en: ['getBean'], es: ['getBean'] },
      see: ['application-context', 'bean-name', 'dependency-injection'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('The context has two beans of the type `PaymentMethod`, `cash` and `card`, and neither is marked as the preferred one. What does `getBean(PaymentMethod.class)` do?', 'El contexto tiene dos beans del tipo `PaymentMethod`, `cash` y `card`, y ninguno está marcado como el preferido. ¿Qué hace `getBean(PaymentMethod.class)`?'),
      [
        B('It returns `cash`, which is the one that is declared first', 'Devuelve `cash`, que es el que está declarado primero'),
        B('It returns a list with the two, in the order of the methods', 'Devuelve una lista con los dos, en el orden de los métodos'),
        B('It throws an exception, because it expects a single candidate', 'Lanza una excepción, porque espera un único candidato'),
      ],
      2,
      B('A request by type needs exactly one candidate. With two, and none preferred, the context does not choose: it throws `NoUniqueBeanDefinitionException`, with the names of both.', 'Un pedido por tipo necesita exactamente un candidato. Con dos, y ninguno preferido, el contexto no elige: lanza `NoUniqueBeanDefinitionException`, con los nombres de los dos.'),
      [
        B('The order of the methods does not count. In the experiment `twoCandidates`, `cash` was first and it did not come out.', 'El orden de los métodos no cuenta. En el experimento `twoCandidates`, `cash` estaba primero y no salió.'),
        B('`getBean` with a type gives an object of that type, never a list.', '`getBean` con un tipo da un objeto de ese tipo, nunca una lista.'),
        null,
      ],
      tip(
        2,
        at('The club has one court. A member asks at the desk for the key of the court, and gets it.', 'El club tiene una cancha. Un socio pide en la recepción la llave de la cancha, y se la dan.', { ask: P.B(30, 70, 180, 54, ['the key of the court', 'la llave de la cancha']), a: P.A(216, 97, 372, 97), desk: P.L(380, 50, 230, 95), dn: P.X(495, 40, ['the keys', 'las llaves'], 'dim'), k1: P.R(395, 84, ['court 1', 'cancha 1'], 'ok', 90) }),
        at('The club opens a second court. Another member arrives and asks for exactly the same thing.', 'El club abre una segunda cancha. Llega otro socio y pide exactamente lo mismo.', { ask: P.B(30, 70, 180, 54, ['the key of the court', 'la llave de la cancha'], 'hot'), k1: P.R(395, 84, ['court 1', 'cancha 1'], 'gold', 90), k2: P.R(500, 84, ['court 2', 'cancha 2'], 'gold', 90), ...P.Q(['What should the person at the desk do?', '¿Qué tiene que hacer quien atiende?'], 'hot', 200) }),
        at('Say that the request is not enough: any key could be the wrong one. "The court" is the type; "court 2" would be the name.', 'Decir que con ese pedido no alcanza: cualquier llave podría ser la equivocada. «La cancha» es el tipo; «cancha 2» sería el nombre.', { a: null, ...P.Q(['no key until you say which one', 'no hay llave hasta que digas cuál'], 'ok', 200) }),
      ),
    ),
    Q(
      B('A recipe says `@Bean PaymentMethod card()`, and its method returns a `CardPayment`. In your code, which type does `context.getBean("card")` have?', 'Una receta dice `@Bean PaymentMethod card()`, y su método devuelve un `CardPayment`. En tu código, ¿de qué tipo es `context.getBean("card")`?'),
      [
        B('`CardPayment`, the class of the object that the context keeps', '`CardPayment`, la clase del objeto que guarda el contexto'),
        B('`Object`, and you have to cast it before you use it', '`Object`, y tenés que hacer un cast antes de usarlo'),
        B('`PaymentMethod`, the type that the recipe of the bean declares', '`PaymentMethod`, el tipo que declara la receta del bean'),
      ],
      1,
      B('A name is a text, and Java cannot know from it what will come out. To receive it with its type you add the class: `getBean("card", PaymentMethod.class)`.', 'Un nombre es un texto, y de ahí Java no puede saber qué va a salir. Para recibirlo con su tipo agregás la clase: `getBean("card", PaymentMethod.class)`.'),
      [
        B('That is the class that the object has when the program runs. When compiling, nobody looked inside the context.', 'Esa es la clase que tiene el objeto cuando el programa corre. Al compilar, nadie miró adentro del contexto.'),
        null,
        B('The compiler does not relate the text of the request to the recipe of a bean. In your line that type is not written.', 'El compilador no relaciona el texto del pedido con la receta de un bean. En tu línea ese tipo no está escrito.'),
      ],
      tip(
        2,
        at('At the cloakroom of the club you left a bag, and they gave you a ticket with a number.', 'En el guardarropa del club dejaste un bolso, y te dieron un número.', { tk: P.R(80, 87, ['number 14', 'número 14'], 'gold', 90), room: P.L(380, 50, 210, 95), rn: P.X(485, 40, ['the cloakroom', 'el guardarropa'], 'dim'), bag: P.B(420, 70, 130, 54, ['bag 14', 'bolso 14']) }),
        at('Your brother picks it up with the ticket. They hand him a closed bag, and nobody tells him anything else.', 'Tu hermano lo retira con el número. Le dan un bolso cerrado, y nadie le dice nada más.', { bag: P.B(210, 73, 130, 54, ['bag 14', 'bolso 14'], 'hot'), ...P.Q(['What does he know about what is inside?', '¿Qué sabe de lo que hay adentro?'], 'hot', 200) }),
        at('Nothing: only that it is a bag. If he thinks that there is a racket, he has to say so himself. The number is the name of the bean, and the closed bag is the Object.', 'Nada: solo que es un bolso. Si cree que hay una raqueta, lo tiene que decir él. El número es el nombre del bean, y el bolso cerrado es el Object.', { bag: P.B(210, 73, 130, 54, 'Object', 'ok'), ...P.Q(['the number says which one, not what it is', 'el número dice cuál, no qué es'], 'ok', 200) }),
      ),
    ),
    Q(
      B('The class `BookingService` is in the project and compiles, but `getBean(BookingService.class)` throws `NoSuchBeanDefinitionException`. What is missing?', 'La clase `BookingService` está en el proyecto y compila, pero `getBean(BookingService.class)` lanza `NoSuchBeanDefinitionException`. ¿Qué falta?'),
      [
        B('That the configuration of this context declares that bean', 'Que la configuración de este contexto declare ese bean'),
        B('That the class has a constructor that the context can call', 'Que la clase tenga un constructor que el contexto pueda llamar'),
        B('That somebody asks for it a second time, once it has been created', 'Que alguien lo pida por segunda vez, cuando ya esté creado'),
      ],
      0,
      B('The context only has the beans of its configuration. A class that nobody declared is just a class: having it in the project does not put it in the context.', 'El contexto solo tiene los beans de su configuración. Una clase que nadie declaró es solo una clase: tenerla en el proyecto no la pone en el contexto.'),
      [
        null,
        B('The exception says that no bean was found, before calling any constructor. And this class has the default one.', 'La excepción dice que no se encontró ningún bean, antes de llamar a ningún constructor. Y esta clase tiene el que viene por defecto.'),
        B('Asking does not create what nobody declared: the second request would give the same exception.', 'Pedir no crea lo que nadie declaró: el segundo pedido daría la misma excepción.'),
      ],
      tip(
        2,
        at('The cook of the club knows how to make pizza, pasta and salad.', 'En la cantina del club, quien cocina sabe hacer pizza, pasta y ensalada.', { cook: P.B(30, 60, 220, 70, ['The cook', 'Quien cocina'], '', ['pizza, pasta, salad', 'pizza, pasta, ensalada']) }),
        at('Today the board says pasta and salad. A member sits down and orders a pizza.', 'Hoy la pizarra dice pasta y ensalada. Un socio se sienta y pide una pizza.', { board: P.L(380, 50, 220, 95), bn: P.X(490, 40, ['the board of today', 'la pizarra de hoy'], 'dim'), d1: P.R(395, 84, 'pasta', 'gold', 90), d2: P.R(495, 84, ['salad', 'ensalada'], 'gold', 90), ...P.Q(['Why is there no pizza for this member?', '¿Por qué no hay pizza para este socio?'], 'hot', 200) }),
        at('Because it is not on the board, even if somebody knows how to make it. The board is the configuration of the context, and knowing how to make a pizza is having the class.', 'Porque no está en la pizarra, aunque alguien la sepa hacer. La pizarra es la configuración del contexto, y saber hacer una pizza es tener la clase.', { d3: P.R(445, 114, 'pizza', 'dim', 90), ...P.Q(['only what is on the board is served', 'solo se sirve lo que está en la pizarra'], 'ok', 200) }),
      ),
    ),
  ],
}));

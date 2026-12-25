/* 00 Before you start: the method of the course, how its drawings are read, and your machine ready.
   It is the only lesson that teaches nothing about Spring. */
SPRING_LESSON('before-you-start', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Learn to read the drawings, and leave your machine ready to test what they say.', 'Aprendé a leer los dibujos, y dejá tu máquina lista para probar lo que dicen.'),

  scenes: [
    F(
      B('Each color says who did it', 'Cada color dice quién lo hizo'),
      [
        M('Orange is what you write. Here, a method that says how to create one object of the club: its treasury.', 'Naranja es lo que escribís. Acá, un método que dice cómo crear un objeto del club: su tesorería.', { mark: ['config'], at: 'config' }),
        M('Green is what the container keeps. The container is the part of Spring that reads your code and creates the objects: now the treasury is inside.', 'Verde es lo que guarda el contenedor. El contenedor es la parte de Spring que lee tu código y crea los objetos: ahora la tesorería está adentro.', { go: ['treasury', 'config:2', 'slot', 'green'], add: [['bean', 'treasury', 330, 205, 155, 'treasury', 'Treasury']], at: 'treasury' }),
        M('Blue is what Spring adds. This ring is something that you did not write: Spring put it around your object, to do a job of its own.', 'Azul es lo que agrega Spring. Este anillo es algo que vos no escribiste: Spring lo puso alrededor de tu objeto, para hacer un trabajo suyo.', { add: [['ring', 'ring', 305, 176, 205, 108, B('added by Spring', 'lo agregó Spring')]], mark: ['ring'], at: 'ring' }),
        M('Purple is who calls: a test, a request, another object. It is always outside. And red, when it appears, is what fails.', 'Violeta es quien llama: un test, un request, otro objeto. Siempre está afuera. Y rojo, cuando aparece, es lo que falla.', { mark: ['caller', 'red'], at: 'caller' }),
      ],
      B('Look at the color first, and you know who did it. A drawing explains how something works; it does not say what your program did.', 'Mirá primero el color, y sabés quién lo hizo. Un dibujo explica cómo funciona algo; no dice qué hizo tu programa.'),
    ),
    F(
      B('Everything happens in one of two moments', 'Todo pasa en uno de dos momentos'),
      [
        M('The mark on top says when. At startup, the container is built and creates its objects. That already happened: this scene is on a call.', 'La marca de arriba dice cuándo. Al arrancar, el contenedor se arma y crea sus objetos. Eso ya pasó: esta escena es al llamar.', { mark: ['moment'], at: 'moment' }),
        M('Somebody asks the treasury for the total of the fees. The call meets the ring first, because it is in front.', 'Alguien le pide a la tesorería el total de las cuotas. La llamada se encuentra primero con el anillo, porque está adelante.', { go: ['total(fees)', 'caller', 'ring:door', 'purple'], mark: ['ring'], at: 'ring' }),
        M('The ring does its job and lets the call through. Now your method runs.', 'El anillo hace su trabajo y deja pasar la llamada. Ahora corre tu método.', { go: ['total(fees)', 'ring:door', 'treasury', 'purple'], mark: ['treasury'], at: 'treasury' }),
        M('The answer goes back by the same way: 75. Another call would do the whole trip again, and the container would create nothing new.', 'La respuesta vuelve por el mismo camino: 75. Otra llamada haría todo el viaje de nuevo, y el contenedor no crearía nada nuevo.', { go: ['75', 'treasury', 'caller', 'green'], add: [['call', 494, 250, 590, 250, '75', true]], at: 'caller' }),
      ],
      B('Before you explain what you see, look at the mark: what happens at startup is done once, and what happens on a call is done in every call.', 'Antes de explicar lo que ves, mirá la marca: lo que pasa al arrancar se hace una vez, y lo que pasa al llamar se hace en cada llamada.'),
    ),
    F(
      B('Predict, run, explain, name the limit', 'Predecí, corré, explicá, nombrá el límite'),
      [
        M('Each lab step is an experiment. Before you run it, write one line with what you expect: if you skip this, any result looks obvious.', 'Cada paso del laboratorio es un experimento. Antes de correrlo, escribí una línea con lo que esperás: si te lo salteás, cualquier resultado parece obvio.', { mark: ['predict'], at: 'predict' }),
        M('Then run it. Docker, a JDK 17 and your IDE are three doors to the same place: one test method of the kit.', 'Después correlo. Docker, un JDK 17 y tu IDE son tres puertas al mismo lugar: un método de test del kit.', { go: [B('run', 'correr'), 'docker', 'test', 'purple'], mark: ['docker', 'jdk', 'ide', 'run'], at: 'test' }),
        M('The method prints a few lines and checks the same thing with an assertion, so what you read is also proved.', 'El método imprime unas pocas líneas y comprueba lo mismo con una aserción, así que lo que leés además está probado.', { go: ['75', 'test:4', 'out', 'green'], mark: ['test:4', 'test:5', 'out'], at: 'out' }),
        M('Last, two more lines: why it happened, and what this experiment does not prove. The second one is the one that teaches you most.', 'Al final, dos líneas más: por qué pasó, y qué no prueba este experimento. La segunda es la que más enseña.', { mark: ['explain', 'limit'], at: 'limit' }),
      ],
      B('An experiment proves what it printed and checked, with these versions and this data. Everything else is a guess until you test it.', 'Un experimento prueba lo que imprimió y comprobó, con estas versiones y estos datos. Todo lo demás es una suposición hasta que lo pruebes.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('Four colors, and red for what fails.', 'Cuatro colores, y rojo para lo que falla.'),
      t('First it is built; then it is called.', 'Primero se arma; después se llama.'),
      t('One experiment, three ways in.', 'Un experimento, tres maneras de entrar.'),
    ];
    let s = k.heading(t('HOW THE COURSE IS READ', 'CÓMO SE LEE EL CURSO'), claims[step]) + k.moment(step === 0 ? 'start' : 'call');

    if (step < 2) {
      s += k.code('config', 35, 150, 205, 'ClubConfig.java', ['@Bean', 'Treasury treasury() {', '  return new Treasury();', '}'], {
        info: t('Your code. This method says how to create one object; what the annotation @Bean means comes with the first lesson about the container.', 'Tu código. Este método dice cómo crear un objeto; qué significa la anotación @Bean viene con la primera lección sobre el contenedor.'),
      });
      s += k.container('container', 285, 120, 245, 200, t('the container', 'el contenedor'));
      s += k.line(244, 200, 282, 200, C.orange);
      s += k.caller('caller', 594, 205, 131, t('a test', 'un test'), 'total(fees)', { info: t('Who calls: here, a test that asks for the total of the fees.', 'Quien llama: acá, un test que pide el total de las cuotas.') });
      if (step === 0) {
        s += k.bean('slot', 330, 205, 155, t('nothing yet', 'nada todavía'), '', { state: 'ghost', info: t('The place of the object that the container is about to create.', 'El lugar del objeto que el contenedor está por crear.') });
      } else {
        s += k.ring('ring', 305, 176, 205, 108, t('added by Spring', 'lo agregó Spring'), { info: t('Something that Spring put in front of your object. Later lessons say what it does and how it gets there.', 'Algo que Spring puso delante de tu objeto. Lecciones más adelante dicen qué hace y cómo llega ahí.') });
        s += k.bean('treasury', 330, 205, 155, 'treasury', 'Treasury', { info: t('Your object, created and kept by the container.', 'Tu objeto, creado y guardado por el contenedor.') });
        s += `<g data-node="ring:door"><rect x="496" y="218" width="16" height="24" fill="none"/></g>`;
        s += k.call(590, 228, 516, 228);
      }
      const legend = [
        ['you', t('You write', 'Escribís'), t('orange', 'naranja'), C.orange],
        ['keeps', t('It keeps', 'Guarda'), t('green', 'verde'), C.green],
        ['adds', t('It adds', 'Agrega'), t('blue', 'azul'), C.blue],
        ['calls', t('It calls', 'Llama'), t('purple', 'violeta'), C.purple],
        ['red', t('It fails', 'Falla'), t('red', 'rojo'), C.red],
      ];
      legend.forEach(([id, label, sub, color], i) => (s += k.box(35 + 140 * i, 372, 130, 54, label, sub, color, id, {
        you: t('Orange: what you write. Classes, configuration, properties.', 'Naranja: lo que escribís. Clases, configuración, propiedades.'),
        keeps: t('Green: what the container keeps. The objects that it created.', 'Verde: lo que guarda el contenedor. Los objetos que creó.'),
        adds: t('Blue: what Spring adds and decides by itself.', 'Azul: lo que Spring agrega y decide por su cuenta.'),
        calls: t('Purple: who calls. It is always outside.', 'Violeta: quien llama. Siempre está afuera.'),
        red: t('Red: what fails, and where.', 'Rojo: lo que falla, y dónde.'),
      }[id])));
      return s;
    }

    const door = k.value('door', 'docker');
    const line = { docker: 'docker compose run --rm lab 0 breakpoint', jdk: 'java Lab.java 0 breakpoint', ide: t('GettingStartedTest, method breakpoint, Debug', 'GettingStartedTest, método breakpoint, Debug') }[door];
    [['docker', 'Docker', t('a container', 'un contenedor')], ['jdk', 'JDK 17', t('your machine', 'tu máquina')], ['ide', 'IDE', t('it can stop', 'puede frenar')]].forEach(([id, label, sub], i) => {
      const y = 100 + 62 * i;
      s += k.caller(id, 35, y, 146, label, '', { h: 46, info: `${label}: ${sub}.` });
      s += k.line(184, y + 23, 214, 160 + (i - 1) * 14, door === id ? C.purple : C.line);
    });
    s += k.code('test', 218, 100, 300, 'GettingStartedTest.java', ['@Test', 'void breakpoint() {', '  total = treasury.total(fees);', t('  // prints the total', '  // imprime el total'), '  assertEquals(75, total);', '}'], {
      mark: door === 'ide' ? [3] : [],
      info: t('The experiment, shortened: the lab shows the whole method. It prints the total and checks it.', 'El experimento, abreviado: el laboratorio muestra el método entero. Imprime el total y lo comprueba.'),
    });
    s += k.line(521, 168, 543, 168, C.muted);
    s += k.output('out', 547, 140, 178, t('TERMINAL', 'TERMINAL'), [door === 'ide' ? t('(stopped)', '(frenado)') : 'Total of the month: 75'], { info: t('What the experiment prints. In the IDE it is in the panel of the test.', 'Lo que imprime el experimento. En el IDE está en el panel del test.') });
    s += k.mono(380, 316, line, 12, C.purple, 'middle', 'font-weight="700"');
    [['predict', t('Predict', 'Predecí'), t('one line, before', 'una línea, antes'), C.orange], ['run', t('Run', 'Corré'), t('the same method', 'el mismo método'), C.purple], ['explain', t('Explain', 'Explicá'), t('why it happened', 'por qué pasó'), C.green], ['limit', t('Name the limit', 'El límite'), t('what it does not prove', 'qué no prueba'), C.red]].forEach(([id, label, sub, color], i) => {
      s += k.box(35 + 180 * i, 352, 150, 66, label, sub, color, id, `${label}: ${sub}.`);
      if (i < 3) s += k.line(188 + 180 * i, 385, 211 + 180 * i, 385, C.muted);
    });
    k.toggle('door', 'Run it with', 'Correlo con', [['docker', 'Docker', 'Docker'], ['jdk', 'JDK 17', 'JDK 17'], ['ide', 'IDE', 'IDE']], door);
    return s;
  },

  experiment: B('In the third scene, change the way in. The method does not change; with the IDE, look at the line where it stops.', 'En la tercera escena, cambiá la manera de entrar. El método no cambia; con el IDE, mirá la línea donde frena.'),

  lab: [
    {
      title: B('Get the kit', 'Conseguí el kit'),
      text: B('Press “Download labs”, on top of this page, and extract the ZIP. Open a terminal in the folder where you extracted it and go into labs. Every line of the course runs from there.', 'Tocá «Descargar labs», arriba de esta página, y descomprimí el ZIP. Abrí una terminal en la carpeta donde lo descomprimiste y entrá a labs. Todas las líneas del curso se corren desde ahí.'),
      scene: 2,
      terminal: 'cd labs',
      see: [T('The prompt says that you are in labs. The folder has `compose.yaml`, `Lab.java` and one folder for each lab, from `lab00` to `lab57`.', 'El prompt dice que estás en labs. La carpeta tiene `compose.yaml`, `Lab.java` y una carpeta por laboratorio, de `lab00` a `lab57`.')],
    },
    {
      title: B('Choose how to run the experiments', 'Elegí cómo correr los experimentos'),
      text: B('Choose Docker or JDK 17 over the line: the course remembers it, and you can change it at any step. With Docker you need nothing else. With a JDK, it has to be version 17.', 'Elegí Docker o JDK 17 arriba de la línea: el curso lo recuerda, y lo podés cambiar en cualquier paso. Con Docker no necesitás nada más. Con un JDK, tiene que ser la versión 17.'),
      scene: 2,
      terminal: { docker: 'docker compose version', jdk: 'java -version' },
      see: [T('A version, and no error. With Docker, the one of Compose; with the JDK, a line that starts with openjdk or java and says 17.', 'Una versión, y ningún error. Con Docker, la de Compose; con el JDK, una línea que empieza con openjdk o java y dice 17.')],
    },
    {
      title: B('Run your first experiment', 'Corré tu primer experimento'),
      text: B('This one says which versions the course runs on. The first run takes longer, because it downloads what it needs; the next ones use what it already has.', 'Este dice sobre qué versiones corre el curso. La primera corrida tarda más, porque descarga lo que necesita; las siguientes usan lo que ya tiene.'),
      open: ['GettingStartedTest.java'],
      predict: B('How many lines will it print, and which one of them could be different in your machine?', '¿Cuántas líneas va a imprimir, y cuál de ellas podría ser distinta en tu máquina?'),
      scene: 2,
      run: 'versions',
      see: [T('Three versions, and a last line that starts with `OK`: the launcher adds it when every assertion passed.', 'Tres versiones, y una última línea que empieza con `OK`: la agrega el lanzador cuando pasaron todas las aserciones.', 'Java 17', 'Spring Boot 2.5.15', 'Spring Framework 5.3.27')],
      why: B('The method asks Java and Spring for their versions, prints them and compares them with the ones of the course. The versions of Spring come with the kit; the one of Java is the one of whoever runs it: the container, or your JDK.', 'El método les pregunta sus versiones a Java y a Spring, las imprime y las compara con las del curso. Las de Spring vienen con el kit; la de Java es la de quien lo corre: el contenedor, o tu JDK.'),
      limit: B('It proves that this machine runs the kit. It does not start a container of Spring yet.', 'Prueba que esta máquina corre el kit. Todavía no arranca ningún contenedor de Spring.'),
    },
    {
      title: B('Run it from your IDE', 'Correlo desde tu IDE'),
      text: B('Open the folder labs in your IDE, as a Maven project, and choose a JDK 17 for it. Then run this experiment from the IDE, and once more from the terminal.', 'Abrí la carpeta labs en tu IDE, como proyecto Maven, y elegile un JDK 17. Después corré este experimento desde el IDE, y una vez más desde la terminal.'),
      open: ['Fee.java', 'GettingStartedTest.java'],
      predict: B('What will the terminal show that the IDE will not?', '¿Qué va a mostrar la terminal que el IDE no?'),
      scene: 2,
      run: 'firstTest',
      see: [
        T('One line, and `OK`.', 'Una línea, y `OK`.', 'Ana pays 30'),
        I('The same line in the panel of the test, and the method marked as passed. The line with `OK` is not there: it is of the launcher, not of the experiment.', 'La misma línea en el panel del test, y el método marcado como aprobado. La línea con `OK` no está: es del lanzador, no del experimento.'),
      ],
      why: B('Both run the same method of the same class. The launcher only finds the class by you, and leaves out what Maven says about itself.', 'Los dos corren el mismo método de la misma clase. El lanzador solo busca la clase por vos, y deja afuera lo que Maven dice de sí mismo.'),
      limit: B('If the IDE uses another JDK, this one passes just the same, because it does not look at the version; the experiment `versions` does.', 'Si el IDE usa otro JDK, este pasa igual, porque no mira la versión; el experimento `versions` sí.'),
    },
    {
      title: B('Stop on a line and look inside', 'Frená en una línea y mirá adentro'),
      text: B('In `Treasury`, put a breakpoint on the line that has the comment. Run the experiment with Debug. Each time it stops, look at `total`, and let it go on.', 'En `Treasury`, poné un breakpoint en la línea que tiene el comentario. Corré el experimento con Debug. Cada vez que frena, mirá `total`, y dejalo seguir.'),
      open: ['Treasury.java', 'GettingStartedTest.java'],
      predict: B('There are three fees: 30, 20 and 25. Which three values will `total` have when it stops?', 'Hay tres cuotas: 30, 20 y 25. ¿Qué tres valores va a tener `total` cuando frena?'),
      scene: 2,
      run: 'breakpoint',
      ide: B('Put the breakpoint in `Treasury`, open the class `GettingStartedTest` and run the method `breakpoint` with Debug.', 'Poné el breakpoint en `Treasury`, abrí la clase `GettingStartedTest` y corré el método `breakpoint` con Debug.'),
      see: [
        T('From the terminal nothing stops: you only see the end.', 'Desde la terminal nada frena: solo ves el final.', 'Total of the month: 75'),
        I('It stops three times. In the panel of variables, `total` is 0, then 30, then 50.', 'Frena tres veces. En el panel de variables, `total` vale 0, después 30, después 50.'),
      ],
      why: B('A breakpoint stops the program before the line runs. That is why the first value is 0: the fee of Ana is not added yet.', 'Un breakpoint frena el programa antes de que corra la línea. Por eso el primer valor es 0: la cuota de Ana todavía no se sumó.'),
      limit: B('You looked at your own code. From the next lesson on, the same gesture shows the objects that Spring created.', 'Miraste tu propio código. Desde la próxima lección, el mismo gesto muestra los objetos que creó Spring.'),
      change: {
        text: B('In the method `breakpoint`, take the fee of Carla out of the list and run it from the terminal.', 'En el método `breakpoint`, sacá de la lista la cuota de Carla y correlo desde la terminal.'),
        result: B('It prints `Total of the month: 50` and ends with `FAILED`, because the assertion still expects 75: a wrong expectation is also a result.', 'Imprime `Total of the month: 50` y termina con `FAILED`, porque la aserción sigue esperando 75: una expectativa equivocada también es un resultado.'),
        covered: 'beforeTheThirdFee',
      },
    },
  ],

  takeaway: B(
    'The drawing explains and the experiment proves. In each drawing, the color says who did it and the mark on top says when. In each step, predict, run, explain and name the limit: Docker, a JDK or your IDE run the same method.',
    'El dibujo explica y el experimento prueba. En cada dibujo, el color dice quién lo hizo y la marca de arriba, cuándo. En cada paso, predecí, corré, explicá y nombrá el límite: Docker, un JDK o tu IDE corren el mismo método.',
  ),

  source: ['Spring Boot 2.5 · System requirements', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/getting-started.html#getting-started.system-requirements'],
  changed: {
    since: '3.0',
    text: B('Spring Boot 2.5 also runs on Java 8. Since Spring Boot 3.0, Java 17 is the minimum.', 'Spring Boot 2.5 también corre sobre Java 8. Desde Spring Boot 3.0, el mínimo es Java 17.'),
    source: ['Spring Boot 3.0 · Release notes', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Release-Notes'],
  },

  terms: [
    {
      id: 'experiment',
      short: B('A test method of the kit. It does one thing, prints a few lines about it and checks the same thing with assertions.', 'Un método de test del kit. Hace una sola cosa, imprime unas pocas líneas sobre eso y comprueba lo mismo con aserciones.'),
      more: B('Its name and the number of its lab are enough to run it, with Docker, with a JDK 17 or from the IDE.', 'Con su nombre y el número de su laboratorio alcanza para correrlo, con Docker, con un JDK 17 o desde el IDE.'),
      match: { en: ['experiment', 'experiments'], es: ['experimento', 'experimentos'] },
      see: ['breakpoint'],
      scene: 2,
    },
    {
      id: 'breakpoint',
      short: B('A mark on a line of code. The program stops there before that line runs, and the IDE shows the value of every variable.', 'Una marca en una línea de código. El programa frena ahí antes de que corra esa línea, y el IDE muestra el valor de cada variable.'),
      more: B('It only stops when you run with Debug. From a terminal, the same method goes straight to the end.', 'Solo frena si corrés con Debug. Desde una terminal, el mismo método sigue de largo hasta el final.'),
      match: { en: ['breakpoint', 'breakpoints'], es: ['breakpoint', 'breakpoints'] },
      see: ['experiment'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('A scene shows a call that goes through a blue ring. What does that establish?', 'Una escena muestra una llamada que atraviesa un anillo azul. ¿Qué deja establecido?'),
      [
        B('How that mechanism works, in the case it tells', 'Cómo funciona ese mecanismo, en el caso que cuenta'),
        B('That the calls of your project went through a ring', 'Que las llamadas de tu proyecto pasaron por un anillo'),
        B('That every object of Spring has a ring in front', 'Que todo objeto de Spring tiene un anillo adelante'),
      ],
      0,
      B('A drawing explains how something works. To know what happened in a program you have to run it and look, and that is what the lab is for.', 'Un dibujo explica cómo funciona algo. Para saber qué pasó en un programa hay que correrlo y mirar, y para eso está el laboratorio.'),
      [
        null,
        B('The drawing lives in your browser and never saw your project. What your program did, you see by running it.', 'El dibujo vive en tu navegador y nunca vio tu proyecto. Qué hizo tu programa, lo ves corriéndolo.'),
        B('One scene shows one object. Whether the others have a ring is another question, with its own experiment.', 'Una escena muestra un objeto. Si los demás tienen un anillo es otra pregunta, con su propio experimento.'),
      ],
      tip(
        2,
        at('The plan of a house shows a pipe that goes to the kitchen.', 'El plano de una casa muestra un caño que va a la cocina.', { plan: P.L(30, 50, 270, 110), pipe: P.A(60, 105, 200, 105, 'ok'), kitchen: P.B(206, 80, 84, 50, ['Kitchen', 'Cocina']), name: P.X(165, 40, ['the plan', 'el plano'], 'dim') }),
        at('You are in the house now. You want to know whether there is water today, and in front of you there is a tap.', 'Ahora estás en la casa. Querés saber si hoy hay agua, y adelante tuyo hay una canilla.', { house: P.L(340, 50, 270, 110), tap: P.B(425, 80, 100, 50, ['The tap', 'La canilla'], 'hot'), name2: P.X(475, 40, ['the house', 'la casa'], 'dim'), ...P.Q(['Which of the two do you look at?', '¿Cuál de los dos mirás?']) }),
        at('The plan tells you how the water gets there. Whether it got there, the tap tells you. The scene is the plan; the experiment, the tap.', 'El plano te dice cómo llega el agua. Si llegó, te lo dice la canilla. La escena es el plano; el experimento, la canilla.', { tap: P.B(425, 80, 100, 50, ['Water', 'Hay agua'], 'ok'), ...P.Q(['the drawing explains, the experiment proves', 'el dibujo explica, el experimento prueba'], 'ok') }),
      ),
    ),
    Q(
      B('The mark on top of a drawing says “at startup”. What are you looking at?', 'La marca de arriba de un dibujo dice «al arrancar». ¿Qué estás mirando?'),
      [
        B('The first call that reaches an object of the program', 'La primera llamada que llega a un objeto del programa'),
        B('The moment when your classes are compiled by Maven', 'El momento en que Maven compila las clases que escribiste'),
        B('The container being built, with its objects', 'El contenedor armándose, con sus objetos'),
      ],
      2,
      B('At startup the container reads what you wrote and creates its objects. After that, every call goes to objects that already exist.', 'Al arrancar, el contenedor lee lo que escribiste y crea sus objetos. Después, cada llamada va a objetos que ya existen.'),
      [
        B('A call, even the first one, is the other moment: it needs an object that is already there.', 'Una llamada, incluso la primera, es el otro momento: necesita un objeto que ya esté.'),
        B('Compiling comes before both. The two moments are of the program when it is running.', 'Compilar viene antes que los dos. Los dos momentos son del programa cuando está corriendo.'),
        null,
      ],
      tip(
        2,
        at('The bar of the club, at eleven in the morning, with the door closed: somebody lights the oven and sets the tables.', 'La cantina del club, a las once de la mañana, con la puerta cerrada: alguien prende el horno y arma las mesas.', { bar: P.L(180, 45, 280, 110), oven: P.B(200, 75, 110, 50, ['Oven', 'Horno'], 'ok'), tables: P.B(330, 75, 110, 50, ['Tables', 'Mesas'], 'ok'), h: P.X(320, 32, ['11:00, closed', '11:00, cerrado'], 'dim') }),
        at('At noon the door opens. The orders come in one by one, and nobody lights the oven again.', 'Al mediodía se abre la puerta. Los pedidos entran de a uno, y nadie vuelve a prender el horno.', { h: P.X(320, 32, ['12:00, open', '12:00, abierto'], 'dim'), o1: P.R(60, 87, '1', 'hot', 40), o2: P.R(105, 87, '2', 'hot', 40), a: P.A(150, 100, 176, 100, 'hot'), ...P.Q(['Which of the two hours is “at startup”?', '¿Cuál de las dos horas es «al arrancar»?']) }),
        at('Eleven o’clock is the startup: the place is set up once, before anybody comes in. Noon is on a call, once for each order.', 'Las once es el arranque: el lugar se arma una vez, antes de que entre nadie. El mediodía es al llamar, una vez por cada pedido.', { ...P.Q(['set up once, called many times', 'se arma una vez, se llama muchas'], 'ok') }),
      ),
    ),
    Q(
      B('You run the same experiment from the terminal and from your IDE. What changes?', 'Corrés el mismo experimento desde la terminal y desde tu IDE. ¿Qué cambia?'),
      [
        B('Not the method; in the IDE you can also stop it', 'El método no; en el IDE además lo podés frenar'),
        B('The code: the IDE runs a copy with less in it', 'El código: el IDE corre una copia que tiene menos'),
        B('The result: only the terminal checks assertions', 'El resultado: solo la terminal mira las aserciones'),
      ],
      0,
      B('Both run the same test method, with its assertions. The IDE lets you put a breakpoint and look at the variables; the terminal is one line that you can copy.', 'Los dos corren el mismo método de test, con sus aserciones. El IDE te deja poner un breakpoint y mirar las variables; la terminal es una línea que podés copiar.'),
      [
        null,
        B('There is no copy: the class that you open in the IDE is the one that the launcher looks for.', 'No hay ninguna copia: la clase que abrís en el IDE es la que busca el lanzador.'),
        B('The assertions are inside the method. Whoever runs it, they are checked, and one that fails says so.', 'Las aserciones están adentro del método. Lo corra quien lo corra, se comprueban, y la que falla lo dice.'),
      ],
      tip(
        2,
        at('A song on a record. You put it on the player of the living room: it starts, it sounds, it ends.', 'Una canción en un disco. La ponés en el equipo del living: empieza, suena, termina.', { song: P.B(255, 30, 130, 46, ['The song', 'La canción'], 'gold'), a: P.A(250, 80, 170, 118), room: P.B(60, 122, 200, 46, ['Living room', 'Living'], '', ['plays to the end', 'suena hasta el final']) }),
        at('You take the same record to the studio, where the player has a pause button.', 'Llevás el mismo disco al estudio, donde el equipo tiene un botón de pausa.', { b: P.A(390, 80, 470, 118), studio: P.B(380, 122, 200, 46, ['Studio', 'Estudio'], 'hot', ['with a pause button', 'con botón de pausa']), ...P.Q(['Is it another song?', '¿Es otra canción?'], 'hot', 200) }),
        at('It is the same song. In the studio you can stop it in the middle and listen to one note: that is what a debugger does with a method.', 'Es la misma canción. En el estudio la podés frenar en el medio y escuchar una nota: eso hace un debugger con un método.', { ...P.Q(['the same method, and you can stop it', 'el mismo método, y lo podés frenar'], 'ok', 200) }),
      ),
    ),
  ],
}));

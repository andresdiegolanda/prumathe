/* 56 Health indicators of your own: health joins the status of several components and answers with the
   most severe one. A component of your own is a bean that implements HealthIndicator. */
SPRING_LESSON('health-indicators', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Boot does not know your payment gateway. Teach `health` to ask about it.', 'Boot no conoce tu pasarela de pagos. Enseñale a `health` a preguntar por ella.'),

  scenes: [
    F(
      B('One more component', 'Un componente más'),
      [
        M('The club charges its fees through a payment gateway, a service of another company. `health` is the endpoint that says how the application is. Does it know anything about that gateway?', 'El club cobra las cuotas con una pasarela de pagos, un servicio de otra empresa. `health` es el endpoint que dice cómo está la aplicación. ¿Sabe algo de esa pasarela?', { mark: ['health'], at: 'health' }),
        M('No. Boot put in two health indicators, and each one is a component of `health`: one looks at the free space on the disk, and `ping` always answers that all is well.', 'No. Boot puso dos health indicators, y cada uno es un componente de `health`: uno mira el espacio libre en el disco, y `ping` contesta siempre que está todo bien.', { go: ['ping', 'slot-ping', 'health:2', 'blue'], add: [['bean', 'disk', 391, 126, 318, 'diskSpaceHealthIndicator', 'DiskSpaceHealthIndicator'], ['bean', 'ping', 391, 192, 318, 'pingHealthContributor', 'PingHealthIndicator'], ['text', 392, 384, 'diskSpace', 13, 'ink', 'start'], ['text', 392, 401, 'ping', 13, 'ink', 'start']], at: 'health' }),
        M('The club writes the one that is missing: a class that implements `HealthIndicator`. The only method that you have to write, `health()`, asks the gateway and returns a `Health`, which carries a status.', 'El club escribe el que falta: una clase que implementa `HealthIndicator`. El único método que hay que escribir, `health()`, le pregunta a la pasarela y devuelve un `Health`, que lleva un estado.', { mark: ['indicator:3', 'indicator:4'], at: 'indicator' }),
        M('It is a bean, and that is enough: Actuator looks for all the beans of that type. The component takes the name of the bean without its suffix, `HealthIndicator`: it is called `paymentGateway`.', 'Es un bean, y con eso alcanza: Actuator busca todos los beans de ese tipo. El componente toma el nombre del bean sin su sufijo, `HealthIndicator`: se llama `paymentGateway`.', { go: ['paymentGateway', 'slot-ours', 'health:3', 'green'], add: [['bean', 'ours', 391, 258, 318, 'paymentGatewayHealthIndicator', 'PaymentGatewayHealthIndicator'], ['text', 392, 418, 'paymentGateway', 13, 'green', 'start']], mark: ['indicator:1'], at: 'health' }),
      ],
      B('Boot adds an indicator when it finds something that it knows how to check: with a `DataSource` there would be one more, `db`. What is only yours, like this gateway, stays out of `health` until you write its indicator.', 'Boot suma un indicador cuando encuentra algo que sabe revisar: con un `DataSource` habría uno más, `db`. Lo que es solo tuyo, como esta pasarela, queda afuera de `health` hasta que escribís su indicador.'),
    ),
    F(
      B('The most severe one counts', 'Cuenta el más grave'),
      [
        M('The application is running. A monitor, a program that asks every so often how it is, calls `health`, and `health` asks each of its three components.', 'La aplicación está andando. Un monitor, un programa que cada tanto pregunta cómo está, llama a `health`, y `health` le pregunta a cada uno de sus tres componentes.', { go: ['GET', 'monitor', 'health', 'purple'], add: [['call', 379, 163, 506, 163], ['call', 379, 225, 506, 225], ['call', 379, 287, 506, 287]], mark: ['disk', 'ping', 'ours'], at: 'health' }),
        M('The disk and `ping` are `UP`. Our indicator asks the gateway, which today answers `broken`, and returns `DOWN`.', 'El disco y `ping` están `UP`. Nuestro indicador le pregunta a la pasarela, que hoy contesta `broken`, y devuelve `DOWN`.', { go: ['broken', 'gateway', 'ours', 'red'], add: [['chip', 422, 135, 'UP', 'mint'], ['chip', 422, 197, 'UP', 'mint'], ['chip', 415, 259, 'DOWN', 'fail']], mark: ['ours'], at: 'gateway' }),
        M('`health` answers with one total, the most severe status of the three: `DOWN`. The HTTP code says it too: 503, which means service unavailable.', '`health` contesta con un solo total, el estado más grave de los tres: `DOWN`. El código HTTP también lo dice: 503, que quiere decir servicio no disponible.', { go: ['DOWN', 'health', 'total', 'red'], add: [['card', 35, 222, 185, 56, 'DOWN', 'HTTP 503', 'red']], mark: ['health'], at: 'total' }),
      ],
      B('`health` repairs nothing and tells nobody: it answers when somebody asks. And it knows only what its indicators look at: a total of `UP` says nothing about a part that has none.', '`health` no arregla nada ni le avisa a nadie: contesta cuando alguien pregunta. Y sabe solo lo que miran sus indicadores: un total `UP` no dice nada de una parte que no tiene uno.'),
    ),
    F(
      B('A list decides the total', 'Una lista decide el total'),
      [
        M('Another day the gateway answers something that our indicator does not understand. It cannot say that it is well, nor that it is broken: it returns `UNKNOWN`.', 'Otro día la pasarela contesta algo que nuestro indicador no entiende. No puede decir que está bien, ni que está rota: devuelve `UNKNOWN`.', { mark: ['ours'], at: 'ours' }),
        M('Which is the most severe? `health` has a list, and goes down it from the top. Is there any `DOWN`? Any `OUT_OF_SERVICE`? Any `UP`? Yes, and it stops there: the total is `UP`.', '¿Cuál es el más grave? `health` tiene una lista, y la baja desde arriba. ¿Hay algún `DOWN`? ¿Algún `OUT_OF_SERVICE`? ¿Algún `UP`? Sí, y ahí se queda: el total es `UP`.', { go: [B('any?', '¿hay?'), 'row1', 'row3', 'blue'], add: [['card', 301, 150, 155, 28, 'DOWN', '', 'red'], ['card', 301, 184, 155, 28, 'OUT_OF_SERVICE', '', 'red'], ['card', 301, 218, 155, 28, 'UP', '', 'green'], ['card', 301, 252, 155, 28, 'UNKNOWN', '', 'muted']], mark: ['row3'], at: [456, 232] }),
        M('The HTTP code comes from the total. `DOWN` and `OUT_OF_SERVICE` answer 503; `UP` and `UNKNOWN`, 200.', 'El código HTTP sale del total. `DOWN` y `OUT_OF_SERVICE` contestan 503; `UP` y `UNKNOWN`, 200.', { go: ['UP', 'row3', 'total', 'green'], add: [['text', 482, 169, '503', 13, 'red'], ['text', 482, 203, '503', 13, 'red'], ['text', 482, 237, '200', 13, 'green'], ['text', 482, 271, '200', 13, 'muted'], ['card', 590, 170, 135, 60, 'UP', 'HTTP 200', 'green']], at: 'total' }),
        M('If you do not want an `UNKNOWN` to get lost among the `UP`, this property writes another list, with `UNKNOWN` before `UP`. Now the total is `UNKNOWN`.', 'Si no querés que un `UNKNOWN` se pierda entre los `UP`, esta property escribe otra lista, con `UNKNOWN` antes que `UP`. Ahora el total es `UNKNOWN`.', { add: [['card', 301, 218, 155, 28, 'UNKNOWN', '', 'muted'], ['card', 301, 252, 155, 28, 'UP', '', 'green'], ['card', 590, 170, 135, 60, 'UNKNOWN', 'HTTP 200', 'muted'], ['panel', 40, 356, 320, 36], ['text', 48, 370, 'management.endpoint.health.status.order=\\', 11.5, 'orange', 'start'], ['text', 66, 386, 'down,out-of-service,unknown,up', 11.5, 'orange', 'start']], mark: ['file'], at: 'file' }),
      ],
      B('The order chooses the total, not the HTTP code: with `UNKNOWN` as the total, the code is still 200. The codes are changed with other properties, those of `management.endpoint.health.status.http-mapping`.', 'El orden elige el total, no el código HTTP: con `UNKNOWN` de total, el código sigue siendo 200. Los códigos se cambian con otras properties, las de `management.endpoint.health.status.http-mapping`.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('An indicator is a bean; health finds it.', 'Un indicador es un bean; health lo encuentra.'),
      t('Several statuses go in; one total comes out.', 'Entran varios estados; sale un solo total.'),
      t('The order of the list chooses the total.', 'El orden de la lista elige el total.'),
    ];
    let s = k.heading('HEALTH INDICATORS', claims[step]) + k.moment(step === 0 ? 'start' : 'call');

    if (step === 0) {
      s += k.code('indicator', 35, 96, 310, 'PaymentGatewayHealthIndicator.java', ['@Component', 'class PaymentGatewayHealthIndicator', '    implements HealthIndicator {', '  public Health health() { ... }', '}'], {
        info: t('The indicator of the club, shortened. The lab shows the whole class.', 'El indicador del club, abreviado. El laboratorio muestra la clase entera.'),
        lines: { 4: t('Actuator calls it when somebody asks health. It returns a Health: a status and, if you want, details.', 'Actuator lo llama cuando alguien le pregunta a health. Devuelve un Health: un estado y, si querés, detalles.') },
      });
      s += k.container('container', 375, 108, 350, 220);
      s += k.bean('slot-disk', 391, 126, 318, '?', '', { state: 'ghost', info: t('An indicator that the club did not write.', 'Un indicador que el club no escribió.') });
      s += k.bean('slot-ping', 391, 192, 318, '?', '', { state: 'ghost', info: t('An indicator that the club did not write.', 'Un indicador que el club no escribió.') });
      s += k.bean('slot-ours', 391, 258, 318, '?', '', { state: 'ghost', info: t('The place of the indicator of the club.', 'El lugar del indicador del club.') });
      s += k.code('health', 375, 344, 350, t('/actuator/health: its components', '/actuator/health: sus componentes'), ['', '', ''], {
        color: C.blue,
        info: t('The health endpoint: it has one component for each indicator.', 'El endpoint health: tiene un componente por cada indicador.'),
      });
      return s;
    }

    const STATUS = { ready: 'UP', maintenance: 'OUT_OF_SERVICE', broken: 'DOWN', blah: 'UNKNOWN' };
    const color = { UP: C.green, UNKNOWN: C.muted, OUT_OF_SERVICE: C.red, DOWN: C.red };
    const http = (status) => (status === 'DOWN' || status === 'OUT_OF_SERVICE' ? 503 : 200);

    if (step === 1) {
      const answer = k.value('answer', 'broken'), ours = STATUS[answer];
      const total = ours === 'UNKNOWN' ? 'UP' : ours;
      s += k.caller('monitor', 35, 138, 185, t('a monitor', 'un monitor'), 'GET /actuator/health', { info: t('A program that asks every so often how the application is.', 'Un programa que cada tanto pregunta cómo está la aplicación.') });
      s += k.container('container', 262, 108, 463, 216);
      s += k.box(277, 130, 98, 176, 'health', t('the endpoint', 'el endpoint'), C.blue, 'health', t('It asks its components and joins what they say in one total.', 'Les pregunta a sus componentes y junta lo que dicen en un solo total.'));
      s += k.bean('disk', 510, 132, 200, 'diskSpace', '', { h: 50, info: t('The indicator of the free space on the disk. Boot brings it.', 'El indicador del espacio libre en el disco. Lo trae Boot.') });
      s += k.bean('ping', 510, 194, 200, 'ping', '', { h: 50, info: t('It always answers UP. Boot brings it.', 'Contesta siempre UP. Lo trae Boot.') });
      s += k.bean('ours', 510, 256, 200, 'paymentGateway', '', { h: 50, info: t('The indicator of the club: it asks the gateway and turns its answer into a status.', 'El indicador del club: le pregunta a la pasarela y convierte su respuesta en un estado.') });
      s += k.box(510, 376, 200, 54, t('payment gateway', 'pasarela de pagos'), t(`it answers: ${answer}`, `contesta: ${answer}`), answer === 'ready' ? C.green : C.red, 'gateway', t('The service of another company, outside the application. In the lab it is simulated.', 'El servicio de otra empresa, afuera de la aplicación. En el laboratorio está simulado.'));
      s += k.call(610, 306, 610, 372);
      s += k.call(224, 163, 273, 163);
      s += k.call(273, 250, 224, 250, { back: true });
      s += k.bean('total', 35, 222, 185, t('the total?', '¿el total?'), '', { state: 'ghost', info: t('What health answers: one status and one HTTP code.', 'Lo que contesta health: un estado y un código HTTP.') });
      if (k.state.answer !== undefined) {
        const wide = 18 + ours.length * 6.9;
        for (const y of [163, 225, 287]) s += k.call(379, y, 506, y);
        s += k.chip(422, 135, 'UP') + k.chip(422, 197, 'UP') + k.chip(Math.round(441 - wide / 2), 259, ours, ours === 'UP' ? C.mint : ours === 'UNKNOWN' ? C.panelAlt : C.fail);
        s += k.box(35, 222, 185, 56, total, `HTTP ${http(total)}`, color[total]);
        k.story([
          M(`The gateway answers \`${answer}\`. Our indicator turns that word into a status: \`${ours}\`.`, `La pasarela contesta \`${answer}\`. Nuestro indicador convierte esa palabra en un estado: \`${ours}\`.`, { go: [answer, 'gateway', 'ours', ours === 'UP' ? 'green' : 'red'], mark: ['ours'], at: 'gateway' }),
          M(`The other two are \`UP\`, and the total is \`${total}\`, with the code ${http(total)}.`, `Los otros dos están \`UP\`, y el total es \`${total}\`, con el código ${http(total)}.`, { go: [total, 'health', 'total', total === 'UP' ? 'green' : 'red'], mark: ['health'], at: 'total' }),
        ]);
      }
      k.toggle('answer', 'The gateway answers', 'La pasarela contesta', [['broken', 'broken', 'broken'], ['ready', 'ready', 'ready'], ['maintenance', 'maintenance', 'maintenance'], ['blah', 'blah', 'blah']], answer);
      return s;
    }

    const list = k.value('list', 'boot'), club = list === 'club';
    const order = club ? ['DOWN', 'OUT_OF_SERVICE', 'UNKNOWN', 'UP'] : ['DOWN', 'OUT_OF_SERVICE', 'UP', 'UNKNOWN'];
    s += k.container('container', 35, 108, 512, 196);
    s += k.bean('disk', 50, 130, 190, 'diskSpace', 'UP', { h: 46, info: t('The disk has space.', 'El disco tiene espacio.') });
    s += k.bean('ping', 50, 186, 190, 'ping', 'UP', { h: 46, info: t('It always answers UP.', 'Contesta siempre UP.') });
    s += k.bean('ours', 50, 242, 190, 'paymentGateway', 'UNKNOWN', { h: 46, info: t('The gateway answered something that the indicator does not understand.', 'La pasarela contestó algo que el indicador no entiende.') });
    s += k.line(244, 209, 279, 209, C.blue);
    s += k.zone(284, 122, 248, 168, t('FROM THE MOST SEVERE', 'DESDE EL MÁS GRAVE'), C.blue);
    order.forEach((status, i) => {
      s += k.bean(`row${i + 1}`, 301, 150 + i * 34, 155, String(i + 1), '', { state: 'ghost', h: 28, info: t('A place in the list of health. The first status of the list that some component has is the total.', 'Un lugar en la lista de health. El primer estado de la lista que tiene algún componente es el total.') });
    });
    s += k.line(536, 200, 585, 200, C.blue);
    s += k.bean('total', 590, 170, 135, t('the total?', '¿el total?'), '', { state: 'ghost', h: 60, info: t('What health answers: one status and one HTTP code.', 'Lo que contesta health: un estado y un código HTTP.') });
    s += k.code('file', 35, 330, 330, 'application.properties', club ? ['management.endpoint.health.status.order=\\', '    down,out-of-service,unknown,up'] : ['# management.endpoint.health.status.order', t('# not written: the list of Boot holds', '# sin escribir: vale la lista de Boot')], {
      info: t('management.endpoint.health.status.order has the list, from the most severe to the least severe.', 'management.endpoint.health.status.order tiene la lista, del más grave al menos grave.'),
    });
    if (k.state.list !== undefined) {
      const total = club ? 'UNKNOWN' : 'UP', row = `row3`;
      order.forEach((status, i) => {
        s += k.box(301, 150 + i * 34, 155, 28, status, '', color[status]);
        s += k.txt(482, 169 + i * 34, String(http(status)), 13, color[status], 'middle');
      });
      s += k.box(590, 170, 135, 60, total, 'HTTP 200', color[total]);
      k.story([
        club
          ? M('The property writes the list of the club: now `UNKNOWN` goes before `UP`.', 'La property escribe la lista del club: ahora `UNKNOWN` va antes que `UP`.', { go: ['unknown,up', 'file:2', 'row3', 'orange'], mark: ['file:1', 'file:2'], at: 'file' })
          : M('Without the property, the list of Boot holds: `UP` goes before `UNKNOWN`.', 'Sin la property, vale la lista de Boot: `UP` va antes que `UNKNOWN`.', { mark: ['file:1', 'file:2'], at: 'file' }),
        M(`Going down from the top, the first status that some component has is \`${total}\`. The code is 200.`, `Bajando desde arriba, el primer estado que tiene algún componente es \`${total}\`. El código es 200.`, { go: [total, row, 'total', 'blue'], mark: [row], at: 'total' }),
      ]);
    }
    k.toggle('list', 'The list', 'La lista', [['boot', 'from Boot', 'la de Boot'], ['club', 'from the club', 'la del club']], list);
    return s;
  },

  experiment: B('In the second scene, change what the gateway answers. With which two words is the HTTP code 503?', 'En la segunda escena, cambiá lo que contesta la pasarela. ¿Con cuáles dos palabras el código HTTP es 503?'),

  lab: [
    {
      title: B('What Boot brings', 'Lo que trae Boot'),
      text: B('The experiment starts an application with the same libraries and the same `application.properties`, but without any class of the club, and asks for `/actuator/health`. For the components to be seen, the file has `management.endpoint.health.show-details=always`; in production you decide who sees them, as when securing the endpoints.', 'El experimento arranca una aplicación con las mismas bibliotecas y el mismo `application.properties`, pero sin ninguna clase del club, y pide `/actuator/health`. Para que se vean los componentes, el archivo tiene `management.endpoint.health.show-details=always`; en producción decidís quién los ve, como al asegurar los endpoints.'),
      open: ['application.properties', 'HealthIndicatorsTest.java'],
      predict: B('Nobody wrote an indicator. Will there be components all the same?', 'Nadie escribió un indicador. ¿Va a haber componentes igual?'),
      scene: 0,
      run: 'onlyBoot',
      see: [T('Two. Both are well, so the total is `UP`.', 'Dos, y con los dos bien el total es `UP`.', 'Components: [diskSpace, ping]', 'Total: UP')],
      why: B('Actuator comes with its own indicators, and an auto-configuration declares each one when it applies. Here there is a disk to look at; there is no database, so there is no `db`.', 'Actuator viene con sus propios indicadores, y una auto-configuration declara cada uno cuando corresponde. Acá hay un disco para mirar; no hay una base de datos, así que no hay `db`.'),
      limit: B('This `UP` says that there is free space on the disk and that the application answers. Whether the club can charge a fee, nobody asked.', 'Este `UP` dice que hay espacio libre en el disco y que la aplicación contesta. Si el club puede cobrar una cuota, no lo preguntó nadie.'),
    },
    {
      title: B('The one of the club', 'El del club'),
      text: B('Open `PaymentGatewayHealthIndicator`: it asks the gateway and builds a `Health` with a status and one detail. Now the experiment starts the whole application of the club.', 'Abrí `PaymentGatewayHealthIndicator`: le pregunta a la pasarela y arma un `Health` con un estado y un detalle. Ahora el experimento arranca la aplicación entera del club.'),
      open: ['PaymentGatewayHealthIndicator.java', 'PaymentGateway.java'],
      predict: B('No line says how the new component is called. Which name will it have?', 'Ninguna línea dice cómo se llama el componente nuevo. ¿Qué nombre va a tener?'),
      scene: 0,
      run: 'oneMore',
      see: [T('The bean, the three components, and what ours answers when you ask only for it, at `/actuator/health/paymentGateway`.', 'El bean, los tres componentes, y lo que contesta el nuestro cuando le preguntás solo a él, en `/actuator/health/paymentGateway`.', 'Bean: paymentGatewayHealthIndicator', 'Components: [diskSpace, paymentGateway, ping]', 'Ours: {"status":"UP","details":{"answer":"ready"}}')],
      why: B('Component scanning found the class and gave the bean its usual name. Actuator took off the suffix `HealthIndicator`, and what was left is the name of the component. It also takes off `HealthContributor`: the bean `pingHealthContributor` is the component `ping`.', 'El component scanning encontró la clase y le dio al bean su nombre de siempre. Actuator le sacó el sufijo `HealthIndicator`, y lo que quedó es el nombre del componente. También saca `HealthContributor`: el bean `pingHealthContributor` es el componente `ping`.'),
      limit: B('The name comes from the bean, not from the class. And a detail is for whoever reads: only the status takes part in the total.', 'El nombre sale del bean, no de la clase. Y un detalle es para quien lee: en el total participa solo el estado.'),
      change: {
        text: B('In `PaymentGatewayHealthIndicator`, write `@Component("cards")` and run it again.', 'En `PaymentGatewayHealthIndicator`, escribí `@Component("cards")` y volvé a correr.'),
        result: B('The second line says `Components: [cards, diskSpace, ping]`: that name has no suffix to take off. It ends with `FAILED`, because the assertions expect the other name. Put it back before you go on.', 'La segunda línea dice `Components: [cards, diskSpace, ping]`: ese nombre no tiene un sufijo que sacar. Termina con `FAILED`, porque las aserciones esperan el otro nombre. Volvé a dejarla como estaba antes de seguir.'),
        covered: 'anotherName',
      },
    },
    {
      title: B('The gateway breaks', 'Se rompe la pasarela'),
      text: B('The experiment asks for `health`, makes the simulated gateway answer `broken` and asks again. The application is the same one, without restarting. In your IDE, put a breakpoint on the first line of `health()`, in `PaymentGatewayHealthIndicator`, and run it with Debug.', 'El experimento pide `health`, hace que la pasarela simulada conteste `broken` y vuelve a pedir. La aplicación es la misma, sin reiniciarla. En tu IDE, poné un breakpoint en la primera línea de `health()`, en `PaymentGatewayHealthIndicator`, y correlo con Debug.'),
      open: ['PaymentGatewayHealthIndicator.java', 'HealthIndicatorsTest.java'],
      predict: B('One component is broken and two are well. What will the total be, and with which HTTP code?', 'Un componente está roto y dos están bien. ¿Cuál va a ser el total, y con qué código HTTP?'),
      scene: 1,
      beside: { scene: 1, beat: 0 },
      run: 'gatewayBreaks',
      see: [
        T('One is enough to change the total and the code.', 'Alcanza con uno para cambiar el total y el código.', 'Before: UP, HTTP 200', 'After: DOWN, HTTP 503', '  diskSpace: UP', '  paymentGateway: DOWN', '  ping: UP'),
        I('It stops twice, once for each request. The variable `answer` is `ready` the first time and `broken` the second one, after you step over that line.', 'Frena dos veces, una por cada request. La variable `answer` vale `ready` la primera vez y `broken` la segunda, después de avanzar esa línea.'),
      ],
      why: B('The total is the most severe status of the components. And each request calls `health()` again, so the answer tells how things are at that moment.', 'El total es el estado más grave de los componentes. Y cada request vuelve a llamar a `health()`, así que la response es la de ese momento.'),
      limit: B('The club keeps answering its other addresses: `DOWN` turns nothing off. What is done with that 503 is decided by whoever asked.', 'El club sigue contestando sus otras direcciones: `DOWN` no apaga nada. Qué se hace con ese 503 lo decide quien preguntó.'),
    },
    {
      title: B('Four answers, four statuses', 'Cuatro respuestas, cuatro estados'),
      text: B('Look at the `switch` of the indicator: it turns each answer of the gateway into one of the four statuses that Boot brings, which are constants of the class `Status`. The experiment goes through all four, and asks only for the component of the club.', 'Mirá el `switch` del indicador: convierte cada respuesta de la pasarela en uno de los cuatro estados que trae Boot, que son constantes de la clase `Status`. El experimento recorre los cuatro, y pide solo el componente del club.'),
      open: ['PaymentGatewayHealthIndicator.java'],
      predict: B('`DOWN` gives 503. Which HTTP code will `OUT_OF_SERVICE` and `UNKNOWN` have?', '`DOWN` da 503. ¿Qué código HTTP van a tener `OUT_OF_SERVICE` y `UNKNOWN`?'),
      scene: 1,
      beside: { scene: 1, beat: 0 },
      run: 'fourStatuses',
      see: [T('Two and two.', 'Dos y dos.', 'ready: UP, HTTP 200', 'maintenance: OUT_OF_SERVICE, HTTP 503', 'broken: DOWN, HTTP 503', 'blah: UNKNOWN, HTTP 200')],
      why: B('By default only `DOWN` and `OUT_OF_SERVICE` are mapped to 503. A status with no code of its own, like the other two, answers 200.', 'Por defecto, solo `DOWN` y `OUT_OF_SERVICE` están asociados al 503. Un estado sin un código propio, como los otros dos, contesta 200.'),
      limit: B('A monitor that looks only at the code does not tell a failure from a planned stop, nor `UNKNOWN` from `UP`. For that, it has to read the body.', 'Un monitor que mira solo el código no distingue una falla de una parada planificada, ni `UNKNOWN` de `UP`. Para eso tiene que leer el cuerpo.'),
    },
    {
      title: B('An `UNKNOWN` among the `UP`', 'Un `UNKNOWN` entre los `UP`'),
      text: B('The gateway answers `blah`, and now the experiment asks for the whole `health`. Then it asks the bean that chooses the total, the `StatusAggregator`, which status it would pick among the four, takes that one out and asks again, until none is left.', 'La pasarela contesta `blah`, y ahora el experimento pide el `health` entero. Después le pregunta al bean que elige el total, el `StatusAggregator`, qué estado elegiría entre los cuatro, saca ese y vuelve a preguntar, hasta que no queda ninguno.'),
      open: ['HealthIndicatorsTest.java'],
      predict: B('Two are `UP` and one is `UNKNOWN`. Which one is the total?', 'Dos están `UP` y uno está `UNKNOWN`. ¿Cuál es el total?'),
      scene: 2,
      beside: { scene: 2, beat: 0 },
      run: 'unknownAndUp',
      see: [T('The total is `UP`: in the order, `UNKNOWN` goes last.', 'El total es `UP`: en el orden, `UNKNOWN` va último.', 'paymentGateway: UNKNOWN', 'Total: UP', 'Order: [DOWN, OUT_OF_SERVICE, UP, UNKNOWN]')],
      why: B('The `StatusAggregator` has the four statuses in a list, and keeps the first one that some component has. `UP` is before `UNKNOWN`, so the status of the gateway does not show in the total.', 'El `StatusAggregator` tiene los cuatro estados en una lista, y se queda con el primero que tiene algún componente. `UP` está antes que `UNKNOWN`, así que el de la pasarela no se nota en el total.'),
      limit: B('It is not lost: it is in the detail of the component. But whoever can see only the total does not find out.', 'No se pierde: está en el detalle del componente. Pero quien puede ver solo el total no se entera.'),
    },
    {
      title: B('Another order', 'Otro orden'),
      text: B('The experiment starts the application with one more property, `management.endpoint.health.status.order`, set to `down,out-of-service,unknown,up`. The gateway answers `blah` again.', 'El experimento arranca la aplicación con una property más, `management.endpoint.health.status.order`, que vale `down,out-of-service,unknown,up`. La pasarela vuelve a contestar `blah`.'),
      open: ['HealthIndicatorsTest.java', 'application.properties'],
      predict: B('The total is going to change. And the HTTP code?', 'El total va a cambiar. ¿Y el código HTTP?'),
      scene: 2,
      beside: { scene: 2, beat: 0 },
      run: 'anotherOrder',
      see: [T('The total is another one; the code, the same.', 'El total es otro; el código, el mismo.', 'Order: [DOWN, OUT_OF_SERVICE, UNKNOWN, UP]', 'Total: UNKNOWN, HTTP 200')],
      why: B('The property replaces the list, and now `UNKNOWN` is found before `UP`. The code comes from another table, where `UNKNOWN` has none of its own. The documentation also shows a list with `unknown` before `up`: it is an example of this property, not the list that Boot brings.', 'La property reemplaza la lista, y ahora `UNKNOWN` se encuentra antes que `UP`. El código sale de otra tabla, donde `UNKNOWN` no tiene uno propio. La documentación también muestra una lista con `unknown` antes que `up`: es un ejemplo de esta property, no la lista que trae Boot.'),
      limit: B('For `UNKNOWN` to answer 503 you have to give it a code with `management.endpoint.health.status.http-mapping`. Careful: writing one code there turns off the two that came by default, and you have to write them too.', 'Para que `UNKNOWN` conteste 503 hay que darle un código con `management.endpoint.health.status.http-mapping`. Ojo: escribir un código ahí apaga los dos que venían por defecto, y hay que escribirlos también.'),
      change: {
        text: B('Leave it written in the file: add `management.endpoint.health.status.order=down,out-of-service,unknown,up` at the end of `application.properties`, and run the experiment of the previous step, `unknownAndUp`.', 'Dejalo escrito en el archivo: agregá `management.endpoint.health.status.order=down,out-of-service,unknown,up` al final de `application.properties`, y corré el experimento del paso anterior, `unknownAndUp`.'),
        result: B('It prints `Total: UNKNOWN`, and ends with `FAILED` because that assertion expects `UP`. You changed the total without touching a class.', 'Imprime `Total: UNKNOWN`, y termina con `FAILED` porque esa aserción espera `UP`. Cambiaste el total sin tocar ninguna clase.'),
        covered: 'anotherOrder',
      },
    },
  ],

  takeaway: B(
    '`health` asks all its health indicators and answers with the most severe status. To add a part of your own, you write a bean that implements `HealthIndicator` and returns a `Health`. By default `DOWN` and `OUT_OF_SERVICE` answer 503, and `UP` and `UNKNOWN`, 200.',
    '`health` les pregunta a todos sus health indicators y contesta con el estado más grave. Para sumar una parte tuya, escribís un bean que implementa `HealthIndicator` y devuelve un `Health`. Por defecto `DOWN` y `OUT_OF_SERVICE` contestan 503, y `UP` y `UNKNOWN`, 200.',
  ),

  source: ['Spring Boot 2.5 · Writing Custom HealthIndicators', 'https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/actuator.html#actuator.endpoints.health.writing-custom-health-indicators'],

  changed: {
    since: '4.0',
    text: B('Since Spring Boot 4.0, `Health` and `HealthIndicator` are in another package, `org.springframework.boot.health.contributor`. And `health` brings more indicators turned on, among them `livenessState` and `readinessState`: whether the application is alive, and whether it can receive requests.', 'Desde Spring Boot 4.0, `Health` y `HealthIndicator` están en otro paquete, `org.springframework.boot.health.contributor`. Y `health` trae prendidos más indicadores, entre ellos `livenessState` y `readinessState`: si la aplicación está viva, y si puede recibir requests.'),
    source: ['Spring Boot 4.0 · Health Information', 'https://docs.spring.io/spring-boot/4.0/reference/actuator/endpoints.html#actuator.endpoints.health'],
  },

  terms: [
    {
      id: 'health-indicator',
      short: B('A bean that says how one part of the application is: it returns a status, such as `UP` or `DOWN`, and can add details.', 'Un bean que dice cómo está una parte de la aplicación: devuelve un estado, como `UP` o `DOWN`, y puede agregar detalles. En español, «indicador de salud».'),
      more: B('The `health` endpoint asks all of them and answers with the most severe status. Boot brings several; yours is a class that implements `HealthIndicator`.', 'El endpoint `health` les pregunta a todos y contesta con el estado más grave. Boot trae varios; el tuyo es una clase que implementa `HealthIndicator`.'),
      match: { en: ['health indicator', 'health indicators', 'HealthIndicator'], es: ['health indicator', 'health indicators', 'HealthIndicator'] },
      see: ['actuator', 'endpoint'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('`health` has three components: two are `UP` and one is `DOWN`. With the configuration that Boot brings, what is the total?', '`health` tiene tres componentes: dos están `UP` y uno está `DOWN`. Con la configuración que trae Boot, ¿cuál es el total?'),
      [
        B('`UP`, because two of its three components are doing well', '`UP`, porque dos de los tres componentes están bien'),
        B('`DOWN`, because the most severe status is what counts', '`DOWN`, porque lo que cuenta es el estado más grave'),
        B('`UNKNOWN`, because the components do not agree', '`UNKNOWN`, porque los componentes no están de acuerdo'),
      ],
      1,
      B('The statuses are not counted: they are looked for in a list that starts with the most severe one. One `DOWN` is enough, as in the experiment `gatewayBreaks`.', 'Los estados no se cuentan: se buscan en una lista que empieza por el más grave. Con un `DOWN` alcanza, como en el experimento `gatewayBreaks`.'),
      [
        B('It is not a vote. In the lab there were also two that were well, and the total was not theirs.', 'No es una votación. En el laboratorio también había dos que estaban bien, y el total no fue el de ellos.'),
        null,
        B('That status is returned by an indicator that cannot tell how its part is. Here all three could.', 'Ese estado lo devuelve un indicador que no puede decir cómo está su parte. Acá los tres pudieron.'),
      ],
      tip(
        2,
        at('Before a match, the referee checks three things: the goals, the ball and the pitch.', 'Antes de un partido, el árbitro revisa tres cosas: los arcos, la pelota y la cancha.', { g: P.B(50, 60, 160, 64, ['goals', 'arcos']), b: P.B(240, 60, 160, 64, ['ball', 'pelota']), c: P.B(430, 60, 160, 64, ['pitch', 'cancha']) }),
        at('The goals are fine, and so is the ball. The pitch is flooded.', 'Los arcos están bien, y la pelota también. La cancha está inundada.', { g: P.B(50, 60, 160, 64, ['goals', 'arcos'], 'ok', ['fine', 'bien']), b: P.B(240, 60, 160, 64, ['ball', 'pelota'], 'ok', ['fine', 'bien']), c: P.B(430, 60, 160, 64, ['pitch', 'cancha'], 'bad', ['flooded', 'inundada']), ...P.Q(['Two out of three. Is there a match?', 'Dos de tres. ¿Se juega?']) }),
        at('No: one is enough to stop it. The three things are the components, and the decision of the referee is the total.', 'No: con una alcanza para frenarlo. Las tres cosas son los componentes, y la decisión del árbitro es el total.', { c: P.B(430, 60, 160, 64, ['pitch', 'cancha'], 'bad', 'DOWN'), g: P.B(50, 60, 160, 64, ['goals', 'arcos'], 'ok', 'UP'), b: P.B(240, 60, 160, 64, ['ball', 'pelota'], 'ok', 'UP'), ...P.Q(['the total: DOWN', 'el total: DOWN'], 'bad') }),
      ),
    ),
    Q(
      B('You want `health` to say also how the payment gateway is. What do you have to write?', 'Querés que `health` diga también cómo está la pasarela de pagos. ¿Qué tenés que escribir?'),
      [
        B('A bean that implements `HealthIndicator` and returns a `Health`', 'Un bean que implementa `HealthIndicator` y devuelve un `Health`'),
        B('A controller that handles `GET /actuator/health/paymentGateway`', 'Un controller que atiende `GET /actuator/health/paymentGateway`'),
        B('A property that adds `paymentGateway` to the exposed endpoints', 'Una property que suma `paymentGateway` a los endpoints expuestos'),
      ],
      0,
      B('Actuator looks for the beans of that type and makes a component with each one. In the lab the class was enough: no line registers it.', 'Actuator busca los beans de ese tipo y arma un componente con cada uno. En el laboratorio alcanzó con la clase: ninguna línea la registra.'),
      [
        null,
        B('That address appears by itself, with the component. Something written beside it would not take part in the total.', 'Esa dirección aparece sola, con el componente. Algo escrito al costado no participaría en el total.'),
        B('The endpoint is `health`, which is already there. What is missing is a part inside it, and somebody who knows how to ask the gateway.', 'El endpoint es `health`, que ya está. Lo que falta es una parte adentro, y alguien que sepa preguntarle a la pasarela.'),
      ],
      tip(
        2,
        at('On Fridays the secretary of the club goes through the mailboxes of the sections and makes one report.', 'Los viernes, la secretaria del club recorre los buzones de las secciones y arma un solo informe.', { m1: P.B(40, 50, 130, 56, ['pool', 'pileta'], '', ['its sheet', 'su hoja']), m2: P.B(190, 50, 130, 56, ['gym', 'gimnasio'], '', ['its sheet', 'su hoja']), rep: P.B(480, 50, 130, 56, ['report', 'informe'], 'hot', ['2 sections', '2 secciones']), a: P.A(340, 78, 472, 78) }),
        at('This year the club opens a chess section. Nobody told the secretary, who reads whatever is in the mailboxes.', 'Este año el club abre una sección de ajedrez. Nadie le avisó a la secretaria, que lee lo que haya en los buzones.', { m3: P.B(115, 122, 130, 50, ['chess', 'ajedrez'], 'dim', ['empty mailbox', 'buzón vacío']), ...P.Q(['What does chess need to be in the report?', '¿Qué le falta al ajedrez para salir en el informe?'], 'hot', 206) }),
        at('Its own sheet, like the others. The secretary is health, and the sheet is what the bean returns.', 'Su propia hoja, como las otras. La secretaria es health, y la hoja es lo que devuelve el bean.', { m3: P.B(115, 122, 130, 50, 'paymentGateway', 'ok', 'Health'), rep: P.B(480, 50, 130, 56, 'health', 'ok', ['3 components', '3 componentes']), ...P.Q(['one more sheet, one more component', 'una hoja más, un componente más'], 'ok', 206) }),
      ),
    ),
    Q(
      B('The gateway is stopped for maintenance: its indicator returns `OUT_OF_SERVICE`, and the others, `UP`. With the configuration that Boot brings, which HTTP code does `health` answer?', 'La pasarela está parada por mantenimiento: su indicador devuelve `OUT_OF_SERVICE`, y los demás, `UP`. Con la configuración que trae Boot, ¿qué código HTTP contesta `health`?'),
      [
        B('503, the same one that it answers with a `DOWN`', '503, el mismo que contesta con un `DOWN`'),
        B('200, because a planned stop is not a failure', '200, porque una parada planificada no es una falla'),
        B('500, because one component of the application failed', '500, porque falló un componente de la aplicación'),
      ],
      0,
      B('`OUT_OF_SERVICE` goes before `UP` in the list, so it is the total, and it is one of the two statuses that have the code 503. The body does tell one from the other.', '`OUT_OF_SERVICE` va antes que `UP` en la lista, así que es el total, y es uno de los dos estados que tienen el código 503. El cuerpo sí distingue uno del otro.'),
      [
        null,
        B('Whoever stopped it knows the reason. The code answers something else: whether the service can be used now.', 'El motivo lo sabe quien la paró. El código contesta otra cosa: si el servicio se puede usar ahora.'),
        B('That code says that whoever answers broke while answering. Here `health` worked, and told how the parts are.', 'Ese código dice que quien contesta se rompió al contestar. Acá `health` funcionó, y contó cómo están las partes.'),
      ],
      tip(
        2,
        at('The pool of the club has a light at the entrance: green or red. Today a pipe broke, and the light is red.', 'La pileta del club tiene una luz en la entrada: verde o roja. Hoy se rompió un caño, y la luz está roja.', { d1: P.B(60, 55, 230, 74, ['today', 'hoy'], '', ['a broken pipe', 'un caño roto']), l1: P.R(140, 136, ['red', 'roja'], 'bad', 70) }),
        at('Tomorrow the pipe will be fixed, but the pool will be empty: it is the yearly cleaning, announced a month ago.', 'Mañana el caño va a estar arreglado, pero la pileta vacía: es la limpieza anual, avisada hace un mes.', { d2: P.B(350, 55, 230, 74, ['tomorrow', 'mañana'], 'hot', ['the yearly cleaning', 'la limpieza anual']), l2: P.R(430, 136, '?', 'dim', 70), ...P.Q(['For whoever comes to swim, which light?', 'Para quien viene a nadar, ¿qué luz?'], 'hot', 200) }),
        at('Red too: nobody can swim. The light is the HTTP code, and the reason is written on the sign, which is the body.', 'Roja también: no se puede nadar. La luz es el código HTTP, y el motivo está escrito en el cartel, que es el cuerpo.', { d1: P.B(60, 55, 230, 74, 'DOWN', '', ['a broken pipe', 'un caño roto']), d2: P.B(350, 55, 230, 74, 'OUT_OF_SERVICE', '', ['the yearly cleaning', 'la limpieza anual']), l1: P.R(140, 136, '503', 'bad', 70), l2: P.R(430, 136, '503', 'bad', 70), ...P.Q(['two reasons, one code', 'dos motivos, un código'], 'ok', 200) }),
      ),
    ),
  ],
}));

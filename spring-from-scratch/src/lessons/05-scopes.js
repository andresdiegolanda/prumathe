/* 05 How many instances: the scope of a bean says how many objects come out of its definition. One for
   each container, one each time somebody asks, or, in a web application, one for each request, session,
   application or WebSocket session. A prototype that is injected into a singleton stays the same one. */
SPRING_LESSON('scopes', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('Ask for the same bean three times. Will you get one object or three? Its scope decides.', 'Pedí el mismo bean tres veces. ¿Te dan un objeto o tres? Lo decide su scope.'),

  scenes: [
    F(
      B('One for everybody, or a new one each time', 'Uno para todos, o uno nuevo cada vez'),
      [
        M('Each `@Bean` method is the definition of a bean, its recipe, and here there are two. The form says `@Scope("prototype")`; the price list says nothing, and then its scope is singleton.', 'Cada método `@Bean` es la definición de un bean, su receta, y acá hay dos. La planilla dice `@Scope("prototype")`; la lista de precios no dice nada, y entonces su scope es singleton.', { mark: ['config:2', 'config:4'], at: 'config' }),
        M('At startup the container created one price list and kept it. A test asks for it three times, and always receives that one.', 'Al arrancar, el contenedor creó una lista de precios y la guardó. Un test la pide tres veces, y siempre recibe esa.', { go: ['priceList', 'prices', 'test', 'green'], add: [['pill', 494, 189, 158, B('asked 3 times, 1 object', 'pedida 3 veces, 1 objeto')]], mark: ['prices'], at: 'prices' }),
        M('Of the form it keeps only the definition. The test asks once, and the container creates a form, hands it over and does not keep it.', 'De la planilla guarda solo la definición. El test la pide una vez, y el contenedor crea una planilla, la entrega y no se la queda.', { go: ['bookingForm', 'forms', 'slot1', 'purple'], add: [['card', 35, 372, 104, 56, B('form 1', 'planilla 1'), 'BookingForm', 'purple']], mark: ['forms'], at: 'slot1' }),
        M('It asks twice more, and each time its `@Bean` method runs again. There are three forms, and no two are the same object.', 'La pide dos veces más, y cada vez vuelve a correr su método `@Bean`. Hay tres planillas, y no hay dos que sean el mismo objeto.', { go: ['bookingForm', 'forms', 'slot3', 'purple'], add: [['card', 149, 372, 104, 56, B('form 2', 'planilla 2'), 'BookingForm', 'purple'], ['card', 263, 372, 104, 56, B('form 3', 'planilla 3'), 'BookingForm', 'purple'], ['pill', 494, 290, 158, B('asked 3 times, 3 objects', 'pedida 3 veces, 3 objetos')]], mark: ['config:5'], at: 'slot3' }),
      ],
      B('Singleton means one for each definition of each container, not one for each class: two definitions of `PriceList` are two objects, and so are two containers.', 'Singleton quiere decir uno por cada definición de cada contenedor, no uno por clase: dos definiciones de `PriceList` son dos objetos, y dos contenedores también.'),
    ),
    F(
      B('A prototype inside a singleton', 'Un prototype adentro de un singleton'),
      [
        M('The booking desk is a singleton, and its constructor asks for a form. The container created the desk once, so it gave it a form once.', 'El mostrador de reservas es un singleton, y su constructor pide una planilla. El contenedor creó el mostrador una vez, así que le dio una planilla una vez.', { go: [B('form', 'planilla'), 'definition', [648, 290], 'purple'], mark: ['desk:2', 'form'], at: 'form' }),
        M('Ana books court 1. The desk writes it on its form.', 'Ana reserva la cancha 1. El mostrador lo anota en su planilla.', { go: ['book', 'ana', 'service', 'purple'], add: [['card', 402, 382, 146, 40, B('Court 1, Ana', 'Cancha 1, Ana')]], mark: ['desk:5'], at: 'sheet' }),
        M('Bruno books court 2, and expects a clean form. But nobody asked the container for another one: the desk writes on the same form, next to Ana.', 'Bruno reserva la cancha 2, y espera una planilla en blanco. Pero nadie le pidió otra al contenedor: el mostrador anota en la misma, al lado de Ana.', { go: ['book', 'bruno', 'service', 'purple'], add: [['card', 562, 382, 146, 40, B('Court 2, Bruno', 'Cancha 2, Bruno'), '', 'red']], mark: ['desk:5', 'form'], at: 'sheet' }),
      ],
      B('An injected prototype does not renew itself: there is one for each time it is injected, not one for each call. To have a new one, somebody has to ask the container again.', 'Un prototype inyectado no se renueva solo: hay uno por cada vez que se inyecta, no uno por llamada. Para tener uno nuevo, alguien se lo tiene que volver a pedir al contenedor.'),
    ),
    F(
      B('In a web application there are more', 'En una aplicación web hay más'),
      [
        M('Now the club has a web page. Three requests arrive, that is, three times that a browser asks the application for something: two from Ana and one from Bruno.', 'Ahora el club tiene una página web. Llegan tres requests, es decir, tres veces que un navegador le pide algo a la aplicación: dos de Ana y uno de Bruno.', { mark: ['ana1', 'ana2', 'bruno'], at: 'ana2' }),
        M('With the scope `request`, each one has its own object, and it lasts as long as that request.', 'Con el scope `request`, cada uno tiene su propio objeto, y dura lo que dura ese request.', { go: ['request', 'r-request', 's-r1', 'green'], add: [['bean', 'r1', 245, 186, 146, B('request 1', 'request 1')], ['bean', 'r2', 405, 186, 146, B('request 2', 'request 2')], ['bean', 'r3', 565, 186, 146, B('request 3', 'request 3')]], mark: ['r-request'], at: 'r2' }),
        M('With `session`, the two requests of Ana share one. A session is what the application remembers of one visitor from one request to the next.', 'Con `session`, los dos requests de Ana comparten uno. Una sesión es lo que la aplicación recuerda de un visitante entre un request y el siguiente.', { go: ['session', 'r-session', 's-a', 'green'], add: [['bean', 'sa', 245, 248, 306, B('session of Ana', 'sesión de Ana')], ['bean', 'sb', 565, 248, 146, B('of Bruno', 'de Bruno')]], mark: ['r-session'], at: 'sa' }),
        M('With `application` there is only one, for all the requests of all the visitors.', 'Con `application` hay uno solo, para todos los requests de todos los visitantes.', { go: ['application', 'r-application', 's-all', 'green'], add: [['bean', 'all', 245, 310, 466, B('the whole application', 'toda la aplicación')]], mark: ['r-application'], at: 'all' }),
      ],
      B('There is a fourth one, `websocket`: one object for each WebSocket session, a connection that stays open. The four exist only in the context of a web application. A common one does not know them, and asking for a bean with one of them fails.', 'Hay un cuarto, `websocket`: un objeto por cada sesión de WebSocket, una conexión que queda abierta. Los cuatro existen solo en el contexto de una aplicación web. Uno común no los conoce, y pedir un bean que tenga uno de ellos falla.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const title = t('HOW MANY INSTANCES', 'CUÁNTAS INSTANCIAS');

    if (step === 0) {
      const scope = k.value('scope', 'prototype'), touched = k.state.scope !== undefined, single = scope === 'singleton';
      let s = k.heading(title, single ? t('Without @Scope, there is one of each.', 'Sin @Scope, hay uno de cada uno.') : t('The scope says how many objects there are.', 'El scope dice cuántos objetos hay.')) + k.moment('call');
      s += k.container('container', 420, 108, 305, 224);
      s += k.code('config', 35, 96, 332, 'ClubConfig.java', ['@Bean', 'PriceList priceList() {...}', '@Bean', '@Scope("prototype")', 'BookingForm bookingForm() {...}'], {
        mark: touched && !single ? [4] : [],
        off: single ? [4] : [],
        info: t('The configuration class, with its two definitions.', 'La clase de configuración, con sus dos definiciones.'),
        lines: {
          2: t('There is no @Scope over it: it is a singleton.', 'No tiene @Scope arriba: es un singleton.'),
          4: single ? t('Without this line, the form is a singleton too.', 'Sin esta línea, la planilla también es un singleton.') : t('A new form each time somebody asks.', 'Una planilla nueva cada vez que alguien la pide.'),
        },
      });
      s += k.line(371, 156, 416, 156, C.orange);
      s += k.caller('test', 35, 250, 230, t('a test', 'un test'), t('getBean, 3 times each', 'getBean, 3 veces cada uno'), { info: t('Who asks. It keeps what the container gives it.', 'Quien pide. Se queda con lo que le da el contenedor.') });
      s += k.call(269, 275, 416, 275, { label: 'getBean' });
      s += k.bean('prices', 440, 130, 265, 'priceList', 'PriceList', { scope: 'singleton', info: t('One object, created at startup. Everybody who asks receives this one.', 'Un objeto, creado al arrancar. Todos los que lo piden reciben este.') });
      if (single) s += k.bean('forms', 440, 232, 265, 'bookingForm', 'BookingForm', { scope: 'singleton', info: t('Now it is one object, and the container keeps it.', 'Ahora es un objeto, y el contenedor lo guarda.') });
      else s += k.recipe('forms', 440, 232, 265, 'bookingForm', t('only the definition', 'solo la definición'), { scope: 'prototype', info: t('The container keeps the definition, not the forms that come out of it.', 'El contenedor guarda la definición, no las planillas que salen de ella.') });
      s += k.txt(35, 356, single ? t('What the test has:', 'Lo que tiene el test:') : t('Handed over: the test has them, not the container', 'Entregadas: las tiene el test, no el contenedor'), 12.5, C.muted);
      if (single) {
        s += k.pill(494, 189, 158, t('asked 3 times, 1 object', 'pedida 3 veces, 1 objeto')) + k.pill(494, 290, 158, t('asked 3 times, 1 object', 'pedida 3 veces, 1 objeto'));
        s += k.txt(35, 392, t('three times the same form,', 'tres veces la misma planilla,'), 14) + k.txt(35, 412, t('the one of the container', 'la del contenedor'), 14);
      } else {
        [35, 149, 263].forEach((x, i) => {
          const n = i + 1;
          s += touched
            ? k.box(x, 372, 104, 56, t(`form ${n}`, `planilla ${n}`), 'BookingForm', C.purple, `form${n}`, t('A form of its own: the container created it for this getBean, and did not keep it.', 'Una planilla propia: el contenedor la creó para este getBean, y no se la quedó.'))
            : k.bean(`slot${n}`, x, 372, 104, t(`time ${n}`, `vez ${n}`), '', { state: 'ghost', info: t('The place of the form that the test is about to ask for.', 'El lugar de la planilla que el test está por pedir.') });
        });
        if (touched) s += k.pill(494, 189, 158, t('asked 3 times, 1 object', 'pedida 3 veces, 1 objeto')) + k.pill(494, 290, 158, t('asked 3 times, 3 objects', 'pedida 3 veces, 3 objetos'));
      }
      k.toggle('scope', 'Scope of the form', 'Scope de la planilla', [['prototype', 'prototype', 'prototype'], ['singleton', 'singleton', 'singleton']], scope);
      return s;
    }

    if (step === 1) {
      const asks = k.value('asks', 'form'), touched = k.state.asks !== undefined, fresh = asks === 'provider';
      let s = k.heading(title, fresh ? t('The desk asks each time: two forms.', 'El mostrador pide cada vez: dos planillas.') : t('The desk received one form, and keeps it.', 'El mostrador recibió una planilla, y la conserva.')) + k.moment('call');
      s += k.code('desk', 35, 96, 318, fresh ? 'AskingDesk.java' : 'BookingDesk.java', fresh
        ? ['class AskingDesk {', '  AskingDesk(ObjectProvider<...> forms) {', '    this.forms = forms; }', '  book(member, court) {', '    forms.getObject().write(...);', '  } }']
        : ['class BookingDesk {', '  BookingDesk(BookingForm form) {', '    this.form = form; }', '  book(member, court) {', '    form.write(...);', '  } }'], {
        mark: touched ? [fresh ? 5 : 2] : [],
        info: t('The desk, shortened. The lab shows the whole class.', 'El mostrador, abreviado. El laboratorio muestra la clase entera.'),
        lines: {
          2: fresh ? t('It does not ask for a form, but for a way to ask for them.', 'No pide una planilla, sino una manera de pedirlas.') : t('This runs only once, when the desk is created.', 'Esto corre una sola vez, cuando se crea el mostrador.'),
          5: fresh ? t('In each booking it asks the container for a form.', 'En cada reserva le pide una planilla al contenedor.') : t('It always writes on the form that it received.', 'Siempre escribe en la planilla que recibió.'),
        },
      });
      s += k.container('container', 385, 108, 340, 230);
      s += k.recipe('definition', 440, 130, 230, 'bookingForm', t('only the definition', 'solo la definición'), { scope: 'prototype', info: fresh ? t('From here comes a new form each time that the desk asks.', 'De acá sale una planilla nueva cada vez que el mostrador la pide.') : t('The container keeps the definition. The form that came out of it is in the desk.', 'El contenedor guarda la definición. La planilla que salió de ella la tiene el mostrador.') });
      // The desk is a bean with its field inside: the form that it received is its own, not of the container.
      const name = fresh ? 'askingDesk' : 'bookingDesk';
      k.details('service', t('One desk for everybody.', 'Un mostrador para todos.'));
      s += `<g data-box="" class="selectable" tabindex="0" role="button" aria-label="${name}" data-node="service"><rect x="400" y="208" width="310" height="120" rx="12" fill="${C.mint}" stroke="${C.green}" stroke-width="2"/>${k.mono(414, 230, name, 14, C.green, 'start', 'font-weight="700"')}${k.mono(414, 246, fresh ? 'AskingDesk' : 'BookingDesk', 11, C.muted)}</g>`;
      s += k.chip(618, 218, 'singleton', C.white);
      s += fresh
        ? k.bean('form', 420, 262, 270, t('no form of its own', 'sin planilla propia'), '', { state: 'ghost', info: t('It keeps a way to ask for forms, and not a form.', 'Guarda una manera de pedir planillas, y no una planilla.') })
        : k.box(420, 262, 270, 56, t('its form', 'su planilla'), 'BookingForm', C.purple, 'form', t('The only form that the desk received. It is in its field, not in the container.', 'La única planilla que recibió el mostrador. Está en su campo, no en el contenedor.'));
      s += fresh ? k.call(524, 260, 524, 190, { label: 'getObject' }) : k.inject(524, 188, 524, 260, { label: t('once', 'una vez') });
      s += k.caller('ana', 35, 238, 150, 'Ana', t('court 1', 'cancha 1'), { h: 36, info: t('The first booking.', 'La primera reserva.') });
      s += k.caller('bruno', 35, 278, 150, 'Bruno', t('court 2', 'cancha 2'), { h: 36, info: t('The second booking.', 'La segunda reserva.') });
      s += k.call(189, 256, 396, 266) + k.call(189, 296, 396, 296);
      const about = t('What is written on the form.', 'Lo que está escrito en la planilla.');
      const sheet = (id, x, w, label) => {
        k.details(id, about);
        return `<g class="selectable" tabindex="0" role="button" aria-label="${label}" data-node="${id}">${k.zone(x, 350, w, 86, label, C.orange)}</g>`;
      };
      const ana = t('Court 1, Ana', 'Cancha 1, Ana'), bruno = t('Court 2, Bruno', 'Cancha 2, Bruno');
      if (fresh) {
        s += sheet('sheet', 385, 166, t('ONE FORM', 'UNA PLANILLA')) + sheet('sheet2', 559, 166, t('ANOTHER FORM', 'OTRA PLANILLA'));
        s += k.box(395, 382, 146, 40, ana, '', C.orange) + k.box(569, 382, 146, 40, bruno, '', C.orange);
      } else {
        s += sheet('sheet', 385, 340, t('WHAT ITS FORM SAYS', 'LO QUE DICE SU PLANILLA'));
        if (touched) s += k.box(402, 382, 146, 40, ana, '', C.orange) + k.box(562, 382, 146, 40, bruno, '', C.red);
      }
      k.toggle('asks', 'The desk receives', 'El mostrador recibe', [['form', 'A form', 'Una planilla'], ['provider', 'A way to ask for forms', 'Una manera de pedirlas']], asks);
      return s;
    }

    const show = k.value('show', 'all'), touched = k.state.show !== undefined;
    let s = k.heading(title, t('The scope says for whom the object is.', 'El scope dice para quién es el objeto.')) + k.moment('call');
    const who = [['ana1', 245, 'Ana', t('request 1', 'request 1')], ['ana2', 405, 'Ana', t('request 2', 'request 2')], ['bruno', 565, 'Bruno', t('request 3', 'request 3')]];
    s += k.container('container', 230, 168, 495, 210, t('context of a web application', 'contexto de una aplicación web'));
    for (const [id, x, name, sub] of who) s += k.caller(id, x, 90, 146, name, sub, { h: 42, info: t('A request: a browser asks the application for something.', 'Un request: un navegador le pide algo a la aplicación.') }) + k.call(x + 73, 134, x + 73, 154);
    const rows = [
      ['request', 186, [['s-r1', 245, 146, 'request 1'], ['s-r2', 405, 146, 'request 2'], ['s-r3', 565, 146, 'request 3']], t('One object for each request.', 'Un objeto por request.')],
      ['session', 248, [['s-a', 245, 306, t('session of Ana', 'sesión de Ana')], ['s-b', 565, 146, t('of Bruno', 'de Bruno')]], t('One object for each session.', 'Un objeto por sesión.')],
      ['application', 310, [['s-all', 245, 466, t('the whole application', 'toda la aplicación')]], t('One object for the whole application.', 'Un objeto para toda la aplicación.')],
    ];
    for (const [name, y, cells, info] of rows) {
      s += k.recipe(`r-${name}`, 35, y, 187, `@Scope("${name}")`, '', { info });
      const on = touched && (show === 'all' || show === name);
      for (const [id, x, w, label] of cells) s += k.bean(id, x, y, w, on ? label : '', '', { state: on ? '' : 'ghost', info });
    }
    k.toggle('show', 'See the scope', 'Ver el scope', [['all', 'These three', 'Estos tres'], ['request', 'request', 'request'], ['session', 'session', 'session'], ['application', 'application', 'application']], show);
    return s;
  },

  experiment: B('In the first scene, change the scope of the form and count the objects. In the second one, let the desk receive a way to ask for forms, and look at where Bruno is written.', 'En la primera escena, cambiá el scope de la planilla y contá los objetos. En la segunda, hacé que el mostrador reciba una manera de pedir planillas, y mirá dónde queda anotado Bruno.'),

  lab: [
    {
      title: B('Ask three times for the price list', 'Pedir tres veces la lista de precios'),
      text: B('Open `ClubConfig`. The method `priceList` has no `@Scope`, and prints a line when it runs. The experiment asks for that bean three times and compares the objects with `==`, which is true only if they are one and the same.', 'Abrí `ClubConfig`. El método `priceList` no tiene `@Scope`, e imprime una línea cuando corre. El experimento pide ese bean tres veces y compara los objetos con `==`, que da verdadero solo si son el mismo.'),
      open: ['ClubConfig.java', 'PriceList.java', 'ScopesTest.java'],
      predict: B('How many times will the method run, and will it be before or after `The container is ready`?', '¿Cuántas veces va a correr el método, y va a ser antes o después de `The container is ready`?'),
      scene: 0,
      run: 'sharedPriceList',
      see: [T('Once, before anybody asks. Then the three are the same object.', 'Una, antes de que alguien lo pida. Después, los tres son el mismo objeto.', 'priceList() runs', 'The container is ready', 'first == second? true', 'second == third? true')],
      why: B('Without `@Scope`, a bean is a singleton. The container created it at startup, kept it, and gives that object to whoever asks.', 'Sin `@Scope`, un bean es un singleton. El contenedor lo creó al arrancar, lo guardó, y le da ese objeto a quien lo pida.'),
      limit: B('That everybody shares it is no problem here, because the price list never changes. The container does not check that: it shares an object that does change just the same.', 'Que lo compartan todos acá no molesta, porque la lista de precios nunca cambia. El contenedor no lo controla: un objeto que sí cambia lo comparte igual.'),
    },
    {
      title: B('Ask three times for the form', 'Pedir tres veces la planilla'),
      text: B('The booking form keeps what is written on it, so each booking needs its own. That is why its method says `@Scope("prototype")`. The experiment does the same as before, with this bean.', 'La planilla de reserva guarda lo que le escriben, así que cada reserva necesita la suya. Por eso su método dice `@Scope("prototype")`. El experimento hace lo mismo que antes, con este bean.'),
      open: ['ClubConfig.java', 'BookingForm.java'],
      predict: B('How many times will `bookingForm()` run, and when?', '¿Cuántas veces va a correr `bookingForm()`, y cuándo?'),
      scene: 0,
      run: 'newForms',
      see: [T('Three times, all of them after the container was ready: one for each `getBean`.', 'Tres veces, todas después de que el contenedor estuvo listo: una por cada `getBean`.', 'priceList() runs', 'The container is ready', 'bookingForm() runs', 'bookingForm() runs', 'bookingForm() runs', 'first == second? false', 'second == third? false')],
      why: B('With the scope prototype, the container creates another object each time that somebody asks for the bean. At startup nobody needed a form, so it created none. It is the same if another `@Bean` method calls `bookingForm()`: each call gives another form, because only a singleton is always the same one.', 'Con el scope prototype, el contenedor crea otro objeto cada vez que alguien pide el bean. Al arrancar nadie necesitaba una planilla, así que no creó ninguna. Es igual si otro método `@Bean` llama a `bookingForm()`: cada llamada da otra planilla, porque solo un singleton es siempre el mismo.'),
      limit: B('The container delivers the form and does not keep it: from then on, it belongs to whoever asked. That is the difference from a singleton, which it keeps until it closes.', 'El contenedor entrega la planilla y no se la queda: desde ahí es de quien la pidió. Esa es la diferencia con un singleton, que guarda hasta que se cierra.'),
      change: {
        text: B('In `ClubConfig`, delete the line `@Scope("prototype")` and run it again.', 'En `ClubConfig`, borrá la línea `@Scope("prototype")` y volvé a correr.'),
        result: B('`bookingForm()` runs only once, before `The container is ready`, and the two answers are `true`. It ends with `FAILED`, because the assertions expect different forms.', '`bookingForm()` corre una sola vez, antes de `The container is ready`, y las dos respuestas son `true`. Termina con `FAILED`, porque las aserciones esperan planillas distintas.'),
        covered: 'formWithoutScope',
      },
    },
    {
      title: B('One, but one for each what?', 'Uno, pero ¿uno por cada qué?'),
      text: B('`TwoListsConfig`, at the end of the test class, has two methods that return a `PriceList`, one for winter and one for summer. The experiment starts two containers with it, and makes three comparisons with the winter list.', '`TwoListsConfig`, al final de la clase de test, tiene dos métodos que devuelven un `PriceList`, uno para el invierno y otro para el verano. El experimento arranca dos contenedores con ella, y hace tres comparaciones con la lista de invierno.'),
      open: ['ScopesTest.java'],
      predict: B('All of them are singletons, and all are of the class `PriceList`. In which of the three comparisons will it be the same object?', 'Todos son singleton, y todos son de la clase `PriceList`. ¿En cuál de las tres comparaciones va a ser el mismo objeto?'),
      scene: 0,
      run: 'onePerDefinition',
      see: [T('Only when the same container is asked again for the same bean.', 'Solo cuando al mismo contenedor se le vuelve a pedir el mismo bean.', 'The same one again? true', 'Another definition? false', 'Another container? false')],
      why: B('A singleton is one object for each definition, in each container. The two methods are two definitions, and each container creates its own beans.', 'Un singleton es un objeto por cada definición, en cada contenedor. Los dos métodos son dos definiciones, y cada contenedor crea sus propios beans.'),
      limit: B('It is not the Singleton pattern, in which the class itself takes care that there is no second object. `PriceList` does nothing to prevent it: with `new` you create as many as you want.', 'No es el patrón Singleton, en el que la propia clase se ocupa de que no haya un segundo objeto. `PriceList` no hace nada para impedirlo: con `new` creás los que quieras.'),
    },
    {
      title: B('The form that does not change', 'La planilla que no cambia'),
      text: B('`BookingDesk` receives a form in its constructor and has no `@Scope` in `DeskConfig`. Two members book, one after the other. In your IDE, put a breakpoint on the line `BookingForm after`, run it with Debug and look at `before` and at the field `form` of `desk`.', '`BookingDesk` recibe una planilla en su constructor y no tiene `@Scope` en `DeskConfig`. Dos socios reservan, uno después del otro. En tu IDE, poné un breakpoint en la línea de `BookingForm after`, correlo con Debug y mirá `before` y el campo `form` de `desk`.'),
      open: ['BookingDesk.java', 'DeskConfig.java', 'ScopesTest.java'],
      predict: B('The form is a prototype. What will the one of Bruno say?', 'La planilla es un prototype. ¿Qué va a decir la de Bruno?'),
      scene: 1,
      run: 'frozenForm',
      see: [
        T('One form, created before the container was ready. The one of Bruno also has the booking of Ana.', 'Una planilla, creada antes de que el contenedor estuviera listo. La de Bruno tiene también la reserva de Ana.', 'priceList() runs', 'bookingForm() runs', 'The container is ready', 'Ana: [Court 1 for Ana]', 'Bruno: [Court 1 for Ana, Court 2 for Bruno]'),
        I('`before` and the field `form` are the same object after the two bookings: the debugger shows the same identity number in both.', '`before` y el campo `form` son el mismo objeto después de las dos reservas: el debugger muestra el mismo número de identidad en los dos.'),
      ],
      why: B('The container fulfilled the scope: the desk asked for a form, and it created one. But the desk is a singleton: it was created once, so it asked once.', 'El contenedor cumplió con el scope: el mostrador pidió una planilla, y él creó una. Pero el mostrador es un singleton: se creó una vez, así que pidió una vez.'),
      limit: B('Nothing fails, and no message warns you. If another singleton asked for a form in its constructor, it would receive a different one, and would keep that one forever.', 'Nada falla, y ningún mensaje avisa. Si otro singleton pidiera una planilla en su constructor, recibiría una distinta, y se quedaría con esa para siempre.'),
    },
    {
      title: B('Ask in each booking', 'Pedir en cada reserva'),
      text: B('`AskingDesk` does not receive a form. It receives an `ObjectProvider<BookingForm>`: an object of Spring that asks the container for the bean each time you call its `getObject()`. Look at where that call is.', '`AskingDesk` no recibe una planilla. Recibe un `ObjectProvider<BookingForm>`: un objeto de Spring que le pide el bean al contenedor cada vez que llamás a su `getObject()`. Mirá dónde está esa llamada.'),
      open: ['AskingDesk.java', 'DeskConfig.java'],
      predict: B('This desk is also a singleton. How many forms will there be for the two bookings?', 'Este mostrador también es un singleton. ¿Cuántas planillas va a haber para las dos reservas?'),
      scene: 1,
      run: 'freshForm',
      see: [T('Two, created during the bookings, and each one has only its own. The first `bookingForm()`, before the container was ready, is the one of `BookingDesk`, which is in the same configuration class.', 'Dos, creadas durante las reservas, y cada una tiene solo lo suyo. El primer `bookingForm()`, antes de que el contenedor estuviera listo, es el de `BookingDesk`, que está en la misma clase de configuración.', 'priceList() runs', 'bookingForm() runs', 'The container is ready', 'bookingForm() runs', 'bookingForm() runs', 'Ana: [Court 1 for Ana]', 'Bruno: [Court 2 for Bruno]')],
      why: B('`getObject()` is inside `book`, so it runs in each booking. Each time the container is asked, and the scope prototype answers with a new form.', '`getObject()` está adentro de `book`, así que corre en cada reserva. Cada vez se le pide al contenedor, y el scope prototype contesta con una planilla nueva.'),
      limit: B('The new form comes from the scope, not from `ObjectProvider`: if `bookingForm` were a singleton, `getObject()` would always return the same one.', 'La planilla nueva sale del scope, no de `ObjectProvider`: si `bookingForm` fuera un singleton, `getObject()` devolvería siempre la misma.'),
    },
    {
      title: B('A web scope without a web application', 'Un scope web sin aplicación web'),
      text: B('`RequestConfig`, at the end of the test class, declares a form with `@Scope("request")`. This container is a common one: it does not receive requests from any browser. The experiment starts it, and then asks for the form.', '`RequestConfig`, al final de la clase de test, declara una planilla con `@Scope("request")`. Este contenedor es uno común: no recibe requests de ningún navegador. El experimento lo arranca, y después le pide la planilla.'),
      open: ['ScopesTest.java'],
      predict: B('Will it fail at startup, when you ask for the bean, or not at all?', '¿Va a fallar al arrancar, al pedir el bean, o no va a fallar?'),
      scene: 2,
      run: 'requestWithoutWeb',
      see: [T('It starts without complaint, and fails when you ask for the bean.', 'Arranca sin quejarse, y falla al pedir el bean.', 'The container is ready', "No Scope registered for scope name 'request'")],
      why: B('The container always knows `singleton` and `prototype`. `request`, `session`, `application` and `websocket` are only for a web application. Here nobody added them, and it notices when it needs one: it throws an `IllegalStateException`.', 'El contenedor siempre conoce `singleton` y `prototype`. `request`, `session`, `application` y `websocket` son solo para una aplicación web. Acá no los agregó nadie, y se da cuenta cuando necesita uno: lanza una `IllegalStateException`.'),
      limit: B('This proves that the scope is missing here, not how it works where it exists. For that you need an application that receives requests.', 'Esto prueba que acá falta el scope, no cómo funciona donde existe. Para eso hace falta una aplicación que reciba requests.'),
    },
  ],

  takeaway: B(
    'The scope says how many objects come out of a definition: with singleton, one for each container; with prototype, a new one each time somebody asks. In a web application there are also `request`, `session`, `application` and `websocket`. A prototype injected into a singleton is asked for once, and stays the same.',
    'El scope dice cuántos objetos salen de una definición: con singleton, uno por contenedor; con prototype, uno nuevo cada vez que alguien lo pide. En una aplicación web están además `request`, `session`, `application` y `websocket`. Un prototype inyectado en un singleton se pide una sola vez, y queda fijo.',
  ),

  source: ['Spring Framework 5.3 · Bean Scopes', 'https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/core.html#beans-factory-scopes'],

  terms: [
    {
      id: 'scope',
      short: B('What says how many objects come out of the definition of a bean, and for whom each one is. It is written with `@Scope`.', 'Lo que dice cuántos objetos salen de la definición de un bean, y para quién es cada uno. Se escribe con `@Scope`. En español, «ámbito».'),
      more: B('Without `@Scope` it is singleton. Spring brings six: `singleton` and `prototype` always exist; `request`, `session`, `application` and `websocket`, only in a web application.', 'Sin `@Scope` es singleton. Spring trae seis: `singleton` y `prototype` existen siempre; `request`, `session`, `application` y `websocket`, solo en una aplicación web.'),
      match: { en: ['scope', 'scopes', '@Scope'], es: ['scope', 'scopes', '@Scope'] },
      see: ['singleton', 'prototype'],
      scene: 2,
    },
    {
      id: 'singleton',
      short: B('The scope of a bean that says no other: one object for each definition, in each container.', 'El scope de un bean que no dice otro: un objeto por cada definición, en cada contenedor. En español, «instancia única».'),
      more: B('As everybody shares it, it suits objects that do not keep data of whoever uses them. It is not the Singleton pattern: the class can have more objects.', 'Como lo comparten todos, sirve para objetos que no guardan datos de quien los usa. No es el patrón Singleton: la clase puede tener más objetos.'),
      match: { en: ['singleton', 'singletons'], es: ['singleton', 'singletons'] },
      skip: { en: ['Singleton pattern'], es: ['patrón Singleton'] },
      see: ['scope', 'prototype'],
      scene: 0,
    },
    {
      id: 'prototype',
      short: B('The scope with which the container creates a new object each time that somebody asks for the bean, and does not keep it.', 'El scope con el que el contenedor crea un objeto nuevo cada vez que alguien pide el bean, y no se lo queda. En español, «prototipo».'),
      more: B('It suits objects that keep data of one use. Injected into a singleton it is asked for only once: the singleton stays with that object.', 'Sirve para objetos que guardan datos de un uso. Inyectado en un singleton se pide una sola vez: el singleton se queda con ese objeto.'),
      match: { en: ['prototype', 'prototypes'], es: ['prototype', 'prototypes'] },
      see: ['scope', 'singleton'],
      scene: 1,
    },
  ],

  quiz: [
    Q(
      B('What does the scope of a bean say?', '¿Qué dice el scope de un bean?'),
      [
        B('How many objects come out of its definition', 'Cuántos objetos salen de su definición'),
        B('Which other beans can receive it by injection', 'Qué otros beans lo pueden recibir por inyección'),
        B('From which classes of your code it can be seen', 'Desde qué clases de tu código se lo puede ver'),
      ],
      0,
      B('The definition is one, and the scope says how many objects are created from it: one for each container, one each time somebody asks, or, on the web, for example one for each request or each session.', 'La definición es una, y el scope dice cuántos objetos se crean con ella: uno por contenedor, uno cada vez que alguien lo pide o, en la web, por ejemplo uno por request o por sesión.'),
      [
        null,
        B('Any bean can ask for any other: `BookingDesk`, a singleton, received a prototype and nobody objected.', 'Cualquier bean puede pedir cualquier otro: `BookingDesk`, un singleton, recibió un prototype y nadie se opuso.'),
        B('That is the scope of a variable in Java, or `private` and `public`. It is the same word for something else.', 'Eso es el alcance de una variable en Java, o `private` y `public`. En inglés es la misma palabra para otra cosa.'),
      ],
      tip(
        2,
        at('In the bar of the club there is a clock on the wall. Whoever wants the time looks at it.', 'En la cantina del club hay un reloj en la pared. Quien quiere la hora, lo mira.', { clock: P.B(60, 56, 220, 56, ['wall clock', 'reloj de pared'], 'ok', ['one for the whole bar', 'uno para toda la cantina']) }),
        at('There are also paper cups, one for each person who asks for water. Four thirsty members come in, and look at the clock.', 'También hay vasos de papel, uno para cada persona que pide agua. Entran cuatro socios con sed, y miran la hora.', { cup: P.B(360, 56, 220, 56, ['paper cup', 'vaso de papel'], 'hot', ['one each time somebody asks', 'uno cada vez que alguien pide']), ...P.Q(['How many clocks, and how many cups?', '¿Cuántos relojes, y cuántos vasos?'], 'hot', 200) }),
        at('One clock and four cups. That second line, below each thing, is its scope: singleton for the clock, prototype for the cup.', 'Un reloj y cuatro vasos. Esa segunda línea, debajo de cada cosa, es su scope: singleton el del reloj, prototype el del vaso.', { k0: P.R(145, 130, '1', 'ok', 50), ...P.row('v', 390, 130, ['1', '2', '3', '4'], 'gold', 36), ...P.Q(['the second line tells you how many', 'la segunda línea dice cuántos'], 'ok', 200) }),
      ),
    ),
    Q(
      B('A singleton receives a prototype in its constructor and keeps it in a field. The singleton is called a hundred times. How many objects of the prototype did it use?', 'Un singleton recibe un prototype en su constructor y lo guarda en un campo. Al singleton lo llaman cien veces. ¿Cuántos objetos del prototype usó?'),
      [
        B('One, the one that it received when it was created', 'Uno, el que recibió cuando lo crearon'),
        B('A hundred, one in each call', 'Cien, uno en cada llamada'),
        B('None, because the container does not allow that injection', 'Ninguno, porque el contenedor no permite esa inyección'),
      ],
      0,
      B('The prototype is created when somebody asks for it, and the singleton asked once, in its constructor. To have a new one in each call, it has to ask in each call, for example with `ObjectProvider`.', 'El prototype se crea cuando alguien lo pide, y el singleton lo pidió una vez, en su constructor. Para tener uno nuevo en cada llamada, tiene que pedirlo en cada llamada, por ejemplo con `ObjectProvider`.'),
      [
        null,
        B('A call to the singleton does not go through the container. In `frozenForm`, Bruno was written on the form of Ana.', 'Una llamada al singleton no pasa por el contenedor. En `frozenForm`, Bruno quedó anotado en la planilla de Ana.'),
        B('It allows it without even a warning: `frozenForm` started and worked. That is why it is hard to notice.', 'La permite sin siquiera un aviso: `frozenForm` arrancó y anduvo. Por eso cuesta darse cuenta.'),
      ],
      tip(
        2,
        at('The bar of the club has a rule: whoever asks the storeroom for an apron is given a clean one. On the first day, the cook asks for one.', 'La cantina del club tiene una regla: a quien le pide un delantal al depósito, le dan uno limpio. El primer día, quien cocina pide uno.', { store: P.B(40, 60, 170, 56, ['storeroom', 'depósito'], '', ['a clean one for whoever asks', 'uno limpio a quien pide']), a1: P.A(216, 88, 384, 88, 'ok'), apron: P.R(260, 58, ['apron', 'delantal'], 'ok', 80), cook: P.B(390, 60, 200, 56, ['the cook', 'quien cocina']) }),
        at('The cook puts it on, and goes on working all month without going back to the storeroom. Thirty lunches go by.', 'Se lo pone, y sigue trabajando todo el mes sin volver al depósito. Pasan treinta almuerzos.', { a1: null, apron: P.R(450, 124, ['apron', 'delantal'], 'gold', 80), days: P.X(125, 142, ['30 lunches', '30 almuerzos'], 'dim'), ...P.Q(['How clean is the apron?', '¿Qué tan limpio está el delantal?'], 'hot', 200) }),
        at('It has the stains of thirty lunches: it is still the one of the first day. The rule was fulfilled, but it was used once. The cook is the singleton, and the apron, the prototype.', 'Tiene las manchas de treinta almuerzos: sigue siendo el del primer día. La regla se cumplió, pero se usó una vez. Quien cocina es el singleton, y el delantal, el prototype.', { apron: P.R(450, 124, ['stained', 'manchado'], 'bad', 80), ...P.Q(['asked for once, one apron', 'pedido una vez, un delantal'], 'ok', 200) }),
      ),
    ),
    Q(
      B('A configuration has two `@Bean` methods, `winterPrices` and `summerPrices`. Both return a `new PriceList()`, and neither has `@Scope`. How many objects does the container create?', 'Una configuración tiene dos métodos `@Bean`, `winterPrices` y `summerPrices`. Los dos devuelven un `new PriceList()`, y ninguno tiene `@Scope`. ¿Cuántos objetos crea el contenedor?'),
      [
        B('One, because a singleton is one for each class', 'Uno, porque un singleton es uno por cada clase'),
        B('Two, because each method is a definition', 'Dos, porque cada método es una definición'),
        B('One each time that somebody asks for a list', 'Uno cada vez que alguien pide una lista'),
      ],
      1,
      B('Without `@Scope` both are singletons, and a singleton is one object for each definition. They are of the same class, but they are two beans, with two names.', 'Sin `@Scope` los dos son singleton, y un singleton es un objeto por cada definición. Son de la misma clase, pero son dos beans, con dos nombres.'),
      [
        B('That is what the Singleton pattern seeks. The container does not count classes: in `onePerDefinition` the winter and summer lists were not the same.', 'Eso busca el patrón Singleton. El contenedor no cuenta clases: en `onePerDefinition` la lista de invierno y la de verano no eran la misma.'),
        null,
        B('That would be with `@Scope("prototype")`. When nothing is written, the container keeps the object and gives the same one again.', 'Eso sería con `@Scope("prototype")`. Cuando no hay nada escrito, el contenedor guarda el objeto y vuelve a dar el mismo.'),
      ],
      tip(
        2,
        at('A rule of the club: one printer for each office, and everybody in the office shares it.', 'Una regla del club: una impresora por oficina, y la comparten todos los que trabajan ahí.', { rule: P.B(170, 20, 300, 44, ['one printer for each office', 'una impresora por oficina'], 'gold') }),
        at('There are two offices, the treasury and the office of members. For both, the same model is bought: the X20.', 'Hay dos oficinas, la tesorería y la de socios. Para las dos se compra el mismo modelo: la X20.', { o1: P.B(50, 90, 240, 60, ['treasury', 'tesorería'], '', ['model X20', 'modelo X20']), o2: P.B(350, 90, 240, 60, ['members', 'socios'], '', ['model X20', 'modelo X20']), ...P.Q(['How many printers does the club buy?', '¿Cuántas impresoras compra el club?'], 'hot', 200) }),
        at('Two. The rule counts offices, not models. The office is the definition, the model is the class, and the printer is the object.', 'Dos. La regla cuenta oficinas, no modelos. La oficina es la definición, el modelo es la clase, y la impresora es el objeto.', { p1: P.R(140, 156, 'X20', 'ok', 60), p2: P.R(440, 156, 'X20', 'ok', 60), ...P.Q(['the same model, two printers', 'el mismo modelo, dos impresoras'], 'ok', 208) }),
      ),
    ),
  ],
}));

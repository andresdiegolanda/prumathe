/* 55 Metrics of your own: a counter, a gauge and a timer, registered in the MeterRegistry that Boot
   declares. A tag splits a metric, and the metrics endpoint reads it, whole or by its tag. */
SPRING_LESSON('custom-metrics', ({ B, M, F, Q, T, I, W, tip, at, P }) => ({
  intro: B('Boot measures the machine. What matters to the club, you measure.', 'Boot mide la máquina. Lo que le importa al club, lo medís vos.'),

  scenes: [
    F(
      B('Count what happens', 'Contar lo que pasa'),
      [
        M('The club wants to know how many bookings are made. Its service asks for a `MeterRegistry` in the constructor. That bean comes with Actuator: it is where the metrics are kept.', 'El club quiere saber cuántas reservas se hacen. Su servicio pide un `MeterRegistry` en el constructor. Ese bean viene con Actuator: es donde se guardan las métricas.', { mark: ['code:1', 'registry'], add: [['inject', 500, 232, 500, 191, B('injection', 'inyección')]], at: 'registry' }),
        M('A request arrives to book a court. The service saves the booking, as always.', 'Llega un request para reservar una cancha. El servicio guarda la reserva, como siempre.', { go: ['POST /bookings', 'post', 'service', 'purple'], mark: ['code:4'], at: 'service' }),
        M('And before it answers, it asks the registry for its counter, by name, and adds one. It is the first time that somebody asks for that name, so the registry creates it.', 'Y antes de contestar, le pide al registry su contador, por el nombre, y le suma uno. Es la primera vez que alguien pide ese nombre, así que el registry lo crea.', { go: ['+1', 'service', 'counter', 'green'], add: [['panel', 452, 284, 241, 44], ['text', 464, 310, 'club.bookings.made', 12.5, 'green', 'start'], ['dot', 640, 306, 6, 'green']], mark: ['code:5', 'code:6'], at: 'counter' }),
        M('Two more requests, and the counter is at three. From now on the registry gives the same counter each time, and the counter only goes up.', 'Otros dos requests, y el contador va por tres. De ahora en más el registry da siempre el mismo contador, y el contador solo sube.', { go: ['+1 +1', 'post', 'counter', 'purple'], add: [['dot', 658, 306, 6, 'green'], ['dot', 676, 306, 6, 'green']], mark: ['counter'], at: 'counter' }),
      ],
      B('This registry lives in the memory of the application: when it starts again, the counter starts from zero. To keep the history, another registry sends the metrics to a monitoring system, such as Prometheus.', 'Este registry vive en la memoria de la aplicación: cuando vuelve a arrancar, el contador empieza de cero. Para guardar la historia, otro registry manda las métricas a un sistema de monitoreo, como Prometheus.'),
    ),
    F(
      B('The same metric, split by a tag', 'La misma métrica, partida por una etiqueta'),
      [
        M('The counter says three. Of which court? It does not know: it only adds.', 'El contador dice tres. ¿De qué cancha? No sabe: solo suma.', { mark: ['whole'], at: 'whole' }),
        M('The club adds a tag: a key, `court`, and its value, the number of the court. Now the registry keeps one counter for each value, all with the same name.', 'El club le agrega una etiqueta: una clave, `court`, y su valor, el número de la cancha. Ahora el registry guarda un contador por cada valor, todos con el mismo nombre.', { go: ['court', 'code:2', 'c2', 'orange'], add: [['gone', 436, 122, 273, 40], ['panel', 436, 178, 273, 42], ['text', 448, 203, 'court = 1', 12.5, 'green', 'start'], ['dot', 632, 199, 6, 'green'], ['panel', 436, 236, 273, 42], ['text', 448, 261, 'court = 2', 12.5, 'green', 'start'], ['dot', 632, 257, 6, 'green'], ['dot', 652, 257, 6, 'green']], mark: ['code:2'], at: 'c2' }),
        M('Somebody asks for the metric by its name. The `metrics` endpoint finds two counters, and answers the sum.', 'Alguien pide la métrica por su nombre. El endpoint `metrics` encuentra dos contadores, y contesta la suma.', { go: ['club.bookings.made', 'reader', 'endpoint', 'purple'], add: [['chip', 42, 407, 'COUNT 3.0', 'mint']], mark: ['c1', 'c2'], at: 'endpoint' }),
        M('Then the same address, with `?tag=court:2` at the end. Only the counters with that tag take part, and the answer is another one.', 'Después la misma dirección, con `?tag=court:2` al final. Participan solo los contadores con esa etiqueta, y la response es otra.', { go: ['?tag=court:2', 'reader', 'endpoint', 'purple'], add: [['chip', 140, 407, '?tag=court:2 COUNT 2.0', 'mint']], mark: ['c2'], at: 'c2' }),
      ],
      B('Each value that is different is one more counter in memory. The number of the court is a good tag, because there are few courts. The id of the booking is not: there would be a counter for each booking.', 'Cada valor distinto es un contador más en la memoria. El número de cancha es una buena etiqueta, porque hay pocas canchas. El id de la reserva no: habría un contador por reserva.'),
    ),
    F(
      B('Up, down, and how long', 'Subir, bajar y cuánto tarda'),
      [
        M('Three questions, three classes of metric. How many bookings were made: a counter, `Counter`. How many there are now: a gauge, `Gauge`. How long booking takes: a timer, `Timer`.', 'Tres preguntas, tres clases de métrica. Cuántas reservas se hicieron: un contador, `Counter`. Cuántas hay ahora: un medidor, `Gauge`. Cuánto tarda reservar: un temporizador, `Timer`.', { mark: ['made', 'now', 'time'], at: 'now' }),
        M('Somebody books, and the three change. The counter adds one, the timer keeps one more measurement, and the gauge finds one more booking in the map.', 'Alguien reserva, y cambian las tres. El contador suma uno, el temporizador guarda una medición más, y el medidor encuentra una reserva más en el mapa.', { go: ['POST /bookings', 'post', 'made', 'purple'], add: [['dot', 538, 164, 5, 'green'], ['dot', 570, 252, 5, 'green'], ['dot', 538, 340, 5, 'green']], mark: ['code:2', 'code:3'], at: 'made' }),
        M('Ana cancels, and only the gauge goes down. Nobody subtracted one: a gauge keeps no number, it looks at the size of the map each time it is read.', 'Ana cancela, y baja solo el medidor. Nadie le restó uno: un medidor no guarda ningún número, mira el tamaño del mapa cada vez que alguien lo lee.', { go: ['DELETE', 'delete', 'now', 'purple'], add: [['gone', 562, 244, 16, 16]], mark: ['code:5', 'code:7', 'code:8'], at: 'now' }),
        M('The timer keeps three things: how many measurements, how long they took in total, and the longest of the recent ones. The average is the total divided by how many.', 'El temporizador guarda tres cosas: cuántas mediciones, cuánto tardaron en total, y la más larga de las recientes. El promedio es el total dividido por la cantidad.', { mark: ['time', 'code:2'], at: 'time' }),
      ],
      B('A gauge only tells what there is at the moment in which it is read. If somebody books and cancels between two readings, it does not find out; the counter does.', 'Un medidor solo cuenta lo que hay en el momento en que lo leen. Si entre dos lecturas alguien reserva y cancela, no se entera; el contador sí.'),
    ),
  ],

  model(k) {
    const { step, t, C } = k;
    const claims = [
      t('A counter adds one for each booking.', 'Un contador suma uno por cada reserva.'),
      t('A tag splits a metric without losing the total.', 'Una etiqueta parte la métrica sin perder el total.'),
      t('What goes down is not measured with a counter.', 'Lo que baja no se mide con un contador.'),
    ];
    let s = k.heading(t('METRICS OF YOUR OWN', 'MÉTRICAS PROPIAS'), claims[step]) + k.moment('call');
    // One dot for each booking, or for each measurement.
    const dots = (x, y, n, gap, r, color = C.green) => Array.from({ length: n }, (_, i) => `<circle cx="${x + i * gap}" cy="${y}" r="${r}" fill="${color}"/>`).join('');

    if (step === 0) {
      s += k.code('code', 35, 96, 350, 'BookingService.java', ['BookingService(MeterRegistry registry) {...}', '', 'Booking book(int memberId, int court) {', '  Booking booking = save(memberId, court);', '  registry.counter("club.bookings.made")', '          .increment();', '  return booking;', '}'], {
        info: t('The service, shortened. In the lab it also has a tag, which the next scene explains, and two more metrics.', 'El servicio, abreviado. El del laboratorio tiene además una etiqueta, que es la próxima escena, y otras dos métricas.'),
        lines: { 6: t('Add one. To add more, increment also takes a positive amount.', 'Sumar uno. Para sumar más, increment también recibe una cantidad positiva.') },
      });
      s += k.caller('post', 35, 300, 210, t('a request', 'un request'), 'POST /bookings', { info: t('Somebody books a court.', 'Alguien reserva una cancha.') });
      s += k.container('container', 420, 108, 305, 252);
      s += k.route([[249, 325], [404, 325], [404, 160], [436, 160]], C.purple);
      s += k.bean('service', 440, 132, 265, 'bookingService', 'BookingService', { info: t('The bean of the club: it saves the bookings and counts them.', 'El bean del club: guarda las reservas y las cuenta.') });
      // The registry is a bean, and the counter goes inside it: the registry creates it and keeps it.
      s += k.bean('registry', 440, 232, 265, '', '', { h: 112, info: t('The registry that Boot declares when there is no other one: it keeps the metrics in memory.', 'El registry que declara Boot cuando no hay otro: guarda las métricas en memoria.') });
      s += k.mono(572.5, 254, 'simpleMeterRegistry', 14, C.green, 'middle') + k.mono(572.5, 271, 'MeterRegistry', 11, C.muted, 'middle');
      s += k.bean('counter', 452, 284, 241, t('the counter', 'el contador'), '', { h: 44, state: 'ghost', info: t('The place of the counter in the registry. It is not a bean.', 'El lugar del contador en el registry. No es un bean.') });
      return s;
    }

    if (step === 1) {
      const filter = k.value('filter', 'none');
      const chosen = k.state.filter !== undefined;
      const url = { none: '', one: '?tag=court:1', two: '?tag=court:2' }[filter];
      const count = { none: '3.0', one: '1.0', two: '2.0' }[filter];
      s += k.code('code', 35, 96, 350, 'BookingService.java', ['registry.counter("club.bookings.made",', '        "court", String.valueOf(court))', '    .increment();'], {
        info: t('The same counter, now with a tag: first the key and then the value, as two texts.', 'El mismo contador, ahora con una etiqueta: primero la clave y después el valor, como dos textos.'),
      });
      s += k.zone(420, 92, 305, 200, 'MeterRegistry');
      if (!chosen) {
        s += k.bean('whole', 436, 122, 273, '', '', { h: 40, info: t('The counter without a tag: it knows how many, and not of which court.', 'El contador sin etiqueta: sabe cuántas, y no de qué cancha.') });
        s += k.mono(448, 146, 'club.bookings.made', 12.5, C.green) + dots(632, 142, 3, 20, 6);
      } else s += k.mono(448, 146, 'club.bookings.made', 12.5, C.green);
      const one = chosen && filter !== 'two', two = chosen && filter !== 'one';
      const about = (n) => t(`The counter of court ${n}. Its name is also club.bookings.made.`, `El contador de la cancha ${n}. También se llama club.bookings.made.`);
      s += k.bean('c1', 436, 178, 273, '', '', { h: 42, state: one ? '' : 'ghost', info: about(1) });
      s += k.bean('c2', 436, 236, 273, '', '', { h: 42, state: two ? '' : 'ghost', info: about(2) });
      if (chosen) {
        s += k.mono(448, 203, 'court = 1', 12.5, one ? C.green : C.muted) + dots(632, 199, 1, 20, 6, one ? C.green : C.line);
        s += k.mono(448, 261, 'court = 2', 12.5, two ? C.green : C.muted) + dots(632, 257, 2, 20, 6, two ? C.green : C.line);
      }
      s += k.caller('reader', 35, 312, 350, t('who looks', 'quien mira'), '/actuator/metrics/club.bookings.made' + url, { info: t('Whoever asks for the metric: you in the browser, or a program.', 'Quien pide la métrica: vos en el navegador, o un programa.') });
      s += k.box(436, 312, 273, 50, 'metrics', t('an endpoint of Actuator', 'un endpoint de Actuator'), C.blue, 'endpoint', t('It looks for the counters with that name and those tags, and adds them.', 'Busca los contadores con ese nombre y esas etiquetas, y los suma.'));
      s += k.call(389, 337, 432, 337);
      s += k.line(572, 312, 572, 296, C.blue);
      s += k.output('out', 35, 384, 350, t('THE ANSWER', 'LA RESPONSE'), [chosen ? 'COUNT ' + count : ''], { info: t('What the endpoint answers, shortened: it is a JSON.', 'Lo que contesta el endpoint, abreviado: es un JSON.') });
      k.toggle('filter', 'The filter', 'El filtro', [['none', 'none', 'ninguno'], ['one', '?tag=court:1', '?tag=court:1'], ['two', '?tag=court:2', '?tag=court:2']], filter);
      return s;
    }

    const after = k.value('after', 'start');
    const [made, now] = { start: [3, 5], book: [4, 6], cancel: [3, 4] }[after];
    s += k.code('code', 35, 96, 340, 'BookingService.java', [t('// when somebody books', '// cuando alguien reserva'), 'timer.record(() -> save(...));', 'registry.counter(...).increment();', t('// when somebody cancels', '// cuando alguien cancela'), 'bookings.remove(id);', t('// once, in the constructor', '// una vez, en el constructor'), 'Gauge.builder("club.bookings.now",', '        bookings, Map::size)'], {
      info: t('The lines of the three metrics, shortened. The one that cancels does not touch any.', 'Las líneas de las tres métricas, abreviadas. La que cancela no toca ninguna.'),
      lines: { 2: t('It runs what is inside, and keeps how long it took.', 'Corre lo que está adentro, y guarda cuánto tardó.'), 8: t('Where to look, and what to ask: the size of the map.', 'Dónde mirar, y qué preguntar: el tamaño del mapa.') },
    });
    s += k.caller('post', 35, 290, 200, t('somebody books', 'alguien reserva'), 'POST /bookings', { info: t('It makes one more booking.', 'Hace una reserva más.') });
    s += k.caller('delete', 35, 354, 200, t('Ana cancels', 'Ana cancela'), 'DELETE /bookings/1', { info: t('It takes a booking out of the map.', 'Saca una reserva del mapa.') });
    const row = (id, y, name, sub, n, color, info) => k.box(400, y, 325, 80, name, sub, C.green, id, info) + dots(490, y + 68, n, 16, 5, color);
    s += row('made', 96, 'club.bookings.made', t('counter: it only goes up', 'contador: solo sube'), made, C.green, t('One dot for each booking that was made, also if it was cancelled later.', 'Un punto por cada reserva que se hizo, aunque después se haya cancelado.'));
    s += row('now', 184, 'club.bookings.now', t('gauge: it goes up and down', 'medidor: sube y baja'), now, C.green, t('One dot for each booking that there is now. It has two more: they were there at startup, and nobody counted them.', 'Un punto por cada reserva que hay ahora. Tiene dos más: estaban al arrancar, y nadie las contó.'));
    s += row('time', 272, 'club.bookings.time', t('timer: how many, and how long', 'temporizador: cuántas, y cuánto'), made, C.green, t('One dot for each measurement. How long each one took changes every time.', 'Un punto por cada medición. Cuánto tardó cada una cambia cada vez.'));
    k.toggle('after', 'What happens', 'Qué pasa', [['start', 'nothing', 'nada'], ['book', 'a booking', 'una reserva'], ['cancel', 'a cancellation', 'una cancelación']], after);
    return s;
  },

  experiment: B('In the third scene, choose a cancellation. Which of the three metrics changes, and which line of the code changed it?', 'En la tercera escena, elegí una cancelación. ¿Cuál de las tres métricas cambia, y qué línea del código la cambió?'),

  lab: [
    {
      title: B('One tag, how many counters', 'Una etiqueta, cuántos contadores'),
      text: B('Open `BookingService` and look for `registry.counter`. There is no Spring in this experiment: it creates a `SimpleMeterRegistry`, which keeps the metrics in memory, gives it to the service and makes three bookings, two of court 2 and one of court 1.', 'Abrí `BookingService` y buscá `registry.counter`. En este experimento no hay Spring: crea un `SimpleMeterRegistry`, que guarda las métricas en memoria, se lo da al servicio y hace tres reservas, dos de la cancha 2 y una de la cancha 1.'),
      open: ['BookingService.java', 'CustomMetricsTest.java'],
      predict: B('The line names a single metric. How many counters will the registry have after the three bookings?', 'La línea nombra una sola métrica. ¿Cuántos contadores va a tener el registry después de las tres reservas?'),
      scene: 0,
      run: 'countsByHand',
      see: [T('Two counters with the same name, one for each court.', 'Dos contadores con el mismo nombre, uno por cancha.', 'Counters with that name: 2', 'Court 1: 1.0', 'Court 2: 2.0')],
      why: B('For the registry, a metric is its name and its tags together. Each time it is asked for a combination that it does not have, it creates it; if it already has it, it gives back the same one.', 'Para el registry, una métrica es su nombre y sus etiquetas juntos. Cada vez que le piden una combinación que no tiene, la crea; si la tiene, da la misma.'),
      limit: B('The two bookings that the club starts with are not here: the constructor saves them without going through `book`. A counter only knows about the lines that call it.', 'Las dos reservas con las que arranca el club no están acá: el constructor las guarda sin pasar por `book`. Un contador solo se entera de las líneas que lo llaman.'),
      change: {
        text: B('In `BookingService`, replace `"court", String.valueOf(court)` with `"booking", String.valueOf(booking.id())` and run it again.', 'En `BookingService`, reemplazá `"court", String.valueOf(court)` por `"booking", String.valueOf(booking.id())` y volvé a correr.'),
        result: B('It prints `Counters with that name: 3`, one for each booking, and ends with `FAILED` because no counter has the tag `court`. With a thousand bookings there would be a thousand. Put the line back before you go on.', 'Imprime `Counters with that name: 3`, uno por reserva, y termina con `FAILED` porque ningún contador tiene la etiqueta `court`. Con mil reservas habría mil. Volvé a poner la línea antes de seguir.'),
        covered: 'tagByBooking',
      },
    },
    {
      title: B('Read it from outside', 'Leerla desde afuera'),
      text: B('Now the whole application starts. In `application.properties`, `management.endpoints.web.exposure.include` exposes the `metrics` endpoint. The experiment asks it for `club.bookings.made` twice: when nobody has booked yet, and after three bookings over HTTP.', 'Ahora arranca la aplicación entera. En `application.properties`, `management.endpoints.web.exposure.include` expone el endpoint `metrics`. El experimento le pide `club.bookings.made` dos veces: cuando todavía no reservó nadie, y después de tres reservas por HTTP.'),
      open: ['application.properties', 'BookingController.java', 'BookingService.java'],
      predict: B('What will it answer the first time, when nobody has booked?', '¿Qué va a contestar la primera vez, cuando no reservó nadie?'),
      scene: 0,
      run: 'readsCounter',
      see: [T('First it is not there. After three bookings, the total and the tags that can split it.', 'Primero no está. Después de tres reservas, el total y las etiquetas por las que se puede partir.', 'Before any booking: status 404', 'After three: status 200', 'measurements: [{"statistic":"COUNT","value":3.0}]', 'availableTags: [{"tag":"court","values":["1","2"]}]')],
      why: B('Nobody had asked the registry for that counter, so it did not exist. With the first booking it was created. The endpoint adds the counters of all the courts.', 'Nadie le había pedido ese contador al registry, así que no existía. Con la primera reserva se creó. El endpoint suma los contadores de todas las canchas.'),
      limit: B('A 404 here does not say whether the name is wrong or nothing happened yet. This endpoint is for looking at one application now; it does not keep what it answered yesterday.', 'Un 404 acá no dice si el nombre está mal o si todavía no pasó nada. Este endpoint sirve para mirar una aplicación ahora; no guarda lo que contestó ayer.'),
    },
    {
      title: B('Filter by the tag', 'Filtrar por la etiqueta'),
      text: B('The same three bookings. The experiment asks for the metric whole, and then with `?tag=court:1`, `?tag=court:2` and `?tag=court:9` at the end of the address: the key, a colon and the value.', 'Las mismas tres reservas. El experimento pide la métrica entera, y después con `?tag=court:1`, `?tag=court:2` y `?tag=court:9` al final de la dirección: la clave, dos puntos y el valor.'),
      open: ['CustomMetricsTest.java'],
      predict: B('Nobody booked court 9. Will it answer zero, or something else?', 'La cancha 9 no la reservó nadie. ¿Va a contestar cero, u otra cosa?'),
      scene: 1,
      beside: { scene: 1 },
      run: 'filtersByTag',
      see: [T('The parts add up to the total, and court 9 is not a zero.', 'Las partes suman el total, y la cancha 9 no es un cero.', 'No filter: 3.0', '?tag=court:1: 1.0', '?tag=court:2: 2.0', '?tag=court:9: status 404')],
      why: B('The endpoint looks for the counters that have that name and that tag, and adds what it finds. Of court 9 there is no counter, so there is nothing to add.', 'El endpoint busca los contadores que tienen ese nombre y esa etiqueta, y suma lo que encuentra. De la cancha 9 no hay ningún contador, así que no hay nada que sumar.'),
      limit: B('You can only ask by what was written as a tag when counting. Who booked is not there: to know it, it is looked for in the bookings, not in the metrics.', 'Solo podés preguntar por lo que se escribió como etiqueta al contar. Quién reservó no está: para saberlo, se busca en las reservas, no en las métricas.'),
    },
    {
      title: B('One goes up, the other one also goes down', 'Uno sube, el otro también baja'),
      text: B('Look for `Gauge.builder` in the constructor of `BookingService`, and then look at `cancel`: it touches no metric. The experiment books once and cancels the booking 1, and in between it reads `made`, the counter, and `now`, the gauge.', 'Buscá `Gauge.builder` en el constructor de `BookingService`, y después mirá `cancel`: no toca ninguna métrica. El experimento reserva una vez y cancela la reserva 1, y en el medio lee `made`, el contador, y `now`, el medidor.'),
      open: ['BookingService.java', 'CustomMetricsTest.java'],
      predict: B('The club starts with two bookings. After booking one and cancelling one, what will each metric say?', 'El club arranca con dos reservas. Después de reservar una y cancelar otra, ¿qué va a decir cada métrica?'),
      scene: 2,
      run: 'upAndDown',
      see: [T('The counter stays at one. The gauge goes to three and comes back to two.', 'El contador se queda en uno. El medidor va a tres y vuelve a dos.', 'At startup: now 2.0', 'After booking: made 1.0, now 3.0', 'After cancelling: made 1.0, now 2.0')],
      why: B('The counter remembers what happened, and that booking was made. The gauge remembers nothing: when it is read, it calls `Map::size`, and the map has one less.', 'El contador recuerda lo que pasó, y esa reserva se hizo. El medidor no recuerda nada: cuando lo leen, llama a `Map::size`, y el mapa tiene una menos.'),
      limit: B('A gauge needs something to look at that is still alive: Micrometer does not keep the map from being thrown away. Here the service holds it, and the service is a singleton.', 'Un medidor necesita algo que mirar y que siga vivo: Micrometer no evita que el mapa se descarte. Acá lo sostiene el servicio, y el servicio es un singleton.'),
    },
    {
      title: B('How long booking takes', 'Cuánto tarda reservar'),
      text: B('In `book`, `timer.record` runs what is inside the parentheses and measures how long it takes. The experiment makes three bookings and reads `club.bookings.time`.', 'En `book`, `timer.record` corre lo que está entre los paréntesis y mide cuánto tarda. El experimento hace tres reservas y lee `club.bookings.time`.'),
      open: ['BookingService.java', 'CustomMetricsTest.java'],
      predict: B('Does it keep the three times one by one, or something else?', '¿Guarda los tres tiempos uno por uno, u otra cosa?'),
      scene: 2,
      run: 'measuresTime',
      see: [T('Three numbers, however many bookings there are. The experiment does not print the times, because they change in each run.', 'Tres números, haya las reservas que haya. El experimento no imprime los tiempos, porque cambian en cada corrida.', 'It keeps: COUNT, TOTAL_TIME, MAX', 'Unit: seconds', 'COUNT: 3.0', 'Is TOTAL_TIME more than zero? true')],
      why: B('`COUNT` is how many measurements there were, `TOTAL_TIME` is their sum and `MAX` is the longest of the recent ones. With the first two you get the average. A timer already counts, so Micrometer advises against a counter for the same thing; here `made` stays because it has the tag `court`, and the timer does not.', '`COUNT` es cuántas mediciones hubo, `TOTAL_TIME` es la suma y `MAX` es la más larga de las recientes. Con las dos primeras sacás el promedio. Un temporizador ya cuenta, así que Micrometer aconseja no poner un contador para lo mismo; acá `made` queda porque tiene la etiqueta `court`, y el temporizador no.'),
      limit: B('It measures what is inside `record`, and nothing else. The controller, the JSON and the network are outside: what the member waits is longer.', 'Mide lo que está adentro de `record`, y nada más. El controller, el JSON y la red quedan afuera: lo que espera el socio es más.'),
    },
    {
      title: B('The ones that you did not write', 'Las que no escribiste'),
      text: B('Without a name at the end, `/actuator/metrics` gives the list of all the metrics. The experiment asks for it twice in a row and looks for five that the club did not write: the memory, the time since startup, the processors, the lines of the log and the requests.', 'Sin un nombre al final, `/actuator/metrics` da la lista de todas las métricas. El experimento la pide dos veces seguidas y busca cinco que el club no escribió: la memoria, el tiempo desde el arranque, los procesadores, las líneas del log y los requests.'),
      open: ['CustomMetricsTest.java', 'pom.xml'],
      predict: B('One of the five is missing the first time. Which one, and why?', 'Una de las cinco falta la primera vez. ¿Cuál, y por qué?'),
      scene: 1,
      beside: { scene: 1 },
      run: 'comesWithBoot',
      see: [T('Four are there from the start. The metric of the requests appears the second time.', 'Cuatro están desde el arranque. La de los requests aparece la segunda vez.', 'jvm.memory.used: true', 'process.uptime: true', 'system.cpu.count: true', 'logback.events: true', 'http.server.requests: false', 'http.server.requests, asking again: true')],
      why: B('Boot declares them with its auto-configuration. `http.server.requests` is a timer that is created when a request ends, and the first request was the one that asked for the list.', 'Las declara Boot con su auto-configuración. `http.server.requests` es un temporizador que se crea cuando termina un request, y el primer request fue el que pidió la lista.'),
      limit: B('Which ones there are depends on what the application has: with a database there would be some about its connections. None of them knows what a booking is.', 'Cuáles hay depende de lo que tenga la aplicación: con una base de datos habría algunas sobre sus conexiones. Ninguna sabe qué es una reserva.'),
    },
    {
      title: B('Look at them in the browser', 'Miralas en el navegador'),
      text: B('This line starts the application and leaves it running. Wait for the line that says `Tomcat started` and open the addresses in order. Stop it with Ctrl+C when you finish.', 'Esta línea arranca la aplicación y la deja andando. Esperá la línea que dice `Tomcat started` y abrí las direcciones en orden. Cuando termines, frenala con Ctrl+C.'),
      open: ['application.properties', 'BookingController.java'],
      predict: B('If you open `/bookings` several times, which metric finds out: one of the club, or one of Boot?', 'Si abrís `/bookings` varias veces, ¿qué métrica se entera: una del club, o una de Boot?'),
      scene: 2,
      beside: { scene: 2 },
      app: true,
      see: [
        T('The port, when it starts.', 'El puerto, al arrancar.', "INFO  TomcatWebServer: Tomcat started on port(s): 18100 (http) with context path ''"),
        W('The two bookings that the club starts with.', 'Las dos reservas con las que arranca el club.', '/bookings', { text: '[{"id":1,"memberId":1,"court":2},{"id":2,"memberId":3,"court":1}]' }),
        W('The gauge: there are two.', 'El medidor: hay dos.', '/actuator/metrics/club.bookings.now', { text: '"measurements":[{"statistic":"VALUE","value":2.0}]' }),
        W('The counter does not exist yet: you looked at the bookings, but made none.', 'El contador todavía no existe: miraste las reservas, pero no hiciste ninguna.', '/actuator/metrics/club.bookings.made', { status: 404 }),
        W('How many times you opened `/bookings`, in `COUNT`. Open it again, and come back here.', 'Cuántas veces abriste `/bookings`, en `COUNT`. Abrilo otra vez, y volvé acá.', '/actuator/metrics/http.server.requests?tag=uri:/bookings', { text: ['"name":"http.server.requests"', '"statistic":"COUNT"', '"statistic":"TOTAL_TIME"'] }),
      ],
      why: B('Boot measures each request, with tags such as `uri`, `method` and `status`. The metrics of the club only change where the club wrote them, and looking at the bookings is not booking.', 'Boot mide cada request, con etiquetas como `uri`, `method` y `status`. Las métricas del club solo cambian donde el club las escribió, y mirar las reservas no es reservar.'),
      limit: B('Here the endpoint is open to anybody, because it is a lab. In a real application it is protected, like the other endpoints of Actuator.', 'Acá el endpoint está abierto para cualquiera, porque es un laboratorio. En una aplicación de verdad se protege, como los demás endpoints de Actuator.'),
    },
  ],

  takeaway: B(
    'Ask for the `MeterRegistry` in the constructor and choose by the question: a counter for what happened, a gauge for what there is now, a timer for how long it takes. A tag with few values splits the metric, and `/actuator/metrics` reads it whole or with `?tag=`.',
    'Pedí el `MeterRegistry` en el constructor y elegí según la pregunta: un contador para lo que pasó, un medidor para lo que hay ahora, un temporizador para cuánto tarda. Una etiqueta de pocos valores parte la métrica, y `/actuator/metrics` la lee entera o con `?tag=`.',
  ),

  source: ['Spring Boot 2.5 · Registering Custom Metrics', 'https://docs.spring.io/spring-boot/docs/2.5.15/reference/html/actuator.html#actuator.metrics.registering-custom'],

  changed: {
    since: '3.0',
    text: B('Since Spring Boot 3.0 there is also an `ObservationRegistry`: you observe an operation once, and from there come its timer and, if the application has tracing, its trace: the path of a request through several applications.', 'Desde Spring Boot 3.0 hay además un `ObservationRegistry`: observás una operación una sola vez, y de ahí salen su temporizador y, si la aplicación tiene trazas, su traza: el recorrido de un request por varias aplicaciones.'),
    source: ['Spring Boot 3.0 Release Notes', 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Release-Notes'],
  },

  terms: [
    {
      id: 'metric',
      short: B('A number about the application, with a name, that is measured while it runs: how many bookings, how much memory, how long a request takes.', 'Un número sobre la aplicación, con un nombre, que se mide mientras corre: cuántas reservas, cuánta memoria, cuánto tarda un request.'),
      more: B('It can have tags: pairs of a key and a value, such as `court` and `2`, that split it into parts. Actuator measures with Micrometer, a library that knows how to send the metrics to several monitoring systems.', 'Puede tener etiquetas: pares de una clave y un valor, como `court` y `2`, que la parten. Actuator mide con Micrometer, una biblioteca que sabe mandar las métricas a varios sistemas de monitoreo.'),
      match: { en: ['metric', 'metrics'], es: ['métrica', 'métricas'] },
      see: ['meter-registry', 'actuator'],
      scene: 1,
    },
    {
      id: 'meter-registry',
      short: B('The object of Micrometer that creates the metrics and keeps them. Boot declares one as a bean, and your classes receive it by injection.', 'El objeto de Micrometer que crea las métricas y las guarda. Boot declara uno como bean, y tus clases lo reciben por inyección.'),
      more: B('If there is no other one, Boot uses `SimpleMeterRegistry`, which keeps everything in memory. The library of a monitoring system brings its own, and your code does not change.', 'Si no hay otro, Boot usa `SimpleMeterRegistry`, que guarda todo en memoria. La biblioteca de un sistema de monitoreo trae el suyo, y tu código no cambia.'),
      match: { en: ['MeterRegistry'], es: ['MeterRegistry'] },
      see: ['metric'],
      scene: 0,
    },
    {
      id: 'gauge',
      term: B('Gauge', 'Medidor'),
      short: B('A metric that goes up and down: it looks at a value each time it is read, such as how many bookings there are now.', 'Una métrica que sube y baja: mira un valor cada vez que la leen, como cuántas reservas hay ahora.'),
      more: B('In the code it is a `Gauge`. For what only goes up there is the counter, `Counter`; for how long something takes, the timer, `Timer`.', 'En el código es un `Gauge`. Para lo que solo sube está el contador, `Counter`; para cuánto tarda algo, el temporizador, `Timer`.'),
      match: { en: ['gauge', 'Gauge'], es: ['medidor', 'Gauge'] },
      see: ['metric', 'meter-registry'],
      scene: 2,
    },
  ],

  quiz: [
    Q(
      B('The club wants a metric with the bookings that there are right now. Some are made and others are cancelled. Which one does it need?', 'El club quiere una métrica con las reservas que hay en este momento. Algunas se hacen y otras se cancelan. ¿Cuál necesita?'),
      [
        B('A counter, which adds one when booking and subtracts one when cancelling', 'Un contador, que suma uno al reservar y resta uno al cancelar'),
        B('A timer, which already keeps how many bookings the service made', 'Un temporizador, que ya guarda cuántas reservas hizo el servicio'),
        B('A gauge, which looks at how many there are each time it is read', 'Un medidor, que mira cuántas hay cada vez que lo leen'),
      ],
      2,
      B('What there is now can go down, and that is for a gauge. In `upAndDown`, after cancelling, `now` went from 3.0 to 2.0 and `made` stayed at 1.0.', 'Lo que hay ahora puede bajar, y eso es de un medidor. En `upAndDown`, después de cancelar, `now` pasó de 3.0 a 2.0 y `made` se quedó en 1.0.'),
      [
        B('A counter is for what only goes up: Micrometer asks for positive amounts. `increment(-1)` subtracts without an error, but whoever reads a counter trusts that it never goes down.', 'Un contador es para lo que solo sube: Micrometer pide montos positivos. `increment(-1)` resta sin dar error, pero quien lee un contador confía en que nunca baja.'),
        B('That `COUNT` is the number of measurements. A cancellation does not take any away, and the bookings of the startup were never measured.', 'Ese `COUNT` es la cantidad de mediciones. Una cancelación no saca ninguna, y las reservas del arranque nunca se midieron.'),
        null,
      ],
      tip(
        2,
        at('At the door of the club there is a turnstile. Each person who comes in makes it click, and it adds one.', 'En la puerta del club hay un molinete. Cada persona que entra lo hace girar, y suma uno.', { door: P.B(50, 60, 190, 80, ['turnstile', 'molinete'], '', ['adds on the way in', 'suma al entrar']), n: P.R(107, 146, '40', 'gold', 76), hall: P.L(370, 50, 220, 100), hname: P.X(480, 40, ['the hall', 'el salón'], 'dim'), p: P.R(405, 87, ['40 people', '40 personas'], 'gold', 150) }),
        at('At eleven, fifteen people have left through the other door. The caretaker wants to know how many plates to put on the table.', 'A las once, quince personas ya se fueron por la otra puerta. El casero quiere saber cuántos platos poner en la mesa.', { p: P.R(405, 87, '?', 'bad', 150), ...P.Q(['Look at the turnstile, or into the hall?', '¿Mira el molinete, o mira el salón?'], 'hot', 205) }),
        at('Into the hall: there are twenty five. The turnstile still says forty, and it is not wrong: it answers another question. It is the counter, and looking into the hall is the gauge.', 'El salón: hay veinticinco. El molinete sigue diciendo cuarenta, y no está mal: contesta otra pregunta. Es el contador, y mirar el salón es el medidor.', { p: P.R(405, 87, ['25 people', '25 personas'], 'ok', 150), ...P.Q(['how many came in, and how many there are', 'cuántas entraron, y cuántas hay'], 'ok', 205) }),
      ),
    ),
    Q(
      B('`club.bookings.made` has the tag `court`. There was one booking of court 1 and there were two of court 2. What does `/actuator/metrics/club.bookings.made?tag=court:2` say?', '`club.bookings.made` tiene la etiqueta `court`. Hubo una reserva de la cancha 1 y dos de la cancha 2. ¿Qué dice `/actuator/metrics/club.bookings.made?tag=court:2`?'),
      [
        B('2.0, the count of the counter with that tag', '2.0, la cuenta del contador que tiene esa etiqueta'),
        B('3.0, the total, with the tag shown beside it', '3.0, el total, con la etiqueta mostrada al lado'),
        B('404, because two counters share that name', '404, porque hay dos contadores con ese nombre'),
      ],
      0,
      B('The filter leaves only the counters that have that tag, and the endpoint adds those. Without the filter it adds the two, and answers 3.0.', 'El filtro deja solo los contadores que tienen esa etiqueta, y el endpoint suma esos. Sin el filtro suma los dos, y contesta 3.0.'),
      [
        null,
        B('That is the answer without the filter. What goes after the question mark chooses which counters take part.', 'Esa es la response sin el filtro. Lo que va después del signo de pregunta elige qué contadores participan.'),
        B('Sharing the name is the normal thing with tags. The 404 came with court 9, which had no counter.', 'Compartir el nombre es lo normal con las etiquetas. El 404 salió con la cancha 9, que no tenía ningún contador.'),
      ],
      tip(
        2,
        at('The bar of the club writes down what it sells on a sheet for each drink. All the sheets are in the same folder: sold today.', 'El bar del club anota lo que vende en una hoja por bebida. Todas las hojas van en la misma carpeta: vendido hoy.', { folder: P.L(60, 50, 520, 100), fname: P.X(320, 40, ['sold today', 'vendido hoy'], 'dim'), a: P.B(90, 70, 210, 60, ['water', 'agua'], '', ['4 bottles', '4 botellas']), b: P.B(340, 70, 210, 60, ['lemonade', 'limonada'], '', ['7 bottles', '7 botellas']) }),
        at('Somebody asks how many were sold, and gets eleven. Then another person asks for the same folder, but only what says lemonade.', 'Alguien pregunta cuántas se vendieron, y le dicen once. Después otra persona pide la misma carpeta, pero solo lo que diga limonada.', { b: P.B(340, 70, 210, 60, ['lemonade', 'limonada'], 'hot', ['7 bottles', '7 botellas']), ...P.Q(['Which sheets are added?', '¿Qué hojas se suman?'], 'hot', 200) }),
        at('Only that one: seven. The folder is the name of the metric, each sheet is a counter, and the drink is its tag.', 'Solo esa: siete. La carpeta es el nombre de la métrica, cada hoja es un contador, y la bebida es su etiqueta.', { a: P.B(90, 70, 210, 60, ['water', 'agua'], 'dim', ['4 bottles', '4 botellas']), b: P.B(340, 70, 210, 60, ['lemonade', 'limonada'], 'ok', ['7 bottles', '7 botellas']), ...P.Q(['the tag chooses what is added', 'la etiqueta elige qué se suma'], 'ok', 200) }),
      ),
    ),
    Q(
      B('The application of the lab has just started. `/actuator/metrics/club.bookings.now` answers, and `/actuator/metrics/club.bookings.made` gives a 404. Why?', 'La aplicación del laboratorio acaba de arrancar. `/actuator/metrics/club.bookings.now` contesta, y `/actuator/metrics/club.bookings.made` da un 404. ¿Por qué?'),
      [
        B('Because a counter that has a tag can only be read with `?tag=`', 'Porque un contador que tiene etiqueta solo se lee con `?tag=`'),
        B('Because that counter is created when somebody books', 'Porque ese contador se crea cuando alguien reserva'),
        B('Because each metric has to be exposed with its own property', 'Porque cada métrica se expone con su propia propiedad'),
      ],
      1,
      B('The line that asks the registry for the counter is inside `book`, and nobody booked yet. The gauge is registered in the constructor, so it is there from the startup.', 'La línea que le pide el contador al registry está adentro de `book`, y todavía no reservó nadie. El medidor se registra en el constructor, así que está desde el arranque.'),
      [
        B('In `readsCounter` the total was read without any filter. The tag lets you split the total; you do not have to use it.', 'En `readsCounter` se leyó el total sin ningún filtro. La etiqueta sirve para partir, no es una obligación.'),
        null,
        B('What is exposed is the whole `metrics` endpoint. If it were not, the gauge would not answer either.', 'Lo que se expone es el endpoint `metrics` entero. Si no lo estuviera, tampoco contestaría el medidor.'),
      ],
      tip(
        2,
        at('The bar opens. The blackboard with the seats that are free is already hanging. The folder of what was sold is empty.', 'Abre el bar. La pizarra con los lugares libres ya está colgada. La carpeta de lo vendido está vacía.', { board: P.B(50, 60, 200, 80, ['free seats', 'lugares libres'], 'ok', '20'), folder: P.L(360, 50, 230, 100), fname: P.X(475, 40, ['sold today', 'vendido hoy'], 'dim') }),
        at('The waiter starts a sheet when the first drink of that kind is sold. At five past nine, somebody looks for the sheet of the lemonades.', 'El mozo empieza una hoja cuando vende la primera bebida de esa clase. A las nueve y cinco, alguien busca la hoja de las limonadas.', { look: P.R(405, 87, ['lemonade?', '¿limonada?'], 'bad', 140), ...P.Q(['What does it find, if nobody bought one?', '¿Qué encuentra, si nadie compró una?'], 'hot', 200) }),
        at('Nothing: not a sheet with a zero, but no sheet. The blackboard was hung when opening, like the gauge in the constructor; the sheet waits for the first sale.', 'Nada: no una hoja con un cero, sino ninguna hoja. La pizarra se colgó al abrir, como el medidor en el constructor; la hoja espera la primera venta.', { board: P.B(50, 60, 200, 80, ['the gauge', 'el medidor'], 'ok', ['when opening', 'al abrir']), look: P.R(405, 87, ['no sheet', 'no hay hoja'], 'dim', 140), ...P.Q(['no first time yet, no counter yet', 'sin primera vez, no hay contador'], 'ok', 200) }),
      ),
    ),
  ],
}));

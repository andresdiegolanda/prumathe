/* Form A, topic 8: Managing Concurrent Code Execution. How a question is written is in
   docs/TEACHING.md. */
window.JavaForms.add('a', 8, ({ B, Q, O, yes, is, say, RESULT, PRINTS }) => ({
  questions: [
    Q(
      '8.1-1',
      41,
      null,
      PRINTS,
      [
        O('true true true', is.prints('true true true'), B('Thread.interrupted() does not only ask: it also clears the mark, and the third question finds it clear.', 'Thread.interrupted() no solo pregunta: también borra la marca, y la tercera pregunta ya no la encuentra.')),
        yes('true true false', is.prints('true true false'), B('isInterrupted() looks and leaves the mark as it was. Thread.interrupted() says that it was there, and clears it.', 'isInterrupted() mira y deja la marca como estaba. Thread.interrupted() dice que estaba, y la borra.')),
        O('true false false', is.prints('true false false'), B('That swaps the two: isInterrupted() does not clear the mark, so the second question still finds it.', 'Eso cambia uno por el otro: isInterrupted() no borra la marca, así que la segunda pregunta todavía la encuentra.')),
        O('false false false', is.prints('false false false'), B('The thread does not have to be asleep: interrupt() leaves the mark set in one that is running, even if it calls it on itself.', 'No hace falta que el hilo esté dormido: interrupt() deja la marca puesta en uno que corre, aunque se lo haga a sí mismo.')),
      ],
      'api-thread',
      { after: [9, 2], mark: ['out'] },
    ),
    Q(
      '8.1-2',
      44,
      null,
      B('Which lines make the program compile, written in place of the comment?', '¿Qué líneas hacen que el programa compile, escritas en el lugar del comentario?'),
      [
        yes('pool.submit(() -> { Thread.sleep(1); return 1; });', is.ran('a', is.prints('ok')), B('A block that returns a value can only be a Callable, and its call() declares Exception: sleep needs no catch.', 'Un bloque que devuelve un valor solo puede ser un Callable, y su call() declara Exception: sleep no necesita un catch.')),
        O('pool.submit(() -> Thread.sleep(1));', is.ran('b', is.prints('ok')), B('sleep returns nothing, so the lambda is a Runnable, and its run() declares no checked exception.', 'sleep no devuelve nada, así que la lambda es un Runnable, y su run() no declara ninguna excepción verificada.')),
        O('pool.execute(() -> { Thread.sleep(1); return 1; });', is.ran('c', is.prints('ok')), B('Returning a value does not make it a Callable here: execute takes only a Runnable, and that one returns nothing.', 'Devolver un valor acá no la hace un Callable: execute toma solo un Runnable, que no devuelve nada.')),
        yes('pool.submit(() -> { throw new Exception(); });', is.ran('d', is.prints('ok')), B('A block that never gets to its end fits both. submit takes it as a Callable, which can throw it, and it stays in the Future.', 'Un bloque que nunca llega a su final sirve para los dos. submit lo toma como Callable, que la puede tirar, y queda en el Future.')),
      ],
      ['jls-15.27.2', 'jls-15.12.2.5', 'jls-11.2.3', 'api-executor-service'],
      {},
    ),
    Q(
      '8.2-1',
      43,
      null,
      B('What does the program do?', '¿Qué hace el programa?'),
      [
        O(B('It prints true true', 'Imprime true true'), is.prints('true true'), B('main took the lock before start(), and still holds it when t asks.', 'main tomó el lock antes de start(), y todavía lo tiene cuando t lo pide.')),
        O(B('It prints false false', 'Imprime false false'), is.prints('false false'), B('A taken lock is closed for the others, not for its owner: main can take it again.', 'Un lock tomado está cerrado para los demás, no para su dueño: main lo puede volver a tomar.')),
        yes(B('It prints false true', 'Imprime false true'), is.prints('false true'), B('To t it says no and does not make it wait. main already has the lock, and takes it a second time.', 'A t le dice que no y no lo hace esperar. main ya tiene el lock, y lo toma por segunda vez.')),
        O(B('It prints nothing: t waits for the lock, and main waits for t', 'No imprime nada: t espera el lock, y main espera a t'), { kind: 'timeout' }, B('It would be so with lock() in t. tryLock() with no arguments does not wait: it answers at once.', 'Sería así con lock() en t. tryLock() sin argumentos no espera: contesta en el momento.')),
      ],
      'api-reentrant-lock',
      { after: [12, 1], mark: ['out'] },
    ),
    Q(
      '8.2-2',
      43,
      null,
      PRINTS,
      [
        O('6 7 false 7', is.prints('6 7 false 7'), B('The name gives the order: getAndIncrement() gets first, so it returns the 5 from before adding.', 'El nombre dice el orden: getAndIncrement() primero lee, así que devuelve el 5 de antes de sumar.')),
        O('5 6 true 9', is.prints('5 6 true 9'), B('The first call did leave a 6 stored, although it returned a 5. The second one adds on that 6.', 'La primera llamada sí dejó guardado un 6, aunque devolvió un 5. La segunda suma sobre ese 6.')),
        O('5 7 true 9', is.prints('5 7 true 9'), B('compareAndSet writes only if it finds the value it expects. It expects a 6, and there is a 7.', 'compareAndSet escribe solo si encuentra el valor que espera. Espera un 6, y hay un 7.')),
        yes('5 7 false 7', is.prints('5 7 false 7'), B('5 comes out and a 6 stays; it goes up to 7 and a 7 comes out; and as it is not 6, it does not change.', 'Sale el 5 y queda un 6; sube a 7 y sale el 7; y como no es 6, no cambia.')),
      ],
      'api-atomic-integer',
      { after: 8, mark: ['out'] },
    ),
    Q(
      '8.3-1',
      45,
      null,
      RESULT,
      [
        O(say.throws('ConcurrentModificationException'), is.throws('java.util.ConcurrentModificationException'), B('That is what an ArrayList tries to do in the first next(), because of the add. The iterator of a CopyOnWriteArrayList never throws it.', 'Eso es lo que intenta hacer un ArrayList en el primer next(), por el add. El iterador de un CopyOnWriteArrayList no la tira nunca.')),
        yes(say.printsThenThrows('5 6', 'UnsupportedOperationException'), is.throws('UnsupportedOperationException', '5 6 '), B('The iterator goes over the array there was when it was made, without the 7. That array never changes, so its remove() is not supported.', 'El iterador recorre el arreglo que había cuando se creó, sin el 7. Ese arreglo no cambia nunca, así que su remove() no está soportado.')),
        O(say.printsThenThrows('5 6 7', 'UnsupportedOperationException'), is.throws('UnsupportedOperationException', '5 6 7 '), B('It would be so if the iterator looked at the list of now. The add left the 7 in another array.', 'Sería así si el iterador mirara la lista de ahora. El add dejó el 7 en otro arreglo.')),
        O(say.prints('5 6 [5, 7]'), is.prints('5 6 [5, 7]'), B('With an ArrayList, remove() takes out the last one that next() gave, here the 6. The iterator of this list takes nothing out: it throws.', 'Con un ArrayList, remove() saca el último que dio next(), acá el 6. El iterador de esta lista no saca nada: tira.')),
        O(say.noCompile, is.noCompile, B('remove() is a method of Iterator, so the line compiles. Whether it can be done is up to each iterator, when running.', 'remove() es un método de Iterator, así que la línea compila. Si se puede o no depende de cada iterador, al correr.')),
      ],
      'api-copy-on-write-list',
      { after: 12, show: { threads: true } },
    ),
  ],
}));

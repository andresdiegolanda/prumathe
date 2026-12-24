/* Form B, topic 8: Managing Concurrent Code Execution. How a question is written is in
   docs/TEACHING.md. */
window.JavaForms.add('b', 8, ({ B, Q, O, yes, is, say, RESULT, PRINTS }) => ({
  questions: [
    Q(
      '8.1-1',
      42,
      'nobody-waits-for-a-virtual-thread',
      B('What does the program do?', '¿Qué hace el programa?'),
      [
        O(B('It prints a number from 0 to 6, not always the same', 'Imprime un número de 0 a 6, no siempre el mismo'), { kind: 'varies' }, B('Nobody waits for a virtual thread, but the end of the try does wait for the tasks of its executor.', 'A un hilo virtual no lo espera nadie, pero el final del try sí espera las tareas de su ejecutor.')),
        O(B('It does not end: nobody calls shutdown()', 'No termina: nadie llama a shutdown()'), { kind: 'timeout' }, B('The try closes ex on its way out, and close() begins with a shutdown().', 'El try cierra ex al salir, y close() empieza por un shutdown().')),
        yes(B('It prints 6', 'Imprime 6'), is.prints('6'), B('close() waits for the three tasks to end, and each addAndGet adds in a single operation: 1 + 2 + 3.', 'close() espera que terminen las tres tareas, y cada addAndGet suma en una sola operación: 1 + 2 + 3.')),
        O(say.noCompile, is.noCompile, B('It would be so if the lambda used i, which changes. k is another variable in each turn, and nobody changes it.', 'Sería así si la lambda usara i, que cambia. k es otra variable en cada vuelta, y nadie la cambia.')),
      ],
      ['api-executor-service', 'api-executors'],
      { after: 13, mark: ['out'] },
    ),
    Q(
      '8.1-2',
      44,
      null,
      B('Which lines compile, written in place of the comment?', '¿Qué líneas compilan, escritas en el lugar del comentario?'),
      [
        O('Future<String> r = pool.invokeAny(tasks);', is.ran('a', { kind: 'prints' }), B('Future is what submit returns. invokeAny waits, so it already has the result to give.', 'Future es lo que devuelve submit. invokeAny espera, así que ya tiene el resultado para dar.')),
        yes('String r = pool.invokeAny(tasks);', is.ran('b', { kind: 'prints' }), B('It returns the result of one of the tasks that ended well, with no Future around it.', 'Devuelve el resultado de una de las tareas que terminaron bien, sin un Future alrededor.')),
        O('Future<List<String>> r = pool.invokeAll(tasks);', is.ran('c', { kind: 'prints' }), B('It is the other way round: not one Future with all the results, but one Future per task.', 'Es al revés: no un Future con todos los resultados, sino un Future por tarea.')),
        yes('List<Future<String>> r = pool.invokeAll(tasks);', is.ran('d', { kind: 'prints' }), B('One Future per task, in the order of the list, and all of them already done.', 'Un Future por tarea, en el orden de la lista, y todos ya terminados.')),
      ],
      'api-executor-service',
      {},
    ),
    Q(
      '8.2-1',
      43,
      null,
      B('holdsLock says whether the thread that calls it has the monitor of that object, and isLocked, whether anyone has the lock. What does it print?', 'holdsLock dice si el hilo que lo llama tiene el monitor de ese objeto, e isLocked, si alguien tiene el lock. ¿Qué imprime?'),
      [
        yes('false true', is.prints('false true'), B('An exception that leaves a synchronized block gives the monitor back. A Lock is given back only by unlock(), and that line did not run.', 'Una excepción que sale de un bloque synchronized devuelve el monitor. Un Lock lo devuelve solo unlock(), y esa línea no corrió.')),
        O('false false', is.prints('false false'), B('Leaving the block does nothing to the lock. That is why unlock() goes in a finally.', 'Salir del bloque no le hace nada al lock. Por eso unlock() va en un finally.')),
        O('true true', is.prints('true true'), B('The monitor does not need the block to get to its end: it is also given back when an exception cuts it.', 'El monitor no necesita que el bloque llegue a su final: también se devuelve cuando lo corta una excepción.')),
        O('true false', is.prints('true false'), B('That swaps the two: the one that is released by itself is the monitor of synchronized.', 'Eso cambia uno por el otro: el que se suelta solo es el monitor de synchronized.')),
      ],
      ['jls-14.19', 'api-reentrant-lock'],
      { after: [13, 2], mark: ['out'] },
    ),
    Q(
      '8.2-2',
      43,
      'each-one-its-lock',
      B('holdsLock says whether the thread that calls it has the monitor of that object. The program prints two lines. Which ones are they?', 'holdsLock dice si el hilo que lo llama tiene el monitor de ese objeto. El programa imprime dos líneas. ¿Cuáles son?'),
      [
        O('true, true', is.prints('true\ntrue'), B('In the second one, this is not the Main: in an anonymous class it is the object of that class.', 'En la segunda, this no es el Main: en una clase anónima es el objeto de esa clase.')),
        O('false, false', is.prints('false\nfalse'), B('A lambda has no this of its own: it uses the one around it, which is the same Main that look() asks about.', 'Una lambda no tiene un this propio: usa el de afuera, que es el mismo Main por el que pregunta look().')),
        O('false, true', is.prints('false\ntrue'), B('That swaps the two: the one that has a this of its own is the anonymous class.', 'Eso cambia una por la otra: la que tiene un this propio es la clase anónima.')),
        yes('true, false', is.prints('true\nfalse'), B('The lambda takes the monitor of the Main. The anonymous class takes that of its own object, and look() asks about the one of the Main.', 'La lambda toma el monitor del Main. La clase anónima toma el de su propio objeto, y look() pregunta por el del Main.')),
      ],
      ['jls-15.27.2', 'jls-14.19', 'api-thread'],
      { after: [3, 4], mark: ['out'] },
    ),
    Q(
      '8.3-1',
      45,
      null,
      RESULT,
      [
        O(say.prints('2 null'), is.prints('2 null'), B('A HashMap would keep it. In a ConcurrentHashMap neither a key nor a value can be null.', 'Un HashMap lo guardaría. En un ConcurrentHashMap no pueden ser null ni una clave ni un valor.')),
        yes(say.printsThenThrows('2', 'NullPointerException'), is.throws('NullPointerException', '2 '), B('merge is a single operation, so the two 5 are counted whichever thread brings them. Then, the null of put throws.', 'merge es una sola operación, así que los dos 5 se cuentan, los traiga el hilo que los traiga. Después, el null de put tira.')),
        O(say.printsThenThrows('1', 'NullPointerException'), is.throws('NullPointerException', '1 '), B('An update would be lost with a get and then a put. merge does the two things without letting anybody in.', 'Una actualización se perdería con un get y después un put. merge hace las dos cosas sin dejar entrar a nadie.')),
        O(say.noCompile, is.noCompile, B('null can go where an Integer is expected. It is the map that rejects it, when running.', 'null puede ir donde se espera un Integer. El que lo rechaza es el mapa, al correr.')),
      ],
      'api-concurrent-hash-map',
      { after: 12, show: { threads: true } },
    ),
  ],
}));

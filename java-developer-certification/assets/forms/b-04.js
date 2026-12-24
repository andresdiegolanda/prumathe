/* Form B, topic 4: Handling Exceptions. How a question is written is in docs/TEACHING.md. */
window.JavaForms.add('b', 4, ({ B, Q, O, yes, is, say, RESULT, PRINTS }) => ({
  questions: [
    Q(
      '4.1-1',
      29,
      'error-is-not-an-exception',
      RESULT,
      [
        O(say.prints('a'), is.prints('a'), B('The division does throw an ArithmeticException, but inside the initialization of Shelf. What comes out of there is another object, which has it as its cause.', 'La división sí tira una ArithmeticException, pero adentro de la inicialización de Shelf. De ahí sale otro objeto, que la lleva como causa.')),
        O(say.prints('b'), is.prints('b'), B('What comes out is an ExceptionInInitializerError, and an Error is not an Exception.', 'Lo que sale es un ExceptionInInitializerError, y un Error no es una Exception.')),
        yes(say.prints('c'), is.prints('c'), B('Using Shelf.size initializes the class, and line 16 fails. An exception that is not an Error leaves the initialization wrapped in an ExceptionInInitializerError.', 'Usar Shelf.size inicializa la clase, y la línea 16 falla. Una excepción que no es un Error sale de la inicialización envuelta en un ExceptionInInitializerError.')),
        O(say.throws('ArithmeticException'), is.throws('ArithmeticException'), B('Shelf is initialized when line 4 uses it, inside the try, and not when the program starts.', 'Shelf se inicializa cuando la usa la línea 4, adentro del try, y no cuando arranca el programa.')),
        O(say.noCompile, is.noCompile, B('none is a variable: that it holds 0 is known only while running.', 'none es una variable: que vale 0 se sabe recién al correr.')),
      ],
      ['jls-12.4.2', 'jls-11.1.1'],
      { after: 10, mark: ['out'] },
    ),
    Q(
      '4.1-2',
      31,
      'closed-in-reverse',
      PRINTS,
      [
        O('0 1', is.prints('0 1'), B('return works out its value before leaving the block. When close puts the 0, the 7 is already worked out.', 'return calcula su valor antes de salir del bloque. Cuando close pone el 0, el 7 ya está calculado.')),
        yes('7 1', is.prints('7 1'), B('return works out the 7, close puts n at 0 and the finally adds 1. What comes out is still the 7.', 'return calcula el 7, close pone n en 0 y el finally suma 1. Lo que sale sigue siendo el 7.')),
        O('7 0', is.prints('7 0'), B('The finally does not run before close: the resources are closed first.', 'El finally no corre antes que close: primero se cierran los recursos.')),
        O('7 8', is.prints('7 8'), B('Leaving with a return closes the resource too, and it does not matter that box was declared outside.', 'Salir con un return también cierra el recurso, y no importa que box se haya declarado afuera.')),
      ],
      ['jls-14.17', 'jls-14.20.3.2'],
      { after: 5, mark: ['a', 'box.n', 'out'], show: { unwind: true } },
    ),
    Q(
      'E1-1',
      32,
      'level-that-comes-from-the-parent',
      B('The root logger is at INFO, and nobody changes it. What does the program print?', 'El logger raíz está en INFO, y nadie lo cambia. ¿Qué imprime el programa?'),
      [
        O('true false', is.prints('true false'), B('There is only one logger called shop, left at SEVERE, and shopping takes nothing from it.', 'Hay un solo logger llamado shop, que quedó en SEVERE, y shopping no toma nada de él.')),
        O('false false', is.prints('false false'), B('shopping begins with shop, but it is not below it: what separates a parent from a child is a dot.', 'shopping empieza con shop, pero no está debajo: lo que separa a un padre de un hijo es un punto.')),
        O('true true', is.prints('true true'), B('Line 5 does not create another logger: with the same name, getLogger gives the one that was already there. The level of b is the one of a.', 'La línea 5 no crea otro logger: con el mismo nombre, getLogger da el que ya estaba. El nivel de b es el de a.')),
        yes('false true', is.prints('false true'), B('a and b are the same logger, and its last level is SEVERE. The parent of shopping is the root, at INFO.', 'a y b son el mismo logger, y su último nivel es SEVERE. El padre de shopping es el raíz, en INFO.')),
      ],
      'api-logger',
      { after: 11, mark: ['out'], show: {} },
    ),
  ],
}));

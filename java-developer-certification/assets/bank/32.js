/* The exam layer of lesson 32: its traps, its cards and its part of the bank. How each one is
   written is in docs/TEACHING.md. */
window.JavaBank.add(32, 'logging', ({ B, T, C, Q, O, yes, is, PRINTS }) => ({
  objective: 'E1',
  exams: ['1Z0-830'],
  traps: [
    T(
      'message-below-the-level',
      'NotLoudEnough',
      B('The message below the level', 'El mensaje por debajo del nivel'),
      B('A message has to pass two levels: first its logger has one, and then each handler has its own. Below either of them, it does not come out, and nobody is told. A ConsoleHandler starts at INFO.', 'Un mensaje tiene que pasar dos niveles: el de su logger, y después el de cada handler. Por debajo de cualquiera de los dos no sale, y nadie avisa. Un ConsoleHandler arranca en INFO.'),
      'api-logger',
      { ...B('The logger is at WARNING. The INFO message on line 8 does not come out; the SEVERE one on line 9 does.', 'El logger está en WARNING. El mensaje de la línea 8, con INFO, no sale; el de la línea 9, con SEVERE, sí.'), after: 14, mark: ['out'] },
    ),
    T(
      'order-of-the-levels',
      'ConfigIsLower',
      B('The order of the levels', 'El orden de los niveles'),
      B('From the highest to the lowest: SEVERE, WARNING, INFO, CONFIG, FINE, FINER, FINEST. A level lets itself through, and all the ones above it.', 'Del más alto al más bajo: SEVERE, WARNING, INFO, CONFIG, FINE, FINER, FINEST. Un nivel se deja pasar a sí mismo, y a todos los de arriba.'),
      'api-level',
      { ...B('CONFIG goes between INFO and FINE: the first one passes, and the second one does not.', 'CONFIG va entre INFO y FINE: el primero pasa, y el segundo no.'), after: [8, 2], mark: ['out'], show: {} },
    ),
    T(
      'level-that-comes-from-the-parent',
      'FromAbove',
      B('What a logger takes from its parent', 'Lo que un logger toma de su padre'),
      B('A logger with no level of its own, null, uses the level of its nearest ancestor that has one. The name says who the parent is: for shop.web, it is shop. When the parent changes its level, the child changes too, unless it has its own.', 'Un logger sin nivel propio, null, usa el del ancestro más cercano que tenga uno. El padre sale del nombre: el de shop.web es shop. Cuando el padre cambia su nivel, el hijo también cambia, salvo que tenga uno propio.'),
      'api-logger',
      { ...B('getLevel() says null: shop.web has no level of its own. The SEVERE of shop counts, and WARNING is below it.', 'getLevel() dice null: shop.web no tiene nivel propio. Vale el SEVERE de shop, y WARNING está por debajo.'), after: [8, 2], mark: ['out'], show: {} },
    ),
  ],
  cards: [
    C(
      'the-seven-levels',
      B('What are the seven levels, from the highest to the lowest?', '¿Cuáles son los siete niveles, del más alto al más bajo?'),
      B('OFF turns everything off, and ALL lets everything through.', 'OFF apaga todo, y ALL deja pasar todo.'),
      'api-level',
      [['1', 'SEVERE'], ['2', 'WARNING'], ['3', 'INFO'], ['4', 'CONFIG'], ['5', 'FINE'], ['6', 'FINER'], ['7', 'FINEST']],
    ),
    C(
      'from-the-parent',
      B('What does a logger take from its parent?', '¿Qué toma un logger de su padre?'),
      B('Each of the two can be cut off separately.', 'Cada una de las dos se puede cortar por separado.'),
      'api-logger',
      [[B('the level', 'el nivel'), B('if its own is null', 'si el propio es null')], [B('the handlers', 'los handlers'), B('it also sends them the message, unless setUseParentHandlers(false)', 'también les manda el mensaje, salvo con setUseParentHandlers(false)')]],
    ),
  ],
  bank: [
    Q(
      'q1',
      'message-below-the-level',
      PRINTS,
      [
        O('abc', is.prints('abc'), B('The lambda of line 8 is only called if the message is going to be logged.', 'A la lambda de la línea 8 se la llama solo si el mensaje se va a registrar.')),
        O('bc', is.prints('bc'), B('It is the other way round: on line 7 the argument is evaluated before calling fine, and on line 8 it is not.', 'Es al revés: en la línea 7 el argumento se evalúa antes de llamar a fine, y en la línea 8 no.')),
        O('c', is.prints('c'), B('The message of line 7 is not logged either, but its text is already made by the time fine looks at the level.', 'El mensaje de la línea 7 tampoco se registra, pero su texto ya está armado cuando fine mira el nivel.')),
        O('a', is.prints('a'), B('INFO is the level of the logger, and a level lets itself through: the lambda of line 9 is called.', 'INFO es el nivel del logger, y un nivel se deja pasar a sí mismo: a la lambda de la línea 9 se la llama.')),
        yes('ac', is.prints('ac'), B('Line 7 makes its text in vain. Line 8 does not even make it. Line 9 passes, and its lambda is called.', 'La línea 7 arma su texto en vano. La línea 8 ni siquiera lo arma. La línea 9 pasa, y se llama a su lambda.')),
      ],
      ['api-logger', 'jls-15.12.4.2'],
      { after: 9, mark: ['out'] },
    ),
    Q(
      'q2',
      'order-of-the-levels',
      B('With which levels, in place of the comment on line 7, does the program print true?', '¿Con qué niveles, en el lugar del comentario de la línea 7, imprime true el programa?'),
      [
        O('Level.FINE', is.ran('a', { ...is.prints('true'), show: {} }), B('FINE is the first one below CONFIG.', 'FINE es el primero por debajo de CONFIG.')),
        yes('Level.INFO', is.ran('b', { ...is.prints('true'), show: {} }), B('INFO is right above CONFIG.', 'INFO está justo por encima de CONFIG.')),
        yes('Level.CONFIG', is.ran('c', { ...is.prints('true'), show: {} }), B('The level of the logger is the lowest one it accepts, and it accepts it.', 'El nivel del logger es el más bajo que acepta, y lo acepta.')),
        O('Level.FINEST', is.ran('d', { ...is.prints('true'), show: {} }), B('It is the lowest of the seven.', 'Es el más bajo de los siete.')),
      ],
      ['api-level', 'api-logger'],
      { show: {} },
    ),
    Q(
      'q3',
      'level-that-comes-from-the-parent',
      PRINTS,
      [
        O('true true', is.prints('true true'), B('At first b has a level of its own, SEVERE, and c takes the nearest one.', 'Al principio b tiene un nivel propio, SEVERE, y c toma el más cercano.')),
        O('false false', is.prints('false false'), B('With null, b stops having its own, and the search goes on to a.', 'Con null, b deja de tener uno propio, y la búsqueda sigue hasta a.')),
        O('true false', is.prints('true false'), B('null is not a level that turns off. It means that it is taken from the parent.', 'null no es un nivel que apague. Quiere decir que se toma del padre.')),
        yes('false true', is.prints('false true'), B('First c takes the SEVERE of b. Without it, c goes up to a, which is at FINE, and INFO passes.', 'Primero c toma el SEVERE de b. Sin él, c sube hasta a, que está en FINE, e INFO pasa.')),
      ],
      ['api-logger', 'api-level'],
      { after: [13, 2], mark: ['out'], show: {} },
    ),
    Q(
      'q4',
      'message-below-the-level',
      B('Nobody has changed the level of the handler, which is INFO. What does the program print?', 'Nadie cambió el nivel del handler, que es INFO. ¿Qué imprime el programa?'),
      [
        yes('b', is.prints('b'), B('Both pass the logger, which is at FINE. The handler only takes from INFO up.', 'Los dos pasan el logger, que está en FINE. El handler solo acepta de INFO para arriba.')),
        O(B('a, and b on another line', 'a, y b en otra línea'), is.prints('a\nb'), B('Lowering the level of the logger does not lower the level of the handler.', 'Bajar el nivel del logger no baja el del handler.')),
        O('a', is.prints('a'), B('FINE is below INFO, not above.', 'FINE está por debajo de INFO, no por encima.')),
        O(B('Nothing', 'Nada'), is.printsRaw(''), B('The message of line 9 is at the level of the handler, and that is enough.', 'El mensaje de la línea 9 está en el nivel del handler, y con eso alcanza.')),
      ],
      ['api-handler', 'api-console-handler'],
      { after: 15, mark: ['out'] },
    ),
  ],
}));

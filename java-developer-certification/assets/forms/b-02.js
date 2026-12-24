/* Form B, topic 2: Controlling Program Flow. How a question is written is in docs/TEACHING.md. */
window.JavaForms.add('b', 2, ({ B, Q, O, yes, is, PRINTS }) => ({
  rules: {
    'jls-14.5': ['JLS 21, 14.5: Statements', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.5', '2026-12-24'],
  },
  questions: [
    Q(
      '2.1-1',
      13,
      'missing-yield',
      B('Which lines compile, written in place of line 6?', '¿Qué líneas compilan, escritas en el lugar de la línea 6?'),
      [
        O('case 2 -> { continue; }', is.ran('a', { kind: 'prints' }), B('The for is there, but the continue would jump out of a switch that still owes a value. A continue cannot leave a switch expression.', 'El for está, pero el continue saltaría afuera de un switch que todavía debe un valor. Un continue no puede salir de un switch que es una expresión.')),
        yes('case 2 -> throw new Error();', is.ran('b', { kind: 'throws' }), B('A case may throw instead of giving a value. It compiles, and the program ends there when n gets to 2.', 'Un caso puede tirar una excepción en vez de dar un valor. Compila, y el programa termina ahí cuando n llega a 2.')),
        O('case 2 -> { int d = 4; return d; }', is.ran('c', { kind: 'prints' }), B('return does not give the value of the case: it leaves the method, and it cannot do that from inside a switch expression.', 'return no da el valor del caso: sale del método, y no puede hacerlo desde adentro de un switch que es una expresión.')),
        yes('case 2 -> { yield 4; }', is.ran('d', { kind: 'prints' }), B('A block gives its value with yield, also when that is all it does.', 'Un bloque da su valor con yield, también cuando es lo único que hace.')),
        O('case 2 -> yield 4;', is.ran('e', { kind: 'prints' }), B('After the arrow goes an expression, a block or a throw. yield is a statement, so it needs the braces; without them, the 4 alone is enough.', 'Después de la flecha va una expresión, un bloque o un throw. yield es una sentencia, así que necesita las llaves; sin ellas, alcanza con el 4 solo.')),
      ],
      ['jls-14.11.1', 'jls-14.16', 'jls-14.17', 'jls-14.21'],
    ),
    Q(
      '2.1-2',
      14,
      'continue-with-a-label',
      PRINTS,
      [
        O('11', is.prints('11'), B('That reads continue outer as a plain continue: it would go to the test of the do while, leave it, and add the 2 of line 11: 8, and after that 11.', 'Eso lee continue outer como un continue común: iría a la condición del do while, saldría de él y sumaría el 2 de la línea 11: 8, y después 11.')),
        O('6', is.prints('6'), B('That takes continue outer for a way out of the while. It ends the turn, not the loop: 6 < 12, and there is another one.', 'Eso toma a continue outer por una salida del while. Termina la vuelta, no el bucle: 6 < 12, y hay otra.')),
        yes('9', is.prints('9'), B('n goes to 3 and to 6, and continue outer goes back to the test of line 5 without passing through line 11. In the next turn n is 9, and break outer ends the two loops.', 'n pasa a 3 y a 6, y continue outer vuelve a la condición de la línea 5 sin pasar por la línea 11. En la vuelta siguiente n es 9, y break outer termina los dos bucles.')),
        O('16', is.prints('16'), B('That reads break outer as a plain break. Leaving only the do while, n would be 11, and the while would have one more turn: 14, and 16.', 'Eso lee break outer como un break común. Al salir solo del do while, n sería 11, y al while le quedaría una vuelta más: 14, y 16.')),
      ],
      ['jls-14.16', 'jls-14.15', 'jls-14.13'],
      { show: {}, after: 13, mark: ['n', 'out'] },
    ),
    Q(
      '2.1-3',
      13,
      null,
      PRINTS,
      [
        yes('c', is.prints('c'), B('The else of line 8 belongs to the nearest if, the one of line 6. As 15 > 20 is false, that if and its else are skipped together. Then line 10 is true, and its else is not looked at.', 'El else de la línea 8 es del if más cercano, el de la línea 6. Como 15 > 20 es false, ese if y su else se saltean juntos. Después la línea 10 es true, y su else no se mira.')),
        O('bc', is.prints('bc'), B('The indentation puts the else under the if of line 5, but the compiler does not read indentation. For that, the inner if would need braces around it.', 'La sangría pone el else debajo del if de la línea 5, pero el compilador no lee la sangría. Para eso, el if de adentro tendría que ir entre llaves.')),
        O('cd', is.prints('cd'), B('15 > 12 is true too, but it hangs from the else of line 10. With the first test true, the second one is not evaluated.', '15 > 12 también es true, pero cuelga del else de la línea 10. Con la primera condición en true, la segunda no se evalúa.')),
        O('bcd', is.prints('bcd'), B('That gives the else of line 8 to the if of line 5, and besides tests line 12 after a true. An else goes with the nearest if, and runs only when that one is false.', 'Eso le da el else de la línea 8 al if de la línea 5, y además prueba la línea 12 después de un true. Un else va con el if más cercano, y corre solo cuando ese es false.')),
      ],
      ['jls-14.5', 'jls-14.9'],
      { after: 5, mark: ['days', 's'] },
    ),
  ],
}));

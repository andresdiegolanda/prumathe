/* Form A, topic 2: Controlling Program Flow. How a question is written is in docs/TEACHING.md. */
window.JavaForms.add('a', 2, ({ B, Q, O, yes, is, say, RESULT, PRINTS }) => ({
  rules: {
    'jls-14.14.1': ['JLS 21, 14.14.1: The basic for Statement', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.14.1', '2026-12-24'],
    'jls-15.28.1': ['JLS 21, 15.28.1: The Switch Block of a switch Expression', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.28.1', '2026-12-24'],
  },
  questions: [
    Q(
      '2.1-1',
      13,
      null,
      RESULT,
      [
        O(say.prints('1'), is.prints('1'), B('That would need fee to be an int. Its type comes from the whole switch, not from the case that ran.', 'Para eso fee tendría que ser un int. Su tipo sale del switch entero, no del caso que corrió.')),
        O(say.prints('1.0'), is.prints('1.0'), B('That is dividing in int and going up to double afterwards. fee is already a double when it is divided.', 'Eso es dividir en int y subir a double después. fee ya es un double cuando se la divide.')),
        O(say.noCompile, is.noCompile, B('The cases do not have to give the same type. When they are all numbers, they are promoted to one type, as in an addition.', 'Los casos no tienen que dar el mismo tipo. Cuando son todos números, se promueven a un solo tipo, como en una suma.')),
        yes(say.prints('1.5'), is.prints('1.5'), B('Among the results there are int and a double, so the switch gives a double, and var takes that type. The 3 comes out as 3.0, and 3.0 / 2 is 1.5.', 'Entre los resultados hay int y un double, así que el switch da un double, y var toma ese tipo. El 3 sale como 3.0, y 3.0 / 2 es 1.5.')),
        O(say.throws('ClassCastException'), is.throws('ClassCastException'), B('The 3 is a primitive that widens to double, as in double d = 3. There is no object here that could be of another class.', 'El 3 es una primitiva que se ensancha a double, como en double d = 3. Acá no hay ningún objeto que pueda ser de otra clase.')),
      ],
      ['jls-15.28.1', 'jls-5.6', 'jls-14.4.1'],
      { after: 9, mark: ['fee', 'out'] },
    ),
    Q(
      '2.1-2',
      14,
      null,
      PRINTS,
      [
        O('11', is.prints('11'), B('That makes the break of line 7 leave the for. A break with no label leaves the innermost loop or switch, and here that is the switch.', 'Eso hace que el break de la línea 7 salga del for. Un break sin etiqueta sale del bucle o del switch más cercano, y acá es el switch.')),
        yes('12', is.prints('12'), B('With i at 0, n reaches 11. With 1, the break leaves only the switch and n++ makes it 12. With 2, continue skips the n++. With 3, break loop ends the for.', 'Con i en 0, n llega a 11. Con 1, el break sale solo del switch y n++ la deja en 12. Con 2, continue saltea el n++. Con 3, break loop termina el for.')),
        O('13', is.prints('13'), B('That runs n++ also with i at 2. A switch is not a loop: continue goes straight to the next turn of the for.', 'Eso corre n++ también con i en 2. Un switch no es un bucle: continue va directo a la próxima vuelta del for.')),
        O('24', is.prints('24'), B('That reads break loop as a plain break, and gives the for two more n++ and the 10 of i at 4. The label is the one of the for, so the whole loop ends.', 'Eso lee break loop como un break común, y le da al for dos n++ más y el 10 de i en 4. La etiqueta es la del for, así que termina el bucle entero.')),
      ],
      ['jls-14.15', 'jls-14.16'],
      { after: 14, mark: ['n', 'out'] },
    ),
    Q(
      '2.1-3',
      14,
      null,
      B('Which line, written in place of line 4, makes the program print 0 4 and then 1 3?', '¿Qué línea, escrita en el lugar de la línea 4, hace que el programa imprima 0 4 y después 1 3?'),
      [
        O('for (i < j; i++, j--)', is.ran('a', { kind: 'prints', out: '0 4\n1 3\n' }), B('A part can be empty, but its semicolon stays: between the parentheses of this for there are always two.', 'Una parte puede quedar vacía, pero su punto y coma se escribe igual: entre los paréntesis de este for hay siempre dos.')),
        O('for (; i < j; i++; j--)', is.ran('b', { kind: 'prints', out: '0 4\n1 3\n' }), B('There is no fourth part. Two changes at the end of each turn go in the third one, with a comma between them.', 'No hay una cuarta parte. Dos cambios al final de cada vuelta van en la tercera, separados por una coma.')),
        yes('for (; i < j; i++, j--)', is.ran('c', { kind: 'prints', out: '0 4\n1 3\n' }), B('The first part is empty, because i and j already have their values. The third one is a list: i goes up and j goes down. With both at 2, the test is false.', 'La primera parte está vacía, porque i y j ya tienen sus valores. La tercera es una lista: i sube y j baja. Con las dos en 2, la condición es false.')),
        O('for (int i = 0; i < j; i++)', is.ran('d', { kind: 'prints', out: '0 4\n1 3\n' }), B('It declares another i while the one of line 3 still exists, and that does not compile. Besides, nothing would bring j down.', 'Declara otra i mientras la de la línea 3 sigue existiendo, y eso no compila. Además, nada haría bajar a j.')),
      ],
      ['jls-14.14.1', 'jls-6.4'],
    ),
  ],
}));

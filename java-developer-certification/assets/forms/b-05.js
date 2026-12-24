/* Form B, topic 5: Working with Arrays and Collections. How a question is written is in docs/TEACHING.md. */
window.JavaForms.add('b', 5, ({ B, Q, O, yes, is, say, RESULT }) => ({
  rules: {
    'api-linked-hash-set': ['Java SE 21 API: LinkedHashSet', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashSet.html', '2026-12-24'],
  },
  questions: [
    Q(
      '5.1-1',
      6,
      null,
      B('With which lines, in place of the comment, does the program print 0?', '¿Con qué líneas, en el lugar del comentario, imprime 0 el programa?'),
      [
        O('Arrays.fill(days, new int[3]);', is.ran('a', is.prints('0')), B('The new runs once, before calling fill. The two boxes get an arrow to the same row, and the 5 is seen from both.', 'El new corre una sola vez, antes de llamar a fill. Las dos cajas reciben una flecha a la misma fila, y el 5 se ve desde las dos.')),
        yes('days = new int[2][3];', is.ran('b', is.prints('0')), B('With both sizes, each box gets a row of its own, full of zeros.', 'Con los dos tamaños, cada caja recibe una fila propia, llena de ceros.')),
        O('int[] row = new int[3]; days[0] = row; days[1] = row;', is.ran('c', is.prints('0')), B('There is only one new, so there is only one row, with two arrows.', 'Hay un solo new, así que hay una sola fila, con dos flechas.')),
        yes('Arrays.setAll(days, i -> new int[3]);', is.ran('d', is.prints('0')), B('setAll calls the function once for each box, and each call makes another row.', 'setAll llama a la función una vez por caja, y cada llamada hace otra fila.')),
      ],
      ['api-arrays', 'jls-15.10'],
      { show: {} },
    ),
    Q(
      '5.1-2',
      36,
      'what-put-answers',
      RESULT,
      [
        yes(say.printsThenThrows('{4=[Dune, Emma]}', 'NullPointerException'), is.throws('NullPointerException', '{4=[Dune, Emma]}\n'), B('computeIfAbsent returns the list, new or old, and add goes to it. putIfAbsent returns what was there before: for a new key, null.', 'computeIfAbsent devuelve la lista, nueva o vieja, y add va a esa. putIfAbsent devuelve lo que había antes: con una clave nueva, null.')),
        O(B('It prints {4=[Dune, Emma]}, and then {4=[Dune, Emma], 5=[Faust]}', 'Imprime {4=[Dune, Emma]}, y después {4=[Dune, Emma], 5=[Faust]}'), is.prints('{4=[Dune, Emma]}\n{4=[Dune, Emma], 5=[Faust]}'), B('The new list is stored in the map, but it is not what putIfAbsent returns.', 'La lista nueva queda guardada en el mapa, pero no es lo que devuelve putIfAbsent.')),
        O(say.printsThenThrows('{4=[Emma]}', 'NullPointerException'), is.throws('NullPointerException', '{4=[Emma]}\n'), B('The second time the key 4 is already there: computeIfAbsent does not call the function, and gives the same list.', 'La segunda vez la clave 4 ya está: computeIfAbsent no llama a la función, y da la misma lista.')),
        O(say.throws('NullPointerException'), is.throws('NullPointerException'), B('It would be so if computeIfAbsent also returned what was there before. It returns the value that is left in the map.', 'Sería así si computeIfAbsent también devolviera lo que había antes. Devuelve el valor que queda en el mapa.')),
        O(say.noCompile, is.noCompile, B('Both methods return a List<String>, and a List has add.', 'Los dos métodos devuelven una List<String>, y una List tiene add.')),
      ],
      'api-map',
      { after: 10, mark: ['out'] },
    ),
    Q(
      '5.1-3',
      37,
      'reversed-is-the-same-row',
      B('With which lines, in place of the comment, does the program print [c, a, b]?', '¿Con qué líneas, en el lugar del comentario, imprime [c, a, b] el programa?'),
      [
        yes('s.addFirst("c");', is.ran('a', is.prints('[c, a, b]')), B('"c" was already there, and addFirst moves it to the beginning.', 'La "c" ya estaba, y addFirst la lleva al principio.')),
        O('s.add("a"); s.add("b");', is.ran('b', is.prints('[c, a, b]')), B('add of an element that is already there does nothing: it does not move it to the end.', 'add de un elemento que ya está no hace nada: no lo lleva al final.')),
        yes('s.addLast("a"); s.addLast("b");', is.ran('c', is.prints('[c, a, b]')), B('addLast does move the ones that were already there: first "a" goes to the end, and then "b" goes behind it.', 'addLast sí mueve a los que ya estaban: primero la "a" va al final, y después la "b" queda atrás de ella.')),
        O('s.remove("c"); s.reversed().addFirst("c");', is.ran('d', is.prints('[c, a, b]')), B('reversed looks at the same set from the end: its beginning is the end of s, and "c" goes back to where it was.', 'reversed mira el mismo conjunto desde el final: su principio es el final de s, y la "c" vuelve adonde estaba.')),
      ],
      ['api-linked-hash-set', 'api-sequenced-collection'],
      { show: {} },
    ),
    Q(
      'E3-1',
      28,
      'list-of-object-is-not-a-parent',
      B('This program does not compile. Which lines does the compiler reject?', 'Este programa no compila. ¿Qué líneas rechaza el compilador?'),
      [
        O(say.line(8), is.errorAt(8), B('sort of an ArrayList<Integer> asks for a Comparator<? super Integer>. Whoever can compare two Number can compare two Integer.', 'El sort de un ArrayList<Integer> pide un Comparator<? super Integer>. Quien sabe comparar dos Number sabe comparar dos Integer.')),
        yes(say.line(9), is.errorAt(9), B('Here sort asks for a Comparator<? super Object>, and Number is not above Object: the list could hold texts.', 'Acá sort pide un Comparator<? super Object>, y Number no está arriba de Object: la lista podría tener textos.')),
        O(say.line(10), is.errorAt(10), B('Number is above Integer, so a Comparator<Number> is a Comparator<? super Integer>.', 'Number está arriba de Integer, así que un Comparator<Number> es un Comparator<? super Integer>.')),
        yes(say.line(11), is.errorAt(11), B('Without the wildcard, the two arguments have to be the same: Comparator<Number> and Comparator<Integer> are not related.', 'Sin el comodín, los dos argumentos tienen que ser el mismo: Comparator<Number> y Comparator<Integer> no tienen relación.')),
        O(say.line(12), is.errorAt(12), B('Whatever the type behind ? super Integer is, an Integer goes in it.', 'Sea cual sea el tipo que hay detrás de ? super Integer, un Integer entra en él.')),
      ],
      ['jls-4.5.1', 'jls-4.10.2', 'api-list'],
      { show: {} },
    ),
  ],
}));

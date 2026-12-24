/* Form A, topic 5: Working with Arrays and Collections. How a question is written is in docs/TEACHING.md. */
window.JavaForms.add('a', 5, ({ B, Q, O, yes, is, say, RESULT, PRINTS }) => ({
  questions: [
    Q(
      '5.1-1',
      35,
      null,
      PRINTS,
      [
        O('3 3', is.prints('3 3'), B('asList does not box each int. The type of the elements cannot be int, so the only element is the array itself.', 'asList no envuelve cada int. El tipo de los elementos no puede ser int, así que el único elemento es el arreglo mismo.')),
        O('1 1', is.prints('1 1'), B('With an Integer[], the array gives its elements: each one is already an object.', 'Con un Integer[], el arreglo da sus elementos: cada uno ya es un objeto.')),
        yes('1 3', is.prints('1 3'), B('x is a List<int[]> with one element, the whole array. y is a List<Integer> with three.', 'x es una List<int[]> con un elemento, el arreglo entero. y es una List<Integer> con tres.')),
        O('3 1', is.prints('3 1'), B('It is the other way round: the one that goes in as a single object is the array of int.', 'Es al revés: el que entra como un solo objeto es el arreglo de int.')),
      ],
      ['api-arrays', 'jls-4.5.1'],
      { after: 9, mark: ['out'] },
    ),
    Q(
      '5.1-2',
      36,
      null,
      RESULT,
      [
        yes(say.printsThenThrows('{a=10, c=3}', 'UnsupportedOperationException'), is.throws('UnsupportedOperationException', '{a=10, c=3}\n'), B('keySet and entrySet look at the map itself: what is taken out and what setValue writes is seen in it. But a set of keys does not know which value to give to a new one, and it does not take add.', 'keySet y entrySet miran el mapa mismo: lo que se saca y lo que escribe setValue se ve en él. Pero un conjunto de claves no sabe qué valor darle a una nueva, y no acepta add.')),
        O(say.printsThenThrows('{a=1, b=2, c=3}', 'UnsupportedOperationException'), is.throws('UnsupportedOperationException', '{a=1, b=2, c=3}\n'), B('It would be so if keySet and entrySet gave copies. They are views of the map.', 'Sería así si keySet y entrySet dieran copias. Son vistas del mapa.')),
        O(say.throws('ConcurrentModificationException'), is.throws('java.util.ConcurrentModificationException'), B('It would be so if the map lost a key in the middle of a walk. Here the iterator is asked for on line 7, when b is already out.', 'Sería así si el mapa perdiera una clave en la mitad de un recorrido. Acá el iterador se pide en la línea 7, cuando la b ya salió.')),
        O(say.prints('{a=10, c=3}'), is.prints('{a=10, c=3}'), B('Line 10 does not put d in with a null: it throws.', 'La línea 10 no agrega d con un null: tira una excepción.')),
        O(say.noCompile, is.noCompile, B('keySet returns a Set<String>, and add is one of its methods. That this one does not take it is known only while running.', 'keySet devuelve un Set<String>, y add es uno de sus métodos. Que este no lo acepte se sabe recién al correr.')),
      ],
      'api-map',
      { after: 9, mark: ['out'] },
    ),
    Q(
      '5.1-3',
      37,
      null,
      B('With which comparators, in place of the comment, does the program print [bb, cc, a]?', '¿Con qué comparadores, en el lugar del comentario, imprime [bb, cc, a] el programa?'),
      [
        O('comparing(String::length).reversed()', is.ran('a', is.prints('[bb, cc, a]')), B('For it bb and cc are equal, and sort does not reorder equal elements: cc stays first, as it was in the list.', 'Para él bb y cc son iguales, y sort no reordena elementos iguales: cc queda primero, como estaba en la lista.')),
        yes('comparing(String::length).reversed().thenComparing(naturalOrder())', is.ran('b', is.prints('[bb, cc, a]')), B('reversed turns the length around, and the tie is settled afterwards, from a to z.', 'reversed da vuelta el largo, y el empate se resuelve después, de la a a la z.')),
        O('comparing(String::length).thenComparing(naturalOrder()).reversed()', is.ran('c', is.prints('[bb, cc, a]')), B('reversed turns around everything that is before it, the tie too: cc goes before bb.', 'reversed da vuelta todo lo que tiene antes, también el empate: cc va antes que bb.')),
        yes('comparing(String::length, reverseOrder()).thenComparing(naturalOrder())', is.ran('d', is.prints('[bb, cc, a]')), B('reverseOrder is only for the lengths. The tie goes by the text, from a to z.', 'reverseOrder es solo para los largos. El empate va por el texto, de la a a la z.')),
        O('comparing(String::length, reverseOrder()).thenComparing(reverseOrder())', is.ran('e', is.prints('[bb, cc, a]')), B('Here each one has its own reverseOrder, the length and the tie: cc goes before bb.', 'Acá cada uno tiene su reverseOrder, el largo y el empate: cc va antes que bb.')),
      ],
      ['api-comparator', 'api-list'],
      { show: { inside: true } },
    ),
    Q(
      'E3-1',
      28,
      'list-of-object-is-not-a-parent',
      B('Which calls compile, written in place of the comment on line 8?', '¿Qué llamadas compilan, escritas en el lugar del comentario de la línea 8?'),
      [
        yes('copy(nums, ints);', is.ran('a', is.prints('ok')), B('With T as Integer, a List<Number> goes in the first one and a List<Integer> in the second.', 'Con T como Integer, en el primero entra una List<Number> y en el segundo una List<Integer>.')),
        O('copy(ints, nums);', is.ran('b', is.prints('ok')), B('T would have to be a parent of Number and not go above Integer. There is no such type.', 'T tendría que ser un padre de Number y no pasar de Integer. No hay ningún tipo así.')),
        O('copy(nums, objs);', is.ran('c', is.prints('ok')), B('An Object is not a Number: what comes out of the second list does not fit in the first.', 'Un Object no es un Number: lo que sale de la segunda lista no entra en la primera.')),
        yes('Main.<Number>copy(objs, ints);', is.ran('d', is.prints('ok')), B('With T as Number: Object is above it and Integer, below.', 'Con T como Number: Object está arriba e Integer, abajo.')),
        O('Main.<Object>copy(nums, ints);', is.ran('e', is.prints('ok')), B('The compiler could choose T by itself, but here it is written: Object. A List<Number> is not a List<? super Object>.', 'El compilador podría elegir T solo, pero acá está escrito: Object. Una List<Number> no es una List<? super Object>.')),
      ],
      ['jls-4.5.1', 'jls-15.12'],
      { show: { panel: 'planes' } },
    ),
  ],
}));

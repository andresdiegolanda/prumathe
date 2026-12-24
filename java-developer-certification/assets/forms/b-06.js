/* Form B, topic 6: Working with Streams and Lambda expressions. How a question is written is in docs/TEACHING.md. */
window.JavaForms.add('b', 6, ({ B, Q, O, yes, is, say, RESULT, PRINTS }) => ({
  rules: {
    'jls-15.12.2.1': ['JLS 21, 15.12.2.1: Identify Potentially Applicable Methods', 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12.2.1', '2026-12-24'],
  },
  questions: [
    Q(
      '6.1-1',
      33,
      'how-a-lambda-is-written',
      PRINTS,
      [
        yes('srs', is.prints('srs'), B('On line 4 both fit, and the one that returns something is more specific. On line 5 the block returns nothing, and only Runnable fits. On line 6 a 7 alone is not a statement, and only Supplier fits.', 'En la línea 4 entran los dos, y el que devuelve algo es más específico. En la línea 5 el bloque no devuelve nada, y entra solo Runnable. En la línea 6 un 7 solo no es una sentencia, y entra solo Supplier.')),
        O('rrs', is.prints('rrs'), B('size() alone could also be a statement, but that makes both fit, not Runnable win.', 'size() solo también podría ser una sentencia, pero eso hace que entren los dos, no que gane Runnable.')),
        O('sss', is.prints('sss'), B('Between braces, the value of size() is thrown away: without a return, that body gives nothing to a Supplier.', 'Entre llaves, el valor de size() se descarta: sin un return, ese cuerpo no le da nada a un Supplier.')),
        O(say.noCompile, is.noCompile, B('Two overloads that take a lambda are not ambiguous by themselves: here each call has one that is more specific, or only one that fits.', 'Dos sobrecargas que reciben una lambda no son ambiguas de por sí: acá cada llamada tiene una más específica, o una sola que entra.')),
      ],
      ['jls-15.12.2.1', 'jls-15.12.2.5'],
      { after: 7, mark: ['out'] },
    ),
    Q(
      '6.1-2',
      38,
      null,
      PRINTS,
      [
        O('[1, 2, 0] [1, 2]', is.prints('[1, 2, 0] [1, 2]'), B('sorted sorts what goes through the pipeline. The one that sorts the list itself is a.sort(null).', 'sorted ordena lo que pasa por la cadena. El que ordena la lista misma es a.sort(null).')),
        O('[2, 1, 0] [0, 1, 2]', is.prints('[2, 1, 0] [0, 1, 2]'), B('toList already asked for the elements on line 7. b is another list, and it does not hear of the 0.', 'toList ya pidió los elementos en la línea 7. b es otra lista, y del 0 no se entera.')),
        yes('[2, 1, 0] [1, 2]', is.prints('[2, 1, 0] [1, 2]'), B('The pipeline does not change its source: a keeps its order and gets the 0. b was left with what there was.', 'La cadena no cambia su fuente: a sigue en su orden y recibe el 0. b se quedó con lo que había.')),
        O('[1, 2, 0] [0, 1, 2]', is.prints('[1, 2, 0] [0, 1, 2]'), B('Neither thing happens: the list is not sorted, and its later changes do not reach b.', 'No pasa ninguna de las dos cosas: la lista no se ordena, y sus cambios de después no llegan a b.')),
      ],
      ['api-stream-package', 'api-stream'],
      { after: 9, mark: ['a', 'b', 'out'], show: { inside: true } },
    ),
    Q(
      '6.1-3',
      39,
      'get-on-an-empty-optional',
      RESULT,
      [
        O(say.prints('true null'), is.prints('true null'), B('An Optional never holds a null: when the function gives null, map returns an empty one.', 'Un Optional nunca guarda un null: cuando la función da null, map devuelve uno vacío.')),
        O(say.throws('NullPointerException'), is.throws('NullPointerException'), B('That is what Optional.of does with a null. map takes it, and gives an empty Optional.', 'Eso es lo que hace Optional.of con un null. map lo acepta, y da un Optional vacío.')),
        O(say.noCompile, is.noCompile, B('map can change the type: from an Optional<String> comes an Optional<Integer>, and orElse asks for an Integer.', 'map puede cambiar el tipo: de un Optional<String> sale un Optional<Integer>, y orElse pide un Integer.')),
        yes(say.prints('false 0'), is.prints('false 0'), B('Emma is not in m, so get gives null. With that, map returns an empty Optional, and orElse gives its 0.', 'Emma no está en m, así que get da null. Con eso map devuelve un Optional vacío, y orElse da su 0.')),
        O(say.throws('NoSuchElementException'), is.throws('java.util.NoSuchElementException'), B('The one that throws it is get() of an empty Optional. The only get here is the one of the map, and it gives null.', 'El que la tira es get() de un Optional vacío. El único get de acá es el del mapa, y da null.')),
      ],
      ['api-optional', 'api-map'],
      { after: 10, mark: ['out'], show: { inside: true } },
    ),
    Q(
      '6.2-1',
      40,
      'what-grouping-returns',
      B('A Stream<String> is collected, and the result is assigned to a Map<Integer, Long>. With which collectors does it compile?', 'Se junta un Stream<String> con collect, y el resultado se asigna a un Map<Integer, Long>. ¿Con qué collectors compila?'),
      [
        O('Collectors.groupingBy(s -> s.length(), Collectors.summingInt(s -> 1))', is.ran('a', { ...is.prints('ok'), show: { inside: true } }), B('It counts the same, but summingInt gives an Integer: it would be a Map<Integer, Integer>.', 'Cuenta lo mismo, pero summingInt da un Integer: sería un Map<Integer, Integer>.')),
        yes('Collectors.toMap(s -> s.length(), s -> 1L, Long::sum)', is.ran('b', is.prints('ok')), B('Each text gives its length and 1L, and when the key comes again the two values are added: a Long.', 'Cada texto da su largo y 1L, y cuando la clave se repite se suman los dos valores: un Long.')),
        yes('Collectors.groupingBy(s -> s.length(), Collectors.counting())', is.ran('c', is.prints('ok')), B('The key is the length, an Integer, and counting gives a Long.', 'La clave es el largo, un Integer, y counting da un Long.')),
        O('Collectors.partitioningBy(s -> s.length() > 1, Collectors.counting())', is.ran('d', { ...is.prints('ok'), show: { inside: true } }), B('The values are Long, but the keys of partitioningBy are always Boolean.', 'Los valores son Long, pero las claves de partitioningBy son siempre Boolean.')),
      ],
      'api-collectors',
      {},
    ),
    Q(
      '6.2-2',
      40,
      'what-grouping-returns',
      PRINTS,
      [
        yes('{1=[3]} {0=[], 1=[3]}', is.prints('{1=[3]} {0=[], 1=[3]}'), B('In a, the 2 never reaches groupingBy, so nobody gives the key 0. In b it does arrive and creates its key, and filtering leaves it out of the list.', 'En a, el 2 no llega a groupingBy, así que nadie da la clave 0. En b sí llega y crea su clave, y filtering lo deja afuera de la lista.')),
        O('{1=[3]} {1=[3]}', is.prints('{1=[3]} {1=[3]}'), B('The two filters let the same elements through, but the one of b works after the key was created.', 'Los dos filtros dejan pasar los mismos elementos, pero el de b trabaja después de creada la clave.')),
        O('{0=[], 1=[3]} {1=[3]}', is.prints('{0=[], 1=[3]} {1=[3]}'), B('It is the other way round: the one that loses the key is the filter that comes before collect.', 'Es al revés: el que pierde la clave es el filter que está antes de collect.')),
        O('{0=[], 1=[3]} {0=[], 1=[3]}', is.prints('{0=[], 1=[3]} {0=[], 1=[3]}'), B('groupingBy has only the keys that some element gave. The one that has them all beforehand is partitioningBy.', 'groupingBy tiene solo las claves que dio algún elemento. El que las tiene todas de antemano es partitioningBy.')),
      ],
      'api-collectors',
      { after: 15, mark: ['out'] },
    ),
  ],
}));

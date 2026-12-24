/* Form A, topic 9: Using Java I/O API. How a question is written is in docs/TEACHING.md. */
window.JavaForms.add('a', 9, ({ B, Q, O, yes, is, say, RESULT, PRINTS }) => ({
  rules: {
    'api-buffered-reader': ['Java SE 21 API: BufferedReader', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/BufferedReader.html', '2026-12-24'],
  },
  questions: [
    Q(
      '9.1-1',
      46,
      null,
      PRINTS,
      [
        O('s1 s2 s3 end', is.prints('s1 s2 s3 end'), B('It would be so if the test only looked. The readLine() of the while also takes a line, and nobody keeps it.', 'Sería así si la condición solo mirara. El readLine() del while también se lleva una línea, y nadie la guarda.')),
        O('s1 s3 end', is.prints('s1 s3 end'), B('s1 and s3 are taken by the test. The one that is printed is the next one.', 's1 y s3 se las lleva la condición. La que se imprime es la siguiente.')),
        O('s2 end', is.prints('s2 end'), B('The second turn does start: the test found s3. And a null is printed like any other value.', 'La segunda vuelta sí empieza: la condición encontró s3. Y un null se imprime como cualquier otro valor.')),
        yes('s2 null end', is.prints('s2 null end'), B('Each turn takes two lines. In the second one the test takes s3, and the readLine() inside finds nothing left.', 'Cada vuelta se lleva dos líneas. En la segunda, la condición toma s3, y el readLine() de adentro ya no encuentra nada.')),
      ],
      'api-buffered-reader',
      { after: 11, mark: ['out'], show: { io: true } },
    ),
    Q(
      '9.2-1',
      47,
      null,
      PRINTS,
      [
        yes('1 1 true', is.prints('1 1 true'), B('The first writeObject wrote the array with its 1. The second one wrote only a mark that says: the same object as before.', 'El primer writeObject escribió el arreglo con su 1. El segundo escribió solo una marca que dice: el mismo objeto de antes.')),
        O('1 2 false', is.prints('1 2 false'), B('It would be so with a different ObjectOutputStream each time. The same one does not write again an object it already wrote.', 'Sería así con un ObjectOutputStream distinto cada vez. El mismo no vuelve a escribir un objeto que ya escribió.')),
        O('2 2 true', is.prints('2 2 true'), B('The bytes do not point at the array of the program: they keep what it held when it was written the first time.', 'Los bytes no apuntan al arreglo del programa: guardan lo que tenía cuando se escribió la primera vez.')),
        O('1 1 false', is.prints('1 1 false'), B('What comes back is another object, but the two readings lead to the same one.', 'Lo que vuelve es otro objeto, pero las dos lecturas llevan al mismo.')),
      ],
      'api-object-output-stream',
      { after: 16, mark: ['out'] },
    ),
    Q(
      '9.3-1',
      48,
      null,
      PRINTS,
      [
        O('taken true luna', is.prints('taken true luna'), B('It would be so if the move also stopped at a target that is there. With REPLACE_EXISTING it replaces it.', 'Sería así si el move también se frenara ante un destino que ya está. Con REPLACE_EXISTING lo reemplaza.')),
        yes('taken false mar', is.prints('taken false mar'), B('copy throws and leaves b as it was. move takes b to the place of a, and nothing is left in b.', 'copy tira y deja b como estaba. move lleva b al lugar de a, y en b no queda nada.')),
        O('false luna', is.prints('false luna'), B('copy does not write over a file that is there unless it is asked to: it throws, and the catch prints.', 'copy no escribe sobre un archivo que ya está si no se lo piden: tira, y el catch imprime.')),
        O('taken true mar', is.prints('taken true mar'), B('That would be another copy. After a move, the source is no longer there.', 'Eso sería otro copy. Después de un move, el origen ya no está.')),
      ],
      'api-files',
      { after: 17, mark: ['out'] },
    ),
    Q(
      '9.3-2',
      48,
      null,
      B('On Linux, with which expressions, in place of the comment, does the program print true?', 'En Linux, ¿con qué expresiones, en el lugar del comentario, imprime true el programa?'),
      [
        O('p.startsWith("/docs/ja")', is.ran('a', is.prints('true')), B('It would be so with a String. A Path compares whole names, and ja is not java.', 'Sería así con un String. Un Path compara nombres enteros, y ja no es java.')),
        yes('p.startsWith("/docs")', is.ran('b', is.prints('true')), B('The two have the same root and the same first name.', 'Los dos tienen la misma raíz y el mismo primer nombre.')),
        yes('p.endsWith("java/io")', is.ran('c', is.prints('true')), B('java/io has no root, and its two names are the last two of p.', 'java/io no tiene raíz, y sus dos nombres son los dos últimos de p.')),
        O('p.endsWith("/java/io")', is.ran('d', is.prints('true')), B('With the / it is an absolute path: it would have to be the whole p.', 'Con la / es un camino absoluto: tendría que ser p entero.')),
        O('p.startsWith("docs/java")', is.ran('e', is.prints('true')), B('The names match, but p has a root and docs/java does not.', 'Los nombres coinciden, pero p tiene raíz y docs/java no.')),
      ],
      'api-path',
      {},
    ),
  ],
}));

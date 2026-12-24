/* Form B, topic 9: Using Java I/O API. How a question is written is in docs/TEACHING.md. */
window.JavaForms.add('b', 9, ({ B, Q, O, yes, is, say, RESULT, PRINTS }) => ({
  rules: {
    'api-byte-array-input-stream': ['Java SE 21 API: ByteArrayInputStream', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/ByteArrayInputStream.html', '2026-12-24'],
  },
  questions: [
    Q(
      '9.1-1',
      46,
      null,
      PRINTS,
      [
        yes('abcdec', is.prints('abcdec'), B('The second read brings only d and e, and box keeps the c in its last place. write(box) writes the whole array.', 'El segundo read trae solo d y e, y box conserva la c en su último lugar. write(box) escribe el arreglo entero.')),
        O('abcde', is.prints('abcde'), B('It would be so with out.write(box, 0, n), where n is what read returned. Here nobody keeps that number.', 'Sería así con out.write(box, 0, n), donde n es lo que devolvió read. Acá nadie guarda ese número.')),
        O('abc', is.prints('abc'), B('read does not need to fill the array: it returns 2. It returns -1 only when there is nothing left.', 'read no necesita llenar el arreglo: devuelve 2. Devuelve -1 solo cuando ya no queda nada.')),
        O('abcdecdec', is.prints('abcdecdec'), B('The read that returns -1 is that of the test: the while ends there, and there is no third write.', 'El read que devuelve -1 es el de la condición: el while termina ahí, y no hay un tercer write.')),
      ],
      ['api-input-stream', 'api-byte-array-input-stream'],
      { after: 13, mark: ['out'], show: { io: true } },
    ),
    Q(
      '9.2-1',
      47,
      null,
      PRINTS,
      [
        O('1 1', is.prints('1 1'), B('What the compact constructor leaves in cents is what goes to the field: a already has a 2.', 'Lo que el constructor compacto deja en cents es lo que va al campo: a ya tiene un 2.')),
        O('2 2', is.prints('2 2'), B('It would be so in an ordinary class, whose constructor does not run when reading. That of a record does.', 'Sería así en una clase común, cuyo constructor no corre al leer. El de un record sí.')),
        O('2 1', is.prints('2 1'), B('The bytes hold what the field had when it was written, a 2, and not what new received.', 'Los bytes tienen lo que había en el campo al escribirlo, un 2, y no lo que recibió new.')),
        yes('2 3', is.prints('2 3'), B('Reading a record calls its canonical constructor with what the bytes have. It gets a 2, and adds one again.', 'Leer un record llama a su constructor canónico con lo que traen los bytes. Recibe un 2, y vuelve a sumar uno.')),
      ],
      ['api-object-input-stream', 'jls-8.10.4'],
      { after: [16, 2], mark: ['out'] },
    ),
    Q(
      '9.3-1',
      48,
      null,
      PRINTS,
      [
        O('4 2', is.prints('4 2'), B('The last \\n ends the line of mar. It does not open another one, empty, behind it.', 'El último \\n termina la línea de mar. No abre otra, vacía, detrás.')),
        O('2 0', is.prints('2 0'), B('Neither of the two skips the empty lines: between sol and mar there is one.', 'Ninguno de los dos saltea las líneas vacías: entre sol y mar hay una.')),
        yes('3 1', is.prints('3 1'), B('sol, an empty one and mar. The two methods cut the lines in the same places.', 'sol, una vacía y mar. Los dos métodos cortan las líneas en los mismos lugares.')),
        O('3 0', is.prints('3 0'), B('A line comes without its \\n, so that of the middle has no characters: isEmpty() is true.', 'Una línea viene sin su \\n, así que la del medio no tiene ningún carácter: isEmpty() da true.')),
      ],
      'api-files',
      { after: 13, mark: ['out'] },
    ),
    Q(
      '9.3-2',
      48,
      null,
      B('On Linux, with which expressions, in place of the comment, does the program print docs/img?', 'En Linux, ¿con qué expresiones, en el lugar del comentario, imprime docs/img el programa?'),
      [
        O('p.resolve("img")', is.ran('a', is.prints('docs/img')), B('resolve goes on behind the last name, although java looks like a file: docs/java/img.', 'resolve sigue detrás del último nombre, aunque java parezca un archivo: docs/java/img.')),
        yes('p.resolveSibling("img")', is.ran('b', is.prints('docs/img')), B('It resolves from the parent of p: img takes the place of java.', 'Resuelve desde el padre de p: img ocupa el lugar de java.')),
        O('p.resolve("../img")', is.ran('c', is.prints('docs/img')), B('It leads to the same place, but nobody takes the .. away without a normalize(): docs/java/../img.', 'Lleva al mismo lugar, pero nadie saca el .. sin un normalize(): docs/java/../img.')),
        yes('p.getParent().resolve("img")', is.ran('d', is.prints('docs/img')), B('The parent is docs, and img goes behind.', 'El padre es docs, e img va detrás.')),
        O('p.relativize(Path.of("img"))', is.ran('e', is.prints('docs/img')), B('It is the way from p to img, which goes up twice: ../../img.', 'Es el camino que va de p a img, que sube dos veces: ../../img.')),
      ],
      'api-path',
      {},
    ),
  ],
}));

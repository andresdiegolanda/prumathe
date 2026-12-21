/* The models: one per lesson, named by the lesson in assets/curriculum.js. A model of memory is
   data: its three scenes, each with the program whose recording it draws (models/NN/Name.java,
   recorded into assets/traces/NN.js). A scene can have a control: a choice between that program
   and variants of it, each with its own recording and its own beats, written here in stories.
   A beat is M(en, es, moves), as in curriculum.js: after, calling, start or end choose the step of
   the recording, and mark and at name what to point at by its path (pages, book.pages, book->,
   nums[1], grid[1][2], @2, line, out, code, stack, heap, pool, cache, lost). show names what the
   lesson adds to the drawing: pool, cache, returned, lost. assets/memory.js draws them and reads
   the beats. */
window.JAVA_MODELS = (() => {
  const B = (en, es) => ({ en, es });
  const M = (en, es, moves = {}) => ({ en, es, ...moves });
  return {
    'the-drawing': { scenes: [{ program: '00/Hello' }, { program: '00/Throws' }, { program: '00/Stops' }] },
    'box-and-arrow': {
      scenes: [
        { program: '01/Values' },
        {
          program: '01/Arrow',
          control: {
            key: 'title',
            label: B('Line 6', 'La línea 6'),
            options: [['01/Arrow', 'title = "Dune"', 'title = "Dune"'], ['01/ArrowNull', 'is not there', 'no está']],
            stories: {
              '01/ArrowNull': [
                M('The object is born with every field at its default value: null for title, 0 for pages.', 'El objeto nace con cada campo en su valor por defecto: null para title, 0 para pages.', { after: 4, mark: ['book.title', 'book.pages'] }),
                M('Line 5 fills pages. No line ever assigns title.', 'La línea 5 llena pages. Ninguna línea asigna title.', { after: 5, mark: ['book.pages'] }),
                M('So title still holds null: a box with no arrow. println prints the word null.', 'Así que title sigue guardando null: una caja sin flecha. println imprime la palabra null.', { after: 6, mark: ['book.title', 'out'] }),
              ],
            },
          },
        },
        {
          program: '01/Defaults',
          control: {
            key: 'where',
            label: B('The variable is', 'La variable es'),
            options: [['01/Defaults', 'a field', 'un campo'], ['01/Local', 'a local', 'una local']],
            stories: {
              '01/Local': [
                M('Here pages is a local variable. Line 3 declares it and stores nothing in it: a local gets no default value.', 'Acá pages es una variable local. La línea 3 la declara y no le guarda nada: una local no recibe valor por defecto.', { mark: ['code'] }),
                M('Line 4 reads it. The compiler checks that every local is assigned before it is read, and stops here.', 'La línea 4 la lee. El compilador comprueba que toda local esté asignada antes de leerse, y se frena acá.', { mark: ['line'] }),
                M('Nothing runs. The console shows the message of javac, which names the variable.', 'Nada corre. La consola muestra el mensaje de javac, que nombra la variable.', { mark: ['out', 'stack'] }),
              ],
            },
          },
        },
      ],
    },
    'two-names': {
      scenes: [
        {
          program: '02/Alias',
          control: {
            key: 'second',
            label: B('Line 5', 'La línea 5'),
            options: [['02/Alias', 'Book b = a', 'Book b = a'], ['02/TwoBooks', 'Book b = new Book()', 'Book b = new Book()']],
            stories: {
              '02/TwoBooks': [
                M('a points at a Book with 310 pages.', 'a apunta a un Book de 310 páginas.', { after: 4, mark: ['a', 'a.pages'] }),
                M('Now line 5 has a new: it creates a second Book, and b holds an arrow to that one. Two variables, two objects.', 'Ahora la línea 5 tiene un new: crea un segundo Book, y b guarda una flecha hacia ese. Dos variables, dos objetos.', { after: 5, mark: ['b', 'b->'] }),
                M('b.pages = 500 changes the second Book. The first one is not touched.', 'b.pages = 500 cambia el segundo Book. El primero no se toca.', { after: 6, mark: ['b.pages', 'a.pages'] }),
                M('a.pages prints 310.', 'a.pages imprime 310.', { after: 7, mark: ['out'] }),
              ],
            },
          },
        },
        { program: '02/Same' },
        { program: '02/Equal' },
      ],
    },
    frames: { scenes: [{ program: '03/ByValue' }, { program: '03/ByArrow' }, { program: '03/Reassign' }] },
    'string-pool': {
      show: { pool: true, returned: true },
      scenes: [
        { program: '04/Upper' },
        {
          program: '04/Pool',
          control: {
            key: 'third',
            label: B('Line 5', 'La línea 5'),
            options: [['04/Pool', 'new String("Dune")', 'new String("Dune")'], ['04/PoolConst', '"Du" + "ne"', '"Du" + "ne"'], ['04/PoolRun', 'part + "ne"', 'part + "ne"']],
            stories: {
              '04/PoolConst': [
                M('a and b share the object of the literal, as before.', 'a y b comparten el objeto del literal, como antes.', { after: 4, mark: ['a', 'b'] }),
                M('"Du" + "ne" joins two literals: a constant expression. The compiler works it out and writes "Dune" in the class file, so line 5 is one more use of the same literal.', '"Du" + "ne" une dos literales: es una expresión constante. El compilador la resuelve y escribe "Dune" en el archivo de clase, así que la línea 5 es un uso más del mismo literal.', { after: 5, mark: ['c', 'pool'] }),
                M('Three variables, one object: the two comparisons print true.', 'Tres variables, un objeto: las dos comparaciones imprimen true.', { after: 7, mark: ['out'] }),
              ],
              '04/PoolRun': [
                M('Here line 4 declares part. Two literals, two objects in the pool: "Dune" and "Du".', 'Acá la línea 4 declara part. Dos literales, dos objetos en el pool: "Dune" y "Du".', { after: 4, mark: ['a', 'part', 'pool'] }),
                M('part is a variable, so part + "ne" is not a constant expression: the text is joined while the program runs, and that always creates a new String, outside the pool.', 'part es una variable, así que part + "ne" no es una expresión constante: el texto se une mientras el programa corre, y eso siempre crea un String nuevo, fuera del pool.', { after: 5, mark: ['c', 'c->'] }),
                M('a == c is false: the same characters, in two objects.', 'a == c es false: los mismos caracteres, en dos objetos.', { after: 6, mark: ['out'] }),
                M('equals is true. To compare texts, equals: == only says whether it is the same object.', 'equals es true. Para comparar textos, equals: == solo dice si es el mismo objeto.', { after: 7, mark: ['out'] }),
              ],
            },
          },
        },
        { program: '04/Append' },
      ],
    },
    boxes: {
      show: { cache: true },
      scenes: [
        { program: '05/Boxed' },
        {
          program: '05/Cache',
          control: {
            key: 'sides',
            label: B('The comparison', 'La comparación'),
            options: [['05/Cache', 'Integer == Integer', 'Integer == Integer'], ['05/Mixed', 'Integer == int', 'Integer == int']],
            stories: {
              '05/Mixed': [
                M('c and d: two Integer objects with 128 inside, as before.', 'c y d: dos objetos Integer con 128 adentro, como antes.', { after: 4, mark: ['c->', 'd->'] }),
                M('e is an int: the 128 is in its box.', 'e es un int: el 128 está en su caja.', { after: 5, mark: ['e'] }),
                M('c == d compares two arrows: false.', 'c == d compara dos flechas: false.', { after: 6, mark: ['out', 'c', 'd'] }),
                M('c == e has an int on one side. The Integer is unboxed and two numbers are compared: true. With one primitive in the comparison, == compares values.', 'c == e tiene un int de un lado. El Integer se desenvuelve y se comparan dos números: true. Con una primitiva en la comparación, == compara valores.', { after: 7, mark: ['out', 'e'] }),
              ],
            },
          },
        },
        { program: '05/Unbox' },
      ],
    },
    'row-of-boxes': { scenes: [{ program: '06/Row' }, { program: '06/Shelf' }, { program: '06/Grid' }] },
    reachable: { show: { lost: true }, scenes: [{ program: '07/Lost' }, { program: '07/Island' }, { program: '07/Scope' }] },
  };
})();

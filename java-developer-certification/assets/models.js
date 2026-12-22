/* The models: one per lesson, named by the lesson in assets/curriculum.js. A model of memory is
   data: its three scenes, each with the program whose recording it draws (models/NN/Name.java,
   recorded into assets/traces/NN.js). A scene can have a control: a choice between that program
   and variants of it, each with its own recording and its own beats, written here in stories.
   A beat is M(en, es, moves), as in curriculum.js: after, calling, start or end choose the step of
   the recording, and mark and at name what to point at by its path (pages, book.pages, book->,
   nums[1], grid[1][2], @2, line, out, code, stack, heap, pool, cache, lost). show names what the
   lesson adds to the drawing: pool, cache, returned, lost, classes, layers, labels, and panel, what
   is drawn beside memory: tape, ladder, block, time, rulers, flow, turns, birth, gate, fences,
   record, filter, dispatch, override, told, tree, cast, funnel, planes or through. A scene with a
   show of its own does not use the one of the lesson, and asks gives a show to a question. In a scene with a tape, eval: k shows a line half run, with k parts of its
   expression evaluated; #name marks a part of the panel. assets/memory.js draws them and reads the
   beats. */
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
    ladder: {
      show: { panel: 'ladder' },
      scenes: [
        { program: '08/Up' },
        {
          program: '08/Down',
          control: {
            key: 'cast',
            label: B('Line 4', 'La línea 4'),
            options: [['08/Down', 'cut = (byte) pages', 'cut = (byte) pages'], ['08/DownNo', 'cut = pages', 'cut = pages']],
            stories: {
              '08/DownNo': [
                M('The same line without the cast. The compiler sees an int that goes to a byte, a lower rung: something could be lost.', 'La misma línea sin el cast. El compilador ve un int que va a un byte, un escalón más abajo: algo se podría perder.', { mark: ['line'] }),
                M('It does not look at whether the value would fit: pages is a variable, and what counts is its type. It stops here.', 'No mira si el valor entraría: pages es una variable, y lo que cuenta es su tipo. Se frena acá.', { mark: ['stack'] }),
                M('The message says it: possible lossy conversion from int to byte.', 'El mensaje lo dice: possible lossy conversion from int to byte.', { mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '08/Sum',
          control: {
            key: 'sum',
            label: B('Line 5', 'La línea 5'),
            options: [['08/Sum', 'int sum = a + b', 'int sum = a + b'], ['08/SumByte', 'byte sum = a + b', 'byte sum = a + b'], ['08/SumInto', 'a += b', 'a += b']],
            stories: {
              '08/SumByte': [
                M('Two bytes are added, and the result goes to a byte. It looks right.', 'Se suman dos bytes, y el resultado va a un byte. Parece bien.', { mark: ['line'] }),
                M('But a + b is an int, whatever the types of a and b: they are promoted before the addition. An int does not go down to a byte by itself.', 'Pero a + b es un int, sean cuales sean los tipos de a y b: se promueven antes de la suma. Un int no baja a un byte solo.', { mark: ['stack'] }),
                M('The same message as with any int: possible lossy conversion from int to byte.', 'El mismo mensaje que con cualquier int: possible lossy conversion from int to byte.', { mark: ['out'] }),
              ],
              '08/SumInto': [
                M('a holds 100 and b holds 50, two bytes, as before.', 'a guarda 100 y b guarda 50, dos bytes, como antes.', { after: 4, mark: ['#byte', 'a', 'b'] }),
                M('a += b compiles: it means a = (byte) (a + b), with a cast that nobody wrote. The sum is made in int and gives 150, and a byte ends at 127: the 8 bits that are left read -106.', 'a += b compila: significa a = (byte) (a + b), con un cast que nadie escribió. La suma se hace en int y da 150, y un byte termina en 127: los 8 bits que quedan se leen -106.', { after: 5, mark: ['a', '#cut'] }),
                M('No message and no exception: -106.', 'Ningún mensaje y ninguna excepción: -106.', { after: 6, mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    tape: {
      show: { panel: 'tape' },
      scenes: [
        { program: '09/Order' },
        {
          program: '09/Steps',
          control: {
            key: 'steps',
            label: B('Line 4', 'La línea 4'),
            options: [['09/Steps', 'r = x++ + ++x', 'r = x++ + ++x'], ['09/Same', 'x = x++', 'x = x++']],
            stories: {
              '09/Same': [
                M('x holds 5. Line 4 has two things to do: evaluate x++, and store the result in x.', 'x guarda 5. La línea 4 tiene dos cosas que hacer: evaluar x++, y guardar el resultado en x.', { after: 4, eval: 0, mark: ['x', '#0'] }),
                M('x++ gives the value from before, 5, and leaves 6 in the box. For a moment x holds 6.', 'x++ da el valor de antes, 5, y deja 6 en la caja. Por un momento x guarda 6.', { after: 4, eval: 1, mark: ['x', '#1'] }),
                M('Then the assignment stores the 5 that the expression gave. The 6 is gone.', 'Después la asignación guarda el 5 que dio la expresión. El 6 se fue.', { after: 4, mark: ['x', '#2'] }),
                M('It prints 5: x = x++ leaves x as it was.', 'Imprime 5: x = x++ deja x como estaba.', { after: 5, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '09/Short',
          control: {
            key: 'and',
            label: B('Between the two tests', 'Entre las dos condiciones'),
            options: [['09/Short', '&&', '&&'], ['09/Both', '&', '&']],
            stories: {
              '09/Both': [
                M('The same line with one & instead of two. The left side gives false, as before.', 'La misma línea con un & en vez de dos. El lado izquierdo da false, como antes.', { after: 4, eval: 2, mark: ['n', '#2'] }),
                M('& always evaluates its two sides. It goes on to 310 / n, with n at 0: an int cannot be divided by zero, and the program throws ArithmeticException.', '& siempre evalúa sus dos lados. Sigue con 310 / n, con n en 0: un int no se puede dividir por cero, y el programa tira ArithmeticException.', { after: 4, mark: ['#3', 'out'] }),
              ],
            },
          },
        },
      ],
    },
    builder: {
      show: { returned: true },
      scenes: [
        { program: '10/Grow' },
        {
          program: '10/Chain',
          control: {
            key: 'kind',
            label: B('The text is a', 'El texto es un'),
            options: [['10/Chain', 'StringBuilder', 'StringBuilder'], ['10/ChainText', 'String', 'String']],
            stories: {
              '10/ChainText': [
                M('a points at a String.', 'a apunta a un String.', { after: 4, mark: ['a', 'a->'] }),
                M('concat answers with another String, and b keeps the arrow to that one. Two objects.', 'concat contesta con otro String, y b guarda la flecha hacia ese. Dos objetos.', { after: 5, mark: ['b', 'b->'] }),
                M('toUpperCase answers with a third one, and nobody keeps it.', 'toUpperCase contesta con un tercero, y nadie lo guarda.', { after: 6, mark: ['@3'] }),
                M('a still reads Dune, and a == b is false.', 'a sigue leyendo Dune, y a == b es false.', { after: 8, mark: ['a->', 'out'] }),
              ],
            },
          },
        },
        {
          program: '10/Block',
          show: { panel: 'block' },
          control: {
            key: 'close',
            label: B('The closing mark', 'El cierre'),
            options: [['10/Block', 'below', 'abajo'], ['10/BlockLeft', 'to the left', 'a la izquierda'], ['10/BlockEnd', 'beside', 'al lado']],
            stories: {
              '10/BlockLeft': [
                M('Now the closing mark is two spaces to the left of Dune. Its line counts for the margin, and it is the one with fewest spaces: 6.', 'Ahora la marca de cierre está dos espacios a la izquierda de Dune. Su línea cuenta para el margen, y es la que tiene menos espacios: 6.', { start: true, mark: ['#margin'] }),
                M('Each line loses 6 spaces and keeps the rest: Dune stays with 2, and 310 pages with 4.', 'Cada línea pierde 6 espacios y conserva los demás: Dune queda con 2, y 310 pages con 4.', { after: 3, mark: ['#result', 'card->'] }),
                M('Moving the closing mark moves the whole text.', 'Mover la marca de cierre mueve todo el texto.', { after: 7, mark: ['out'] }),
              ],
              '10/BlockEnd': [
                M('The closing mark is at the end of the last line of text. It has no line of its own, so only the text counts: 8 spaces.', 'La marca de cierre está al final de la última línea de texto. No tiene línea propia, así que cuenta solo el texto: 8 espacios.', { start: true, mark: ['#margin'] }),
                M('The String has no \\n at its end: there is one between the two lines, and none after pages.', 'El String no tiene \\n al final: hay uno entre las dos líneas, y ninguno después de pages.', { after: 3, mark: ['#result', 'card->'] }),
                M('The text is the same, without the last change of line.', 'El texto es el mismo, sin el último cambio de línea.', { after: 6, mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    timeline: {
      show: { panel: 'time', returned: true },
      scenes: [
        { program: '11/Plus' },
        {
          program: '11/Twice',
          show: { panel: 'time' },
          control: {
            key: 'months',
            label: B('Line 7', 'La línea 7'),
            options: [['11/Twice', 'one.plusMonths(1)', 'one.plusMonths(1)'], ['11/Once', 'end.plusMonths(2)', 'end.plusMonths(2)']],
            stories: {
              '11/Once': [
                M('one is 28 February, as before.', 'one es el 28 de febrero, como antes.', { after: 6, mark: ['one', '#2026-02-28'] }),
                M('Now line 7 starts from end, which is still 31 January. Two months later there is a 31: 31 March.', 'Ahora la línea 7 parte de end, que sigue siendo el 31 de enero. Dos meses después hay un 31: el 31 de marzo.', { after: 7, mark: ['two', '#2026-03-31'] }),
                M('Two months at once are not one month twice.', 'Dos meses de una vez no son un mes dos veces.', { after: 9, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '11/Hours',
          show: { panel: 'time' },
          control: {
            key: 'type',
            label: B('a is a', 'a es un'),
            options: [['11/Hours', 'LocalDateTime', 'LocalDateTime'], ['11/Days', 'LocalDate', 'LocalDate']],
            stories: {
              '11/Days': [
                M('a is a LocalDate: a day, with no hour.', 'a es un LocalDate: un día, sin hora.', { after: 5, mark: ['a', 'a->'] }),
                M('A Period counts days, months and years, and a date has those: two days later.', 'Un Period cuenta días, meses y años, y una fecha los tiene: dos días después.', { after: 6, mark: ['b', '#2026-03-11'] }),
                M('A Duration counts seconds, even when it is made with ofDays. A LocalDate has no seconds to add to: UnsupportedTemporalTypeException, while the program runs. The compiler accepted the line.', 'Una Duration cuenta segundos, aunque se haga con ofDays. Un LocalDate no tiene segundos a los que sumar: UnsupportedTemporalTypeException, mientras el programa corre. El compilador aceptó la línea.', { after: 8, mark: ['line', 'out'] }),
              ],
            },
          },
        },
      ],
    },
    clocks: {
      show: { panel: 'rulers' },
      scenes: [
        {
          program: '12/Clocks',
          control: {
            key: 'month',
            label: B('The month', 'El mes'),
            options: [['12/Clocks', 'January', 'Enero'], ['12/ClocksJuly', 'July', 'Julio']],
            stories: {
              '12/ClocksJuly': [
                M('The same hour in UTC, six months later.', 'La misma hora en UTC, seis meses después.', { after: 5, mark: ['now', '#now'] }),
                M('In July the clock of Rome is two hours ahead of UTC, not one: it reads 19:00. The zone is the same; its offset changed.', 'En julio el reloj de Roma está dos horas adelante de UTC, no una: marca las 19:00. La zona es la misma; cambió su desfase.', { after: [7, 2], mark: ['rome', '#rome'] }),
                M('The text of the object says so: +02:00.', 'El texto del objeto lo dice: +02:00.', { after: 10, mark: ['rome->', 'out'] }),
              ],
            },
          },
        },
        {
          program: '12/Gap',
          control: {
            key: 'change',
            label: B('The night of', 'La noche del'),
            options: [['12/Gap', '29 March', '29 de marzo'], ['12/Overlap', '25 October', '25 de octubre']],
            stories: {
              '12/Overlap': [
                M('In October the clock goes back: at 03:00 it is 02:00 again. There are two 02:30, and ZonedDateTime.of gives the first one, with offset +02:00.', 'En octubre el reloj vuelve atrás: a las 03:00 son otra vez las 02:00. Hay dos 02:30, y ZonedDateTime.of da la primera, con desfase +02:00.', { after: [5, 2], mark: ['a', '#a', '#Europe/Rome'] }),
                M('One hour later on the ruler of UTC, the clock of Rome reads 02:30 again, now with offset +01:00.', 'Una hora después en la regla de UTC, el reloj de Roma marca otra vez las 02:30, ahora con desfase +01:00.', { after: 8, mark: ['b', '#b'] }),
                M('The same date and the same hour on the clock, and two different instants. Only the offset tells them apart.', 'La misma fecha y la misma hora en el reloj, y dos instantes distintos. Solo el desfase los distingue.', { after: 10, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '12/Day',
          control: {
            key: 'night',
            label: B('The night of', 'La noche del'),
            options: [['12/Day', '28 March', '28 de marzo'], ['12/DayBack', '24 October', '24 de octubre']],
            stories: {
              '12/DayBack': [
                M('Noon of 24 October. That night the clock goes back one hour.', 'El mediodía del 24 de octubre. Esa noche el reloj vuelve una hora atrás.', { after: [5, 2], mark: ['a', '#a'] }),
                M('plusDays(1) moves the calendar: noon of the next day, 25 hours later.', 'plusDays(1) mueve el calendario: el mediodía del día siguiente, 25 horas después.', { after: 8, mark: ['b', '#b'] }),
                M('plusHours(24) moves the instant: 24 hours later the clock reads 11.', 'plusHours(24) mueve el instante: 24 horas después el reloj marca las 11.', { after: 9, mark: ['c', '#c'] }),
                M('12 and 11: this time the 24 hours fall short of the day.', '12 y 11: esta vez las 24 horas no llegan a completar el día.', { after: 11, mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    branches: {
      show: { panel: 'flow' },
      scenes: [
        {
          program: '13/Branch',
          control: {
            key: 'else',
            label: B('The two tests', 'Las dos condiciones'),
            options: [['13/Branch', 'else if', 'else if'], ['13/BranchTwo', 'two separate if', 'dos if separados']],
            stories: {
              '13/BranchTwo': [
                M('Now days is 40 and there are two decisions, one after the other. The first test is true: it prints lost.', 'Ahora days vale 40 y hay dos decisiones, una después de la otra. La primera condición es true: imprime lost.', { after: 5, mark: ['#5', 'out'] }),
                M('Nothing joins the second if to the first one, so its test is evaluated as well.', 'Nada une el segundo if con el primero, así que su condición también se evalúa.', { after: 7, mark: ['line', '#7'] }),
                M('It is true too: it prints late. The else belongs to this if only.', 'También es true: imprime late. El else es solo de este if.', { after: 8, mark: ['#8', 'out'] }),
              ],
            },
          },
        },
        {
          program: '13/Fall',
          control: {
            key: 'sign',
            label: B('After each label', 'Después de cada etiqueta'),
            options: [['13/Fall', 'colon', 'dos puntos'], ['13/Arrow', 'arrow', 'flecha']],
            stories: {
              '13/Arrow': [
                M('The same switch with arrows. week is 2: it enters the case that matches.', 'El mismo switch con flechas. week vale 2: entra en el caso que coincide.', { after: 4, mark: ['#test', '#7'] }),
                M('It runs what is after that arrow and leaves the switch. There is nothing to fall into and no break to forget.', 'Corre lo que está después de esa flecha y sale del switch. No hay dónde caer ni break que olvidar.', { after: 8, mark: ['line', '#7', 'out'] }),
              ],
            },
          },
        },
        {
          program: '13/Value',
          control: {
            key: 'case',
            label: B('The switch', 'El switch'),
            options: [['13/Value', 'type is 2', 'type vale 2'], ['13/ValueYield', 'type is 3', 'type vale 3'], ['13/ValueNo', 'no default', 'sin default']],
            stories: {
              '13/ValueYield': [
                M('type is 3: it enters the case with a block.', 'type vale 3: entra en el caso con un bloque.', { after: 4, mark: ['#test', '#6'] }),
                M('The block runs line by line. extra is a variable of the block, and lives only inside it.', 'El bloque corre línea por línea. extra es una variable del bloque, y vive solo adentro de él.', { after: 7, mark: ['extra'] }),
                M('yield gives the value of the whole switch and ends the block.', 'yield da el valor de todo el switch y termina el bloque.', { after: 8, mark: ['line', '#6'] }),
                M('The value goes back to line 4, and days receives 21.', 'El valor vuelve a la línea 4, y days recibe 21.', { after: [4, 2], mark: ['days', 'line'] }),
              ],
              '13/ValueNo': [
                M('The same switch without its default. type is an int, and an int has many more values than 1, 2 and 3.', 'El mismo switch sin su default. type es un int, y un int tiene muchos más valores que 1, 2 y 3.', { mark: ['line'] }),
                M('A switch that is an expression has to give a value whatever type holds. This one does not, and the compiler stops it, even though type is 2.', 'Un switch que es una expresión tiene que dar un valor guarde lo que guarde type. Este no, y el compilador lo frena, aunque type valga 2.', { mark: ['stack'] }),
                M('The message: the switch expression does not cover all possible input values.', 'El mensaje: the switch expression does not cover all possible input values.', { mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    turns: {
      show: { panel: 'turns' },
      scenes: [
        {
          program: '14/Count',
          control: {
            key: 'loop',
            label: B('The loop', 'El bucle'),
            options: [['14/Count', 'for', 'for'], ['14/While', 'while', 'while'], ['14/Do', 'do while', 'do while']],
            stories: {
              '14/While': [
                M('n starts at 3.', 'n arranca en 3.', { after: 3, mark: ['n'] }),
                M('A while tests first. 3 < 3 is false from the start, so the body does not run even once.', 'Un while comprueba primero. 3 < 3 es false desde el principio, así que el cuerpo no corre ni una vez.', { after: 4, mark: ['line', '#none', '#test'] }),
                M('n is still 3.', 'n sigue en 3.', { after: 8, mark: ['out'] }),
              ],
              '14/Do': [
                M('The same test, at the end. do goes into the body without asking anything: there is a first turn.', 'La misma condición, al final. do entra en el cuerpo sin preguntar nada: hay una primera vuelta.', { after: 5, mark: ['#1', 'out'] }),
                M('The body leaves n at 4.', 'El cuerpo deja n en 4.', { after: 6, mark: ['n'] }),
                M('Only now it tests: 4 < 3 is false, and the loop ends after one turn.', 'Recién ahora comprueba: 4 < 3 es false, y el bucle termina después de una vuelta.', { after: 7, mark: ['line', '#test'] }),
                M('A while with this test printed nothing; do while printed one turn.', 'Un while con esta condición no imprimió nada; do while imprimió una vuelta.', { after: 8, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '14/Next',
          control: {
            key: 'jump',
            label: B('Line 7', 'La línea 7'),
            options: [['14/Next', 'continue outer', 'continue outer'], ['14/Leave', 'break outer', 'break outer'], ['14/Inner', 'break', 'break']],
            stories: {
              '14/Leave': [
                M('Turn 1.1 prints 0 0. In turn 1.2, j is 1.', 'La vuelta 1.1 imprime 0 0. En la vuelta 1.2, j vale 1.', { after: [6, 2], mark: ['j', '#1.2'] }),
                M('break outer ends the loop that has that name: the two loops are over at once.', 'break outer termina el bucle que tiene ese nombre: los dos bucles se terminan a la vez.', { after: 7, mark: ['line', '#1', '#1.2'] }),
                M('One line printed, in one turn of the outer loop.', 'Una sola línea impresa, en una sola vuelta del bucle de afuera.', { end: true, mark: ['out'] }),
              ],
              '14/Inner': [
                M('A break with no name ends the loop it is in, the inner one, and nothing else.', 'Un break sin nombre termina el bucle en el que está, el de adentro, y nada más.', { after: 7, mark: ['line', '#1.2'] }),
                M('The outer loop goes on with its next turn: i is 1.', 'El bucle de afuera sigue con su vuelta siguiente: i vale 1.', { after: [4, 2], mark: ['i', '#2'] }),
                M('It prints the same three lines as continue outer, because here nothing is left to run after the inner loop.', 'Imprime las mismas tres líneas que continue outer, porque acá no queda nada por correr después del bucle de adentro.', { end: true, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '14/Each',
          control: {
            key: 'write',
            label: B('The loop writes in', 'El bucle escribe en'),
            options: [['14/Each', 'p', 'p'], ['14/ByIndex', 'pages[i]', 'pages[i]']],
            stories: {
              '14/ByIndex': [
                M('This for has an index. Line 5 writes in box 0 of the array itself.', 'Este for tiene un índice. La línea 5 escribe en la caja 0 del arreglo mismo.', { after: 5, mark: ['pages[0]', 'i'] }),
                M('Each turn reaches another box. After the third one, the row is 0, 0, 0.', 'Cada vuelta llega a otra caja. Después de la tercera, la fila es 0, 0, 0.', { after: [5, 3], mark: ['pages[2]', '#3'] }),
                M('pages[0] prints 0: this time the array changed.', 'pages[0] imprime 0: esta vez el arreglo cambió.', { after: 7, mark: ['pages[0]', 'out'] }),
              ],
            },
          },
        },
      ],
    },
    birth: {
      show: { panel: 'birth' },
      scenes: [
        { program: '15/Born' },
        {
          program: '15/Order',
          control: {
            key: 'first',
            label: B('In the class, first', 'En la clase, primero'),
            options: [['15/Order', 'the field', 'el campo'], ['15/OrderSwap', 'the block', 'el bloque'], ['15/OrderRead', 'a block that reads', 'un bloque que lee']],
            stories: {
              '15/OrderSwap': [
                M('Now the block is written before the field. The box pages already exists, with its 0, so the block can store in it: 200.', 'Ahora el bloque está escrito antes que el campo. La caja pages ya existe, con su 0, así que el bloque puede guardar en ella: 200.', { after: 8, mark: ['#2', '@1'] }),
                M('Then comes the initializer of the field, because it is written below: 100 replaces the 200.', 'Después viene el inicializador del campo, porque está escrito abajo: 100 reemplaza al 200.', { after: 9, mark: ['#3', '@1'] }),
                M('The constructor prints 100. The same two lines in another order leave another value.', 'El constructor imprime 100. Las mismas dos líneas en otro orden dejan otro valor.', { after: 11, mark: ['out', '#4'] }),
              ],
              '15/OrderRead': [
                M('Here the block, which is above the field, reads pages instead of storing in it.', 'Acá el bloque, que está arriba del campo, lee pages en vez de guardarle algo.', { mark: ['line'] }),
                M('The compiler does not allow it: an initializer cannot read by its name a field declared further down. Storing in it was allowed.', 'El compilador no lo permite: un inicializador no puede leer por su nombre un campo declarado más abajo. Guardarle algo sí se podía.', { mark: ['stack'] }),
                M('The message: illegal forward reference.', 'El mensaje: illegal forward reference.', { mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '15/Chain',
          control: {
            key: 'call',
            label: B('this(310) is', 'this(310) está'),
            options: [['15/Chain', 'the first line', 'en la primera línea'], ['15/ChainLate', 'the second line', 'en la segunda línea']],
            stories: {
              '15/ChainLate': [
                M('The same two lines of the constructor, the other way round: first title = t, then this(310).', 'Las mismas dos líneas del constructor, al revés: primero title = t, después this(310).', { mark: ['line'] }),
                M('A call to this(...) can only be the first statement of a constructor. The compiler stops here.', 'Una llamada a this(...) solo puede ser la primera sentencia de un constructor. El compilador se frena acá.', { mark: ['stack'] }),
                M('The message says it: call to this must be first statement in constructor.', 'El mensaje lo dice: call to this must be first statement in constructor.', { mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    'class-area': {
      show: { classes: true },
      scenes: [
        {
          program: '16/Shared',
          control: {
            key: 'count',
            label: B('count is declared', 'count se declara'),
            options: [['16/Shared', 'static int count', 'static int count'], ['16/Own', 'int count', 'int count']],
            stories: {
              '16/Own': [
                M('Without static, count is one more field of each object. The box of the class Loan has nothing inside.', 'Sin static, count es un campo más de cada objeto. La caja de la clase Loan no tiene nada adentro.', { calling: 3, mark: ['class Loan', 'this.count'] }),
                M('The second Loan starts with its own count at 0, and takes it to 1. It does not know about the first one.', 'El segundo Loan arranca con su propio count en 0, y lo lleva a 1. Del primero no sabe nada.', { after: [14, 2], mark: ['this.count', 'this.id'] }),
                M('It prints 1 and 1: two boxes that happen to hold the same number.', 'Imprime 1 y 1: dos cajas que casualmente guardan el mismo número.', { after: 6, mark: ['a.count', 'b.count', 'out'] }),
              ],
            },
          },
        },
        {
          program: '16/Once',
          show: { classes: true, panel: 'birth' },
          control: {
            key: 'use',
            label: B('Lines 4 and 5 use', 'Las líneas 4 y 5 usan'),
            options: [['16/Once', 'new Book()', 'new Book()'], ['16/OnceField', 'Book.made', 'Book.made'], ['16/OnceConst', 'Book.MAX', 'Book.MAX']],
            stories: {
              '16/OnceField': [
                M('Line 3 only declares a variable of type Book. The class does not move.', 'La línea 3 solo declara una variable de tipo Book. La clase no se mueve.', { after: 3, mark: ['a', 'line'] }),
                M('Reading a static field is using the class: before giving the value, Book is initialized. There is no object, and there will not be one.', 'Leer un campo estático es usar la clase: antes de dar el valor, Book se inicializa. No hay ningún objeto, y no lo va a haber.', { calling: 4, mark: ['class Book', '#1'] }),
                M('n receives 10: the value that the static block left.', 'n recibe 10: el valor que dejó el bloque estático.', { after: 4, mark: ['n', 'Book.made', '#3'] }),
                M('Line 5 reads it again. The class is ready, so nothing of it runs a second time.', 'La línea 5 lo lee otra vez. La clase ya está lista, así que nada de ella corre por segunda vez.', { after: 5, mark: ['n', 'class Book'] }),
              ],
              '16/OnceConst': [
                M('MAX is static final and starts with a constant: 50. The compiler already knows its value.', 'MAX es static final y arranca con una constante: 50. El compilador ya conoce su valor.', { after: 3, mark: ['line'] }),
                M('Line 4 reads it, and Book is not in the class area: using a constant like this one does not initialize the class.', 'La línea 4 la lee, y Book no está en la zona de clases: usar una constante como esta no inicializa la clase.', { after: 4, mark: ['n', 'line'] }),
                M('Nor does line 5. The program ends and the static block never ran.', 'La línea 5 tampoco. El programa termina y el bloque estático nunca corrió.', { after: 5, mark: ['n', 'line'] }),
              ],
            },
          },
        },
        {
          program: '16/NoThis',
          control: {
            key: 'body',
            label: B('Line 14', 'La línea 14'),
            options: [['16/NoThis', 'return days', 'return days'], ['16/NoThisRead', 'return days + pages', 'return days + pages']],
            stories: {
              '16/NoThisRead': [
                M('Now the static method also reads pages, a field that each object has for itself.', 'Ahora el método estático también lee pages, un campo que cada objeto tiene para sí.', { mark: ['line'] }),
                M('Pages of which Book? A static method has no this to answer that. The compiler stops here, although the call is written with a variable in front.', '¿Las pages de qué Book? Un método estático no tiene un this que lo conteste. El compilador se frena acá, aunque la llamada esté escrita con una variable adelante.', { mark: ['stack'] }),
                M('The message: non-static variable pages cannot be referenced from a static context.', 'El mensaje: non-static variable pages cannot be referenced from a static context.', { mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    gate: {
      show: { panel: 'gate' },
      scenes: [
        {
          program: '17/Widen',
          control: {
            key: 'type',
            label: B('n is a', 'n es un'),
            options: [['17/Widen', 'int', 'int'], ['17/WidenBox', 'Integer', 'Integer'], ['17/WidenDouble', 'double', 'double']],
            stories: {
              '17/WidenBox': [
                M('Now n is declared Integer. The value is the same, 5, and the call is written the same.', 'Ahora n está declarada Integer. El valor es el mismo, 5, y la llamada se escribe igual.', { after: 3, mark: ['n', '#call'] }),
                M('Phase 1 finds two that accept an Integer as it is: show(Integer) and show(Object). The more specific wins: every Integer is an Object, and not the other way round.', 'La fase 1 encuentra dos que aceptan un Integer tal cual: show(Integer) y show(Object). Gana el más específico: todo Integer es un Object, y no al revés.', { calling: 4, mark: ['#2', '#3', '#phase1'] }),
                M('It prints Integer. show(long) would need unboxing, and that is for phase 2.', 'Imprime Integer. show(long) necesitaría unboxing, y eso es de la fase 2.', { after: 10, mark: ['out', '#1'] }),
              ],
              '17/WidenDouble': [
                M('n is a double. In phase 1 nobody can take it: long is a narrower type, and the other two want an object.', 'n es un double. En la fase 1 nadie lo puede recibir: long es un tipo más angosto, y los otros dos quieren un objeto.', { after: 3, mark: ['n', '#phase1'] }),
                M('Phase 2 allows boxing: the double becomes a Double, and a Double is an Object. It is not an Integer.', 'La fase 2 permite boxing: el double pasa a ser un Double, y un Double es un Object. No es un Integer.', { calling: 4, mark: ['#3', '#phase2', 'x->'] }),
                M('It prints Object.', 'Imprime Object.', { after: 13, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '17/Last',
          control: {
            key: 'object',
            label: B('show(Object)', 'show(Object)'),
            options: [['17/Last', 'is there', 'está'], ['17/LastOnly', 'is not there', 'no está']],
            stories: {
              '17/LastOnly': [
                M('Without show(Object), two candidates are left for an int.', 'Sin show(Object), quedan dos candidatos para un int.', { after: 3, mark: ['#call', '#1', '#2'] }),
                M('Phases 1 and 2 find nobody: an int is boxed into an Integer, never into a Long. Only phase 3 is left, and there show(int...) applies.', 'Las fases 1 y 2 no encuentran a nadie: un int se envuelve en un Integer, nunca en un Long. Queda la fase 3, y ahí se aplica show(int...).', { calling: 4, mark: ['#phase3', '#1'] }),
                M('The parameter x is an array that the compiler makes for the call, with the 5 inside.', 'El parámetro x es un arreglo que el compilador arma para la llamada, con el 5 adentro.', { calling: 4, mark: ['x', 'x->'] }),
                M('It prints int...', 'Imprime int...', { after: 7, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '17/Null',
          control: {
            key: 'given',
            label: B('The call', 'La llamada'),
            options: [['17/Null', 'show(null)', 'show(null)'], ['17/NullTwo', 'and a show(Integer)', 'y un show(Integer)'], ['17/Declared', 'an Object variable', 'una variable Object']],
            stories: {
              '17/NullTwo': [
                M('One more method, show(Integer). null can go to the three of them, all in phase 1.', 'Un método más, show(Integer). null puede ir a los tres, todos en la fase 1.', { mark: ['#1', '#2', '#3'] }),
                M('String is more specific than Object, and so is Integer. But between String and Integer neither is: a String is not an Integer, nor the other way round.', 'String es más específico que Object, e Integer también. Pero entre String e Integer ninguno lo es: un String no es un Integer, ni al revés.', { mark: ['#2', '#3', '#result'] }),
                M('The compiler does not toss a coin: reference to show is ambiguous. Nothing runs.', 'El compilador no tira una moneda: reference to show is ambiguous. Nada corre.', { mark: ['line', 'out'] }),
              ],
              '17/Declared': [
                M('title is declared Object, and its arrow goes to a String.', 'title está declarada Object, y su flecha va hacia un String.', { after: 3, mark: ['title', 'title->'] }),
                M('The compiler looks at the declared type, not at the object: for it, title is an Object, and show(String) does not apply.', 'El compilador mira el tipo declarado, no el objeto: para él, title es un Object, y show(String) no se aplica.', { calling: 4, mark: ['#call', '#1', '#2'] }),
                M('It prints Object, with a String inside.', 'Imprime Object, con un String adentro.', { after: 7, mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    fences: {
      show: {},
      scenes: [
        {
          program: '18/Shadow',
          control: {
            key: 'left',
            label: B('Line 11', 'La línea 11'),
            options: [['18/Shadow', 'pages = pages', 'pages = pages'], ['18/ShadowThis', 'this.pages = pages', 'this.pages = pages']],
            stories: {
              '18/ShadowThis': [
                M('The same two boxes with the same name: the parameter, in the frame, and the field, in the object.', 'Las mismas dos cajas con el mismo nombre: el parámetro, en el marco, y el campo, en el objeto.', { calling: 3, mark: ['pages', 'this.pages'] }),
                M('this.pages follows the arrow of this: it names the field, whatever the parameter is called.', 'this.pages sigue la flecha de this: nombra al campo, se llame como se llame el parámetro.', { after: 11, mark: ['this', 'this.pages'] }),
                M('It prints 310.', 'Imprime 310.', { after: 4, mark: ['book.pages', 'out'] }),
              ],
            },
          },
        },
        {
          program: '18/Inside',
          show: { panel: 'fences' },
          control: {
            key: 'ask',
            label: B('Who asks', 'Quién pide'),
            options: [['18/Inside', 'subclass', 'subclase'], ['18/Through', 'by ArrayList', 'por ArrayList'], ['18/Outside', 'another', 'otra'], ['18/Private', 'private', 'private']],
            stories: {
              '18/Through': [
                M('Shelf is the same subclass, and asks for the same field. But now it asks for the one of list, declared ArrayList.', 'Shelf es la misma subclase, y pide el mismo campo. Pero ahora pide el de list, declarada ArrayList.', { mark: ['line', '#from'] }),
                M('Outside the package, protected serves a subclass for its own objects: the reference has to be a Shelf, or a subclass of Shelf. An ArrayList could be any other list.', 'Fuera del paquete, protected le sirve a una subclase para sus propios objetos: la referencia tiene que ser un Shelf, o una subclase de Shelf. Un ArrayList podría ser cualquier otra lista.', { mark: ['#protected', '#result'] }),
                M('modCount has protected access in java.util.AbstractList.', 'modCount has protected access in java.util.AbstractList.', { mark: ['out'] }),
              ],
              '18/Outside': [
                M('Now the one who asks is Outside, in line 6. It is not in java.util and it does not extend anything.', 'Ahora el que pide es Outside, en la línea 6. No está en java.util y no extiende nada.', { mark: ['line', '#from'] }),
                M('Its place is outside the fence of protected. It does not matter that shelf is a Shelf: what counts is the class where the line is written.', 'Su lugar está afuera del cerco de protected. No importa que shelf sea un Shelf: lo que cuenta es la clase donde está escrita la línea.', { mark: ['#protected', '#result'] }),
                M('The compiler stops it.', 'El compilador lo frena.', { mark: ['out'] }),
              ],
              '18/Private': [
                M('room is private: its fence is the smallest one, the class itself.', 'room es private: su cerco es el más chico, la clase misma.', { mark: ['#private', '#member'] }),
                M('Private is in the same package, even in the same file, and it stays outside.', 'Private está en el mismo paquete, hasta en el mismo archivo, y queda afuera.', { mark: ['#package', '#from'] }),
                M('room has private access in Shelf.', 'room has private access in Shelf.', { mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '18/Escape',
          show: {},
          control: {
            key: 'store',
            label: B('Loan', 'Loan'),
            options: [['18/Escape', 'stores the arrow', 'guarda la flecha'], ['18/EscapeCopy', 'stores a copy', 'guarda una copia'], ['18/EscapeOut', 'hands its array out', 'entrega su arreglo']],
            stories: {
              '18/EscapeCopy': [
                M('d.clone() makes another array with the same numbers, and the object keeps that one.', 'd.clone() hace otro arreglo con los mismos números, y el objeto se queda con ese.', { after: 12, mark: ['this.days', 'this.days->'] }),
                M('Line 5 writes in the array of main. The one of the object is another.', 'La línea 5 escribe en el arreglo de main. El del objeto es otro.', { after: 5, mark: ['days[0]', 'loan.days->'] }),
                M('It prints 14: nobody outside has an arrow to the inside.', 'Imprime 14: nadie de afuera tiene una flecha hacia adentro.', { after: 6, mark: ['out'] }),
              ],
              '18/EscapeOut': [
                M('The constructor copies, so the object starts well protected.', 'El constructor copia, así que el objeto arranca bien protegido.', { after: 4, mark: ['days->', 'loan.days->'] }),
                M('But days() returns the arrow to its own array. out points at the inside of the object.', 'Pero days() devuelve la flecha hacia su propio arreglo. out apunta al interior del objeto.', { after: 5, mark: ['out', 'loan.days'] }),
                M('Line 6 changes it from outside.', 'La línea 6 lo cambia desde afuera.', { after: 6, mark: ['out[0]'] }),
                M('It prints 0. A copy when it comes in and another one when it goes out: return days.clone().', 'Imprime 0. Una copia al entrar y otra al salir: return days.clone().', { after: 7, mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    'record-parts': {
      show: {},
      scenes: [
        { program: '19/Card', show: { panel: 'record' } },
        {
          program: '19/Filter',
          show: { panel: 'filter' },
          control: {
            key: 'body',
            label: B('With pages below 1', 'Con pages menor que 1'),
            options: [['19/Filter', 'pages = 1', 'pages = 1'], ['19/FilterThrow', 'throw', 'throw'], ['19/FilterThis', 'this.pages = 1', 'this.pages = 1']],
            stories: {
              '19/FilterThrow': [
                M('The same -5 arrives, and the test is true.', 'Llega el mismo -5, y la condición es true.', { after: 10, mark: ['pages', '#pages'] }),
                M('This filter does not correct: it throws an exception. The constructor is cut before storing anything, and book never receives an arrow.', 'Este filtro no corrige: tira una excepción. El constructor se corta antes de guardar nada, y book nunca recibe una flecha.', { end: true, mark: ['line', 'out', '#pages'] }),
              ],
              '19/FilterThis': [
                M('Line 11 tries to store in the field itself, with this.pages.', 'La línea 11 intenta guardar en el campo mismo, con this.pages.', { mark: ['line'] }),
                M('In a compact constructor the compiler does that, once, when the body ends. The body can only change the parameters.', 'En un constructor compacto eso lo hace el compilador, una vez, cuando termina el cuerpo. El cuerpo solo puede cambiar los parámetros.', { mark: ['stack'] }),
                M('cannot assign a value to final variable pages.', 'cannot assign a value to final variable pages.', { mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '19/Open',
          show: {},
          control: {
            key: 'copy',
            label: B('The constructor', 'El constructor'),
            options: [['19/Open', 'the one of the compiler', 'el del compilador'], ['19/OpenCopy', 'days = days.clone()', 'days = days.clone()']],
            stories: {
              '19/OpenCopy': [
                M('A compact constructor changes the parameter for a copy: days points at a new array.', 'Un constructor compacto cambia el parámetro por una copia: days apunta a un arreglo nuevo.', { after: 12, mark: ['days', 'days->'] }),
                M('When the body ends, the field receives that arrow, not the one that came in.', 'Cuando termina el cuerpo, el campo recibe esa flecha, no la que entró.', { after: [11, 2], mark: ['this.days', 'this.days->'] }),
                M('main changes its array and the one of the record does not notice: 14.', 'main cambia su arreglo y el del record no se entera: 14.', { after: 6, mark: ['days[0]', 'loan.days[0]', 'out'] }),
              ],
            },
          },
        },
      ],
    },
    constants: {
      show: { classes: true },
      scenes: [
        { program: '20/Kinds' },
        {
          program: '20/ByName',
          control: {
            key: 'name',
            label: B('Line 4 asks for', 'La línea 4 pide'),
            options: [['20/ByName', '"MAP"', '"MAP"'], ['20/ByNameNo', '"Map"', '"Map"']],
            stories: {
              '20/ByNameNo': [
                M('The same call with "Map". valueOf looks for a constant with exactly that name.', 'La misma llamada con "Map". valueOf busca una constante con exactamente ese nombre.', { calling: 4, mark: ['name', 'class Kind'] }),
                M('There is BOOK and there is MAP. It does not answer null: it throws IllegalArgumentException, inside the valueOf that the compiler added to Kind.', 'Está BOOK y está MAP. No contesta null: tira IllegalArgumentException, adentro del valueOf que el compilador le agregó a Kind.', { end: true, mark: ['line', 'out'] }),
              ],
            },
          },
        },
        {
          program: '20/Bodies',
          control: {
            key: 'which',
            label: B('k is', 'k es'),
            options: [['20/Bodies', 'Kind.MAP', 'Kind.MAP'], ['20/BodiesBook', 'Kind.BOOK', 'Kind.BOOK']],
            stories: {
              '20/BodiesBook': [
                M('Now k points at the object of BOOK, which has no body of its own.', 'Ahora k apunta al objeto de BOOK, que no tiene cuerpo propio.', { after: 3, mark: ['k', 'k->'] }),
                M('k.days() goes to the method of the enum, in line 13.', 'k.days() va al método del enum, en la línea 13.', { after: 13, mark: ['line'] }),
                M('It prints 21.', 'Imprime 21.', { after: 4, mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    'outer-arrow': {
      show: {},
      scenes: [
        {
          program: '21/Inner',
          control: {
            key: 'kind',
            label: B('Slot is', 'Slot es'),
            options: [['21/Inner', 'inner', 'interna'], ['21/InnerStatic', 'static', 'static'], ['21/InnerNo', 'inner, with no shelf', 'interna, sin shelf']],
            stories: {
              '21/InnerStatic': [
                M('With static, Slot is only a class whose name is inside another one: new Shelf.Slot(), and no shelf in front.', 'Con static, Slot es solo una clase con el nombre adentro de otra: new Shelf.Slot(), y ningún shelf adelante.', { after: 4, mark: ['slot', 'slot->'] }),
                M('Its object has its n and nothing else: no arrow to a Shelf. That is why place() cannot use room.', 'Su objeto tiene su n y nada más: ninguna flecha hacia un Shelf. Por eso place() no puede usar room.', { calling: 5, mark: ['this', 'this->'] }),
                M('It prints 1.', 'Imprime 1.', { after: 5, mark: ['out'] }),
              ],
              '21/InnerNo': [
                M('Slot is inner again, and line 4 creates it as if it were static, without saying from which Shelf.', 'Slot es interna otra vez, y la línea 4 la crea como si fuera static, sin decir desde qué Shelf.', { mark: ['line'] }),
                M('main is static: there is no this that could be the outer object. The compiler does not guess that shelf would do.', 'main es static: no hay un this que pueda ser el objeto exterior. El compilador no adivina que shelf serviría.', { mark: ['stack'] }),
                M('an enclosing instance that contains Shelf.Slot is required.', 'an enclosing instance that contains Shelf.Slot is required.', { mark: ['out'] }),
              ],
            },
          },
        },
        { program: '21/Names' },
        {
          program: '21/Local',
          control: {
            key: 'form',
            label: B('The class', 'La clase'),
            options: [['21/Local', 'is local', 'es local'], ['21/Anonymous', 'has no name', 'no tiene nombre'], ['21/LocalChange', 'and days changes', 'y days cambia']],
            stories: {
              '21/Anonymous': [
                M('new Rule() with a body: line 4 declares a class with no name that implements Rule, and creates its only object. The JVM calls it Anonymous$1.', 'new Rule() con un cuerpo: la línea 4 declara una clase sin nombre que implementa Rule, y crea su único objeto. La JVM la llama Anonymous$1.', { after: [4, 2], mark: ['rule', 'rule->'] }),
                M('It captures days in the same way: a copy inside the object.', 'Captura days de la misma manera: una copia adentro del objeto.', { calling: 9, mark: ['this.val$days'] }),
                M('It prints 28.', 'Imprime 28.', { after: 9, mark: ['out'] }),
              ],
              '21/LocalChange': [
                M('Line 10 stores another value in days, after the object was created.', 'La línea 10 guarda otro valor en days, después de creado el objeto.', { mark: ['code'] }),
                M('The copy and the variable would say different things. The compiler does not allow that: it stops in line 6, where the class uses days.', 'La copia y la variable dirían cosas distintas. El compilador no lo permite: se frena en la línea 6, donde la clase usa days.', { mark: ['line', 'stack'] }),
                M('local variables referenced from an inner class must be final or effectively final.', 'local variables referenced from an inner class must be final or effectively final.', { mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    layers: {
      show: { layers: true, labels: true },
      scenes: [
        { program: '22/Layers' },
        {
          program: '22/Order',
          show: { layers: true, panel: 'birth' },
          control: {
            key: 'above',
            label: B('Item()', 'Item()'),
            options: [['22/Order', 'prints days', 'imprime days'], ['22/OrderCall', 'calls show()', 'llama a show()'], ['22/OrderArg', 'needs an int', 'quiere un int']],
            stories: {
              '22/OrderCall': [
                M('Now Item\'s constructor calls show(), and Book overrides show(). The object is a Book from the start, so it is Book\'s version that opens.', 'Ahora el constructor de Item llama a show(), y Book sobrescribe show(). El objeto es un Book desde el principio, así que el que se abre es el de Book.', { calling: 7, mark: ['this->', '#2'] }),
                M('But Book\'s turn has not come yet: its pages = 100 has not run. show() finds the default value, and prints 0.', 'Pero todavía no llegó el turno de Book: su pages = 100 no corrió. show() encuentra el valor por defecto, e imprime 0.', { after: 13, mark: ['this.pages', 'out'] }),
                M('The 100 arrives afterwards, when nobody is looking. That is why a constructor should not call a method that a subclass can override.', 'El 100 llega después, cuando ya nadie mira. Por eso un constructor no debería llamar a un método que una subclase pueda sobrescribir.', { after: 3, mark: ['book.pages', '#3'] }),
              ],
              '22/OrderArg': [
                M('Item now has a single constructor, and it needs an int. Book\'s constructor, in line 14, does not begin with super(...).', 'Item ahora tiene un solo constructor, y quiere un int. El de Book, en la línea 14, no empieza con super(...).', { mark: ['line'] }),
                M('So the compiler puts super() there itself, with nothing between the parentheses, and Item has no constructor that takes no arguments.', 'Entonces el compilador pone ahí super() por su cuenta, sin nada entre los paréntesis, y Item no tiene un constructor para eso.', { mark: ['stack'] }),
                M('constructor Item in class Item cannot be applied to given types. The fix is super(21) as the first statement of Book\'s constructor.', 'constructor Item in class Item cannot be applied to given types. Se resuelve con super(21) como primera línea de Book.', { mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '22/Hidden',
          control: {
            key: 'own',
            label: B('In Book', 'En Book'),
            options: [['22/Hidden', 'int days = 7', 'int days = 7'], ['22/HiddenNot', '{ days = 7; }', '{ days = 7; }']],
            stories: {
              '22/HiddenNot': [
                M('Without the word int, line 15 declares nothing: it stores 7 in the days that Book inherits. There is only one box.', 'Sin la palabra int, la línea 15 no declara nada: guarda 7 en el days que Book hereda. Hay una sola caja.', { after: 3, mark: ['book.days', 'layer book Item'] }),
                M('item and book look at the same box, and the two lines print 7.', 'item y book miran la misma caja, y las dos líneas imprimen 7.', { after: 6, mark: ['item', 'book', 'out'] }),
              ],
            },
          },
        },
      ],
    },
    'two-types': {
      show: { labels: true, layers: true, panel: 'dispatch' },
      scenes: [
        {
          program: '23/Dispatch',
          control: {
            key: 'line',
            label: B('Lines 3 and 4', 'Las líneas 3 y 4'),
            options: [['23/Dispatch', 'Book, days()', 'Book, days()'], ['23/DispatchItem', 'Item, days()', 'Item, days()'], ['23/DispatchPages', 'Book, pages()', 'Book, pages()']],
            stories: {
              '23/DispatchItem': [
                M('The variable is the same, and so is the call. Only the object changed: now it is an Item.', 'La variable es la misma, y la llamada también. Cambió solo el objeto: ahora es un Item.', { after: 3, mark: ['item', 'item->'] }),
                M('The search starts at the class of the object, Item, and finds days() right there.', 'La búsqueda empieza en la clase del objeto, Item, y encuentra days() ahí mismo.', { calling: 4, mark: ['#Item', '#result'] }),
                M('It prints 21. One call, two results: the object decides which.', 'Imprime 21. Una llamada, dos resultados: decide el objeto.', { after: 4, mark: ['out'] }),
              ],
              '23/DispatchPages': [
                M('The object would be a Book, and Book has pages(). But the compiler does not look at objects: it looks at item, which is declared Item.', 'El objeto sería un Book, y Book tiene pages(). Pero el compilador no mira objetos: mira a item, que está declarada Item.', { mark: ['line', '#call'] }),
                M('Item offers no pages(), so the call has no meaning for it, whatever the variable holds.', 'Item no ofrece ningún pages(), así que para él la llamada no quiere decir nada, guarde lo que guarde la variable.', { mark: ['#result'] }),
                M('cannot find symbol. Nothing runs.', 'cannot find symbol. Nada corre.', { mark: ['out', 'stack'] }),
              ],
            },
          },
        },
        {
          program: '23/Static',
          control: {
            key: 'what',
            label: B('kind is', 'kind es'),
            options: [['23/Static', 'static', 'static'], ['23/StaticField', 'a field', 'un campo'], ['23/StaticPrivate', 'private', 'private']],
            stories: {
              '23/StaticField': [
                M('Now kind is a field, declared in both classes. The object has the two boxes.', 'Ahora kind es un campo, declarado en las dos clases. El objeto tiene las dos cajas.', { after: 3, mark: ['item.Item/kind', 'item.kind'] }),
                M('item.kind reads the field of the declared type, Item. Fields are hidden, not overridden: it prints item.', 'item.kind lee el del tipo declarado, Item. Los campos se ocultan, no se sobrescriben: imprime item.', { after: 4, mark: ['#Item', '#result', 'item.Item/kind', 'out'] }),
              ],
              '23/StaticPrivate': [
                M('item.show() is an ordinary call. Book has no show(), so the search goes up and finds Item\'s.', 'item.show() es una llamada común. Book no tiene show(), así que la búsqueda sube y encuentra el de Item.', { calling: 4, mark: ['#Item', '#result'] }),
                M('Inside show(), kind() is Item\'s private method. Nobody outside Item knows about it, so nobody can override it: Book\'s kind() is another method with the same name.', 'Adentro de show(), kind() es el private de Item. Nadie fuera de Item lo conoce, así que nadie lo puede sobrescribir: el kind() de Book es otro método con el mismo nombre.', { calling: 9, mark: ['#Item', '#Book', '#result'] }),
                M('It prints item, although the object is a Book.', 'Imprime item, aunque el objeto sea un Book.', { after: 4, mark: ['item->', 'out'] }),
              ],
            },
          },
        },
        {
          program: '23/Rules',
          show: { labels: true, panel: 'override' },
          control: {
            key: 'rule',
            label: B('take()', 'take()'),
            options: [['23/Rules', 'public', 'public'], ['23/RulesAccess', 'private', 'private'], ['23/RulesThrows', 'throws', 'throws'], ['23/RulesOther', '(int n)', '(int n)']],
            stories: {
              '23/RulesAccess': [
                M('Shelf\'s take() can be used from anywhere in the package. Locked wants to make its version private.', 'El de Shelf se puede usar desde todo el paquete. Locked quiere dejar el suyo private.', { mark: ['#access', 'line'] }),
                M('Whoever has a Shelf is allowed to call take(), and the object could be a Locked: the promise would be broken. The access can stay the same or open up, never close.', 'Quien tiene un Shelf puede llamar a take(), y el objeto podría ser un Locked: se rompería la promesa. El acceso puede quedar igual o abrirse, nunca cerrarse.', { mark: ['#result'] }),
                M('take() in Locked cannot override take() in Shelf.', 'take() in Locked cannot override take() in Shelf.', { mark: ['out'] }),
              ],
              '23/RulesThrows': [
                M('Now Locked\'s version declares Exception, a checked exception. Shelf\'s declares none.', 'Ahora el de Locked anuncia Exception, una excepción verificada. El de Shelf no anuncia ninguna.', { mark: ['#throws', 'line'] }),
                M('Line 4 calls take() on a Shelf without taking any precautions, because Shelf gave no warning. An override can declare the same checked exceptions, more specific ones or fewer, never a new one.', 'La línea 4 llama a take() sobre un Shelf sin ninguna precaución, porque Shelf no avisó. El que sobrescribe puede anunciar las mismas excepciones verificadas, otras más específicas o menos, nunca una nueva.', { mark: ['#result'] }),
                M('The compiler stops here. With an unchecked exception, such as IllegalStateException, it would not.', 'El compilador se frena acá. Con una excepción no verificada, como IllegalStateException, no lo haría.', { mark: ['out', 'stack'] }),
              ],
              '23/RulesOther': [
                M('take(int) has the same name and another parameter. It does not replace take(): Locked would have both.', 'take(int) tiene el mismo nombre y otro parámetro. No reemplaza a take(): Locked tendría los dos.', { mark: ['#signature', 'line'] }),
                M('Without @Override this would compile, and line 4 would go on using Shelf\'s. With it, the compiler checks what you meant, and says no.', 'Sin @Override esto compilaría, y la línea 4 seguiría usando el de Shelf. Con ella, el compilador comprueba lo que quisiste hacer, y dice que no.', { mark: ['#result', 'out'] }),
              ],
            },
          },
        },
      ],
    },
    'equals-and-hash': {
      show: { panel: 'dispatch' },
      asks: { 'control/24/c2': { panel: 'told' } },
      scenes: [
        {
          program: '24/Same',
          control: {
            key: 'equals',
            label: B('Book writes', 'Book escribe'),
            options: [['24/Same', 'no equals', 'ningún equals'], ['24/SameOwn', 'equals(Object)', 'equals(Object)'], ['24/SameOther', 'equals(Book)', 'equals(Book)']],
            stories: {
              '24/SameOwn': [
                M('Now Book overrides equals(Object). The object a is a Book, so the search stops there and never reaches Object\'s.', 'Ahora Book sobrescribe equals(Object). El objeto a es un Book, así que la búsqueda se frena ahí y no llega nunca al de Object.', { calling: 6, mark: ['#Book', '#result'] }),
                M('Lines 12 and 13 ask two things: that the other one is a Book, and that it has the same pages. a and b are still two objects: a == b printed false.', 'Las líneas 12 y 13 preguntan dos cosas: que el otro sea un Book, y que tenga las mismas pages. a y b siguen siendo dos objetos: a == b imprimió false.', { calling: 6, mark: ['this->', 'o->', 'out'] }),
                M('It prints true. It is now Book that decides what counts as equal.', 'Imprime true. Qué quiere decir igual lo decide ahora Book.', { after: 6, mark: ['out'] }),
              ],
              '24/SameOther': [
                M('This equals receives a Book, not an Object. It has another signature, so it overrides nothing: Book has two methods called equals.', 'Este equals recibe un Book, no un Object. Tiene otra firma, así que no sobrescribe nada: Book tiene dos métodos que se llaman equals.', { after: 4, mark: ['#Book', '#call'] }),
                M('b is declared Object, and the compiler chooses equals(Object). That is the signature the search looks for, and the only version is Object\'s.', 'b está declarada Object, y el compilador elige equals(Object). La búsqueda va detrás de ese, y la única versión es la de Object.', { after: 6, mark: ['b', '#Object', '#result'] }),
                M('It prints false, with no warning at all. @Override above line 11 would have been an error.', 'Imprime false, y nadie avisó. @Override arriba de la línea 11 habría sido un error.', { after: 6, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '24/Hash',
          show: { panel: 'told' },
          control: {
            key: 'hash',
            label: B('hashCode', 'hashCode'),
            options: [['24/Hash', 'returns pages', 'devuelve pages'], ['24/HashNone', 'is not written', 'no está escrito']],
            stories: {
              '24/HashNone': [
                M('Book has equals and no hashCode. The set asks for the number all the same, and gets the one Object gives, which has nothing to do with pages.', 'Book tiene equals y no hashCode. El conjunto pide el número igual, y recibe el de Object, que no tiene nada que ver con pages.', { after: 6, mark: ['#none', 'a->'] }),
                M('b also has a number of its own. The set does not find it, and does not even get to ask equals: it prints false, with an equal book inside.', 'b también tiene un número propio. El conjunto no lo encuentra, y ni llega a preguntar equals: imprime false, con un libro igual adentro.', { after: 7, mark: ['#none', 'b->', 'out'] }),
                M('Nothing failed, and there was no warning. What was broken is the contract: equal objects have to give the same hashCode.', 'Nada falló y nada avisó. Lo que se rompió es el contrato: los objetos iguales tienen que dar el mismo hashCode.', { after: 7, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '24/Text',
          show: { panel: 'told' },
          control: {
            key: 'text',
            label: B('toString', 'toString'),
            options: [['24/Text', 'is written', 'está escrito'], ['24/TextNone', 'is not written', 'no está escrito']],
            stories: {
              '24/TextNone': [
                M('Book has no toString of its own, so Object\'s answers. To build its text it asks the object for its hashCode.', 'Sin un toString propio, contesta el de Object. Para armar su texto le pide el hashCode al objeto.', { calling: 4, mark: ['#1', 'this->'] }),
                M('The name of the class, an @ and that number in hexadecimal: 310 is 136. In a class that does not write hashCode either, the number can change from one run to the next.', 'El nombre de la clase, una @ y ese número en hexadecimal: 310 es 136. En una clase que tampoco escribe hashCode, el número puede cambiar de una corrida a otra.', { after: 10, mark: ['#1', 'out'] }),
                M('The concatenation gives the same text. It is not an address in memory, and it says nothing about what the object holds.', 'La concatenación da el mismo texto. No es una dirección de memoria, y no dice nada de lo que guarda el objeto.', { after: 5, mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    'type-tree': {
      show: { panel: 'tree' },
      scenes: [
        {
          program: '25/Pending',
          control: {
            key: 'what',
            label: B('Change', 'Cambiá'),
            options: [['25/Pending', 'nothing', 'nada'], ['25/PendingNot', 'Book without perDay()', 'Book sin perDay()'], ['25/PendingNew', 'new Item()', 'new Item()']],
            stories: {
              '25/PendingNot': [
                M('Book extends Item and writes nothing. It inherits fine, which is done, and perDay, which is pending.', 'Book extiende Item y no escribe nada. Hereda fine, que está hecho, y perDay, que está pendiente.', { mark: ['#Book', '#Item.perDay()'] }),
                M('A class that can have objects cannot have anything pending. It has two options: write perDay(), or be abstract too.', 'Una clase que puede tener objetos no puede tener nada pendiente. Le quedan dos salidas: escribir perDay(), o ser abstract también.', { mark: ['#Book.perDay()', 'line'] }),
                M('Book is not abstract and does not override abstract method perDay() in Item.', 'Book is not abstract and does not override abstract method perDay() in Item.', { mark: ['out'] }),
              ],
              '25/PendingNew': [
                M('Line 3 asks for an object of Item itself. What would item.fine(10) do, if perDay() has no body?', 'La línea 3 pide un objeto de Item mismo. ¿Qué haría item.fine(10), si perDay() no tiene cuerpo?', { mark: ['line', '#Item.perDay()'] }),
                M('That is why it is not allowed: Item is abstract; cannot be instantiated. A variable of type Item is fine; an object of Item is not.', 'Por eso no se puede: Item is abstract; cannot be instantiated. Una variable de tipo Item está bien; un objeto de Item, no.', { mark: ['#Item', 'out'] }),
              ],
            },
          },
        },
        {
          program: '25/Provides',
          control: {
            key: 'what',
            label: B('Change', 'Cambiá'),
            options: [['25/Provides', 'nothing', 'nada'], ['25/ProvidesStatic', 'loan.max()', 'loan.max()'], ['25/ProvidesAccess', 'days() without public', 'days() sin public']],
            stories: {
              '25/ProvidesStatic': [
                M('Line 5 asks for max() through a Loan. With a static method of a class that would compile.', 'La línea 5 pide max() a través de un Loan. Con un método estático de una clase, eso compilaría.', { mark: ['line', '#Loan'] }),
                M('The static methods of an interface are not inherited: max() belongs to Lendable, and it can only be called as Lendable.max().', 'Los métodos estáticos de una interfaz no se heredan: max() es de Lendable, y se llama solo Lendable.max().', { mark: ['#Lendable.max()', 'out'] }),
              ],
              '25/ProvidesAccess': [
                M('In Lendable, days() has no modifier, and yet it is public: everything an interface declares is, unless it says private.', 'En Lendable, days() no tiene modificador, y sin embargo es public: todo lo que declara una interfaz lo es, salvo que diga private.', { mark: ['#Lendable.days()'] }),
                M('In a class, no modifier means the package. Loan would be closing what the interface opened, and an override cannot do that.', 'En una clase, sin modificador quiere decir el paquete. Loan estaría cerrando lo que la interfaz abrió, y al sobrescribir eso no se puede.', { mark: ['#Loan.days()', 'line'] }),
                M('attempting to assign weaker access privileges; was public.', 'attempting to assign weaker access privileges; was public.', { mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '25/Clash',
          control: {
            key: 'who',
            label: B('days()', 'days()'),
            options: [['25/Clash', 'two interfaces', 'dos interfaces'], ['25/ClashOwn', 'Loan decides', 'decide Loan'], ['25/ClashClass', 'and a class', 'y una clase']],
            stories: {
              '25/ClashOwn': [
                M('Loan writes its own days(). There is no longer a tie: the class\'s own method is the one that counts.', 'Loan escribe su propio days(). Ya no hay empate: vale el de la clase.', { calling: 4, mark: ['#Loan.days()'] }),
                M('Inside, it can use one of the two by naming its interface: Paper.super.days().', 'Adentro puede usar uno de los dos nombrando su interfaz: Paper.super.days().', { calling: 15, mark: ['#Paper.days()', 'line'] }),
                M('It prints 21.', 'Imprime 21.', { after: 4, mark: ['out'] }),
              ],
              '25/ClashClass': [
                M('Now Paper is a class, and Loan extends it. The other days() still comes from an interface, as a default.', 'Ahora Paper es una clase, y Loan la extiende. El otro days() sigue viniendo de una interfaz, como default.', { after: 3, mark: ['#Paper', '#Online'] }),
                M('There is no tie: a method that comes from a class always beats a default one. A default method is only for classes that have nothing else.', 'No hay empate: un método que viene de una clase siempre le gana a uno default. Un default es solo para quien no tiene nada.', { calling: 4, mark: ['#Paper.days()'] }),
                M('It prints 21, and Loan did not have to write anything.', 'Imprime 21, y Loan no tuvo que escribir nada.', { after: 4, mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    'closed-tree': {
      show: { panel: 'tree' },
      scenes: [
        {
          program: '26/Closed',
          control: {
            key: 'sub',
            label: B('Subclasses', 'Subclases'),
            options: [['26/Closed', 'the two of the list', 'las dos de la lista'], ['26/ClosedOut', 'and a Disc', 'y un Disc'], ['26/ClosedBare', 'Map with no modifier', 'Map sin modificador']],
            stories: {
              '26/ClosedOut': [
                M('Disc also says extends Item, and it even says final. But Item did not name it.', 'Disc también dice extends Item, y hasta dice final. Pero Item no lo nombró.', { mark: ['#Disc', '#Item'] }),
                M('The bar has no door for it, and it stays outside: the compiler refuses line 13.', 'La barra no tiene una puerta para él, y queda afuera: el compilador rechaza la línea 13.', { mark: ['#Disc', 'line'] }),
                M('not listed in its permits clause: both sides have to agree. The parent names the child, and the child extends the parent.', 'not listed in its permits clause: tienen que estar de acuerdo los dos lados. El padre nombra al hijo, y el hijo extiende al padre.', { mark: ['out'] }),
              ],
              '26/ClosedBare': [
                M('Map is on the list, and it does extend Item. What is missing is a modifier of its own.', 'Map está en la lista, y extiende Item. Lo que falta es una palabra suya.', { mark: ['#Map', 'line'] }),
                M('If it said nothing, anyone could extend Map, and the list would no longer be complete without anybody having decided so. The compiler wants it said.', 'Si no dijera nada, cualquiera podría extender Map, y la lista dejaría de estar completa sin que nadie lo hubiera decidido. El compilador quiere que se diga.', { mark: ['#Map', '#Item'] }),
                M('sealed, non-sealed or final modifiers expected.', 'sealed, non-sealed or final modifiers expected.', { mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '26/Doors',
          control: {
            key: 'extends',
            label: B('The last class extends', 'La última clase extiende'),
            options: [['26/Doors', 'Map', 'Map'], ['26/DoorsFinal', 'Book', 'Book']],
            stories: {
              '26/DoorsFinal': [
                M('Novel wants to extend Book, which is final: no class goes below it.', 'Novel quiere extender Book, que es final: abajo no va ninguna clase.', { mark: ['#Novel', '#Book'] }),
                M('cannot inherit from final Book. What sets the three words apart is who can go below: nobody, the ones on a list, or anyone.', 'cannot inherit from final Book. Las tres palabras se distinguen por lo que dejan abajo: nada, una lista, o cualquiera.', { mark: ['line', 'out'] }),
              ],
            },
          },
        },
        {
          program: '26/Every',
          control: {
            key: 'types',
            label: B('Item permits', 'Item permite'),
            options: [['26/Every', 'Book and Map', 'Book y Map'], ['26/EveryMore', 'and Disc', 'y Disc']],
            stories: {
              '26/EveryMore': [
                M('Somebody adds the record Disc, in line 15. The switch in line 6 was not touched.', 'Alguien agrega el record Disc, en la línea 15. El switch de la línea 6 no se tocó.', { mark: ['#Disc', '#Item'] }),
                M('An Item can now be three things, and the switch answers for two. As it has to give a value, the compiler does not let it through.', 'Un Item ahora puede ser tres cosas, y el switch contesta por dos. Como tiene que dar un valor, el compilador no lo deja pasar.', { mark: ['line', 'out'] }),
                M('This is what a closed hierarchy is for: whoever adds a type finds out where it is missing. A default would have hidden it.', 'Para esto sirve cerrar la jerarquía: quien agrega un tipo se entera de dónde falta. Un default lo habría escondido.', { mark: ['#Disc'] }),
              ],
            },
          },
        },
      ],
    },
    'arrow-labels': {
      show: { labels: true, panel: 'cast' },
      asks: { 'control/27/c2': { panel: 'funnel' } },
      scenes: [
        {
          program: '27/Label',
          control: {
            key: 'cast',
            label: B('Line 4 asks for a', 'La línea 4 pide un'),
            options: [['27/Label', 'Book', 'Book'], ['27/LabelFails', 'Map', 'Map'], ['27/LabelNever', 'String', 'String']],
            stories: {
              '27/LabelFails': [
                M('The same object, a Book, behind the same variable. Line 4 asks to see it as a Map.', 'El mismo objeto, un Book, detrás de la misma variable. La línea 4 pide verlo como un Map.', { after: 3, mark: ['item->', '#Map'] }),
                M('It compiles, because an Item could be a Map, and the compiler does not know which one it is. While running, the object is asked, and it is not one.', 'Compila, porque un Item podría ser un Map, y el compilador no sabe cuál es. Al correr se le pregunta al objeto, y no lo es.', { end: true, mark: ['#Map', '#result'] }),
                M('ClassCastException. The variable map never comes to exist.', 'ClassCastException. La variable map no llega a existir.', { end: true, mark: ['line', 'out'] }),
              ],
              '27/LabelNever': [
                M('String is not in Item\'s tree. And no class could be both: String is final and does not extend Item.', 'String no está en el árbol de Item. Y ninguna clase podría ser las dos cosas: String es final y no extiende Item.', { mark: ['#String', '#Item'] }),
                M('Here the compiler does know the answer, so it does not wait: incompatible types.', 'Acá el compilador sí sabe la respuesta, así que no espera: incompatible types.', { mark: ['line', '#result', 'out'] }),
              ],
            },
          },
        },
        {
          program: '27/Test',
          control: {
            key: 'how',
            label: B('The test', 'La condición'),
            options: [['27/Test', 'and b.pages > 300', 'y b.pages > 300'], ['27/TestOr', 'or b.pages > 300', 'o b.pages > 300'], ['27/TestNot', 'is not a Book', 'no es un Book']],
            stories: {
              '27/TestOr': [
                M('With ||, the right side is evaluated only when the left one gave false: exactly when item is not a Book.', 'Con ||, el lado derecho se evalúa solo cuando el izquierdo dio false: justo cuando item no es un Book.', { mark: ['line'] }),
                M('Then b has nothing to hold. For the compiler, b does not exist there: cannot find symbol.', 'Entonces b no tiene qué guardar. Para el compilador, ahí b no existe: cannot find symbol.', { mark: ['line', 'out', '#result'] }),
              ],
              '27/TestNot': [
                M('The question is negated: if item is not a Book, the method ends here.', 'La pregunta está negada: si item no es un Book, el método termina acá.', { after: 3, mark: ['item', '#Book'] }),
                M('So whoever gets past the if has a Book, and the compiler knows it: b exists from there to the end of the method.', 'Así que quien pasa del if tiene un Book, y el compilador lo sabe: b existe desde ahí hasta el final del método.', { after: 4, mark: ['b', '#result'] }),
                M('Line 6 is outside the if, and it uses b. It prints 310.', 'La línea 6 está afuera del if, y usa b. Imprime 310.', { after: 6, mark: ['b', 'out'] }),
              ],
            },
          },
        },
        {
          program: '27/Funnel',
          show: { labels: true, panel: 'funnel' },
          control: {
            key: 'case',
            label: B('Change', 'Cambiá'),
            options: [['27/Funnel', 'nothing', 'nada'], ['27/FunnelOrder', 'Book b goes first', 'Book b va primero'], ['27/FunnelNull', 'null comes in', 'entra null']],
            stories: {
              '27/FunnelOrder': [
                M('Now case Book b is on top, with no condition: it keeps every Book.', 'Ahora case Book b está arriba, sin condición: se queda con todos los Book.', { mark: ['#8'] }),
                M('No Book would ever reach the one below. A case that nothing can reach is an error: the specific one goes first.', 'Ningún Book llegaría nunca al de abajo. Un caso al que nada puede llegar es un error: el específico va primero.', { mark: ['#9', '#result'] }),
                M('this case label is dominated by a preceding case label.', 'this case label is dominated by a preceding case label.', { mark: ['out'] }),
              ],
              '27/FunnelNull': [
                M('null has no class, so it is neither a Book nor a Map. No pattern in this switch accepts it.', 'null no tiene clase, así que no es un Book ni un Map. Ningún patrón de este switch lo recibe.', { calling: 3, mark: ['item', '#test'] }),
                M('The switch throws NullPointerException before trying any case. With a case null -> 0, it would have had somewhere to go.', 'El switch tira NullPointerException antes de probar ningún caso. Con un case null -> 0, habría tenido por dónde salir.', { end: true, mark: ['#result', 'out'] }),
              ],
            },
          },
        },
      ],
    },
    'two-planes': {
      show: { panel: 'planes' },
      asks: { 'control/28/c2': { panel: 'through' } },
      scenes: [
        { program: '28/Erased' },
        {
          program: '28/Raw',
          control: {
            key: 'type',
            label: B('raw is declared', 'raw se declara'),
            options: [['28/Raw', 'Box', 'Box'], ['28/RawNot', 'Box<String>', 'Box<String>']],
            stories: {
              '28/RawNot': [
                M('With its type argument, the declaration says what can go in. The object would be the same.', 'Con su argumento, la declaración dice qué puede entrar. El objeto sería el mismo.', { mark: ['#raw'] }),
                M('Line 5 no longer compiles: int cannot be converted to String. The mistake shows up where it is made, and not further down.', 'La línea 5 ya no compila: int cannot be converted to String. El error aparece donde se comete, y no más abajo.', { mark: ['line', 'out'] }),
              ],
            },
          },
        },
        {
          program: '28/Wild',
          show: { panel: 'through' },
          control: {
            key: 'box',
            label: B('Box of', 'Box de'),
            options: [['28/Wild', '? extends Item', '? extends Item'], ['28/WildPut', 'put in', 'poner'], ['28/WildSuper', '? super Book', '? super Book'], ['28/WildPlain', 'Item', 'Item']],
            stories: {
              '28/WildPut': [
                M('The same box, declared ? extends Item, and line 6 tries to put a Book in it.', 'La misma caja, declarada ? extends Item, y la línea 6 intenta ponerle un Book.', { mark: ['line', '#box'] }),
                M('The real box could be a Box<Map>, and a Book does not belong in there. As the compiler does not know which one it is, nothing goes in, only null.', 'La caja verdadera podría ser un Box<Map>, y un Book ahí adentro sería mentira. Como el compilador no sabe cuál es, no entra nada, solo null.', { mark: ['#Map', '#Book', '#result'] }),
                M('Book cannot be converted to capture#1 of ? extends Item: that is how the compiler names a type it does not know.', 'Book cannot be converted to capture#1 of ? extends Item: así nombra el compilador a un tipo que no conoce.', { mark: ['out'] }),
              ],
              '28/WildSuper': [
                M('? super Book says the opposite: a box of Book, or of something above it. Here it is a Box<Item>.', '? super Book dice lo contrario: la caja es de Book, o de algo que está arriba. Acá es un Box<Item>.', { after: 4, mark: ['box', '#Item', '#Object', '#Book'] }),
                M('A Book fits in all of them, so line 5 can put one in.', 'En todas entra un Book, así que la línea 5 puede poner uno.', { after: 5, mark: ['box.value', '#Book'] }),
                M('What comes out is another matter: it could be anything that the box can hold. All that is certain is that it is an Object.', 'Lo que sale es otra cosa: podría ser cualquier cosa que admita la caja. Lo único seguro es que es un Object.', { after: 6, mark: ['any', '#Object', '#result'] }),
              ],
              '28/WildPlain': [
                M('Without the wildcard, Box<Item> means exactly that one. A Book is an Item, and still a Box<Book> is not a Box<Item>.', 'Sin el comodín, Box<Item> quiere decir exactamente ese. Un Book es un Item, y aun así un Box<Book> no es un Box<Item>.', { mark: ['#Book', '#Item'] }),
                M('If it were allowed, a Map could be put in through box, and books would find a Map in a box meant for Book. The compiler stops it in line 5.', 'Si se pudiera, por box entraría un Map, y books se encontraría un Map en una caja de Book. El compilador lo frena en la línea 5.', { mark: ['#Map', 'line', 'out'] }),
              ],
            },
          },
        },
      ],
    },
  };
})();


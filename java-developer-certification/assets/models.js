/* The models: one per lesson, named by the lesson in assets/curriculum.js. A model of memory is
   data: its three scenes, each with the program whose recording it draws (models/NN/Name.java,
   recorded into assets/traces/NN.js). A scene can have a control: a choice between that program
   and variants of it, each with its own recording and its own beats, written here in stories.
   A beat is M(en, es, moves), as in curriculum.js: after, calling, start or end choose the step of
   the recording, and mark and at name what to point at by its path (pages, book.pages, book->,
   nums[1], grid[1][2], @2, line, out, code, stack, heap, pool, cache, lost). show names what the
   lesson adds to the drawing: pool, cache, returned, lost, classes, layers, labels, unwind, lambdas,
   and panel, what is drawn beside memory: tape, ladder, block, time, rulers, flow, turns, birth,
   gate, fences, record, filter, dispatch, override, told, tree, cast, funnel, planes, through,
   unwind, risks, ways, closing, levels, shape, pieces, pipe, nested, sent, disk, bundles, graph or
   made. step: n chooses a step by its number: the command n of a program that is a folder. A scene with a show of its own does
   not use the one of the lesson, and asks gives a show to a question. In a scene with a tape,
   eval: k shows a line half run, with k parts of its expression evaluated; in one with a throw,
   falls: k shows it with k frames left behind; #name marks a part of the panel. assets/memory.js draws them and reads the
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
      asks: { 'control/25/c2': { panel: 'dispatch' } },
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
    unwinding: {
      show: { unwind: true, panel: 'unwind' },
      asks: { 'control/29/c2': { panel: 'risks' } },
      scenes: [
        {
          program: '29/Falling',
          control: {
            key: 'catch',
            label: B('The catch is in', 'El catch está en'),
            options: [['29/Falling', 'main', 'main'], ['29/FallingLend', 'lend()', 'lend()'], ['29/FallingNone', 'no method', 'ningún lado']],
            stories: {
              '29/FallingLend': [
                M('The try is in lend this time. check has no catch, so its frame goes away. The next one down is lend, and it does have one.', 'Esta vez el try está en lend. check no tiene catch, así que su marco se va. El que sigue es lend, y tiene uno.', { after: 15, falls: 1, mark: ['#check', '#lend'] }),
                M('lend stays on the stack, and e receives the arrow. Line 9 was left out: nobody goes back to it.', 'lend se queda en la pila, y e recibe la flecha. La línea 9 quedó afuera: nadie vuelve a ella.', { after: 10, mark: ['e', 'e->', '#result'] }),
                M('main never hears about it. For main, line 3 was a call that ended well, and line 4 prints open.', 'main ni se entera. Para main, la línea 3 fue una llamada que terminó bien, y la línea 4 imprime open.', { after: 4, mark: ['out'] }),
              ],
              '29/FallingNone': [
                M('There is no try anywhere. check and lend are gone, and main is the last one left to ask.', 'No hay un try en ningún lado. check y lend ya no están, y main es el último al que preguntarle.', { after: 11, falls: 2, mark: ['#check', '#lend', '#main'] }),
                M('main has no catch either. With no frames left, the thread ends, and the class and the message of the exception are printed. Nobody got to print open.', 'main tampoco tiene un catch. Sin marcos, el hilo termina, y se imprimen la clase y el mensaje de la excepción. Nadie llegó a imprimir open.', { after: 11, falls: 3, mark: ['#result', 'out'] }),
              ],
            },
          },
        },
        {
          program: '29/Checked',
          show: { panel: 'risks' },
          control: {
            key: 'change',
            label: B('Change', 'Cambiá'),
            options: [['29/Checked', 'nothing', 'nada'], ['29/CheckedMute', 'no throws', 'sin throws'], ['29/CheckedNever', 'no throw', 'sin throw'], ['29/CheckedRuntime', 'its parent', 'su padre']],
            stories: {
              '29/CheckedMute': [
                M('lend no longer says throws LateException, and it has no catch either.', 'lend ya no dice throws LateException, y tampoco tiene un catch.', { mark: ['#lend', 'line'] }),
                M('It is checked, so somebody has to answer. The compiler wants one or the other: caught, or declared to be thrown.', 'Es verificada, así que alguien tiene que responder. El compilador pide una de las dos cosas: caught, o declared to be thrown.', { mark: ['#kind', '#result', 'out'] }),
              ],
              '29/CheckedNever': [
                M('Now nothing in the try can throw a LateException, and the catch is still waiting for one.', 'Ahora nada del try puede tirar una LateException, y el catch la sigue esperando.', { mark: ['#catch', 'line'] }),
                M('For a checked exception that is an error: the compiler knows every line that could throw it, and there is none.', 'Con una excepción verificada eso es un error: el compilador conoce todas las líneas que la podrían tirar, y no hay ninguna.', { mark: ['#result', 'out'] }),
                M('With catch (Exception e) it would compile: under Exception there are unchecked ones too, and those can come from anywhere.', 'Con catch (Exception e) compilaría: debajo de Exception también hay no verificadas, y esas pueden venir de cualquier lado.', { mark: ['#Exception'] }),
              ],
              '29/CheckedRuntime': [
                M('LateException now extends RuntimeException. That single word makes it unchecked.', 'LateException ahora extiende RuntimeException. Esa sola palabra la hace no verificada.', { start: true, mark: ['#RuntimeException', '#LateException', '#kind'] }),
                M('There is no catch and no throws, and the compiler did not mind. The program runs.', 'No hay ni catch ni throws, y el compilador no los pidió. Corrió.', { calling: 3, mark: ['#lend', '#result'] }),
                M('But unchecked does not mean harmless: line 8 throws it, nobody catches it, and the program ends.', 'Pero no verificada no quiere decir inofensiva: la línea 8 la tira, nadie la captura, y el programa termina.', { end: true, falls: 2, mark: ['line', 'out'] }),
              ],
            },
          },
        },
        {
          program: '29/Carries',
          show: { unwind: true },
          control: {
            key: 'type',
            label: B('Line 5', 'La línea 5'),
            options: [['29/Carries', 'Late e', 'Late e'], ['29/CarriesParent', 'RuntimeException e', 'RuntimeException e']],
            stories: {
              '29/CarriesParent': [
                M('A catch accepts its type and everything under it: a RuntimeException e would take a Late just as well.', 'Un catch acepta su tipo y todo lo que está debajo: un RuntimeException e también se quedaría con una Late.', { mark: ['code'] }),
                M('What changes is what you can ask for through e. A RuntimeException has getMessage() but no days: line 7 does not compile, even though the object would have that field.', 'Lo que cambia es lo que se puede pedir por e. Una RuntimeException tiene getMessage(), y no tiene days: la línea 7 no compila, aunque el objeto lo tendría.', { mark: ['line', 'out'] }),
              ],
            },
          },
        },
      ],
    },
    'three-ways': {
      show: { unwind: true, panel: 'ways' },
      asks: { 'control/30/c2': { unwind: true } },
      scenes: [
        {
          program: '30/Ways',
          control: {
            key: 'text',
            label: B('read of', 'read de'),
            options: [['30/Ways', '"31"', '"31"'], ['30/WaysCaught', '"x"', '"x"'], ['30/WaysNot', '"0"', '"0"']],
            stories: {
              '30/WaysCaught': [
                M('"x" is not a number: parseInt throws a NumberFormatException. The block ends there, and line 9 does not run.', '"x" no es un número: parseInt tira una NumberFormatException. El bloque termina ahí, y la línea 9 no corre.', { after: 8, mark: ['#try', 'line'] }),
                M('The catch is for that type, so it takes it. e has the arrow, and the exception is no longer on its way.', 'El catch es de ese tipo, así que se la queda. e tiene la flecha, y la excepción ya no está en camino.', { after: 10, mark: ['#10', 'e', 'e->'] }),
                M('Then the finally, and after it line 15, as if nothing had happened. A caught exception is over.', 'Después el finally, y después la línea 15, como si nada. Una excepción capturada se terminó.', { after: 15, mark: ['#finally', 'out'] }),
              ],
              '30/WaysNot': [
                M('"0" is a number, and dividing by it throws an ArithmeticException. The only catch is for another type.', '"0" es un número, y dividir por él tira una ArithmeticException. El único catch es de otro tipo.', { after: 8, mark: ['#try', '#10'] }),
                M('The exception wants to leave the method. Before it does, the finally runs: line 13 prints read.', 'La excepción quiere salir del método. Antes de que salga corre el finally: la línea 13 imprime read.', { after: 13, mark: ['#finally', 'out'] }),
                M('Then it goes on its way. Line 15 is never reached, and nobody catches it: the program ends.', 'Después sigue su camino. A la línea 15 no se llega nunca, y nadie la captura: el programa termina.', { end: true, falls: 2, mark: ['#result', 'out'] }),
              ],
            },
          },
        },
        {
          program: '30/Order',
          control: {
            key: 'order',
            label: B('Order', 'Orden'),
            options: [['30/Order', 'child first', 'primero el hijo'], ['30/OrderWide', 'parent first', 'primero el padre'], ['30/OrderMulti', 'A | B', 'A | B'], ['30/OrderBoth', 'child | parent', 'hijo | padre']],
            stories: {
              '30/OrderWide': [
                M('RuntimeException is on top now. A NullPointerException is one, so the first catch would always take it.', 'Ahora RuntimeException está arriba. Una NullPointerException es una de ellas, así que se la quedaría el primer catch, siempre.', { mark: ['#5', '#7'] }),
                M('Nothing could ever reach the second one. The compiler says so: has already been caught. The specific type goes first.', 'Al segundo no podría llegar nada. El compilador lo dice: has already been caught. El tipo específico va primero.', { mark: ['#result', 'line', 'out'] }),
              ],
              '30/OrderMulti': [
                M('One catch for two types, joined with |. Either of them ends up here.', 'Un solo catch para dos tipos, unidos con |. Cualquiera de los dos entra acá.', { after: 5, mark: ['#5', 'e'] }),
                M('Look at the type of e in the frame: RuntimeException, what the two have in common. And e is final: it cannot be given another value.', 'Mirá el tipo de e en el marco: RuntimeException, lo que los dos tienen en común. Y e es final: no se le puede dar otro valor.', { after: 5, mark: ['e'] }),
                M('It prints one of two.', 'Imprime one of two.', { after: 7, mark: ['out'] }),
              ],
              '30/OrderBoth': [
                M('NullPointerException is already a RuntimeException. Naming both adds nothing.', 'NullPointerException ya es una RuntimeException. Nombrar las dos no agrega nada.', { mark: ['#5'] }),
                M('The compiler does not let it through: the types of a multi-catch cannot be parent and child.', 'El compilador no lo deja pasar: los tipos de un multi-catch no pueden ser padre e hijo.', { mark: ['#result', 'line', 'out'] }),
              ],
            },
          },
        },
        {
          program: '30/Returned',
          control: {
            key: 'finally',
            label: B('Change', 'Cambiá'),
            options: [['30/Returned', 'nothing', 'nada'], ['30/ReturnedTwice', 'finally returns', 'finally devuelve'], ['30/ReturnedLost', 'and try throws', 'y try tira']],
            stories: {
              '30/ReturnedTwice': [
                M('The try has its 21 ready, and the finally begins.', 'El try tiene su 21 listo, y empieza el finally.', { after: 8, mark: ['#try'] }),
                M('But now the finally has a return of its own. It ends the method there, with 0, and the 21 is thrown away.', 'Pero ahora el finally tiene un return propio. Termina el método ahí, con 0, y el 21 se descarta.', { after: 11, mark: ['#finally', '#try', '#result'] }),
                M('It prints 0. It compiles, and it is hardly ever what anyone meant.', 'Imprime 0. Compila, y casi nadie lo quiere así.', { after: 3, mark: ['out'] }),
              ],
              '30/ReturnedLost': [
                M('The try throws, and there is no catch: the exception has to leave the method. First, the finally.', 'El try tira, y no hay catch: la excepción tiene que salir del método. Primero, el finally.', { after: [8, 2], mark: ['#try', '@1'] }),
                M('The finally returns 0. The method ends normally, with a value, and by now nobody can tell that something went wrong.', 'El finally devuelve 0. El método termina normalmente, con un valor, y ya nadie sabe que algo salió mal.', { after: 11, mark: ['#finally', '#result', '@1'] }),
                M('main prints 0. The exception was lost, and nothing says so: this is why a finally should not return.', 'main imprime 0. La excepción se perdió, y nada lo avisa: por eso un finally no debería devolver nada.', { after: 3, mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    'closing-resources': {
      show: { unwind: true, panel: 'closing' },
      asks: { 'control/31/c1': { unwind: true } },
      scenes: [
        {
          program: '31/Closing',
          control: {
            key: 'where',
            label: B('The shelves', 'Los estantes'),
            options: [['31/Closing', 'a, then b', 'a, después b'], ['31/ClosingBefore', 'from before', 'de antes'], ['31/ClosingNull', 'b = null', 'b = null']],
            stories: {
              '31/ClosingBefore': [
                M('The two shelves already existed. The try only names them, and in another order: first b, then a.', 'Los dos estantes ya existían. El try solo los nombra, y en otro orden: primero b, después a.', { after: 6, mark: ['a', 'b', '#a', '#b'] }),
                M('What counts is the order inside the parentheses: a is the last one there, so it is closed first.', 'Lo que cuenta es el orden adentro de los paréntesis: a es el último de ahí, así que se cierra primero.', { after: 15, mark: ['#a', '#result', 'out'] }),
                M('After the try the variables are still there, with their arrows to two closed shelves. For this they have to be final, or never change.', 'Después del try las variables siguen ahí, con sus flechas a dos estantes cerrados. Para esto tienen que ser final, o no cambiar nunca.', { after: 8, mark: ['a', 'b', 'out'] }),
              ],
              '31/ClosingNull': [
                M('b is null: there is no object. It is allowed.', 'b es null: no hay ningún objeto. Está permitido.', { after: 4, mark: ['b', '#b'] }),
                M('When closing, a null is skipped. There is no NullPointerException.', 'Al cerrar, un null se saltea. No hay NullPointerException.', { after: 14, mark: ['#b', '#a', 'out'] }),
              ],
            },
          },
        },
        {
          program: '31/Body',
          control: {
            key: 'change',
            label: B('Change', 'Cambiá'),
            options: [['31/Body', 'nothing', 'nada'], ['31/BodyUses', 'a in the catch', 'a en el catch'], ['31/BodyPlain', 'plain class', 'clase común']],
            stories: {
              '31/BodyUses': [
                M('Line 7 wants to use a in the catch. By then both shelves are closed.', 'La línea 7 quiere usar a en el catch. Para entonces los dos estantes están cerrados.', { mark: ['line', '#a', '#b'] }),
                M('And the compiler does not even know the name: a exists inside the try, and nowhere else. cannot find symbol.', 'Y el compilador ni conoce el nombre: a existe adentro del try, y en ningún otro lado. cannot find symbol.', { mark: ['#result', 'out'] }),
              ],
              '31/BodyPlain': [
                M('Shelf still has a close() method, but it no longer says implements AutoCloseable.', 'Shelf sigue teniendo un método close(), pero ya no dice implements AutoCloseable.', { mark: ['#a', '#b'] }),
                M('Having the method is not enough: try-with-resources only accepts an AutoCloseable.', 'Con tener el método no alcanza. try-with-resources acepta solo un tipo que sea un AutoCloseable.', { mark: ['#result', 'line', 'out'] }),
              ],
            },
          },
        },
        {
          program: '31/Suppressed',
          control: {
            key: 'fails',
            label: B('It fails', 'Falla'),
            options: [['31/Suppressed', 'twice', 'dos veces'], ['31/SuppressedOnly', 'on closing', 'al cerrar'], ['31/SuppressedOld', 'by hand', 'a mano']],
            stories: {
              '31/SuppressedOnly': [
                M('The block runs well this time, and prints lend. The one that fails is close().', 'Esta vez el bloque corre bien, e imprime lend. El que falla es close().', { after: 14, mark: ['#a', '@2'] }),
                M('There was no other exception, so this is the one that gets out. The catch gets it like any other, with nothing suppressed.', 'No había otra excepción, así que la que sale es esta. El catch la recibe como a cualquier otra, sin ninguna suprimida.', { after: 5, mark: ['e', 'e->', '#result'] }),
                M('It prints stuck 0.', 'Imprime stuck 0.', { after: [6, 2], mark: ['out'] }),
              ],
              '31/SuppressedOld': [
                M('The old way: a finally that calls close(). The block has thrown torn, and the finally has to run before the exception leaves.', 'La forma vieja: un try con un finally que llama a close(). El bloque tiró torn, y el finally tiene que correr antes de que salga.', { calling: 7, mark: ['#torn', '@2'] }),
                M('close() throws too. The new exception takes the place of the first one, and no record is kept of the first one.', 'close() también tira. La excepción nueva ocupa el lugar de la primera, y de la primera no toma nota nadie.', { after: 13, mark: ['#torn', '#stuck', '#result'] }),
                M('The program ends saying stuck. What really went wrong, the torn page, was lost.', 'El programa termina diciendo stuck. Lo que de verdad salió mal, la página rota, se perdió.', { end: true, falls: 2, mark: ['out', '#torn'] }),
              ],
            },
          },
        },
      ],
    },
    'two-gates': {
      show: { panel: 'levels' },
      asks: { 'control/32/c1': {} },
      scenes: [
        {
          program: '32/Threshold',
          control: {
            key: 'level',
            label: B('Level', 'Nivel'),
            options: [['32/Threshold', 'WARNING', 'WARNING'], ['32/ThresholdNone', 'none', 'ninguno'], ['32/ThresholdOff', 'OFF', 'OFF']],
            stories: {
              '32/ThresholdNone': [
                M('Nobody gave lib a level: its own is null. So it uses that of its parent, the root logger, which is INFO.', 'Nadie le dio un nivel a lib: el suyo es null. Entonces usa el de su padre, el logger raíz, que es INFO.', { after: 6, mark: ['#logger'] }),
                M('So lent comes out: INFO is exactly the level, and that is enough.', 'Así que lent sale: INFO es justo el nivel, y con eso alcanza.', { after: 15, mark: ['#logger', '#handler', 'out'] }),
                M('FINE is below. The message goes nowhere, and so will every fine() until somebody lowers the level.', 'FINE está más abajo. Se queda adentro, y eso le pasa a todo fine() hasta que alguien baja el nivel.', { after: 8, mark: ['#logger', '#result'] }),
              ],
              '32/ThresholdOff': [
                M('OFF is above every level: the gate is closed from top to bottom.', 'OFF está por encima de todos los niveles: la puerta está cerrada de arriba abajo.', { after: 7, mark: ['#logger'] }),
                M('Not even SEVERE gets through. The other end is ALL, which lets everything in.', 'Ni SEVERE pasa. El otro extremo es ALL, que deja entrar todo.', { after: 9, mark: ['#logger', '#result'] }),
              ],
            },
          },
        },
        {
          program: '32/Second',
          control: {
            key: 'fine',
            label: B('FINE for', 'FINE para'),
            options: [['32/Second', 'the logger', 'el logger'], ['32/SecondFine', 'both', 'los dos'], ['32/SecondOnly', 'the handler', 'el manejador']],
            stories: {
              '32/SecondFine': [
                M('Now line 8 lowers the level of screen as well: its gate is open down to FINE.', 'Ahora la línea 8 baja también el nivel de screen: su puerta está abierta hasta FINE.', { after: 8, mark: ['#handler'] }),
                M('The message gets through both gates, and 21 days comes out.', 'El mensaje pasa por las dos puertas, y sale 21 days.', { after: 15, mark: ['#logger', '#handler', 'out'] }),
                M('The handler of the root logger did not print it: it is still at INFO. Each handler decides for itself.', 'El manejador del logger raíz no lo imprimió: sigue en INFO. Cada manejador decide lo suyo.', { after: 16, mark: ['#handler2', '#result'] }),
              ],
              '32/SecondOnly': [
                M('The handler is open down to FINE, and the logger was left as it was: it inherits INFO from the root.', 'El manejador está abierto hasta FINE, y el logger quedó como estaba: toma INFO de la raíz.', { after: 8, mark: ['#logger', '#handler'] }),
                M('The message stops at the first gate. The handler does not even hear about it: no call to publish.', 'El mensaje se queda en la primera puerta. El manejador ni se entera: no hay llamada a publish.', { after: 9, mark: ['#logger', '#result'] }),
              ],
            },
          },
        },
        {
          program: '32/Child',
          control: {
            key: 'web',
            label: B('web has', 'web tiene'),
            options: [['32/Child', 'nothing', 'nada'], ['32/ChildOwn', 'a level', 'un nivel'], ['32/ChildTwice', 'a handler', 'un manejador']],
            stories: {
              '32/ChildOwn': [
                M('Line 9 gives web a level of its own, INFO, below that of its parent.', 'La línea 9 le da a web un nivel propio, INFO, más bajo que el de su padre.', { after: 9, mark: ['#logger', 'web'] }),
                M('The message lent passes the gate of web, and goes straight to the handler of lib. The level of lib, WARNING, was not looked at again.', 'El mensaje lent pasa la puerta de web, y va directo al manejador de lib. El nivel de lib, WARNING, no se volvió a mirar.', { after: 15, mark: ['#handler', '#result', 'out'] }),
              ],
              '32/ChildTwice': [
                M('web gets a handler of its own, and it still uses its parent\'s.', 'web recibe un manejador propio, y sigue usando el de su padre.', { after: 9, mark: ['#handler', '#handler2'] }),
                M('One message, two handlers: late is printed twice. To avoid it, web would need setUseParentHandlers(false).', 'Un mensaje, dos manejadores: late se imprime dos veces. Para evitarlo, web necesitaría setUseParentHandlers(false).', { after: [16, 2], mark: ['#result', 'out'] }),
              ],
            },
          },
        },
      ],
    },
    'lambda-object': {
      show: { lambdas: true },
      asks: { 'control/33/c2': { lambdas: true, panel: 'shape' } },
      scenes: [
        {
          program: '33/Later',
          control: {
            key: 'task',
            label: B('task', 'task'),
            options: [['33/Later', 'a lambda', 'una lambda'], ['33/LaterNever', 'never called', 'nadie la llama'], ['33/LaterClass', 'anonymous class', 'clase anónima']],
            stories: {
              '33/LaterNever': [
                M('The object is created all the same, with its body kept for later.', 'El objeto se crea igual, con su cuerpo guardado para después.', { after: 3, mark: ['task', 'task->'] }),
                M('Nobody calls run(), and the program ends without printing lent. A body that nobody calls does nothing.', 'Nadie llama a run(), y el programa termina sin imprimir lent. Un cuerpo que nadie llama no hace nada.', { end: true, mark: ['out'] }),
              ],
              '33/LaterClass': [
                M('The same thing with an anonymous class: an object that implements Runnable, and a method that waits.', 'Lo mismo con una clase anónima: un objeto que implementa Runnable, y un método que espera.', { after: [3, 2], mark: ['task', 'task->'] }),
                M('Look at the frame of run: it has a this, which is the object itself. A lambda has no this of its own.', 'Mirá el marco de run: tiene un this, el propio objeto. Una lambda no tiene un this propio.', { calling: 9, mark: ['this', 'stack'] }),
                M('What it prints is the same.', 'Lo que imprime es lo mismo.', { end: true, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '33/Capture',
          control: {
            key: 'days',
            label: B('days', 'days'),
            options: [['33/Capture', 'does not change', 'no cambia'], ['33/CaptureChange', 'changes', 'cambia'], ['33/CaptureField', 'is static', 'es static']],
            stories: {
              '33/CaptureChange': [
                M('Line 8 gives days another value. Which one would the lambda have, 21 or 14?', 'La línea 8 le da otro valor a days. ¿Cuál tendría la lambda, 21 o 14?', { mark: ['code'] }),
                M('The compiler does not let the question arise: a local variable that a lambda captures has to be final, or never change after its first value.', 'El compilador no deja que exista la pregunta: una variable local que una lambda captura tiene que ser final, o no cambiar después de su primer valor.', { mark: ['line', 'out'] }),
              ],
              '33/CaptureField': [
                M('Now days belongs to the class. The lambda copied book, and nothing else: there is no box for days in it.', 'Ahora days es de la clase. La lambda copió book, y nada más: adentro no hay una caja para days.', { after: 5, mark: ['task->', 'task.book', 'days'] }),
                M('Line 8 changes the field. That is allowed: a field is not captured, it is read when the body runs.', 'La línea 8 cambia el campo. Eso está permitido: un campo no se captura, se lee cuando corre el cuerpo.', { after: 8, mark: ['days'] }),
                M('It prints 14 310.', 'Imprime 14 310.', { after: 6, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '33/Shape',
          show: { lambdas: true, panel: 'shape' },
          control: {
            key: 'rule',
            label: B('rule', 'rule'),
            options: [['33/Shape', 'b -> …', 'b -> …'], ['33/ShapeParams', '() -> …', '() -> …'], ['33/ShapeVar', 'var', 'var'], ['33/ShapeThrows', 'it throws', 'tira']],
            stories: {
              '33/ShapeParams': [
                M('ok receives a Book, and this lambda receives nothing. What comes out would be fine: a boolean.', 'ok recibe un Book, y esta lambda no recibe nada. Lo que sale estaría bien: un boolean.', { mark: ['#in', '#out'] }),
                M('You may not need the parameter, but it has to be there. incompatible parameter types in lambda expression.', 'Que el parámetro no haga falta no es excusa: tiene que estar. incompatible parameter types in lambda expression.', { mark: ['#result', 'out'] }),
              ],
              '33/ShapeVar': [
                M('var takes the type of what is on its right. And a lambda, by itself, has none: it could be for any interface with this shape.', 'var toma el tipo de lo que tiene a la derecha. Y una lambda, sola, no tiene ninguno: podría ser para cualquier interfaz con esta forma.', { mark: ['#target', '#lambda'] }),
                M('Each one is waiting for the other. lambda expression needs an explicit target-type.', 'Cada uno espera al otro. lambda expression needs an explicit target-type.', { mark: ['line', 'out'] }),
              ],
              '33/ShapeThrows': [
                M('What goes in and what comes out are right. But thick can throw Exception, a checked one.', 'Lo que entra y lo que sale están bien. Pero thick puede tirar Exception, una verificada.', { mark: ['#in', '#out', '#throws'] }),
                M('Whoever calls ok does not expect it: ok declares nothing. The body has to catch it, or the interface has to declare it.', 'Quien llama a ok no la espera: ok no declara nada. La tiene que capturar el cuerpo, o la tiene que declarar la interfaz.', { mark: ['#result', 'line', 'out'] }),
              ],
            },
          },
        },
      ],
    },
    'function-shapes': {
      show: { lambdas: true, panel: 'shape' },
      asks: { 'control/34/c1': { lambdas: true, panel: 'pipe' } },
      scenes: [
        { program: '34/Families', show: { lambdas: true, panel: 'pieces' } },
        {
          program: '34/Compose',
          show: { lambdas: true, panel: 'pipe' },
          control: {
            key: 'both',
            label: B('both', 'both'),
            options: [['34/Compose', 'andThen', 'andThen'], ['34/ComposeBefore', 'compose', 'compose'], ['34/ComposeFit', 'it does not fit', 'no encaja']],
            stories: {
              '34/ComposeBefore': [
                M('twice.compose(add) turns the order around: what is inside the parentheses runs first.', 'twice.compose(add) da vuelta el orden: lo que está adentro del paréntesis corre primero.', { after: 10, mark: ['#text', '#add', '#twice'] }),
                M('add receives the 14 and hands over 21.', 'add recibe el 14 y pasa 21.', { after: 8, mark: ['#in', '#add', '#middle'] }),
                M('twice makes it 42. With the same two functions, andThen gave 35.', 'twice lo hace 42. Con las mismas dos funciones, andThen dio 35.', { after: 11, mark: ['#out', 'out'] }),
              ],
              '34/ComposeFit': [
                M('text gives a String, and add wants an Integer. The two pieces do not connect.', 'text da un String, y add quiere un Integer. Las dos piezas no se unen.', { mark: ['#text', '#middle', '#add'] }),
                M('The compiler is the one to notice: andThen cannot be applied to this function. text.compose(add) would fit, and give 21 days.', 'El que se da cuenta es el compilador: andThen no se puede aplicar a esta función. text.compose(add) encajaría, y daría 21 days.', { mark: ['#result', 'line', 'out'] }),
              ],
            },
          },
        },
        {
          program: '34/Unbound',
          control: {
            key: 'kind',
            label: B('f', 'f'),
            options: [['34/Unbound', 'Book::pages', 'Book::pages'], ['34/Bound', 'dune::pages', 'dune::pages'], ['34/Static', 'Book::half', 'Book::half'], ['34/Maker', 'Book::new', 'Book::new']],
            stories: {
              '34/Bound': [
                M('On the left there is an object, not a class. f already has its book: look at the arrow inside it.', 'A la izquierda hay un objeto, no una clase. f ya tiene su libro: mirá la flecha que lleva adentro.', { after: 7, mark: ['f->', 'f.dune', '#lambda'] }),
                M('So nothing needs to go in. It is a Supplier, and get() asks that book for its pages.', 'Así que no hace falta que entre nada. Es un Supplier, y get() le pide sus páginas a ese libro.', { calling: 8, mark: ['#in', '#target', 'this'] }),
              ],
              '34/Static': [
                M('half is static: there is no object to ask. What goes in is its argument.', 'half es static: no hay un objeto al que pedirle nada. Lo que entra es su argumento.', { after: 6, mark: ['#lambda', '#in'] }),
                M('It is written like Book::pages, and the compiler tells them apart by looking at the method. It prints 155.', 'Se escribe igual que Book::pages, y el compilador los distingue mirando el método. Imprime 155.', { after: 8, mark: ['#result', 'out'] }),
              ],
              '34/Maker': [
                M('Book::new is the constructor. What goes in is what the constructor receives, and what comes out is the new object.', 'Book::new es el constructor. Lo que entra es lo que recibe el constructor, y lo que sale es el objeto nuevo.', { after: 5, mark: ['#lambda', '#in', '#out'] }),
                M('Until then there was no book. Line 7 calls apply, and now there is one.', 'Hasta ahí no había ningún libro. La línea 7 llama a apply, y ahora hay uno.', { after: 7, mark: ['dune', 'dune->'] }),
              ],
            },
          },
        },
      ],
    },
    // 35 Lists
    'inner-array': {
      show: { inside: true },
      scenes: [
        {
          program: '35/Grows',
          control: {
            key: 'room',
            label: B('new ArrayList', 'new ArrayList'),
            options: [['35/Grows', '(3)', '(3)'], ['35/GrowsEmpty', '()', '()']],
            stories: {
              '35/GrowsEmpty': [
                M('With no number, the documentation speaks of an initial capacity of ten. This JDK has not made those boxes yet: its array has 0.', 'Sin un número, la documentación habla de una capacidad inicial de diez. Este JDK todavía no hizo esas cajas: su arreglo tiene 0.', { after: 5, mark: ['days.size'] }),
                M('The first add makes the ten of them, and takes one.', 'El primer add hace las diez, y ocupa una.', { after: 6, mark: ['days[0]', 'days.size'] }),
                M('The rest is as before, and this array never had to be replaced: there was always room.', 'Lo demás es igual que antes, y a este arreglo no hubo que cambiarlo por otro: siempre hubo lugar.', { after: 10, mark: ['days.size', 'days->'] }),
              ],
            },
          },
        },
        {
          program: '35/Removes',
          control: {
            key: 'what',
            label: B('remove', 'remove'),
            options: [['35/Removes', '1', '1'], ['35/RemovesValue', 'Integer.valueOf(1)', 'Integer.valueOf(1)'], ['35/RemovesOut', '3', '3']],
            stories: {
              '35/RemovesValue': [
                M('An Integer is an object, so this is the other method: it looks for the first element equal to 1 and removes it.', 'Un Integer es un objeto, así que este es el otro método: busca el primer elemento igual a 1 y lo saca.', { after: 9, mark: ['days[0]', 'days.size'] }),
                M('There is no 9. Nothing leaves, and there is no exception: this remove answers false.', 'No hay ningún 9. No se va nada, y no hay excepción: este remove contesta false.', { after: 10, mark: ['days->', 'line'] }),
                M('It prints [3, 2]. With the index, it was the 3 that left.', 'Imprime [3, 2]. Con el índice, el que se iba era el 3.', { after: 11, mark: ['out'] }),
              ],
              '35/RemovesOut': [
                M('The indexes go from 0 to 2. There is an element 3, but nobody is asking for it.', 'Los índices van de 0 a 2. Hay un elemento 3, pero nadie está preguntando por él.', { after: 8, mark: ['days[1]'] }),
                M('remove(3) asks for index 3: IndexOutOfBoundsException.', 'remove(3) pide el índice 3: IndexOutOfBoundsException.', { after: 9, mark: ['line', 'out'] }),
              ],
            },
          },
        },
        {
          program: '35/View',
          control: {
            key: 'list',
            label: B('list', 'list'),
            options: [['35/View', 'asList', 'asList'], ['35/ViewPart', 'subList', 'subList'], ['35/ViewCopy', 'new ArrayList', 'new ArrayList'], ['35/ViewFixed', 'List.of', 'List.of']],
            stories: {
              '35/ViewPart': [
                M('subList(1, 3) is a view too, of a list this time: it sees boxes 1 and 2. Box 3 does not count.', 'subList(1, 3) también es una vista, esta vez de una lista: ve las cajas 1 y 2. La 3 no entra.', { after: 8, mark: ['list->', 'names[1]', 'names[2]'] }),
                M('Box 0 of the view is box 1 of names.', 'La caja 0 de la vista es la caja 1 de names.', { after: 9, mark: ['list[0]'] }),
                M('What it looks at can grow, so this view does accept add. The element goes into names, and the view now sees 3 boxes.', 'Lo que mira puede crecer, así que esta vista sí acepta add. El elemento entra en names, y la vista ahora ve 3 cajas.', { after: 11, mark: ['names[3]', 'list->'] }),
              ],
              '35/ViewCopy': [
                M('new ArrayList copies what is in the boxes into an array of its own. Three arrows are copied; no String is.', 'new ArrayList copia lo que hay en las cajas a un arreglo propio. Se copian tres flechas; ningún String.', { after: 8, mark: ['list->', 'names->'] }),
                M('From here on, each one goes its own way: names[0] is still Emma.', 'Desde acá, cada uno va por su lado: names[0] sigue siendo Emma.', { after: 10, mark: ['names[0]', 'list[0]', 'out'] }),
                M('And add works: this array does belong to the list.', 'Y add funciona: este arreglo sí es de la lista.', { after: 11, mark: ['list[3]', 'list.size'] }),
              ],
              '35/ViewFixed': [
                M('List.of copies too. Its list has 3 boxes, and it will never have others.', 'List.of también copia. Su lista tiene 3 cajas, y no va a tener otras.', { after: 7, mark: ['list->'] }),
                M('The array changes, and the list does not notice.', 'El arreglo cambia, y la lista no se entera.', { after: 8, mark: ['names[1]', 'list[1]'] }),
                M('set is a change as well: UnsupportedOperationException.', 'set también es un cambio: UnsupportedOperationException.', { after: 10, mark: ['line', 'out'] }),
              ],
            },
          },
        },
      ],
    },
    // 36 Sets and maps
    buckets: {
      show: { inside: true },
      scenes: [
        {
          program: '36/Buckets',
          control: {
            key: 'key',
            label: B('Key has', 'Key tiene'),
            options: [['36/Buckets', 'both methods', 'los dos métodos'], ['36/BucketsNoEquals', 'no equals', 'sin equals'], ['36/BucketsOne', 'hashCode 1', 'hashCode 1']],
            stories: {
              '36/BucketsNoEquals': [
                M('The first two are the same as before: both in bucket 5.', 'Las dos primeras son iguales que antes: las dos en la cubeta 5.', { after: 6, mark: ['m[5]'] }),
                M('The third one lands there too. With no equals of its own, the one of Object answers, and it only accepts the very same object: this is another one.', 'La tercera también cae ahí. Sin un equals propio contesta el de Object, y ese solo acepta el mismísimo objeto: este es otro.', { after: 7, mark: ['m[5]', 'm.size'] }),
                M('Size 3. There are two keys with a 5, and no way to get to their values without the same object in hand.', 'Tamaño 3. Hay dos claves con un 5, y no hay forma de llegar a sus valores sin tener el mismo objeto a mano.', { end: true, mark: ['m.size'] }),
              ],
              '36/BucketsOne': [
                M('Every key answers 1, so all of them go to the same bucket. The contract allows it: different objects can have the same hashCode.', 'Todas las claves contestan 1, así que van todas a la misma cubeta. El contrato lo permite: objetos distintos pueden tener el mismo hashCode.', { after: 6, mark: ['m[1]'] }),
                M('equals still tells them apart, and the map is right: size 2. But the more keys share a bucket, the more there is to look through.', 'equals las sigue distinguiendo, y el mapa está bien: tamaño 2. Pero cuantas más claves comparten una cubeta, más hay que buscar.', { after: 7, mark: ['m[1]', 'm.size'] }),
              ],
            },
          },
        },
        {
          program: '36/Lost',
          control: {
            key: 'then',
            label: B('It changes', 'Cambia'),
            options: [['36/Lost', 'n', 'n'], ['36/LostTwice', 'n, and add', 'n, y add'], ['36/LostNot', 'days', 'days']],
            stories: {
              '36/LostTwice': [
                M('The object is in bucket 5, and its hashCode is already 7.', 'El objeto está en la cubeta 5, y su hashCode ya es 7.', { after: 7, mark: ['k.n', 'set[5]'] }),
                M('add looks in bucket 7, does not find it, and puts it there: true. A set with the same object twice.', 'add busca en la cubeta 7, no lo encuentra, y lo pone ahí: true. Un conjunto con el mismo objeto dos veces.', { after: 8, mark: ['set[5]', 'set[7]', 'set.size'] }),
              ],
              '36/LostNot': [
                M('This time days changes. Neither hashCode nor equals look at it.', 'Esta vez cambia days. Ni hashCode ni equals lo miran.', { after: 7, mark: ['k.days'] }),
                M('The hashCode is still 5, and in bucket 5 there it is: true.', 'El hashCode sigue siendo 5, y en la cubeta 5 está: true.', { after: 8, mark: ['set[5]', 'out'] }),
              ],
            },
          },
        },
        {
          program: '36/Order',
          control: {
            key: 'map',
            label: B('new', 'new'),
            options: [['36/Order', 'HashMap', 'HashMap'], ['36/OrderLinked', 'LinkedHashMap', 'LinkedHashMap'], ['36/OrderTree', 'TreeMap', 'TreeMap']],
            stories: {
              '36/OrderLinked': [
                M('The same buckets, and something else: the entries are linked in the order in which they went in.', 'Las mismas cubetas, y algo más: las entradas están enlazadas en el orden en que entraron.', { after: 9, mark: ['m->'] }),
                M('Dune gets another value, and keeps its place: the key had already gone in.', 'Dune recibe otro valor, y conserva su lugar: la clave ya había entrado.', { after: 10, mark: ['m[8]'] }),
                M('It prints Emma, Dune, Faust. And this order is promised.', 'Imprime Emma, Dune, Faust. Y este orden sí está prometido.', { after: 11, mark: ['out'] }),
              ],
              '36/OrderTree': [
                M('No buckets, and nobody asks for a hashCode: this is a tree. On the left of each key goes what comes before it, and on the right, what comes after.', 'Ni cubetas, ni nadie que pida un hashCode: esto es un árbol. A la izquierda de cada clave va lo que está antes, y a la derecha, lo que está después.', { after: 9, mark: ['m[Emma]', 'm[Dune]', 'm[Faust]'] }),
                M('Reading it from left to right gives the keys in order: Dune, Emma, Faust.', 'Leerlo de izquierda a derecha da las claves en orden: Dune, Emma, Faust.', { after: 11, mark: ['m->', 'out'] }),
              ],
            },
          },
        },
      ],
    },
    // 37 Queues, stacks and order
    'two-ends': {
      show: { inside: true },
      scenes: [
        {
          program: '37/Ends',
          control: {
            key: 'as',
            label: B('The row, as', 'La fila, como'),
            options: [['37/Ends', 'two ends', 'dos extremos'], ['37/EndsQueue', 'a queue', 'una cola'], ['37/EndsStack', 'a stack', 'una pila']],
            stories: {
              '37/EndsQueue': [
                M('The variable is a Queue, which only knows one way in and one way out. offer goes in at the last end, three times.', 'La variable es una Queue, que solo conoce una entrada y una salida. offer entra por el último extremo, tres veces.', { after: 8, mark: ['q[0]', 'q[2]'] }),
                M('poll takes out the first. The one that has been waiting the longest leaves: Emma, and then Dune.', 'poll saca al primero. Se va el que más esperó: Emma, y después Dune.', { after: 10, mark: ['a', 'b', 'q->'] }),
              ],
              '37/EndsStack': [
                M('push goes in at the first end: each one pushes the others back. Faust, the last to arrive, is in front.', 'push entra por el primer extremo: cada uno empuja a los demás. Faust, el último en llegar, está adelante.', { after: 8, mark: ['row[0]'] }),
                M('pop takes out the first, which is the last that went in: Faust, and then Dune. Emma stays at the bottom.', 'pop saca al primero, que es el último que entró: Faust, y después Dune. Emma queda en el fondo.', { after: 10, mark: ['a', 'b', 'row->'] }),
              ],
            },
          },
        },
        {
          program: '37/Sorted',
          control: {
            key: 'by',
            label: B('The order', 'El orden'),
            options: [['37/Sorted', 'natural', 'natural'], ['37/SortedLength', 'by length', 'por largo'], ['37/SortedNone', 'none', 'ninguno']],
            stories: {
              '37/SortedLength': [
                M('Now a Comparator decides: Faust is longer than Emma, so it goes to the right.', 'Ahora decide un Comparator: Faust es más largo que Emma, así que va a la derecha.', { after: 9, mark: ['shelf[Emma]', 'shelf[Faust]'] }),
                M('Dune has 4 letters, as many as Emma. Comparing them gives 0, and for this set that means it is already there: it does not go in.', 'Dune tiene 4 letras, igual que Emma. Compararlos da 0, y para este conjunto eso es que ya estaba: no entra.', { after: 10, mark: ['shelf.size', 'shelf[Emma]'] }),
                M('It prints two titles. equals was never asked.', 'Imprime dos títulos. A equals no le preguntó nadie.', { after: 11, mark: ['out'] }),
              ],
              '37/SortedNone': [
                M('Book is not Comparable, and nobody gave a Comparator. It compiles all the same.', 'Book no es Comparable, y nadie dio un Comparator. Igual compila.', { after: 6, mark: ['shelf->', 'emma->'] }),
                M('The first add already wants to compare, and cannot: ClassCastException.', 'El primer add ya quiere comparar, y no puede: ClassCastException.', { after: 7, mark: ['line', 'out'] }),
              ],
            },
          },
        },
        {
          program: '37/Reversed',
          control: {
            key: 'back',
            label: B('back', 'back'),
            options: [['37/Reversed', 'a view', 'una vista'], ['37/ReversedCopy', 'a copy', 'una copia'], ['37/ReversedRow', 'of a deque', 'de un deque']],
            stories: {
              '37/ReversedCopy': [
                M('Here the view is only used to make a list of its own, with the elements already turned around.', 'Acá la vista se usa solo para hacer una lista aparte, con los elementos ya dados vuelta.', { after: 8, mark: ['back->', 'back[0]'] }),
                M('The 30 goes into that one, and days does not change.', 'El 30 entra en esa, y days no cambia.', { after: 10, mark: ['back[0]', 'days->'] }),
                M('It prints [21, 14, 7].', 'Imprime [21, 14, 7].', { after: 11, mark: ['out'] }),
              ],
              '37/ReversedRow': [
                M('A Deque has the same methods, because it is a SequencedCollection too.', 'Un Deque tiene los mismos métodos, porque también es una SequencedCollection.', { after: 8, mark: ['back->', 'days[2]', 'out'] }),
                M('And the same happens: the 30 goes in at the last end of days.', 'Y pasa lo mismo: el 30 entra por el último extremo de days.', { after: 9, mark: ['days[3]'] }),
              ],
            },
          },
        },
      ],
    },
    // 38 A lazy pipeline
    pipeline: {
      show: { inside: true, panel: 'stream' },
      scenes: [
        {
          program: '38/Travel',
          control: {
            key: 'end',
            label: B('The pipeline', 'La cadena'),
            options: [['38/Travel', 'with forEach', 'con forEach'], ['38/TravelNone', 'with no end', 'sin final'], ['38/TravelSorted', 'with sorted', 'con sorted']],
            stories: {
              '38/TravelNone': [
                M('Three lines put the pipeline together and leave it in s. No lambda has run.', 'Tres líneas arman la cadena y la dejan en s. No corrió ninguna lambda.', { after: 10, mark: ['s->', '#none'] }),
                M('The program ends: ready, end. Nobody asked for an element, so none moved.', 'El programa termina: ready, end. Nadie pidió un elemento, así que no se movió ninguno.', { after: 11, mark: ['out', '#result'] }),
              ],
              '38/TravelSorted': [
                M('The 310 goes through filter and waits in sorted. It cannot go on: a smaller one may still come.', 'El 310 pasa por filter y espera en sorted. No puede seguir: todavía puede venir uno más chico.', { start: true, pass: 2, mark: ['#sorted'] }),
                M('The three of them are in sorted now, and nothing has been printed yet.', 'Ya están los tres en sorted, y todavía no se imprimió nada.', { pass: 6, mark: ['#sorted', 'out'] }),
                M('Only now does the first one come out, the 96. From here on they go one at a time again.', 'Recién ahora sale el primero, el 96. Desde acá vuelven a ir de a uno.', { pass: 8, mark: ['#now'] }),
                M('9, 31 and 47.', '9, 31 y 47.', { after: 11, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '38/Short',
          control: {
            key: 'stop',
            label: B('It ends with', 'Termina con'),
            options: [['38/Short', 'findFirst', 'findFirst'], ['38/ShortLimit', 'limit(2)', 'limit(2)'], ['38/ShortAny', 'anyMatch', 'anyMatch']],
            stories: {
              '38/ShortLimit': [
                M('The 9 is the first one to go through limit, which wants 2: one more is needed.', 'El 9 es el primero que pasa por limit, que quiere 2: hace falta uno más.', { start: true, pass: 7, mark: ['#limit'] }),
                M('With the 27, limit has its two and closes. Nobody asks iterate for the 81.', 'Con el 27, limit tiene sus dos y cierra. A iterate nadie le pide el 81.', { pass: 10, mark: ['#limit', '#iterate'] }),
                M('A list with two elements, taken from a source with no end.', 'Una lista de dos elementos, sacada de una fuente sin final.', { after: 10, mark: ['some->'] }),
              ],
              '38/ShortAny': [
                M('96 / 100 gives 0. It is not a 3, so anyMatch asks for another.', '96 / 100 da 0. No es un 3, así que anyMatch pide otro.', { start: true, pass: 2, mark: ['#anyMatch'] }),
                M('The 310 gives a 3, and with that the answer is known. The 474 does not leave the source.', 'El 310 da un 3, y con eso ya se sabe la respuesta. El 474 no sale de la fuente.', { pass: 4, mark: ['#now', '#stream'] }),
                M('true, with two elements out of three.', 'true, con dos elementos de tres.', { after: 9, mark: ['any', 'out'] }),
              ],
            },
          },
        },
        {
          program: '38/Twice',
          control: {
            key: 'again',
            label: B('The second time', 'La segunda vez'),
            options: [['38/Twice', 'the same stream', 'el mismo stream'], ['38/TwiceNew', 'another stream', 'otro stream']],
            stories: {
              '38/TwiceNew': [
                M('The list was not used up: line 9 asks it for another stream, and s now points at that one.', 'La lista no se gastó: la línea 9 le pide otro stream, y s ahora apunta a ese.', { after: 9, mark: ['s->', 'pages->'] }),
                M('It goes through the two elements again.', 'Vuelve a recorrer los dos elementos.', { after: 10, mark: ['out', '#now'] }),
              ],
            },
          },
        },
      ],
    },
    // 39 Filter, transform and sort
    stations: {
      show: { inside: true, panel: 'stream' },
      scenes: [
        {
          program: '39/Stations',
          control: {
            key: 'op',
            label: B('n < 100 in', 'n < 100 en'),
            options: [['39/Stations', 'filter', 'filter'], ['39/StationsTake', 'takeWhile', 'takeWhile'], ['39/StationsDrop', 'dropWhile', 'dropWhile']],
            stories: {
              '39/StationsTake': [
                M('The 96 passes. The 310 does not, and takeWhile closes there: nobody asks for more.', 'El 96 pasa. El 310 no, y takeWhile cierra ahí: nadie pide más.', { start: true, pass: 4, mark: ['#takeWhile'] }),
                M('[96]. The 88 is also less than 100, but it never left the source.', '[96]. El 88 también es menor que 100, pero nunca salió de la fuente.', { after: 9, mark: ['some->', '#stream'] }),
              ],
              '39/StationsDrop': [
                M('The other way round: as long as they pass the test, they are left out. The 96 stays behind.', 'Al revés: mientras cumplen, se quedan afuera. El 96 se queda.', { start: true, pass: 2, mark: ['#dropWhile'] }),
                M('The 310 does not pass it. From here on the door is open, and nobody else is tested.', 'El 310 no la cumple. Desde acá la puerta está abierta, y no se prueba a nadie más.', { pass: 4, mark: ['#now'] }),
                M('That is why the 88 goes on, although it is less than 100.', 'Por eso sigue el 88, aunque sea menor que 100.', { pass: 6, mark: ['#now'] }),
                M('[310, 88, 474].', '[310, 88, 474].', { after: 9, mark: ['some->', '#result'] }),
              ],
            },
          },
        },
        {
          program: '39/Flat',
          control: {
            key: 'how',
            label: B('shelf in', 'shelf en'),
            options: [['39/Flat', 'flatMap', 'flatMap'], ['39/FlatMap', 'map', 'map']],
            stories: {
              '39/FlatMap': [
                M('map always gives one thing for each one that goes in. Here, for the list with two numbers, its size.', 'map da siempre una cosa por cada una que entra. Acá, por la lista con dos números, su tamaño.', { after: 6, pass: 2, mark: ['#now'] }),
                M('The empty list also gives one: 0.', 'La lista vacía también da una: 0.', { pass: 4, mark: ['#now'] }),
                M('Three shelves, three results.', 'Tres estantes, tres resultados.', { after: 10, mark: ['all->'] }),
              ],
            },
          },
        },
        {
          program: '39/Box',
          control: {
            key: 'big',
            label: B('big', 'big'),
            options: [['39/Box', '> 400', '> 400'], ['39/BoxEmpty', '> 900', '> 900'], ['39/BoxGet', 'get()', 'get()'], ['39/BoxAverage', 'average()', 'average()']],
            stories: {
              '39/BoxEmpty': [
                M('None gets to findFirst. It does not return null: it returns an Optional, empty.', 'A findFirst no le llega ninguno. No devuelve null: devuelve un Optional, vacío.', { after: 8, mark: ['big->', '#findFirst'] }),
                M('orElse has its 0 ready.', 'orElse tiene listo su 0.', { after: 9, mark: ['out'] }),
              ],
              '39/BoxGet': [
                M('The box is empty again, but this time line 9 does not ask.', 'La caja está otra vez vacía, pero esta vez la línea 9 no pregunta.', { after: 8, mark: ['big[0]'] }),
                M('get() with nothing inside: NoSuchElementException.', 'get() sin nada adentro: NoSuchElementException.', { after: 9, mark: ['line', 'out'] }),
              ],
              '39/BoxAverage': [
                M('mapToInt switches to an IntStream, which does have sum and average. The average may not exist, so there is a box here too: an OptionalDouble.', 'mapToInt pasa a un IntStream, que sí tiene sum y average. El promedio puede no existir, así que acá también hay una caja: un OptionalDouble.', { after: 8, mark: ['big->', '#mapToInt'] }),
                M('This one opens with getAsDouble. The average of three int is a double.', 'Esta se abre con getAsDouble. El promedio de tres int es un double.', { after: 9, mark: ['big[0]', 'out'] }),
              ],
            },
          },
        },
      ],
    },
    // 40 Reduce and group
    gathering: {
      show: { inside: true, panel: 'gather' },
      scenes: [
        {
          program: '40/Reduce',
          control: {
            key: 'form',
            label: B('reduce with', 'reduce con'),
            options: [['40/Reduce', 'a start', 'un inicio'], ['40/ReduceNone', 'no start', 'sin inicio'], ['40/ReduceThree', 'another type', 'otro tipo']],
            stories: {
              '40/ReduceNone': [
                M('With nothing to start from, the first element is the first result. The lambda has not run yet.', 'Sin nada de donde arrancar, el primer elemento es el primer resultado. La lambda todavía no corrió.', { start: true, pass: 1, mark: ['#sofar'] }),
                M('From the second one on, everything is the same.', 'Desde el segundo, todo es igual.', { pass: 2, mark: ['#sofar'] }),
                M('But the result comes in an Optional: if there had been no elements, it would be empty.', 'Pero el resultado viene en un Optional: si no hubiera habido elementos, estaría vacío.', { after: 7, mark: ['total->', '#result'] }),
              ],
              '40/ReduceThree': [
                M('Strings arrive, and what is gathered is an int. The first lambda joins the two types: 0 + 4.', 'Llegan String, y lo que se junta es un int. La primera lambda une los dos tipos: 0 + 4.', { after: 6, pass: 1, mark: ['#came', '#sofar'] }),
                M('4 + 4, and then 8 + 5. The second lambda did not take part: it joins partial results, and here there was only one.', '4 + 4, y después 8 + 5. La segunda lambda no participó: une resultados parciales, y acá hubo uno solo.', { after: 8, mark: ['total', '#result'] }),
              ],
            },
          },
        },
        {
          program: '40/Group',
          control: {
            key: 'inner',
            label: B('In each key', 'En cada clave'),
            options: [['40/Group', 'a list', 'una lista'], ['40/GroupCount', 'counting()', 'counting()'], ['40/GroupPart', 'partitioningBy', 'partitioningBy']],
            stories: {
              '40/GroupCount': [
                M('Now each key has another collector inside, counting(). Emma and Dune went to the 4: it has 2.', 'Ahora cada clave tiene adentro otro colector, counting(). Emma y Dune fueron al 4: tiene 2.', { after: 6, pass: 3, mark: ['#4'] }),
                M('With Odas, 3. The elements are not kept. And the value is a Long, not an Integer.', 'Con Odas, 3. Los elementos no se guardan. Y el valor es un Long, no un Integer.', { after: 9, mark: ['#4', '#5', '#result'] }),
              ],
              '40/GroupPart': [
                M('The question is whether it has more than 5 letters. The two keys are there from the first element.', 'La pregunta es si tiene más de 5 letras. Las dos claves están desde el primer elemento.', { after: 6, pass: 1, mark: ['#false', '#true'] }),
                M('No title is that long. true has an empty list, but it is there.', 'Ningún título es tan largo. true tiene una lista vacía, pero está.', { after: 12, mark: ['#true', 'out'] }),
              ],
            },
          },
        },
        {
          program: '40/ToMap',
          control: {
            key: 'args',
            label: B('toMap with', 'toMap con'),
            options: [['40/ToMap', '2 functions', '2 funciones'], ['40/ToMapJoin', '3 functions', '3 funciones']],
            stories: {
              '40/ToMapJoin': [
                M('Up to Faust it is the same: a value in the 4 and another one in the 5.', 'Hasta Faust es igual: un valor en el 4 y otro en el 5.', { after: 7, pass: 2, mark: ['#4', '#5'] }),
                M('With Dune the third function runs. It receives the value that was there and the new one, and what it returns stays.', 'Con Dune corre la tercera función. Recibe el valor que estaba y el nuevo, y lo que devuelve queda.', { pass: 3, mark: ['#4'] }),
                M('It prints {4=Emma+Dune, 5=Faust}.', 'Imprime {4=Emma+Dune, 5=Faust}.', { after: 14, mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    // 41 Every thread, its own stack
    lanes: {
      show: { threads: true },
      scenes: [
        {
          program: '41/Start',
          control: {
            key: 'call',
            label: B('t with', 't con'),
            options: [['41/Start', 'start()', 'start()'], ['41/Run', 'run()', 'run()']],
            stories: {
              '41/Run': [
                M('run opens a frame on top of the one of main. There is no second stack, and t is still NEW.', 'run abre un marco arriba del de main. No hay una segunda pila, y t sigue NEW.', { calling: 8, mark: ['thread 0', 't->'] }),
                M('n is now in a frame of main, and main does nothing else until run ends.', 'n quedó en un marco de main, y main no hace otra cosa hasta que run termina.', { after: 5, mark: ['0:n'] }),
                M('The same text comes out, and that is why the mistake goes unnoticed: main did all the work.', 'Sale el mismo texto, y por eso el error no se nota: todo el trabajo lo hizo main.', { end: true, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '41/Join',
          control: {
            key: 'first',
            label: B('First goes', 'Primero va'),
            options: [['41/Join', 'a', 'a'], ['41/JoinOther', 'b', 'b']],
            stories: {
              '41/JoinOther': [
                M('The same code, with the other order: now b goes first, and box 1 is the one that fills.', 'El mismo código, con el otro orden: ahora va primero b, y se llena la caja 1.', { after: 9, mark: ['0:part[1]', 'thread 2'] }),
                M('b has ended, and main keeps waiting: it asked for a.', 'b ya terminó, y main sigue esperando: preguntó por a.', { step: 8, mark: ['thread 0', 'thread 2'] }),
                M('30 again. The order was another one, and the two joins make the result the same.', '30 otra vez. El orden fue otro, y los dos join hacen que el resultado sea el mismo.', { after: 15, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '41/Interrupt',
          control: {
            key: 'caught',
            label: B('sleep', 'sleep'),
            options: [['41/Interrupt', 'with try', 'con try'], ['41/NoCatch', 'without try', 'sin try']],
            stories: {
              '41/NoCatch': [
                M('sleep can throw InterruptedException, which is checked, and the lambda neither catches it nor can declare it.', 'sleep puede tirar InterruptedException, que es verificada, y la lambda no la captura ni la puede declarar.', { mark: ['line'] }),
                M('The compiler stops here: unreported exception. No thread is created.', 'El compilador se frena acá: unreported exception. No se crea ningún hilo.', { mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    // 42 Virtual threads
    carriers: {
      show: { threads: true },
      scenes: [
        { program: '42/Carriers' },
        {
          program: '42/Virtual',
          control: {
            key: 'kind',
            label: B('t is', 't es'),
            options: [['42/Virtual', 'virtual', 'virtual'], ['42/Platform', 'platform', 'de plataforma']],
            stories: {
              '42/Platform': [
                M('Now t is a platform thread, and it stops at the same line. There are no carriers here: a platform thread is usually tied to one of the system.', 'Ahora t es un hilo de plataforma, y se frena en la misma línea. Acá no hay portadores: un hilo de plataforma suele estar atado a uno del sistema.', { step: 6, mark: ['thread 1'] }),
                M('main ended, and t is not a daemon: the program waits for it. As nobody opens the gate, it never ends. The recording is cut here; the real program stays waiting.', 'main terminó, y t no es daemon: el programa lo espera. Como nadie abre la puerta, no termina nunca. La grabación se corta acá; el programa real se queda esperando.', { end: true, mark: ['thread 1', 'out'] }),
              ],
            },
          },
        },
        {
          program: '42/Unstarted',
          control: {
            key: 'ending',
            label: B('ofVirtual() with', 'ofVirtual() con'),
            options: [['42/Unstarted', 'unstarted', 'unstarted'], ['42/Started', 'start', 'start']],
            stories: {
              '42/Started': [
                M('With start, the same line creates the thread and starts it: v already has its stack.', 'Con start, la misma línea crea el hilo y lo arranca: v ya tiene su pila.', { after: 9, mark: ['thread 1', 'v->'] }),
                M('Now join does have something to wait for.', 'Ahora join sí tiene algo que esperar.', { after: 10, mark: ['thread 0'] }),
                M('hi came out, and the state is TERMINATED.', 'Salió hi, y el estado es TERMINATED.', { after: 11, mark: ['out', 'v->'] }),
              ],
            },
          },
        },
      ],
    },
    // 43 Two threads, one object
    'same-box': {
      show: { threads: true },
      scenes: [
        {
          program: '43/Race',
          control: {
            key: 'order',
            label: B('b reads', 'b lee'),
            options: [['43/Race', 'in the middle', 'en el medio'], ['43/RaceLuck', 'at the end', 'al final']],
            stories: {
              '43/RaceLuck': [
                M('The same code, in another order: a does its three steps with nobody in between.', 'El mismo código, en otro orden: a hace sus tres pasos sin nadie en el medio.', { step: 9, mark: ['0:box.count', '1:n'] }),
                M('b reads later, and finds the 1.', 'b lee después, y encuentra el 1.', { step: 11, mark: ['2:n'] }),
                M('Now count is 2. The program is the same one, and it is still wrong: it only had luck.', 'Ahora count vale 2. El programa es el mismo, y sigue estando mal: solo tuvo suerte.', { step: 13, mark: ['0:box.count'] }),
              ],
            },
          },
        },
        {
          program: '43/Monitor',
          control: {
            key: 'lock',
            label: B('It takes', 'Toma'),
            options: [['43/Monitor', 'this', 'this'], ['43/TwoLocks', 'its own object', 'uno propio'], ['43/Locked', 'a Lock', 'un Lock']],
            stories: {
              '43/TwoLocks': [
                M('Each thread synchronizes on its own object: two monitors, each one with its owner. Nobody waits.', 'Cada hilo se sincroniza sobre un objeto propio: dos monitores, cada uno con su dueño. Nadie espera.', { step: 9, mark: ['0:a.monitor', '0:b.monitor'] }),
                M('Both read the 0 and both write a 1. In this order, chosen to show it, the update is lost again.', 'Los dos leen el 0 y los dos escriben un 1. En este orden, elegido para mostrarlo, la actualización se pierde otra vez.', { step: 12, mark: ['0:box.count'] }),
              ],
              '43/Locked': [
                M('a called lock() first. b also calls it, and it waits. It says WAITING and not BLOCKED: a Lock is not a monitor.', 'a llamó primero a lock(). b también lo llama, y espera. Dice WAITING y no BLOCKED: un Lock no es un monitor.', { step: 9, mark: ['0:box.lock->', 'thread 2'] }),
                M('unlock is in the finally, so the lock is given back even if the try throws.', 'unlock está en el finally, así que el lock se devuelve aunque el try tire.', { step: 11, mark: ['0:box.lock->'] }),
                M('b takes it, and count gets to 2.', 'b lo toma, y count llega a 2.', { step: 14, mark: ['0:box.count', '0:box.lock->'] }),
              ],
            },
          },
        },
        {
          program: '43/Cup',
          control: {
            key: 'asks',
            label: B('They ask', 'Piden'),
            options: [['43/Cup', 'the other way round', 'al revés'], ['43/CupOrder', 'in the same order', 'en el mismo orden']],
            stories: {
              '43/CupOrder': [
                M('Both ask for the same cup first. The second one waits, with nothing in its hands.', 'Los dos piden primero la misma. El segundo espera, sin nada en la mano.', { step: 11, mark: ['thread 2', '1:x.monitor'] }),
                M('So the other one is free, and the first thread takes both.', 'Así la otra está libre, y el primer hilo toma las dos.', { step: 12, mark: ['1:x.monitor', '1:y.monitor'] }),
                M('First one and then the other, and the program ends. There is no order that gives a deadlock.', 'Primero uno y después el otro, y el programa termina. En ningún orden hay deadlock.', { end: true, mark: ['thread 1', 'thread 2'] }),
              ],
            },
          },
        },
      ],
    },
    // 44 Tasks and executors
    'task-queue': {
      show: { threads: true },
      scenes: [
        {
          program: '44/Queue',
          control: {
            key: 'size',
            label: B('Threads', 'Hilos'),
            options: [['44/Queue', 'two', 'dos'], ['44/QueueOne', 'one', 'uno']],
            stories: {
              '44/QueueOne': [
                M('With a single thread, two tasks wait in the queue.', 'Con un solo hilo, dos tareas esperan en la cola.', { after: 13, mark: ['0:pool.queue'] }),
                M('It ended the first one and took the second one: they come out in the order they arrived.', 'Terminó la primera y tomó la segunda: salen en el orden en que llegaron.', { step: 9, mark: ['0:a.value', '0:pool.queue'] }),
                M('The three are done, one after the other, and main goes on with the same 6.', 'Están las tres, una detrás de otra, y main sigue con el mismo 6.', { step: 16, mark: ['0:c.value', 'out'] }),
              ],
            },
          },
        },
        {
          program: '44/Get',
          control: {
            key: 'ends',
            label: B('The task', 'La tarea'),
            options: [['44/Get', 'returns', 'devuelve'], ['44/GetFails', 'throws', 'tira']],
            stories: {
              '44/GetFails': [
                M('10 / 0 throws in the thread of the pool. The exception stays in the Future, and the thread is still alive, waiting for another task.', '10 / 0 tira en el hilo del pool. La excepción queda en el Future, y el hilo sigue vivo, a la espera de otra tarea.', { step: 7, mark: ['0:f.value', 'thread 1'] }),
                M('get throws in main: an ExecutionException, which is another object.', 'get tira en main: una ExecutionException, que es otro objeto.', { after: 12, mark: ['0:e->'] }),
                M('getCause gives the original one.', 'getCause da la original.', { after: 13, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '44/Close',
          control: {
            key: 'close',
            label: B('shutdown', 'shutdown'),
            options: [['44/Close', 'at the end', 'al final'], ['44/Open', 'never', 'nunca'], ['44/Late', 'too soon', 'antes de tiempo']],
            stories: {
              '44/Open': [
                M('main ends without closing the executor.', 'main termina sin cerrar el ejecutor.', { step: 6, mark: ['thread 0'] }),
                M('Both tasks ended, and the thread waits for another one that is not going to come. The recording is cut here; the real program stays waiting.', 'Las dos tareas terminaron, y el hilo espera otra que no va a venir. La grabación se corta acá; el programa real se queda esperando.', { end: true, mark: ['thread 1', 'out'] }),
              ],
              '44/Late': [
                M('shutdown with nothing to do: the executor is already TERMINATED.', 'shutdown sin nada que hacer: el ejecutor ya está TERMINATED.', { after: 9, mark: ['0:pool->'] }),
                M('execute no longer takes the task: RejectedExecutionException.', 'execute ya no toma la tarea: RejectedExecutionException.', { after: 13, mark: ['0:e->'] }),
                M('The task never ran.', 'La tarea no corrió nunca.', { end: true, mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    // 45 Collections and streams with several threads
    stretches: {
      show: { threads: true, inside: true },
      scenes: [
        {
          program: '45/Split',
          control: {
            key: 'mode',
            label: B('The list with', 'La lista con'),
            options: [['45/Split', 'parallelStream()', 'parallelStream()'], ['45/Whole', 'stream()', 'stream()']],
            stories: {
              '45/Whole': [
                M('A single stack: main starts with the 1.', 'Una sola pila: main empieza por el 1.', { step: 4, mark: ['0:n', 'thread 0'] }),
                M('The elements go by one at a time, in the order of the list. It is already at the 4.', 'Los elementos pasan de a uno, en el orden de la lista. Ya va por el 4.', { step: 10, mark: ['0:n'] }),
                M('20 too.', 'También 20.', { after: 13, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '45/Seed',
          control: {
            key: 'start',
            label: B('It starts from', 'Arranca de'),
            options: [['45/Seed', '10', '10'], ['45/SeedOne', '10, one thread', '10, un hilo'], ['45/SeedZero', '0', '0']],
            stories: {
              '45/SeedOne': [
                M('With one thread there is one stretch: the 10 comes in once.', 'Con un solo hilo hay un solo tramo: el 10 entra una vez.', { step: 3, mark: ['0:x', '0:y'] }),
                M('It goes on from 11, not from 10.', 'Sigue desde 11, no desde 10.', { step: 5, mark: ['0:x', '0:y'] }),
                M('13. The same code gave 23 in parallel.', '13. El mismo código dio 23 en paralelo.', { after: 12, mark: ['out'] }),
              ],
              '45/SeedZero': [
                M('Again two stretches, and now each one starts from 0.', 'Otra vez dos tramos, y ahora cada uno arranca desde 0.', { step: 3, mark: ['0:x', '1:x'] }),
                M('The results are joined: 1 and 2. The two zeros changed nothing.', 'Se juntan los resultados: 1 y 2. Los dos ceros no cambiaron nada.', { step: 7, mark: ['1:x', '1:y'] }),
                M('3, the same as with one thread.', '3, lo mismo que con un solo hilo.', { after: 12, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '45/Copy',
          control: {
            key: 'list',
            label: B('The list is', 'La lista es'),
            options: [['45/Copy', 'CopyOnWrite', 'CopyOnWrite'], ['45/Plain', 'ArrayList', 'ArrayList']],
            stories: {
              '45/Plain': [
                M('With an ArrayList, add changes the very list that the for is going through.', 'Con un ArrayList, add cambia la misma lista que el for está recorriendo.', { step: 5, mark: ['0:list->'] }),
                M('When it asks for the next one, the iterator notices: ConcurrentModificationException. There was a single thread.', 'Al pedir el siguiente, el iterador se da cuenta: ConcurrentModificationException. Había un solo hilo.', { end: true, mark: ['out', 'thread 0'] }),
              ],
            },
          },
        },
      ],
    },
    // 46 Bytes and characters
    'nested-streams': {
      show: { panel: 'nested' },
      scenes: [
        {
          program: '46/Bytes',
          control: {
            key: 'reads',
            label: B('It reads with', 'Lee con'),
            options: [['46/Bytes', 'FileInputStream', 'FileInputStream'], ['46/Chars', 'FileReader', 'FileReader']],
            stories: {
              '46/Chars': [
                M('A FileReader is a Reader with a FileInputStream inside.', 'Un FileReader es un Reader con un FileInputStream adentro.', { after: 6, mark: ['#in', '#a.txt'] }),
                M('read gives a whole character: 241, the ñ. Behind it, two bytes were read.', 'read da un carácter entero: 241, la ñ. Por detrás se leyeron dos bytes.', { after: 7, mark: ['one'] }),
                M('The second read already gives -1.', 'El segundo read ya da -1.', { after: 8, mark: ['two'] }),
              ],
            },
          },
        },
        {
          program: '46/Layers',
          control: {
            key: 'close',
            label: B('It closes', 'Cierra'),
            options: [['46/Layers', 'the outer one, at the end', 'el de afuera, al final'], ['46/LayersAfter', 'the inner one, before reading', 'el de adentro, antes de leer']],
            stories: {
              '46/LayersAfter': [
                M('in.close() closes only the inner one. The other two do not know.', 'in.close() cierra solo el de adentro. Los otros dos no se enteran.', { after: 9, mark: ['#in', '#lines'] }),
                M('readLine asks the one inside, and that one asks the FileInputStream, which is closed: IOException.', 'readLine le pide al de adentro, y ese al FileInputStream, que está cerrado: IOException.', { end: true, mark: ['line', 'out'] }),
              ],
            },
          },
        },
        {
          program: '46/Write',
          control: {
            key: 'ends',
            label: B('At the end', 'Al final'),
            options: [['46/Write', 'close', 'close'], ['46/WriteForget', 'nothing', 'nada'], ['46/WriteQuiet', 'close too soon', 'close antes de tiempo']],
            stories: {
              '46/WriteForget': [
                M('The 3 characters are in the buffer.', 'Los 3 caracteres están en el buffer.', { after: 8, mark: ['#out'] }),
                M('The program ends, and nobody pushed them: the file stays empty. No line failed.', 'El programa termina, y nadie los empujó: el archivo queda vacío. Ninguna línea falló.', { end: true, mark: ['#out.txt', '#out'] }),
              ],
              '46/WriteQuiet': [
                M('The FileWriter closes before anything is written.', 'El FileWriter se cierra antes de que se escriba nada.', { after: 8, mark: ['#file', '#out'] }),
                M('println fails and does not throw: PrintWriter keeps the error.', 'println falla y no tira: PrintWriter se guarda el error.', { after: 9, mark: ['#out'] }),
                M('Only checkError tells: true.', 'Solo checkError lo cuenta: true.', { after: 11, mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    // 47 An object turned into bytes
    'travelling-bytes': {
      show: { panel: 'sent' },
      asks: { 'control/47/c1': {} },
      scenes: [
        {
          program: '47/Trip',
          control: {
            key: 'arrows',
            label: B('The array has', 'El arreglo tiene'),
            options: [['47/Trip', 'one arrow', 'una flecha'], ['47/TripTwice', 'two arrows', 'dos flechas']],
            stories: {
              '47/TripTwice': [
                M('go and back point at the same array.', 'go y back apuntan al mismo arreglo.', { after: 7, mark: ['trip.go->', 'trip.back->'] }),
                M('The array travels once. The two fields have the same mark, #1.', 'El arreglo viaja una sola vez. Los dos campos llevan la misma marca, #1.', { after: 10, mark: ['#0', '#1'] }),
                M('On the way back they share one again: true.', 'A la vuelta vuelven a compartir uno: true.', { after: 15, mark: ['t.go->', 'out'] }),
              ],
            },
          },
        },
        {
          program: '47/Key',
          control: {
            key: 'pin',
            label: B('pin is', 'pin es'),
            options: [['47/Key', 'transient', 'transient'], ['47/KeyWhole', 'a normal field', 'un campo normal']],
            stories: {
              '47/KeyWhole': [
                M('Now both are in the bytes. made still is not.', 'Ahora los dos están en los bytes. made sigue sin estar.', { after: 12, mark: ['#0'] }),
                M('And both come back, pin with its 1234.', 'Y los dos vuelven, pin con su 1234.', { after: 17, mark: ['back.pin', 'back.number'] }),
              ],
            },
          },
        },
        {
          program: '47/House',
          control: {
            key: 'base',
            label: B('Not Serializable', 'No es Serializable'),
            options: [['47/House', 'the superclass', 'la superclase'], ['47/HouseWhole', 'nobody', 'nadie'], ['47/HouseField', 'a field', 'un campo']],
            stories: {
              '47/HouseWhole': [
                M('Base is Serializable too: its floor also travels.', 'Base también es Serializable: su floor también viaja.', { after: 13, mark: ['#0'] }),
                M('Neither of the two constructors ran when reading, and floor keeps its 5.', 'Al leer no corrió ningún constructor de ellas, y floor conserva su 5.', { after: 17, mark: ['back.floor'] }),
              ],
              '47/HouseField': [
                M('The house reaches a Garden, which is not Serializable.', 'La casa alcanza un Garden, que no es Serializable.', { after: 10, mark: ['house->', 'house.garden->'] }),
                M('writeObject gets to it and throws: NotSerializableException, with the name of the class.', 'writeObject llega hasta él y tira: NotSerializableException, con el nombre de la clase.', { end: true, mark: ['line', 'out'] }),
              ],
            },
          },
        },
      ],
    },
    // 48 Paths and files
    'names-and-disk': {
      show: { panel: 'disk' },
      asks: { 'control/48/c1': { io: true }, 'control/48/c2': { io: true }, 'control/48/c3': { io: true } },
      scenes: [
        {
          program: '48/Ops',
          show: { io: true },
          control: {
            key: 'other',
            label: B('It resolves', 'Resuelve'),
            options: [['48/Ops', '../img/x.png', '../img/x.png'], ['48/OpsRoot', '/img/x.png', '/img/x.png'], ['48/OpsLost', 'x.png, not kept', 'x.png, y no lo guarda']],
            stories: {
              '48/OpsRoot': [
                M('/img/x.png is absolute: home does not count, and the result is it, as it is.', '/img/x.png es absoluto: home no cuenta, y el resultado es él, tal cual.', { after: 6, mark: ['a->', 'home->'] }),
                M('From a relative path to an absolute one there is no way: IllegalArgumentException.', 'De un camino relativo a uno absoluto no hay forma de ir: IllegalArgumentException.', { end: true, mark: ['line', 'out'] }),
              ],
              '48/OpsLost': [
                M('resolve returned another Path, and nobody kept it.', 'resolve devolvió otro Path, y nadie lo guardó.', { after: 6, mark: ['home->'] }),
                M('home is still docs/java.', 'home sigue siendo docs/java.', { after: 7, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '48/Touch',
          control: {
            key: 'fails',
            label: B('It ends', 'Termina'),
            options: [['48/Touch', 'well', 'bien'], ['48/TouchFull', 'on a full folder', 'en una carpeta llena'], ['48/TouchTwice', 'on a taken target', 'en un destino ocupado']],
            stories: {
              '48/TouchFull': [
                M('The folder has a file inside.', 'La carpeta tiene un archivo adentro.', { after: 10, mark: ['#box', '#box/a.txt'] }),
                M('delete does not empty it: DirectoryNotEmptyException, and everything is still there.', 'delete no la vacía: DirectoryNotEmptyException, y todo sigue ahí.', { end: true, mark: ['line', 'out'] }),
              ],
              '48/TouchTwice': [
                M('Two files, each with its text.', 'Dos archivos, cada uno con su texto.', { after: 10, mark: ['#a.txt', '#b.txt'] }),
                M('b.txt is already there: FileAlreadyExistsException. It keeps its text.', 'b.txt ya está: FileAlreadyExistsException. Conserva su texto.', { end: true, mark: ['#b.txt', 'out'] }),
              ],
            },
          },
        },
        {
          program: '48/Walk',
          control: {
            key: 'how',
            label: B('It goes through it with', 'Lo recorre con'),
            options: [['48/Walk', 'walk', 'walk'], ['48/WalkList', 'list', 'list']],
            stories: {
              '48/WalkList': [
                M('list also returns a lazy Stream.', 'list también devuelve un Stream perezoso.', { after: 8, mark: ['all->', '#books'] }),
                M('Only what is right inside: neither books itself nor what old has.', 'Solo lo que está justo adentro: ni la propia books ni lo que tiene old.', { after: 10, mark: ['out', '#books/old'] }),
              ],
            },
          },
        },
      ],
    },
    // 49 Modules: who sees whom
    'module-graph': {
      show: { panel: 'graph' },
      scenes: [
        {
          program: '49/Exports',
          control: {
            key: 'asks',
            label: B('Main uses', 'Main usa'),
            options: [['49/Exports', 'exported', 'el exportado'], ['49/ExportsClosed', 'closed', 'el cerrado'], ['49/ExportsUnread', 'not required', 'uno que no requiere']],
            stories: {
              '49/ExportsClosed': [
                M('Rates is public, but its package is not exported.', 'Rates es público, pero su paquete no está exportado.', { start: true, mark: ['#tax/tax.rates', 'code'] }),
                M('It does not compile. Outside tax, that package is not visible.', 'No compila. Fuera de tax, ese paquete no se ve.', { step: 1, mark: ['line', 'out'] }),
              ],
              '49/ExportsUnread': [
                M('tax exports the package, but shop does not require tax: there is no arrow.', 'tax exporta el paquete, pero shop no requiere tax: no hay flecha.', { start: true, mark: ['#shop', '#tax/tax.api'] }),
                M('It does not compile either: shop does not read it.', 'Tampoco compila: shop no lo lee.', { step: 1, mark: ['line', 'out'] }),
              ],
            },
          },
        },
        {
          program: '49/Through',
          control: {
            key: 'passes',
            label: B('orders says', 'orders dice'),
            options: [['49/Through', 'requires transitive', 'requires transitive'], ['49/ThroughNot', 'requires', 'requires']],
            stories: {
              '49/ThroughNot': [
                M('The same three, and orders keeps to itself what it reads.', 'Los mismos tres, y orders se guarda lo que lee.', { start: true, mark: ['#orders>money'] }),
                M('total is a Money, and shop does not read money: it cannot call cents().', 'total es un Money, y shop no lee money: no puede llamar a cents().', { step: 1, mark: ['line', 'out'] }),
              ],
            },
          },
        },
        {
          program: '49/Opens',
          control: {
            key: 'word',
            label: B('tax says', 'tax dice'),
            options: [['49/Opens', 'opens', 'opens'], ['49/OpensExports', 'exports', 'exports']],
            stories: {
              '49/OpensExports': [
                M('Now the package is exported, and it is not open. It compiles all the same.', 'Ahora el paquete está exportado, y no está abierto. Compila igual.', { step: 1, mark: ['#tax/tax.rates'] }),
                M('setAccessible throws an InaccessibleObjectException: exports does not give what is private.', 'setAccessible tira una InaccessibleObjectException: exports no da lo privado.', { step: 2, mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    // 50 Services between modules
    'service-loader': {
      show: { panel: 'graph' },
      scenes: [
        {
          program: '50/Finds',
          control: {
            key: 'providers',
            label: B('Providers', 'Proveedores'),
            options: [['50/Finds', 'one', 'uno'], ['50/FindsTwo', 'two', 'dos'], ['50/FindsNone', 'none', 'ninguno']],
            stories: {
              '50/FindsTwo': [
                M('spain provides it with two classes, one behind the other.', 'spain lo provee con dos clases, una detrás de otra.', { start: true, mark: ['#spain/provides', 'code'] }),
                M('They come in the order of with. Between two different modules, the order is not defined.', 'Vienen en el orden de with. Entre dos módulos distintos, el orden no está definido.', { step: 2, mark: ['#spain=shop', 'out'] }),
              ],
              '50/FindsNone': [
                M('shop uses the service, and nobody provides it.', 'shop usa el servicio, y nadie lo provee.', { start: true, mark: ['#shop/uses'] }),
                M('The loop does not go round. It prints nothing, and it is not an error.', 'El bucle no da ninguna vuelta. No imprime nada, y no es un error.', { step: 2, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '50/Uses',
          control: {
            key: 'where',
            label: B('uses is in', 'uses está en'),
            options: [['50/Uses', 'the one that calls load', 'el que llama a load'], ['50/UsesElsewhere', 'the one that provides', 'el que provee']],
            stories: {
              '50/UsesElsewhere': [
                M('Now uses is in spain. shop does not have it.', 'Ahora uses está en spain. shop no lo tiene.', { start: true, mark: ['#spain/uses', '#shop'] }),
                M('javac does not complain.', 'javac no se queja.', { step: 1, mark: ['out'] }),
                M('load looks at the module that calls it, and throws a ServiceConfigurationError.', 'load mira al módulo que la llama, y tira un ServiceConfigurationError.', { step: 2, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '50/Born',
          control: {
            key: 'born',
            label: B('The constructor', 'El constructor'),
            options: [['50/Born', 'has no arguments', 'no tiene argumentos'], ['50/BornArgument', 'has one', 'tiene uno'], ['50/BornThrows', 'throws', 'tira']],
            stories: {
              '50/BornArgument': [
                M('With this one written, the default one no longer exists.', 'Con este escrito, el que venía por defecto ya no existe.', { start: true, mark: ['code'] }),
                M('It does not compile, and the error is in the provides line.', 'No compila, y el error está en la línea de provides.', { step: 1, mark: ['line', 'out'] }),
              ],
              '50/BornThrows': [
                M('The constructor is the right one: javac accepts it.', 'El constructor es el que hace falta: javac lo acepta.', { step: 1, mark: ['#spain/provides'] }),
                M('Running it throws, and what comes out of the loop is a ServiceConfigurationError. The ArithmeticException is its cause.', 'Correrlo tira, y lo que sale del bucle es un ServiceConfigurationError. La ArithmeticException es su causa.', { step: 2, mark: ['out'] }),
              ],
            },
          },
        },
      ],
    },
    // 51 Compile, package and migrate
    'from-source-to-image': {
      show: { panel: 'graph' },
      scenes: [
        {
          program: '51/Ship',
          show: { panel: 'made' },
          control: {
            key: 'main',
            label: B('jar is run', 'jar se corre'),
            options: [['51/Ship', 'with -e', 'con -e'], ['51/ShipNoMain', 'without -e', 'sin -e']],
            stories: {
              '51/ShipNoMain': [
                M('The JAR is made without saying which class starts.', 'El JAR se hace sin decir qué clase arranca.', { step: 2, mark: ['#hi.jar'] }),
                M('-m hi is not enough: nobody noted down the class.', 'Con -m hi no alcanza: nadie anotó la clase.', { step: 3, mark: ['out'] }),
                M('Naming it, it runs: -m hi/hi.Main.', 'Nombrándola, corre: -m hi/hi.Main.', { step: 4, mark: ['out'] }),
              ],
            },
          },
        },
        {
          program: '51/Names',
          control: {
            key: 'path',
            label: B('The old JAR goes on', 'El JAR viejo va en'),
            options: [['51/Names', 'the module path', 'el module path'], ['51/NamesClassPath', 'the class path', 'el classpath']],
            stories: {
              '51/NamesClassPath': [
                M('With -cp it is part of the unnamed module. app cannot require it: there is no name to write.', 'Con -cp es parte del módulo sin nombre. app no lo puede requerir: no hay ningún nombre para escribir.', { step: 2, mark: ['#unnamed', '#app'] }),
                M('It does not compile. The message says it: app does not read the unnamed module.', 'No compila. El mensaje lo dice: app no lee el módulo sin nombre.', { step: 3, mark: ['line', 'out'] }),
              ],
            },
          },
        },
        {
          program: '51/Move',
          control: {
            key: 'first',
            label: B('First module', 'Primer módulo'),
            options: [['51/Move', 'none yet', 'todavía ninguno'], ['51/MoveTop', 'the application', 'la aplicación'], ['51/MoveBottom', 'the library', 'la biblioteca']],
            stories: {
              '51/MoveTop': [
                M('app gets its module-info, and requires lib, which does not have one.', 'app recibe su module-info, y requiere lib, que no tiene.', { step: 3, mark: ['#app>lib', '#lib'] }),
                M('Both go on the module path, and lib is automatic: true twice.', 'Los dos van en el module path, y lib es automático: dos veces true.', { step: 5, mark: ['#lib', 'out'] }),
              ],
              '51/MoveBottom': [
                M('lib gets its module-info. app is not touched, and it stays on the class path.', 'lib recibe su module-info. app no se toca, y sigue en el classpath.', { step: 4, mark: ['#lib', '#unnamed'] }),
                M('The class path reads lib. --add-modules brings it into the run, because no module requires it.', 'El classpath lee lib. --add-modules lo mete en la corrida, porque ningún módulo lo requiere.', { step: 5, mark: ['#unnamed>lib', 'out'] }),
              ],
            },
          },
        },
      ],
    },
    // 52 One program, several languages
    'ladder-of-bundles': {
      show: { io: true },
      asks: { 'control/52/c1': { panel: 'bundles' } },
      scenes: [
        {
          program: '52/Ladder',
          show: { panel: 'bundles' },
          control: {
            key: 'asked',
            label: B('It asks for', 'Pide'),
            options: [['52/Ladder', 'es_AR', 'es_AR'], ['52/LadderFrench', 'fr_CA', 'fr_CA'], ['52/LadderNoKey', 'fr_CA and a missing key', 'fr_CA y una clave que falta']],
            stories: {
              '52/LadderFrench': [
                M('There is no file for French. It goes on with the default Locale, en_US, and finds en.', 'No hay archivo para francés. Sigue con el Locale por defecto, en_US, y encuentra en.', { after: 8, mark: ['#Msg_fr', '#Msg_en'] }),
                M('It answers in English: the default Locale goes before the base one.', 'Contesta en inglés: el Locale por defecto va antes que el de base.', { after: 10, mark: ['#Msg_en', 'out'] }),
                M('ok is in its parent, the base one.', 'ok está en su padre, el de base.', { after: 11, mark: ['#Msg', 'out'] }),
              ],
              '52/LadderNoKey': [
                M('The chain is en and the base one.', 'La cadena es en y el de base.', { after: 10, mark: ['#Msg_en', '#Msg'] }),
                M('ya is in the Spanish file, which is not in this chain: MissingResourceException.', 'ya está en el archivo de español, que no está en esta cadena: MissingResourceException.', { end: true, mark: ['line', 'out'] }),
              ],
            },
          },
        },
        {
          program: '52/Show',
          control: {
            key: 'here',
            label: B('here is', 'here es'),
            options: [['52/Show', 'Locale.US', 'Locale.US'], ['52/ShowGermany', 'Locale.GERMANY', 'Locale.GERMANY']],
            stories: {
              '52/ShowGermany': [
                M('Now the Locale is de_DE. Not one more line changes.', 'Ahora el Locale es de_DE. No cambia ni una línea más.', { after: 6, mark: ['here->'] }),
                M('The dot groups, the comma separates the decimals, and the € goes after the number.', 'El punto agrupa, la coma separa los decimales, y el € va atrás.', { after: 14, mark: ['a->', 'b->'] }),
                M('The percent sign comes after a space.', 'El signo de porcentaje, detrás de un espacio.', { after: 15, mark: ['c->'] }),
              ],
            },
          },
        },
        {
          program: '52/Back',
          control: {
            key: 'reads',
            label: B('It reads with', 'Lee con'),
            options: [['52/Back', 'US', 'US'], ['52/BackGermany', 'GERMANY', 'GERMANY'], ['52/BackLetters', 'US, letters first', 'US, letras primero']],
            stories: {
              '52/BackGermany': [
                M('In German the comma is the one of the decimals. It reads 1,250 and stops at the dot: 1.25. No error says so.', 'En alemán la coma es la de los decimales. Lee 1,250 y se detiene en el punto: 1.25. Ningún error lo avisa.', { after: 10, mark: ['a.value'] }),
                M('12 is read the same in both.', '12 se lee igual en los dos.', { after: 11, mark: ['b.value'] }),
              ],
              '52/BackLetters': [
                M('The first one goes well.', 'El primero sale bien.', { after: 10, mark: ['a.value'] }),
                M('The second one does not begin with a number: ParseException.', 'El segundo no empieza con un número: ParseException.', { end: true, mark: ['line', 'out'] }),
              ],
            },
          },
        },
      ],
    },
  };
})();


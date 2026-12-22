/* The models: one per lesson, named by the lesson in assets/curriculum.js. A model of memory is
   data: its three scenes, each with the program whose recording it draws (models/NN/Name.java,
   recorded into assets/traces/NN.js). A scene can have a control: a choice between that program
   and variants of it, each with its own recording and its own beats, written here in stories.
   A beat is M(en, es, moves), as in curriculum.js: after, calling, start or end choose the step of
   the recording, and mark and at name what to point at by its path (pages, book.pages, book->,
   nums[1], grid[1][2], @2, line, out, code, stack, heap, pool, cache, lost). show names what the
   lesson adds to the drawing: pool, cache, returned, lost, classes, and panel, what is drawn beside
   memory: tape, ladder, block, time, rulers, flow, turns, birth, gate, fences, record or filter. A
   scene with a show of its own does not use the one of the lesson. In a scene with a tape, eval: k shows a line half run, with k parts of its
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
  };
})();


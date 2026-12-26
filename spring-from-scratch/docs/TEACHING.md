# Teaching and maintenance / Enseñanza y mantenimiento

This is the guide to write a lesson, and to maintain the course. It is written for somebody who has not seen the course before. The two finished lessons, `src/lessons/00-before-you-start.js` and `src/lessons/01-who-creates-objects.js`, are the model to imitate: read the second one whole before you start.

Esta es la guía para escribir una lección, y para mantener el curso. Está escrita para alguien que no vio el curso antes. Las dos lecciones terminadas, `src/lessons/00-before-you-start.js` y `src/lessons/01-who-creates-objects.js`, son el modelo a imitar: leé la segunda entera antes de empezar.

The index of the course covers the 53 points of the guide of the Spring Professional Develop exam (2V0-72.22); nothing else in the course is about it. / El índice del curso cubre los 53 puntos de la guía del examen Spring Professional Develop (2V0-72.22); nada más en el curso trata de él.

## The cycle / El circuito

Every lesson repeats the same cycle: a model that shows one idea, a prediction, a real experiment, its explanation, its limit, and three questions. The drawing explains; the experiment proves. Each scene ends with a rule that says what does not follow from what was seen.

Cada lección repite el mismo circuito: un modelo que muestra una idea, una predicción, un experimento real, su explicación, su límite, y tres preguntas. El dibujo explica; el experimento prueba. Cada escena termina con una regla que dice qué no se desprende de lo que se vio.

## Who owns what / Quién es dueño de qué

| File / Archivo | What it holds / Qué tiene |
|---|---|
| `src/lessons/NN-slug.js` | Everything of one lesson / Todo lo de una lección |
| `labs/labNN/` | Its lab, a Maven module / Su laboratorio, un módulo Maven |
| `src/course.js` | The versions, the units, the index of the 58 lessons, the frequently asked questions / Las versiones, las unidades, el índice de las 58 lecciones, las preguntas frecuentes |
| `src/vocabulary.js` | How each concept is called, and which lesson explains it / Cómo se llama cada concepto, y qué lección lo explica |
| `assets/visuals.js` | The pieces of the drawings and the four palettes / Las piezas de los dibujos y las cuatro paletas |
| `assets/tips.js`, `assets/figures.js`, `assets/commands.js` | The tips, the figures of the glossary, the explanation of each line / Las pistas, las figuras del glosario, la explicación de cada línea |
| `assets/app.js`, `assets/course.css`, `assets/theme.js` | The interface / La interfaz |
| `assets/curriculum.js`, `assets/glossary.js`, `assets/lessons/`, `lessons/`, `index.html` | Generated: never edited by hand / Generados: nunca se editan a mano |

**Whoever writes a lesson touches two things: its source file and its lab.** Several lessons can be written at once, because nothing else is shared. If the lesson needs a piece, a word or a line that does not exist, solve it inside the lesson and write it down for whoever maintains the course; do not change a shared file.

**Quien escribe una lección toca dos cosas: su archivo fuente y su laboratorio.** Se pueden escribir varias a la vez, porque no se comparte nada más. Si la lección necesita una pieza, una palabra o una línea que no existe, resolvelo adentro de la lección y anotalo para quien mantiene el curso; no cambies un archivo compartido.

A lesson of the index without its source file is planned: the home page shows it as coming soon, and neither the build nor the check fails because of it. What identifies a lesson is its slug, never its number: no text says "lesson 15"; it says what that lesson teaches.

Una lección del índice sin su archivo fuente es planificada: la portada la muestra como próximamente, y ni el build ni el control fallan por ella. Lo que identifica una lección es su slug, nunca su número: ningún texto dice «lección 15»; dice qué enseña esa lección.

## The steps to write one / Los pasos para escribir una

From the folder of the course, with Node 18 or newer. Replace 15 with the number or the slug. / Desde la carpeta del curso, con Node 18 o posterior. Reemplazá 15 por el número o el slug.

```sh
node scripts/check.mjs --lesson 15 --plan   # what it has to bring / qué tiene que traer
node scripts/check.mjs --lesson 15          # the rules / las reglas
node scripts/test-labs.mjs --lesson 15      # its lab, with Docker / su laboratorio, con Docker
node scripts/build.mjs --lesson 15          # its page / su página
node scripts/shots.mjs --lesson 15          # measures it and takes pictures / la mide y saca capturas
```

1. **Plan.** `--plan` says the names of its files, the terms that it owns, the experiments that its lab already has and the place of the right option in each question. / **Plan.** `--plan` dice los nombres de sus archivos, los términos que le tocan, los experimentos que su laboratorio ya tiene y el lugar de la opción correcta en cada pregunta.
2. **Sources.** Open the official documentation of the pinned version and write down the address of each fact. What you could not verify is not written. / **Fuentes.** Abrí la documentación oficial de la versión fijada y anotá la dirección de cada hecho. Lo que no pudiste verificar no se escribe.
3. **Lab.** Write the experiments, run them, and look at what they print. The text comes after the output, never before. / **Laboratorio.** Escribí los experimentos, correlos y mirá lo que imprimen. El texto viene después de la salida, nunca antes.
4. **Story.** Three scenes, each with its claim and its limit. Then the drawing, then the beats. / **Historia.** Tres escenas, cada una con lo que afirma y su límite. Después el dibujo, después los pasos.
5. **Questions**, tips, takeaway and terms. / **Preguntas**, pistas, "Para llevarte" y términos.
6. Run the five lines above and **look at the pictures**, in `.qa/shots/`: a program measures that no text leaves its box; only you can see whether the drawing is understood. / Corré las cinco líneas de arriba y **mirá las capturas**, en `.qa/shots/`: un programa mide que ningún texto salga de su caja; solo vos podés ver si el dibujo se entiende.

`shots.mjs` takes more than a minute for one lesson, and a terminal that cuts a long command cuts it: run it in the background, with its output in a file; `--quick` measures and takes no pictures. / `shots.mjs` tarda más de un minuto por lección, y una terminal que corta los comandos largos lo corta: correlo en segundo plano, con la salida en un archivo; `--quick` mide y no saca capturas.

`shots.mjs` needs `puppeteer-core` and a Chrome or an Edge; its first lines say where it looks for them. / `shots.mjs` necesita `puppeteer-core` y un Chrome o un Edge; sus primeras líneas dicen dónde los busca.

## The source file / El archivo fuente

One call, with a function that receives the helpers and returns the lesson. In every pair of texts, English goes first. / Una llamada, con una función que recibe los ayudantes y devuelve la lección. En cada par de textos, el inglés va primero.

```js
/* 01 Who creates the objects: one or two lines that say what this lesson teaches. */
SPRING_LESSON('who-creates-objects', ({ B, M, F, Q, T, I, tip, at, P }) => ({
  intro: B('One line, under the title.', 'Una línea, debajo del título.'),
  scenes: [ F(...), F(...), F(...) ],   // three / tres
  model(k) { ... return s; },           // the drawing / el dibujo
  experiment: B('What to move in the model.', 'Qué mover en el modelo.'),
  lab: [ {...}, ... ],                  // four steps or more / cuatro pasos o más
  takeaway: B('20 to 60 words.', 'De 20 a 60 palabras.'),
  source: ['Spring Framework 5.3 · Name of the section', 'https://docs.spring.io/...#anchor'],
  changed: { since: '3.0', text: B(...), source: [name, address] },   // only if it matters / solo si importa
  terms: [ {...}, ... ],                // its glossary / su glosario
  quiz: [ Q(...), Q(...), Q(...) ],
}));
```

| Helper / Ayudante | What it makes / Qué hace |
|---|---|
| `B(en, es)` | A text in its two languages / Un texto en sus dos idiomas |
| `F(title, beats, rule)` | A scene / Una escena |
| `M(en, es, moves)` | A beat of a scene / Un paso de una escena |
| `T(en, es, ...lines)` | What to observe in the terminal, with the lines that it prints / Qué observar en la terminal, con las líneas que imprime |
| `I(en, es)` | What to observe in the IDE / Qué observar en el IDE |
| `W(en, es, path, { status, text, user })` | What to observe in the browser, in a step that starts the application, with `app: true` or `tool: 'runjar'` / Qué observar en el navegador, en un paso que levanta la aplicación, con `app: true` o `tool: 'runjar'` |
| `Q(question, options, correct, explanation, why, tip)` | A question / Una pregunta |
| `tip(cut, ...steps)`, `at(en, es, pieces)`, `P` | A tip, one of its steps, and the pieces of its drawing / Una pista, uno de sus pasos, y las piezas de su dibujo |
| `fig`, `svg`, `box`, `label`, `line`, `arrow`, `under`, `over` | The figure of a term, with `assets/figures.js` / La figura de un término, con `assets/figures.js` |

A name of code goes between backticks in the texts of the page: `` `getBean` ``. In a drawing, in a tip and in what a beat adds, it goes as it is. / Un nombre de código va entre tildes invertidas en los textos de la página: `` `getBean` ``. En un dibujo, en una pista y en lo que agrega un paso, va tal cual.

## The scenes / Las escenas

A scene tells one part of the story of the lesson, over the drawing of that scene. Its text is a list of two to five beats, of one or two sentences each. A beat says what the reader sees happen and then what it means, and its moves say what the drawing shows meanwhile. A beat in which nothing moves, appears or is marked is not a beat: it goes in the rule. The scenes are one story: each one starts where the previous one ended.

Una escena cuenta una parte de la historia de la lección, sobre el dibujo de esa escena. Su texto es una lista de dos a cinco pasos, de una o dos oraciones cada uno. Un paso dice lo que quien lee ve pasar y después qué significa, y sus movimientos dicen qué muestra el dibujo mientras tanto. Un paso en el que nada se mueve, aparece o se marca no es un paso: va en la regla. Las escenas son una sola historia: cada una empieza donde terminó la anterior.

This is a real beat, of the second scene of the lesson about who creates the objects: / Este es un paso real, de la segunda escena de la lección sobre quién crea los objetos:

```js
M(
  'Then it creates the service and gives it that same repository through the constructor. That is dependency injection.',
  'Después crea el servicio y le da ese mismo repositorio por el constructor. Eso es la inyección de dependencias.',
  {
    go: ['memberRepository', 'repository', 'slot-service', 'green'],
    add: [
      ['bean', 'service', 450, 306, 230, 'memberService', 'MemberService'],
      ['inject', 565, 199, 565, 303, B('injection', 'inyección')],
    ],
    at: 'service',
  },
)
```

| Move / Movimiento | What it does / Qué hace |
|---|---|
| `go: [label, from, to, color]` | A token travels once from one place to another / Una ficha viaja una vez de un lugar a otro |
| `add: [[kind, ...], ...]` | Drawings that stay for the rest of the scene / Dibujos que quedan por el resto de la escena |
| `mark: [id, ...]` | Objects that are highlighted; a line of code is marked with `panel:3` / Objetos que se resaltan; una línea de código se marca con `panel:3` |
| `at: place` | What the bubble talks about; by default, where the token arrives / De qué habla la burbuja; por defecto, adonde llega la ficha |

A place is the id of an object of the drawing of that scene, the id of something that an earlier beat added, or a point `[x, y]`. A color is a name of the palette: `orange`, `green`, `purple`, `blue`, `red`. The kinds of `add` are `bean`, `object`, `recipe`, `ring`, `output` (these five start with their id), `inject`, `call`, `arrow`, `card`, `pill`, `chip`, `text`, `panel`, `gone`, `cross` and `dot`; `beats()` in `assets/visuals.js` has their arguments. `['output', 'out', 35, 388, 290, 'TERMINAL', ['paid: Ana']]` is a terminal that arrives with its beat, so that an error is not in sight before it happens; its lines are `out:1`, `out:2`... A bean that a beat adds goes over its place, drawn empty in the model (`state: 'ghost'`).

Un lugar es el id de un objeto del dibujo de esa escena, el id de algo que agregó un paso anterior, o un punto `[x, y]`. Un color es un nombre de la paleta: `orange`, `green`, `purple`, `blue`, `red`. Las clases de `add` son `bean`, `object`, `recipe`, `ring`, `output` (estas cinco empiezan con su id), `inject`, `call`, `arrow`, `card`, `pill`, `chip`, `text`, `panel`, `gone`, `cross` y `dot`; `beats()` en `assets/visuals.js` tiene sus argumentos. `['output', 'out', 35, 388, 290, 'TERMINAL', ['paid: Ana']]` es una terminal que llega con su paso, así un error no se ve antes de que ocurra; sus líneas son `out:1`, `out:2`... Un bean que agrega un paso va sobre su lugar, dibujado vacío en el modelo (`state: 'ghost'`).

A beat moves, adds and marks; it does not redraw the model. When something of the model has to change in the middle of a scene, there are three ways: draw it from the start in the state `ghost` and let the beat add it on top, in the same place and with the same size, so that it covers it whole; cross out what goes away, with `gone` or `cross`; or cut the scene there, because each scene draws the model again with `step`. The same holds for what an earlier beat added. / Un paso mueve, agrega y marca; no redibuja el modelo. Cuando algo del modelo tiene que cambiar en el medio de una escena, hay tres maneras: dibujarlo desde el principio en estado `ghost` y que el paso lo agregue encima, en el mismo lugar y del mismo tamaño, así lo tapa entero; tachar lo que se va, con `gone` o `cross`; o cortar la escena ahí, porque cada escena vuelve a dibujar el modelo con `step`. Lo mismo vale para lo que agregó un paso anterior.

What covers is a filled piece: `bean`, `object`, `recipe`, `card`, `panel`, `pill`, `chip` or `output`, over the whole text that was there. `text`, `ring`, `cross`, `gone` and the arrows cover nothing, and the small tag on the edge of an object, like `new`, stays in sight when only the object is covered. A text over another one, or half covered, is a failure of `shots.mjs`. The way out: add first a `panel` that covers whole what was there, tag included, and then the new piece; if it does not fit, cut the scene. / Tapa una pieza rellena: `bean`, `object`, `recipe`, `card`, `panel`, `pill`, `chip` u `output`, sobre el texto entero que había ahí. `text`, `ring`, `cross`, `gone` y las flechas no tapan nada, y la etiqueta chica del borde de un objeto, como `new`, sigue a la vista cuando se tapa solo el objeto. Un texto encima de otro, o tapado a medias, es una falla de `shots.mjs`. La salida: agregar primero un `panel` que tape entero lo que había, con su etiqueta, y después la pieza nueva; si no entra, cortar la escena.

The rule is written in plain words and names the limit: what happens, and until where it holds. / La regla se escribe en lenguaje llano y nombra el límite: qué pasa, y hasta dónde vale.

The bubble goes by itself where it covers least, and the reader can move it: by its bar, with the mouse or a finger, or from its handle, with the arrow keys. It never leaves the drawing, and it stays where the reader left it for the rest of that scene. On a phone it goes below the drawing and has no handle. / La burbuja va sola adonde menos tapa, y el lector la puede mover: de su barra, con el mouse o el dedo, o desde su manija, con las flechas. Nunca sale del dibujo, y queda donde el lector la dejó por el resto de esa escena. En un teléfono va debajo del dibujo y no tiene manija.

## The drawing / El dibujo

One visual language in the whole course, so that the reader learns to read it once. / Un solo lenguaje visual en todo el curso, así quien lee aprende a leerlo una sola vez.

| Color | Meaning / Significado |
|---|---|
| Orange / Naranja | What you write / Lo que escribís |
| Green / Verde | What the container keeps / Lo que el contenedor guarda |
| Purple / Violeta | Who calls: a test, a request, another bean / Quien llama: un test, un request, otro bean |
| Blue / Azul | What Spring adds and decides: proxies, post processors, auto-configuration, filters, interceptors / Lo que Spring agrega y decide: proxies, post processors, auto-configuration, filtros, interceptores |
| Red / Rojo | What fails / Lo que falla |

The container goes in the centre or to the right, who calls is outside, and the code that matters is in the drawing. The mark of the moment is in every scene: `start` while the context is built, `call` when a call goes through, `stop` when the context closes and its beans are destroyed. What happens before all that, as when the project is built, or without a container, says its own moment in a few words, the same ones in every lesson: `k.moment(t('at build time', 'al construir'), info)`. / El contenedor va en el centro o a la derecha, quien llama está afuera, y el código que importa está en el dibujo. La marca del momento está en todas las escenas: `start` mientras se arma el contexto, `call` cuando pasa una llamada, `stop` cuando el contexto se cierra y sus beans se destruyen. Lo que pasa antes de todo eso, como al construir el proyecto, o sin un contenedor, dice su propio momento en pocas palabras, las mismas en todas las lecciones: `k.moment(t('at build time', 'al construir'), info)`.

`model(k)` returns the SVG of a drawing of 760 x 460. `k.step` is the scene, 0, 1 or 2, and `k.t(en, es)` picks a text. The mark of the moment is above and the title takes until y 76: draw between y 92 and y 450, and between x 35 and x 725. / `model(k)` devuelve el SVG de un dibujo de 760 x 460. `k.step` es la escena, 0, 1 o 2, y `k.t(en, es)` elige un texto. La marca del momento está arriba y el título llega hasta y 76: dibujá entre y 92 e y 450, y entre x 35 y x 725.

```js
model(k) {
  const { step, t, C } = k;
  let s = k.heading(t('PROXIES', 'PROXIES'), t('What the scene claims.', 'Lo que afirma la escena.'));
  s += k.moment('call');
  s += k.caller('test', 35, 200, 140, t('a test', 'un test'), 'pay(fee)');
  s += k.container('container', 330, 108, 395, 300);
  s += k.ring('ring', 380, 170, 290, 120, 'FeeService$$EnhancerBySpringCGLIB');
  s += k.bean('fees', 420, 205, 210, 'feeService', 'FeeService', { info: t('Your object.', 'Tu objeto.') });
  s += k.call(179, 225, 376, 225);
  return s;
}
```

| Piece / Pieza | Arguments / Argumentos |
|---|---|
| `heading` | `(name in capitals, claim)` |
| `moment` | `('start')`, `('call')` or / o `('stop')`, once in every scene / una vez en cada escena. Any other text is a moment of its own, alone in the mark: `(text, info)` / Cualquier otro texto es un momento propio, solo en la marca: `(text, info)`. With `stop` the mark starts at x 437: a shorter name in the heading / Con `stop` la marca empieza en x 437: un nombre más corto en el título |
| `code` | `(id, x, y, w, title, lines, { mark, off, info, lines, size })`. Each line is `id:1`, `id:2`... Its height is `k.codeHeight(n)`, 34 + 17 for each line. A letter is about 7.1 wide / Una letra mide unos 7,1 de ancho |
| `bean` | `(id, x, y, w, name, type, { scope, info, state })`, 56 high. `state`: `'ghost'`, not there yet / todavía no está; `'gone'`, it left / se fue |
| `object` | The same, for an object created by your code with `new`: it is not a bean / Igual, para un objeto que creó tu código con `new`: no es un bean |
| `recipe` | The same, for the definition of a bean / Igual, para la definición de un bean |
| `container` | `(id, x, y, w, h, label, { info, state })`. Draw it before what goes inside / Dibujalo antes de lo que va adentro |
| `ring` | `(id, x, y, w, h, class name, { info })`: a proxy. Then its bean, 16 or more from the sides and 24 from the top / un proxy. Después su bean, a 16 o más de los costados y 24 de arriba |
| `caller` | `(id, x, y, w, label, sub, { info })`, 50 high |
| `inject` | `(x, y, x2, y2, { label, dash })`: from the bean that is given to the one that asked / del bean que se da al que lo pidió |
| `call` | `(x, y, x2, y2, { label, back })`: `back` is the answer / `back` es la respuesta |
| `gate` | `(id, x, y, h, label, { open, sub, info })`: a filter, an interceptor; 40 wide / un filtro, un interceptor; 40 de ancho |
| `sources` | `(x, y, w, [{ id, name, rows, mark, off }, ...])`: the pile of property sources; its height is `k.sourcesHeight(trays)` / la pila de property sources |
| `output` | `(id, x, y, w, title, lines)`: what a terminal shows / lo que muestra una terminal |
| `box`, `cyl` | `(x, y, w, h, label, sub, color, id, info)`: what is not of Spring, like a server, and a database. Unlike the other pieces, the `id` is near the end / lo que no es de Spring, como un servidor, y una base de datos. A diferencia de las demás piezas, el `id` va casi al final |
| `pill`, `chip` | `(x, y, w, label, color)`, 29 high / de alto; `(x, y, label, color, ink)`, 22 high and as wide as its text, with an edge / de alto y tan ancho como su texto, con borde |
| `zone` | `(x, y, w, h, title, color)`: a dashed area / un área punteada |
| `txt`, `mono` | `(x, y, text, size, color, anchor)`: a note, and the same in the letter of the code / una nota, y lo mismo en la letra del código |
| `line`, `arrow`, `route`, `cross` | `(x, y, x2, y2, color, dash)`, straight / recta; the same, curved / igual, curva; `([[x, y], ...], color, dash)`; `(x, y, r)` |

- Every object that a beat names has an id, and an `info`: the text of whoever selects it. / Todo objeto que nombra un paso tiene un id, y un `info`: el texto de quien lo selecciona.
- `check.mjs` and `shots.mjs` draw every state that the controls offer, all together, in both languages: a text has to stay in its box in all of them. / `check.mjs` y `shots.mjs` dibujan cada estado que ofrecen los controles, todos juntos, en los dos idiomas: un texto tiene que quedar en su caja en todos.
- Beside the lab, the drawing is at the first beat of the first scene. Another drawing has to be asked for, step by step, with `beside`: `{ scene: 1 }` is the second scene at its first beat; `{ scene: 1, beat: 2 }`, at its third; `{ scene: 1, state: { by: 'hand' } }`, with its control `by` in `hand`, and without what the beats add, because they are told over the first state. `scene`, alone in the step, does not change the drawing: it says which scene its button plays. **What is beside a step never answers its prediction, nor the one of a later step.** No program checks that: whoever writes the lesson looks at each picture `labN` beside its question. / Al lado del laboratorio, el dibujo está en el primer paso de la primera escena. Otro dibujo hay que pedirlo, paso por paso, con `beside`: `{ scene: 1 }` es la segunda escena en su primer paso; `{ scene: 1, beat: 2 }`, en el tercero; `{ scene: 1, state: { by: 'hand' } }`, con su control `by` en `hand`, y sin lo que agregan los pasos de la escena, porque se cuentan sobre el primer estado. `scene`, sola en el paso, no cambia el dibujo: dice qué escena reproduce su botón. **Lo que se ve al lado de un paso nunca contesta su predicción, ni la de un paso posterior.** Eso no lo comprueba ningún programa: quien escribe la lección mira cada captura `labN` junto a su pregunta.
- A name of code goes as the program writes it, and a text of its own goes through `t`. / Un nombre de código va como lo escribe el programa, y un texto propio pasa por `t`.
- Leave a free place for the bubble in each scene. On a laptop it takes about 420 x 130 units of the drawing, with a beat of two sentences; a short beat takes less. It looks for the emptiest place near its object, and `shots.mjs` fails when it covers the object that it talks about, another one that the beat marks, the title of the drawing or the mark of the moment: shorten the beat, move `at` to a smaller object, or leave more room. On a phone it goes below the drawing and covers nothing. / Dejá en cada escena un lugar libre para la burbuja. En una laptop ocupa unas 420 x 130 unidades del dibujo, con un paso de dos oraciones; un paso corto ocupa menos. Busca el lugar más vacío cerca de su objeto, y `shots.mjs` falla cuando tapa el objeto del que habla, otro que marca el paso, el título del dibujo o la marca del momento: acortá el paso, llevá `at` a un objeto más chico, o dejá más lugar. En un teléfono va debajo del dibujo y no tapa nada.
- A phone shows the drawing at less than half its size: there it is an overview, and it is read with the button "Read it larger", one pixel for each unit. No text is smaller than 9; `shots.mjs` measures it. / Un teléfono muestra el dibujo a menos de la mitad de su tamaño: ahí es una vista general, y se lee con el botón «Leelo más grande», un píxel por unidad. Ningún texto mide menos de 9; `shots.mjs` lo mide.
- `k.toggle(key, en, es, [[value, en, es], ...], current)` gives the reader two or more states of the drawing, with `const current = k.value(key, first)`; `k.range` and `k.field` do the same with a number and a text. Each scene plays over its first state. `shots.mjs` leaves one picture of each state, `sceneN-state-...`: look at them. / `k.toggle(...)` le da a quien lee dos o más estados del dibujo, con `const current = k.value(key, first)`; `k.range` y `k.field` hacen lo mismo con un número y un texto. Cada escena se reproduce sobre su primer estado. `shots.mjs` deja una captura de cada estado, `sceneN-state-...`: miralas.

## The lab / El laboratorio

Lesson N uses the module `labs/labNN`, with its package `club.labNN`. The cast is a neighbourhood club, the same in the whole course: members (`Member`), fees (`Fee`), payments (`Payment`) and court bookings (`Booking`), with three roles: `MEMBER`, `TREASURER` and `ADMIN`. The code and its comments are in English, short, and written for whoever reads them from the lesson.

La lección N usa el módulo `labs/labNN`, con su paquete `club.labNN`. El elenco es un club de barrio, el mismo en todo el curso: socios (`Member`), cuotas (`Fee`), pagos (`Payment`) y reservas de cancha (`Booking`), con tres roles: `MEMBER`, `TREASURER` y `ADMIN`. El código y sus comentarios van en inglés, cortos, y escritos para quien los lee desde la lección.

[`LABS.md`](LABS.md) has the rules of a module: what it brings, the order of its experiments, how to keep a warning of Spring out of the output, and what can be done in the container. Its `package-info.java` is only a filler: delete it when you write the first class. / [`LABS.md`](LABS.md) tiene las reglas de un módulo: qué trae, el orden de sus experimentos, cómo dejar un aviso de Spring afuera de la salida, y qué se puede hacer en el contenedor. Su `package-info.java` es solo un relleno: borralo al escribir la primera clase.

An experiment is a JUnit 5 test method. Its name is unique in its lab; a comment above it says what it shows; it prints a few stable lines, in English, and checks the same thing with assertions. No dates, no hashes, no order that changes from one run to another. What a step asks to see in the debugger also has an assertion. / Un experimento es un método de test de JUnit 5. Su nombre es único en su laboratorio; un comentario arriba dice qué muestra; imprime unas pocas líneas estables, en inglés, y comprueba lo mismo con aserciones. Sin fechas, ni hashes, ni un orden que cambie de una corrida a otra. Lo que un paso pide mirar en el depurador tiene además una aserción.

```java
/** The container creates both objects from their recipes and connects them. */
@Test
void withContainer() {
    try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
        MemberService service = context.getBean(MemberService.class);
        MemberRepository repository = context.getBean(MemberRepository.class);

        System.out.println(service.greet(1));
        System.out.println("Is its repository the bean? " + (service.repository() == repository));

        assertEquals("Hello, Ana", service.greet(1));
        assertSame(repository, service.repository());
    }
}
```

### A step / Un paso

```js
{
  title: B('Let the container do it', 'Que lo haga el contenedor'),
  text: B('What to do, and where.', 'Qué hacer, y dónde.'),
  open: ['ClubConfig.java', 'WhoCreatesTest.java'],   // files of the lab, by name / archivos del laboratorio, por nombre
  predict: B('A question that can be answered wrong.', 'Una pregunta que se puede contestar mal.'),
  scene: 1,                                           // the one that its button plays, from 0 / la que reproduce su botón, desde 0
  run: 'withContainer',                               // the experiment / el experimento
  see: [
    T('What it means.', 'Qué significa.', 'Hello, Ana', 'Is its repository the bean? true'),
    I('What the debugger shows.', 'Qué muestra el depurador.'),
  ],
  why: B('Why it happened.', 'Por qué pasó.'),
  limit: B('What it does not prove.', 'Qué no prueba.'),
  change: {                                           // optional / opcional
    text: B('Which line to change.', 'Qué línea cambiar.'),
    result: B('What happens then.', 'Qué pasa entonces.'),
    covered: 'testRepositoryInContainer',             // the experiment that checks it / el experimento que lo comprueba
  },
}
```

From `run` and the number of the lesson, the page writes the line for Docker and the one for a JDK 17, says which class and which method to run in the IDE, and shows the code of the method, read from the kit by the build. No line is written by hand. / De `run` y el número de la lección, la página escribe la línea de Docker y la de un JDK 17, dice qué clase y qué método correr en el IDE, y muestra el código del método, que el build lee del kit. Ninguna línea se escribe a mano.

| Instead of `run` / En lugar de `run` | What it does / Qué hace |
|---|---|
| `all: true` | Every experiment of the lab / Todos los experimentos del laboratorio |
| `app: true` | Starts the application of the lab on `http://127.0.0.1:18100`; it says what to open with `W` / Levanta la aplicación del laboratorio; dice qué abrir con `W` |
| `tool: 'deps'` | The dependency tree of the lab / El árbol de dependencias del laboratorio |
| `tool: 'package'` | Builds its jar or its war, and shows what is inside / Arma su jar o su war, y muestra qué tiene adentro |
| `tool: 'runjar'` | Builds it and starts it with `java -jar` on `http://127.0.0.1:18100`; like `app`, it says what to open with `W` / Lo arma y lo arranca con `java -jar`; como `app`, dice qué abrir con `W` |
| `case: 'name'` | A case of a practice without a guide: see below / Un caso de una práctica sin guía: mirá más abajo |
| `terminal: 'line'` | A line that is not of the launcher, such as `cd labs`; `{ docker, jdk }` if each one has its own. Its explanation goes in `assets/commands.js`. Never for an application: nothing would stop it / Una línea que no es del lanzador, como `cd labs`; `{ docker, jdk }` si cada uno tiene la suya. Su explicación va en `assets/commands.js`. Nunca para una aplicación: nada la frenaría |
| `ide: B(...)` | What to do in the IDE, alone or beside `run`, for example with a breakpoint / Qué hacer en el IDE, solo o junto a `run`, por ejemplo con un breakpoint |

A step says one of these and nothing else about the line: with `tool: 'deps'`, the page writes `docker compose run --rm lab 33 deps` and `java Lab.java 33 deps`, and explains each part. A step with a `tool` has `predict`, `why` and `limit`, and quotes some of its lines with `T`. / Un paso dice uno de estos y nada más sobre la línea: con `tool: 'deps'`, la página escribe las dos líneas y explica cada parte. Un paso con un `tool` tiene `predict`, `why` y `limit`, y cita algunas de sus líneas con `T`.

A step that starts the application says every address that the reader opens, with what it answers. `test-labs.mjs` starts the application, asks for each one as a browser does, and compares the status and the text. The status is 200 if it does not say another one; the text can be a list; `user` is `'name:password'`, for an address that asks who you are. / Un paso que levanta la aplicación dice cada dirección que abre quien lee, con lo que contesta. `test-labs.mjs` levanta la aplicación, pide cada una como lo hace un navegador, y compara el código de estado y el texto. El código es 200 si no dice otro; el texto puede ser una lista; `user` es `'nombre:contraseña'`, para una dirección que pregunta quién sos.

```js
app: true,
see: [
  T('The port, when it starts.', 'El puerto, al arrancar.', 'the line of the log / la línea del log'),
  W('The member, written as JSON.', 'El socio, escrito como JSON.', '/members/1', { text: '{"id":1,"name":"Ana"}' }),
  W('Nobody answers this address.', 'Esta dirección no la atiende nadie.', '/nothing', { status: 404 }),
],
```

- The lines of `T` are copied from the real output, in its order, the same in both languages. `test-labs.mjs` fails when one is missing, and says in a NOTE which lines the step leaves out. / Las líneas de `T` se copian de la salida real, en su orden, iguales en los dos idiomas. `test-labs.mjs` falla si falta una, y dice en una NOTE qué líneas deja afuera el paso.
- **A line is compared whole.** The spaces at its beginning count, and so does the level of a line of the log, with the spaces that fill it up to five letters: `INFO  TomcatWebServer: Tomcat started...`, and not `TomcatWebServer: Tomcat started...`. Only the spaces at the end do not count. Copy it from `.qa/labs/`, where each run leaves what it printed. / **Una línea se compara entera.** Cuentan los espacios del principio, y también el nivel de una línea del log, con los espacios que lo completan hasta cinco letras: `INFO  TomcatWebServer: Tomcat started...`, y no `TomcatWebServer: Tomcat started...`. Solo no cuentan los espacios del final. Copiala de `.qa/labs/`, donde cada corrida deja lo que imprimió.
- A step with an experiment has `predict`, `why` and `limit`, and every experiment of the lab is used by a step or covers a change. / Un paso con un experimento tiene `predict`, `why` y `limit`, y todo experimento del laboratorio lo usa un paso o cubre un cambio.
- A change that breaks an assertion says so: `FAILED` is a result. Make the change once and look, before writing its result. / Un cambio que rompe una aserción lo dice: `FAILED` es un resultado. Hacé el cambio una vez y mirá, antes de escribir su resultado.
- The lines have no quotes, `$`, backticks or redirections: they run the same in PowerShell, bash and zsh. / Las líneas no llevan comillas, `$`, tildes invertidas ni redirecciones: corren igual en PowerShell, bash y zsh.

### A practice without a guide / Una práctica sin guía

The capstone does not say what to do. Its lab is a whole application with things that do not work, and each one is a **case**: a step with what somebody of the club noticed, the experiment that checks the repair, what that experiment prints before it, three hints that open one at a time, what it prints once it is repaired, and the solution, closed until the reader asks for it. / La integradora no dice qué hacer. Su laboratorio es una aplicación entera con cosas que no andan, y cada una es un **caso**: un paso con lo que alguien del club notó, el experimento que comprueba el arreglo, lo que ese experimento imprime antes, tres pistas que se abren de a una, lo que imprime cuando está arreglado, y la solución, cerrada hasta que quien lee la pide.

```js
{
  title: B('A payment that nobody recorded', 'Un pago que nadie registró'),        // the symptom / el síntoma
  text: B('What somebody noticed, in their words.', 'Lo que alguien notó, con sus palabras.'),
  predict: B('What do you suspect, and where will you look?', '¿Qué sospechás, y dónde vas a mirar?'),   // optional / opcional
  case: 'recordsWhatItCharges',      // the experiment that checks it / el experimento que lo comprueba
  after: 1,                          // how many of the first cases it needs repaired; 0 if it is left out
  fails: ['Recorded: 0', 'FAILED recordsWhatItCharges (CapstoneTest.java:61)', '  Payments recorded ==> expected: <1> but was: <0>'],
  hints: [
    B('Where to look.', 'Dónde mirar.'),
    B('What to compare, or what to ask Actuator.', 'Qué comparar, o qué preguntarle a Actuator.'),
    B('Which mechanism is not doing its work. Never the line to write.', 'Qué mecanismo no hace su trabajo. Nunca la línea a escribir.'),
  ],
  see: [T('The payment is there.', 'El pago está.', 'Recorded: 1')],
  why: B('The cause, and why the repair works. Shown with the solution.', 'La causa, y por qué funciona el arreglo. Se muestra con la solución.'),
  limit: B('What the repair does not solve.', 'Qué no resuelve el arreglo.'),
}
```

The solution of a case is `labs/labNN/solution/<case>.diff`. It is outside `src`, so Maven does not compile it and it does not get in the way; it travels in the kit, and the page shows it as it is written. `---` names a file of the lab, `@@` opens each piece, and each line starts with a space if it stays, `-` if it goes, `+` if it comes. A piece needs at least one line that is already there, and has to fit in one place of the file, with its indentation. / La solución de un caso es `labs/labNN/solution/<caso>.diff`. Está afuera de `src`, así que Maven no la compila y no estorba; viaja en el kit, y la página la muestra como está escrita. `---` nombra un archivo del laboratorio, `@@` abre cada pedazo, y cada línea empieza con un espacio si queda, `-` si se va, `+` si llega. Un pedazo necesita al menos una línea que ya esté, y tiene que entrar en un solo lugar del archivo, con su sangría.

```diff
--- src/main/java/club/lab57/PaymentService.java
@@
-    a line that goes
+    the line that takes its place
     a line that stays
```

- **The text says the symptom, never the cause**: who noticed it, what they expected and what they saw. It names no class, annotation or property. Neither do the name of the experiment and what it prints, and no comment of the lab says that something is wrong. / **El texto dice el síntoma, nunca la causa**: quién lo notó, qué esperaba y qué vio. No nombra ninguna clase, anotación ni propiedad. Tampoco el nombre del experimento ni lo que imprime, y ningún comentario del laboratorio dice que algo está mal.
- **The experiment checks a result, never the code**: a row, a status, a bean that is there. It accepts any design that gives that result, and its assertions have a message that says what was measured. Before you finish, try by hand the repair that somebody would do wrong, and look that it still fails. / **El experimento comprueba un resultado, nunca el código**: una fila, un código de estado, un bean que está. Acepta cualquier diseño que dé ese resultado, y sus aserciones tienen un mensaje que dice qué se midió. Antes de terminar, probá a mano el arreglo que alguien haría mal, y mirá que siga fallando.
- **The order.** A defect that does not let the application start hides the others: its case goes first, its text says so, and the ones that follow say `after: 1`. Their `fails` is what they print once the first one is repaired, and the page says it. After the first, the reader takes them in any order: no other case needs a previous one. / **El orden.** Un defecto que no deja arrancar la aplicación tapa a los demás: su caso va primero, su texto lo dice, y los que siguen dicen `after: 1`. Su `fails` es lo que imprimen una vez arreglado el primero, y la página lo dice. Después del primero, quien lee los toma en cualquier orden: ningún otro caso necesita uno anterior.
- **`after: n` is for any step of that lesson.** It is how `test-labs.mjs` knows on which code to run it. A step that looks at the application with Actuator is `app: true, after: 1`, and says with `W` what it answers before the other repairs; the last one, `all: true, after: 5`, runs the whole lab, and quotes the lines of the experiments in the order of `@Order`. / **`after: n` vale para cualquier paso de esa lección.** Así sabe `test-labs.mjs` sobre qué código correrlo. Un paso que mira la aplicación con Actuator es `app: true, after: 1`, y dice con `W` qué contesta antes de los otros arreglos; el último, `all: true, after: 5`, corre el laboratorio entero, y cita las líneas de los experimentos en el orden de `@Order`.
- **The three scenes, the three questions, the takeaway and the source are those of any lesson.** The drawing is beside the lab, so no scene may give a case away: they tell how to look, over the whole application, and not what is wrong. For example, where a failure at startup shows; what a call goes through before it reaches your code; and which evidence closes a case. / **Las tres escenas, las tres preguntas, «Para llevarte» y la fuente son los de cualquier lección.** El dibujo está al lado del laboratorio, así que ninguna escena puede delatar un caso: cuentan cómo mirar, sobre la aplicación entera, y no qué está mal. Por ejemplo, dónde se ve una falla del arranque; qué atraviesa una llamada antes de llegar a tu código; y qué evidencia cierra un caso.
- `check.mjs` asks for three hints, none with a line of the solution; a line `FAILED` of that experiment in `fails`; no `open` and no `change`; one solution for each case, which fits in the code as it comes, alone and after the ones before it; and no file of the lab with a word such as bug or defect. / `check.mjs` pide tres pistas, ninguna con una línea de la solución; una línea `FAILED` de ese experimento en `fails`; ningún `open` ni `change`; una solución por caso, que entre en el código como viene, sola y después de las anteriores; y ningún archivo del laboratorio con una palabra como bug o defect.
- `test-labs.mjs` runs each case twice: before its repair it has to fail with the lines of `fails`, and with its solution it has to pass with the ones of `see`. Then the whole lab: as it comes every case fails, and with all the solutions everything passes. It works on copies, and never changes `labs/`. / `test-labs.mjs` corre cada caso dos veces: antes de su arreglo tiene que fallar con las líneas de `fails`, y con su solución tiene que pasar con las de `see`. Después el laboratorio entero: como viene fallan todos los casos, y con todas las soluciones pasa todo. Trabaja sobre copias, y nunca cambia `labs/`.

## The questions / Las preguntas

Three for each lesson. The first one names its central distinction; the other two test it from another angle: a configuration, a failure, a number. / Tres por lección. La primera nombra su distinción central; las otras dos la prueban desde otro ángulo: una configuración, una falla, un número.

- A wrong option is an error that somebody who misread the lesson would defend, never a joke. / Una opción incorrecta es un error que defendería alguien que leyó mal la lección, nunca un chiste.
- The right option goes in the place that `--plan` says. It is the longest one in one question at most, and never more than 1.3 times as long as the others: write the wrong ones as long and as concrete. In the whole course it is neither the longest nor the shortest in more than four questions out of ten. / La opción correcta va en el lugar que dice `--plan`. Es la más larga en una pregunta como mucho, y nunca mide más de 1,3 veces las otras: escribí las incorrectas igual de largas y de concretas. En el curso entero no es ni la más larga ni la más corta en más de cuatro preguntas de cada diez.
- `why` has one text for each wrong option, of 200 characters at most, that says why it is not that one and does not say which one it is; `null` in the place of the right one, whose text is the explanation. / `why` tiene un texto por cada opción incorrecta, de 200 caracteres como mucho, que dice por qué no es esa y no dice cuál es; `null` en el lugar de la correcta, cuyo texto es la explicación.

Each question has a **tip**: a short animation of the same mechanism with other data, from daily life or from the club, moved by the reader. The first `cut` steps are the tip: two or more, they name no option and stop before the consequence, often with a question. The rest is seen only after the right answer, and says what each thing stood for. / Cada pregunta tiene una **pista**: una animación corta del mismo mecanismo con otros datos, de la vida diaria o del club, que mueve quien lee. Los primeros `cut` pasos son la pista: dos o más, no nombran ninguna opción y se cortan antes de la consecuencia, muchas veces con una pregunta. El resto se ve solo después de la respuesta correcta, y dice qué representaba cada cosa.

```js
tip(
  2,
  at('A lamp that comes with its bulb welded.', 'Una lámpara que viene con la bombita soldada.', {
    l1: P.B(50, 50, 210, 90, ['Lamp A', 'Lámpara A']),
    b1: P.R(127, 146, ['white', 'blanca'], 'bad', 56),
  }),
  at('This one comes with an empty socket and a label.', 'Esta viene con un portalámparas vacío y una etiqueta.', {
    b2: P.R(457, 146, 'E27', 'dim', 56),
    ...P.Q(['What does it say, and what does it not?', '¿Qué dice, y qué no?']),
  }),
  at('It says what it needs, and somebody else gives it.', 'Dice qué necesita, y otro se lo da.', {
    b2: P.R(457, 146, ['red', 'roja'], 'ok', 56),
  }),
)
```

The drawing of a tip is 640 x 220. Its pieces are `P.B` (a box), `P.R` (a small cell, 26 high), `P.L` (a frame), `P.A` (an arrow), `P.X` (a text), `P.Q` and `P.H` (the line below and the line above), and `P.chain`, `P.tray` and `P.opts`, whole drawings; `assets/tips.js` has their arguments. A step says only what changes: a piece with the same name moves or changes, and `null` takes it away. Classes: `ok`, `bad`, `hot`, `gold`, `dim`, `off`. / El dibujo de una pista mide 640 x 220. Un paso dice solo lo que cambia: una pieza con el mismo nombre se mueve o cambia, y `null` la saca.

## The words / Las palabras

One concept, one name, in the whole course. `src/vocabulary.js` has the names in both languages and the lesson that owns each one; before writing, read the ones of the lessons before yours. A lesson explains the terms that it owns in `terms`, and only names the others: the page links them. / Un concepto, un nombre, en todo el curso. `src/vocabulary.js` tiene los nombres en los dos idiomas y la lección a la que le toca cada uno; antes de escribir, leé los de las lecciones anteriores a la tuya. Una lección explica en `terms` los términos que le tocan, y a los demás solo los nombra: la página los enlaza.

```js
{
  id: 'bean',                                                  // from src/vocabulary.js / de src/vocabulary.js
  short: B('One or two sentences.', 'Una o dos oraciones.'),   // the summary when pointed at / el resumen al pasar el puntero
  more: B('What follows from it.', 'Qué se desprende de eso.'),
  match: { en: ['bean', 'beans'], es: ['bean', 'beans'] },     // the words that link to it / las palabras que lo enlazan
  skip: { en: ['...'], es: ['...'] },                          // phrases where that word is another thing / frases donde esa palabra es otra cosa
  see: ['container'],
  scene: 2,                                                    // the scene that its card shows, or a figure / la escena que muestra su ficha, o una figure
}
```

A term that is not in the vocabulary also has `term: B(name, nombre)`; a name that is the same in both languages is written once, `term: B('@Before')`. Only the name of a term may be like that: any other text says its two languages, and `match` too. A word with a capital letter links only as it is written. After writing one, look at each link in its sentence: a common word can be something else. If it is, `skip` of the term has the phrase where it happens, with the words around, in its language: with `skip: { en: ['it tests'], es: [] }`, "tests" stays a verb there and links in the other sentences. A phrase of `skip` is matched whole and holds in the whole course. When most of the uses are something else, the name itself is too common: ask whoever maintains `src/vocabulary.js` for one of two words. / Un término que no está en el vocabulario lleva además `term: B(name, nombre)`; un nombre que es igual en los dos idiomas se escribe una vez, `term: B('@Before')`. Solo el nombre de un término puede ir así: cualquier otro texto dice sus dos idiomas, y `match` también. Una palabra con mayúscula enlaza solo como está escrita. Después de escribir uno, mirá cada enlace en su oración: una palabra común puede ser otra cosa. Si lo es, `skip` del término lleva la frase donde pasa, con las palabras de alrededor, en su idioma: con `skip: { en: ['it tests'], es: [] }`, «tests» ahí queda como verbo y enlaza en las demás oraciones. Una frase de `skip` se busca entera y vale en todo el curso. Cuando la mayoría de los usos son otra cosa, el nombre mismo es demasiado común: pedile a quien mantiene `src/vocabulary.js` uno de dos palabras.

The Spanish is from the Río de la Plata, with voseo: abrí, corré, mirá, fijate; with a pronoun the accent goes away: correlo, ponelo, cambialo. / El español es rioplatense, con voseo: abrí, corré, mirá, fijate; con un pronombre pierde la tilde: correlo, ponelo, cambialo.

- They stay in English in the Spanish text, because the exam and the documentation are in English / Quedan en inglés en el texto en español, porque el examen y la documentación están en inglés: bean, scope, singleton, prototype, property, property source, profile, proxy, aspect, advice, pointcut, join point, weaving, callback, propagation, isolation level, commit, rollback, starter, auto-configuration, endpoint, health indicator, slice, controller, request, response, stereotype, and every name of an annotation, a class, a method or a property / y todo nombre de anotación, clase, método o property. They keep the gender of their Spanish: «la property», «la propagation», «la auto-configuration», «el profile». The summary of each one in the glossary ends with its Spanish, once. / Conservan el género de su español. El resumen de cada uno en el glosario termina con su español, una sola vez: «En español, «perfil».»
- They go in Spanish, and the glossary shows their English name / Van en español, y el glosario muestra su nombre en inglés: contenedor, contexto, inyección de dependencias, configuración, anotación, ciclo de vida, transacción, repositorio, entidad, consulta, autenticación, autorización, filtro, métrica and / y prueba.
- **Recipe / Receta** is the definition of one bean, one for each bean. A configuration class is where recipes are written: it is not a recipe, and it has several. / es la definición de un bean, una por bean. Una clase de configuración es donde están escritas las recetas: no es una receta, y tiene varias.
- **Aspect and stereotype** are written like that in Spanish too, as advice and pointcut are: «un aspect», «los stereotypes». / **Aspect y stereotype** se escriben así también en español, como advice y pointcut: «un aspect», «los stereotypes».
- **Prueba** is the activity, and the kind of test as a concept: «prueba de integración», «las pruebas con Boot». **Test** is a class or a method that is there: «el test `withContainer`», «corré los tests del módulo». / **Prueba** es la actividad, y la clase de prueba como concepto: «prueba de integración», «las pruebas con Boot». **Test** es una clase o un método concretos: «el test `withContainer`», «corré los tests del módulo».
- Ranges are written "01 to 04" and "01 a 04", with no en or em dash anywhere. / Los rangos se escriben "01 to 04" y "01 a 04", sin guiones largos ni cortos en ningún lado.
- The material does not say how it was made, and does not name other courses, customers or projects. Every example is written from zero, with the cast of the club. / El material no dice cómo se hizo, y no nombra otros cursos, clientes ni proyectos. Cada ejemplo se escribe de cero, con el elenco del club.

## The sources / Las fuentes

Every fact about Spring comes from the official documentation of the pinned version, opened while writing, and what a lab claims has been run. `source` is the page that best treats the subject of the lesson, with its anchor. / Cada hecho sobre Spring sale de la documentación oficial de la versión fijada, abierta mientras se escribe, y lo que afirma un laboratorio se corrió. `source` es la página que mejor trata el tema de la lección, con su ancla.

- Spring Framework 5.3: <https://docs.spring.io/spring-framework/docs/5.3.x/reference/html/>, <https://docs.spring.io/spring-framework/docs/5.3.x/javadoc-api/>
- Spring Boot 2.5: <https://docs.spring.io/spring-boot/docs/2.5.x/reference/html/>, <https://docs.spring.io/spring-boot/docs/2.5.x/api/>
- Spring Security 5.5: <https://docs.spring.io/spring-security/site/docs/5.5.x/reference/html5/>
- Spring Data JPA 2.5: <https://docs.spring.io/spring-data/jpa/docs/2.5.x/reference/html/>
- JUnit 5.7, the one of the kit: <https://docs.junit.org/5.7.2/user-guide/>. The address "current" of JUnit 5 now leads to JUnit 6. JUnit 5.7.2 has no `assertInstanceOf`: compare the class with `assertEquals`, or use `assertTrue` with `instanceof`. / La dirección «current» de JUnit 5 hoy lleva a JUnit 6. JUnit 5.7.2 no tiene `assertInstanceOf`: compará la clase con `assertEquals`, o usá `assertTrue` con `instanceof`.

**What changed later.** `changed` is one or two sentences, with the version since which the current line does something else and its official source (the release notes and the migration guides of the wikis of [Spring Boot](https://github.com/spring-projects/spring-boot/wiki) and [Spring Framework](https://github.com/spring-projects/spring-framework/wiki)). If nothing that matters changed, the lesson does not have it. / **Qué cambió después.** `changed` es una o dos frases, con la versión desde la que la línea actual hace otra cosa y su fuente oficial. Si no cambió nada que importe, la lección no lo lleva.

## Maintaining the course / Mantener el curso

**The big picture from a lesson.** The button of the header opens it in a tab of its own, so the step of the lab stays where it was, on the journey with most stops of that lesson and on its first one. The build writes that place in `picture`, in `assets/curriculum.js`; a lesson with no stop opens the whole scene. On a narrow window the button is inside "Course". / **El panorama desde una lección.** El botón del encabezado lo abre en otra pestaña, así el paso del laboratorio queda donde estaba, en el recorrido con más paradas de esa lección y en la primera de ellas. El build escribe ese lugar en `picture`, en `assets/curriculum.js`; una lección sin paradas abre la escena entera. En una ventana angosta el botón está adentro de «Curso».

`npm run build` generates everything: the pages, the index, the glossary, the notes, the ZIP of the kit and `dist/`. What is generated and kept in the repository lets the course open from a clone, and `npm run check` fails when it differs from its sources. After joining lessons written apart, run the whole build, the whole check and `node scripts/shots.mjs`, which also looks at the home page, at "What Spring is" and at every card of the glossary; `--pages` looks only at those. / `npm run build` genera todo: las páginas, el índice, el glosario, los apuntes, el ZIP del kit y `dist/`. Lo generado que se guarda en el repositorio deja abrir el curso desde un clon, y `npm run check` falla cuando difiere de sus fuentes. Después de juntar lecciones escritas por separado, corré el build entero, el control entero y `node scripts/shots.mjs`, que además mira la portada, «Qué es Spring» y cada ficha del glosario; `--pages` mira solo eso.

**Versions.** `src/course.js` declares the version of the course, the one of the kit and the ones of Spring and Java. The check compares them with `package.json`, `labs/pom.xml`, `labs/compose.yaml` and `README.md`. The kit rises only when something under `labs/` changes. / **Versiones.** `src/course.js` declara la versión del curso, la del kit y las de Spring y Java. El control las compara con `package.json`, `labs/pom.xml`, `labs/compose.yaml` y `README.md`. El kit sube solo cuando cambia algo de `labs/`.

**Skins.** Classic, Dark, Reading and Projector are values of `html[data-theme]`: a palette in `course.css`, another one with the same keys in `visuals.js`, and sizes in `rem`. Reading is the only one that changes the structure of the page. / **Apariencias.** Clásico, Oscuro, Lectura y Proyector son valores de `html[data-theme]`: una paleta en `course.css`, otra con las mismas claves en `visuals.js`, y tamaños en `rem`. Lectura es la única que cambia la estructura de la página.

**The two marks.** The lab is marked by the learner, with its own button, because the page does not see a terminal; the checkpoint is marked by the page when the three answers of one attempt are right. / **Las dos marcas.** El laboratorio lo marca quien cursa, con su propio botón, porque la página no ve la terminal; el control lo marca la página cuando las tres respuestas de un intento están bien.

**The big picture and "What Spring is".** The big picture is drawn from `assets/big-picture-data.js` and `assets/lupas.js`, and the page "What Spring is" from `assets/about.js`: each one appears, with its button, because its file exists. The check validates both: every stop of a journey names a lesson and an experiment that exist. The discussion is off in `assets/forum.js`. [`PLAN.md`](PLAN.md) has what is decided and not built. / **El panorama y «Qué es Spring».** El panorama se dibuja con `assets/big-picture-data.js` y `assets/lupas.js`, y la página «Qué es Spring» con `assets/about.js`: cada uno aparece, con su botón, porque existe su archivo. El control valida los dos: cada parada de un recorrido nombra una lección y un experimento que existen. La discusión está apagada en `assets/forum.js`. [`PLAN.md`](PLAN.md) tiene lo decidido y no construido.

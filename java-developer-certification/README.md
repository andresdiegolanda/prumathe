# Java SE 21 Developer certification / Certificación Java SE 21 Developer

A visual course, in **English and Rioplatense Spanish**, to prepare exam 1Z0-830, which grants the Oracle Certified Professional: Java SE 21 Developer credential. It is for people who write Java every day and want to understand what lies underneath: what a variable holds, what `==` compares, what travels in a call.

Un curso visual, en **inglés y español rioplatense**, para preparar el examen 1Z0-830, que da la credencial Oracle Certified Professional: Java SE 21 Developer. Es para quien escribe Java todos los días y quiere entender lo que hay debajo: qué guarda una variable, qué compara `==`, qué viaja en una llamada.

## Status / Estado

**The lessons are all here.** The 53 lessons of the nine units are written: 00 to 07, about memory, 08 to 14, about values and flow, 15 to 21, about classes and objects, 22 to 28, about inheritance and types, 29 to 34, about exceptions and lambdas, 35 to 40, about collections and streams, 41 to 45, about threads, and 46 to 52, about files, modules and languages. Each one has its model of three scenes, drawn from a recording of its code, its lab and its three checkpoint questions. Units 1 to 8, lessons 01 to 52, also have their exam layer: a bank of questions in the shape of the exam, a catalog of traps with a name, review cards, rounds and a boss. The bank is whole, with 428 questions. And there are two whole exams, [form A](exam-form-a.html) and [form B](exam-form-b.html), of 50 questions each, apart from the bank, with the room where they are taken against the clock. [The plan](docs/PLAN.md) says what is not built yet.

**Las lecciones están todas.** Están escritas las 53 lecciones de las nueve unidades: 00 a 07, sobre la memoria, 08 a 14, sobre los valores y el flujo, 15 a 21, sobre las clases y los objetos, 22 a 28, sobre la herencia y los tipos, 29 a 34, sobre las excepciones y las lambdas, 35 a 40, sobre las colecciones y los streams, 41 a 45, sobre los hilos, y 46 a 52, sobre archivos, módulos e idiomas. Cada una tiene su modelo de tres escenas, dibujado desde una grabación de su código, su laboratorio y sus tres preguntas de control. Las unidades 1 a 8, lecciones 01 a 52, tienen además su capa de examen: un banco de preguntas con la forma del examen, un catálogo de trampas con nombre, fichas de repaso, rondas y un jefe. El banco está entero, con 428 preguntas. Y hay dos exámenes enteros, la [forma A](exam-form-a.html) y la [forma B](exam-form-b.html), de 50 preguntas cada uno, aparte del banco, con la sala donde se rinden contra el reloj. [El plan](docs/PLAN.md) dice qué falta construir.

The [big picture](big-picture.html) puts the course on one scene, with memory in the middle: the stack, the heap and the class area, and journeys that follow a real program line by line. Every piece shows an example of what it holds, and the class file shows the bytecode that javac wrote for the source file beside it.

El [panorama](big-picture.html) pone el curso en una escena, con la memoria en el medio: la pila, el montón y la zona de clases, y recorridos que siguen un programa real línea por línea. Cada pieza muestra un ejemplo de lo que guarda, y el archivo de clase muestra el bytecode que javac escribió para el archivo fuente de al lado.

[Train for the exam](practice.html) is the entrance to the exam layer. A round has up to eight questions, each one with a trap that has a name; once answered, the drawing of its recording shows what the code did. What is left to master is the `exit code`, and it stays in the browser. Two runs mix every unit: the nightly build, five questions a day that are the same for everybody and keep the streak, and the uncaught exception, which ends at the first mistake. Six ranks say how far the reader is. An exam form has the numbers of the exam, 50 questions, 120 minutes and 68 % to pass, and says nothing until the end; then it gives the result by topic and by objective, and opens each question that went wrong with its options explained and its drawing.

[Entrená para el examen](practice.html) es la entrada a la capa de examen. Una ronda tiene hasta ocho preguntas, cada una con una trampa que tiene nombre; una vez respondida, el dibujo de su grabación muestra qué hizo el código. Lo que falta dominar es el `exit code`, y queda en el navegador. Dos corridas mezclan todas las unidades: el build nocturno, cinco preguntas por día que son las mismas para todos y sostienen la racha, y la excepción sin capturar, que termina en el primer error. Seis rangos dicen hasta dónde llegó quien estudia. Una forma de examen tiene los números del examen, 50 preguntas, 120 minutos y 68 % para aprobar, y no dice nada hasta el final; ahí da el resultado por tema y por objetivo, y abre cada pregunta que salió mal con sus opciones explicadas y su dibujo.

The live viewer of the lab kit does the same with your own code: a page on your machine that records a program, one of the kit or one of yours, and draws it as the lessons do, step by step.

El visor en vivo del kit hace lo mismo con tu código: una página en tu máquina que graba un programa, uno del kit o uno tuyo, y lo dibuja como las lecciones, paso a paso.

The [coverage matrix](coverage.html) goes objective by objective, in Oracle's words: the lessons that teach each one, and the model, the lab, the checkpoint and the part of the exam layer that each lesson has.

La [matriz de cobertura](coverage.html) va objetivo por objetivo, con las palabras de Oracle: las lecciones que enseñan cada uno, y el modelo, el laboratorio, el control y la parte de la capa de examen que tiene cada lección.

Open `index.html` in a browser: the course needs no server and no account.

Abrí `index.html` en un navegador: el curso no necesita servidor ni cuenta.

## How it teaches / Cómo enseña

- **One drawing for the whole course.** The code with the line that runs, the stack with its frames, the heap with its objects, and the console. A primitive is a value inside the box of its variable; an object is a box on the heap, and the variable holds the arrow. Beside memory, a lesson can show what a line does with a value or where it goes: an expression reduced part by part, the types as a ladder, a timeline, the way through a switch, the turns of a loop, an object built in numbered steps, the method the compiler chooses, who can use a member, which class answers a call, the tree of types, what a cast asks of an object, what is left of a generic type, the frames an exception goes through, the resources that close, the gates a log message has to pass, what goes into a function and what comes out, what a collection keeps inside, the stations an element of a stream goes through, several stacks over the same heap, the streams of a file one inside the other, the bytes an object turns into, the modules and who reads whom, what each command leaves behind, the ladder of the texts of a program.
- **Every fragment is compiled and run.** A program of a lab, or the code of a question, is published only with a record of what the pinned JDK did with it: what it printed, which exception it threw, or which compiler error it got.
- **Three ways to end.** Any fragment of the exam is stopped by the compiler, runs and throws, or runs and prints. Answering a question is walking the drawing to one of them.
- **First the concept, then the exam.** A bank of questions in the form of the exam, a catalog of traps and two full exam forms come after each concept, not instead of it.

- **Un dibujo para todo el curso.** El código con la línea que se ejecuta, la pila con sus marcos, el montón con sus objetos y la consola. Una primitiva es un valor adentro de la caja de su variable; un objeto es una caja en el montón, y la variable guarda la flecha. Al lado de la memoria, una lección puede mostrar qué hace una línea con un valor o adónde va: una expresión reducida parte por parte, los tipos como una escalera, una línea de tiempo, el camino por un switch, las vueltas de un bucle, un objeto que se arma en pasos numerados, el método que elige el compilador, quién puede usar un miembro, qué clase contesta una llamada, el árbol de tipos, qué le pide un cast a un objeto, qué queda de un tipo genérico, los marcos por los que pasa una excepción, los recursos que se cierran, las puertas que tiene que pasar un mensaje de log, qué entra en una función y qué sale, qué guarda adentro una colección, las estaciones por las que pasa un elemento de un stream, varias pilas sobre el mismo montón, los flujos de un archivo uno adentro del otro, los bytes en que se convierte un objeto, los módulos y quién lee a quién, lo que deja cada comando, la escalera de los textos de un programa.
- **Todo fragmento se compila y se ejecuta.** Un programa de un laboratorio, o el código de una pregunta, se publica solo con la constancia de lo que el JDK fijado hizo con él: qué imprimió, qué excepción tiró o qué error de compilación dio.
- **Tres finales.** A cualquier fragmento del examen lo frena el compilador, corre y tira una excepción, o corre e imprime. Responder una pregunta es recorrer el dibujo hasta uno de ellos.
- **Primero el concepto, después el examen.** Un banco de preguntas con la forma del examen, un catálogo de trampas y dos formas de examen completas vienen después de cada concepto, no en su lugar.

## Run the lab kit / Usá el kit

Requirement: Docker Desktop or Docker Engine with Compose. No JDK is needed on your machine: the kit brings its own.

Requisito: Docker Desktop o Docker Engine con Compose. No hace falta un JDK en tu máquina: el kit trae el suyo.

```sh
cd labs
docker compose build
docker compose run --rm jdk
```

That opens a terminal inside the container. There, `javac`, `java`, `jar`, `jdeps` and `jlink` are typed as they are, and `lab check 1` runs the programs of lesson 01 and compares them with the record of the kit. Lesson 00 walks through this first run. In another terminal, `docker compose up -d --wait visor` starts the live viewer at `http://127.0.0.1:18099`, and `docker compose stop` stops it. See [the lab guide](labs/README.md).

Eso abre una terminal adentro del contenedor. Ahí, `javac`, `java`, `jar`, `jdeps` y `jlink` se escriben tal cual, y `lab check 1` corre los programas de la lección 01 y los compara con el registro del kit. La lección 00 recorre esta primera ejecución. En otra terminal, `docker compose up -d --wait visor` levanta el visor en vivo en `http://127.0.0.1:18099`, y `docker compose stop` lo frena. Mirá [la guía del kit](labs/README.md).

## Learning sequence / Secuencia

The source is [`assets/curriculum.js`](assets/curriculum.js): 53 lessons, from 00 to 52, in 9 units. The topics of the exam, with the text of every objective, are in [`assets/exam.js`](assets/exam.js).

La fuente es [`assets/curriculum.js`](assets/curriculum.js): 53 lecciones, de la 00 a la 52, en 9 unidades. Los temas del examen, con el texto de cada objetivo, están en [`assets/exam.js`](assets/exam.js).

| Unit / Unidad | Lessons / Lecciones | Exam topics / Temas del examen |
|---|---|---|
| 0. Start here / Antes de empezar | 00 | the exam sheet / la ficha del examen |
| 1. Memory / La memoria | 01 to 07 | 1, 3, 5 |
| 2. Values and flow / Valores y flujo | 08 to 14 | 1, 2 |
| 3. Classes and objects / Clases y objetos | 15 to 21 | 3 |
| 4. Inheritance and types / Herencia y tipos | 22 to 28 | 3, generics, annotations / genéricos, anotaciones |
| 5. Exceptions and lambdas / Excepciones y lambdas | 29 to 34 | 4, 6, logging |
| 6. Collections and streams / Colecciones y streams | 35 to 40 | 5, 6 |
| 7. Threads / Hilos | 41 to 45 | 8, 6 |
| 8. From the program to the world / Del programa al mundo | 46 to 52 | 9, 7, 10 |

The order follows what each concept needs, not the order of the exam topics. Completing the course is not the certification: the exam is Oracle's.

El orden sigue lo que cada concepto necesita, no el orden del temario. Completar el curso no es la certificación: el examen es de Oracle.

## Versions / Versiones

Course 0.27.0, lab kit 0.11.0. The course pins **Eclipse Temurin 21.0.13.1+2** (the image `eclipse-temurin:21.0.13.1_2-jdk-noble`, by tag and digest), the latest release of the 21 line on 21 December 2026, and what it says compiles, prints or fails holds for that JDK. The exam data was read on Oracle's page on 24 December 2026; its address is in `assets/exam.js`. A newer JDK or a change in the topics is a deliberate step, never a silent one.

Curso 0.27.0, kit de laboratorio 0.11.0. El curso fija **Eclipse Temurin 21.0.13.1+2** (la imagen `eclipse-temurin:21.0.13.1_2-jdk-noble`, por etiqueta y digest), la última versión de la línea 21 al 21 de diciembre de 2026, y lo que dice que compila, imprime o falla vale para ese JDK. Los datos del examen se leyeron en la página de Oracle el 24 de diciembre de 2026; su dirección está en `assets/exam.js`. Un JDK más nuevo o un cambio del temario es un paso deliberado, nunca silencioso.

## Develop / Editá

Node.js 18 or newer, only for maintenance. No `npm install` is needed.

Node.js 18 o superior, solo para mantenimiento. No hace falta `npm install`.

```sh
node scripts/verify.mjs
node scripts/build.mjs
node scripts/check.mjs
node scripts/test-visor.mjs
```

`verify` needs Docker: it runs every program with the pinned JDK, writes its record again, records the programs of the models step by step and keeps what javap prints for the class file of the big picture. `build` generates the pages, the big picture, the notes, the ZIP of the kit and `dist/`. `check` reads the course and fails when something disagrees: the files, the curriculum against the topics of the exam, the versions, the record of every fragment, every written lesson against its recordings and its records, every question of the bank and of the exam forms against the record of its code, and the big picture against its recordings. See [how the course is taught and maintained](docs/TEACHING.md) and [what was executed](docs/VALIDATION.md).

`verify` necesita Docker: corre cada programa con el JDK fijado, vuelve a escribir su registro, graba paso a paso los programas de los modelos y guarda lo que imprime javap para el archivo de clase del panorama. `build` genera las páginas, el panorama, los apuntes, el ZIP del kit y `dist/`. `check` lee el curso y falla cuando algo no coincide: los archivos, el currículo contra el temario del examen, las versiones, el registro de cada fragmento, cada lección escrita contra sus grabaciones y sus registros, cada pregunta del banco y de las formas de examen contra el registro de su código, y el panorama contra sus grabaciones. Mirá [cómo se enseña y se mantiene el curso](docs/TEACHING.md) y [qué se ejecutó](docs/VALIDATION.md).

`test-visor` needs Docker too: it starts the live viewer from a copy of the kit, tries what it serves and what it has to refuse, and takes away what it created.

`test-visor` también necesita Docker: levanta el visor en vivo desde una copia del kit, prueba lo que sirve y lo que tiene que rechazar, y saca lo que creó.

## Folder independence / Independencia

Copy this entire folder to any location: all paths are relative.

Copiá esta carpeta completa a cualquier ubicación: todas las rutas son relativas.

## License / Licencia

Course code and content by Andrés Landa, MIT license (see `LICENSE`). Oracle and Java are registered trademarks of Oracle and/or its affiliates; Eclipse Temurin keeps its own license and trademarks. This is an independent educational project: it is not an Oracle product, and it uses no question of the real exam.

Código y contenido del curso por Andrés Landa, licencia MIT (ver `LICENSE`). Oracle y Java son marcas registradas de Oracle o de sus filiales; Eclipse Temurin conserva sus propias licencias y marcas. Es un proyecto educativo independiente: no es un producto de Oracle, y no usa ninguna pregunta del examen real.

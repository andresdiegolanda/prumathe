# Java SE 21 Developer certification / Certificación Java SE 21 Developer

A visual course, in **English and Rioplatense Spanish**, to prepare exam 1Z0-830, which grants the Oracle Certified Professional: Java SE 21 Developer credential. It is for people who write Java every day and want to understand what lies underneath: what a variable holds, what `==` compares, what travels in a call.

Un curso visual, en **inglés y español rioplatense**, para preparar el examen 1Z0-830, que da la credencial Oracle Certified Professional: Java SE 21 Developer. Es para quien escribe Java todos los días y quiere entender lo que hay debajo: qué guarda una variable, qué compara `==`, qué viaja en una llamada.

## Status / Estado

**Under construction: not published yet.** What exists today is the base that everything else stands on: the curriculum, the official topics of the exam, the lab kit with the programs of lesson 01, and the checks. The lesson pages come next: [the plan](docs/PLAN.md) says what each one will bring.

**En construcción: todavía no se publica.** Lo que hay hoy es la base sobre la que se apoya todo lo demás: el currículo, el temario oficial del examen, el kit de laboratorio con los programas de la lección 01 y los controles. Las páginas de las lecciones vienen después: [el plan](docs/PLAN.md) dice qué va a traer cada una.

## How it teaches / Cómo enseña

- **One drawing for the whole course.** The code with the line that runs, the stack with its frames, the heap with its objects, and the console. A primitive is a value inside the box of its variable; an object is a box on the heap, and the variable holds the arrow.
- **Every fragment is compiled and run.** A program of a lab, or the code of a question, is published only with a record of what the pinned JDK did with it: what it printed, which exception it threw, or which compiler error it got.
- **Three ways to end.** Any fragment of the exam is stopped by the compiler, runs and throws, or runs and prints. Answering a question is walking the drawing to one of them.
- **First the concept, then the exam.** A bank of questions in the form of the exam, a catalog of traps and two full exam forms come after each concept, not instead of it.

- **Un dibujo para todo el curso.** El código con la línea que se ejecuta, la pila con sus marcos, el montón con sus objetos y la consola. Una primitiva es un valor adentro de la caja de su variable; un objeto es una caja en el montón, y la variable guarda la flecha.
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

That opens a terminal inside the container. There, `javac`, `java`, `jar`, `jdeps` and `jlink` are typed as they are, and `lab check 1` runs the programs of lesson 01 and compares them with the record of the kit. See [the lab guide](labs/README.md).

Eso abre una terminal adentro del contenedor. Ahí, `javac`, `java`, `jar`, `jdeps` y `jlink` se escriben tal cual, y `lab check 1` corre los programas de la lección 01 y los compara con el registro del kit. Mirá [la guía del kit](labs/README.md).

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

Course 0.1.0, lab kit 0.1.0. The course pins **Eclipse Temurin 21.0.13.1+2** (the image `eclipse-temurin:21.0.13.1_2-jdk-noble`, by tag and digest), the latest release of the 21 line on 21 December 2026, and what it says compiles, prints or fails holds for that JDK. The exam data was read on Oracle's page on that same day; its address is in `assets/exam.js`. A newer JDK or a change in the topics is a deliberate step, never a silent one.

Curso 0.1.0, kit de laboratorio 0.1.0. El curso fija **Eclipse Temurin 21.0.13.1+2** (la imagen `eclipse-temurin:21.0.13.1_2-jdk-noble`, por etiqueta y digest), la última versión de la línea 21 al 21 de diciembre de 2026, y lo que dice que compila, imprime o falla vale para ese JDK. Los datos del examen se leyeron en la página de Oracle ese mismo día; su dirección está en `assets/exam.js`. Un JDK más nuevo o un cambio del temario es un paso deliberado, nunca silencioso.

## Develop / Editá

Node.js 18 or newer, only for maintenance. No `npm install` is needed.

Node.js 18 o superior, solo para mantenimiento. No hace falta `npm install`.

```sh
node scripts/check.mjs
node scripts/verify.mjs
```

`check` reads the course and fails when something disagrees: the files, the curriculum against the topics of the exam, the versions, and the record of every fragment. `verify` needs Docker: it runs every fragment with the pinned JDK and writes its record again. See [how the course is taught and maintained](docs/TEACHING.md) and [what was executed](docs/VALIDATION.md).

`check` lee el curso y falla cuando algo no coincide: los archivos, el currículo contra el temario del examen, las versiones y el registro de cada fragmento. `verify` necesita Docker: corre cada fragmento con el JDK fijado y vuelve a escribir su registro. Mirá [cómo se enseña y se mantiene el curso](docs/TEACHING.md) y [qué se ejecutó](docs/VALIDATION.md).

## Folder independence / Independencia

Copy this entire folder to any location: all paths are relative.

Copiá esta carpeta completa a cualquier ubicación: todas las rutas son relativas.

## License / Licencia

Course code and content by Andrés Landa, MIT license (see `LICENSE`). Oracle and Java are registered trademarks of Oracle and/or its affiliates; Eclipse Temurin keeps its own license and trademarks. This is an independent educational project: it is not an Oracle product, and it uses no question of the real exam.

Código y contenido del curso por Andrés Landa, licencia MIT (ver `LICENSE`). Oracle y Java son marcas registradas de Oracle o de sus filiales; Eclipse Temurin conserva sus propias licencias y marcas. Es un proyecto educativo independiente: no es un producto de Oracle, y no usa ninguna pregunta del examen real.

# Teaching and maintenance / Enseñanza y mantenimiento

The course is under construction. This document holds what is already decided about how it teaches and how it is edited; each part is completed when it is built. What is decided and not built yet, lesson by lesson, is in [PLAN.md](PLAN.md).

El curso está en construcción. Este documento tiene lo que ya está decidido sobre cómo enseña y cómo se edita; cada parte se completa cuando se construye. Lo que está decidido y todavía no está construido, lección por lección, está en [PLAN.md](PLAN.md).

## Who it is for / Para quién es

For people who write Java and make things work, and who do not necessarily know the concepts underneath: someone who uses `int` and `Integer` every day and cannot say how a primitive differs from an object. The course does not teach how to write Java. It teaches every concept from its base, explains each term the first time it appears, with its drawing, and lets a reader who already knows a concept skip its lesson: the first checkpoint question says whether they can.

Para gente que escribe Java y hace que las cosas anden, y que no necesariamente conoce los conceptos que hay debajo: alguien que usa `int` e `Integer` todos los días y no sabe decir en qué se diferencia una primitiva de un objeto. El curso no enseña a escribir Java. Enseña cada concepto desde su base, explica cada término la primera vez que aparece, con su dibujo, y deja saltear una lección a quien ya entiende el concepto: la primera pregunta de control le dice si puede.

Three conditions rule over everything else, in this order: every concept is understood by seeing it; the course serves to pass the exam at the first attempt; studying is entertaining.

Tres condiciones mandan sobre todo lo demás, en este orden: cada concepto se entiende viéndolo; el curso sirve para aprobar el examen al primer intento; estudiar es entretenido.

## The drawing / El dibujo

Every model is the same drawing, with four parts: the **code**, with a pointer on the line that runs; the **stack**, one frame per call in progress and one box per variable, with its declared type above; the **heap**, one box per object, with its class in the header and one box per field; and the **console**, with what the program has printed so far or with the error of the compiler.

Todo modelo es el mismo dibujo, con cuatro partes: el **código**, con un puntero en la línea que se ejecuta; la **pila**, un marco por llamada en curso y una caja por variable, con su tipo declarado arriba; el **montón**, una caja por objeto, con su clase en el encabezado y una caja por campo; y la **consola**, con lo que el programa imprimió hasta ahí o con el error del compilador.

A primitive is a value inside the box of its variable, wherever that variable lives. A reference is a dot in the box and an arrow to the object; `null` is the box with no arrow. The colors say the same thing in every lesson: orange, what changes in this step; green, what is stored; purple, the arrows; blue, the types and everything the compiler decides; red, what fails; dashed grey, what has no arrows left. Everything drawn can be selected to read what it is.

Una primitiva es un valor adentro de la caja de su variable, viva donde viva esa variable. Una referencia es un punto en la caja y una flecha hasta el objeto; `null` es la caja sin flecha. Los colores dicen lo mismo en todas las lecciones: naranja, lo que cambia en este paso; verde, lo que está guardado; violeta, las flechas; azul, los tipos y todo lo que decide el compilador; rojo, lo que falla; gris punteado, lo que quedó sin flechas. Todo lo dibujado se puede seleccionar para leer qué es.

The drawing has two planes. **While compiling**: declared types, overloading, generics, definite assignment, unreachable code, checked exceptions, exhaustive switches. **While running**: frames, objects, arrows, exceptions. From them come the three ways any fragment of the exam can end: the compiler stops it, and the drawing shows the error and an empty memory; it runs and an exception cuts it, and the exception object goes down the stack; or it runs and prints. Answering "what is the result?" is walking the drawing to one of the three.

El dibujo tiene dos planos. **Al compilar**: tipos declarados, sobrecarga, genéricos, asignación definitiva, código inalcanzable, excepciones verificadas, switch exhaustivo. **Al correr**: marcos, objetos, flechas, excepciones. De ahí salen los tres finales que puede tener cualquier fragmento del examen: el compilador lo frena, y el dibujo muestra el error y la memoria vacía; corre y una excepción lo corta, y el objeto excepción baja por la pila; o corre e imprime. Responder "¿cuál es el resultado?" es recorrer el dibujo hasta uno de los tres.

A model that draws memory is built from a recording of its code running on the pinned JDK, made when the course is built, so that it cannot show something the JDK did not do. It is still labeled as a model: it plays in the browser, and what runs on the reader's machine is the lab.

Un modelo que dibuja memoria se arma desde una grabación de su código corriendo en el JDK fijado, hecha al construir el curso, para que no pueda mostrar algo que el JDK no hizo. Sigue rotulado como modelo: se reproduce en el navegador, y lo que corre en la máquina de quien cursa es el laboratorio.

## The cast / El elenco

The examples use one small, fixed cast: a library, with `Book`, `Member` and `Loan`. The code, the names of the API and the messages of the compiler stay as the tools print them, in both languages.

Los ejemplos usan un elenco chico y fijo: una biblioteca, con `Book`, `Member` y `Loan`. El código, los nombres de la API y los mensajes del compilador quedan como los imprimen las herramientas, en los dos idiomas.

## Fragments and records / Fragmentos y registros

A fragment is one source file that is a whole program: a program of a lab, in `labs/lessons/NN`, or the code of a question, in `fragments`. Each folder with fragments has a record, `expected.json`, with the JDK that ran it, the day, and one line per file: the hash of its text and what it did. A fragment does one of three things: `prints`, with its exact output; `throws`, with the class of the exception, its message and its line; or `compile-error`, with the key of each error, its line and its message.

Un fragmento es un archivo fuente que es un programa entero: un programa de un laboratorio, en `labs/lessons/NN`, o el código de una pregunta, en `fragments`. Cada carpeta con fragmentos tiene un registro, `expected.json`, con el JDK que lo corrió, el día y una línea por archivo: el hash de su texto y lo que hizo. Un fragmento hace una de tres cosas: `prints`, con su salida exacta; `throws`, con la clase de la excepción, su mensaje y su línea; o `compile-error`, con la clave de cada error, su línea y su mensaje.

Nobody writes a record by hand. `node scripts/verify.mjs` runs every fragment in the container of the kit and writes the records; `node scripts/check.mjs` fails when a fragment has no line, when its text changed after the line was written, or when the record is of another JDK. A text of the course takes its result from the record: an expected output, or the correct option of a question, is not typed twice. A fragment without a record is not published.

Nadie escribe un registro a mano. `node scripts/verify.mjs` corre cada fragmento en el contenedor del kit y escribe los registros; `node scripts/check.mjs` falla cuando un fragmento no tiene línea, cuando su texto cambió después de escrita, o cuando el registro es de otro JDK. Un texto del curso toma su resultado del registro: una salida esperada, o la opción correcta de una pregunta, no se escribe dos veces. Un fragmento sin registro no se publica.

To add a fragment: write the file, run `verify`, read the new line of the record and only then write the text that talks about it. A program of a lab declares first the class it is named after, because `java File.java` runs the first class of the file, and carries no comment that gives its result away. What the language does not promise, such as the order of a parallel stream, is never recorded as an exact output: its fragment prints a property that does hold.

Para agregar un fragmento: escribí el archivo, corré `verify`, leé la línea nueva del registro y recién entonces escribí el texto que habla de él. Un programa de un laboratorio declara primero la clase que le da nombre, porque `java Archivo.java` corre la primera clase del archivo, y no lleva comentarios que delaten su resultado. Lo que el lenguaje no promete, como el orden de un stream paralelo, nunca se registra como una salida exacta: su fragmento imprime una propiedad que sí se cumple.

## Sources / Fuentes

Facts about Java come from the official sources: The Java Language Specification for Java SE 21, the API documentation of Java SE 21, the JEPs and dev.java. Facts about the exam come from Oracle's page, with its address and the day it was read, in `assets/exam.js`. Nothing is copied or closely reworded from preparation books, paid practice exams, Oracle's course or the real exam. A question starts from a rule of the specification and a trap, and from the smallest fragment that shows it.

Los hechos sobre Java salen de las fuentes oficiales: The Java Language Specification para Java SE 21, la documentación de la API de Java SE 21, las JEP y dev.java. Los datos del examen salen de la página de Oracle, con su dirección y el día en que se leyó, en `assets/exam.js`. Nada se copia ni se reescribe de cerca de libros de preparación, exámenes de práctica pagos, el curso de Oracle ni el examen real. Una pregunta parte de una regla de la especificación y de una trampa, y del fragmento más chico que la muestra.

## Where the version lives / Dónde vive la versión

`assets/curriculum.js` declares `version` (the course), `kit` (the lab kit), `jdk` and `image` (the pinned JDK and its image, by tag and digest) and `date`. `node scripts/check.mjs` verifies the places that cannot read it: `package.json`, the image of `labs/compose.yaml`, the `FROM` line of `labs/Dockerfile`, and the JDK and the kit named in `README.md` and `labs/README.md`. The kit version rises only when something under `labs/` changes. Changing the JDK is a deliberate step: the image and `jdk` change together, `verify` writes every record again, and every result that moved is read before the texts are touched.

`assets/curriculum.js` declara `version` (el curso), `kit` (el kit de laboratorio), `jdk` e `image` (el JDK fijado y su imagen, por etiqueta y digest) y `date`. `node scripts/check.mjs` verifica los lugares que no pueden leerlo: `package.json`, la imagen de `labs/compose.yaml`, la línea `FROM` de `labs/Dockerfile`, y el JDK y el kit que nombran `README.md` y `labs/README.md`. La versión del kit sube solo cuando cambia algo de `labs/`. Cambiar el JDK es un paso deliberado: la imagen y `jdk` cambian juntos, `verify` vuelve a escribir todos los registros, y cada resultado que se movió se lee antes de tocar los textos.

## While it is under construction / Mientras está en construcción

The folder has no `scripts/build.mjs` yet. That script is what makes a folder a published course, so it is added when the first unit is ready to be published, with its pages, its review and its card on the home page.

La carpeta todavía no tiene `scripts/build.mjs`. Ese script es lo que hace de una carpeta un curso publicado, así que se agrega cuando la primera unidad esté lista para publicarse, con sus páginas, su revisión y su tarjeta en la portada.

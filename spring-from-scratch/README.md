# Spring from scratch / Spring desde cero

A standalone visual course in **English and Rioplatense Spanish**. Open `index.html` in a browser. No server, account, CDN, framework or installation is needed to explore the lessons.

Un curso visual independiente en **inglés y español rioplatense**. Abrí `index.html` en un navegador. No necesitás servidor, cuenta, CDN, framework ni instalación para recorrer las lecciones.

## What is included / Qué incluye

- An index of 58 lessons in 9 units, published unit by unit. A lesson that is not written yet is shown as coming soon.
- In each lesson, a drawing of its own in three scenes, told in a few beats: a token moves, a bean appears, a line of code is marked, and the text marks the beat on screen. One visual language in the whole course: orange is what you write, green what the container keeps, purple who calls, blue what Spring adds, red what fails; and a mark that says whether it happens at startup or on a call.
- A lab for each lesson, whose experiments are JUnit 5 test methods of a Maven project. Each step says what to open, what to predict, what to observe and where, why it happens and what it does not prove, with the line for the terminal and the code of the method beside it.
- Three questions for each lesson, where neither the place nor the length of an option gives the answer away; a wrong option says why it is wrong, and each question has a tip: an animation of the same idea with other data.
- A visual glossary linked from every text: a summary when you point at a word, its card when you click it. The key G opens it, and F opens the frequently asked questions.
- Four skins: Classic, Dark, Reading (each lesson as one scrolling page) and Projector (for a classroom screen).
- Progress in the browser, with two marks: you mark the lab, and the page marks the checkpoint.
- Complete text notes in both languages, and the lab kit as a ZIP.

En español:

- Un índice de 58 lecciones en 9 unidades, que se publica unidad por unidad. Una lección que todavía no está escrita se ve como próximamente.
- En cada lección, un dibujo propio en tres escenas, contadas en pocos pasos: una ficha se mueve, un bean aparece, una línea de código se marca, y el texto marca el paso que se ve. Un solo lenguaje visual en todo el curso: naranja es lo que escribís, verde lo que guarda el contenedor, violeta quien llama, azul lo que agrega Spring, rojo lo que falla; y una marca que dice si pasa al arrancar o al llamar.
- Un laboratorio por lección, cuyos experimentos son métodos de test de JUnit 5 de un proyecto Maven. Cada paso dice qué abrir, qué predecir, qué observar y dónde, por qué pasa y qué no prueba, con la línea para la terminal y el código del método al lado.
- Tres preguntas por lección, donde ni el lugar ni el largo de una opción delatan la respuesta; una opción incorrecta dice por qué no es, y cada pregunta tiene una pista: una animación de la misma idea con otros datos.
- Un glosario visual enlazado desde todos los textos: un resumen al pasar el puntero por una palabra, su ficha con un clic. La tecla G lo abre, y la F abre las preguntas frecuentes.
- Cuatro apariencias: Clásico, Oscuro, Lectura (cada lección en una página que se desplaza) y Proyector (para una pantalla de aula).
- El avance en el navegador, con dos marcas: el laboratorio lo marcás vos, y el control lo marca la página.
- Los apuntes completos en los dos idiomas, y el kit de laboratorio en un ZIP.

The index covers the 53 points of the guide of the Spring Professional Develop exam (2V0-72.22). / El índice cubre los 53 puntos de la guía del examen Spring Professional Develop (2V0-72.22).

## Start learning / Empezá

1. Open `index.html` / Abrí `index.html`.
2. Choose EN or ES, and a skin if you want one / Elegí EN o ES, y una apariencia si querés.
3. Start with [lesson 00](lessons/before-you-start.html?lang=en): it teaches to read the drawings and gets your machine ready / Empezá por la [lección 00](lessons/before-you-start.html?lang=es): enseña a leer los dibujos y deja lista tu máquina.
4. Predict, look at the model, then run the experiment / Predecí, mirá el modelo y después corré el experimento.

## Run the labs / Corré los laboratorios

An experiment runs in three ways, from the folder `labs`. You need Docker, with Compose v2, or a JDK 17; the IDE, any one that opens a Maven project, is for the steps that stop the program and look inside.

Un experimento se corre de tres maneras, desde la carpeta `labs`. Necesitás Docker, con Compose v2, o un JDK 17; el IDE, cualquiera que abra un proyecto Maven, es para los pasos que frenan el programa y miran adentro.

```sh
cd labs
docker compose run --rm lab 1 withContainer
java Lab.java 1 withContainer
```

The second line uses Docker and the third one the JDK of your machine. In the IDE, open the test class and run the method. [The guide of the kit](labs/README.md) has the requirements, what to do when something fails, and the cleanup. / La segunda línea usa Docker y la tercera el JDK de tu máquina. En el IDE, abrí la clase de test y corré el método. [La guía del kit](labs/README.md) tiene los requisitos, qué hacer si algo falla, y la limpieza.

## Learning sequence / Secuencia

| Unit / Unidad | Lessons / Lecciones | Outcome / Resultado |
|---|---|---|
| 0. Start here / Antes de empezar | 00 | Read the drawings and run an experiment / Leer los dibujos y correr un experimento |
| 1. The container / El contenedor | 01 to 08 | Declare beans, ask for them, configure them from outside / Declarar beans, pedirlos, configurarlos desde afuera |
| 2. Annotations and life cycle / Anotaciones y ciclo de vida | 09 to 16 | Follow a bean from its definition to its end, and see its proxy / Seguir un bean desde su definición hasta su final, y ver su proxy |
| 3. AOP and tests / AOP y pruebas | 17 to 23 | Write an aspect, and a test that starts the context / Escribir un aspect, y un test que levanta el contexto |
| 4. Data and transactions / Datos y transacciones | 24 to 31 | Read and write with JDBC, and say where a transaction starts and ends / Leer y escribir con JDBC, y decir dónde empieza y termina una transacción |
| 5. Spring Boot and JPA / Spring Boot y JPA | 32 to 38 | Explain what Boot decided, and change it / Explicar qué decidió Boot, y cambiarlo |
| 6. Web and REST / Web y REST | 39 to 44 | Follow a request, and write an API / Seguir un request, y escribir una API |
| 7. Boot tests and security / Pruebas con Boot y seguridad | 45 to 52 | Test one layer or all of them, and decide who gets in / Probar una capa o todas, y decidir quién entra |
| 8. Actuator and wrap-up / Actuator y cierre | 53 to 57 | Look at a running application, and review a whole one / Mirar una aplicación andando, y revisar una entera |

## Versions / Versiones

Course 1.0.0, lab kit 0.1.0. The course pins **Spring Boot 2.5.15**, which brings **Spring Framework 5.3.27**, on Java 17, and its text describes those versions. It is a line without open source support: the [announcement of 19 May 2022](https://spring.io/blog/2022/05/19/spring-boot-2-5-14-available-now) says that Spring Boot 2.5 had reached the end of it. It is pinned all the same because it is the one that the exam asks about. Where a later version does something else that matters, the lesson closes with "What changed later", with the version and its source. For a new project, start from the current line.

Curso 1.0.0, kit de laboratorio 0.1.0. El curso fija **Spring Boot 2.5.15**, que trae **Spring Framework 5.3.27**, sobre Java 17, y su texto describe esas versiones. Es una línea sin soporte open source: el [anuncio del 19 de mayo de 2022](https://spring.io/blog/2022/05/19/spring-boot-2-5-14-available-now) dice que Spring Boot 2.5 había llegado a su fin. Se fija igual porque es la que pregunta el examen. Donde una versión posterior hace otra cosa que importa, la lección cierra con "Qué cambió después", con la versión y su fuente. Para un proyecto nuevo, empezá por la línea actual.

## Develop and publish / Editá y publicá

Node.js 18 or newer is only needed for maintenance. No `npm install` is needed. / Node.js 18 o posterior solo se usa para mantenimiento. No hace falta `npm install`.

```sh
npm run build
npm run check
npm run test:labs
npm run preview
```

`build` generates the pages, the notes, the ZIP and `dist/` from `src/` and `labs/`; `check` validates everything without a browser; `test:labs` runs the experiments with Docker and compares what they print with what the lessons say. Preview: `http://127.0.0.1:4173`. [The teaching and maintenance guide](docs/TEACHING.md) says how a lesson is written, [the validation](docs/VALIDATION.md) what was run, and [the plan](docs/PLAN.md) what is missing.

`build` genera las páginas, los apuntes, el ZIP y `dist/` a partir de `src/` y `labs/`; `check` valida todo sin navegador; `test:labs` corre los experimentos con Docker y compara lo que imprimen con lo que dicen las lecciones. Vista previa: `http://127.0.0.1:4173`. [La guía de enseñanza y mantenimiento](docs/TEACHING.md) dice cómo se escribe una lección, [la validación](docs/VALIDATION.md) qué se corrió, y [el plan](docs/PLAN.md) qué falta.

## License / Licencia

Course code and content by Andrés Landa, MIT license (see `LICENSE`). Spring and the other libraries keep their own licenses and trademarks. This is an independent educational project.

Código y contenido del curso por Andrés Landa, licencia MIT (ver `LICENSE`). Spring y las demás bibliotecas conservan sus propias licencias y marcas. Es un proyecto educativo independiente.

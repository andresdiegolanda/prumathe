# Validation / Validación

What was run, on what, and what was not. A drawing is illustrative: what a lab claims is proved by its experiment. / Qué se corrió, sobre qué, y qué no. Un dibujo es ilustrativo: lo que afirma un laboratorio lo prueba su experimento.

## 0.1.0, 25 December 2026 / 25 de diciembre de 2026

The engine of the course and its first two lessons, 00 and 01. / El motor del curso y sus dos primeras lecciones, 00 y 01.

**Platform / Plataforma.** Windows 11, Node 24.11, Docker Engine 29.1 with Compose 2.40, Linux x86 containers, Chrome 159. Kit 0.1.0: Spring Boot 2.5.15, Spring Framework 5.3.27, Java 17.

**Run / Ejecutado**

- `npm run build` and `npm run check`, whole and with `--lesson 0` and `--lesson 1`: 6 scenes with 23 beats, drawn in the four skins and the two languages; 10 lab steps; 6 questions with their tips; 9 terms. / `npm run build` y `npm run check`, enteros y con `--lesson 0` y `--lesson 1`.
- The check fails when it should: eleven mistakes made on purpose in a copy of a lesson, one by one, a generated file out of date and a lesson half written. The last one does not stop the check of another lesson. / El control falla cuando debe: once errores puestos a propósito en una copia de una lección, de a uno, un generado desactualizado y una lección a medio escribir. Esta última no frena el control de otra lección.
- `npm run test:labs`, with Docker: 11 runs, the 9 experiments of labs 00 and 01 among them; the 12 lines that the steps quote are in the real output. With a quoted line changed on purpose, it fails. / Con Docker: 11 corridas, entre ellas los 9 experimentos de los laboratorios 00 y 01; las 12 líneas que citan los pasos están en la salida real. Con una línea citada cambiada a propósito, falla.
- The two changes that the lessons invite to make, on a copy of the kit: each one prints and fails as its step says. / Los dos cambios que invitan a hacer las lecciones, sobre una copia del kit: cada uno imprime y falla como dice su paso.
- `npm run shots`: every beat, every state of the controls, every step of the lab and every tip, in the two languages, in Classic and Dark, at 1366 x 768 and at 390 wide, with no text out of its box, no text over another one, no page wider than its screen and no console error; and every card of the glossary. / Cada paso de cada escena, cada estado de los controles, cada paso del laboratorio y cada pista, en los dos idiomas, en Clásico y Oscuro, a 1366 x 768 y a 390 de ancho, sin textos fuera de su caja, sin textos encimados, sin páginas más anchas que su pantalla y sin errores de consola; y cada ficha del glosario.
- By hand, in the browser: the choice between Docker and the JDK is kept from one lesson to another; the glossary shows the drawing of a lesson that is not on the page; a unit with no lesson written opens the map; Reading at 1366 and at 390 wide and Projector at 1920 do not overflow; at 1280 x 720 the list of a unit of eight lessons scrolls to the last one. / En el navegador: la elección entre Docker y el JDK se conserva de una lección a otra; el glosario muestra el dibujo de una lección que no está en la página; una unidad sin lecciones escritas abre el mapa; Lectura a 1366 y a 390 de ancho y Proyector a 1920 no desbordan; a 1280 x 720 la lista de una unidad de ocho lecciones se desplaza hasta la última.

**Sources / Fuentes.** Opened on 25 December 2026: the introduction to the container and the section on dependency injection of the Spring Framework 5.3 reference; the system requirements of Spring Boot 2.5; the release notes of Spring Boot 3.0; the announcement of the end of open source support of Spring Boot 2.5. / Abiertas el 25 de diciembre de 2026: la introducción al contenedor y la sección sobre inyección de dependencias de la referencia de Spring Framework 5.3; los requisitos de Spring Boot 2.5; las notas de versión de Spring Boot 3.0; el anuncio del fin del soporte open source de Spring Boot 2.5.

**Not run / No ejecutado**

- The labs with a JDK 17 of the machine: this one has another version. / Los laboratorios con un JDK 17 de la máquina: esta tiene otra versión.
- The steps that ask to look in the debugger of an IDE. What they say has an assertion in the experiment, except the values that `total` takes inside the loop in lab 00. / Los pasos que piden mirar en el depurador de un IDE. Lo que dicen tiene una aserción en el experimento, salvo los valores que toma `total` adentro del ciclo en el laboratorio 00.
- The step that starts an application: no written lesson has one yet. / El paso que levanta una aplicación: ninguna lección escrita tiene uno todavía.
- The drawings with the fonts of another system. / Los dibujos con las fuentes de otro sistema.
- The published site: this version is not published. / El sitio publicado: esta versión no está publicada.

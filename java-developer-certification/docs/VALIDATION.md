# Validation / Validación

What was executed, when and on what, and what was not. Each entry names its versions; a check that did not run is listed as such.

Qué se ejecutó, cuándo y sobre qué, y qué no. Cada entrada nombra sus versiones; una verificación que no corrió figura como tal.

## 0.1.0 and kit 0.1.0, 21 December 2026 / 0.1.0 y kit 0.1.0, 21 de diciembre de 2026

The base of the course: the curriculum of 53 lessons in 9 units, the sheet and the official topics of the exam, the lab kit with the pinned JDK, the tool that compiles and runs each fragment and writes its record, the four programs of lesson 01 and three question fragments of that lesson. There are no lesson pages yet, and the course is not published.

La base del curso: el currículo de 53 lecciones en 9 unidades, la ficha y el temario oficial del examen, el kit de laboratorio con el JDK fijado, la herramienta que compila y corre cada fragmento y escribe su registro, los cuatro programas de la lección 01 y tres fragmentos de preguntas de esa lección. Todavía no hay páginas de lecciones, y el curso no está publicado.

**The exam.** The sheet and the topics were read on Oracle's page on 21 December 2026; the address is in `assets/exam.js`. Confirmed there: 50 questions, 120 minutes, 68 % to pass, multiple choice, proctored online, ten topics with 24 objectives, and three more points under "Candidates are also expected to". Not stated on that page that day: the price, the language, whether a question can have more than one answer, the weight of each topic and the retake policy.

**El examen.** La ficha y el temario se leyeron en la página de Oracle el 21 de diciembre de 2026; la dirección está en `assets/exam.js`. Confirmado ahí: 50 preguntas, 120 minutos, 68 % para aprobar, opción múltiple, supervisado en línea, diez temas con 24 objetivos, y tres puntos más bajo "Candidates are also expected to". No figura en esa página ese día: el precio, el idioma, si una pregunta puede tener más de una respuesta, el peso de cada tema y la política de reintentos.

**The JDK.** The release service of Adoptium (`https://api.adoptium.net/v3/assets/latest/21/hotspot`) gave `jdk-21.0.13.1+2`, of 18 November 2026, as the latest of line 21. The kit pins the image `eclipse-temurin:21.0.13.1_2-jdk-noble` by its digest. Inside it, `java -version` prints `openjdk version "21.0.13.1" 2026-11-17 LTS`, the language is English, the country US and the time zone UTC.

**El JDK.** El servicio de versiones de Adoptium (`https://api.adoptium.net/v3/assets/latest/21/hotspot`) dio `jdk-21.0.13.1+2`, del 18 de noviembre de 2026, como la última de la línea 21. El kit fija la imagen `eclipse-temurin:21.0.13.1_2-jdk-noble` por su digest. Adentro, `java -version` imprime `openjdk version "21.0.13.1" 2026-11-17 LTS`, el idioma es inglés, el país Estados Unidos y la zona horaria UTC.

**The kit, in its container.** On Windows 11 with Docker Engine 29.1.3 and Compose 2.40.3, Linux x86 containers. `docker compose build` built the image. In the terminal of the container, typed as the lesson will give them: `java lessons/01/Values.java` printed `310 500`; `java lessons/01/Arrow.java` printed `310 Dune`; `javac -d out lessons/01/Local.java` printed `lessons/01/Local.java:4: error: variable total might not have been initialized` and ended with status 1. `lab check 1` printed four `PASS` lines and `4 of 4 passed`. On a copy of the lesson with one program changed and another removed, it printed two `FAIL` lines and `2 of 4 passed`, and ended with status 1.

**El kit, en su contenedor.** En Windows 11 con Docker Engine 29.1.3 y Compose 2.40.3, contenedores Linux x86. `docker compose build` construyó la imagen. En la terminal del contenedor, escritos como los va a dar la lección: `java lessons/01/Values.java` imprimió `310 500`; `java lessons/01/Arrow.java` imprimió `310 Dune`; `javac -d out lessons/01/Local.java` imprimió `lessons/01/Local.java:4: error: variable total might not have been initialized` y terminó con estado 1. `lab check 1` imprimió cuatro líneas `PASS` y `4 of 4 passed`. Sobre una copia de la lección con un programa cambiado y otro quitado, imprimió dos líneas `FAIL` y `2 of 4 passed`, y terminó con estado 1.

**The records.** `node scripts/verify.mjs` ran the seven fragments with the pinned JDK and wrote the two records; a second run changed nothing. What they say:

**Los registros.** `node scripts/verify.mjs` corrió los siete fragmentos con el JDK fijado y escribió los dos registros; una segunda corrida no cambió nada. Lo que dicen:

| Fragment / Fragmento | Result / Resultado |
|---|---|
| `labs/lessons/01/Values.java` | prints `310 500` |
| `labs/lessons/01/Arrow.java` | prints `310 Dune` |
| `labs/lessons/01/Defaults.java` | prints `0 null` |
| `labs/lessons/01/Local.java` | does not compile: `compiler.err.var.might.not.have.been.initialized`, line 4 |
| `fragments/control/01/c1.java` | prints `310 500` |
| `fragments/control/01/c2.java` | does not compile: `compiler.err.var.might.not.have.been.initialized`, line 10 |
| `fragments/control/01/c3.java` | prints `true false 3` |

The same seven fragments gave the same results with the tool compiled and run outside the container, on Windows, with another build of JDK 21 (21.0.8).

Los mismos siete fragmentos dieron los mismos resultados con la herramienta compilada y corrida fuera del contenedor, en Windows, con otra compilación del JDK 21 (la 21.0.8).

**The checks.** With Node.js 24.11.0, `node scripts/check.mjs` passes: every text file, 53 lessons in 9 units, the 27 objectives covered, and 7 fragments in 2 folders with a record of the pinned JDK. On a copy with seven problems planted (a dash, an objective that does not exist, two objectives left without a lesson, another kit version in `compose.yaml`, a fragment changed and a fragment removed) it reported the seven and ended with status 1.

**Los controles.** Con Node.js 24.11.0, `node scripts/check.mjs` pasa: cada archivo de texto, 53 lecciones en 9 unidades, los 27 objetivos cubiertos y 7 fragmentos en 2 carpetas con registro del JDK fijado. Sobre una copia con siete problemas plantados (un guion largo, un objetivo que no existe, dos objetivos sin lección, otra versión del kit en `compose.yaml`, un fragmento cambiado y un fragmento quitado) informó los siete y terminó con estado 1.

**The cleanup.** After `docker compose build` alone, the line of the lab guide removed the image of the kit and no image of the kit or of the JDK was left in Docker: the layers of the JDK stay in the build cache, and `docker image rm` with the name of the JDK image answers `No such image`. The image was then built again and `lab check 1` passed.

**La limpieza.** Después de un `docker compose build` solo, la línea de la guía del kit borró la imagen del kit y no quedó en Docker ninguna imagen del kit ni del JDK: las capas del JDK quedan en la caché de compilación, y `docker image rm` con el nombre de la imagen del JDK responde `No such image`. Después la imagen se construyó de nuevo y `lab check 1` pasó.

**The other endings.** No fragment of the course throws, hangs or exits yet, so the tool was run in the container on five throwaway programs. One that throws was recorded as `throws java.lang.NullPointerException`, with its message, line 5 and what it had printed before; one that does not end, as `does not end in 10 s`; one that calls `System.exit(3)`, as `ends with exit code 3`; one declared in a package printed its line; and one that prints text outside ASCII gave it back whole.

**Los otros finales.** Ningún fragmento del curso tira una excepción, se cuelga ni sale con un código todavía, así que la herramienta se corrió en el contenedor sobre cinco programas de prueba. Uno que tira una excepción quedó registrado como `throws java.lang.NullPointerException`, con su mensaje, la línea 5 y lo que había impreso antes; uno que no termina, como `does not end in 10 s`; uno que llama a `System.exit(3)`, como `ends with exit code 3`; uno declarado en un paquete imprimió su línea; y uno que imprime texto fuera de ASCII lo devolvió entero.

**The recorder, a first trial.** A throwaway recorder of 147 lines over the debugging interface of the JDK, on a program of 29 lines, gave 18 steps: in 0.9 s on Linux with OpenJDK 21.0.13.1 and in 2.7 s on Windows 11 with JDK 21.0.8, both outside the container. It captured an `int` with its value; an `Integer` as an object with its field `value`; two variables with the same object; the frame of a method with its parameters; a static field; two Strings with their text; an array with its elements; and the object left unreachable when its two references were set to `null`. It did not see an object that is returned and discarded, and it saw the names of the local variables only when the program was compiled with `-g`. The recorder of the kit does not exist yet.

**El grabador, una primera prueba.** Un grabador de prueba de 147 líneas sobre la interfaz de depuración del JDK, con un programa de 29 líneas, dio 18 pasos: en 0,9 s en Linux con OpenJDK 21.0.13.1 y en 2,7 s en Windows 11 con el JDK 21.0.8, los dos fuera del contenedor. Capturó un `int` con su valor; un `Integer` como objeto con su campo `value`; dos variables con el mismo objeto; el marco de un método con sus parámetros; un campo estático; dos String con su texto; un arreglo con sus elementos; y el objeto que queda inalcanzable al poner en `null` sus dos referencias. No vio un objeto devuelto y descartado, y vio los nombres de las variables locales solo cuando el programa se compiló con `-g`. El grabador del kit todavía no existe.

**Not executed.** The kit on Linux with Docker Engine, on macOS and on ARM. The recorder with several threads, virtual threads, exceptions and lambdas, with objects of the JDK seen inside, and in the container of the kit. The question fragments are recorded, but no text of the course is compared with their record yet, because the questions are not written. The third question fragment prints two comparisons; what its question asks, how many objects and references there are, needs the recording of memory, which does not exist yet.

**No ejecutado.** El kit en Linux con Docker Engine, en macOS y en ARM. El grabador con varios hilos, hilos virtuales, excepciones y lambdas, con objetos del JDK vistos por dentro, y en el contenedor del kit. Los fragmentos de preguntas están registrados, pero ningún texto del curso se compara todavía con su registro, porque las preguntas no están escritas. El tercer fragmento de pregunta imprime dos comparaciones; lo que su pregunta pide, cuántos objetos y referencias hay, necesita la grabación de la memoria, que todavía no existe.

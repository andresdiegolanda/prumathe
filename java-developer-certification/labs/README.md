# Lab kit / Kit de laboratorio

Run the commands from this folder. The kit uses **Eclipse Temurin 21.0.13.1+2**, pinned by tag and digest in `Dockerfile`. Do not replace it with `latest`: what a lesson says compiles, prints or fails holds for that JDK.

Ejecutá los comandos desde esta carpeta. El kit usa **Eclipse Temurin 21.0.13.1+2**, fijado por etiqueta y digest en `Dockerfile`. No lo cambies por `latest`: lo que una lección dice que compila, imprime o falla vale para ese JDK.

## First run / Primera ejecución

Kit 0.11.0. You need Docker Desktop or Docker Engine with Compose, and internet for the first download of the JDK image: about 210 MB to download, and about 680 MB on disk once built. No JDK is needed on your machine. The live viewer needs Docker Engine 28 or newer: `docker version` says which one you have.

Kit 0.11.0. Necesitás Docker Desktop o Docker Engine con Compose, e internet para la primera descarga de la imagen del JDK: unos 210 MB de descarga, y unos 680 MB en disco una vez construida. No hace falta un JDK en tu máquina. El visor en vivo necesita Docker Engine 28 o más nuevo: `docker version` dice cuál tenés.

```sh
docker compose build
docker compose run --rm jdk
```

The second line opens a terminal inside the container. Its prompt is in `/lab`, and the `lessons` folder you see there is the one beside this file. Type the rest there:

La segunda línea abre una terminal adentro del contenedor. Queda en `/lab`, y la carpeta `lessons` que ves ahí es la que está al lado de este archivo. Lo demás se escribe ahí:

```sh
java -version
java lessons/01/Values.java
lab check 1
exit
```

Expect `openjdk version "21.0.13.1"` in the first line, then `310 500`, then four lines that start with `PASS` and `4 of 4 passed`.

Esperá `openjdk version "21.0.13.1"` en la primera línea, después `310 500`, después cuatro líneas que empiezan con `PASS` y `4 of 4 passed`.

## The commands / Los comandos

Inside the container you type the tools of the JDK as they are: `javac`, `java`, `jar`, `jdeps`, `jlink`. The exam asks about them with their options, so no command of the kit wraps them. `java File.java` compiles a source file in memory and runs the first class it declares; that is why every program of the kit declares first the class it is named after.

Adentro del contenedor se escriben las herramientas del JDK tal cual: `javac`, `java`, `jar`, `jdeps`, `jlink`. El examen pregunta por ellas con sus opciones, así que ningún comando del kit las envuelve. `java Archivo.java` compila un archivo fuente en memoria y corre la primera clase que declara; por eso cada programa del kit declara primero la clase que le da nombre.

The kit adds one command of its own, `lab`:

El kit suma un solo comando propio, `lab`:

| Command / Comando | What it does / Qué hace |
|---|---|
| `lab check N` | Runs every program of lesson N and compares what it does with the record of the kit, `lessons/NN/expected.json`. One line per program: `PASS` or `FAIL`. / Corre cada programa de la lección N y compara lo que hace con el registro del kit, `lessons/NN/expected.json`. Una línea por programa: `PASS` o `FAIL`. |
| `lab trace File.java` | Runs one program step by step and prints its recording: what memory holds after each line, as the models of the course draw it. After the file you can add `tape`, how each expression was evaluated, part by part; `flow`, the lines of its decisions and its loops; `zones`, the changes of hour of its time zones; `classes`, which classes are initialized at each step; `chain`, the classes each object is made of; `told`, what each method answered and whether the JDK had asked; `unwind`, the frames an exception goes through and what it carries; `lambdas`, what each one captured; `loggers`, their levels and handlers at each step; or what the compiler knows of it: `members`, the initializers, blocks and constructors of each class, `records`, `calls`, the candidates of each overloaded call, `access`, who uses a member of another class, `types`, what each type extends, permits, provides and leaves pending, `sends`, which body each call finds, `overrides`, `tests`, its casts and its `instanceof`, with what each type has above it, `funnels`, its switches with patterns, `generics`, `tries`, its try statements with their resources and catch blocks, `risks`, what can be thrown and who answers for it, `functions`, its lambdas and method references, `joins`, the functions made from two others, and `logs`, its messages for a logger. With `inside`, each collection says what it keeps, and with `pipes`, each terminal operation of a stream says which element went through which station. With `threads`, a program with several is recorded one thread at a time, in an order that is always the same, with what each one is doing. With `io`, each step says which files the program has, and what its streams, its paths and its bundles hold. A program that is a folder is recorded a command at a time. / Corre un programa paso a paso e imprime su grabación: lo que hay en memoria después de cada línea, como lo dibujan los modelos del curso. Después del archivo podés agregar `tape`, cómo se evaluó cada expresión, parte por parte; `flow`, las líneas de sus decisiones y sus bucles; `zones`, los cambios de hora de sus zonas horarias; `classes`, qué clases están inicializadas en cada paso; `chain`, las clases de las que está hecho cada objeto; `told`, qué contestó cada método y si se lo había preguntado el JDK; `unwind`, los marcos por los que pasa una excepción y lo que lleva; `lambdas`, qué capturó cada una; `loggers`, sus niveles y sus manejadores en cada paso; o lo que el compilador sabe de él: `members`, los inicializadores, bloques y constructores de cada clase, `records`, `calls`, los candidatos de cada llamada sobrecargada, `access`, quién usa un miembro de otra clase, `types`, lo que cada tipo extiende, permite, aporta y deja pendiente, `sends`, qué cuerpo encuentra cada llamada, `overrides`, `tests`, sus casts y sus `instanceof`, con lo que cada tipo tiene arriba, `funnels`, sus switch con patrones, `generics`, `tries`, sus try con sus recursos y sus catch, `risks`, qué se puede tirar y quién responde por eso, `functions`, sus lambdas y sus referencias a métodos, `joins`, las funciones hechas con otras dos, y `logs`, sus mensajes para un logger. Con `inside`, cada colección dice lo que guarda, y con `pipes`, cada operación terminal de un stream dice qué elemento pasó por qué estación. Con `threads`, un programa con varios se graba de a un hilo por vez, en un orden que es siempre el mismo, con lo que está haciendo cada uno. Con `io`, cada paso dice qué archivos tiene el programa, y qué guardan sus flujos, sus caminos y sus bundles. Un programa que es una carpeta se graba de a un comando. |
| `lab visor`, `lab door HOST` | What the two services of the live viewer run; they are not typed by hand. / Lo que corren los dos servicios del visor en vivo; no se escriben a mano. |
| `lab help` | Lists the commands and the JDK in use. / Lista los comandos y el JDK en uso. |

A program does one of three things, and the record says which: it prints, it throws an exception, or it does not compile. A few of the lessons about threads do a fourth one: they do not end, and `lab check` stops them after ten seconds. What several threads do can change from one run to the next: the lines where that shows start with `~ `, and `lab check` counts them without comparing what they say. `lab check` runs each program with the language, the country and the time zone fixed (English, US, UTC), so a date or a number prints the same on every machine. A program you run by hand uses the settings of the container, which are the same ones. One difference shows in the message of a `NullPointerException`: `lab check` compiles with `-g`, which keeps the names of the local variables, so its message names the variable (`"book" is null`); `java File.java` does not, and its message numbers it (`"<local1>" is null`).

Un programa hace una de tres cosas, y el registro dice cuál: imprime, tira una excepción o no compila. Unos pocos de las lecciones de hilos hacen una cuarta: no terminan, y `lab check` los detiene a los diez segundos. Lo que hacen varios hilos puede cambiar de una corrida a otra: las líneas en las que se nota empiezan con `~ `, y `lab check` las cuenta sin comparar lo que dicen. `lab check` corre cada programa con el idioma, el país y la zona horaria fijos (inglés, Estados Unidos, UTC), así una fecha o un número se imprimen igual en cualquier máquina. Un programa que corrés a mano usa la configuración del contenedor, que es la misma. Una diferencia se ve en el mensaje de una `NullPointerException`: `lab check` compila con `-g`, que guarda los nombres de las variables locales, así que su mensaje nombra la variable (`"book" is null`); `java Archivo.java` no, y su mensaje la numera (`"<local1>" is null`).

The programs of the lessons about modules are folders: their sources and `run.txt`, the commands that compile them and run them. The lab copies the folder to `/tmp` and types those commands there; `lab check` runs them in a folder of its own and compares what each one prints. When a program reads files, they are in the `data` folder of its lesson, and `lab check` gives it a copy.

Los programas de las lecciones de módulos son carpetas: sus fuentes y `run.txt`, los comandos que los compilan y los corren. El laboratorio copia la carpeta a `/tmp` y escribe ahí esos comandos; `lab check` los corre en una carpeta propia y compara lo que imprime cada uno. Cuando un programa lee archivos, están en la carpeta `data` de su lección, y `lab check` le da una copia.

## The live viewer / El visor en vivo

```sh
docker compose up -d --wait visor
```

On your machine, from this folder; the terminal of the kit can stay open in another one. Then open `http://127.0.0.1:18099`. Choose a lesson and one of its programs: the kit runs it, records it and draws it as the lessons do, and you walk it forward and back, with the buttons or with the arrow keys. Beside memory it shows the panel of that lesson, and you can choose any other one. Each lab says what to look at, and in which program.

En tu máquina, desde esta carpeta; la terminal del kit puede seguir abierta en otra. Después abrí `http://127.0.0.1:18099`. Elegí una lección y uno de sus programas: el kit lo corre, lo graba y lo dibuja como las lecciones, y vos lo recorrés hacia adelante y hacia atrás, con los botones o con las flechas del teclado. Al lado de la memoria muestra el panel de esa lección, y podés elegir cualquier otro. Cada laboratorio dice qué mirar, y en qué programa.

**With a file of yours.** Edit a program of `lessons`, or leave one of your own there, in a new folder such as `lessons/mine`. The viewer reads the file every time you record it; for a new one, press "Read the folder again". A program with its `main`, in one file, is drawn best under 60 lines, and the recording is cut at 300 steps. A program that takes more than 45 seconds is stopped. One that asks the recorder for something it cannot do has no drawing, and the page says what it was. What it reads from its input is what `data/Name.in` has, beside the program, or nothing.

**Con un archivo tuyo.** Editá un programa de `lessons`, o dejá ahí uno propio, en una carpeta nueva como `lessons/mine`. El visor lee el archivo cada vez que lo grabás; para uno nuevo, tocá "Volver a leer la carpeta". Un programa con su `main`, en un solo archivo, se dibuja mejor con menos de 60 líneas, y la grabación se corta a los 300 pasos. Un programa que tarda más de 45 segundos se corta. Uno que le pide al grabador algo que no sabe hacer no tiene dibujo, y la página dice qué fue. Lo que lee de su entrada es lo que tiene `data/Nombre.in`, al lado del programa, o nada.

**What it can do and what it cannot.** The viewer runs the program you choose, when you ask for it, inside a container: it has no network, neither to the internet nor to your machine; it sees the `lessons` folder and nothing else of yours, and cannot write in it; it is not root; and it has up to 1 GB of memory, two processors and 45 seconds. What it writes, and what it leaves running, goes away when its recording ends; if a program takes the viewer down, the viewer starts again by itself in a few seconds. The page is only for this machine, and the server refuses what another page asks for. It is still code that runs on your machine: record what you would run.

**Qué puede hacer y qué no.** El visor corre el programa que elegís, cuando se lo pedís, adentro de un contenedor: no tiene red, ni hacia internet ni hacia tu máquina; ve la carpeta `lessons` y nada más de lo tuyo, y no puede escribir en ella; no es root; y tiene hasta 1 GB de memoria, dos procesadores y 45 segundos. Lo que escribe, y lo que deja corriendo, se va cuando termina su grabación; si un programa tira abajo el visor, el visor vuelve a arrancar solo en unos segundos. La página es solo para esta máquina, y el servidor rechaza lo que le pida otra página. Sigue siendo código que corre en tu máquina: grabá lo que correrías.

```sh
docker compose stop
```

That stops the viewer and leaves a terminal of the kit that you have open as it is. If port 18099 is taken, choose another one: `VISOR_PORT=18100 docker compose up -d --wait visor`, or, in PowerShell, `$env:VISOR_PORT = 18100` first. The links of the lessons go to 18099.

Eso frena el visor y deja como está una terminal del kit que tengas abierta. Si el puerto 18099 está ocupado, elegí otro: `VISOR_PORT=18100 docker compose up -d --wait visor`, o, en PowerShell, antes `$env:VISOR_PORT = 18100`. Los enlaces de las lecciones van al 18099.

## Lesson numbers / Números de lección

Lesson N uses lab N: its programs are in `lessons/NN`. You can edit them from your own editor and run them again; whatever a command writes outside `lessons`, such as the `out` folder of `javac -d out`, is gone when you leave the container. If you change a program, `lab check` says that it no longer does what the kit recorded: that is the experiment, not a fault.

La lección N usa el laboratorio N: sus programas están en `lessons/NN`. Podés editarlos desde tu editor y volver a correrlos; lo que un comando escriba fuera de `lessons`, como la carpeta `out` de `javac -d out`, desaparece al salir del contenedor. Si cambiás un programa, `lab check` dice que ya no hace lo que el kit registró: ese es el experimento, no una falla.

## Boundaries / Límites

The container of the terminal has no network and publishes no port, and the only port of the kit is the one of the viewer, on `127.0.0.1`. The kit teaches the language and its tools; it is not a build or deployment template. What a program prints proves what this JDK did with it once: what the language does not promise, such as the order between threads, is said as such in each lesson.

El contenedor de la terminal no tiene red y no publica ningún puerto, y el único puerto del kit es el del visor, en `127.0.0.1`. El kit enseña el lenguaje y sus herramientas; no es una plantilla de build ni de despliegue. Lo que imprime un programa prueba lo que este JDK hizo con él una vez: lo que el lenguaje no promete, como el orden entre hilos, se dice como tal en cada lección.

## If something fails / Si algo falla

| Symptom / Síntoma | Action / Qué hacer |
|---|---|
| Cannot connect to Docker / No conecta a Docker | Start Docker Desktop or the engine and repeat / Arrancá Docker y repetí |
| `No such folder: lessons/NN` | Run the commands inside the container, from `/lab` / Ejecutá los comandos adentro del contenedor, desde `/lab` |
| `NOTE this JDK is ...` | You are not in the container of the kit. Open it with `docker compose run --rm jdk` / No estás en el contenedor del kit. Abrilo con `docker compose run --rm jdk` |
| The page of the viewer does not open / La página del visor no abre | `docker compose up -d --wait visor`, and `docker compose logs recorder` if it does not start / `docker compose up -d --wait visor`, y `docker compose logs recorder` si no arranca |
| The viewer is up and still does not answer / El visor está levantado y sigue sin contestar | `docker compose stop`, and start it again / `docker compose stop`, y levantalo de nuevo |
| The viewer does not start, and `docker version` gives an Engine older than 28 / El visor no arranca, y `docker version` da un Engine anterior al 28 | Update Docker / Actualizá Docker |
| `error: can't find main(String[]) method in class` | The file declares another class before the one with `main` / El archivo declara otra clase antes de la que tiene `main` |

## Cleanup / Limpieza

When you finish the course, erase what it left in Docker: the viewer, its two networks and the two images of the kit.

Cuando termines el curso, borrá lo que dejó en Docker: el visor, sus dos redes y las dos imágenes del kit.

```sh
docker compose down --rmi all --remove-orphans
```

Never substitute a system-wide prune for this line: it reaches only what this kit created. The layers of the JDK image the kit was built from (`eclipse-temurin:21.0.13.1_2-jdk-noble`) stay in Docker's build cache, which other projects may share and which `docker builder prune` empties for every project on the machine.

No reemplaces esta línea por una limpieza global de Docker: alcanza solo lo que creó este kit. Las capas de la imagen del JDK de la que partió el kit (`eclipse-temurin:21.0.13.1_2-jdk-noble`) quedan en la caché de compilación de Docker, que otros proyectos pueden compartir y que `docker builder prune` vacía para todos los proyectos de la máquina.

## Maintenance / Mantenimiento

`lab record FOLDER` writes the record of a folder again, and `lab traces FOLDER OUT` records every program of a folder step by step into one file; `node scripts/verify.mjs`, from the course folder, does both for every folder. The tool is in `tools/course/lab`: `Lab.java` dispatches the commands, `Runner.java` compiles one file with the compiler of the JDK, runs it in another JVM and says what happened, and `Tracer.java` runs it under the debugging interface of the JDK and records what memory holds after each line. An expression happens inside a line, where that interface does not stop: `Evaluator.java` rewrites the program so that every part of every expression goes through `Tape.java`, which writes down its value, runs it once more and checks that it prints the same. A loop that never leaves its line does not stop there either: `Turns.java` says where each of its turns starts. What belongs to the compiler and not to a run is asked to it by `Declared.java`, about the parts of a class, and by `Lineage.java`, about how the types are related, also for a program that does not compile. A program with several threads is recorded by `Weaver.java`, which lets one go on at a time. A program that is a folder is run and recorded by `Project.java`, command by command; what the streams, the paths and the bundles hold is read by `Wires.java`, and the bytes of a serialized object, by `Sent.java`.

`lab record CARPETA` vuelve a escribir el registro de una carpeta, y `lab traces CARPETA SALIDA` graba paso a paso cada programa de una carpeta en un solo archivo; `node scripts/verify.mjs`, desde la carpeta del curso, hace las dos cosas con todas. La herramienta está en `tools/course/lab`: `Lab.java` deriva los comandos, `Runner.java` compila un archivo con el compilador del JDK, lo corre en otra JVM y dice qué pasó, y `Tracer.java` lo corre bajo la interfaz de depuración del JDK y graba lo que hay en memoria después de cada línea. Una expresión ocurre adentro de una línea, donde esa interfaz no se detiene: `Evaluator.java` reescribe el programa para que cada parte de cada expresión pase por `Tape.java`, que anota su valor, lo corre una vez más y comprueba que imprima lo mismo. En un bucle que nunca sale de su línea tampoco se detiene: `Turns.java` dice dónde empieza cada vuelta. Lo que es del compilador y no de una corrida se lo preguntan `Declared.java`, sobre las partes de una clase, y `Lineage.java`, sobre cómo se relacionan los tipos, también para un programa que no compila. Un programa con varios hilos lo graba `Weaver.java`, que deja avanzar uno por vez. Un programa que es una carpeta lo corre y lo graba `Project.java`, comando por comando; lo que guardan los flujos, los caminos y los bundles lo lee `Wires.java`, y los bytes de un objeto serializado, `Sent.java`.

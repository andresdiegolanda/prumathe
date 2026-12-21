# Lab kit / Kit de laboratorio

Run the commands from this folder. The kit uses **Eclipse Temurin 21.0.13.1+2**, pinned by tag and digest in `Dockerfile`. Do not replace it with `latest`: what a lesson says compiles, prints or fails holds for that JDK.

Ejecutá los comandos desde esta carpeta. El kit usa **Eclipse Temurin 21.0.13.1+2**, fijado por etiqueta y digest en `Dockerfile`. No lo cambies por `latest`: lo que una lección dice que compila, imprime o falla vale para ese JDK.

## First run / Primera ejecución

Kit 0.1.0. You need Docker Desktop or Docker Engine with Compose, and internet for the first download of the JDK image, which takes about 210 MB on disk. No JDK is needed on your machine.

Kit 0.1.0. Necesitás Docker Desktop o Docker Engine con Compose, e internet para la primera descarga de la imagen del JDK, que ocupa unos 210 MB en disco. No hace falta un JDK en tu máquina.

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

The kit adds one command of its own:

El kit suma un solo comando propio:

| Command / Comando | What it does / Qué hace |
|---|---|
| `lab check N` | Runs every program of lesson N and compares what it does with the record of the kit, `lessons/NN/expected.json`. One line per program: `PASS` or `FAIL`. / Corre cada programa de la lección N y compara lo que hace con el registro del kit, `lessons/NN/expected.json`. Una línea por programa: `PASS` o `FAIL`. |
| `lab help` | Lists the commands and the JDK in use. / Lista los comandos y el JDK en uso. |

A program does one of three things, and the record says which: it prints, it throws an exception, or it does not compile. `lab check` runs each program with the language, the country and the time zone fixed (English, US, UTC), so a date or a number prints the same on every machine. A program you run by hand uses the settings of the container, which are the same ones.

Un programa hace una de tres cosas, y el registro dice cuál: imprime, tira una excepción o no compila. `lab check` corre cada programa con el idioma, el país y la zona horaria fijos (inglés, Estados Unidos, UTC), así una fecha o un número se imprimen igual en cualquier máquina. Un programa que corrés a mano usa la configuración del contenedor, que es la misma.

## Lesson numbers / Números de lección

Lesson N uses lab N: its programs are in `lessons/NN`. You can edit them from your own editor and run them again; whatever a command writes outside `lessons`, such as the `out` folder of `javac -d out`, is gone when you leave the container. If you change a program, `lab check` says that it no longer does what the kit recorded: that is the experiment, not a fault.

La lección N usa el laboratorio N: sus programas están en `lessons/NN`. Podés editarlos desde tu editor y volver a correrlos; lo que un comando escriba fuera de `lessons`, como la carpeta `out` de `javac -d out`, desaparece al salir del contenedor. Si cambiás un programa, `lab check` dice que ya no hace lo que el kit registró: ese es el experimento, no una falla.

## Boundaries / Límites

The container has no network and publishes no port. It teaches the language and its tools; it is not a build or deployment template. What a program prints proves what this JDK did with it once: what the language does not promise, such as the order between threads, is said as such in each lesson.

El contenedor no tiene red y no publica ningún puerto. Enseña el lenguaje y sus herramientas; no es una plantilla de build ni de despliegue. Lo que imprime un programa prueba lo que este JDK hizo con él una vez: lo que el lenguaje no promete, como el orden entre hilos, se dice como tal en cada lección.

## If something fails / Si algo falla

| Symptom / Síntoma | Action / Qué hacer |
|---|---|
| Cannot connect to Docker / No conecta a Docker | Start Docker Desktop or the engine and repeat / Arrancá Docker y repetí |
| `No such folder: lessons/NN` | Run the commands inside the container, from `/lab` / Ejecutá los comandos adentro del contenedor, desde `/lab` |
| `NOTE this JDK is ...` | You are not in the container of the kit. Open it with `docker compose run --rm jdk` / No estás en el contenedor del kit. Abrilo con `docker compose run --rm jdk` |
| `error: can't find main(String[]) method in class` | The file declares another class before the one with `main` / El archivo declara otra clase antes de la que tiene `main` |

## Cleanup / Limpieza

When you finish the course, erase what it left in Docker: the image of the kit.

Cuando termines el curso, borrá lo que dejó en Docker: la imagen del kit.

```sh
docker compose down --rmi all --remove-orphans
```

Never substitute a system-wide prune for this line: it reaches only what this kit created. The layers of the JDK image the kit was built from (`eclipse-temurin:21.0.13.1_2-jdk-noble`) stay in Docker's build cache, which other projects may share and which `docker builder prune` empties for every project on the machine.

No reemplaces esta línea por una limpieza global de Docker: alcanza solo lo que creó este kit. Las capas de la imagen del JDK de la que partió el kit (`eclipse-temurin:21.0.13.1_2-jdk-noble`) quedan en la caché de compilación de Docker, que otros proyectos pueden compartir y que `docker builder prune` vacía para todos los proyectos de la máquina.

## Maintenance / Mantenimiento

`lab record FOLDER` writes the record of a folder again; `node scripts/verify.mjs`, from the course folder, does it for every folder. The tool is in `tools/course/lab`: `Lab.java` dispatches the commands and `Runner.java` compiles one file with the compiler of the JDK, runs it in another JVM and says what happened.

`lab record CARPETA` vuelve a escribir el registro de una carpeta; `node scripts/verify.mjs`, desde la carpeta del curso, lo hace con todas. La herramienta está en `tools/course/lab`: `Lab.java` deriva los comandos y `Runner.java` compila un archivo con el compilador del JDK, lo corre en otra JVM y dice qué pasó.

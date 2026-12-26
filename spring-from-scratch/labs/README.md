# Lab kit / Kit de laboratorio

Run all commands from this folder. The course uses **Spring Boot 2.5.15**, which brings Spring Framework 5.3.27, on **Java 17**. The version is written in one place, `pom.xml`; do not change it to a newer one, because class names, defaults and messages are different there.

Ejecutá los comandos desde esta carpeta. El curso usa **Spring Boot 2.5.15**, que trae Spring Framework 5.3.27, sobre **Java 17**. La versión está escrita en un solo lugar, `pom.xml`; no la cambies por una más nueva, porque ahí cambian nombres de clases, valores por defecto y mensajes.

## What you need / Qué necesitás

Lab kit 0.1.0. You need one of these two, and an IDE for the steps that use the debugger:

- **Docker**, with Linux containers and Docker Compose v2. Nothing else: the image has the JDK and Maven.
- **A JDK 17** on your computer. Maven is not needed: the kit brings its wrapper, `mvnw`, which downloads it.

The IDE can be IntelliJ IDEA, Eclipse, Visual Studio Code with its Java extensions, or any other that opens Maven projects. It needs a JDK 17 too, even if you run the experiments with Docker; most of them can download one for you.

Kit 0.1.0. Necesitás una de estas dos cosas, y un IDE para los pasos que usan el depurador:

- **Docker**, con contenedores Linux y Docker Compose v2. Nada más: la imagen tiene el JDK y Maven.
- **Un JDK 17** en tu computadora. Maven no hace falta: el kit trae su wrapper, `mvnw`, que lo descarga.

El IDE puede ser IntelliJ IDEA, Eclipse, Visual Studio Code con sus extensiones de Java o cualquier otro que abra proyectos Maven. También necesita un JDK 17, aunque corras los experimentos con Docker; la mayoría te lo puede descargar.

## First run / Primera ejecución

With Docker / Con Docker:

```sh
docker compose build
docker compose run --rm lab 0
```

With a JDK 17 / Con un JDK 17:

```sh
java -version
java Lab.java 0
```

Expect the versions of the course, a few more lines and, at the end, `OK: lab 0 (4 passed)`. The first run downloads the image or Maven, and then the libraries: usually one or two minutes, and more on a slow connection. After that, an experiment takes about five seconds. A lab that uses a library for the first time, such as the web server or the database, downloads it once.

Esperá las versiones del curso, unas líneas más y, al final, `OK: lab 0 (4 passed)`. La primera ejecución descarga la imagen o Maven, y después las bibliotecas: en general, uno o dos minutos, y más con una conexión lenta. A partir de ahí, un experimento tarda unos cinco segundos. Un laboratorio que usa una biblioteca por primera vez, como el servidor web o la base de datos, la descarga una sola vez.

## Three ways to run an experiment / Tres maneras de correr un experimento

An experiment is a JUnit test method. Lesson N uses lab N, in the folder `labNN`: the code is in `src/main/java` and the experiments in `src/test/java`. You need the number of the lab and the name of the experiment.

Un experimento es un método de test de JUnit. La lección N usa el laboratorio N, en la carpeta `labNN`: el código está en `src/main/java` y los experimentos en `src/test/java`. Necesitás el número del laboratorio y el nombre del experimento.

| | One experiment / Un experimento | The whole lab / Todo el laboratorio |
|---|---|---|
| Docker | `docker compose run --rm lab 1 withContainer` | `docker compose run --rm lab 1` |
| JDK 17 | `java Lab.java 1 withContainer` | `java Lab.java 1` |
| IDE | Open the test class and run the method / Abrí la clase de test y corré el método | Run the class / Corré la clase |

The first two show what the experiment prints and one line with the result: `OK`, `FAILED` with the reason and the line, or `NOT RUN` if the code does not compile. They end with code 0 only when everything passed. If you write a name that does not exist, you get the list of the ones that do. A change in your files is there in the next run, with no need to build the image again. When a whole lab runs, its experiments follow the order of the lesson, and a line such as `== withContainer` says which one prints what comes next. An IDE can run them in another order.

Las dos primeras muestran lo que imprime el experimento y una línea con el resultado: `OK`, `FAILED` con el motivo y la línea, o `NOT RUN` si el código no compila. Terminan con código 0 solo cuando todo pasó. Si escribís un nombre que no existe, te muestran la lista de los que hay. Un cambio en tus archivos ya está en la próxima corrida, sin volver a construir la imagen. Cuando corre un laboratorio entero, sus experimentos siguen el orden de la lección, y una línea como `== withContainer` dice cuál imprime lo que viene después. Un IDE los puede correr en otro orden.

To use the IDE, open this folder as a Maven project, choose a JDK 17 for the project and wait until it finishes importing the 58 modules.

Para usar el IDE, abrí esta carpeta como proyecto Maven, elegí un JDK 17 para el proyecto y esperá a que termine de importar los 58 módulos.

## Web applications / Aplicaciones web

Some labs have an application that you explore with the browser. Write `run` instead of the name of the experiment, open http://127.0.0.1:18100 and stop it with Ctrl+C / Algunos laboratorios tienen una aplicación que se explora con el navegador. Escribí `run` en lugar del nombre del experimento, abrí http://127.0.0.1:18100 y detenela con Ctrl+C:

```sh
docker compose run --rm --service-ports lab 39 run
java Lab.java 39 run
```

The first line is for Docker and the second for a JDK 17. The port is reachable only from your computer.

La primera línea es para Docker y la segunda para un JDK 17. Al puerto se llega solo desde tu computadora.

## Dependencies and packaging / Dependencias y empaquetado

Three more words go in the place of the name of the experiment / Hay tres palabras más que van en el lugar del nombre del experimento:

| | Docker | JDK 17 |
|---|---|---|
| The dependency tree of the lab / El árbol de dependencias del laboratorio | `docker compose run --rm lab 33 deps` | `java Lab.java 33 deps` |
| Build its jar or war and show what is inside / Armar su jar o war y mostrar qué tiene adentro | `docker compose run --rm lab 44 package` | `java Lab.java 44 package` |
| Build it and run it with `java -jar` on http://127.0.0.1:18100 / Armarlo y correrlo con `java -jar` en http://127.0.0.1:18100 | `docker compose run --rm --service-ports lab 44 runjar` | `java Lab.java 44 runjar` |

`package` and `runjar` need a lab with an application. With Docker, the file that they build disappears with the container; with a JDK it stays in the `target` folder of the lab.

`package` y `runjar` necesitan un laboratorio con una aplicación. Con Docker, el archivo que arman desaparece con el contenedor; con un JDK queda en la carpeta `target` del laboratorio.

## What the kit writes / Qué escribe el kit

With Docker, nothing in this folder: the container reads it and cannot change it, what it compiles disappears with it, and the libraries stay in a Docker volume. With a JDK or the IDE, each lab leaves what it compiles in its `target` folder, and Maven keeps the libraries in the `.m2` folder of your user.

Con Docker, nada en esta carpeta: el contenedor la lee y no la puede cambiar, lo que compila desaparece con él, y las bibliotecas quedan en un volumen de Docker. Con un JDK o con el IDE, cada laboratorio deja lo que compila en su carpeta `target`, y Maven guarda las bibliotecas en la carpeta `.m2` de tu usuario.

## Troubleshooting / Si algo falla

| Symptom / Síntoma | Action / Qué hacer |
|---|---|
| Cannot connect to Docker / No conecta a Docker | Start Docker Desktop or the engine and check the Server section of `docker version` / Arrancá Docker y verificá la sección Server de `docker version` |
| `no configuration file provided` or / o `Could not find or load main class Lab.java` | The terminal is in another folder: go to the one that has this file / La terminal está en otra carpeta: andá a la que tiene este archivo |
| `This is JDK 11 and the labs need JDK 17` | Install a JDK 17, or use Docker / Instalá un JDK 17 o usá Docker |
| `Note: this is JDK 21` | The experiment runs anyway, but the course is written for JDK 17 and `versions`, in lab 0, fails on purpose / El experimento corre igual, pero el curso está escrito para JDK 17 y `versions`, del laboratorio 0, falla a propósito |
| `error: invalid source release: 17` or a similar message in the IDE / o uno parecido en el IDE | Choose a JDK 17 for the project and for Maven in the IDE settings / Elegí un JDK 17 para el proyecto y para Maven en la configuración del IDE |
| `NOT RUN` and a compile error / y un error de compilación | It names the file and the line. To go back to the original, take the file from the ZIP again / Nombra el archivo y la línea. Para volver al original, sacá otra vez el archivo del ZIP |
| Port 18100 already allocated or in use / Puerto 18100 ocupado | Another `run` is still going: stop it with Ctrl+C / Hay otro `run` andando: detenelo con Ctrl+C |
| The browser does not open the application / El navegador no abre la aplicación | With Docker, check that the command has `--service-ports` / Con Docker, revisá que el comando tenga `--service-ports` |
| `PKIX path building failed` while downloading / al descargar | A corporate proxy signs HTTPS again: see below / Un proxy corporativo vuelve a firmar el HTTPS: mirá acá abajo |

**Behind a corporate proxy.** Some networks inspect HTTPS and sign it again with their own certificate: the system trusts it and Java does not, so Maven cannot download. Do not turn off the verification: make Java use the certificates of the system. On Windows, this line does it for the open terminal, and then you run the experiment again. On other systems, ask whoever manages the network how to add the certificate to Java. If the Docker route downloads without errors, it does not need any of this.

**Detrás de un proxy corporativo.** Algunas redes inspeccionan el HTTPS y lo vuelven a firmar con un certificado propio: el sistema confía en él y Java no, así que Maven no puede descargar. No desactives la verificación: hacé que Java use el almacén de certificados del sistema. En Windows, esta línea lo hace en la terminal abierta, y después volvés a correr el experimento. En otros sistemas, preguntale a quien administra la red cómo agregar el certificado a Java. Si la ruta de Docker descarga sin errores, no necesita nada de esto.

```powershell
$env:MAVEN_OPTS = "-Djavax.net.ssl.trustStoreType=WINDOWS-ROOT"
```

## Cleanup / Limpieza

**When you finish the course**, erase everything the kit left in Docker: its containers, its network, the volume with the libraries and its image / **Cuando termines el curso**, borrá todo lo que el kit dejó en Docker: sus contenedores, su red, el volumen con las bibliotecas y su imagen:

```sh
docker compose down --volumes --remove-orphans --rmi all
docker image prune --all --force --filter label=com.docker.compose.project=spring-from-scratch
```

The second line removes the images of earlier versions of the kit. Then delete this folder. Docker keeps its build cache, which other projects share: `docker builder prune` empties it for all of them. The kit never needs a system-wide cleanup.

La segunda línea borra las imágenes de versiones anteriores del kit. Después borrá esta carpeta. Docker conserva su caché de compilación, que comparten otros proyectos: `docker builder prune` la vacía para todos. El kit nunca necesita una limpieza global.

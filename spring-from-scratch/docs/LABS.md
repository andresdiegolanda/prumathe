# Writing a lab / Escribir un laboratorio

What the kit gives, and the rules of a module. Who writes lesson N owns the whole folder `labs/labNN/`, `pom.xml` included, except its `<parent>` block, which has `<version>${revision}</version>` as it is, with no number. `labs/pom.xml`, `labs/Lab.java` and `labs/support/` are not touched. How a step tells an experiment is in [`TEACHING.md`](TEACHING.md).

Lo que da el kit, y las reglas de un módulo. Quien escribe la lección N es dueño de la carpeta `labs/labNN/` entera, `pom.xml` incluido, salvo su bloque `<parent>`, que lleva `<version>${revision}</version>` tal cual, sin un número. No se tocan `labs/pom.xml`, `labs/Lab.java` ni `labs/support/`. Cómo cuenta un paso su experimento está en [`TEACHING.md`](TEACHING.md).

## The module / El módulo

- `src/main/java/club/labNN/`: the code that is read and changed. Its `package-info.java` only holds the place of an empty module: delete it when you write the first class. / El código que se lee y se cambia. Su `package-info.java` solo ocupa el lugar de un módulo vacío: borralo al escribir la primera clase.
- `src/test/java/club/labNN/`: the experiments. The name of the class ends in `Test`. / Los experimentos. El nombre de la clase termina en `Test`.
- `src/test/resources/logback-test.xml`: keeps Spring quiet below WARN. / Calla a Spring por debajo de WARN.
- `src/main/resources/application.properties`, in labs 32 to 57: turns the banner off. Add to it, do not replace it. / En los laboratorios 32 a 57: apaga el banner. Se le agrega, no se pisa.

## An experiment / Un experimento

```java
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;

@Test
@Order(1)
void withContainer() { ... }
```

- `@Test` goes with its import, not with the full name: the launcher looks for it in the text. `@Nested` has not been tried. / `@Test` va con su import, no con el nombre completo: el lanzador lo busca en el texto. `@Nested` no está probado.
- The name of the method is unique in the lab, and it cannot be `run`, `deps`, `package` or `runjar`, which are words of the launcher. / El nombre del método es único en el laboratorio, y no puede ser `run`, `deps`, `package` ni `runjar`, que son palabras del lanzador.
- `@Order` has the number of the step of the lesson. It is the one of JUnit, not `org.springframework.core.annotation.Order`. The ones without it go last, by name. / `@Order` lleva el número del paso de la lección. Es el de JUnit, no `org.springframework.core.annotation.Order`. Los que no lo llevan van al final, por nombre.
- One test class is the simplest. With several, they run in the alphabetical order of the classes, and `@Order` holds inside each one. / Una sola clase de test es lo más simple. Con varias, corren en el orden alfabético de las clases, y `@Order` vale adentro de cada una.
- A whole lab adds `== name` before each experiment; a single one does not. The lesson quotes the output of the experiment alone. / Un laboratorio entero agrega `== nombre` antes de cada experimento; uno solo, no. La lección cita la salida del experimento solo.

## What it prints / Lo que imprime

- `System.out.println`, a few lines, in ASCII and always the same: no times, hashes, random ports or names of proxies with a number. Each thing printed has its assertion. / `System.out.println`, pocas líneas, en ASCII y siempre iguales: sin horas, hashes, puertos al azar ni nombres de proxies con número. Cada cosa impresa tiene su aserción.
- A line that starts with `[INFO]`, `[WARNING]` or `[ERROR]` is not shown: it is taken as one of Maven. / Una línea que empieza con `[INFO]`, `[WARNING]` o `[ERROR]` no se muestra: se toma como de Maven.
- **A WARN of Spring that is not the subject.** Some experiments make Spring warn about something that the lesson does not teach. Raise the level of that logger, and only of that one, in the `logback-test.xml` of the module, with a comment that says why; the quoted output is then only the one of the experiment. If the warning is the subject, leave it and quote it. / **Un WARN de Spring que no es el tema.** Algunos experimentos hacen que Spring avise algo que la lección no enseña. Subí el nivel de ese logger, y solo de ese, en el `logback-test.xml` del módulo, con un comentario que diga por qué; así la salida citada es solo la del experimento. Si el aviso es el tema, dejalo y citalo.

```xml
<!-- The context that fails on purpose also logs a warning: the exception already says it. -->
<logger name="org.springframework.context.annotation.AnnotationConfigApplicationContext" level="ERROR"/>
```

- With the security starter and no user of your own, Boot writes a WARN with a random password. Define a user, or tell it in the lesson if it is the subject. / Con el starter de seguridad y sin un usuario propio, Boot escribe un WARN con una contraseña al azar. Definí un usuario, o contalo en la lección si es el tema.

## Dependencies / Dependencias

| Modules / Módulos | They bring / Ya traen |
|---|---|
| 00 | `spring-boot`, `junit-jupiter`, `logback-classic` (test) |
| 01 to / a 31 | `spring-context`, `junit-jupiter`, `logback-classic` (test) |
| 32 to / a 57 | `spring-boot-starter`, `spring-boot-starter-test`, `spring-boot-maven-plugin` |

Anything else goes in the `pom.xml` of the module with no `<version>`, because the BOM sets it: for example `spring-aspects`, `spring-test`, `spring-jdbc`, `com.h2database:h2`, `spring-boot-starter-web`, `spring-boot-starter-data-jpa`. The first run downloads it; the image is not built again. / Lo demás se suma en el `pom.xml` del módulo sin `<version>`, porque la pone el BOM: por ejemplo los de arriba. La primera corrida lo descarga; no hay que reconstruir la imagen.

## In the container / En el contenedor

- The folder of the kit is mounted read only. A test that writes files uses `@TempDir`. What is compiled goes to `/tmp/target` and disappears: the code does not name `target/`. / La carpeta del kit está montada solo para lectura. Un test que escribe archivos usa `@TempDir`. Lo compilado va a `/tmp/target` y desaparece: el código no nombra `target/`.
- `run` needs a class with `public static void main` in `src/main/java`. It sets `SERVER_PORT=18100` and `SERVER_ADDRESS` as environment variables, which win over the `server.port` of `application.properties`. To show a change of port, use an experiment. / `run` necesita una clase con `public static void main` en `src/main/java`. Fija `SERVER_PORT=18100` y `SERVER_ADDRESS` como variables de entorno, que le ganan al `server.port` de `application.properties`. Para mostrar un cambio de puerto, usá un experimento.
- Several labs can run at once, but only one `run` or `runjar`: there is one port. `test-labs.mjs` waits for it when it is busy. / Pueden correr varios laboratorios a la vez, pero un solo `run` o `runjar`: el puerto es uno. `test-labs.mjs` lo espera cuando está ocupado.

```sh
docker compose run --rm lab 15 jdkProxy
docker compose run --rm lab 15
docker compose run --rm --service-ports lab 39 run
docker compose run --rm lab 33 deps
docker compose run --rm lab 44 package
docker compose run --rm --service-ports lab 44 runjar
```

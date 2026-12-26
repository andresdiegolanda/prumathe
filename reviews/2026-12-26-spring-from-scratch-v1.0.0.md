# Revisión de Spring desde cero 1.0.0

Fecha: 2026-12-26. Carpeta: [`spring-from-scratch/`](../spring-from-scratch/), con el kit 0.1.0, en el árbol de trabajo antes de publicarse por primera vez. Lo leído son las 58 lecciones, el panorama y la página "Qué es Spring": la 00 junto con la unidad 1, después una lectura por unidad, y aparte la integradora, que es la 57, y las dos páginas.

Cada hallazgo dice cómo se estableció: **[LEÍDO]**, al leer el archivo citado; **[EJECUTADO]**, al correr algo en esta revisión; **[FUENTE]**, contrastado con la documentación oficial; **[NO VERIFICADO]**, sin confirmar, con el motivo. La gravedad: A, algo falso en lo central o una respuesta mal marcada; B, algo que lleva a una conclusión equivocada y se corrige antes de publicar; C, una mejora.

## Veredicto

[EJECUTADO] El curso se puede publicar. Las 174 preguntas contestadas a ciegas coinciden con la opción marcada, y los laboratorios de las 58 lecciones corren con Docker, sobre los textos finales, e imprimen lo que las lecciones citan.

[LEÍDO] Hubo 220 hallazgos: 2 A, 61 B y 157 C. Entre los B se repite un patrón: una regla cierta en el experimento, dicha sin el caso en que deja de valer, que muchas veces es Spring Boot. Entre los C, otro: dibujos donde lo que un paso produce se veía antes de ese paso.

Los A y los B están corregidos. De los 220, el registro de las correcciones da 211 corregidos enteros, 5 en parte y 4 sin cambio, todos C, y más abajo se dice cuáles y por qué. Lo que no se verificó es sobre todo de plataforma: se corrió con Docker, en Windows 11.

## Qué se revisó y cómo

Cada parte la leyó alguien que no la escribió. Las lecciones, con el mismo recorrido:

- [LEÍDO] Las tres preguntas de cada lección, sacadas sin la marca ni las devoluciones y contestadas antes de compararlas: 174. Las lecciones enteras y el código de sus laboratorios.
- [EJECUTADO] Los laboratorios de la 00 a la 56, por Docker, en Windows 11; los de la unidad 7, dos veces, con la misma salida. Las aplicaciones de las unidades 6, 7 y 8 se visitaron en su puerto.
- [EJECUTADO] Los cambios de código que proponen los pasos, sobre una copia del kit: todos los de las unidades 1, 4 y 7, catorce de la 2, seis de la 3, uno de la 5 y dos de la 6. Los que se hicieron dieron lo que el texto dice. En la unidad 8 no se hizo ninguno: se corrieron los experimentos que los cubren.
- [EJECUTADO] Pruebas propias, para buscar el caso en que una regla deja de valer. De ahí salieron varios de los hallazgos B.
- [FUENTE] La documentación de las versiones fijadas (Spring Framework 5.3, Spring Boot 2.5, Spring Security 5.5, Spring Data JPA 2.5), su Javadoc y, donde la documentación no alcanza, el código de esa versión. Lo que se dice de versiones posteriores, contra sus notas de versión y guías de migración.
- [LEÍDO] Los dibujos: en general el último paso de cada escena, y en varias unidades también el primero, en español y en escritorio. El resto lo midió un programa.

Lo demás, según lo que es:

- [EJECUTADO] La integradora se hizo entera sin mirar las soluciones: los cinco casos se arreglaron por su síntoma, y después se probaron otros arreglos, buenos y malos, para ver si la verificación los distingue.
- [EJECUTADO] El panorama se siguió de punta a punta en sus 14 recorridos y contra las lecciones que nombra. Se corrieron por Docker las 88 paradas con comando de 11 recorridos; las de los otros tres se habían corrido al armarlo.
- [FUENTE] De "Qué es Spring" se contrastaron uno por uno los años, las versiones, la licencia y las fechas de soporte.

Después de corregir, los laboratorios se corrieron de nuevo sobre los textos finales, por Docker, en Windows 11:

- [EJECUTADO] Las lecciones 00 a 56: 486 corridas, 1.249 líneas citadas encontradas en la salida real y 17 direcciones de aplicaciones visitadas, sin ninguna falla.
- [EJECUTADO] La 57: 14 corridas, 48 líneas y 5 direcciones. Cada caso falla con el código de partida y pasa con su solución, y con las cinco pasa todo.

| Parte | Lecciones | Preguntas | A | B | C |
|---|---|---|---|---|---|
| Unidades 0 y 1 | 00 a 08 | 27 | 1 | 11 | 16 |
| Unidad 2 | 09 a 16 | 24 | 0 | 6 | 23 |
| Unidad 3 | 17 a 23 | 21 | 0 | 4 | 12 |
| Unidad 4 | 24 a 31 | 24 | 0 | 5 | 26 |
| Unidad 5 | 32 a 38 | 21 | 0 | 5 | 14 |
| Unidad 6 | 39 a 44 | 18 | 0 | 4 | 19 |
| Unidad 7 | 45 a 52 | 24 | 0 | 10 | 18 |
| Unidad 8 | 53 a 56 | 12 | 0 | 5 | 14 |
| La integradora | 57 | 3 | 0 | 5 | 2 |
| El panorama | | | 1 | 6 | 9 |
| Qué es Spring | | | 0 | 0 | 4 |
| Total | 58 | 174 | 2 | 61 | 157 |

## Lo que más pesaba, y se corrigió

- **Scopes (05), el A de las lecciones.** [FUENTE] Decía que en una aplicación web hay tres scopes más. Son cuatro: faltaba `websocket`.
- **Las condiciones de Boot, el A del panorama.** [FUENTE] Decía que cada auto-configuración candidata tiene una condición. Son casi todas.
- **Reglas sin su límite (02, 03, 06, 15, 34, 35).** [EJECUTADO] Llamar dos veces a un método `@Bean` da el mismo objeto solo con un singleton. `getBean` por tipo acepta dos candidatos si uno lleva `@Primary`. Una clave sin definir sí frena el arranque con Spring Boot. Un archivo de propiedades de afuera del jar le gana al del perfil que está adentro. Sacar H2 frena el arranque si hay un pool de conexiones. [FUENTE] El proxy por defecto es CGLIB en Spring Boot, aunque el bean tenga interfaz. Cada regla dice ahora hasta dónde vale.
- **Un cambio que contesta el paso siguiente (01, 02, 04, 07, 08).** [LEÍDO] Cinco pasos invitaban a cambiar una línea y con eso mostraban lo que otro paso pedía predecir. Al corregir aparecieron más casos en otras unidades, y también se movieron. Lo mismo con el dibujo de al lado de un paso: se revisó en todas las unidades, y donde contestaba la predicción se cambió el dibujo, su título o la pregunta.
- **Dibujos que contradicen al texto (09, 28, 35).** [LEÍDO] En la 09, los paquetes que el texto decía recorridos seguían cerrados. En la 28, el amarillo quería decir "sin confirmar" y seguía después del commit. [EJECUTADO] En la 35, el dibujo le ponía un "no" a una clase que el informe real da por cumplida.
- **Una transacción dibujada de cuatro maneras, y ocho esquemas del mismo club (24 a 31).** [LEÍDO] Las cuatro lecciones de transacciones comparten ahora la misma franja, y los laboratorios, las tablas y los datos de la 24. Lo que uno necesita distinto va en otro archivo, y la lección lo dice.
- **Lo que cambió después (07, 16, 30, 35).** [FUENTE] Faltaba justo lo que desmiente a la lección en una versión actual: desde Spring Boot 2.6 un ciclo con setters ya no arranca, y desde Spring Framework 6.0 una regla de rollback compara tipos y no nombres.
- **El 401 que es un 403 (50, 51).** [EJECUTADO] Sin `csrf().disable()`, el filtro rechaza un `POST` con 403, y lo que llega es 401 porque la página de error también pide un usuario. El texto daba el 401 sin explicarlo, y pedía apagar CSRF sin decir qué frena. Ahora dice las dos cosas, y CSRF tiene su ficha en el glosario.
- **Los filtros y `MockMvc` (47).** [EJECUTADO] El texto dejaba concluir que con `MockMvc` la seguridad no se prueba. Es al revés: los filtros de la aplicación corren, y el laboratorio muestra uno en la pila de llamadas.
- **El 405 (40).** [EJECUTADO] "Sin método hay un 404" no vale si la dirección existe y el verbo no, y ninguna lección nombraba el 405. La 40 lo cuenta.
- **Más de lo que cambió después (44, 49, 51, 53).** [FUENTE] Faltaban el nombre nuevo del lanzador del jar, dos de las cuatro diferencias en la cadena de filtros, la barra final que ya no coincide y la propiedad que reemplaza a `enabled` en Actuator.
- **Una lección contra su laboratorio (53).** [EJECUTADO] La escena decía que el endpoint `beans` está, y el primer experimento imprime que no se crea. Está habilitado, que es otra cosa.
- **Una verificación que aceptaba un arreglo a medias (57).** [EJECUTADO] Con una regla escrita para una sola dirección, el caso de Actuator pasaba y una socia seguía leyendo la dirección del banco. El experimento pide ahora también esa otra dirección.
- **Paradas que chocaban con su lección (panorama).** [LEÍDO] Seis B: una tarjeta rechazada terminaba en rollback y mandaba a la lección donde termina en commit, un comando mostraba otra propagación, y un recorrido usaba un método que el curso no tiene.

[LEÍDO] Además se unificaron las palabras del español en todo el curso, 113 textos: casi todos, "request" y "response" cuando es HTTP, y "lanza" para una excepción. Cada lección corregida volvió a pasar el control, su laboratorio y la medida de sus capturas.

## Lo que queda sin corregir, y por qué

En parte:

- [EJECUTADO] El lugar de la opción correcta es parejo en el curso, y ninguna lección tiene ya las tres en el mismo lugar, pero no es parejo por unidad: en la 2, la primera opción es la correcta en 4 de 24. Emparejarlo es volver a tocar lecciones ya revisadas, y el patrón que se notaba al contestar era el de cada lección.
- [LEÍDO] El inglés de las lecciones 13 a 16 se corrigió en las frases señaladas, sin una relectura completa.
- [LEÍDO] La misma acción se llama `charge` en los laboratorios 28 y 29 y `pay` en los 30 y 31. Los datos ya son los mismos, y cada laboratorio se entiende solo.
- [LEÍDO] La 39 pedía otra palabra para "debugger". Se decidió al revés: "debugger" es la palabra de todo el curso.
- [EJECUTADO] En la 57, el caso `monthEnd` acepta un arreglo flojo: cobrar en el banco antes de escribir. El límite del caso dice qué deja sin resolver.

Sin cambio:

- [EJECUTADO] En el teléfono, las nueve estaciones del ciclo de vida (13) se leen solo con el dibujo ampliado. Hacerlas legibles sin ampliar es rehacer las tres escenas.
- [LEÍDO] La ficha de rollback sigue en la lección 30 aunque la palabra se define en la 28: el texto la explica donde la usa.
- [FUENTE] La 47 dice desde qué versión existe `MockMvcTester` y enlaza otra página. El dato es correcto; cada lección lleva un solo enlace, el del cambio principal, y los demás se nombran con su versión.
- [LEÍDO] El título de la pestaña de "Qué es Spring", en español, nombra al curso en inglés, como el de las lecciones.

## Lo que no se verificó

- [NO VERIFICADO] La ruta con un JDK 17 en la máquina, sin Docker: la máquina de la revisión tiene otra versión.
- [NO VERIFICADO] Los pasos de IDE y de debugger. Se contrastaron con el código y con las aserciones, sin abrir un IDE.
- [NO VERIFICADO] El kit en Linux y en macOS. El workflow de las suites lo corre en un runner de Linux: su primer resultado se conoce después de publicar.
- [NO VERIFICADO] Las capturas de teléfono miradas a ojo: salvo alguna suelta, solo las midió el programa. Tampoco se miraron una por una las pistas ni todos los estados de los controles.
- [NO VERIFICADO] Los dibujos con las fuentes de otro sistema.
- [NO VERIFICADO] Una segunda lectura completa de los textos corregidos por alguien que no los corrigió: ninguna unidad se releyó entera después de su corrección.

## Contra lo aprendido

Contrastado con [`metodo/aprendizaje/`](../metodo/aprendizaje/README.md).

**Se cumplió:** una lección 00 aparte y todo indexado por slug; el índice contra la guía del examen, punto por punto, con un control que falla si uno queda sin lección; cada lección con su dibujo; el mismo número en la lección, su laboratorio y su comando; cada laboratorio independiente de los demás; los comandos escritos una sola vez, con una suite que compara cada línea citada; un puerto que ningún otro curso usa; el motor común del panorama sin cambios; la versión del kit aparte de la del curso; y las preguntas contestadas a ciegas.

**No se cumplió, y lo encontró esta revisión:**

- *Un concepto, un nombre.* "Receta" nombraba dos cosas, "aspect" alternaba con "aspecto" y "mostrador" era dos objetos. Dos lecciones, la 54 y la 57, usaban otras palabras para autenticarse.
- *Ningún concepto se usa antes de presentarlo.* "Definición" en la 05, "fábrica" en la 14, CSRF y "matcher" en la 51.
- *Cada práctica deja evidencia nueva.* La 31 empezaba con el experimento de la 27, y la 47 con el de la 46.
- *Cuando un laboratorio se aparta de lo que enseña, lo dice.* El kit calla un aviso de Spring que es la pista de la 14, y la lección decía que el error pasa inadvertido.
- *La posición de la respuesta no sigue un patrón.* El reparto era parejo en el total, y seis lecciones tenían las tres correctas en el mismo lugar.
- *Lo que el curso dice vale para su versión, y lo aclara.* Es lo de "Lo que cambió después", de más arriba.

Lo que este curso suma a esa carpeta está en [`contenido.md`](../metodo/aprendizaje/contenido.md), [`laboratorios.md`](../metodo/aprendizaje/laboratorios.md), [`versiones-y-fuentes.md`](../metodo/aprendizaje/versiones-y-fuentes.md) y [`proceso.md`](../metodo/aprendizaje/proceso.md).

## Vigencia

[FUENTE] El kit fija Spring Boot 2.5.15, con Spring Framework 5.3.27, sobre Java 17. Es una línea vencida a sabiendas: el soporte open source de Spring Boot 2.5 terminó el 31 de mayo de 2022 y el de Spring Framework 5.3, el 31 de agosto de 2024, según las [generaciones que publica Spring](https://api.spring.io/projects/spring-boot/generations), leídas el 25 de diciembre de 2026. Se fija porque es la línea que toma como referencia la guía que el curso cubre. El README, las preguntas frecuentes y la tarjeta de la portada dicen que no tiene soporte, y las lecciones donde importa cuentan qué cambió después. La [versión vigente](https://api.spring.io/projects/spring-boot/releases/current), leída el 26 de diciembre de 2026, es Spring Boot 4.2.1.

## Prioridad

Nada de lo que queda frena la publicación. Después de publicar:

1. Mirar la primera corrida de los dos workflows, que es la primera del kit en Linux.
2. Validar la ruta con un JDK 17 en la máquina, y los pasos de IDE y de debugger.
3. Releer las unidades corregidas, enteras y en orden, por alguien que no las corrigió.
4. Mirar a ojo las capturas de teléfono, empezando por la lección 13, y medir los dibujos con las fuentes de otro sistema.
5. Correr el kit en macOS.

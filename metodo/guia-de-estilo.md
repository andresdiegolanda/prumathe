# Guía de estilo de un curso

Cómo se ve, cómo habla y cómo se comporta un curso de Prumathe. Un curso nuevo nace con todo lo que dice esta guía; a uno que ya existe, lo que le falta está en su card de [`tablero.md`](../tablero.md), una por curso. Acá está la decisión, en una línea, y quién la tiene escrita entera: el porqué y su origen están en [`aprendizaje/`](aprendizaje/README.md), y el cómo de cada curso, en su `docs/TEACHING.md`. Si esta guía y uno de esos documentos dicen cosas distintas, se corrigen los dos en el mismo cambio.

**De dónde se parte.** El curso de referencia es [Spring desde cero](../spring-from-scratch/): cada lección es un archivo de `src/lessons/`, y el índice, el glosario y las páginas salen de ahí. Se copian su motor (`assets/app.js`, `assets/course.css`, `assets/visuals.js`, `assets/tips.js`) y sus scripts (`build`, `check`, `shots`, `test-labs`). El panorama usa el motor común y no se toca. Kafka tiene además lo que Spring no necesita: el visor en vivo, la evidencia en el disco y las notas de los datos de ejemplo.

## Los textos

- **Primero se presenta, después se usa.** Una palabra técnica no aparece en una escena, un paso o una regla antes del texto que la explica, ni siquiera en un ejemplo.
- **El título de una lección nombra la herramienta o la biblioteca que enseña**, y el de una unidad también: "Kafka Connect: mové datos sin programar", y no "Mové datos sin escribir otro loop". Una frase con gracia va después del nombre.
- **Una herramienta se presenta entera antes que sus piezas**: el problema que resuelve, qué es, qué es físicamente (un programa que se arranca, una biblioteca que se agrega, un servicio) y en qué se distingue de la que se le parece.
- **Cada lección dice para qué sirve, arriba y antes que nada**: qué necesidad resuelve, en una a tres oraciones y sin términos que todavía no explicó. Va al lado del título, y no reemplaza al renglón que dice de qué trata. Si la cosa entera se puede preguntar "¿y esto para qué?", la primera escena lo contesta con un ejemplo de todos los días.
- **Un curso contesta por qué usar su tecnología y no la opción más simple**, y reconoce cuándo la opción más simple alcanza, también si es el caso de su propio ejemplo.
- **Primero el problema, después la solución.** Antes de una pieza que arregla algo, se muestra qué saldría mal sin ella, con los datos del ejemplo: dos instancias que cuentan uno cada una, y nadie que diga dos.
- **Se compara con lo que el lector ya conoce y haría primero**, como SQL, una base relacional o un programa propio, y se dice cuándo eso es lo que conviene.
- **Un cambio de tema se avisa.** Si una unidad pasa a otra cosa, como de una plataforma a una biblioteca para programar con ella, la lección anterior lo dice y una página corta la presenta: el problema, cómo se resuelve a mano, qué es y qué no es, y qué llevarse aunque no se use.
- **Se dice el porqué de cada caso.** Si un cambio pasa y otro falla, el texto dice qué lo decide, no solo el resultado.
- **Cada oración dice quién actúa.** El proceso, la configuración y la tarea son cosas distintas, y cada una tiene un solo nombre en todo el curso. Si dos se confunden, el nombre completo va siempre: "Connect worker", nunca "worker" solo.
- **Lenguaje llano en lo que se recuerda.** La regla de cada escena y el "Para llevarte" del final se entienden sin jerga y enlazan al glosario.
- **Una regla lleva el caso en que deja de valer** ([contenido](aprendizaje/contenido.md)).
- Nada sale de la nada: un script, un archivo o un servicio se nombra por su nombre y se dice qué hace antes de pedir que se use. "El ayudante" no es un nombre.
- Inglés y español rioplatense con el mismo contenido. Sin guiones largos.

## Los términos y el glosario

- **Los términos que se rinden o se buscan en inglés quedan en inglés en el texto en español.** Su traducción aparece una sola vez, al final de su resumen en el glosario: «En español, «...».» Conservan el género de su español: "la property", "el profile".
- Las palabras de todos los días del tema quedan en español, en una lista corta y cerrada que está en el `docs/TEACHING.md` del curso; su nota y su ficha muestran el nombre en inglés al lado.
- Todo término que el curso usa está en el glosario, también los que parecen obvios. Una palabra que no es un término no está.
- **Una ficha dice cómo se relaciona su término con cada uno de los otros**: un tipo, una parte, una alternativa, algo que se confunde con él. Una lista de relacionados sola no lo dice, y se olvida del lado de vuelta. Cada par se escribe una vez, y las dos fichas salen de ahí.
- La nota aparece al pasar el puntero o al llegar con Tab en cualquier texto, y la ficha, con un clic ([interfaz](aprendizaje/interfaz.md)).
- Después de escribir un término se mira cada enlace en su oración: una palabra común puede ser otra cosa.

## Los dibujos

- **Un color, un papel**, igual en todas las lecciones y en el panorama, y la lección 00 lo explica.
- Lo que está adentro de algo se dibuja adentro. Si una pieza crea a otra, hay una flecha que lo dice.
- **Una función y sus datos llevan ida y vuelta**: una flecha de lo que lee y otra de lo que guarda. El resultado sale de la función, no de donde están guardados los datos.
- **Dos nombres de una misma cosa no son dos cajas con una flecha**: se lee como una copia. Se dibuja la cosa una vez, con su otro nombre al lado y un signo igual.
- **El detalle de una pieza dice qué es y para qué sirve**, nunca solo el nombre que ya está en la caja. Si la pieza es un programa o un script, desde ahí se ve un ejemplo y su código.
- Un dato lleva su tipo escrito en todas sus versiones, no solo en la que cambia.
- **En cada paso, los números del dibujo son los del texto.** Si algo entra en una cuenta, la cuenta cambia a la vista.
- **Cuando importa el orden, se dibujan los dos órdenes**: aquel en que las cosas pasaron y aquel en que llegaron. Uno solo no deja ver qué es llegar tarde.
- La figura muestra el escenario del texto: la misma cantidad de piezas, los mismos nombres y los mismos valores.
- Donde se pueda, el modelo deja cambiar un dato y muestra qué pasa. Los dos estados de un control se llaman por lo que hacen, y se ve cuál está puesto. Un cambio de quien lee no se deshace solo al reproducir la escena.

## Las animaciones y su cuadro

- Las mueve siempre quien lee, paso por paso: nada avanza solo.
- **El cuadro del texto se puede mover.** Se acomoda solo donde menos tapa; se arrastra de su barra, con el mouse o con el dedo, o se mueve con las flechas desde su manija (✥). No sale del dibujo y queda donde se lo dejó por el resto de esa escena. En un teléfono va debajo del dibujo, sin manija.
- El cuadro se cierra con su botón, y el teclado llega a todo lo que tiene.
- **En cada paso se nota adónde mirar.** Lo que el paso nombra queda a pleno color y lo demás se atenúa. Si nada viaja, un puntero recorre lo que nombra el texto, en su orden. El puntero no es rojo: en los dibujos, el rojo es una falla.
- **Si en el paso pasa algo, se ve pasar**: el pedido y la respuesta, la fila que cambia, lo que no sale. El puntero solo alcanza en un paso que nada más define.
- La prueba es mirar la escena sin leer el cuadro, como en un video sin sonido: se tiene que entender qué cambió.
- En el código: `animate`, `moveBubble` y `dragBubble` en `assets/app.js`, y `.anim-bar` en `assets/course.css`. La luz y el puntero están en `assets/scene-focus.js`, el mismo archivo en todos los cursos que tienen escenas; en un paso, `also` suma fichas por turnos, `show` dibuja algo solo en ese paso y `look` dice por dónde va el puntero.

## El laboratorio

- **Cada paso dice qué hacer, qué predecir, qué mirar, por qué pasó y qué no prueba.** Una observación dice dónde se mira: la terminal, el visor, el navegador o el IDE.
- **Todo paso dice por qué se hace**, en una o dos oraciones, a la vista y antes del comando: qué pregunta contesta, qué se quiere ver o qué pasaría sin él. Vale también para los que se repiten, como preparar o detener. No repite qué hace el comando.
- **Lo que se observa se explica, no se nombra**: qué es cada número de la salida y qué quiere decir. "El lag llega a cero" no alcanza.
- **Dos cosas de un mismo paso no se llaman igual**: un grupo `console` que se mira desde una consola se lee mal.
- **Lo que un paso carga se dice en palabras.** "Escribí tres pedidos en lab19", nunca "cargá la entrada", con una nota que dice qué son y para qué.
- **El código que corre un comando se ve al lado del comando**, tomado del kit por el build. Un archivo corto se muestra entero, arriba del comando que lo usa. Los comentarios del kit se escriben para quien lo lee.
- **Cada comando lleva arriba un comentario que dice para qué es**, en pocas palabras, en el renglón de antes. No adelanta lo que va a imprimir. Copiar lleva solo los comandos.
- **Las preguntas de un paso van aparte y numeradas, cada una con su respuesta cerrada.** Primero se piensa y después se abre. La respuesta dice por qué y en qué lección está: quien no la sabía la tiene que poder aprender ahí. Un paso nunca pregunta sin contestar.
- **La evidencia va a pedido, con un clic.** Cuando lo que dice un paso también está en un disco o en un archivo: dónde está, un comando que solo lee y una sola cosa para mirar. El comando corre igual en cualquier máquina.
- Si un comando no termina, el paso avisa que es así y cómo se corta.
- Un botón que depende del kit dice qué hacer si el kit no está levantado. Todo mensaje de error lleva rojo y se ve sin desplazar la página.
- La práctica entera del laboratorio se explica en una frase llana antes de empezar.

## Los controles y las pistas

- **La respuesta correcta no se reconoce desde afuera.** Ni por el lugar, ni por ser la más larga, ni por ser la más corta, ni por ser la única con un "porque". Una opción incorrecta lleva su motivo, como la correcta. El `check.mjs` del curso cuenta las dos cosas y falla si la correcta es la más larga o la más corta en más de cuatro de cada diez.
- La devolución depende de lo que se eligió: cada opción incorrecta dice por qué lo es, sin nombrar la correcta. No hay una frase fija adelante.
- **Cada pregunta tiene una pista animada.** Usa otros datos, no nombra ninguna opción y se corta antes de la consecuencia. Con la respuesta correcta, la misma animación sigue hasta el final.
- **Una pregunta se contesta con lo que se explicó antes de ella**, en su lección o en una anterior. Si dice "puede", la explicación de la respuesta dice cuándo sí y cuándo no.
- Contestar no mueve la página.

## El panorama

- Todo lo que nombra se explica a un paso, con algo que se ve: un dato, una línea de código, una tabla chica.
- Cómo funciona una pieza por dentro va en una lupa. Si por ahí pasa un recorrido, el recorrido abre la lupa y las dos cuentan lo mismo.
- **Se abre desde cualquier página del curso.** El botón está en el encabezado, abre otra pestaña y llega al recorrido que explica esa lección, en su primera parada. En una ventana angosta está adentro de "Curso". Ese lugar lo calcula el build con los datos del panorama.
- **Una unidad con piezas que el panorama general no dibuja puede tener el suyo**, con el mismo motor: `streams-picture.html` en Kafka. Las lecciones de esa unidad abren ese, y los dos se enlazan.
- **De una lección o su laboratorio se va al recorrido entero, no a una parada.** El enlace lo abre desde el principio, porque una parada sola no dice qué pasó antes.
- **Un término del glosario dice dónde está dibujado.** Al abrir su ficha se resaltan sus piezas, y si otro panorama lo dibuja mejor, la ficha lleva hasta él. Los que no están en ningún dibujo quedan en una lista del control. En los datos: `at` en el glosario, `scene` y `scenes` en el panorama.
- **Lo que guardan las piezas cambia mientras se avanza**, si el tema es un proceso: una tabla que se llena se entiende antes que un texto que lo cuenta. En los datos: `state` en una parada.
- **Cada función muestra su código en un bloque**, tomado del kit, corto, con una oración por cada parte que importa. En los datos: `code` en una pieza o en una parada.
- **Cada caja dice qué es físicamente**, antes de para qué sirve: archivos en un disco, un programa corriendo, una llamada a una función, un servidor. Su subtítulo empieza por eso. En los datos: `is`.
- **Lo que corre y lo que se guarda no se dibujan igual**: las funciones son cajas, los datos en disco son cilindros, en su propia zona.
- **Cada flecha va por donde va de verdad la llamada o el dato.** Un atajo, como una página que lee un archivo ajeno, enseña algo falso. Antes de dibujarla: quién llama a quién, y qué ya pasó cuando llega.
- **Una zona es un lugar físico, y lo que vive ahí se dibuja adentro.** Un rol de un servidor va en la zona de ese servidor: en una zona aparte parece otro servidor. En los datos: `zone`.
- **Las zonas se ordenan como viaja el dato**, de izquierda a derecha. Lo que vuelve, como un commit, va con otra línea y con su nombre.
- **Al entrar sin recorrido, la escena muestra el punto de partida**, no el final.
- **Dónde está cada cosa y qué le pasa al dato son dos dibujos.** El panorama contesta lo primero; si el tema transforma datos, una imagen aparte sigue uno solo de punta a punta, con el dato en las cajas y las funciones en las flechas, y se ofrece antes que el panorama. Cada imagen cuenta un solo resultado: el segundo va en otra. En los datos: `story`.

## Los patrones

- **Un curso que enseña piezas muestra también cómo se combinan.** El panorama dice qué hay y cómo se mueve; una página de patrones dice qué problema resuelve cada combinación. En Kafka: `patterns.html`, con el motor del panorama.
- **Cada patrón contesta siempre lo mismo**: el problema, la idea, cuándo conviene, cuándo no, qué cuesta y el error típico. Un patrón sin costo está mal contado.
- **Primero se ve qué sale mal sin él**, después cómo funciona, y al final qué no resuelve, con un enlace al patrón que sí.
- **Todos usan el mismo ejemplo**, para que lo único que cambie sea la solución.

## La navegación

- **El encabezado de una lección dice dónde se está**, en un solo renglón sobre el título: unidad, nombre de la unidad y número de la lección, también en un teléfono.
- El logo lleva a la portada de Prumathe y el nombre del curso, a la portada del curso.
- Un botón que se suma al encabezado se mide en las cuatro apariencias, los dos idiomas y desde 390 hasta 1500 px.
- El avance que se muestra es el del curso que se está mirando, y se ve si hay una sesión iniciada.
- La discusión de cada lección es una pestaña más, con una línea que lleva a ella al final del laboratorio y del control.

## Un entrenador de preguntas

Vale para un banco de preguntas de examen, dentro de un curso o aparte.

- Cada respuesta enlaza a la escena del curso que la explica, y el enlace aparece recién después de contestar.
- Las opciones salen mezcladas siempre, también en los controles cortos.
- Una pregunta está dominada con dos aciertos seguidos, en dos días distintos y sin pista.
- Para decir que alguien está listo se mira solo el primer intento de cada examen que no conocía. Repetir un examen mide la memoria.
- Un número que elige el curso, como una línea de aprobación, se muestra como elección del curso y no como un dato del examen.
- Una pregunta que pide el primer paso ante un síntoma da los datos para diagnosticar: la causa va antes que el remedio.

## Antes de publicar

| Qué | Cómo |
|---|---|
| Los dos idiomas, el largo de las opciones, las pistas, el glosario y las fuentes | `node scripts/check.mjs`, en el curso |
| Que un curso tenga lo de esta guía que se puede detectar, o lo diga su card | `node scripts/check.mjs`, en la raíz |
| Que cada paso de una escena se entienda sin leer el cuadro | Pasada de navegador, paso por paso |
| Que ningún texto se salga ni se encime, en las cuatro apariencias y en el teléfono | `node scripts/shots.mjs`, en el curso, o `node scripts/test-visual.mjs <curso>`, desde la raíz |
| Que el cuadro se arrastre, se mueva con las flechas, quede en su lugar y no salga del dibujo | Pasada de navegador |
| Que el botón del panorama llegue a una parada de esa lección, y que el encabezado no se desborde | Pasada de navegador |
| Que cada concepto se presente antes de usarse, y que cada oración diga quién actúa | Lectura de principio a fin, por alguien que no la escribió |
| Los comandos, sus salidas y la evidencia | La suite de los laboratorios |

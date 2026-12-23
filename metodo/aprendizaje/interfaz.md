# Interfaz y publicación

Revisiones citadas: [Kafka](../../reviews/2026-10-17-kafka-from-scratch-v1.0.0.md), [Docker y Kubernetes](../../reviews/2026-10-18-docker-kubernetes-from-scratch-v1.0.0.md) y [GitHub](../../reviews/2026-10-18-github-from-scratch-v1.0.0.md), todas sobre la 1.0.0 de cada curso.

### Lo que tiene texto se mide renderizado

Un dibujo con rótulos se comprueba por la escala a la que se ve, no por el archivo.

Origen: el glosario de los tres cursos mostraba cada modelo al 28 % de su tamaño y no se leía. Kafka 1.4.1, Docker y Kubernetes 1.3.1 y GitHub 1.3.1 lo corrigieron; en Kafka pasó a 100 % en 1920 por 1080 y a 65 % en 1366 por 768, y las medidas de cada curso están en su VALIDATION ([CHANGELOG](../../CHANGELOG.md), 2026-10-19).
Control: pasada de navegador que mide la escala del dibujo en varios tamaños de pantalla, en las cuatro apariencias y los dos idiomas.

### Todo panel se prueba con el contenido expandido y en pantallas bajas

Un panel que crece (explicaciones que se abren) tiene que poder desplazarse hasta el último botón. En una grilla, un margen automático vertical hace que el ítem tome el alto de su contenido y deje de desplazarse: los márgenes automáticos van solo a los lados.

Origen: la pestaña Control de los tres cursos no se desplazaba y la última pregunta quedaba fuera de la ventana al abrir las explicaciones (mismas versiones).
Control: pasada de navegador que abre todo y comprueba que el último elemento se alcanza.

### Cuatro apariencias desde el principio

Colores como variables, tamaños en `rem`, una paleta por apariencia también para los SVG. Lectura es la única que cambia la estructura, y ahí el contenedor de scroll es el viewport, no `body`, o la cabecera fija deja de fijarse.

Origen: Kafka 1.1.0 las agregó después de escrito el curso (su `docs/TEACHING.md`, sección de apariencias).
Control: `check.mjs` dibuja cada modelo en cada apariencia e idioma.

### Cada pasada de navegador cubre lo mismo

Los dos idiomas, las cuatro apariencias, 390 px de ancho, el teclado, cero errores de consola y cero desborde horizontal.

Origen: es lo que midieron las revisiones de Docker y Kubernetes y de GitHub sobre todas sus páginas (§2 de cada una).
Control: [`scripts/test-visual.mjs`](../../scripts/test-visual.mjs) abre todas las páginas en los dos idiomas, en escritorio y en teléfono, y falla por errores de consola o desborde horizontal; el teclado y las apariencias Lectura y Proyector de las lecciones siguen en la pasada que registra cada VALIDATION.

### Redibujar no puede disparar otro redibujo

En una página que se redibuja sola, reemplazar el HTML dispara eventos de foco que pueden volver a redibujar sin fin. Una guarda de render, `requestAnimationFrame` y tooltips que se insertan sin redibujar todo.

Origen: el visor de Kafka 1.5.0 llegó a "Maximum call stack size exceeded" durante la validación.
Control: pasada de navegador con mouse y teclado mientras los datos cambian.

### Sin scripts externos; lo externo, a pedido y solo en el sitio publicado

CSP sin código en línea. Un servicio externo (el foro de cada lección) se carga cuando el lector lo pide y solo en http o https; una copia local muestra un enlace. El hilo de cada lección se identifica por curso y slug, para que sobreviva a un cambio de dominio.

Origen: la discusión por lección de Kafka 1.4.0, Docker y Kubernetes 1.3.0 y GitHub 1.3.0.
Control: `check.mjs` verifica la configuración, la carga y la CSP.

### Una herramienta local no se incrusta en el sitio publicado

Una página pública que llama a localhost dispara el permiso de red local del navegador. Lo que corre en la máquina de quien cursa se abre en localhost, en su propia pestaña.

Origen: decisión de diseño del visor de Kafka 1.5.0.
Control: revisión de diseño.

### La 404 es autocontenida y funciona desde cualquier ruta

Con estilos propios, en los dos idiomas, sin rutas absolutas ni relativas a una carpeta, porque el servidor la devuelve para cualquier ruta.

Origen: las tres 1.0.0 tenían un problema distinto: rutas absolutas (Kafka §4.6), `./index.html` que desde `lessons/` no existe (GitHub §4.10), un texto de otro curso y solo en español (Docker y Kubernetes §3.4).
Control: pedir una ruta inexistente en la raíz y dentro de una subcarpeta del sitio publicado.

### `dist/` publica solo el sitio

Portada, lecciones, assets, apuntes, kit, `_headers` y 404; los documentos y la evidencia son del repositorio.

Origen: Docker y Kubernetes publicaba `docs/`, README y LICENSE (§4.1).
Control: listar `dist/` después del build.

### El build no puede romper la codificación

Origen: el `build.mjs` de Docker y Kubernetes estaba guardado con doble codificación UTF-8 y rompió las 26 páginas, los apuntes y la 404; `check.mjs` no lo vio porque los bytes eran UTF-8 válido (§3.1).
Control: `check.mjs` rechaza las secuencias de doble codificación en todos los archivos.

### Después de publicar, se mira el sitio publicado

Que sirva la versión nueva, la CSP, la 404, las descargas como adjunto y las redirecciones.

Origen: la publicación en Cloudflare del 18/10 y los despliegues del 19/10 se comprobaron así.
Control: pedir al sitio publicado un archivo que cambió y buscar la versión.

### Cada texto de un dibujo se mide dentro de su caja, en cada estado

Los modelos se dibujan en cada escena y en cada valor de sus controles, en los dos idiomas, y en el navegador se comprueba que cada texto quede dentro de su caja y del dibujo. El español suele ser más largo, y un estado que nadie capturó es el que se desborda.

Origen: Cloudflare 1.0.0: en las capturas, `movements-dead` se salía de su caja, una leyenda quedaba fuera de su panel y el mapa cortaba el subtítulo del WAF; la medición de todos los estados encontró una caja más ([VALIDATION](../../cloudflare-from-scratch/docs/VALIDATION.md)).
Control: [`scripts/test-visual.mjs`](../../scripts/test-visual.mjs) mide que cada texto quede dentro del dibujo en el estado inicial de cada modelo; cada escena y cada valor de los controles siguen en la pasada de navegador que registra VALIDATION.

### El panorama de un curso usa el motor común y se valida con él

Las piezas, las líneas y los recorridos son datos del curso (`assets/big-picture-data.js`); el motor que los dibuja (`assets/big-picture.js` y `big-picture.css`) es el mismo archivo en todos los cursos, y `check.mjs` valida los datos con ese motor: ids, cada pieza dentro de su zona y separada de las otras, ninguna línea que cruce una pieza, los dos idiomas, lecciones, recorridos que solo se mueven por líneas y cada comando entre los de las lecciones.

Origen: el panorama de los seis cursos; el mapa de Cloudflare 1.0.0 tenía motor propio y en la 1.1.0 pasó al común, con las mismas fichas ([CHANGELOG](../../CHANGELOG.md), 2026-11-14).
Control: `check.mjs` de cada curso; que las copias del motor sean iguales lo controla [`scripts/check.mjs`](../../scripts/check.mjs), el control de raíz.

### Los rótulos de zona y las burbujas no tapan lo que explican

Un rótulo de zona no toca líneas ni piezas, y la burbuja de una parada no tapa la pieza ni el carril de esa parada; si no entra, el rótulo se mueve o se acorta, y en un teléfono la burbuja le deja el lugar al panel.

Origen: en LLMs, RAG y MCP 1.1.0 y Cloudflare 1.1.0 la medición encontró rótulos de zona cruzados por líneas y textos fuera de su caja; se corrigieron moviendo rótulos, ensanchando piezas y acortando subtítulos ([VALIDATION de LLMs, RAG y MCP](../../llm-rag-mcp-from-scratch/docs/VALIDATION.md), [de Cloudflare](../../cloudflare-from-scratch/docs/VALIDATION.md)).
Control: [`scripts/test-visual.mjs`](../../scripts/test-visual.mjs) mide, en los dos idiomas, que cada texto de una pieza quede en su caja, que ninguna pieza pise a otra y que cada rótulo de zona quede dentro de su zona y fuera de las piezas. Las burbujas de cada parada y los rótulos contra las líneas siguen en la pasada de navegador.

### Lo que se suma al motor común se prueba con las capturas de los otros cursos

Una función nueva del motor del panorama es opcional, y llega a todos los cursos porque el motor es uno. Antes de darla por buena, cada curso que no la usa se abre con el motor anterior y con el nuevo, en los dos idiomas, con un recorrido en marcha y con la ficha de una pieza: las capturas tienen que ser iguales byte a byte. Si lo son, el cambio no se ve en ese curso y no le sube la versión.

Origen: Kafka 2.2.0 sumó al motor filas con casilleros, tablas y fichas de lo que muestra una pieza; en los otros cinco cursos las veinte capturas dieron iguales ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: la comparación de capturas, registrada en el VALIDATION de cada curso.

### Una fila de botones se prueba con un botón más

Toda fila de botones lleva `flex-wrap`, porque el próximo botón que se sume la desborda en un teléfono.

Origen: el botón del panorama desbordó en 390 px la fila de la portada de los cursos que no tenían `flex-wrap` en `.home-actions` (todos menos Cloudflare).
Control: [`scripts/test-visual.mjs`](../../scripts/test-visual.mjs) abre cada página en 390 px de ancho y falla si desborda.

### Lo que se puede medir en el navegador lo mide un programa, y lo demás se mira en capturas

La pasada de navegador que se repite igual en cada versión (abrir cada página, buscar errores de consola y desbordes, medir los textos del panorama contra sus cajas) la hace [`scripts/test-visual.mjs`](../../scripts/test-visual.mjs) en un Chrome sin interfaz. Lo que no se puede medir, que el dibujo se entienda, se mira en las capturas que deja en `tmp/capturas/`: el panorama y la portada en teléfono de cada curso, y cada página con un problema.

Origen: hasta el 19/11/2026 cada versión repetía esa pasada a mano y la contaba en su VALIDATION. La primera corrida abrió las 179 páginas de los seis cursos y la portada sin encontrar problemas, y se comprobó que falla cuando debe: con las cajas 30 px más chicas y con una pantalla de 150 px.
Control: `node scripts/test-visual.mjs` antes de cerrar un cambio que se ve, y el workflow [`suites.yml`](../../.github/workflows/suites.yml) de noche y a demanda.

### Un dibujo con cajas de tamaño fijo depende de la fuente de quien lo mira

Las cajas del panorama y de los modelos tienen el ancho que se les dio, y el texto, el que le da la fuente. La hoja de estilos pide primero Segoe UI, que viene con Windows; con otra fuente el mismo texto puede no entrar. Medir en una sola máquina no alcanza: se mide también con las fuentes de otro sistema.

Origen: el 19/11/2026, el control visual pasó sin problemas en la laptop y encontró 54 en un runner de Linux: textos fuera de su caja en el panorama de Docker y Kubernetes, de Microsoft Entra, de Kafka y de LLMs, RAG y MCP, y en un modelo de la página de presentación de este último.
Control: `scripts/test-visual.mjs` en el runner de `suites.yml`, que hoy puede fallar sin cortar la corrida hasta que se resuelva su card del [`tablero.md`](../../tablero.md).

### Alargar un texto se mide antes y después

Cuando una escena suma contenido, se mide en el navegador cuántos estados necesitan scroll dentro del panel, contra la versión publicada, y el número queda en VALIDATION.

Origen: Kafka 1.10.0. Quince escenas más largas llevaron de 63 a 90 los estados con scroll propio del panel a 1366x768, y ningún control lo avisaba ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: pasada de navegador con la medida de antes y la de después.

### La portada tiene lugar para nueve unidades

La lista de unidades de la portada va centrada en una columna sin scroll. Con diez filas desborda hacia arriba y su encabezado queda montado sobre la barra superior a 1366x768. Una unidad nueva se decide mirando la portada; si no entra, las lecciones se suman a una unidad que ya existe.

Origen: Kafka 1.12.0. Tres lecciones nuevas iban en una décima unidad, el control visual pasó y la captura de la portada mostró el encabezado de la lista sobre la barra; quedaron en la última unidad, que cambió de nombre ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: captura de la portada a 1366x768 cuando cambia la cantidad de unidades; `scripts/test-visual.mjs` no lo detecta.

### Una unidad tiene lugar para ocho lecciones

La barra lateral de una lección lista las lecciones de su unidad sin scroll. A 1366x768 entran ocho; la novena queda cortada por el pie y las siguientes no se ven. A 1280x720 entran seis si los nombres son cortos: cada título de lección o nombre de unidad que pasa a otro renglón cuenta. Las lecciones nuevas se reparten entre unidades antes de publicar, aunque eso obligue a renumerar.

Origen: Kafka 2.0.0. Diez lecciones en la última unidad dejaron dos fuera de la barra; la medida del panel lo mostró como 180 px ocultos en la página. El curso se reordenó en nueve unidades de hasta seis lecciones; con seis, a 1280x720 quedaban ocultos 7 px en una unidad y 14 px en otra, hasta acortar el título de una lección y el nombre de una unidad ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: la medida de scroll de la página entera en los dos tamaños, que tiene que dar cero; `scripts/test-visual.mjs` no lo detecta.

### Lo que un clic cambia se muestra junto al clic

Un panel de detalle en una columna fija queda lejos de lo seleccionado en una ventana ancha y debajo de todo en una angosta: quien hace clic no ve que algo cambió. El detalle se abre pegado a lo que se tocó, y lo que no cambia entre dos objetos parecidos, la página lo dice. Un control muestra en qué estado deja la página, y un botón que lleva a un estado es idempotente: repetir el clic no cambia nada, y se entiende porque el estado se ve.

Origen: Kafka 2.1.0. En el visor, el detalle de una réplica vivía en la columna derecha: en una ventana de 2317 px quedaba a 1650 px de la ficha seleccionada, a 1100 px caía debajo de la lista de tópicos, y entre dos réplicas seguidoras cambiaba una palabra de 129. En esa misma versión, con un solo tópico en el clúster, el botón de seguir la actividad cambiaba dos palabras y el color de su borde, y el de la lista, nada; la 2.1.1 muestra el estado de los dos y marca el tópico fijado. Un primer intento, que abría y cerraba el detalle con cada clic en la lista, se descartó porque el botón dejaba de ser idempotente ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: pasada de navegador que hace clic y mide dónde se abre el detalle, en una ventana ancha, una media y una angosta, y que repite el clic en cada botón para comprobar que el segundo no cambia nada.

### El curso y su herramienta nombran lo mismo igual, y se enlazan

Quien cursa busca en la herramienta la lección en la que está, no el nombre interno de su práctica. La herramienta lista por lección, en el orden del curso, y la lección abre la herramienta ya parada en lo suyo, con un enlace y no con una frase. Un número suelto al lado de un rótulo se lee como identificador.

Origen: Kafka 2.1.0. El visor listaba `lab1`, `lab2` en grande, por número de práctica y con la lección en letra chica; la lección nombraba su tópico en una línea al pie de cada paso, sin enlace; y la cantidad de pasos junto al nombre de la pestaña del laboratorio se leyó como número de laboratorio. La pestaña quedó como estaba ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: `check.mjs` verifica que el laboratorio enlace al visor con el tópico de la lección; lo demás, revisión de diseño.

### Una prueba sobre una página que se redibuja sola busca y actúa en un solo paso

Si la prueba encuentra un elemento en una llamada y actúa sobre él en la siguiente, la página puede haberse redibujado en el medio: la acción cae sobre un elemento que ya no está en la página y la prueba falla una de cada tantas veces, cada vez con otro error. Cada búsqueda y su acción corren en una sola evaluación, y una pasada nueva se repite varias veces antes de darla por buena.

Origen: Kafka 2.1.0. La pasada de navegador del visor falló dos corridas de siete: una vez una medida dio cero y otra un desplazamiento no quedó donde se lo había puesto. El visor estaba bien; la prueba había tomado el elemento antes de un redibujo ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: la pasada se corre varias veces seguidas, con el clúster cambiando, antes de registrar su resultado.

### Una palabra que se enlaza sola se lee en su oración

Cuando un texto enlaza solo las palabras de un glosario, cada enlace se lee en su oración, en cada idioma, antes de dar el glosario por terminado, porque la misma palabra nombra otra cosa en otra frase. Lo que no es el término va a una lista de frases a saltear, y un nombre de código se escribe completo.

Origen: Kafka 2.4.0. El informe de las palabras enlazadas del panorama encontró el change log de una base de datos enlazado al log de Kafka, y RECORD y BATCH de AckMode enlazados a mensaje y a lote; valor por defecto, tres valores y un grupo de mensajes se previeron como frases a saltear ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: la validación del motor exige que ninguna palabra sea de dos términos y que cada término se nombre con una de sus palabras; la lectura de cada enlace en su oración es revisión.

### Un resumen al pasar el mouse aparece donde el mouse llegó, nunca donde se quedó

El resumen de una palabra aparece cuando el mouse llega a ella o cuando llega el foco del teclado, al lado de la palabra y sin taparla; en una pantalla táctil, un toque abre la ficha. Un clic que redibuja deja quieto el mouse sobre lo que aparezca debajo, y ahí no se muestra nada. Una prueba que hace clic sin mover el mouse, con un evento sintético, primero lo aleja: si no, el resumen de lo que quede debajo tapa el próximo botón.

Origen: Kafka 2.4.0. Después de un clic que redibujaba la ficha, aparecía el resumen de la palabra que había quedado bajo el mouse; la primera corrección escuchaba el movimiento del mouse y no alcanzó, porque el evento de llegada se dispara antes que el de movimiento. En Kafka 2.5.0, una prueba de las lupas falló porque ese resumen tapaba el botón de paso siguiente ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: [`scripts/test-visual.mjs`](../../scripts/test-visual.mjs) mide el resumen de un término dentro de la ventana y sin tapar su palabra; el mouse quieto después de un clic sigue en la pasada de navegador.

### Lo que se abre al lado de una pieza se prueba en la pantalla chica con la letra grande

Una caja que se abre al lado de una pieza necesita lugar: se prueba a 1024x768 en la apariencia Lectura, donde la letra es más grande y la escena más chica, y sobre la pieza más grande del dibujo. Cuando no hay lugar, la cámara mueve la pieza; cuando el borde de la escena frena la cámara, la caja se angosta; y una pieza grande se amplía por la parte que importa, como una partición en lugar de todo el tópico.

Origen: Kafka 2.5.0. A 1440x900 las lupas entraban al lado de su pieza; a 1024x768, la del coordinador de transacciones y las del tópico de pedidos tapaban su pieza ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: [`scripts/test-visual.mjs`](../../scripts/test-visual.mjs) mide, a 1440x900, cada paso de cada lupa dentro de la escena y sin tapar su pieza, cuando la cámara ya está quieta; los otros tamaños siguen en la pasada de navegador que registra VALIDATION.

### Una escena se anima en pocos pasos, y la burbuja no tapa el dibujo

La historia de una escena se reproduce en pocos pasos: en cada uno, una ficha va de un lugar a otro y una burbuja dice qué pasa. La burbuja va al lado del objeto del que habla, nunca encima: se mide contra el objeto entero, su rótulo y lo que el paso marca, no contra un punto. Lo mismo vale para el texto que describe un objeto seleccionado. La burbuja queda a la vista, también debajo de un encabezado pegado arriba de la página; la ficha se apaga al llegar, y con movimiento reducido nada avanza solo.

Origen: Kafka 2.6.0. En la primera versión la burbuja tapaba lo que el momento acababa de dibujar; después, la pasada de navegador la encontró debajo del encabezado de la apariencia Lectura a 1024x768, donde el clic en su botón caía en otro. En Kafka 2.7.1 la burbuja todavía tapaba objetos altos, porque se ubicaba por el centro del objeto, y el texto de un objeto seleccionado tapaba los objetos de abajo ([VALIDATION](../../kafka-from-scratch/docs/VALIDATION.md)).
Control: `npm run check` exige de dos a cinco pasos por escena, con su texto en los dos idiomas; que la burbuja y la ficha queden dentro del dibujo y que el botón de la burbuja se pueda tocar no tiene control automático y se revisa en la pasada de navegador, en las cuatro apariencias.

### El glosario se explica en todos los textos de un curso

Una palabra del glosario muestra su resumen al pasar el puntero o llegar con Tab, y su ficha con un clic, en cualquier texto del curso donde aparece, no solo en el panorama: escenas, pasos, burbujas, laboratorios, explicaciones de comandos, controles y preguntas frecuentes. Se marca la primera mención de cada término en un texto, para que la página no quede subrayada entera; adentro de otro control la palabra no toma el foco por su cuenta.

Origen: Kafka 2.8.0, haciendo los laboratorios: el glosario solo se explicaba al pasar el mouse en el panorama ([CHANGELOG](../../CHANGELOG.md), 2026-12-08).
Control: pasada de navegador sobre una escena, un laboratorio, las preguntas frecuentes y una página aparte, en los dos idiomas.

### Una marca de avance dice quién afirma qué

El sitio no ve la terminal de nadie. Lo que marca quien cursa se marca con un botón que solo sirve para eso, y el botón lo dice; avanzar nunca marca. Lo que comprueba la página, como un control aprobado, se muestra aparte del intento en curso.

Origen: hasta el 21/12/2026, en los siete cursos el botón del último paso del laboratorio llevaba al control y además marcaba el laboratorio, la flecha del teclado hacía lo mismo, y un control aprobado mostraba "0 / 3" junto a su marca al volver a abrirlo ([CHANGELOG](../../CHANGELOG.md), 2026-12-21).
Control: [`scripts/test-visual.mjs`](../../scripts/test-visual.mjs) recorre las dos marcas en una lección de cada curso: avanzar no marca, el botón marca, y la marca del control sigue aparte del puntaje después de cambiar una respuesta y de recargar.

### El código en una tabla del panorama lleva la sangría con un blanco que no es espacio

Una tabla del motor común parte su texto en los espacios y un dibujo SVG junta los que quedan, así que una línea de código pierde su sangría, aun escrita con espacios duros. Se escribe con U+2800, que se ve en blanco y no es espacio para ninguno de los dos, y el control lo vuelve a cambiar por espacios para compararlo con el archivo.

Origen: Java SE 21 Developer 0.4.0, al mostrar Hello.java adentro del archivo fuente del panorama: todas sus líneas salieron pegadas al margen ([CHANGELOG](../../CHANGELOG.md), 2026-12-22).
Control: el `check.mjs` del curso compara las filas del archivo fuente, con U+2800 vuelto espacio, con el texto de `models/00/Hello.java`.

### La lista de lecciones de una unidad se desplaza cuando no entra

Si las lecciones de una unidad no entran en la barra lateral, la lista se desplaza adentro de la barra, sin cortar ningún título, y arranca con la lección abierta a la vista. Limitar la cantidad de lecciones por unidad o acortar títulos alcanza mientras los títulos son cortos; con títulos de dos renglones, una unidad de siete ya no entra.

Origen: Java SE 21 Developer 0.2.0. A 1366 por 768, en español, la barra lateral de la unidad 1 cortaba la lección 06 y no mostraba la 07; la pasada de navegador de esa versión no lo vio y [`scripts/test-visual.mjs`](../../scripts/test-visual.mjs) no lo detecta. La 0.5.0 hizo desplazable la lista ([VALIDATION](../../java-developer-certification/docs/VALIDATION.md)).
Control: pasada de navegador que abre la primera y la última lección de cada unidad a 1366 por 768 y a 1280 por 720, en los dos idiomas, y comprueba que la lección abierta se ve entera y que se llega a la última.

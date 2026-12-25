# Plan

Lo decidido y todavía no construido. El estado de cada pendiente está en el tablero del repositorio; acá va qué es cada cosa y dónde entra.

## Las lecciones

- El índice tiene 58 lecciones, de la 00 a la 57, en nueve unidades: [`src/course.js`](../src/course.js). Están escritas la 00 y la 01; las demás se ven como próximamente.
- Se publica unidad por unidad. Una unidad se publica cuando están todas sus lecciones, con el control, los laboratorios y la pasada de navegador del curso entero.
- La integradora, la 57, es una práctica sin guía: la aplicación entera del club con cinco defectos plantados, que se comprueba por su resultado. Puede necesitar una forma de paso que el laboratorio todavía no tiene.

## El panorama

- Una escena con todas las piezas del curso y recorridos que la atraviesan, con el motor común (`assets/big-picture.js` y `assets/big-picture.css`), que ya está copiado sin cambios.
- Aparece, con su botón en la portada, cuando existe `assets/big-picture-data.js`. Falta entonces sumar al control del curso la validación del motor, que comprueba los datos, y la versión en texto de la página.
- La integradora lo usa como su modelo.

## La página "Qué es Spring"

- Cinco minutos, fuera de la numeración: qué es, de dónde salió, dónde encaja y dónde no, con sus fuentes.
- Aparece, con sus enlaces, cuando existe `assets/about.js`. La forma de sus datos es la que lee `aboutView()` en `assets/app.js`. Falta sumar su control y su texto en los apuntes.

## La discusión de cada lección

- Está apagada en `assets/forum.js`. Para encenderla hace falta crear la categoría en el repositorio, poner sus identificadores y permitir giscus en `_headers`.

## El kit

- La ruta que valida la suite es la de Docker. La de un JDK 17 en la máquina se valida con `node scripts/test-labs.mjs --runner jdk` donde haya uno.
- Falta sumar la suite de los laboratorios y el control del curso a los workflows del repositorio.

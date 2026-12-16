---

title: UP06 · Programación asíncrona · Código síncrono y asíncrono

---

!!! abstract "Sesión 1 · Esperar sin bloquear"

    **Apartados:** 2. Código síncrono y asíncrono · 3. Temporizadores y bucle de eventos

    **Al terminar la sesión serás capaz de:**

    - Distinguir el código síncrono del asíncrono.
    - Explicar qué ventajas y qué inconvenientes tiene la comunicación asíncrona.
    - Predecir el orden en que se ejecuta un programa con temporizadores.
    - Programar acciones con `setTimeout()` y `setInterval()`, y anularlas a tiempo.

    **Actividad de la sesión:** A06.01. El orden de ejecución.

Hasta ahora, cada línea de nuestros programas ha terminado antes de pasar a la siguiente. Filtrar ocho eventos o leer `localStorage` es tan rápido que no se nota. Pedir datos a un servidor es distinto: puede tardar 50 milisegundos, 5 segundos o no terminar nunca.

### 2.1. Un solo hilo para todo

El navegador ejecuta nuestro JavaScript en el **hilo principal** de la página. Ese mismo hilo se encarga también de dibujar la pantalla y de atender los clics y el teclado. Solo puede hacer **una cosa a la vez**.

Imagina la taquilla de un festival con una única persona atendiendo. Si alguien pregunta por un grupo y la taquillera se va al almacén a buscar la lista, la cola entera se queda esperando. Aunque los demás solo quisieran preguntar la hora.

Con una página pasa lo mismo. Si una función ocupa el hilo durante tres segundos, durante esos tres segundos no se puede pulsar un botón, escribir en el buscador ni, en muchos casos, desplazarse por la página. Decimos que la página está **bloqueada**.

### 2.2. Operaciones síncronas y asíncronas

- Una operación **síncrona** termina antes de pasar a la línea siguiente. Su resultado está disponible inmediatamente.
- Una operación **asíncrona** se **inicia** y el programa continúa. Su resultado llega más tarde, y entonces se ejecuta el código que habíamos preparado para recibirlo.

```ts
// Síncrona: cuando se ejecuta la segunda línea, la lista ya está filtrada.
const gratuitos = eventos.filter((evento) => evento.precioEntrada === 0);
console.log(gratuitos.length);

// Asíncrona: el temporizador se pone en marcha y el programa sigue.
setTimeout(() => {
  console.log("Han pasado dos segundos");
}, 2000);
console.log("Esto se muestra antes");
```

En la taquilla, la versión asíncrona sería: «Voy a pedir que busquen la lista. Deje su nombre y le aviso. ¡Siguiente!».

| Tipo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Ejemplos en FestWeb { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Síncronas { .table-cl-secundario .table-text-bold } | Cálculos, métodos de los arrays, `JSON.parse()`, `localStorage`, cambiar el valor de una referencia. |
| Asíncronas { .table-cl-secundario .table-text-bold } | Temporizadores, peticiones a un servidor, leer un archivo que elige la persona usuaria, esperar un clic. |

!!! warning "Recibir un callback no significa ser asíncrona"

    `filter()`, `map()` y `sort()` reciben un callback, pero lo ejecutan **en el momento**: son síncronas. Lo que hace asíncrona a una operación es que depende de algo externo: el tiempo, la red o una persona.

### 2.3. Ventajas de la comunicación asíncrona

En la UP01 vimos que antes las aplicaciones web pedían una página completa cada vez que se hacía algo. La comunicación asíncrona con el servidor permite trabajar de otra manera:

| Ventaja { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | En FestWeb { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| La página no se bloquea. | Mientras llega el catálogo se puede leer la cabecera o abrir el menú. |
| Se actualiza solo una parte. | Al consultar las entradas de un evento cambia su ficha, no toda la página. |
| Se transfieren menos datos. | Se piden 200 bytes de JSON, no todo el HTML, los estilos y las imágenes. |
| Se conserva el estado. | La búsqueda, la posición en la página y el formulario a medio escribir siguen ahí. |
| Se pueden hacer varias cosas a la vez. | Los eventos y las reseñas se piden al mismo tiempo. |

### 2.4. Inconvenientes de la comunicación asíncrona

No esperar también tiene un precio, y lo paga sobre todo quien programa:

| Inconveniente { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué obliga a hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| El código no se ejecuta en el orden en que se lee. | Organizarlo bien: es lo que resuelven las promesas y `async`/`await`. |
| Aparecen estados nuevos. | Decidir qué se ve mientras se espera, si falla y si no hay datos. |
| Todo puede fallar: la red, el servidor, los datos. | Gestionar los errores en cada operación. |
| Las respuestas pueden llegar desordenadas. | No suponer que la primera petición responde primero (apartado 11.3). |
| Si falla JavaScript, no hay contenido. | Comprobar que el contenido principal no depende de un único punto de fallo. |
| Un cambio en pantalla puede pasar desapercibido. | Avisar también a quien usa un lector de pantalla (apartado 7.4). |

!!! nota "La asincronía no acelera el servidor"

    Si el servidor tarda dos segundos, los datos llegarán a los dos segundos. Lo que cambia es **qué puede hacer la persona durante esos dos segundos**. La espera se percibe como más corta cuando la página responde e informa de lo que está pasando.

### 2.5. ¿Cuándo conviene cada una?

| Situación { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Elección { .table-content .table-bg-principal .table-cl-secundario } | Por qué { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Calcular el total de la cesta. | Síncrona | Los datos ya están en memoria y tarda menos de un milisegundo. |
| Descargar el catálogo. | Asíncrona | Depende de la red: no se sabe cuánto tardará. |
| Ocultar un aviso a los cinco segundos. | Asíncrona | No se puede tener la página parada cinco segundos. |
| Leer los favoritos guardados. | Síncrona | `localStorage` solo tiene versión síncrona, y son pocos datos. |

!!! example "Práctica guiada · Bloquear una página"

    Abre FestWeb con `npm run dev` y, en la consola, copia esta función. Ocupa el hilo principal durante los milisegundos indicados:

    ```js
    const bloquear = (ms) => {
      const fin = Date.now() + ms;
      while (Date.now() < fin) {}
    };
    ```

    1. Ejecuta `bloquear(5000)` e intenta inmediatamente escribir en el buscador y marcar un favorito. ¿Qué ocurre? ¿Qué pasa con tus clics cuando termina?
    2. Ejecuta ahora `setTimeout(() => console.log("Listo"), 5000)` y vuelve a intentarlo. ¿Qué diferencia hay? Las dos esperas duran lo mismo.
    3. Ejecuta `bloquear(5000); console.log("Fin");`. ¿Cuándo aparece «Fin»?
    4. Escribe con tus palabras qué ventaja tiene la segunda forma de esperar y en qué caso real de FestWeb la usarías.

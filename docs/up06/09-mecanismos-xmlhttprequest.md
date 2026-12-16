---

title: UP06 · Programación asíncrona · Mecanismos de comunicación y XMLHttpRequest

---

!!! abstract "Sesión 4 · Objetos de la petición"

    **Apartados:** 9. Mecanismos y XMLHttpRequest · 10. fetch · 11. Cancelar y analizar peticiones

    **Al terminar la sesión serás capaz de:**

    - Comparar los mecanismos de comunicación asíncrona del navegador y elegir uno.
    - Hacer una petición con `XMLHttpRequest` e identificar sus propiedades, métodos y eventos.
    - Pedir un archivo JSON con `fetch()`, comprobar la respuesta y validar los datos.
    - Cancelar una petición y ponerle un límite de tiempo.
    - Analizar una petición en el panel **Red**.

    **Actividad de la sesión:** A06.04. Pedir, esperar y cancelar.

Hasta ahora hemos simulado las esperas con un temporizador. En esta sesión las esperas serán de verdad: FestWeb pedirá sus datos a un servidor.

### 9.1. Pedir solo los datos

Cuando se escribe una dirección en el navegador, este pide un documento y sustituye la página actual. Para pedir **datos** sin cambiar de página, la petición la hace nuestro código JavaScript:

```mermaid
sequenceDiagram
  participant P as Página (FestWeb)
  participant S as Servidor
  P->>S: GET /datos/eventos.json
  Note over P: La página sigue funcionando
  S-->>P: 200 OK + JSON
  Note over P: Actualiza solo el catálogo
```

A esta forma de trabajar se la llamó **AJAX** (*Asynchronous JavaScript and XML*). El nombre se ha quedado antiguo, porque hoy casi siempre se usa JSON en lugar de XML, pero lo encontrarás en documentación y en ofertas de trabajo.

### 9.2. Mecanismos disponibles

El navegador ofrece varias formas de comunicarse con un servidor sin recargar la página:

| Mecanismo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Cómo funciona { .table-content .table-bg-principal .table-cl-secundario } | Cuándo usarlo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `XMLHttpRequest` { .table-cl-secundario .table-text-bold } | Una petición y una respuesta, con eventos. Es el mecanismo original. | Código antiguo, o si se necesita el progreso de una subida. |
| `fetch()` { .table-cl-secundario .table-text-bold } | Una petición y una respuesta, con promesas. Es el actual. | La mayoría de los casos: cargar un catálogo, enviar una reserva. |
| *Polling* { .table-cl-secundario .table-text-bold } | Repetir una petición cada cierto tiempo con un temporizador. | Datos que cambian poco, si el servidor no ofrece nada mejor. |
| Server-Sent Events { .table-cl-secundario .table-text-bold } | Una conexión abierta por la que **solo el servidor** envía avisos. Objeto `EventSource`. | Entradas que se van vendiendo, resultados en directo. |
| WebSocket { .table-cl-secundario .table-text-bold } | Una conexión abierta por la que **los dos** envían cuando quieren. Objeto `WebSocket`. | Un chat, un juego, un documento compartido. |

Para decidir, dos preguntas: **¿quién inicia la comunicación?** y **¿cuántas veces?** Si la inicia el navegador y espera una respuesta, `fetch()`. Si es el servidor quien tiene novedades, una conexión abierta.

!!! nota "El *polling* tiene un coste"

    Preguntar cada segundo si hay cambios supone 3600 peticiones por hora y por persona, casi todas para responder que no hay novedades. Antes de usarlo, pregúntate cada cuánto cambian de verdad los datos.

En esta unidad usaremos los dos primeros.

### 9.3. Una petición con `XMLHttpRequest`

`XMLHttpRequest` es un objeto que reúne la petición y su respuesta. Se usa en cuatro pasos:

```ts
const peticion = new XMLHttpRequest();          // 1. Crear el objeto.

peticion.open("GET", "/datos/eventos.json");    // 2. Preparar: método y dirección.
peticion.responseType = "json";

peticion.addEventListener("load", () => {       // 3. Decidir qué hacer con cada resultado.
  if (peticion.status >= 200 && peticion.status < 300) {
    console.log(peticion.response);
  } else {
    console.log(`Error ${peticion.status}`);
  }
});

peticion.addEventListener("error", () => {
  console.log("No se ha podido conectar.");
});

peticion.send();                                // 4. Enviar.
```

Los eventos se registran **antes** de `send()`. Y `load` significa que ha llegado una respuesta, no que sea correcta: un 404 también provoca `load`. Por eso hay que consultar `status`.

### 9.4. Propiedades, métodos y eventos

| Miembro { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Tipo { .table-content .table-bg-principal .table-cl-secundario } | Para qué sirve { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `open(metodo, url)` | Método | Prepara la petición. No la envía. |
| `setRequestHeader(nombre, valor)` | Método | Añade una cabecera. Después de `open()` y antes de `send()`. |
| `send()` | Método | Envía la petición. |
| `abort()` | Método | La cancela. |
| `getResponseHeader(nombre)` | Método | Lee una cabecera de la respuesta. |
| `status` · `statusText` | Propiedad | Código de estado y su texto: `200`, `"OK"`. |
| `responseType` | Propiedad | Formato en que queremos la respuesta: `"json"`, `"text"`… |
| `response` | Propiedad | La respuesta, ya convertida según `responseType`. |
| `responseText` | Propiedad | La respuesta como texto, si no se ha pedido otro formato. |
| `readyState` | Propiedad | Fase de la petición, de `0` (sin preparar) a `4` (terminada). |
| `load` | Evento | Ha llegado la respuesta completa. |
| `error` | Evento | No se ha podido completar: sin red, dirección inaccesible… |
| `abort` | Evento | Se ha cancelado. |
| `progress` | Evento | Va llegando información. Sirve para una barra de progreso. |

En código antiguo verás a menudo `onreadystatechange` con la condición `readyState === 4 && status === 200`. Es la forma anterior de hacer lo mismo que con el evento `load`.

`XMLHttpRequest` funciona con eventos, así que tiene los inconvenientes de los callbacks (apartado 3.6). Como hicimos con `setTimeout()`, se puede convertir en promesa con `new Promise()`: `load` llama a `resolve()` o a `reject()`, según el código de estado, y `error` llama a `reject()`.

!!! example "Práctica guiada · Una petición en la consola"

    Crea el archivo `public/prueba.json` en tu proyecto con el contenido `[{ "nombre": "Jazz al Port" }, { "nombre": "Nits al Castell" }]`. Con `npm run dev` en marcha:

    1. Escribe `http://localhost:5173/prueba.json` en la barra de direcciones. ¿Qué ves? Lo que hay en `public` se sirve tal cual.
    2. Vuelve a FestWeb, abre la consola y haz la petición con `XMLHttpRequest`, siguiendo los cuatro pasos. Muestra cuántos elementos llegan.
    3. Escribe `peticion` y despliega el objeto. Localiza `status`, `readyState`, `response` y `responseURL`.
    4. Quita `responseType` y repite la petición. ¿De qué tipo es ahora `response`? ¿Qué tendrías que hacer para usar los datos?

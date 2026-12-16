---

title: UP07 · Consumo de APIs y gestión de datos externos · APIs REST

---

!!! abstract "Sesión 1 · Leer de una API"

    **Apartados:** 2. APIs REST · 3. Leer datos de una API

    **Al terminar la sesión serás capaz de:**

    - Explicar qué es una API REST y relacionar cada acción con su método y su dirección.
    - Interpretar los códigos de estado de una respuesta.
    - Pedir datos a una API con parámetros en la dirección.
    - Reconocer un error de CORS y saber dónde se resuelve.
    - Conservar la explicación que da el servidor cuando algo falla.

    **Actividad de la sesión:** A07.01. El catálogo desde la API.

### 2.1. Qué es una API

Una **API** (*Application Programming Interface*) es el conjunto de operaciones que un programa ofrece a otros. Ya has usado muchas: el DOM es la API con la que JavaScript modifica la página, y `localStorage`, la que guarda datos.

Una **API web** está en un servidor y se usa con peticiones HTTP. Funciona como el mostrador de un guardarropa: no entras a buscar tu abrigo. Enseñas un número y alguien te lo trae. No sabes cómo están colocadas las perchas, ni falta que hace.

Esa separación tiene consecuencias prácticas:

- El navegador **no accede a la base de datos**. Pide, y el servidor decide si lo permite.
- La web, una aplicación móvil y el lector de la entrada del recinto pueden usar la misma API.
- El servidor puede cambiar por dentro sin que el cliente se entere, mientras respete el acuerdo.

### 2.2. Recursos y direcciones

La mayoría de las API web siguen un estilo llamado **REST**. Su idea central es que todo lo que se puede pedir es un **recurso**, y cada recurso tiene su **dirección**:

| Dirección { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Recurso { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `/api/eventos` | La colección de eventos. |
| `/api/eventos/4` | El evento con `id` 4. |
| `/api/eventos/4/programa` | El programa de ese evento. |
| `/api/resenas?eventoId=4` | Las reseñas, filtradas por evento. |

La dirección contiene **nombres**, no verbos. No hay `/api/borrarResena` ni `/api/crearEvento`: lo que se quiere hacer lo indica el método.

### 2.3. Métodos

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué { .table-content .table-bg-principal .table-cl-secundario } | Ejemplo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `GET` | Leer. No cambia nada. | `GET /api/eventos` |
| `POST` | Crear un recurso en una colección. | `POST /api/eventos` |
| `PUT` | Sustituir un recurso completo. | `PUT /api/eventos/4` |
| `PATCH` | Cambiar solo algunas de sus propiedades. | `PATCH /api/eventos/4` |
| `DELETE` | Borrarlo. | `DELETE /api/resenas/7` |

La misma dirección hace cosas distintas según el método: `GET /api/eventos/4` muestra el evento y `DELETE /api/eventos/4` lo borra.

!!! warning "`GET` nunca modifica datos"

    El navegador puede repetir un `GET` por su cuenta, guardarlo en la caché o adelantarlo. Los buscadores siguen los enlaces, que son peticiones `GET`. Si una dirección borrase algo con `GET`, un buscador podría vaciar el catálogo.

### 2.4. Códigos de estado

El primer dígito indica de qué tipo es la respuesta:

| Grupo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Significado { .table-content .table-bg-principal .table-cl-secundario } | Los que verás en FestWeb { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| 2xx { .table-cl-secundario .table-text-bold } | Ha ido bien. | `200` correcto · `201` creado · `204` correcto, sin contenido |
| 4xx { .table-cl-secundario .table-text-bold } | El problema está en la petición. | `400` datos no válidos · `404` no existe · `409` choca con los datos actuales · `415` formato no admitido |
| 5xx { .table-cl-secundario .table-text-bold } | El problema está en el servidor. | `500` error interno · `503` no disponible por ahora |

La diferencia entre 4xx y 5xx es útil: ante un 400 hay que **corregir** la petición, porque repetirla dará el mismo resultado. Ante un 503 tiene sentido **esperar** y volver a intentarlo.

!!! nota "400 y 409"

    Reservar `-3` entradas es un 400: la petición no tiene sentido nunca. Reservar tres cuando solo queda una es un 409: la petición está bien hecha, pero en este momento no se puede atender.

### 2.5. La documentación de una API

Una API solo sirve si se sabe qué ofrece. Su documentación indica, para cada operación, el método, la dirección, los datos que espera y las respuestas posibles. Esta es la de la API de FestWeb:

| Operación { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Petición { .table-content .table-bg-principal .table-cl-secundario } | Respuestas { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Listar eventos | `GET /eventos`, con `texto` y `categoria` opcionales | `200` |
| Ver un evento | `GET /eventos/:id` | `200` · `404` |
| Entradas que quedan | `GET /eventos/:id/disponibilidad` | `200` · `404` |
| Programa, en XML | `GET /eventos/:id/programa` | `200` · `404` |
| Crear un evento | `POST /eventos`, con JSON | `201` · `400` |
| Modificar un evento | `PUT` o `PATCH /eventos/:id`, con JSON | `200` · `400` · `404` |
| Borrar un evento | `DELETE /eventos/:id` | `204` · `404` · `409` |
| Cambiar el cartel | `POST /eventos/:id/cartel`, con un formulario | `200` · `400` · `413` · `415` |
| Listar reseñas | `GET /resenas`, con `eventoId` opcional | `200` |
| Crear una reseña | `POST /resenas`, con JSON | `201` · `400` · `404` |
| Borrar una reseña | `DELETE /resenas/:id` | `204` · `404` |

`:id` se sustituye por un número. Todas las direcciones empiezan por `http://localhost:3000/api`, la **URL base**.

Cuando algo falla, la API responde siempre con la misma forma:

```json
{
  "error": "Hay datos que no son correctos.",
  "campos": {
    "nombre": "El nombre debe tener al menos 3 caracteres."
  }
}
```

`error` explica el problema. `campos` solo aparece cuando hay datos que corregir, con un mensaje para cada uno.

!!! example "Práctica guiada · Conocer la API"

    Necesitas el servidor en marcha: si todavía no lo tienes, haz antes el paso 3 de la A07.01.

    1. Abre `http://localhost:3000/api/eventos` en el navegador. Escribir una dirección es hacer un `GET`.
    2. Abre `/api/eventos/4`, `/api/eventos/99` y `/api/resenas?eventoId=1`. Anota el código de cada respuesta en el panel **Red**.
    3. Abre `http://localhost:3000`. Es el panel del servidor: permite simular retrasos y fallos, y restaurar los datos.
    4. Mira la terminal del servidor. Cada petición deja una línea. ¿Qué información contiene?
    5. En la tabla de la API, ¿qué petición harías para corregir solo el precio de Jazz al Port? ¿Y para saber cuántas entradas le quedan?

!!! salto-pagina-pdf ""

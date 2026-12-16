---

title: UP07 · Consumo de APIs y gestión de datos externos · Formatos de intercambio

---

!!! abstract "Sesión 3 · Formatos"

    **Apartados:** 6. Formatos de intercambio · 7. Archivos, XML y CSV

    **Al terminar la sesión serás capaz de:**

    - Elegir el formato adecuado para enviar o recibir cada tipo de información.
    - Indicar los formatos con `Content-Type` y `Accept`.
    - Enviar formularios y archivos con `FormData`.
    - Leer un documento XML con `DOMParser`.
    - Recibir un CSV y guardarlo en el ordenador.

    **Actividad de la sesión:** A07.03. Carteles, programas y exportación.

### 6.1. El mismo dato, de varias formas

Por la red solo viajan bytes. El **formato** es el acuerdo que permite interpretarlos. Una misma actuación se puede escribir así:

En **JSON**:

```json
{ "hora": "20:30", "escenario": "Principal", "titulo": "Orquesta del Grau" }
```

En **XML**:

```xml
<actuacion hora="20:30" escenario="Principal">Orquesta del Grau</actuacion>
```

En **CSV**:

```text
hora;escenario;titulo
20:30;Principal;Orquesta del Grau
```

| Formato { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Puntos fuertes { .table-content .table-bg-principal .table-cl-secundario } | Inconvenientes { .table-content .table-bg-principal .table-cl-secundario } | Para qué { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| JSON { .table-cl-secundario .table-text-bold } | Se convierte directamente en objetos. Compacto. | No admite archivos ni comentarios. | Casi todo lo que intercambian un navegador y una API. |
| XML { .table-cl-secundario .table-text-bold } | Muy estructurado, con atributos y reglas que se pueden validar. | Largo. Hay que recorrerlo para obtener los datos. | Trámites oficiales, facturas electrónicas, servicios antiguos. |
| CSV { .table-cl-secundario .table-text-bold } | Lo abre cualquier hoja de cálculo. | Solo tablas. Todo son textos. | Exportar e importar listados. |
| Formulario { .table-cl-secundario .table-text-bold } | Admite archivos. | No representa bien datos anidados. | Subir imágenes y documentos. |

No hay un formato mejor que los demás. Muchas veces no se elige: se usa el que ofrece la API.

### 6.2. Decir en qué formato se habla

Cada formato tiene un nombre oficial, su **tipo MIME**:

| Formato { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Tipo MIME { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| JSON | `application/json` |
| XML | `application/xml` |
| CSV | `text/csv` |
| Formulario con archivos | `multipart/form-data` |
| Formulario sencillo | `application/x-www-form-urlencoded` |
| Imagen PNG | `image/png` |

Con esos nombres, cliente y servidor se entienden mediante dos cabeceras:

- **`Content-Type`**: «esto que te mando está en este formato». La lleva cualquier mensaje con contenido, sea petición o respuesta.
- **`Accept`**: «me gustaría recibirlo en este formato». Solo va en las peticiones.

Una misma dirección puede ofrecer varios. Nuestra API entrega los eventos en dos:

```ts
await pedir("/eventos", { headers: { Accept: "application/json" } });
await pedir("/eventos", { headers: { Accept: "text/csv" } });
```

Si se pide uno que no tiene, responde con un **406**. Si lo que enviamos está en un formato que no entiende, con un **415**.

### 6.3. Leer la respuesta según su formato

`Response` tiene un método para cada caso. Todos devuelven una promesa:

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Entrega { .table-content .table-bg-principal .table-cl-secundario } | Para { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `json()` | Objetos y arrays. | JSON. |
| `text()` | Un texto. | XML, CSV que se va a procesar, HTML. |
| `blob()` | Un archivo en memoria. | Imágenes, PDF, CSV que se va a guardar. |
| `formData()` | Un formulario. | Poco habitual en el navegador. |

Recuerda que el contenido solo se puede leer **una vez** (UP06, apartado 10.2).

### 6.4. Formularios: `FormData` y `URLSearchParams`

Ya usaste `FormData` en la A04.04 para leer un formulario. También sirve para **enviarlo**. Se puede rellenar desde el código:

```ts
const formulario = new FormData();
formulario.append("cartel", archivo);

await pedir("/eventos/4/cartel", { method: "POST", body: formulario });
```

Falta algo, ¿verdad? No hemos puesto `Content-Type`, y es a propósito.

!!! warning "Con `FormData`, no escribas `Content-Type`"

    El cuerpo se divide en partes separadas por una marca que el navegador inventa en cada envío. Esa marca viaja en la cabecera:

    ```text
    Content-Type: multipart/form-data; boundary=----WebKitFormBoundaryX7
    ```

    Si escribes tú la cabecera, falta la marca y el servidor no sabe dónde empieza cada parte. Deja que la ponga el navegador.

Para formularios sin archivos también se puede enviar un `URLSearchParams`, el mismo objeto que usamos en la dirección. El navegador añade su cabecera:

```ts
await pedir("/avisos", {
  method: "POST",
  body: new URLSearchParams({ email: "ana@correo.es" }),
});
```

| La pone { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | `body` { .table-content .table-bg-principal .table-cl-secundario } | `Content-Type` { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| **Tú** | `JSON.stringify(datos)` | `application/json` |
| El navegador | `FormData` | `multipart/form-data; boundary=…` |
| El navegador | `URLSearchParams` | `application/x-www-form-urlencoded` |

!!! example "Práctica guiada · Pedir en varios formatos"

    Con el servidor en marcha, en la consola de FestWeb, con `const URL_API = "http://localhost:3000/api";`:

    1. Pide `/eventos` con `Accept: text/csv` y muestra el resultado de `text()`. ¿Cómo se separan las columnas?
    2. Pide lo mismo con `Accept: image/png`. ¿Qué código responde? ¿Qué formatos ofrece?
    3. Envía un `URLSearchParams` con tu correo a `/avisos` y mira en el panel **Red**, pestaña **Carga útil**, cómo viaja. Mira también el `Content-Type`.
    4. Repite con un `FormData`. Compara el `Content-Type` y localiza el `boundary`.
    5. Envía el `FormData` escribiendo tú `"Content-Type": "multipart/form-data"`. ¿Qué responde el servidor?

!!! salto-pagina-pdf ""

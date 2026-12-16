---

title: UP07 · Consumo de APIs y gestión de datos externos · Archivos, XML y CSV

---

### 7.1. Elegir y subir un archivo

Por seguridad, una página no puede leer los archivos del ordenador por su cuenta. Es la persona quien los elige, con un control de tipo `file`:

```vue
<input
  type="file"
  accept="image/png,image/jpeg,image/webp"
  @change="elegirCartel"
/>
```

Al elegir uno, el control dispara `change` y lo ofrece en `files`, que es una lista, aunque solo se admita uno:

```ts
function elegirCartel(evento: Event): void {
  const campo = evento.target as HTMLInputElement;
  const archivo = campo.files?.[0];

  if (archivo !== undefined) {
    emit("cartel", props.evento.id, archivo);
  }

  campo.value = "";
}
```

Un `File` tiene propiedades útiles para comprobarlo antes de subirlo:

| Propiedad { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Contiene { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `name` | El nombre: `"cartel.png"`. |
| `size` | El tamaño, en bytes. 2 MB son `2 * 1024 * 1024`. |
| `type` | Su tipo MIME: `"image/png"`. |

La última línea vacía el control. Sin ella, elegir dos veces el **mismo** archivo no dispararía `change`, porque el valor no cambia. Molesta, sobre todo, al reintentar después de un fallo.

!!! warning "`accept` solo es una ayuda"

    Filtra lo que aparece en el cuadro de selección, pero la persona puede cambiar el filtro. Y el `type` se deduce de la extensión. Quien comprueba de verdad es el servidor, que responde con un 415 si no es una imagen y con un 413 si ocupa demasiado.

### 7.2. Leer XML

Algunos proveedores no ofrecen JSON. El programa de cada festival llega así:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<programa evento="1">
  <nombre>Festival Mediterránea</nombre>
  <actuacion hora="19:00" escenario="Playa">Apertura de puertas</actuacion>
  <actuacion hora="22:00" escenario="Playa">Marea &amp; Amigos</actuacion>
</programa>
```

Se parece a HTML, pero las etiquetas las inventa cada servicio. El navegador lo convierte en un documento con **`DOMParser`**, y a partir de ahí se recorre con lo que ya sabes del DOM:

```ts
const documento = new DOMParser().parseFromString(xml, "application/xml");

const actuaciones = [...documento.querySelectorAll("actuacion")].map((elemento) => ({
  hora: elemento.getAttribute("hora") ?? "",
  escenario: elemento.getAttribute("escenario") ?? "",
  titulo: elemento.textContent?.trim() ?? "",
}));
```

- `getAttribute()` lee los atributos, y `textContent`, el texto de dentro. El `&amp;` ya aparece como `&`.
- `querySelectorAll()` devuelve una `NodeList`. Se convierte en array con `[...]` para poder usar `map()`.

El resultado es un array de objetos, como el que habría llegado en JSON. El resto de la aplicación **no se entera** de que el origen era XML.

!!! warning "`DOMParser` no avisa de los errores"

    Si el XML está mal escrito, no lanza ningún error: devuelve un documento que contiene un elemento `<parsererror>`. Hay que buscarlo:

    ```ts
    if (documento.querySelector("parsererror") !== null) {
      throw new Error("El programa recibido no es un XML válido.");
    }
    ```

### 7.3. Guardar un archivo en el ordenador

Para guardar el CSV de los eventos, un enlace a la API no basta: un enlace no puede enviar la cabecera `Accept`. Pedimos los datos con `fetch()` y creamos el archivo en el navegador.

`blob()` entrega el contenido como un **`Blob`**, un archivo que está en memoria. Para descargarlo necesita una dirección:

```ts
export const descargar = (contenido: Blob, nombre: string): void => {
  const url = URL.createObjectURL(contenido);      // 1. Dirección temporal.
  const enlace = document.createElement("a");      // 2. Enlace, sin añadirlo a la página.

  enlace.href = url;
  enlace.download = nombre;                        // 3. Guardar, y con qué nombre.
  enlace.click();

  URL.revokeObjectURL(url);                        // 4. Liberar la memoria.
};
```

Es uno de los pocos casos en los que, usando Vue, tiene sentido crear un elemento a mano: no se llega a ver, solo se usa para iniciar la descarga.

`URL.createObjectURL()` también sirve para enseñar una imagen **antes** de subirla: su resultado se puede poner en el `src` de un `<img>`.

### 7.4. Un vistazo al CSV

Un CSV parece el formato más sencillo, pero guarda algunas sorpresas. Mira lo que envía nuestro servidor, aquí con menos columnas:

```text
id;nombre;localidad;precioEntrada
1;Festival Mediterránea;Gandia, Valencia;35
2;Medusa Festival;Cullera, Valencia;49,9
```

- **El separador.** CSV significa «valores separados por comas», pero en España se usa el punto y coma, porque la coma es el separador decimal. Las hojas de cálculo en español esperan ese.
- **Las comillas.** Si un valor contiene el separador, se escribe entre comillas: `"Rock; pop y jazz"`. Por eso `linea.split(";")` **no** es una forma segura de leer cualquier CSV.
- **Los acentos.** Si aparecen como `MÃºsica`, la hoja de cálculo ha supuesto otra codificación. El servidor lo evita añadiendo al principio una marca invisible, el BOM, que indica que es UTF-8.

### 7.5. Cada formato, en su función

Observa cómo queda repartido el trabajo:

| Función { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Petición { .table-content .table-bg-principal .table-cl-secundario } | Lee con { .table-content .table-bg-principal .table-cl-secundario } | Devuelve { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| `cargarEventos()` | `Accept: application/json` | `json()` | `IEvento[]` |
| `subirCartel()` | `FormData` | `json()` | `IEvento` |
| `cargarPrograma()` | `Accept: application/xml` | `text()` y `DOMParser` | `IActuacion[]` |
| `pedirCsv()` | `Accept: text/csv` | `blob()` | `Blob` |

Todas usan `pedir()`, y los componentes solo conocen la última columna. Si mañana el programa llegara en JSON, cambiaría una función y nada más.

!!! example "Práctica guiada · XML y descargas en la consola"

    Con el servidor en marcha:

    1. Pide el programa del evento 1 y guárdalo como texto: `const xml = await (await fetch("http://localhost:3000/api/eventos/1/programa")).text();`.
    2. Conviértelo con `DOMParser` y consulta `documento.querySelector("nombre").textContent`.
    3. Muestra solo las actuaciones del escenario Playa. Pista: en un selector, los atributos van entre corchetes.
    4. Quita el último carácter con `xml.trim().slice(0, -1)` y conviértelo de nuevo. ¿Hay algún error en la consola? Busca `parsererror`.
    5. Crea un archivo: `const b = new Blob(["hola;mundo"], { type: "text/csv" });`. Descárgalo siguiendo los cuatro pasos del apartado 7.3 y ábrelo con una hoja de cálculo.

---

### Resumen de la sesión 3

- JSON es el formato habitual entre navegador y API. XML aparece en servicios antiguos o muy formales, CSV sirve para tablas y `FormData`, para archivos.
- `Content-Type` indica el formato de lo que se envía; `Accept`, el que se quiere recibir. Un 415 rechaza lo primero y un 406, lo segundo.
- Con `FormData` y `URLSearchParams` el navegador pone la cabecera. Con JSON, la pones tú.
- Los archivos los elige la persona y se obtienen de `files`. `accept`, `type` y `size` ayudan, pero quien garantiza es el servidor.
- `DOMParser` convierte un XML en un documento que se consulta como el DOM. Los errores se detectan buscando `parsererror`.
- Un `Blob` es un archivo en memoria. `URL.createObjectURL()` le da una dirección, que se libera con `URL.revokeObjectURL()`.

### Autoevaluación de la sesión 3

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué formato usarías para enviar una reseña con una foto? ¿Por qué no JSON?"

    `FormData`, porque JSON no admite archivos: solo textos, números, booleanos, listas y objetos (apartados 6.1 y 6.4).

??? question "2. Un compañero envía un `FormData` con la cabecera `Content-Type: application/json`. ¿Qué ocurrirá?"

    El servidor intentará leer JSON y no podrá. Además, se pierde el `boundary`. Con `FormData` no se escribe esa cabecera (apartado 6.4).

??? question "3. Recibes un 406. ¿Qué revisas?"

    La cabecera `Accept`: se ha pedido un formato que esa dirección no ofrece (apartado 6.2).

??? question "4. ¿Por qué se vacía el control después de elegir un archivo?"

    Para que elegir otra vez el mismo archivo vuelva a disparar `change`. Hace falta, por ejemplo, para reintentar una subida (apartado 7.1).

??? question "5. `documento.querySelectorAll('actuacion').map(…)` da un error. ¿Por qué?"

    Porque devuelve una `NodeList`, que no tiene `map()`. Se convierte con `[...lista]` o `Array.from()` (apartado 7.2).

??? question "6. Recibes un XML roto y el programa aparece vacío, sin ningún error. ¿Qué falta?"

    Buscar `parsererror`: `DOMParser` no lanza errores (apartado 7.2).

??? question "7. ¿Para qué sirve `URL.revokeObjectURL()`?"

    Para liberar la memoria del archivo. Mientras su dirección exista, el navegador lo conserva (apartado 7.3).

??? question "8. Al abrir un CSV, toda la fila aparece en una sola celda. ¿Cuál es la causa más probable?"

    El separador: el archivo usa comas y la hoja de cálculo espera puntos y comas, o al revés (apartado 7.4).

!!! salto-pagina-pdf ""

---

title: UP06 · Programación asíncrona · Peticiones con fetch

---

`fetch()` es el mecanismo actual para hacer peticiones. Devuelve una promesa, así que todo lo que sabemos de `await` y `try...catch` sirve aquí.

### 10.1. La primera petición

```ts
const respuesta = await fetch("/prueba.json");   // 1. Llega la respuesta.
const datos: unknown = await respuesta.json();   // 2. Se leen sus datos.

console.log(datos);
```

Hay **dos esperas**, y las dos necesitan `await`:

1. `fetch()` se cumple cuando llegan el código de estado y las cabeceras. El contenido puede estar todavía en camino.
2. `json()` espera a que llegue el contenido completo y lo convierte, como `JSON.parse()`. Si el texto no es JSON válido, se rechaza con un `SyntaxError`.

`fetch()` entrega un objeto `Response`. A diferencia de `XMLHttpRequest`, separa en objetos distintos la petición, la respuesta, las cabeceras y la cancelación:

| Objeto { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué representa { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `Request` | La petición. Normalmente no se crea: `fetch()` lo hace con la dirección y las opciones. |
| `Response` | La respuesta. |
| `Headers` | Las cabeceras, de la petición o de la respuesta. |
| `AbortController` y `AbortSignal` | El mando para cancelar y la señal que recibe la petición (apartado 11). |

### 10.2. El objeto `Response`

| Miembro { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Tipo { .table-content .table-bg-principal .table-cl-secundario } | Qué contiene o qué hace { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `status` | Propiedad | El código de estado: `200`, `404`, `500`… |
| `ok` | Propiedad | `true` si el código está entre 200 y 299. |
| `statusText` | Propiedad | El texto del código: `"OK"`, `"Not Found"`. Puede estar vacío. |
| `headers` | Propiedad | Las cabeceras. Se consultan con `headers.get("content-type")`. |
| `url` | Propiedad | La dirección de la que procede la respuesta. |
| `bodyUsed` | Propiedad | `true` si el contenido ya se ha leído. |
| `json()` | Método | Lee el contenido y lo convierte desde JSON. Devuelve una promesa. |
| `text()` | Método | Lee el contenido como texto. Devuelve una promesa. |
| `blob()` | Método | Lee el contenido como archivo: una imagen, un PDF. Devuelve una promesa. |

!!! warning "El contenido solo se puede leer una vez"

    Después de `await respuesta.json()`, otra llamada a `json()` o a `text()` falla, porque el contenido ya se ha consumido. Guarda el resultado en una constante.

### 10.3. Las opciones de la petición

El segundo argumento de `fetch()` es un objeto con opciones. Si no se indica, se hace una petición `GET` sin nada especial:

```ts
const respuesta = await fetch("/datos/eventos.json", {
  headers: { Accept: "application/json" },
  signal: control.signal,
});
```

| Opción { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué sirve { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `method` | El método de la petición. Por defecto, `"GET"`: leer. |
| `headers` | Las cabeceras. `Accept` indica en qué formato queremos la respuesta. |
| `signal` | La señal que permite cancelar la petición (apartado 11.1). |
| `cache` | Si se puede reutilizar una respuesta guardada. `"no-store"` la pide siempre. |
| `body` | El contenido que se envía. Lo usaremos en la UP07. |

### 10.4. `fetch()` no falla con un 404

Este es el error más frecuente con `fetch()`. Si el servidor responde 404 o 500, la promesa **se cumple**: la comunicación ha funcionado, aunque la respuesta sea mala. Solo se rechaza cuando no se ha podido completar la petición.

| Situación { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | ¿Qué hace la promesa de `fetch()`? { .table-content .table-bg-principal .table-cl-secundario } | Cómo se detecta { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Código 200 | Se cumple. | `respuesta.ok` es `true`. |
| Código 404 o 500 | **Se cumple.** | `respuesta.ok` es `false`. |
| Sin conexión o servidor apagado | Se rechaza con un `TypeError`. | `catch`. |
| Petición cancelada | Se rechaza con un `AbortError`. | `catch`, con `error.name`. |

Por eso, después de cada `fetch()` hay que comprobar `ok` y lanzar nosotros el error:

```ts
const respuesta = await fetch(url);

if (!respuesta.ok) {
  throw new Error(`El servidor ha respondido con el código ${respuesta.status}.`);
}
```

### 10.5. Archivos JSON en un proyecto de Vite

Todo lo que hay en la carpeta `public` se publica tal cual, desde la raíz de la web. El archivo `public/datos/eventos.json` se pide como `/datos/eventos.json`, **sin** `public`. Es la misma regla que usamos con las imágenes.

```text
festweb-vue/
├── public/
│   ├── datos/
│   │   ├── eventos.json      → /datos/eventos.json
│   │   └── resenas.json      → /datos/resenas.json
│   └── imagenes/
└── src/
```

¿Qué ventaja tiene sobre `eventosIniciales.ts`? Que los datos dejan de formar parte del programa. Para corregir un precio basta con sustituir el JSON en el servidor, sin volver a compilar.

Recuerda la sintaxis de JSON (UP05, apartado 8.1): propiedades y textos entre comillas dobles, sin comentarios y sin coma final.

!!! warning "Un archivo que no existe y, aun así, un código 200"

    Prueba `(await fetch("/datos/nada.json")).status` en tu proyecto: responde **200**. El servidor de Vite está pensado para aplicaciones de una sola página y, si no encuentra un archivo, envía `index.html`. El fallo aparece después, en `json()`, con un mensaje confuso:

    ```text
    SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON
    ```

    Cuando veas ese `<`, piensa: «esperaba JSON y me han enviado HTML». Revisa la dirección. Para evitarlo, pide expresamente JSON con la cabecera `Accept: application/json`: en ese caso Vite responde con un 404 de verdad.

### 10.6. Una función para todas las peticiones

Reunimos lo anterior en una función que usarán todos los servicios:

```ts
// services/peticiones.ts
export const leerJson = async (url: string): Promise<unknown> => {
  const respuesta = await fetch(url, {
    headers: { Accept: "application/json" },
  });

  if (!respuesta.ok) {
    throw new Error(`El servidor ha respondido con el código ${respuesta.status}.`);
  }

  return respuesta.json();
};
```

Devuelve `unknown`, no `IEvento[]`. Los datos vienen de fuera y TypeScript no puede saber qué contienen, igual que ocurría con `localStorage`. Quien llama los **valida**, con las mismas funciones que ya tenemos:

```ts
// services/catalogo.ts
export const cargarEventos = async (): Promise<IEvento[]> => {
  const datos = await leerJson("/datos/eventos.json");

  if (!Array.isArray(datos)) {
    throw new Error("Los eventos recibidos no tienen el formato esperado.");
  }

  return datos.filter(esEventoValido);
};
```

Cada función tiene una responsabilidad: `leerJson()` sabe de peticiones, `cargarEventos()` sabe qué es un evento y `App.vue` decide qué se muestra.

### 10.7. Comparación con `XMLHttpRequest`

| Aspecto { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | `XMLHttpRequest` { .table-content .table-bg-principal .table-cl-secundario } | `fetch()` { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Resultado | Eventos. | Promesas. |
| Objetos | Uno para todo. | `Response`, `Headers`, `AbortController`… |
| Código de estado | `status`. | `status` y `ok`. |
| Leer JSON | `responseType = "json"` y `response`. | `await respuesta.json()`. |
| Cancelar | `abort()`. | `AbortController`. |
| Progreso de la subida | Evento `progress` de `upload`. | No lo ofrece de forma sencilla. |
| Un 404 | Provoca `load`. | Cumple la promesa. |

En los dos casos, un 404 **no** se trata solo como un fallo: hay que comprobarlo.

!!! nota "Peticiones a otros servidores"

    En esta unidad todas las peticiones van a nuestro propio servidor. Cuando se pide algo a otro dominio, el navegador aplica unas reglas de seguridad llamadas CORS, que pueden bloquear la respuesta. Las veremos en la UP07.

!!! example "Práctica guiada · Explorar una respuesta"

    Con el archivo `public/prueba.json` de la práctica anterior y el proyecto en marcha, usa `await` directamente en la consola:

    1. `const r = await fetch("/prueba.json");` y consulta `r.status`, `r.ok`, `r.headers.get("content-type")` y `r.bodyUsed`.
    2. `const datos = await r.json();`. Consulta otra vez `r.bodyUsed` y vuelve a ejecutar `await r.json()`. Lee el error.
    3. Pide `/nada.json` sin opciones y después con `{ headers: { Accept: "application/json" } }`. Compara `status` y `content-type`.
    4. Elige **Sin conexión** en el panel **Red** y repite la petición. ¿Qué tipo de error aparece? ¿Se ha llegado a crear `r`?
    5. Detén `npm run dev` con la página abierta y haz otra petición. ¿Es el mismo error?

    Borra `public/prueba.json` cuando termines.

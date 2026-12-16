---

title: UP07 · Consumo de APIs y gestión de datos externos · Leer datos de una API

---

### 3.1. La URL base, en un solo sitio

En la UP06 pedíamos `/datos/eventos.json`, en nuestro propio servidor. Ahora los datos están en otra dirección. Si la escribiéramos en cada petición, cambiar de servidor obligaría a revisar todo el código.

La guardamos en una constante y, además, permitimos cambiarla **sin tocar el código**, con una variable de entorno de Vite:

```ts
const URL_API: string = import.meta.env.VITE_URL_API ?? "http://localhost:3000/api";
```

Al publicar la aplicación, bastaría con un archivo `.env.production` que contenga `VITE_URL_API=https://api.festweb.es`. Vite solo entrega al navegador las variables que empiezan por `VITE_`.

!!! danger "Las variables `VITE_` son públicas"

    Su valor queda escrito en el JavaScript que se descarga cualquiera. Sirven para configurar, no para guardar contraseñas ni claves.

### 3.2. Parámetros en la dirección

Para filtrar una colección se añaden parámetros detrás de `?`, separados por `&`:

```text
http://localhost:3000/api/eventos?categoria=Teatro&texto=castell
```

Construir ese texto a mano tiene una trampa. Si alguien busca `rock & roll`, el `&` se interpretaría como el principio de otro parámetro. Hay que **codificar** los caracteres especiales, y eso lo hace `URLSearchParams`:

```ts
const consulta = new URLSearchParams();
consulta.set("texto", "rock & roll");
consulta.set("categoria", "Música");

consulta.toString(); // "texto=rock+%26+roll&categoria=M%C3%BAsica"
```

### 3.3. Conservar la explicación del servidor

En la UP06, `leerJson()` lanzaba un error con el código: «El servidor ha respondido con el código 404». Pero nuestra API explica lo que ha pasado, y sería una lástima perderlo. Además, a veces necesitaremos saber el código o qué campo está mal.

Un `Error` solo guarda un mensaje. Creamos una clase que lo amplía:

```ts
export class ErrorApi extends Error {
  readonly codigo: number;
  readonly campos: Record<string, string>;

  constructor(mensaje: string, codigo: number, campos: Record<string, string> = {}) {
    super(mensaje);
    this.name = "ErrorApi";
    this.codigo = codigo;
    this.campos = campos;
  }
}
```

- `extends Error` y `super(mensaje)` se explicaron en la UP03: es un `Error` con dos datos más. Todo lo que ya funcionaba con `Error`, como `mensajeDeError()`, sigue funcionando.
- `Record<string, string>` describe un objeto cuyas propiedades no conocemos de antemano y cuyos valores son textos.

Para crearlo hay que leer el cuerpo de la respuesta, y puede no ser JSON: un servidor averiado responde a menudo con una página HTML. Por eso la lectura va dentro de un `try`:

```ts
try {
  const datos = await respuesta.json();
  return new ErrorApi(datos.error ?? mensaje, respuesta.status, datos.campos);
} catch {
  return new ErrorApi(mensaje, respuesta.status);
}
```

### 3.4. Una función por la que pasan todas las peticiones

Leer, crear, borrar y subir archivos son peticiones distintas, pero comparten tres cosas: la URL base, la comprobación de `respuesta.ok` y el `ErrorApi`. Las reunimos en `pedir()`:

```ts
export const pedir = async (
  ruta: string,
  opciones: RequestInit = {}
): Promise<Response> => {
  const respuesta = await fetch(`${URL_API}${ruta}`, opciones);

  if (!respuesta.ok) {
    throw await crearErrorApi(respuesta);
  }

  return respuesta;
};
```

`RequestInit` es el tipo de las opciones de `fetch()`. La función devuelve la respuesta **sin leer**: quien la llama sabe si espera JSON, texto o un archivo.

Fíjate en `throw await`: `crearErrorApi()` es asíncrona, así que devuelve una promesa. Sin `await` lanzaríamos la promesa, no el error.

### 3.5. CORS

FestWeb se abre en `http://localhost:5173` y la API está en `http://localhost:3000`. Cambia el puerto, así que son **orígenes distintos** (UP01, apartado 5.5). Por seguridad, el navegador no deja que una página lea las respuestas de otro origen, salvo que ese origen lo autorice.

La autorización viaja en una cabecera de la respuesta:

```text
Access-Control-Allow-Origin: http://localhost:5173
```

```mermaid
sequenceDiagram
  participant F as FestWeb (5173)
  participant N as Navegador
  participant A as API (3000)
  F->>N: fetch("http://localhost:3000/…")
  N->>A: GET, con Origin: http://localhost:5173
  A-->>N: 200 y los datos
  alt La respuesta autoriza el origen
    N-->>F: Entrega la respuesta
  else No lo autoriza
    N-->>F: TypeError
  end
```

Si falta la cabecera, la consola muestra un error como este:

```text
Access to fetch at 'http://localhost:3000/…' from origin 'http://localhost:5173'
has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present…
```

Hay tres ideas que conviene tener claras:

- **Quien bloquea es el navegador.** El servidor ha podido responder con un 200. Por eso la misma dirección funciona al escribirla en la barra.
- **Se arregla en el servidor.** Ninguna opción de `fetch()` lo evita. Si la API no es tuya, tendrás que pedirlo o usar un servidor propio de intermediario.
- **Para nuestro código es un `TypeError`**, igual que si no hubiera red. El motivo solo se ve en la consola.

!!! warning "Una falsa solución"

    En los foros verás la opción `mode: "no-cors"`. Hace desaparecer el error, pero también los datos: la respuesta llega vacía y sin código de estado.

### 3.6. Actualizar sin molestar

La primera carga muestra «Cargando los eventos…» porque no hay otra cosa que enseñar. Una **actualización** es distinta: ya hay datos en pantalla, quizá de hace un minuto, y siguen siendo útiles.

| Situación { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Primera carga { .table-content .table-bg-principal .table-cl-secundario } | Actualización { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Mientras se espera | Aviso de carga | Se siguen viendo los datos anteriores |
| Si va bien | Aparece el catálogo | Cambia solo lo que ha cambiado |
| Si falla | Error y **Reintentar** | Se conservan los datos y se avisa con discreción |

Con Vue, basta con asignar la lista nueva:

```ts
eventos.value = await cargarEventos();
```

Vue compara lo que había con lo que hay y modifica en el DOM **únicamente** lo distinto. La `:key` de cada tarjeta le permite reconocerlas. Si alguien tenía el cursor en el buscador, ahí sigue.

!!! example "Práctica guiada · CORS y parámetros"

    Con FestWeb y el servidor en marcha, en la consola de FestWeb:

    1. Ejecuta `(await fetch("http://localhost:3000/api/eventos")).status`. Busca en el panel **Red** la cabecera `Access-Control-Allow-Origin` de la respuesta.
    2. Repite con `http://localhost:3000/sin-cors/eventos`, una dirección preparada para fallar. Lee el error de la consola.
    3. Abre esa misma dirección en una pestaña nueva. ¿Por qué ahora sí se ven los datos?
    4. Crea un `URLSearchParams` con tu búsqueda favorita, que tenga acentos y un `&`, y muestra su `toString()`.
    5. Pide `/api/eventos/99` y lee el cuerpo con `json()`. ¿Qué propiedad contiene la explicación?

---

### Resumen de la sesión 1

- Una API web ofrece operaciones a través de HTTP. En el estilo REST, la dirección nombra el **recurso** y el método indica la **acción**: `GET`, `POST`, `PUT`, `PATCH` o `DELETE`.
- Los códigos 2xx indican que ha ido bien; los 4xx, que hay que corregir la petición; los 5xx, que el problema está en el servidor.
- La URL base se escribe una vez. Los parámetros se construyen con `URLSearchParams`, que codifica los caracteres especiales.
- `ErrorApi` conserva el mensaje, el código y los errores de cada campo. `pedir()` reúne lo que comparten todas las peticiones.
- CORS: el navegador solo entrega la respuesta de otro origen si ese servidor lo autoriza con `Access-Control-Allow-Origin`. Se resuelve en el servidor.
- Una actualización conserva los datos que ya se ven, también si falla.

### Autoevaluación de la sesión 1

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué petición harías para cambiar solo la fecha del evento 6? ¿Y para ver las reseñas del evento 2?"

    `PATCH /api/eventos/6`, con la fecha nueva, y `GET /api/resenas?eventoId=2` (apartados 2.2 y 2.3).

??? question "2. Una API tiene la dirección `GET /api/eventos/4/borrar`. ¿Qué dos problemas tiene?"

    La dirección contiene un verbo y, sobre todo, un `GET` modifica datos. Debería ser `DELETE /api/eventos/4` (apartado 2.3).

??? question "3. Recibes un 400 y vuelves a enviar lo mismo. ¿Qué ocurrirá? ¿Y con un 503?"

    Con el 400, lo mismo: hay que corregir los datos. Con el 503 puede funcionar, porque el problema es temporal (apartado 2.4).

??? question "4. ¿Por qué `ErrorApi` extiende `Error` en lugar de ser una clase independiente?"

    Para que todo lo que ya sabe tratar un `Error` siga funcionando: `instanceof Error`, `message` y la traza de la consola (apartado 3.3).

??? question "5. Sale un error de CORS, pero en el panel Red la respuesta tiene un 200. ¿Cómo es posible?"

    El servidor ha respondido. Es el navegador quien no entrega la respuesta al código, porque no está autorizado ese origen (apartado 3.5).

??? question "6. ¿Qué ocurre si escribes `throw crearErrorApi(respuesta)`, sin `await`?"

    Se lanza una promesa en lugar de un error. `error instanceof Error` sería `false` y se mostraría «Se ha producido un error desconocido» (apartado 3.4).

??? question "7. Al actualizar el catálogo pones `eventos.value = []` antes de pedir los datos. ¿Qué ve la persona usuaria? ¿Y si la petición falla?"

    El catálogo desaparece un momento y, si falla, ya no vuelve. Los datos anteriores se conservan hasta tener los nuevos (apartado 3.6).

!!! salto-pagina-pdf ""

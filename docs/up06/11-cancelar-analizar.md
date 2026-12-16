---

title: UP06 · Programación asíncrona · Cancelar y analizar peticiones

---

Una petición que ya no interesa gasta datos y batería, y puede dar problemas si responde cuando nadie la espera. En este apartado aprenderemos a cancelarla y a observar lo que ocurre en la red.

### 11.1. `AbortController`

Para cancelar un `fetch()` intervienen dos objetos: un **controlador**, que es el mando, y su **señal**, que es lo que recibe la petición.

```ts
const control = new AbortController();

const respuesta = await fetch("/datos/eventos.json", { signal: control.signal });

// Desde otro lugar, por ejemplo al pulsar un botón:
control.abort();
```

| Miembro { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué es { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `control.signal` | La señal (`AbortSignal`) que se pasa a `fetch()`. |
| `control.abort()` | Cancela todo lo que esté usando esa señal. |
| `control.abort(motivo)` | Lo cancela e indica por qué. |
| `signal.aborted` | `true` si ya se ha cancelado. |
| `signal.reason` | El motivo. |

Al cancelar, la promesa de `fetch()` se **rechaza**:

- Con `abort()`, el error tiene la propiedad `name` igual a `"AbortError"`.
- Con `abort(motivo)`, el error es exactamente el motivo que hemos enviado.

Cancelar no es un fallo, así que normalmente merece un mensaje distinto, o ninguno:

```ts
catch (error) {
  if (error instanceof Error && error.name === "AbortError") {
    mensaje.value = "La carga se ha cancelado.";
    return;
  }
  // … el resto de errores …
}
```

Ten en cuenta tres detalles:

- Una señal sirve para **varias** peticiones: una sola llamada a `abort()` las cancela todas.
- Un controlador usado **no se puede reutilizar**. Crea uno nuevo para cada intento.
- La señal tiene que llegar hasta `fetch()`. Si hay funciones intermedias, deben recibirla y pasarla: `cargarCatalogo(signal)` → `cargarEventos(signal)` → `leerJson(url, signal)` → `fetch(url, { signal })`.

### 11.2. Un límite de tiempo

`fetch()` no se rinde pronto: con un servidor que no contesta puede esperar minutos. Es mejor decidir nosotros cuánto es razonable. Basta con combinar un temporizador y un controlador:

```ts
const control = new AbortController();

const temporizador = setTimeout(() => {
  control.abort(new Error("La carga ha tardado demasiado."));
}, 8000);

try {
  const datos = await leerJson("/datos/eventos.json", control.signal);
  // …
} catch (error) {
  mensaje.value = mensajeDeError(error);   // "La carga ha tardado demasiado."
} finally {
  clearTimeout(temporizador);              // Haya ido bien o mal, el límite ya no hace falta.
}
```

El `clearTimeout()` de `finally` es importante: sin él, el temporizador seguiría en marcha después de terminar la carga.

Si solo se necesita el límite, sin botón para cancelar, existe una versión abreviada: `fetch(url, { signal: AbortSignal.timeout(8000) })`. En ese caso, el `name` del error es `"TimeoutError"`.

### 11.3. Respuestas que llegan tarde

Alguien consulta las entradas del Medusa Festival y, sin esperar, las de Jazz al Port:

```mermaid
sequenceDiagram
  participant U as Persona usuaria
  participant P as FestWeb
  participant S as Servidor
  U->>P: Consultar Medusa
  P->>S: Petición A (Medusa)
  U->>P: Consultar Jazz
  P->>S: Petición B (Jazz)
  S-->>P: Respuesta B
  Note over P: Muestra Jazz ✔
  S-->>P: Respuesta A (con retraso)
  Note over P: Muestra Medusa ✖
```

El panel dice «Jazz al Port» y muestra las entradas del Medusa. Es una **condición de carrera**: el resultado depende de qué respuesta llegue antes. Es un fallo difícil de encontrar, porque con una conexión rápida casi nunca ocurre.

La solución es cancelar la petición anterior antes de hacer la nueva. Y, si la anterior termina con un error por haberla cancelado, ignorarlo:

```ts
let controlConsulta: AbortController | null = null;

async function consultar(eventoId: number): Promise<void> {
  controlConsulta?.abort();                  // 1. Cancela la anterior, si la hay.

  const control = new AbortController();     // 2. Crea el control de esta consulta.
  controlConsulta = control;

  try {
    entradas.value = await pedirEntradas(eventoId, control.signal);
  } catch (error) {
    if (control !== controlConsulta) {       // 3. Ya hay otra consulta en marcha:
      return;                                //    este error no interesa.
    }
    mensaje.value = mensajeDeError(error);
  }
}
```

La constante `control` pertenece a **esta** llamada; `controlConsulta`, a la última. Si son distintas, es que se ha iniciado otra consulta después.

### 11.4. Al desmontar el componente

Si un componente hace peticiones y desaparece de la página antes de que terminen, hay que cancelarlas. Vue ejecuta la función registrada en **`onUnmounted()`** cuando el componente se retira, igual que `onMounted()` cuando aparece:

```ts
import { onUnmounted } from "vue";

onUnmounted(() => controlConsulta?.abort());
```

La misma regla vale para todo lo que sigue en marcha por su cuenta: un `setInterval()` que se crea en `onMounted()` se detiene en `onUnmounted()`.

### 11.5. El panel **Red**

El panel **Red** (*Network*) de las DevTools registra cada petición. Para ver solo las de nuestro código, activa el filtro **Fetch/XHR**. Al pulsar sobre una:

| Pestaña { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué muestra { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| **Encabezados** | Dirección, método, código de estado y cabeceras de la petición y de la respuesta. |
| **Vista previa** | Los datos, ordenados y desplegables. |
| **Respuesta** | El contenido tal como ha llegado. |
| **Iniciador** | Qué línea de nuestro código ha hecho la petición. |
| **Tiempo** | Cuánto ha durado cada fase. |

Dos herramientas del mismo panel son imprescindibles para probar una carga:

- **Limitación de la red.** La lista **Sin limitación** permite simular una conexión lenta, como **3G**, o **Sin conexión**. En nuestro ordenador las peticiones tardan pocos milisegundos, y sin limitarlas nunca veríamos el aviso de carga.
- **Inhabilitar caché.** Con la casilla activada, el navegador pide siempre los archivos en lugar de usar una copia guardada.

Las peticiones canceladas aparecen con el estado **(cancelado)**. Verlo ahí es la prueba de que la señal ha llegado hasta `fetch()`.

!!! example "Práctica guiada · Cancelar y observar"

    Haz esta práctica después de la A06.04, o con cualquier archivo JSON en `public`.

    1. En el panel **Red**, activa **Fetch/XHR** y elige **3G**.
    2. En la consola, prepara una petición que se pueda cancelar:

        ```js
        const control = new AbortController();
        fetch("/datos/eventos.json", { signal: control.signal })
          .then((r) => console.log("Código", r.status))
          .catch((e) => console.log(e.name, "·", e.message));
        ```

    3. Antes de que termine, ejecuta `control.abort()`. Comprueba el mensaje y el estado de la petición en el panel.
    4. Repite con `control.abort(new Error("Me he cansado"))`. ¿Qué cambia? Recuerda crear otro controlador.
    5. Vuelve a ejecutar la petición con el controlador que ya habías usado. ¿Llega a salir?

---

### Resumen de la sesión 4

- El navegador ofrece varios mecanismos: `fetch()` y `XMLHttpRequest` para una petición y su respuesta, Server-Sent Events cuando solo avisa el servidor y WebSocket cuando hablan los dos.
- `XMLHttpRequest` reúne todo en un objeto: `open()`, `responseType`, eventos `load` y `error`, `send()`, `status` y `response`.
- `fetch()` devuelve una promesa de un objeto `Response`. Hay dos esperas: la respuesta y su contenido, con `json()`, que solo se puede leer una vez.
- Un 404 o un 500 **no** rechazan la promesa: se comprueba `respuesta.ok`. Sin conexión, se rechaza con un `TypeError`.
- Los archivos de `public` se piden desde la raíz. Con `Accept: application/json`, Vite responde 404 si no existen, en lugar de enviar `index.html`.
- Los datos recibidos son `unknown` y se validan antes de usarlos.
- `AbortController` cancela peticiones: con un botón, con un límite de tiempo, al hacer una consulta nueva o en `onUnmounted()`.
- En el panel **Red** se comprueban la dirección, el código, los datos y las cancelaciones, y se simulan conexiones lentas.

### Autoevaluación de la sesión 4

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué mecanismo elegirías para un chat entre asistentes a un festival? ¿Y para cargar el catálogo?"

    Para el chat, WebSocket: la conexión queda abierta y todos envían cuando quieren. Para el catálogo, `fetch()`: una petición y una respuesta (apartado 9.2).

??? question "2. Ordena los pasos de una petición con `XMLHttpRequest`: `send()`, crear el objeto, registrar `load`, `open()`."

    Crear el objeto, `open()`, registrar `load` y `send()` (apartado 9.3).

??? question "3. ¿Por qué hay dos `await` en una petición con `fetch()`?"

    El primero espera el código de estado y las cabeceras; el segundo, a que llegue el contenido completo y se convierta desde JSON (apartado 10.1).

??? question "4. El servidor responde 500. ¿Se ejecuta el `catch` que rodea a `fetch()`?"

    Por sí solo, no: la promesa se cumple. Hay que comprobar `respuesta.ok` y lanzar un error con `throw` (apartado 10.4).

??? question "5. En la consola aparece `Unexpected token '<'`. ¿Qué ha pasado probablemente?"

    Que se esperaba JSON y ha llegado HTML, casi siempre porque la dirección está mal escrita y el servidor ha enviado `index.html` (apartado 10.5).

??? question "6. ¿Por qué `leerJson()` devuelve `Promise<unknown>` y no `Promise<IEvento[]>`?"

    Porque los datos vienen de fuera y TypeScript no puede garantizar qué contienen. Se validan con `Array.isArray()` y `esEventoValido()` antes de tratarlos como eventos (apartado 10.6).

??? question "7. Se cancela una carga, se pulsa «Reintentar» y falla al instante. ¿Qué error hay en el código?"

    Se está reutilizando un `AbortController` ya cancelado. Hay que crear uno nuevo en cada intento (apartado 11.1).

??? question "8. ¿Para qué sirve `clearTimeout()` en el bloque `finally` de una petición con límite de tiempo?"

    Para anular el límite cuando la petición ya ha terminado, bien o mal. Si no, el temporizador seguiría en marcha y abortaría un controlador que ya no se usa (apartado 11.2).

??? question "9. Al consultar dos eventos muy seguidos, a veces se muestran los datos del primero. ¿Cómo se llama el problema y cómo se evita?"

    Es una condición de carrera: la primera respuesta llega después de la segunda. Se evita cancelando la petición anterior antes de hacer la nueva (apartado 11.3).

??? question "10. ¿Cómo compruebas en las DevTools que el botón «Cancelar» cancela de verdad la petición?"

    Limitando la velocidad en el panel **Red** para que dé tiempo a pulsarlo y comprobando que la petición aparece como cancelada (apartado 11.5).

!!! salto-pagina-pdf ""

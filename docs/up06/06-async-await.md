---

title: UP06 · Programación asíncrona · async y await

---

!!! abstract "Sesión 3 · async y await"

    **Apartados:** 6. async y await · 7. Estados de carga en Vue · 8. Varias tareas a la vez

    **Al terminar la sesión serás capaz de:**

    - Escribir funciones asíncronas con `async` y `await`.
    - Gestionar sus errores con `try...catch` y `finally`.
    - Detectar los errores más habituales, como olvidar un `await`.
    - Mostrar en Vue los estados de una carga y permitir que se reintente.
    - Decidir si varias tareas se hacen una detrás de otra o a la vez.

    **Actividad de la sesión:** A06.03. El catálogo que carga.

Las promesas ordenan el código asíncrono, pero seguimos escribiendo callbacks. `async` y `await` permiten escribirlo **como si fuera síncrono**, de arriba abajo, sin bloquear la página. No sustituyen a las promesas: son otra forma de usarlas.

### 6.1. Funciones `async`

La palabra `async` delante de una función cambia dos cosas:

- Dentro de ella se puede usar `await`.
- La función devuelve **siempre una promesa**.

```ts
async function contarEventos(): Promise<number> {
  return 8;
}

const contarFestivales = async (): Promise<number> => {
  return 2;
};

console.log(contarEventos());   // Promise { 8 }, no el número 8.
```

Lo que se devuelve con `return` es el valor con el que se cumple la promesa. Si dentro se lanza un error, la promesa se rechaza. Por eso el tipo de retorno de una función `async` es siempre `Promise<…>`.

### 6.2. Esperar con `await`

`await` se escribe delante de una promesa. **Detiene la función** hasta que la promesa termina y entrega su valor:

```ts
async function mostrarTotal(): Promise<void> {
  const eventos = await cargarEventos();   // IEvento[], no una promesa.
  console.log(`Han llegado ${eventos.length} eventos`);
}
```

Compara con la versión del apartado 4.2: ha desaparecido el callback, y `eventos` es una constante normal que se puede usar en las líneas siguientes.

`await` solo puede escribirse dentro de una función `async` o en el nivel superior de un módulo. En otro sitio es un error de sintaxis.

### 6.3. Gestionar los errores

Si la promesa se rechaza, `await` **lanza el error** en esa línea. Podemos capturarlo con el `try...catch` que ya conocemos (UP05, apartado 9.4):

```ts
async function iniciarCatalogo(): Promise<void> {
  try {
    const datos = await cargarEventos();
    eventos.value = datos;
  } catch (error) {
    mensaje.value = mensajeDeError(error);
  } finally {
    cargando.value = false;
  }
}
```

| Con promesas { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Con `async` y `await` { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `.then((datos) => { … })` | Las líneas que siguen al `await`, dentro de `try`. |
| `.catch((error) => { … })` | `catch (error) { … }` |
| `.finally(() => { … })` | `finally { … }` |

En `catch`, `error` es de tipo `unknown`. Como vamos a necesitar su mensaje en varios sitios, conviene una función pequeña que lo resuelva:

```ts
// utils/errores.ts
export const mensajeDeError = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }

  return "Se ha producido un error desconocido.";
};
```

!!! nota "¿Dónde se captura el error?"

    Captúralo donde puedas **hacer algo** con él. `cargarEventos()` no sabe cómo avisar a la persona usuaria, así que deja pasar el error. `App.vue`, que controla lo que se ve, lo captura y muestra el mensaje. Un `catch` vacío, o uno que solo escribe en la consola, oculta el problema.

### 6.4. De `then()` a `await`

Para convertir una cadena, cada `then()` se transforma en una línea con `await`:

Con `then()`:

```ts
function comprobarJazz(): void {
  buscarEvento("Jazz al Port")
    .then((evento) => consultarEntradas(evento.id))
    .then((entradas) => console.log(`Quedan ${entradas}`))
    .catch((error: unknown) => console.error(mensajeDeError(error)));
}
```

Con `await`:

```ts
async function comprobarJazz(): Promise<void> {
  try {
    const evento = await buscarEvento("Jazz al Port");
    const entradas = await consultarEntradas(evento.id);
    console.log(`Quedan ${entradas}`);
  } catch (error) {
    console.error(mensajeDeError(error));
  }
}
```

Las dos versiones hacen lo mismo. La segunda suele leerse mejor, sobre todo si un paso necesita los resultados de varios anteriores, si hay condiciones o si hay bucles. `then()` y `catch()` siguen siendo cómodos para casos de una línea, como `cargarResenas().catch(() => [])`.

### 6.5. Qué espera y qué no

`await` detiene **solo la función** en la que está. El resto del programa continúa:

```ts
async function cargar(): Promise<void> {
  console.log("2. pidiendo");
  await esperar(1000);
  console.log("4. recibido");
}

console.log("1. inicio");
cargar();
console.log("3. fin");
```

La función se ejecuta con normalidad hasta su primer `await`. En ese momento devuelve una promesa pendiente y el hilo queda libre: por eso «fin» aparece antes que «recibido» y la página no se bloquea.

Si quien llama también quiere esperar, necesita su propio `await`: `await cargar();`.

### 6.6. Errores habituales

**Olvidar `await`.** La variable contiene una promesa:

```ts
const eventos = cargarEventos();
console.log(eventos.length);
// Error de TypeScript: Property 'length' does not exist on type 'Promise<IEvento[]>'.
```

Más peligroso es en una condición, porque una promesa es un objeto y siempre cuenta como verdadera:

```ts
if (hayEntradas(evento.id)) { … }          // Siempre se cumple.
if (await hayEntradas(evento.id)) { … }    // Correcto.
```

**`try` sin `await`.** El bloque termina antes de que la promesa se rechace, y el error no se captura:

```ts
try {
  cargarEventos();          // Falta await: el catch no se ejecutará.
} catch (error) { … }
```

**`forEach()` con un callback `async`.** `forEach()` no espera a nadie:

```ts
eventos.forEach(async (evento) => {
  await consultarEntradas(evento.id);
});
console.log("Terminado");   // Aparece antes de que termine ninguna consulta.
```

Para ir de una en una, un bucle `for...of` sí respeta el `await`:

```ts
for (const evento of eventos) {
  const entradas = await consultarEntradas(evento.id);
  console.log(`${evento.nombre}: ${entradas}`);
}
console.log("Terminado");   // Ahora sí.
```

Si las consultas no dependen unas de otras, es mejor hacerlas a la vez (apartado 8).

!!! example "Práctica guiada · Con y sin await"

    En la consola, copia sin tipos `esperar()` (apartado 5.1) y esta función:

    ```js
    const consultarEntradas = async (id) => {
      await esperar(1000);
      if (id > 8) { throw new Error("El evento no existe"); }
      return id * 100;
    };
    ```

    1. Escribe `const a = consultarEntradas(2);` y después `a`. ¿Qué contiene? Repítelo con `const b = await consultarEntradas(2);`. La consola permite usar `await` directamente.
    2. Escribe una función `async` que muestre «Consultando…», las entradas del evento 2 y «Fin».
    3. Pruébala con el evento 99. Añade `try...catch` para que muestre el mensaje del error.
    4. Quita el `await` que hay dentro de `try` y repite con el evento 99. ¿Dónde aparece el error ahora?

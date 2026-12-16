---

title: UP06 · Programación asíncrona · Crear promesas

---

La mayoría de las promesas que usaremos nos las darán hechas: `fetch()`, por ejemplo, devuelve una. Pero a veces hay que crearlas, sobre todo para convertir en promesa una operación que funciona con callbacks, como un temporizador.

### 5.1. `new Promise()`

El constructor `Promise` recibe una función con un parámetro, `resolve`, que es otra función: al llamarla, la promesa se cumple.

```ts
export const esperar = (ms: number): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};
```

Paso a paso:

1. `esperar(2000)` crea la promesa y la devuelve **inmediatamente**, en estado pendiente.
2. El temporizador queda en marcha.
3. A los dos segundos se ejecuta `resolve()` y la promesa se cumple.

Con ella, una espera se escribe así:

```ts
esperar(2000).then(() => console.log("Han pasado dos segundos"));
```

!!! warning "`setTimeout(resolve, ms)`, sin paréntesis"

    Con `setTimeout(resolve(), ms)` la promesa se cumple al instante: los paréntesis ejecutan `resolve` en lugar de enviarla (apartado 3.1).

### 5.2. Cumplir o rechazar

La función que recibe `Promise` puede tener un segundo parámetro, `reject`, que rechaza la promesa:

```ts
const comprarEntradas = (cantidad: number): Promise<string> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (cantidad > 4) {
        reject(new Error("No se pueden comprar más de 4 entradas."));
        return;
      }

      resolve(`Compra confirmada: ${cantidad} entradas`);
    }, 1000);
  });
};
```

Tres reglas al crear promesas:

- Todos los caminos deben terminar en `resolve()` o en `reject()`. Si uno no lo hace, la promesa se queda **pendiente para siempre** y quien espera no se entera.
- `reject()` no detiene la función, igual que `resolve()`. Si hay más código detrás, añade un `return`.
- Se rechaza siempre con un objeto `Error`, no con un texto: incluye el mensaje y la traza que ayuda a depurar.

### 5.3. Simular un servidor

Antes de usar un servidor de verdad conviene tener uno de mentira, que tarde y que falle cuando queramos. Si ya tenemos `esperar()`, no hace falta otro `new Promise()`: basta con encadenar.

```ts
const simularPeticion = <T>(datos: T, ms: number): Promise<T> => {
  return esperar(ms).then(() => {
    if (!navigator.onLine) {
      throw new Error("No hay conexión con el servidor.");
    }

    return datos;
  });
};
```

Aparecen dos novedades:

- **`navigator.onLine`** es una propiedad del navegador que vale `false` cuando no hay conexión. Las DevTools permiten simularlo: panel **Red** › lista de limitación (**Sin limitación**) › **Sin conexión**. Así podremos provocar el fallo cuando queramos.
- **`<T>`** es un **parámetro de tipo**: un nombre para un tipo que se decidirá al llamar a la función. Si enviamos un `IEvento[]`, `T` es `IEvento[]` y la función devuelve `Promise<IEvento[]>`; si enviamos un texto, devuelve `Promise<string>`. Es lo que hay detrás de `Promise<…>`, `ref<…>()` y `Array<…>`.

Dentro de `then()`, `throw` rechaza la promesa y `return` la cumple. No hay que llamar a `resolve` ni a `reject`.

!!! tip "No envuelvas una promesa en otra"

    Si una función ya devuelve una promesa, encadena con `then()`. Escribir `new Promise((resolve) => { otraPromesa.then(resolve); })` es más largo y, además, pierde los errores de `otraPromesa`.

### 5.4. Las promesas tienen prioridad

Los callbacks de las promesas no van a la misma cola que los temporizadores. Van a una cola propia, la de **microtareas**, que se vacía por completo antes de pasar a la siguiente tarea:

```ts
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
```

```text
A
D
C
B
```

El orden es siempre este:

1. Todo el código síncrono (`A`, `D`).
2. Las microtareas: los callbacks de las promesas ya terminadas (`C`).
3. La siguiente tarea de la cola: temporizadores, clics… (`B`).

Aunque una promesa ya esté cumplida, su callback **nunca** se ejecuta en el momento: siempre espera a que acabe el código síncrono.

!!! example "Práctica guiada · Crear y provocar fallos"

    1. En la consola, escribe `esperar()` sin los tipos y comprueba con `esperar(1500).then(() => console.log("ya"))` que tarda lo que debe.
    2. Escribe `simularPeticion()` sin tipos y ejecuta:

        ```js
        simularPeticion(["Jazz al Port"], 3000)
          .then((datos) => console.log(datos))
          .catch((error) => console.log("Fallo:", error.message));
        ```

    3. Vuelve a ejecutarlo y, antes de que pasen los tres segundos, elige **Sin conexión** en el panel **Red**. ¿Qué ocurre? Recupera después la conexión.
    4. Cambia `throw new Error(…)` por `return new Error(…)` y repite el paso 3. ¿Por qué ahora se ejecuta `then()`?
    5. Crea una promesa que no termina nunca: `new Promise(() => {}).then(() => console.log("fin"))`. ¿Aparece algún error? ¿Qué vería quien usa la aplicación?

---

### Resumen de la sesión 2

- Una **promesa** representa un resultado futuro. Está **pendiente** hasta que se **cumple**, con un valor, o se **rechaza**, con un motivo. Solo cambia de estado una vez.
- `then()` recibe el valor, `catch()` el motivo del fallo y `finally()` se ejecuta siempre.
- Cada método devuelve otra promesa. Lo que devuelve un callback pasa al siguiente; si devuelve una promesa, la cadena espera; si lanza un error, va al primer `catch()`.
- `Uncaught (in promise)` en la consola significa que falta un `catch()`.
- `new Promise((resolve, reject) => { … })` convierte en promesa una operación con callbacks. Todos los caminos deben terminar en `resolve()` o `reject()`.
- El orden es: código síncrono, microtareas (promesas) y tareas (temporizadores, eventos).

### Autoevaluación de la sesión 2

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué tres estados puede tener una promesa? ¿Puede pasar de cumplida a rechazada?"

    Pendiente, cumplida y rechazada. No: cambia de estado una sola vez, y ya no vuelve a cambiar (apartado 4.1).

??? question "2. `const eventos = cargarEventos(); console.log(eventos.length);` muestra `undefined`. ¿Por qué?"

    `cargarEventos()` devuelve una promesa, y una promesa no tiene `length`. Los eventos se reciben en el callback de `then()` (apartados 4.1 y 4.2).

??? question "3. ¿Qué diferencia hay entre escribir `cargando.value = false` en `then()` o en `finally()`?"

    En `then()` solo se ejecuta si la promesa se cumple: si falla, el aviso de carga no se retiraría nunca. En `finally()` se ejecuta en los dos casos (apartado 4.3).

??? question "4. ¿Qué muestra `Promise.resolve(5).then((n) => { n + 1; }).then((n) => console.log(n))`?"

    `undefined`. La primera función flecha tiene llaves y no tiene `return`, así que no devuelve nada (apartado 4.4).

??? question "5. Una cadena tiene tres `then()` y un `catch()` al final. Falla el primero. ¿Qué se ejecuta?"

    El `catch()`. Los otros dos `then()` se saltan. Si hubiera un `finally()`, también se ejecutaría (apartados 4.3 y 4.4).

??? question "6. ¿Qué indica en la consola el mensaje `Uncaught (in promise) Error: …`?"

    Que una promesa se ha rechazado y nadie ha gestionado el error. Falta un `catch()` en esa cadena (apartado 4.3).

??? question "7. Escribe de memoria `esperar(ms)`, que devuelve una promesa que se cumple pasados `ms` milisegundos."

    `const esperar = (ms: number): Promise<void> => new Promise((resolve) => { setTimeout(resolve, ms); });` (apartado 5.1).

??? question "8. En una función con `new Promise()`, hay un `if` que llama a `resolve()` y no hay `else`. ¿Qué riesgo tiene?"

    Si la condición no se cumple, la promesa queda pendiente para siempre: no se ejecuta ni `then()` ni `catch()` ni `finally()`, y no aparece ningún error (apartado 5.2).

??? question "9. Ordena los mensajes: `setTimeout(() => console.log("T"), 0); Promise.resolve().then(() => console.log("P")); console.log("S");`"

    `S`, `P`, `T`. Primero el código síncrono, después las microtareas de las promesas y, por último, el temporizador (apartado 5.4).

!!! salto-pagina-pdf ""

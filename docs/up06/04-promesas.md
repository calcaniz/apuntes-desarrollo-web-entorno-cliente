---

title: UP06 · Programación asíncrona · Usar promesas

---

!!! abstract "Sesión 2 · Promesas"

    **Apartados:** 4. Usar promesas · 5. Crear promesas

    **Al terminar la sesión serás capaz de:**

    - Explicar los estados de una promesa.
    - Recibir el resultado de una promesa con `then()`, `catch()` y `finally()`.
    - Encadenar operaciones asíncronas sin anidar callbacks.
    - Crear promesas que se cumplen o se rechazan.
    - Predecir el orden entre promesas y temporizadores.

    **Actividad de la sesión:** A06.02. Una carga con promesas.

Cuando pides algo en la barra de un festival, te dan un aparato que vibrará cuando esté listo. No es tu comida, pero **representa** a tu comida: puedes sentarte y seguir hablando. Al rato, el aparato vibra o alguien te dice que se ha acabado. Una **promesa** es ese aparato.

### 4.1. Qué es una promesa

Una **promesa** (`Promise`) es un objeto que representa el resultado de una operación que todavía no ha terminado. Siempre está en uno de estos tres estados:

| Estado { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | En inglés { .table-content .table-bg-principal .table-cl-secundario } | Qué significa { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Pendiente { .table-cl-secundario .table-text-bold } | *pending* | La operación sigue en marcha. |
| Cumplida { .table-cl-secundario .table-text-bold } | *fulfilled* | Ha terminado bien y tiene un **valor**. |
| Rechazada { .table-cl-secundario .table-text-bold } | *rejected* | Ha fallado y tiene un **motivo**, normalmente un `Error`. |

```mermaid
stateDiagram-v2
  direction LR
  [*] --> Pendiente
  Pendiente --> Cumplida: resolve(valor)
  Pendiente --> Rechazada: reject(motivo)
```

El estado cambia **una sola vez**. Una promesa cumplida no puede rechazarse después, ni cumplirse otra vez con un valor distinto.

En TypeScript, el tipo indica qué valor entregará. `Promise<IEvento[]>` es «una promesa de un array de eventos», y `Promise<void>`, una promesa que avisa de que algo ha terminado, sin entregar ningún valor.

Supongamos que ya existe una función que pide los eventos y devuelve una promesa. Más adelante la escribiremos:

```ts
const promesa = cargarEventos();   // Promise<IEvento[]>
console.log(promesa);              // Promise { <pending> }
```

!!! warning "Una promesa no es su resultado"

    `promesa` **no** contiene los eventos, aunque hayan llegado ya. `promesa.length` es `undefined` y `promesa.map()` es un error. El valor solo se obtiene con `then()` o con `await` (sesión 3).

### 4.2. Recibir el valor: `then()`

`then()` registra la función que se ejecutará cuando la promesa se cumpla. Esa función recibe el valor:

```ts
console.log("Pidiendo los eventos…");

cargarEventos().then((eventos) => {
  console.log(`Han llegado ${eventos.length} eventos`);
});

console.log("La página sigue funcionando");
```

```text
Pidiendo los eventos…
La página sigue funcionando
Han llegado 8 eventos
```

Se parece a un callback, pero hay una diferencia importante: `cargarEventos()` no necesita saber qué haremos con el resultado. Devuelve un objeto que podemos guardar, pasar a otra función o consultar varias veces.

### 4.3. Gestionar el fallo: `catch()` y `finally()`

`catch()` registra la función que se ejecuta si la promesa se rechaza. `finally()`, la que se ejecuta **en los dos casos**, cuando la operación ha terminado:

```ts
cargarEventos()
  .then((datos) => {
    eventos.value = datos;
  })
  .catch((error: unknown) => {
    console.error("No se han podido cargar los eventos.", error);
  })
  .finally(() => {
    cargando.value = false;
  });
```

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Cuándo se ejecuta su callback { .table-content .table-bg-principal .table-cl-secundario } | Qué recibe { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `then(f)` | Si la promesa se cumple. | El valor. |
| `catch(f)` | Si se rechaza, o si falla un paso anterior de la cadena. | El motivo. |
| `finally(f)` | Siempre, al terminar. | Nada. |

`finally()` es el lugar para lo que hay que hacer pase lo que pase, como retirar el aviso de carga. Si lo escribiéramos solo en `then()`, un error dejaría la página «cargando» para siempre.

El motivo de un rechazo es de tipo `unknown`, porque puede ser cualquier cosa. Antes de leer su mensaje comprobamos que es un `Error`:

```ts
.catch((error: unknown) => {
  mensaje.value =
    error instanceof Error ? error.message : "Se ha producido un error desconocido.";
})
```

Si una promesa se rechaza y nadie lo gestiona, el navegador lo avisa en la consola:

```text
Uncaught (in promise) Error: No hay conexión con el servidor.
```

Ese mensaje significa siempre lo mismo: **falta un `catch()`**.

### 4.4. Encadenar

`then()` no devuelve el valor: devuelve **otra promesa**, que se cumple con lo que devuelva su callback. Por eso se pueden encadenar:

```ts
cargarEventos()
  .then((eventos) => eventos.filter((evento) => evento.precioEntrada === 0))
  .then((gratuitos) => gratuitos.map((evento) => evento.nombre))
  .then((nombres) => console.log(nombres));
```

Lo que pasa al siguiente `then()` depende de lo que haga el callback:

| El callback… { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | El siguiente paso { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| devuelve un valor | lo recibe en su `then()`. |
| devuelve una promesa | espera a que se cumpla y recibe su valor. |
| no devuelve nada | recibe `undefined`. |
| lanza un error con `throw` | se salta: la cadena va al primer `catch()`. |

La segunda fila es la que elimina los callbacks anidados. Este es el ejemplo del apartado 3.6, ahora con funciones que devuelven promesas:

```ts
buscarEvento("Jazz al Port")
  .then((evento) => consultarEntradas(evento.id))
  .then((entradas) => console.log(`Quedan ${entradas} entradas`))
  .catch((error: unknown) => console.error("La consulta ha fallado.", error));
```

Se lee de arriba abajo y un único `catch()` recoge el fallo de **cualquiera** de los pasos.

`catch()` también continúa la cadena: lo que devuelve pasa al siguiente paso. Así se puede dar un valor alternativo cuando algo falla:

```ts
cargarResenas()
  .catch(() => [])                       // Sin reseñas, seguimos con una lista vacía.
  .then((resenas) => mostrar(resenas));
```

### 4.5. Errores habituales

| Código { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Problema { .table-content .table-bg-principal .table-cl-secundario } | Solución { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `const datos = cargarEventos();` y después `datos.length` | `datos` es la promesa, no los eventos. | Usar el valor dentro de `then()`. |
| `.then((n) => { n * 2; })` | Con llaves y sin `return`, el siguiente paso recibe `undefined`. | `(n) => n * 2` o `(n) => { return n * 2; }`. |
| `.then(mostrar())` | Se ejecuta ya y se envía su resultado. | `.then(mostrar)`. |
| Un `then()` dentro de otro `then()` | Vuelve la anidación. | Devolver la promesa y encadenar. |
| Una cadena sin `catch()` | Los fallos no se gestionan. | Terminar con `catch()`. |

!!! example "Práctica guiada · Una promesa en la consola"

    `Promise.resolve(valor)` crea una promesa ya cumplida y `Promise.reject(error)`, una ya rechazada. Son útiles para practicar. En la consola del navegador:

    1. Ejecuta `const p = Promise.resolve([1, 2, 3]);` y escribe `p`. Despliega el objeto y localiza su estado y su valor.
    2. Intenta `p.length`. ¿Qué obtienes? Consigue que se muestre la longitud con `then()`.
    3. Ejecuta `Promise.reject(new Error("Sin red"))` y lee el mensaje de la consola. Añádele un `catch()` que muestre solo el mensaje del error.
    4. Predice qué mostrará esta cadena y compruébalo:

        ```js
        Promise.resolve(2)
          .then((n) => n * 10)
          .then((n) => { if (n > 10) { throw new Error("Demasiado"); } return n; })
          .then((n) => console.log("Valor:", n))
          .catch((e) => console.log("Error:", e.message))
          .finally(() => console.log("Fin"));
        ```

    5. Cambia el `2` inicial por un `1`. ¿Qué pasos se ejecutan ahora?

---

title: UP05 · Funciones, colecciones, objetos y módulos · Almacenamiento web

---

El navegador ofrece a cada web un pequeño espacio para guardar datos: **Web Storage**. Es la forma más sencilla de conservar información entre recargas sin necesidad de un servidor, y la que usaremos en FestWeb para recordar los favoritos, los eventos dados de alta y los filtros del buscador.

### 9.1. `localStorage` y `sessionStorage`

Web Storage tiene dos variantes con los mismos métodos. Se diferencian en cuánto duran los datos:

| Mecanismo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Duración { .table-content .table-bg-principal .table-cl-secundario } | Uso en FestWeb { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `localStorage` { .table-cl-secundario .table-text-bold } | Permanente: se conserva al cerrar el navegador, hasta que se borre. | Favoritos y eventos dados de alta. |
| `sessionStorage` { .table-cl-secundario .table-text-bold } | Mientras la pestaña esté abierta. Sobrevive a las recargas, pero no a cerrar la pestaña. | Filtros y orden del buscador. |

Los datos se guardan **por origen**: protocolo, dominio y puerto. Una web no puede leer los datos de otra, y `http://localhost:5173` es un origen distinto de `http://localhost:5174`.

### 9.2. Guardar, leer y eliminar

Web Storage guarda parejas de **clave y valor**, y los dos son siempre cadenas:

```ts
localStorage.setItem("festweb-tema", "oscuro");      // Guarda (o sustituye) un valor.

const tema = localStorage.getItem("festweb-tema");   // Lo lee: string | null.

localStorage.removeItem("festweb-tema");             // Elimina esa clave.
```

`getItem()` devuelve `null` si la clave no existe, y TypeScript nos obliga a tenerlo en cuenta:

```ts
const tema = localStorage.getItem("festweb-tema") ?? "claro";   // Valor por defecto.
```

Dos recomendaciones:

- Usa **claves con un prefijo** propio, como `festweb-favoritos` o `festweb-eventos`, para no chocar con otras partes de la aplicación o con otras aplicaciones del mismo origen.
- No uses `localStorage.clear()`: borra **todas** las claves del origen. En desarrollo, en `localhost:5173`, eliminaría también los datos de cualquier otro proyecto que hayas abierto en ese puerto. Elimina tus claves una a una.

### 9.3. Guardar números, booleanos, objetos y arrays

Si guardamos algo que no es una cadena, el navegador lo convierte con `String()`, y el resultado rara vez sirve:

```ts
localStorage.setItem("festweb-favoritos", [1, 3]);     // Guarda "1,3".
localStorage.setItem("festweb-evento", eventos[0]);    // Guarda "[object Object]".
```

La solución es convertir el valor a JSON al guardar y recuperarlo con `JSON.parse()` al leer:

```ts
localStorage.setItem("festweb-favoritos", JSON.stringify([1, 3]));   // '[1,3]'

const texto = localStorage.getItem("festweb-favoritos");
const favoritos: unknown = texto === null ? [] : JSON.parse(texto);
```

### 9.4. Recuperar sin que la aplicación se detenga

Al leer datos guardados hay que prever **tres situaciones**, y en ninguna debe detenerse la aplicación:

| Situación { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué ocurre { .table-content .table-bg-principal .table-cl-secundario } | Qué hacemos { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| La clave no existe (primera visita). | `getItem()` devuelve `null`. | Devolver un valor por defecto. |
| El texto no es JSON válido. | `JSON.parse()` lanza un error. | Capturarlo con `try...catch` y devolver el valor por defecto. |
| Es JSON, pero no tiene la forma esperada. | El programa fallará más adelante. | Validar los datos (apartado 8.5). |

`try...catch` ejecuta el bloque `try` y, si se produce un error, salta al bloque `catch` en lugar de detener el programa:

```ts
const CLAVE_FAVORITOS = "festweb-favoritos";

const recuperarFavoritos = (): number[] => {
  const texto = localStorage.getItem(CLAVE_FAVORITOS);

  if (texto === null) {
    return [];
  }

  try {
    const datos: unknown = JSON.parse(texto);

    if (!Array.isArray(datos)) {
      return [];
    }

    return datos.filter((id): id is number => typeof id === "number");
  } catch (error) {
    console.warn("Los favoritos guardados no son válidos y se ignoran.", error);
    return [];
  }
};

const guardarFavoritos = (ids: readonly number[]): void => {
  localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify(ids));
};
```

Observa cómo se combinan los apartados anteriores: valor por defecto con retorno anticipado (3.5), JSON (7.2), validación con `Array.isArray()` y un predicado de tipo en `filter()` (7.5), y una constante para la clave, que así se escribe una sola vez.

### 9.5. Un patrón para cada dato guardado

Cada dato que FestWeb guarda tiene siempre la misma pareja de funciones:

- `guardarX(valor)`: convierte el valor a JSON y lo guarda.
- `recuperarX()`: lo lee, lo valida y devuelve un valor por defecto si no existe o no es válido.

El resto de la aplicación solo utiliza esas dos funciones: no sabe qué clave se usa, ni que los datos pasan por JSON, ni que se guardan en `localStorage`. Si mañana los datos se guardaran en un servidor, solo cambiarían esas dos funciones.

¿Cuándo se llama a cada una? Se **recupera** una vez, al arrancar la aplicación, para obtener el estado inicial. Se **guarda** cada vez que el estado cambia: al marcar un favorito, al dar de alta un evento o al cambiar un filtro.

```ts
// utils/colecciones.ts: función pura, no sabe nada del almacenamiento.
const alternarFavorito = (favoritos: readonly number[], id: number): number[] => {
  if (favoritos.includes(id)) {
    return favoritos.filter((favorito) => favorito !== id);   // Si estaba, se quita.
  }

  return [...favoritos, id];                                  // Si no estaba, se añade.
};

// App.vue: el estado vive aquí.
const favoritos = ref<number[]>(recuperarFavoritos());   // Al arrancar.

function cambiarFavorito(id: number): void {
  favoritos.value = alternarFavorito(favoritos.value, id);
  guardarFavoritos(favoritos.value);                     // Cada vez que cambia.
}
```

Fíjate en el reparto: `alternarFavorito()` calcula la lista nueva sin tocar nada de fuera (se puede probar sin navegador), y `App.vue`, que guarda el estado, decide cuándo se guarda. Al asignar el resultado a `favoritos.value`, Vue actualiza las tarjetas y el contador sin que tengamos que pintar nada.

### 9.6. Guardar cada cambio con `watch()`

Cuando un dato puede cambiar desde muchos sitios, es fácil olvidar una llamada a `guardarX()`. Por ejemplo, la búsqueda cambia cada vez que se escribe en el buscador, se elige una categoría, se marca la casilla o se cambia el orden, y todos esos controles están enlazados con `v-model`: no hay ningún manejador nuestro en el que llamar a `guardarBusqueda()`.

Vue permite **vigilar** una o varias referencias con `watch()` y ejecutar un callback cada vez que cambian:

```ts
import { watch } from "vue";

watch([filtros, orden], () => {
  guardarBusqueda({ ...filtros.value, orden: orden.value });
});
```

| Uso { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué vigila { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `watch(busqueda, callback)` | Una referencia o una propiedad calculada. |
| `watch([filtros, orden], callback)` | Varias: el callback se ejecuta cuando cambia cualquiera. |
| `watch(cesta, callback, { deep: true })` | También los cambios **internos** de un objeto o de un array, como un `push()` o una propiedad modificada. |

`computed()` y `watch()` se complementan. `computed()` **calcula un valor** a partir del estado y no debe tener efectos. `watch()` **reacciona a un cambio** con un efecto: guardar en el almacenamiento, escribir en la consola o enviar datos a un servidor.

!!! tip "Recuperar al arrancar, vigilar para guardar"

    El valor inicial de cada referencia sale de `recuperarX()`. Después, un `watch()` sobre esa referencia llama a `guardarX()`. Con esas dos líneas, el dato sobrevive a la recarga sin que ningún manejador tenga que acordarse de guardarlo.

### 9.7. Consultar el almacenamiento en el navegador

Las herramientas de desarrollo muestran el contenido del almacenamiento y permiten editarlo o borrarlo, algo muy útil para probar los casos del apartado 9.4:

- **Chrome y Edge:** pestaña **Aplicación** (*Application*) › **Almacenamiento** › **Almacenamiento local** o **Almacenamiento de sesión**.
- **Firefox:** pestaña **Almacenamiento** › **Almacenamiento local** o **Almacenamiento de sesión**.

### 9.8. Limitaciones y seguridad

Web Storage es adecuado para **pequeñas cantidades de información no sensible**. Sus limitaciones:

- Solo guarda cadenas. Todo lo demás debe pasar por JSON.
- Tiene una capacidad limitada, de unos 5 MB por origen. Si se supera, `setItem()` lanza un error.
- Sus operaciones son síncronas: guardar mucha información de golpe puede bloquear la página un instante.
- La persona usuaria, o cualquier extensión del navegador, puede consultar, modificar o borrar los datos.

!!! danger "Nunca guardes información sensible"

    No guardes contraseñas, datos bancarios, tokens de acceso ni datos personales confidenciales en `localStorage` o `sessionStorage`. Cualquier código JavaScript que se ejecute en la página, incluido el de una librería externa o un ataque XSS, puede leerlos.

!!! example "Práctica guiada · Datos dañados en el almacenamiento"

    En la consola de tu proyecto de FestWeb, copia sin tipos las funciones `recuperarFavoritos()` y `guardarFavoritos()` del apartado 9.4 junto con la constante `CLAVE_FAVORITOS`.

    1. Ejecuta `recuperarFavoritos()`. ¿Qué devuelve la primera vez?
    2. Ejecuta `guardarFavoritos([1, 3])`. Abre la pestaña **Aplicación** (o **Almacenamiento**) y localiza la clave `festweb-favoritos`. Recarga la página y comprueba que sigue ahí.
    3. Edita a mano el valor en las herramientas de desarrollo y escribe `[1, 3` (sin el corchete final). Vuelve a copiar la función en la consola, ejecuta `recuperarFavoritos()` y observa el aviso.
    4. Cambia el valor por `[1, "tres", 3]`. ¿Qué devuelve ahora? ¿Qué parte de la función ha descartado `"tres"`?
    5. Repite el paso 2 con `sessionStorage` en lugar de `localStorage` y cierra la pestaña. Abre el proyecto en una pestaña nueva: ¿sigue estando el dato?
    6. Para terminar, elimina la clave con `localStorage.removeItem("festweb-favoritos")`.

---

### Resumen de la sesión 3

- **JSON** es un formato de texto para intercambiar datos: cadenas con comillas dobles, números, booleanos, `null`, arrays y objetos. `JSON.stringify()` convierte a texto y `JSON.parse()` recupera el valor.
- Al convertir a JSON se pierden las funciones, los métodos y los `undefined`, y las fechas se convierten en cadenas. Una instancia de una clase se recupera como **objeto literal**: hay que reconstruirla con `new`.
- `JSON.parse()` devuelve `any` y `as` no comprueba nada. Los datos recuperados se tratan como `unknown` y se **validan** con `Array.isArray()` y predicados de tipo (`dato is IEvento`).
- `localStorage` conserva los datos de forma permanente y `sessionStorage`, mientras la pestaña esté abierta. Ambos guardan parejas clave-valor de tipo **cadena**, separadas por origen.
- Al recuperar hay que prever que la clave no exista (`null`), que el texto no sea JSON (`try...catch`) y que los datos no tengan la forma esperada (validación). En ninguno de los tres casos debe detenerse la aplicación.
- Cada dato guardado tiene su pareja `guardarX()` / `recuperarX()`. Se recupera al arrancar, como valor inicial de su `ref()`, y se guarda cada vez que cambia: desde el manejador que lo modifica o con un `watch()` que vigila la referencia.
- Web Storage no es para datos sensibles: cualquier código de la página puede leerlo.

### Autoevaluación de la sesión 3

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Es válido este JSON? `{ 'nombre': 'Medusa', precio: 49.9, }`"

    No. JSON exige comillas dobles en las cadenas y en los nombres de las propiedades, y no admite una coma después del último elemento. La versión válida es `{ "nombre": "Medusa", "precio": 49.9 }` (apartado 8.1).

??? question "2. Guardas un evento que tiene la propiedad `fecha: new Date(2027, 7, 21)` y lo recuperas. ¿Por qué falla `evento.fecha.getFullYear()`?"

    Porque `JSON.stringify()` convierte la fecha en una cadena ISO y `JSON.parse()` la recupera como cadena, no como `Date`. Habría que reconstruirla con `new Date(evento.fecha)` o, mejor, guardar las fechas como texto `AAAA-MM-DD` desde el principio (apartados 2.4 y 8.3).

??? question "3. Recuperas una instancia de la clase `Evento` desde `localStorage` y llamas a su método `vender()`. ¿Qué ocurre y cómo se soluciona?"

    Se produce un `TypeError`: JSON solo conserva los datos, así que el objeto recuperado es un literal sin los métodos de la clase. Hay que reconstruir la instancia con `new Evento(...)` a partir de los datos guardados (apartado 8.4).

??? question "4. ¿Qué diferencia hay entre `JSON.parse(texto) as IEvento[]` y validar los datos con `esEventoValido()`?"

    `as` solo le indica a TypeScript cómo tratar el valor: no comprueba nada en la ejecución, y unos datos erróneos fallarán más adelante. `esEventoValido()` comprueba realmente las propiedades y permite descartar los elementos incorrectos (apartado 8.5).

??? question "5. ¿Qué se guarda con `localStorage.setItem("festweb-favoritos", [2, 5])`? ¿Y qué devolvería después `JSON.parse()` al leerlo?"

    Se guarda la cadena `"2,5"`, porque el array se convierte con `String()`. Al leerla, `JSON.parse("2,5")` lanza un `SyntaxError`. Hay que guardar `JSON.stringify([2, 5])`, que produce `"[2,5]"` (apartado 9.3).

??? question "6. Enumera las tres situaciones que debe prever una función `recuperarX()` y qué hace en cada una."

    Que la clave no exista (`getItem()` devuelve `null`): devolver el valor por defecto. Que el texto no sea JSON válido (`JSON.parse()` lanza un error): capturarlo con `try...catch` y devolver el valor por defecto. Que los datos no tengan la forma esperada: validarlos y descartar lo incorrecto (apartado 9.4).

??? question "7. ¿Dónde guardarías los filtros del buscador de FestWeb: en `localStorage` o en `sessionStorage`? ¿Por qué?"

    En `sessionStorage`: interesa conservarlos si la persona recarga la página, pero no que aparezcan aplicados días después, cuando vuelva a abrir FestWeb (apartado 9.1).

??? question "8. Un compañero propone guardar el token de sesión del usuario en `localStorage` «porque es cómodo». ¿Qué le responderías?"

    Que no debe hacerse: cualquier código JavaScript que se ejecute en la página, incluido un ataque XSS o una librería comprometida, puede leer `localStorage` y robar el token (apartado 9.8).

??? question "9. Los controles del buscador están enlazados con `v-model`. ¿Cómo consigues que la búsqueda se guarde cada vez que cambia, sin escribir un manejador para cada control?"

    Con un `watch()` que vigile las referencias del buscador y llame a `guardarBusqueda()` en su callback: `watch([filtros, orden], () => guardarBusqueda({ ...filtros.value, orden: orden.value }))`. Se ejecuta cada vez que cambia cualquiera de ellas (apartado 9.6).

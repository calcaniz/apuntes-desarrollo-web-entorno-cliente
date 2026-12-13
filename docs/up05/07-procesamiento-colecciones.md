---

title: UP05 · Funciones, colecciones, objetos y módulos · Procesamiento de colecciones

---

Los arrays incluyen **funciones de orden superior** para las operaciones más habituales: buscar un elemento, seleccionar los que cumplen una condición, transformarlos, resumirlos u ordenarlos. Todas reciben un callback que se ejecuta una vez por cada elemento. Con ellas, la mayoría de los bucles que escribiríamos a mano se reducen a una línea que dice **qué** queremos, no **cómo** recorrer el array.

### 7.1. Recorrido con `forEach()`

`forEach()` ejecuta el callback para cada elemento. El callback recibe el elemento y, si lo necesitamos, su posición:

```ts
eventos.forEach((evento, indice) => {
  console.log(`${indice + 1}. ${evento.nombre}`);
});
```

Es el equivalente a un `for...of`. Lo usamos para **hacer algo** con cada elemento, como añadir su tarjeta al catálogo. `forEach()` no devuelve nada: para obtener un array nuevo usaremos `filter()` o `map()`.

### 7.2. Búsqueda con `find()` y `findIndex()`

`find()` devuelve el **primer** elemento que cumple la condición, o `undefined` si ninguno la cumple. Ya lo usamos en la UP04 para identificar el evento de una tarjeta:

```ts
const evento = eventos.find((e) => e.id === 2);

if (evento !== undefined) {
  console.log(evento.nombre);   // "Medusa Festival"
}
```

TypeScript sabe que el resultado es `IEvento | undefined` y nos obliga a comprobarlo antes de usarlo.

`findIndex()` devuelve la **posición** del primer elemento que cumple la condición, o `-1`. Es útil para sustituir un elemento:

```ts
const posicion = eventos.findIndex((e) => e.id === 2);

if (posicion !== -1) {
  eventos[posicion] = { ...eventos[posicion], entradasVendidas: 12000 };
}
```

### 7.3. Selección con `filter()`

`filter()` devuelve un **array nuevo** con los elementos para los que el callback devuelve `true`. El original no cambia:

```ts
const conEntradas = eventos.filter((e) => e.entradasVendidas < e.aforoTotal);
const gratuitos = eventos.filter((e) => e.precioEntrada === 0);
```

El resultado puede tener varios elementos, uno o ninguno, pero siempre es un array: nunca `undefined`. Por eso, para comprobar si no hay resultados, miramos su longitud: `if (gratuitos.length === 0)`.

Varias condiciones se combinan con `&&` y `||` dentro del mismo callback. Por ejemplo, un buscador que encuentre el texto en el nombre **o** en la localidad, sin distinguir mayúsculas:

```ts
const texto = "valencia";

const encontrados = eventos.filter(
  (e) =>
    e.nombre.toLowerCase().includes(texto) ||
    e.localidad.toLowerCase().includes(texto)
);
```

!!! nota "Un filtro que no filtra"

    Si el texto de búsqueda está vacío, `"cualquier cosa".includes("")` vale `true`, así que `filter()` devuelve todos los eventos. Es justo el comportamiento que queremos en un buscador: sin texto, se muestra todo.

### 7.4. Transformación con `map()`

`map()` devuelve un **array nuevo con el mismo número de elementos**, cada uno transformado por el callback:

```ts
const nombres: string[] = eventos.map((e) => e.nombre);
// ["Festival Mediterránea", "Medusa Festival", "Nits al Castell"]

const categorias: string[] = eventos.map((e) => e.categoria);
```

El callback también puede crear objetos. Recuerda que, con retorno implícito, el objeto va entre paréntesis (apartado 4.6):

```ts
interface Ocupacion {
  nombre: string;
  porcentaje: number;
}

const ocupaciones: Ocupacion[] = eventos.map((e) => ({
  nombre: e.nombre,
  porcentaje: Math.round((e.entradasVendidas / e.aforoTotal) * 100)
}));
```

Combinado con `Set` (apartado 6.9), `map()` permite obtener los valores distintos de una propiedad:

```ts
const categoriasDistintas = [...new Set(eventos.map((e) => e.categoria))];
```

### 7.5. Comprobación con `some()` y `every()`

`some()` devuelve `true` si **al menos un** elemento cumple la condición; `every()`, si la cumplen **todos**. Los dos dejan de recorrer el array en cuanto conocen la respuesta:

```ts
const hayAgotados = eventos.some((e) => e.entradasVendidas >= e.aforoTotal);   // true
const preciosValidos = eventos.every((e) => e.precioEntrada >= 0);            // true
```

### 7.6. Reducción con `reduce()`

`reduce()` combina todos los elementos en **un único resultado**: un total, un máximo, un objeto con estadísticas… Recibe dos argumentos:

1. Un callback que recibe el **acumulador** (el resultado parcial) y el elemento actual, y devuelve el nuevo valor del acumulador.
2. El **valor inicial** del acumulador.

```ts
const entradasVendidas = eventos.reduce(
  (total, evento) => total + evento.entradasVendidas,
  0
);   // 3200 + 11970 + 400 = 15570
```

Así avanza el acumulador en cada vuelta:

| Vuelta { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | `total` al empezar { .table-content .table-bg-principal .table-cl-secundario } | `evento` { .table-content .table-bg-principal .table-cl-secundario } | Valor devuelto { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| 1 | 0 | Festival Mediterránea | 3200 |
| 2 | 3200 | Medusa Festival | 15170 |
| 3 | 15170 | Nits al Castell | 15570 |

Indica **siempre** el valor inicial. Sin él, `reduce()` usaría el primer elemento como acumulador (¡un evento, no un número!) y, con un array vacío, lanzaría un error.

Para calcular una media, primero se suma y después se divide, sin olvidar el caso del array vacío:

```ts
const calcularPrecioMedio = (eventos: readonly IEvento[]): number => {
  if (eventos.length === 0) {
    return 0;
  }

  const suma = eventos.reduce((total, e) => total + e.precioEntrada, 0);
  return suma / eventos.length;
};
```

### 7.7. Ordenación con `sort()`

`sort()` ordena el array con un callback **comparador** que recibe dos elementos, `a` y `b`, y devuelve un número:

- Negativo: `a` va antes que `b`.
- Positivo: `a` va después que `b`.
- Cero: se mantiene su orden.

```ts
// Por precio, de menor a mayor.
eventos.sort((a, b) => a.precioEntrada - b.precioEntrada);

// Por precio, de mayor a menor.
eventos.sort((a, b) => b.precioEntrada - a.precioEntrada);

// Por nombre, con el orden alfabético del español (tildes, ñ…).
eventos.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

// Por fecha: las cadenas AAAA-MM-DD se comparan como texto.
eventos.sort((a, b) => a.fecha.localeCompare(b.fecha));
```

`localeCompare()` compara dos cadenas y devuelve justo el número negativo, cero o positivo que necesita `sort()`.

!!! warning "`sort()` modifica el array original"

    A diferencia de `filter()` y `map()`, `sort()` **cambia** el orden del array sobre el que se aplica. Si el catálogo tiene un orden original que queremos conservar, ordenamos una copia: `[...eventos].sort(...)`. Los navegadores recientes incluyen además `toSorted()`, que devuelve una copia ordenada.

    Sin comparador, `sort()` ordena como texto: `[35, 0, 120].sort()` devuelve `[0, 120, 35]`.

### 7.8. Encadenamiento de métodos

Los métodos que devuelven arrays se pueden **encadenar**: cada uno trabaja sobre el resultado del anterior.

```ts
const nombresMusicales = eventos
  .filter((e) => e.categoria.startsWith("Música"))
  .map((e) => e.nombre)
  .sort((a, b) => a.localeCompare(b, "es"));
```

1. `filter()` selecciona los eventos de música.
2. `map()` convierte cada evento en su nombre.
3. `sort()` ordena los nombres. Ordena el array nuevo que devuelve `map()`, así que `eventos` no cambia.

El orden importa: filtrar antes de transformar evita trabajar con elementos que se van a descartar. Si una cadena se vuelve difícil de leer, es mejor dividirla en varias constantes con nombres claros.

### 7.9. Elección del método adecuado

| Necesito… { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Método { .table-content .table-bg-principal .table-cl-secundario } | Devuelve { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Hacer algo con cada elemento. | `forEach()` | Nada (`undefined`). |
| Un elemento concreto o su posición. | `find()` / `findIndex()` | El elemento o `undefined` / la posición o `-1`. |
| Los elementos que cumplen una condición. | `filter()` | Un array nuevo, quizá vacío. |
| Transformar todos los elementos. | `map()` | Un array nuevo de la misma longitud. |
| Saber si alguno o todos cumplen algo. | `some()` / `every()` | Un booleano. |
| Un único resultado: total, media, máximo… | `reduce()` | El valor del acumulador. |
| Cambiar el orden. | `sort()` | El **mismo** array, ordenado. |

### 7.10. Del array a la página: `computed()` y `v-for`

En FestWeb, todo lo anterior acaba en la pantalla. En Vue no pintamos la lista: la **calculamos** a partir del estado y la plantilla la muestra. Para ello utilizamos una **propiedad calculada**, creada con `computed()`:

```ts
import { computed, ref } from "vue";

const eventos = ref<IEvento[]>([/* … */]);
const soloGratuitos = ref(false);

const eventosVisibles = computed(() =>
  soloGratuitos.value
    ? eventos.value.filter((e) => e.precioEntrada === 0)
    : eventos.value
);
```

```vue
<EventoCard
  v-for="evento in eventosVisibles"
  :key="evento.id"
  :evento="evento"
/>
```

`computed()` recibe un callback que calcula un valor a partir de otras referencias. Vue recuerda qué referencias ha leído (`soloGratuitos` y `eventos`) y vuelve a ejecutar el callback **solo cuando alguna cambia**. Mientras tanto, reutiliza el resultado anterior.

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué sirve { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `ref()` | Guarda un dato que puede cambiar: los eventos, el texto buscado, una casilla. |
| `computed()` | Calcula un dato que **depende** de otros: la lista filtrada, el resumen, las categorías. |
| `v-for` | Genera un elemento o un componente por cada elemento del array. |

El patrón separa las dos tareas, como hacíamos con el DOM: una función **pura**, como `filter()` o las de `utils/colecciones.ts`, calcula la lista, y Vue se encarga de pintarla. Como el callback de `computed()` solo **calcula**, no debe modificar nada: ni el estado ni la página.

!!! warning "`sort()` dentro de `computed()`"

    `computed(() => eventos.value.sort(...))` ordena el propio array del estado: modifica lo que debería limitarse a leer. Ordena siempre una copia: `[...eventos.value].sort(...)` (apartado 7.7).

### 7.11. Formularios con `v-model`

En la A04.05 trasladamos a Vue el formulario de alta obteniendo sus campos con referencias de plantilla dentro de `onMounted()`. Vue ofrece una forma más directa de conectar un control con el estado: la directiva **`v-model`**.

```ts
const busqueda = ref("");
const soloDisponibles = ref(false);
const precio = ref(0);
```

```vue
<input v-model="busqueda" type="search" />
<input v-model="soloDisponibles" type="checkbox" />
<input v-model.number="precio" type="number" />
```

`v-model` crea un **enlace bidireccional**: cuando la persona usuaria escribe, Vue actualiza la referencia, y cuando el código cambia la referencia, Vue actualiza el control. Ya no hace falta leer `campo.value` ni registrar el evento `input`.

| Control { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Valor enlazado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `<input type="text">`, `<input type="search">`, `<textarea>` | El texto (`string`). Se actualiza con cada pulsación. |
| `<input type="checkbox">` | `true` o `false`. |
| `<select>` | El `value` de la opción elegida. |
| `<input type="number">` con `v-model.number` | Un `number`. Sin el modificador `.number` llegaría como texto. |

En la plantilla **no se escribe `.value`**: Vue desenvuelve las referencias automáticamente, igual que en `{{ }}`.

Con `v-model`, el envío del formulario se gestiona en la plantilla con **`@submit.prevent`**, que equivale a llamar a `preventDefault()`, y la validación se expresa como una propiedad calculada:

```ts
const nombre = ref("");
const intentoEnvio = ref(false);

const errorNombre = computed(() =>
  nombre.value.trim().length < 3
    ? "El nombre debe tener al menos 3 caracteres."
    : ""
);

function gestionarEnvio(): void {
  intentoEnvio.value = true;

  if (errorNombre.value !== "") {
    return;
  }

  // Los datos ya están en las referencias: no hace falta FormData.
}
```

```vue
<form novalidate @submit.prevent="gestionarEnvio">
  <input id="nombre" v-model="nombre" type="text" />
  <p v-if="intentoEnvio && errorNombre" class="error-campo">
    {{ errorNombre }}
  </p>
  <button type="submit">Añadir</button>
</form>
```

`v-if` muestra el párrafo solo cuando su condición es verdadera. El mensaje aparece después del primer intento de envío y desaparece en cuanto el nombre es válido, porque `errorNombre` se recalcula con cada pulsación.

| Con referencias de plantilla y `onMounted()` { .table-content .table-bg-principal .table-cl-secundario } | Con `v-model` { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `useTemplateRef()` y comprobación de `null` | No hace falta obtener los campos. |
| `addEventListener("input", validarNombre)` | La validación es un `computed()`. |
| `setCustomValidity()` y `reportValidity()` | El mensaje se muestra con `v-if` y `{{ }}`. |
| `new FormData(formulario)` y `String(datos.get(...))` | Los datos ya están tipados en las referencias. |
| `formulario.reset()` | Se asignan de nuevo los valores iniciales a las referencias. |

!!! example "Práctica guiada · Procesar el catálogo desde la consola"

    Con el array `eventos` de las prácticas anteriores en la consola:

    1. Muestra en forma de tabla solo los eventos con entradas: `console.table(eventos.filter((e) => e.entradasVendidas < e.aforoTotal))`.
    2. Obtén un array con el porcentaje de ocupación de cada evento con `map()` y `Math.round()`.
    3. Calcula con `reduce()` la recaudación total: precio por entradas vendidas de cada evento. Debe dar `709303` (`35 × 3200 + 49,9 × 11970 + 0 × 400`).
    4. Ejecuta `eventos.sort((a, b) => b.precioEntrada - a.precioEntrada)` y vuelve a mostrar la tabla. ¿Ha cambiado `eventos`? Repite con `[...eventos].sort(...)` y un orden distinto.
    5. Encadena `filter()`, `map()` y `sort()` para obtener, ordenados alfabéticamente, los nombres de los eventos que cuestan menos de 40 €.

---

### Resumen de la sesión 2

- Un **callback** es una función que se envía a otra para que la ejecute. Se envía su nombre **sin paréntesis**; con paréntesis se enviaría su resultado.
- Una **función de orden superior** recibe o devuelve funciones. Separa qué se recorre de qué se hace con cada elemento. Una función puede crear otra que **recuerda** los datos con los que se creó (clausura).
- Los callbacks **síncronos** se ejecutan durante la llamada; los **asíncronos**, como los manejadores de eventos o `setTimeout()`, más tarde.
- Un array tipado (`IEvento[]`) solo admite elementos de su tipo. `const` no impide modificar su contenido. `push()`, `pop()`, `shift()`, `unshift()`, `splice()` y `sort()` **modifican** el array original.
- `[...array]` y `{ ...objeto }` crean copias **superficiales**. `readonly` indica que una función no modifica el array que recibe. `Set` guarda valores sin repetir.
- `find()` busca uno, `filter()` selecciona varios, `map()` transforma todos, `some()` y `every()` comprueban, `reduce()` resume en un único valor y `sort()` ordena con un comparador.
- Los métodos que devuelven arrays se **encadenan**. En Vue, `computed()` calcula la lista a partir del estado, se recalcula solo cuando cambian sus dependencias y `v-for` la muestra.
- `v-model` enlaza un control de formulario con una referencia en los dos sentidos. En la plantilla no se escribe `.value`; `v-model.number` convierte el valor en número y `@submit.prevent` gestiona el envío sin recargar la página.

### Autoevaluación de la sesión 2

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué diferencia hay entre `boton.addEventListener("click", reservar)` y `boton.addEventListener("click", reservar())`?"

    En el primer caso se envía la función, que se ejecutará en cada clic. En el segundo se ejecuta `reservar()` una sola vez, al registrar el manejador, y se envía su resultado (normalmente `undefined`), así que el clic no hará nada (apartado 5.1).

??? question "2. `const esDe = (localidad: string) => (e: IEvento) => e.localidad.includes(localidad);` ¿Qué devuelve `esDe("Cullera")`? ¿Para qué sirve?"

    Devuelve una función, un predicado que recuerda el texto `"Cullera"`. Se puede enviar como callback a `filter()` o `some()`: `eventos.filter(esDe("Cullera"))` (apartado 5.5).

??? question "3. Tras `const copia = [...eventos]; copia[0].precioEntrada = 0;`, ¿cuánto vale `eventos[0].precioEntrada`?"

    También vale 0. El *spread* crea un array nuevo, pero los objetos son los mismos: la copia es superficial. Para no afectar al original habría que copiar también el objeto: `copia[0] = { ...copia[0], precioEntrada: 0 }` (apartado 6.7).

??? question "4. Quieres el evento cuyo `id` es 3. ¿Usarías `find()` o `filter()`? ¿Qué devuelve cada uno si no existe?"

    `find()`, porque se busca un único elemento: devuelve el evento o `undefined`. `filter()` devolvería un array con el evento, o un array vacío si no existe (apartados 7.2 y 7.3).

??? question "5. ¿Qué devuelve `eventos.map((e) => { nombre: e.nombre })`?"

    Un array de `undefined`, uno por evento: las llaves se interpretan como el cuerpo del callback y no hay `return`. Para crear objetos con retorno implícito hay que escribir `(e) => ({ nombre: e.nombre })` (apartados 4.6 y 7.4).

??? question "6. ¿Por qué es importante el `0` final en `eventos.reduce((t, e) => t + e.aforoTotal, 0)`?"

    Es el valor inicial del acumulador. Sin él, el primer acumulador sería el primer evento (un objeto, no un número) y, con un array vacío, `reduce()` lanzaría un error (apartado 7.6).

??? question "7. El catálogo aparece ordenado por precio después de calcular «los tres eventos más baratos» con `eventos.sort(...)`. ¿Qué ha pasado y cómo se evita?"

    `sort()` modifica el array original, así que el catálogo ha quedado ordenado. Se evita ordenando una copia: `[...eventos].sort((a, b) => a.precioEntrada - b.precioEntrada)` (apartado 7.7).

??? question "8. Escribe una expresión que devuelva los nombres de los eventos agotados, ordenados alfabéticamente."

    ```ts
    eventos
      .filter((e) => e.entradasVendidas >= e.aforoTotal)
      .map((e) => e.nombre)
      .sort((a, b) => a.localeCompare(b, "es"));
    ```

    Primero se filtra, después se transforma y por último se ordena el array nuevo (apartado 7.8).

??? question "9. ¿Qué diferencia hay entre guardar la lista filtrada en un `ref()` y calcularla con `computed()`?"

    Con un `ref()` habría que acordarse de actualizarla cada vez que cambiase el texto buscado, la categoría o los eventos. Con `computed()`, Vue la recalcula sola cuando cambia cualquiera de las referencias que lee: la lista filtrada nunca queda desactualizada (apartado 7.10).

??? question "10. En la plantilla escribes `<input v-model="busqueda.value" />`. ¿Qué ocurre? ¿Cómo se escribe?"

    En la plantilla, Vue ya desenvuelve las referencias: `busqueda` es el texto y `busqueda.value` no existe, así que el enlace no funciona. Se escribe `v-model="busqueda"`. El `.value` solo se usa dentro de `<script setup>` (apartado 7.11).

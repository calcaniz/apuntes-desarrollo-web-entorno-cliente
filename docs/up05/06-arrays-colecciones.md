---

title: UP05 · Funciones, colecciones, objetos y módulos · Arrays y colecciones

---

Un **array** guarda varios valores en una sola variable, ordenados por posición. Es la estructura que utiliza FestWeb para su catálogo: un array de eventos que se recorre para generar las tarjetas. En este apartado veremos cómo se crean, se consultan, se modifican y se copian.

### 6.1. Creación de arrays tipados

En TypeScript, un array indica el tipo de sus elementos seguido de `[]`. También existe la forma genérica `Array<T>`, que es equivalente; utilizaremos `tipo[]` por ser más breve:

```ts
const categorias: string[] = ["Música", "Teatro", "Deporte"];
const precios: Array<number> = [35, 49.9, 0];
const eventos: IEvento[] = [mediterranea, medusa, nits];
```

TypeScript comprueba que todos los elementos sean del tipo indicado. Si intentamos añadir a `eventos` un objeto al que le falta una propiedad de `IEvento`, lo marcará como error.

### 6.2. Acceso a los elementos

Cada elemento ocupa una posición o **índice**, que empieza en `0`. La propiedad `length` indica cuántos elementos hay:

```ts
eventos[0].nombre;        // "Festival Mediterránea"
eventos.length;           // 3
eventos[eventos.length - 1].nombre;   // "Nits al Castell": el último.
eventos.at(-1)?.nombre;   // Lo mismo, contando desde el final.
```

Si accedemos a una posición que no existe obtenemos `undefined`. TypeScript no siempre puede saberlo, así que, cuando no estamos seguros de que la posición exista, utilizamos el **encadenamiento opcional** `?.`, que devuelve `undefined` en lugar de producir un error:

```ts
eventos[10].nombre;     // Error en ejecución: no se puede leer "nombre" de undefined.
eventos[10]?.nombre;    // undefined
```

Para saber si un valor está en un array, o en qué posición, utilizamos `includes()` e `indexOf()`:

```ts
const favoritos: number[] = [1, 3];

favoritos.includes(3);    // true
favoritos.indexOf(3);     // 1: su posición.
favoritos.indexOf(2);     // -1: no está.
```

### 6.3. `const` no impide modificar el contenido

Un array declarado con `const` puede modificarse. `const` solo impide asignar **otro** array a la constante:

```ts
const categorias: string[] = ["Música", "Teatro"];

categorias[1] = "Cultura";        // Correcto: cambia un elemento.
categorias.push("Deporte");       // Correcto: añade un elemento.
categorias = ["Tecnología"];      // Error: no se puede reasignar una constante.
```

### 6.4. Añadir y eliminar elementos

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Operación { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `push(a, b, …)` { .table-cl-secundario .table-text-bold } | Añade elementos al final y devuelve la nueva longitud. |
| `pop()` { .table-cl-secundario .table-text-bold } | Elimina el último elemento y lo devuelve (o `undefined` si está vacío). |
| `unshift(a, b, …)` { .table-cl-secundario .table-text-bold } | Añade elementos al principio. |
| `shift()` { .table-cl-secundario .table-text-bold } | Elimina el primer elemento y lo devuelve. |
| `splice(posición, cuántos, …nuevos)` { .table-cl-secundario .table-text-bold } | Elimina, sustituye o inserta elementos en una posición. |

```ts
eventos.push(nuevoEvento);                  // Al final, como en el formulario de la UP04.

eventos.splice(1, 1);                       // Elimina el elemento de la posición 1.
eventos.splice(1, 0, nuevoEvento);          // Inserta en la posición 1 sin eliminar nada.
eventos.splice(1, 1, eventoActualizado);    // Sustituye el elemento de la posición 1.
```

!!! warning "Estos métodos modifican el array original"

    Después de `push()`, `pop()`, `shift()`, `unshift()` o `splice()`, el array ya no es el mismo. Es lo que queremos cuando el cambio es permanente, por ejemplo al dar de alta un evento. Cuando solo queremos **consultar** o **mostrar** los datos de otra forma, utilizaremos métodos que devuelven un array nuevo (apartado 7).

### 6.5. Recorrido de un array

Para recorrer los elementos utilizamos `for...of`. Si además necesitamos la posición, un `for` con índice:

```ts
for (const evento of eventos) {
  console.log(evento.nombre);
}

for (let i = 0; i < eventos.length; i++) {
  console.log(`${i + 1}. ${eventos[i].nombre}`);
}
```

No utilizaremos `for...in` con arrays: está pensado para recorrer los nombres de las propiedades de un objeto y, con un array, recorre los índices como cadenas.

### 6.6. Desestructuración

La **desestructuración** extrae elementos de un array, o propiedades de un objeto, en constantes separadas:

```ts
const [anio, mes, dia] = "2027-08-14".split("-");   // anio = "2027", mes = "08", dia = "14"

const { nombre, localidad } = eventos[0];           // Dos constantes con esas propiedades.
```

La usamos, por ejemplo, para recorrer los pares de `Object.entries()`: `for (const [propiedad, valor] of Object.entries(objeto))` (apartado 2.5).

### 6.7. Copias de arrays y de objetos

Asignar un array a otra constante **no lo copia**: las dos constantes apuntan al mismo array, y un cambio se ve desde ambas.

```ts
const otroNombre = eventos;
otroNombre.push(nuevoEvento);   // ¡También cambia eventos!
```

Para crear un array nuevo utilizamos el operador *spread* (`...`), que reparte los elementos de un array dentro de otro:

```ts
const copia = [...eventos];                         // Array nuevo con los mismos elementos.
const ampliado = [...eventos, nuevoEvento];         // Array nuevo con un elemento más.
```

El *spread* también funciona con objetos. Es la forma habitual de obtener un objeto modificado sin cambiar el original:

```ts
const vendido = { ...eventos[0], entradasVendidas: 3201 };   // Copia con una propiedad cambiada.
```

!!! warning "Copia superficial"

    `[...eventos]` crea un array nuevo, pero los objetos que contiene **son los mismos**. Si modificamos `copia[0].nombre`, el cambio también se ve en `eventos[0].nombre`. Para cambiar un evento sin afectar al original, copiamos también el objeto con `{ ...evento }`.

### 6.8. Arrays de solo lectura

Cuando una función solo necesita **consultar** un array, lo indicamos con `readonly`. TypeScript impedirá que la función lo modifique por error:

```ts
const mostrarNombres = (eventos: readonly IEvento[]): void => {
  for (const evento of eventos) {
    console.log(evento.nombre);
  }

  eventos.push(nuevoEvento);   // Error: el array es de solo lectura.
};
```

Un array normal se puede enviar a un parámetro `readonly`; al revés, no. Es una forma de documentar en la propia firma que la función no altera los datos que recibe.

### 6.9. Valores únicos con `Set`

Un `Set` es una colección que **no admite valores repetidos**. Es muy útil para obtener la lista de valores distintos de un array, por ejemplo las categorías del catálogo:

```ts
const todas = ["Música", "Teatro", "Música", "Deporte", "Teatro"];

const unicas = new Set(todas);       // Set { "Música", "Teatro", "Deporte" }
unicas.size;                         // 3
unicas.has("Teatro");                // true

const lista = [...unicas];           // ["Música", "Teatro", "Deporte"]: de nuevo un array.
```

!!! example "Práctica guiada · Un array de eventos en la consola"

    Crea en la consola el array `eventos` de la práctica guiada del apartado 5 y realiza estas operaciones, comprobando el resultado de cada una con `eventos.length` o `console.table(eventos)`:

    1. Muestra el nombre del último evento con `at(-1)`.
    2. Crea `const copia = [...eventos]`, haz `copia.pop()` y comprueba que `eventos` conserva sus tres elementos.
    3. Ahora haz `copia[0].nombre = "Cambiado"` y mira `eventos[0].nombre`. Explica lo que ocurre con el aviso del apartado 6.7. Después, deja el nombre como estaba.
    4. Crea `const actualizado = { ...eventos[2], entradasVendidas: 399 }` y comprueba que `eventos[2].entradasVendidas` sigue valiendo 400.
    5. Obtén las categorías sin repetir con `new Set()` a partir de un array con las categorías de los tres eventos.

---

title: UP05 · Funciones, colecciones, objetos y módulos · Callbacks y funciones de orden superior

---

!!! abstract "Sesión 2 · Callbacks y colecciones"

    **Apartados:** 5. Callbacks y funciones de orden superior · 6. Arrays · 7. Procesamiento de colecciones

    **Al terminar la sesión serás capaz de:**

    - Enviar funciones como argumentos y distinguir una referencia a una función de su invocación.
    - Escribir funciones de orden superior y funciones que crean otras funciones.
    - Crear arrays tipados, modificarlos y copiarlos sin alterar el original.
    - Buscar, filtrar, transformar, resumir y ordenar colecciones de eventos.
    - Encadenar métodos de los arrays y mostrar el resultado en la página con `computed()` y `v-for`.
    - Enlazar los controles de un formulario con el estado mediante `v-model`.

    **Actividad de la sesión:** A05.02. Buscador del catálogo.

En el apartado 4 vimos que una función es un valor: puede guardarse en una constante igual que un número. Si es un valor, también puede **enviarse a otra función**. Esta idea, que ya hemos usado sin darnos cuenta con `addEventListener()`, permite escribir funciones muy reutilizables: una parte del trabajo la hace la función y otra, la que cambia en cada caso, la decide quien la invoca.

### 5.1. Funciones como argumentos: los callbacks

Un **callback** es una función que se envía como argumento a otra función para que esta la ejecute cuando le corresponda. En la UP04 ya los utilizamos:

```ts
catalogo.addEventListener("click", gestionarInteraccionCatalogo);
```

`addEventListener()` no ejecuta `gestionarInteraccionCatalogo` en ese momento: la guarda y la ejecuta **cada vez** que se produce un clic. Para enviar una función se escribe su nombre **sin paréntesis**:

| Expresión { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Significado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `gestionarInteraccionCatalogo` { .table-cl-secundario .table-text-bold } | La función: se envía para que se ejecute después. |
| `gestionarInteraccionCatalogo()` { .table-cl-secundario .table-text-bold } | La ejecución de la función: se envía su resultado. |

Si escribiéramos `addEventListener("click", gestionarInteraccionCatalogo())`, la función se ejecutaría una sola vez al cargar la página, y `addEventListener()` recibiría `undefined`. TypeScript lo detectaría como error de tipos.

Vue también funciona con callbacks. En la A04.05, `onMounted(() => { ... })` recibe la función que Vue ejecutará cuando el componente esté en la página, y en esta sesión `computed(() => ...)` recibirá la función que calcula un valor a partir del estado (apartado 7.10).

### 5.2. Escribir una función que recibe un callback

Imaginemos que necesitamos contar los eventos gratuitos, los agotados o los de una localidad. Podríamos escribir tres funciones casi iguales, que solo se diferencian en la condición. Es mejor escribir **una** función que recorra los eventos y reciba la condición como callback:

```ts
type Criterio = (evento: IEvento) => boolean;

const contarEventos = (eventos: IEvento[], cumpleCriterio: Criterio): number => {
  let total = 0;

  for (const evento of eventos) {
    if (cumpleCriterio(evento)) {
      total++;
    }
  }

  return total;
};
```

El tipo `Criterio` describe qué callback se espera: una función que recibe un `IEvento` y devuelve un `boolean`. Una función que devuelve un booleano para decidir si un elemento cumple una condición se llama **predicado**.

Ahora la condición se decide en cada llamada:

```ts
const esGratuito: Criterio = (evento) => evento.precioEntrada === 0;
const estaAgotado: Criterio = (evento) => evento.entradasVendidas >= evento.aforoTotal;

contarEventos(eventos, esGratuito);    // 1
contarEventos(eventos, estaAgotado);   // 1
```

### 5.3. Callbacks escritos en la llamada

Cuando un callback solo se usa una vez, lo habitual es escribirlo directamente en la llamada como función flecha, sin nombre:

```ts
contarEventos(eventos, (evento) => evento.localidad.includes("Valencia"));   // 3
contarEventos(eventos, (evento) => evento.precioEntrada > 40);               // 1
```

No hace falta indicar el tipo de `evento`: TypeScript lo **deduce** del tipo `Criterio` que espera `contarEventos()`. Si dentro del callback escribimos una propiedad que no existe, como `evento.precio`, nos avisará.

### 5.4. Funciones de orden superior

Una **función de orden superior** es la que recibe funciones como argumentos, devuelve una función, o ambas cosas. `contarEventos()` y `addEventListener()` lo son.

Este patrón separa **qué se recorre** de **qué se hace con cada elemento**. La función de orden superior se escribe y se prueba una vez; los callbacks, que son pequeños, cambian en cada caso. En el apartado 7 veremos que los arrays incluyen funciones de orden superior para casi todo: `filter()`, `map()`, `find()`, `reduce()` o `sort()`.

### 5.5. Funciones que crean funciones

Una función también puede **devolver** otra función. Así podemos fabricar callbacks a medida:

```ts
const crearFiltroCategoria = (categoria: string): Criterio => {
  return (evento) => evento.categoria === categoria;
};

const esTeatro = crearFiltroCategoria("Teatro");
const esMusica = crearFiltroCategoria("Música");

contarEventos(eventos, esTeatro);   // 1
contarEventos(eventos, esMusica);   // 1
```

Cada función creada **recuerda** el valor de `categoria` con el que se creó, aunque `crearFiltroCategoria()` ya haya terminado. A esta capacidad de una función de recordar las variables del lugar donde se creó se la llama **clausura** (*closure*).

Otro ejemplo: una función que crea funciones de descuento.

```ts
const crearDescuento = (porcentaje: number): ((precio: number) => number) => {
  return (precio) => precio - (precio * porcentaje) / 100;
};

const descuentoJoven = crearDescuento(20);
const descuentoGrupo = crearDescuento(10);

descuentoJoven(35);   // 28
descuentoGrupo(35);   // 31.5
```

### 5.6. Callbacks síncronos y asíncronos

Un callback **síncrono** se ejecuta durante la llamada a la función que lo recibe: cuando `contarEventos()` termina, todos los callbacks ya se han ejecutado y el resultado está disponible.

Un callback **asíncrono** se ejecuta **más tarde**, cuando ocurre algo: un clic, la llegada de datos o el paso del tiempo. Mientras tanto, el programa continúa:

```ts
console.log("Inicio");

setTimeout(() => {
  console.log("Han pasado dos segundos");
}, 2000);

console.log("Fin");
```

```text
Inicio
Fin
Han pasado dos segundos
```

Los manejadores de eventos de la UP04 son callbacks asíncronos. La programación asíncrona con servidores se estudiará en una unidad posterior; en esta trabajaremos sobre todo con callbacks síncronos.

!!! example "Práctica guiada · Callbacks en la consola"

    En la consola de tu proyecto, crea primero una copia de los datos de prueba:

    ```js
    const eventos = [
      { nombre: "Festival Mediterránea", categoria: "Música", localidad: "Gandia, Valencia", precioEntrada: 35, aforoTotal: 5000, entradasVendidas: 3200 },
      { nombre: "Medusa Festival", categoria: "Música electrónica", localidad: "Cullera, Valencia", precioEntrada: 49.9, aforoTotal: 12000, entradasVendidas: 11970 },
      { nombre: "Nits al Castell", categoria: "Teatro", localidad: "Xàtiva, Valencia", precioEntrada: 0, aforoTotal: 400, entradasVendidas: 400 }
    ];
    ```

    1. Copia la función `contarEventos()` del apartado 5.2 **sin los tipos** y pruébala con `(e) => e.precioEntrada === 0`.
    2. Cuenta los eventos con más del 90 % del aforo vendido.
    3. Define `const esGratuito = (e) => e.precioEntrada === 0;` y escribe `contarEventos(eventos, esGratuito())`, con paréntesis. Lee el error: ¿qué se ha ejecutado y qué ha recibido `contarEventos()` en realidad?
    4. Copia `crearFiltroCategoria()` sin tipos, crea `const esMusica = crearFiltroCategoria("Música")` y comprueba que `esMusica(eventos[1])` vale `false`. ¿Por qué el Medusa Festival no cuenta como música?

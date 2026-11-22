---

title: UP05 · Funciones, colecciones, objetos y módulos · Procesamiento de colecciones

---

Los arrays proporcionan métodos que permiten recorrer, buscar, filtrar y transformar sus elementos. Muchos de ellos reciben un callback que se ejecuta una vez por cada elemento. En los ejemplos partiremos de una colección de objetos `Evento`:

```ts
const eventos: Evento[] = [evento1, evento2, evento3];
```

### 8.1. Recorrido con `forEach()`

`forEach()` ejecuta un callback por cada elemento. El callback recibe el elemento y, si lo necesitamos, su posición:

```ts
eventos.forEach((evento, indice): void => {
  console.log(`${indice + 1}. ${evento.nombre}`);
});
```

`forEach()` sirve para ejecutar acciones, pero no devuelve nada: su resultado es `undefined`. Para crear un nuevo array a partir de otro utilizaremos `map()`, y para seleccionar elementos, `filter()`.

### 8.2. Búsqueda con `find()` y `findIndex()`

`find()` devuelve el primer elemento que cumple una condición, o `undefined` si ninguno la cumple:

```ts
const eventoEncontrado = eventos.find((evento): boolean => evento.id === 2);

if (eventoEncontrado !== undefined) {
  console.log(eventoEncontrado.mostrarResumen());
}
```

`findIndex()` devuelve la posición del primer elemento que cumple la condición, o `-1` si no existe. Es útil para sustituir un elemento:

```ts
const posicion = eventos.findIndex((evento): boolean => evento.id === 2);

if (posicion !== -1) {
  eventos[posicion] = eventoActualizado;
}
```

### 8.3. Filtrado con `filter()`

`filter()` crea un nuevo array con los elementos que cumplen una condición. El array original no se modifica:

```ts
const eventosMusicalesDisponibles = eventos.filter(
  (evento): boolean => evento.categoria === "Música" && !evento.estaAgotado()
);
```

`filter()` puede devolver un array con varios elementos, con uno solo o vacío, pero nunca `undefined`.

!!! info "Los objetos no se duplican"

    `filter()` crea un nuevo array, pero los objetos que contiene son los mismos. Si modificamos un objeto desde el array filtrado, el cambio también será visible desde el original.

### 8.4. Transformación con `map()`

`map()` transforma cada elemento y devuelve un nuevo array con el mismo número de elementos:

```ts
const nombres: string[] = eventos.map((evento): string => evento.nombre);
```

También podemos crear nuevos objetos. Recuerda que, con retorno implícito, el objeto debe ir entre paréntesis:

```ts
interface ResumenEvento {
  id: number;
  nombre: string;
  disponibles: number;
}

const resumenes: ResumenEvento[] = eventos.map(
  (evento): ResumenEvento => ({
    id: evento.id,
    nombre: evento.nombre,
    disponibles: evento.calcularDisponibles()
  })
);
```

### 8.5. Comprobación con `some()` y `every()`

`some()` devuelve `true` si al menos un elemento cumple la condición, y `every()` si la cumplen todos. Ambos dejan de recorrer el array en cuanto conocen la respuesta:

```ts
const hayEventosAgotados = eventos.some((evento): boolean => evento.estaAgotado());

const todosTienenPrecioValido = eventos.every(
  (evento): boolean => evento.precioEntrada >= 0
);
```

### 8.6. Reducción con `reduce()`

`reduce()` combina todos los elementos para obtener un único resultado. Recibe dos argumentos:

1. Un callback con el **acumulador** y el **elemento actual**, que devuelve el nuevo valor del acumulador.
2. El **valor inicial** del acumulador.

```ts
const recaudacionTotal = eventos.reduce(
  (acumulador: number, evento: Evento): number =>
    acumulador + evento.precioEntrada * evento.entradasVendidas,
  0
);
```

En cada iteración se suma la recaudación del evento al total acumulado. Es recomendable indicar siempre el valor inicial, en este caso `0`: facilita la inferencia de tipos y evita errores cuando el array está vacío.

### 8.7. Ordenación con `sort()`

`sort()` recibe un callback que compara dos elementos. Si devuelve un número negativo, el primero se coloca antes; si es positivo, después:

```ts
// De menor a mayor precio.
eventos.sort((a, b): number => a.precioEntrada - b.precioEntrada);

// Por nombre, respetando el orden alfabético del español.
eventos.sort((a, b): number => a.nombre.localeCompare(b.nombre, "es"));
```

!!! warning "`sort()` modifica el array"

    A diferencia de `filter()` y `map()`, `sort()` cambia el orden del array original. Si queremos conservarlo, ordenaremos una copia: `[...eventos].sort(...)`.

### 8.8. Encadenamiento de métodos

Los métodos que devuelven arrays pueden encadenarse. El proceso se ejecuta en orden, de arriba abajo:

```ts
const nombresEventosMusicales = eventos
  .filter((evento): boolean => evento.categoria === "Música")
  .map((evento): string => evento.nombre)
  .sort((a, b): number => a.localeCompare(b, "es"));
```

1. `filter()` selecciona los eventos musicales.
2. `map()` transforma cada evento en su nombre.
3. `sort()` ordena los nombres. Ordena un array nuevo, el que devuelve `map()`, así que `eventos` no cambia.

Si la expresión se vuelve difícil de leer, es preferible dividirla en varias constantes.

### 8.9. Elección del método adecuado

| Necesidad { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Método { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Ejecutar una acción para cada elemento. | `forEach()` |
| Obtener un elemento concreto o su posición. | `find()` / `findIndex()` |
| Seleccionar varios elementos. | `filter()` |
| Transformar todos los elementos. | `map()` |
| Comprobar si alguno o todos cumplen una condición. | `some()` / `every()` |
| Obtener un único resultado acumulado. | `reduce()` |
| Cambiar el orden de los elementos. | `sort()` |

!!! pregunta "Comprueba tu comprensión"

    Necesitamos obtener los nombres de todos los eventos musicales que todavía tengan entradas disponibles. ¿Qué métodos utilizaríamos y en qué orden?

??? success "Posible respuesta"

    Primero utilizaríamos `filter()` para seleccionar los eventos de categoría musical que no estén agotados. Después utilizaríamos `map()` para transformar cada objeto `Evento` en su nombre.

    ```ts
    const nombres = eventos
      .filter(
        (evento) =>
          evento.categoria === "Música" &&
          !evento.estaAgotado()
      )
      .map(
        (evento) => evento.nombre
      );
    ```

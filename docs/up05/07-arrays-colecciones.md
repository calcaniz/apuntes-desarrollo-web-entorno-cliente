---

title: UP05 · Funciones, colecciones, objetos y módulos · Arrays y colecciones

---

Un array permite almacenar varios valores dentro de una misma variable. En TypeScript, todos sus elementos deben ser compatibles con el tipo indicado. En FestWeb utilizaremos arrays para gestionar colecciones de eventos, ubicaciones, organizadores y reservas.

### 7.1. Creación de arrays

Declaramos un array indicando el tipo de sus elementos seguido de `[]`. También existe la sintaxis genérica `Array<T>`, que es equivalente; en esta unidad utilizaremos `tipo[]` por ser más breve:

```ts
const categorias: string[] = ["Música", "Tecnología", "Gastronomía"];
const precios: Array<number> = [35, 20, 15];
```

Un array puede almacenar objetos de una clase. TypeScript comprobará que todos sus elementos sean compatibles con ella:

```ts
const ubicaciones: Ubicacion[] = [
  new Ubicacion("Recinto Mediterráneo", "Cullera", "Avenida del Mar, 25"),
  new Ubicacion("Palau de Congressos", "València", "Avinguda de les Corts Valencianes, 60")
];
```

Cada objeto del array mantiene sus propias propiedades y su estado, y puede ejecutar los métodos de su clase.

### 7.2. Acceso mediante índices

Cada elemento ocupa una posición o índice. El primer elemento se encuentra en la posición `0` y la propiedad `length` indica el número de elementos:

```ts
console.log(eventos[0].mostrarResumen());
console.log(eventos.length);

const ultimoEvento = eventos.at(-1);
```

`at(-1)` devuelve el último elemento, igual que `eventos[eventos.length - 1]`.

Si accedemos a una posición que no existe obtenemos `undefined`, y TypeScript no siempre lo detecta. Cuando no estemos seguros de que la posición exista, utilizaremos el encadenamiento opcional `?.`, que evita acceder a una propiedad de un elemento inexistente:

```ts
console.log(eventos[10]?.nombre);
```

### 7.3. Modificación de elementos

Aunque el array se declare mediante `const`, su contenido puede modificarse. `const` solo impide asignar un array completamente nuevo:

```ts
const categorias: string[] = ["Música", "Tecnología"];

categorias[1] = "Cultura";      // Correcto.
categorias.push("Deporte");     // Correcto.
categorias = ["Deporte"];       // Error: no se puede reasignar.
```

### 7.4. Añadir y eliminar elementos

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Operación { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `push()` { .table-cl-secundario .table-text-bold } | Añade elementos al final. |
| `pop()` { .table-cl-secundario .table-text-bold } | Elimina y devuelve el último elemento. |
| `unshift()` { .table-cl-secundario .table-text-bold } | Añade elementos al principio. |
| `shift()` { .table-cl-secundario .table-text-bold } | Elimina y devuelve el primer elemento. |
| `splice()` { .table-cl-secundario .table-text-bold } | Añade, sustituye o elimina elementos en una posición. |

```ts
eventos.push(nuevoEvento);
eventos.unshift(eventoDestacado);

const eventoEliminado = eventos.pop();   // Evento o undefined si el array está vacío.
```

`splice()` recibe la posición inicial, el número de elementos que deben eliminarse y, opcionalmente, los elementos que se insertan:

```ts
eventos.splice(1, 1);                      // Elimina el elemento de la posición 1.
eventos.splice(1, 0, nuevoEvento);         // Inserta en la posición 1 sin eliminar.
eventos.splice(1, 1, eventoActualizado);   // Sustituye el elemento de la posición 1.
```

!!! warning "Estos métodos modifican el array original"

    Después de ejecutar `push()`, `pop()`, `shift()`, `unshift()` o `splice()`, la colección original habrá cambiado. Debemos utilizarlos únicamente cuando queramos realizar una modificación permanente.

### 7.5. Recorrido de un array

Con `for...of` recorremos directamente los elementos. Si necesitamos conocer la posición, utilizamos un bucle `for` con índice:

```ts
for (const evento of eventos) {
  if (!evento.estaAgotado()) {
    console.log(evento.mostrarResumen());
  }
}

for (let indice = 0; indice < eventos.length; indice++) {
  console.log(`${indice}: ${eventos[indice].nombre}`);
}
```

No utilizaremos `for...in` para recorrer arrays, ya que está pensado para recorrer los nombres de las propiedades de un objeto.

### 7.6. Copia de un array

Asignar un array a otra constante no crea una colección independiente: ambas constantes hacen referencia al mismo array, y los cambios se ven desde las dos.

```ts
const mismoArray = eventos;
mismoArray.push(nuevoEvento);   // También cambia eventos.
```

Para crear un nuevo array utilizamos el operador *spread*:

```ts
const copiaEventos = [...eventos];
const eventosActualizados = [...eventos, nuevoEvento];
```

!!! warning "Copia superficial"

    El operador *spread* crea un nuevo array, pero no duplica los objetos que contiene. Si modificamos `copiaEventos[0].nombre`, el cambio también será visible desde `eventos[0]`, porque es el mismo objeto.

### 7.7. Arrays de solo lectura

Cuando una función únicamente necesita consultar una colección podemos utilizar `readonly`. Así expresamos que la función no debe alterar el array recibido:

```ts
const mostrarEventos = (eventos: readonly Evento[]): void => {
  for (const evento of eventos) {
    console.log(evento.nombre);
  }

  eventos.push(nuevoEvento);   // Error: el array es de solo lectura.
};
```

!!! pregunta "Comprueba tu comprensión"

    Si declaramos un array mediante `const`, ¿podemos añadir o eliminar elementos?

??? success "Posible respuesta"

    Sí. `const` impide asignar un array diferente a la constante, pero no impide modificar el contenido del array existente.

    Por tanto, podemos utilizar métodos como `push()`, `pop()` o `splice()`, aunque no podemos sustituir el array completo mediante una nueva asignación.

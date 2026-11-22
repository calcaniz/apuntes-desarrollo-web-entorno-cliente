---

title: UP05 · Funciones, colecciones, objetos y módulos · Objetos predefinidos de JavaScript

---

JavaScript proporciona objetos predefinidos que permiten resolver operaciones habituales sin tener que programarlas desde cero. Forman parte del lenguaje y están disponibles tanto en JavaScript como en TypeScript. Algunos se utilizan directamente y otros deben instanciarse mediante `new`.

| Objeto { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Utilidad principal { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `String` { .table-cl-secundario .table-text-bold } | Manipular cadenas de texto. |
| `Number` { .table-cl-secundario .table-text-bold } | Trabajar con valores numéricos. |
| `Math` { .table-cl-secundario .table-text-bold } | Realizar operaciones matemáticas. |
| `Date` { .table-cl-secundario .table-text-bold } | Representar y manipular fechas. |
| `JSON` { .table-cl-secundario .table-text-bold } | Convertir objetos en texto y recuperarlos. Lo estudiaremos en el apartado de almacenamiento web. |
| `Object` { .table-cl-secundario .table-text-bold } | Consultar las propiedades de los objetos. |

### 3.1. Cadenas con `String`

Las cadenas disponen de propiedades y métodos para consultar y transformar su contenido:

```ts
const nombreEvento = "  Festival Mediterránea  ";

console.log(nombreEvento.length);
console.log(nombreEvento.trim());
console.log(nombreEvento.toUpperCase());
console.log(nombreEvento.includes("Mediterránea"));
```

Los métodos de `String` no modifican la cadena original: devuelven una nueva cadena con el resultado.

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `trim()` { .table-cl-secundario .table-text-bold } | Elimina espacios al principio y al final. |
| `toUpperCase()` / `toLowerCase()` { .table-cl-secundario .table-text-bold } | Convierte el texto a mayúsculas o minúsculas. |
| `includes()` { .table-cl-secundario .table-text-bold } | Comprueba si contiene un texto. |
| `startsWith()` { .table-cl-secundario .table-text-bold } | Comprueba cómo comienza la cadena. |
| `replace()` { .table-cl-secundario .table-text-bold } | Sustituye una parte del texto. |
| `split()` { .table-cl-secundario .table-text-bold } | Divide la cadena y devuelve un array. |

### 3.2. Números con `Number`

`Number` permite convertir valores, comprobar si el resultado es válido y darle formato:

```ts
const precio = Number("35.50");

console.log(Number.isNaN(precio));
console.log(precio.toFixed(2));
console.log(precio.toLocaleString("es-ES"));
```

`toFixed()` y `toLocaleString()` devuelven una cadena, no un número.

### 3.3. Operaciones matemáticas con `Math`

`Math` proporciona métodos matemáticos. Se utiliza directamente y no debe instanciarse con `new`.

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Operación { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `Math.round()` { .table-cl-secundario .table-text-bold } | Redondea al entero más próximo. |
| `Math.floor()` { .table-cl-secundario .table-text-bold } | Redondea hacia abajo. |
| `Math.ceil()` { .table-cl-secundario .table-text-bold } | Redondea hacia arriba. |
| `Math.max()` / `Math.min()` { .table-cl-secundario .table-text-bold } | Devuelve el valor mayor o menor. |
| `Math.random()` { .table-cl-secundario .table-text-bold } | Genera un número aleatorio entre 0 (incluido) y 1 (excluido). |

```ts
console.log(Math.round(4.67));
console.log(Math.max(35, 20, 45));

// Número entero aleatorio entre 1 y 1000, ambos incluidos.
const identificador = Math.floor(Math.random() * 1000) + 1;
```

### 3.4. Fechas con `Date`

Los objetos `Date` representan un instante concreto y, a diferencia de `Math`, deben crearse mediante `new`:

```ts
const ahora = new Date();

// El mes comienza en cero: agosto es el mes 7.
const fechaEvento = new Date(2027, 7, 12);

console.log(fechaEvento.getFullYear());
console.log(fechaEvento.getMonth());
console.log(fechaEvento.toLocaleDateString("es-ES"));

if (fechaEvento.getTime() > ahora.getTime()) {
  console.log("El evento todavía no se ha celebrado");
}
```

Los meses comienzan en la posición cero: enero es `0` y diciembre es `11`. Para comparar fechas utilizamos su marca de tiempo, que obtenemos con `getTime()`.

!!! warning "Fecha de calendario e instante no son lo mismo"

    `new Date("2027-08-12")` interpreta la cadena como la medianoche en UTC. Al mostrarla en la zona horaria local, en algunas regiones puede aparecer el día anterior. Para una fecha local es más seguro el constructor numérico `new Date(2027, 7, 12)`.

    Un concierto que comienza a las 20:00 es un instante concreto y debe indicar su zona horaria: `new Date("2027-08-12T20:00:00+02:00")`. La terminación `Z` indicaría que la hora está expresada en UTC.

### 3.5. Propiedades de objetos con `Object`

`Object` proporciona métodos que devuelven arrays con la estructura de un objeto:

```ts
const evento = {
  nombre: "Festival Mediterránea",
  categoria: "Música",
  precio: 35
};

console.log(Object.keys(evento));    // Nombres de las propiedades.
console.log(Object.values(evento));  // Sus valores.
console.log(Object.entries(evento)); // Parejas [propiedad, valor].
```

!!! warning "No utilizar objetos envoltorio"

    Aunque es posible escribir `new String()`, `new Number()` o `new Boolean()`, en el código habitual deben utilizarse los tipos primitivos `string`, `number` y `boolean`.

!!! pregunta "Comprueba tu comprensión"

    ¿Por qué podemos utilizar directamente `Math.round()`, pero para trabajar con una fecha debemos crear previamente un objeto mediante `new Date()`?

??? success "Posible respuesta"

    `Math` proporciona métodos estáticos que pertenecen al propio objeto y pueden utilizarse directamente. En cambio, cada objeto `Date` representa una fecha concreta, por lo que es necesario crear una instancia que almacene ese valor.

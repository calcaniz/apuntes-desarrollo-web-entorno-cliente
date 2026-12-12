---

title: UP05 · Funciones, colecciones, objetos y módulos · Objetos predefinidos de JavaScript

---

!!! abstract "Sesión 1 · Objetos y funciones"

    **Apartados:** 2. Objetos predefinidos · 3. Funciones · 4. Parámetros, retorno y funciones flecha

    **Al terminar la sesión serás capaz de:**

    - Utilizar los métodos de `String`, `Number`, `Math`, `Date` y `Object` para resolver operaciones habituales.
    - Distinguir las funciones del lenguaje de las que proporciona el navegador.
    - Definir funciones tipadas como constantes con funciones flecha, e invocarlas.
    - Utilizar parámetros opcionales, valores predeterminados, objetos de opciones y parámetros *rest*.
    - Aplicar el retorno anticipado y el retorno implícito.

    **Actividad de la sesión:** A05.01. Utilidades de formato.

En FestWeb necesitamos constantemente operaciones parecidas: quitar los espacios que sobran en un nombre, mostrar un precio con dos decimales, redondear un porcentaje, comparar dos fechas o recorrer las propiedades de un evento. No hace falta programarlas desde cero: JavaScript incluye **objetos predefinidos** que ya las resuelven.

Los objetos predefinidos forman parte del propio lenguaje, así que están disponibles igual en JavaScript que en TypeScript, en el navegador y fuera de él:

| Objeto { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué lo usaremos en FestWeb { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `String` { .table-cl-secundario .table-text-bold } | Limpiar, buscar y transformar textos: nombres, localidades, fechas en formato texto. |
| `Number` { .table-cl-secundario .table-text-bold } | Convertir los valores del formulario y dar formato a los precios. |
| `Math` { .table-cl-secundario .table-text-bold } | Redondear, obtener máximos y mínimos y generar números aleatorios. |
| `Date` { .table-cl-secundario .table-text-bold } | Saber qué día es hoy y comparar fechas. |
| `Object` { .table-cl-secundario .table-text-bold } | Recorrer las propiedades de un objeto. |
| `JSON` { .table-cl-secundario .table-text-bold } | Convertir datos en texto y recuperarlos. Lo estudiaremos en el apartado 8. |

Algunos se utilizan directamente, como `Math.round()`, y otros representan un valor concreto que hay que crear, como una fecha con `new Date()`.

### 2.1. Cadenas con `String`

Todas las cadenas tienen la propiedad `length` y los métodos de `String`:

```ts
const nombre = "  Festival Mediterránea  ";

nombre.length;                     // 25: cuenta también los espacios.
nombre.trim();                     // "Festival Mediterránea"
nombre.trim().toUpperCase();       // "FESTIVAL MEDITERRÁNEA"
nombre.includes("Mediterránea");   // true
```

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `trim()` { .table-cl-secundario .table-text-bold } | Quita los espacios del principio y del final. |
| `toUpperCase()` / `toLowerCase()` { .table-cl-secundario .table-text-bold } | Convierte a mayúsculas o minúsculas. |
| `includes(texto)` { .table-cl-secundario .table-text-bold } | Indica si la cadena contiene el texto. Distingue mayúsculas de minúsculas. |
| `startsWith(texto)` / `endsWith(texto)` { .table-cl-secundario .table-text-bold } | Indica si empieza o termina por el texto. |
| `slice(inicio, fin)` { .table-cl-secundario .table-text-bold } | Extrae un fragmento. Con índices negativos cuenta desde el final. |
| `replace(a, b)` / `replaceAll(a, b)` { .table-cl-secundario .table-text-bold } | Sustituye la primera aparición o todas. |
| `split(separador)` { .table-cl-secundario .table-text-bold } | Divide la cadena y devuelve un array de fragmentos. |
| `padStart(longitud, relleno)` { .table-cl-secundario .table-text-bold } | Rellena por la izquierda hasta la longitud indicada. |

Las cadenas son **inmutables**: ningún método modifica la cadena original, todos devuelven una cadena nueva. Por eso, si queremos conservar el resultado, debemos guardarlo:

```ts
let localidad = "  Gandia ";
localidad.trim();               // Devuelve "Gandia", pero localidad no cambia.
localidad = localidad.trim();   // Ahora sí.
```

Varios métodos pueden encadenarse, porque cada uno devuelve una cadena. Por ejemplo, para convertir una fecha guardada como `"2027-08-14"` en `"14/08/2027"`:

```ts
const fecha = "2027-08-14";

const partes = fecha.split("-");               // ["2027", "08", "14"]
const fechaFormateada = partes.reverse().join("/");  // "14/08/2027"
```

`split()` devuelve un array; `reverse()` y `join()` son métodos de los arrays, que veremos en el apartado 6.

!!! nota "Búsquedas sin distinguir mayúsculas"

    `includes()` distingue mayúsculas, minúsculas y tildes: `"Mediterránea".includes("medi")` vale `false`. Para que un buscador encuentre el evento escriba lo que escriba la persona usuaria, convertimos los dos textos a minúsculas antes de comparar:

    ```ts
    "Festival Mediterránea".toLowerCase().includes("MEDI".toLowerCase());   // true
    ```

### 2.2. Números con `Number`

Los valores que llegan de un formulario son siempre cadenas. `Number()` los convierte y `Number.isNaN()` comprueba si la conversión ha fallado:

```ts
Number("35.50");                 // 35.5
Number("");                      // 0: ¡cuidado con los campos vacíos!
Number("treinta");               // NaN (Not a Number)

Number.isNaN(Number("treinta")); // true
Number.isInteger(5000);          // true
Number.isInteger(49.9);          // false
```

Para mostrar números utilizamos dos métodos que devuelven **cadenas**, no números:

```ts
const precio = 49.9;

precio.toFixed(2);                                    // "49.90": siempre con punto.
precio.toLocaleString("es-ES");                       // "49,9": formato español.
precio.toLocaleString("es-ES", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});                                                   // "49,90"
```

!!! warning "Los decimales no son exactos"

    `0.1 + 0.2` vale `0.30000000000000004`, porque los ordenadores guardan los decimales en binario. Por eso nunca comparamos importes con `===` después de operar con ellos: los redondeamos antes de mostrarlos o de compararlos.

### 2.3. Operaciones matemáticas con `Math`

`Math` agrupa funciones y constantes matemáticas. No se crea con `new`: se utiliza directamente.

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Operación { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `Math.round(x)` { .table-cl-secundario .table-text-bold } | Redondea al entero más próximo. |
| `Math.floor(x)` / `Math.ceil(x)` { .table-cl-secundario .table-text-bold } | Redondea hacia abajo o hacia arriba. |
| `Math.max(a, b, …)` / `Math.min(a, b, …)` { .table-cl-secundario .table-text-bold } | Devuelve el mayor o el menor de los valores. |
| `Math.abs(x)` { .table-cl-secundario .table-text-bold } | Devuelve el valor absoluto. |
| `Math.random()` { .table-cl-secundario .table-text-bold } | Devuelve un número aleatorio entre 0 (incluido) y 1 (excluido). |

En FestWeb, `Math` resuelve problemas muy concretos:

```ts
// Porcentaje de ocupación, sin decimales.
const ocupacion = Math.round((3200 / 5000) * 100);   // 64

// Entradas disponibles: nunca menos de 0, aunque los datos sean erróneos.
const disponibles = Math.max(0, 400 - 420);          // 0

// Número entero aleatorio entre 1 y 1000, ambos incluidos.
const sorteo = Math.floor(Math.random() * 1000) + 1;
```

`Math.max(0, valor)` es un recurso muy habitual: devuelve el mayor de los dos números, así que el resultado nunca baja de cero.

### 2.4. Fechas con `Date`

Un objeto `Date` representa un **instante** concreto. A diferencia de `Math`, hay que crearlo con `new`:

```ts
const ahora = new Date();                  // Este instante.
const evento = new Date(2027, 7, 14);      // 14 de agosto de 2027, a las 00:00 locales.

evento.getFullYear();                      // 2027
evento.getMonth();                         // 7: los meses empiezan en 0.
evento.getDate();                          // 14: el día del mes.
evento.getDay();                           // 6: el día de la semana (0 es domingo).
evento.toLocaleDateString("es-ES");        // "14/8/2027"
```

Los meses empiezan en **cero**: enero es `0` y diciembre es `11`. Es una fuente de errores muy frecuente.

Para comparar dos fechas comparamos sus marcas de tiempo, que se obtienen con `getTime()`: el número de milisegundos transcurridos desde el 1 de enero de 1970.

```ts
if (evento.getTime() > ahora.getTime()) {
  console.log("El evento todavía no se ha celebrado");
}
```

!!! importante "En FestWeb guardamos las fechas como texto `AAAA-MM-DD`"

    El campo `<input type="date">` devuelve la fecha como texto: `"2027-08-14"`. Guardarla así tiene tres ventajas: no depende de la zona horaria, se puede convertir a JSON sin cambios y **se ordena alfabéticamente igual que cronológicamente**, porque el año va delante. Por eso `"2027-08-14" < "2027-08-16"` vale `true`.

    Cuando necesitemos la fecha de hoy en ese formato, usaremos `new Date().toLocaleDateString("sv-SE")`: el formato sueco coincide con `AAAA-MM-DD`.

!!! warning "`new Date("2027-08-14")` no es medianoche en España"

    Una cadena con solo la fecha se interpreta como la medianoche **en UTC**. En algunas zonas horarias, al mostrarla aparece el día anterior. Si necesitamos un objeto `Date` a partir de una fecha local, es más seguro el constructor numérico: `new Date(2027, 7, 14)`.

### 2.5. Propiedades de los objetos con `Object`

Un objeto agrupa propiedades con nombre. `Object` ofrece métodos para consultar esas propiedades como arrays:

```ts
const resumen = { nombre: "Nits al Castell", categoria: "Teatro", precio: 0 };

Object.keys(resumen);      // ["nombre", "categoria", "precio"]
Object.values(resumen);    // ["Nits al Castell", "Teatro", 0]
Object.entries(resumen);   // [["nombre", "Nits al Castell"], ["categoria", "Teatro"], ["precio", 0]]
```

Son útiles para recorrer un objeto cuyas propiedades no conocemos de antemano, por ejemplo para mostrar una ficha con todos los datos de un evento:

```ts
for (const [propiedad, valor] of Object.entries(resumen)) {
  console.log(`${propiedad}: ${valor}`);
}
```

### 2.6. Objetos predefinidos y orientación a objetos

En la UP03 vimos que una clase es un molde y que cada objeto creado con `new` es una **instancia** con su propio estado. Los objetos predefinidos siguen el mismo modelo:

- `Date` es una clase: cada `new Date()` crea una instancia con su propio instante, y sus métodos (`getFullYear()`, `toLocaleDateString()`) se aplican a esa instancia.
- `Math` no es una clase: es un objeto único que agrupa métodos **estáticos**. No tendría sentido crear varios.
- `String` y `Number` tienen métodos de instancia, como `nombre.trim()`, y métodos estáticos, como `Number.isNaN()`.

!!! warning "No crees objetos envoltorio"

    Es posible escribir `new String("FestWeb")` o `new Number(35)`, pero no debe hacerse: se obtiene un objeto en lugar de un valor primitivo, y las comparaciones fallan (`new Number(35) === 35` vale `false`). Utiliza siempre los tipos primitivos `string`, `number` y `boolean`: JavaScript les da acceso a los métodos automáticamente.

!!! example "Práctica guiada · Objetos predefinidos en la consola"

    Abre tu proyecto de FestWeb con `npm run dev`, abre las herramientas de desarrollo (`F12`) y ve a la pestaña **Consola**. Escribe cada expresión y comprueba el resultado antes de pasar a la siguiente.

    1. `"  Nits al Castell ".trim().length`. ¿Por qué no da 18, como la cadena original?
    2. `"2027-08-21".split("-")` y, a continuación, `"2027-08-21".split("-").reverse().join("/")`.
    3. `(49.9).toFixed(2)` y `typeof (49.9).toFixed(2)`. ¿Qué tipo devuelve?
    4. `(49.9).toFixed(2).replace(".", ",") + " €"`.
    5. `Math.max(0, 400 - 420)` y `Math.round(11970 / 12000 * 100)`.
    6. `new Date().toLocaleDateString("sv-SE")` y `"2027-08-14" < new Date().toLocaleDateString("sv-SE")`.
    7. `Object.keys({ id: 1, nombre: "Medusa Festival" })`.

    Guarda las expresiones de los pasos 2 y 4: son la base de las funciones de la A05.01.

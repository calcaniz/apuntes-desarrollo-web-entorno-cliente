---

title: UP02 · Fundamentos de JavaScript · Tipos de datos

---

Los valores utilizados por un programa pueden representar textos, números, respuestas lógicas o la ausencia de información. El **tipo de dato** determina qué representa un valor y qué operaciones pueden realizarse con él.

JavaScript utiliza tipado dinámico: el tipo pertenece al valor almacenado y no se indica al declarar la variable.

```js
const nombreEvento = "Festival Mediterránea";
const precioEntrada = 35;
const eventoDisponible = true;
```

En este ejemplo:

- `"Festival Mediterránea"` es una cadena de texto.
- `35` es un número.
- `true` es un valor lógico.

!!! salto-pagina-pdf ""

### 5.1. Tipos primitivos

Los tipos primitivos principales de JavaScript son:

| Tipo { .table-main-column .table-bg-principal .table-cl-secundario } | Ejemplo { .table-content .table-bg-principal .table-cl-secundario } | Utilidad { .table-full-container .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `string` | `"Música"` | Representa texto. |
| `number` | `35` | Representa números enteros y decimales. |
| `boolean` | `true` | Representa un valor verdadero o falso. |
| `undefined` | `undefined` | Indica que todavía no se ha asignado un valor. |
| `null` | `null` | Representa intencionadamente la ausencia de un valor. |
| `bigint` | `123n` | Representa números enteros muy grandes. |
| `symbol` | `Symbol()` | Crea identificadores únicos. |

Durante esta unidad utilizaremos principalmente `string`, `number`, `boolean`, `undefined` y `null`.

!!! salto-pagina-pdf ""


### 5.2. Cadenas de texto

El tipo `string` permite almacenar texto. Las cadenas pueden escribirse utilizando comillas dobles, comillas simples o acentos graves.

```js
const nombreEvento = "Festival Mediterránea";
const categoria = 'Música';
const localidad = `Valencia`;
```

Utilizaremos preferentemente un mismo estilo de comillas en todo el proyecto.

Si una cadena contiene el mismo tipo de comilla utilizado para delimitarla, podemos utilizar el carácter de escape `\`:

```js
const mensaje = "El evento se llama \"Festival Mediterránea\"";
```

También podemos combinar distintos tipos de comillas:

```js
const mensaje = 'El evento se llama "Festival Mediterránea"';
```

#### Plantillas literales

Las cadenas delimitadas mediante acentos graves se denominan **plantillas literales**. Permiten insertar variables y expresiones mediante `${}`:

```js
const nombreEvento = "Festival Mediterránea";
const precioEntrada = 35;

console.log(`La entrada para ${nombreEvento} cuesta ${precioEntrada} €`);
```

También permiten conservar saltos de línea:

```js
const resumen = `Festival Mediterránea
Categoría: Música
Precio: 35 €`;

console.log(resumen);
```

#### Propiedad `length`

La propiedad `length` permite conocer el número de caracteres de una cadena:

```js
const nombreEvento = "Festival Mediterránea";

console.log(nombreEvento.length);
```

Los métodos específicos para trabajar con cadenas se estudiarán con los objetos predefinidos del lenguaje.

### 5.3. Números

JavaScript utiliza principalmente el tipo `number` para representar tanto números enteros como decimales:

```js
const aforoTotal = 5000;
const precioEntrada = 35.5;
const descuento = 0.15;
```

Los valores decimales se escriben utilizando un punto:

```js
const precio = 24.95;
```

Aunque en español solemos utilizar una coma decimal, escribir `24,95` no representa el número decimal esperado en JavaScript.

El tipo `number` permite realizar operaciones aritméticas:

```js
const precioEntrada = 35;
const cantidad = 3;
const total = precioEntrada * cantidad;

console.log(total);
```

#### Valores numéricos especiales

JavaScript dispone de algunos valores numéricos especiales:

```js
console.log(10 / 0);          // Infinity
console.log(-10 / 0);         // -Infinity
console.log("FestWeb" * 2);   // NaN
```

`NaN` significa *Not a Number* y representa el resultado de una operación numérica que no puede producir un número válido.

Aunque su nombre indique lo contrario, JavaScript considera que `NaN` pertenece al tipo `number`:

```js
console.log(typeof NaN);
```

Los valores `Infinity`, `-Infinity` y `NaN` se estudiarán con más detalle al trabajar las conversiones de tipos.

### 5.4. Valores lógicos

El tipo `boolean` únicamente puede contener dos valores:

```js
const eventoDisponible = true;
const entradasAgotadas = false;
```

Los valores lógicos permiten representar situaciones con dos estados:

- Disponible o no disponible.
- Inscripción abierta o cerrada.
- Evento destacado o no destacado.
- Mayor o menor de edad.
- Operación correcta o incorrecta.

También se obtienen como resultado de comparaciones:

```js
const entradasVendidas = 3200;
const aforoTotal = 5000;

const quedanEntradas = entradasVendidas < aforoTotal;

console.log(quedanEntradas);
```

Las expresiones lógicas se utilizarán posteriormente para construir estructuras condicionales.

### 5.5. El valor `undefined`

Una variable declarada sin un valor inicial contiene automáticamente `undefined`:

```js
let fechaEvento;

console.log(fechaEvento);
```

`undefined` suele indicar que el programa todavía no ha proporcionado un valor.

```js
console.log(typeof fechaEvento);
```

Siempre que sea posible, inicializaremos las variables al declararlas para evitar estados imprevistos.

### 5.6. El valor `null`

`null` representa la ausencia intencionada de un valor.

```js
const fechaCancelacion = null;
```

En este ejemplo, hemos indicado expresamente que el evento no tiene una fecha de cancelación.

La diferencia conceptual es:

- `undefined`: todavía no existe un valor asignado.
- `null`: se ha asignado expresamente la ausencia de valor.

```js
let patrocinador;
const fechaCancelacion = null;

console.log(patrocinador);
console.log(fechaCancelacion);
```

Por una peculiaridad histórica de JavaScript, `typeof null` devuelve `"object"`:

```js
console.log(typeof null);
```

Esto no significa que `null` sea realmente un objeto. Debemos recordar esta particularidad al comprobar tipos.

### 5.7. Los tipos `bigint` y `symbol`

`bigint` permite representar números enteros que superan el rango seguro del tipo `number`. Se escribe añadiendo `n` al final:

```js
const identificadorMuyGrande = 9007199254740993n;
```

`symbol` permite crear valores únicos:

```js
const identificador = Symbol("evento");
```

Estos tipos forman parte de JavaScript, pero no serán necesarios para las primeras funcionalidades de FestWeb.

### 5.8. El operador `typeof`

El operador `typeof` permite consultar el tipo de un valor:

```js
console.log(typeof "Festival Mediterránea");
console.log(typeof 35);
console.log(typeof true);
console.log(typeof undefined);
```

También puede aplicarse a variables:

```js
const nombreEvento = "Festival Mediterránea";
const precioEntrada = 35;
const disponible = true;

console.log(typeof nombreEvento);
console.log(typeof precioEntrada);
console.log(typeof disponible);
```

Los principales resultados son:

| Valor { .table-main-column .table-bg-principal .table-cl-secundario } | Resultado de `typeof` { .table-full-container .table-bg-principal .table-cl-secundario } |
|---|---|
| `"FestWeb"` | `"string"` |
| `35` | `"number"` |
| `true` | `"boolean"` |
| `undefined` | `"undefined"` |
| `123n` | `"bigint"` |
| `Symbol()` | `"symbol"` |
| `null` | `"object"` |
| `NaN` | `"number"` |

!!! warning "Dos particularidades"

    `typeof null` devuelve `"object"` y `typeof NaN` devuelve `"number"`. Son comportamientos propios del lenguaje que debemos conocer.

### 5.9. Cambio dinámico de tipo

Una variable declarada con `let` puede almacenar valores de tipos diferentes durante su ejecución:

```js
let dato = "Festival Mediterránea";
console.log(typeof dato);

dato = 35;
console.log(typeof dato);

dato = true;
console.log(typeof dato);
```

Esta posibilidad se denomina **tipado dinámico**.

Aunque el lenguaje lo permite, no es recomendable utilizar una misma variable para representar conceptos diferentes:

```js
let precioEntrada = 35;

// Debe evitarse:
// precioEntrada = "Festival Mediterránea";
```

Mantener un significado estable reduce los errores y mejora la legibilidad.

### 5.10. Análisis de los datos de FestWeb

Vamos a identificar los tipos adecuados para representar la información de un evento.

#### Datos disponibles

- Nombre: **Festival Mediterránea**.
- Categoría: **Música**.
- Precio de la entrada: **35,50 €**.
- Aforo total: **5000 personas**.
- Inscripción abierta: **sí**.
- Evento destacado: **no**.
- Fecha de cancelación: **no existe**.
- Patrocinador: **todavía no se conoce**.

#### Resultado esperado

El programa deberá mostrar:

```text
Festival Mediterránea: string
Música: string
35.5: number
5000: number
true: boolean
false: boolean
null: object
undefined: undefined
```

!!! example "Práctica guiada · Análisis de los datos de FestWeb"

    Escribe el programa paso a paso:

    1. Elegiremos un identificador para cada dato.
    2. Determinaremos qué valor debe almacenarse.
    3. Comprobaremos cada tipo mediante `typeof`.
    4. Analizaremos los resultados especiales de `null` y `undefined`.
    5. Revisaremos si los nombres elegidos describen correctamente la información.

!!! tip "Para practicar más"

    Representa mediante variables y constantes los datos de otro evento de FestWeb. Incluye, como mínimo:

    - Dos cadenas de texto.
    - Dos números.
    - Dos valores lógicos.
    - Un valor `null`.
    - Una variable sin inicializar.

    Muestra en la consola el valor y el tipo de cada dato utilizando `typeof`.

### Resumen de la sesión 1

- **JavaScript** es el único lenguaje que los navegadores ejecutan de forma nativa. Su estándar es **ECMAScript**, y **TypeScript** añade tipos estáticos sobre él pero se convierte en JavaScript antes de ejecutarse.
- Un programa es una secuencia de **instrucciones**. JavaScript distingue mayúsculas de minúsculas, y `console.log()` muestra valores en la consola del navegador.
- Las **plantillas literales** (`` `Precio: ${precio} €` ``) insertan valores dentro de un texto.
- Hay tres tipos de error iniciales: de **sintaxis** (el código no se puede leer), de **referencia** (se usa un identificador que no existe) y **lógico** (el programa funciona pero calcula mal).
- Se declara con `const` por defecto y con `let` solo si el valor va a cambiar. No se usa `var`.
- Los identificadores deben ser descriptivos y seguir la notación `camelCase`.
- Los tipos primitivos más usados son `string`, `number`, `boolean`, `undefined` y `null`. El tipo pertenece al **valor**, no a la variable (tipado dinámico).
- `undefined` indica que una variable todavía no tiene valor; `null` indica una ausencia de valor **intencionada**. `typeof null` devuelve `"object"` por un error histórico del lenguaje.

### Autoevaluación de la sesión 1

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Por qué conviene aprender JavaScript antes que TypeScript si FestWeb acabará usando TypeScript?"

    Porque TypeScript se convierte en JavaScript para ejecutarse: el navegador solo ejecuta JavaScript. Los tipos de TypeScript ayudan durante el desarrollo, pero el comportamiento en ejecución (conversiones, ámbitos, errores) es el de JavaScript (apartados 2.4 y 2.6).

??? question "2. El programa muestra `38` al calcular el precio de 3 entradas de 35 €, y la consola no indica ningún error. ¿Qué tipo de error es?"

    Un error lógico: el programa se ejecuta, pero el cálculo es incorrecto porque suma (`35 + 3`) en lugar de multiplicar. La consola no lo detecta; hay que comparar el resultado con el esperado (apartado 3.7).

??? question "3. `console.log(precioentrada)` produce `ReferenceError: precioentrada is not defined`, aunque has declarado `precioEntrada`. ¿Por qué?"

    Porque JavaScript distingue mayúsculas de minúsculas: `precioentrada` y `precioEntrada` son identificadores distintos, y el primero no existe (apartados 3.3 y 4.9).

??? question "4. ¿Declararías con `let` o con `const` el aforo de un evento y las entradas vendidas? Justifica."

    El aforo con `const`, porque no cambia durante la ejecución. Las entradas vendidas con `let`, porque aumentan con cada venta. La regla es usar `const` por defecto y `let` solo cuando el valor deba reasignarse (apartados 4.3 y 4.4).

??? question "5. ¿Qué problema tiene llamar `n`, `p` y `t` a la cantidad, el precio y el total?"

    No dicen qué contienen: quien lee el código (incluso tú, dentro de unas semanas) tiene que deducirlo. `cantidadEntradas`, `precioEntrada` y `totalCompra` hacen el código comprensible sin comentarios (apartado 4.7).

??? question "6. ¿Qué devuelven `typeof 35.5`, `typeof "35"` y `typeof true`?"

    `"number"`, `"string"` y `"boolean"`. JavaScript no distingue entre enteros y decimales: los dos son `number`. Las comillas convierten el valor en una cadena aunque contenga cifras (apartados 5.3 y 5.8).

??? question "7. El patrocinador de un evento todavía no se conoce y el evento no tiene fecha de cancelación. ¿Qué valor usarías en cada caso?"

    Para el patrocinador, una variable sin inicializar (`undefined`): el dato aún no se ha asignado. Para la fecha de cancelación, `null`: sabemos que no existe y lo indicamos de forma intencionada (apartados 5.5 y 5.6).

??? question "8. ¿Qué muestra `typeof null`? ¿Significa que `null` es un objeto?"

    Muestra `"object"`, pero `null` es un valor primitivo. Es un error histórico del lenguaje que se mantiene por compatibilidad. Para comprobar si un valor es `null` se compara con `=== null` (apartado 5.8).

!!! salto-pagina-pdf ""

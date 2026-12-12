---

title: UP05 · Funciones, colecciones, objetos y módulos · Parámetros, retorno y funciones flecha

---

En el apartado anterior hemos definido funciones sencillas. Ahora las haremos más flexibles: con parámetros que pueden omitirse, con opciones con nombre y con un número variable de argumentos. TypeScript comprobará en cada llamada que los datos sean correctos.

### 4.1. Parámetros obligatorios

Por defecto, todos los parámetros son obligatorios. TypeScript comprueba el número de argumentos, el tipo de cada uno y el tipo del valor devuelto:

```ts
const calcularRecaudacion = (precioEntrada: number, entradasVendidas: number): number => {
  return precioEntrada * entradasVendidas;
};

calcularRecaudacion(35, 3200);        // Correcto: 112000.
calcularRecaudacion(35);              // Error: falta un argumento.
calcularRecaudacion("35", 3200);      // Error: "35" no es un number.
calcularRecaudacion(35, 3200, 10);    // Error: sobra un argumento.
```

En JavaScript, las tres últimas llamadas se ejecutarían sin avisar y producirían resultados erróneos (`NaN`, `112000` por conversión automática o el argumento sobrante ignorado). Detectar estos errores **antes de ejecutar** es la principal ventaja de tipar las funciones.

### 4.2. Parámetros opcionales y valores predeterminados

Un parámetro **opcional** se marca con `?`. Si no se indica, vale `undefined`, y podemos sustituirlo por un valor con el operador `??`:

```ts
const describirEvento = (nombre: string, localidad?: string): string => {
  return `${nombre} (${localidad ?? "Lugar por confirmar"})`;
};

describirEvento("Nits al Castell");                       // "Nits al Castell (Lugar por confirmar)"
describirEvento("Nits al Castell", "Xàtiva, Valencia");   // "Nits al Castell (Xàtiva, Valencia)"
```

Un parámetro también puede tener un **valor predeterminado**, que se usa cuando no se indica el argumento:

```ts
const aplicarDescuento = (precio: number, porcentaje: number = 0): number => {
  return precio - (precio * porcentaje) / 100;
};

aplicarDescuento(35);       // 35: sin descuento.
aplicarDescuento(35, 20);   // 28
```

Los parámetros opcionales y los que tienen valor predeterminado se sitúan **después** de los obligatorios.

!!! warning "`??` no es lo mismo que `||`"

    `a ?? b` devuelve `b` solo cuando `a` es `null` o `undefined`. En cambio, `a || b` devuelve `b` cuando `a` es **cualquier valor falso**: `false`, `0` o `""`.

    ```ts
    const mostrarPrecio = false;

    mostrarPrecio ?? true;   // false: se respeta el valor indicado.
    mostrarPrecio || true;   // true: ¡se ignora el false!
    ```

    Para los valores predeterminados utilizaremos siempre `??`.

### 4.3. Objeto de opciones

Los argumentos son posicionales. Si una función tiene varios parámetros opcionales y solo queremos indicar el último, tenemos que rellenar los anteriores con `undefined`:

```ts
resumirEvento(evento, undefined, undefined, " | ");
```

La llamada no se entiende: ¿qué significa cada `undefined`? Cuando una función tiene varios parámetros opcionales, es preferible agruparlos en un **objeto de opciones** descrito por una interfaz:

```ts
interface OpcionesResumen {
  mostrarCategoria?: boolean;   // Si no se indica: true.
  mayusculas?: boolean;         // Si no se indica: false.
  separador?: string;           // Si no se indica: " · ".
}

const resumirEvento = (evento: IEvento, opciones: OpcionesResumen = {}): string => {
  const mostrarCategoria = opciones.mostrarCategoria ?? true;
  const mayusculas = opciones.mayusculas ?? false;
  const separador = opciones.separador ?? " · ";

  const nombre = mayusculas ? evento.nombre.toUpperCase() : evento.nombre;

  if (!mostrarCategoria) {
    return nombre;
  }

  return `${nombre}${separador}${evento.categoria}`;
};
```

Ahora cada opción se identifica por su nombre, se indican solo las necesarias y en cualquier orden. El valor predeterminado `= {}` permite invocar la función sin opciones:

```ts
resumirEvento(nits);                                    // "Nits al Castell · Teatro"
resumirEvento(nits, { separador: " | " });              // "Nits al Castell | Teatro"
resumirEvento(nits, { mayusculas: true, mostrarCategoria: false });   // "NITS AL CASTELL"
```

| Parámetros separados { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Objeto de opciones { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Dependen de su posición. | Se identifican por su nombre. |
| Puede ser necesario escribir `undefined`. | Solo se indican las opciones necesarias. |
| Adecuados para uno o dos parámetros. | Adecuado para varios parámetros opcionales. |

### 4.4. Parámetros *rest*

Cuando una función debe aceptar **cualquier número** de argumentos, utilizamos un parámetro *rest*. Se escribe con tres puntos, debe ser el último y reúne los argumentos en un array:

```ts
const calcularTotal = (...precios: number[]): number => {
  let total = 0;

  for (const precio of precios) {
    total += precio;
  }

  return total;
};

calcularTotal(35, 49.9);            // 84.9
calcularTotal(35, 49.9, 0, 12);     // 96.9
calcularTotal();                    // 0
```

Los tres puntos también sirven en sentido contrario, al invocar: `Math.max(...precios)` **reparte** un array como argumentos separados. Este uso se llama *spread* y lo volveremos a ver con los arrays.

### 4.5. Retorno anticipado

Una función puede terminar antes de llegar a su última línea. El **retorno anticipado** consiste en tratar primero los casos especiales o no válidos y salir con `return`; el caso normal queda al final, sin anidar condiciones:

```ts
const calcularOcupacion = (vendidas: number, aforo: number): number => {
  if (aforo <= 0) {
    return 0;
  }

  return Math.round((vendidas / aforo) * 100);
};
```

Compáralo con la versión anidada, que hace lo mismo pero se lee peor cuanto más casos especiales hay:

```ts
const calcularOcupacion = (vendidas: number, aforo: number): number => {
  let resultado = 0;
  if (aforo > 0) {
    resultado = Math.round((vendidas / aforo) * 100);
  }
  return resultado;
};
```

### 4.6. Retorno implícito

Cuando el cuerpo de una función flecha es una **única expresión**, podemos omitir las llaves y `return`: la función devuelve el resultado de esa expresión.

```ts
// Retorno explícito.
const esGratuito = (evento: IEvento): boolean => {
  return evento.precioEntrada === 0;
};

// Retorno implícito: exactamente lo mismo.
const esGratuito = (evento: IEvento): boolean => evento.precioEntrada === 0;
```

Para devolver un **objeto** con retorno implícito hay que rodearlo con paréntesis. Sin ellos, las llaves se interpretarían como el cuerpo de la función:

```ts
interface Entrada {
  eventoId: number;
  precio: number;
}

const crearEntrada = (evento: IEvento): Entrada => ({
  eventoId: evento.id,
  precio: evento.precioEntrada
});
```

El retorno implícito es cómodo para funciones breves. Si la expresión se vuelve larga o necesita varios pasos, volvemos a las llaves y `return`.

### 4.7. Funciones como valores

En JavaScript, una función es un **valor**, como un número o una cadena: puede guardarse en una constante, copiarse en otra o enviarse a otra función. Su tipo describe su **firma**, es decir, los parámetros que recibe y el valor que devuelve:

```ts
type Formateador = (precio: number) => string;

const formatearCorto: Formateador = (precio) => `${precio} €`;
const formatearLargo: Formateador = (precio) => `${precio.toFixed(2).replace(".", ",")} €`;

let formateador = formatearCorto;
formateador(35);                // "35 €"

formateador = formatearLargo;
formateador(35);                // "35,00 €"
```

Como el tipo `Formateador` ya indica los tipos, no hace falta repetirlos en los parámetros. Esta idea, que una función se pueda tratar como un dato, es la base del apartado 5.

### 4.8. Funciones flecha y `this`

Las funciones flecha **no tienen su propio `this`**: utilizan el del lugar donde se escribieron. Esto las hace ideales para callbacks y funciones independientes, pero no para los métodos de una clase, que necesitan que `this` sea el objeto.

| Situación { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Sintaxis recomendada { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Función independiente { .table-cl-secundario .table-text-bold } | Constante con función flecha. |
| Callback { .table-cl-secundario .table-text-bold } | Función flecha. |
| Método de una clase { .table-cl-secundario .table-text-bold } | Sintaxis de método: `nombre(): tipo { … }`. |

!!! example "Práctica guiada · TypeScript detecta los errores en las llamadas"

    Abre el [TypeScript Playground](https://www.typescriptlang.org/play), un editor en el navegador que muestra los errores de tipos mientras escribes.

    1. Copia la función `calcularRecaudacion()` del apartado 4.1 con sus cuatro llamadas. Pasa el ratón sobre cada línea subrayada en rojo y lee el mensaje de error.
    2. Copia `aplicarDescuento()` del apartado 4.2 y cambia el orden de los parámetros: `(porcentaje: number = 0, precio: number)`. ¿Qué ocurre con `aplicarDescuento(35)`?
    3. Copia `resumirEvento()` del apartado 4.3. Necesitarás también la interfaz `IEvento` (apartado 1.5 del índice) y un evento de prueba. Invócala con `{ mayusculas: "sí" }`. ¿Qué te dice TypeScript?
    4. En `resumirEvento()`, cambia `opciones.mostrarCategoria ?? true` por `opciones.mostrarCategoria || true` y prueba en la consola del Playground (botón **Run**) la llamada con `{ mostrarCategoria: false }`. Explica el resultado con el aviso del apartado 4.2.

---

### Resumen de la sesión 1

- Los **objetos predefinidos** forman parte del lenguaje: `String` y `Number` transforman textos y números, `Math` resuelve cálculos, `Date` representa instantes y `Object` permite recorrer propiedades. Las cadenas son inmutables: sus métodos devuelven cadenas nuevas.
- `toFixed()` y `toLocaleString()` devuelven **cadenas**. Las fechas de FestWeb se guardan como texto `AAAA-MM-DD`, que se ordena igual que el calendario.
- Algunas funciones predefinidas pertenecen al **lenguaje** (`Number()`, `parseInt()`) y otras al **navegador** (`setTimeout()`, `alert()`). `eval()` no debe utilizarse.
- En esta unidad definimos las funciones como **constantes con funciones flecha**, con los tipos de sus parámetros y de su resultado. Definir una función no la ejecuta: hay que invocarla.
- `return` devuelve un valor y termina la función. Mostrar un valor con `console.log()` no es devolverlo.
- Las **funciones puras** no modifican nada externo y siempre devuelven lo mismo con los mismos datos: son las más fáciles de probar y reutilizar.
- Los parámetros pueden ser **opcionales** (`?`), tener **valor predeterminado** o agruparse en un **objeto de opciones**. Para los valores predeterminados se utiliza `??`, nunca `||`.
- El **retorno anticipado** trata primero los casos especiales; el **retorno implícito** abrevia las funciones de una sola expresión.
- Las funciones son **valores**: se pueden guardar, copiar y enviar, y su tipo describe su firma.

### Autoevaluación de la sesión 1

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Por qué `Math.round(4.6)` se utiliza directamente, pero para trabajar con una fecha hay que escribir `new Date()`?"

    Porque `Math` es un objeto único que agrupa métodos estáticos, mientras que `Date` es una clase: cada fecha es una instancia distinta que guarda su propio instante (apartados 2.3, 2.4 y 2.6).

??? question "2. Tras ejecutar `let nombre = " Medusa "; nombre.trim();`, ¿cuánto vale `nombre.length`? ¿Por qué?"

    Sigue valiendo 8. Las cadenas son inmutables: `trim()` devuelve una cadena nueva sin espacios, pero no modifica `nombre`. Habría que escribir `nombre = nombre.trim()` (apartado 2.1).

??? question "3. `const precio = (49.9).toFixed(2);` ¿Qué tipo tiene `precio`? ¿Qué devolvería `precio + 1`?"

    `precio` es un `string` (`"49.90"`). `precio + 1` concatena y devuelve `"49.901"`. Por eso `toFixed()` se usa solo para mostrar números, nunca para seguir calculando con ellos (apartado 2.2).

??? question "4. ¿Por qué podemos comparar `"2027-08-14" < "2027-08-16"` sin convertir las cadenas a fechas?"

    Porque en el formato `AAAA-MM-DD` el año va primero, luego el mes y luego el día, todos con el mismo número de cifras. El orden alfabético coincide con el cronológico (apartado 2.4).

??? question "5. Una función muestra el precio con `console.log()` y no tiene `return`. ¿Qué obtenemos si guardamos su resultado en una constante?"

    `undefined`. Mostrar un valor no es devolverlo: para utilizar el resultado en otra parte del programa, la función debe tener `return` y su tipo de retorno no puede ser `void` (apartado 3.4).

??? question "6. ¿Es pura una función que añade una tarjeta al catálogo? ¿Y una que calcula las entradas disponibles de un evento?"

    La primera no es pura, porque modifica el documento. La segunda sí, si solo depende del evento que recibe y no cambia nada. En FestWeb separamos las funciones que calculan, que son puras y se prueban fácilmente, de las que modifican la interfaz (apartado 3.5).

??? question "7. Con `opciones.mostrarPrecio || true`, ¿qué ocurre si se invoca la función con `{ mostrarPrecio: false }`? ¿Cómo se corrige?"

    La opción se ignora: `false || true` vale `true`, así que el precio se muestra igualmente. Se corrige con `opciones.mostrarPrecio ?? true`, que solo sustituye `null` y `undefined` (apartado 4.2).

??? question "8. ¿Qué devuelve `const crear = (e: IEvento) => { id: e.id };`? ¿Cómo se arregla?"

    Devuelve `undefined`: las llaves se interpretan como el cuerpo de la función, e `id:` como una etiqueta. Para devolver un objeto con retorno implícito hay que rodearlo con paréntesis: `(e: IEvento) => ({ id: e.id })` (apartado 4.6).

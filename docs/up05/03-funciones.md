---

title: UP05 · Funciones, colecciones, objetos y módulos · Funciones predefinidas y funciones propias

---

Una **función** es un bloque de código con nombre que realiza una tarea concreta: recibe datos, los procesa y, normalmente, devuelve un resultado. Las funciones permiten escribir una operación una sola vez y utilizarla tantas veces como haga falta, dividir un problema grande en piezas pequeñas y probar cada pieza por separado.

### 3.1. Funciones predefinidas

Las funciones predefinidas están disponibles sin declararlas. Conviene distinguir de dónde proceden, porque no todas existen en cualquier entorno:

| Función { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Finalidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Procede de { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `Number()`, `String()`, `Boolean()` { .table-cl-secundario .table-text-bold } | Convierten un valor a número, cadena o booleano. | Lenguaje |
| `parseInt()`, `parseFloat()` { .table-cl-secundario .table-text-bold } | Extraen un número del **principio** de una cadena. | Lenguaje |
| `isNaN()`, `isFinite()` { .table-cl-secundario .table-text-bold } | Comprueban si un valor es numérico. Es preferible `Number.isNaN()`. | Lenguaje |
| `setTimeout()`, `setInterval()` { .table-cl-secundario .table-text-bold } | Ejecutan una función más tarde o periódicamente. | Navegador |
| `alert()`, `confirm()`, `prompt()` { .table-cl-secundario .table-text-bold } | Muestran cuadros de diálogo. | Navegador |

```ts
Number("5000 personas");          // NaN: la cadena completa debe ser un número.
parseInt("5000 personas", 10);    // 5000: lee los dígitos del principio.
parseFloat("49.90 €");            // 49.9
```

En `parseInt()` indicamos siempre la base numérica: `10` significa que el texto se interpreta como un número decimal.

!!! info "Lenguaje y entorno de ejecución"

    `Number()` forma parte de JavaScript y funciona en cualquier entorno. `alert()` y `setTimeout()` las proporciona el **navegador**: TypeScript las conoce porque incluye las definiciones de tipos de las API del navegador, del mismo modo que conoce `document`.

!!! danger "No utilices `eval()`"

    `eval()` ejecuta como código cualquier cadena que reciba. Si esa cadena procede de la persona usuaria, puede ejecutar código malicioso en la página. Además, impide que TypeScript y el navegador analicen y optimicen el programa.

### 3.2. Definir e invocar una función

En la UP04 declaramos las funciones con la palabra reservada `function`. En esta unidad utilizaremos preferentemente **constantes con funciones flecha**, la sintaxis más habitual en el código actual y en los componentes de Vue:

```ts
// Declaración con function, como en la UP04.
function mostrarBienvenida(): void {
  console.log("Bienvenido a FestWeb");
}

// La misma función como constante con una función flecha.
const mostrarBienvenida = (): void => {
  console.log("Bienvenido a FestWeb");
};
```

En la versión con función flecha:

- `mostrarBienvenida` es el nombre de la constante que guarda la función.
- `()` indica que no recibe parámetros.
- `: void` indica que no devuelve ningún valor.
- `=>` separa los parámetros del cuerpo de la función.

**Definir** una función no la ejecuta: solo la guarda. Para ejecutarla hay que **invocarla**, escribiendo su nombre seguido de paréntesis:

```ts
mostrarBienvenida();
```

Una diferencia práctica entre las dos formas: una declaración con `function` puede invocarse antes de la línea en la que aparece, pero una constante no existe hasta que se ejecuta su línea. Por eso definiremos las funciones **antes** de utilizarlas.

### 3.3. Parámetros y argumentos

Una función recibe los datos que necesita mediante **parámetros**. En TypeScript, cada parámetro indica su tipo:

```ts
const mostrarDisponibilidad = (nombre: string, disponibles: number): void => {
  console.log(`${nombre}: ${disponibles} entradas disponibles`);
};

mostrarDisponibilidad("Festival Mediterránea", 1800);
```

- `nombre` y `disponibles` son los **parámetros**: aparecen en la definición y funcionan como constantes locales.
- `"Festival Mediterránea"` y `1800` son los **argumentos**: los valores concretos que se envían al invocarla.

Los argumentos se asignan a los parámetros **por posición**: el primero al primero, el segundo al segundo.

### 3.4. Devolver un resultado

Una función devuelve un valor mediante `return`. Al ejecutarse `return`, la función termina inmediatamente y el valor llega al punto desde el que se invocó:

```ts
const calcularOcupacion = (vendidas: number, aforo: number): number => {
  return Math.round((vendidas / aforo) * 100);
};

const ocupacion = calcularOcupacion(3200, 5000);   // 64
console.log(`Ocupación: ${ocupacion} %`);
```

TypeScript puede deducir el tipo devuelto, pero en esta unidad lo indicaremos siempre en las funciones principales: documenta la función y permite detectar errores. Si la función promete devolver un `number` y en algún caso devuelve un texto, TypeScript lo marcará como error.

Mostrar un valor con `console.log()` **no** es devolverlo. Una función que solo muestra el resultado no puede usarse dentro de otra expresión:

```ts
const mostrarOcupacion = (vendidas: number, aforo: number): void => {
  console.log(Math.round((vendidas / aforo) * 100));
};

const ocupacion = mostrarOcupacion(3200, 5000);   // undefined: no devuelve nada.
```

### 3.5. Funciones puras

Una función es **pura** cuando cumple dos condiciones:

1. Con los mismos argumentos devuelve siempre el mismo resultado.
2. No modifica nada fuera de ella: ni variables externas, ni el documento, ni el almacenamiento.

```ts
// Pura: solo depende de su parámetro y no modifica nada.
const formatearPrecio = (precio: number): string => {
  return `${precio.toFixed(2).replace(".", ",")} €`;
};

// No es pura: modifica el documento.
const mostrarPrecio = (precio: number): void => {
  document.querySelector("#precio")!.textContent = `${precio} €`;
};
```

Las funciones puras son las más fáciles de probar y reutilizar: basta con llamarlas con distintos datos y comprobar el resultado, sin preparar ninguna página. Por eso, en FestWeb, separaremos las funciones que **calculan o transforman datos**, que serán puras, de las que **modifican la interfaz**, que las utilizarán.

### 3.6. Funciones con una sola tarea y nombres que se entienden

Cada función debe realizar **una única tarea**. Si para describir lo que hace necesitamos la conjunción «y» («calcula el precio **y** lo muestra **y** lo guarda»), probablemente deberían ser varias funciones.

Los nombres de las funciones empiezan por un **verbo** que expresa la acción: `calcularDisponibles()`, `formatearFecha()`, `filtrarPorCategoria()` o `guardarFavoritos()` se entienden sin leer su código; `procesar()`, `datos()` o `funcion1()`, no. Las funciones que devuelven un booleano suelen empezar por `es`, `esta` o `tiene`: `estaAgotado()`, `esGratuito()`.

### 3.7. Funciones y métodos

Una función puede existir de forma independiente, como `formatearPrecio(35)`. Cuando pertenece a un objeto se llama **método** y se invoca a través del objeto: `nombre.trim()`, `Math.round(4.6)` o, en una clase de la UP03, `evento.estaAgotado()`.

Los métodos de las clases mantienen su sintaxis propia, sin `const` ni flecha:

```ts
class Contador {
  private valor = 0;

  incrementar(): number {
    this.valor++;
    return this.valor;
  }
}
```

En esta unidad trabajaremos sobre todo con funciones independientes, porque los eventos son objetos que cumplen la interfaz `IEvento` y no instancias de una clase.

!!! example "Práctica guiada · Primeras funciones en la consola"

    En la consola de tu proyecto de FestWeb. Como la consola ejecuta JavaScript, escribe las funciones **sin tipos**:

    1. Define `const calcularOcupacion = (vendidas, aforo) => { return Math.round((vendidas / aforo) * 100); };` y pulsa `Intro`. ¿Aparece algún resultado? ¿Por qué?
    2. Invócala con los datos de los tres eventos (apartado 1.5 del índice): `calcularOcupacion(3200, 5000)`, `calcularOcupacion(11970, 12000)` y `calcularOcupacion(400, 400)`.
    3. Escribe solo `calcularOcupacion`, sin paréntesis. ¿Qué muestra la consola?
    4. Invócala con `calcularOcupacion(0, 0)`. Obtienes `NaN`: ¿qué caso no tuvo en cuenta la función? En el apartado 4 veremos cómo tratarlo con un retorno anticipado.

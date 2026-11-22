---

title: UP05 · Funciones, colecciones, objetos y módulos · Funciones predefinidas y funciones propias

---

Una función es un bloque de código diseñado para realizar una tarea concreta. Puede recibir información, procesarla y devolver un resultado. Las funciones evitan repetir código, dividen un problema en operaciones más pequeñas y facilitan las pruebas y la lectura del programa.

### 4.1. Funciones predefinidas

Las funciones predefinidas están disponibles sin necesidad de declararlas. Algunas pertenecen al propio lenguaje y otras las proporciona el navegador.

| Función { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Finalidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `Number()`, `String()`, `Boolean()` { .table-cl-secundario .table-text-bold } | Convierten un valor a número, cadena o booleano. |
| `parseInt()`, `parseFloat()` { .table-cl-secundario .table-text-bold } | Extraen un número entero o decimal del inicio de una cadena. |
| `setTimeout()` { .table-cl-secundario .table-text-bold } | Ejecuta una función después de un tiempo (navegador). |
| `setInterval()` { .table-cl-secundario .table-text-bold } | Ejecuta una función periódicamente (navegador). |
| `alert()`, `prompt()`, `confirm()` { .table-cl-secundario .table-text-bold } | Muestran cuadros de diálogo (navegador). |

```ts
const precio = Number("35.50");
const aforo = parseInt("5000 personas", 10);

if (!Number.isNaN(precio)) {
  console.log(`Precio válido: ${precio} €`);
}
```

En `parseInt()` es recomendable indicar la base numérica: el valor `10` indica que el texto se interpreta como un número decimal.

!!! info "Lenguaje y entorno de ejecución"

    `Number()` forma parte del lenguaje JavaScript. En cambio, `alert()` y `setTimeout()` las proporciona el navegador. TypeScript puede utilizarlas porque incorpora definiciones de tipos para las API del navegador.

### 4.2. Definir e invocar una función

En la UP04 declaramos las funciones con la palabra reservada `function`. En esta unidad utilizaremos preferentemente constantes con funciones flecha, una sintaxis muy habitual en el código moderno y en los componentes de Vue:

```ts
// Declaración con function, como en la UP04.
function mostrarBienvenida(): void {
  console.log("Bienvenido a FestWeb");
}
```

```ts
// La misma función como constante con función flecha, la sintaxis de esta unidad.
const mostrarBienvenida = (): void => {
  console.log("Bienvenido a FestWeb");
};
```

Definir la función no la ejecuta. Para utilizarla debemos invocarla:

```ts
mostrarBienvenida();
```

En la versión con función flecha:

- `mostrarBienvenida` es el nombre de la constante.
- `()` indica que la función no recibe parámetros.
- `void` indica que no devuelve ningún valor.
- `=>` identifica una función flecha.

A diferencia de las declaraciones con `function`, una función guardada en una constante debe estar definida antes de utilizarse.

### 4.3. Parámetros y argumentos

Una función recibe datos mediante parámetros, y cada parámetro indica su tipo:

```ts
const mostrarDisponibilidad = (nombre: string, disponibles: number): void => {
  console.log(`${nombre}: ${disponibles} entradas disponibles`);
};

mostrarDisponibilidad("Festival Mediterránea", 1800);
```

- `nombre` y `disponibles` son **parámetros**: aparecen en la definición.
- `"Festival Mediterránea"` y `1800` son **argumentos**: los valores que proporcionamos al invocarla.

### 4.4. Devolver un resultado

Una función devuelve un valor mediante `return`. Al ejecutarse `return`, la función finaliza y el programa continúa desde el punto en el que se invocó:

```ts
const obtenerEstado = (entradasDisponibles: number): string => {
  if (entradasDisponibles === 0) {
    return "Agotado";
  }

  return "Disponible";
};

console.log(obtenerEstado(0));
```

TypeScript puede deducir el tipo devuelto, pero en esta unidad lo indicaremos siempre en las funciones principales: documenta la función y permite detectar errores.

### 4.5. Funciones reutilizables y nombres

Cada función debe realizar una única tarea, de forma que pueda utilizarse tantas veces como sea necesario:

```ts
const formatearPrecio = (precio: number): string => {
  return `${precio.toFixed(2)} €`;
};

console.log(formatearPrecio(35));
console.log(formatearPrecio(19.5));
```

Los nombres deben expresar la acción que realizan: `calcularDisponibles()`, `filtrarPorCategoria()` o `guardarEventos()` se entienden mejor que `procesar()` o `funcion1()`.

### 4.6. Funciones y métodos

Una función puede existir de manera independiente, como `formatearPrecio(35)`. Cuando pertenece a un objeto o a una clase recibe el nombre de **método**, como `evento.mostrarResumen()`.

Los métodos de las clases mantienen su sintaxis propia y no se escriben como funciones flecha:

```ts
export class Evento {
  mostrarResumen(): string {
    return `${this.nombre} · ${this.categoria}`;
  }
}
```

!!! warning "Evitar funciones predefinidas inseguras"

    La función `eval()` interpreta una cadena como código JavaScript. Su uso puede introducir problemas de seguridad y dificulta la depuración, por lo que no debe utilizarse para procesar datos introducidos por el usuario.

!!! pregunta "Comprueba tu comprensión"

    ¿Qué diferencia existe entre definir una función e invocarla?

??? success "Posible respuesta"

    Definir una función consiste en crear una constante que contiene las instrucciones que deberá ejecutar. En ese momento el código interno todavía no se ejecuta.

    Invocar una función consiste en utilizar su nombre seguido de paréntesis para ejecutar sus instrucciones y, cuando corresponda, obtener el valor devuelto.

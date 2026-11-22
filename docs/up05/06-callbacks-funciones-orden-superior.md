---

title: UP05 · Funciones, colecciones, objetos y módulos · Callbacks y funciones de orden superior

---

En JavaScript y TypeScript las funciones son valores: pueden almacenarse en constantes, enviarse como argumentos y devolverse desde otras funciones. Esta característica permite crear código flexible y reutilizable.

### 6.1. Funciones como argumentos

Una función puede recibir otra función mediante uno de sus parámetros. La función recibida se denomina **callback**:

```ts
const ejecutarOperacion = (operacion: () => void): void => {
  operacion();
};

const mostrarBienvenida = (): void => {
  console.log("Bienvenido a FestWeb");
};

ejecutarOperacion(mostrarBienvenida);
```

Para enviar una función utilizamos su nombre **sin paréntesis**. Así enviamos la referencia a la función para que se ejecute después. Si añadimos los paréntesis, la función se ejecuta en ese momento y lo que se envía es su resultado:

| Expresión { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Significado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `mostrarBienvenida` { .table-cl-secundario .table-text-bold } | Referencia a la función. |
| `mostrarBienvenida()` { .table-cl-secundario .table-text-bold } | Ejecución de la función. |

Por eso `ejecutarOperacion(mostrarBienvenida())` produciría un error de tipo: `mostrarBienvenida()` devuelve `void` y `ejecutarOperacion()` espera recibir una función.

### 6.2. Callbacks mediante funciones flecha

Cuando un callback solo se utiliza en un punto del programa, podemos escribirlo directamente como función flecha, sin nombre:

```ts
ejecutarOperacion(() => {
  console.log("Bienvenido a FestWeb");
});
```

TypeScript deduce los tipos del callback a partir del parámetro que lo recibe.

### 6.3. Callbacks con parámetros y valor de retorno

El tipo de un callback indica sus parámetros y su retorno. Conviene definirlo mediante un alias de tipo:

```ts
type FormateadorEvento = (evento: Evento) => string;

const obtenerTextoEvento = (evento: Evento, formateador: FormateadorEvento): string => {
  return formateador(evento);
};
```

El formato se decide en la llamada:

```ts
const texto = obtenerTextoEvento(
  evento,
  (eventoProcesado) => `${eventoProcesado.nombre} · ${eventoProcesado.categoria}`
);
```

`obtenerTextoEvento()` no necesita conocer el formato concreto: se limita a ejecutar el callback recibido.

### 6.4. Funciones de orden superior

Una función de orden superior es aquella que recibe una o varias funciones como argumentos, devuelve una función como resultado, o ambas cosas. `obtenerTextoEvento()` es de orden superior porque recibe un callback.

Este patrón permite separar los datos que se procesan de la operación que se realiza sobre ellos. Por ejemplo, la misma función `calcular()` puede sumar o multiplicar según el callback que reciba:

```ts
type OperacionNumerica = (primerValor: number, segundoValor: number) => number;

const sumar: OperacionNumerica = (primerValor, segundoValor) => primerValor + segundoValor;
const multiplicar: OperacionNumerica = (primerValor, segundoValor) => primerValor * segundoValor;

const calcular = (
  primerValor: number,
  segundoValor: number,
  operacion: OperacionNumerica
): number => {
  return operacion(primerValor, segundoValor);
};

console.log(calcular(10, 5, sumar));
console.log(calcular(10, 5, multiplicar));
```

### 6.5. Funciones que devuelven funciones

Una función también puede crear y devolver otra función:

```ts
type AplicarDescuento = (precio: number) => number;

const crearDescuento = (porcentaje: number): AplicarDescuento => {
  return (precio: number): number => precio - precio * porcentaje / 100;
};

const aplicarDescuentoGeneral = crearDescuento(10);
const aplicarDescuentoEspecial = crearDescuento(25);

console.log(aplicarDescuentoGeneral(40));
console.log(aplicarDescuentoEspecial(40));
```

Cada función creada conserva el porcentaje que se utilizó al crearla.

### 6.6. Callbacks síncronos y asíncronos

Un callback **síncrono** se ejecuta mientras se ejecuta la función que lo recibe, y su resultado está disponible inmediatamente. Es el caso de `calcular()` y de los métodos de arrays, como el `forEach()` que ya utilizamos en la UP04 para recorrer elementos del DOM.

Un callback **asíncrono** se ejecuta más tarde, cuando se cumple una condición. `setTimeout()` programa el callback, pero no detiene el resto del programa:

```ts
console.log("Inicio");

setTimeout(() => {
  console.log("Han transcurrido dos segundos");
}, 2000);

console.log("Fin");
```

```text
Inicio
Fin
Han transcurrido dos segundos
```

La programación asíncrona se desarrollará en una unidad posterior. En esta unidad nos centraremos en los callbacks síncronos.

!!! pregunta "Comprueba tu comprensión"

    ¿Por qué escribimos `calcular(10, 5, sumar)` en lugar de `calcular(10, 5, sumar(10, 5))`?

??? success "Posible respuesta"

    Porque `calcular()` necesita recibir una función para decidir qué operación debe realizar.

    `sumar` representa la referencia a la función. En cambio, `sumar(10, 5)` la ejecutaría inmediatamente y enviaría su resultado, que es un número y no una función.

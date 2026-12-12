---

title: UP03 · Programación con TypeScript · Objetos, tipos e interfaces

---

Un objeto permite agrupar varios datos relacionados dentro de una misma estructura. En lugar de utilizar variables independientes para representar un evento, podemos reunir toda su información en un único valor.

### 3.1. Objetos literales

Un **objeto literal** se crea mediante llaves `{}`. Cada propiedad está formada por un nombre y un valor.

```ts
const evento = {
  nombre: "Festival Mediterránea",
  categoria: "Música",
  precioEntrada: 35,
  aforoTotal: 5000,
  entradasVendidas: 3200,
  requiereMayoriaEdad: false
};
```

Las propiedades pueden consultarse mediante la notación de punto:

```ts
console.log(evento.nombre);
console.log(evento.precioEntrada);
```

También pueden modificarse si el objeto y la propiedad lo permiten:

```ts
evento.entradasVendidas = 3250;
```

TypeScript infiere la estructura del objeto y comprueba que las asignaciones sean compatibles con los tipos originales.

```ts
evento.precioEntrada = "gratuito"; // Error: se esperaba un number
```

### 3.2. Alias de tipo

Un **alias de tipo** permite asignar un nombre a una estructura mediante la palabra reservada `type`.

```ts
type Evento = {
  nombre: string;
  categoria: string;
  precioEntrada: number;
  aforoTotal: number;
  entradasVendidas: number;
  requiereMayoriaEdad: boolean;
};
```

Una vez definido el tipo, podemos utilizarlo para comprobar diferentes objetos:

```ts
const eventoPrincipal: Evento = {
  nombre: "Festival Mediterránea",
  categoria: "Música",
  precioEntrada: 35,
  aforoTotal: 5000,
  entradasVendidas: 3200,
  requiereMayoriaEdad: false
};
```

Si falta una propiedad obligatoria, sobra una propiedad no contemplada o se utiliza un tipo incorrecto, TypeScript mostrará un error.

### 3.3. Interfaces

Una **interfaz** describe la estructura que debe tener un objeto. Se declara mediante la palabra reservada `interface`.

```ts
interface Evento {
  nombre: string;
  categoria: string;
  precioEntrada: number;
  aforoTotal: number;
  entradasVendidas: number;
  requiereMayoriaEdad: boolean;
}
```

Podemos crear tantos objetos como necesitemos respetando ese contrato:

```ts
const festival: Evento = {
  nombre: "Festival Mediterránea",
  categoria: "Música",
  precioEntrada: 35,
  aforoTotal: 5000,
  entradasVendidas: 3200,
  requiereMayoriaEdad: false
};

const feria: Evento = {
  nombre: "Feria del Videojuego",
  categoria: "Tecnología",
  precioEntrada: 12,
  aforoTotal: 800,
  entradasVendidas: 450,
  requiereMayoriaEdad: false
};
```

!!! info "Interfaz como contrato"

    Una interfaz no crea objetos ni contiene sus datos. Define las propiedades que deben presentar los objetos que la utilicen.

En FestWeb llamaremos a esta interfaz `IEvento`. La `I` indica que es una interfaz y evita confundirla con la clase `Evento` que crearemos en el apartado 4.

### 3.4. Propiedades opcionales

Una propiedad puede marcarse como opcional colocando `?` después de su nombre.

```ts
interface Evento {
  nombre: string;
  categoria: string;
  precioEntrada: number;
  ubicacion?: string;
}
```

En este caso, los siguientes objetos son válidos:

```ts
const eventoPresencial: Evento = {
  nombre: "Festival Mediterránea",
  categoria: "Música",
  precioEntrada: 35,
  ubicacion: "Cullera"
};

const eventoOnline: Evento = {
  nombre: "Conferencia TypeScript",
  categoria: "Tecnología",
  precioEntrada: 0
};
```

Antes de utilizar una propiedad opcional, debemos comprobar que contiene un valor:

```ts
if (eventoOnline.ubicacion !== undefined) {
  console.log(eventoOnline.ubicacion);
}
```

### 3.5. Propiedades de solo lectura

El modificador `readonly` impide modificar una propiedad después de crear el objeto.

```ts
interface Evento {
  readonly id: number;
  nombre: string;
  precioEntrada: number;
}
```

```ts
const evento: Evento = {
  id: 1,
  nombre: "Festival Mediterránea",
  precioEntrada: 35
};

evento.nombre = "Festival Mediterránea 2027";
evento.id = 2; // Error: id es de solo lectura
```

`readonly` resulta útil para identificadores y otros valores que no deberían cambiar durante la vida del objeto.

### 3.6. Diferencias entre `type` e `interface`

Tanto `type` como `interface` pueden describir la estructura de un objeto.

```ts
type Entrada = {
  codigo: string;
  precio: number;
};

interface Reserva {
  codigo: string;
  cantidad: number;
}
```

Para los modelos de objetos sencillos que desarrollaremos en esta unidad, ambas opciones son válidas. Utilizaremos preferentemente:

- `interface` para describir la estructura de objetos y clases.
- `type` para crear uniones, alias y combinaciones de tipos.

```ts
type EstadoEvento = "programado" | "agotado" | "cancelado";

interface Evento {
  nombre: string;
  estado: EstadoEvento;
}
```

!!! example "Práctica guiada · La forma de un evento"

    En el Playground de TypeScript:

    1. Escribe un tipo `EstadoEvento` con los valores `"programado"`, `"agotado"` y `"cancelado"`.
    2. Escribe una interfaz `IEvento` con `id` de solo lectura, `nombre`, `precioEntrada`, `estado` (de tipo `EstadoEvento`) y `recinto` opcional.
    3. Crea dos objetos que la cumplan, uno con recinto y otro sin él.
    4. Comprueba qué marca TypeScript al cambiar el `id`, al asignar el estado `"aplazado"` y al escribir `const r: string = evento.recinto;`. ¿Cómo corriges el último sin cambiar la interfaz?

### Resumen de la sesión 1

- **TypeScript** añade a JavaScript un sistema de tipos estático. Se **transpila** a JavaScript antes de ejecutarse: los tipos ayudan mientras escribimos, pero desaparecen en el navegador.
- Los tipos se pueden **anotar** (`precio: number`) o dejar que TypeScript los **infiera** del valor inicial.
- Un **tipo unión** admite varios tipos (`number | string`) o un conjunto cerrado de valores (`"programado" | "agotado"`).
- `any` desactiva las comprobaciones; `unknown` obliga a comprobar el tipo antes de usar el valor. Con `typeof` dentro de un `if`, TypeScript **estrecha** el tipo.
- Un **error de compilación** se detecta al escribir; TypeScript no evita los errores lógicos ni los de datos externos.
- En un proyecto de Vite, el editor y `tsc` comprueban los tipos y Vite los quita al servir el código. La configuración está en `tsconfig.json`.
- Un **objeto literal** agrupa los datos relacionados. Su forma se describe con una **interfaz** (`interface`) o un **alias de tipo** (`type`).
- `?` marca una propiedad **opcional** (puede valer `undefined`) y `readonly` impide reasignarla.
- Usaremos `interface` para la forma de los objetos y las clases, y `type` para uniones y alias.

### Autoevaluación de la sesión 1

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué ventaja aporta TypeScript si el navegador termina ejecutando JavaScript?"

    Detecta muchos errores mientras escribimos, antes de ejecutar: tipos incorrectos, propiedades que no existen, valores no permitidos. Además, documenta qué datos espera cada parte del código y mejora el autocompletado (apartados 2.1 y 2.7).

??? question "2. ¿Qué tipo infiere TypeScript en `const aforo = 5000;`? ¿Hace falta escribir `: number`?"

    `number`. No hace falta anotarlo: cuando el tipo es evidente por el valor, se aprovecha la inferencia (apartado 2.2).

??? question "3. ¿Por qué TypeScript acepta `dato.metodoInexistente()` si `dato` es `any`, y lo rechaza si es `unknown`?"

    Porque `any` desactiva las comprobaciones: TypeScript no sabe nada del valor y lo permite todo, aunque falle al ejecutarse. `unknown` también admite cualquier valor, pero obliga a comprobar su tipo antes de usarlo (apartado 2.5).

??? question "4. Con `npm run dev` y un error de tipos en `main.ts`, la página se carga. ¿Por qué? ¿Cuándo se detectaría?"

    Vite quita los tipos sin comprobarlos. El error lo muestra el editor y lo detecta `tsc`, que se ejecuta al construir el proyecto con `npm run build` (`tsc && vite build`): la construcción se detiene (apartado 2.8).

??? question "5. ¿Qué diferencia hay entre crear un objeto y definir una interfaz para ese objeto?"

    El objeto contiene datos y existe al ejecutar el programa. La interfaz solo describe qué propiedades y tipos debe tener: no contiene datos y desaparece al transpilar (apartados 3.1 y 3.3).

??? question "6. `recinto` es opcional en `IEvento`. ¿Por qué TypeScript rechaza `const r: string = evento.recinto;`?"

    Porque una propiedad opcional puede no existir, así que su tipo es `string | undefined`. Hay que comprobarla antes: `if (evento.recinto !== undefined) { … }` (apartado 3.4).

??? question "7. ¿Usarías `type` o `interface` para los estados posibles de un evento? ¿Y para su estructura?"

    Para los estados, `type`, porque es una unión de valores. Para la estructura del evento, `interface` (apartado 3.6).

!!! salto-pagina-pdf ""

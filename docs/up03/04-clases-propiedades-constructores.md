---

title: UP03 · Programación con TypeScript · Clases, propiedades y constructores

---

!!! abstract "Sesión 2 · Clases"

    **Apartados:** 4. Clases, propiedades y constructores

    **Al terminar la sesión serás capaz de:**

    - Distinguir una clase de sus instancias.
    - Escribir el constructor e inicializar las propiedades, también con la declaración abreviada.
    - Proteger las propiedades con `private`, `protected` y `readonly`.
    - Hacer que una clase cumpla una interfaz con `implements`.

    **Actividad de la sesión:** A03.02. La clase Evento.

Una **clase** define la estructura y el comportamiento de un tipo de objeto. A partir de ella podemos crear diferentes objetos que compartan las mismas propiedades y métodos.

La clase funciona como una plantilla, mientras que cada objeto creado a partir de ella es una **instancia**.

### 4.1. Definición de una clase

En TypeScript, una clase se declara mediante la palabra reservada `class`.

```ts
class Evento {
  nombre: string;
  categoria: string;
  precioEntrada: number;
  aforoTotal: number;
}
```

Esta clase define las propiedades que tendrán los eventos, pero todavía no ha creado ningún objeto.

### 4.2. El constructor

El método `constructor` se ejecuta al crear una instancia. Su función principal es recibir los datos iniciales y asignarlos a las propiedades del objeto.

```ts
class Evento {
  nombre: string;
  categoria: string;
  precioEntrada: number;
  aforoTotal: number;

  constructor(
    nombre: string,
    categoria: string,
    precioEntrada: number,
    aforoTotal: number
  ) {
    this.nombre = nombre;
    this.categoria = categoria;
    this.precioEntrada = precioEntrada;
    this.aforoTotal = aforoTotal;
  }
}
```

La palabra `this` hace referencia al objeto concreto sobre el que se está trabajando.


!!! salto-pagina-pdf ""

### 4.3. Creación de instancias

Para crear un objeto a partir de una clase se utiliza el operador `new`.

```ts
const festival = new Evento(
  "Festival Mediterránea",
  "Música",
  35,
  5000
);

const conferencia = new Evento(
  "Conferencia TypeScript",
  "Tecnología",
  0,
  300
);
```

Cada instancia conserva sus propios valores:

```ts
console.log(festival.nombre);
console.log(conferencia.nombre);
```

### 4.4. Declaración abreviada de propiedades

TypeScript permite declarar e inicializar las propiedades directamente desde los parámetros del constructor.

```ts
class Evento {
  constructor(
    public nombre: string,
    public categoria: string,
    public precioEntrada: number,
    public aforoTotal: number
  ) {}
}
```

Esta versión equivale a declarar las propiedades por separado y asignarlas mediante `this`.

!!! salto-pagina-pdf ""

### 4.5. Modificadores de acceso

Los modificadores de acceso determinan desde dónde puede utilizarse una propiedad.

| Modificador { .table-main-column .table-bg-principal .table-cl-secundario } | Acceso { .table-full-container .table-bg-principal .table-cl-secundario }|
|---|---|
| `public` | Desde cualquier parte del programa. |
| `private` | Únicamente desde la propia clase. |
| `protected` | Desde la clase y sus clases derivadas. |

Si no indicamos ningún modificador, la propiedad se considera pública.

```ts
class Evento {
  constructor(
    public nombre: string,
    private entradasVendidas: number
  ) {}
}
```

La propiedad `nombre` puede consultarse desde el exterior, pero `entradasVendidas` queda protegida dentro de la clase.

```ts
const evento = new Evento("Festival Mediterránea", 3200);

console.log(evento.nombre);
console.log(evento.entradasVendidas); // Error
```

El uso de propiedades privadas permite controlar cómo se consulta o modifica el estado interno de un objeto.


!!! salto-pagina-pdf ""

### 4.6. Propiedades de solo lectura

El modificador `readonly` impide modificar una propiedad después de inicializarla.

```ts
class Evento {
  constructor(
    public readonly id: number,
    public nombre: string
  ) {}
}
```

```ts
const evento = new Evento(1, "Festival Mediterránea");

evento.nombre = "Festival Mediterránea 2027";
evento.id = 2; // Error
```

### 4.7. Clases e interfaces

Una clase puede indicar que cumple el contrato definido por una interfaz mediante `implements`.

```ts
interface EventoBase {
  nombre: string;
  precioEntrada: number;
}

class Evento implements EventoBase {
  constructor(
    public nombre: string,
    public precioEntrada: number
  ) {}
}
```

TypeScript mostrará un error si la clase no incorpora alguna de las propiedades obligatorias de la interfaz.

!!! example "Práctica guiada · Tu primera clase"

    En el Playground de TypeScript:

    1. Escribe una clase `Ubicacion` con `recinto` y `localidad`, primero con las propiedades declaradas por separado y `this` en el constructor, y después con la declaración abreviada.
    2. Crea dos ubicaciones y muestra el recinto de cada una con `console.log()`.
    3. Haz `localidad` de solo lectura y comprueba qué marca TypeScript al cambiarla.
    4. Pulsa **Run** y mira la pestaña **.JS**: ¿cómo queda la clase en JavaScript? ¿Siguen ahí `public` y `readonly`?

### Resumen de la sesión 2

- Una **clase** es la plantilla de un tipo de objeto; cada objeto creado con `new` es una **instancia** con sus propios valores.
- El **constructor** se ejecuta al crear cada instancia y asigna los valores iniciales con `this`.
- La **declaración abreviada** (`constructor(public nombre: string) {}`) declara la propiedad y le asigna el parámetro en un solo paso.
- Los **modificadores de acceso** controlan desde dónde se usa una propiedad: `public` (desde cualquier parte, por defecto), `private` (solo desde la clase) y `protected` (desde la clase y sus subclases).
- `readonly` permite leer la propiedad pero no reasignarla después de crear el objeto.
- Con `implements`, TypeScript comprueba que la clase tiene todas las propiedades de una interfaz.
- Los modificadores son comprobaciones de TypeScript: desaparecen al transpilar.

### Autoevaluación de la sesión 2

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué diferencia hay entre una clase y una instancia creada a partir de ella?"

    La clase define qué propiedades y métodos tienen los objetos de ese tipo; la instancia es un objeto concreto, creado con `new`, que guarda sus propios valores. De una clase se crean tantas instancias como se necesiten (apartados 4.1 y 4.3).

??? question "2. ¿Qué hace `this.nombre = nombre;` dentro del constructor?"

    Asigna el valor del parámetro `nombre` a la propiedad `nombre` de la instancia que se está creando. `this` es esa instancia (apartado 4.2).

??? question "3. Reescribe con la declaración abreviada: una clase con `nombre: string` y `aforo: number` asignados en el constructor."

    `class Evento { constructor(public nombre: string, public aforo: number) {} }`. El modificador delante del parámetro declara la propiedad y la inicializa (apartado 4.4).

??? question "4. `entradasVendidas` es `private`. ¿Puede un método de la propia clase modificarla? ¿Y el código de `main.ts`?"

    Los métodos de la clase, sí; el código externo, no: TypeScript marca un error. Así la clase controla cómo cambia su estado (apartado 4.5).

??? question "5. ¿Qué diferencia hay entre `private` y `readonly`?"

    `private` limita **desde dónde** se puede usar la propiedad (solo dentro de la clase). `readonly` limita **qué** se puede hacer con ella: leerla, pero no reasignarla. Se pueden combinar (apartados 4.5 y 4.6).

??? question "6. La clase `Evento implements IEvento` y le falta la propiedad `localidad`. ¿Qué ocurre?"

    TypeScript marca un error en la declaración de la clase: no cumple el contrato de la interfaz (apartado 4.7).

!!! salto-pagina-pdf ""

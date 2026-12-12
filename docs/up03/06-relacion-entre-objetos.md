---

title: UP03 · Programación con TypeScript · Relaciones entre objetos

---

!!! abstract "Sesión 4 · Relaciones entre objetos"

    **Apartados:** 6. Relaciones entre objetos

    **Al terminar la sesión serás capaz de:**

    - Usar objetos como propiedades y como parámetros de otros objetos.
    - Explicar qué ocurre al asignar un objeto a otra variable.
    - Distinguir asociación, composición y herencia.
    - Crear clases derivadas con `extends` y `super`, y sobrescribir métodos.
    - Repartir las responsabilidades entre varias clases.

    **Actividad de la sesión:** A03.04. Modelo de objetos de FestWeb.

Una aplicación suele estar formada por varios objetos que colaboran entre sí. Cada clase debe representar una responsabilidad concreta y relacionarse con otras clases cuando sea necesario.

En FestWeb, por ejemplo, un evento puede tener una ubicación y estar gestionado por un organizador.

### 6.1. Objetos como propiedades

Una propiedad puede contener una instancia de otra clase.

```ts
class Ubicacion {
  constructor(
    public recinto: string,
    public localidad: string
  ) {}
}

class Evento {
  constructor(
    public nombre: string,
    public ubicacion: Ubicacion
  ) {}
}
```

Primero creamos la ubicación y después la utilizamos para construir el evento:

```ts
const ubicacion = new Ubicacion(
  "Recinto de conciertos",
  "Cullera"
);

const evento = new Evento(
  "Festival Mediterránea",
  ubicacion
);
```

Para acceder a sus datos encadenamos las propiedades:

```ts
console.log(evento.ubicacion.localidad);
```

!!! salto-pagina-pdf ""

### 6.2. Objetos como parámetros

Un objeto también puede recibirse como parámetro de un método.

```ts
class Organizador {
  constructor(
    public nombre: string,
    public correo: string
  ) {}
}

class Evento {
  private organizador?: Organizador;

  constructor(public nombre: string) {}

  asignarOrganizador(organizador: Organizador): void {
    this.organizador = organizador;
  }
}
```

```ts
const organizador = new Organizador(
  "FestWeb Producciones",
  "info@festweb.test"
);

const evento = new Evento("Festival Mediterránea");

evento.asignarOrganizador(organizador);
```

TypeScript comprueba que el argumento recibido sea compatible con la clase `Organizador`.

### 6.3. Referencias a objetos

Cuando asignamos un objeto a otra variable, ambas variables hacen referencia a la misma instancia.

```ts
const ubicacionPrincipal = new Ubicacion(
  "Auditorio Municipal",
  "Sueca"
);

const otraReferencia = ubicacionPrincipal;

otraReferencia.localidad = "Cullera";

console.log(ubicacionPrincipal.localidad);
```

!!! salto-pagina-pdf ""

El resultado será `"Cullera"` porque no se ha creado una copia independiente.

!!! importante "Importante"

    Las variables que contienen objetos almacenan referencias. Modificar el objeto mediante una referencia afecta a todas las variables que apuntan a esa misma instancia.

### 6.4. Asociación y composición

La **asociación** aparece cuando dos objetos colaboran, pero pueden existir de forma independiente.

Por ejemplo, un organizador puede existir sin estar asignado a un evento:

```ts
evento.asignarOrganizador(organizador);
```

La **composición** representa una relación más fuerte. Un objeto forma parte de otro y normalmente no tiene sentido fuera de él.

```ts
class Reserva {
  constructor(
    public codigo: string,
    public evento: Evento,
    public cantidad: number
  ) {}
}
```

En este caso, la reserva está vinculada a un evento concreto.


!!! salto-pagina-pdf ""

### 6.5. Herencia

La **herencia** permite crear una clase especializada a partir de otra. Se utiliza cuando existe una relación de tipo «es un».

```ts
class Evento {
  constructor(
    public nombre: string,
    public precioEntrada: number
  ) {}

  mostrarResumen(): string {
    return `${this.nombre}: ${this.precioEntrada} €`;
  }
}

class EventoOnline extends Evento {
  constructor(
    nombre: string,
    precioEntrada: number,
    public plataforma: string
  ) {
    super(nombre, precioEntrada);
  }
}
```

`EventoOnline` hereda las propiedades y métodos de `Evento` y añade la propiedad `plataforma`.

```ts
const conferencia = new EventoOnline(
  "Conferencia TypeScript",
  10,
  "FestWeb Live"
);

console.log(conferencia.mostrarResumen());
```

### 6.6. Sobrescritura de métodos

Una clase derivada puede adaptar un método heredado a sus necesidades.

```ts
class EventoOnline extends Evento {
  constructor(
    nombre: string,
    precioEntrada: number,
    public plataforma: string
  ) {
    super(nombre, precioEntrada);
  }

  mostrarResumen(): string {
    return `${super.mostrarResumen()} · ${this.plataforma}`;
  }
}
```

Esta capacidad permite tratar objetos relacionados mediante una estructura común, aunque cada clase pueda proporcionar su propio comportamiento.

### 6.7. Distribución de responsabilidades

Cada clase debe encargarse únicamente de las operaciones relacionadas con su información.

| Clase | Responsabilidad principal |
|---|---|
| `Evento` | Gestionar los datos y la disponibilidad del evento. |
| `Ubicacion` | Representar el recinto y la localidad. |
| `Organizador` | Representar a la entidad responsable. |
| `Entrada` | Representar el acceso individual al evento. |
| `Reserva` | Relacionar una compra con un evento y una cantidad. |

Dividir el modelo en clases evita crear una única clase excesivamente grande y facilita la reutilización del código.

!!! example "Práctica guiada · Referencias compartidas"

    En el Playground de TypeScript, con las clases `Ubicacion` y `Evento` del apartado 6.1:

    1. Crea una ubicación y dos eventos que la usen.
    2. Cambia la localidad a través del primer evento: `evento1.ubicacion.localidad = "Cullera";`.
    3. Muestra la localidad del segundo evento. ¿Qué ha pasado? ¿Cuántas ubicaciones hay en memoria?
    4. Modifica el código para que cada evento tenga su propia ubicación.

### Resumen de la sesión 4

- Un objeto puede tener **otros objetos como propiedades** (un evento con su ubicación) o recibirlos como **parámetros** (asignar un organizador).
- Las variables que contienen objetos guardan **referencias**: asignar un objeto a otra variable no lo copia, y los cambios se ven desde todas las referencias.
- En la **asociación**, los objetos colaboran pero existen por separado. En la **composición**, uno forma parte del otro y no tiene sentido fuera de él.
- La **herencia** (`extends`) crea una clase especializada a partir de otra cuando existe una relación «es un». El constructor de la clase derivada llama a `super(…)`.
- Una clase derivada puede **sobrescribir** un método heredado y reutilizar el original con `super.metodo()`.
- Cada clase tiene una responsabilidad concreta: dividir el modelo evita clases enormes y facilita reutilizar el código.

### Autoevaluación de la sesión 4

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué diferencia hay entre que un evento contenga una ubicación y que una clase herede de otra?"

    Contener una ubicación es una relación «tiene un»: el evento guarda una referencia a otro objeto. Heredar es «es un»: un `EventoOnline` es un `Evento` y recibe todas sus propiedades y métodos (apartados 6.1 y 6.5).

??? question "2. `const otra = ubicacion; otra.localidad = "Cullera";` ¿Qué vale después `ubicacion.localidad`?"

    `"Cullera"`. `otra` y `ubicacion` son dos referencias al mismo objeto: no se ha creado ninguna copia (apartado 6.3).

??? question "3. ¿Por qué el constructor de `EventoOnline` debe llamar a `super(nombre, precioEntrada)`?"

    Porque las propiedades de la clase base las inicializa su constructor. `super(…)` lo ejecuta antes de que la clase derivada pueda usar `this` (apartado 6.5).

??? question "4. ¿Qué ventaja tiene usar `super.mostrarResumen()` al sobrescribir el método?"

    Reutiliza el resumen de la clase base en lugar de repetirlo. Si cambia el formato del resumen de `Evento`, `EventoOnline` lo hereda automáticamente (apartado 6.6).

??? question "5. En el modelo de FestWeb, ¿qué clase debe comprobar si quedan entradas al confirmar una reserva?"

    `Evento`, porque las entradas vendidas son suyas y privadas. La reserva llama a `evento.reservarEntradas()` y usa el resultado (apartados 6.4 y 6.7).

!!! salto-pagina-pdf ""

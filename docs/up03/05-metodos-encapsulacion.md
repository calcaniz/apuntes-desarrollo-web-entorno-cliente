---

title: UP03 · Programación con TypeScript · Métodos y encapsulación

---

!!! abstract "Sesión 3 · Métodos y encapsulación"

    **Apartados:** 5. Métodos y encapsulación

    **Al terminar la sesión serás capaz de:**

    - Declarar métodos con parámetros y tipo de retorno.
    - Usar `this` para trabajar con la instancia.
    - Proteger el estado del objeto y modificarlo solo mediante operaciones que lo validan.
    - Crear propiedades calculadas y asignaciones controladas con `get` y `set`.

    **Actividad de la sesión:** A03.03. Comportamiento y reservas.

Las propiedades representan el estado de un objeto. Los **métodos** definen las operaciones que puede realizar.

En una clase, los métodos permiten modificar sus propiedades de forma controlada y agrupar la lógica relacionada con el objeto.

### 5.1. Definición de métodos

Un método se declara dentro de la clase indicando su nombre, parámetros y tipo de retorno.

```ts
class Evento {
  constructor(
    public nombre: string,
    public precioEntrada: number,
    private entradasVendidas: number,
    public aforoTotal: number
  ) {}

  mostrarResumen(): string {
    return `${this.nombre}: ${this.precioEntrada} €`;
  }
}
```

Para ejecutar el método se utiliza la notación de punto:

```ts
const evento = new Evento(
  "Festival Mediterránea",
  35,
  3200,
  5000
);

console.log(evento.mostrarResumen());
```

!!! salto-pagina-pdf ""

### 5.2. Uso de `this`

La palabra `this` hace referencia a la instancia concreta que ejecuta el método.

```ts
class Evento {
  constructor(
    public nombre: string,
    private entradasVendidas: number
  ) {}

  mostrarVentas(): string {
    return `${this.nombre} ha vendido ${this.entradasVendidas} entradas`;
  }
}
```

Cada instancia utiliza sus propios valores al ejecutar el método.

### 5.3. Métodos con parámetros

Los métodos pueden recibir información mediante parámetros tipados.

```ts
class Evento {
  constructor(
    public nombre: string,
    private entradasVendidas: number
  ) {}

  venderEntradas(cantidad: number): void {
    this.entradasVendidas += cantidad;
  }
}
```

El tipo `void` indica que el método realiza una operación, pero no devuelve ningún valor.

```ts
evento.venderEntradas(5);
```

!!! salto-pagina-pdf ""

### 5.4. Métodos que devuelven valores

Un método también puede calcular y devolver información sin modificar el objeto.

```ts
class Evento {
  constructor(
    private entradasVendidas: number,
    public aforoTotal: number
  ) {}

  calcularDisponibles(): number {
    return this.aforoTotal - this.entradasVendidas;
  }

  estaAgotado(): boolean {
    return this.calcularDisponibles() === 0;
  }
}
```

Un método puede utilizar otros métodos de la misma clase mediante `this`.

### 5.5. Encapsulación

La **encapsulación** consiste en proteger el estado interno de un objeto y permitir su modificación únicamente mediante operaciones controladas.

Si `entradasVendidas` fuera pública, cualquier parte del programa podría asignarle valores incorrectos:

```ts
evento.entradasVendidas = -500;
```

Al declararla como privada, obligamos a utilizar un método que valide la operación:

```ts
class Evento {
  constructor(
    private entradasVendidas: number,
    public aforoTotal: number
  ) {}

  venderEntradas(cantidad: number): boolean {
    const disponibles = this.aforoTotal - this.entradasVendidas;

    if (cantidad <= 0 || cantidad > disponibles) {
      return false;
    }

    this.entradasVendidas += cantidad;
    return true;
  }
}
```

El método devuelve `true` si la venta se completa y `false` si la cantidad solicitada no es válida.


!!! salto-pagina-pdf ""

### 5.6. Métodos de acceso: `get`

Un método `get` permite consultar una propiedad como si fuera una propiedad pública.

```ts
class Evento {
  constructor(private entradasVendidas: number) {}

  get ventas(): number {
    return this.entradasVendidas;
  }
}
```

Se consulta sin utilizar paréntesis:

```ts
console.log(evento.ventas);
```

### 5.7. Métodos de modificación: `set`

Un método `set` permite controlar la asignación de un valor.

```ts
class Evento {
  private _precioEntrada: number;

  constructor(precioEntrada: number) {
    this._precioEntrada = precioEntrada;
  }

  get precioEntrada(): number {
    return this._precioEntrada;
  }

  set precioEntrada(nuevoPrecio: number) {
    if (nuevoPrecio >= 0) {
      this._precioEntrada = nuevoPrecio;
    }
  }
}
```

```ts
evento.precioEntrada = 40;
console.log(evento.precioEntrada);
```

!!! importante "Importante"

    Los métodos `get` y `set` se utilizan como propiedades, sin añadir paréntesis al consultarlos o modificarlos.

### 5.8. Responsabilidad de la clase

Una clase debe encargarse de las operaciones directamente relacionadas con sus datos. La clase `Evento`, por ejemplo, puede:

- Calcular las entradas disponibles.
- Comprobar si está agotado.
- Registrar o cancelar una reserva.
- Calcular el importe de una compra.
- Controlar los cambios de precio.

Este enfoque evita repartir la lógica del evento por diferentes partes de la aplicación.

!!! example "Práctica guiada · Proteger las ventas"

    Parte de una clase `Evento` con `aforoTotal` público y `entradasVendidas` público.

    1. Desde fuera, asigna `evento.entradasVendidas = -500;`. ¿Lo impide algo?
    2. Haz privada la propiedad y añade `venderEntradas(cantidad: number): boolean`, que rechace las cantidades no positivas o mayores que las disponibles.
    3. Añade un `get vendidas` para poder consultarla. Comprueba que `evento.vendidas = 3;` da error y explica por qué.

### Resumen de la sesión 3

- Los **métodos** definen las operaciones de un objeto. Se declaran con sus parámetros tipados y su tipo de retorno; `void` indica que no devuelven nada.
- Dentro de un método, `this` es la instancia sobre la que se ha llamado. Un método puede usar otros métodos de la clase con `this`.
- La **encapsulación** protege el estado interno: las propiedades son privadas y solo cambian mediante métodos que validan cada operación.
- Los métodos que pueden fallar devuelven un **booleano** para que quien los llama sepa si la operación se ha realizado.
- Un **`get`** se consulta como una propiedad, sin paréntesis. Si no hay `set`, es de solo lectura.
- Un **`set`** controla las asignaciones: puede rechazar los valores no válidos. La propiedad interna suele llevar guion bajo (`_precioEntrada`).
- Cada clase se encarga de las operaciones relacionadas con sus datos.

### Autoevaluación de la sesión 3

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Por qué es preferible modificar una propiedad privada mediante un método en lugar de hacerla pública?"

    Porque el método puede validar el cambio y mantener el objeto en un estado correcto: nadie puede asignar, por ejemplo, un número de entradas negativo o mayor que el aforo (apartado 5.5).

??? question "2. ¿Qué devuelve `estaAgotado()` y cómo puede calcularlo sin repetir código?"

    Un booleano. Puede reutilizar otro método: `return this.calcularDisponibles() === 0;` (apartado 5.4).

??? question "3. ¿Qué diferencia hay entre `evento.vendidas` y `evento.calcularDisponibles()`?"

    `vendidas` es un `get`: se usa como una propiedad, sin paréntesis. `calcularDisponibles()` es un método normal y necesita paréntesis para ejecutarse (apartados 5.4 y 5.6).

??? question "4. Con un `set precioEntrada` que ignora los valores negativos, ¿qué vale el precio tras `evento.precioEntrada = -10;` si antes valía 25?"

    Sigue valiendo 25: el `set` descarta el valor. TypeScript no lo impide porque es un número; la regla la aplica la clase al ejecutarse (apartado 5.7).

??? question "5. ¿Qué métodos de la clase `Evento` modifican el objeto y cuáles solo consultan?"

    Modifican: `reservarEntradas()`, `cancelarReserva()` y el `set` del precio. Solo consultan: `calcularDisponibles()`, `estaAgotado()`, `calcularImporte()` y los `get` (apartados 5.3, 5.4 y 5.8).

!!! salto-pagina-pdf ""

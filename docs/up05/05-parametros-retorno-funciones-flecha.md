---

title: UP05 · Funciones, colecciones, objetos y módulos · Parámetros, retorno y funciones flecha

---

En el apartado anterior hemos definido funciones mediante constantes. A continuación ampliaremos esta sintaxis para crear funciones más flexibles y correctamente tipadas.

### 5.1. Parámetros obligatorios

Al invocar una función debemos proporcionar todos sus argumentos obligatorios. TypeScript comprueba el número de argumentos, el tipo de cada uno y el tipo del valor devuelto:

```ts
const calcularRecaudacion = (precioEntrada: number, entradasVendidas: number): number => {
  return precioEntrada * entradasVendidas;
};

calcularRecaudacion(35, 1200);       // Correcto.
calcularRecaudacion(35);             // Error: falta un argumento.
calcularRecaudacion("35", 1200);     // Error: tipo incorrecto.
calcularRecaudacion(35, 1200, 10);   // Error: sobra un argumento.
```

### 5.2. Parámetros opcionales y valores predeterminados

Un parámetro opcional se identifica mediante `?` y puede omitirse. Si no se proporciona, vale `undefined`, por lo que podemos sustituirlo con `??`:

```ts
const generarEtiqueta = (nombre: string, categoria?: string): string => {
  return `${nombre} · ${categoria ?? "Sin categoría"}`;
};

generarEtiqueta("Festival Mediterránea");
generarEtiqueta("Festival Mediterránea", "Música");
```

Un parámetro también puede tener un valor predeterminado, que se utiliza cuando no se indica el argumento:

```ts
const aplicarDescuento = (precio: number, porcentaje: number = 0): number => {
  return precio - precio * porcentaje / 100;
};

aplicarDescuento(35);      // Sin descuento.
aplicarDescuento(35, 10);  // Con un 10 % de descuento.
```

Los parámetros opcionales y los que tienen valor predeterminado deben situarse después de los obligatorios.

### 5.3. Objeto de opciones

Los argumentos son posicionales: para indicar un argumento posterior hay que ocupar las posiciones anteriores, aunque sea con `undefined`. Si `generarEtiqueta()` tuviera tres parámetros opcionales (`categoria`, `precio` y `disponibles`) y solo quisiéramos indicar las entradas disponibles, tendríamos que escribir:

```ts
generarEtiqueta("Festival Mediterránea", undefined, undefined, 1800);
```

Cuando una función tiene varios parámetros opcionales, es preferible agruparlos en un objeto:

```ts
interface OpcionesEtiqueta {
  categoria?: string;
  precio?: number;
  disponibles?: number;
}

const generarEtiqueta = (nombre: string, opciones: OpcionesEtiqueta = {}): string => {
  const categoria = opciones.categoria ?? "Sin categoría";
  const precio = opciones.precio ?? 0;
  const disponibles = opciones.disponibles ?? 0;

  return `${nombre} · ${categoria} · ${precio.toFixed(2)} € · ${disponibles} disponibles`;
};
```

Ahora indicamos solo las propiedades necesarias, en cualquier orden. El valor predeterminado `{}` permite invocar la función sin opciones:

```ts
generarEtiqueta("Festival Mediterránea");
generarEtiqueta("Festival Mediterránea", { disponibles: 1800 });
generarEtiqueta("Festival Mediterránea", { precio: 35, categoria: "Música" });
```

| Parámetros separados { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Objeto de opciones { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Dependen de su posición. | Se identifican mediante su nombre. |
| Puede ser necesario utilizar `undefined`. | Solo se incluyen las propiedades necesarias. |
| Adecuados para pocos parámetros. | Adecuado para varios parámetros opcionales. |

### 5.4. Parámetros rest

Cuando una función puede recibir una cantidad variable de argumentos utilizamos un parámetro *rest*. Se escribe con `...`, debe ser el último parámetro y agrupa los argumentos recibidos en un array:

```ts
const calcularTotal = (...precios: number[]): number => {
  let total = 0;

  for (const precio of precios) {
    total += precio;
  }

  return total;
};

calcularTotal(35, 20);
calcularTotal(35, 20, 15, 10);
```

### 5.5. Retorno implícito

Cuando una función flecha contiene una única expresión podemos omitir las llaves y `return`:

```ts
// Retorno explícito.
const calcularDisponibles = (aforoTotal: number, vendidas: number): number => {
  return aforoTotal - vendidas;
};

// Retorno implícito.
const estaAgotado = (disponibles: number): boolean => disponibles === 0;
```

Para devolver un objeto con retorno implícito debemos rodearlo con paréntesis. Sin ellos, JavaScript interpretaría las llaves como el cuerpo de la función:

```ts
interface EtiquetaEvento {
  id: number;
  nombre: string;
}

const crearEtiqueta = (evento: Evento): EtiquetaEvento => ({
  id: evento.id,
  nombre: evento.nombre
});
```

El retorno implícito resulta útil para funciones breves, pero no debe utilizarse si perjudica la claridad.

### 5.6. Retorno anticipado

Una función puede finalizar antes de llegar a su última instrucción. Esto permite tratar primero los casos no válidos y evita anidar condiciones:

```ts
const reservarEntradas = (cantidad: number, disponibles: number): boolean => {
  if (cantidad <= 0) {
    return false;
  }

  if (cantidad > disponibles) {
    return false;
  }

  return true;
};
```

### 5.7. Funciones como valores

Una función es un valor: puede guardarse en una constante, asignarse a otra y tener un tipo que describa su firma, es decir, los parámetros que recibe y el valor que devuelve:

```ts
type FormateadorPrecio = (precio: number) => string;

const formatearPrecio: FormateadorPrecio = (precio) => `${precio.toFixed(2)} €`;
const formateador = formatearPrecio;

console.log(formateador(35));
```

Esta capacidad será fundamental en el siguiente apartado, cuando una función se utilice como argumento de otra.

### 5.8. Funciones flecha y `this`

Las funciones flecha no crean su propio valor de `this`, sino que utilizan el del contexto en el que se definieron. Por este motivo:

| Situación { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Sintaxis recomendada { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Función independiente { .table-cl-secundario .table-text-bold } | Constante con función flecha. |
| Callback { .table-cl-secundario .table-text-bold } | Función flecha. |
| Método de una clase { .table-cl-secundario .table-text-bold } | Sintaxis de método. |

!!! pregunta "Comprueba tu comprensión"

    Una función tiene tres parámetros opcionales: `categoria`, `precio` y `disponibles`. ¿Cómo podemos proporcionar solamente `disponibles` sin escribir varios valores `undefined`?

??? success "Posible respuesta"

    Podemos agrupar los parámetros opcionales en un objeto y proporcionar únicamente la propiedad necesaria:

    ```ts
    generarEtiqueta("Festival Mediterránea", {
      disponibles: 1800
    });
    ```

    Este patrón permite identificar cada argumento por el nombre de su propiedad y evita depender de su posición.

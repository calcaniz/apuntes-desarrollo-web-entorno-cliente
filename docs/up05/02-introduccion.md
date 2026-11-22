---

title: UP05 · Funciones, colecciones, objetos y módulos · Introducción

---

En las unidades anteriores hemos utilizado TypeScript para definir clases, crear objetos y desarrollar interfaces que responden a las acciones del usuario. A medida que una aplicación crece, concentrar toda la lógica en un único archivo dificulta su lectura, mantenimiento y reutilización.

En esta unidad aprenderemos a dividir el código en funciones, trabajar con colecciones de objetos y distribuir las responsabilidades de la aplicación entre distintos módulos.

### 2.1. Del objeto individual a una colección

Hasta ahora hemos trabajado principalmente con objetos individuales:

```ts
const evento = new Evento(1, "Festival Mediterránea", "Música", 35, 5000, ubicacion);
```

Sin embargo, FestWeb debe gestionar numerosos eventos. Para ello utilizaremos colecciones tipadas:

```ts
const eventos: Evento[] = [evento1, evento2, evento3];
```

Una colección permite almacenar varios objetos del mismo tipo y realizar operaciones sobre el conjunto: buscar un evento, filtrar por categoría, ordenar por precio, calcular el aforo disponible o guardar y recuperar la información.

### 2.2. La clase `Evento` de partida

Los ejemplos de la unidad utilizan la clase `Evento` construida en la UP03. Para poder consultar las entradas vendidas desde fuera de la clase sin permitir modificarlas, añadimos un *getter* `entradasVendidas`, igual que ya hicimos con `precioEntrada`:

```ts
export class Evento {
  constructor(
    public readonly id: number,
    public nombre: string,
    public categoria: string,
    private _precioEntrada: number,
    public aforoTotal: number,
    public ubicacion: Ubicacion,
    private _entradasVendidas: number = 0
  ) {}

  get precioEntrada(): number {
    return this._precioEntrada;
  }

  get entradasVendidas(): number {
    return this._entradasVendidas;
  }

  calcularDisponibles(): number {
    return this.aforoTotal - this._entradasVendidas;
  }

  estaAgotado(): boolean {
    return this.calcularDisponibles() === 0;
  }

  mostrarResumen(): string {
    return `${this.nombre} · ${this.categoria}`;
  }
}
```

### 2.3. Separación de responsabilidades

Cuando todo el programa se encuentra en `main.ts`, el archivo termina creando objetos, buscando eventos, calculando resultados, modificando la interfaz y guardando información. La aplicación será más sencilla de mantener si cada parte tiene una responsabilidad concreta:

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Responsabilidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Clases { .table-cl-secundario .table-text-bold } | Representar los datos y el comportamiento de los objetos. |
| Funciones { .table-cl-secundario .table-text-bold } | Resolver operaciones concretas y reutilizables. |
| Colecciones { .table-cl-secundario .table-text-bold } | Agrupar y procesar conjuntos de objetos. |
| Módulos { .table-cl-secundario .table-text-bold } | Separar y organizar el código en distintos archivos. |
| Almacenamiento { .table-cl-secundario .table-text-bold } | Conservar información entre ejecuciones. |
| `main.ts` { .table-cl-secundario .table-text-bold } | Coordinar el funcionamiento general de la aplicación. |

Al final de la unidad, FestWeb tendrá una estructura de carpetas (`models`, `services`, `utils` y `types`) que estudiaremos en el apartado de módulos.

### 2.4. Objetivos de la unidad

Al finalizar esta unidad seremos capaces de:

- Utilizar objetos predefinidos de JavaScript.
- Crear funciones correctamente tipadas, con parámetros, valores de retorno y funciones flecha.
- Utilizar callbacks y funciones de orden superior.
- Crear y procesar arrays de objetos con `find`, `filter`, `map` y `reduce`.
- Guardar y recuperar datos mediante JSON y Web Storage.
- Separar el código mediante módulos, depurarlo y documentarlo.

!!! pregunta "Pregunta de partida"

    Si FestWeb tuviera cientos de eventos, ¿sería adecuado programar cada búsqueda, cálculo o transformación directamente dentro de `main.ts`?


??? success "Posible respuesta"

    No sería una buena organización. Un archivo `main.ts` demasiado grande concentraría responsabilidades diferentes y dificultaría la lectura, las pruebas y el mantenimiento del programa.

    Lo adecuado sería distribuir el código entre funciones y módulos especializados. Por ejemplo, las operaciones sobre eventos podrían situarse en un módulo de utilidades y el almacenamiento en un servicio independiente. De este modo, `main.ts` se limitaría a coordinar el funcionamiento general de la aplicación.

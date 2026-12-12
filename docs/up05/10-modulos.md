---

title: UP05 · Funciones, colecciones, objetos y módulos · Módulos

---

!!! abstract "Sesión 4 · Módulos y calidad"

    **Apartados:** 10. Módulos · 11. Depuración y documentación

    **Al terminar la sesión serás capaz de:**

    - Dividir una aplicación en módulos con una responsabilidad clara.
    - Exportar e importar funciones, constantes y tipos.
    - Organizar las dependencias entre módulos y evitar las dependencias circulares.
    - Comprobar los tipos del proyecto y localizar errores con las herramientas del navegador.
    - Documentar las funciones con comentarios útiles y bloques TSDoc.

    **Actividad de la sesión:** A05.04. Módulos, depuración y documentación.

Después de las tres primeras actividades, FestWeb tiene funciones de formato, de colecciones y de almacenamiento, pero `main.ts` sigue creciendo: contiene los datos iniciales, la creación de las tarjetas, el buscador, los favoritos y el formulario. Cuando un archivo hace tantas cosas, cuesta encontrar dónde está cada parte, y cualquier cambio puede romper otra.

Un **módulo** es un archivo que agrupa el código de **una responsabilidad** y decide qué ofrece al resto de la aplicación. Ya usamos módulos en la UP04: `IEvento.ts` exportaba la interfaz y `main.ts` la importaba. Ahora organizaremos FestWeb completo de esta forma.

### 10.1. Qué aporta dividir en módulos

- **Cada archivo se entiende por sí mismo.** Para cambiar el formato de los precios, abrimos `formato.ts` y no necesitamos leer nada más.
- **Lo que no se exporta es privado.** Las constantes y funciones auxiliares de un módulo no se ven desde fuera, así que nadie puede usarlas o cambiarlas por error.
- **Las dependencias quedan a la vista.** Las líneas `import` del principio de cada archivo indican exactamente qué necesita.
- **Las piezas se reutilizan y se prueban por separado.** Los laboratorios de esta unidad prueban tus módulos sin el resto de la aplicación.

### 10.2. La estructura de FestWeb

Al terminar la unidad, el proyecto quedará organizado así:

```text
src/
├── main.ts                        Punto de entrada: arranca y coordina.
├── domain/
│   └── IEvento.ts                 Interfaz del evento (UP04).
├── datos/
│   └── eventosIniciales.ts        Eventos de ejemplo.
├── utils/
│   ├── formato.ts                 Fechas, precios y textos (A05.01).
│   └── colecciones.ts             Filtrar, ordenar y resumir eventos (A05.02).
├── services/
│   └── almacenamiento.ts          Guardar y recuperar datos (A05.03).
└── ui/
    ├── tarjeta.ts                 Crear la tarjeta de un evento.
    └── catalogo.ts                Pintar el catálogo y el resumen.
```

| Carpeta { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Responsabilidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `domain` { .table-cl-secundario .table-text-bold } | Tipos que describen los datos de la aplicación. |
| `datos` { .table-cl-secundario .table-text-bold } | Datos iniciales o de ejemplo. |
| `utils` { .table-cl-secundario .table-text-bold } | Funciones puras reutilizables: no acceden al documento ni al almacenamiento. |
| `services` { .table-cl-secundario .table-text-bold } | Comunicación con el exterior: almacenamiento y, más adelante, servidores. |
| `ui` { .table-cl-secundario .table-text-bold } | Funciones que crean o modifican elementos de la página. |
| `main.ts` { .table-cl-secundario .table-text-bold } | Obtiene los elementos, registra los manejadores y conecta las piezas. |

La estructura debe adaptarse al tamaño del proyecto: no crees carpetas que todavía no tengan una finalidad clara. Y los nombres de los módulos deben expresar su responsabilidad: un archivo `funciones.ts` o `varios.ts` es la señal de un módulo que acumula cosas sin relación.

### 10.3. Exportar e importar con nombre

Para que un elemento pueda usarse desde otro archivo hay que **exportarlo** con `export`. Un módulo puede exportar varios elementos:

```ts
// src/utils/formato.ts

const SEPARADOR = " · ";   // Sin export: solo existe dentro de este módulo.

export const formatearPrecio = (precio: number): string => {
  /* … */
};

export const formatearFecha = (fecha: string): string => {
  /* … */
};
```

Desde otro archivo se **importan** solo los elementos necesarios, entre llaves y con el mismo nombre con el que se exportaron:

```ts
// src/ui/tarjeta.ts
import { formatearFecha, formatearPrecio } from "../utils/formato";
```

La ruta es **relativa** al archivo que importa: `./` es su misma carpeta y `../`, la carpeta superior. Con Vite no hace falta escribir la extensión `.ts`.

Si un nombre importado choca con otro, se puede renombrar localmente con `as`:

```ts
import { formatearPrecio as precioEnEuros } from "../utils/formato";
```

### 10.4. Exportación predeterminada

Un módulo puede tener además **una** exportación predeterminada, que se importa sin llaves y con el nombre que se quiera:

```ts
// src/datos/eventosIniciales.ts
const eventosIniciales: IEvento[] = [ /* … */ ];
export default eventosIniciales;

// src/main.ts
import eventos from "./datos/eventosIniciales";
```

En FestWeb usaremos siempre **exportaciones con nombre**: un módulo puede exportar varias cosas, el editor las autocompleta y el nombre es el mismo en todos los archivos, lo que facilita buscarlo.

### 10.5. Importar solo tipos

Cuando se importa algo que solo es un tipo (una interfaz o un alias), se utiliza `import type`:

```ts
import type { IEvento } from "../domain/IEvento";
```

Los tipos desaparecen al convertir TypeScript en JavaScript. `import type` deja claro que la importación no aporta código ejecutable, y garantiza que se elimina por completo al compilar.

### 10.6. Cada módulo se ejecuta una sola vez

El código de un módulo se ejecuta la **primera vez** que se importa. Si varios archivos importan el mismo módulo, todos reciben las mismas funciones y los mismos datos, sin volver a ejecutarlo. Además, cada módulo tiene su propio ámbito: dos módulos pueden tener una constante interna con el mismo nombre sin que choquen.

Los módulos funcionan siempre en **modo estricto**, y las variables declaradas en ellos no pasan a ser globales. Por eso, para probar una función de un módulo en la consola del navegador, no basta con escribir su nombre: no existe fuera del módulo.

### 10.7. La dirección de las dependencias

Las importaciones deben ir siempre en la misma dirección: de lo más concreto a lo más general.

```text
main.ts  ──►  ui  ──►  utils  ──►  domain
   │                     ▲
   └──►  services  ──────┘
```

- `main.ts` puede importar cualquier módulo: es quien conecta las piezas.
- `ui` usa `utils` para dar formato, pero `utils` **nunca** importa `ui`: las funciones puras no saben que existe una página.
- `services` no sabe nada de la interfaz: guarda y devuelve datos.

Si dos módulos se importan mutuamente (A importa B y B importa A), se produce una **dependencia circular**. El programa puede fallar al arrancar, porque uno de los dos módulos se usa antes de terminar de ejecutarse, y es la señal de que las responsabilidades están mal repartidas. La solución suele ser mover lo que comparten a un tercer módulo del que dependan ambos.

### 10.8. `main.ts` coordina

Con la aplicación dividida, `main.ts` se reduce a su verdadera tarea: arrancar la aplicación y conectar las piezas.

```ts
// src/main.ts
import "./style.css";
import { eventosIniciales } from "./datos/eventosIniciales";
import { filtrarEventos, ordenarEventos } from "./utils/colecciones";
import { recuperarEventos, recuperarFavoritos } from "./services/almacenamiento";
import { pintarCatalogo } from "./ui/catalogo";

const catalogo = document.querySelector<HTMLElement>("#catalogo")!;

let eventos = recuperarEventos(eventosIniciales);
let favoritos = recuperarFavoritos();

// leerFiltros() y leerOrden() leen los controles del buscador (A05.02).
const actualizarVista = (): void => {
  const lista = ordenarEventos(filtrarEventos(eventos, leerFiltros()), leerOrden());
  pintarCatalogo(catalogo, lista, favoritos);
};

actualizarVista();
```

Leyendo solo `main.ts` se entiende qué hace la aplicación. Para saber **cómo** lo hace, se abre el módulo correspondiente.

!!! example "Práctica guiada · Tu primer módulo de interfaz"

    En tu proyecto de FestWeb (el de la A05.01 o el de la actividad en la que estés):

    1. Crea la carpeta `src/ui` y el archivo `src/ui/tarjeta.ts`.
    2. Mueve a él la función `crearTarjetaEvento()` de `main.ts` y añade `export` delante.
    3. En `tarjeta.ts` aparecerán errores en rojo: la función usa `IEvento` y las funciones de formato. Añade las importaciones que necesite, con `import type` para la interfaz.
    4. En `main.ts`, importa `crearTarjetaEvento` desde `./ui/tarjeta` y comprueba que la página funciona igual.
    5. Abre la pestaña **Red** (*Network*) de las herramientas de desarrollo y recarga. Filtra por `ts`: verás que Vite sirve cada módulo como un archivo separado.
    6. Quita el `export` de `crearTarjetaEvento()`. ¿Qué error muestra el editor en `main.ts`? Vuelve a ponerlo.

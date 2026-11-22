---

title: UP05 · Funciones, colecciones, objetos y módulos · Módulos, depuración y documentación

---

A medida que una aplicación crece, mantener todo el código dentro de `main.ts` dificulta su comprensión y reutilización. Los módulos permiten dividir el programa en archivos con responsabilidades concretas: cada archivo exporta lo que ofrece al resto de la aplicación e importa lo que necesita. Ya utilizamos `export` e `import type` en la UP04; ahora organizaremos FestWeb completo de esta forma.

### 10.1. Organización mediante módulos

Una posible estructura para FestWeb sería:

```text
src/
├── main.ts
├── models/
│   ├── Evento.ts
│   ├── Organizador.ts
│   └── Ubicacion.ts
├── services/
│   └── eventosStorage.ts
├── utils/
│   ├── colecciones.ts
│   └── formato.ts
└── types/
    └── EventoGuardado.ts
```

| Directorio { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Responsabilidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `models` { .table-cl-secundario .table-text-bold } | Clases que representan las entidades de la aplicación. |
| `services` { .table-cl-secundario .table-text-bold } | Operaciones relacionadas con almacenamiento o servicios externos. |
| `utils` { .table-cl-secundario .table-text-bold } | Funciones generales y reutilizables. |
| `types` { .table-cl-secundario .table-text-bold } | Interfaces y alias de tipos compartidos. |
| `main.ts` { .table-cl-secundario .table-text-bold } | Punto de entrada y coordinación de la aplicación. |

La estructura debe adaptarse al tamaño real del proyecto: no es necesario crear directorios que todavía no tengan una finalidad clara. Los nombres de los módulos deben expresar su responsabilidad; nombres como `cosas.ts` o `funcionesVarias.ts` indican que el módulo acumula funciones sin relación.

### 10.2. Exportaciones e importaciones con nombre

Para utilizar una función desde otro archivo debemos exportarla. Un módulo puede exportar varios elementos:

```ts
// src/utils/formato.ts

export const formatearPrecio = (precio: number): string => {
  return `${precio.toFixed(2)} €`;
};

export const formatearFecha = (fecha: Date): string => {
  return fecha.toLocaleDateString("es-ES");
};
```

Desde otro archivo importamos únicamente los elementos necesarios, con el mismo nombre con el que se exportaron. Si lo necesitamos, podemos cambiar el nombre local mediante `as`:

```ts
// src/main.ts
import { formatearFecha, formatearPrecio } from "./utils/formato";

console.log(formatearPrecio(35));
console.log(formatearFecha(new Date()));

// Con un nombre local distinto:
import { formatearPrecio as mostrarPrecio } from "./utils/formato";
```

### 10.3. Exportación predeterminada

Un módulo también puede tener una única exportación predeterminada, que se importa con cualquier nombre:

```ts
// src/models/Evento.ts
export default class Evento { /* ... */ }

// src/main.ts
import EventoFestWeb from "./models/Evento";
```

En esta unidad utilizaremos preferentemente exportaciones con nombre (`export class Evento` e `import { Evento }`). Permiten exportar varios elementos, facilitan el autocompletado y mantienen nombres coherentes entre archivos.

### 10.4. Importación de tipos

Cuando importamos únicamente una interfaz o un alias de tipo utilizamos `import type`. Los tipos solo existen durante la comprobación de TypeScript, y `import type` deja claro que la importación no contiene código ejecutable:

```ts
import type { EventoGuardado } from "./types/EventoGuardado";
```

### 10.5. Módulos de FestWeb

Las operaciones sobre colecciones se sitúan en su propio módulo. El uso de `readonly Evento[]` expresa que las funciones no modifican la colección recibida:

```ts
// src/utils/colecciones.ts

import type { Evento } from "../models/Evento";

export const filtrarPorCategoria = (
  eventos: readonly Evento[],
  categoria: string
): Evento[] => {
  return eventos.filter((evento) => evento.categoria === categoria);
};

export const calcularPrecioMedio = (eventos: readonly Evento[]): number => {
  if (eventos.length === 0) {
    return 0;
  }

  const total = eventos.reduce((acumulador, evento) => acumulador + evento.precioEntrada, 0);

  return total / eventos.length;
};
```

Las funciones `guardarEventos()` y `recuperarEventos()` del apartado anterior pasan al servicio `src/services/eventosStorage.ts`. La clave se guarda en una constante que no se exporta, porque solo se necesita dentro del módulo:

```ts
// src/services/eventosStorage.ts

import type { EventoGuardado } from "../types/EventoGuardado";

const CLAVE_EVENTOS = "festweb-eventos";

export const guardarEventos = (eventos: EventoGuardado[]): void => { /* ... */ };
export const recuperarEventos = (): EventoGuardado[] => { /* ... */ };
```

`main.ts` se limita a importar y coordinar. No necesita saber cómo están implementadas las funciones, solo qué reciben, qué devuelven y desde qué módulo se importan:

```ts
// src/main.ts

import { Evento } from "./models/Evento";
import { calcularPrecioMedio, filtrarPorCategoria } from "./utils/colecciones";
import { formatearPrecio } from "./utils/formato";

const eventos: Evento[] = [evento1, evento2, evento3];

const eventosMusicales = filtrarPorCategoria(eventos, "Música");

console.log(formatearPrecio(calcularPrecioMedio(eventosMusicales)));
```

!!! warning "Dependencias circulares"

    Debemos evitar que dos módulos dependan mutuamente (el módulo A importa el B y el B importa el A). Estas dependencias dificultan la comprensión del proyecto y pueden producir problemas durante la inicialización.

### 10.6. Comprobación de TypeScript

Podemos verificar los tipos sin generar archivos JavaScript mediante:

```bash
npx tsc --noEmit
```

Este comando detecta argumentos de tipo incorrecto, propiedades inexistentes, importaciones erróneas o tipos de retorno incompatibles. Antes de entregar el proyecto conviene ejecutar `npm run build`, que comprueba TypeScript y genera la versión de producción mediante Vite.

### 10.7. Depuración desde el navegador

Las herramientas de desarrollo permiten detener la ejecución y examinar el estado del programa mediante puntos de interrupción, ejecución paso a paso, inspección de variables y la pila de llamadas. La instrucción `debugger` provoca una pausa cuando las herramientas de desarrollo están abiertas; debemos eliminarla una vez localizada la incidencia.

La consola ofrece, además de `console.log()`, otros métodos útiles:

```ts
console.warn("Quedan pocas entradas");
console.error("No se han podido recuperar los datos");

console.table(eventos);   // Muestra la colección como una tabla.

console.group("Resumen de eventos");
eventos.forEach((evento) => console.log(evento.mostrarResumen()));
console.groupEnd();
```

Los mensajes de depuración no deben sustituir a una interfaz destinada a la persona usuaria y deben eliminarse antes de entregar el proyecto.

### 10.8. Documentación del código

Los comentarios deben explicar decisiones que no resulten evidentes, no repetir lo que ya dice el código. Unos nombres descriptivos reducen la necesidad de comentarios:

```ts
// Correcto: explica una decisión.
// Se ordena una copia para conservar el orden original.
const eventosOrdenados = [...eventos].sort((a, b) => a.precioEntrada - b.precioEntrada);

// Innecesario: repite el código.
// Sumamos uno al índice.
indice++;
```

Las funciones exportadas, o las que tengan casos especiales, pueden documentarse mediante un bloque **TSDoc** situado justo antes de su declaración. El editor muestra esta documentación al utilizar la función:

```ts
/**
 * Calcula el precio medio de una colección de eventos.
 *
 * @param eventos Colección de eventos que se procesará.
 * @returns Precio medio o cero si la colección está vacía.
 */
export const calcularPrecioMedio = (eventos: readonly Evento[]): number => { /* ... */ };
```

### 10.9. Formato y coherencia

El código debe mantener un estilo homogéneo:

- Nombres en `camelCase` para variables y funciones, y en `PascalCase` para clases e interfaces.
- Indentación constante.
- Una responsabilidad principal por módulo.
- Tipos explícitos cuando aporten claridad.
- Sin código comentado que ya no se utiliza ni mensajes de depuración innecesarios.

Herramientas como ESLint y Prettier pueden ayudar a mantener estas reglas de forma automática.

!!! pregunta "Comprueba tu comprensión"

    ¿Qué responsabilidad debería tener `main.ts` después de dividir FestWeb en módulos?

??? success "Posible respuesta"

    `main.ts` debería actuar como punto de entrada y coordinar los diferentes módulos.

    Las clases, las funciones de procesamiento, el formato y el almacenamiento deberían encontrarse en archivos especializados. `main.ts` se limitaría a importar esos elementos, crear los datos iniciales y organizar el flujo general de la aplicación.

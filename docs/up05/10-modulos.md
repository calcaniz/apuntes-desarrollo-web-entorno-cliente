---

title: UP05 · Funciones, colecciones, objetos y módulos · Módulos

---

!!! abstract "Sesión 4 · Módulos y calidad"

    **Apartados:** 10. Módulos · 11. Depuración y documentación

    **Al terminar la sesión serás capaz de:**

    - Dividir una aplicación en módulos y componentes con una responsabilidad clara.
    - Exportar e importar funciones, constantes y tipos.
    - Organizar las dependencias entre módulos y evitar las dependencias circulares.
    - Comprobar los tipos del proyecto y localizar errores con las herramientas del navegador.
    - Documentar las funciones con comentarios útiles y bloques TSDoc.

    **Actividad de la sesión:** A05.04. Módulos, depuración y documentación.

Después de las tres primeras actividades, FestWeb tiene funciones de formato, de colecciones y de almacenamiento, pero `App.vue` sigue creciendo: contiene los datos iniciales, el buscador, el resumen del catálogo, los favoritos y el formulario. Cuando un archivo hace tantas cosas, cuesta encontrar dónde está cada parte, y cualquier cambio puede romper otra.

Un **módulo** es un archivo que agrupa el código de **una responsabilidad** y decide qué ofrece al resto de la aplicación. Ya usamos módulos en la UP04: `IEvento.ts` exportaba la interfaz y `EventoCard.vue` la importaba. Cada componente `.vue` es también un módulo. Ahora organizaremos FestWeb completo de esta forma.

### 10.1. Qué aporta dividir en módulos

- **Cada archivo se entiende por sí mismo.** Para cambiar el formato de los precios, abrimos `formato.ts` y no necesitamos leer nada más.
- **Lo que no se exporta es privado.** Las constantes y funciones auxiliares de un módulo no se ven desde fuera, así que nadie puede usarlas o cambiarlas por error.
- **Las dependencias quedan a la vista.** Las líneas `import` del principio de cada archivo indican exactamente qué necesita.
- **Las piezas se reutilizan y se prueban por separado.** Los laboratorios de esta unidad prueban tus módulos sin el resto de la aplicación.

### 10.2. La estructura de FestWeb

Al terminar la unidad, el proyecto quedará organizado así:

```text
src/
├── main.ts                        Punto de entrada: crea la aplicación de Vue.
├── App.vue                        Componente principal: estado y coordinación.
├── assets/
│   └── main.css                   Estilos generales.
├── components/
│   ├── EventoCard.vue             Tarjeta de un evento (A04.05).
│   ├── PanelResenas.vue           Reseñas de un evento (A04.06).
│   └── CatalogoEventos.vue        Resumen y tarjetas del catálogo.
├── domain/
│   ├── IEvento.ts                 Interfaz del evento (UP04).
│   └── IResena.ts                 Interfaz de la reseña (A04.06).
├── datos/
│   ├── eventosIniciales.ts        Eventos de ejemplo.
│   └── resenasIniciales.ts        Reseñas de ejemplo (A04.06).
├── utils/
│   ├── formato.ts                 Fechas, precios y textos (A05.01).
│   ├── colecciones.ts             Filtrar, ordenar y resumir eventos (A05.02).
│   └── valoracion.ts              Valoración media y estrellas (A04.06).
└── services/
    └── almacenamiento.ts          Guardar y recuperar datos (A05.03).
```

| Carpeta o archivo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Responsabilidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `domain` { .table-cl-secundario .table-text-bold } | Tipos que describen los datos de la aplicación. |
| `datos` { .table-cl-secundario .table-text-bold } | Datos iniciales o de ejemplo. |
| `utils` { .table-cl-secundario .table-text-bold } | Funciones puras reutilizables: no acceden al documento, al almacenamiento ni a Vue. |
| `services` { .table-cl-secundario .table-text-bold } | Comunicación con el exterior: almacenamiento y, más adelante, servidores. |
| `components` { .table-cl-secundario .table-text-bold } | Componentes que muestran una parte de la interfaz a partir de sus propiedades y comunican las acciones con eventos. |
| `App.vue` { .table-cl-secundario .table-text-bold } | Guarda el estado, lo recupera y lo guarda en el almacenamiento, y conecta los componentes. |
| `main.ts` { .table-cl-secundario .table-text-bold } | Crea la aplicación a partir de `App.vue` y la monta en la página. |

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
// src/components/EventoCard.vue, dentro de <script setup lang="ts">
import { formatearFecha, formatearPrecio } from "../utils/formato";
```

La ruta es **relativa** al archivo que importa: `./` es su misma carpeta y `../`, la carpeta superior. Con Vite no hace falta escribir la extensión `.ts`, pero sí la de los componentes: `.vue`.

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

// src/App.vue
import eventos from "./datos/eventosIniciales";
```

Ya la hemos usado sin darnos cuenta: cada componente `.vue` tiene una exportación predeterminada, el propio componente. Por eso se importa sin llaves y con su extensión:

```ts
import EventoCard from "./components/EventoCard.vue";
```

En nuestros módulos de TypeScript usaremos siempre **exportaciones con nombre**: un módulo puede exportar varias cosas, el editor las autocompleta y el nombre es el mismo en todos los archivos, lo que facilita buscarlo.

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
main.ts  ──►  App.vue  ──►  components  ──►  utils  ──►  domain
                 │                            ▲
                 └──►  services  ─────────────┘
```

- `main.ts` solo importa `App.vue` (y los estilos generales).
- `App.vue` puede importar cualquier módulo: es quien conecta las piezas.
- Los componentes usan `utils` para dar formato, pero `utils` **nunca** importa un componente: las funciones puras no saben que existe una página.
- Un componente hijo no importa a su padre: recibe los datos como propiedades y le comunica las acciones con eventos (UP04, apartados 7.7 y 7.8).
- `services` no sabe nada de la interfaz: guarda y devuelve datos.

Si dos módulos se importan mutuamente (A importa B y B importa A), se produce una **dependencia circular**. El programa puede fallar al arrancar, porque uno de los dos módulos se usa antes de terminar de ejecutarse, y es la señal de que las responsabilidades están mal repartidas. La solución suele ser mover lo que comparten a un tercer módulo del que dependan ambos.

### 10.8. `App.vue` coordina

Con la aplicación dividida, `App.vue` se reduce a su verdadera tarea: guardar el estado y conectar las piezas. Cada parte de la interfaz vive en su componente y cada cálculo, en su módulo.

```vue
<!-- src/App.vue -->
<script setup lang="ts">
import { computed, ref } from "vue";

import CatalogoEventos from "./components/CatalogoEventos.vue";
import { eventosIniciales } from "./datos/eventosIniciales";
import { recuperarEventos, recuperarFavoritos } from "./services/almacenamiento";
import { filtrarEventos, ordenarEventos } from "./utils/colecciones";

const eventos = ref(recuperarEventos(eventosIniciales));
const favoritos = ref(recuperarFavoritos());

// filtros y orden: el estado del buscador (A05.02).
const eventosVisibles = computed(() =>
  ordenarEventos(filtrarEventos(eventos.value, filtros.value), orden.value)
);
</script>

<template>
  <CatalogoEventos
    :eventos="eventosVisibles"
    :favoritos="favoritos"
    @favorito="cambiarFavorito"
  />
</template>
```

`CatalogoEventos.vue` no busca los eventos ni sabe si vienen del almacenamiento: los recibe como propiedad, igual que una función recibe sus parámetros. Leyendo solo `App.vue` se entiende qué hace la aplicación. Para saber **cómo** lo hace, se abre el módulo o el componente correspondiente.

### 10.9. Patrones de diseño que ya utilizas

Un **patrón de diseño** es una solución conocida para un problema que se repite al programar. No es un código que se copia, sino una forma de organizarlo, y tiene nombre para que el equipo se entienda. En FestWeb ya hay varios:

| Patrón { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué problema resuelve { .table-content .table-bg-principal .table-cl-secundario } | Dónde está en FestWeb { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| **Módulo** | Ocultar los detalles y compartir solo lo necesario. | `almacenamiento.ts`: nadie más conoce las claves (apartado 9.5). |
| **Estrategia** | Cambiar una parte de un algoritmo sin reescribirlo. | Los callbacks: `filter()` recorre y el criterio decide (apartado 5.4). |
| **Fábrica** | Crear piezas parecidas a partir de unos datos. | `crearFiltroCategoria()` (apartado 5.5). |
| **Observador** | Reaccionar a un cambio sin que quien cambia sepa quién escucha. | `computed()`, `watch()` y los eventos de los componentes. |

Un patrón se utiliza cuando aparece su problema. Si se aplica sin necesidad, solo añade código.

!!! example "Práctica guiada · Tu primer módulo de datos"

    En tu proyecto `festweb-vue` (el de la actividad en la que estés):

    1. Crea la carpeta `src/datos` y el archivo `src/datos/eventosIniciales.ts`.
    2. Mueve a él el array de eventos de `App.vue`, declarado como `export const eventosIniciales: IEvento[] = [ … ];`.
    3. En `eventosIniciales.ts` aparecerá un error en rojo: el archivo usa `IEvento`. Añade la importación con `import type`.
    4. En `App.vue`, importa `eventosIniciales` desde `./datos/eventosIniciales`, úsalo como valor inicial de `eventos` y comprueba que la página funciona igual.
    5. Abre la pestaña **Red** (*Network*) de las herramientas de desarrollo y recarga. Verás que Vite sirve cada módulo como un archivo separado, también `App.vue` y `EventoCard.vue`.
    6. Quita el `export` de `eventosIniciales`. ¿Qué error muestra el editor en `App.vue`? Vuelve a ponerlo.

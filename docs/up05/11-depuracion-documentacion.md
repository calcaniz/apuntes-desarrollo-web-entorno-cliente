---

title: UP05 · Funciones, colecciones, objetos y módulos · Depuración y documentación

---

Un programa que «parece que funciona» no está terminado. Hay que comprobar que no tiene errores de tipos, localizar los fallos que solo aparecen con ciertos datos y dejar el código preparado para que otra persona, o nosotros dentro de unos meses, lo entienda. En este apartado veremos las herramientas para hacerlo.

### 11.1. Tres tipos de errores

| Tipo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Cuándo aparece { .table-content .table-bg-principal .table-cl-secundario } | Ejemplo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| **De tipos** | Antes de ejecutar: el editor o `vue-tsc` lo marcan. | Enviar un `string` a un parámetro `number`. |
| **De ejecución** | Al ejecutar: aparece un error en la consola y la ejecución se detiene. | `TypeError: Cannot read properties of undefined`. |
| **De lógica** | Nunca avisa: el programa funciona, pero el resultado es incorrecto. | Un `sort()` que desordena el catálogo original. |

Los errores de tipos son los más baratos de corregir: TypeScript los detecta por nosotros. Los de lógica son los más caros, porque solo se descubren **probando** el programa con distintos datos.

### 11.2. Comprobar los tipos de todo el proyecto

El editor solo marca los errores de los archivos abiertos, y `npm run dev` arranca la aplicación aunque haya errores de tipos. Para comprobar **todo** el proyecto se ejecuta el comprobador de tipos. El compilador de TypeScript, `tsc`, no entiende los archivos `.vue`; por eso los proyectos de Vue utilizan **`vue-tsc`**, que comprueba también el código y las plantillas de los componentes. La plantilla del proyecto lo incluye en un script:

```bash
npm run type-check
```

Si no hay errores, el comando termina sin mostrar ningún error. Si los hay, indica el archivo, la línea, la columna y el motivo:

```text
src/components/EventoCard.vue:14:43 - error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```

Antes de entregar un proyecto ejecutaremos además `npm run build`, que comprueba los tipos y genera la versión de producción en la carpeta `dist`. Un proyecto que no supera `npm run build` no está terminado.

### 11.3. Leer un error de ejecución

Cuando se produce un error de ejecución, la consola muestra su **tipo**, su **mensaje** y la **pila de llamadas** (*stack trace*): la cadena de funciones que se estaban ejecutando, empezando por la última.

```text
[Vue warn]: Unhandled error during execution of component event handler
Uncaught TypeError: Cannot read properties of undefined (reading 'nombre')
    at generarEtiqueta (formato.ts:42:22)
    at gestionarInscripcion (App.vue:87:31)
    at callWithErrorHandling (runtime-core.esm-bundler.js:199:19)
```

Se lee de arriba abajo. El aviso de Vue indica **dónde** se produjo: en un manejador de eventos de un componente. Después, el error ocurrió en `generarEtiqueta()`, en la línea 42 de `formato.ts`, que fue llamada desde `gestionarInscripcion()`, en `App.vue`. Las líneas que siguen, de archivos de Vue como `runtime-core`, son el código del framework que llamó a nuestro manejador: normalmente no hace falta revisarlas. Al pulsar el enlace `formato.ts:42` se abre esa línea. Gracias a los **mapas de código fuente** (*source maps*) que genera Vite, veremos nuestro código TypeScript, no el JavaScript convertido.

| Error { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Causa habitual { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `ReferenceError: x is not defined` { .table-cl-secundario .table-text-bold } | Un nombre mal escrito o un elemento que no se ha importado. |
| `TypeError: Cannot read properties of undefined` { .table-cl-secundario .table-text-bold } | Un `find()` o un índice que no encontró nada. |
| `TypeError: Cannot read properties of null` { .table-cl-secundario .table-text-bold } | Una referencia de plantilla usada antes de `onMounted()`, o un `querySelector()` que no encontró el elemento. |
| `TypeError: x is not a function` { .table-cl-secundario .table-text-bold } | Se llama a algo que no es una función: un objeto recuperado de JSON sin sus métodos, o un resultado en lugar de un callback. |
| `SyntaxError: Unexpected token` { .table-cl-secundario .table-text-bold } | Un `JSON.parse()` sobre un texto que no es JSON. |

### 11.4. Puntos de interrupción

Los errores de lógica no producen mensajes. Para encontrarlos hay que **detener** el programa en un punto y observar los valores. Es mucho más eficaz que llenar el código de `console.log()`:

1. Abre las herramientas de desarrollo, pestaña **Fuentes** (*Sources*) en Chrome o **Depurador** en Firefox.
2. Busca el archivo con `Ctrl + P` (`Cmd + P` en Mac), por ejemplo `colecciones.ts`.
3. Pulsa sobre el número de una línea para añadir un **punto de interrupción**.
4. Provoca la acción que ejecuta esa línea, por ejemplo escribir en el buscador. El programa se detiene **antes** de ejecutar la línea marcada.

Con el programa detenido:

| Herramienta { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué sirve { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| **Ámbito** (*Scope*) { .table-cl-secundario .table-text-bold } | Muestra el valor de todas las variables y parámetros en ese momento. También puedes pasar el ratón sobre una variable en el código. |
| **Paso a paso** (*Step over*, `F10`) { .table-cl-secundario .table-text-bold } | Ejecuta la línea actual y se detiene en la siguiente. |
| **Entrar** (*Step into*, `F11`) { .table-cl-secundario .table-text-bold } | Si la línea llama a una función, entra en ella. |
| **Salir** (*Step out*, `Mayús + F11`) { .table-cl-secundario .table-text-bold } | Termina la función actual y vuelve a la que la llamó. |
| **Pila de llamadas** (*Call stack*) { .table-cl-secundario .table-text-bold } | Indica qué funciones nos han llevado hasta aquí. |
| **Inspecciones** (*Watch*) { .table-cl-secundario .table-text-bold } | Evalúa expresiones que tú escribes, como `lista.length`, en cada paso. |
| **Continuar** (`F8`) { .table-cl-secundario .table-text-bold } | Sigue la ejecución hasta el siguiente punto de interrupción. |

Con el botón derecho sobre el número de línea se puede crear un **punto de interrupción condicional**, que solo detiene el programa si se cumple una expresión, por ejemplo `evento.id === 3`. Es muy útil dentro de los callbacks de `filter()` o `map()`, que se ejecutan una vez por cada elemento.

La instrucción `debugger;` escrita en el código tiene el mismo efecto que un punto de interrupción, pero solo cuando las herramientas de desarrollo están abiertas. Hay que eliminarla después.

Los puntos de interrupción funcionan igual en los componentes: busca `App.vue` o `EventoCard.vue` con `Ctrl + P` y marca una línea de su `<script setup>`, por ejemplo dentro del callback de un `computed()`. Además, el proyecto incluye las **Vue DevTools** (`vite-plugin-vue-devtools`): pulsa el botón de Vue en la parte inferior de la página, o `Alt + Mayús + D`, para ver el árbol de componentes y el valor actual de cada `ref()`, cada `computed()` y cada propiedad.

### 11.5. La consola, más allá de `console.log()`

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Uso { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `console.table(array)` { .table-cl-secundario .table-text-bold } | Muestra un array de objetos como una tabla. Ideal para colecciones de eventos. |
| `console.warn()` / `console.error()` { .table-cl-secundario .table-text-bold } | Mensajes de aviso o de error, destacados en amarillo o rojo y filtrables. |
| `console.group(titulo)` / `console.groupEnd()` { .table-cl-secundario .table-text-bold } | Agrupan mensajes relacionados en un bloque desplegable. |
| `console.assert(condición, mensaje)` { .table-cl-secundario .table-text-bold } | Solo muestra el mensaje si la condición es falsa. |

```ts
console.table(eventos.map((e) => ({ nombre: e.nombre, disponibles: calcularDisponibles(e) })));
console.assert(lista.length <= eventos.length, "El filtro ha devuelto más eventos de los que había");
```

Los mensajes de depuración se eliminan antes de entregar. Se mantienen solo los `console.warn()` y `console.error()` que informan de situaciones reales, como los datos dañados del apartado 9.4.

### 11.6. Errores de lógica frecuentes en esta unidad

Cuando un resultado es incorrecto, conviene repasar primero esta lista. Son los fallos que más se repiten al trabajar con funciones y colecciones:

| Síntoma { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Causa probable { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| El catálogo original aparece ordenado o con elementos de menos. | Se ha usado `sort()`, `splice()` o `pop()` sobre el array original (apartados 6.4 y 7.7). |
| Una opción con valor `false` o `0` se ignora. | Se ha usado `||` en lugar de `??` (apartado 4.2). |
| `map()` devuelve un array de `undefined`. | Callback con llaves y sin `return`, o un objeto sin paréntesis (apartado 4.6). |
| Un total da `NaN` o un texto como `"035"`. | `reduce()` sin valor inicial, o valores del formulario sin convertir con `Number()` (apartados 2.2 y 7.6). |
| Los números se ordenan como `0, 120, 35`. | `sort()` sin comparador (apartado 7.7). |
| Un cambio en una copia afecta al original. | Copia superficial: se copió el array, pero no los objetos (apartado 6.7). |
| Una búsqueda no encuentra «medusa». | Se comparan textos sin convertirlos a minúsculas (apartado 2.1). |
| La interfaz no cambia aunque el dato sí ha cambiado. | Se ha copiado el valor de una referencia o de una propiedad en una constante normal: se calcula una sola vez. Hay que leerlo dentro de un `computed()` o directamente en la plantilla (apartado 7.10). |
| Un `v-model` no actualiza nada o `x.value` es `undefined`. | Sobra `.value` en la plantilla o falta en `<script setup>` (apartado 7.11). |

### 11.7. Comentarios que aportan

Un comentario debe explicar lo que el código **no puede decir por sí mismo**: por qué se ha tomado una decisión, qué caso especial se está tratando o qué restricción hay que respetar. No debe repetir lo que ya dice el código:

```ts
// Útil: explica una decisión.
// Se ordena una copia para no alterar el orden original del catálogo.
const ordenados = [...eventos].sort((a, b) => a.precioEntrada - b.precioEntrada);

// Inútil: repite el código.
// Suma uno al contador.
contador++;
```

Antes de escribir un comentario, pregúntate si un **nombre mejor** lo haría innecesario: `const d = a - v; // entradas disponibles` se arregla con `const disponibles = aforo - vendidas;`. Y no dejes código comentado «por si acaso»: para eso está el control de versiones.

### 11.8. Documentación con TSDoc

Las funciones exportadas de un módulo son su **interfaz pública**: otras personas las usarán sin leer su código. Se documentan con un bloque **TSDoc**, un comentario que empieza por `/**` y se sitúa justo antes de la declaración:

```ts
/**
 * Devuelve los eventos que cumplen todos los filtros indicados.
 *
 * La búsqueda de texto no distingue mayúsculas y se aplica al nombre y a la localidad.
 * El array original no se modifica.
 *
 * @param eventos Colección de eventos que se filtrará.
 * @param filtros Texto, categoría y disponibilidad que deben cumplir los eventos.
 * @returns Un array nuevo con los eventos que cumplen los filtros, que puede estar vacío.
 *
 * @example
 * filtrarEventos(eventos, { texto: "medusa", categoria: "", soloDisponibles: false });
 */
export const filtrarEventos = (
  eventos: readonly IEvento[],
  filtros: FiltrosCatalogo
): IEvento[] => { /* … */ };
```

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Contenido { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Primera línea { .table-cl-secundario .table-text-bold } | Qué hace la función, en una frase que empieza por un verbo. |
| Párrafo opcional { .table-cl-secundario .table-text-bold } | Casos especiales y decisiones importantes. |
| `@param nombre` { .table-cl-secundario .table-text-bold } | Uno por parámetro, con su mismo nombre: qué representa. No hace falta repetir el tipo, que ya está en la firma. |
| `@returns` { .table-cl-secundario .table-text-bold } | Qué devuelve, incluidos los casos especiales (vacío, `undefined`, cero). |
| `@example` { .table-cl-secundario .table-text-bold } | Opcional: una llamada de ejemplo. |

La recompensa es inmediata: al escribir `filtrarEventos(` en cualquier archivo, el editor muestra esta documentación.

### 11.9. Un estilo coherente

El código de un proyecto debe parecer escrito por una sola persona:

- `camelCase` para variables y funciones; `PascalCase` para clases, interfaces y tipos; `MAYÚSCULAS_CON_GUIONES` para las constantes de configuración, como `CLAVE_FAVORITOS`.
- Nombres de funciones que empiezan por un verbo y de booleanos que empiezan por `es`, `esta` o `tiene`.
- La misma indentación y el mismo tipo de comillas en todos los archivos.
- Una responsabilidad por módulo y por función.
- Ningún `console.log()` de depuración, `debugger` ni código comentado en la entrega.

Herramientas como **Prettier**, que da formato al código automáticamente, y **ESLint**, que detecta patrones problemáticos, aplican estas reglas sin esfuerzo. VS Code puede ejecutar Prettier cada vez que se guarda un archivo.

!!! example "Práctica guiada · Un punto de interrupción en el buscador"

    Esta práctica requiere haber terminado la A05.02.

    1. Arranca tu proyecto, abre **Fuentes** y localiza `colecciones.ts` con `Ctrl + P`.
    2. Pon un punto de interrupción en la primera línea dentro de `filtrarEventos()`.
    3. Escribe una letra en el buscador. El programa se detiene: en **Ámbito**, consulta el valor de `filtros` y la longitud de `eventos`.
    4. Avanza con **Paso a paso** hasta el `return` y consulta el array resultante.
    5. Quita el punto de interrupción y crea uno **condicional** dentro del callback de `filter()` con la condición `evento.id === 3`. Escribe otra letra y comprueba que solo se detiene en Nits al Castell.
    6. Escribe `console.table(eventos)` en la consola mientras el programa está detenido: la consola tiene acceso a las variables del punto en el que se ha parado.

---

### Resumen de la sesión 4

- Un **módulo** agrupa una responsabilidad y decide qué exporta. Lo que no se exporta es privado. Cada módulo se ejecuta una sola vez y tiene su propio ámbito.
- FestWeb se organiza en `domain`, `datos`, `utils` (funciones puras), `services` (almacenamiento) y `components` (interfaz), y `App.vue` guarda el estado y coordina. Los componentes `.vue` se importan con su extensión y sin llaves.
- Se usan **exportaciones con nombre** e `import type` para los tipos. Las rutas de importación son relativas al archivo.
- Las dependencias van en una sola dirección: `utils` nunca importa un componente y un hijo nunca importa a su padre. Las **dependencias circulares** indican responsabilidades mal repartidas.
- Un **patrón de diseño** es una solución conocida para un problema que se repite: módulo, estrategia, fábrica y observador ya están en FestWeb.
- Hay errores de **tipos** (`npm run type-check`, con `vue-tsc`), de **ejecución** (consola y pila de llamadas) y de **lógica** (puntos de interrupción y pruebas). `npm run build` debe terminar sin errores antes de entregar.
- Los **puntos de interrupción**, normales o condicionales, permiten detener el programa y consultar el valor de cada variable. `console.table()` muestra colecciones como tablas y las Vue DevTools, el estado de cada componente.
- Los comentarios explican el **porqué**. Las funciones exportadas se documentan con **TSDoc**: descripción, `@param`, `@returns` y, si ayuda, `@example`.

### Autoevaluación de la sesión 4

Responde cada pregunta antes de abrir su solución.

??? question "1. `formato.ts` contiene una constante `SEPARADOR` sin `export`. ¿Puede usarla `EventoCard.vue`? ¿Es un problema?"

    No puede usarla: lo que no se exporta es privado del módulo. No es un problema, sino una ventaja: es un detalle interno de `formato.ts` que nadie debería usar ni cambiar desde fuera (apartados 10.1 y 10.3).

??? question "2. ¿En qué carpeta situarías una función que calcula el precio medio de una lista de eventos? ¿Y el código que muestra ese precio en un párrafo de la página?"

    La función, en `utils` (por ejemplo, `colecciones.ts`), porque es una función pura. Mostrarlo corresponde a un componente de `components`, que importará la función de `utils`, nunca al revés (apartados 10.2 y 10.7).

??? question "3. `colecciones.ts` importa `CatalogoEventos.vue`, y `CatalogoEventos.vue` importa `calcularResumen` de `colecciones.ts`. ¿Qué problema hay?"

    Una dependencia circular, y además en la dirección equivocada: un módulo de `utils` no debe depender de la interfaz. `colecciones.ts` debe limitarse a calcular y devolver datos; quien los muestra es el componente (apartado 10.7).

??? question "4. `npm run dev` funciona y la página se ve bien. ¿Garantiza eso que el proyecto no tiene errores de tipos?"

    No. Vite arranca la aplicación aunque haya errores de tipos en archivos que no tienes abiertos. Hay que ejecutar `npm run type-check` o `npm run build` (apartado 11.2).

??? question "5. Al pulsar «Inscribirme» aparece `TypeError: Cannot read properties of undefined (reading 'nombre') at generarEtiqueta (formato.ts:42)`. ¿Por dónde empezarías a buscar?"

    El error está en `generarEtiqueta()`, que ha recibido `undefined` en lugar de un evento. Siguiendo la pila de llamadas, se revisa quién la llamó: probablemente un `find()` que no encontró el evento y cuyo resultado no se comprobó (apartado 11.3).

??? question "6. Un `filter()` recorre 200 eventos y el error solo ocurre con el evento de `id` 57. ¿Cómo lo depurarías sin detenerte 200 veces?"

    Con un punto de interrupción condicional dentro del callback, con la condición `evento.id === 57` (apartado 11.4).

??? question "7. ¿Qué le falta a este comentario TSDoc? `/** Filtra. */` sobre `export const filtrarPorPrecio = (eventos: readonly IEvento[], maximo: number): IEvento[]`"

    Una descripción que diga qué hace realmente (por ejemplo, «Devuelve los eventos cuyo precio no supera el máximo»), un `@param` para `eventos` y otro para `maximo`, y un `@returns` que indique que devuelve un array nuevo, quizá vacío (apartado 11.8).

??? question "8. Al ordenar el buscador por precio, la lista de favoritos también aparece desordenada. ¿Qué error de la tabla del apartado 11.6 es el más probable?"

    Que se haya usado `sort()` directamente sobre el array original de eventos, que comparten el buscador y los favoritos. Hay que ordenar una copia: `[...eventos].sort(...)` (apartados 7.7 y 11.6).

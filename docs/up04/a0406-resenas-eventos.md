---

title: A04.06 · Reseñas de eventos

---

## A04.06. Reseñas de eventos

El catálogo de FestWeb ya genera sus tarjetas, responde a los clics y permite dar de alta eventos, pero todavía no recoge la opinión del público. En esta actividad añadirás **reseñas**: cada tarjeta muestra la valoración media de su evento y un botón que abre un panel con sus reseñas, desde el que se puede publicar una reseña nueva, borrar las existentes o abrirlas en una ventana aparte.

Es la **actividad calificable** de la unidad. La realizarás de forma **individual y autónoma**, a partir del repositorio de FestWeb que dejaste en la versión `v0.4.0` al terminar la A04.04, **sin Vue**. Aplica lo que has practicado en las actividades A04.01 a A04.04; lo único nuevo es el elemento `<dialog>` y el método `confirm()`, que se explican en esta página.

| Parte { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué harás { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| A. El marcado y los datos | Añadir el panel y su formulario, cargar las reseñas iniciales y mostrar la valoración en cada tarjeta. |
| B. Mostrar las reseñas | Generar la lista de reseñas de un evento y abrir y cerrar el panel desde el catálogo. |
| C. Publicar y borrar | Validar el formulario de la reseña, publicarla y borrar reseñas con un único manejador. |
| D. Otra ventana | Abrir las reseñas del evento en una ventana nueva y construir su contenido desde FestWeb. |

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad calificable |
| Criterios | CE03-b, CE03-c, CE03-d, CE03-e, CE03-f, CE05-a, CE05-b, CE05-c, CE05-d, CE05-e, CE05-f, CE06-a, CE06-b, CE06-c, CE06-d, CE06-e (apartado 11) |
| Duración estimada | 3 horas |
| Agrupamiento | Individual, trabajo autónomo |
| Herramientas | Vite, TypeScript, Git (Git Flow) y DevTools (Elementos y Consola) |
| Punto de partida | Repositorio de FestWeb con la versión `v0.4.0` |
| Resultado | Reseñas de eventos y versión `v0.4.1` publicada |
| Entrega | Proyecto comprimido y memoria en PDF, en Aules (apartado 9) |

!!! warning "Trabajo individual"

    La actividad es individual. Puedes consultar los apuntes, tus actividades anteriores y la documentación de MDN, pero el código y la memoria deben ser tuyos. Si no consigues completar alguna parte, entrégala igualmente y explica en la memoria hasta dónde has llegado: se valora lo que funciona.

!!! importante "En el repositorio de FestWeb, no en `festweb-vue`"

    Esta actividad continúa el FestWeb **sin framework** de las actividades A04.01 a A04.04. Abre ese repositorio, no el proyecto `festweb-vue` de la A04.05.

### 2. Preparar el proyecto

Desde `develop`, con `git status` limpio, inicia con Git Flow la funcionalidad `a04-06-resenas-eventos`. Confirma los cambios al terminar cada parte.

Añade estos estilos al final de `src/style.css`:

```css
/* Reseñas (A04.06) */

.evento__valoracion {
  color: #7a3d10;
  font-weight: 700;
}

.boton-resenas,
.resena__borrar,
.panel-resenas__ventana {
  padding: 0.5rem 0.9rem;
  border: 1px solid #d9c3ad;
  border-radius: 999px;
  background-color: #ffffff;
  color: #7a3d10;
  font: inherit;
  font-weight: 650;
  cursor: pointer;
}

.panel-resenas {
  width: min(560px, calc(100% - 2rem));
  max-height: calc(100vh - 2rem);
  margin: auto;
  padding: 1.5rem;
  border: 1px solid #ead9cb;
  border-radius: 1rem;
}

.panel-resenas::backdrop {
  background-color: rgb(45 36 29 / 60%);
}

.panel-resenas__cabecera {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.75rem;
}

.panel-resenas__cerrar {
  border: 0;
  background: none;
  font-size: 1.25rem;
  cursor: pointer;
}

.panel-resenas__media {
  margin-bottom: 1rem;
  font-weight: 700;
}

.lista-resenas {
  display: grid;
  gap: 0.75rem;
  margin-bottom: 1rem;
  padding: 0;
  list-style: none;
}

.resena {
  display: grid;
  gap: 0.25rem;
  padding: 0.75rem;
  border: 1px solid #ead9cb;
  border-radius: 0.6rem;
}

.resena__puntuacion {
  color: #d76a20;
  letter-spacing: 0.1rem;
}

.resena__autor {
  font-weight: 700;
}

.resena__borrar {
  justify-self: end;
  font-size: 0.85rem;
}

.formulario-resena {
  display: grid;
  gap: 1rem;
  margin-top: 1.5rem;
}

.campo-puntuacion {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 0.75rem;
  border: 1px solid #9b8b7e;
  border-radius: 0.4rem;
}

.campo-puntuacion legend {
  padding: 0 0.25rem;
  font-weight: 700;
}

.campo textarea {
  width: 100%;
  padding: 0.7rem;
  border: 1px solid #9b8b7e;
  border-radius: 0.4rem;
  font: inherit;
  resize: vertical;
}

.contador {
  color: #6b5a4d;
  font-size: 0.85rem;
  text-align: right;
}

.contador--aviso {
  color: #a52a2a;
  font-weight: 700;
}
```

### 3. Parte A · El marcado y los datos

**El panel de reseñas.** En `index.html`, añade este elemento justo antes del `<footer>`:

```html
<dialog
  id="panel-resenas"
  class="panel-resenas"
  aria-labelledby="titulo-resenas"
>
  <header class="panel-resenas__cabecera">
    <h2 id="titulo-resenas">Reseñas</h2>

    <button
      id="cerrar-resenas"
      class="panel-resenas__cerrar"
      type="button"
      aria-label="Cerrar las reseñas"
    >
      ✕
    </button>
  </header>

  <p id="media-resenas" class="panel-resenas__media"></p>

  <ul id="lista-resenas" class="lista-resenas"></ul>

  <button
    id="ventana-resenas"
    class="panel-resenas__ventana"
    type="button"
  >
    Abrir en una ventana nueva
  </button>

  <form id="formulario-resena" class="formulario-resena" novalidate>
    <fieldset class="campo-puntuacion">
      <legend>Puntuación</legend>
      <label><input type="radio" name="puntuacion" value="1" /> 1</label>
      <label><input type="radio" name="puntuacion" value="2" /> 2</label>
      <label><input type="radio" name="puntuacion" value="3" /> 3</label>
      <label><input type="radio" name="puntuacion" value="4" /> 4</label>
      <label><input type="radio" name="puntuacion" value="5" /> 5</label>
    </fieldset>

    <div class="campo">
      <label for="autor-resena">Tu nombre</label>
      <input id="autor-resena" name="autor" type="text" />
    </div>

    <div class="campo">
      <label for="comentario-resena">Comentario</label>
      <textarea id="comentario-resena" name="comentario" rows="4"></textarea>
      <p id="contador-comentario" class="contador">0/200 caracteres</p>
    </div>

    <button class="boton-formulario" type="submit">
      Publicar reseña
    </button>
  </form>

  <p
    id="resultado-resena"
    class="resultado-formulario"
    aria-live="polite"
  ></p>
</dialog>
```

Los controles del formulario todavía no tienen restricciones. Añádelas en el HTML con los atributos de validación (apartado 6.6) para que cumplan estas reglas:

| Control { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Regla { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Puntuación | Obligatorio elegir una de las cinco opciones. En un grupo de botones de opción basta con marcar uno como obligatorio. |
| Tu nombre | Obligatorio, entre 2 y 40 caracteres. |
| Comentario | Obligatorio, entre 20 y 200 caracteres. |

!!! nota "El elemento `<dialog>`"

    `<dialog>` es un cuadro de diálogo de HTML. Mientras está cerrado no se ve. Su interfaz en TypeScript es `HTMLDialogElement`:

    | Miembro { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué hace { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
    |---|---|
    | `showModal()` | Lo abre como ventana **modal**: oscurece la página (`::backdrop`) y no deja interactuar con lo que queda detrás. |
    | `close()` | Lo cierra. |
    | `open` | `true` mientras está abierto. |
    | Evento `close` | Se produce cada vez que se cierra, se cierre como se cierre. |

    Un diálogo modal también se cierra al pulsar **Escape**, sin escribir código: por eso, lo que deba ocurrir al cerrarlo se programa en el evento `close` y no en el botón ✕.

**Los datos.** Crea `src/domain/IResena.ts`:

```ts
export interface IResena {
  id: number;
  eventoId: number;
  autor: string;
  puntuacion: number;
  comentario: string;
}
```

Y `src/datos-resenas.ts`, con las reseñas iniciales:

```ts
import type { IResena } from "./domain/IResena";

export const resenasIniciales: IResena[] = [
  {
    id: 1,
    eventoId: 1,
    autor: "Laura",
    puntuacion: 5,
    comentario: "Un cartel increíble y muy buen sonido en todos los escenarios.",
  },
  {
    id: 2,
    eventoId: 1,
    autor: "Marc",
    puntuacion: 4,
    comentario: "Muy buen ambiente, aunque las colas de la entrada fueron largas.",
  },
  {
    id: 3,
    eventoId: 2,
    autor: "Sara",
    puntuacion: 3,
    comentario: "La música, genial, pero faltaban zonas de sombra por la tarde.",
  },
];
```

En `src/main.ts`, importa los dos módulos y crea la colección de reseñas con la que trabajará la aplicación, una copia de las iniciales:

```ts
const resenas: IResena[] = [...resenasIniciales];
```

!!! importante "Dónde declarar `resenas`"

    Declara `resenas` **antes** del `forEach` que genera el catálogo: las tarjetas necesitarán las reseñas para mostrar su valoración. Si la declaras después, la consola mostrará `ReferenceError: Cannot access 'resenas' before initialization`, porque una constante no puede usarse antes de la línea en la que se declara.

**Los elementos del panel.** Obtén con `obtenerElemento()` (A04.03) el panel, el título, la valoración media, la lista, los dos botones, el formulario, sus dos campos de texto, el contador y el párrafo de resultado. Usa en cada caso la interfaz más concreta: `HTMLDialogElement`, `HTMLHeadingElement`, `HTMLParagraphElement`, `HTMLUListElement`, `HTMLButtonElement`, `HTMLFormElement`, `HTMLInputElement` o `HTMLTextAreaElement`.

**La valoración.** Escribe dos funciones:

```ts
function resenasDeEvento(eventoId: number): IResena[] {
  // TODO: devolver las reseñas de ese evento.
}

function textoValoracion(eventoId: number): string {
  // TODO: calcular la media de las puntuaciones y componer el texto.
}
```

`textoValoracion()` debe devolver exactamente estos textos:

| Reseñas del evento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Texto { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Ninguna | `Sin reseñas` |
| Una, con 3 puntos | `★ 3,0 · 1 reseña` |
| Dos, con 5 y 4 puntos | `★ 4,5 · 2 reseñas` |

La media se escribe con un decimal y coma decimal: `media.toFixed(1)` devuelve `"4.5"`, y `replace(".", ",")` cambia el punto por la coma.

**La tarjeta.** Amplía `crearTarjetaEvento()` para que cada tarjeta incluya, después de la fecha, un párrafo con la clase `evento__valoracion` y el texto de `textoValoracion()`, y, después del botón de inscripción, un segundo botón:

```html
<p class="evento__valoracion">★ 4,5 · 2 reseñas</p>
<button class="boton-inscripcion" type="button" data-accion="inscribir">Inscribirme</button>
<button class="boton-resenas" type="button" data-accion="resenas">Reseñas</button>
```

Comprueba en **Elementos** que las tres tarjetas tienen esta estructura y que los eventos que se dan de alta con el formulario muestran «Sin reseñas».

### 4. Parte B · Mostrar las reseñas

**Una reseña.** Escribe una función que cree el elemento de una reseña, igual que `crearTarjetaEvento()` crea una tarjeta (apartado 4.9):

```ts
function crearElementoResena(resena: IResena): HTMLLIElement {
  // TODO
}
```

Debe devolver esta estructura, sin insertarla en el documento:

```html
<li class="resena" data-resena-id="2">
  <p class="resena__puntuacion">★★★★☆</p>
  <p class="resena__autor">Marc</p>
  <p class="resena__comentario">Muy buen ambiente, aunque…</p>
  <button class="resena__borrar" type="button" data-accion="borrar">Borrar</button>
</li>
```

La puntuación se muestra con tantas estrellas llenas como puntos y el resto vacías, hasta cinco: `"★".repeat(4) + "☆".repeat(1)`. El nombre y el comentario los escribe la persona usuaria: muéstralos con `textContent`, nunca con `innerHTML` (apartado 4.2).

**El evento abierto.** El panel muestra las reseñas de un solo evento cada vez. Guárdalo en una variable:

```ts
let eventoAbierto: IEvento | null = null;
```

**La lista.** Escribe `mostrarResenas()`, que actualiza todo el panel a partir de `eventoAbierto` y `resenas`:

1. Si no hay evento abierto, no hace nada.
2. El título pasa a ser `Reseñas de Festival Mediterránea`, con el nombre del evento.
3. La valoración media muestra `textoValoracion()`.
4. Vacía la lista con `textContent = ""` y añade un elemento por reseña con `crearElementoResena()`. Si el evento no tiene reseñas, añade un único `<li>` con el texto `Todavía no hay reseñas de este evento.`
5. Actualiza también el párrafo `.evento__valoracion` de la tarjeta del evento. Localízalo dentro del catálogo con un selector de atributo: `` `[data-evento-id="${eventoAbierto.id}"] .evento__valoracion` ``.

**Abrir el panel.** Escribe `abrirResenas(eventoId: number)`. Busca el evento en `eventos`; si no existe, muestra `No se ha podido identificar el evento.` en el mensaje del catálogo y termina. Si existe:

- Guarda el evento en `eventoAbierto` y llama a `mostrarResenas()`.
- Vacía el párrafo de resultado del panel.
- Cambia el título de la pestaña del navegador con `document.title`: `Reseñas de Festival Mediterránea · FestWeb`. Antes, al principio del código del panel, guarda el título original en una constante `tituloOriginal`.
- Abre el panel con `showModal()`.

Después amplía `gestionarInteraccionCatalogo()` (A04.03). **Antes** de comprobar el botón de inscripción, comprueba con `closest()` si se ha pulsado un `.boton-resenas`; en ese caso, localiza su tarjeta, llama a `abrirResenas()` con su `data-evento-id` y termina con `return`, para que la pulsación no seleccione la tarjeta. No registres ningún manejador nuevo en los botones: la delegación hace que funcione también en las tarjetas de los eventos dados de alta.

**Cerrar el panel.** El botón ✕ cierra el panel con `close()`. Registra además un manejador del evento `close` del panel que:

- Devuelve a la pestaña su título original.
- Reinicia el formulario de la reseña.
- Muestra en el mensaje del catálogo `Has consultado las reseñas de Festival Mediterránea`.
- Deja `eventoAbierto` a `null`.

Comprueba que el panel se cierra igual con el botón ✕ que con la tecla Escape.

### 5. Parte C · Publicar y borrar

**El contador.** Mientras se escribe el comentario (evento `input`), el contador muestra los caracteres escritos sobre el máximo: `43/200 caracteres`. Si el comentario, sin los espacios de los extremos, tiene menos de 20 caracteres, el contador recibe la clase `contador--aviso`; si no, la pierde. Usa `classList.toggle()` con su segundo argumento (apartado 4.5). El contador también se actualiza al abrir el panel y después de publicar.

**Las reglas propias.** El navegador acepta un nombre o un comentario formado solo por espacios. Escribe `validarAutor()` y `validarComentario()` con `setCustomValidity()` (apartado 6.8) y ejecútalas mientras se escribe en cada campo:

| Campo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Regla, sin los espacios de los extremos { .table-content .table-bg-principal .table-cl-secundario } | Mensaje { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Tu nombre | 2 caracteres o más | `Escribe tu nombre (2 caracteres o más).` |
| Comentario | 20 caracteres o más | `El comentario debe tener al menos 20 caracteres, sin contar los espacios de los extremos.` |

**Publicar.** Gestiona el evento `submit` del formulario de la reseña con el mismo esquema que el alta de eventos de la A04.04:

1. Cancela el envío con `preventDefault()`.
2. Ejecuta las dos validaciones. Si el formulario no es válido, muestra los errores con `reportValidity()` y termina.
3. Lee los datos con `FormData`. La puntuación llega como texto: conviértela con `Number()`. Quita los espacios de los extremos al nombre y al comentario.
4. Construye un objeto `IResena` del evento abierto, con `Date.now()` como identificador, y añádelo a `resenas`.
5. Llama a `mostrarResenas()`: la reseña aparece en la lista y se actualizan la media del panel y la de la tarjeta.
6. Muestra `Gracias: tu reseña se ha publicado.` en el párrafo de resultado, reinicia el formulario, actualiza el contador y devuelve el foco al campo del nombre.

**Borrar.** Registra **un único** manejador `click` en la lista de reseñas, no uno por botón (apartado 5.10):

1. Comprueba que `target` es un `Element` y localiza con `closest()` el botón `.resena__borrar` y su `<li class="resena">`. Si no se ha pulsado un botón de borrar, termina.
2. Busca la posición de la reseña en `resenas` con `findIndex()`, a partir de su `data-resena-id`.
3. Pide confirmación con `window.confirm()`: `¿Quieres borrar la reseña de Laura?`. Si la persona usuaria cancela, termina sin borrar.
4. Elimina la reseña del array con `splice()`, llama a `mostrarResenas()` y muestra `La reseña se ha borrado.`

!!! nota "`window.confirm()`"

    `confirm(mensaje)` es un método de `window` que muestra un cuadro del navegador con el mensaje y los botones **Aceptar** y **Cancelar**. Detiene el programa hasta que se responde y devuelve `true` si se pulsa Aceptar y `false` si se pulsa Cancelar.

### 6. Parte D · Las reseñas en otra ventana

El botón «Abrir en una ventana nueva» muestra las reseñas del evento abierto en una ventana aparte, por ejemplo para imprimirlas. Ábrela con `window.open()` (apartado 3.4), sin dirección, con el nombre `resenas-festweb` y un tamaño de 480 × 640 píxeles:

```ts
const ventana = window.open("", "resenas-festweb", "width=480,height=640");
```

1. Si `window.open()` devuelve `null`, el navegador ha bloqueado la ventana: muestra `El navegador ha bloqueado la ventana nueva.` en el párrafo de resultado y termina.
2. La ventana nueva tiene su propio documento, `ventana.document`. Cambia su título por `Reseñas de Festival Mediterránea`.
3. Construye su contenido **con los métodos de ese documento** (`ventana.document.createElement()`): un `<h1>` con el mismo texto, un párrafo con la valoración media y una lista con una línea por reseña, como `★★★★☆ Marc: Muy buen ambiente…`.
4. Añade un botón «Cerrar esta ventana» que, al pulsarlo, cierre la ventana con `ventana.close()`.
5. Vacía antes el `body` de la ventana con `textContent = ""`: si la ventana ya estaba abierta, `window.open()` reutiliza la del mismo nombre.
6. Inserta los elementos en el `body` y pasa el foco a la ventana con `ventana.focus()`.

!!! importante "Dos ventanas, dos documentos"

    Cada ventana tiene su `window` y su `document`. El código sigue ejecutándose en la ventana de FestWeb, pero modifica el documento de la otra a través de la referencia `ventana`. Solo es posible porque las dos tienen el mismo origen: la ventana abierta sin dirección pertenece al origen de la página que la abre.

### 7. Pruebas de aceptación

Realízalas en este orden, después de recargar la página.

| N.º { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Prueba { .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| 1 | Abrir la aplicación. | Las tarjetas muestran «★ 4,5 · 2 reseñas», «★ 3,0 · 1 reseña» y «Sin reseñas». |
| 2 | Pulsar «Reseñas» en Festival Mediterránea. | Se abre el panel «Reseñas de Festival Mediterránea» con las reseñas de Laura y Marc. La pestaña se titula «Reseñas de Festival Mediterránea · FestWeb». La tarjeta no queda seleccionada. |
| 3 | Pulsar «Publicar reseña» con el formulario vacío. | No se publica nada y el navegador indica el primer error. |
| 4 | Escribir dos espacios como nombre y un comentario de 25 espacios seguidos de `hola`. | Los dos campos muestran su mensaje propio. El contador marca «29/200 caracteres» con el aviso. |
| 5 | Elegir 3 puntos, el nombre `Pau` y el comentario `Buena organización y un recinto muy cómodo.`, y publicar. | La reseña aparece al final con «★★★☆☆». La media del panel y la de la tarjeta pasan a «★ 4,0 · 3 reseñas». El formulario se vacía y el contador vuelve a «0/200 caracteres». |
| 6 | Pulsar «Borrar» en la reseña de Laura y cancelar. | La reseña sigue en la lista. |
| 7 | Pulsar «Borrar» en la reseña de Laura y aceptar. | Desaparece. La media pasa a «★ 3,5 · 2 reseñas» en el panel y en la tarjeta. |
| 8 | Pulsar «Abrir en una ventana nueva». | Se abre una ventana con el título, la media y las reseñas de Marc y Pau. Su botón la cierra. |
| 9 | Cerrar el panel con la tecla Escape. | La pestaña recupera su título y el mensaje del catálogo dice «Has consultado las reseñas de Festival Mediterránea». |
| 10 | Abrir las reseñas de Nits al Castell. | «Todavía no hay reseñas de este evento.» y «Sin reseñas». |
| 11 | Cerrar con el botón ✕ y pulsar «Inscribirme» en Medusa Festival. | La inscripción sigue funcionando como en la A04.03. |
| 12 | Dar de alta un evento con el formulario y pulsar su botón «Reseñas». | Su tarjeta muestra «Sin reseñas» y el panel se abre con su nombre. |
| 13 | Ejecutar `npm run build`. | Termina sin errores de tipos ni de compilación. |

!!! tip "Si la ventana de la prueba 8 no se abre"

    Comprueba si el navegador muestra un aviso de ventana emergente bloqueada en la barra de direcciones y permítelas para `localhost`. El párrafo de resultado debe indicar el bloqueo, y la consola no debe mostrar errores.

### 8. Publicar la versión

Con todas las pruebas superadas y `git status` limpio, finaliza la funcionalidad con Git Flow. Después inicia la versión `0.4.1` (rama `release/0.4.1`), comprueba otra vez `npm run build` y finalízala con la etiqueta `v0.4.1`. Haz una captura de `git log --oneline --graph --all` en la que se vean la rama de la actividad, sus *commits* y la etiqueta.

### 9. Entrega

Sube a la tarea de Aules dos archivos:

| Archivo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Contenido { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `A04.06_Nombre_Apellido.zip` | El proyecto completo **sin** la carpeta `node_modules`, con la carpeta `.git` para que se pueda revisar el historial. |
| `A04.06_Nombre_Apellido.pdf` | Memoria breve con estas capturas: el panel abierto, con el título de la pestaña visible; **Elementos** con un `<li class="resena">` desplegado; un mensaje de validación propio; la ventana nueva; la salida de `npm run build` y el historial. Añade las respuestas a las preguntas del apartado 10. |

### 10. Preguntas

Responde en la memoria, en pocas líneas:

1. En esta actividad has usado `window.open()`, `window.confirm()` y `document.title`. ¿Cuáles pertenecen al **BOM** y cuál al **DOM**? ¿Por qué se puede escribir `confirm()` sin `window.`?
2. ¿Qué atributos del HTML del panel intervienen en la validación? ¿Qué hace `novalidate` y por qué lo usamos si después validamos con TypeScript?
3. El manejador de borrado está registrado en la lista, no en los botones. Explica, con el recorrido del evento `click`, por qué funciona también con una reseña recién publicada.
4. Enumera los tipos de evento que gestiona tu código (`click`, `input`…) e indica qué acción de la persona usuaria produce cada uno.
5. Dibuja el subárbol DOM de una reseña, desde el `<ul>` de la lista hasta los nodos de texto. Si una persona escribe `<b>Genial</b>` como nombre, ¿qué se ve en la página con tu código? ¿Qué ocurriría con `innerHTML`?

### 11. Criterios de calificación

La actividad se califica sobre 10 puntos:

| Criterio { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué se valora { .table-content .table-bg-principal .table-cl-secundario } | Puntos { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|:---:|
| **CE06-a, CE06-b, CE06-c, CE06-d** y **CE03-d** · El documento | La tarjeta muestra la valoración y el botón nuevo. `crearElementoResena()` genera la estructura indicada con `createElement()` y `textContent`. `mostrarResenas()` reconstruye la lista, el mensaje de lista vacía y la valoración de la tarjeta, que localiza con un selector de atributo (pruebas 1, 2, 5, 7 y 10). Los elementos se obtienen con las interfaces adecuadas y `npm run build` termina sin errores. Pregunta 5. | 2,5 |
| **CE05-a, CE05-b, CE05-c, CE05-d** y **CE06-e** · Los eventos | El panel se abre con la delegación del catálogo, sin seleccionar la tarjeta, también en los eventos dados de alta. El borrado usa un único manejador en la lista. El cierre se gestiona en el evento `close` y funciona con ✕ y con Escape (pruebas 2, 6, 7, 9, 11 y 12). Preguntas 2, 3 y 4. | 2,5 |
| **CE05-e, CE05-f** y **CE03-e** · El formulario | Las restricciones están en el HTML y las reglas propias usan `setCustomValidity()`. El contador reacciona al escribir. La publicación cancela el envío, valida, lee los datos con `FormData` y solo publica con datos válidos. El borrado pide confirmación (pruebas 3 a 7). | 2,5 |
| **CE03-b, CE03-c** y **CE03-f** · El navegador y las ventanas | El título de la pestaña cambia al abrir el panel y se recupera al cerrarlo. La ventana nueva se abre, se construye con su propio documento, se cierra con su botón y el bloqueo se comunica (pruebas 2, 8 y 9). La versión `v0.4.1` está publicada. Pregunta 1. | 2,5 |

En cada criterio se aplica esta escala:

| Nivel { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-content .table-bg-principal .table-cl-secundario } | Puntuación { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Conseguido | Cumple todo lo indicado y funciona en todas las pruebas relacionadas. | 100 % |
| Casi conseguido | Cumple lo esencial, con algún detalle incompleto o un caso especial sin resolver. | 70 % |
| En proceso | Está empezado o funciona solo en parte: falla en varias pruebas o falta alguna pieza importante. | 40 % |
| No conseguido | No se ha realizado o no funciona. | 0 % |

---

title: A04.06 · Reseñas de eventos

---

## A04.06. Reseñas de eventos

El catálogo de `festweb-vue` ya genera sus tarjetas con componentes, gestiona la inscripción y da de alta eventos, pero todavía no recoge la opinión del público. En esta actividad añadirás **reseñas**: cada tarjeta muestra la valoración media de su evento y un botón que abre un panel con sus reseñas, desde el que se puede publicar una reseña nueva, borrar las existentes o abrirlas en una ventana aparte.

Es la **actividad calificable** de la unidad. La realizarás de forma **individual y autónoma**, sobre el proyecto `festweb-vue` de la A04.05, y su resultado, la versión `v0.4.0`, será el **punto de partida de la UP05**. Aplica lo que has practicado en las actividades A04.01 a A04.05; lo único nuevo son el elemento `<dialog>`, el método `confirm()` y la directiva `v-if`, que se explican en esta página.

| Parte { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué harás { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| A. Los datos y la tarjeta | Cargar las reseñas iniciales, calcular la valoración y mostrarla en cada tarjeta con un botón nuevo. |
| B. El panel de reseñas | Crear el componente `PanelResenas.vue`, abrirlo desde la tarjeta y cerrarlo. |
| C. Publicar y borrar | Validar el formulario de la reseña, publicarla y borrar reseñas con un único manejador. |
| D. Otra ventana | Abrir las reseñas del evento en una ventana nueva y construir su contenido con el DOM. |

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad calificable |
| Criterios | CE03-b, CE03-c, CE03-d, CE03-e, CE03-f, CE05-a, CE05-b, CE05-c, CE05-d, CE05-e, CE05-f, CE06-a, CE06-b, CE06-c, CE06-d, CE06-e (apartado 11) |
| Duración estimada | 3 horas |
| Agrupamiento | Individual, trabajo autónomo |
| Herramientas | Vue 3, Vite, TypeScript, Git (Git Flow) y DevTools (Elementos y Consola) |
| Punto de partida | Proyecto `festweb-vue` de la A04.05 |
| Resultado | Reseñas de eventos y versión `v0.4.0` de `festweb-vue` publicada |
| Entrega | Proyecto comprimido y memoria en PDF, en Aules (apartado 9) |

!!! warning "Trabajo individual"

    La actividad es individual. Puedes consultar los apuntes, tus actividades anteriores y la documentación de MDN, pero el código y la memoria deben ser tuyos. Si no consigues completar alguna parte, entrégala igualmente y explica en la memoria hasta dónde has llegado: se valora lo que funciona.

!!! importante "La base de la UP05"

    La UP05 continúa este mismo proyecto. Cuida que todo funcione y que `npm run build` termine sin errores antes de publicar la versión: las actividades de la UP05 parten de tu `v0.4.0`.

### 2. Preparar el proyecto

En el repositorio `festweb-vue`, desde `develop` y con `git status` limpio, inicia con Git Flow la funcionalidad `a04-06-resenas-eventos`. Confirma los cambios al terminar cada parte.

Añade estos estilos al final de `src/assets/main.css`:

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

### 3. Parte A · Los datos y la tarjeta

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

Crea la carpeta `src/datos` y, dentro, `resenasIniciales.ts`:

```ts
import type { IResena } from "../domain/IResena";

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

**La valoración.** Crea la carpeta `src/utils` y, dentro, `valoracion.ts`, con dos funciones exportadas:

```ts
import type { IResena } from "../domain/IResena";

export function textoValoracion(resenas: readonly IResena[]): string {
  // TODO: calcular la media de las puntuaciones y componer el texto.
}

export function textoEstrellas(puntuacion: number): string {
  // TODO
}
```

`textoValoracion()` recibe las reseñas de **un** evento y devuelve exactamente estos textos:

| Reseñas recibidas { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Texto { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Ninguna | `Sin reseñas` |
| Una, con 3 puntos | `★ 3,0 · 1 reseña` |
| Dos, con 5 y 4 puntos | `★ 4,5 · 2 reseñas` |

La media se escribe con un decimal y coma decimal: `media.toFixed(1)` devuelve `"4.5"`, y `replace(".", ",")` cambia el punto por la coma.

`textoEstrellas()` devuelve tantas estrellas llenas como puntos y el resto vacías, hasta cinco: `textoEstrellas(4)` devuelve `"★★★★☆"`. Usa `"★".repeat(n)`.

**El estado en `App.vue`.** Importa `IResena` y `resenasIniciales`, y guarda las reseñas en el estado, como copia de las iniciales:

```ts
const resenas = ref<IResena[]>([...resenasIniciales]);
```

Escribe una función que devuelva las reseñas de un evento:

```ts
function resenasDeEvento(eventoId: number): IResena[] {
  // TODO
}
```

**La tarjeta.** Amplía `EventoCard.vue`:

- Una propiedad nueva, `resenas: readonly IResena[]`, con las reseñas de su evento.
- Un evento nuevo, `verResenas`, que envía el identificador del evento, como `inscribir`.
- Después de la fecha, un párrafo con la clase `evento__valoracion` que muestra `textoValoracion()` de sus reseñas.
- Después del botón de inscripción, un botón «Reseñas» que emite `verResenas`:

```html
<p class="evento__valoracion">★ 4,5 · 2 reseñas</p>
<button class="boton-inscripcion" type="button">Inscribirme</button>
<button class="boton-resenas" type="button">Reseñas</button>
```

En `App.vue`, pásale a cada tarjeta las reseñas de su evento con `:resenas` y `resenasDeEvento()`. Una propiedad con un nombre de varias palabras se escribe en la plantilla en *kebab-case*: el evento `verResenas` se escucha con `@ver-resenas`.

Comprueba en **Elementos** que las tres tarjetas muestran «★ 4,5 · 2 reseñas», «★ 3,0 · 1 reseña» y «Sin reseñas», y que los eventos que se dan de alta muestran «Sin reseñas».

### 4. Parte B · El panel de reseñas

**El componente.** Crea `src/components/PanelResenas.vue` con este código de partida. La plantilla está completa salvo las restricciones del formulario; el código tiene marcadas las partes que escribirás:

```vue
<script setup lang="ts">
import { onMounted, ref, useTemplateRef } from "vue";

import type { IEvento } from "../domain/IEvento";
import type { IResena } from "../domain/IResena";
import { textoEstrellas, textoValoracion } from "../utils/valoracion";

const props = defineProps<{
  evento: IEvento;
  resenas: readonly IResena[];
}>();

const emit = defineEmits<{
  cerrar: [];
  publicar: [autor: string, puntuacion: number, comentario: string];
  borrar: [resenaId: number];
}>();

const longitudComentario = ref(0);
const comentarioCorto = ref(true);
const resultado = ref("");

const refDialogo = useTemplateRef<HTMLDialogElement>("dialogo");
const refFormulario = useTemplateRef<HTMLFormElement>("formulario");
const refAutor = useTemplateRef<HTMLInputElement>("campoAutor");
const refComentario = useTemplateRef<HTMLTextAreaElement>("campoComentario");

const tituloOriginal = document.title;

function cerrarPanel(): void {
  // TODO: cerrar el diálogo (parte B).
}

function alCerrar(): void {
  // TODO: recuperar el título y avisar al padre (parte B).
}

function gestionarClicLista(evento: MouseEvent): void {
  // TODO: borrar una reseña (parte C).
}

function abrirVentana(): void {
  // TODO: abrir las reseñas en una ventana nueva (parte D).
}

onMounted(() => {
  // TODO: obtener los controles, validar y publicar (parte C).

  // TODO: cambiar el título de la pestaña y abrir el diálogo (parte B).
});
</script>

<template>
  <dialog
    ref="dialogo"
    class="panel-resenas"
    aria-labelledby="titulo-resenas"
    @close="alCerrar"
  >
    <header class="panel-resenas__cabecera">
      <h2 id="titulo-resenas">
        Reseñas de {{ props.evento.nombre }}
      </h2>

      <button
        class="panel-resenas__cerrar"
        type="button"
        aria-label="Cerrar las reseñas"
        @click="cerrarPanel"
      >
        ✕
      </button>
    </header>

    <p class="panel-resenas__media">
      {{ textoValoracion(props.resenas) }}
    </p>

    <ul class="lista-resenas" @click="gestionarClicLista">
      <li v-if="props.resenas.length === 0">
        Todavía no hay reseñas de este evento.
      </li>

      <li
        v-for="resena in props.resenas"
        :key="resena.id"
        class="resena"
        :data-resena-id="resena.id"
      >
        <p class="resena__puntuacion">
          {{ textoEstrellas(resena.puntuacion) }}
        </p>
        <p class="resena__autor">{{ resena.autor }}</p>
        <p class="resena__comentario">{{ resena.comentario }}</p>
        <button class="resena__borrar" type="button">Borrar</button>
      </li>
    </ul>

    <button
      class="panel-resenas__ventana"
      type="button"
      @click="abrirVentana"
    >
      Abrir en una ventana nueva
    </button>

    <form ref="formulario" class="formulario-resena" novalidate>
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
        <input
          id="autor-resena"
          ref="campoAutor"
          name="autor"
          type="text"
        />
      </div>

      <div class="campo">
        <label for="comentario-resena">Comentario</label>
        <textarea
          id="comentario-resena"
          ref="campoComentario"
          name="comentario"
          rows="4"
        ></textarea>
        <p
          class="contador"
          :class="{ 'contador--aviso': comentarioCorto }"
        >
          {{ longitudComentario }}/200 caracteres
        </p>
      </div>

      <button class="boton-formulario" type="submit">
        Publicar reseña
      </button>
    </form>

    <p class="resultado-formulario" aria-live="polite">
      {{ resultado }}
    </p>
  </dialog>
</template>
```

Los controles del formulario todavía no tienen restricciones. Añádelas en la plantilla con los atributos de validación (apartado 6.6) para que cumplan estas reglas:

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

    Un diálogo modal también se cierra al pulsar **Escape**, sin escribir código: por eso, lo que deba ocurrir al cerrarlo se programa en el evento `close` (`@close="alCerrar"`) y no en el botón ✕.

!!! nota "La directiva `v-if`"

    `v-if="condicion"` incluye el elemento en el DOM solo mientras la condición es verdadera; si deja de serlo, Vue lo elimina. En la plantilla del panel muestra el aviso de lista vacía. Si se pone en un componente, Vue lo **monta** cuando la condición se cumple, y entonces se ejecuta su `onMounted()`, y lo **desmonta** cuando deja de cumplirse.

**Mostrar el panel.** En `App.vue`, guarda el evento cuyas reseñas se consultan:

```ts
const eventoAbierto = ref<IEvento | null>(null);
```

Importa `PanelResenas.vue` y añádelo al final de la plantilla, después de `</main>`:

```vue
<PanelResenas
  v-if="eventoAbierto !== null"
  :evento="eventoAbierto"
  :resenas="resenasDeEvento(eventoAbierto.id)"
  @cerrar="cerrarResenas"
  @publicar="publicarResena"
  @borrar="borrarResena"
/>
```

El panel existe solo mientras hay un evento abierto. Escribe en `App.vue`:

- `abrirResenas(eventoId: number)`, que recibe el evento `ver-resenas` de las tarjetas. Busca el evento en `eventos`; si no existe, muestra `No se ha podido identificar el evento.` en `mensaje` y termina. Si existe, lo guarda en `eventoAbierto`.
- `cerrarResenas()`, que muestra en `mensaje` `Has consultado las reseñas de Festival Mediterránea` y deja `eventoAbierto` a `null`.

**Abrir el diálogo.** Cuando el panel se monta, el `<dialog>` está en el DOM pero cerrado. Al final de `onMounted()` de `PanelResenas.vue`:

1. Obtén el diálogo de su referencia de plantilla y comprueba que no es `null`, como en la A04.05.
2. Cambia el título de la pestaña del navegador con `document.title`: `Reseñas de Festival Mediterránea · FestWeb`.
3. Abre el diálogo con `showModal()`.

**Cerrarlo.** Completa `cerrarPanel()`, que cierra el diálogo con `close()`, y `alCerrar()`, que devuelve a la pestaña su título original (`tituloOriginal`) y emite `cerrar`. El padre deja entonces `eventoAbierto` a `null` y `v-if` desmonta el panel: la próxima vez que se abra, el formulario empezará vacío.

Comprueba que el panel se cierra igual con el botón ✕ que con la tecla Escape.

### 5. Parte C · Publicar y borrar

Escribe el código del formulario dentro de `onMounted()`, antes de abrir el diálogo, con las mismas técnicas que el formulario de alta de la A04.05: obtén el formulario y los dos campos de texto de sus referencias, comprueba que no son `null` y define las validaciones como funciones flecha.

**El contador.** Mientras se escribe el comentario (evento `input`), actualiza `longitudComentario` con los caracteres escritos y `comentarioCorto` con `true` si el comentario, sin los espacios de los extremos, tiene menos de 20 caracteres. La plantilla ya muestra `43/200 caracteres` y aplica la clase `contador--aviso` con `:class`.

**Las reglas propias.** El navegador acepta un nombre o un comentario formado solo por espacios. Escribe `validarAutor()` y `validarComentario()` con `setCustomValidity()` (apartado 6.8) y ejecútalas mientras se escribe en cada campo:

| Campo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Regla, sin los espacios de los extremos { .table-content .table-bg-principal .table-cl-secundario } | Mensaje { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Tu nombre | 2 caracteres o más | `Escribe tu nombre (2 caracteres o más).` |
| Comentario | 20 caracteres o más | `El comentario debe tener al menos 20 caracteres, sin contar los espacios de los extremos.` |

**Publicar.** Registra el manejador del evento `submit` del formulario con el mismo esquema que el alta de la A04.05:

1. Cancela el envío con `preventDefault()`.
2. Ejecuta las dos validaciones. Si el formulario no es válido, muestra los errores con `reportValidity()` y termina.
3. Lee los datos con `FormData`. La puntuación llega como texto: conviértela con `Number()`. Quita los espacios de los extremos al nombre y al comentario.
4. Emite `publicar` con el nombre, la puntuación y el comentario. El panel no modifica las reseñas: las recibe como propiedad, y el estado pertenece a `App.vue`.
5. Muestra `Gracias: tu reseña se ha publicado.` en `resultado`, reinicia el formulario, actualiza el contador y devuelve el foco al campo del nombre.

En `App.vue`, `publicarResena(autor, puntuacion, comentario)` construye un objeto `IResena` del evento abierto, con `Date.now()` como identificador, y lo añade a `resenas`. Vue actualiza la lista del panel, su media y la valoración de la tarjeta.

**Borrar.** La lista tiene **un único** manejador, `@click="gestionarClicLista"` en el `<ul>`, no uno por botón (apartado 5.10). Complétalo:

1. Comprueba que `target` es un `Element` y localiza con `closest()` el botón `.resena__borrar` y su `<li class="resena">`. Si no se ha pulsado un botón de borrar, termina.
2. Busca la reseña en `props.resenas` a partir del `data-resena-id` del `<li>`.
3. Pide confirmación con `window.confirm()`: `¿Quieres borrar la reseña de Laura?`. Si la persona usuaria cancela, termina sin borrar.
4. Emite `borrar` con el identificador y muestra `La reseña se ha borrado.`

En `App.vue`, `borrarResena(resenaId)` deja en `resenas` todas las reseñas menos esa.

!!! nota "`window.confirm()`"

    `confirm(mensaje)` es un método de `window` que muestra un cuadro del navegador con el mensaje y los botones **Aceptar** y **Cancelar**. Detiene el programa hasta que se responde y devuelve `true` si se pulsa Aceptar y `false` si se pulsa Cancelar.

### 6. Parte D · Las reseñas en otra ventana

El botón «Abrir en una ventana nueva» muestra las reseñas del evento en una ventana aparte, por ejemplo para imprimirlas. Completa `abrirVentana()`. Ábrela con `window.open()` (apartado 3.4), sin dirección, con el nombre `resenas-festweb` y un tamaño de 480 × 640 píxeles:

```ts
const ventana = window.open("", "resenas-festweb", "width=480,height=640");
```

1. Si `window.open()` devuelve `null`, el navegador ha bloqueado la ventana: muestra `El navegador ha bloqueado la ventana nueva.` en `resultado` y termina.
2. La ventana nueva tiene su propio documento, `ventana.document`. Cambia su título por `Reseñas de Festival Mediterránea`.
3. Construye su contenido **con el DOM**, como en la A04.02, pero con los métodos de ese documento (`ventana.document.createElement()`): un `<h1>` con el mismo texto, un párrafo con la valoración media y una lista con una línea por reseña, como `★★★★☆ Marc: Muy buen ambiente…`. Usa `textContent`.
4. Añade un botón «Cerrar esta ventana» que, al pulsarlo, cierre la ventana con `ventana.close()`. Registra su manejador con `addEventListener()`.
5. Vacía antes el `body` de la ventana con `textContent = ""`: si la ventana ya estaba abierta, `window.open()` reutiliza la del mismo nombre.
6. Inserta los elementos en el `body` y pasa el foco a la ventana con `ventana.focus()`.

!!! importante "Dos ventanas, dos documentos"

    Cada ventana tiene su `window` y su `document`. Vue solo gestiona el documento de FestWeb: el de la ventana nueva lo construyes tú con el DOM, a través de la referencia `ventana`. Solo es posible porque las dos tienen el mismo origen: la ventana abierta sin dirección pertenece al origen de la página que la abre.

### 7. Pruebas de aceptación

Realízalas en este orden, después de recargar la página.

| N.º { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Prueba { .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| 1 | Abrir la aplicación. | Las tarjetas muestran «★ 4,5 · 2 reseñas», «★ 3,0 · 1 reseña» y «Sin reseñas». |
| 2 | Pulsar «Reseñas» en Festival Mediterránea. | Se abre el panel «Reseñas de Festival Mediterránea» con las reseñas de Laura y Marc. La pestaña se titula «Reseñas de Festival Mediterránea · FestWeb». |
| 3 | Pulsar «Publicar reseña» con el formulario vacío. | No se publica nada y el navegador indica el primer error. |
| 4 | Escribir dos espacios como nombre y un comentario de 25 espacios seguidos de `hola`. | Los dos campos muestran su mensaje propio. El contador marca «29/200 caracteres» con el aviso. |
| 5 | Elegir 3 puntos, el nombre `Pau` y el comentario `Buena organización y un recinto muy cómodo.`, y publicar. | La reseña aparece al final con «★★★☆☆». La media del panel y la de la tarjeta pasan a «★ 4,0 · 3 reseñas». El formulario se vacía y el contador vuelve a «0/200 caracteres». |
| 6 | Pulsar «Borrar» en la reseña de Laura y cancelar. | La reseña sigue en la lista. |
| 7 | Pulsar «Borrar» en la reseña de Laura y aceptar. | Desaparece. La media pasa a «★ 3,5 · 2 reseñas» en el panel y en la tarjeta. |
| 8 | Pulsar «Abrir en una ventana nueva». | Se abre una ventana con el título, la media y las reseñas de Marc y Pau. Su botón la cierra. |
| 9 | Cerrar el panel con la tecla Escape. | La pestaña recupera su título y el mensaje del catálogo dice «Has consultado las reseñas de Festival Mediterránea». |
| 10 | Abrir las reseñas de Nits al Castell. | «Todavía no hay reseñas de este evento.» y «Sin reseñas». |
| 11 | Cerrar con el botón ✕ y pulsar «Inscribirme» en Medusa Festival. | La inscripción sigue funcionando como en la A04.05. |
| 12 | Dar de alta un evento con el formulario y pulsar su botón «Reseñas». | Su tarjeta muestra «Sin reseñas» y el panel se abre con su nombre. |
| 13 | Ejecutar `npm run build`. | Termina sin errores de tipos ni de compilación. |

!!! tip "Si la ventana de la prueba 8 no se abre"

    Comprueba si el navegador muestra un aviso de ventana emergente bloqueada en la barra de direcciones y permítelas para `localhost`. El párrafo de resultado debe indicar el bloqueo, y la consola no debe mostrar errores.

### 8. Publicar la versión

Con todas las pruebas superadas y `git status` limpio, finaliza la funcionalidad con Git Flow. Después inicia la versión `up04` (rama `release/up04`), comprueba otra vez `npm run build` y finalízala con la etiqueta `v0.4.0`. Haz una captura de `git log --oneline --graph --all` en la que se vean la funcionalidad de la A04.05, la de esta actividad y la etiqueta.

### 9. Entrega

Sube a la tarea de Aules dos archivos:

| Archivo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Contenido { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `A04.06_Nombre_Apellido.zip` | El proyecto completo **sin** la carpeta `node_modules`, con la carpeta `.git` para que se pueda revisar el historial. |
| `A04.06_Nombre_Apellido.pdf` | Memoria breve con estas capturas: el panel abierto, con el título de la pestaña visible; **Elementos** con un `<li class="resena">` desplegado; un mensaje de validación propio; la ventana nueva; la salida de `npm run build` y el historial. Añade las respuestas a las preguntas del apartado 10. |

### 10. Preguntas

Responde en la memoria, en pocas líneas:

1. En esta actividad has usado `window.open()`, `window.confirm()` y `document.title`. ¿Cuáles pertenecen al **BOM** y cuál al **DOM**? ¿Por qué se puede escribir `confirm()` sin `window.`?
2. ¿Qué atributos de la plantilla del panel intervienen en la captura de eventos y en la validación? ¿Qué hace `novalidate` y por qué lo usamos si después validamos con TypeScript?
3. El manejador de borrado está en el `<ul>`, no en los botones. Explica, con el recorrido del evento `click`, por qué funciona también con una reseña recién publicada. ¿Qué tiene en común con el manejador del catálogo de la A04.03?
4. Enumera los tipos de evento que gestiona tu código (`click`, `input`, `close`…) e indica qué acción de la persona usuaria produce cada uno.
5. Dibuja el subárbol DOM de una reseña, desde el `<ul>` hasta los nodos de texto. En la ventana nueva, ¿quién crea esos nodos, Vue o tu código? Si una persona escribe `<b>Genial</b>` como nombre, ¿qué se ve en la página? ¿Qué ocurriría con `innerHTML`?

### 11. Criterios de calificación

La actividad se califica sobre 10 puntos:

| Criterio { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué se valora { .table-content .table-bg-principal .table-cl-secundario } | Puntos { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|:---:|
| **CE06-a, CE06-b, CE06-c, CE06-d** y **CE03-d** · El documento | `textoValoracion()` y `textoEstrellas()` generan los textos indicados. La tarjeta muestra la valoración y el botón nuevo. Los controles se obtienen con referencias de plantilla y las interfaces adecuadas. La ventana nueva se construye con `createElement()` y `textContent` (pruebas 1, 5, 7, 8 y 10). `npm run build` termina sin errores. Pregunta 5. | 2,5 |
| **CE05-a, CE05-b, CE05-c, CE05-d** y **CE06-e** · Los eventos | Las tarjetas y el panel comunican las acciones con eventos y el estado pertenece a `App.vue`. El panel se abre desde la tarjeta, también en los eventos dados de alta. El borrado usa un único manejador en la lista con `closest()`. El cierre se gestiona en el evento `close` y funciona con ✕ y con Escape (pruebas 2, 6, 7, 9, 11 y 12). Preguntas 2, 3 y 4. | 2,5 |
| **CE05-e, CE05-f** y **CE03-e** · El formulario | Las restricciones están en la plantilla y las reglas propias usan `setCustomValidity()`. El contador reacciona al escribir. La publicación cancela el envío, valida, lee los datos con `FormData` y solo publica con datos válidos. El borrado pide confirmación (pruebas 3 a 7). | 2,5 |
| **CE03-b, CE03-c** y **CE03-f** · El navegador y las ventanas | El título de la pestaña cambia al abrir el panel y se recupera al cerrarlo. La ventana nueva se abre, se construye con su propio documento, se cierra con su botón y el bloqueo se comunica (pruebas 2, 8 y 9). La versión `v0.4.0` está publicada. Pregunta 1. | 2,5 |

En cada criterio se aplica esta escala:

| Nivel { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-content .table-bg-principal .table-cl-secundario } | Puntuación { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Conseguido | Cumple todo lo indicado y funciona en todas las pruebas relacionadas. | 100 % |
| Casi conseguido | Cumple lo esencial, con algún detalle incompleto o un caso especial sin resolver. | 70 % |
| En proceso | Está empezado o funciona solo en parte: falla en varias pruebas o falta alguna pieza importante. | 40 % |
| No conseguido | No se ha realizado o no funciona. | 0 % |

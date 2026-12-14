---

title: A04.05 · FestWeb con componentes Vue

---

## A04.05. FestWeb con componentes Vue

En esta actividad construiremos el catálogo de FestWeb con Vue. Los eventos se almacenarán como estado reactivo y cada tarjeta se representará mediante un componente reutilizable. Al terminar podremos comparar, con el mismo catálogo, el DOM imperativo de las actividades anteriores y el desarrollo declarativo.

Es la actividad de la **sesión 5** y pone en práctica el apartado 7. Terminaremos trasladando a Vue el formulario de alta de la A04.04: en la A04.06 le añadiremos las reseñas, y el resultado será el punto de partida de la UP05. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 5 · Componentes de Vue (apartado 7) |
| Criterios | CE05-a, CE05-d, CE06-d, CE06-e |
| Duración | 2 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, TypeScript, Vite y Git (Git Flow) |
| Punto de partida | Imágenes, estilos e interfaz `IEvento` del repositorio de FestWeb (`v0.4.0`) |
| Resultado | Repositorio `festweb-vue` con el catálogo generado mediante componentes y el formulario de alta |
| Entrega | Captura de la aplicación y del historial del repositorio `festweb-vue`, en Aules |

### 2. Crear el proyecto y su repositorio

El proyecto en Vue se crea con su propia plantilla, así que no puede ser una rama del repositorio de FestWeb: tendrá un repositorio propio. Sitúate en la carpeta que **contiene** el repositorio de FestWeb, no dentro de él, y ejecuta:

```bash
npm create vue@latest
```

Utiliza esta configuración:

| Opción { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Selección { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|:---:|
| Nombre | `festweb-vue` |
| TypeScript | Sí |
| JSX | No |
| Vue Router | No |
| Pinia | No |
| Pruebas | No |
| ESLint | Sí |
| Prettier | Sí |

Accede al proyecto, instala sus dependencias y comprueba que la aplicación inicial se abre:

```bash
cd festweb-vue
npm install
npm run dev
```

Inicializa el repositorio con Git Flow, con los nombres de rama predeterminados, y confirma el proyecto inicial en `develop`:

```bash
git init
git flow init -d
git add .
git commit -m "Crear el proyecto de Vue"
```

Inicia la funcionalidad `catalogo-componentes` con Git Flow. Confirma los cambios al terminar cada paso.

### 3. Preparar el proyecto

Elimina los componentes y recursos de demostración: el contenido de `src/components` y los archivos de `src/assets`. Después copia desde el repositorio de FestWeb:

| Desde FestWeb { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | A `festweb-vue` { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `public/imagenes/` | `public/imagenes/` |
| `src/style.css` | `src/assets/main.css` |
| `src/domain/IEvento.ts` | `src/domain/IEvento.ts` |

La estructura debe quedar así:

```text
festweb-vue/
├── public/
│   └── imagenes/
└── src/
    ├── assets/
    │   └── main.css
    ├── components/
    ├── domain/
    │   └── IEvento.ts
    ├── App.vue
    └── main.ts
```

La interfaz `IEvento` es la misma que describe los datos del catálogo en la A04.02: el modelo no depende de cómo se construya la interfaz.

### 4. Configurar el punto de entrada

Comprueba el contenido de `src/main.ts`:

```ts
import "./assets/main.css";

import { createApp } from "vue";
import App from "./App.vue";

createApp(App).mount("#app");
```

Este archivo:

1. Importa los estilos generales.
2. Crea la aplicación Vue.
3. Utiliza `App.vue` como componente principal.
4. Monta la aplicación sobre `#app`.

### 5. Crear `EventoCard.vue`

Crea `src/components/EventoCard.vue`:

```vue
<script setup lang="ts">
import type { IEvento } from "../domain/IEvento";

const props = defineProps<{
  evento: IEvento;
}>();

const emit = defineEmits<{
  inscribir: [eventoId: number];
}>();

function solicitarInscripcion(): void {
  // TODO: emitir el evento "inscribir".
}
</script>

<template>
  <article
    class="evento"
    :class="{ destacado: props.evento.destacado }"
    :data-evento-id="props.evento.id"
  >
    <img
      :src="props.evento.imagen"
      :alt="props.evento.textoAlternativo"
    />

    <div class="evento__contenido">
      <p class="evento__categoria">
        {{ props.evento.categoria }}
      </p>

      <h3 class="evento__titulo">
        {{ props.evento.nombre }}
      </h3>

      <p class="evento__localidad">
        {{ props.evento.localidad }}
      </p>

      <p class="evento__fecha">
        {{ props.evento.fecha }}
      </p>

      <button
        class="boton-inscripcion"
        type="button"
        @click="solicitarInscripcion"
      >
        Inscribirme
      </button>
    </div>
  </article>
</template>
```

Completa `solicitarInscripcion()` enviando al componente padre el identificador del evento:

```ts
emit(/* TODO */, /* TODO */);
```

### 6. Preparar `App.vue`

Sustituye el contenido de `src/App.vue`:

```vue
<script setup lang="ts">
import { ref } from "vue";

import EventoCard from "./components/EventoCard.vue";
import type { IEvento } from "./domain/IEvento";

const eventos = ref<IEvento[]>([
  {
    id: 1,
    nombre: "Festival Mediterránea",
    categoria: "Música",
    localidad: "Gandia, Valencia",
    fecha: "14 de agosto de 2027",
    imagen: "/imagenes/mediterranea.svg",
    textoAlternativo:
      "Escenario del Festival Mediterránea",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Medusa Festival",
    categoria: "Música electrónica",
    localidad: "Cullera, Valencia",
    fecha: "16 de agosto de 2027",
    imagen: "/imagenes/medusa.svg",
    textoAlternativo:
      "Escenario del Medusa Festival",
    destacado: false,
  },
  {
    id: 3,
    nombre: "Nits al Castell",
    categoria: "Teatro",
    localidad: "Xàtiva, Valencia",
    fecha: "21 de agosto de 2027",
    imagen: "/imagenes/teatro.svg",
    textoAlternativo:
      "Representación teatral al aire libre",
    destacado: false,
  },
]);

const mensaje = ref(
  "Selecciona un evento para inscribirte."
);

function gestionarInscripcion(
  eventoId: number
): void {
  // TODO: localizar el evento.

  // TODO: actualizar el mensaje.
}
</script>
```

### 7. Crear la estructura principal

Añade la plantilla de `App.vue`:

```vue
<template>
  <header class="cabecera">
    <a
      class="marca"
      href="#inicio"
      aria-label="Ir al inicio de FestWeb"
    >
      <img
        class="marca__logo"
        src="/imagenes/logo-festweb.svg"
        alt="FestWeb"
      />
    </a>

    <nav
      class="navegacion"
      aria-label="Navegación principal"
    >
      <a href="#inicio">Inicio</a>
      <a href="#eventos">Eventos</a>
    </nav>
  </header>

  <main id="inicio">
    <section class="presentacion">
      <p class="presentacion__etiqueta">
        Festivales y experiencias
      </p>

      <h1>Encuentra tu próximo evento</h1>

      <p>
        Consulta la selección semanal de FestWeb.
      </p>
    </section>

    <section
      id="eventos"
      class="seccion-eventos"
      aria-labelledby="titulo-eventos"
    >
      <header class="seccion-eventos__cabecera">
        <div>
          <p class="seccion-eventos__etiqueta">
            Selección de la semana
          </p>

          <h2 id="titulo-eventos">
            Próximos eventos
          </h2>
        </div>
      </header>

      <div id="catalogo" class="catalogo">
        <!-- TODO: generar los componentes -->
      </div>

      <p
        class="mensaje-interaccion"
        aria-live="polite"
      >
        {{ mensaje }}
      </p>
    </section>
  </main>

  <footer class="pie-pagina">
    <p>
      FestWeb · Desarrollo Web en Entorno Cliente
    </p>
  </footer>
</template>
```

### 8. Generar las tarjetas

Dentro de `#catalogo`, utiliza `v-for`:

```vue
<EventoCard
  v-for="evento in eventos"
  :key="evento.id"
  :evento="evento"
  @inscribir="gestionarInscripcion"
/>
```

En este bloque:

- `v-for` recorre el estado.
- `:key` identifica cada componente.
- `:evento` envía los datos.
- `@inscribir` recibe la acción emitida.

### 9. Gestionar la inscripción

Completa la función de `App.vue`:

```ts
function gestionarInscripcion(
  eventoId: number
): void {
  const eventoSeleccionado =
    eventos.value.find(
      (evento) => evento.id === eventoId
    );

  if (eventoSeleccionado === undefined) {
    mensaje.value =
      "No se ha podido identificar el evento.";

    return;
  }

  mensaje.value =
    `Inscripción solicitada para ` +
    `"${eventoSeleccionado.nombre}".`;
}
```

Cuando cambia `mensaje.value`, Vue actualiza automáticamente el párrafo de la plantilla.

### 10. Añadir el formulario de alta

El catálogo ya se genera a partir del estado. Ahora trasladaremos a Vue el formulario de alta de la A04.04, reutilizando sus validaciones.

En la plantilla de `App.vue`, añade la sección del formulario antes de la sección `#eventos`. Es el mismo marcado de la A04.04 con dos cambios:

- El formulario y los campos que validamos llevan un atributo `ref` con el nombre con el que los obtendremos desde el código.
- El párrafo del resultado ya no necesita `id`: muestra el estado `resultadoFormulario` con `{{ }}`.

```vue
<section
  class="seccion-formulario"
  aria-labelledby="titulo-formulario"
>
  <h2 id="titulo-formulario">
    Añadir un evento
  </h2>

  <form
    id="formulario-evento"
    ref="formulario"
    novalidate
  >
    <div class="campo">
      <label for="nombre">Nombre</label>

      <input
        id="nombre"
        ref="campoNombre"
        name="nombre"
        type="text"
        minlength="3"
        maxlength="60"
        required
      />
    </div>

    <div class="campo">
      <label for="categoria">
        Categoría
      </label>

      <select
        id="categoria"
        name="categoria"
        required
      >
        <option value="">
          Selecciona una categoría
        </option>

        <option value="Música">Música</option>
        <option value="Teatro">Teatro</option>
        <option value="Deporte">Deporte</option>
        <option value="Tecnología">Tecnología</option>
      </select>
    </div>

    <div class="campo">
      <label for="localidad">
        Localidad
      </label>

      <input
        id="localidad"
        ref="campoLocalidad"
        name="localidad"
        type="text"
        minlength="3"
        maxlength="60"
        required
      />
    </div>

    <div class="campo">
      <label for="fecha">Fecha</label>

      <input
        id="fecha"
        ref="campoFecha"
        name="fecha"
        type="date"
        required
      />
    </div>

    <label class="campo-check">
      <input
        id="destacado"
        name="destacado"
        type="checkbox"
      />

      Evento destacado
    </label>

    <button
      class="boton-formulario"
      type="submit"
    >
      Añadir evento
    </button>
  </form>

  <p
    class="resultado-formulario"
    aria-live="polite"
  >
    {{ resultadoFormulario }}
  </p>
</section>
```

Los estilos del formulario ya están en `src/assets/main.css`, porque lo copiaste desde FestWeb.

### 11. Obtener los controles con `onMounted`

En el `<script setup>` de `App.vue`, amplía la importación de Vue y declara el estado del resultado y las referencias de plantilla (apartado 7.10):

```ts
import {
  onMounted,
  ref,
  useTemplateRef,
} from "vue";

const resultadoFormulario = ref("");

const refFormulario =
  useTemplateRef<HTMLFormElement>("formulario");

const refNombre =
  useTemplateRef<HTMLInputElement>(/* TODO */);

const refLocalidad =
  useTemplateRef<HTMLInputElement>(/* TODO */);

const refFecha =
  useTemplateRef<HTMLInputElement>(/* TODO */);
```

El texto que recibe `useTemplateRef()` debe coincidir con el atributo `ref` de la plantilla.

Mientras se ejecuta `<script setup>`, la plantilla todavía no está en el DOM y las referencias valen `null`. Por eso todo el código del formulario irá dentro de `onMounted()`:

```ts
onMounted(() => {
  const formulario = refFormulario.value;
  const campoNombre = refNombre.value;
  const campoLocalidad = refLocalidad.value;
  const campoFecha = refFecha.value;

  if (
    formulario === null ||
    campoNombre === null ||
    campoLocalidad === null ||
    campoFecha === null
  ) {
    throw new Error(
      "No se ha encontrado el formulario completo"
    );
  }

  // TODO: validaciones (paso 12).

  // TODO: envío del formulario (paso 13).
});
```

Después de la comprobación, TypeScript sabe que ninguna de las cuatro constantes es `null`. Para que lo siga sabiendo dentro de las validaciones, las definiremos **dentro de `onMounted()` como funciones flecha**.

### 12. Trasladar las validaciones

Copia las validaciones de la A04.04 dentro de `onMounted()`, como funciones flecha, y registra sus eventos:

```ts
const validarNombre = (): void => {
  // Igual que en la A04.04.
};

const validarLocalidad = (): void => {
  // Igual que en la A04.04.
};

const hoy =
  new Date().toLocaleDateString("sv-SE");

campoFecha.min = hoy;

const validarFecha = (): void => {
  // Igual que en la A04.04.
};

campoNombre.addEventListener("input", validarNombre);
campoLocalidad.addEventListener("input", validarLocalidad);
campoFecha.addEventListener("change", validarFecha);
```

La lógica no cambia: solo ha cambiado la forma de obtener los elementos.

### 13. Gestionar el envío

Registra, también dentro de `onMounted()`, el manejador del envío:

```ts
formulario.addEventListener(
  "submit",
  (evento: SubmitEvent) => {
    evento.preventDefault();

    validarNombre();
    validarLocalidad();
    validarFecha();

    if (!formulario.checkValidity()) {
      formulario.reportValidity();
      return;
    }

    // TODO: obtener los datos con FormData (igual que en la A04.04).

    // TODO: construir nuevoEvento: IEvento (igual que en la A04.04).

    eventos.value.push(nuevoEvento);

    resultadoFormulario.value =
      `El evento "${nuevoEvento.nombre}" se ha añadido correctamente.`;

    formulario.reset();
    campoNombre.focus();
  }
);
```

Compara este final con el de la A04.04: ya no llamamos a `crearTarjetaEvento()` ni a `append()`. Basta con añadir el evento al estado: el `v-for` genera su tarjeta, y su botón **Inscribirme** funciona porque `@inscribir` forma parte de la plantilla.

!!! importante "Un paso intermedio"

    Usamos `onMounted()` y referencias de plantilla para reutilizar el código de la A04.04. En la A05.02 migraremos el formulario a **`v-model`**, la forma habitual en Vue de enlazar los campos con el estado.

### 14. Comparar ambos enfoques

| Operación { .table-content .table-bg-principal .table-cl-secundario } | DOM directo { .table-content .table-bg-principal .table-cl-secundario } | Vue { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Crear tarjetas | `createElement()` | `v-for` |
| Mostrar datos | `textContent` | `{{ }}` |
| Asignar atributos | Propiedades | `:atributo` |
| Aplicar clases | `classList` | `:class` |
| Gestionar clics | `addEventListener()` | `@click` |
| Actualizar catálogo | Modificar el DOM | Modificar `eventos` |
| Obtener un control | `querySelector()` | `ref` y `useTemplateRef()` en `onMounted()` |

### 15. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `npm run type-check` | Termina sin errores de TypeScript. |
| Página inicial | Tres tarjetas; solo la primera tiene `.destacado`. |
| Panel **Elementos** | Cada tarjeta tiene su `data-evento-id`, su imagen con `alt` y los datos recibidos mediante `props`. |
| Pulsar `Inscribirme` | `App.vue` recibe el identificador correcto y el mensaje cambia. |
| Enviar el formulario vacío | No se añade ningún evento y el navegador muestra los mensajes de validación. |
| Nombre o localidad con solo espacios | Se muestra el mensaje personalizado. |
| Fecha anterior a hoy | No se puede enviar. |
| Alta correcta | Aparece una nueva tarjeta con la fecha en formato `dd/mm/aaaa`, se muestra el mensaje y el formulario se vacía. |
| Inscribirme en el evento nuevo | El mensaje muestra su nombre. |
| Código de los componentes | No hay `querySelector()`, `createElement()` ni `append()`. Los únicos `addEventListener()` están dentro de `onMounted()`. |

### 16. Finalizar la funcionalidad

Con `git status` limpio, finaliza la funcionalidad con Git Flow y comprueba que se ha integrado en `develop`. La versión del proyecto se publicará al terminar la A04.06, que continúa desde `develop`. Haz una captura de la aplicación y otra del historial (`git log --oneline --graph --all`) para la entrega.

!!! tip "Para practicar más (opcional)"

    Lleva a `App.vue` la selección única de la A04.03: guarda en un `ref<number | null>` el identificador de la tarjeta seleccionada y aplícale la clase `seleccionado` con `:class`. ¿Cuántas líneas necesitas en comparación con la versión del DOM?

### 17. Resultado esperado

Al finalizar la actividad:

- El repositorio `festweb-vue` tiene su propia historia con Git Flow y la funcionalidad integrada en `develop`.
- `EventoCard.vue` recibe un evento mediante `defineProps()` y emite `inscribir` con su identificador.
- `App.vue` guarda los eventos en un `ref()`, genera las tarjetas con `v-for` y `:key`, y gestiona la inscripción.
- El formulario de alta obtiene sus controles con referencias de plantilla dentro de `onMounted()`, conserva las validaciones de la A04.04 y añade el evento al estado sin crear su tarjeta a mano.
- `npm run type-check` no muestra errores.
- Las capturas están entregadas en Aules.

### 18. Cierre de la actividad

Responde brevemente:

1. ¿Qué responsabilidad tiene `EventoCard.vue`? ¿Qué datos recibe mediante `props`?
2. ¿Por qué no debe modificar directamente el listado? ¿Cómo comunica la inscripción a `App.vue`?
3. ¿Qué función cumplen `v-for` y `key`?
4. ¿Qué ocurre al modificar `eventos.value`?
5. ¿Qué sustituye a `addEventListener()` en las tarjetas y por qué no necesitamos `createElement()`?
6. ¿Por qué el código del formulario debe ir dentro de `onMounted()`? ¿Qué valor tienen las referencias antes?
7. ¿Por qué el proyecto de Vue tiene su propio repositorio en lugar de ser una rama del de FestWeb?

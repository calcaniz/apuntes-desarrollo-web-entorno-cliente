---

title: UP04 · Modelo de objetos del navegador, DOM y eventos · Del DOM imperativo a los componentes de Vue

---

!!! abstract "Sesión 5 · Componentes de Vue"

    **Apartado:** 7. Del DOM imperativo a los componentes de Vue

    **Al terminar la sesión serás capaz de:**

    - Comparar la construcción imperativa de una tarjeta con su plantilla declarativa en Vue.
    - Crear un componente con `<script setup lang="ts">` que reciba datos mediante propiedades tipadas.
    - Enlazar atributos y clases con `:` y generar listas con `v-for` y `:key`.
    - Mantener el estado reactivo con `ref()` y modificarlo para que Vue actualice la interfaz.
    - Comunicar un componente hijo con su padre emitiendo eventos.
    - Acceder a los controles de un formulario con referencias de plantilla dentro de `onMounted()`.

    **Actividad de la sesión:** A04.05. FestWeb con componentes Vue.

Hasta ahora hemos construido la interfaz indicando cada operación que debía realizarse sobre el DOM:

1. Crear un elemento.
2. Añadir sus clases.
3. Asignar su contenido.
4. Insertarlo en el documento.
5. Registrar sus eventos.

Vue permite expresar la misma interfaz de forma **declarativa**: definimos cómo debe mostrarse a partir de los datos y el framework actualiza el DOM.

### 7.1. Dos formas de generar una tarjeta

Con TypeScript hemos utilizado instrucciones como estas:

```ts
const titulo = document.createElement("h3");
titulo.classList.add("evento__titulo");
titulo.textContent = evento.nombre;
tarjeta.append(titulo);
catalogo.append(tarjeta);
```

En Vue podemos declararlo directamente en una plantilla:

```vue
<article class="evento">
  <h3 class="evento__titulo">{{ evento.nombre }}</h3>
</article>
```

| DOM imperativo { .table-content .table-bg-principal .table-cl-secundario } | Vue declarativo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Creamos elementos manualmente. | Definimos una plantilla. |
| Modificamos el DOM. | Modificamos el estado. |
| Registramos manejadores en elementos. | Declaramos eventos en la plantilla. |
| Controlamos cada actualización. | Vue actualiza el DOM. |


!!! salto-pagina-pdf ""

### 7.2. Estructura del proyecto

En la A04.05 crearemos la aplicación en un repositorio nuevo, `festweb-vue`, y la organizaremos de la siguiente forma:

```text
src/
├── components/
│   └── EventoCard.vue
├── domain/
│   └── IEvento.ts
├── App.vue
├── main.ts
└── style.css
```

Las responsabilidades serán:

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Responsabilidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `IEvento.ts` | Define la estructura de los datos. |
| `EventoCard.vue` | Representa una tarjeta. |
| `App.vue` | Mantiene el listado y coordina los componentes. |
| `main.ts` | Inicia la aplicación Vue. |
| `style.css` | Contiene los estilos generales. |

!!! salto-pagina-pdf ""

### 7.3. El componente `EventoCard`

Crea `src/components/EventoCard.vue`:

```vue
<script setup lang="ts">
import type { IEvento } from "../domain/IEvento";
const props = defineProps<{ evento: IEvento;}>();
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
      >
        Inscribirme
      </button>
    </div>
  </article>
</template>
```

El componente recibe un evento mediante una **propiedad** o *prop*:

```ts
defineProps<{
  evento: IEvento;
}>();
```

Las propiedades permiten que un componente padre envíe datos a un componente hijo.

### 7.4. Enlace de atributos y clases

En Vue utilizamos `:` para enlazar un atributo con una expresión:

```vue
<img
  :src="props.evento.imagen"
  :alt="props.evento.textoAlternativo"
/>
```

Es una abreviatura de `v-bind`:

```vue
<img
  v-bind:src="props.evento.imagen"
  v-bind:alt="props.evento.textoAlternativo"
/>
```

También podemos aplicar clases de forma condicional:

```vue
<article
  class="evento"
  :class="{ destacado: props.evento.destacado }"
>
```

La clase `.destacado` se añadirá cuando la propiedad contenga `true`.

!!! salto-pagina-pdf ""

### 7.5. Estado reactivo en `App.vue`

El componente principal mantendrá el listado de eventos:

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
]);
</script>
```

`ref()` convierte el listado en estado reactivo. Si añadimos, eliminamos o modificamos un evento, Vue actualizará la interfaz.

!!! salto-pagina-pdf ""

### 7.6. Generar el catálogo con `v-for`

En la plantilla de `App.vue`, utilizamos `v-for` para generar una tarjeta por cada objeto:

```vue
<template>
  <main>
    <section
      class="seccion-eventos"
      aria-labelledby="titulo-eventos"
    >
      <h2 id="titulo-eventos">
        Próximos eventos
      </h2>

      <div id="catalogo" class="catalogo">
        <EventoCard
          v-for="evento in eventos"
          :key="evento.id"
          :evento="evento"
        />
      </div>
    </section>
  </main>
</template>
```

En este bloque:

- `v-for` recorre el listado.
- `:evento` envía el objeto al componente.
- `:key` identifica de manera única cada tarjeta.

!!! importante "La propiedad `key`"

    Vue utiliza `key` para reconocer cada elemento cuando el listado cambia. Debe contener un valor único y estable.

!!! salto-pagina-pdf ""

### 7.7. Emitir eventos desde un componente

El componente hijo no debe modificar directamente el estado almacenado en el padre. Cuando el usuario pulsa el botón, `EventoCard` puede emitir un evento.

En `EventoCard.vue`:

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
  emit("inscribir", props.evento.id);
}
</script>
```

Relacionamos la función con el botón:

```vue
<button
  class="boton-inscripcion"
  type="button"
  @click="solicitarInscripcion"
>
  Inscribirme
</button>
```

El flujo de comunicación será:

```text
App.vue
   │
   │ prop: evento
   ▼
EventoCard.vue
   │
   │ evento: inscribir
   ▼
App.vue
```

!!! salto-pagina-pdf ""

### 7.8. Recibir el evento en el componente padre

En `App.vue`, escuchamos el evento emitido:

```vue
<EventoCard
  v-for="evento in eventos"
  :key="evento.id"
  :evento="evento"
  @inscribir="gestionarInscripcion"
/>
```

Declaramos la función:

```ts
function gestionarInscripcion(
  eventoId: number
): void {
  const eventoSeleccionado =
    eventos.value.find(
      (evento) => evento.id === eventoId
    );

  if (eventoSeleccionado === undefined) {
    return;
  }

  console.log(
    `Inscripción solicitada: ${eventoSeleccionado.nombre}`
  );
}
```

Dentro de `<script setup>`, accedemos al valor de la referencia mediante `.value`. En la plantilla Vue realiza esta operación automáticamente.

### 7.9. Añadir un evento al estado

Para incorporar un evento ya no necesitamos crear su tarjeta manualmente:

```ts
const nuevoEvento: IEvento = {
  id: Date.now(),
  nombre: "Concert a la Marina",
  categoria: "Música",
  localidad: "València",
  fecha: "28 de agosto de 2027",
  imagen: "/imagenes/mediterranea.svg",
  textoAlternativo:
    "Imagen del Concert a la Marina",
  destacado: false,
};

eventos.value.push(nuevoEvento);
```

Al modificarse el listado reactivo:

1. Vue detecta el cambio.
2. Ejecuta de nuevo la representación necesaria.
3. Crea el componente `EventoCard`.
4. Actualiza el DOM.

No utilizamos `createElement()`, `append()` ni `querySelector()`.

### 7.10. Acceder al DOM: `onMounted` y referencias de plantilla

En ocasiones necesitamos trabajar con un elemento concreto del DOM: por ejemplo, para reutilizar las validaciones de un formulario que ya programamos en la A04.04 con `setCustomValidity()`, `checkValidity()` y `FormData`. En Vue no lo buscamos con `querySelector()`: lo marcamos en la plantilla con el atributo `ref` y lo obtenemos con `useTemplateRef()`.

```vue
<script setup lang="ts">
import { onMounted, useTemplateRef } from "vue";

const refNombre =
  useTemplateRef<HTMLInputElement>("campoNombre");

onMounted(() => {
  const campoNombre = refNombre.value;

  if (campoNombre === null) {
    throw new Error("No se ha encontrado el campo del nombre");
  }

  campoNombre.addEventListener("input", () => {
    const nombre = campoNombre.value.trim();

    campoNombre.setCustomValidity(
      nombre.length < 3
        ? "El nombre debe tener al menos 3 caracteres."
        : ""
    );
  });
});
</script>

<template>
  <input
    id="nombre"
    ref="campoNombre"
    name="nombre"
    type="text"
    required
  />
</template>
```

Mientras se ejecuta `<script setup>`, la plantilla todavía no se ha convertido en elementos del DOM: `refNombre.value` vale `null`. **`onMounted()`** registra una función que Vue ejecuta cuando el componente ya está montado en la página; a partir de ese momento la referencia contiene el `HTMLInputElement`.

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Función { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `ref="campoNombre"` | Marca el elemento en la plantilla con un nombre. |
| `useTemplateRef<T>("campoNombre")` | Crea la referencia al elemento con ese nombre. Su valor es `T \| null`. |
| `onMounted(() => { ... })` | Ejecuta el código cuando los elementos ya existen en el DOM. |

Dentro de `onMounted()` comprobamos una sola vez que la referencia no es `null` y definimos las validaciones como funciones flecha (`const validarNombre = () => { ... }`): así TypeScript conserva el estrechamiento de tipo, igual que con `obtenerElemento()` en la A04.03.

!!! importante "Un puente con el código de la A04.04"

    Esta técnica nos permite trasladar a Vue el formulario de alta sin reescribirlo. Es un recurso puntual: la forma habitual en Vue de conectar un formulario con el estado es **`v-model`**, que estudiaremos en la UP05 y que sustituirá a estas referencias.

!!! salto-pagina-pdf ""

### 7.11. Responsabilidades de cada componente

En una aplicación basada en componentes debemos repartir claramente las responsabilidades:

| Componente { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Responsabilidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `App.vue` | Conserva el listado y coordina la aplicación. |
| `EventoCard.vue` | Muestra un evento y comunica acciones. |
| Formulario | Recoge y valida los datos de un evento. |
| `IEvento.ts` | Define el modelo compartido. |

Los datos descienden desde el padre mediante propiedades y las acciones ascienden desde el hijo mediante eventos.

!!! warning "No manipular directamente el DOM"

    Dentro de una zona controlada por Vue evitaremos utilizar `querySelector()`, `createElement()` o `append()`. Modificaremos el estado y dejaremos que Vue actualice la interfaz. Cuando necesitemos un elemento concreto, como un campo del formulario, lo obtendremos con una referencia de plantilla y no modificaremos su estructura.

!!! salto-pagina-pdf ""

### 7.12. Comparación final

| Necesidad { .table-content .table-bg-principal .table-cl-secundario } | TypeScript y DOM { .table-content .table-bg-principal .table-cl-secundario } | Vue { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Mostrar datos | `textContent` | Interpolación `{{ }}` |
| Asignar atributos | Propiedades o `setAttribute()` | `v-bind` o `:` |
| Crear varias tarjetas | `createElement()` y bucle | `v-for` |
| Escuchar acciones | `addEventListener()` | `v-on` o `@` |
| Aplicar clases | `classList` | `:class` |
| Actualizar la interfaz | Modificar el DOM | Modificar el estado |
| Comunicar componentes | Funciones y referencias | Props y eventos |

Vue no elimina el DOM: proporciona una forma más organizada de gestionarlo.

!!! example "Práctica guiada · Un componente en el Vue Playground"

    El [Vue SFC Playground](https://play.vuejs.org) compila y ejecuta componentes de Vue en el navegador, sin instalar nada.

    1. En `App.vue`, cambia la primera línea por `<script setup lang="ts">` y declara `const entradas = ref(3)` (importa `ref` desde `"vue"`).
    2. En la plantilla, muestra `{{ entradas }}` y añade un botón con `@click="entradas--"`. Pulsa hasta llegar a 0. ¿Has tocado el DOM en algún momento?
    3. Desactiva el botón cuando no queden entradas: `:disabled="entradas === 0"`.
    4. Pulsa **+** para crear `Tarjeta.vue`, con una propiedad `nombre: string` declarada con `defineProps`. Muéstrala en un `<h3>`.
    5. En `App.vue`, importa la tarjeta y crea tres con `v-for` a partir de un array de nombres, con su `:key`.

!!! tip "Para practicar más (opcional)"

    En la tarjeta del Playground, emite un evento `elegir` con el nombre al pulsar un botón, y muestra en `App.vue` el último nombre elegido (apartados 7.7 y 7.8).

### Resumen de la sesión 5

- Con el DOM creamos, configuramos e insertamos cada elemento; con Vue declaramos una **plantilla** y el framework actualiza el DOM cuando cambia el estado.
- Un **componente** `.vue` reúne la lógica (`<script setup lang="ts">`), la estructura (`<template>`) y los estilos (`<style scoped>`).
- Las **propiedades** (`defineProps`) llevan los datos del padre al hijo. El hijo no las modifica.
- `{{ }}` muestra datos; `:atributo` (abreviatura de `v-bind`) enlaza un atributo con una expresión; `:class="{ destacado: ... }"` aplica una clase según una condición.
- `v-for` genera un elemento por cada objeto de la lista. `:key` debe ser **único y estable**, como el `id` del evento.
- `ref()` crea **estado reactivo**: en el código se usa `.value`; en la plantilla, no. Al modificar el estado, Vue vuelve a representar lo necesario.
- Los hijos **emiten eventos** (`defineEmits`) y el padre los escucha con `@`: los datos bajan como propiedades y las acciones suben como eventos.
- Para acceder a un elemento concreto se usa una **referencia de plantilla** (`ref="nombre"` y `useTemplateRef()`); su valor solo existe a partir de **`onMounted()`**.
- Dentro de una zona controlada por Vue no se manipula el DOM a mano: se modifica el estado.

### Autoevaluación de la sesión 5

Responde cada pregunta antes de abrir su solución.

??? question "1. Para añadir un evento al catálogo, ¿qué hacías en la A04.04 y qué haces en Vue?"

    En la A04.04 lo añadíamos al array y, además, creábamos su tarjeta con `crearTarjetaEvento()` y la insertábamos con `append()`. En Vue basta con añadirlo al estado reactivo (`eventos.value.push(...)`): el `v-for` genera la tarjeta (apartados 7.1 y 7.9).

??? question "2. ¿Qué diferencia hay entre `src="props.evento.imagen"` y `:src="props.evento.imagen"`?"

    Sin `:`, el atributo recibe literalmente el texto `props.evento.imagen`. Con `:`, Vue evalúa la expresión y asigna la ruta de la imagen del evento (apartado 7.4).

??? question "3. ¿Qué hace `:class="{ destacado: props.evento.destacado }"`?"

    Añade la clase `destacado` cuando `props.evento.destacado` vale `true` y la quita cuando vale `false`. Es el equivalente a `classList.toggle("destacado", ...)` del DOM (apartado 7.4).

??? question "4. ¿Por qué `:key` debe ser el `id` del evento y no su posición en la lista?"

    Porque Vue usa `key` para reconocer cada tarjeta cuando la lista cambia. Si se añade o se borra un evento, las posiciones cambian, pero el `id` de cada evento sigue siendo el mismo (apartado 7.6).

??? question "5. En `<script setup>` escribes `eventos.push(nuevoEvento)` y TypeScript marca un error. ¿Por qué?"

    Porque `eventos` es una referencia creada con `ref()`, no el array. En el código hay que acceder al array con `.value`: `eventos.value.push(nuevoEvento)`. En la plantilla, Vue lo hace automáticamente (apartados 7.5 y 7.8).

??? question "6. ¿Por qué `EventoCard` emite `inscribir` en lugar de modificar el evento que recibe?"

    Porque el estado pertenece al padre, `App.vue`. El hijo recibe los datos como propiedades de solo lectura y comunica la acción con un evento; el padre decide qué hacer con su estado (apartados 7.7 y 7.11).

??? question "7. Dentro de un componente, ¿es buena idea usar `document.querySelector(".evento").classList.add("inscrito")`?"

    No. La zona la controla Vue y el cambio manual se perdería o entraría en conflicto la próxima vez que Vue actualizara la tarjeta. Hay que modificar el estado y reflejarlo en la plantilla, por ejemplo con `:class` (apartados 2.8 y 7.11).

??? question "8. En `<script setup>` escribes `refNombre.value.focus()` fuera de cualquier función y la consola muestra que `refNombre.value` es `null`. ¿Por qué? ¿Dónde debe ir?"

    Porque `<script setup>` se ejecuta antes de que la plantilla se haya montado en el DOM: el elemento todavía no existe. El código que necesita el elemento debe ir dentro de `onMounted()` (apartado 7.10).

??? question "9. Completa la tabla: `textContent`, `addEventListener()`, bucle con `createElement()`. ¿Qué usa Vue en cada caso?"

    `{{ }}` para mostrar datos, `@evento` (o `v-on`) para escuchar acciones y `v-for` para crear varios elementos (apartado 7.12).

!!! salto-pagina-pdf ""

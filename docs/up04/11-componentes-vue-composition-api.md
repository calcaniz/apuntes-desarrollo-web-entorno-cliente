---

title: UP04 · Del DOM imperativo a los componentes de Vue

---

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

Organizaremos la aplicación de la siguiente forma:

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

### 7.10. Responsabilidades de cada componente

En una aplicación basada en componentes debemos repartir claramente las responsabilidades:

| Componente { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Responsabilidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `App.vue` | Conserva el listado y coordina la aplicación. |
| `EventoCard.vue` | Muestra un evento y comunica acciones. |
| Formulario | Recoge y valida los datos de un evento. |
| `IEvento.ts` | Define el modelo compartido. |

Los datos descienden desde el padre mediante propiedades y las acciones ascienden desde el hijo mediante eventos.

!!! advertencia "No manipular directamente el DOM"

    Dentro de una zona controlada por Vue evitaremos utilizar `querySelector()`, `createElement()` o `append()`. Modificaremos el estado y dejaremos que Vue actualice la interfaz.

!!! salto-pagina-pdf ""

### 7.11. Comparación final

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

!!! actividad "Preparación de la actividad A04.05"

    En la siguiente actividad migraremos el catálogo de FestWeb a componentes Vue y conectaremos `App.vue` con `EventoCard.vue`.

!!! salto-pagina-pdf ""
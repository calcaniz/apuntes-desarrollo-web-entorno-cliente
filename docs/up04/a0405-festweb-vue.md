---

title: A04.05 · FestWeb con componentes Vue

---

## A04.05. FestWeb con componentes Vue

En esta actividad migraremos el catálogo de FestWeb a Vue. Los eventos se almacenarán como estado reactivo y cada tarjeta se representará mediante un componente reutilizable.

La actividad se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Duración | 1 hora |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, TypeScript y Vite |
| Punto de partida | Recursos visuales de FestWeb |
| Resultado | Catálogo generado mediante componentes Vue |

### 2. Crear el proyecto Vue

Abre una terminal y ejecuta:

```bash
npm create vue@latest
```

Utiliza esta configuración:

| Opción { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Selección { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|:---:|
| Nombre | `a04-05-festweb-vue` |
| TypeScript | Sí |
| JSX | No |
| Vue Router | No |
| Pinia | No |
| Pruebas | No |
| ESLint | Sí |
| Prettier | Sí |

Accede al proyecto e instala sus dependencias:

```bash
cd a04-05-festweb-vue
npm install
npm run dev
```

Comprueba que la aplicación inicial se abre correctamente.

### 3. Limpiar el proyecto inicial

Elimina los componentes y recursos de demostración que no vayamos a utilizar.

La estructura inicial debe quedar así:

```text
src/
├── assets/
│   └── main.css
├── components/
├── domain/
├── App.vue
└── main.ts
```

Copia las imágenes utilizadas en las actividades anteriores dentro de `public/imagenes`:

```text
public/
└── imagenes/
    ├── logo-festweb.svg
    ├── mediterranea.svg
    ├── medusa.svg
    └── teatro.svg
```

Copia los estilos generales de FestWeb en:

```text
src/assets/main.css
```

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

### 5. Crear el modelo de dominio

Crea el archivo `src/domain/IEvento.ts`:

```ts
export interface IEvento {
  id: number;
  nombre: string;
  categoria: string;
  localidad: string;
  fecha: string;
  imagen: string;
  textoAlternativo: string;
  destacado: boolean;
}
```

La interfaz será compartida por el componente principal y las tarjetas.

### 6. Crear `EventoCard.vue`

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

### 7. Preparar `App.vue`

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

### 8. Crear la estructura principal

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

### 9. Generar las tarjetas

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

### 10. Gestionar la inscripción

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

### 11. Añadir un evento al estado

Crea temporalmente una función en `App.vue`:

```ts
function addEvento(): void {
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
}
```

Añade un botón antes del catálogo:

```vue
<button
  class="boton-formulario"
  type="button"
  @click="añadirEvento"
>
  Añadir evento de prueba
</button>
```

Al pulsarlo debe aparecer una nueva tarjeta sin utilizar:

- `document.createElement()`.
- `append()`.
- `querySelector()`.
- `addEventListener()`.

### 12. Comparar ambos enfoques

| Operación { .table-content .table-bg-principal .table-cl-secundario } | DOM directo { .table-content .table-bg-principal .table-cl-secundario } | Vue { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Crear tarjetas | `createElement()` | `v-for` |
| Mostrar datos | `textContent` | `{{ }}` |
| Asignar atributos | Propiedades | `:atributo` |
| Aplicar clases | `classList` | `:class` |
| Gestionar clics | `addEventListener()` | `@click` |
| Actualizar catálogo | Modificar el DOM | Modificar `eventos` |

### 13. Comprobaciones finales

Comprueba que:

- La aplicación se inicia sin errores.
- Se muestran tres tarjetas.
- La primera recibe la clase `.destacado`.
- Cada tarjeta muestra los datos recibidos mediante `props`.
- El botón emite el identificador correcto.
- `App.vue` recibe el evento.
- El mensaje cambia tras la inscripción.
- El botón de prueba añade una nueva tarjeta.
- No se manipula directamente el DOM.

También puedes ejecutar:

```bash
npm run type-check
```

Este comando debe finalizar sin errores de TypeScript.

### 14. Resultado esperado

Al finalizar la actividad deberás ser capaz de:

- Crear un proyecto Vue con TypeScript.
- Organizar una aplicación mediante componentes.
- Definir propiedades con `defineProps()`.
- Emitir acciones mediante `defineEmits()`.
- Mantener estado reactivo con `ref()`.
- Generar componentes mediante `v-for`.
- Aplicar atributos y clases de forma declarativa.
- Comunicar componentes padre e hijo.
- Actualizar la interfaz modificando el estado.

### 15. Cierre de la actividad

Responde oralmente:

1. ¿Qué responsabilidad tiene `EventoCard.vue`?
2. ¿Qué datos recibe mediante `props`?
3. ¿Por qué no debe modificar directamente el listado?
4. ¿Cómo comunica la inscripción a `App.vue`?
5. ¿Qué función cumple `v-for`?
6. ¿Para qué utilizamos `key`?
7. ¿Qué ocurre al modificar `eventos.value`?
8. ¿Qué sustituye a `addEventListener()`?
9. ¿Por qué no necesitamos `createElement()`?
10. ¿Qué ventaja ofrece dividir la interfaz en componentes?

!!! nota "Actividad formativa"

    Esta actividad no se califica. Su finalidad es establecer el puente entre la manipulación directa del DOM y el desarrollo declarativo con Vue.

!!! salto-pagina-pdf ""
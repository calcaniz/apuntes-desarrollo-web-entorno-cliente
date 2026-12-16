---

title: UP08 · Desarrollo de componentes con Vue · Slots

---

### 3.1. Pasar contenido, no solo datos

Los paneles del programa y de las entradas se parecen: un marco, un título, un botón para cerrar y, dentro, algo distinto. Con propiedades podríamos enviar el título, pero ¿cómo enviamos «una lista de actuaciones» o «un aviso con un botón»?

Con un ***slot***: un hueco que deja el componente y que rellena quien lo usa.

```vue
<!-- PanelContenido.vue -->
<template>
  <section class="panel">
    <h2>{{ props.titulo }}</h2>
    <slot></slot>
  </section>
</template>
```

```vue
<PanelContenido titulo="Programa de Jazz al Port">
  <ul>
    <li>20:00 · Apertura</li>
  </ul>
</PanelContenido>
```

Funciona como las etiquetas de HTML: `<button>` no sabe qué texto llevará, pero sí cómo se comporta un botón.

### 3.2. Contenido por defecto

Lo que se escribe entre `<slot>` y `</slot>` se muestra solo si no llega nada:

```vue
<slot>
  <p>No hay nada que mostrar.</p>
</slot>
```

### 3.3. Slots con nombre

Un panel puede tener varios huecos. Los demás se distinguen por su nombre:

```vue
<!-- PanelContenido.vue -->
<slot></slot>

<footer v-if="$slots.acciones" class="panel__acciones">
  <slot name="acciones"></slot>
</footer>
```

```vue
<PanelContenido titulo="Entradas">
  <p>Quedan 30 entradas</p>

  <template #acciones>
    <button type="button" @click="cargar">Volver a consultar</button>
  </template>
</PanelContenido>
```

`$slots.acciones` indica si alguien ha usado ese hueco. Sin el `v-if`, los paneles sin acciones tendrían un pie vacío, con su borde y su espacio.

!!! nota "¿Quién ve qué?"

    El contenido de un slot pertenece a **quien lo escribe**. En el ejemplo, `cargar` es una función del componente que usa el panel: `PanelContenido` no la conoce ni le hace falta.

### 3.4. Slots con datos

A veces el hueco se repite. Imagina un componente que agrupa eventos por mes: sabe agruparlos, pero no cómo debe verse cada uno, porque en una página será un enlace y en otra una fila con un botón.

El componente puede **enviar datos a su hueco**:

```vue
<!-- ListaAgrupada.vue -->
<li v-for="evento in grupo.eventos" :key="evento.id">
  <slot name="evento" :evento="evento"></slot>
</li>
```

Y quien lo usa los recibe:

```vue
<ListaAgrupada :grupos="grupos">
  <template #evento="{ evento }">
    <strong>{{ evento.nombre }}</strong> · {{ formatearFecha(evento.fecha) }}
  </template>
</ListaAgrupada>
```

Se reparten el trabajo: uno decide la **estructura** y el otro, el **contenido** de cada elemento. Con `defineSlots()` se declara qué datos recibe cada hueco, para que TypeScript los compruebe:

```ts
defineSlots<{
  evento(props: { evento: IEvento }): unknown;
  vacio(): unknown;
}>();
```

### 3.5. Propiedad o slot

| Necesitas enviar… { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Usa { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Un texto, un número o un objeto | Una propiedad |
| Una opción: abierto, destacado, ancho | Una propiedad |
| Etiquetas, otros componentes o botones | Un slot |
| Un trozo distinto para cada elemento de una lista | Un slot con datos |

Si un componente acumula propiedades como `textoBoton`, `mostrarBoton` y `colorBoton`, probablemente necesita un slot.

!!! warning "Pasar HTML en un texto no es una alternativa"

    Con `v-html` se puede insertar un texto como HTML. Si ese texto viene de otra persona, como un comentario, puede contener código que se ejecutaría en tu página. Con los slots, Vue escribe los datos siempre como texto.

### 3.6. Identificadores que no se repiten

Un panel accesible relaciona su sección con su título mediante `aria-labelledby` y un `id`. Si el panel se usa dos veces en la misma página, ese `id` se repetiría. `useId()` genera uno distinto para cada uso:

```vue
<script setup lang="ts">
import { useId } from "vue";

const idTitulo = useId();
</script>

<template>
  <section class="panel" :aria-labelledby="idTitulo">
    <h2 :id="idTitulo">{{ props.titulo }}</h2>
  </section>
</template>
```

!!! example "Práctica guiada · Un aviso reutilizable"

    1. Crea `AvisoFestWeb.vue` con un slot por defecto y una propiedad `tipo`, que puede ser `"info"` o `"error"`.
    2. Según el tipo, usa `role="status"` o `role="alert"`, y una clase distinta.
    3. Añade un slot `acciones` que solo aparezca si se usa.
    4. Muestra dos avisos: uno con texto y otro con un texto y un botón.
    5. Inspecciona el DOM. ¿Queda algún rastro de las etiquetas `<slot>` o `<template>`?

!!! salto-pagina-pdf ""

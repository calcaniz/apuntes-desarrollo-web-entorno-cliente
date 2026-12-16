---

title: UP08 · Desarrollo de componentes con Vue · Comunicación entre componentes

---

!!! abstract "Sesión 1 · Componentes reutilizables"

    **Apartados:** 2. Comunicación entre componentes · 3. Slots · 4. Composables

    **Al terminar la sesión serás capaz de:**

    - Decidir cuándo conviene dividir un componente.
    - Elegir entre propiedades, eventos y `v-model` para comunicar dos componentes.
    - Crear un componente con varios `v-model`.
    - Crear componentes que reciben contenido mediante *slots*.
    - Extraer a un *composable* la lógica que se repite.

    **Actividad de la sesión:** A08.01. Piezas reutilizables.

### 2.1. Cuándo dividir un componente

Dividir por dividir no mejora nada: un componente de tres líneas que se usa una vez solo obliga a abrir otro archivo. Hay tres buenas razones para hacerlo:

| Razón { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | En FestWeb { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| **Se repite** en varios sitios | Los paneles del programa y de las entradas: título, botón de cerrar y contenido. |
| **Cambia por su cuenta** | El buscador. Sus campos no tienen nada que ver con las reseñas ni con el formulario. |
| **No se entiende de un vistazo** | `App.vue`, con cientos de líneas. |

Una señal clara: si para explicar lo que hace un componente necesitas varias veces la palabra «y», probablemente son varios.

### 2.2. Los datos bajan, los avisos suben

Ya conoces las dos vías básicas:

```mermaid
flowchart TB
  P["Componente padre<br>tiene el estado"] -- "props: datos" --> H[Componente hijo]
  H -- "emit: avisos" --> P
```

```vue
<script setup lang="ts">
const props = defineProps<{ evento: IEvento; esFavorito: boolean }>();
const emit = defineEmits<{ favorito: [eventoId: number] }>();
</script>
```

Las propiedades son de **solo lectura**. Si el hijo necesita cambiar un dato, no lo cambia: avisa, y decide quien lo tiene. Así, para saber quién modifica un dato, basta con mirar un sitio.

```ts
props.esFavorito = true;               // ✖ Vue lo impide y avisa en la consola
emit("favorito", props.evento.id);     // ✔ El padre decide qué hacer
```

### 2.3. El caso del buscador

Queremos sacar el buscador de `App.vue`. El problema es que cada campo hace las dos cosas a la vez: **muestra** un valor y lo **cambia**. Con lo que sabemos, cada campo necesita una propiedad y un evento:

```vue
<!-- En el hijo -->
<input :value="props.texto" @input="emit('update:texto', ($event.target as HTMLInputElement).value)" />

<!-- En el padre -->
<BuscadorEventos :texto="busqueda" @update:texto="(valor) => (busqueda = valor)" />
```

Con cuatro campos son cuatro propiedades, cuatro eventos y cuatro funciones. Es tan habitual que Vue tiene un atajo a cada lado.

**En el padre**, `v-model:texto` equivale a la propiedad `texto` más el evento `update:texto`:

```vue
<BuscadorEventos v-model:texto="busqueda" />
```

**En el hijo**, `defineModel()` declara las dos cosas y devuelve una referencia que se usa como cualquier otra:

```vue
<script setup lang="ts">
const texto = defineModel<string>("texto", { required: true });
</script>

<template>
  <input v-model="texto" type="search" />
</template>
```

Parece que el hijo modifica el dato, pero no es así: al asignar `texto.value`, Vue **emite** `update:texto` y es el padre quien lo cambia. El camino sigue siendo el mismo, solo que no hay que escribirlo.

!!! nota "Sin nombre"

    Si el componente tiene un solo valor principal, el nombre se puede omitir: `defineModel<string>()` en el hijo y `v-model="valor"` en el padre. Es lo que conviene en un control sencillo, como un selector de estrellas.

### 2.4. Qué va en cada lado

El buscador muestra los campos, pero ¿quién filtra? Hay dos opciones:

| Reparto { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Consecuencia { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| El buscador recibe los eventos, los filtra y devuelve el resultado. | Solo sirve para eventos, y el resto de la página no sabe qué se ha buscado. |
| El buscador solo conoce los valores de sus campos. | Es pequeño, y el padre puede filtrar, guardar la búsqueda o ponerla en la dirección. |

Elegimos la segunda. Como regla general, un componente de este tipo, llamado **de presentación**, recibe todo lo que muestra y avisa de todo lo que ocurre: no pide datos, no los guarda ni sabe dónde se usa. Es más fácil de probar y de reutilizar.

### 2.5. Cada componente, con su contrato

Con `lang="ts"`, las propiedades, los eventos y los modelos de un componente son un **contrato** que comprueba `npm run type-check`. Si olvidas una propiedad obligatoria o cambias un nombre, lo sabrás antes de abrir el navegador:

```text
error TS2345: Property 'categorias' is missing in type '{ texto: string; … }'
```

Por eso conviene ser preciso: `orden` es un `CriterioOrden`, no un `string`.

!!! example "Práctica guiada · Un selector de estrellas"

    En un componente nuevo, `SelectorEstrellas.vue`:

    1. Declara un modelo sin nombre de tipo `number`.
    2. Muestra cinco botones con `v-for="n in 5"`. Cada uno lleva `★` si `n <= modelo` y `☆` en otro caso.
    3. Al pulsar un botón, asigna `n` al modelo.
    4. Úsalo en `App.vue` con `v-model="puntuacion"` y muestra el número al lado. ¿Quién tiene el dato?
    5. Añade `:aria-label`, para que quien no ve las estrellas sepa qué hace cada botón. Al terminar, borra la prueba.

!!! salto-pagina-pdf ""

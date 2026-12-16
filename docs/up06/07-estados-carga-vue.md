---

title: UP06 · Programación asíncrona · Estados de carga en Vue

---

Ya sabemos esperar un resultado. Falta lo que ve la persona usuaria mientras tanto. Una interfaz que pide datos tiene siempre, como mínimo, **tres situaciones**, y hay que diseñar las tres.

### 7.1. Tres situaciones, un estado

| Estado { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué se muestra { .table-content .table-bg-principal .table-cl-secundario } | Qué puede hacer la persona { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `"cargando"` { .table-cl-secundario .table-text-bold } | Un aviso de que los datos están en camino. | Esperar o usar el resto de la página. |
| `"listo"` { .table-cl-secundario .table-text-bold } | Los datos, o un mensaje si no hay ninguno. | Usarlos. |
| `"error"` { .table-cl-secundario .table-text-bold } | Qué ha pasado, en un lenguaje comprensible. | Volver a intentarlo. |

Podríamos representarlo con varias referencias booleanas, como `cargando` y `hayError`. El problema es que permiten combinaciones sin sentido: ¿qué significa que las dos valgan `true`? Es mejor **una sola referencia** cuyo tipo solo admita los valores posibles:

```ts
const estadoCarga = ref<"cargando" | "listo" | "error">("cargando");
const mensajeCarga = ref("");
const eventos = ref<IEvento[]>([]);
```

Si escribimos `estadoCarga.value = "lsito"`, TypeScript lo detecta.

### 7.2. Cargar al montar el componente

La carga empieza cuando el componente está en la página, con `onMounted()` (UP04, apartado 7.10):

```ts
async function iniciarCatalogo(): Promise<void> {
  estadoCarga.value = "cargando";
  mensajeCarga.value = "";

  try {
    eventos.value = await cargarEventos();
    estadoCarga.value = "listo";
  } catch (error) {
    mensajeCarga.value = mensajeDeError(error);
    estadoCarga.value = "error";
  }
}

onMounted(iniciarCatalogo);
```

Fíjate en el orden:

1. **Antes del `await`**, la función vuelve al estado inicial. Así se puede llamar otra vez para reintentar, sin que quede el mensaje del intento anterior.
2. **Después del `await`**, primero se guardan los datos y después se cambia el estado.
3. **En `catch`**, el mensaje y el estado de error. Si falla, nunca se queda en `"cargando"`.

!!! warning "No escribas `await` directamente en `<script setup>`"

    Vue lo admite, pero convierte el componente en asíncrono y exige envolverlo en `<Suspense>`, que no usaremos. Sin él, el componente no se muestra. Pon el `await` dentro de una función y llámala desde `onMounted()`.

### 7.3. La plantilla y un componente para el estado

En la plantilla, `v-if` y `v-else` eligen qué se muestra. Como el aviso y el error se repetirán en otras partes de FestWeb, los llevamos a un componente:

```vue
<!-- components/EstadoCarga.vue -->
<script setup lang="ts">
const props = defineProps<{
  estado: "cargando" | "error";
  mensaje: string;
}>();

const emit = defineEmits<{
  reintentar: [];
}>();
</script>

<template>
  <div
    class="estado-carga"
    :class="{ 'estado-carga--error': props.estado === 'error' }"
  >
    <p v-if="props.estado === 'cargando'" role="status">
      Cargando los eventos…
    </p>

    <template v-else>
      <p role="alert">{{ props.mensaje }}</p>
      <button class="boton-carga" type="button" @click="emit('reintentar')">
        Reintentar
      </button>
    </template>
  </div>
</template>
```

`<template v-else>` agrupa varios elementos bajo una condición sin añadir ninguna etiqueta a la página.

En `App.vue`:

```vue
<EstadoCarga
  v-if="estadoCarga !== 'listo'"
  :estado="estadoCarga"
  :mensaje="mensajeCarga"
  @reintentar="iniciarCatalogo"
/>

<CatalogoEventos v-else :eventos="eventosVisibles" … />
```

El componente no pide datos ni sabe qué ha fallado: recibe el estado y avisa cuando se pulsa el botón. Quien carga es `App.vue`.

Dentro del `v-if`, TypeScript sabe que `estadoCarga` ya no puede ser `"listo"`, así que acepta pasarlo a una propiedad que solo admite los otros dos valores.

### 7.4. Que se entere todo el mundo

Quien no ve la pantalla no sabe que ha aparecido un aviso. Los atributos `role` indican a los lectores de pantalla que deben anunciarlo:

| Atributo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Cómo se anuncia { .table-content .table-bg-principal .table-cl-secundario } | Para qué { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `role="status"` | Cuando la persona hace una pausa, sin interrumpir. | «Cargando los eventos…» |
| `role="alert"` | En el momento, interrumpiendo. | Errores que requieren atención. |

Y los mensajes tienen que entenderse. «TypeError: Failed to fetch» informa a quien programa, no a quien quiere comprar una entrada.

| Evita { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Mejor { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `Error` | No se ha podido conectar con el servidor. |
| `Failed to fetch` | No se ha podido conectar con el servidor. |
| Una pantalla en blanco | Cargando los eventos… |

Explica qué ha pasado y, siempre que se pueda, ofrece una salida: un botón **Reintentar**.

### 7.5. Lo que depende de los datos

Cuando los datos dejan de estar disponibles desde el principio, hay que revisar **todo lo que los utiliza**:

- Los valores iniciales deben ser válidos: `ref<IEvento[]>([])`, una lista vacía, y no `undefined`. Así, `computed()` como `eventosVisibles` funcionan desde el primer momento, aunque todavía no haya nada.
- Las acciones que necesitan los datos no deben estar disponibles mientras no lleguen. Si alguien da de alta un evento durante la carga, FestWeb guardaría una lista con **solo ese evento** y, al recargar, los demás habrían desaparecido. Basta con desactivar el botón:

```vue
<button
  class="boton-formulario"
  type="submit"
  :disabled="estadoCarga !== 'listo'"
>
  Añadir evento
</button>
```

Una lista vacía **no es un error**. Si la carga ha ido bien y no hay eventos, el estado es `"listo"` y se muestra «No hay eventos que coincidan con la búsqueda», como ya hace `CatalogoEventos.vue`.

!!! example "Práctica guiada · Ver los tres estados"

    Usa las **Vue DevTools** con una carga que tarde unos segundos. Si todavía no has hecho la A06.02, hazlo al terminarla.

    1. Selecciona el componente `App` y localiza las referencias que describen la carga. Recarga la página y observa cómo cambian.
    2. Mientras aparece el aviso, escribe en el buscador. ¿Se bloquea la página?
    3. En el panel **Red**, elige **Sin conexión** justo después de recargar. Comprueba el mensaje.
    4. En las Vue DevTools, edita a mano el valor del estado. ¿Qué cambia en la página sin haber hecho ninguna petición?

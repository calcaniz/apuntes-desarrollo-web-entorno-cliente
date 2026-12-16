---

title: A08.01 · Piezas reutilizables

---

## A08.01. Piezas reutilizables

`App.vue` ha crecido en cada unidad. En esta actividad sacarás de ahí tres piezas que se puedan usar en cualquier sitio, sin cambiar lo que hace FestWeb:

- El buscador, con su propio `v-model` para cada campo.
- Un panel que sirve para cualquier contenido.
- La lógica de las peticiones: cargar, esperar, cancelar y mostrar el error.

Es la actividad de la **sesión 1** y pone en práctica los apartados 2, 3 y 4. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 1 · Componentes reutilizables (apartados 2, 3 y 4) |
| Criterios | CE06-h |
| Duración | 3 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Vite, TypeScript, Node.js, Git (Git Flow), Vue DevTools y Laboratorio de componentes |
| Punto de partida | `festweb-vue` con la versión `v0.7.1` (o `v0.7.0`, si no has terminado la A07.05) |
| Resultado | `BuscadorEventos`, `PanelContenido` y `usePeticion()`, en uso en la aplicación |
| Entrega | Informe PDF del laboratorio y archivo del proyecto, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a08-01-componentes` (rama `feature/a08-01-componentes`). Confirma los cambios al terminar cada paso. Arranca `npm run api` y `npm run dev`.

[Abrir el laboratorio en una pestaña nueva](../assets/up08/laboratorio-componentes.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up08/laboratorio-componentes.html"
        title="Laboratorio de componentes: piezas reutilizables"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Cinco vías | Elegir entre propiedad, evento, `v-model`, slot y composable. |
| 2. v-model | Completar `BuscadorEventos.vue`. |
| 3. Slots | Completar `PanelContenido.vue`. |
| 4. Composable | Escribir `usePeticion()` y `PanelPrograma.vue`. |
| 5. Integración | Ejecutar las pruebas de la página. |

En este laboratorio escribes **archivos `.vue` completos**, con su `<script setup>` y su `<template>`, y se ejecutan con Vue de verdad. Los avisos de Vue aparecen en la consola del laboratorio, en español. Puedes copiar después los archivos a tu proyecto.

Cuando termines, descarga el PDF (`A08.01_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto (`FestWeb_UP08_Nombre_Apellido.json`), y súbelos a Aules.

### 3. El buscador

Crea `src/components/BuscadorEventos.vue`. **Mueve** a su plantilla el buscador que tienes en `App.vue`, con sus cuatro campos, y declara lo que necesita:

```ts
import type { CriterioOrden } from "../utils/colecciones";

const props = defineProps<{ categorias: readonly string[] }>();

const texto = defineModel<string>("texto", { required: true });
/* TODO: categoria, orden y soloDisponibles */
```

Cada campo se conecta con su modelo. En `App.vue`, en el lugar que ocupaba:

```vue
<BuscadorEventos
  v-model:texto="busqueda"
  v-model:categoria="categoriaElegida"
  v-model:orden="orden"
  v-model:solo-disponibles="soloDisponibles"
  :categorias="categorias"
/>
```

No cambies nada más: `busqueda`, `filtros`, `eventosVisibles` y el guardado en `sessionStorage` se quedan donde están. El buscador solo muestra los campos.

Comprueba que la búsqueda sigue funcionando y que se recupera al recargar. Después, confirma los cambios.

### 4. El panel

Compara `PanelPrograma.vue` y `PanelDisponibilidad.vue`. ¿Qué tienen en común? Eso es `src/components/PanelContenido.vue`:

```vue
<script setup lang="ts">
import { useId } from "vue";

/* TODO: la propiedad titulo y el evento cerrar */

const idTitulo = useId();
</script>

<template>
  <section class="panel" :aria-labelledby="idTitulo">
    <header class="panel__cabecera">
      <h2 :id="idTitulo"><!-- TODO --></h2>
      <button class="panel__cerrar" type="button" aria-label="Cerrar">✕</button>
    </header>

    <!-- TODO: el contenido, con «No hay nada que mostrar.» por defecto -->

    <!-- TODO: un pie con el slot «acciones», solo si se usa -->
  </section>
</template>
```

Y sus estilos, en `src/assets/main.css`:

```css
.panel {
  width: min(700px, calc(100% - 2rem));
  margin: 2rem auto;
  padding: 1.5rem;
  border: 1px solid #ead9cb;
  border-radius: 1rem;
  background-color: #ffffff;
}

.panel__cabecera {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.panel__cerrar {
  border: 0;
  background: none;
  font: inherit;
  cursor: pointer;
}

.panel__acciones {
  margin-top: 0.8rem;
}
```

### 5. La lógica de las peticiones

Crea `src/composables/usePeticion.ts`. Es `iniciarCatalogo()` sin nada que tenga que ver con los eventos:

```ts
export type EstadoPeticion = "cargando" | "listo" | "error";

export function usePeticion<T>(
  pedirDatos: (signal: AbortSignal) => Promise<T>,
  limite = 8000
) {
  const datos = shallowRef<T | null>(null);
  const estado = ref<EstadoPeticion>("cargando");
  const mensaje = ref("");
  let control: AbortController | null = null;

  async function cargar(): Promise<void> {
    /* TODO */
  }

  function cancelar(): void {
    control?.abort();
  }

  onScopeDispose(cancelar);

  return { datos, estado, mensaje, cargar, cancelar };
}
```

`cargar()` debe:

1. Cancelar la petición anterior y crear un `AbortController` nuevo.
2. Cancelar también si pasan `limite` milisegundos, con el motivo `La petición ha tardado demasiado.`
3. Pasar por `cargando` y terminar en `listo`, con los datos, o en `error`, con el texto de `mensajeDeError()`.
4. No cambiar nada si, mientras tanto, ha empezado otra carga (apartado 4.4).
5. Anular el temporizador en todos los casos.

**Prepara los servicios.** `cargarPrograma()` necesita aceptar la señal. Añádele un segundo parámetro, `signal?: AbortSignal`, y pásalo en las opciones de la petición.

### 6. Dos paneles con las mismas piezas

**El programa.** Hasta ahora, `App.vue` pedía el programa y lo enviaba al panel. A partir de ahora lo pide el panel, que recibe solo el evento:

```ts
const props = defineProps<{ evento: IEvento }>();
const emit = defineEmits<{ cerrar: [] }>();

const { datos, estado, mensaje, cargar } = usePeticion(/* TODO */);

/* TODO: cargar ahora y cada vez que cambie el evento */
```

Escribe la plantilla con `<PanelContenido>`: un aviso mientras carga, el error, «Este evento todavía no tiene programa.» o la lista. Si hay un error, el slot `acciones` muestra el botón **Reintentar**.

En `App.vue`, sustituye la referencia `programa` y la función `verPrograma()` por una referencia con el evento elegido, de tipo `IEvento | null`. La clase `.programa` de `main.css` ya no hace falta.

**Las entradas.** Rehaz `PanelDisponibilidad.vue` con las mismas piezas: `usePeticion()`, con `consultarDisponibilidad()` y un límite de 5000, y `<PanelContenido>`, con el botón **Volver a consultar**. Compara cuántas líneas tenía y cuántas tiene.

!!! nota "Si no hiciste la A06.05"

    No tendrás `PanelDisponibilidad.vue`. Puedes saltarte esta parte.

### 7. Pruebas que debes realizar

FestWeb debe hacer lo mismo que antes. Esa es la prueba más importante.

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Escribir, elegir categoría, ordenar y marcar **Solo con entradas** | El catálogo se actualiza igual que antes. |
| Recargar con una búsqueda escrita | Se recupera. |
| Pulsar **Programa** en Festival Mediterránea | Aparece el panel, con «Cargando el programa…» y, después, las actuaciones. |
| Con el panel abierto, pulsar **Programa** en Jazz al Port | Cambian el título y el contenido. |
| Con un retraso de 3 segundos, pulsar **Programa** en dos eventos seguidos | En el panel **Red**, la primera petición aparece cancelada. Se ve el programa del segundo. |
| Elegir **Siempre, con un 500** y abrir un programa. Quitar el fallo y pulsar **Reintentar** | Se ve el error y el botón. Después, el programa. |
| Abrir el panel del programa y el de las entradas a la vez | Cada uno con su estado. En el DOM, los dos `id` de los títulos son distintos. |
| `npm run type-check` | Termina sin errores. |

### 8. Resultado esperado

Al finalizar la actividad:

- El buscador es un componente que no sabe nada de los eventos.
- Los dos paneles comparten el marco y la lógica, y solo contienen lo que los diferencia.
- `AbortController` aparece en un composable y no en los componentes.
- `App.vue` es más corto y hace lo mismo.
- El informe y el archivo del proyecto están entregados en Aules.

Finaliza la funcionalidad con Git Flow para integrarla en `develop`.

### 9. Cierre de la actividad

Responde brevemente:

1. ¿Cuántas líneas tenía `App.vue` al empezar y cuántas tiene ahora? ¿Dónde están las demás?
2. ¿Por qué `PanelContenido` no recibe el texto del botón como propiedad?
3. ¿Qué ocurriría si `usePeticion()` creara las referencias **fuera** de la función, al principio del archivo?
4. ¿Qué otra parte de `App.vue` convertirías en un componente? ¿Por qué motivo de los tres del apartado 2.1?

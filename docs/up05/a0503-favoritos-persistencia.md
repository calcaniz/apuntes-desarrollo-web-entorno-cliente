---

title: A05.03 · Favoritos y datos guardados

---

## A05.03. Favoritos y datos guardados

Hasta ahora, FestWeb lo olvida todo al recargar la página: los eventos dados de alta desaparecen y el buscador vuelve a estar vacío. En esta actividad la aplicación empezará a **recordar**:

- Cada tarjeta tendrá un botón para marcar el evento como favorito. Los favoritos se conservarán aunque se cierre el navegador.
- Los eventos dados de alta también se conservarán.
- La búsqueda se mantendrá al recargar, pero no al abrir una pestaña nueva.

Es la actividad de la **sesión 3** y pone en práctica los apartados 8 y 9: JSON, validación de los datos leídos, `localStorage`, `sessionStorage` y `watch()`. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 3 · Persistencia (apartados 8 y 9) |
| Criterios | CE03-g, CE04-d, CE04-e |
| Duración | 1,5 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Vite, TypeScript, Git (Git Flow), DevTools (pestaña Aplicación) y Laboratorio de almacenamiento |
| Punto de partida | Proyecto de la A05.02 y su archivo del proyecto |
| Resultado | Módulo `services/almacenamiento.ts`, favoritos en las tarjetas y datos que sobreviven a la recarga |
| Entrega | Informe PDF del laboratorio y archivo del proyecto actualizado, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a05-03-favoritos-persistencia` (rama `feature/a05-03-favoritos-persistencia`). Confirma los cambios al terminar cada paso que modifique el proyecto.

A partir de ahora, los ocho eventos de `App.vue` son solo los **iniciales**: los que se muestran la primera vez, cuando todavía no hay nada guardado. Sácalos del `ref()` y cambia el nombre del array para que lo diga:

```ts
const eventosIniciales: IEvento[] = [
  // … los ocho eventos de la A05.02 …
];
```

TypeScript marcará los lugares donde se usaba `eventos`. No los corrijas todavía: en el paso 9 declararemos de nuevo la referencia `eventos`, con los eventos recuperados del almacenamiento.

Abre el laboratorio y elige el punto de partida, como en la A05.02. Esta vez el laboratorio necesita tus funciones de la A05.01 **y** de la A05.02.

[Abrir el laboratorio en una pestaña nueva](../assets/up05/laboratorio-almacenamiento.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up05/laboratorio-almacenamiento.html"
        title="Laboratorio de almacenamiento: favoritos y datos guardados"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Favoritos | Escribir `alternarFavorito()`, `guardarFavoritos()` y `recuperarFavoritos()`. |
| 2. JSON y validación | Responder a cuatro preguntas sobre JSON y escribir `esEventoValido()`. |
| 3. Eventos | Escribir `guardarEventos()` y `recuperarEventos()`. |
| 4. Búsqueda | Escribir `guardarBusqueda()` y `recuperarBusqueda()`. |
| 5. Integración | Conectar el almacenamiento en `App.vue` y ejecutar las pruebas del paso 10. |

Este laboratorio tiene un panel nuevo a la izquierda, **Almacenamiento del navegador (simulado)**, que muestra en todo momento qué hay guardado en `localStorage` y `sessionStorage`. El botón **Recargar la página** vuelve a ejecutar el programa conservando el almacenamiento, igual que al pulsar F5. Las pruebas usan un almacenamiento simulado que empieza vacío en cada caso, así que no afectan a tus datos reales.

Cuando termines, descarga el PDF (`A05.03_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto actualizado y súbelos a Aules.

### 3. Una función pura para los favoritos

Los favoritos se guardan como un array con los `id` de los eventos marcados: `[4, 1]`. Añade a `src/utils/colecciones.ts` la función que marca o desmarca un evento:

```ts
export const alternarFavorito = (
  favoritos: readonly number[],
  id: number
): number[] => {
  /* TODO */
};
```

- Si el `id` ya está en la lista, devuelve una lista nueva **sin** él.
- Si no está, devuelve una lista nueva con él **al final**.
- No modifica la lista recibida.

```ts
alternarFavorito([1, 3], 5);   // [1, 3, 5]
alternarFavorito([1, 3], 3);   // [1]
```

Es una función pura, como todas las de `colecciones.ts`: calcula la lista nueva, pero no sabe nada de dónde se guarda. De eso se encargará el módulo del paso 4 (apartado 9.5).

### 4. El servicio de almacenamiento

Crea la carpeta `src/services` y, dentro, `almacenamiento.ts`. Este módulo será el **único** de la aplicación que use `localStorage` y `sessionStorage`:

```ts
import type { IEvento } from "../domain/IEvento";

const CLAVE_FAVORITOS = "festweb-favoritos";
const CLAVE_EVENTOS = "festweb-eventos";
const CLAVE_BUSQUEDA = "festweb-busqueda";

export const guardarFavoritos = (ids: readonly number[]): void => {
  /* TODO */
};

export const recuperarFavoritos = (): number[] => {
  /* TODO */
};
```

Las claves no se exportan: son un detalle interno del módulo. Completa las dos funciones siguiendo el modelo del apartado 9.4:

- `guardarFavoritos()` guarda los ids como JSON con la clave `CLAVE_FAVORITOS`.
- `recuperarFavoritos()` devuelve `[]` si no hay nada guardado, si el texto no es JSON válido o si no es un array, y en otro caso, solo los elementos que sean números.

!!! warning "Los datos guardados no son de fiar"

    Cualquiera puede abrir las DevTools y escribir lo que quiera en `festweb-favoritos`. Una función `recuperarX()` nunca debe lanzar un error ni devolver datos con una forma inesperada: si algo no cuadra, devuelve el valor por defecto.

### 5. JSON y validación de eventos

Para recuperar los eventos necesitamos comprobar que cada elemento leído es realmente un evento. Añade a `almacenamiento.ts` el predicado de tipo del apartado 8.5:

```ts
export const esEventoValido = (dato: unknown): dato is IEvento => {
  /* TODO */
};
```

- Devuelve `false` si el dato no es un objeto o es `null` (recuerda que `typeof null` es `"object"`).
- Devuelve `true` solo si `id`, `precioEntrada`, `aforoTotal` y `entradasVendidas` son números y `nombre`, `categoria`, `localidad` y `fecha` son textos.

Comprueba los **tipos**, no si las propiedades «tienen valor»: un precio `0` es perfectamente válido.

### 6. Guardar los eventos

Añade la pareja de funciones de los eventos:

```ts
export const guardarEventos = (eventos: readonly IEvento[]): void => {
  /* TODO */
};

export const recuperarEventos = (predeterminados: readonly IEvento[]): IEvento[] => {
  /* TODO */
};
```

`recuperarEventos()` sigue el mismo esquema que `recuperarFavoritos()`, con dos diferencias:

- El valor por defecto es una **copia** de los eventos predeterminados: `[...predeterminados]`.
- Si lo guardado es un array, devuelve solo los elementos válidos: `datos.filter(esEventoValido)`.

Gracias al predicado de tipo, TypeScript sabe que el resultado de ese `filter()` es un `IEvento[]`.

### 7. Guardar la búsqueda en la sesión

La búsqueda es un dato de la visita actual: tiene sentido conservarla al recargar, pero no la semana que viene. Por eso se guarda en `sessionStorage` (apartado 9.1). Añade el tipo, el valor inicial y las dos funciones:

```ts
import type { CriterioOrden, FiltrosCatalogo } from "../utils/colecciones";

export interface EstadoBuscador extends FiltrosCatalogo {
  orden: CriterioOrden;
}

const BUSQUEDA_INICIAL: EstadoBuscador = {
  texto: "",
  categoria: "",
  soloDisponibles: false,
  orden: "fecha",
};

export const guardarBusqueda = (busqueda: EstadoBuscador): void => {
  /* TODO */
};

export const recuperarBusqueda = (): EstadoBuscador => {
  /* TODO */
};
```

`recuperarBusqueda()` devuelve una copia de `BUSQUEDA_INICIAL` si no hay nada guardado o no es un objeto. Si lo es, completa con los valores iniciales lo que falte: `{ ...BUSQUEDA_INICIAL, ...datos }` (apartado 6.7).

`extends` indica que `EstadoBuscador` tiene todas las propiedades de `FiltrosCatalogo` más `orden`. El `import type` va al principio del archivo, junto al de `IEvento`.

### 8. El botón de favorito

`EventoCard.vue` necesita saber si su evento es favorito y avisar a `App.vue` cuando se pulse el botón. Añade una propiedad y un evento:

```ts
const props = defineProps<{
  evento: IEvento;
  resenas: readonly IResena[];
  esFavorito: boolean;
}>();

const emit = defineEmits<{
  inscribir: [eventoId: number];
  verResenas: [eventoId: number];
  favorito: [eventoId: number];
}>();
```

En la plantilla, añade la clase `favorito` al `:class` de la tarjeta y el botón después de **Reseñas**:

```vue
<article
  class="evento"
  :class="{
    destacado: props.evento.destacado,
    agotado: calcularDisponibles(props.evento) === 0,
    favorito: props.esFavorito,
  }"
  :data-evento-id="props.evento.id"
>
  <!-- … -->

  <button
    class="boton-favorito"
    type="button"
    :aria-pressed="props.esFavorito"
    @click="emit('favorito', props.evento.id)"
  >
    {{ props.esFavorito ? "★ En favoritos" : "☆ Añadir a favoritos" }}
  </button>
</article>
```

`aria-pressed` convierte el botón en un **interruptor** accesible: los lectores de pantalla anuncian si está activado o no. Vue escribe el atributo como `"true"` o `"false"`.

La tarjeta no decide nada: recibe si es favorita y comunica el clic. Quien guarda la lista de favoritos es `App.vue` (UP04, apartado 7.11).

En la plantilla de `App.vue`, añade el contador de favoritos justo después del párrafo del resumen:

```vue
<p id="contador-favoritos" class="contador-favoritos" aria-live="polite">
  {{ textoFavoritos }}
</p>
```

Y en `src/assets/main.css`:

```css
.boton-favorito {
  margin-top: 0.6rem;
  padding: 0.35rem 0.7rem;
  border: 1px solid #d9c3ad;
  border-radius: 999px;
  background-color: #ffffff;
  color: #7a3d10;
  font: inherit;
  font-size: 0.85rem;
  font-weight: 650;
  cursor: pointer;
}

.boton-favorito[aria-pressed="true"] {
  border-color: #d76a20;
  background-color: #d76a20;
  color: #ffffff;
}

.evento.favorito {
  box-shadow: 0 0 0 3px #f2b27a;
}

.contador-favoritos {
  margin: -0.5rem 0 1rem;
  font-weight: 650;
  color: #7a3d10;
}
```

### 9. Conectar el almacenamiento en `App.vue`

Importa las funciones del servicio y declara el **estado** de la aplicación. Se recupera una vez, al crear el componente, como valor inicial de cada referencia:

```ts
import { computed, ref, watch } from "vue";

import {
  guardarBusqueda,
  guardarEventos,
  guardarFavoritos,
  recuperarBusqueda,
  recuperarEventos,
  recuperarFavoritos,
} from "./services/almacenamiento";

const eventos = ref<IEvento[]>(/* TODO: recuperar, con eventosIniciales como predeterminados */);
const favoritos = ref<number[]>(/* TODO */);
const busquedaGuardada = /* TODO */;
```

Inicializa las referencias del buscador con la búsqueda recuperada:

```ts
const busqueda = ref(busquedaGuardada.texto);
const categoriaElegida = ref(busquedaGuardada.categoria);
const soloDisponibles = ref(busquedaGuardada.soloDisponibles);
const orden = ref<CriterioOrden>(busquedaGuardada.orden);
```

No hace falta restaurar los controles uno a uno: `v-model` los muestra con el valor inicial de sus referencias.

Se **guarda** cada vez que el estado cambia. Completa la función que cambia un favorito y la propiedad calculada del contador:

```ts
function cambiarFavorito(id: number): void {
  favoritos.value = /* TODO */;
  /* TODO: guardar los favoritos */;
}

const textoFavoritos = computed(() =>
  favoritos.value.length === 1
    ? "★ 1 favorito"
    : `★ ${favoritos.value.length} favoritos`
);
```

No hay que repintar nada: al asignar la lista nueva a `favoritos.value`, Vue actualiza el contador y las tarjetas.

La búsqueda cambia desde cuatro controles enlazados con `v-model`, así que no hay ningún manejador nuestro en el que guardarla. Vigila con `watch()` las referencias de las que depende (apartado 9.6) y guárdala en el callback:

```ts
watch([filtros, orden], () => {
  /* TODO: guardar la búsqueda (los filtros y el orden) */;
});
```

Para guardar la búsqueda, junta los filtros y el orden en un solo objeto con el operador de propagación: `{ ...filtros.value, orden: orden.value }`.

En la plantilla, pasa a cada tarjeta si es favorita y escucha su evento:

```vue
<EventoCard
  v-for="evento in eventosVisibles"
  :key="evento.id"
  :evento="evento"
  :resenas="resenasDeEvento(evento.id)"
  :es-favorito="favoritos.includes(evento.id)"
  @inscribir="gestionarInscripcion"
  @ver-resenas="abrirResenas"
  @favorito="cambiarFavorito"
/>
```

En la plantilla, las propiedades se escriben en *kebab-case*: `esFavorito` se enlaza como `:es-favorito`.

Por último, en `gestionarAltaEvento()`, crea la lista nueva de eventos y guárdala:

```ts
eventos.value = [...eventos.value, nuevoEvento];
/* TODO: guardar los eventos */;
```

!!! tip "`App.vue` no sabe nada de JSON ni de claves"

    Fíjate en que `App.vue` no contiene ni un `localStorage` ni un `JSON.stringify()`: solo llama a `guardarX()` y `recuperarX()`. Si algún día los datos se guardasen en un servidor, solo cambiaría `almacenamiento.ts`.

### 10. Pruebas que debes realizar

Abre las DevTools en la pestaña **Aplicación** › **Almacenamiento local** (en Firefox, **Almacenamiento**) para ver los datos mientras pruebas:

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Primera visita (borra antes el almacenamiento) | Ocho eventos y `★ 0 favoritos`. |
| Marcar Jazz al Port | El botón cambia a `★ En favoritos`, el contador a `★ 1 favorito` y aparece `festweb-favoritos` con el valor `[4]`. |
| Marcar Festival Mediterránea y recargar | Los dos siguen marcados y el contador indica `★ 2 favoritos`. |
| Buscar `festival`, ordenar por nombre y recargar | El buscador conserva el texto y el orden. En **Almacenamiento de sesión** aparece `festweb-busqueda`. |
| Abrir la página en una pestaña nueva | El buscador está vacío, pero los favoritos se conservan. |
| Dar de alta un evento y recargar | El evento sigue en el catálogo. |
| Escribir `{roto` como valor de `festweb-eventos` en las DevTools y recargar | La página muestra los ocho eventos iniciales, sin errores en la consola. |

Cuando todas las pruebas sean correctas, confirma los últimos cambios y finaliza la funcionalidad para integrarla en `develop`.

### 11. Resultado esperado

Al finalizar la actividad:

- `src/services/almacenamiento.ts` es el único módulo que accede a `localStorage` y `sessionStorage`, y sus claves no se exportan.
- Cada dato guardado tiene su pareja `guardarX()` / `recuperarX()`, y ninguna `recuperarX()` lanza errores con datos dañados.
- `App.vue` recupera el estado al crearse, como valor inicial de sus referencias, y lo guarda cada vez que cambia: desde `cambiarFavorito()`, desde el alta y con un `watch()` para la búsqueda.
- La rama `feature/a05-03-favoritos-persistencia` está integrada en `develop`.
- El informe del laboratorio y el archivo del proyecto actualizado están entregados en Aules.

### 12. Cierre de la actividad

Responde brevemente:

1. ¿Por qué los favoritos se guardan en `localStorage` y la búsqueda en `sessionStorage`? Pon un ejemplo de otro dato de FestWeb para cada uno.
2. ¿Qué ocurriría al recargar si `recuperarFavoritos()` no tuviera el bloque `try...catch` y alguien hubiera escrito `hola` en `festweb-favoritos`?
3. ¿Por qué `recuperarEventos()` devuelve una copia de los predeterminados y no el array original?
4. ¿Qué datos de FestWeb **no** deberían guardarse nunca en `localStorage`? ¿Por qué? (Apartado 9.8.)
5. ¿Por qué los favoritos se guardan desde `cambiarFavorito()` y la búsqueda con un `watch()`? ¿Podrías guardar también los favoritos con un `watch()`?

---

title: A05.02 · Buscador del catálogo

---

## A05.02. Buscador del catálogo

En esta actividad empezaremos migrando el formulario de alta a `v-model`, la forma habitual de trabajar con formularios en Vue. Después añadiremos a FestWeb un buscador: un campo de texto, un selector de categoría, un selector de orden y una casilla para ocultar los eventos agotados. Debajo, un resumen indicará cuántos eventos se muestran, cuántas entradas quedan y su precio medio.

Es la actividad de la **sesión 2** y pone en práctica los apartados 5 a 7: callbacks, arrays y procesamiento de colecciones con `map()`, `filter()`, `sort()`, `reduce()` y `Set`, y su conexión con la interfaz mediante `computed()` y `v-model`. Se realizará mediante **programación guiada** durante la sesión síncrona.

Toda la lógica del buscador irá en un módulo nuevo, `utils/colecciones.ts`, formado por **funciones puras**: reciben la lista de eventos y devuelven una lista o un dato nuevos, sin tocar la página ni depender de Vue. `App.vue` las utilizará dentro de propiedades calculadas. Las tarjetas seguirán utilizando tus funciones de formato de la A05.01.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 2 · Callbacks y colecciones (apartados 5 a 7) |
| Criterios | CE04-b, CE04-c, CE04-d, CE04-e, CE04-j |
| Duración | 2 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Vite, TypeScript, Git (Git Flow), DevTools y Laboratorio de colecciones |
| Punto de partida | Proyecto de la A05.01 y su archivo del proyecto |
| Resultado | Formulario de alta con `v-model`, módulo `colecciones.ts` y buscador funcionando en el catálogo |
| Entrega | Informe PDF del laboratorio y archivo del proyecto actualizado, en Aules |

### 2. Preparar el proyecto

Desde `develop`, inicia con Git Flow la funcionalidad `a05-02-buscador-catalogo` (rama `feature/a05-02-buscador-catalogo`). Confirma los cambios al terminar cada paso que modifique el proyecto.

Para que el buscador tenga algo que buscar, añade cinco eventos al array `eventos` de `App.vue`, a continuación de los tres que ya tienes. Reutilizan las imágenes existentes:

```ts
  {
    id: 4,
    nombre: "Jazz al Port",
    categoria: "Música",
    localidad: "València",
    fecha: "2027-07-10",
    imagen: "/imagenes/mediterranea.svg",
    textoAlternativo: "Concierto de jazz junto al puerto",
    destacado: false,
    precioEntrada: 22,
    aforoTotal: 800,
    entradasVendidas: 350,
  },
  {
    id: 5,
    nombre: "Gran Fondo Costa Blanca",
    categoria: "Deporte",
    localidad: "Dénia, Alicante",
    fecha: "2027-09-05",
    imagen: "/imagenes/medusa.svg",
    textoAlternativo: "Ciclistas en la salida del Gran Fondo",
    destacado: false,
    precioEntrada: 40,
    aforoTotal: 1500,
    entradasVendidas: 1500,
  },
  {
    id: 6,
    nombre: "Jornadas Web Valencia",
    categoria: "Tecnología",
    localidad: "València",
    fecha: "2027-10-02",
    imagen: "/imagenes/medusa.svg",
    textoAlternativo: "Auditorio de las Jornadas Web",
    destacado: true,
    precioEntrada: 15,
    aforoTotal: 300,
    entradasVendidas: 120,
  },
  {
    id: 7,
    nombre: "Teatre al Carrer",
    categoria: "Teatro",
    localidad: "Alcoi, Alicante",
    fecha: "2027-07-24",
    imagen: "/imagenes/teatro.svg",
    textoAlternativo: "Actores en una plaza de Alcoi",
    destacado: false,
    precioEntrada: 0,
    aforoTotal: 600,
    entradasVendidas: 150,
  },
  {
    id: 8,
    nombre: "Carrera Nocturna del Turia",
    categoria: "Deporte",
    localidad: "València",
    fecha: "2027-11-13",
    imagen: "/imagenes/mediterranea.svg",
    textoAlternativo: "Corredores de noche en el jardín del Turia",
    destacado: false,
    precioEntrada: 12,
    aforoTotal: 3000,
    entradasVendidas: 2990,
  },
```

Inicia el servidor con `npm run dev` y comprueba que aparecen las ocho tarjetas, con los precios y la disponibilidad formateados por tus funciones.

### 3. Migrar el formulario a `v-model`

En la A04.05 trasladamos el formulario de alta tal cual: obtenemos sus campos con referencias de plantilla dentro de `onMounted()`, les registramos las validaciones con `addEventListener()` y leemos los datos con `FormData`. Funciona, pero es el código de la A04.04 dentro de un componente. Ahora lo escribiremos **a la manera de Vue** (apartado 7.11): cada campo enlazado con el estado mediante `v-model`, las validaciones como propiedades calculadas y el envío con `@submit.prevent`.

**1. Eliminar el código de la A04.05.** En `App.vue`, borra:

- Las referencias de plantilla (`refFormulario`, `refNombre`…) y la importación de `useTemplateRef` y `onMounted`.
- Todo el bloque `onMounted(() => { … })`.
- Los atributos `ref="…"` de la plantilla del formulario.

`resultadoFormulario` se conserva: es estado y se sigue mostrando con `{{ }}`.

El formulario de las reseñas de la A04.06 se queda como está, dentro de `PanelResenas.vue`: la migración afecta solo al formulario de alta de `App.vue`. Al terminar, `App.vue` ya no usa `onMounted()`, pero `PanelResenas.vue` sí, porque necesita el `<dialog>` para abrirlo con `showModal()`.

**2. El estado del formulario.** Declara una interfaz con los datos del formulario, una función que devuelve el formulario vacío y la referencia que los guarda:

```ts
interface DatosFormulario {
  nombre: string;
  categoria: string;
  localidad: string;
  fecha: string;
  precio: number;
  aforo: number;
  destacado: boolean;
}

const crearFormularioVacio = (): DatosFormulario => ({
  nombre: "",
  categoria: "",
  localidad: "",
  fecha: "",
  precio: 0,
  aforo: 0,
  destacado: false,
});

const datosFormulario = ref<DatosFormulario>(crearFormularioVacio());
const intentoEnvio = ref(false);
const hoy = new Date().toLocaleDateString("sv-SE");
```

`intentoEnvio` indica si ya se ha intentado enviar: los mensajes de error solo se muestran a partir de ese momento, como hacía `reportValidity()`.

**3. Las validaciones.** Sustituye las funciones `validarX()` por una propiedad calculada que devuelve el mensaje de error de cada campo, o una cadena vacía si es correcto:

```ts
const errores = computed(() => {
  const datos = datosFormulario.value;

  return {
    nombre:
      datos.nombre.trim().length < 3
        ? "El nombre debe tener al menos 3 caracteres."
        : "",
    categoria: datos.categoria === "" ? "Selecciona una categoría." : "",
    localidad: /* TODO: como el nombre */,
    fecha: /* TODO: vacía o anterior a hoy, como en la A04.04 */,
    precio:
      !Number.isFinite(datos.precio) || datos.precio < 0
        ? "El precio no puede ser negativo."
        : "",
    aforo:
      !Number.isInteger(datos.aforo) || datos.aforo < 1
        ? "El aforo debe ser un número entero mayor que 0."
        : "",
  };
});

const formularioValido = computed(() =>
  Object.values(errores.value).every((error) => error === "")
);
```

`Object.values()` devuelve un array con los seis mensajes (apartado 2.5), y `every()` comprueba que todos estén vacíos. Si un campo numérico se deja en blanco, `v-model.number` guarda una cadena vacía: por eso se comprueba con `Number.isFinite()` y `Number.isInteger()`, que solo aceptan números.

**4. La plantilla.** Enlaza cada control con su dato mediante `v-model` (con `.number` en los numéricos), muestra el error de cada campo debajo de él y gestiona el envío con `@submit.prevent`. Así quedan el formulario y los dos primeros campos:

```vue
<form
  id="formulario-evento"
  novalidate
  @submit.prevent="gestionarAltaEvento"
>
  <div class="campo">
    <label for="nombre">Nombre</label>

    <input
      id="nombre"
      v-model="datosFormulario.nombre"
      name="nombre"
      type="text"
      maxlength="60"
    />

    <p v-if="intentoEnvio && errores.nombre" class="error-campo">
      {{ errores.nombre }}
    </p>
  </div>

  <div class="campo">
    <label for="categoria">Categoría</label>

    <select
      id="categoria"
      v-model="datosFormulario.categoria"
      name="categoria"
    >
      <!-- … las mismas opciones … -->
    </select>

    <p v-if="intentoEnvio && errores.categoria" class="error-campo">
      {{ errores.categoria }}
    </p>
  </div>

  <!-- TODO: localidad, fecha, precio y aforo, con su v-model y su error. -->

  <label class="campo-check">
    <input
      id="destacado"
      v-model="datosFormulario.destacado"
      name="destacado"
      type="checkbox"
    />
    Evento destacado
  </label>

  <button class="boton-formulario" type="submit">
    Añadir evento
  </button>
</form>
```

Ten en cuenta que:

- El campo de fecha recibe su mínimo con `:min="hoy"`: ya no se asigna desde el código.
- Los campos de precio y aforo usan `v-model.number` y conservan sus atributos `type="number"`, `min` y `step`.
- Sobran los atributos `required` y `minlength`: con `novalidate`, el navegador no los comprueba, y las reglas ya están en `errores`.

**5. El envío.** Escribe el manejador. Ya no recibe el evento ni llama a `preventDefault()`: de eso se encarga `.prevent`.

```ts
function gestionarAltaEvento(): void {
  intentoEnvio.value = true;

  if (!formularioValido.value) {
    resultadoFormulario.value = "";
    return;
  }

  const datos = datosFormulario.value;
  const nombre = datos.nombre.trim();

  const nuevoEvento: IEvento = {
    id: Date.now(),
    nombre,
    // TODO: el resto de propiedades, a partir de «datos».
  };

  eventos.value.push(nuevoEvento);
  resultadoFormulario.value =
    `El evento "${nuevoEvento.nombre}" se ha añadido correctamente.`;

  datosFormulario.value = crearFormularioVacio();
  intentoEnvio.value = false;
}
```

Para vaciar el formulario basta con asignar un formulario vacío al estado: `v-model` actualiza los controles. Compara este manejador con el de la A04.04: no hay `FormData`, ni `String(…)`, ni `Number(…)`, ni `reset()`.

**6. Los estilos.** Añade a `src/assets/main.css` el estilo de los mensajes de error:

```css
.error-campo {
  margin: 0.25rem 0 0;
  font-size: 0.85rem;
  color: #a52a2a;
}
```

Comprueba que el formulario funciona igual que antes: al enviarlo vacío aparecen los mensajes, cada mensaje desaparece al corregir su campo y un alta correcta añade la tarjeta y vacía el formulario. Confirma los cambios antes de seguir.

### 4. Ensayar en el laboratorio de colecciones

[Abrir el laboratorio en una pestaña nueva](../assets/up05/laboratorio-colecciones.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up05/laboratorio-colecciones.html"
        title="Laboratorio de colecciones: buscador del catálogo"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

Lo primero que te pedirá el laboratorio es el **punto de partida**, es decir, de dónde salen las funciones de la A05.01 que utilizan las tarjetas:

| Opción { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Cuándo utilizarla { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Desde este navegador | Hiciste la A05.01 en este mismo navegador. Es la opción habitual. |
| Desde el archivo del proyecto | Has cambiado de ordenador o de navegador: carga tu `FestWeb_UP05_Nombre_Apellido.json`. |
| Versión del profesorado | No hiciste la A05.01 o has perdido el archivo. Se usan las funciones de referencia y el informe lo indica. |

Después, el laboratorio tiene cinco bloques, que coinciden con los apartados siguientes de la actividad:

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Categorías | Escribir el cuerpo de `obtenerCategorias()`. |
| 2. Filtros | Escribir el cuerpo de `filtrarEventos()`. |
| 3. Orden | Escribir el cuerpo de `ordenarEventos()`. |
| 4. Resumen | Escribir el cuerpo de `calcularResumen()`. |
| 5. Integración | Conectar las funciones con el buscador de `App.vue`, responder a cuatro preguntas sobre callbacks y ejecutar las pruebas del paso 11. |

Las pruebas utilizan los mismos ocho eventos del paso 2. Despliega «Los ocho eventos de prueba» en cualquier bloque para consultarlos. El funcionamiento es el de la A05.01: tabla de llamadas, página regenerada con tu código, **Ctrl + Intro** para ejecutar y una pista tras dos intentos.

Cuando termines, descarga desde la pestaña **Informe** el PDF (`A05.02_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto (`FestWeb_UP05_Nombre_Apellido.json`), que ahora contiene tus funciones de las dos actividades. Sube los dos a Aules.

### 5. Crear el módulo de colecciones

Crea `src/utils/colecciones.ts` con los tipos que describen el buscador y la estructura de las funciones:

```ts
import type { IEvento } from "../domain/IEvento";
import { calcularDisponibles } from "./formato";

export interface FiltrosCatalogo {
  texto: string;            // se busca en el nombre y en la localidad
  categoria: string;        // "" = todas
  soloDisponibles: boolean; // true = fuera los agotados
}

export type CriterioOrden = "fecha" | "precio-asc" | "precio-desc" | "nombre";

export interface ResumenCatalogo {
  total: number;       // número de eventos
  entradas: number;    // entradas disponibles entre todos
  precioMedio: number; // 0 si no hay eventos
}

export const obtenerCategorias = (eventos: readonly IEvento[]): string[] => {
  /* TODO */
};

export const filtrarEventos = (
  eventos: readonly IEvento[],
  filtros: FiltrosCatalogo
): IEvento[] => {
  /* TODO */
};

export const ordenarEventos = (
  eventos: readonly IEvento[],
  criterio: CriterioOrden
): IEvento[] => {
  /* TODO */
};

export const calcularResumen = (eventos: readonly IEvento[]): ResumenCatalogo => {
  /* TODO */
};
```

`readonly IEvento[]` indica que la función **no modificará** el array recibido (apartado 6.8): si intentas llamar a `sort()` o `push()` sobre él, TypeScript lo marcará como error.

Completa `obtenerCategorias()`. Debe devolver cada categoría una sola vez, ordenadas alfabéticamente:

```ts
obtenerCategorias(eventos);
// ["Deporte", "Música", "Música electrónica", "Teatro", "Tecnología"]
```

Encadena `map()` para quedarte con las categorías, `new Set()` para quitar las repetidas (apartado 6.9) y `sort()` con `localeCompare(…, "es")`, que ordena las vocales acentuadas como el español (apartado 7.7).

### 6. Filtrar los eventos

Completa `filtrarEventos()`. Un evento pasa el filtro si cumple **las tres** condiciones:

| Condición { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Se cumple cuando… { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Texto | El nombre **o** la localidad contienen el texto buscado, sin distinguir mayúsculas ni espacios en los extremos. |
| Categoría | El filtro está vacío (`""`, «Todas») **o** la categoría coincide exactamente. |
| Disponibilidad | La casilla no está marcada **o** `calcularDisponibles(evento) > 0`. |

```ts
filtrarEventos(eventos, { texto: "  CULLERA ", categoria: "", soloDisponibles: false });
// [Medusa Festival]

filtrarEventos(eventos, { texto: "", categoria: "Música", soloDisponibles: false });
// [Festival Mediterránea, Jazz al Port]: «Música electrónica» no es «Música».
```

Dentro del callback de `filter()`, calcula un booleano para cada condición con un nombre que se explique solo (`coincideTexto`, `coincideCategoria`, `coincideDisponibilidad`) y devuelve los tres unidos con `&&`.

### 7. Ordenar los eventos

Completa `ordenarEventos()`:

| Criterio { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Orden { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `"precio-asc"` | Del precio más bajo al más alto. |
| `"precio-desc"` | Del precio más alto al más bajo. |
| `"nombre"` | Alfabético, con `localeCompare(…, "es")`. |
| `"fecha"` | De la fecha más próxima a la más lejana. |

!!! warning "`sort()` modifica el array"

    `sort()` ordena el propio array sobre el que se llama. Si ordenas directamente `eventos`, cambias el orden del catálogo para toda la aplicación. Ordena siempre una copia: `const copia = [...eventos];`.

Las fechas en formato `AAAA-MM-DD` se ordenan correctamente como texto: `a.fecha.localeCompare(b.fecha)`. Es otra ventaja de la decisión que tomamos en la A05.01.

### 8. Calcular el resumen

Completa `calcularResumen()`:

- `total`: el número de eventos de la lista.
- `entradas`: la suma de las entradas disponibles, con `reduce()` y `calcularDisponibles()`.
- `precioMedio`: la media de `precioEntrada`. Con la lista vacía, `0`: dividir entre cero daría `NaN`.

```ts
calcularResumen(eventos);
// { total: 8, entradas: 2920, precioMedio: 21.7375 }

calcularResumen([]);
// { total: 0, entradas: 0, precioMedio: 0 }
```

Recuerda indicar siempre el valor inicial de `reduce()` (apartado 7.6).

### 9. Añadir el buscador a la plantilla

En la plantilla de `App.vue`, dentro de la sección de eventos, añade el buscador y el párrafo del resumen justo **antes** de `<div id="catalogo">`:

```vue
<div class="buscador" role="search" aria-label="Buscar eventos">
  <div class="buscador__campo buscador__texto">
    <label for="busqueda">Buscar</label>
    <input
      id="busqueda"
      v-model="busqueda"
      type="search"
      placeholder="Nombre o localidad"
      autocomplete="off"
    />
  </div>

  <div class="buscador__campo">
    <label for="filtro-categoria">Categoría</label>
    <select id="filtro-categoria" v-model="categoriaElegida">
      <option value="">Todas</option>
      <option
        v-for="categoria in categorias"
        :key="categoria"
        :value="categoria"
      >
        {{ categoria }}
      </option>
    </select>
  </div>

  <div class="buscador__campo">
    <label for="orden">Ordenar por</label>
    <select id="orden" v-model="orden">
      <option value="fecha">Fecha</option>
      <option value="precio-asc">Precio: de menor a mayor</option>
      <option value="precio-desc">Precio: de mayor a menor</option>
      <option value="nombre">Nombre</option>
    </select>
  </div>

  <label class="buscador__check">
    <input id="solo-disponibles" v-model="soloDisponibles" type="checkbox" />
    Solo con entradas
  </label>
</div>

<p id="resumen-catalogo" class="resumen-catalogo" aria-live="polite">
  {{ textoResumen }}
</p>
```

Las categorías del selector no se escriben en la plantilla: las genera `obtenerCategorias()` a partir de los eventos, así que cualquier categoría nueva aparecerá sola. El atributo `aria-live` hace que los lectores de pantalla anuncien el resumen cada vez que cambia.

Añade los estilos a `src/assets/main.css`:

```css
.buscador {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1rem;
  align-items: flex-end;
  margin-bottom: 1rem;
  padding: 1rem;
  border: 1px solid #ecd9c5;
  border-radius: 12px;
  background-color: #ffffff;
}

.buscador__campo {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.85rem;
  font-weight: 650;
}

.buscador__campo input,
.buscador__campo select {
  min-width: 10rem;
  padding: 0.45rem 0.6rem;
  border: 1px solid #d9c3ad;
  border-radius: 8px;
  font: inherit;
  font-weight: 400;
}

.buscador__texto {
  flex: 1 1 14rem;
}

.buscador__check {
  display: flex;
  gap: 0.4rem;
  align-items: center;
  padding-bottom: 0.55rem;
}

.resumen-catalogo {
  margin-bottom: 1rem;
  font-weight: 650;
  color: #7a3d10;
}
```

### 10. Conectar el buscador en `App.vue`

Importa las funciones y los tipos, y declara el estado del buscador: una referencia por control, con el mismo nombre que su `v-model`.

```ts
import { computed, ref } from "vue";

import {
  calcularResumen,
  filtrarEventos,
  obtenerCategorias,
  ordenarEventos,
} from "./utils/colecciones";
import type { CriterioOrden, FiltrosCatalogo } from "./utils/colecciones";

const busqueda = ref("");
const categoriaElegida = ref("");
const soloDisponibles = ref(false);
const orden = ref<CriterioOrden>("fecha");

const filtros = computed<FiltrosCatalogo>(() => ({
  texto: busqueda.value,
  categoria: categoriaElegida.value,
  soloDisponibles: soloDisponibles.value,
}));
```

`filtros` reúne los tres controles en el objeto que espera `filtrarEventos()`. Las funciones de `colecciones.ts` reciben los valores como parámetros y no saben nada de las referencias: por eso se pueden probar sin la página.

Completa ahora las tres propiedades calculadas que conectan todo. Son las mismas que has completado en el bloque 5 del laboratorio:

```ts
const categorias = computed(() => /* TODO */);

const eventosVisibles = computed(() =>
  /* TODO: filtrar y después ordenar */
);

const textoResumen = computed(() => {
  const lista = eventosVisibles.value;

  if (lista.length === 0) {
    return "No hay eventos que coincidan con la búsqueda.";
  }

  const datos = /* TODO */;
  const palabra = datos.total === 1 ? "evento" : "eventos";

  return `${datos.total} ${palabra} · ${datos.entradas} entradas disponibles · precio medio ${formatearPrecio(datos.precioMedio)}`;
});
```

Por último, haz que el catálogo muestre la lista calculada en lugar de todos los eventos:

```vue
<EventoCard
  v-for="evento in /* TODO */"
  :key="evento.id"
  :evento="evento"
  :resenas="resenasDeEvento(evento.id)"
  @inscribir="gestionarInscripcion"
  @ver-resenas="abrirResenas"
/>
```

!!! warning "`.value` en el código, no en la plantilla"

    Dentro de `<script setup>`, las referencias y las propiedades calculadas se leen con `.value`: `eventos.value`, `filtros.value`. En la plantilla, Vue las desenvuelve: `v-model="busqueda"`, `v-for="evento in eventosVisibles"`. Si escribes `.value` en la plantilla, el enlace no funcionará (apartado 7.11).

No hay ningún `addEventListener()` ni ninguna función que «aplique los filtros»: cuando cambia un control, `v-model` actualiza su referencia, Vue recalcula las propiedades calculadas que dependen de ella y vuelve a mostrar el catálogo y el resumen.

Fíjate también en el formulario de alta: no tienes que cambiar nada. Al añadir el evento a `eventos.value`, `categorias`, `eventosVisibles` y `textoResumen` se recalculan solas, así que el evento nuevo respeta los filtros y el orden, y su categoría aparece en el selector.

### 11. Pruebas que debes realizar

Comprueba en el navegador que:

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Enviar el formulario de alta vacío | Aparece un mensaje de error bajo cada campo obligatorio y no se añade ningún evento. |
| Cargar la página | Ocho eventos ordenados por fecha (Jazz al Port primero) y el resumen `8 eventos · 2920 entradas disponibles · precio medio 21,74 €`. |
| Desplegar el selector de categoría | `Todas`, `Deporte`, `Música`, `Música electrónica`, `Teatro` y `Tecnología`. |
| Escribir `festival` | Festival Mediterránea y Medusa Festival. |
| Categoría `Deporte` | Gran Fondo Costa Blanca y Carrera Nocturna del Turia, con el resumen `2 eventos · 10 entradas disponibles · precio medio 26,00 €`. |
| Marcar «Solo con entradas» y ordenar por precio de menor a mayor | Teatre al Carrer, Carrera Nocturna del Turia, Jornadas Web Valencia, Jazz al Port, Festival Mediterránea y Medusa Festival. |
| Escribir `zzz` | Ninguna tarjeta y el mensaje `No hay eventos que coincidan con la búsqueda.` |
| Dar de alta un evento gratuito para dentro de un mes | Aparece el primero, el resumen pasa a nueve eventos y el formulario se vacía. |
| Pulsar **Inscribirme** en la primera tarjeta | El mensaje muestra `Inscripción solicitada: Jazz al Port · 10/07/2027 · València · 22,00 €`. |
| `npm run type-check` | Termina sin errores. |

Cuando todas las pruebas sean correctas, confirma los últimos cambios y finaliza la funcionalidad para integrarla en `develop`.

### 12. Resultado esperado

Al finalizar la actividad:

- El formulario de alta utiliza `v-model`, valida con una propiedad calculada y ya no contiene `onMounted()`, `FormData` ni referencias de plantilla. Las reseñas de la A04.06 siguen funcionando.
- `src/utils/colecciones.ts` contiene cuatro funciones puras exportadas y los tipos `FiltrosCatalogo`, `CriterioOrden` y `ResumenCatalogo`.
- Ninguna función de `colecciones.ts` modifica el array recibido, accede al documento o depende de Vue.
- El catálogo muestra siempre `eventosVisibles`, una propiedad calculada que se actualiza sola al cambiar cualquier control y al dar de alta un evento.
- La rama `feature/a05-02-buscador-catalogo` está integrada en `develop`.
- El informe del laboratorio y el archivo del proyecto actualizado están entregados en Aules.

### 13. Cierre de la actividad

Responde brevemente:

1. ¿Por qué `ordenarEventos()` trabaja sobre una copia del array? ¿Qué pasaría en el catálogo si no lo hiciera?
2. En `eventosVisibles`, ¿se obtiene el mismo resultado si primero se ordena y después se filtra? ¿Cuál de los dos órdenes es más eficiente y por qué?
3. ¿Qué diferencia hay entre el callback de `filter()` y el de `computed()` en cuanto al momento en que se ejecutan?
4. ¿Por qué `calcularResumen()` comprueba si la lista está vacía antes de calcular la media?
5. ¿Qué ventajas tiene el formulario con `v-model` frente a la versión con `onMounted()` de la A04.05? ¿En qué caso seguiría siendo útil una referencia de plantilla?

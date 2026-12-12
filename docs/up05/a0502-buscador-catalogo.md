---

title: A05.02 · Buscador del catálogo

---

## A05.02. Buscador del catálogo

En esta actividad añadiremos a FestWeb un buscador: un campo de texto, un selector de categoría, un selector de orden y una casilla para ocultar los eventos agotados. Debajo, un resumen indicará cuántos eventos se muestran, cuántas entradas quedan y su precio medio.

Es la actividad de la **sesión 2** y pone en práctica los apartados 5 a 7: callbacks, arrays y procesamiento de colecciones con `map()`, `filter()`, `sort()`, `reduce()` y `Set`. Se realizará mediante **programación guiada** durante la sesión síncrona.

Toda la lógica del buscador irá en un módulo nuevo, `utils/colecciones.ts`, formado por **funciones puras**: reciben la lista de eventos y devuelven una lista o un dato nuevos, sin tocar la página. Las tarjetas seguirán utilizando tus funciones de formato de la A05.01.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 2 · Callbacks y colecciones (apartados 5 a 7) |
| Criterios | CE04-b, CE04-c, CE04-d, CE04-j |
| Duración | 1,5 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vite, TypeScript, Git (Git Flow), DevTools y Laboratorio de colecciones |
| Punto de partida | Proyecto de la A05.01 y su archivo del proyecto |
| Resultado | Módulo `colecciones.ts` y buscador funcionando en el catálogo |
| Entrega | Informe PDF del laboratorio y archivo del proyecto actualizado, en Aules |

### 2. Preparar el proyecto

Desde `develop`, inicia con Git Flow la funcionalidad `a05-02-buscador-catalogo` (rama `feature/a05-02-buscador-catalogo`). Confirma los cambios al terminar cada paso que modifique el proyecto.

Para que el buscador tenga algo que buscar, añade cinco eventos al array `eventos` de `main.ts`, a continuación de los tres que ya tienes. Reutilizan las imágenes existentes:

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

### 3. Ensayar en el laboratorio de colecciones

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
| 5. Integración | Conectar las funciones con el buscador, responder a cuatro preguntas sobre callbacks y ejecutar las pruebas del paso 10. |

Las pruebas utilizan los mismos ocho eventos del paso 2. Despliega «Los ocho eventos de prueba» en cualquier bloque para consultarlos. El funcionamiento es el de la A05.01: tabla de llamadas, página regenerada con tu código, **Ctrl + Intro** para ejecutar y una pista tras dos intentos.

Cuando termines, descarga desde la pestaña **Informe** el PDF (`A05.02_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto (`FestWeb_UP05_Nombre_Apellido.json`), que ahora contiene tus funciones de las dos actividades. Sube los dos a Aules.

### 4. Crear el módulo de colecciones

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

### 5. Filtrar los eventos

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

### 6. Ordenar los eventos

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

### 7. Calcular el resumen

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

### 8. Añadir el buscador a la página

En `index.html`, dentro de la sección de eventos, añade el buscador y el párrafo del resumen justo **antes** de `<div id="catalogo">`:

```html
<div class="buscador" role="search" aria-label="Buscar eventos">
  <div class="buscador__campo buscador__texto">
    <label for="busqueda">Buscar</label>
    <input id="busqueda" type="search" placeholder="Nombre o localidad" autocomplete="off" />
  </div>

  <div class="buscador__campo">
    <label for="filtro-categoria">Categoría</label>
    <select id="filtro-categoria">
      <option value="">Todas</option>
    </select>
  </div>

  <div class="buscador__campo">
    <label for="orden">Ordenar por</label>
    <select id="orden">
      <option value="fecha">Fecha</option>
      <option value="precio-asc">Precio: de menor a mayor</option>
      <option value="precio-desc">Precio: de mayor a menor</option>
      <option value="nombre">Nombre</option>
    </select>
  </div>

  <label class="buscador__check">
    <input id="solo-disponibles" type="checkbox" />
    Solo con entradas
  </label>
</div>

<p id="resumen-catalogo" class="resumen-catalogo" aria-live="polite"></p>
```

Las categorías del selector no se escriben en el HTML: las genera `obtenerCategorias()` a partir de los eventos, así que cualquier categoría nueva aparecerá sola. El atributo `aria-live` hace que los lectores de pantalla anuncien el resumen cada vez que cambia.

Añade los estilos a `style.css`:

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

### 9. Conectar el buscador en `main.ts`

Importa las funciones y obtén los controles del buscador:

```ts
import {
  calcularResumen,
  filtrarEventos,
  obtenerCategorias,
  ordenarEventos,
} from "./utils/colecciones";
import type { CriterioOrden, FiltrosCatalogo } from "./utils/colecciones";

// obtenerElemento() es la función de la A04.03: nunca devuelve null.
const campoBusqueda = obtenerElemento<HTMLInputElement>("#busqueda");
const selectorCategoria = obtenerElemento<HTMLSelectElement>("#filtro-categoria");
const selectorOrden = obtenerElemento<HTMLSelectElement>("#orden");
const casillaDisponibles = obtenerElemento<HTMLInputElement>("#solo-disponibles");
const resumen = obtenerElemento<HTMLParagraphElement>("#resumen-catalogo");

const leerFiltros = (): FiltrosCatalogo => ({
  texto: campoBusqueda.value,
  categoria: selectorCategoria.value,
  soloDisponibles: casillaDisponibles.checked,
});

const leerOrden = (): CriterioOrden => selectorOrden.value as CriterioOrden;
```

`leerFiltros()` y `leerOrden()` son las únicas funciones que leen los controles. Las de `colecciones.ts` reciben los valores como parámetros, y por eso se pueden probar sin la página.

Completa ahora las tres funciones que conectan todo. Son las mismas que has completado en el bloque 5 del laboratorio:

```ts
function rellenarCategorias(): void {
  const categorias = /* TODO */;
  const actual = selectorCategoria.value;

  selectorCategoria.replaceChildren(
    new Option("Todas", ""),
    ...categorias.map((categoria) => new Option(categoria, categoria))
  );
  selectorCategoria.value = categorias.includes(actual) ? actual : "";
}

function aplicarFiltros(): void {
  const filtros = leerFiltros();
  const orden = leerOrden();
  const lista = /* TODO: filtrar y después ordenar */;

  catalogo.replaceChildren(.../* TODO: una tarjeta por evento */);
  pintarResumen(lista);
}

function pintarResumen(lista: IEvento[]): void {
  if (lista.length === 0) {
    resumen.textContent = "No hay eventos que coincidan con la búsqueda.";
    return;
  }

  const datos = /* TODO */;
  const palabra = datos.total === 1 ? "evento" : "eventos";
  resumen.textContent = `${datos.total} ${palabra} · ${datos.entradas} entradas disponibles · precio medio ${formatearPrecio(datos.precioMedio)}`;
}
```

`replaceChildren()` sustituye de una vez todo el contenido del catálogo por las tarjetas nuevas (apartado 7.10). Sustituye también el `forEach` que pintaba el catálogo al cargar la página.

Por último, registra los manejadores y pinta el estado inicial:

```ts
campoBusqueda.addEventListener("input", aplicarFiltros);
selectorCategoria.addEventListener("change", aplicarFiltros);
selectorOrden.addEventListener("change", aplicarFiltros);
casillaDisponibles.addEventListener("change", aplicarFiltros);

rellenarCategorias();
aplicarFiltros();
```

!!! warning "Sin paréntesis"

    `addEventListener("input", aplicarFiltros)` **entrega** la función al navegador para que la llame en cada pulsación: es un callback asíncrono (apartado 5.6). Con `aplicarFiltros()` la ejecutarías una sola vez, ahora, y registrarías su resultado, `undefined`.

En el manejador del formulario de alta, sustituye la línea que añadía la tarjeta nueva al catálogo por estas dos, para que el evento nuevo respete los filtros y el orden y su categoría aparezca en el selector:

```ts
rellenarCategorias();
aplicarFiltros();
```

### 10. Pruebas que debes realizar

Comprueba en el navegador que:

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Cargar la página | Ocho eventos ordenados por fecha (Jazz al Port primero) y el resumen `8 eventos · 2920 entradas disponibles · precio medio 21,74 €`. |
| Desplegar el selector de categoría | `Todas`, `Deporte`, `Música`, `Música electrónica`, `Teatro` y `Tecnología`. |
| Escribir `festival` | Festival Mediterránea y Medusa Festival. |
| Categoría `Deporte` | Gran Fondo Costa Blanca y Carrera Nocturna del Turia, con el resumen `2 eventos · 10 entradas disponibles · precio medio 26,00 €`. |
| Marcar «Solo con entradas» y ordenar por precio de menor a mayor | Teatre al Carrer, Carrera Nocturna del Turia, Jornadas Web Valencia, Jazz al Port, Festival Mediterránea y Medusa Festival. |
| Escribir `zzz` | Ninguna tarjeta y el mensaje `No hay eventos que coincidan con la búsqueda.` |
| Dar de alta un evento gratuito para dentro de un mes | Aparece el primero y el resumen pasa a nueve eventos. |

Cuando todas las pruebas sean correctas, confirma los últimos cambios y finaliza la funcionalidad para integrarla en `develop`.

### 11. Resultado esperado

Al finalizar la actividad:

- `src/utils/colecciones.ts` contiene cuatro funciones puras exportadas y los tipos `FiltrosCatalogo`, `CriterioOrden` y `ResumenCatalogo`.
- Ninguna función de `colecciones.ts` modifica el array recibido ni accede al documento.
- El catálogo se pinta siempre desde `aplicarFiltros()`, que se ejecuta al cargar, al cambiar cualquier control y al dar de alta un evento.
- La rama `feature/a05-02-buscador-catalogo` está integrada en `develop`.
- El informe del laboratorio y el archivo del proyecto actualizado están entregados en Aules.

### 12. Cierre de la actividad

Responde brevemente:

1. ¿Por qué `ordenarEventos()` trabaja sobre una copia del array? ¿Qué pasaría en el catálogo si no lo hiciera?
2. En `aplicarFiltros()`, ¿se obtiene el mismo resultado si primero se ordena y después se filtra? ¿Cuál de los dos órdenes es más eficiente y por qué?
3. ¿Qué diferencia hay entre el callback de `filter()` y el de `addEventListener()` en cuanto al momento en que se ejecutan?
4. ¿Por qué `calcularResumen()` comprueba si la lista está vacía antes de calcular la media?

---

title: A05.01 · Utilidades de formato

---

## A05.01. Utilidades de formato

En esta actividad crearemos el primer módulo de utilidades de FestWeb: un conjunto de funciones que dan formato a las fechas, los precios y la disponibilidad de entradas. Las tarjetas del catálogo dejarán de mostrar los datos tal y como están guardados y pasarán a mostrarlos preparados para la persona usuaria.

Es la actividad de la **sesión 1** y pone en práctica los apartados 2 a 4: objetos predefinidos, funciones, parámetros con valores por defecto, retorno anticipado y funciones flecha. Se realizará mediante **programación guiada** durante la sesión síncrona.

Antes de escribir el código en el proyecto, ensayaremos cada función en el **Laboratorio de funciones**, que la prueba con distintos datos, muestra el resultado en las tarjetas de FestWeb y genera un informe en PDF.

!!! info "Primera actividad de la cadena"

    Las cuatro actividades de la unidad construyen el mismo proyecto. Las funciones que escribas hoy se reutilizarán en el buscador de la A05.02, en los favoritos de la A05.03 y en las pruebas de aceptación de la A05.04, también dentro de los laboratorios. Por eso, al terminar, descargarás además el **archivo del proyecto**.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 1 · Objetos y funciones (apartados 2 a 4) |
| Criterios | CE03-a, CE04-a, CE04-b |
| Duración | 1 hora |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Vite, TypeScript, Git (Git Flow), DevTools y Laboratorio de funciones |
| Punto de partida | Proyecto `festweb-vue` con la versión `v0.4.0` de la A04.06 (apartado 1.5 de la unidad) |
| Resultado | Módulo `formato.ts` utilizado por `EventoCard.vue` y `App.vue` |
| Entrega | Informe PDF del laboratorio y archivo del proyecto `FestWeb_UP05_Nombre_Apellido.json`, en Aules |

### 2. Preparar el proyecto

En el repositorio `festweb-vue`, desde `develop`, inicia con Git Flow la funcionalidad `a05-01-utilidades-formato` (rama `feature/a05-01-utilidades-formato`). Confirma los cambios al terminar cada paso que modifique el proyecto.

Inicia el servidor:

```bash
npm run dev
```

Comprueba que el catálogo se genera, que el botón **Inscribirme** muestra su mensaje y que el formulario de alta continúa funcionando.

### 3. Ampliar la interfaz `IEvento`

Para gestionar la venta de entradas, cada evento necesita conocer su precio, su aforo y las entradas vendidas. Añade estas propiedades a `src/domain/IEvento.ts`:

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
  precioEntrada: number;
  aforoTotal: number;
  entradasVendidas: number;
}
```

A partir de ahora, la propiedad `fecha` guardará siempre el formato `AAAA-MM-DD`, el mismo que devuelve el campo de tipo `date` del formulario. La conversión a `dd/mm/aaaa` se hará únicamente al mostrar la tarjeta.

!!! nota "Separar el dato de su presentación"

    En la A04.04 convertíamos la fecha al construir el objeto. Si guardamos el dato en un formato estándar y lo transformamos solo al mostrarlo, podremos ordenar los eventos por fecha, guardarlos o cambiar su presentación sin modificar los datos.

Actualiza los eventos de `App.vue`. TypeScript marcará como error cada objeto al que le falten las nuevas propiedades:

```ts
const eventos = ref<IEvento[]>([
  {
    id: 1,
    nombre: "Festival Mediterránea",
    categoria: "Música",
    localidad: "Gandia, Valencia",
    fecha: "2027-08-14",
    imagen: "/imagenes/mediterranea.svg",
    textoAlternativo: "Escenario del Festival Mediterránea",
    destacado: true,
    precioEntrada: 35,
    aforoTotal: 5000,
    entradasVendidas: 3200,
  },
  {
    id: 2,
    nombre: "Medusa Festival",
    categoria: "Música electrónica",
    localidad: "Cullera, Valencia",
    fecha: "2027-08-16",
    imagen: "/imagenes/medusa.svg",
    textoAlternativo: "Escenario del Medusa Festival",
    destacado: false,
    precioEntrada: 49.9,
    aforoTotal: 12000,
    entradasVendidas: 11970,
  },
  {
    id: 3,
    nombre: "Nits al Castell",
    categoria: "Teatro",
    localidad: "Xàtiva, Valencia",
    fecha: "2027-08-21",
    imagen: "/imagenes/teatro.svg",
    textoAlternativo: "Representación teatral al aire libre",
    destacado: false,
    precioEntrada: 0,
    aforoTotal: 400,
    entradasVendidas: 400,
  },
]);
```

Ejecuta `npm run type-check`: además de los eventos, TypeScript señalará el objeto `nuevoEvento` del envío del formulario, al que también le faltan las tres propiedades. Lo completaremos en el paso 12.

### 4. Ampliar el formulario y los estilos

En la plantilla de `App.vue`, añade dos campos al formulario, justo antes de la casilla «Evento destacado»:

```html
<div class="campo">
  <label for="precio">Precio de la entrada (€)</label>

  <input
    id="precio"
    name="precio"
    type="number"
    min="0"
    step="0.01"
    value="0"
    required
  />
</div>

<div class="campo">
  <label for="aforo">Aforo</label>

  <input
    id="aforo"
    name="aforo"
    type="number"
    min="1"
    step="1"
    required
  />
</div>
```

No necesitan atributo `ref`: no tienen validaciones propias y sus valores se leerán con `FormData` en el envío, como los demás campos.

Añade a `src/assets/main.css` los estilos de los nuevos datos de la tarjeta:

```css
.evento__precio {
  font-weight: 700;
}

.evento__disponibilidad {
  font-size: 0.9rem;
  color: #248a54;
}

.evento.agotado .evento__disponibilidad {
  color: #a52a2a;
  font-weight: 700;
}

.evento.agotado img {
  filter: grayscale(1);
}
```

### 5. Crear el módulo de utilidades

En el directorio `src/utils`, que creaste en la A04.06 para `valoracion.ts`, crea el archivo `formato.ts`:

```text
src/
├── assets/
│   └── main.css
├── components/
│   ├── EventoCard.vue
│   └── PanelResenas.vue
├── datos/
│   └── resenasIniciales.ts
├── domain/
│   ├── IEvento.ts
│   └── IResena.ts
├── utils/
│   ├── formato.ts
│   └── valoracion.ts
├── App.vue
└── main.ts
```

Escribe en él la estructura de las funciones que completarás en los pasos siguientes:

```ts
import type { IEvento } from "../domain/IEvento";

export const formatearFecha = (fecha: string): string => {
  /* TODO */
};

export const formatearPrecio = (precio: number): string => {
  /* TODO */
};

export const calcularDisponibles = (evento: IEvento): number => {
  /* TODO */
};

export const textoDisponibilidad = (evento: IEvento): string => {
  /* TODO */
};

export interface OpcionesEtiqueta {
  mostrarLocalidad?: boolean;   // si no se indica: false
  mostrarPrecio?: boolean;      // si no se indica: true
  separador?: string;           // si no se indica: " · "
}

export const generarEtiqueta = (
  evento: IEvento,
  opciones: OpcionesEtiqueta = {}
): string => {
  /* TODO */
};
```

Cada función recibe datos y devuelve un resultado, sin consultar ni modificar el documento y sin depender de Vue. Por eso podremos probarlas por separado y reutilizarlas en cualquier componente.

### 6. Ensayar en el laboratorio de funciones

Antes de programar las funciones en tu proyecto, practica en el laboratorio. Trabaja sobre FestWeb con los datos ampliados del paso 3 y el formulario del paso 4.

[Abrir el laboratorio en una pestaña nueva](../assets/up05/laboratorio-formato.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up05/laboratorio-formato.html"
        title="Laboratorio de funciones: utilidades de formato"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

El laboratorio tiene cinco bloques, que coinciden con los apartados siguientes de la actividad:

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Fechas | Escribir el cuerpo de `formatearFecha()`. |
| 2. Precios | Escribir el cuerpo de `formatearPrecio()`. |
| 3. Disponibilidad | Escribir el cuerpo de `calcularDisponibles()` y `textoDisponibilidad()`. |
| 4. Etiqueta | Escribir el cuerpo de `generarEtiqueta()` con su objeto de opciones. |
| 5. Integración | Utilizar las funciones en la plantilla de `EventoCard.vue` y en el mensaje de inscripción de `App.vue`, y ejecutar las pruebas del paso 13. |

Funcionamiento:

1. Cada función se prueba **llamándola con distintos datos**. Verás una tabla con cada llamada, el resultado esperado y el que ha devuelto tu función.
2. Después de cada prueba, las tarjetas de FestWeb se vuelven a generar con tu función: comprueba en la página cómo se muestran los datos. La página del laboratorio es una simulación de FestWeb: el código que escribes es el mismo que el de tu proyecto, pero el laboratorio no ejecuta Vue.
3. En los editores, ejecuta con **Ctrl + Intro**. Puedes escribir los tipos de TypeScript: el laboratorio los quita antes de ejecutar.
4. Las funciones que todavía no hayas resuelto se completan por dentro con una versión de referencia, para que puedas probar cada bloque por separado. Las pruebas finales del bloque 5 solo se activan cuando has resuelto los anteriores, y utilizan únicamente tu código.
5. Tras dos intentos fallidos podrás pedir una pista.

Cuando termines, abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga los dos archivos:

| Archivo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué sirve { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `A05.01_Laboratorio_Nombre_Apellido.pdf` | Informe con lo que has escrito en cada reto, los intentos y las pistas. |
| `FestWeb_UP05_Nombre_Apellido.json` | Archivo del proyecto: guarda tus cinco funciones para el laboratorio de la A05.02. |

Sube los dos a la tarea correspondiente de Aules y guarda el JSON junto a tu proyecto.

!!! tip "Si haces la A05.02 en el mismo navegador"

    El laboratorio de la A05.02 encontrará tu trabajo automáticamente. El archivo JSON solo es imprescindible si cambias de ordenador o de navegador, o si borras los datos de navegación.

### 7. Dar formato a la fecha

Ahora traslada a tu proyecto lo que has ensayado. Completa `formatearFecha()` para que:

- Convierta `"2027-08-14"` en `"14/08/2027"`.
- Devuelva `"Fecha por confirmar"` si recibe una cadena vacía.

Recuerda que los métodos de `String` devuelven nuevos valores: `split()` separa la cadena en un array y los métodos de los arrays permiten reordenar y volver a unir sus partes.

### 8. Dar formato al precio

Completa `formatearPrecio()` para que:

- Muestre siempre dos decimales, con coma decimal y el símbolo del euro: `35` → `"35,00 €"`, `49.9` → `"49,90 €"`.
- Devuelva `"Gratuito"` cuando el precio sea `0`.

`toFixed()` devuelve una cadena con el número de decimales indicado. También puedes utilizar `toLocaleString("es-ES", ...)` con las opciones `minimumFractionDigits` y `maximumFractionDigits`.

### 9. Calcular la disponibilidad

Completa `calcularDisponibles()` para que devuelva las entradas que quedan a la venta. Si por un error en los datos las entradas vendidas superasen el aforo, debe devolver `0`, nunca un número negativo.

Completa después `textoDisponibilidad()` utilizando la función anterior:

| Entradas disponibles { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Texto devuelto { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 0 | `Agotado` |
| De 1 a 49 | `¡Últimas 30 entradas!` (con el número correspondiente) |
| 50 o más | `1800 entradas disponibles` (con el número correspondiente) |

Utiliza **retorno anticipado**: trata primero el caso de las entradas agotadas y finaliza la función con `return`.

### 10. Generar la etiqueta del evento

`generarEtiqueta()` construye un texto resumen del evento. Siempre incluye el nombre y la fecha formateada; la localidad y el precio dependen de las opciones:

| Opción { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Valor predeterminado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `mostrarLocalidad` | `false` |
| `mostrarPrecio` | `true` |
| `separador` | `" · "` |

Ejemplos:

```ts
generarEtiqueta(evento);
// "Festival Mediterránea · 14/08/2027 · 35,00 €"

generarEtiqueta(evento, { mostrarLocalidad: true });
// "Festival Mediterránea · 14/08/2027 · Gandia, Valencia · 35,00 €"

generarEtiqueta(evento, { mostrarPrecio: false, separador: " | " });
// "Festival Mediterránea | 14/08/2027"
```

Reutiliza `formatearFecha()` y `formatearPrecio()`. Para aplicar los valores predeterminados, utiliza el operador `??`.

!!! warning "`??` no es lo mismo que `||`"

    `opciones.mostrarPrecio || true` siempre vale `true`, incluso cuando la opción es `false`, porque `||` sustituye cualquier valor falso. `??` solo sustituye `null` y `undefined`.

### 11. Utilizar las utilidades en los componentes

**En `EventoCard.vue`**, importa las funciones que necesita la tarjeta:

```ts
import {
  calcularDisponibles,
  formatearFecha,
  formatearPrecio,
  textoDisponibilidad,
} from "../utils/formato";
```

Las funciones importadas en `<script setup>` se pueden llamar directamente desde la plantilla. Completa la plantilla de la tarjeta:

```vue
<article
  class="evento"
  :class="{
    destacado: props.evento.destacado,
    agotado: /* TODO: no quedan entradas */,
  }"
  :data-evento-id="props.evento.id"
>
  <!-- … imagen, categoría, título y localidad como en la A04.05 … -->

  <p class="evento__fecha">
    {{ /* TODO: fecha formateada */ }}
  </p>

  <p class="evento__precio">
    {{ /* TODO: precio formateado */ }}
  </p>

  <p class="evento__disponibilidad">
    {{ /* TODO: texto de disponibilidad */ }}
  </p>

  <!-- … valoración y botones «Inscribirme» y «Reseñas», como en la A04.06 … -->
</article>
```

La clase `agotado` se añade con `:class`, igual que `destacado`: Vue la aplica cuando la condición es verdadera y la quita cuando es falsa.

**En `App.vue`**, importa `generarEtiqueta` y haz que el mensaje de inscripción muestre la etiqueta completa del evento, con la localidad:

```ts
import { generarEtiqueta } from "./utils/formato";

function gestionarInscripcion(eventoId: number): void {
  // … localizar el evento como en la A04.05 …

  mensaje.value = `Inscripción solicitada: ${/* TODO */}`;
}
```

### 12. Leer el precio y el aforo del formulario

En el manejador del envío, dentro de `onMounted()`, lee los nuevos campos. `FormData` devuelve texto, así que conviértelo con `Number()`:

```ts
const precio = Number(datos.get("precio"));
const aforo = Number(datos.get("aforo"));
```

Completa el nuevo evento. La fecha se guarda ahora tal y como llega del formulario, sin convertirla:

```ts
const nuevoEvento: IEvento = {
  id: Date.now(),
  nombre,
  categoria,
  localidad,
  fecha,
  imagen: "/imagenes/mediterranea.svg",
  textoAlternativo: `Imagen de ${nombre}`,
  destacado,
  precioEntrada: precio,
  aforoTotal: aforo,
  entradasVendidas: 0,
};
```

Cuando una propiedad se llama igual que la constante que contiene su valor, basta con escribir su nombre: `nombre` equivale a `nombre: nombre`.

### 13. Pruebas que debes realizar

Comprueba en el navegador que:

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Festival Mediterránea | `14/08/2027`, `35,00 €` y `1800 entradas disponibles`. |
| Medusa Festival | `49,90 €` y `¡Últimas 30 entradas!`. |
| Nits al Castell | `Gratuito`, `Agotado` y la tarjeta con la clase `agotado`. |
| Pulsar **Inscribirme** en el Festival Mediterránea | El mensaje muestra `Inscripción solicitada: Festival Mediterránea · 14/08/2027 · Gandia, Valencia · 35,00 €`. |
| `npm run type-check` | Termina sin errores. |
| Alta de un evento gratuito con aforo 100 | La tarjeta nueva muestra la fecha en formato `dd/mm/aaaa`, `Gratuito` y `100 entradas disponibles`. |

Cuando todas las pruebas sean correctas, confirma los últimos cambios y finaliza la funcionalidad para integrarla en `develop`.

### 14. Resultado esperado

Al finalizar la actividad:

- `src/utils/formato.ts` contiene cinco funciones exportadas, tipadas y sin acceso al documento.
- Los eventos guardan los datos sin formato y `EventoCard.vue` los muestra formateados.
- El formulario permite indicar el precio y el aforo de los nuevos eventos.
- La rama `feature/a05-01-utilidades-formato` está integrada en `develop`.
- El informe del laboratorio y el archivo del proyecto están entregados en Aules.

### 15. Cierre de la actividad

Responde brevemente:

1. ¿Por qué `formatearFecha()` y `formatearPrecio()` no deben modificar el documento? ¿Qué ventaja tiene que se puedan llamar desde la plantilla de cualquier componente?
2. ¿Qué ventaja tiene guardar la fecha en formato `AAAA-MM-DD`?
3. ¿Qué diferencia hay entre `opciones.mostrarPrecio ?? true` y `opciones.mostrarPrecio || true`?
4. ¿Por qué `textoDisponibilidad()` llama a `calcularDisponibles()` en lugar de repetir el cálculo?

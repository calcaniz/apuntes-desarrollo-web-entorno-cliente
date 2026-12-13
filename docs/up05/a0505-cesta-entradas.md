---

title: A05.05 · Cesta de entradas

---

## A05.05. Cesta de entradas

FestWeb ya permite buscar eventos y guardar favoritos, pero todavía no se puede preparar una compra. En esta actividad añadirás una **cesta de entradas**: desde cada tarjeta se añaden entradas, la cesta muestra cuántas hay de cada evento y el importe total, y su contenido se conserva al recargar la página.

Es la **actividad calificable** de la unidad. La realizarás de forma **individual y autónoma**, a partir del proyecto `festweb-vue` que dejaste en la versión `v0.5.0`. No incorpora nada nuevo: aplica lo que has practicado en las actividades A05.01 a A05.04.

| Parte { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué harás { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| A. La clase `Cesta` | Escribir una clase que guarda las líneas de la cesta y las protege. |
| B. Guardar y recuperar | Conservar la cesta en `localStorage` y reconstruirla al arrancar. |
| C. Conectar la interfaz | Añadir el botón a la tarjeta y conectar la cesta en `App.vue`, reutilizando lo que ya existe. |
| D. Depurar y documentar | Corregir los dos fallos del componente que se te entrega y documentar tu código. |

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad calificable |
| Criterios | CE03-g, CE03-h, CE04-e, CE04-j, CE04-k |
| Duración estimada | 2 horas |
| Agrupamiento | Individual, trabajo autónomo |
| Herramientas | Vue 3, Vite, TypeScript, Git (Git Flow), DevTools (Fuentes, Consola y Aplicación) y Vue DevTools |
| Punto de partida | Proyecto `festweb-vue` con la versión `v0.5.0` |
| Resultado | Cesta de entradas persistente y versión `v0.5.1` publicada |
| Entrega | Proyecto comprimido y memoria en PDF, en Aules (apartado 9) |

!!! warning "Trabajo individual"

    La actividad es individual. Puedes consultar los apuntes, tus actividades anteriores y la documentación de MDN, pero el código y la memoria deben ser tuyos. Si no consigues completar alguna parte, entrégala igualmente y explica en la memoria hasta dónde has llegado: se valora lo que funciona.

### 2. Preparar el proyecto

Desde `develop`, con `git status` limpio, inicia con Git Flow la funcionalidad `a05-05-cesta-entradas`. Confirma los cambios al terminar cada parte.

La sección de la cesta la genera el componente que se te entrega en la parte C. De momento, añade sus estilos a `src/assets/main.css`:

```css
.cesta {
  width: min(700px, calc(100% - 2rem));
  margin: 3rem auto;
  padding: 1.5rem;
  border: 1px solid #ead9cb;
  border-radius: 1rem;
  background-color: #ffffff;
}

.cesta__lista {
  display: grid;
  gap: 0.5rem;
  padding: 0;
  list-style: none;
}

.cesta__linea {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.cesta__resumen {
  font-weight: 700;
}

.cesta__quitar,
.boton-cesta {
  padding: 0.35rem 0.7rem;
  border: 1px solid #d9c3ad;
  border-radius: 999px;
  background-color: #ffffff;
  color: #7a3d10;
  font: inherit;
  font-size: 0.85rem;
  cursor: pointer;
}

.boton-cesta:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

### 3. Parte A · La clase `Cesta`

La cesta guarda **líneas**: cuántas entradas hay de cada evento. Crea `src/domain/Cesta.ts` con esta estructura y completa cada miembro según la tabla:

```ts
import type { IEvento } from "./IEvento";

export interface LineaCesta {
  eventoId: number;
  cantidad: number;
}

export class Cesta {
  private _lineas: LineaCesta[];

  constructor(lineas: readonly LineaCesta[] = []) {
    /* TODO */
  }

  get lineas(): LineaCesta[] { /* TODO */ }

  get totalEntradas(): number { /* TODO */ }

  cantidadDe(eventoId: number): number { /* TODO */ }

  agregar(eventoId: number, disponibles: number): boolean { /* TODO */ }

  quitar(eventoId: number): void { /* TODO */ }

  vaciar(): void { /* TODO */ }

  calcularImporte(eventos: readonly IEvento[]): number { /* TODO */ }
}
```

| Miembro { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debe hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `constructor` | Guarda una **copia** de cada línea recibida, de modo que cambiar el array original no cambie la cesta. Sin argumentos, la cesta empieza vacía. |
| `lineas` | Devuelve una **copia** de las líneas: quien la reciba no puede modificar la cesta a través de ella. |
| `totalEntradas` | Suma de las cantidades de todas las líneas. |
| `cantidadDe()` | Entradas del evento indicado, o `0` si no está en la cesta. |
| `agregar()` | Añade **una** entrada del evento. Si la cesta ya tiene tantas entradas de ese evento como `disponibles`, no añade nada y devuelve `false`; si la añade, devuelve `true`. |
| `quitar()` | Quita **una** entrada del evento. Si era la última, la línea desaparece de la cesta. |
| `vaciar()` | Deja la cesta sin líneas. |
| `calcularImporte()` | Suma de cantidad × precio de cada línea, buscando el precio en `eventos`. Las líneas de eventos que no estén en la lista no suman. |

`_lineas` es privada: el resto de la aplicación solo puede cambiar la cesta mediante sus métodos, que garantizan que nunca haya cantidades negativas ni más entradas de las disponibles (apartados 2.6 y 8.4, y UP03).

### 4. Parte B · Guardar y recuperar la cesta

Añade a `src/services/almacenamiento.ts` las funciones de la cesta, con la clave privada `"festweb-cesta"`, siguiendo el patrón del apartado 9.5:

```ts
export const esLineaValida = (dato: unknown): dato is LineaCesta => { /* TODO */ };

export const guardarCesta = (cesta: Cesta): void => { /* TODO */ };

export const recuperarCesta = (): Cesta => { /* TODO */ };
```

- `esLineaValida()` devuelve `true` solo si el dato es un objeto con `eventoId` numérico y `cantidad` entera mayor que 0.
- `guardarCesta()` guarda las **líneas** de la cesta como JSON. Una instancia no se guarda tal cual: JSON conservaría su propiedad interna, pero no la clase (apartado 8.4).
- `recuperarCesta()` devuelve **siempre** una instancia de `Cesta`: vacía si no hay nada guardado, si el texto no es JSON válido o si no es un array; y, en otro caso, una cesta construida con las líneas válidas. Nunca debe detener la aplicación.

### 5. Parte C · Conectar la interfaz

**Botón de la tarjeta.** En `EventoCard.vue`, añade un botón «Añadir a la cesta» con la clase `boton-cesta` que emita un evento `cesta` con el identificador del evento. Debe estar desactivado (`:disabled`) cuando el evento no tenga entradas disponibles: reutiliza la función que ya lo calcula, no repitas la cuenta. `CatalogoEventos.vue` debe reenviar el evento a `App.vue`, como ya hace con `favorito`.

**Componente de la cesta.** Crea `src/components/CestaEntradas.vue` con el código que se te entrega. Lo ha escrito otra persona del equipo y **tiene dos fallos**, que corregirás en la parte D. De momento, cópialo tal cual:

```vue
<script setup lang="ts">
import { computed } from "vue";

import type { Cesta } from "../domain/Cesta";
import type { IEvento } from "../domain/IEvento";
import { formatearPrecio } from "../utils/formato";

/**
 * Muestra el contenido de la cesta: una línea por evento, con su botón para
 * quitar una entrada, y el resumen con el número de entradas y el importe total.
 */
const props = defineProps<{
  /** Cesta que se muestra. */
  cesta: Cesta;
  /** Eventos del catálogo, para obtener el nombre y el precio de cada línea. */
  eventos: readonly IEvento[];
}>();

const emit = defineEmits<{
  quitar: [eventoId: number];
  vaciar: [];
}>();

interface LineaVisible {
  eventoId: number;
  texto: string;
}

const lineasVisibles = computed(() => {
  const resultado: LineaVisible[] = [];

  for (const linea of props.cesta.lineas) {
    const evento = props.eventos.find((e) => e.id === linea.cantidad);

    if (evento === undefined) {
      continue;
    }

    resultado.push({
      eventoId: evento.id,
      texto: `${linea.cantidad} × ${evento.nombre} · ${formatearPrecio(linea.cantidad * evento.precioEntrada)}`,
    });
  }

  return resultado;
});

const totalEntradas = props.cesta.totalEntradas;

const textoResumen = computed(() =>
  totalEntradas === 0
    ? "La cesta está vacía."
    : `${totalEntradas} ${totalEntradas === 1 ? "entrada" : "entradas"} · Total: ${formatearPrecio(props.cesta.calcularImporte(props.eventos))}`
);
</script>

<template>
  <section id="cesta" class="cesta" aria-labelledby="titulo-cesta">
    <h2 id="titulo-cesta">Tu cesta</h2>

    <ul class="cesta__lista">
      <li
        v-for="linea in lineasVisibles"
        :key="linea.eventoId"
        class="cesta__linea"
      >
        {{ linea.texto }}
        <button
          class="cesta__quitar"
          type="button"
          @click="emit('quitar', linea.eventoId)"
        >
          Quitar una
        </button>
      </li>
    </ul>

    <p class="cesta__resumen" aria-live="polite">
      {{ textoResumen }}
    </p>

    <button
      class="boton-formulario"
      type="button"
      @click="emit('vaciar')"
    >
      Vaciar la cesta
    </button>
  </section>
</template>
```

El componente recibe la cesta y los eventos como propiedades y comunica las acciones con dos eventos, `quitar` y `vaciar`: no modifica la cesta, porque el estado pertenece a `App.vue`.

**`App.vue`.** Conecta la cesta respetando el reparto del apartado 10.8:

1. Recupera la cesta **una vez**, al crear el componente, como valor inicial de una referencia:

    ```ts
    import type { Ref } from "vue";
    import type { Cesta } from "./domain/Cesta";

    const cesta = ref(recuperarCesta()) as Ref<Cesta>;
    ```

2. Escribe la función que añade una entrada del evento cuyo identificador recibe, con sus entradas disponibles, y conéctala con el evento `cesta` del catálogo.
3. Muestra `<CestaEntradas>` después de la sección de eventos y conecta sus eventos `quitar` y `vaciar` con los métodos de la cesta.
4. Guarda la cesta cada vez que cambie con **un único** `watch()` (apartado 9.6). Como los métodos de `Cesta` modifican su contenido interno sin sustituir la instancia, el `watch()` necesita la opción `{ deep: true }`.

No hace falta repintar nada: Vue detecta los cambios que hacen los métodos de la cesta y actualiza el componente. `App.vue` no debe contener `localStorage` ni `JSON`: solo llama al servicio de almacenamiento.

!!! nota "¿Por qué `as Ref<Cesta>`?"

    Para detectar los cambios que hacen los métodos de la cesta, Vue la envuelve en un *proxy* reactivo. Al deducir el tipo de esa referencia, TypeScript describe solo los miembros públicos y pierde la propiedad privada `_lineas`, así que ya no lo reconoce como una `Cesta` y no deja pasarlo a la propiedad `cesta: Cesta` del componente. Con `as Ref<Cesta>` indicamos que la referencia contiene una cesta: en ejecución, el *proxy* se comporta exactamente como la instancia.

### 6. Parte D · Depurar y documentar

**Depuración.** Con la cesta conectada, realiza las pruebas del apartado 7. Detectarás dos fallos causados por `src/components/CestaEntradas.vue`. Para cada uno:

1. Describe el **síntoma**: qué haces, qué esperabas y qué ocurre.
2. Localiza la **causa** con un punto de interrupción en el panel **Fuentes** (apartado 11.4): detén la ejecución dentro del `<script setup>` de `CestaEntradas.vue`, por ejemplo en los callbacks de sus propiedades calculadas, y consulta los valores de las variables. Las **Vue DevTools** te ayudarán a comparar las propiedades que recibe el componente con lo que muestra. Haz una captura en la que se vea el punto de interrupción y los valores que te han revelado el fallo.
3. Aplica la **corrección** y confirma que el síntoma desaparece.

Recoge los dos fallos en la memoria con esta tabla:

| Fallo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Síntoma { .table-content .table-bg-principal .table-cl-secundario } | Causa (línea y explicación) { .table-content .table-bg-principal .table-cl-secundario } | Corrección { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| 1 |  |  |  |
| 2 |  |  |  |

Corrige cada fallo en un *commit* propio, con un mensaje que lo describa.

**Documentación.** Documenta con TSDoc (apartado 11.8) la clase `Cesta`, cada uno de sus miembros públicos y las tres funciones nuevas de `almacenamiento.ts`: qué hacen, sus parámetros, lo que devuelven y los casos especiales, como lo que ocurre si no quedan entradas o si los datos guardados no son válidos. No dejes comentarios que repitan el código ni código comentado (apartado 11.7).

### 7. Pruebas de aceptación

Realízalas en este orden. Antes de empezar, borra la clave `festweb-cesta` en **Aplicación › Almacenamiento local**, si existe.

| N.º { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Prueba { .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| 1 | Abrir la aplicación. | «La cesta está vacía.» |
| 2 | Añadir 3 entradas de Festival Mediterránea y 2 de Medusa Festival. | Dos líneas: «3 × Festival Mediterránea · 105,00 €» y «2 × Medusa Festival · 99,80 €». Resumen: «5 entradas · Total: 204,80 €». |
| 3 | Recargar la página. | La cesta es la misma de la prueba 2. |
| 4 | Quitar una entrada de Medusa Festival. | «1 × Medusa Festival · 49,90 €» y «4 entradas · Total: 154,90 €». |
| 5 | Quitar la entrada que queda de Medusa Festival. | Su línea desaparece. |
| 6 | Observar la tarjeta de Nits al Castell. | Su botón «Añadir a la cesta» está desactivado: no le quedan entradas. |
| 7 | Dar de alta un evento con aforo 2 y pulsar tres veces su botón «Añadir a la cesta». | La cesta tiene 2 entradas de ese evento, no 3. |
| 8 | Vaciar la cesta. | No queda ninguna línea, «La cesta está vacía.» y en el almacenamiento local `festweb-cesta` vale `[]`. |
| 9 | Escribir `hola` como valor de `festweb-cesta` y recargar. | La cesta está vacía y la consola no muestra errores. |
| 10 | Escribir `[{"eventoId":1,"cantidad":2},{"eventoId":"x"},{"eventoId":2,"cantidad":-1}]` y recargar. | La cesta solo tiene «2 × Festival Mediterránea». |
| 11 | Ejecutar `npm run build`. | Termina sin errores de tipos ni de compilación. |

### 8. Publicar la versión

Con todas las pruebas superadas y `git status` limpio, finaliza la funcionalidad con Git Flow. Después inicia la versión `0.5.1` (rama `release/0.5.1`), comprueba otra vez `npm run build` y finalízala con la etiqueta `v0.5.1`. Haz una captura de `git log --oneline --graph --all` en la que se vean la rama de la actividad, los dos *commits* de corrección y la etiqueta.

### 9. Entrega

Sube a la tarea de Aules dos archivos:

| Archivo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Contenido { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `A05.05_Nombre_Apellido.zip` | El proyecto completo **sin** la carpeta `node_modules`, con la carpeta `.git` para que se pueda revisar el historial. |
| `A05.05_Nombre_Apellido.pdf` | Memoria breve: la tabla de depuración con sus dos capturas, una captura de la cesta funcionando, otra del almacenamiento local, la salida de `npm run build`, la captura del historial y las respuestas a las preguntas del apartado 10. |

### 10. Preguntas

Responde en la memoria, en pocas líneas:

1. ¿Por qué `guardarCesta()` guarda `cesta.lineas` y no la instancia? ¿Qué obtendrías con `JSON.parse()` si guardases la instancia?
2. ¿Por qué el getter `lineas` devuelve una copia? Pon un ejemplo de lo que podría ocurrir si devolviera el array interno.
3. Indica dos funciones, módulos o componentes que ya existían y que has reutilizado en esta actividad. ¿Qué habría pasado si hubieras escrito de nuevo su código?
4. ¿Por qué `agregar()` recibe las entradas disponibles como parámetro en lugar de calcularlas con `calcularDisponibles()`? Piensa en la dirección de las dependencias (apartado 10.7).

### 11. Criterios de calificación

La actividad se califica sobre 10 puntos:

| Criterio { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué se valora { .table-content .table-bg-principal .table-cl-secundario } | Puntos { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|:---:|
| **CE04-e** · Orientación a objetos | La clase `Cesta` cumple la tabla del apartado 3: estado privado, copias en el constructor y en `lineas`, getters y métodos que impiden estados no válidos. La cesta se reconstruye como instancia al recuperarla. Preguntas 1 y 2. | 2,5 |
| **CE03-g** · Almacenamiento | La cesta se recupera al arrancar y se guarda cada vez que cambia, con un `watch()`. `recuperarCesta()` valida los datos, descarta las líneas no válidas y nunca detiene la aplicación (pruebas 3, 9 y 10). `App.vue` no accede al almacenamiento. | 2 |
| **CE04-j** · Reutilización | Reutiliza `formatearPrecio()`, `calcularDisponibles()`, los componentes `EventoCard` y `CatalogoEventos` y el servicio de almacenamiento sin duplicar código. Los componentes comunican las acciones con eventos y no modifican el estado que reciben. Respeta la dirección de las dependencias. Preguntas 3 y 4. | 2 |
| **CE04-k** · Depuración | Los dos fallos están corregidos, cada uno en su *commit*. La tabla describe el síntoma, la causa y la corrección, y las capturas muestran el punto de interrupción y los valores que revelan el fallo. `npm run build` termina sin errores. | 2 |
| **CE03-h** · Documentación | La clase, sus miembros públicos y las funciones de almacenamiento tienen bloques TSDoc completos, que explican los casos especiales. No hay comentarios inútiles ni código comentado. La versión `v0.5.1` está publicada. | 1,5 |

En cada criterio se aplica esta escala:

| Nivel { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-content .table-bg-principal .table-cl-secundario } | Puntuación { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Conseguido | Cumple todo lo indicado y funciona en todas las pruebas relacionadas. | 100 % |
| Casi conseguido | Cumple lo esencial, con algún detalle incompleto o un caso especial sin resolver. | 70 % |
| En proceso | Está empezado o funciona solo en parte: falla en varias pruebas o falta alguna pieza importante. | 40 % |
| No conseguido | No se ha realizado o no funciona. | 0 % |

---

title: A07.03 · Carteles, programas y exportación

---

## A07.03. Carteles, programas y exportación

Hasta ahora FestWeb solo intercambia JSON. En esta actividad añadirás tres funciones, y cada una necesita un formato distinto:

| Función { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Formato { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Cambiar el cartel de un evento | Un formulario con un archivo |
| Ver el programa de un evento | XML |
| Descargar el listado para una hoja de cálculo | CSV |

Es la actividad de la **sesión 3** y pone en práctica los apartados 6 y 7. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 3 · Formatos (apartados 6 y 7) |
| Criterios | CE07-f |
| Duración | 3 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Vite, TypeScript, Node.js, Git (Git Flow), DevTools (Red), una hoja de cálculo y Laboratorio de formatos |
| Punto de partida | Proyecto de la A07.02 y su archivo del proyecto |
| Resultado | Cambio de cartel, programa de cada evento y exportación a CSV |
| Entrega | Informe PDF del laboratorio y archivo del proyecto, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a07-03-formatos` (rama `feature/a07-03-formatos`). Confirma los cambios al terminar cada paso.

[Abrir el laboratorio en una pestaña nueva](../assets/up07/laboratorio-formatos.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up07/laboratorio-formatos.html"
        title="Laboratorio de formatos: carteles, programas y exportación"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 0. Punto de partida | Continuar desde tu A07.02, cargar el archivo del proyecto o usar la versión del profesorado. |
| 1. Elegir el formato | Relacionar cada caso con su formato y cada cabecera con su función. |
| 2. Enviar | Escribir `construirRuta()` y `subirCartel()`. |
| 3. Recibir | Escribir `leerPrograma()` y `descargar()`. |
| 4. Integración | Ejecutar las pruebas del paso 7. |

Cuando termines, descarga el PDF (`A07.03_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto, y súbelos a Aules.

### 3. Rutas con parámetros

Para exportar solo los eventos que se están viendo habrá que enviar los filtros en la dirección. En `services/peticiones.ts`:

```ts
export const construirRuta = (
  ruta: string,
  parametros: Record<string, string>
): string => {
  const consulta = new URLSearchParams();

  /* TODO */
};
```

- Añade cada parámetro, sin los espacios de los extremos, y omite los vacíos.
- Sin parámetros, devuelve la ruta sola, sin `?`.

| Llamada { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `construirRuta("/eventos", { texto: "", categoria: "" })` | `/eventos` |
| `construirRuta("/eventos", { texto: " rock & roll ", categoria: "" })` | `/eventos?texto=rock+%26+roll` |

### 4. Cambiar el cartel

**El servicio.** En `services/catalogo.ts`:

```ts
export const subirCartel = async (
  eventoId: number,
  archivo: File
): Promise<IEvento> => {
  /* TODO: un FormData con el campo "cartel" y un POST a /eventos/4/cartel */
};
```

No escribas la cabecera `Content-Type` (apartado 6.4). La API devuelve el evento con la dirección de su imagen nueva: compruébalo con `esEventoValido()` y devuélvelo.

**La tarjeta.** En `EventoCard.vue`, añade a los eventos que emite `cartel: [eventoId: number, archivo: File]`, la función `elegirCartel()` del apartado 7.1 y el control:

```vue
<label class="boton-consulta">
  Cambiar cartel
  <input
    class="solo-lectores"
    type="file"
    accept="image/png,image/jpeg,image/webp"
    @change="elegirCartel"
  />
</label>
```

El control de archivo es difícil de adaptar al diseño. Por eso se oculta a la vista, pero no al teclado ni a los lectores de pantalla, y se muestra su etiqueta. En `main.css`:

```css
.solo-lectores {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

.boton-consulta:focus-within {
  outline: 3px solid #d76a20;
}
```

**La conexión.** `CatalogoEventos.vue` reenvía el evento: `@cartel="(id, archivo) => emit('cartel', id, archivo)"`. En `App.vue`, `cambiarCartel()` llama al servicio y **sustituye** en la lista el evento recibido (apartado 5.1). Si falla, escribe el motivo en `mensaje`.

### 5. El programa, en XML

**El tipo.** Crea `src/domain/IActuacion.ts`, con tres propiedades de texto: `hora`, `escenario` y `titulo`.

**El servicio.** En `services/catalogo.ts`, dos funciones: una interpreta el XML y la otra hace la petición.

```ts
export const leerPrograma = (xml: string): IActuacion[] => {
  /* TODO (apartado 7.2) */
};

export const cargarPrograma = async (eventoId: number): Promise<IActuacion[]> => {
  /* TODO: pedir /eventos/4/programa con Accept: application/xml,
     leer la respuesta con text() y pasarla por leerPrograma() */
};
```

Si el XML no es válido, `leerPrograma()` lanza un `Error` con el mensaje `El programa recibido no es un XML válido.`

**El panel.** Crea `src/components/PanelPrograma.vue`. Solo muestra lo que recibe:

```vue
<script setup lang="ts">
import type { IActuacion } from "../domain/IActuacion";
import type { IEvento } from "../domain/IEvento";

const props = defineProps<{
  evento: IEvento;
  actuaciones: readonly IActuacion[];
}>();

const emit = defineEmits<{ cerrar: [] }>();
</script>

<template>
  <section class="programa" aria-labelledby="titulo-programa">
    <h2 id="titulo-programa">Programa de {{ props.evento.nombre }}</h2>

    <p v-if="props.actuaciones.length === 0">
      Este evento todavía no tiene programa.
    </p>

    <ul v-else>
      <li
        v-for="actuacion in props.actuaciones"
        :key="`${actuacion.hora}-${actuacion.escenario}`"
      >
        {{ actuacion.hora }} · {{ actuacion.titulo }} ({{ actuacion.escenario }})
      </li>
    </ul>

    <button class="boton-consulta" type="button" @click="emit('cerrar')">
      Cerrar
    </button>
  </section>
</template>
```

```css
.programa {
  width: min(700px, calc(100% - 2rem));
  margin: 2rem auto;
  padding: 1.5rem;
  border: 1px solid #ead9cb;
  border-radius: 1rem;
  background-color: #ffffff;
}
```

**La conexión.** Añade a la tarjeta un botón **Programa**, con la clase `boton-consulta`, que emita `programa` con el `id`. `CatalogoEventos.vue` lo reenvía. En `App.vue`:

```ts
const programa = ref<{ evento: IEvento; actuaciones: IActuacion[] } | null>(null);

async function verPrograma(eventoId: number): Promise<void> {
  /* TODO: buscar el evento, cargar su programa y guardarlo.
     Si falla, escribir el motivo en «mensaje». */
}
```

```vue
<PanelPrograma
  v-if="programa !== null"
  :evento="programa.evento"
  :actuaciones="programa.actuaciones"
  @cerrar="programa = null"
/>
```

### 6. Descargar el listado

**La descarga.** Crea `src/utils/descargas.ts` con la función `descargar(contenido: Blob, nombre: string): void`, siguiendo los cuatro pasos del apartado 7.3.

**El servicio.** En `services/catalogo.ts`:

```ts
export const pedirCsv = async (filtros: FiltrosCatalogo): Promise<Blob> => {
  /* TODO: construirRuta() con el texto y la categoría,
     pedir con Accept: text/csv y devolver el blob() */
};
```

**El botón.** Junto a **Actualizar**, añade **Descargar CSV**, que ejecuta `exportarCsv()`: pide el CSV con `filtros.value` y lo guarda como `festweb-eventos.csv`. Si falla, escribe el motivo en `mensaje`.

!!! nota "El servidor no tiene todos nuestros filtros"

    La API filtra por texto y por categoría, pero no por disponibilidad. Si está marcado «Solo disponibles», el archivo incluirá también los agotados. Es habitual que una API no ofrezca exactamente lo que necesitamos: o se amplía, o se completa en el cliente.

### 7. Pruebas que debes realizar

Con los dos programas en marcha y el panel **Red** abierto:

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Cambiar el cartel de Jazz al Port por una imagen tuya de menos de 2 MB | La tarjeta muestra la imagen nueva sin recargar. La petición tiene `Content-Type: multipart/form-data; boundary=…`. |
| Recargar la página | La imagen se conserva. |
| Elegir un archivo de texto, cambiando el filtro del cuadro de selección | «El cartel debe ser una imagen PNG, JPEG o WebP.» Código 415. |
| Pulsar **Programa** en Festival Mediterránea | Las actuaciones, con su hora y su escenario. La respuesta es `application/xml`. |
| Pulsar **Programa** en Nits al Castell | «Este evento todavía no tiene programa.» |
| Elegir la categoría **Música** y descargar el CSV | El archivo solo contiene eventos de música. La dirección es `/api/eventos?categoria=M%C3%BAsica`. |
| Abrir el archivo con una hoja de cálculo | Cada dato en su columna y los acentos, correctos. |
| Buscar `a&b` y descargar el CSV | La dirección contiene `texto=a%26b`. El archivo solo tiene la cabecera. |
| Con el fallo **Siempre, con un 500**, probar las tres funciones | En las tres se ve el motivo y la página sigue funcionando. Quita el fallo. |
| `npm run type-check` | Termina sin errores. |

Cuando todo funcione, finaliza la funcionalidad con Git Flow para integrarla en `develop`.

### 8. Resultado esperado

Al finalizar la actividad:

- FestWeb envía JSON y formularios con archivos, y recibe JSON, XML y CSV.
- Cada formato se trata en su servicio. Los componentes solo reciben objetos, eventos o archivos listos.
- Las direcciones con parámetros se construyen con `URLSearchParams`.
- El informe y el archivo del proyecto están entregados en Aules.

### 9. Cierre de la actividad

Responde brevemente:

1. Completa una tabla con las tres funciones nuevas: método, cabecera de formato, cuerpo y cómo se lee la respuesta.
2. ¿Qué habría pasado si hubieras escrito `Content-Type: multipart/form-data` en `subirCartel()`?
3. Si el proveedor del programa cambiara de XML a JSON, ¿qué tendrías que modificar? ¿Y en `PanelPrograma.vue`?
4. ¿Por qué no basta con un enlace `<a href="http://localhost:3000/api/eventos">` para descargar el CSV?
5. El control ya limita los archivos con `accept`. ¿Por qué el servidor los vuelve a comprobar?

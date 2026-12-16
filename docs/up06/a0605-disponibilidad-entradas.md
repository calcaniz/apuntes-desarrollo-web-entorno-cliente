---

title: A06.05 · Disponibilidad de entradas

---

## A06.05. Disponibilidad de entradas

El número de entradas que muestra cada tarjeta se calculó cuando se creó el catálogo. Para saber cuántas quedan **ahora** hay que preguntarlo. En esta actividad añadirás a cada tarjeta un botón **Consultar entradas** que abre un panel, hace la consulta y muestra el resultado, la espera o el fallo.

Es la **actividad calificable** de la unidad. La realizarás de forma **individual y autónoma**, a partir del proyecto `festweb-vue` que dejaste en la versión `v0.6.0`. No incorpora nada nuevo: aplica lo que has practicado en las actividades A06.01 a A06.04.

| Parte { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué harás { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| A. El servicio | Pedir la disponibilidad de un evento y validar lo que llega. |
| B. El panel | Mostrar los tres estados de la consulta y permitir que se reintente. |
| C. Cancelar a tiempo | Evitar que una respuesta tardía muestre los datos de otro evento. |
| D. Los objetos de la petición | Hacer la misma petición con `XMLHttpRequest` y comparar los dos objetos. |

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad calificable |
| Criterios | CE07-c, CE07-d |
| Duración estimada | 2,5 horas |
| Realización | En casa, individual, con una validación de 3 minutos en clase |
| Herramientas | Vue 3, Vite, TypeScript, Git (Git Flow) y DevTools (Red) |
| Punto de partida | Proyecto `festweb-vue` con la versión `v0.6.0` |
| Resultado | Consulta de disponibilidad y versión `v0.6.1` publicada |
| Entrega | Proyecto comprimido y memoria en PDF, en Aules (apartado 9) |

!!! warning "Hay una validación individual"

    En las sesiones posteriores a la entrega harás una validación de unos **3 minutos**: explicarás una parte de tu código y harás en directo un cambio pequeño, por ejemplo modificar el límite de tiempo o el mensaje de uno de los fallos.

    No tiene nota propia: sirve para comprobar que el trabajo es tuyo. Solo se califica lo que demuestres. Si no la superas, los criterios afectados quedan **pendientes** hasta que revises el trabajo y hagas una nueva comprobación. Entrega solo código que entiendas.

### 2. Preparar el proyecto

Desde `develop`, con `git status` limpio, inicia con Git Flow la funcionalidad `a06-05-disponibilidad`. Confirma los cambios al terminar cada parte.

**Los datos.** Descarga los [archivos de disponibilidad](../assets/up06/disponibilidad.zip){ download="" } y descomprímelos en `public/datos`, de modo que quede `public/datos/disponibilidad/1.json`. Cada archivo se llama como el `id` de su evento:

```json
{
  "eventoId": 1,
  "disponibles": 1795,
  "actualizado": "2027-06-01T10:30:00"
}
```

!!! nota "Hay dos archivos con sorpresa"

    Uno de los ocho eventos no tiene archivo y otro tiene datos incorrectos. Es intencionado: tu aplicación debe reaccionar bien en los dos casos. No corrijas los archivos.

**El tipo.** Crea `src/domain/IDisponibilidad.ts`:

```ts
export interface IDisponibilidad {
  eventoId: number;
  disponibles: number;
  actualizado: string;
}
```

**Los estilos.** En `src/assets/main.css`:

```css
.disponibilidad {
  width: min(700px, calc(100% - 2rem));
  margin: 2rem auto;
  padding: 1.5rem;
  border: 1px solid #ead9cb;
  border-radius: 1rem;
  background-color: #ffffff;
}

.disponibilidad__cifra {
  font-size: 1.4rem;
  font-weight: 700;
}

.disponibilidad__error {
  color: #a52a2a;
  font-weight: 650;
}

.disponibilidad button,
.boton-consulta {
  margin: 0.6rem 0.4rem 0 0;
  padding: 0.35rem 0.7rem;
  border: 1px solid #d9c3ad;
  border-radius: 999px;
  background-color: #ffffff;
  color: #7a3d10;
  font: inherit;
  font-size: 0.85rem;
  cursor: pointer;
}
```

### 3. Parte A · El servicio

Crea `src/services/disponibilidad.ts`:

```ts
export const esDisponibilidadValida = (dato: unknown): dato is IDisponibilidad => {
  /* TODO */
};

export const consultarDisponibilidad = async (
  eventoId: number,
  signal?: AbortSignal
): Promise<IDisponibilidad> => {
  /* TODO */
};
```

- `esDisponibilidadValida()` devuelve `true` solo si el dato es un objeto con `eventoId` numérico, `disponibles` entero mayor o igual que 0 y `actualizado` de tipo texto.
- `consultarDisponibilidad()` pide `/datos/disponibilidad/1.json`, con el `id` que corresponda, **reutilizando `leerJson()`**. Si los datos no son válidos, lanza un `Error` con el mensaje `Los datos de disponibilidad recibidos no son válidos.`

El servicio no captura los errores: los deja pasar al componente.

### 4. Parte B · El panel

**El componente.** Crea `src/components/PanelDisponibilidad.vue`. Recibe el evento consultado como propiedad y emite `cerrar`. Esta es la plantilla; el `<script setup>` es tuyo:

```vue
<template>
  <section
    id="disponibilidad"
    class="disponibilidad"
    aria-labelledby="titulo-disponibilidad"
  >
    <h2 id="titulo-disponibilidad">Entradas de {{ props.evento.nombre }}</h2>

    <!-- TODO: cargando → «Consultando las entradas…», con role="status" -->

    <!-- TODO: listo → «Quedan 1795 entradas», o «Agotado» si no queda ninguna -->

    <!-- TODO: error → el mensaje, con role="alert", y un botón «Reintentar» -->

    <button type="button" @click="emit('cerrar')">Cerrar</button>
  </section>
</template>
```

El componente necesita:

- El estado de la consulta en **una sola** referencia con tres valores posibles, la disponibilidad recibida (`IDisponibilidad | null`) y el mensaje del error.
- Una función `async` `consultar()` que pide los datos y actualiza el estado. El mensaje de los fallos sale de `mensajeDeError()`.
- Que la consulta se haga al abrir el panel **y** cada vez que cambie el evento. Con la opción `immediate`, `watch()` también se ejecuta la primera vez:

```ts
watch(() => props.evento.id, consultar, { immediate: true });
```

**La conexión.** En `EventoCard.vue`, añade un botón **Consultar entradas**, con la clase `boton-consulta`, que emita `consultar` con el `id` del evento. `CatalogoEventos.vue` lo reenvía y `App.vue` guarda qué evento se está consultando, o `null` si no hay ninguno, y muestra el panel después del catálogo. Al cerrarlo, deja de haber evento consultado.

### 5. Parte C · Cancelar a tiempo

Completa `consultar()` para que el panel se comporte bien aunque las respuestas tarden:

1. Si hay una consulta en marcha, la **cancela** antes de empezar otra.
2. Si una consulta termina con un error porque se ha cancelado para hacer otra, **no muestra** ese error (apartado 11.3).
3. Si pasan **5 segundos** sin respuesta, abandona la consulta y muestra `La consulta ha tardado demasiado.`
4. Al terminar, anula el temporizador del límite.
5. Al cerrar el panel, cancela la consulta que esté en marcha (apartado 11.4).

### 6. Parte D · Los objetos de la petición

**La misma petición, con `XMLHttpRequest`.** Añade a `services/peticiones.ts` una función que haga lo mismo que `leerJson()`, sin cancelación, con el objeto clásico:

```ts
export const leerJsonXhr = (url: string): Promise<unknown> => {
  /* TODO: new Promise() con un XMLHttpRequest dentro (apartados 5.2 y 9.3) */
};
```

Debe enviar la cabecera `Accept`, cumplirse con los datos si el código está entre 200 y 299, y rechazarse con los mismos mensajes que ve la persona usuaria: el código de estado, si la respuesta no es correcta, y `No se ha podido conectar con el servidor.`, si no hay conexión.

Para probarla, sustituye un momento `leerJson()` por `leerJsonXhr()` en `consultarDisponibilidad()` y repite las pruebas 1, 3, 4 y 5 del apartado 7. Después, **vuelve a dejar `leerJson()`**: `leerJsonXhr()` se queda en el módulo, sin usar.

**La tabla.** En la memoria, identifica los miembros que has utilizado en cada función. Añade las filas que necesites, hasta tener al menos **diez**:

| Función { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Objeto y miembro { .table-content .table-bg-principal .table-cl-secundario } | Clase { .table-content .table-bg-principal .table-cl-secundario } | Tipo { .table-content .table-bg-principal .table-cl-secundario } | Para qué lo has usado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|---|
| `leerJson()` | `Response` · `ok` | Propiedad | `boolean` | Saber si la respuesta es correcta. |
| `leerJsonXhr()` | … | … | … | … |
| `consultar()` | … | … | … | … |

En **Clase**, indica si es una propiedad, un método o un evento. En **Tipo**, el tipo de la propiedad o lo que devuelve el método.

Debe haber miembros de `Response`, `XMLHttpRequest` y `AbortController`, y al menos una propiedad y un método de cada objeto.

### 7. Pruebas de aceptación

Abre el panel **Red** con el filtro **Fetch/XHR** y la casilla **Inhabilitar caché** activada. Las pruebas 6 a 9 necesitan una conexión limitada: **3G** o más lenta.

| N.º { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Prueba { .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| 1 | Consultar Festival Mediterránea. | «Quedan 1795 entradas». Una petición a `1.json` con código 200. |
| 2 | Consultar Nits al Castell. | «Agotado». |
| 3 | Consultar Teatre al Carrer. | «Los datos de disponibilidad recibidos no son válidos.» y el botón **Reintentar**. |
| 4 | Consultar Carrera Nocturna del Turia. | «El servidor ha respondido con el código 404.» y el botón **Reintentar**. |
| 5 | Elegir **Sin conexión**, consultar un evento, recuperar la conexión y pulsar **Reintentar**. | «No se ha podido conectar con el servidor.» y, al reintentar, las entradas. |
| 6 | Consultar un evento. | Se ve «Consultando las entradas…» y la página sigue respondiendo. |
| 7 | Consultar Festival Mediterránea y, sin esperar, Medusa Festival. | La primera petición aparece cancelada. El panel solo muestra las entradas del Medusa Festival, sin ningún error. |
| 8 | Consultar un evento y cerrar el panel antes de que responda. | La petición aparece cancelada y no hay errores en la consola. |
| 9 | Poner el límite a 1 milisegundo y consultar un evento. Recupera después el valor. | «La consulta ha tardado demasiado.» |
| 10 | Ejecutar `npm run build`. | Termina sin errores de tipos ni de compilación. |

### 8. Publicar la versión

Con todas las pruebas superadas y `git status` limpio, finaliza la funcionalidad con Git Flow. Después inicia la versión `0.6.1` (rama `release/0.6.1`), comprueba otra vez `npm run build` y finalízala con la etiqueta `v0.6.1`.

### 9. Entrega

Sube a la tarea de Aules dos archivos:

| Archivo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Contenido { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `A06.05_Nombre_Apellido.zip` | El proyecto completo **sin** la carpeta `node_modules`, con la carpeta `.git` para que se pueda revisar el historial. |
| `A06.05_Nombre_Apellido.pdf` | Memoria breve, con el contenido que se indica debajo. |

La memoria contiene:

1. Una captura del panel en cada estado: cargando, con entradas y con error.
2. Una captura del panel **Red** en la prueba 7, con la petición cancelada y la siguiente correcta.
3. La tabla de la parte D.
4. La salida de `npm run build` y una captura de `git log --oneline --graph --all` en la que se vea la etiqueta `v0.6.1`.
5. Las respuestas del apartado 10.
6. Una declaración del uso de herramientas de IA: cuál has usado, para qué parte y qué has cambiado de lo que te propuso. Si no has usado ninguna, indícalo.

### 10. Preguntas

Responde en la memoria, en pocas líneas y refiriéndote a **tu** código:

1. Cuando `1.json` llega bien, ¿cuántas promesas se han cumplido entre que se llama a `consultar()` y se ven las entradas? Indica qué función devuelve cada una.
2. En la prueba 4, ¿en qué línea se detecta el problema? ¿Por qué no lo ha detectado `fetch()`?
3. En la prueba 7, ¿qué vería la persona usuaria si no cancelaras la primera petición? ¿Ocurriría siempre?
4. ¿Qué te ha obligado a hacer `XMLHttpRequest` que `fetch()` resuelve solo?

### 11. Evaluación

La actividad evalúa dos criterios de la unidad. El CE07-a y el CE07-b se evalúan en el examen.

| Criterio { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Apartados { .table-content .table-bg-principal .table-cl-secundario } | Qué se valora { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| **CE07-c** · Utilizar los objetos relacionados | Partes A, B y C, y `leerJsonXhr()` | Las promesas, `Response`, `AbortController` y `XMLHttpRequest` se utilizan correctamente: la consulta muestra sus tres estados, los fallos se gestionan y las peticiones que ya no interesan se cancelan. |
| **CE07-d** · Identificar sus propiedades y sus métodos | Tabla de la parte D, captura del panel **Red** y preguntas | Cada miembro se identifica con su objeto, su clase (propiedad, método o evento), su tipo y su finalidad, y se relaciona con lo que ocurre en tu código. |

El profesorado te facilitará la rúbrica antes de empezar la actividad.

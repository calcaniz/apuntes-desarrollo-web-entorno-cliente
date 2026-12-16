---

title: UP07 · Consumo de APIs y gestión de datos externos · Actualizar la página

---

### 5.1. Del servidor a la pantalla

Hace años, guardar un formulario recargaba la página entera: se perdía la posición, lo que se había escrito en otros campos y el filtro del buscador. Hoy se actualiza solo lo que cambia:

```mermaid
flowchart LR
  A[Acción de la persona] --> B[Petición asíncrona]
  B --> C[Respuesta del servidor]
  C --> D[Cambia el estado: eventos.value]
  D --> E[Vue actualiza esa parte del DOM]
```

Nuestro trabajo termina en el cuarto paso: **cambiar el estado**. Tres operaciones cubren casi todo, siempre creando una lista nueva:

```ts
// Añadir
eventos.value = [...eventos.value, creado];

// Sustituir
eventos.value = eventos.value.map((e) => (e.id === cambiado.id ? cambiado : e));

// Quitar
resenas.value = resenas.value.filter((r) => r.id !== id);
```

Todo lo que depende de esas listas se actualiza también: el contador, el precio medio, la valoración de cada tarjeta.

!!! nota "¿Y volver a pedir la lista entera?"

    También es correcto, y más sencillo si un cambio afecta a muchos datos. A cambio, hace una petición más. Para añadir una reseña, basta con usar la respuesta.

### 5.2. Mientras se envía

Entre el clic y la respuesta pasa un tiempo en el que la persona no sabe si ha funcionado. Su reacción natural es volver a pulsar, y un segundo `POST` crea un segundo evento.

Una referencia indica que hay un envío en marcha:

```ts
const enviando = ref(false);

async function guardar(): Promise<void> {
  if (enviando.value) {
    return;
  }

  enviando.value = true;

  try {
    // Petición y actualización de la página.
  } catch (error) {
    // Mensaje.
  } finally {
    enviando.value = false;
  }
}
```

```vue
<button type="submit" :disabled="enviando">
  {{ enviando ? "Guardando…" : "Añadir evento" }}
</button>
```

El botón desactivado **comunica** que se está trabajando. El `if` del principio es la **protección**: cubre también el envío con la tecla Intro. Y `finally` garantiza que el botón vuelva, incluso si algo falla.

### 5.3. Los errores, en su sitio

La API indica qué campo está mal. Mostrar «Hay datos que no son correctos» al final del formulario obliga a buscar cuál. Con `ErrorApi` podemos poner cada mensaje junto a su campo:

```ts
const erroresServidor = ref<Record<string, string>>({});

// En el catch:
erroresServidor.value = error instanceof ErrorApi ? error.campos : {};
```

```vue
<p v-if="erroresServidor.nombre" class="error-campo">
  {{ erroresServidor.nombre }}
</p>
```

Dos detalles que se agradecen:

- **No borrar lo escrito.** El formulario se vacía solo cuando el servidor confirma.
- **Quitar los errores anteriores** al empezar otro envío, para no mezclar los de antes con los de ahora.

### 5.4. Esperar o adelantarse

Al borrar una reseña hay dos formas de trabajar:

| Aspecto { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Pesimista { .table-content .table-bg-principal .table-cl-secundario } | Optimista { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Cuándo cambia la página { .table-cl-secundario .table-text-bold } | Cuando responde el servidor. | Al momento. |
| Sensación { .table-cl-secundario .table-text-bold } | Se nota la espera. | Inmediata. |
| Si falla { .table-cl-secundario .table-text-bold } | Se avisa y no ha cambiado nada. | Hay que **deshacer** el cambio y avisar. |
| Conviene para { .table-cl-secundario .table-text-bold } | Crear, pagar, reservar. | Cambios pequeños, que casi nunca fallan y son fáciles de deshacer. |

La versión optimista necesita recordar cómo estaba todo:

```ts
async function borrarResena(resenaId: number): Promise<void> {
  const anteriores = resenas.value;                                     // 1. Recordar.
  resenas.value = anteriores.filter((r) => r.id !== resenaId);          // 2. Cambiar.

  try {
    await eliminarResena(resenaId);                                     // 3. Confirmar.
  } catch (error) {
    resenas.value = anteriores;                                         // 4. Deshacer.
    mensaje.value = `No se ha podido borrar la reseña. ${mensajeDeError(error)}`;
  }
}
```

Funciona porque `filter()` crea una lista nueva: `anteriores` no cambia. Con `splice()`, que modifica la original, no habría vuelta atrás.

Una reserva no puede ser optimista. Decir «Tienes tu entrada» y, dos segundos después, «Perdona, no» es peor que esperar.

### 5.5. Cuando los datos cambian fuera

Otras personas también usan FestWeb. Lo que ves en pantalla es una foto del momento en que se pidió. Hay varias formas de mantenerla al día:

| Forma { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Cómo { .table-content .table-bg-principal .table-cl-secundario } | Cuándo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| A petición | Un botón **Actualizar** | Datos que cambian poco. |
| Al volver | Al recuperar la conexión o volver a la pestaña | Casi siempre es buena idea. |
| Cada cierto tiempo | `setInterval()` | Basta con unos segundos de retraso. |
| En el momento | Server-Sent Events o WebSocket (UP06, apartado 9.2) | Chat, subastas, resultados en directo. |

La consulta periódica (*polling*) es la más sencilla, pero cada pestaña abierta hace peticiones sin parar. Elige un intervalo razonable, de decenas de segundos, y detén el temporizador al desmontar el componente.

Aun así, entre una actualización y la siguiente puede agotarse un evento. Quien tiene la última palabra es el servidor, que responde con un **409**. Entonces conviene explicarlo y **actualizar los datos**, porque los que se ven ya no son ciertos.

!!! example "Práctica guiada · Dos personas a la vez"

    Cuando termines la A07.02, abre FestWeb en dos ventanas, una al lado de la otra.

    1. En la primera, publica una reseña. ¿Aparece en la segunda? Pulsa **Actualizar**.
    2. Borra la misma reseña en las dos, primero en una y después en la otra. ¿Qué responde el servidor a la segunda? ¿Qué se ve en la página?
    3. En el panel del servidor, elige un retraso de 3 segundos. Compara la sensación al borrar una reseña, que es optimista, y al dar de alta un evento, que no lo es.
    4. Añade el fallo **Siempre, con un 500** y repite. ¿Se deshace el borrado? ¿Se conserva lo escrito en el formulario?
    5. Vuelve a dejar el servidor sin retraso ni fallos.

---

### Resumen de la sesión 2

- Un envío necesita `method`, la cabecera `Content-Type` y un `body` de texto: los objetos se convierten con `JSON.stringify()`.
- Se usa **lo que responde el servidor**, que incluye el `id` y otros datos que él decide. Un 204 no tiene contenido.
- `POST` no es idempotente: repetirlo puede duplicar datos. La petición `OPTIONS` es la comprobación previa de CORS.
- La validación del cliente ayuda; la del servidor garantiza.
- Para actualizar la página se cambia el estado, añadiendo, sustituyendo o quitando. Vue hace el resto.
- `enviando` evita los envíos dobles, y `finally` lo devuelve a `false`. Los errores de cada campo se muestran junto a él, sin borrar lo escrito.
- Una actualización optimista se adelanta al servidor y guarda lo anterior para poder deshacer.

### Autoevaluación de la sesión 2

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿En qué se diferencian `Content-Type` y `Accept`?"

    `Content-Type` describe el formato de lo que se envía en ese mensaje. `Accept` indica qué formato se quiere recibir (apartado 4.1).

??? question "2. Después de borrar una reseña con `pedir()` escribes `await respuesta.json()` y falla. ¿Por qué?"

    La respuesta es un 204: no tiene contenido que interpretar (apartado 4.3).

??? question "3. ¿Por qué no se puede reintentar automáticamente un `POST` que no ha recibido respuesta?"

    Porque quizá sí llegó. Repetirlo podría crear el recurso dos veces (apartado 4.4).

??? question "4. El formulario ya valida el nombre. ¿Por qué puede responder el servidor con un error en ese campo?"

    Porque comprueba reglas que el cliente no conoce, como que no esté repetido, y porque una petición puede no venir del formulario (apartado 4.6).

??? question "5. ¿Qué pasa si `enviando.value = false` está al final del `try` y no en `finally`?"

    Que, si la petición falla, no se ejecuta: el botón queda desactivado y no se puede volver a enviar (apartado 5.2).

??? question "6. ¿Harías optimista el botón de favoritos? ¿Y el de pagar?"

    El de favoritos sí: es un cambio pequeño y fácil de deshacer. El de pagar no: hay que esperar la confirmación (apartado 5.4).

??? question "7. En `borrarResena()`, ¿por qué no serviría `resenas.value.splice(…)`?"

    Porque modifica la lista original y `anteriores` es esa misma lista. No quedaría nada con lo que deshacer (apartado 5.4).

??? question "8. La página indica que quedan 2 entradas y, al reservar, llega un 409. ¿Es un fallo del programa?"

    No: alguien las ha reservado antes. Hay que explicarlo y volver a pedir los datos (apartado 5.5).

!!! salto-pagina-pdf ""

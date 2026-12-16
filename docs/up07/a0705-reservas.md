---

title: A07.05 · Reservas de entradas

---

## A07.05. Reservas de entradas

La cesta guarda qué entradas quiere cada persona, pero no las reserva: solo está en su navegador. En esta actividad enviarás la cesta al servidor, mostrarás la reserva confirmada y permitirás consultarla, descargar su justificante y anularla. Todo, sin recargar la página y en cualquier navegador.

Es la **actividad calificable** de la unidad. La realizarás de forma **individual y autónoma**, a partir del proyecto `festweb-vue` que dejaste en la versión `v0.7.0`. No incorpora nada nuevo: aplica lo que has practicado en las actividades A07.01 a A07.04.

| Parte { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué harás { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| A. El servicio | Comunicarte con la API de reservas y validar lo que llega. |
| B. Actualizar la página | Reservar, consultar y anular, con sus esperas y sus errores. |
| C. Los formatos | Enviar JSON y un formulario, y recibir JSON y CSV. |
| D. Los navegadores | Probar el resultado en varios motores y documentarlo. |

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad calificable |
| Criterios | CE07-e, CE07-f, CE07-g |
| Duración estimada | 3 horas |
| Realización | En casa, individual, con una validación de 3 minutos en clase |
| Herramientas | Vue 3, Vite, TypeScript, Node.js, Git (Git Flow), DevTools (Red) y dos navegadores con motores distintos, como mínimo |
| Punto de partida | Proyecto `festweb-vue` con la versión `v0.7.0` y el servidor de la unidad |
| Resultado | Reservas de entradas y versión `v0.7.1` publicada |
| Entrega | Proyecto comprimido y memoria en PDF, en Aules (apartado 9) |

!!! warning "Hay una validación individual"

    En las sesiones posteriores a la entrega harás una validación de unos **3 minutos**: explicarás una parte de tu código y harás en directo un cambio pequeño, por ejemplo añadir una cabecera, cambiar el momento en que se vacía la cesta o mostrar otro dato de la reserva.

    No tiene nota propia: sirve para comprobar que el trabajo es tuyo. Solo se califica lo que demuestres. Si no la superas, los criterios afectados quedan **pendientes** hasta que revises el trabajo y hagas una nueva comprobación. Entrega solo código que entiendas.

### 2. Preparar el proyecto

Desde `develop`, con `git status` limpio, inicia con Git Flow la funcionalidad `a07-05-reservas`. Confirma los cambios al terminar cada parte. Arranca `npm run api` y restaura los datos iniciales desde su panel.

!!! nota "Si no tienes la cesta de la A05.05"

    Puedes hacer la actividad igualmente y sin perder nota. Crea `src/domain/Cesta.ts` solo con la interfaz `LineaCesta` (`eventoId: number` y `cantidad: number`). En `App.vue`, en lugar de la cesta, usa una lista desplegable con los eventos y un campo numérico para la cantidad, y prepara con ellos un array con una sola línea. Donde el enunciado dice «vaciar la cesta», deja la cantidad a 0, que equivale a no tener ninguna línea. En las pruebas que hablan de añadir a la cesta, elige el evento y la cantidad.

**La API.** Estas son las operaciones que necesitarás:

| Operación { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Petición { .table-content .table-bg-principal .table-cl-secundario } | Respuesta correcta { .table-content .table-bg-principal .table-cl-secundario } | Errores { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| Reservar | `POST /reservas`, con JSON | `201` y la reserva | `400` con `campos` · `409` sin entradas suficientes |
| Consultar las de un correo | `GET /reservas?email=…` | `200` y una lista, que puede estar vacía | `400` |
| Justificante | `GET /reservas/:id`, con `Accept: text/csv` | `200` y el archivo | `404` |
| Anular | `DELETE /reservas/:id` | `204` | `404` |
| Avisos por correo | `POST /avisos`, con un formulario y el campo `email` | `201` | `400` |

Para reservar se envía:

```json
{
  "nombre": "Ana Pons",
  "email": "ana@correo.es",
  "lineas": [{ "eventoId": 2, "cantidad": 2 }]
}
```

Y se recibe:

```json
{
  "id": 1,
  "codigo": "FW-0001",
  "fecha": "2026-12-16T10:30:00.000Z",
  "nombre": "Ana Pons",
  "email": "ana@correo.es",
  "lineas": [
    { "eventoId": 2, "nombre": "Medusa Festival", "cantidad": 2, "precio": 49.9 }
  ],
  "total": 99.8
}
```

**El tipo.** Crea `src/domain/IReserva.ts` con las interfaces `ILineaReserva` e `IReserva`, a partir de ese ejemplo.

**Los estilos.** En `src/assets/main.css`:

```css
.reservas {
  width: min(700px, calc(100% - 2rem));
  margin: 2rem auto;
  padding: 1.5rem;
  border: 1px solid #ead9cb;
  border-radius: 1rem;
  background-color: #ffffff;
}

.reservas form {
  display: grid;
  gap: 1rem;
}

.reservas__lista {
  display: grid;
  gap: 0.75rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
}
```

### 3. Parte A · El servicio

Crea `src/services/reservas.ts`. Reutiliza `enviarJson()`, `leerJson()`, `construirRuta()` y `pedir()`: en este archivo no debe aparecer `fetch()`.

```ts
export interface DatosReserva {
  nombre: string;
  email: string;
  lineas: LineaCesta[];
}

export const esReservaValida = (dato: unknown): dato is IReserva => {
  /* TODO */
};

export const crearReserva = async (datos: DatosReserva): Promise<IReserva> => {
  /* TODO */
};

export const buscarReservas = async (email: string): Promise<IReserva[]> => {
  /* TODO */
};

export const anularReserva = async (id: number): Promise<void> => {
  /* TODO */
};
```

- `esReservaValida()` comprueba el tipo de todas las propiedades de `IReserva` y que `lineas` es un array.
- Si lo que llega no es válido, `crearReserva()` lanza un `Error` con el mensaje `La reserva recibida no tiene el formato esperado.`
- `buscarReservas()` lanza `Las reservas recibidas no tienen el formato esperado.` si no llega un array, y descarta los elementos no válidos.

El servicio no captura los errores: los deja pasar al componente.

### 4. Parte B · Actualizar la página

Crea `src/components/ReservaEntradas.vue`. Recibe las líneas de la cesta y avisa a `App.vue` cuando cambian las entradas:

```ts
const props = defineProps<{ lineas: readonly LineaCesta[] }>();
const emit = defineEmits<{ reservada: []; anulada: [] }>();
```

Contiene un formulario con el nombre, el correo electrónico, la casilla «Avisadme de los nuevos eventos» y dos botones, **Reservar** y **Ver mis reservas**; un párrafo para los mensajes, y la lista de reservas, con el código, el importe total y los botones **Justificante** y **Anular** en cada una. La plantilla es tuya: cada control necesita su etiqueta.

**Reservar:**

1. El botón está desactivado si la cesta está vacía y mientras se envía. Entonces muestra «Reservando…».
2. Un doble clic o la tecla Intro repetida no pueden crear dos reservas.
3. Si va bien, la reserva **aparece en la lista**, se muestra `Reserva FW-0001 confirmada.`, con su código, y se emite `reservada`.
4. Los errores de `campos` se muestran junto a su campo. El de `lineas`, junto al botón. Los demás, como el 409, en el párrafo de los mensajes. No se pierde nada de lo escrito ni se vacía la cesta.

**Ver mis reservas** busca las del correo escrito y las muestra. Si no hay ninguna, lo indica.

**Anular** es **optimista**: la reserva desaparece al momento. Si el servidor falla, vuelve a su sitio y se explica el motivo. Si va bien, se emite `anulada`.

**`App.vue`.** Muestra el componente después de la cesta y conecta sus dos eventos:

- Con `reservada`, vacía la cesta y pide de nuevo los eventos, para que las tarjetas muestren las entradas que quedan.
- Con `anulada`, pide de nuevo los eventos.

Para volver a pedirlos, reutiliza `refrescarCatalogo()`.

### 5. Parte C · Los formatos

Añade al servicio dos funciones:

```ts
export const pedirJustificante = async (id: number): Promise<Blob> => {
  /* TODO: la reserva, en CSV */
};

export const pedirAvisos = async (email: string): Promise<void> => {
  /* TODO: un formulario con el campo "email" */
};
```

- **Justificante** lo descarga con `descargar()`. El archivo se llama como el código de la reserva: `FW-0001.csv`.
- Si la casilla de los avisos está marcada, se envían **después** de confirmar la reserva. Si ese envío falla, la reserva sigue siendo válida. El mensaje debe indicarlo: `Reserva FW-0001 confirmada, pero no se han podido activar los avisos.`

En la memoria, completa esta tabla con **lo que veas en el panel Red**, no con lo que esperas ver:

| Petición { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué envía: método, dirección y `Content-Type` { .table-content .table-bg-principal .table-cl-secundario } | Qué pide: `Accept` { .table-content .table-bg-principal .table-cl-secundario } | Qué recibe: código y `Content-Type` { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| Reservar | | | |
| Ver mis reservas | | | |
| Justificante | | | |
| Avisos | | | |

Si una petición no envía alguna de las cabeceras, o no recibe contenido, indícalo.

### 6. Parte D · Los navegadores

Genera la versión final con `npm run build` y ábrela con `npm run preview`. Repite las pruebas 2, 4, 5, 6, 8 y 9 del apartado 7 en, al menos, **dos navegadores con motores distintos**. Si tienes acceso a los tres, mejor.

Incluye en la memoria:

1. Una **matriz** con las seis pruebas y los navegadores utilizados, con su versión y el sistema operativo. Anota también las diferencias que no sean errores, como el aspecto de un control o la forma de descargar.
2. Una **revisión de compatibilidad** con, al menos, **cuatro** funciones del navegador que utilice tu código en esta actividad, como `FormData` o `URL.createObjectURL()`. Consulta cada una en MDN:

| Función { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Archivo donde la usas { .table-content .table-bg-principal .table-cl-secundario } | Distintivo Baseline en MDN { .table-content .table-bg-principal .table-cl-secundario } | ¿Necesita una alternativa? ¿Por qué? { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| `FormData` | | | |
| … | | | |

Tu código no puede reconocer el navegador con `navigator.userAgent` ni comparar el texto de un error.

### 7. Pruebas de aceptación

Antes de empezar, restaura los datos iniciales en el panel del servidor, recarga FestWeb y vacía la cesta. Haz las pruebas en orden.

| N.º { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Prueba { .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| 1 | Con la cesta vacía, mirar el botón **Reservar**. | Está desactivado. |
| 2 | Añadir 2 entradas del Medusa Festival y reservar sin escribir el nombre ni el correo. | Un error junto a cada campo. La cesta no cambia. |
| 3 | Con un retraso de 3 segundos, completar los datos y pulsar varias veces **Reservar**. | «Reservando…». Un solo `POST`. «Reserva FW-0001 confirmada.», con 99,80 €. |
| 4 | Observar la página después de la prueba 3. Quita el retraso. | La cesta está vacía y la tarjeta del Medusa Festival pasa de 30 a 28 entradas, sin recargar. |
| 5 | Abrir FestWeb en dos ventanas, añadir en las dos 6 entradas de la Carrera Nocturna del Turia y reservar, primero en una y después en la otra. | En la segunda: «No quedan entradas suficientes de Carrera Nocturna del Turia: hay 4.» Su cesta conserva las 6. |
| 6 | Pulsar **Justificante** y abrir el archivo con una hoja de cálculo. | `FW-0001.csv`, con los datos en columnas y los acentos correctos. |
| 7 | Recargar, escribir el mismo correo y pulsar **Ver mis reservas**. Probar también con otro correo. | Aparecen las reservas de ese correo. Con el otro, se indica que no hay ninguna. |
| 8 | Anular la reserva `FW-0001`. | Desaparece al momento y la tarjeta vuelve a mostrar 30 entradas. |
| 9 | Con el fallo **Siempre, con un 500**, anular otra reserva. | Desaparece, vuelve a aparecer y se ve el motivo. Quita el fallo. |
| 10 | Añadir 7 entradas del Festival Mediterránea y reservar. | «Se pueden reservar 6 entradas por evento, como máximo.» |
| 11 | Vaciar la cesta, añadir una entrada de Jazz al Port y reservar con la casilla de los avisos marcada. | Dos peticiones: la reserva, en JSON, y los avisos, como formulario. |
| 12 | Ejecutar `npm run build`. | Termina sin errores de tipos ni de compilación. |

Si para la prueba 5 usas dos ventanas del mismo navegador, comparten la cesta guardada: añade las entradas en cada una **después** de haber abierto las dos. Con dos navegadores distintos no ocurre.

### 8. Publicar la versión

Con todas las pruebas superadas y `git status` limpio, finaliza la funcionalidad con Git Flow. Después inicia la versión `0.7.1` (rama `release/0.7.1`), comprueba otra vez `npm run build` y finalízala con la etiqueta `v0.7.1`.

### 9. Entrega

Sube a la tarea de Aules dos archivos:

| Archivo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Contenido { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `A07.05_Nombre_Apellido.zip` | El proyecto completo **sin** la carpeta `node_modules`, con la carpeta `.git` para que se pueda revisar el historial. |
| `A07.05_Nombre_Apellido.pdf` | Memoria breve, con el contenido que se indica debajo. |

La memoria contiene:

1. Una captura de la reserva confirmada y otra de la prueba 5, con el mensaje del servidor.
2. Una captura del panel **Red** en la prueba 3, en la que se vea un solo `POST`.
3. La tabla de los formatos de la parte C.
4. La matriz y la revisión de compatibilidad de la parte D, con una captura de FestWeb en cada navegador.
5. La salida de `npm run build` y una captura de `git log --oneline --graph --all` en la que se vea la etiqueta `v0.7.1`.
6. Las respuestas del apartado 10.
7. Una declaración del uso de herramientas de IA: cuál has usado, para qué parte y qué has cambiado de lo que te propuso. Si no has usado ninguna, indícalo.

En las capturas, utiliza un nombre y un correo inventados.

### 10. Preguntas

Responde en la memoria, en pocas líneas y refiriéndote a **tu** código:

1. Desde que se pulsa **Reservar** hasta que cambia la tarjeta, ¿qué peticiones se hacen y qué parte de la página modifica cada una?
2. ¿Por qué la reserva espera al servidor y la anulación no? ¿Qué pasaría si fuera al revés?
3. En la prueba 5, la página ya sabe cuántas entradas quedan. ¿Por qué hace falta que el servidor lo compruebe?
4. ¿Por qué no has indicado `Content-Type` en los avisos y sí en la reserva?
5. Si `crearReserva()` falla por la red, ¿debería reintentarse sola? ¿Qué podría hacer la persona para saber si se ha reservado?

### 11. Evaluación

La actividad evalúa los tres criterios de la unidad.

| Criterio { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Apartados { .table-content .table-bg-principal .table-cl-secundario } | Qué se valora { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| **CE07-e** · Comunicación asíncrona en la actualización dinámica del documento | Partes A y B, y preguntas 1, 2, 3 y 5 | La página cambia con lo que responde el servidor, sin recargarse: la reserva, la cesta, las entradas y la anulación. Se indican las esperas, se evitan los envíos dobles y los errores se muestran donde corresponde. |
| **CE07-f** · Distintos formatos en el envío y la recepción | Partes A y C, y pregunta 4 | Se envían y reciben correctamente JSON, formularios y CSV, con sus cabeceras, y la tabla recoge lo que se ve en el panel **Red**. |
| **CE07-g** · Funcionamiento en diferentes navegadores | Parte D | La aplicación funciona en dos motores o más, las pruebas están documentadas con sus versiones y se justifica la compatibilidad de las funciones utilizadas. |

El profesorado te facilitará la rúbrica antes de empezar la actividad.

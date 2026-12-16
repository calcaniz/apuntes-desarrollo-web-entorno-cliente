---

title: A08.05 · Mi agenda

---

## A08.05. Mi agenda

Los favoritos están en el catálogo y las reservas, en otra página. Para saber qué planes tienes este verano hay que mirar en los dos sitios. En esta actividad añadirás a FestWeb una vista nueva, **Mi agenda**, con los eventos favoritos y los reservados, agrupados por mes y lista para imprimir.

Es la **actividad calificable** de la unidad. La realizarás de forma **individual y autónoma**, a partir del proyecto `festweb-vue` que dejaste en la versión `v0.8.0`. No incorpora nada nuevo: aplica lo que has practicado en las actividades A08.01 a A08.04.

| Parte { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué harás { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| A. Los datos y las piezas | Un store, una función y un componente reutilizable. |
| B. La vista | Una página con su dirección, que une las piezas. |
| C. El aspecto | Tema claro, oscuro e impresión, solo con CSS. |
| D. Los navegadores | Una función con alternativa y una comparación del modelo. |
| E. Las librerías | Un informe para decidir si hace falta instalar algo. |

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad calificable |
| Criterios | CE06-f, CE06-g, CE06-h, CE07-h |
| Duración estimada | 3 horas |
| Realización | En casa, individual, con una validación de 3 minutos en clase |
| Herramientas | Vue 3, Vue Router, Pinia, Vite, TypeScript, Git (Git Flow), npm y dos navegadores con motores distintos, como mínimo |
| Punto de partida | Proyecto `festweb-vue` con la versión `v0.8.0` y el servidor de la UP07 |
| Resultado | Vista **Mi agenda** y versión `v0.8.1` publicada |
| Entrega | Proyecto comprimido y memoria en PDF, en Aules (apartado 10) |

!!! warning "Hay una validación individual"

    En las sesiones posteriores a la entrega harás una validación de unos **3 minutos**: explicarás una parte de tu código y harás en directo un cambio pequeño, por ejemplo mostrar otro dato de cada evento, usar `ListaAgrupada` en otra vista o cambiar un color en los dos temas.

    No tiene nota propia: sirve para comprobar que el trabajo es tuyo. Solo se califica lo que demuestres. Si no la superas, los criterios afectados quedan **pendientes** hasta que revises el trabajo y hagas una nueva comprobación. Entrega solo código que entiendas.

### 2. Preparar el proyecto

Desde `develop`, con `git status` limpio, inicia con Git Flow la funcionalidad `a08-05-agenda`. Confirma los cambios al terminar cada parte. Arranca `npm run api` y restaura los datos iniciales desde su panel.

!!! nota "Si no hiciste la A07.05"

    Puedes hacer la actividad igualmente y sin perder nota. Crea `src/domain/IReserva.ts` y, en `src/services/reservas.ts`, solo `esReservaValida()` y `buscarReservas()`, con las indicaciones de los apartados 2 y 3 de la [A07.05](../up07/a0705-reservas.md). Necesitarás también la interfaz `LineaCesta`, que se explica en ese mismo apartado 2.

    Para tener una reserva con la que probar, ejecuta esto en la consola del navegador, con FestWeb abierto:

    ```js
    await fetch("http://localhost:3000/api/reservas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre: "Ana Pons",
        email: "ana@correo.es",
        lineas: [{ eventoId: 1, cantidad: 2 }],
      }),
    });
    ```

### 3. Parte A · Los datos y las piezas

**La función.** Crea `src/utils/agenda.ts`:

```ts
export interface GrupoEventos {
  clave: string; // "2027-07"
  titulo: string; // "Julio de 2027"
  eventos: IEvento[];
}

export const agruparPorMes = (eventos: readonly IEvento[]): GrupoEventos[] => {
  /* TODO */
};
```

Los grupos van del mes más próximo al más lejano, y los eventos de cada grupo, por fecha. La función no modifica la lista que recibe. Para el título, usa `Intl.DateTimeFormat`, y no un array con los nombres de los meses.

**El store.** Crea `src/stores/agenda.ts`, que utiliza los stores del catálogo y de los favoritos:

| Comparte { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué es { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `reservas` | Las reservas encontradas. Vacío al empezar. |
| `buscando`, `mensaje` | El estado de la búsqueda. |
| `entradasDe(eventoId)` | Cuántas entradas hay reservadas de un evento, sumando todas las reservas. |
| `grupos` | Los eventos favoritos o con entradas reservadas, agrupados por mes. |
| `buscar(email)` | Pide las reservas de ese correo. No inicia una búsqueda si ya hay otra en marcha. |
| `vaciar()` | Quita los favoritos y olvida las reservas encontradas. No las anula en el servidor. |

Ningún dato se guarda dos veces: `grupos` se calcula a partir de lo que ya tienen los otros stores. Un evento que es favorito y además está reservado aparece **una sola vez**.

**El componente.** Crea `src/components/ListaAgrupada.vue`. Recibe los grupos y muestra un título y una lista por cada uno, pero **no decide cómo es cada elemento**: eso lo escribe quien lo usa.

```ts
const props = defineProps<{ grupos: readonly GrupoEventos[] }>();

defineSlots<{
  evento(props: { evento: IEvento }): unknown;
  vacio(): unknown;
}>();
```

Si no hay ningún grupo, muestra el slot `vacio`, con un texto por defecto. El componente no puede importar ningún store.

### 4. Parte B · La vista

Crea `src/views/AgendaView.vue`, con la ruta `/agenda`, de nombre `agenda`, carga diferida y el título **Mi agenda**. Añade el enlace al menú.

La vista contiene:

1. Un `<h1>` y un formulario con el correo electrónico, para añadir las reservas. Mientras busca, el botón está desactivado y muestra «Buscando…». Si no hay ninguna, «No hay reservas con ese correo.» Los errores también se muestran.
2. `<EstadoCarga>`, si el catálogo aún no ha llegado. La página debe funcionar al abrir `/agenda` directamente.
3. `<ListaAgrupada>`. Cada evento tiene un enlace a su ficha, la fecha, la localidad, las entradas reservadas, si las hay, y un botón **Quitar de favoritos**, si lo es.
4. Si la agenda está vacía, una explicación y un enlace al catálogo.
5. Un botón **Vaciar la agenda**, que solo aparece si hay algo y abre un `<dialog>` para confirmarlo, con los botones **Vaciar** y **Cancelar**.

La vista no ordena, no agrupa, no pide datos ni accede a `localStorage`. Si tienes que hacerlo, es que falta algo en la parte A.

### 5. Parte C · El aspecto

Da estilo a la vista en `src/assets/main.css` con estas condiciones:

- Se utilizan las variables de color de la A08.04. No hay ningún color escrito a mano, ni en el CSS nuevo ni en los archivos `.vue`.
- Se lee bien en los dos temas. Comprueba el contraste de **tres** parejas de texto y fondo en cada tema y anótalo en la memoria. El mínimo es 4,5.
- **Al imprimir**, solo quedan el título y los eventos agrupados: sin menú, formulario, botones ni pie, y con el tema claro, aunque en la pantalla esté activo el oscuro. Un mes no se divide entre dos páginas si cabe en una.
- El CSS no genera contenido: los textos están en la plantilla.

En la memoria, completa esta tabla con **tus** archivos de esta actividad:

| Faceta { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Archivos { .table-content .table-bg-principal .table-cl-secundario } | Qué cambio se podría hacer sin tocar las otras dos { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Contenido | | |
| Aspecto | | |
| Comportamiento | | |

### 6. Parte D · Los navegadores

**El código.** El diálogo de la confirmación se cierra al pulsar fuera **en cualquier navegador**. Reutiliza `activarCierreExterno()`, sin copiarla. No puedes reconocer el navegador con `navigator.userAgent`.

**Las pruebas.** Genera la versión final con `npm run build`, ábrela con `npm run preview` y repite las pruebas 2, 3, 5, 6, 8 y 9 del apartado 8 en, al menos, **dos navegadores con motores distintos**. Incluye en la memoria una matriz con los resultados, las versiones y el sistema operativo.

**El modelo.** Busca **cinco** diferencias entre los modelos de esos navegadores. Pueden ser miembros que faltan, que no son estándar o que se comportan de otra forma. Como máximo, **dos** pueden ser de la tabla de la A08.04:

| Miembro o comportamiento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Cómo lo he comprobado { .table-content .table-bg-principal .table-cl-secundario } | Navegador 1 { .table-content .table-bg-principal .table-cl-secundario } | Navegador 2 { .table-content .table-bg-principal .table-cl-secundario } | ¿Afecta a FestWeb? ¿Cómo se resolvería? { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|---|
| | | | | |

La comprobación es una instrucción que se pueda repetir en la consola. Para encontrar candidatas, compara lo que devuelve `Object.keys()` con varios prototipos, como `Element.prototype`, `Document.prototype` o `Navigator.prototype`, y busca después cada miembro en MDN.

### 7. Parte E · Las librerías

Alguien del equipo propone instalar una librería para la agenda. Prepara un informe de **una página**, como máximo, para decidirlo.

**1. Clasificar.** Al menos **seis** librerías que ayuden a actualizar una página de forma dinámica, de **tres tipos** distintos, como mínimo:

| Librería { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Tipo { .table-content .table-bg-principal .table-cl-secundario } | Qué parte del trabajo resuelve { .table-content .table-bg-principal .table-cl-secundario } | Cómo se incorpora a una página { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| | | | |

**2. Analizar.** Elige **tres del mismo tipo**, para que se puedan comparar, y que tengan sentido en la agenda. Por ejemplo, tres para pedir y conservar datos o tres para mostrar un calendario. Usa datos con su fuente y la fecha de la consulta:

| Pregunta { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Librería 1 { .table-content .table-bg-principal .table-cl-secundario } | Librería 2 { .table-content .table-bg-principal .table-cl-secundario } | Librería 3 { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| Qué aporta a la agenda | | | |
| Peso comprimido | | | |
| Última versión y fecha | | | |
| Descargas semanales | | | |
| Licencia | | | |
| Dependencias | | | |
| Qué habría que cambiar para quitarla | | | |

**3. Concluir.** En cuatro o cinco líneas: la **decisión**, los **motivos** y la **condición** que la haría cambiar. «No instalar ninguna» es una decisión válida, si está razonada.

No hace falta que instales ninguna. Si lo haces para medirla, que no llegue a `develop`.

### 8. Pruebas de aceptación

Antes de empezar, restaura los datos iniciales en el panel del servidor, quita todos los favoritos y crea una reserva de **2 entradas del Festival Mediterránea** con el correo `ana@correo.es`. Haz las pruebas en orden.

| N.º { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Prueba { .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| 1 | Pulsar **Mi agenda** en el menú. | Cambian la dirección y el título de la pestaña. Se explica que está vacía, con un enlace al catálogo. No se ve **Vaciar la agenda**. |
| 2 | Marcar como favoritos el Medusa Festival, Teatre al Carrer y Jazz al Port, y volver a la agenda. | «Julio de 2027», con Jazz al Port y Teatre al Carrer, en ese orden. «Agosto de 2027», con el Medusa Festival. |
| 3 | Recargar la página en `/agenda`. | Se ve la misma agenda. |
| 4 | Con el panel **Red** abierto, ir al catálogo y volver. | No se piden otra vez los eventos, salvo por la actualización periódica. |
| 5 | Escribir `ana@correo.es` y buscar, con un retraso de 3 segundos. | «Buscando…», con el botón desactivado. Después, en agosto aparece el Festival Mediterránea, con 2 entradas, antes del Medusa Festival. |
| 6 | Quita el retraso. Buscar con un correo sin reservas. | «No hay reservas con ese correo.» El Festival Mediterránea desaparece y los favoritos siguen. |
| 7 | Buscar otra vez `ana@correo.es` y marcar el Festival Mediterránea como favorito en su ficha. | En la agenda aparece una sola vez, con las entradas y el botón para quitarlo de favoritos. |
| 8 | Pulsar **Vaciar la agenda** y, después, fuera del diálogo. Repetir con **Esc** y con **Cancelar**. | Se cierra en los tres casos y no se ha borrado nada. |
| 9 | Activar el tema oscuro y abrir la vista previa de impresión. | Todo se lee en pantalla. En papel solo están el título y los eventos, con el texto oscuro. |
| 10 | Con el fallo **Siempre, con un 500**, buscar las reservas. | Después de los reintentos, se ve el motivo y el botón vuelve a estar activo. Quita el fallo. |
| 11 | Pulsar **Vaciar la agenda** y confirmar. Buscar de nuevo `ana@correo.es`. | La agenda queda vacía y el contador de favoritos, a cero. La reserva sigue en el servidor y vuelve a aparecer. |
| 12 | Ejecutar `npm run build`. | Termina sin errores. La agenda tiene su propio archivo JavaScript. |

### 9. Publicar la versión

Con todas las pruebas superadas y `git status` limpio, finaliza la funcionalidad con Git Flow. Después inicia la versión `0.8.1` (rama `release/0.8.1`), comprueba otra vez `npm run build` y finalízala con la etiqueta `v0.8.1`.

### 10. Entrega

Sube a la tarea de Aules dos archivos:

| Archivo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Contenido { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `A08.05_Nombre_Apellido.zip` | El proyecto completo **sin** la carpeta `node_modules`, con la carpeta `.git` para que se pueda revisar el historial. |
| `A08.05_Nombre_Apellido.pdf` | Memoria breve, con el contenido que se indica debajo. |

La memoria contiene:

1. Tres capturas de la agenda después de la prueba 7: en claro, en oscuro y en la vista previa de impresión.
2. Los contrastes y la tabla de las facetas de la parte C.
3. La matriz de pruebas y la tabla del modelo de la parte D, con una captura de la agenda en cada navegador.
4. El informe de la parte E.
5. La salida de `npm run build` y una captura de `git log --oneline --graph --all` en la que se vea la etiqueta `v0.8.1`.
6. Las respuestas del apartado 11.
7. Una declaración del uso de herramientas de IA: cuál has usado, para qué parte y qué has cambiado de lo que te propuso. Si no has usado ninguna, indícalo.

En las capturas, utiliza un nombre y un correo inventados.

### 11. Preguntas

Responde en la memoria, en pocas líneas y refiriéndote a **tu** código:

1. Quitas un favorito en la agenda. ¿Qué ocurre, paso a paso, hasta que desaparece de la lista y baja el contador?
2. ¿Por qué `ListaAgrupada` usa un slot para cada evento y no una propiedad más? Describe otra vista que podría usarla sin modificarla.
3. ¿Qué pasaría si `grupos` fuera un `ref` en lugar de un `computed`?
4. En un navegador sin `closedBy`, ¿qué líneas de tu código se ejecutan? ¿Cómo lo has comprobado?
5. ¿Por qué el correo se escribe en un campo y no forma parte de la dirección, como `/agenda/ana@correo.es`?

### 12. Evaluación

La actividad evalúa los cuatro criterios de la unidad.

| Criterio { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Apartados { .table-content .table-bg-principal .table-cl-secundario } | Qué se valora { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| **CE06-f** · Diferencias del modelo en diferentes navegadores | Parte D, tabla del modelo | Las cinco diferencias son reales, se pueden comprobar, indican las versiones y se explica si afectan a FestWeb. |
| **CE06-g** · Aplicaciones que funcionan con diferentes implementaciones del modelo | Parte D, código y pruebas, y pregunta 4 | La agenda funciona en dos motores o más. La diferencia se detecta preguntando por la función, está en un solo archivo y se han probado los dos caminos. |
| **CE06-h** · Independencia de contenido, aspecto y comportamiento | Partes A, B y C, y preguntas 1, 2, 3 y 5 | Cada dato y cada función están en su sitio, el componente es reutilizable y los temas y la impresión se resuelven solo con CSS. |
| **CE07-h** · Clasificación y análisis de librerías | Parte E | Las librerías están bien clasificadas, se comparan tres del mismo tipo con datos y fuentes, y la conclusión se deduce del análisis. |

El profesorado te facilitará la rúbrica antes de empezar la actividad.

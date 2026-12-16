---

title: A09.05 · Entradas nominativas

---

## A09.05. Entradas nominativas

Algunos festivales venden entradas **nominativas**: cada una lleva el nombre y el documento de quien va a usarla, y en la puerta se comprueba. En esta actividad añadirás a FestWeb una vista para indicar los asistentes a un evento, con datos que hay que validar de verdad: nombre, DNI o NIE, teléfono y código postal.

Es la **actividad calificable** de la unidad. La realizarás de forma **individual y autónoma**, a partir del proyecto `festweb-vue` que dejaste en la versión `v0.9.0`. No incorpora nada nuevo: aplica lo que has practicado en las actividades A09.01 a A09.04.

| Parte { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué harás { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| A. Los patrones | Tres expresiones regulares, explicadas pieza a pieza. |
| B. El documento | Una función que comprueba la forma y la letra de un DNI o un NIE. |
| C. La vista | Un formulario y la lista de asistentes. |
| D. Las pruebas | Pruebas automáticas que descubran seis defectos. |
| E. La documentación | TSDoc y README. |

!!! warning "Solo datos inventados"

    Un documento de identidad es un dato personal. No escribas el tuyo ni el de nadie, ni en la aplicación, ni en las pruebas, ni en las capturas. Estos números son inventados y su letra es correcta: `12345678Z`, `00000000T`, `X1234567L`, `Y0000000Z` y `Z0000000M`.

    Tampoco los uses en páginas externas, como los comprobadores de DNI.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad calificable |
| Criterios | CE05-g, CE05-h |
| Duración estimada | 3 horas |
| Realización | En casa, individual, con una validación de 3 minutos en clase |
| Herramientas | Vue 3, TypeScript, Vite, Vitest, Vue Test Utils y Git (Git Flow) |
| Punto de partida | Proyecto `festweb-vue` con la versión `v0.9.0` |
| Resultado | Vista de los asistentes, probada y documentada, y versión `v0.9.1` publicada |
| Entrega | Proyecto comprimido y memoria en PDF, en Aules (apartado 10) |

!!! warning "Hay una validación individual"

    En las sesiones posteriores a la entrega harás una validación de unos **3 minutos**: explicarás uno de tus patrones y harás en directo un cambio pequeño, por ejemplo admitir otro formato de teléfono, escribir una prueba para un caso que se te indique o decir qué prueba fallará al cambiar una línea.

    No tiene nota propia: sirve para comprobar que el trabajo es tuyo. Solo se califica lo que demuestres. Si no la superas, los criterios afectados quedan **pendientes** hasta que revises el trabajo y hagas una nueva comprobación. Entrega solo código que entiendas.

### 2. Preparar el proyecto

Desde `develop`, con `git status` limpio y todas las pruebas en verde, inicia con Git Flow la funcionalidad `a09-05-asistentes`. Confirma los cambios al terminar cada parte. El servidor no cambia: esta vista no le envía nada.

### 3. Parte A · Los patrones

Añade tres patrones a `src/utils/patrones.ts`:

| Constante { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Acepta { .table-content .table-bg-principal .table-cl-secundario } | Rechaza { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `NOMBRE_COMPLETO` | Un nombre y, al menos, un apellido, en cualquier idioma: `Ana Pons`, `Núria Vidal i Puig`, `Anna D'Ors`, `Marcel·la Sanz-Ruiz` | `Ana`, `Ana 2`, texto vacío |
| `TELEFONO` | Nueve cifras que empiezan por 6, 7, 8 o 9, con el prefijo `+34` o sin él: `612345678`, `+34961234567` | `512345678`, `61234567`, `6123456789`, `34612345678` |
| `CODIGO_POSTAL` | Cinco cifras. Las dos primeras son la provincia, de `01` a `52`: `01001`, `46800`, `52999` | `00123`, `53000`, `4680`, `468001` |

En la memoria, explica **pieza a pieza** los tres patrones y el de la parte B. Añade a cada lista **dos casos tuyos** que no estén en el enunciado:

| Pieza { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué significa { .table-content .table-bg-principal .table-cl-secundario } | Qué texto dejaría de funcionar sin ella { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| | | |

### 4. Parte B · El documento

La letra de un DNI no es un adorno: se calcula a partir del número y sirve para descubrir errores al copiarlo. Es el **resto** de dividir el número entre 23, buscado en esta lista:

```text
T R W A G M Y F P D X B N J Z S Q V H L C K E
0 1 2 3 …                                   22
```

Por ejemplo, `12345678 % 23` es 14, y en la posición 14 está la `Z`. Un **NIE** empieza por `X`, `Y` o `Z`, que se cambian por 0, 1 y 2 antes de hacer la cuenta: `X1234567` es `01234567`.

Crea `src/utils/documentos.ts`:

```ts
/** Deja el documento en mayúsculas y sin espacios, puntos ni guiones: «12.345.678-z» → «12345678Z». */
export const normalizarDocumento = (texto: string): string => {
  /* TODO */
};

export const esDocumentoValido = (documento: string): boolean => {
  /* TODO */
};

export const documentoValido = (): Regla => {
  /* TODO */
};

/** Muestra solo cuatro caracteres: «12345678Z» → «***4567**». */
export const ocultarDocumento = (documento: string): string => {
  /* TODO */
};
```

- `esDocumentoValido()` recibe el documento **ya normalizado**. Comprueba la forma con una sola expresión regular, para el DNI y para el NIE, y obtiene sus partes con **grupos con nombre**.
- `documentoValido()` es la regla para el esquema. Admite el documento escrito de cualquier forma razonable.

### 5. Parte C · La vista

**El formulario.** Crea `src/components/FormularioAsistente.vue` con `useFormulario()` y `CampoFormulario`:

| Campo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Se valida { .table-content .table-bg-principal .table-cl-secundario } | Se guarda { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Nombre y apellidos | Obligatorio y `NOMBRE_COMPLETO` | Sin espacios de más |
| DNI o NIE | Obligatorio, `documentoValido()` y sin repetir | Normalizado |
| Teléfono | Obligatorio y `TELEFONO`. Admite espacios: `612 345 678` | Sin espacios |
| Código postal | Obligatorio y `CODIGO_POSTAL` | Tal como está |

Recibe en la propiedad `documentos` los que ya están en la lista, para no admitir dos veces a la misma persona, y emite `anadido` con un `IAsistente`. No sabe cuántos caben ni qué se hace con ellos. Después de añadir uno, se vacía y el foco vuelve al primer campo.

**La vista.** Crea `src/views/AsistentesView.vue`, con la ruta `/eventos/:id/asistentes`, que solo admite números, y un enlace en la ficha del evento. Contiene:

1. El título, con el nombre del evento, y cuántos asistentes hay: «2 de 6 asistentes».
2. La lista, con el nombre y el documento **oculto** con `ocultarDocumento()`, y un botón **Quitar** en cada uno que diga a quién quita.
3. El formulario, que desaparece al llegar a **6**, con un aviso en su lugar.

Los asistentes están **solo en la memoria**: no se guardan en `localStorage`, no se envían al servidor y no aparecen en la dirección. Se pierden al salir de la vista, y eso es lo que se quiere.

### 6. Parte D · Las pruebas

Escribe las pruebas junto a cada pieza, en su carpeta `__tests__`:

| Archivo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué comprueba, como mínimo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `patrones.test.ts` u otro | Los tres patrones nuevos: lo que aceptan y lo que rechazan. |
| `documentos.test.ts` | Las cuatro funciones, con DNI, los tres tipos de NIE, letras equivocadas y formas incorrectas. |
| `FormularioAsistente.test.ts` | Con datos correctos, emite el asistente normalizado. Con un error o un documento repetido, no emite nada y explica por qué. |

Después, comprueba que sirven. Introduce estos seis defectos **de uno en uno**, ejecuta las pruebas y deshaz el cambio:

| N.º { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Defecto { .table-content .table-bg-principal .table-cl-secundario } | Prueba que falla { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| 1 | `esDocumentoValido()` comprueba la forma, pero no la letra. | |
| 2 | En un NIE, la `Y` se cambia por 0 en lugar de por 1. | |
| 3 | `CODIGO_POSTAL` acepta cinco cifras cualesquiera. | |
| 4 | A `TELEFONO` le falta el `$`. | |
| 5 | El formulario emite el documento tal como se ha escrito. | |
| 6 | El formulario admite un documento repetido. | |

Completa la tabla en la memoria con el nombre de la prueba que descubre cada uno e incluye una captura de **uno** de los fallos. Si alguno no hace fallar ninguna, falta una prueba.

### 7. Parte E · La documentación

- **TSDoc** en las funciones de `documentos.ts`. En `esDocumentoValido()`, explica el cálculo, que no se deduce al leer el código.
- Una línea y un ejemplo en cada patrón.
- Los mensajes de los errores explican **cómo se escribe** el dato.
- En el **README**, un apartado sobre las pruebas, con los comandos y lo que se comprueba, y otro sobre los datos personales: cuáles pide esta vista y qué se hace con ellos.
- No quedan comentarios que repitan el código, ni `TODO`, ni código comentado.

### 8. Pruebas de aceptación

Además de las automáticas, haz estas a mano y en orden:

| N.º { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Prueba { .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| 1 | Abrir la ficha de Jazz al Port y pulsar el enlace de los asistentes. | Cambian la dirección y el título. «0 de 6 asistentes». No hay errores a la vista. |
| 2 | Enviar el formulario vacío. | Cuatro errores. El foco está en el nombre. |
| 3 | Escribir `Ana` y salir del campo. Completarlo con `Ana Pons`. | Pide los apellidos. Después, el error desaparece. |
| 4 | Documento `12.345.678-a`. | Avisa de que el número y la letra no coinciden. |
| 5 | Documento `12.345.678-z`, teléfono `612 345 678` y código postal `46800`. Enviar. | «1 de 6 asistentes». En la lista, `Ana Pons · ***4567**`. El formulario está vacío. |
| 6 | Añadir a `Núria Vidal i Puig`, con `12345678Z`. | Se rechaza: ya hay un asistente con ese documento. |
| 7 | Cambiarlo por `X1234567L` y enviar. | «2 de 6 asistentes». |
| 8 | Quitar a Ana y volver a añadirla con el mismo documento. | Se admite. |
| 9 | Código postal `53000`. | Se rechaza y se explica cómo escribirlo. |
| 10 | Llegar a 6 asistentes y quitar uno. | El formulario desaparece y vuelve a aparecer. |
| 11 | Mirar la dirección, **Aplicación** → **Almacenamiento local** y el panel **Red**. | Ningún dato de los asistentes. |
| 12 | `npm run test:run`, con el servidor parado, y `npm run build`. | Las pruebas pasan y la compilación termina sin errores. |

Para la prueba 10 necesitas más documentos. Calcula la letra con tu propia función o utiliza los del principio y `00000001R`.

### 9. Publicar la versión

Con todas las pruebas superadas y `git status` limpio, finaliza la funcionalidad con Git Flow. Después inicia la versión `0.9.1` (rama `release/0.9.1`), comprueba otra vez `npm run test:run` y `npm run build`, y finalízala con la etiqueta `v0.9.1`.

### 10. Entrega

Sube a la tarea de Aules dos archivos:

| Archivo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Contenido { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `A09.05_Nombre_Apellido.zip` | El proyecto completo **sin** las carpetas `node_modules` y `coverage`, con la carpeta `.git` para que se pueda revisar el historial. |
| `A09.05_Nombre_Apellido.pdf` | Memoria breve, con el contenido que se indica debajo. |

La memoria contiene:

1. Dos capturas de la vista: con errores y después de la prueba 7.
2. La explicación de los cuatro patrones y tus casos, de las partes A y B.
3. La tabla de los seis defectos, con la captura de un fallo.
4. La salida de `npm run test:run` y las líneas de `patrones.ts`, `documentos.ts` y `FormularioAsistente.vue` en el informe de cobertura. Si queda algo sin cubrir, explica por qué.
5. Una captura de la ayuda que enseña el editor al pasar el ratón por `esDocumentoValido()`.
6. Una captura de `git log --oneline --graph --all` en la que se vea la etiqueta `v0.9.1`.
7. Las respuestas del apartado 11.
8. Una declaración del uso de herramientas de IA: cuál has usado, para qué parte y qué has cambiado de lo que te propuso. Si no has usado ninguna, indícalo.

### 11. Preguntas

Responde en la memoria, en pocas líneas y refiriéndote a **tu** código:

1. ¿Qué parte de la validación de un DNI resuelve tu expresión regular y cuál no puede resolver? ¿Por qué?
2. `normalizarDocumento()` corrige `12.345.678-z`. ¿Por qué no corrige también la letra equivocada, si sabe calcular la buena?
3. Elige una de tus pruebas del formulario. ¿Seguiría pasando si alguien reescribiera el componente por dentro? ¿Por qué?
4. ¿Qué defecto podría tener tu vista que no descubriera ninguna de tus pruebas? ¿Cómo lo comprobarías?
5. Si la aplicación fuera real, los datos llegarían al servidor. ¿Qué tendría que hacer él con la validación? ¿Y qué no debería hacer con los documentos?

### 12. Evaluación

La actividad evalúa dos de los criterios de la unidad. El CE05-e y el CE05-f ya se calificaron en la A04.06.

| Criterio { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Apartados { .table-content .table-bg-principal .table-cl-secundario } | Qué se valora { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| **CE05-g** · Expresiones regulares para facilitar la validación | Partes A, B y C, y preguntas 1 y 2 | Los patrones aceptan y rechazan lo que deben, se combinan con las reglas del formulario, se obtienen las partes con grupos, se limpian y ocultan datos, y se explican pieza a pieza. |
| **CE05-h** · Código probado y documentado | Partes D y E, y preguntas 3, 4 y 5 | Las pruebas son independientes, comprueban el comportamiento y descubren los seis defectos. La documentación y el README aportan lo que el código no dice. |

El profesorado te facilitará la rúbrica antes de empezar la actividad.

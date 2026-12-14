---

title: UP05 · Funciones, colecciones, objetos y módulos · Relación curricular

---

### 1.1. Identificación de la unidad

| Cabecera { .table-oculta .table-full-container .table-content } | Cabecera |
|---|---|
| **Título** { .table-main-column .table-bg-principal .table-cl-secundario } | UP05 · Funciones, colecciones, objetos y módulos |
| **Duración** { .table-main-column .table-bg-principal .table-cl-secundario } | 24 horas |
| **Resultados** { .table-main-column .table-bg-principal .table-cl-secundario } | RA03 · RA04 |
| **Criterios** { .table-main-column .table-bg-principal .table-cl-secundario } | CE03-a · CE03-g · CE03-h · CE04-a · CE04-b · CE04-c · CE04-d · CE04-e · CE04-j · CE04-k |

!!! salto-pagina-pdf ""

### 1.2. Resultados de aprendizaje

| RA03 { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|
| Escribe código, identificando y aplicando las funcionalidades aportadas por los objetos predefinidos del lenguaje. |

| RA04 { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|
| Programa código para clientes web analizando y utilizando estructuras definidas por el usuario. |

### 1.3. Mapa de criterios de evaluación

| CE { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Dónde se trabaja { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| CE03-a { .table-cl-secundario .table-text-bold } | Se han identificado los objetos predefinidos del lenguaje. | Apartado 2 · A05.01 |
| CE03-g { .table-cl-secundario .table-text-bold } | Se han utilizado mecanismos de almacenamiento y recuperación de información. | Apartados 8 y 9 · A05.03 y A05.05 |
| CE03-h { .table-cl-secundario .table-text-bold } | Se han depurado y documentado los programas. | Apartado 11 · A05.04 y A05.05 |
| CE04-a { .table-cl-secundario .table-text-bold } | Se han clasificado y utilizado las funciones predefinidas del lenguaje. | Apartado 3 · A05.01 |
| CE04-b { .table-cl-secundario .table-text-bold } | Se han creado y utilizado funciones definidas por el usuario. | Apartados 3, 4 y 5 · A05.01 y A05.02 |
| CE04-c { .table-cl-secundario .table-text-bold } | Se han reconocido las características del lenguaje relativas a la creación y uso de arrays. | Apartados 6 y 7 · A05.02 |
| CE04-d { .table-cl-secundario .table-text-bold } | Se han creado y utilizado arrays. | Apartados 6 y 7 · A05.02 y A05.03 |
| CE04-e { .table-cl-secundario .table-text-bold } | Se han reconocido las características de orientación a objetos del lenguaje. | Apartados 2 y 8 · A05.03 y A05.05 |
| CE04-j { .table-cl-secundario .table-text-bold } | Se han identificado y aplicado mecanismos y patrones de reutilización de código. | Apartados 5 y 10 · todas las actividades, A05.05 |
| CE04-k { .table-cl-secundario .table-text-bold } | Se han depurado y documentado los programas. | Apartado 11 · A05.04 y A05.05 |

!!! salto-pagina-pdf ""

### 1.4. Presentación de la unidad

Al terminar la UP04, FestWeb ya es una aplicación de Vue: genera su catálogo con el componente `EventoCard` a partir de un array reactivo de eventos, responde a los clics y añade eventos nuevos desde un formulario validado. Pero casi todo ese código vive en un único componente, `App.vue`, que guarda los datos, valida el formulario y gestiona la interacción. Cada nueva función hace el archivo más largo y más difícil de entender.

En esta unidad **organizaremos y reutilizaremos el código**: lo dividiremos en funciones con una sola tarea, procesaremos colecciones de eventos sin escribir bucles a mano, guardaremos la información para que no se pierda al recargar y repartiremos el programa en módulos y componentes con responsabilidades claras.

!!! pregunta "Pregunta de partida"

    Si FestWeb tuviera cientos de eventos, ¿sería razonable programar cada búsqueda, cada cálculo y cada cambio de formato directamente dentro de `App.vue`?

Al terminar la unidad seremos capaces de:

- Utilizar los objetos predefinidos de JavaScript: `String`, `Number`, `Math`, `Date`, `Object` y `JSON`.
- Crear funciones tipadas con parámetros opcionales, valores predeterminados, objetos de opciones y funciones flecha.
- Utilizar callbacks y funciones de orden superior.
- Crear arrays y procesarlos con `find()`, `filter()`, `map()`, `reduce()` y `sort()`, y mostrar el resultado con `computed()` y `v-for`.
- Enlazar los formularios con el estado mediante `v-model`.
- Guardar y recuperar datos con JSON y Web Storage, sin que unos datos dañados detengan la aplicación, y guardar cada cambio con `watch()`.
- Dividir la aplicación en módulos y componentes, depurarla con las herramientas del navegador y documentarla con TSDoc.

!!! salto-pagina-pdf ""

### 1.5. Punto de partida

La unidad continúa el proyecto **`festweb-vue`** de las actividades **A04.05** y **A04.06**, en su propio repositorio, desde la versión `v0.4.0`. Ese es su punto de partida:

```text
festweb-vue/src/
├── assets/
│   └── main.css             Estilos de FestWeb.
├── components/
│   ├── EventoCard.vue       Tarjeta de un evento: recibe el evento y sus reseñas, y emite «inscribir» y «verResenas».
│   └── PanelResenas.vue     Panel de reseñas de un evento (A04.06).
├── datos/
│   └── resenasIniciales.ts  Reseñas de partida (A04.06).
├── domain/
│   ├── IEvento.ts           Interfaz del evento.
│   └── IResena.ts           Interfaz de la reseña (A04.06).
├── utils/
│   └── valoracion.ts        Texto de la valoración y estrellas (A04.06).
├── App.vue                  Estado (eventos, reseñas y mensaje), catálogo y formulario de alta.
└── main.ts                  Crea la aplicación de Vue.
```

`App.vue` guarda los eventos y las reseñas en un `ref()` y genera las tarjetas con `v-for`. El formulario de alta es el de la A04.04: sus controles se obtienen con referencias de plantilla dentro de `onMounted()`, donde se registran las validaciones y el envío. En la A05.02 lo migraremos a `v-model`. Las reseñas no cambian durante la unidad: las actividades solo tienen que **conservarlas** al modificar `EventoCard.vue` y `App.vue`.

Los conceptos de esta unidad (funciones, colecciones, almacenamiento y módulos) son de TypeScript y no dependen del framework: las funciones de `utils` y `services` que escribiremos se podrían usar igual en una aplicación sin Vue. Vue se encarga de la interfaz: mostrar el estado y avisarnos de las acciones de la persona usuaria.

Los eventos se describen con la interfaz `IEvento`, situada en `src/domain/IEvento.ts`. En la A05.01 la ampliaremos con tres propiedades para gestionar la venta de entradas; los ejemplos de estos apuntes ya utilizan la interfaz ampliada:

```ts
export interface IEvento {
  id: number;
  nombre: string;
  categoria: string;
  localidad: string;
  fecha: string;              // Siempre en formato "AAAA-MM-DD".
  imagen: string;
  textoAlternativo: string;
  destacado: boolean;
  precioEntrada: number;      // Nuevo en la A05.01.
  aforoTotal: number;         // Nuevo en la A05.01.
  entradasVendidas: number;   // Nuevo en la A05.01.
}
```

Y estos son los tres eventos con los que trabajaremos en los ejemplos:

| Evento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Categoría { .table-content .table-bg-principal .table-cl-secundario } | Localidad { .table-content .table-bg-principal .table-cl-secundario } | Fecha { .table-content .table-bg-principal .table-cl-secundario } | Precio { .table-content .table-bg-principal .table-cl-secundario } | Aforo { .table-content .table-bg-principal .table-cl-secundario } | Vendidas { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|---|---|---|
| Festival Mediterránea | Música | Gandia, Valencia | 2027-08-14 | 35 | 5000 | 3200 |
| Medusa Festival | Música electrónica | Cullera, Valencia | 2027-08-16 | 49.9 | 12000 | 11970 |
| Nits al Castell | Teatro | Xàtiva, Valencia | 2027-08-21 | 0 | 400 | 400 |

Conviene que recuerdes de las unidades anteriores:

- Los tipos de TypeScript, las interfaces y la diferencia entre `let` y `const` (UP02 y UP03).
- Las clases, sus propiedades privadas y sus *getters* (UP03).
- Los componentes de Vue: propiedades con `defineProps()`, eventos con `defineEmits()`, estado con `ref()`, listas con `v-for` y referencias de plantilla con `onMounted()` (UP04, apartado 7).
- La validación de formularios con `setCustomValidity()` y `checkValidity()` (UP04).

!!! salto-pagina-pdf ""

### 1.6. Organización de la unidad

La unidad se trabaja en **cuatro sesiones**. Cada sesión empieza con sus objetivos, incluye prácticas guiadas cortas, termina con un resumen y una autoevaluación, y se cierra con una actividad.

| Sesión { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Apartados { .table-content .table-bg-principal .table-cl-secundario } | Actividad { .table-content .table-bg-principal .table-cl-secundario } | Criterios { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| **S1. Objetos y funciones** | 2. Objetos predefinidos · 3. Funciones · 4. Parámetros, retorno y funciones flecha | A05.01. Utilidades de formato | CE03-a, CE04-a, CE04-b |
| **S2. Callbacks y colecciones** | 5. Callbacks y funciones de orden superior · 6. Arrays · 7. Procesamiento de colecciones | A05.02. Buscador del catálogo | CE04-b, CE04-c, CE04-d, CE04-j |
| **S3. Persistencia** | 8. JSON · 9. Almacenamiento web | A05.03. Favoritos y datos guardados | CE03-g, CE04-d, CE04-e |
| **S4. Módulos y calidad** | 10. Módulos · 11. Depuración y documentación | A05.04. Módulos, depuración y documentación | CE03-h, CE04-j, CE04-k |
| **Trabajo autónomo** | Toda la unidad | A05.05. Cesta de entradas (**calificable**) | CE03-g, CE03-h, CE04-e, CE04-j, CE04-k |

!!! info "Evaluación de la unidad"

    Las actividades A05.01 a A05.04 son **formativas**: se trabajan en clase con su laboratorio y sirven para practicar y recibir corrección inmediata. La **A05.05. Cesta de entradas** es la actividad **calificable**: individual, de unas dos horas de trabajo autónomo, y evalúa los criterios CE03-g, CE03-h, CE04-e, CE04-j y CE04-k. El resto de criterios de la unidad se evalúa en el examen.

!!! info "Actividades encadenadas"

    Las cuatro actividades construyen **el mismo proyecto**, `festweb-vue`, en el mismo repositorio: cada una parte de lo que la anterior integró en `develop`. Los laboratorios también están encadenados: cada uno utiliza el código que escribiste en el anterior. Por ejemplo, el buscador de la A05.02 muestra los precios con **tu** `formatearPrecio()` de la A05.01.

    Al terminar cada laboratorio descargarás el **archivo del proyecto** (`FestWeb_UP05_Nombre_Apellido.json`). Guarda siempre la última versión: el laboratorio siguiente puede cargarlo si cambias de ordenador. Si te falta una actividad, puedes continuar con la versión del profesorado; el informe lo indicará.

!!! info "Ramas de la unidad"

    Como en las unidades anteriores, cada actividad se desarrolla en su rama de Git Flow, ahora en el repositorio `festweb-vue`: `feature/a05-01-utilidades-formato`, `feature/a05-02-buscador-catalogo`, `feature/a05-03-favoritos-persistencia` y `feature/a05-04-modulos-calidad`. Al terminar la A05.04 se cierra la versión de la unidad con la rama `release/up05` y la etiqueta `v0.5.0`. La A05.05 se desarrolla en `feature/a05-05-cesta-entradas` y se publica como `v0.5.1`.

!!! tip "Cómo trabajar cada sesión"

    1. Lee los objetivos de la sesión.
    2. Estudia los apartados en orden. Los recuadros **Práctica guiada** se hacen con el ordenador delante: son cortos y preparan la actividad.
    3. Repasa el resumen final.
    4. Responde la autoevaluación **antes** de abrir las soluciones. Si fallas una pregunta, vuelve al apartado indicado.
    5. Realiza la actividad de la sesión: primero en el laboratorio y después en tu proyecto.

!!! salto-pagina-pdf ""

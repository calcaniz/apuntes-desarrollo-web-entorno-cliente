---

title: UP04 · Modelo de objetos del navegador, DOM y eventos · Relación curricular

---

### 1.1. Identificación de la unidad

| Cabecera { .table-oculta .table-full-container .table-content } | Cabecera |
|---|---|
| **Título** { .table-main-column .table-bg-principal .table-cl-secundario } | UP04 · Modelo de objetos del navegador, DOM y eventos |
| **Duración** { .table-main-column .table-bg-principal .table-cl-secundario } | 24 horas |
| **Resultados** { .table-main-column .table-bg-principal .table-cl-secundario } | RA03 · RA05 · RA06 |
| **Criterios** { .table-main-column .table-bg-principal .table-cl-secundario } | CE03-b · CE03-c · CE03-d · CE03-e · CE03-f · CE05-a · CE05-b · CE05-c · CE05-d · CE05-e · CE05-f · CE06-a · CE06-b · CE06-c · CE06-d · CE06-e |

!!! salto-pagina-pdf ""

### 1.2. Resultados de aprendizaje

| RA03 { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|
| Escribe código, identificando y aplicando las funcionalidades aportadas por los objetos predefinidos del lenguaje. |

| RA05 { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|
| Desarrolla aplicaciones web interactivas integrando mecanismos de manejo de eventos. |

| RA06 { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|
| Desarrolla aplicaciones web analizando y aplicando las características del modelo de objetos del documento. |


!!! salto-pagina-pdf ""

### 1.3. Mapa de criterios de evaluación

| CE { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Dónde se trabaja { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| CE03-b { .table-cl-secundario .table-text-bold } | Se han analizado los objetos referentes a las ventanas del navegador y los documentos web que contienen. | Apartados 2 y 3 · A04.01 · A04.06 |
| CE03-c { .table-cl-secundario .table-text-bold } | Se han escrito sentencias que utilicen los objetos predefinidos del lenguaje para cambiar el aspecto del navegador y el documento que contiene. | Apartados 3 y 4 · A04.01 y A04.02 · A04.06 |
| CE03-d { .table-cl-secundario .table-text-bold } | Se han generado textos y etiquetas como resultado de la ejecución de código en el navegador. | Apartado 4 · A04.02 · A04.06 |
| CE03-e { .table-cl-secundario .table-text-bold } | Se han escrito sentencias que utilicen los objetos predefinidos del lenguaje para interactuar con el usuario. | Apartados 5 y 6 · A04.03 y A04.04 · A04.06 |
| CE03-f { .table-cl-secundario .table-text-bold } | Se han utilizado las características propias del lenguaje en documentos compuestos por varias ventanas. | Apartado 3.4 · A04.06 |
| CE05-a { .table-cl-secundario .table-text-bold } | Se han reconocido las posibilidades del lenguaje de marcas relativas a la captura de los eventos producidos. | Apartados 5 y 7 · A04.03 y A04.05 · A04.06 |
| CE05-b { .table-cl-secundario .table-text-bold } | Se han identificado las características del lenguaje de programación relativas a la gestión de los eventos. | Apartado 5 · A04.03 · A04.06 |
| CE05-c { .table-cl-secundario .table-text-bold } | Se han diferenciado los tipos de eventos que se pueden manejar. | Apartados 5 y 6 · A04.03 y A04.04 · A04.06 |
| CE05-d { .table-cl-secundario .table-text-bold } | Se ha creado un código que capture y utilice eventos. | Apartados 5 a 7 · A04.03 a A04.05 · A04.06 |
| CE05-e { .table-cl-secundario .table-text-bold } | Se han reconocido las capacidades del lenguaje relativas a la gestión de formularios web. | Apartado 6 · A04.04 · A04.06 |
| CE05-f { .table-cl-secundario .table-text-bold } | Se han validado formularios web utilizando eventos. | Apartado 6 · A04.04 · A04.06 |
| CE06-a { .table-cl-secundario .table-text-bold } | Se ha reconocido el modelo de objetos del documento de una página web. | Apartados 2 y 3 · A04.01 · A04.06 |
| CE06-b { .table-cl-secundario .table-text-bold } | Se han identificado los objetos del modelo, sus propiedades y métodos. | Apartados 3 y 4 · A04.01 y A04.02 · A04.06 |
| CE06-c { .table-cl-secundario .table-text-bold } | Se ha creado y verificado un código que acceda a la estructura del documento. | Apartado 3 · A04.01 · A04.06 |
| CE06-d { .table-cl-secundario .table-text-bold } | Se han creado nuevos elementos de la estructura y modificado elementos ya existentes. | Apartados 4 y 7 · A04.02 y A04.05 · A04.06 |
| CE06-e { .table-cl-secundario .table-text-bold } | Se han asociado acciones a los eventos del modelo. | Apartados 5 a 7 · A04.03 a A04.05 · A04.06 |

!!! salto-pagina-pdf ""

### 1.4. Presentación de la unidad

Al terminar la UP03, FestWeb tiene un modelo de objetos completo, pero todavía vive en la consola: la página que ve la persona usuaria no cambia aunque cambien los datos. En esta unidad conectaremos el código con la página.

Primero conoceremos los objetos que ofrece el navegador: el **BOM**, que representa la ventana, y el **DOM**, que representa el documento. Después generaremos el catálogo de eventos desde TypeScript, haremos que responda a los clics y añadiremos un formulario validado para dar de alta eventos nuevos. Por último, construiremos el mismo catálogo con **componentes de Vue**, para comparar las dos formas de trabajar.

!!! pregunta "Pregunta de partida"

    Si mañana FestWeb tiene cincuenta eventos nuevos, ¿hay que escribir cincuenta tarjetas en el HTML? ¿Y si cada tarjeta tiene un botón, hay que programar cincuenta botones?

Al terminar la unidad seremos capaces de:

- Distinguir el BOM del DOM y consultar la información del navegador.
- Seleccionar elementos y recorrer el árbol DOM, con los tipos de TypeScript adecuados.
- Modificar el contenido, los atributos y las clases de los elementos, y crear elementos nuevos a partir de datos.
- Responder a las acciones de la persona usuaria con eventos, burbujeo y delegación.
- Validar formularios con HTML, con la API de validación y con reglas propias.
- Construir una interfaz con componentes de Vue, propiedades, eventos y estado reactivo.

!!! salto-pagina-pdf ""

### 1.5. Punto de partida: FestWeb llega al navegador

Seguimos en el repositorio de FestWeb, con la versión `v0.3.0` publicada al final de la UP03. En la A04.01 incorporaremos una nueva página de FestWeb, preparada para trabajar con el DOM: el catálogo tiene el identificador `#catalogo`, cada tarjeta lleva la clase `.evento` y su identificador en `data-evento-id`, y las imágenes están en `public/imagenes`.

```text
festweb/
├── index.html                ← nueva página (A04.01), formulario (A04.04)
├── public/
│   └── imagenes/             ← A04.01
└── src/
    ├── main.ts               ← código de la interfaz
    ├── configuracion.ts
    ├── style.css             ← nuevos estilos (A04.01)
    └── domain/
        ├── IEvento.ts        ← datos del catálogo (A04.02)
        ├── Evento.ts         ← clases de la UP03
        ├── Ubicacion.ts
        ├── Organizador.ts
        └── Reserva.ts
```

Cada sesión añade una capa de comportamiento a la página:

| Actividad { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | FestWeb { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| A04.01 | Incorpora la nueva página y localiza sus elementos con el BOM y el DOM. |
| A04.02 | Genera las tarjetas del catálogo desde un array de eventos. |
| A04.03 | Responde a los clics con un único manejador en el catálogo. |
| A04.04 | Añade eventos nuevos desde un formulario validado. Cierra la versión `v0.4.0`. |
| A04.05 | Construye el mismo catálogo y el formulario de alta con componentes de Vue, en un repositorio nuevo, `festweb-vue`. |
| A04.06 | Añade reseñas a los eventos de `festweb-vue`. Es la actividad calificable y publica la versión `v0.4.0` de ese repositorio, el punto de partida de la UP05. |

!!! info "La A04.05, en un repositorio aparte"

    El proyecto en Vue se crea con su propia plantilla, así que no puede ser una rama más del repositorio de FestWeb. Lo crearemos en un repositorio nuevo, `festweb-vue`, que también trabajará con Git Flow. En la A04.05 trasladaremos a Vue el catálogo y el formulario de alta de la A04.04, en la A04.06 le añadiremos las reseñas y la **UP05 continuará este proyecto**, `festweb-vue`. El repositorio de FestWeb sin framework queda cerrado en la versión `v0.4.0`.

!!! salto-pagina-pdf ""

### 1.6. Organización de la unidad

La unidad se trabaja en **cinco sesiones**. Cada sesión empieza con sus objetivos, incluye prácticas guiadas cortas, termina con un resumen y una autoevaluación, y se cierra con una actividad. Al final, la A04.06 se realiza como trabajo autónomo.

| Sesión { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Apartados { .table-content .table-bg-principal .table-cl-secundario } | Actividad { .table-content .table-bg-principal .table-cl-secundario } | Criterios { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| **S1. El navegador y el DOM** | 2. Introducción a Vue y al entorno del navegador · 3. BOM, árbol DOM y selección de elementos | A04.01. Radiografía de FestWeb | CE03-b, CE03-c, CE03-f, CE06-a, CE06-b, CE06-c |
| **S2. Crear y modificar elementos** | 4. Modificación y creación dinámica del DOM | A04.02. Generación dinámica del catálogo | CE03-c, CE03-d, CE06-b, CE06-d |
| **S3. Eventos** | 5. Eventos e interacción con el usuario | A04.03. Catálogo interactivo | CE03-e, CE05-a, CE05-b, CE05-c, CE05-d, CE06-e |
| **S4. Formularios** | 6. Formularios y validación | A04.04. Alta de eventos | CE03-e, CE05-c, CE05-d, CE05-e, CE05-f |
| **S5. Componentes de Vue** | 7. Del DOM imperativo a los componentes de Vue | A04.05. FestWeb con componentes Vue | CE05-a, CE05-d, CE06-d, CE06-e |
| **Trabajo autónomo** | Toda la unidad | A04.06. Reseñas de eventos (**calificable**) | Todos los criterios de la unidad |

!!! info "Evaluación de la unidad"

    Las actividades A04.01 a A04.05 son **formativas**: se trabajan en clase y sirven para practicar y recibir corrección inmediata. La **A04.06. Reseñas de eventos** es la actividad **calificable**: individual, de unas tres horas de trabajo autónomo, sobre el proyecto `festweb-vue`. Evalúa todos los criterios de la unidad, los de reconocimiento a través de las preguntas de la memoria.

!!! info "Laboratorios del DOM"

    Las cuatro primeras actividades empiezan en un **laboratorio del DOM**, que trabaja sobre la misma página de FestWeb: resalta los elementos que selecciona tu código, muestra el árbol DOM, simula pulsaciones y envíos del formulario, y comprueba cada respuesta al momento. Al terminar descargarás el **informe en PDF** para entregarlo en Aules.

!!! info "Ramas de la unidad"

    Cada actividad se desarrolla en su rama de Git Flow: `feature/a04-01-radiografia-festweb`, `feature/a04-02-generacion-catalogo`, `feature/a04-03-catalogo-interactivo` y `feature/a04-04-alta-eventos`. Al terminar la A04.04 se cierra la versión de la unidad con la rama `release/up04` y la etiqueta `v0.4.0`. En `festweb-vue`, la A04.05 y la A04.06 usan las ramas `feature/catalogo-componentes` y `feature/a04-06-resenas-eventos`, y la A04.06 publica la versión `v0.4.0` de ese repositorio (rama `release/up04`).

!!! tip "Cómo trabajar cada sesión"

    1. Lee los objetivos de la sesión.
    2. Estudia los apartados en orden. Los recuadros **Práctica guiada** se hacen con el ordenador delante, en la consola del navegador o en tu proyecto: son cortos y preparan la actividad.
    3. Repasa el resumen final.
    4. Responde la autoevaluación **antes** de abrir las soluciones. Si fallas una pregunta, vuelve al apartado indicado.
    5. Realiza la actividad de la sesión: primero en el laboratorio y después en tu proyecto.

!!! salto-pagina-pdf ""

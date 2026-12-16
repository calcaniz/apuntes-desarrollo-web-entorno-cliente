---

title: UP08 · Desarrollo de componentes con Vue · Relación curricular

---

### 1.1. Identificación de la unidad

| Cabecera { .table-oculta .table-full-container .table-content } | Cabecera |
|---|---|
| **Título** { .table-main-column .table-bg-principal .table-cl-secundario } | UP08 · Desarrollo de componentes con Vue |
| **Duración** { .table-main-column .table-bg-principal .table-cl-secundario } | 18 horas |
| **Resultados** { .table-main-column .table-bg-principal .table-cl-secundario } | RA06 · RA07 |
| **Criterios** { .table-main-column .table-bg-principal .table-cl-secundario } | CE06-f · CE06-g · CE06-h · CE07-h |

!!! salto-pagina-pdf ""

### 1.2. Resultados de aprendizaje

| RA { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| RA06 { .table-cl-secundario .table-text-bold } | Desarrolla aplicaciones web analizando y aplicando las características del modelo de objetos del documento. |
| RA07 { .table-cl-secundario .table-text-bold } | Desarrolla aplicaciones web dinámicas, reconociendo y aplicando mecanismos de comunicación asíncrona entre cliente y servidor. |

### 1.3. Mapa de criterios de evaluación

| CE { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-content .table-bg-principal .table-cl-secundario } | Dónde se trabaja { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| CE06-f { .table-cl-secundario .table-text-bold } | Se han identificado las diferencias que presenta el modelo en diferentes navegadores. | Apartado 10 · A08.04 y A08.05 |
| CE06-g { .table-cl-secundario .table-text-bold } | Se han programado aplicaciones web de forma que funcionen en navegadores con diferentes implementaciones del modelo. | Apartado 10 · A08.04 y A08.05 |
| CE06-h { .table-cl-secundario .table-text-bold } | Se han independizado las tres facetas (contenido, aspecto y comportamiento), en aplicaciones web. | Apartados 2 a 9 · A08.01 a A08.05 |
| CE07-h { .table-cl-secundario .table-text-bold } | Se han clasificado y analizado librerías que faciliten la incorporación de las tecnologías de actualización dinámica a la estructura de un documento web. | Apartado 11 · A08.04 y A08.05 |

Los criterios CE06-a a CE06-e se han trabajado en la UP04, y los criterios CE07-a a CE07-g, en la UP06 y la UP07. El último del RA07, sobre los *frameworks*, se trabajará en la UP10.

!!! salto-pagina-pdf ""

### 1.4. Presentación de la unidad

FestWeb hace muchas cosas, y casi todas pasan por `App.vue`: el buscador, el formulario, la carga, las reseñas, los carteles, los programas… Cada función nueva añade otra variable, otra función y otra línea en una plantilla que ya cuesta leer. Y toda la aplicación tiene una sola dirección: no puedes enviar a nadie el enlace de un concierto.

En esta unidad no añadiremos muchas funciones: **ordenaremos** las que hay, con las tres herramientas que usa cualquier aplicación de Vue de cierto tamaño. Los **componentes reutilizables** son piezas que sirven en más de un sitio. **Vue Router** da una dirección a cada vista. **Pinia** guarda el estado que comparten varias vistas.

!!! pregunta "Pregunta de partida"

    Abre `App.vue` y cuenta sus líneas, sus `ref()` y sus funciones. Si otra persona del equipo tuviera que cambiar el buscador mientras tú cambias el formulario, ¿podríais trabajar a la vez sin estorbaros?

Al terminar la unidad seremos capaces de:

- Crear componentes que se puedan reutilizar, con su propio `v-model` y con huecos para el contenido.
- Extraer a un *composable* la lógica que se repite.
- Dividir la aplicación en vistas, cada una con su dirección.
- Compartir el estado entre vistas sin pasarlo de componente en componente.
- Separar el contenido, el aspecto y el comportamiento de una aplicación.
- Identificar en qué se diferencian los navegadores y escribir código que funcione en todos.
- Clasificar librerías y decidir con criterio cuál usar, o si hace falta alguna.

!!! salto-pagina-pdf ""

### 1.5. Punto de partida

La unidad continúa el proyecto **`festweb-vue`** desde la versión `v0.7.1`, con las reservas de la A07.05. Si no has terminado esa actividad, parte de la `v0.7.0`. El servidor es el mismo: no cambia.

```text
festweb-vue/
├── servidor/                    El servidor de la UP07.
└── src/
    ├── assets/main.css          Todos los estilos.
    ├── components/              CatalogoEventos, EventoCard, EstadoCarga, PanelPrograma…
    ├── domain/                  IEvento, IResena, IActuacion, Cesta…
    ├── services/                almacenamiento.ts, catalogo.ts, peticiones.ts…
    ├── utils/                   formato.ts, colecciones.ts, errores.ts…
    └── App.vue                  Casi todo lo demás.
```

Al terminar habrá tres carpetas nuevas: `composables/`, `router/` y `stores/`, además de `views/`, con una vista por dirección.

| Ahora { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Al terminar la unidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `App.vue` contiene el estado y la lógica de toda la página. | `App.vue` solo tiene la cabecera, el menú y el pie. |
| Hay una dirección para todo. | Cada evento, el formulario y la cesta tienen la suya. |
| Los datos bajan y los avisos suben, de componente en componente. | Los datos compartidos están en *stores*. |
| Cargar, esperar y mostrar un error se escribe en cada componente. | Se escribe una vez y se reutiliza. |
| Los colores están repetidos por toda la hoja de estilos. | Son variables, y hay tema claro y oscuro. |

Conviene que recuerdes de las unidades anteriores:

- Las propiedades, los eventos y `v-model` de Vue (UP04, apartado 7).
- `computed`, `watch` y las funciones que no modifican los datos que reciben (UP05).
- `AbortController` y los tres estados de una carga (UP06, apartados 7 y 11).
- La mejora progresiva y los tres motores (UP07, apartado 8).

!!! salto-pagina-pdf ""

### 1.6. Organización de la unidad

La unidad se trabaja en **cuatro sesiones**. Cada sesión empieza con sus objetivos, incluye prácticas guiadas cortas, termina con un resumen y una autoevaluación, y se cierra con una actividad.

| Sesión { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Apartados { .table-content .table-bg-principal .table-cl-secundario } | Actividad { .table-content .table-bg-principal .table-cl-secundario } | Criterios { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| **S1. Componentes reutilizables** | 2. Comunicación entre componentes · 3. Slots · 4. Composables | A08.01. Piezas reutilizables | CE06-h |
| **S2. Vistas y direcciones** | 5. Vue Router · 6. Parámetros y navegación | A08.02. Una dirección para cada vista | CE06-h |
| **S3. Estado compartido** | 7. Pinia · 8. Diseñar los stores | A08.03. Un estado para toda la aplicación | CE06-h |
| **S4. Facetas, navegadores y librerías** | 9. Las tres facetas · 10. El modelo en cada navegador · 11. Librerías | A08.04. Tres facetas y varios navegadores | CE06-f, CE06-g, CE06-h, CE07-h |
| **Trabajo autónomo** | Toda la unidad | A08.05. Mi agenda (**calificable**) | CE06-f, CE06-g, CE06-h, CE07-h |

!!! info "Evaluación de la unidad"

    Las actividades A08.01 a A08.04 son **formativas**: se trabajan en clase con su laboratorio y sirven para practicar y recibir corrección inmediata. La **A08.05. Mi agenda** es la actividad **calificable**: individual, en casa, con una breve validación en clase, y evalúa los cuatro criterios de la unidad.

!!! info "Actividades encadenadas"

    Las cuatro actividades construyen **el mismo proyecto**, `festweb-vue`. Los laboratorios también están encadenados: cada uno usa el código que escribiste en los anteriores. Al terminar cada laboratorio descargarás el **archivo del proyecto** (`FestWeb_UP08_Nombre_Apellido.json`). Guarda siempre la última versión por si cambias de ordenador. Si te falta una actividad, puedes continuar con la versión del profesorado; el informe lo indicará.

!!! info "Ramas de la unidad"

    Cada actividad se desarrolla en su rama de Git Flow: `feature/a08-01-componentes`, `feature/a08-02-rutas`, `feature/a08-03-stores` y `feature/a08-04-facetas`. Al terminar la A08.04 se cierra la versión de la unidad con la rama `release/up08` y la etiqueta `v0.8.0`. La A08.05 se desarrolla en `feature/a08-05-agenda` y se publica como `v0.8.1`.

!!! warning "Ordenar sin romper"

    Cambiar la organización de un programa sin cambiar lo que hace se llama **refactorizar**. Se hace en pasos pequeños: un cambio, `npm run type-check`, una prueba en el navegador y un *commit*. Si algo falla, sabrás qué paso ha sido y podrás volver al anterior.

!!! salto-pagina-pdf ""

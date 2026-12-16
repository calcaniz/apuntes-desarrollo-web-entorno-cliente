---

title: UP07 · Consumo de APIs y gestión de datos externos · Relación curricular

---

### 1.1. Identificación de la unidad

| Cabecera { .table-oculta .table-full-container .table-content } | Cabecera |
|---|---|
| **Título** { .table-main-column .table-bg-principal .table-cl-secundario } | UP07 · Consumo de APIs y gestión de datos externos |
| **Duración** { .table-main-column .table-bg-principal .table-cl-secundario } | 22 horas |
| **Resultados** { .table-main-column .table-bg-principal .table-cl-secundario } | RA07 |
| **Criterios** { .table-main-column .table-bg-principal .table-cl-secundario } | CE07-e · CE07-f · CE07-g |

!!! salto-pagina-pdf ""

### 1.2. Resultado de aprendizaje

| RA07 { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|
| Desarrolla aplicaciones web dinámicas, reconociendo y aplicando mecanismos de comunicación asíncrona entre cliente y servidor. |

### 1.3. Mapa de criterios de evaluación

| CE { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-content .table-bg-principal .table-cl-secundario } | Dónde se trabaja { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| CE07-e { .table-cl-secundario .table-text-bold } | Se ha utilizado comunicación asíncrona en la actualización dinámica del documento web. | Apartados 2 a 5 · A07.01, A07.02 y A07.05 |
| CE07-f { .table-cl-secundario .table-text-bold } | Se han utilizado distintos formatos en el envío y recepción de información. | Apartados 4, 6 y 7 · A07.02, A07.03 y A07.05 |
| CE07-g { .table-cl-secundario .table-text-bold } | Se han programado aplicaciones web asíncronas de forma que funcionen en diferentes navegadores. | Apartados 8 y 9 · A07.04 y A07.05 |

Los criterios CE07-a a CE07-d se han trabajado en la UP06. Los dos que quedan, sobre las librerías y los *frameworks*, se trabajarán en la UP08 y en la UP10.

!!! salto-pagina-pdf ""

### 1.4. Presentación de la unidad

Al terminar la UP06, FestWeb pide sus datos con `fetch()`, pero solo sabe **leer** archivos que no cambian. Si das de alta un evento, se queda en tu navegador: nadie más lo verá. Si alguien compra la última entrada de un concierto, tu página seguirá ofreciéndola.

Para que todas las personas vean lo mismo, los datos tienen que estar en un solo sitio, un **servidor**, y la aplicación tiene que poder consultarlos y modificarlos. El acuerdo que indica qué se le puede pedir a ese servidor, y cómo, es una **API**.

!!! pregunta "Pregunta de partida"

    Queda una entrada para un concierto. Dos personas la ven en su pantalla y pulsan **Reservar** con un segundo de diferencia. ¿Quién decide quién se la queda? ¿Qué debería ver la otra persona?

Al terminar la unidad seremos capaces de:

- Leer la documentación de una API REST y saber qué petición hay que hacer en cada caso.
- Consultar, crear, modificar y borrar datos de un servidor.
- Actualizar solo la parte de la página que ha cambiado, sin recargarla y sin perder lo que la persona estaba haciendo.
- Mostrar los errores del servidor donde se puedan entender y corregir.
- Enviar y recibir JSON, formularios, archivos, XML y CSV.
- Comprobar que la aplicación funciona en varios navegadores y prever lo que falta en alguno.
- Recuperarse de los fallos pasajeros de la red sin repetir operaciones peligrosas.

!!! info "El servidor se te entrega hecho"

    En este módulo programamos el cliente. Usaremos un servidor pequeño, escrito con Node.js, que ya está terminado y que arrancarás en tu ordenador. No tienes que modificarlo, aunque puedes leerlo: está en un solo archivo comentado.

!!! salto-pagina-pdf ""

### 1.5. Punto de partida

La unidad continúa el proyecto **`festweb-vue`** desde la versión `v0.6.1`, con la consulta de disponibilidad de la A06.05. Si no has terminado esa actividad, parte de la `v0.6.0`.

```text
festweb-vue/
├── public/datos/                eventos.json, resenas.json, disponibilidad/
└── src/
    ├── components/              CatalogoEventos, EventoCard, EstadoCarga, PanelResenas…
    ├── domain/                  IEvento, IResena, IDisponibilidad, Cesta.
    ├── services/
    │   ├── almacenamiento.ts    guardarX(), recuperarX(), esEventoValido().
    │   ├── catalogo.ts          cargarEventos(), cargarResenas(), cargarCatalogo().
    │   └── peticiones.ts        leerJson().
    ├── utils/                   formato.ts, colecciones.ts, errores.ts, tiempo.ts…
    └── App.vue
```

| Ahora { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Al terminar la unidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Los datos están en archivos JSON que no cambian. | Están en un servidor, y la aplicación los modifica. |
| Un evento nuevo se guarda en este navegador. | Se guarda en el servidor, que le asigna su identificador. |
| Para ver los cambios hay que recargar la página. | La página se actualiza sola. |
| Solo se intercambia JSON. | También formularios, imágenes, XML y CSV. |
| Se prueba en un navegador. | Se comprueba en los tres motores principales. |

Conviene que recuerdes de las unidades anteriores:

- El modelo cliente-servidor, las partes de una URL y el origen (UP01, apartados 3 y 5.5).
- `async`, `await`, `try...catch...finally` y los tres estados de una carga (UP06, apartados 6 y 7).
- `fetch()`, `Response`, `respuesta.ok` y `AbortController` (UP06, apartados 10 y 11).
- Los predicados de tipo, como `esEventoValido()` (UP05, apartado 8).

!!! salto-pagina-pdf ""

### 1.6. Organización de la unidad

La unidad se trabaja en **cuatro sesiones**. Cada sesión empieza con sus objetivos, incluye prácticas guiadas cortas, termina con un resumen y una autoevaluación, y se cierra con una actividad.

| Sesión { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Apartados { .table-content .table-bg-principal .table-cl-secundario } | Actividad { .table-content .table-bg-principal .table-cl-secundario } | Criterios { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| **S1. Leer de una API** | 2. APIs REST · 3. Leer datos de una API | A07.01. El catálogo desde la API | CE07-e |
| **S2. Modificar los datos** | 4. Enviar datos · 5. Actualizar la página | A07.02. Crear y borrar sin recargar | CE07-e, CE07-f |
| **S3. Formatos** | 6. Formatos de intercambio · 7. Archivos, XML y CSV | A07.03. Carteles, programas y exportación | CE07-f |
| **S4. Todos los navegadores** | 8. Un código, varios navegadores · 9. Peticiones robustas | A07.04. FestWeb en cualquier navegador | CE07-g |
| **Trabajo autónomo** | Toda la unidad | A07.05. Reservas de entradas (**calificable**) | CE07-e, CE07-f, CE07-g |

!!! info "Evaluación de la unidad"

    Las actividades A07.01 a A07.04 son **formativas**: se trabajan en clase con su laboratorio y sirven para practicar y recibir corrección inmediata. La **A07.05. Reservas de entradas** es la actividad **calificable**: individual, en casa, con una breve validación en clase, y evalúa los tres criterios de la unidad.

!!! info "Actividades encadenadas"

    Las cuatro actividades construyen **el mismo proyecto**, `festweb-vue`. Los laboratorios también están encadenados: cada uno usa el código que escribiste en los anteriores. Al terminar cada laboratorio descargarás el **archivo del proyecto** (`FestWeb_UP07_Nombre_Apellido.json`). Guarda siempre la última versión por si cambias de ordenador. Si te falta una actividad, puedes continuar con la versión del profesorado; el informe lo indicará.

!!! info "Ramas de la unidad"

    Cada actividad se desarrolla en su rama de Git Flow: `feature/a07-01-api`, `feature/a07-02-crear-borrar`, `feature/a07-03-formatos` y `feature/a07-04-navegadores`. Al terminar la A07.04 se cierra la versión de la unidad con la rama `release/up07` y la etiqueta `v0.7.0`. La A07.05 se desarrolla en `feature/a07-05-reservas` y se publica como `v0.7.1`.

!!! tip "Dos terminales abiertas"

    Durante toda la unidad necesitarás dos programas en marcha a la vez: `npm run dev`, que sirve la aplicación, y `npm run api`, que sirve los datos. Abre una terminal para cada uno. Si FestWeb dice que no puede conectar con el servidor, comprueba primero que la segunda sigue abierta.

!!! salto-pagina-pdf ""

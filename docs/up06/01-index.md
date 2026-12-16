---

title: UP06 · Programación asíncrona · Relación curricular

---

### 1.1. Identificación de la unidad

| Cabecera { .table-oculta .table-full-container .table-content } | Cabecera |
|---|---|
| **Título** { .table-main-column .table-bg-principal .table-cl-secundario } | UP06 · Programación asíncrona |
| **Duración** { .table-main-column .table-bg-principal .table-cl-secundario } | 20 horas |
| **Resultados** { .table-main-column .table-bg-principal .table-cl-secundario } | RA07 |
| **Criterios** { .table-main-column .table-bg-principal .table-cl-secundario } | CE07-a · CE07-b · CE07-c · CE07-d |

!!! salto-pagina-pdf ""

### 1.2. Resultado de aprendizaje

| RA07 { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|
| Desarrolla aplicaciones web dinámicas, reconociendo y aplicando mecanismos de comunicación asíncrona entre cliente y servidor. |

### 1.3. Mapa de criterios de evaluación

| CE { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-content .table-bg-principal .table-cl-secundario } | Dónde se trabaja { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| CE07-a { .table-cl-secundario .table-text-bold } | Se han evaluado las ventajas e inconvenientes de utilizar mecanismos de comunicación asíncrona entre cliente y servidor web. | Apartado 2 · A06.01 |
| CE07-b { .table-cl-secundario .table-text-bold } | Se han analizado los mecanismos disponibles para el establecimiento de la comunicación asíncrona. | Apartados 3, 4 y 9 · A06.01, A06.02 y A06.04 |
| CE07-c { .table-cl-secundario .table-text-bold } | Se han utilizado los objetos relacionados. | Apartados 4 a 11 · A06.02 a A06.05 |
| CE07-d { .table-cl-secundario .table-text-bold } | Se han identificado sus propiedades y sus métodos. | Apartados 4, 5, 9, 10 y 11 · A06.02 a A06.05 |

El resto de criterios del RA07 se trabaja en las unidades siguientes: la actualización de la página con datos de un servidor y los formatos de envío y recepción, en la UP07; las librerías y los *frameworks*, en la UP08 y la UP10.

!!! salto-pagina-pdf ""

### 1.4. Presentación de la unidad

Al terminar la UP05, FestWeb está bien organizada, pero lleva todos sus datos **dentro del código**: los ocho eventos están escritos en `eventosIniciales.ts`. Para cambiar un precio hay que modificar el programa, compilarlo y publicarlo otra vez. En una aplicación real, los datos llegan de fuera, y eso cambia una cosa fundamental: **hay que esperarlos**.

Esperar parece sencillo, pero plantea preguntas nuevas. ¿Qué hace la página mientras tanto? ¿Qué se muestra si la respuesta tarda diez segundos? ¿Y si no llega? ¿Y si la persona se cansa y pulsa otro botón?

!!! pregunta "Pregunta de partida"

    Abres FestWeb en el tren, con mala cobertura, y durante seis segundos solo ves una página en blanco. ¿Qué pensarías? ¿Qué debería mostrarte la aplicación?

En esta unidad aprenderemos a escribir **código asíncrono**: código que pide algo, continúa con su trabajo y sabe qué hacer cuando llega la respuesta, tanto si es buena como si no lo es.

Al terminar la unidad seremos capaces de:

- Explicar por qué una página web no puede quedarse parada esperando, y qué se gana y qué se complica al no hacerlo.
- Predecir en qué orden se ejecuta un programa con temporizadores y promesas.
- Crear y usar promesas con `then()`, `catch()` y `finally()`.
- Escribir código asíncrono con `async` y `await`, y gestionar sus errores con `try...catch`.
- Mostrar en Vue los estados de una carga: cargando, lista y fallida.
- Pedir un archivo JSON con `XMLHttpRequest` y con `fetch()`, conocer los objetos que intervienen y comprobar la respuesta.
- Cancelar una petición, ponerle un límite de tiempo y analizarla en el panel **Red**.

!!! info "Hasta dónde llega esta unidad"

    En la UP06 solo **leeremos** archivos JSON que están en nuestro propio proyecto. En la UP07 trabajaremos con una API: enviaremos datos, usaremos distintos formatos y actualizaremos la información de un servidor.

!!! salto-pagina-pdf ""

### 1.5. Punto de partida

La unidad continúa el proyecto **`festweb-vue`** desde la versión `v0.5.1`, con la cesta de la A05.05. Si no has terminado esa actividad, parte de la `v0.5.0`: la cesta no es necesaria.

```text
festweb-vue/src/
├── assets/main.css
├── components/
│   ├── CatalogoEventos.vue      Resumen y tarjetas.
│   ├── CestaEntradas.vue        Cesta (A05.05).
│   ├── EventoCard.vue
│   └── PanelResenas.vue
├── datos/
│   ├── eventosIniciales.ts      Los ocho eventos, escritos en el código.
│   └── resenasIniciales.ts
├── domain/                      IEvento, IResena, Cesta.
├── services/
│   └── almacenamiento.ts        guardarX(), recuperarX(), esEventoValido().
├── utils/                       formato.ts, colecciones.ts, valoracion.ts.
├── App.vue                      Estado y coordinación.
└── main.ts
```

Esto es lo que habrá cambiado al terminar:

| Ahora { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Al terminar la unidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Los eventos y las reseñas están en archivos TypeScript. | Están en archivos JSON, en `public/datos`, y la aplicación los pide al abrirse. |
| El catálogo aparece al instante. | Hay un aviso de carga y, si algo falla, un mensaje con un botón para reintentar. |
| `App.vue` empieza con los eventos. | `App.vue` empieza sin eventos y los recibe después. |

Conviene que recuerdes de las unidades anteriores:

- El modelo cliente-servidor, las peticiones y los códigos de estado (UP01, apartado 3).
- Las funciones flecha, los callbacks y la diferencia entre enviar una función y ejecutarla (UP05, apartados 4 y 5).
- JSON, `unknown` y los predicados de tipo como `esEventoValido()` (UP05, apartado 8).
- `throw new Error()` (UP04) y `try...catch` (UP05, apartado 9.4).
- `ref()`, `computed()`, `watch()`, `v-if` y `onMounted()` (UP04 y UP05).

!!! salto-pagina-pdf ""

### 1.6. Organización de la unidad

La unidad se trabaja en **cuatro sesiones**. Cada sesión empieza con sus objetivos, incluye prácticas guiadas cortas, termina con un resumen y una autoevaluación, y se cierra con una actividad.

| Sesión { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Apartados { .table-content .table-bg-principal .table-cl-secundario } | Actividad { .table-content .table-bg-principal .table-cl-secundario } | Criterios { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| **S1. Esperar sin bloquear** | 2. Código síncrono y asíncrono · 3. Temporizadores y bucle de eventos | A06.01. El orden de ejecución | CE07-a, CE07-b |
| **S2. Promesas** | 4. Usar promesas · 5. Crear promesas | A06.02. Una carga con promesas | CE07-b, CE07-c, CE07-d |
| **S3. async y await** | 6. async y await · 7. Estados de carga en Vue · 8. Varias tareas a la vez | A06.03. El catálogo que carga | CE07-c, CE07-d |
| **S4. Objetos de la petición** | 9. Mecanismos y XMLHttpRequest · 10. fetch · 11. Cancelar y analizar peticiones | A06.04. Pedir, esperar y cancelar | CE07-b, CE07-c, CE07-d |
| **Trabajo autónomo** | Toda la unidad | A06.05. Disponibilidad de entradas (**calificable**) | CE07-c, CE07-d |

!!! info "Evaluación de la unidad"

    Las actividades A06.01 a A06.04 son **formativas**: se trabajan en clase con su laboratorio y sirven para practicar y recibir corrección inmediata. La **A06.05. Disponibilidad de entradas** es la actividad **calificable**: individual, en casa, con una breve validación en clase, y evalúa los criterios CE07-c y CE07-d. Los criterios CE07-a y CE07-b se evalúan en el examen.

!!! info "Actividades encadenadas"

    Las cuatro actividades construyen **el mismo proyecto**, `festweb-vue`. Los laboratorios de la A06.02 a la A06.04 también están encadenados: cada uno usa el código que escribiste en el anterior. Al terminar cada laboratorio descargarás el **archivo del proyecto** (`FestWeb_UP06_Nombre_Apellido.json`). Guarda siempre la última versión por si cambias de ordenador. Si te falta una actividad, puedes continuar con la versión del profesorado; el informe lo indicará.

!!! info "Ramas de la unidad"

    Cada actividad se desarrolla en su rama de Git Flow: `feature/a06-01-aviso-temporal`, `feature/a06-02-carga-promesas`, `feature/a06-03-async-await` y `feature/a06-04-peticiones`. Al terminar la A06.04 se cierra la versión de la unidad con la rama `release/up06` y la etiqueta `v0.6.0`. La A06.05 se desarrolla en `feature/a06-05-disponibilidad` y se publica como `v0.6.1`.

!!! tip "Cómo trabajar cada sesión"

    1. Lee los objetivos de la sesión.
    2. Estudia los apartados en orden. Los recuadros **Práctica guiada** se hacen con el ordenador delante: son cortos y preparan la actividad.
    3. Antes de ejecutar un ejemplo, **escribe en un papel qué crees que mostrará y en qué orden**. En esta unidad es el ejercicio que más ayuda.
    4. Responde la autoevaluación **antes** de abrir las soluciones. Si fallas una pregunta, vuelve al apartado indicado.
    5. Realiza la actividad de la sesión: primero en el laboratorio y después en tu proyecto.

!!! salto-pagina-pdf ""

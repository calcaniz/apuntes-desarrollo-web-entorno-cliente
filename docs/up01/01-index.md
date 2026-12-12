---

title: UP01 · Arquitecturas y tecnologías de programación web en cliente · Relación curricular

---

### 1.1. Identificación de la unidad

| Cabecera { .table-oculta .table-full-container .table-content } | Cabecera |
|---|---|
| **Título** { .table-main-column .table-bg-principal .table-cl-secundario } | UP01 · Arquitecturas y tecnologías de programación web en cliente |
| **Duración** { .table-main-column .table-bg-principal .table-cl-secundario } | 12 horas |
| **Resultado** { .table-main-column .table-bg-principal .table-cl-secundario } | RA01 |
| **Criterios** { .table-main-column .table-bg-principal .table-cl-secundario } | CE01-a · CE01-b · CE01-c · CE01-d · CE01-e · CE01-f |

!!! salto-pagina-pdf ""

### 1.2. Resultado de aprendizaje

| RA01 { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|
| Selecciona las arquitecturas y tecnologías de programación sobre clientes web, identificando y analizando las capacidades y características de cada una. |

### 1.3. Mapa de criterios de evaluación

| CE { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Dónde se trabaja { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| CE01-a { .table-cl-secundario .table-text-bold } | Se han caracterizado y diferenciado los modelos de ejecución de código en el servidor y en el cliente web. | Apartados 2 a 4 · A01.01 |
| CE01-b { .table-cl-secundario .table-text-bold } | Se han identificado las capacidades y mecanismos de ejecución de código de los navegadores web. | Apartado 5 · A01.02 |
| CE01-c { .table-cl-secundario .table-text-bold } | Se han identificado y caracterizado los principales lenguajes relacionados con la programación de clientes web. | Apartado 6 · A01.02 |
| CE01-d { .table-cl-secundario .table-text-bold } | Se han reconocido las particularidades de la programación de guiones y sus ventajas y desventajas sobre la programación tradicional. | Apartado 7 · A01.02 |
| CE01-e { .table-cl-secundario .table-text-bold } | Se han verificado los mecanismos de integración de los lenguajes de marcas con los lenguajes de programación de clientes web. | Apartado 8 · A01.03 |
| CE01-f { .table-cl-secundario .table-text-bold } | Se han reconocido y evaluado las herramientas de programación y prueba sobre clientes web. | Apartados 9 y 10 · A01.03 |

!!! salto-pagina-pdf ""

### 1.4. Presentación de la unidad

Las aplicaciones web forman parte de muchas de las actividades que realizamos a diario: consultar el correo, comprar una entrada, reservar un alojamiento, ver una serie o inscribirse en una carrera. Casi siempre lo hacemos desde un navegador.

Para quien la usa, una aplicación web parece un único producto. Pero para que funcione deben colaborar muchos elementos: el navegador, la red, el servidor, el programa que procesa las peticiones y, normalmente, una base de datos. En esta unidad veremos cómo se reparten el trabajo y nos centraremos en la parte que se ejecuta **en el navegador**, que es la que programaremos durante todo el curso.

!!! pregunta "Pregunta de partida"

    Cuando pulsas **Comprar entrada** en una web de eventos, ¿qué parte de lo que ocurre sucede en tu ordenador y qué parte en un servidor que no ves?

Al terminar la unidad seremos capaces de:

- Distinguir el código que se ejecuta en el cliente del que se ejecuta en el servidor, y decidir dónde debe ir cada tarea.
- Explicar qué hace el navegador con los recursos que recibe y qué límites impone al código que ejecuta.
- Reconocer las tecnologías del desarrollo en cliente (HTML, CSS, JavaScript, TypeScript, frameworks y herramientas de construcción) y la función de cada una.
- Describir las particularidades de la programación mediante guiones.
- Integrar JavaScript en una página y controlar cuándo se ejecuta.
- Preparar el entorno de trabajo del curso: editor, DevTools, Node.js, npm, Vite y un repositorio Git organizado con **Git Flow**.

!!! salto-pagina-pdf ""

### 1.5. El proyecto del curso: FestWeb

Durante todo el curso desarrollaremos **FestWeb**, una aplicación web para publicar y consultar eventos: conciertos, obras de teatro, carreras o jornadas. Una persona usuaria podrá:

1. Consultar los eventos disponibles.
2. Filtrarlos por categoría o fecha.
3. Ver la información detallada de cada evento.
4. Registrarse e iniciar sesión.
5. Inscribirse en un evento.
6. Consultar sus inscripciones.

En esta unidad todavía no programaremos estas funciones, pero las usaremos como ejemplo para analizar qué parte corresponde al cliente y qué parte al servidor. En la última actividad crearemos el **repositorio de FestWeb**, que nos acompañará el resto del curso: cada unidad añadirá funcionalidades en sus propias ramas.

| Evento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Categoría { .table-content .table-bg-principal .table-cl-secundario } | Fecha y lugar { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Festival Mediterránea | Música | 18 de septiembre · Parc Central |
| La función inesperada | Teatro | 25 de septiembre · Teatre Principal |
| Carrera nocturna | Deporte | 3 de octubre · Paseo de la Alameda (entradas agotadas) |

!!! salto-pagina-pdf ""

### 1.6. Organización de la unidad

La unidad se trabaja en **tres sesiones**. Cada sesión empieza con sus objetivos, incluye prácticas guiadas cortas, termina con un resumen y una autoevaluación, y se cierra con una actividad.

| Sesión { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Apartados { .table-content .table-bg-principal .table-cl-secundario } | Actividad { .table-content .table-bg-principal .table-cl-secundario } | Criterios { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| **S1. Aplicaciones web y arquitectura** | 2. Aplicaciones web · 3. Arquitectura de una aplicación web · 4. Ejecución en cliente y en servidor | A01.01. Anatomía de FestWeb | CE01-a |
| **S2. El navegador y las tecnologías del cliente** | 5. El navegador como entorno de ejecución · 6. Tecnologías del desarrollo en cliente · 7. Programación mediante guiones | A01.02. FestWeb en el navegador | CE01-b, CE01-c, CE01-d |
| **S3. Integración y herramientas** | 8. Integración de JavaScript en HTML · 9. Herramientas de desarrollo y prueba · 10. Control de versiones con Git Flow | A01.03. El repositorio de FestWeb | CE01-e, CE01-f |

!!! info "Actividades encadenadas"

    Cada actividad tiene un **laboratorio** interactivo que comprueba tus respuestas al momento y genera un informe en PDF. Los laboratorios están encadenados: al terminar cada uno descargarás el **archivo del proyecto** (`FestWeb_UP01_Nombre_Apellido.json`), que el laboratorio siguiente puede cargar si cambias de ordenador. Si te falta una actividad, puedes continuar con la versión del profesorado; el informe lo indicará.

    La A01.03 termina con el repositorio de FestWeb creado y organizado con Git Flow. A partir de la UP02, cada actividad se desarrolla en una rama `feature/` de ese repositorio.

!!! tip "Cómo trabajar cada sesión"

    1. Lee los objetivos de la sesión.
    2. Estudia los apartados en orden. Los recuadros **Práctica guiada** se hacen con el ordenador delante: son cortos y preparan la actividad.
    3. Repasa el resumen final.
    4. Responde la autoevaluación **antes** de abrir las soluciones. Si fallas una pregunta, vuelve al apartado indicado.
    5. Realiza la actividad de la sesión en el laboratorio.

!!! salto-pagina-pdf ""

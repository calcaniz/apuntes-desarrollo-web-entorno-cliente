---

title: UP02 · Fundamentos de JavaScript · Relación curricular

---

### 1.1. Identificación de la unidad

| Cabecera { .table-oculta .table-full-container .table-content } | Cabecera |
|---|---|
| **Título** { .table-main-column .table-bg-principal .table-cl-secundario } | UP02 · Fundamentos de JavaScript |
| **Duración** { .table-main-column .table-bg-principal .table-cl-secundario } | 24 horas |
| **Resultado** { .table-main-column .table-bg-principal .table-cl-secundario } | RA02 |
| **Criterios** { .table-main-column .table-bg-principal .table-cl-secundario } | CE02-a · CE02-b · CE02-c · CE02-d · CE02-e · CE02-f · CE02-g · CE02-h |

!!! salto-pagina-pdf ""

### 1.2. Resultado de aprendizaje

| RA02 { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|
| Escribe sentencias simples, aplicando la sintaxis del lenguaje y verificando su ejecución sobre navegadores web. |

### 1.3. Mapa de criterios de evaluación

| CE { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Dónde se trabaja { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| CE02-a { .table-cl-secundario .table-text-bold } | Se ha seleccionado un lenguaje de programación de clientes web en función de sus posibilidades. | Apartado 2 · A02.01 |
| CE02-b { .table-cl-secundario .table-text-bold } | Se han utilizado los diferentes tipos de variables y operadores disponibles en el lenguaje. | Apartados 4 a 6 · A02.01 y A02.02 |
| CE02-c { .table-cl-secundario .table-text-bold } | Se han identificado los ámbitos de utilización de las variables. | Apartado 8 · A02.02 |
| CE02-d { .table-cl-secundario .table-text-bold } | Se han reconocido y comprobado las peculiaridades del lenguaje respecto a las conversiones entre diferentes tipos de datos. | Apartado 7 · A02.02 |
| CE02-e { .table-cl-secundario .table-text-bold } | Se han utilizado mecanismos de decisión en la creación de bloques de sentencias. | Apartado 9 · A02.03 |
| CE02-f { .table-cl-secundario .table-text-bold } | Se han utilizado bucles y se ha verificado su funcionamiento. | Apartado 10 · A02.04 |
| CE02-g { .table-cl-secundario .table-text-bold } | Se han añadido comentarios al código. | Apartado 11 · A02.05 |
| CE02-h { .table-cl-secundario .table-text-bold } | Se han utilizado herramientas y entornos para facilitar la programación, prueba y documentación del código. | Apartados 3 y 12 · A02.01 y A02.05 |

!!! salto-pagina-pdf ""

### 1.4. Presentación de la unidad

En la unidad anterior vimos cómo funciona una aplicación web, qué hace el navegador y cómo se integra JavaScript en una página. En esta unidad empezamos a **programar** con JavaScript.

HTML define la estructura de la página y CSS su presentación. JavaScript aporta la lógica: procesa datos, toma decisiones, repite operaciones y reacciona ante distintas situaciones. Antes de manipular la página (lo haremos en la UP04) necesitamos dominar el lenguaje: datos, operadores, conversiones, condicionales y bucles. Por eso, en esta unidad todos los programas muestran sus resultados en la **consola** del navegador.

!!! pregunta "Pregunta de partida"

    ¿Cómo puede una aplicación decidir si quedan entradas disponibles, calcular el precio de una compra o comprobar si una persona cumple los requisitos para inscribirse en un evento?

Al terminar la unidad seremos capaces de:

- Justificar por qué JavaScript es el lenguaje de los clientes web.
- Declarar variables y constantes y reconocer los tipos de datos de JavaScript.
- Construir expresiones con operadores y prever sus resultados.
- Convertir datos de un tipo a otro y detectar las conversiones automáticas.
- Saber dónde existe cada variable.
- Tomar decisiones con estructuras condicionales y repetir operaciones con bucles.
- Escribir código legible y comentarios útiles.
- Ejecutar, probar y depurar programas con las herramientas del navegador.

!!! salto-pagina-pdf ""

### 1.5. Punto de partida: el repositorio de FestWeb

Seguimos trabajando en el repositorio de **FestWeb** que creamos en la A01.03. Está organizado con **Git Flow** y su última versión es la `v0.1.0`.

En esta unidad FestWeb todavía no cambia de aspecto: escribiremos los primeros programas de su lógica. Para no mezclarlos, cada actividad crea su propio módulo en la carpeta `src/practicas/`, y `src/main.js` importa el de la actividad en la que estemos trabajando:

```text
festweb/
├── index.html
└── src/
    ├── main.js
    ├── configuracion.js
    ├── style.css
    └── practicas/
        ├── datos-evento.js        ← A02.01
        ├── precio-entrada.js      ← A02.02
        ├── inscripcion.js         ← A02.03
        └── venta-entradas.js      ← A02.04
```

Por ahora representaremos cada evento con **variables independientes**:

```js
const nombreEvento = "Festival Mediterránea";
const categoria = "Música";
const precioEntrada = 35;
const aforoTotal = 5000;
let entradasVendidas = 3200;
```

Con estos datos calcularemos las entradas disponibles y la recaudación, aplicaremos descuentos, decidiremos si una inscripción es válida y simularemos la venta de entradas. Las funciones, los objetos y las clases llegarán en las unidades siguientes, cuando sepamos organizar programas más grandes.

!!! salto-pagina-pdf ""

### 1.6. Organización de la unidad

La unidad se trabaja en **cinco sesiones**. Cada sesión empieza con sus objetivos, incluye prácticas guiadas cortas, termina con un resumen y una autoevaluación, y se cierra con una actividad.

| Sesión { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Apartados { .table-content .table-bg-principal .table-cl-secundario } | Actividad { .table-content .table-bg-principal .table-cl-secundario } | Criterios { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| **S1. El lenguaje y los datos** | 2. Elección del lenguaje · 3. Primer programa · 4. Variables y constantes · 5. Tipos de datos | A02.01. Datos de un evento | CE02-a, CE02-b, CE02-h |
| **S2. Operadores, conversión y ámbito** | 6. Operadores y expresiones · 7. Conversión de tipos · 8. Ámbito de las variables | A02.02. Cálculo del precio | CE02-b, CE02-c, CE02-d |
| **S3. Estructuras condicionales** | 9. Estructuras condicionales | A02.03. Decisiones en la inscripción | CE02-e |
| **S4. Bucles** | 10. Bucles e iteraciones | A02.04. Simulación de venta | CE02-f |
| **S5. Legibilidad y depuración** | 11. Comentarios y legibilidad · 12. Depuración y herramientas de apoyo | A02.05. Revisión y depuración | CE02-g, CE02-h |

!!! info "Actividades encadenadas"

    Cada actividad tiene un **laboratorio** interactivo. Sus retos de programación se ejecutan de verdad: el laboratorio prueba tu programa con varios datos, como si los escribieran personas distintas, y te muestra lo que aparece en la consola. Al terminar descargarás el informe en PDF y el **archivo del proyecto** (`FestWeb_UP02_Nombre_Apellido.json`), que el laboratorio siguiente puede cargar si cambias de ordenador.

    Después llevarás el programa al proyecto. Cada actividad se desarrolla en su propia rama `feature/` del repositorio, que se integra en `develop` al terminar. La A02.05 cierra la unidad publicando la versión `v0.2.0`.

!!! tip "Cómo trabajar cada sesión"

    1. Lee los objetivos de la sesión.
    2. Estudia los apartados en orden. Los recuadros **Práctica guiada** se hacen con el ordenador delante: son cortos y preparan la actividad.
    3. Repasa el resumen final.
    4. Responde la autoevaluación **antes** de abrir las soluciones. Si fallas una pregunta, vuelve al apartado indicado.
    5. Realiza la actividad de la sesión: primero el laboratorio y después el proyecto.

!!! salto-pagina-pdf ""

---

title: UP03 · Programación con TypeScript · Relación curricular

---

### 1.1. Identificación de la unidad

| Cabecera { .table-oculta .table-full-container .table-content } | Cabecera |
|---|---|
| **Título** { .table-main-column .table-bg-principal .table-cl-secundario } | UP03 · Programación con TypeScript |
| **Duración** { .table-main-column .table-bg-principal .table-cl-secundario } | 22 horas |
| **Resultado** { .table-main-column .table-bg-principal .table-cl-secundario } | RA04 |
| **Criterios** { .table-main-column .table-bg-principal .table-cl-secundario } | CE04-f · CE04-g · CE04-h · CE04-i |

!!! salto-pagina-pdf ""

### 1.2. Resultado de aprendizaje

| RA04 { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|
| Programa código para clientes web analizando y utilizando estructuras definidas por el usuario. |

### 1.3. Mapa de criterios de evaluación

| CE { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Dónde se trabaja { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| CE04-f { .table-cl-secundario .table-text-bold } | Se han utilizado características propias de la orientación a objetos en lenguajes de script. | Apartados 4 a 6 · A03.02 a A03.04 |
| CE04-g { .table-cl-secundario .table-text-bold } | Se han creado códigos para definir la estructura de objetos. | Apartados 2 a 4 · A03.01 y A03.02 |
| CE04-h { .table-cl-secundario .table-text-bold } | Se han creado métodos y propiedades. | Apartados 4 y 5 · A03.02 y A03.03 |
| CE04-i { .table-cl-secundario .table-text-bold } | Se ha creado código que haga uso de objetos definidos por el usuario. | Apartado 6 · A03.04 |

!!! salto-pagina-pdf ""

### 1.4. Presentación de la unidad

En la UP02 representamos cada evento con variables independientes: una para el nombre, otra para el precio, otra para el aforo… Funciona con un evento, pero FestWeb tendrá muchos, y cada uno necesita las mismas operaciones: calcular las entradas disponibles, reservar, cancelar, comprobar si está agotado.

En esta unidad daremos dos pasos. Primero pasaremos el proyecto a **TypeScript**, que añade tipos a JavaScript y detecta muchos errores antes de ejecutar. Después construiremos el **modelo de objetos** de FestWeb: interfaces que describen los datos y clases que los agrupan con su comportamiento.

!!! pregunta "Pregunta de partida"

    Si FestWeb tiene cien eventos y cada uno debe controlar sus entradas, ¿cómo evitamos repetir cien veces el mismo código y, a la vez, impedimos que cualquier parte del programa deje un evento con −500 entradas vendidas?

Al terminar la unidad seremos capaces de:

- Explicar qué aporta TypeScript y configurarlo en un proyecto de Vite.
- Usar anotaciones, inferencia, tipos unión y estrechamiento de tipos.
- Describir la estructura de los objetos con interfaces y alias de tipo.
- Crear clases con constructores, propiedades públicas, privadas y de solo lectura.
- Añadir métodos que validan las operaciones, y accesores `get` y `set`.
- Relacionar objetos entre sí mediante asociación, composición y herencia.

!!! salto-pagina-pdf ""

### 1.5. Punto de partida: FestWeb pasa a TypeScript

Seguimos en el repositorio de FestWeb, con la versión `v0.2.0` publicada al final de la UP02. En la A03.01 lo pasaremos a TypeScript y crearemos la carpeta `src/domain`, donde vivirá el modelo:

```text
festweb/
├── index.html                ← carga /src/main.ts
├── tsconfig.json             ← A03.01
└── src/
    ├── main.ts
    ├── configuracion.ts
    ├── style.css
    └── domain/
        ├── IEvento.ts        ← A03.01
        ├── Evento.ts         ← A03.02 y A03.03
        ├── Ubicacion.ts      ← A03.04
        ├── Organizador.ts    ← A03.04
        └── Reserva.ts        ← A03.04
```

Cada sesión amplía el modelo:

| Actividad { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | El modelo de FestWeb { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| A03.01 | La interfaz `IEvento` describe los datos de un evento. |
| A03.02 | La clase `Evento` implementa la interfaz y protege sus entradas vendidas. |
| A03.03 | `Evento` reserva y cancela entradas validando cada operación. |
| A03.04 | `Evento` colabora con `Ubicacion`, `Organizador` y `Reserva`. |

!!! salto-pagina-pdf ""

### 1.6. Organización de la unidad

La unidad se trabaja en **cuatro sesiones**. Cada sesión empieza con sus objetivos, incluye prácticas guiadas cortas, termina con un resumen y una autoevaluación, y se cierra con una actividad.

| Sesión { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Apartados { .table-content .table-bg-principal .table-cl-secundario } | Actividad { .table-content .table-bg-principal .table-cl-secundario } | Criterios { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| **S1. TypeScript e interfaces** | 2. Introducción a TypeScript · 3. Objetos, tipos e interfaces | A03.01. Modelado inicial | CE04-g |
| **S2. Clases** | 4. Clases, propiedades y constructores | A03.02. La clase Evento | CE04-f, CE04-g, CE04-h |
| **S3. Métodos y encapsulación** | 5. Métodos y encapsulación | A03.03. Comportamiento y reservas | CE04-f, CE04-h |
| **S4. Relaciones entre objetos** | 6. Relaciones entre objetos | A03.04. Modelo de objetos de FestWeb | CE04-f, CE04-i |

!!! info "Laboratorios con TypeScript real"

    Los laboratorios de esta unidad comprueban tu código con el **compilador de TypeScript**, el mismo que usa el editor: verás los errores con su línea y su mensaje. Además, prueban tus interfaces y clases con usos correctos e incorrectos, y ejecutan el código para comparar su salida con la esperada. La primera comprobación tarda unos segundos, mientras se prepara el compilador.

    Al terminar cada laboratorio descargarás el informe y el **archivo del proyecto** (`FestWeb_UP03_Nombre_Apellido.json`). Cada actividad se desarrolla en su propia rama `feature/` del repositorio, y la A03.04 cierra la unidad publicando la versión `v0.3.0`.

!!! tip "Cómo trabajar cada sesión"

    1. Lee los objetivos de la sesión.
    2. Estudia los apartados en orden. Las **prácticas guiadas** usan el [Playground de TypeScript](https://www.typescriptlang.org/play), que comprueba los tipos y ejecuta el código sin instalar nada.
    3. Repasa el resumen final.
    4. Responde la autoevaluación **antes** de abrir las soluciones. Si fallas una pregunta, vuelve al apartado indicado.
    5. Realiza la actividad de la sesión: primero el laboratorio y después el proyecto.

!!! salto-pagina-pdf ""

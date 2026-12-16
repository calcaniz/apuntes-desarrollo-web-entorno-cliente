---

title: UP09 · Aplicaciones Vue con TypeScript · Relación curricular

---

### 1.1. Identificación de la unidad

| Cabecera { .table-oculta .table-full-container .table-content } | Cabecera |
|---|---|
| **Título** { .table-main-column .table-bg-principal .table-cl-secundario } | UP09 · Aplicaciones Vue con TypeScript |
| **Duración** { .table-main-column .table-bg-principal .table-cl-secundario } | 18 horas |
| **Resultados** { .table-main-column .table-bg-principal .table-cl-secundario } | RA05 |
| **Criterios** { .table-main-column .table-bg-principal .table-cl-secundario } | CE05-e · CE05-f · CE05-g · CE05-h |

!!! salto-pagina-pdf ""

### 1.2. Resultados de aprendizaje

| RA { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| RA05 { .table-cl-secundario .table-text-bold } | Desarrolla aplicaciones web interactivas integrando mecanismos de manejo de eventos. |

### 1.3. Mapa de criterios de evaluación

| CE { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-content .table-bg-principal .table-cl-secundario } | Dónde se trabaja { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| CE05-e { .table-cl-secundario .table-text-bold } | Se han reconocido las capacidades del lenguaje relativas a la gestión de formularios web. | Apartados 2 y 3 · A09.01 |
| CE05-f { .table-cl-secundario .table-text-bold } | Se han validado formularios web utilizando eventos. | Apartados 2 y 3 · A09.01 |
| CE05-g { .table-cl-secundario .table-text-bold } | Se han utilizado expresiones regulares para facilitar los procedimientos de validación. | Apartados 4 y 5 · A09.02 y A09.05 |
| CE05-h { .table-cl-secundario .table-text-bold } | Se ha probado y documentado el código. | Apartados 6 a 9 · A09.03, A09.04 y A09.05 |

Los criterios CE05-a a CE05-d se trabajaron en la UP04. Allí se calificaron también el CE05-e y el CE05-f, en la A04.06: aquí los ampliamos con TypeScript y Vue, sin volver a calificarlos.

!!! salto-pagina-pdf ""

### 1.4. Presentación de la unidad

FestWeb funciona. Pero ¿cómo lo sabes? Hasta ahora, cada vez que cambiabas algo, abrías el navegador y repetías a mano la tabla de pruebas. Con la aplicación repartida en decenas de archivos, nadie repite todas las pruebas después de cada cambio. Y lo que no se prueba se rompe sin que nadie se entere.

En esta unidad terminaremos lo que le falta a una aplicación para que otra persona pueda confiar en ella: **formularios** que ayudan a quien los rellena, **expresiones regulares** que comprueban la forma de un dato y **pruebas automáticas** que avisan cuando algo deja de funcionar.

!!! pregunta "Pregunta de partida"

    Cambias `<` por `<=` en la función que valida el aforo. La aplicación compila y parece que va bien. ¿Cuánto tiempo pasaría hasta que alguien se diera cuenta?

Al terminar la unidad seremos capaces de:

- Escribir las reglas de un formulario una sola vez y reutilizarlas.
- Enseñar cada error en el momento y en el sitio adecuados, también a quien usa un lector de pantalla.
- Leer y escribir expresiones regulares para validar, extraer y transformar textos.
- Escribir pruebas unitarias con Vitest que encuentren defectos.
- Probar componentes de Vue sin navegador y sin servidor.
- Documentar el código con comentarios que aporten algo.

!!! salto-pagina-pdf ""

### 1.5. Punto de partida

La unidad continúa el proyecto **`festweb-vue`** desde la versión `v0.8.1`, con la agenda de la A08.05. Si no has terminado esa actividad, parte de la `v0.8.0`. El servidor es el mismo: no cambia.

```text
festweb-vue/
├── servidor/             El servidor de la UP07.
└── src/
    ├── components/       FormularioEvento, BuscadorEventos, EventoCard…
    ├── composables/      usePeticion.ts
    ├── stores/           catalogo.ts, favoritos.ts, cesta.ts…
    ├── utils/            formato.ts, colecciones.ts, errores.ts…
    └── views/            Una vista por dirección.
```

Al terminar habrá una carpeta `__tests__` dentro de cada una de las carpetas con código probado.

| Ahora { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Al terminar la unidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Las comprobaciones del formulario están mezcladas con el componente. | Son reglas que sirven para cualquier formulario. |
| Solo hay un mensaje, al final: «Revisa el nombre y la categoría». | Cada campo explica su error. |
| Se comprueba si un texto está vacío o es corto. | Se comprueba también su forma. |
| Las pruebas se hacen a mano. | Se ejecutan solas en unos segundos. |

Conviene que recuerdes de las unidades anteriores:

- La validación con eventos: `submit`, `input` y `blur` (UP04).
- Las funciones que devuelven funciones y los tipos genéricos (UP03 y UP05).
- Los composables, los slots con datos y los stores (UP08).
- Los comentarios TSDoc (UP05, apartado 11).

!!! salto-pagina-pdf ""

### 1.6. Organización de la unidad

La unidad se trabaja en **cuatro sesiones**. Cada sesión empieza con sus objetivos, incluye prácticas guiadas cortas, termina con un resumen y una autoevaluación, y se cierra con una actividad.

| Sesión { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Apartados { .table-content .table-bg-principal .table-cl-secundario } | Actividad { .table-content .table-bg-principal .table-cl-secundario } | Criterios { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| **S1. Formularios tipados** | 2. Formularios con reglas · 3. Campos accesibles | A09.01. Reglas que se reutilizan | CE05-e, CE05-f |
| **S2. Expresiones regulares** | 4. Expresiones regulares · 5. Grupos y reemplazos | A09.02. Patrones para validar | CE05-g |
| **S3. Pruebas unitarias** | 6. Vitest · 7. Probar el estado | A09.03. Pruebas que encuentran defectos | CE05-h |
| **S4. Componentes y documentación** | 8. Probar componentes · 9. Documentar y medir | A09.04. Probar y documentar | CE05-h |
| **Trabajo autónomo** | Toda la unidad | A09.05. Entradas nominativas (**calificable**) | CE05-g, CE05-h |

!!! info "Evaluación de la unidad"

    Las actividades A09.01 a A09.04 son **formativas**: se trabajan en clase con su laboratorio y sirven para practicar y recibir corrección inmediata. La **A09.05. Entradas nominativas** es la actividad **calificable**: individual, en casa, con una breve validación en clase. Evalúa el CE05-g y el CE05-h.

!!! info "Laboratorios"

    Los laboratorios van por parejas. El de la A09.02 usa las reglas que escribiste en la A09.01, y el de la A09.04, las pruebas de la A09.03. Al terminar cada uno descargarás el **archivo del proyecto** (`FestWeb_UP09_Nombre_Apellido.json`): guarda siempre la última versión por si cambias de ordenador. Si te falta una actividad, puedes continuar con la versión del profesorado; el informe lo indicará.

!!! info "Ramas de la unidad"

    Cada actividad se desarrolla en su rama de Git Flow: `feature/a09-01-formularios`, `feature/a09-02-patrones`, `feature/a09-03-pruebas` y `feature/a09-04-componentes`. Al terminar la A09.04 se cierra la versión de la unidad con la rama `release/up09` y la etiqueta `v0.9.0`. La A09.05 se desarrolla en `feature/a09-05-asistentes` y se publica como `v0.9.1`.

!!! salto-pagina-pdf ""

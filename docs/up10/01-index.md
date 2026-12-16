---

title: UP10 · Proyecto FestWeb · Relación curricular

---

### 1.1. Identificación de la unidad

| Cabecera { .table-oculta .table-full-container .table-content } | Cabecera |
|---|---|
| **Título** { .table-main-column .table-bg-principal .table-cl-secundario } | UP10 · Proyecto FestWeb |
| **Duración** { .table-main-column .table-bg-principal .table-cl-secundario } | 16 horas |
| **Resultados** { .table-main-column .table-bg-principal .table-cl-secundario } | RA07 |
| **Criterios** { .table-main-column .table-bg-principal .table-cl-secundario } | CE07-i |

### 1.2. Resultado de aprendizaje

| RA { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| RA07 <!--b--> | Desarrolla aplicaciones web dinámicas, reconociendo y aplicando mecanismos de comunicación asíncrona entre cliente y servidor. |

### 1.3. Mapa de criterios de evaluación

| CE { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-content .table-bg-principal .table-cl-secundario } | Dónde se trabaja { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| CE07-i <!--b--> | Se han creado, probado y documentado aplicaciones web que utilicen estas librerías y *frameworks*. | A10.01, el proyecto completo |

«Estas librerías» son las que clasificaste en la UP08: las que facilitan la actualización dinámica de una página. Los criterios CE07-a a CE07-h se trabajaron en las unidades UP06, UP07 y UP08.

!!! salto-pagina-pdf ""

### 1.4. Presentación de la unidad

FestWeb empezó siendo una página con un título y terminó la unidad anterior con vistas, stores, un servidor, formularios y pruebas. Solo le falta una cosa: que **tú** decidas cómo crece.

En esta unidad no hay teoría nueva. Elegirás un módulo, incorporarás una **librería externa** que no hemos visto en clase y publicarás la versión **1.0.0**. Es lo que ocurre en cualquier trabajo: nadie te explica la librería, tienes su documentación y un plazo.

!!! pregunta "Pregunta de partida"

    Una librería de mapas no sabe nada de Vue. Crea sus propios elementos en la página y los cambia cuando quiere. Vue también. ¿Cómo evitas que se estorben?

Al terminar la unidad serás capaz de:

- Aprender a usar una librería a partir de su documentación.
- Integrarla en una aplicación de Vue sin que el resto del código dependa de ella.
- Probar tu código sin probar la librería.
- Explicar y defender las decisiones que has tomado.

!!! salto-pagina-pdf ""

### 1.5. Punto de partida

El proyecto **`festweb-vue`** en la versión `v0.9.1`. Si no terminaste la A09.05, parte de la `v0.9.0`. El servidor de la UP07 no cambia.

| Lo que vas a necesitar { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Dónde repasarlo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Analizar y aislar una librería | UP08, apartado 11 |
| Ganchos del ciclo de vida y composables | UP08, apartado 4 |
| Rutas, carga diferida y parámetros | UP08, apartados 5 y 6 |
| Stores de Pinia | UP08, apartados 7 y 8 |
| Pruebas unitarias y de componentes, dobles | UP09, apartados 6 a 8 |
| TSDoc y README | UP09, apartado 9 |

!!! salto-pagina-pdf ""

### 1.6. Organización de la unidad

El proyecto se desarrolla **en clase**, en cuatro hitos de cuatro horas. Cada hito termina con una revisión breve.

| Hito { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Trabajo { .table-content .table-bg-principal .table-cl-secundario } | Al terminar { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| **H1. Propuesta** | Elegir el módulo, leer la documentación y hacer un prototipo. | La librería muestra datos fijos en su vista. |
| **H2. Desarrollo** | Conectar el módulo con los datos de FestWeb. | El módulo funciona de principio a fin. |
| **H3. Calidad** | Pruebas automáticas, accesibilidad y casos especiales. | Las pruebas descubren los cinco defectos. |
| **H4. Publicación** | Documentación, versión `v1.0.0` y entrega. | Proyecto entregado y defendido. |

!!! info "Evaluación de la unidad"

    La **A10.01. Proyecto FestWeb** es la única actividad de la unidad y es **calificable**: individual, en clase, con una defensa de unos 8 minutos. Evalúa el CE07-i. No hay actividades formativas, laboratorios ni examen.

!!! info "Ramas de la unidad"

    El módulo se desarrolla en la rama `feature/a10-01-mapa`, `feature/a10-01-estadisticas` o `feature/a10-01-calendario`, según el que elijas. La versión se prepara en `release/1.0.0` y termina con la etiqueta `v1.0.0`.

!!! salto-pagina-pdf ""

---

title: A01.01 · Anatomía de FestWeb

---

## A01.01. Anatomía de FestWeb

En esta actividad analizaremos FestWeb como aplicación web: qué partes son estáticas y cuáles dinámicas, qué ocurre desde que se escribe su dirección hasta que aparece la página y qué tareas deben hacerse en el navegador y cuáles en el servidor.

Es la actividad de la **sesión 1** y pone en práctica los apartados 2 a 4. Primero observaremos una aplicación real con las herramientas de desarrollo y después completaremos el **Laboratorio de arquitectura**, que comprueba cada respuesta al momento y genera un informe en PDF.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 1 · Aplicaciones web y arquitectura (apartados 2 a 4) |
| Criterios | CE01-a |
| Duración | 1 hora |
| Agrupamiento | Grupo-clase |
| Herramientas | Navegador, DevTools (panel Red) y Laboratorio de arquitectura |
| Punto de partida | Apartados 2 a 4 de la unidad |
| Resultado | Análisis de la arquitectura de FestWeb |
| Entrega | Informe PDF del laboratorio y archivo del proyecto `FestWeb_UP01_Nombre_Apellido.json`, en Aules |

### 2. Observar una aplicación web real

Elige una web de venta de entradas o de inscripción a eventos que conozcas y ábrela con las herramientas de desarrollo (<kbd>F12</kbd>) en el panel **Red**.

1. Recarga la página y anota cuántas peticiones se hacen y cuántos datos se transfieren.
2. Filtra por **Doc**, **CSS**, **JS** e **Img**. ¿Qué tipo de recurso es el más numeroso?
3. Pulsa sobre la primera petición y localiza en **Encabezados** su URL y su código de estado.
4. Usa el buscador o un filtro de la web sin recargar la página. ¿Aparecen peticiones nuevas? Fíjate en su tipo (**Fetch/XHR**): son datos, no páginas.
5. Analiza la URL de la página de resultados: protocolo, dominio, ruta y parámetros.

Guarda tus anotaciones: te harán falta en el bloque 2 del laboratorio.

### 3. Completar el laboratorio

[Abrir el laboratorio en una pestaña nueva](../assets/up01/laboratorio-arquitectura.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up01/laboratorio-arquitectura.html"
        title="Laboratorio de arquitectura: anatomía de FestWeb"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Aplicaciones web | Clasificar las partes de FestWeb en estáticas y dinámicas, y responder sobre páginas, sitios y aplicaciones. |
| 2. Peticiones y URL | Ordenar el recorrido de una petición, analizar una URL y responder sobre el panel Red. |
| 3. Cliente y servidor | Decidir dónde se ejecuta cada tarea de FestWeb y responder sobre la confianza en el cliente. |
| 4. Caso: la inscripción | Analizar una inscripción completa en FestWeb. |

Funcionamiento:

1. Cada reto se comprueba al pulsar **Comprobar** o **Probar**. Verás qué respuestas son correctas y cuáles debes revisar.
2. Tras dos intentos fallidos podrás pedir una pista.
3. Cuando aciertes un test, aparecerá la explicación de cada respuesta: léela, también la de las que hayas acertado.

Cuando termines, abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga los dos archivos:

| Archivo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué sirve { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `A01.01_Laboratorio_Nombre_Apellido.pdf` | Informe con tus respuestas, los intentos y las pistas. |
| `FestWeb_UP01_Nombre_Apellido.json` | Archivo del proyecto: reúne el trabajo de los laboratorios de la unidad. |

Sube los dos a la tarea correspondiente de Aules.

!!! tip "Un único archivo para toda la unidad"

    Los tres laboratorios de la UP01 guardan su trabajo en el mismo archivo del proyecto. Si haces la A01.02 en el mismo navegador, el JSON que descargues al terminarla incluirá también esta actividad.

### 4. Resultado esperado

Al finalizar la actividad:

- Sabes distinguir el contenido estático del dinámico en cada parte de FestWeb.
- Puedes describir el recorrido de una petición y las partes de una URL.
- Decides con criterio qué tareas van en el cliente, en el servidor o en ambos.
- El informe del laboratorio y el archivo del proyecto están entregados en Aules.

### 5. Cierre de la actividad

Responde brevemente:

1. En la web que has observado en el paso 2, ¿qué parte te ha parecido dinámica y cómo lo has comprobado?
2. ¿Por qué el número de entradas disponibles no se puede calcular solo en el navegador?
3. ¿Qué ventaja tiene pedir solo los datos al aplicar un filtro, en lugar de recargar toda la página?

---

title: UP08 · Desarrollo de componentes con Vue · Librerías de actualización dinámica

---

### 11.1. Un problema, muchas soluciones

Actualizar una parte de la página con datos del servidor se puede hacer con lo que trae el navegador: `fetch()` y el DOM. Lo hiciste en la UP04 y en la UP06. Las librerías no hacen nada imposible, pero ahorran trabajo y errores. La cuestión es **cuál ahorra más de lo que cuesta**.

Mira la misma tarea, mostrar cuántas entradas quedan, con cuatro enfoques:

```js
// Sin librerías
const datos = await (await fetch("/api/eventos/4/disponibilidad")).json();
document.querySelector("#entradas").textContent = datos.disponibles;
```

```js
// jQuery: lo mismo, con menos letras
$.getJSON("/api/eventos/4/disponibilidad", (datos) => $("#entradas").text(datos.disponibles));
```

```html
<!-- htmx: sin JavaScript. El servidor responde con un trozo de HTML -->
<button hx-get="/eventos/4/entradas" hx-target="#entradas">Consultar</button>
```

```vue
<!-- Vue: cambia el dato y la página lo sigue -->
<p>{{ disponibles }}</p>
```

No son cuatro versiones de lo mismo. Cada una responde de forma distinta a la pregunta de **quién actualiza la página**.

### 11.2. Clasificarlas

| Tipo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué aporta { .table-content .table-bg-principal .table-cl-secundario } | Ejemplos { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Manipulación del DOM { .table-cl-secundario .table-text-bold } | Seleccionar y cambiar elementos con menos código. | jQuery |
| HTML del servidor { .table-cl-secundario .table-text-bold } | Piden trozos de HTML y los insertan. | htmx, Turbo |
| Interfaz con componentes { .table-cl-secundario .table-text-bold } | El DOM se deduce del estado. | Vue, React, Svelte, Angular |
| Peticiones { .table-cl-secundario .table-text-bold } | Hacen más cómodo `fetch()`. | Axios, ky |
| Datos del servidor { .table-cl-secundario .table-text-bold } | Guardan las respuestas, las refrescan y evitan repetirlas. | TanStack Query, Pinia Colada |
| Estado compartido { .table-cl-secundario .table-text-bold } | Un estado común a varias vistas. | Pinia, Redux, Zustand |
| Componentes hechos { .table-cl-secundario .table-text-bold } | Botones, tablas y calendarios listos para usar. | Vuetify, PrimeVue |
| Una tarea concreta { .table-cl-secundario .table-text-bold } | Resuelven un problema muy específico. | Leaflet (mapas), Chart.js (gráficos) |

Solo se comparan librerías **del mismo tipo**. Preguntar si es mejor Axios o Vue no tiene sentido: FestWeb podría usar las dos. Vue y React, en cambio, son alternativas.

También importa **cuánto se apoderan de la aplicación**. Una **librería** se llama cuando hace falta. Un ***framework*** organiza el programa entero, y es él quien llama a nuestro código. Cambiar Axios por `fetch()` es una tarde; cambiar Vue por React, empezar de nuevo.

### 11.3. Por qué existen

La historia explica la clasificación:

- **jQuery** (2006) nació porque cada navegador tenía su propio DOM. Escribías una vez y él resolvía las diferencias. Hoy esas diferencias casi han desaparecido y `querySelector()` y `fetch()` están en todos. Sigue presente en muchísimos sitios, así que conviene saber leerlo, pero rara vez hace falta en un proyecto nuevo.
- **React** (2013), **Vue** (2014) y los demás llegaron al crecer las aplicaciones. El problema ya no era cambiar un elemento, sino que veinte elementos dependieran del mismo dato.
- **htmx** (2020) es una respuesta a la complejidad: si el servidor ya genera HTML, quizá no haga falta una aplicación entera en el navegador.

### 11.4. Analizar una librería

Antes de instalar, conviene reunir datos. Todos se encuentran en pocos minutos:

| Pregunta { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Dónde mirar { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| **¿Qué problema resuelve?** ¿Lo tenemos? | La primera frase de su documentación. |
| **¿Cuánto pesa?** | *Bundlephobia*, o el resultado de `npm run build` antes y después. |
| **¿Está mantenida?** | La fecha de la última versión en npm y las incidencias abiertas. |
| **¿La usa más gente?** | Las descargas semanales en npm. |
| **¿Podemos usarla?** | La licencia. MIT y Apache 2.0 permiten casi todo. |
| **¿Qué arrastra?** | Sus dependencias: cada una es código de otra persona. |
| **¿Tiene tipos?** | El distintivo **TS** en npm. |
| **¿Es accesible?** | Si genera interfaz: pruébala solo con el teclado. |
| **¿Y si la abandonan?** | Cuántos archivos tendríamos que cambiar. |

Ninguna pregunta decide sola. Una librería pequeña, sin novedades desde hace dos años, puede estar simplemente terminada. Y muchas descargas indican popularidad, no que encaje en tu proyecto.

!!! warning "Una dependencia es confianza"

    Todo lo que instalas se ejecuta en tu ordenador y en el navegador de quien visita la página. Revisa el **nombre exacto** antes de escribir `npm install`: hay paquetes maliciosos con nombres casi iguales a los conocidos. `npm audit` avisa de los fallos de seguridad publicados.

### 11.5. Aislar lo que se instala

La última pregunta de la tabla tiene una respuesta que ya has practicado. En FestWeb, `fetch()` aparece en **un solo archivo**, `services/peticiones.ts`. Si mañana usáramos Axios, cambiaría solo ese.

Es la misma idea que con las diferencias entre navegadores: lo que no controlas, en un solo sitio.

### 11.6. Un ejemplo de decisión

¿Debe FestWeb usar Axios?

| Aspecto { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | `fetch()`, con nuestro `pedir()` { .table-content .table-bg-principal .table-cl-secundario } | Axios { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Error con un 404 o un 500 { .table-cl-secundario .table-text-bold } | Lo programamos en `pedir()`. | Incluido. |
| Convertir a JSON { .table-cl-secundario .table-text-bold } | Lo programamos en `leerJson()`. | Incluido. |
| Límite de tiempo y cancelación { .table-cl-secundario .table-text-bold } | `AbortController`. | Incluido, con la misma señal. |
| Progreso al subir un archivo { .table-cl-secundario .table-text-bold } | No es posible de forma general. | Incluido. |
| Peso { .table-cl-secundario .table-text-bold } | Nada. | Hay que medirlo y descargarlo. |

**Conclusión.** Ya tenemos escrito y probado lo que aporta, así que no compensa. Si tuviéramos que subir vídeos y mostrar el progreso, la respuesta podría cambiar.

Una buena conclusión tiene esa forma: una **decisión**, sus **motivos** y la **condición** que la haría cambiar.

!!! example "Práctica guiada · Medir"

    1. Ejecuta `npm run build` y anota el tamaño comprimido (`gzip`) de los archivos JavaScript.
    2. En una rama de prueba, instala `axios` e impórtalo en `main.ts` con `import axios from "axios"; console.log(axios.VERSION);`. Compila otra vez. ¿Cuánto ha crecido?
    3. Busca `axios` y `ky` en npm. Compara su última versión, las descargas, las dependencias y la licencia.
    4. Escribe en tres frases si usarías alguna en FestWeb: decisión, motivos y condición.
    5. Descarta la rama.

---

### Resumen de la sesión 4

- Contenido, aspecto y comportamiento son independientes si se puede cambiar uno sin tocar los otros. No depende de cuántos archivos haya.
- El código comunica lo que ocurre, con clases o atributos, y el CSS decide cómo se ve.
- Las propiedades personalizadas se nombran por su función. Con ellas, un tema oscuro es solo otro juego de valores.
- El DOM es un estándar con tres implementaciones: hay miembros que faltan, que son recientes, que no son estándar o que se comportan distinto.
- Se pregunta por la función, en la consola o con `in` sobre el prototipo, y no por el navegador.
- Si falta, se prescinde de ella, se sustituye o se añade con un *polyfill*. La diferencia se aísla en un solo archivo.
- Las librerías se comparan dentro de su tipo, con datos: problema, peso, mantenimiento, licencia, dependencias y coste de salida.

### Autoevaluación de la sesión 4

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Un archivo `.vue` mezcla las tres facetas?"

    No necesariamente. Las reúne en un archivo, pero siguen separadas si ninguna depende de los detalles de otra (apartado 9.2).

??? question "2. ¿Qué tiene de malo `elemento.style.color = 'red'` cuando algo falla?"

    Que el código decide el aspecto. Debería indicar el hecho, por ejemplo con una clase `error`, y dejar el color al CSS (apartado 9.3).

??? question "3. ¿Por qué una variable no debería llamarse `--blanco`?"

    Porque en el tema oscuro no será blanca. El nombre indica la función, como `--color-superficie` (apartado 9.4).

??? question "4. En Safari, `dialogo.closedBy = 'any'` no da error. ¿Cómo sabes que no funciona?"

    Porque `"closedBy" in HTMLDialogElement.prototype` es `false`. Solo se ha creado una propiedad en el objeto, sin ningún efecto (apartado 10.5).

??? question "5. ¿Por qué basta con prescindir de la transición y no del cierre del diálogo?"

    La transición es un adorno. Cerrar el diálogo pulsando fuera es una función que queremos ofrecer a todo el mundo (apartados 10.4 y 10.5).

??? question "6. Tu código compila y TypeScript conoce `startViewTransition()`. ¿Se puede usar sin comprobar nada?"

    No: los tipos describen el estándar, no el navegador de quien visita la página (apartado 10.5).

??? question "7. ¿Tiene sentido comparar Pinia con Axios?"

    No: resuelven problemas distintos. Se comparan librerías del mismo tipo (apartado 11.2).

??? question "8. Una librería tiene millones de descargas. ¿Es motivo suficiente para instalarla?"

    No. Indica que es popular, pero no que resuelva un problema que tengas ni que compense su peso (apartado 11.4).

!!! salto-pagina-pdf ""

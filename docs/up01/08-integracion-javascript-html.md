---

title: UP01 · Arquitecturas y tecnologías de programación web en cliente · Integración de JavaScript en HTML

---

!!! abstract "Sesión 3 · Integración y herramientas"

    **Apartados:** 8. Integración de JavaScript en HTML · 9. Herramientas de desarrollo y prueba · 10. Control de versiones con Git Flow

    **Al terminar la sesión serás capaz de:**

    - Incorporar JavaScript a una página y elegir el mecanismo de carga adecuado (`defer`, `async` o `type="module"`).
    - Organizar el código en módulos con `import` y `export`.
    - Utilizar las herramientas de desarrollo del navegador para inspeccionar y depurar.
    - Crear un proyecto con Node.js, npm y Vite.
    - Registrar la evolución de un proyecto con Git y organizarlo en ramas con Git Flow.

    **Actividad de la sesión:** A01.03. El repositorio de FestWeb.

El elemento `<script>` permite incorporar JavaScript a un documento HTML. Dónde lo colocamos y con qué atributos determina **cuándo** se ejecuta el código, y eso decide si los elementos que necesita existen ya o no.

### 8.1. Formas de integración

#### JavaScript en atributos HTML

```html
<button onclick="alert('Compra solicitada')">Comprar entrada</button>
```

Mezcla estructura y comportamiento, dificulta el mantenimiento y no se recomienda.

#### JavaScript interno

```html
<script>
  console.log("FestWeb se ha cargado");
</script>
```

Útil para pruebas breves, pero el código no se puede reutilizar en otras páginas.

#### JavaScript externo

```html
<script src="./src/main.js"></script>
```

```js
// src/main.js
console.log("FestWeb se ha cargado");
```

Es la forma recomendada: separa responsabilidades, el mismo archivo sirve para varias páginas y el navegador puede guardarlo en caché.

!!! importante "Separación de responsabilidades"

    HTML define la estructura, CSS la presentación y JavaScript el comportamiento. Cada uno en su archivo.

### 8.2. El momento de ejecución

Un `<script>` convencional **detiene** el análisis del HTML mientras se descarga y se ejecuta. Si aparece en `<head>`, antes que los elementos que necesita, esos elementos todavía no existirán en el DOM:

```html
<head>
  <script src="./src/main.js"></script>  <!-- se ejecuta aquí… -->
</head>
<body>
  <button id="comprar">Comprar entrada</button>  <!-- …antes de que exista el botón -->
</body>
```

```js
// src/main.js
const boton = document.querySelector("#comprar");
console.log(boton); // null
```

La solución tradicional era colocar el script al final de `<body>`. Hoy controlamos la carga con atributos:

| Mecanismo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Cuándo se ejecuta { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | ¿Respeta el orden? { .table-content .table-bg-principal .table-cl-secundario } | Uso { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| Convencional { .table-cl-secundario .table-text-bold } | Al encontrarlo; bloquea el análisis del HTML | Sí | Al final de `<body>` |
| `defer` { .table-cl-secundario .table-text-bold } | Cuando se ha analizado todo el HTML | Sí | Scripts clásicos que usan el DOM |
| `async` { .table-cl-secundario .table-text-bold } | En cuanto termina su descarga | No | Scripts independientes, como estadísticas |
| `type="module"` { .table-cl-secundario .table-text-bold } | Cuando se ha analizado el HTML, como `defer` | Sí | Aplicaciones organizadas en módulos |

```html
<script defer src="./src/main.js"></script>
<script async src="./src/estadisticas.js"></script>
<script type="module" src="./src/main.js"></script>
```

`async` no debe usarse cuando un archivo depende de otro, porque el orden no está garantizado.

Otra opción es esperar al evento `DOMContentLoaded`, que se produce cuando el documento está completo:

```js
document.addEventListener("DOMContentLoaded", () => {
  const boton = document.querySelector("#comprar");
  console.log(boton);
});
```

### 8.3. Módulos JavaScript

Los **módulos** dividen la aplicación en archivos con responsabilidades concretas, que comparten lo que necesitan mediante `export` e `import`:

```js
// src/configuracion.js
export const nombreAplicacion = "FestWeb";
```

```js
// src/main.js
import { nombreAplicacion } from "./configuracion.js";

console.log(nombreAplicacion);
```

```html
<script type="module" src="./src/main.js"></script>
```

Los módulos:

- Se ejecutan de forma diferida, como con `defer`.
- Tienen su propio ámbito: sus variables no se mezclan con las de otros archivos.
- Se ejecutan siempre en **modo estricto**, que convierte en errores algunos descuidos.
- Necesitan rutas explícitas, normalmente con la extensión `.js`.
- No funcionan abriendo el archivo directamente con `file://`: necesitan un **servidor web**. Durante el curso usaremos el de Vite.

En FestWeb trabajaremos siempre con módulos: el `index.html` que crea Vite ya incluye `<script type="module" src="/src/main.js">`.

!!! example "Práctica guiada · Corregir una referencia"

    La estructura real de un proyecto es:

    ```text
    festweb/
    ├── index.html
    └── scripts/
        └── main.js
    ```

    Corrige esta línea de `index.html` y explica cuándo se ejecutará el script:

    ```html
    <script type="module" src="./js/principal.js"></script>
    ```

!!! salto-pagina-pdf ""

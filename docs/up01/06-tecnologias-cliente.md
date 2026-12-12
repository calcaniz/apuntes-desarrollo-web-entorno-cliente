---

title: UP01 · Arquitecturas y tecnologías de programación web en cliente · Tecnologías del desarrollo en cliente

---

El desarrollo web en cliente se apoya en tres lenguajes que el navegador entiende directamente: **HTML**, **CSS** y **JavaScript**. Sobre ellos se construyen otras tecnologías que facilitan el trabajo en aplicaciones grandes, como **TypeScript**, los **frameworks** y las **herramientas de construcción**. Todas acaban produciendo HTML, CSS y JavaScript para el navegador.

### 6.1. HTML: estructura y contenido

**HTML** es un lenguaje de marcado: define los elementos de la página y el **significado** de su contenido.

```html
<article class="tarjeta">
  <h3>Festival Mediterránea</h3>
  <p>18 de septiembre de 2026 · Parc Central</p>
  <button type="button">Comprar entrada</button>
</article>
```

### 6.2. CSS: presentación

**CSS** determina la apariencia y la distribución de los elementos HTML.

```css
.tarjeta {
  padding: 1rem;
  border-radius: 0.75rem;
}
```

Separar la estructura de la presentación facilita el mantenimiento y permite aplicar una identidad visual coherente a todo el sitio.

### 6.3. JavaScript: comportamiento

**JavaScript** es el lenguaje de programación nativo del navegador. Permite responder a eventos, modificar la interfaz, validar datos, guardar información y comunicarse con servidores.

```js
const boton = document.querySelector("button");

boton.addEventListener("click", () => {
  console.log("Compra solicitada");
});
```

**ECMAScript** es la especificación que define el núcleo del lenguaje; JavaScript es su implementación más conocida. Cada año se publica una versión nueva (ES2015, ES2016…, ES2025): la de 2015 (ES6) fue la que más lo transformó, con `let`, `const`, las funciones flecha, las clases y los módulos.

### 6.4. TypeScript

**TypeScript** amplía JavaScript con un **sistema de tipos**: permite indicar qué datos espera cada variable o función, y el editor avisa de los errores **antes** de ejecutar el programa.

```ts
interface Evento {
  nombre: string;
  plazas: number;
}

const evento: Evento = {
  nombre: "Festival Mediterránea",
  plazas: 500,
};
```

El navegador no ejecuta TypeScript: antes hay que **transformarlo** en JavaScript, eliminando los tipos. Lo empezaremos a usar en la UP03.

### 6.5. Librerías y frameworks

Una **librería** ofrece funciones que nuestro código utiliza cuando las necesita: nosotros decidimos cuándo llamarlas. Un **framework** proporciona además una estructura y unas reglas para organizar toda la aplicación: es el framework quien llama a nuestro código en el momento adecuado.

**Vue** es un framework para crear interfaces con **componentes** reutilizables que se actualizan solos cuando cambian los datos. Lo presentaremos en la UP04 y lo estudiaremos a fondo más adelante. Otros frameworks conocidos son React, Angular y Svelte.

### 6.6. Aplicaciones SPA

Recuerda (apartado 4.4) que una SPA carga un documento y actualiza su contenido durante la navegación. Los frameworks como Vue facilitan construirlas.

| Ventajas { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Inconvenientes { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Navegación fluida, sin recargas completas | Mayor dependencia de JavaScript |
| Reutilización de componentes | Estado y navegación más complejos |
| Experiencia parecida a la de una aplicación instalada | Hay que cuidar la accesibilidad, el rendimiento y el posicionamiento en buscadores |

### 6.7. Tecnologías complementarias

| Tecnología { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Finalidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Produce { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Sass/SCSS { .table-cl-secundario .table-text-bold } | Añadir variables, anidamiento y otras utilidades a los estilos | CSS |
| Babel { .table-cl-secundario .table-text-bold } | Transformar sintaxis moderna de JavaScript para navegadores antiguos | JavaScript compatible |
| *Polyfill* { .table-cl-secundario .table-text-bold } | Implementar una funcionalidad que falta en un navegador | JavaScript adicional |
| WebAssembly { .table-cl-secundario .table-text-bold } | Ejecutar cálculos de alto rendimiento escritos en otros lenguajes | Módulo `.wasm` |
| Vite { .table-cl-secundario .table-text-bold } | Servidor de desarrollo y preparación del proyecto para publicarlo | Recursos optimizados para el navegador |

WebAssembly no sustituye a JavaScript: se encarga de cálculos pesados (edición de imagen, juegos) mientras JavaScript sigue gestionando la interfaz y las APIs del navegador.

```text
Código de desarrollo (TypeScript, Vue, Sass…)
        ↓
Transformación y preparación (Vite)
        ↓
HTML + CSS + JavaScript (+ WebAssembly)
        ↓
Navegador
```

!!! example "Práctica guiada · Cada necesidad, su tecnología"

    Relaciona cada necesidad de FestWeb con la tecnología principal que la resuelve:

    1. Definir la estructura de una tarjeta de evento.
    2. Aplicar el color corporativo a los botones.
    3. Responder al botón **Comprar entrada**.
    4. Detectar antes de ejecutar que un precio se ha escrito como texto.
    5. Crear un componente de tarjeta reutilizable.
    6. Preparar el código para publicarlo en un servidor.

!!! salto-pagina-pdf ""

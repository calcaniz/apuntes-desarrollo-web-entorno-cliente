---

title: UP08 · Desarrollo de componentes con Vue · Las tres facetas

---

!!! abstract "Sesión 4 · Facetas, navegadores y librerías"

    **Apartados:** 9. Las tres facetas · 10. El modelo en cada navegador · 11. Librerías

    **Al terminar la sesión serás capaz de:**

    - Distinguir el contenido, el aspecto y el comportamiento de una aplicación, y detectar cuándo se mezclan.
    - Crear un tema claro y otro oscuro sin tocar el código.
    - Identificar diferencias del modelo de objetos entre navegadores.
    - Escribir código que funcione en todos, tengan o no una función.
    - Clasificar y analizar librerías antes de instalarlas.

    **Actividad de la sesión:** A08.04. Tres facetas y varios navegadores.

### 9.1. Qué, cómo se ve y qué hace

Toda página tiene tres facetas:

| Faceta { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Responde a { .table-content .table-bg-principal .table-cl-secundario } | Se escribe en { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Contenido { .table-cl-secundario .table-text-bold } | ¿Qué hay? | HTML: etiquetas con significado y textos |
| Aspecto { .table-cl-secundario .table-text-bold } | ¿Cómo se ve? | CSS |
| Comportamiento { .table-cl-secundario .table-text-bold } | ¿Qué ocurre al usarla? | JavaScript o TypeScript |

Cuando son **independientes**, se puede cambiar una sin tocar las otras: rediseñar la aplicación sin miedo a romper la compra, o corregir un texto sin abrir el código. También ganan las personas que no usan la página como tú: un lector de pantalla se apoya en el contenido, y una impresora, en otro aspecto.

### 9.2. «Pero en Vue está todo en un archivo»

Un archivo `.vue` reúne la plantilla, el código y, a veces, los estilos. ¿No es mezclar?

No. Separar las facetas no significa repartirlas en archivos, sino que **una no dependa de los detalles de otra**. Un componente agrupa lo que pertenece a la misma pieza, y dentro cada parte sigue en su sitio:

```vue
<script setup lang="ts">/* Comportamiento */</script>

<template><!-- Contenido --></template>

<style scoped>/* Aspecto, solo de este componente */</style>
```

Al revés también ocurre: se pueden tener tres archivos y todo mezclado.

### 9.3. Cómo se mezclan

**El código decide el aspecto:**

```ts
tarjeta.style.borderColor = "#248a54";            // ✖ Un color, en el código
```

```vue
<article :class="{ agotado }">                    <!-- ✔ Un hecho -->
```

El código comunica **lo que ocurre**: está agotado, es favorito, está abierto. El CSS decide cómo se muestra. Si mañana el verde pasa a ser azul, el código no cambia.

**El contenido lleva aspecto:**

```html
<p style="color: red">Agotado</p>                 <!-- ✖ -->
<p class="evento__disponibilidad">Agotado</p>     <!-- ✔ -->
```

**El aspecto lleva contenido:**

```css
.agotado::after { content: "Agotado"; }           /* ✖ Un texto, en el CSS */
```

Ese texto no se puede traducir, seleccionar ni buscar, y no todos los lectores de pantalla lo leen.

**El aspecto es la única información.** Si un evento agotado solo se distingue por el color, quien no percibe ese color no se entera. El dato tiene que estar en el contenido.

!!! nota "Los atributos también informan"

    A menudo no hace falta una clase. `aria-pressed="true"`, `disabled`, `open` o `aria-current="page"` describen un estado que ya entienden los lectores de pantalla, y el CSS puede usarlos: `[aria-pressed="true"] { … }`. Un solo dato sirve para los dos.

### 9.4. Los colores, con nombre

En `main.css`, el blanco aparece muchas veces. Para hacer un tema oscuro habría que encontrarlas todas y decidir, una a una, qué es cada blanco: ¿el fondo de una tarjeta o el texto de un botón?

Las **propiedades personalizadas** de CSS permiten nombrar cada color por su **función**:

```css
:root {
  --color-texto: #2d241d;
  --color-superficie: #ffffff;
  --color-acento: #b5490f;
  --color-sobre-acento: #ffffff;
}

.evento {
  background-color: var(--color-superficie);
  color: var(--color-texto);
}
```

Hay dos blancos, con nombres distintos, porque cumplen funciones distintas. Un nombre como `--blanco` no ayudaría: en el tema oscuro sería un marrón.

### 9.5. Un tema oscuro sin una línea de código

El sistema operativo sabe si la persona prefiere colores oscuros, y CSS puede preguntarlo. Basta con dar otros valores a las mismas variables:

```css
:root {
  color-scheme: light dark;
  /* Variables del tema claro */
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-texto: #f5ebe2;
    --color-superficie: #2a211b;
    --color-acento: #f4a261;
    --color-sobre-acento: #2d1606;
  }
}
```

`color-scheme` indica al navegador que la página admite los dos temas. Así adapta también lo que dibuja él: las barras de desplazamiento, las listas y los campos de fecha.

Ningún componente ha cambiado. Esa es la prueba de que el aspecto es independiente.

!!! warning "Comprueba el contraste"

    Entre el texto y su fondo debe haber una relación de **4,5 o más** (3 si el texto es grande). El naranja de FestWeb, `#d76a20`, con texto blanco se queda en 3,5: por eso el acento es más oscuro. Chrome lo indica en el selector de color de las herramientas de desarrollo. Hay que comprobarlo **en los dos temas**.

### 9.6. Otro aspecto: el papel

Una página impresa no necesita menús ni botones. También se resuelve solo con CSS:

```css
@media print {
  .cabecera,
  .pie-pagina,
  button {
    display: none;
  }

  .evento {
    break-inside: avoid;
  }
}
```

El papel es siempre blanco. Si alguien imprime con el tema oscuro activo, el texto claro apenas se leerá. Para que ese tema no llegue al papel, se limita a la pantalla:

```css
@media screen and (prefers-color-scheme: dark) {
  /* … */
}
```

Se comprueba sin gastar papel, en la vista previa de impresión.

!!! example "Práctica guiada · Buscar mezclas"

    En tu proyecto:

    1. Busca `style=` y `.style.` en `src`. ¿Hay algún aspecto en la plantilla o en el código?
    2. Busca `content:` en `main.css`. ¿Contiene algún texto que deba leerse?
    3. En las herramientas de desarrollo de Chrome, abre **Renderizado** (*Rendering*) y emula `prefers-color-scheme: dark`. ¿Qué queda ilegible?
    4. Desactiva los estilos (en Firefox, **Ver → Estilo de página → Sin estilo**). ¿Se entiende la página solo con el contenido?

!!! salto-pagina-pdf ""

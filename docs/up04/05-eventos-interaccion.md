---

title: UP04 · Modelo de objetos del navegador, DOM y eventos · Eventos e interacción con el usuario

---

!!! abstract "Sesión 3 · Eventos"

    **Apartado:** 5. Eventos e interacción con el usuario

    **Al terminar la sesión serás capaz de:**

    - Reconocer los tipos de eventos más habituales y elegir el adecuado para cada interacción.
    - Registrar y retirar manejadores con `addEventListener()` y `removeEventListener()`.
    - Usar el objeto del evento y distinguir `target` de `currentTarget`.
    - Explicar el burbujeo y detenerlo con `stopPropagation()` cuando haga falta.
    - Aplicar la delegación de eventos con un único manejador en el contenedor.
    - Cancelar la acción predeterminada con `preventDefault()`.

    **Actividad de la sesión:** A04.03. Catálogo interactivo.

Un evento es una señal que informa de que ha ocurrido una acción en el navegador. Puede originarse por la interacción del usuario, por un cambio en el documento o por el propio funcionamiento de la aplicación.

Algunos ejemplos son:

- Pulsar un botón.
- Escribir en un campo.
- Mover el puntero.
- Enviar un formulario.
- Terminar de cargar el documento.

### 5.1. Tipos de eventos

Los eventos más habituales pueden agruparse de la siguiente forma:

| Grupo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Eventos habituales { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Puntero | `click`, `dblclick`, `mouseenter`, `mouseleave` |
| Teclado | `keydown`, `keyup` |
| Formularios | `input`, `change`, `submit`, `focus`, `blur` |
| Documento | `DOMContentLoaded` |
| Ventana | `load`, `resize`, `scroll` |

No es necesario memorizar todos los eventos. Debemos seleccionar el que represente mejor la interacción que queremos detectar.


!!! salto-pagina-pdf ""

### 5.2. Registrar un manejador

El método `addEventListener()` permite ejecutar una función cuando se produce un evento:

```ts
const boton =
  document.querySelector<HTMLButtonElement>(
    ".boton-inscripcion"
  );

boton?.addEventListener("click", () => {
  console.log("El usuario quiere inscribirse");
});
```

`addEventListener()` recibe:

1. El nombre del evento.
2. La función que debe ejecutarse.

La función ejecutada recibe el nombre de **manejador** o *listener*.

### 5.3. Utilizar una función con nombre

También podemos declarar el manejador por separado:

```ts
function mostrarInscripcion(): void {
  console.log("Inscripción solicitada");
}

boton?.addEventListener(
  "click",
  mostrarInscripcion
);
```

Las funciones con nombre facilitan:

- La reutilización del manejador.
- La lectura del código.
- La eliminación posterior del evento.
- La realización de pruebas.

Podemos retirar el manejador mediante:

```ts
boton?.removeEventListener(
  "click",
  mostrarInscripcion
);
```

Para eliminarlo debemos proporcionar la misma función que utilizamos al registrarlo.

### 5.4. El objeto `Event`

El navegador proporciona información sobre el evento mediante un objeto:

```ts
boton?.addEventListener(
  "click",
  (evento: MouseEvent) => {
    console.log(evento.type);
    console.log(evento.target);
    console.log(evento.currentTarget);
  }
);
```

| Propiedad { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Significado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `type` | Tipo de evento producido. |
| `target` | Elemento en el que se originó. |
| `currentTarget` | Elemento cuyo manejador se está ejecutando. |
| `defaultPrevented` | Indica si se ha cancelado la acción predeterminada. |

### 5.5. `target` y `currentTarget`

Supongamos que un botón contiene un elemento interno:

```html
<button class="boton-inscripcion">
  <span>Inscribirme</span>
</button>
```

Si el usuario pulsa sobre el `<span>`:

- `target` puede ser el `<span>`.
- `currentTarget` será el `<button>` que tiene el manejador.

```ts
boton?.addEventListener(
  "click",
  (evento: MouseEvent) => {
    const botonPulsado =
      evento.currentTarget as HTMLButtonElement;

    console.log(botonPulsado.textContent);
  }
);
```

Como sabemos que el manejador está registrado en un botón, podemos realizar la aserción a `HTMLButtonElement`.

### 5.6. Añadir eventos a varios elementos

Podemos seleccionar todos los botones y registrar un manejador en cada uno:

```ts
const botones =
  document.querySelectorAll<HTMLButtonElement>(
    ".boton-inscripcion"
  );

botones.forEach((boton) => {
  boton.addEventListener(
    "click",
    mostrarInscripcion
  );
});
```

Si las tarjetas se generan antes de registrar los manejadores, los botones estarán disponibles y podrán seleccionarse correctamente.

### 5.7. Identificar el evento seleccionado

Cada botón se encuentra dentro de una tarjeta con un atributo `data-evento-id`.

Podemos localizarla mediante `closest()`:

```ts
function gestionarInscripcion(
  evento: MouseEvent
): void {
  const boton =
    evento.currentTarget as HTMLButtonElement;

  const tarjeta =
    boton.closest<HTMLElement>(".evento");

  const eventoId =
    tarjeta?.dataset.eventoId;

  console.log("Evento seleccionado:", eventoId);
}
```

Registramos la función en todos los botones:

```ts
botones.forEach((boton) => {
  boton.addEventListener(
    "click",
    gestionarInscripcion
  );
});
```

Los valores almacenados en `dataset` son cadenas de texto. Si necesitamos un número, debemos convertirlo:

```ts
const id = Number(eventoId);
```

### 5.8. Propagación y burbujeo

Los elementos HTML se encuentran anidados unos dentro de otros. Por ejemplo, el botón de inscripción está dentro de una tarjeta y la tarjeta está dentro del catálogo:

```html
<div id="catalogo">
  <article class="evento">
    <button class="boton-inscripcion">
      Inscribirme
    </button>
  </article>
</div>
```

Cuando pulsamos el botón, el evento se origina en él, pero no termina necesariamente en ese punto. Después puede ascender por sus elementos antecesores:

```text
button
  → article
    → div#catalogo
      → body
        → document
```

Este recorrido ascendente recibe el nombre de **burbujeo**.

Podemos comprobarlo registrando un manejador en cada nivel:

```ts
const catalogo =
  document.querySelector<HTMLElement>("#catalogo");

const tarjeta =
  document.querySelector<HTMLElement>(".evento");

const boton =
  document.querySelector<HTMLButtonElement>(
    ".boton-inscripcion"
  );

boton?.addEventListener("click", () => {
  console.log("1. Botón");
});

tarjeta?.addEventListener("click", () => {
  console.log("2. Tarjeta");
});

catalogo?.addEventListener("click", () => {
  console.log("3. Catálogo");
});
```

Al pulsar el botón, la consola mostrará:

```text
1. Botón
2. Tarjeta
3. Catálogo
```

Solo hemos realizado una pulsación, pero el mismo evento ha alcanzado los manejadores de sus elementos antecesores.

!!! info "Una burbuja que asciende"

    Podemos imaginar que el evento es una burbuja que nace en el elemento pulsado y asciende por la estructura del documento.

Esta propagación permite que un elemento padre detecte las acciones producidas en sus descendientes.

### 5.9. Detener el burbujeo

En algunas situaciones queremos que el evento sea gestionado únicamente por el elemento pulsado.

Supongamos que:

- Pulsar la tarjeta abre el detalle del evento.
- Pulsar el botón inicia la inscripción.

Si pulsamos el botón y no detenemos el burbujeo, podrían ejecutarse ambas acciones.

```ts
tarjeta?.addEventListener("click", () => {
  console.log("Abrir detalle del evento");
});

boton?.addEventListener(
  "click",
  (evento: MouseEvent) => {
    evento.stopPropagation();

    console.log("Iniciar inscripción");
  }
);
```

`stopPropagation()` impide que el evento continúe ascendiendo hasta la tarjeta y el catálogo.

La consola mostrará únicamente:

```text
Iniciar inscripción
```

!!! importante "`stopPropagation()` y `preventDefault()`"

    `stopPropagation()` detiene el recorrido del evento por los elementos antecesores. `preventDefault()` cancela una acción propia del navegador, como navegar mediante un enlace o enviar un formulario.

No debemos detener el burbujeo automáticamente. En muchas situaciones resulta útil que el evento llegue hasta un elemento padre.

### 5.10. Delegación de eventos

El burbujeo permite registrar un único manejador en el catálogo en lugar de añadir uno a cada botón.

```ts
const catalogo =
  document.querySelector<HTMLElement>("#catalogo");

catalogo?.addEventListener(
  "click",
  (evento: MouseEvent) => {
    console.log("Se ha pulsado algún elemento del catálogo");
  }
);
```

Cuando pulsamos un botón, el evento asciende hasta `#catalogo` y ejecuta su manejador.

El problema es que el usuario también puede pulsar sobre una imagen, un título o cualquier otro elemento. Por ello, debemos identificar dónde se originó la acción:

```ts
catalogo?.addEventListener(
  "click",
  (evento: MouseEvent) => {
    const elementoPulsado =
      evento.target as Element;

    const boton =
      elementoPulsado.closest<HTMLButtonElement>(
        ".boton-inscripcion"
      );

    if (boton === null) {
      return;
    }

    const tarjeta =
      boton.closest<HTMLElement>(".evento");

    console.log(
      "Evento seleccionado:",
      tarjeta?.dataset.eventoId
    );
  }
);
```

Este procedimiento recibe el nombre de **delegación de eventos**:

1. El usuario pulsa un botón.
2. El evento se origina en el botón.
3. El evento burbujea hasta el catálogo.
4. El catálogo recibe el evento.
5. El manejador comprueba si la pulsación procede de un botón.
6. Se localiza la tarjeta correspondiente.

| Registro individual { .table-content .table-bg-principal .table-cl-secundario } | Delegación { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Un manejador por cada botón. | Un manejador en el catálogo. |
| Debe repetirse para nuevos botones. | Funciona también con botones creados posteriormente. |
| Más manejadores registrados. | Un único punto de control. |

!!! pregunta "Comprobación"

    Si TypeScript añade una nueva tarjeta después de registrar el manejador del catálogo, ¿será necesario registrar otro evento en su botón?

    No. El clic del nuevo botón también burbujeará hasta el catálogo.

### 5.11. Comportamiento predeterminado

Algunos elementos tienen una acción predeterminada:

- Un enlace navega a otra dirección.
- Un formulario envía sus datos.
- Una casilla cambia su estado.

El método `preventDefault()` cancela esa acción:

```ts
const enlace =
  document.querySelector<HTMLAnchorElement>(
    ".seccion-eventos__cabecera a"
  );

enlace?.addEventListener(
  "click",
  (evento: MouseEvent) => {
    evento.preventDefault();

    console.log("Navegación cancelada");
  }
);
```

`preventDefault()` no detiene la propagación. Son operaciones diferentes.

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Función { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `preventDefault()` | Cancela la acción predeterminada. |
| `stopPropagation()` | Detiene la propagación del evento. |

### 5.12. Modificar la interfaz como respuesta

Un manejador puede cambiar el estado visual de una tarjeta:

```ts
function seleccionarTarjeta(
  evento: MouseEvent
): void {
  const elemento =
    evento.currentTarget as HTMLElement;

  elemento.classList.toggle("seleccionado");
}
```

```ts
const tarjetas =
  document.querySelectorAll<HTMLElement>(
    ".evento"
  );

tarjetas.forEach((tarjeta) => {
  tarjeta.addEventListener(
    "click",
    seleccionarTarjeta
  );
});
```

Podemos añadir el estilo correspondiente:

```css
.evento.seleccionado {
  outline: 3px solid #d76a20;
  transform: translateY(-4px);
}
```

La estructura y los estilos continúan definidos mediante HTML y CSS. TypeScript se limita a gestionar el comportamiento.

!!! example "Práctica guiada · El recorrido de un clic"

    En tu proyecto, con el catálogo que generaste en la A04.02. En la consola del navegador:

    1. Registra un manejador en el catálogo: `document.querySelector("#catalogo").addEventListener("click", (e) => console.log("target:", e.target, "currentTarget:", e.currentTarget))`.
    2. Pulsa la imagen, el título y el botón de una tarjeta. ¿Cambia `target`? ¿Y `currentTarget`?
    3. Registra otro en la primera tarjeta: `document.querySelector(".evento").addEventListener("click", () => console.log("Tarjeta"))`. Pulsa su botón: ¿en qué orden aparecen los mensajes?
    4. Añade al catálogo el manejador de delegación: `document.querySelector("#catalogo").addEventListener("click", (e) => console.log(e.target.closest(".evento")?.dataset.eventoId))`. Pulsa en distintas partes de cada tarjeta y fuera de ellas.
    5. Recarga la página para quitar los manejadores.

!!! tip "Para practicar más (opcional)"

    Registra un manejador `keydown` en `document` que muestre `evento.key` en la consola. ¿Qué valor tiene al pulsar `Intro`, `Escape` o una flecha? Úsalo para quitar la clase `seleccionado` de todas las tarjetas al pulsar `Escape` (apartados 5.1 y 5.4).

### Resumen de la sesión 3

- Un **evento** informa de que algo ha ocurrido: un clic, una tecla, un cambio en un campo, el envío de un formulario o la carga del documento. Se elige el evento que mejor representa la interacción.
- `addEventListener(tipo, manejador)` registra una función que se ejecutará cada vez que ocurra el evento. Con una función con nombre se puede retirar después con `removeEventListener()`.
- El manejador recibe un **objeto del evento**: `target` es el elemento donde se originó y `currentTarget`, el elemento cuyo manejador se está ejecutando.
- Los eventos **burbujean**: después de su elemento, llegan a todos sus antecesores. `stopPropagation()` detiene ese recorrido, pero no debe usarse por costumbre.
- La **delegación** registra un único manejador en el contenedor y averigua con `closest()` qué se ha pulsado. Funciona también con elementos creados después.
- `preventDefault()` cancela la acción propia del navegador, como seguir un enlace o enviar un formulario. No detiene la propagación.
- El código cambia **clases**; el aspecto lo deciden los estilos.

### Autoevaluación de la sesión 3

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué evento usarías para reaccionar mientras se escribe en un campo? ¿Y cuando se envía un formulario?"

    `input` para cada cambio del valor mientras se escribe y `submit` para el envío del formulario (apartado 5.1).

??? question "2. ¿Qué error tiene `boton.addEventListener("click", mostrarInscripcion());`?"

    Ejecuta `mostrarInscripcion()` en ese momento y registra como manejador lo que devuelve, que es `undefined`. Hay que pasar la función sin paréntesis: `addEventListener("click", mostrarInscripcion)` (apartados 5.2 y 5.3).

??? question "3. Has registrado un manejador con una función flecha escrita directamente en `addEventListener()`. ¿Puedes retirarlo con `removeEventListener()`?"

    No, porque hay que pasar exactamente la misma función que se registró y no tenemos ninguna referencia a ella. Para poder retirarlo hay que usar una función con nombre (apartado 5.3).

??? question "4. El manejador está en el catálogo y se pulsa el título de una tarjeta. ¿Qué valen `target` y `currentTarget`?"

    `target` es el `h3` del título, donde se originó el clic, y `currentTarget` es el catálogo, cuyo manejador se está ejecutando (apartados 5.4 y 5.5).

??? question "5. Hay manejadores en un botón, en su tarjeta y en el catálogo. Al pulsar el botón, ¿en qué orden se ejecutan?"

    Primero el del botón, después el de la tarjeta y por último el del catálogo: el evento burbujea desde el elemento pulsado hacia sus antecesores (apartado 5.8).

??? question "6. ¿Qué ventajas tiene la delegación frente a registrar un manejador en cada botón?"

    Hay un único manejador, un solo punto de control, y funciona también con las tarjetas que se añadan después, sin registrar nada nuevo (apartado 5.10).

??? question "7. En un manejador delegado, ¿por qué se usa `target.closest(".boton-inscripcion")` y no `target.matches(".boton-inscripcion")`?"

    Porque se puede pulsar un elemento situado dentro del botón, como un icono o un `span`. `matches()` solo comprueba el propio elemento; `closest()` también busca en sus antecesores (apartados 3.9 y 5.10).

??? question "8. ¿Qué diferencia hay entre `preventDefault()` y `stopPropagation()`?"

    `preventDefault()` cancela la acción predeterminada del navegador, como navegar o enviar el formulario. `stopPropagation()` impide que el evento siga subiendo hacia los antecesores. Son independientes (apartados 5.9 y 5.11).

!!! salto-pagina-pdf ""

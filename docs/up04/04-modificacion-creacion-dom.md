---

title: UP04 · Modelo de objetos del navegador, DOM y eventos · Modificación y creación dinámica del DOM

---

!!! abstract "Sesión 2 · Crear y modificar elementos"

    **Apartado:** 4. Modificación y creación dinámica del DOM

    **Al terminar la sesión serás capaz de:**

    - Modificar el texto de un elemento con `textContent` y explicar por qué `innerHTML` no debe recibir datos externos.
    - Consultar y cambiar atributos, propiedades y atributos `data-` con `dataset`.
    - Gestionar las clases de un elemento con `classList`.
    - Crear elementos con `createElement()`, construir estructuras con `append()` e incorporarlas al documento.
    - Generar elementos a partir de los datos de un objeto.

    **Actividad de la sesión:** A04.02. Generación dinámica del catálogo.

Después de seleccionar un elemento podemos consultar o modificar su contenido, sus atributos y sus clases. También podemos crear nuevos elementos y añadirlos al documento.

Estas operaciones permiten construir interfaces dinámicas a partir de los datos de la aplicación.

### 4.1. Consultar y modificar contenido

La propiedad `textContent` permite consultar o sustituir el contenido textual de un elemento:

```ts
const titulo =
  document.querySelector<HTMLHeadingElement>(".evento__titulo");

if (titulo !== null) {
  console.log(titulo.textContent);
  titulo.textContent = "Nuevo nombre del evento";
}
```

También podemos utilizar el operador de encadenamiento opcional para consultar el contenido:

```ts
console.log(titulo?.textContent);
```

`textContent` trata el valor como texto y no interpreta etiquetas HTML.

### 4.2. Insertar contenido HTML

La propiedad `innerHTML` permite consultar o sustituir el contenido HTML interno:

```ts
const mensaje =
  document.querySelector<HTMLElement>("#mensaje");

if (mensaje !== null) {
  mensaje.innerHTML = "<strong>Inscripción completada</strong>";
}
```

| Propiedad { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Comportamiento { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `textContent` | Inserta contenido como texto. |
| `innerHTML` | Interpreta el contenido como HTML. |

!!! danger "Contenido procedente del usuario"

    No debemos introducir directamente mediante `innerHTML` datos escritos por el usuario o recibidos desde una fuente no confiable. Esto podría permitir la inyección de código HTML malicioso.

Para mostrar datos externos, utilizaremos preferentemente `textContent`.

### 4.3. Atributos y propiedades

Los atributos pueden consultarse y modificarse mediante diferentes métodos:

```ts
const imagen =
  document.querySelector<HTMLImageElement>(".evento img");

if (imagen !== null) {
  console.log(imagen.getAttribute("src"));

  imagen.setAttribute(
    "alt",
    "Nuevo texto alternativo"
  );
}
```

También podemos acceder a determinadas propiedades directamente:

```ts
if (imagen !== null) {
  imagen.src = "/imagenes/nuevo-evento.svg";
  imagen.alt = "Imagen del nuevo evento";
}
```

Los métodos principales son:

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Función { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `getAttribute()` | Obtiene el valor de un atributo. |
| `setAttribute()` | Añade o modifica un atributo. |
| `hasAttribute()` | Comprueba si existe. |
| `removeAttribute()` | Elimina un atributo. |

```ts
const boton =
  document.querySelector<HTMLButtonElement>(".boton-inscripcion");

boton?.setAttribute("disabled", "");
console.log(boton?.hasAttribute("disabled"));
boton?.removeAttribute("disabled");
```

En elementos tipados podemos utilizar directamente sus propiedades:

```ts
if (boton !== null) {
  boton.disabled = true;
}
```

### 4.4. Atributos personalizados

Los atributos que comienzan por `data-` permiten almacenar información asociada a un elemento:

```html
<article
  class="evento"
  data-evento-id="2"
  data-categoria="musica"
>
```

Podemos acceder a ellos mediante `dataset`:

```ts
const evento =
  document.querySelector<HTMLElement>(".evento");

if (evento !== null) {
  console.log(evento.dataset.eventoId);
  console.log(evento.dataset.categoria);

  evento.dataset.estado = "disponible";
}
```

El atributo `data-evento-id` se convierte en la propiedad `dataset.eventoId`.

### 4.5. Gestión de clases CSS

La propiedad `classList` permite añadir, eliminar o comprobar clases:

```ts
const evento =
  document.querySelector<HTMLElement>(".evento");

evento?.classList.add("destacado");
evento?.classList.remove("oculto");
evento?.classList.toggle("seleccionado");
```

Podemos comprobar si una clase está presente:

```ts
const esDestacado =
  evento?.classList.contains("destacado") ?? false;

console.log(esDestacado);
```

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Función { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `add()` | Añade una clase. |
| `remove()` | Elimina una clase. |
| `toggle()` | Añade o elimina una clase. |
| `contains()` | Comprueba si existe. |
| `replace()` | Sustituye una clase por otra. |

Utilizar clases es preferible a modificar muchos estilos directamente desde TypeScript.

### 4.6. Crear elementos

El método `document.createElement()` crea un elemento, pero no lo incorpora todavía al documento:

```ts
const tarjeta =
  document.createElement("article");

tarjeta.classList.add("evento");
tarjeta.dataset.eventoId = "4";
```

Después creamos sus elementos internos:

```ts
const titulo =
  document.createElement("h3");

titulo.classList.add("evento__titulo");
titulo.textContent = "Concert a la Marina";

const localidad =
  document.createElement("p");

localidad.classList.add("evento__localidad");
localidad.textContent = "València";
```

Finalmente, añadimos los elementos a la tarjeta:

```ts
tarjeta.append(titulo, localidad);
```

!!! importante "`appendChild()` es un método"

    Para añadir un nodo debemos llamar al método utilizando paréntesis.

```ts
tarjeta.appendChild(titulo);
```

La siguiente instrucción es incorrecta:

```ts
tarjeta.appendChild = titulo;
```

### 4.7. Incorporar elementos al documento

Una vez creada la tarjeta, podemos añadirla al catálogo:

```ts
const catalogo =
  document.querySelector<HTMLElement>("#catalogo");

catalogo?.append(tarjeta);
```

Disponemos de diferentes operaciones:

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `append()` | Añade al final del elemento. |
| `prepend()` | Añade al principio. |
| `before()` | Inserta antes del elemento. |
| `after()` | Inserta después del elemento. |
| `replaceWith()` | Sustituye el elemento. |
| `remove()` | Elimina el elemento. |

```ts
catalogo?.prepend(tarjeta);
```

Para eliminar un elemento:

```ts
const eventoAgotado =
  document.querySelector<HTMLElement>(".evento.agotado");

eventoAgotado?.remove();
```

### 4.8. Generar una tarjeta completa

Podemos reunir las operaciones anteriores para crear una tarjeta:

```ts
const tarjeta = document.createElement("article");
tarjeta.classList.add("evento");
tarjeta.dataset.eventoId = "4";

const contenido = document.createElement("div");
contenido.classList.add("evento__contenido");

const categoria = document.createElement("p");
categoria.classList.add("evento__categoria");
categoria.textContent = "Música";

const titulo = document.createElement("h3");
titulo.classList.add("evento__titulo");
titulo.textContent = "Concert a la Marina";

const localidad = document.createElement("p");
localidad.classList.add("evento__localidad");
localidad.textContent = "València";

const boton = document.createElement("button");
boton.classList.add("boton-inscripcion");
boton.type = "button";
boton.dataset.accion = "inscribir";
boton.textContent = "Inscribirme";

contenido.append(categoria, titulo, localidad, boton);
tarjeta.append(contenido);

document.querySelector("#catalogo")?.append(tarjeta);
```

La tarjeta se construye en memoria y se incorpora al DOM cuando está completa.

!!! salto-pagina-pdf ""

### 4.9. Crear elementos a partir de datos

La información utilizada para construir una tarjeta puede almacenarse en un objeto:

```ts
interface DatosTarjeta {
  id: number;
  nombre: string;
  categoria: string;
  localidad: string;
}

const nuevoEvento: DatosTarjeta = {
  id: 4,
  nombre: "Concert a la Marina",
  categoria: "Música",
  localidad: "València",
};
```

Después utilizamos sus propiedades para completar los elementos:

```ts
tarjeta.dataset.eventoId =
  nuevoEvento.id.toString();

categoria.textContent =
  nuevoEvento.categoria;

titulo.textContent =
  nuevoEvento.nombre;

localidad.textContent =
  nuevoEvento.localidad;
```

De esta manera separamos los datos de la estructura visual que los representa.

En la A04.02 describiremos estos datos con la interfaz `IEvento` de `src/domain` y escribiremos una función que construya la tarjeta de cualquier evento.

!!! example "Práctica guiada · Una tarjeta construida desde la consola"

    Hazla en tu proyecto, con la página de FestWeb que incorporaste en la A04.01. En la consola del navegador:

    1. Cambia el título de la primera tarjeta: `document.querySelector(".evento__titulo").textContent = "Festival <b>Mediterránea</b>"`. ¿Se ve la negrita? Repite con `innerHTML` y compara.
    2. Recarga la página. Ejecuta `document.querySelector(".evento").dataset` y comprueba que `eventoId` vale `"1"`. ¿Es un número o una cadena?
    3. Ejecuta `document.querySelectorAll(".evento")[1].classList.toggle("destacado")` dos veces y observa la segunda tarjeta.
    4. Crea una tarjeta: `const t = document.createElement("article"); t.className = "evento"; t.textContent = "Nueva";`. ¿Aparece en la página?
    5. Incorpórala con `document.querySelector("#catalogo").prepend(t)`. ¿Dónde aparece? Después elimínala con `t.remove()`.

!!! tip "Para practicar más (opcional)"

    Construye en la consola una tarjeta completa con imagen, categoría, título, localidad y botón, como la del apartado 4.8, usando los datos de un evento inventado. Compárala en el panel **Elementos** con las tarjetas originales: ¿tiene las mismas clases?

### Resumen de la sesión 2

- `textContent` trata el valor como **texto**; `innerHTML` lo interpreta como **HTML**. Los datos escritos por la persona usuaria o recibidos de fuera se muestran siempre con `textContent`, para evitar la inyección de código.
- Los atributos se manejan con `getAttribute()`, `setAttribute()`, `hasAttribute()` y `removeAttribute()`. En los elementos tipados se usan directamente sus propiedades, como `imagen.src` o `boton.disabled`.
- Los atributos `data-` guardan información en el elemento: `data-evento-id` se lee como `dataset.eventoId` y siempre es una **cadena**.
- `classList` añade, quita, alterna y comprueba clases. Es preferible cambiar clases que escribir estilos desde el código.
- `createElement()` crea un elemento **en memoria**: no aparece en la página hasta que se inserta con `append()`, `prepend()`, `before()`, `after()` o `replaceWith()`. `remove()` lo elimina.
- Las estructuras se construyen completas en memoria y se insertan al final, de una vez.
- Separar los **datos** (un objeto) de su **representación** (la tarjeta) permite generar la misma estructura para cualquier evento.

### Autoevaluación de la sesión 2

Responde cada pregunta antes de abrir su solución.

??? question "1. Un evento se llama `<img src=x onerror=alert(1)>`. ¿Qué ocurre si se muestra con `innerHTML`? ¿Y con `textContent`?"

    Con `innerHTML` el navegador crea una imagen y ejecuta el código de `onerror`: es una inyección de código. Con `textContent` se muestra el texto tal cual, sin interpretarlo. Los datos externos se muestran siempre con `textContent` (apartados 4.1 y 4.2).

??? question "2. ¿Qué diferencia hay entre `boton.setAttribute("disabled", "")` y `boton.disabled = true`?"

    El resultado es el mismo: el botón queda desactivado. La primera trabaja con el atributo HTML; la segunda, con la propiedad del objeto `HTMLButtonElement`, que es más clara y tiene tipo booleano (apartado 4.3).

??? question "3. Una tarjeta tiene `data-evento-id="2"`. ¿Qué devuelve `tarjeta.dataset.eventoId === 2`? ¿Cómo se corrige?"

    `false`, porque `dataset` siempre guarda cadenas: compara `"2"` con `2`. Hay que convertirlo: `Number(tarjeta.dataset.eventoId) === 2` (apartado 4.4).

??? question "4. ¿Qué hace `tarjeta.classList.toggle("seleccionado")` si la tarjeta ya tiene esa clase?"

    La quita. `toggle()` añade la clase si no está y la elimina si está (apartado 4.5).

??? question "5. Después de ejecutar `const t = document.createElement("article")`, ¿cuántas tarjetas muestra la página?"

    Las mismas que antes. El elemento existe en memoria y se puede modificar, pero no forma parte del documento hasta que se inserta, por ejemplo con `catalogo.append(t)` (apartados 4.6 y 4.7).

??? question "6. ¿Qué error tiene `tarjeta.appendChild = titulo;`?"

    Asigna un valor a la propiedad `appendChild` en lugar de llamar al método. Debe escribirse `tarjeta.appendChild(titulo)` o, mejor, `tarjeta.append(titulo)` (apartado 4.6).

??? question "7. Tienes una tarjeta `t` y quieres colocarla antes de la primera tarjeta del catálogo. ¿Qué método usas?"

    `catalogo.prepend(t)`, que la añade al principio del catálogo. También valdría `primeraTarjeta.before(t)` (apartado 4.7).

??? question "8. ¿Por qué conviene construir la tarjeta completa antes de insertarla en el catálogo?"

    Porque la persona usuaria nunca ve una tarjeta a medio construir y el navegador actualiza la página una sola vez. Además, la construcción queda separada de su colocación en el documento (apartado 4.8).

!!! salto-pagina-pdf ""

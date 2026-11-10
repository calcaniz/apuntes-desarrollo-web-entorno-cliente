---

title: UP04 · Formularios y validación

---


Los formularios permiten recoger información introducida por el usuario. Para procesarla correctamente debemos:

1. Seleccionar sus controles.
2. Detectar los eventos producidos.
3. Comprobar los datos.
4. Informar de los errores.
5. Procesar la información válida.

En FestWeb utilizaremos un formulario para añadir nuevos eventos al catálogo.

!!! salto-pagina-pdf ""

### 6.9.1. Estructura básica del formulario

Un formulario agrupa controles relacionados:

```html
<form id="formulario-evento">

  <div class="campo">
    <label for="nombre">Nombre</label>

    <input id="nombre" name="nombre" type="text" required/>
  </div>

  <div class="campo">
    <label for="categoria">Categoría</label>

    <select id="categoria" name="categoria" required>
      <option value="">Selecciona una categoría</option>
      <option value="Música">Música</option>
      <option value="Teatro">Teatro</option>
      <option value="Deporte">Deporte</option>
    </select>
  </div>

  <div class="campo">
    <label for="localidad">Localidad</label>

    <input
      id="localidad"
      name="localidad"
      type="text"
      required
    />
  </div>

  <div class="campo">
    <label for="fecha">Fecha</label>
    
    <input id="fecha"
      name="fecha"
      type="date"
      required
    />
  </div>

  <button type="submit"> Añadir evento </button>
</form>
```

El atributo `name` identifica cada dato durante el procesamiento del formulario.

!!! importante "Etiquetas asociadas"

    Cada control debe disponer de una etiqueta `<label>` relacionada mediante los atributos `for` e `id`.

### 6.9.2. Tipos de controles

HTML proporciona diferentes controles según el dato solicitado:

| Control { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Uso habitual { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `input type="text"` | Texto breve. |
| `input type="number"` | Valores numéricos. |
| `input type="date"` | Fechas. |
| `input type="email"` | Direcciones de correo. |
| `select` | Selección entre varias opciones. |
| `textarea` | Texto extenso. |
| `checkbox` | Opción activada o desactivada. |
| `radio` | Elección entre opciones excluyentes. |

Debemos utilizar el control que represente mejor el tipo de información solicitada.

!!! salto-pagina-pdf ""

### 6.9.3. Seleccionar el formulario

Podemos seleccionar el formulario y sus controles con sus tipos específicos:

```ts
const formulario =
  document.querySelector<HTMLFormElement>(
    "#formulario-evento"
  );

const campoNombre =
  document.querySelector<HTMLInputElement>(
    "#nombre"
  );

const campoCategoria =
  document.querySelector<HTMLSelectElement>(
    "#categoria"
  );

const campoLocalidad =
  document.querySelector<HTMLInputElement>(
    "#localidad"
  );

const campoFecha =
  document.querySelector<HTMLInputElement>(
    "#fecha"
  );
```

Antes de utilizarlos debemos comprobar que existen:

```ts
if (
  formulario === null ||
  campoNombre === null ||
  campoCategoria === null ||
  campoLocalidad === null ||
  campoFecha === null
) {
  throw new Error(
    "No se han encontrado los controles del formulario"
  );
}
```

!!! salto-pagina-pdf ""

### 6.9.4. Eventos de los controles

Los eventos más habituales en formularios son:

| Evento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Cuándo se produce { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `input` | Cada vez que cambia el valor. |
| `change` | Cuando se confirma un cambio. |
| `focus` | Cuando el control recibe el foco. |
| `blur` | Cuando pierde el foco. |
| `submit` | Cuando se intenta enviar el formulario. |

Podemos consultar el valor mientras el usuario escribe:

```ts
campoNombre.addEventListener("input", () => {
  console.log(campoNombre.value);
});
```

Los valores obtenidos desde los controles son normalmente cadenas de texto.

### 6.9.5. El evento `submit`

El formulario debe procesarse mediante su evento `submit`, no mediante el `click` del botón:

```ts
formulario.addEventListener( "submit", gestionarEnvio);
function gestionarEnvio(evento: SubmitEvent): void {
  evento.preventDefault();

  console.log("Formulario recibido");
}
```

`preventDefault()` evita que el navegador envíe el formulario y recargue la página. De esta manera podremos procesarlo mediante TypeScript.

!!! importante "Por qué utilizar `submit`"

    El formulario puede enviarse pulsando el botón o presionando Intro. Escuchar `submit` permite gestionar correctamente ambas posibilidades.

### 6.9.6. Validación mediante HTML

HTML permite definir restricciones directamente en los controles:

| Atributo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Restricción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `required` | El dato es obligatorio. |
| `minlength` | Longitud mínima. |
| `maxlength` | Longitud máxima. |
| `min` | Valor numérico o fecha mínima. |
| `max` | Valor numérico o fecha máxima. |
| `type` | Formato esperado, como `email` o `number`. |

Por ejemplo:

```html
<input
  id="nombre"
  name="nombre"
  type="text"
  minlength="3"
  maxlength="60"
  required
/>
```

El navegador comprobará estas restricciones antes de producir un envío válido.

### 6.9.7. API de validación

La propiedad `validity` contiene información sobre el estado del control:

```ts
console.log(campoNombre.validity);
console.log(campoNombre.validationMessage);
```

También disponemos de estos métodos:

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Función { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `checkValidity()` | Devuelve si el control o formulario es válido. |
| `reportValidity()` | Comprueba y muestra los mensajes del navegador. |
| `setCustomValidity()` | Define un error personalizado. |

```ts
if (!formulario.checkValidity()) {
  formulario.reportValidity();
  return;
}
```

### 6.9.8. Validación personalizada

Podemos añadir reglas que no se expresan directamente mediante atributos HTML.

Por ejemplo, impedir que el nombre contenga únicamente espacios:

```ts
function validarNombre(): void {
  const nombre = campoNombre.value.trim();

  if (nombre.length < 3) {
    campoNombre.setCustomValidity(
      "El nombre debe contener al menos tres caracteres."
    );
  } else {
    campoNombre.setCustomValidity("");
  }
}
```

Registramos la validación mientras el usuario escribe:

```ts
campoNombre.addEventListener(
  "input",
  validarNombre
);
```

!!! importante "Eliminar errores anteriores"

    Cuando el dato vuelve a ser válido debemos llamar a `setCustomValidity("")`. De lo contrario, el control continuará marcado como incorrecto.

### 6.9. Leer los datos del formulario

Podemos consultar directamente los controles:

```ts
const nombre =
  campoNombre.value.trim();

const categoria =
  campoCategoria.value;

const localidad =
  campoLocalidad.value.trim();

const fecha =
  campoFecha.value;
```

También podemos utilizar `FormData`:

```ts
const datos =
  new FormData(formulario);

const nombre =
  String(datos.get("nombre") ?? "").trim();

const categoria =
  String(datos.get("categoria") ?? "");

const localidad =
  String(datos.get("localidad") ?? "").trim();

const fecha =
  String(datos.get("fecha") ?? "");
```

`FormData` utiliza el atributo `name` de cada control.

### 6.9.10. Crear el nuevo evento

Una vez validados los datos, podemos construir un objeto:

```ts
const nuevoEvento: IEvento = {
  id: Date.now(),
  nombre,
  categoria,
  localidad,
  fecha,
  imagen: "/imagenes/mediterranea.svg",
  textoAlternativo: `Imagen de ${nombre}`,
  destacado: false,
};
```

Después lo añadimos al listado y al catálogo:

```ts
eventos.push(nuevoEvento);

const tarjeta =
  crearTarjetaEvento(nuevoEvento);

catalogo.append(tarjeta);
```

Como el catálogo utiliza delegación de eventos, el botón de la nueva tarjeta funcionará sin registrar un manejador adicional.

### 6.9.11. Reiniciar el formulario

Después de procesar correctamente los datos podemos limpiar el formulario:

```ts
formulario.reset();
campoNombre.focus();
```

`reset()` recupera los valores iniciales de los controles.

No debemos reiniciar el formulario cuando contiene errores, porque el usuario perdería la información introducida.

### 6.9.12. Mostrar errores

Los errores deben indicarse de forma clara y cercana al control correspondiente.

Podemos utilizar un elemento específico:

```html
<p
  id="error-nombre"
  class="mensaje-error"
  aria-live="polite"
></p>
```

Y actualizarlo desde TypeScript:

```ts
const errorNombre =
  document.querySelector<HTMLParagraphElement>(
    "#error-nombre"
  );

if (nombre.length < 3) {
  if (errorNombre !== null) {
    errorNombre.textContent =
      "Introduce al menos tres caracteres.";
  }

  campoNombre.focus();
  return;
}
```

Cuando el dato sea válido debemos eliminar el mensaje:

```ts
if (errorNombre !== null) {
  errorNombre.textContent = "";
}
```

!!! nota "Validar no es impedir escribir"

    La validación debe ayudar al usuario a corregir los datos. Los mensajes deben explicar el problema y cómo resolverlo.

### 6.9.13. Flujo completo

El procesamiento del formulario seguirá este orden:

```text
El usuario envía el formulario
        ↓
Se cancela la recarga de la página
        ↓
Se validan los controles
        ↓
¿Existen errores?
   ├── Sí → se muestran y se conserva el formulario
   └── No → se construye el objeto IEvento
                  ↓
            se genera la tarjeta
                  ↓
            se limpia el formulario
```

!!! actividad "Preparación de la actividad A04.04"

    En la siguiente actividad construiremos el formulario de alta de eventos y lo conectaremos con el catálogo dinámico de FestWeb.


!!! salto-pagina-pdf ""
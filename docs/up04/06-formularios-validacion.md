---

title: UP04 · Modelo de objetos del navegador, DOM y eventos · Formularios y validación

---

!!! abstract "Sesión 4 · Formularios"

    **Apartado:** 6. Formularios y validación

    **Al terminar la sesión serás capaz de:**

    - Construir formularios accesibles con el control adecuado para cada dato.
    - Seleccionar el formulario y sus controles con sus tipos de TypeScript.
    - Procesar el envío con el evento `submit` y `preventDefault()`.
    - Validar con restricciones de HTML, con la API de validación y con reglas propias mediante `setCustomValidity()`.
    - Leer los datos con `FormData`, construir un objeto y mostrar errores y confirmaciones.

    **Actividad de la sesión:** A04.04. Alta de eventos.

Los formularios permiten recoger información introducida por el usuario. Para procesarla correctamente debemos:

1. Seleccionar sus controles.
2. Detectar los eventos producidos.
3. Comprobar los datos.
4. Informar de los errores.
5. Procesar la información válida.

En FestWeb utilizaremos un formulario para añadir nuevos eventos al catálogo.

!!! salto-pagina-pdf ""

### 6.1. Estructura básica del formulario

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

### 6.2. Tipos de controles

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

### 6.3. Seleccionar el formulario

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

### 6.4. Eventos de los controles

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

### 6.5. El evento `submit`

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

### 6.6. Validación mediante HTML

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

### 6.7. API de validación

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

### 6.8. Validación personalizada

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

### 6.10. Crear el nuevo evento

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

### 6.11. Reiniciar el formulario

Después de procesar correctamente los datos podemos limpiar el formulario:

```ts
formulario.reset();
campoNombre.focus();
```

`reset()` recupera los valores iniciales de los controles.

No debemos reiniciar el formulario cuando contiene errores, porque el usuario perdería la información introducida.

### 6.12. Mostrar errores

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

### 6.13. Flujo completo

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

!!! example "Práctica guiada · La API de validación en la consola"

    No hace falta un formulario en la página: crearemos un campo en memoria. En la consola del navegador de tu proyecto:

    1. Crea un campo obligatorio: `const campo = document.createElement("input"); campo.required = true;`.
    2. Consulta `campo.checkValidity()`, `campo.validity.valueMissing` y `campo.validationMessage`.
    3. Asígnale un valor con `campo.value = "   "` y vuelve a consultar `campo.checkValidity()`. ¿Un nombre formado por espacios supera la restricción `required`?
    4. Añade una regla propia: `campo.setCustomValidity("Escribe al menos tres caracteres")` y consulta otra vez `checkValidity()`, `validity.customError` y `validationMessage`.
    5. Ejecuta `campo.value = "Medusa"` y consulta `checkValidity()`. ¿Por qué sigue sin ser válido? Corrígelo con `campo.setCustomValidity("")`.

!!! tip "Para practicar más (opcional)"

    Crea en la consola un campo de tipo `email` (`campo.type = "email"`) y prueba `checkValidity()` con `"festweb"`, `"festweb@"` y `"info@festweb.test"`. ¿Qué propiedad de `validity` indica el error de formato (apartados 6.6 y 6.7)?

### Resumen de la sesión 4

- Cada control tiene su `<label>` asociada con `for` e `id`, y un atributo `name` que identifica el dato. Se elige el control que mejor representa la información: `date` para fechas, `number` para números, `select` para opciones cerradas.
- Los controles se seleccionan con su tipo (`HTMLFormElement`, `HTMLInputElement`, `HTMLSelectElement`) y se comprueba que existen. Sus valores son **cadenas**.
- El formulario se procesa con su evento **`submit`**, que funciona con el botón y con `Intro`, y `preventDefault()` evita la recarga de la página.
- HTML valida con `required`, `minlength`, `min`, `max` o `type`. La **API de validación** ofrece `validity`, `checkValidity()` y `reportValidity()`.
- Las reglas propias se expresan con `setCustomValidity(mensaje)`. Cuando el dato vuelve a ser válido, hay que llamar a `setCustomValidity("")`.
- `FormData` lee todos los datos a partir del atributo `name`. Una casilla solo aparece si está marcada.
- Con los datos válidos se construye el objeto, se añade a la colección y se genera su tarjeta. El formulario solo se reinicia cuando el alta ha ido bien.
- Los mensajes de error se muestran cerca del control y explican cómo corregir el dato.

### Autoevaluación de la sesión 4

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Por qué el formulario se procesa con el evento `submit` del formulario y no con el `click` del botón?"

    Porque el formulario también se envía pulsando `Intro` en un campo. `submit` recoge todas las formas de envío; `click` solo detectaría la pulsación del botón (apartado 6.5).

??? question "2. ¿Qué ocurre si el manejador de `submit` no llama a `preventDefault()`?"

    El navegador envía el formulario y recarga la página: se pierden el catálogo generado, los cambios y el mensaje de confirmación (apartado 6.5).

??? question "3. Un campo `required` contiene `"   "`. ¿Es válido? ¿Cómo lo impides?"

    Para el navegador sí, porque no está vacío. Hay que añadir una regla propia que use `trim()` y marque el error con `setCustomValidity()` (apartados 6.6 y 6.8).

??? question "4. El nombre tenía un error personalizado y el usuario lo corrige, pero el formulario sigue sin enviarse. ¿Qué falta?"

    Llamar a `setCustomValidity("")` cuando el dato vuelve a ser válido. Mientras el mensaje personalizado no esté vacío, el control sigue marcado como incorrecto (apartado 6.8).

??? question "5. ¿Qué diferencia hay entre `checkValidity()` y `reportValidity()`?"

    Las dos devuelven si el control o el formulario son válidos. `reportValidity()`, además, muestra a la persona usuaria los mensajes de error del navegador (apartado 6.7).

??? question "6. ¿Qué devuelve `datos.get("destacado")` si la casilla no está marcada? ¿Cómo obtienes un booleano?"

    `null`, porque las casillas sin marcar no se incluyen en `FormData`. El booleano se obtiene con `datos.has("destacado")` (apartado 6.9).

??? question "7. ¿Por qué `datos.get("nombre")` se envuelve en `String(... ?? "")`?"

    Porque `get()` puede devolver `null` si el campo no existe, y su tipo en TypeScript es `FormDataEntryValue | null`. Así obtenemos siempre una cadena, a la que ya se puede aplicar `trim()` (apartado 6.9).

??? question "8. El alta tiene un error en la fecha. ¿Debe reiniciarse el formulario?"

    No. Hay que mostrar el error y conservar los datos para que la persona usuaria solo tenga que corregir la fecha. El formulario se reinicia únicamente cuando el evento se ha añadido (apartados 6.11 y 6.13).

!!! salto-pagina-pdf ""

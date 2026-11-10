---

title: A04.04 · Alta de eventos

---

## A04.04. Alta de eventos

En esta actividad añadiremos a FestWeb un formulario para crear nuevos eventos. Validaremos los datos y, si son correctos, generaremos una nueva tarjeta dentro del catálogo.

La actividad se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Duración | 1 hora |
| Agrupamiento | Grupo-clase |
| Herramientas | Vite, TypeScript y DevTools |
| Punto de partida | Proyecto utilizado en A04.03 |
| Resultado | Formulario validado conectado con el catálogo |

### 2. Preparar el proyecto

Realiza una copia del proyecto anterior y cambia el nombre de la carpeta:

```text
a04-04-alta-eventos
```

Inicia el servidor:

```bash
npm run dev
```

Comprueba que el catálogo se genera y que la selección e inscripción continúan funcionando.

### 3. Añadir el formulario

En `index.html`, añade esta sección antes del catálogo:

```html
<section
  class="seccion-formulario"
  aria-labelledby="titulo-formulario"
>
  <h2 id="titulo-formulario">
    Añadir un evento
  </h2>

  <form id="formulario-evento" novalidate>
    <div class="campo">
      <label for="nombre">Nombre</label>

      <input
        id="nombre"
        name="nombre"
        type="text"
        minlength="3"
        maxlength="60"
        required
      />
    </div>

    <div class="campo">
      <label for="categoria">
        Categoría
      </label>

      <select
        id="categoria"
        name="categoria"
        required
      >
        <option value="">
          Selecciona una categoría
        </option>

        <option value="Música">Música</option>
        <option value="Teatro">Teatro</option>
        <option value="Deporte">Deporte</option>
        <option value="Tecnología">Tecnología</option>
      </select>
    </div>

    <div class="campo">
      <label for="localidad">
        Localidad
      </label>

      <input
        id="localidad"
        name="localidad"
        type="text"
        minlength="2"
        maxlength="60"
        required
      />
    </div>

    <div class="campo">
      <label for="fecha">Fecha</label>

      <input
        id="fecha"
        name="fecha"
        type="date"
        required
      />
    </div>

    <label class="campo-check">
      <input
        id="destacado"
        name="destacado"
        type="checkbox"
      />

      Evento destacado
    </label>

    <button
      class="boton-formulario"
      type="submit"
    >
      Añadir evento
    </button>
  </form>

  <p
    id="resultado-formulario"
    class="resultado-formulario"
    aria-live="polite"
  ></p>
</section>
```

El atributo `novalidate` permite que TypeScript controle el momento en que se muestran los errores.

### 4. Añadir los estilos

Añade a `style.css`:

```css
.seccion-formulario {
  width: min(700px, calc(100% - 2rem));
  margin: 3rem auto;
  padding: 1.5rem;
  border: 1px solid #ead9cb;
  border-radius: 1rem;
  background-color: #ffffff;
}

.seccion-formulario h2 {
  margin-bottom: 1.25rem;
}

#formulario-evento {
  display: grid;
  gap: 1rem;
}

.campo {
  display: grid;
  gap: 0.35rem;
}

.campo label,
.campo-check {
  font-weight: 700;
}

.campo input,
.campo select {
  width: 100%;
  padding: 0.7rem;
  border: 1px solid #9b8b7e;
  border-radius: 0.4rem;
  font: inherit;
}

.campo input:focus,
.campo select:focus {
  outline: 3px solid #f4a261;
  outline-offset: 2px;
}

.campo input:invalid,
.campo select:invalid {
  border-color: #a52a2a;
}

.boton-formulario {
  padding: 0.8rem 1rem;
  border: 0;
  border-radius: 0.5rem;
  color: #ffffff;
  background-color: #c85a16;
  font: inherit;
  font-weight: 750;
  cursor: pointer;
}

.resultado-formulario {
  min-height: 1.5rem;
  margin-top: 1rem;
  font-weight: 700;
}
```

### 5. Seleccionar el formulario y sus controles

En `main.ts`, selecciona los elementos:

```ts
const formulario = document.querySelector<HTMLFormElement>(/*TO DO*/);

const campoNombre = document.querySelector<HTMLInputElement>(/*TO DO*/);

const campoCategoria = document.querySelector<HTMLSelectElement>(/*TO DO*/);

const campoLocalidad = document.querySelector<HTMLInputElement>(/*TO DO*/);

const campoFecha = document.querySelector<HTMLInputElement>(/*TO DO*/);

const campoDestacado = document.querySelector<HTMLInputElement>(/*TO DO*/);

const resultadoFormulario = document.querySelector<HTMLParagraphElement>(/*TO DO*/);
```

Comprueba que todos existen:

```ts
if (
  formulario === null ||
  campoNombre === null ||
  campoCategoria === null ||
  campoLocalidad === null ||
  campoFecha === null ||
  campoDestacado === null ||
  resultadoFormulario === null
) {
  throw new Error(
    "No se ha encontrado el formulario completo"
  );
}
```

### 6. Validar el nombre

El nombre no puede estar compuesto únicamente por espacios.

Crea una función de validación:

```ts
function validarNombre(): void {
    // Eliminar espacios al inicio y al fin...
    // El nombre debe de tener 3 o más carácteres...
    // Debes escribir el mensaje de validación...
}
```

Ejecuta la validación mientras el usuario escribe:

```ts
campoNombre.addEventListener(
  "input",
  validarNombre
);
```

### 7. Validar la localidad

Crea una validación semejante para la localidad:

```ts
function validarLocalidad(): void {
    // Eliminar espacios al inicio y al fin...
    // El nombre debe de tener 3 o más carácteres...
    // Debes escribir el mensaje de validación...
}
```

Registra el evento correspondiente:

```ts
campoLocalidad.addEventListener(
  "input",
  validarLocalidad
);
```

### 8. Validar la fecha

No permitiremos seleccionar una fecha anterior al día actual.

Asigna la fecha mínima cuando se cargue la aplicación:

```ts
const hoy =
  new Date().toISOString().split("T")[0];

campoFecha.min = hoy;
```

También podemos comprobarla desde TypeScript:

```ts
const validarFecha = () : void => {
    // Debe tener valor
    // Debe ser posterior a hoy
}
```

Registra el evento:

```ts
campoFecha.addEventListener(
  "change",
  validarFecha
);
```

### 9. Gestionar el envío

Registra el evento `submit`:

```ts
formulario.addEventListener(
  "submit",
  gestionarAltaEvento
);
```

Crea el manejador:

```ts
function gestionarAltaEvento(
  evento: SubmitEvent
): void {
  evento.preventDefault();

  validarNombre();
  validarLocalidad();
  validarFecha();

  if (!formulario.checkValidity()) {
    formulario.reportValidity();
    return;
  }

  // TODO: obtener los datos.

  // TODO: construir el evento.

  // TODO: añadirlo al listado.

  // TODO: generar la tarjeta.

  // TODO: reiniciar el formulario.
}
```

`preventDefault()` evita que el navegador recargue la página.

### 10. Obtener los datos

Dentro del manejador, crea un objeto `FormData`:

```ts
const datos =
  new FormData(formulario);
```

Obtén los valores:

```ts
const nombre =
  String(datos.get("nombre") ?? "").trim();

const categoria =
  String(datos.get("categoria") ?? "");

const localidad =
  String(datos.get("localidad") ?? "").trim();

const fecha =
  String(datos.get("fecha") ?? "");

const destacado =
  datos.has("destacado");
```

Los controles de tipo `checkbox` solo aparecen en `FormData` cuando están marcados.

### 11. Construir el nuevo evento

Crea un objeto que cumpla la interfaz `IEvento`:

```ts
const nuevoEvento: IEvento = {
  id: Date.now(),
  imagen: "/imagenes/mediterranea.svg",
  textoAlternativo: `Imagen de ${nombre}`,
  /* TO DO*/
};
```

En esta actividad utilizaremos una imagen predeterminada para los nuevos eventos.

### 12. Actualizar el catálogo

Añade el objeto a la colección:

```ts
eventos.push(nuevoEvento);
```

Genera su tarjeta:

```ts
const tarjeta =
  crearTarjetaEvento(nuevoEvento);

catalogo.append(tarjeta);
```

Gracias a la delegación de eventos, el botón de la nueva tarjeta funcionará sin registrar un nuevo manejador.

### 13. Confirmar la operación

Muestra un mensaje:

```ts
resultadoFormulario.textContent =
  `El evento "${nuevoEvento.nombre}" se ha añadido correctamente.`;
```

Reinicia el formulario y devuelve el foco al primer campo:

```ts
formulario.reset();
campoNombre.focus();
```

No reinicies el formulario cuando existan errores.

### 14. Comportamiento esperado

La aplicación debe funcionar de la siguiente manera:

1. El usuario completa el formulario.
2. Al enviar, se cancela la recarga.
3. Se ejecutan las validaciones.
4. Si existen errores, el navegador los muestra.
5. Si los datos son válidos, se crea un `IEvento`.
6. El evento se añade a la colección.
7. Se genera una nueva tarjeta.
8. El formulario se reinicia.
9. Se muestra una confirmación.
10. El botón de la nueva tarjeta funciona mediante delegación.

### 15. Pruebas que debes realizar

Comprueba los siguientes casos:

| Prueba { .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Formulario vacío | No se añade el evento. |
| Nombre con dos caracteres | Se muestra un error. |
| Nombre formado por espacios | Se muestra un error. |
| Categoría sin seleccionar | Se muestra un error. |
| Localidad vacía | Se muestra un error. |
| Fecha anterior a hoy | Se muestra un error. |
| Datos válidos | Se genera una nueva tarjeta. |
| Evento destacado | La tarjeta recibe `.destacado`. |
| Pulsación en el nuevo botón | Se gestiona la inscripción. |

### 16. Resultado esperado

Al finalizar la actividad deberás ser capaz de:

- Seleccionar y tipar controles de formulario.
- Gestionar los eventos `input`, `change` y `submit`.
- Cancelar el envío mediante `preventDefault()`.
- Aplicar restricciones de HTML.
- Crear validaciones personalizadas.
- Utilizar `checkValidity()` y `reportValidity()`.
- Leer datos mediante `FormData`.
- Construir un objeto `IEvento`.
- Añadir dinámicamente una tarjeta al catálogo.
- Comunicar errores y confirmaciones al usuario.

### 17. Cierre de la actividad

Responde oralmente:

1. ¿Por qué utilizamos el evento `submit`?
2. ¿Qué acción cancela `preventDefault()`?
3. ¿Para qué se utiliza `setCustomValidity()`?
4. ¿Por qué debemos restaurarlo mediante una cadena vacía?
5. ¿Qué función cumple `FormData`?
6. ¿Cómo se obtiene el estado de un `checkbox`?
7. ¿Por qué añadimos el nuevo evento a la colección?
8. ¿Por qué funciona su botón sin registrar otro manejador?
9. ¿Cuándo debe reiniciarse el formulario?

!!! nota "Actividad formativa"

    Esta actividad no se califica. Su finalidad es integrar formularios, validación, creación dinámica del DOM y delegación de eventos.

!!! salto-pagina-pdf ""
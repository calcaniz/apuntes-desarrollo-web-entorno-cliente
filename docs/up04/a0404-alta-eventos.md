---

title: A04.04 · Alta de eventos

---

## A04.04. Alta de eventos

En esta actividad añadiremos a FestWeb un formulario para crear nuevos eventos. Validaremos los datos y, si son correctos, generaremos una nueva tarjeta dentro del catálogo. Terminaremos publicando la versión `v0.4.0`.

Es la actividad de la **sesión 4** y pone en práctica el apartado 6. Antes de escribir el código en el proyecto, ensayaremos la validación y el envío del formulario en el **Laboratorio del DOM**, que prueba tu código escribiendo en los campos y enviando el formulario, y genera un informe en PDF.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 4 · Formularios (apartado 6) |
| Criterios | CE03-e, CE05-c, CE05-d, CE05-e, CE05-f |
| Duración | 2 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vite, TypeScript, Git (Git Flow), DevTools y Laboratorio del DOM |
| Punto de partida | Proyecto de la A04.03 |
| Resultado | Formulario validado conectado con el catálogo y versión `v0.4.0` publicada |
| Entrega | Informe PDF del laboratorio y captura del historial del repositorio, en Aules |

### 2. Preparar el proyecto

Desde `develop`, inicia con Git Flow la funcionalidad `a04-04-alta-eventos`. Confirma los cambios al terminar cada paso que modifique el proyecto.

Inicia el servidor con `npm run dev` y comprueba que el catálogo se genera y que la selección y la inscripción continúan funcionando.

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
        minlength="3"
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

### 5. Ensayar en el laboratorio del DOM

Antes de programar el formulario en tu proyecto, practica en el laboratorio. Trabaja sobre FestWeb con el formulario y los estilos de los pasos anteriores, el catálogo generado y la delegación de eventos de la A04.03.

[Abrir el laboratorio en una pestaña nueva](../assets/up04/laboratorio-formulario.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up04/laboratorio-formulario.html"
        title="Laboratorio del DOM: alta de eventos"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

El laboratorio tiene cinco bloques, que coinciden con los apartados siguientes de la actividad:

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Seleccionar el formulario | Escribir el selector de cada control. |
| 2. Validaciones | Escribir el cuerpo de `validarNombre()`, `validarLocalidad()` y `validarFecha()`. |
| 3. Gestionar el envío | Registrar `submit`, cancelar la recarga y detener el proceso si hay errores. |
| 4. Datos y nuevo evento | Leer los datos con `FormData` y construir el `IEvento`. |
| 5. Pruebas finales | Ejecutar las pruebas del paso 16 sobre tu código completo. |

Funcionamiento:

1. Las validaciones se comprueban **escribiendo valores en los campos** y lanzando su evento. Verás una lista con cada prueba y el estado del campo: válido o no válido, y su mensaje.
2. El envío se comprueba **enviando el formulario** vacío, con errores y con datos válidos. Si falta `preventDefault()`, el laboratorio lo detecta y evita la recarga.
3. Después de cada prueba, el formulario queda funcionando con tu código: escribe y envía en la página para comprobarlo a mano.
4. En los editores, ejecuta con **Ctrl + Intro**. Puedes escribir los tipos de TypeScript: el laboratorio los quita antes de ejecutar.
5. El bloque 5 solo se activa cuando has resuelto los cuatro anteriores, y utiliza únicamente tu código.
6. Tras dos intentos fallidos podrás pedir una pista.

!!! nota "`minlength` y el código"

    Las restricciones `minlength` y `maxlength` solo se comprueban cuando el usuario escribe. Cuando el valor lo asigna el código, el navegador no las aplica, y además un nombre formado por espacios las cumpliría. Por eso las validaciones deben usar `setCustomValidity()`.

Cuando termines, abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el PDF:

`A04.04_Laboratorio_Nombre_Apellido.pdf`

Súbelo a la tarea correspondiente de Aules.

### 6. Seleccionar el formulario y sus controles

Ahora traslada a tu proyecto lo que has ensayado, en `main.ts`. Como en la A04.03, las validaciones y el manejador del envío son funciones declaradas con `function`, así que obtendremos los elementos con `obtenerElemento()`, que nunca devuelve `null`:

```ts
const formulario = obtenerElemento<HTMLFormElement>(/* TODO */);

const campoNombre = obtenerElemento<HTMLInputElement>(/* TODO */);

const campoCategoria = obtenerElemento<HTMLSelectElement>(/* TODO */);

const campoLocalidad = obtenerElemento<HTMLInputElement>(/* TODO */);

const campoFecha = obtenerElemento<HTMLInputElement>(/* TODO */);

const campoDestacado = obtenerElemento<HTMLInputElement>(/* TODO */);

const resultadoFormulario = obtenerElemento<HTMLParagraphElement>(/* TODO */);
```

Si algún selector es incorrecto, la consola mostrará el error con el selector que no se ha encontrado.

### 7. Validar el nombre

El nombre no puede estar compuesto únicamente por espacios.

Crea una función de validación:

```ts
function validarNombre(): void {
  // Elimina los espacios del inicio y del final.
  // El nombre debe tener 3 o más caracteres.
  // Escribe el mensaje de validación con setCustomValidity().
}
```

Ejecuta la validación mientras el usuario escribe:

```ts
campoNombre.addEventListener(
  "input",
  validarNombre
);
```

### 8. Validar la localidad

Crea una validación semejante para la localidad:

```ts
function validarLocalidad(): void {
  // Elimina los espacios del inicio y del final.
  // La localidad debe tener 3 o más caracteres.
  // Escribe el mensaje de validación con setCustomValidity().
}
```

Registra el evento correspondiente:

```ts
campoLocalidad.addEventListener(
  "input",
  validarLocalidad
);
```

### 9. Validar la fecha

No permitiremos seleccionar una fecha anterior al día actual.

Asigna la fecha mínima cuando se cargue la aplicación:

```ts
const hoy =
  new Date().toLocaleDateString("sv-SE");

campoFecha.min = hoy;
```

`toLocaleDateString("sv-SE")` devuelve la fecha local con el formato `AAAA-MM-DD`, el mismo que utiliza `<input type="date">`. No utilizamos `toISOString()` porque devuelve la fecha en UTC y, de madrugada, puede indicar el día anterior.

También podemos comprobarla desde TypeScript:

```ts
const validarFecha = (): void => {
  // Debe tener valor.
  // Debe ser igual o posterior a hoy.
};
```

Registra el evento:

```ts
campoFecha.addEventListener(
  "change",
  validarFecha
);
```

### 10. Gestionar el envío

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

### 11. Obtener los datos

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

### 12. Construir el nuevo evento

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

La fecha del formulario llega con el formato `AAAA-MM-DD` (por ejemplo, `2027-08-14`). En la tarjeta debe mostrarse como `dd/mm/aaaa` (`14/08/2027`), así que conviértela al construir el objeto.

### 13. Actualizar el catálogo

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

### 14. Confirmar la operación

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

### 15. Comportamiento esperado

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

### 16. Pruebas que debes realizar

Comprueba los siguientes casos:

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `npx tsc` | No muestra errores. |
| Formulario vacío | No se añade el evento. |
| Nombre con dos caracteres | Se muestra un error. |
| Nombre formado por espacios | Se muestra un error. |
| Categoría sin seleccionar | Se muestra un error. |
| Localidad vacía | Se muestra un error. |
| Fecha anterior a hoy | Se muestra un error. |
| Datos válidos | Se genera una nueva tarjeta con la fecha en formato `dd/mm/aaaa` y el formulario se vacía. |
| Evento destacado | La tarjeta recibe `.destacado`. |
| Pulsación en el nuevo botón | Se gestiona la inscripción. |

### 17. Finalizar la funcionalidad y publicar la versión

Con `git status` limpio, finaliza la funcionalidad con Git Flow.

Después publica la versión de la unidad: inicia con Git Flow la versión `up04` (rama `release/up04`) y comprueba que el proyecto se construye. `npm run build` comprueba antes los tipos de todo el proyecto, incluidas las clases de la UP03:

```bash
npm run build
npm run preview
```

Si todo funciona, finaliza la versión con la etiqueta `v0.4.0`. Comprueba el historial y haz una captura para la entrega:

```bash
git log --oneline --graph --all
```

Deben verse las cuatro ramas `feature/a04-…` integradas en `develop`, y `main` con las etiquetas `v0.1.0` a `v0.4.0`.

!!! tip "Para practicar más (opcional)"

    Muestra los errores junto a cada campo, como en el apartado 6.12: añade un `<p class="mensaje-error">` debajo de cada control y escribe en él el `validationMessage` del campo cuando no sea válido. Hazlo en una rama nueva, después de publicar la versión.

### 18. Resultado esperado

Al finalizar la actividad:

- `index.html` contiene el formulario de alta, con sus etiquetas y restricciones.
- Las validaciones propias usan `setCustomValidity()` y se ejecutan al escribir y al enviar.
- El envío se gestiona con `submit` y `preventDefault()`; solo con datos válidos se construye un `IEvento`, se añade al array y se genera su tarjeta.
- El botón de la nueva tarjeta funciona gracias a la delegación de la A04.03.
- `npm run build` termina sin errores y `main` tiene la versión `v0.4.0` etiquetada.
- El informe del laboratorio y la captura del historial están entregados en Aules.

### 19. Cierre de la actividad

Responde brevemente:

1. ¿Por qué utilizamos el evento `submit` y qué acción cancela `preventDefault()`?
2. ¿Para qué se utiliza `setCustomValidity()`? ¿Por qué hay que restaurarlo con una cadena vacía?
3. ¿Cómo se obtiene el estado de un `checkbox` con `FormData`?
4. ¿Por qué añadimos el nuevo evento al array además de generar su tarjeta?
5. ¿Por qué funciona su botón sin registrar otro manejador?
6. ¿Cuándo debe reiniciarse el formulario?

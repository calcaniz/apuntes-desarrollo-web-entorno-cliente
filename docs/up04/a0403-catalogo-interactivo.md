---

title: A04.03 · Catálogo interactivo

---

## A04.03. Catálogo interactivo

En esta actividad añadiremos interacción al catálogo dinámico de FestWeb. Utilizaremos un único manejador en el catálogo para detectar qué tarjeta o botón ha pulsado el usuario.

Es la actividad de la **sesión 3** y pone en práctica el apartado 5. Antes de escribir el código en el proyecto, ensayaremos la gestión de eventos en el **Laboratorio del DOM**, que registra tu código en la página, lo prueba con pulsaciones y genera un informe en PDF.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 3 · Eventos (apartado 5) |
| Criterios | CE03-e, CE05-a, CE05-b, CE05-c, CE05-d, CE06-e |
| Duración | 1,5 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vite, TypeScript, Git (Git Flow), DevTools y Laboratorio del DOM |
| Punto de partida | Proyecto de la A04.02 |
| Resultado | Catálogo interactivo mediante delegación de eventos |
| Entrega | Informe PDF del laboratorio, en Aules |

### 2. Preparar el proyecto

Desde `develop`, inicia con Git Flow la funcionalidad `a04-03-catalogo-interactivo`. Confirma los cambios al terminar cada paso que modifique el proyecto.

Inicia el servidor con `npm run dev` y comprueba que las tres tarjetas se generan correctamente desde TypeScript.

### 3. Añadir una zona de mensajes

En `index.html`, añade el siguiente elemento después del catálogo:

```html
<p
  id="mensaje-interaccion"
  class="mensaje-interaccion"
  aria-live="polite"
>
  Selecciona un evento para consultar sus datos.
</p>
```

El atributo `aria-live="polite"` permite que las tecnologías de asistencia anuncien los cambios realizados en el mensaje.

Añade los siguientes estilos a `style.css`:

```css
.evento {
  transition:
    transform 0.2s ease,
    outline 0.2s ease;
}

.evento.seleccionado {
  outline: 3px solid #d76a20;
  transform: translateY(-4px);
}

.evento.inscrito {
  border-color: #248a54;
}

.mensaje-interaccion {
  margin-top: 1.5rem;
  padding: 1rem;
  border-left: 4px solid #d76a20;
  background-color: #ffffff;
}

.boton-inscripcion:disabled {
  color: #ffffff;
  background-color: #248a54;
  cursor: not-allowed;
}
```

### 4. Ensayar en el laboratorio del DOM

Antes de programar la interacción en tu proyecto, practica en el laboratorio. Trabaja sobre la página de FestWeb con las tres tarjetas y la zona de mensajes del paso anterior. Tu código se registra en la página y puedes probarlo pulsando sobre ella.

[Abrir el laboratorio en una pestaña nueva](../assets/up04/laboratorio-eventos.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up04/laboratorio-eventos.html"
        title="Laboratorio del DOM: catálogo interactivo"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

El laboratorio tiene cinco bloques, que coinciden con los apartados siguientes de la actividad:

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Registrar el manejador | Registrar `click` en el catálogo y comprobar en la página que recibe las pulsaciones de las tarjetas. |
| 2. Burbujeo | Predecir `target`, `currentTarget` y `closest()` señalando el elemento, y ver después el recorrido real del evento. |
| 3. Identificar lo pulsado | Completar la comprobación del tipo y los dos `closest()` del manejador. |
| 4. Gestionar la inscripción | Completar `gestionarInscripcion()`. |
| 5. Completar el manejador | Escribir la selección única y la inscripción única del paso 10. |

Funcionamiento:

1. Los bloques 3, 4 y 5 se corrigen **simulando pulsaciones** sobre distintas partes de las tarjetas. Verás una lista con cada prueba superada o fallida y el estado en que queda la página.
2. Después de cada prueba, la página queda funcionando con tu código: pulsa en ella y consulta la **consola** del laboratorio.
3. En el bloque 2, pulsa **Señalar** y elige el elemento en la página o en el árbol DOM. Al acertar, verás cómo sube el evento hasta el catálogo.
4. En el editor del bloque 5, ejecuta con **Ctrl + Intro**. Puedes escribir los tipos de TypeScript: el laboratorio los quita antes de ejecutar.
5. Tras dos intentos fallidos podrás pedir una pista.

!!! nota "Experimenta con `stopPropagation()`"

    Al final del bloque 2 puedes registrar en cada tarjeta un manejador que detiene el burbujeo y comprobar qué ocurre con el catálogo. No cuenta para el informe.

Cuando termines, abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el PDF:

`A04.03_Laboratorio_Nombre_Apellido.pdf`

Súbelo a la tarea correspondiente de Aules.

### 5. Seleccionar los elementos necesarios

Ahora traslada a tu proyecto lo que has ensayado, en `main.ts`. Las funciones de esta actividad usarán el catálogo y la zona de mensajes, y aquí aparece un detalle de TypeScript: **dentro de una función declarada con `function` no se conserva la comprobación de `null`** hecha fuera de ella. Como las funciones se elevan, TypeScript considera que podrían ejecutarse antes de la comprobación, y marcaría `mensaje` como posiblemente `null`.

Por eso escribiremos una función que busque el elemento y detenga la aplicación si no existe. Su resultado ya no puede ser `null`. Añádela al principio de `main.ts`, después de las importaciones:

```ts
function obtenerElemento<T extends Element>(
  selector: string
): T {
  const elemento = document.querySelector<T>(selector);

  if (elemento === null) {
    throw new Error(`No se ha encontrado el elemento ${selector}`);
  }

  return elemento;
}
```

Úsala para el catálogo, en lugar de la comprobación que escribiste en la A04.02, y para la zona de mensajes:

```ts
const catalogo = obtenerElemento<HTMLElement>("#catalogo");

const mensaje = obtenerElemento<HTMLParagraphElement>(
  "#mensaje-interaccion"
);
```

`catalogo` y `mensaje` tienen ahora los tipos `HTMLElement` y `HTMLParagraphElement`, sin `null`, también dentro de las funciones.

### 6. Registrar un único manejador

Registra un evento `click` sobre el catálogo:

```ts
catalogo.addEventListener(
  "click",
  gestionarInteraccionCatalogo
);
```

Declara la función que recibirá todas las pulsaciones producidas dentro del catálogo:

```ts
function gestionarInteraccionCatalogo(
  evento: MouseEvent
): void {
  // TODO: identificar el elemento pulsado.
}
```

Gracias al burbujeo, las pulsaciones producidas dentro de las tarjetas llegarán hasta el catálogo.

### 7. Identificar el elemento pulsado

La propiedad `target` puede contener distintos tipos de nodos. Comprueba que se trata de un elemento:

```ts
function gestionarInteraccionCatalogo(
  evento: MouseEvent
): void {
  if (!(evento.target instanceof Element)) {
    return;
  }

  const elementoPulsado = evento.target;

  console.log("Elemento pulsado:", elementoPulsado);
}
```

Utilizar `instanceof Element` evita realizar una aserción sin comprobar previamente el tipo.

### 8. Detectar el botón de inscripción

Busca el botón más próximo al elemento pulsado:

```ts
const boton =
  elementoPulsado.closest<HTMLButtonElement>(
    ".boton-inscripcion"
  );
```

El usuario puede pulsar directamente sobre el botón o sobre un elemento situado dentro de él. `closest()` permite localizarlo en ambos casos.

Si se ha pulsado un botón, localiza su tarjeta:

```ts
if (boton !== null) {
  const tarjeta =
    boton.closest<HTMLElement>(".evento");

  if (tarjeta === null) {
    return;
  }

  gestionarInscripcion(tarjeta, boton);

  return;
}
```

El `return` evita que la misma pulsación se procese también como una selección normal de la tarjeta.

### 9. Gestionar la inscripción

Declara una función con dos responsabilidades:

- Actualizar la apariencia de la tarjeta.
- Mostrar un mensaje de confirmación.

```ts
function gestionarInscripcion(
  tarjeta: HTMLElement,
  boton: HTMLButtonElement
): void {
  const eventoId =
    tarjeta.dataset.eventoId;

  // TODO: localizar el evento dentro del listado.

  // TODO: añadir la clase "inscrito".

  // TODO: desactivar el botón.

  // TODO: cambiar el texto del botón.

  // TODO: mostrar el mensaje de confirmación.
}
```

Localiza el objeto mediante su identificador:

```ts
const eventoSeleccionado = eventos.find(
  (evento) => evento.id === Number(eventoId)
);
```

Comprueba que se ha encontrado:

```ts
if (eventoSeleccionado === undefined) {
  mensaje.textContent =
    "No se ha podido identificar el evento.";

  return;
}
```

Después actualiza la interfaz utilizando:

```ts
tarjeta.classList.add(/* TODO */);
boton.disabled = /* TODO */;
boton.textContent = /* TODO */;
mensaje.textContent = /* TODO */;
```

Al terminar, la inscripción debe cumplir estos requisitos:

- La tarjeta recibe la clase `inscrito`.
- El botón queda desactivado: `disabled` vale `true`, un booleano.
- El texto del botón pasa a ser `Inscrito`.
- El mensaje incluye el nombre del evento seleccionado, por ejemplo: `Te has inscrito en Medusa Festival`.


### 10. Completar el manejador

Completa `gestionarInteraccionCatalogo()` para que cumpla estas dos reglas:

* **Selección única.** Al pulsar una tarjeta, la que tuviera la clase `seleccionado` debe perderla, la tarjeta pulsada la recibe y el mensaje muestra el nombre del evento.
* **Inscripción única.** Al inscribirse en un evento, las demás tarjetas pierden la clase `inscrito` y sus botones vuelven a estar activos con el texto `Inscribirme`.

Pulsar el botón de inscripción no cambia la tarjeta seleccionada: el `return` del paso 8 lo impide.

### 11. Comprobar el burbujeo

Añade temporalmente este mensaje al principio del manejador:

```ts
console.log(
  "El catálogo ha recibido una pulsación desde:",
  evento.target
);
```

Realiza pulsaciones sobre:

- La imagen.
- El título.
- La localidad.
- El botón.

En todos los casos, el evento debe llegar hasta el catálogo.

Después de comprobarlo, elimina el `console.log()`.

!!! pregunta "Comprobación"

    ¿Por qué el catálogo puede detectar una pulsación realizada sobre un botón situado dentro de una tarjeta?

### 12. Comportamiento esperado

La aplicación debe funcionar de la siguiente manera:

1. Al pulsar una tarjeta, queda seleccionada.
2. La selección anterior se elimina.
3. El mensaje muestra el nombre del evento seleccionado.
4. Al pulsar `Inscribirme`, la tarjeta queda inscrita.
5. El botón queda desactivado y su texto cambia a `Inscrito`.
6. Se muestra un mensaje de confirmación.
7. Solo puede haber una inscripción: la anterior se anula y su botón vuelve a estar activo con el texto `Inscribirme`.
8. Pulsar el botón de inscripción no cambia la tarjeta seleccionada.
9. Los botones creados dinámicamente funcionan sin registrar eventos individuales.

### 13. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `npx tsc` | No muestra errores. |
| Pulsar dos tarjetas seguidas | Solo la última tiene `.seleccionado` y el mensaje muestra su nombre. |
| Pulsar `Inscribirme` en una tarjeta | La tarjeta recibe `.inscrito`, el botón se desactiva con el texto `Inscrito` y el mensaje confirma la inscripción. |
| Inscribirse en otra tarjeta | La inscripción anterior se anula y su botón vuelve a `Inscribirme`. |
| Pulsar un botón de inscripción | No cambia la tarjeta seleccionada. |
| Panel **Elementos** › **Event Listeners** del catálogo | Hay un manejador `click`; las tarjetas y los botones no tienen ninguno. |
| Consola | No muestra errores. |

### 14. Finalizar la funcionalidad

Con `git status` limpio, finaliza la funcionalidad con Git Flow y comprueba que se ha integrado en `develop`.

!!! tip "Para practicar más (opcional)"

    Haz que al pulsar `Escape` se quite la selección de la tarjeta y el mensaje vuelva a su texto inicial. ¿En qué elemento registrarás el evento `keydown`? (apartados 5.1 y 5.4).

### 15. Resultado esperado

Al finalizar la actividad:

- `main.ts` obtiene el catálogo y la zona de mensajes con `obtenerElemento()`.
- Un único manejador `click` en el catálogo distingue con `closest()` si se ha pulsado un botón de inscripción o una tarjeta.
- La selección y la inscripción son únicas, y el mensaje informa de cada acción con el nombre del evento.
- Las tarjetas se identifican con `data-evento-id` y su evento se localiza en el array con `find()`.
- La rama `feature/a04-03-catalogo-interactivo` está integrada en `develop`.
- El informe del laboratorio está entregado en Aules.

### 16. Cierre de la actividad

Responde brevemente:

1. ¿Dónde se ha registrado el manejador? ¿Por qué no necesitamos uno para cada botón?
2. ¿Cómo llega el evento desde el botón hasta el catálogo?
3. ¿Qué contiene `evento.target` y para qué utilizamos `closest()`?
4. ¿Por qué se realiza un `return` después de gestionar el botón?
5. ¿Cómo identificamos el objeto correspondiente a una tarjeta?
6. ¿Funcionaría la delegación con una tarjeta añadida posteriormente?
7. ¿Por qué hemos escrito `obtenerElemento()` en lugar de comprobar `null` con un `if`?

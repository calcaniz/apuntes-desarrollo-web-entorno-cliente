---

title: UP07 · Consumo de APIs y gestión de datos externos · Un código, varios navegadores

---

!!! abstract "Sesión 4 · Todos los navegadores"

    **Apartados:** 8. Un código, varios navegadores · 9. Peticiones robustas

    **Al terminar la sesión serás capaz de:**

    - Explicar por qué una misma aplicación puede comportarse de forma distinta en cada navegador.
    - Consultar la compatibilidad de una función antes de usarla.
    - Detectar si el navegador la tiene y ofrecer una alternativa.
    - Reintentar las peticiones que fallan por un problema pasajero.
    - Probar una aplicación asíncrona en varios navegadores y documentar el resultado.

    **Actividad de la sesión:** A07.04. FestWeb en cualquier navegador.

### 8.1. Los tres motores

Un navegador es, por dentro, un **motor** que interpreta HTML, CSS y JavaScript. Hay muchos navegadores, pero solo tres motores importantes:

| Motor { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Navegadores { .table-content .table-bg-principal .table-cl-secundario } | Dónde lo encontrarás { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Chromium (Blink y V8) { .table-cl-secundario .table-text-bold } | Chrome, Edge, Opera, Brave, Samsung Internet | La mayoría de ordenadores y móviles Android |
| Firefox (Gecko y SpiderMonkey) { .table-cl-secundario .table-text-bold } | Firefox | Ordenadores y Android |
| Safari (WebKit y JavaScriptCore) { .table-cl-secundario .table-text-bold } | Safari y casi todos los navegadores de iPhone y iPad | Dispositivos de Apple |

Probar en Chrome, Edge y Opera es probar tres veces lo mismo. Para cubrir los tres motores basta con **Chrome, Firefox y Safari**.

Todos siguen los mismos estándares, pero cada uno los programa por su cuenta y a su ritmo. Las diferencias son hoy mucho menores que hace años, y suelen ser de tres tipos:

- Una función **no existe** todavía en alguno.
- Existe, pero **exige condiciones** distintas: un permiso, HTTPS o un clic reciente.
- Existe y funciona, pero cambia algún **detalle** que el estándar deja libre, como el texto de los errores.

### 8.2. Consultar antes de usar

**MDN** muestra al final de cada página una tabla de compatibilidad. Al principio, un distintivo llamado **Baseline** lo resume:

| Distintivo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Significado { .table-content .table-bg-principal .table-cl-secundario } | ¿Se puede usar? { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Ampliamente disponible | Funciona en los principales navegadores desde hace al menos 30 meses. | Sí, con tranquilidad. |
| Recientemente disponible | Funciona en las últimas versiones de todos. | Con cuidado: hay quien no actualiza. |
| Disponibilidad limitada | Falta en alguno. | Solo con una alternativa. |

`fetch()`, las promesas, `async`, `AbortController`, `FormData` y `DOMParser` están ampliamente disponibles. Casi todo lo que has aprendido en estas dos unidades funciona en cualquier navegador actual.

### 8.3. Lo que hace Vite y lo que no

Escribimos TypeScript y sintaxis moderna, y Vite la convierte al compilar. Por defecto, genera código para los navegadores en los que las funciones de JavaScript son «ampliamente disponibles». Se puede cambiar con `build.target`.

Pero solo transforma la **sintaxis**:

| Parte { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Ejemplo { .table-content .table-bg-principal .table-cl-secundario } | ¿Lo resuelve Vite? { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Sintaxis | `??`, `?.`, `async` | Sí: la escribe de una forma más antigua que hace lo mismo. |
| Funciones del navegador | `navigator.share()` | No: si no existe, no existe. |

Para lo segundo hay dos opciones: un ***polyfill***, es decir, un código que añade la función que falta, o una **alternativa** propia.

!!! nota "`npm run dev` no es la versión final"

    En desarrollo, Vite apenas transforma el código. La comprobación en otros navegadores se hace sobre la versión compilada: `npm run build` y `npm run preview`.

### 8.4. Detectar la función, no el navegador

Queremos un botón para compartir un evento. `navigator.share()` abre el menú del sistema, con las aplicaciones de mensajería, pero no está en todos los navegadores. En los que falta, como suele ocurrir en Firefox para ordenador, esta llamada da un error:

```ts
await navigator.share({ title, text, url }); // TypeError: navigator.share is not a function
```

La tentación es preguntar qué navegador es, con `navigator.userAgent`. No funciona bien: ese texto se puede falsear, casi todos dicen parecerse a otros y, cuando Firefox añada la función, nuestro código seguirá creyendo que no la tiene.

Lo correcto es preguntar por **la función**:

```ts
if (typeof navigator.share === "function") {
  await navigator.share({ title: evento.nombre, text: texto, url });
  return "Evento compartido.";
}

if (navigator.clipboard !== undefined) {
  await navigator.clipboard.writeText(`${texto} ${url}`);
  return "Enlace copiado.";
}

return `Copia este enlace: ${url}`;
```

Cada persona recibe lo mejor que su navegador puede ofrecer y **nadie se queda sin la función**. A esta forma de trabajar se la llama **mejora progresiva**: primero, algo que funcione siempre; después, las mejoras.

!!! nota "HTTPS y clics"

    `navigator.clipboard` solo existe en contextos seguros: HTTPS o `localhost`. Y tanto compartir como copiar exigen que la persona acabe de pulsar algo. Por eso conviene llamarlas enseguida en el manejador del clic: si antes se espera una petición larga, Safari puede rechazarlas.

### 8.5. El caso de los errores de `fetch()`

Desconecta la red y haz la misma petición en tres navegadores:

| Navegador { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | `error.name` { .table-content .table-bg-principal .table-cl-secundario } | `error.message` { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Chrome | `TypeError` | `Failed to fetch` |
| Firefox | `TypeError` | `NetworkError when attempting to fetch resource.` |
| Safari | `TypeError` | `Load failed` |

El estándar fija el **tipo** del error, no su texto. Este código funciona en Chrome y falla en los otros dos:

```ts
if (error.message === "Failed to fetch") { /* … */ }  // ✖ Depende del navegador
if (error instanceof TypeError) { /* … */ }           // ✔ Funciona en todos
```

La regla sirve para cualquier error: se comprueban `name`, el tipo o un código, **nunca el mensaje**.

### 8.6. Otras diferencias que conviene conocer

- **Los controles de formulario** cambian de aspecto. Un `<input type="date">` se ve distinto en cada navegador, pero `value` es siempre `AAAA-MM-DD`.
- **Fechas escritas a mano.** `new Date("2027-08-14")` es estándar. `new Date("14/08/2027")` no: cada motor hace lo que quiere.
- **Descargas.** Unos navegadores preguntan dónde guardar y otros guardan directamente.
- **Nombres de las herramientas.** El panel **Red** está en todos. El almacenamiento está en **Aplicación** en Chrome y en **Almacenamiento** en Firefox y Safari.

!!! example "Práctica guiada · Comparar navegadores"

    Necesitas al menos dos navegadores con motores distintos.

    1. Busca en MDN `navigator.share` y `fetch`. Anota el distintivo Baseline de cada uno y en qué navegadores falta el primero.
    2. En la consola de cada navegador, escribe `typeof navigator.share` y `typeof navigator.clipboard`.
    3. Ejecuta en cada uno `fetch("http://localhost:9999").catch((e) => console.log(e.name, "·", e.message))`. Es un puerto en el que no hay nada. Compara los resultados.
    4. Escribe `navigator.userAgent` en Chrome. ¿Cuántos nombres de navegadores aparecen?
    5. Prueba `new Date("14/08/2027")` y `new Date("2027-08-14")` en los dos.

!!! salto-pagina-pdf ""

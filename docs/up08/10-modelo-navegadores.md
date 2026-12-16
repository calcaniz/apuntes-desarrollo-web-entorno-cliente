---

title: UP08 · Desarrollo de componentes con Vue · El modelo en cada navegador

---

### 10.1. Un estándar, tres implementaciones

En la UP04 aprendiste el modelo de objetos del documento, el DOM. Es un estándar: describe qué objetos hay, con qué propiedades, métodos y eventos. Pero cada motor, Blink, Gecko y WebKit, lo programa por su cuenta y a su ritmo.

Hace veinte años, las diferencias afectaban a lo más básico: registrar un evento se hacía de una forma en Internet Explorer y de otra en el resto. Hoy lo básico es igual en todos, y las diferencias están en los bordes:

| Tipo de diferencia { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Ejemplo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Un miembro **falta** en algún motor | `dialogo.closedBy`, que no está en Safari |
| Existe, pero es **reciente** | `document.startViewTransition()`, que Firefox añadió en 2025 |
| Existe en alguno y **no es estándar** | `elemento.scrollIntoViewIfNeeded()`, que no está en Firefox |
| Está en todos y se **comporta** distinto | Al pulsar un botón, Safari para Mac no le da el foco |

La última es la más traicionera, porque ninguna comprobación avisa: solo se descubre probando.

!!! nota "Esta tabla caduca"

    Refleja la situación al escribir estos apuntes. Consulta siempre la tabla de compatibilidad de **MDN** y su distintivo **Baseline** (UP07, apartado 8.2) antes de decidir.

### 10.2. Cómo se identifican

Hay tres fuentes, y conviene usarlas en este orden:

1. **La documentación.** MDN, al final de cada página, o *Can I use*.
2. **El propio navegador.** La consola responde en un segundo:

    ```js
    "closedBy" in HTMLDialogElement.prototype
    typeof document.startViewTransition
    ```

3. **La prueba real.** Es la única que descubre las diferencias de comportamiento.

Preguntar por el **prototipo** tiene una ventaja: no hace falta ningún elemento en la página. En el DOM, los diálogos heredan sus miembros de `HTMLDialogElement.prototype`; los botones, de `HTMLButtonElement.prototype`, y así con todos.

### 10.3. Lo que resuelve Vue y lo que no

Vue crea y actualiza los elementos por nosotros, y lo hace con operaciones que están en todos los navegadores. Por eso casi nunca nos hemos preocupado por esto. Pero no añade lo que al navegador le falta: si escribes `dialogo.closedBy`, usas el DOM directamente y la compatibilidad es cosa tuya.

| La compatibilidad… { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Cuando escribes… { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| La resuelve Vue | `v-if`, `:class`, `@click` |
| La resuelve Vite, al compilar | `??`, `?.` |
| **Es tuya** | `dialogo.value?.showModal()`, `document.startViewTransition()` |

### 10.4. Primera técnica: si está, se usa

`document.startViewTransition()` anima el paso de un estado de la página a otro. Recibe una función que hace el cambio. Es un adorno, así que, si falta, basta con hacer el cambio sin animación:

```ts
export const conTransicion = (cambio: () => void): void => {
  const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typeof document.startViewTransition !== "function" || reducir) {
    cambio();
    return;
  }

  document.startViewTransition(async () => {
    cambio();
    await nextTick();
  });
};
```

Hay dos detalles:

- **`nextTick()`**. Vue no modifica el DOM en el instante en que cambia una referencia, sino un momento después. Hay que esperarlo, para que el navegador fotografíe el estado nuevo.
- **`prefers-reduced-motion`**. A algunas personas el movimiento les provoca mareo y lo han indicado en su sistema. Es otra diferencia entre navegadores, aunque no dependa del motor: depende de quién lo usa.

El resto de la aplicación no sabe nada de esto: llama a `conTransicion(() => { panel.value = "programa"; })` y ya está. La diferencia vive en **un solo archivo**.

### 10.5. Segunda técnica: si no está, se sustituye

Un diálogo se abre con `showModal()` y se cierra con la tecla **Esc** en todos los navegadores. Cerrarlo pulsando fuera es más cómodo, y hay una propiedad para ello:

```ts
dialogo.closedBy = "any";
```

En Safari no existe. Asignarla no da ningún error: se crea una propiedad cualquiera en el objeto y no ocurre nada. Aquí el resultado sí importa, así que, si falta, lo programamos con un evento:

```ts
export const activarCierreExterno = (dialogo: HTMLDialogElement): void => {
  if ("closedBy" in HTMLDialogElement.prototype) {
    dialogo.closedBy = "any";
    return;
  }

  dialogo.addEventListener("click", (evento) => {
    const caja = dialogo.getBoundingClientRect();
    const fuera =
      evento.clientX < caja.left ||
      evento.clientX > caja.right ||
      evento.clientY < caja.top ||
      evento.clientY > caja.bottom;

    if (evento.target === dialogo && fuera) {
      dialogo.close();
    }
  });
};
```

El fondo oscuro que rodea el diálogo, `::backdrop`, no es un elemento: los clics que recibe llegan al propio `<dialog>`. Por eso se comprueba `target`. Pero el margen interior del diálogo también es el `<dialog>`, así que hay que comparar las coordenadas con su caja.

!!! nota "¿Y TypeScript?"

    Los tipos del DOM describen el **estándar**, no el navegador de quien visita la página. Que `dialogo.closedBy` compile no significa que exista. Al revés: cuando una función es muy nueva, puede que TypeScript todavía no la conozca.

### 10.6. Tercera técnica: añadir lo que falta

Un *polyfill* es un código que añade al navegador la función que no tiene, con su mismo nombre. El resto del programa la usa como si fuera la original.

| Técnica { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Ventaja { .table-content .table-bg-principal .table-cl-secundario } | Inconveniente { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Prescindir de ella | No cuesta nada. | Solo sirve para adornos. |
| Alternativa propia | Poco código, y lo controlas. | Hay que escribirla y probarla. |
| *Polyfill* | El código queda limpio. | Pesa, lo descargan también quienes no lo necesitan y no siempre imita todo. |

Conviene cargarlo solo si hace falta, con `import()`:

```ts
if (!("closedBy" in HTMLDialogElement.prototype)) {
  await import("./polyfill-dialogo");
}
```

### 10.7. Probar, y apuntarlo

Una función con dos caminos hay que probarla en los dos. Si solo abres Chrome, nunca se ejecuta la alternativa, y el día que falle será en el móvil de otra persona.

Al documentar una prueba, anota la versión del navegador y el sistema. «En Safari no va» no sirve de mucho; «Safari 26 en macOS: el diálogo no se cierra al pulsar fuera» se puede reproducir y arreglar.

!!! tip "Sin un Mac"

    Safari solo está en los dispositivos de Apple, pero **Playwright**, una herramienta de pruebas, instala una versión de WebKit que funciona en Windows y Linux. Se instala con `npx playwright install webkit` y `npx playwright wk http://localhost:4173` abre una ventana con ese motor. No es exactamente Safari, pero descubre casi todas las diferencias.

!!! example "Práctica guiada · Interrogar al navegador"

    En la consola de dos navegadores con motores distintos, con FestWeb abierto:

    1. Comprueba `"closedBy" in HTMLDialogElement.prototype`, `typeof document.startViewTransition` y `"scrollIntoViewIfNeeded" in Element.prototype`.
    2. Ejecuta `Object.keys(HTMLDialogElement.prototype)`. Compara las dos listas.
    3. Cuenta los miembros del prototipo de los elementos: `Object.keys(Element.prototype).length`. ¿Coinciden?
    4. Busca en MDN uno de los que solo están en un navegador. ¿Es estándar?

!!! salto-pagina-pdf ""

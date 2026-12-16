---

title: UP09 · Aplicaciones Vue con TypeScript · Probar componentes

---

!!! abstract "Sesión 4 · Componentes y documentación"

    **Apartados:** 8. Probar componentes · 9. Documentar y medir

    **Al terminar la sesión serás capaz de:**

    - Montar un componente en una prueba y comprobar lo que se ve.
    - Simular lo que haría una persona: escribir, salir de un campo y enviar.
    - Sustituir un servicio para no depender del servidor.
    - Distinguir el comportamiento de un componente de sus detalles internos.
    - Interpretar un informe de cobertura.
    - Documentar una función, un componente y un proyecto.

    **Actividad de la sesión:** A09.04. Probar y documentar.

### 8.1. Un componente, desde fuera

Un componente es como una función: tiene entradas y salidas.

| Entra { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Sale { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Propiedades | Lo que se ve en la página |
| Slots | Los eventos que emite |
| Lo que hace la persona | Las llamadas a los servicios y a los stores |

Una prueba debería fijarse **solo en eso**. Si comprueba que existe una variable llamada `enviando`, fallará el día que alguien le cambie el nombre, aunque el componente funcione igual. Si comprueba que el botón se desactiva al enviar, no.

!!! tip "La pregunta útil"

    Si alguien reescribiera el componente por dentro sin cambiar lo que hace, ¿seguiría pasando mi prueba? Si la respuesta es no, estás probando un detalle interno.

### 8.2. Montar y buscar

**Vue Test Utils** monta un componente en el DOM de `jsdom` y devuelve un envoltorio con métodos para examinarlo:

```ts
import { mount } from "@vue/test-utils";

const campo = mount(CampoFormulario, {
  props: { etiqueta: "Nombre", error: "", ayuda: "Como en el cartel" },
  slots: {
    default: `<template #default="{ atributos }"><input v-bind="atributos" /></template>`,
  },
});

expect(campo.get("label").text()).toBe("Nombre");
```

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué hace { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `get(selector)` | Busca un elemento. Si no está, la prueba **falla**. |
| `find(selector)` | Lo mismo, sin fallar. Para comprobar que algo no está: `find(".x").exists()`. |
| `findAll(selector)` | Todos los que coinciden. |
| `text()`, `attributes("id")` | Lo que contiene el elemento. |
| `setProps({ … })` | Cambia las propiedades, como haría el componente padre. |
| `emitted("creado")` | Los eventos que ha emitido, con sus datos. |

### 8.3. Hacer lo que haría una persona

```ts
await formulario.get("input").setValue("Nits al Castell"); // escribir
await formulario.get("input").trigger("blur"); // salir del campo
await formulario.get("form").trigger("submit"); // enviar
```

Las tres van con `await`. Vue no actualiza la página en el momento, sino un instante después, y estas funciones devuelven una promesa que se cumple cuando ya está. Sin `await`, la prueba mira la página **antes** del cambio: es el error más habitual al empezar.

```ts
it("con error, lo muestra y marca el campo", async () => {
  const campo = montar("");
  await campo.setProps({ error: "Falta el nombre." });

  expect(campo.get(".error-campo").text()).toBe("Falta el nombre.");
  expect(campo.get("input").attributes("aria-invalid")).toBe("true");
});
```

Los atributos siempre son textos: `"true"`, no `true`.

### 8.4. Sin servidor

`FormularioEvento` llama a `crearEvento()`, que hace una petición. No queremos que la prueba dependa de un servidor encendido, ni crear eventos de verdad cada vez que se ejecuta. `vi.mock()` sustituye todo el módulo:

```ts
import { crearEvento } from "../../services/catalogo";

vi.mock("../../services/catalogo");
```

Desde ese momento, las funciones de ese módulo no hacen nada y apuntan sus llamadas, como `vi.fn()`. El componente las importa sin saber que son dobles. Cada prueba decide qué devuelven:

```ts
it("envía los datos convertidos y avisa con el evento creado", async () => {
  const creado = { id: 9, nombre: "Nits de Jazz" } as IEvento;
  vi.mocked(crearEvento).mockResolvedValue(creado);

  const formulario = mount(FormularioEvento);
  await rellenar(formulario);
  await formulario.get("form").trigger("submit");
  await flushPromises();

  expect(crearEvento).toHaveBeenCalledWith(
    expect.objectContaining({ precioEntrada: 12.5, aforoTotal: 200 })
  );
  expect(formulario.emitted("creado")).toEqual([[creado]]);
});
```

| Pieza { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `vi.mocked(f)` | Le dice a TypeScript que `f` es un doble. No cambia nada al ejecutar. |
| `mockResolvedValue(x)` | La función devuelve una promesa que se cumple con `x`. |
| `mockRejectedValue(e)` | Devuelve una promesa que falla con `e`. |
| `flushPromises()` | Espera a que terminen las promesas pendientes. |
| `expect.objectContaining()` | Compara solo las propiedades que se indican. |

`emitted()` devuelve una lista de veces y, en cada una, la lista de argumentos. Por eso aparecen dos corchetes: se ha emitido **una vez**, con **un dato**.

Con el doble, probar los errores es igual de fácil. A mano tendrías que apagar el servidor o buscar unos datos que fallen:

```ts
vi.mocked(crearEvento).mockRejectedValue(
  new ErrorApi("Revisa los datos.", 400, { nombre: "Ya existe." })
);
```

Como `crearEvento` es el mismo doble en todas las pruebas, lo dejamos como nuevo en `beforeEach()`: `vi.mocked(crearEvento).mockReset()`.

### 8.5. Componentes que usan la aplicación

Si el componente usa un store o un enlace, al montarlo hay que darle lo que en la aplicación pone `main.ts`:

```ts
mount(EventoCard, {
  props: { evento, resenas: [], esFavorito: false },
  global: {
    plugins: [createPinia()], // solo si usa algún store
    stubs: { RouterLink: RouterLinkStub },
  },
});
```

`RouterLinkStub`, de `@vue/test-utils`, ocupa el lugar del enlace sin necesitar un enrutador. Los componentes de **presentación**, que solo reciben propiedades y emiten eventos, no necesitan nada de esto. Es otra ventaja de separarlos, como hicimos en la UP08.

!!! nota "`jsdom` no es un navegador"

    Imita el DOM, pero no dibuja la página: no hay tamaños, posiciones ni estilos aplicados. Si algo se sale de la pantalla o no se lee en el tema oscuro, hay que verlo en un navegador.

!!! example "Práctica guiada · El buscador"

    1. Monta `BuscadorEventos` con sus propiedades y comprueba que muestra una opción por cada categoría.
    2. Escribe en el campo de búsqueda y comprueba que emite `update:texto` con ese texto.
    3. Quita el `await` de `setValue()`. ¿Falla? ¿Por qué el evento sí se ha emitido?

!!! salto-pagina-pdf ""

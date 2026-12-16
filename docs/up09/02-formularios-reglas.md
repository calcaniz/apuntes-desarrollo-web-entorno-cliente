---

title: UP09 · Aplicaciones Vue con TypeScript · Formularios con reglas

---

!!! abstract "Sesión 1 · Formularios tipados"

    **Apartados:** 2. Formularios con reglas · 3. Campos accesibles

    **Al terminar la sesión serás capaz de:**

    - Explicar qué aportan el navegador, Vue y tu código a un formulario.
    - Escribir reglas de validación que sirvan para cualquier formulario.
    - Usar los tipos para que no se pueda validar un campo que no existe.
    - Decidir en qué momento se enseña cada error.
    - Unir cada campo con su etiqueta y con su mensaje.

    **Actividad de la sesión:** A09.01. Reglas que se reutilizan.

### 2.1. Quién hace qué en un formulario

Un formulario reúne varias piezas. Conviene saber qué da cada una antes de programar lo que falta:

| Quién { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué aporta { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| **HTML** | Los campos, las etiquetas, el teclado adecuado (`inputmode`), el envío con **Intro** y `autocomplete`. |
| **El navegador** | La validación nativa (`required`, `min`, `pattern`), el evento `submit` y `FormData`. |
| **Vue** | `v-model`, que une cada campo con un dato, y los modificadores `.prevent` y `.trim`. |
| **Tu código** | Las reglas propias, el momento y el texto de cada mensaje, y qué se hace al enviar. |
| **El servidor** | La última palabra. Comprueba otra vez todo lo que recibe. |

La validación nativa es un buen principio, pero sus mensajes salen de uno en uno, dependen del navegador y no se les puede dar estilo. Por eso desactivamos sus avisos con `novalidate` y enseñamos los nuestros. Los campos siguen siendo los de HTML.

!!! warning "Validar en el navegador no protege nada"

    Cualquiera puede enviar una petición sin abrir tu página. La validación del navegador **ayuda a la persona**; la del servidor **protege los datos**. Hacen falta las dos.

### 2.2. Los datos, como textos

Lo que se escribe en un campo siempre es texto. `v-model` intenta ayudar con los campos `type="number"` y convierte el valor en un número, pero cuando el campo está vacío guarda un texto vacío. El resultado es un dato que unas veces es `number` y otras `string`.

Es más sencillo trabajar con **textos mientras se escribe** y convertirlos **una sola vez, al enviar**:

```ts
// Mientras se rellena
{ nombre: "", fecha: "", precioEntrada: "", aforoTotal: "" }

// Al enviar
{ nombre: "Nits al Castell", fecha: "2027-08-21", precioEntrada: 12, aforoTotal: 400 }
```

Así, un precio a medio escribir, como `12,`, es un dato válido **para el formulario**, aunque todavía no lo sea para la aplicación. Para que el móvil enseñe el teclado numérico basta con `inputmode="numeric"` en un campo `type="text"`.

### 2.3. Una regla es una función

Estas comprobaciones se repiten en todos los formularios:

```ts
if (datos.nombre.trim() === "") {
  errores.nombre = "Este dato es obligatorio.";
} else if (datos.nombre.trim().length < 3) {
  errores.nombre = "Escribe al menos 3 caracteres.";
}
```

Separamos lo que cambia, el campo, de lo que se repite, la comprobación. Una **regla** es una función que recibe un valor y devuelve el mensaje del error, o un texto vacío si todo está bien:

```ts
export type Regla<V = string> = (valor: V) => string;
```

¿Por qué no devuelve `true` o `false`? Porque entonces habría que buscar el mensaje en otro sitio, y acabaríamos con un «Valor incorrecto» que no ayuda a nadie.

Algunas reglas necesitan un dato más, como el mínimo. Para eso escribimos una función que **fabrica** reglas:

```ts
export const longitudMinima =
  (minimo: number): Regla =>
  (valor) =>
    valor.trim().length < minimo ? `Escribe al menos ${minimo} caracteres.` : "";
```

```ts
const tres = longitudMinima(3); // tres es una regla
tres("ab"); // "Escribe al menos 3 caracteres."
tres("abc"); // ""
```

La primera llamada fija el mínimo y la segunda comprueba un valor. La función interior recuerda `minimo` porque es una **clausura**, como las que viste en la UP05.

### 2.4. Varias reglas, en orden

Un campo suele tener varias reglas, y el orden importa: no tiene sentido decir «Escribe al menos 3 caracteres» a quien no ha escrito nada. `primerError()` las recorre y se queda con el primer mensaje:

```ts
export const primerError = <V>(valor: V, reglas: readonly Regla<V>[]): string => {
  for (const regla of reglas) {
    const error = regla(valor);

    if (error !== "") {
      return error;
    }
  }

  return "";
};
```

Usamos `for…of` y no `forEach()` porque queremos **parar** en cuanto haya un error, y de `forEach()` no se puede salir.

### 2.5. El esquema del formulario

Un **esquema** reúne las reglas de todos los campos. Se lee casi como una frase:

```ts
{
  nombre: [obligatorio(), longitudMinima(3)],
  categoria: [obligatorio("Elige una categoría.")],
  aforoTotal: [obligatorio(), enteroEntre(1, 100000)],
}
```

Su tipo se deduce del tipo de los datos, con un **tipo mapeado**:

```ts
export type Esquema<T> = { [C in keyof T]?: readonly Regla<T[C]>[] };
```

Se lee así: «para cada clave `C` de `T`, una lista opcional de reglas para el tipo de ese campo». `keyof T` son los nombres de los campos y `T[C]`, el tipo de cada uno. Gracias a esto, TypeScript detecta dos errores mientras escribes:

```ts
const esquema: Esquema<{ nombre: string; aforo: number }> = {
  nombr: [obligatorio()], // ✗ «nombr» no existe en los datos
  aforo: [obligatorio()], // ✗ obligatorio() comprueba textos, no números
};
```

!!! nota "Los tipos no validan"

    TypeScript comprueba **el código**, no lo que escribe una persona. Que `nombre` sea `string` no impide que llegue vacío. Los tipos evitan que olvides una regla o la pongas en el campo equivocado; las reglas comprueban los datos.

!!! example "Práctica guiada · Una regla nueva"

    1. Escribe `longitudMaxima(maximo)`, con el mensaje «Escribe como máximo N caracteres.».
    2. Pruébala en la consola del navegador o con `node`, con un texto que tenga justo el máximo. ¿Es válido?
    3. ¿Cómo escribirías una regla que compruebe que dos campos son iguales, como «Repite el correo»? ¿Qué dato le falta a `Regla`?

### 2.6. Librerías de formularios

Todo esto existe ya hecho. **VeeValidate** y **FormKit** gestionan formularios de Vue, y **Zod** o **Valibot** describen esquemas de los que se obtienen, además, los tipos. En un proyecto con muchos formularios compensan.

Aquí escribimos nuestra versión, de unas cien líneas, por dos motivos: cuando uses una de esas librerías reconocerás las mismas ideas, y tendremos código propio con el que aprender a hacer pruebas.

!!! salto-pagina-pdf ""

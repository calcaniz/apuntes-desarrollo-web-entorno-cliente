---

title: UP09 · Aplicaciones Vue con TypeScript · Campos accesibles

---

### 3.1. Cuándo se enseña un error

Un formulario vacío tiene todos los errores posibles, pero nadie quiere abrirlo y verlo todo en rojo. Hay que distinguir entre **tener** un error y **enseñarlo**:

| Momento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué se enseña { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Al abrir el formulario | Nada. |
| Mientras se escribe por primera vez | Nada: todavía no se ha terminado. |
| Al salir del campo (`blur`) | El error de ese campo. |
| Mientras se corrige | El error desaparece en cuanto el valor es correcto. |
| Al enviar | Los errores de todos los campos. El foco va al primero. |
| Cuando responde el servidor | Los que solo conoce él, junto a su campo. |

Para conseguirlo basta con apuntar qué campos se han **tocado**. El error se calcula siempre, pero solo se enseña si el campo está en esa lista.

!!! nota "¿Y desactivar el botón hasta que todo esté bien?"

    Es una costumbre frecuente y poco útil: un botón gris no explica qué falta y no recibe el foco. Es mejor dejarlo activo y, al pulsarlo, llevar a la persona al primer error.

### 3.2. El estado de un formulario, en un composable

Los datos, los errores y la lista de campos tocados son estado con su lógica: un composable, como `usePeticion()`.

```ts
const { datos, errorDe, tocar, validar, ponerErrores, reiniciar } = useFormulario(
  { nombre: "", categoria: "" },
  {
    nombre: [obligatorio(), longitudMinima(3)],
    categoria: [obligatorio("Elige una categoría.")],
  }
);
```

| Devuelve { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué es { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `datos` | Los valores de los campos, para `v-model`. |
| `errores`, `esValido` | Los errores que hay, se enseñen o no. |
| `errorDe(campo)` | El mensaje que hay que enseñar ahora, o un texto vacío. |
| `tocar(campo)` | Anota que se ha salido del campo. |
| `validar()` | Los marca todos como tocados y responde si se puede enviar. |
| `ponerErrores(recibidos)` | Guarda los errores que envía el servidor. |
| `reiniciar()` | Vuelve a los valores iniciales. |

`errores` es un `computed()`: depende solo de los datos y del esquema, así que no hay que acordarse de actualizarlo. `errorDe()` decide si se enseña:

```ts
function errorDe(campo: Campo): string {
  const propio = tocados.value.includes(campo) ? errores.value[campo] : undefined;

  return propio ?? delServidor.value[campo] ?? "";
}
```

El error del servidor tiene un detalle: cuando la persona corrige el campo, deja de ser cierto y no podemos recalcularlo. Lo borramos con un `watch` en cuanto el valor cambia.

### 3.3. La etiqueta, el campo y el mensaje

Que el error esté debajo del campo lo relaciona a la vista. Para un lector de pantalla hay que decirlo en el código:

```html
<label for="localidad">Localidad</label>
<input id="localidad" aria-invalid="true" aria-describedby="localidad-nota" />
<p id="localidad-nota" class="error-campo">Este dato es obligatorio.</p>
```

| Atributo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué sirve { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `for` e `id` | Unen la etiqueta con el campo. Al pulsar la etiqueta, el foco va al campo. |
| `aria-invalid` | Dice que el valor no es correcto. |
| `aria-describedby` | Indica qué texto explica el campo. Se lee al entrar en él. |

El mismo párrafo sirve para una **ayuda** cuando no hay error, como «Por ejemplo: Gandia, Valencia». Es mejor que escribirla en `placeholder`, que desaparece al empezar a escribir.

### 3.4. Un componente para cada campo

Son tres elementos y cuatro atributos por campo, y en seis campos es fácil equivocarse en uno. Lo resolvemos con un componente que pone lo que se repite y deja un hueco para lo que cambia: el `<input>` o el `<select>`.

```vue
<script setup lang="ts">
const props = defineProps<{ etiqueta: string; error: string; ayuda?: string }>();

const id = useId();
const atributos = computed(() => ({
  id,
  "aria-invalid": props.error !== "",
  "aria-describedby": `${id}-nota`,
}));
</script>

<template>
  <div class="campo">
    <label :for="id">{{ props.etiqueta }}</label>
    <slot :atributos="atributos"></slot>
    <p :id="`${id}-nota`" :class="props.error !== '' ? 'error-campo' : 'ayuda-campo'">
      {{ props.error || props.ayuda }}
    </p>
  </div>
</template>
```

Es un slot con datos, como los del apartado 3.4 de la UP08. El componente prepara los atributos y quien lo usa los coloca en su campo con `v-bind`:

```vue
<CampoFormulario v-slot="{ atributos }" etiqueta="Localidad" :error="errorDe('localidad')">
  <input v-bind="atributos" v-model="datos.localidad" type="text" @blur="tocar('localidad')" />
</CampoFormulario>
```

`useId()` crea un identificador distinto para cada campo, aunque haya dos formularios en la página.

### 3.5. Enviar

La función que envía sigue siempre los mismos pasos:

```ts
async function enviar(): Promise<void> {
  if (!validar()) {
    await nextTick();
    formulario.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    return;
  }

  enviando.value = true;

  try {
    emit("creado", await crearEvento({ /* los datos, convertidos */ }));
  } catch (error) {
    ponerErrores(error instanceof ErrorApi ? error.campos : {});
    resultado.value = mensajeDeError(error);
  } finally {
    enviando.value = false;
  }
}
```

**`nextTick()`** espera a que Vue actualice la página. Sin esa espera, los campos todavía no tienen `aria-invalid="true"` y la búsqueda no encuentra ninguno.

**`error.campos`** son los errores que devuelve el servidor de la UP07 con el código 400: `{ "nombre": "Ya hay un evento con ese nombre en esa fecha." }`. Como las claves coinciden con las de nuestros datos, cada mensaje aparece junto a su campo.

!!! example "Práctica guiada · Sin ratón"

    1. Abre el formulario de alta y rellénalo usando solo el teclado.
    2. Envíalo con un error. ¿Dónde está el foco? ¿Sabes qué ha pasado sin mirar toda la página?
    3. En el panel **Accesibilidad** de las herramientas de desarrollo, selecciona un campo con error y busca su nombre, su descripción y su estado.
    4. Si tu sistema tiene lector de pantalla (VoiceOver en macOS, Narrador en Windows), actívalo y repite el paso 2.

---

### Resumen de la sesión 1

- El navegador ayuda a la persona y el servidor protege los datos. Los dos validan.
- Mientras se rellena un formulario, los datos son textos. Se convierten al enviar.
- Una regla recibe un valor y devuelve el mensaje del error o un texto vacío. Una función puede fabricar reglas.
- `Esquema<T>` solo admite los campos que existen y reglas del tipo adecuado.
- Tener un error y enseñarlo son cosas distintas: se enseña al salir del campo o al enviar.
- `for`, `aria-invalid` y `aria-describedby` unen la etiqueta, el campo y su mensaje.

### Autoevaluación de la sesión 1

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué devuelve `enteroEntre(1, 100)`?"

    Una función: la regla. Para comprobar un valor hay que llamarla otra vez, `enteroEntre(1, 100)("50")` (apartado 2.3).

??? question "2. ¿Por qué el precio se guarda como texto mientras se escribe?"

    Porque un campo siempre contiene texto y puede estar a medias o vacío. Se convierte en número una vez, al enviar, cuando ya se sabe que es correcto (apartado 2.2).

??? question "3. ¿Qué aporta `keyof T` en el tipo del esquema?"

    Limita las claves a los nombres de los campos que existen. Si escribes mal uno, TypeScript avisa (apartado 2.5).

??? question "4. ¿Qué pasaría si `primerError()` usara `forEach()`?"

    Que no podría parar en el primer error: `return` solo sale de la función que recibe `forEach()`, no del recorrido (apartado 2.4).

??? question "5. Una persona entra en un campo obligatorio y sale sin escribir. ¿Se enseña el error?"

    Sí: ha salido del campo, así que se marca como tocado (apartado 3.1).

??? question "6. ¿Por qué hace falta un `watch` para los errores del servidor y no para los propios?"

    Los propios se recalculan con cada cambio. El del servidor no se puede recalcular en el navegador: hay que borrarlo cuando el campo cambia (apartado 3.2).

??? question "7. El error se ve en rojo debajo del campo. ¿Qué falta para quien no ve la pantalla?"

    Unirlos con `aria-describedby` y marcar el campo con `aria-invalid` (apartado 3.3).

??? question "8. ¿Por qué `CampoFormulario` usa un slot y no una propiedad `tipo`?"

    Porque dentro puede ir un `<input>`, un `<select>` o un `<textarea>`, cada uno con sus atributos. Con propiedades habría que prever todos los casos (apartado 3.4).

!!! salto-pagina-pdf ""

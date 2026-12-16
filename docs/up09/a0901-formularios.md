---

title: A09.01 · Reglas que se reutilizan

---

## A09.01. Reglas que se reutilizan

El formulario de alta comprueba dos campos, enseña un solo mensaje y mezcla las comprobaciones con todo lo demás. Si mañana hiciera falta otro formulario, habría que copiarlo. En esta actividad lo dividirás en cuatro piezas:

| Pieza { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | De qué se ocupa { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `utils/reglas.ts` | Qué es un valor correcto y cómo se explica el error. |
| `composables/useFormulario.ts` | Los datos, los errores y cuándo se enseñan. |
| `components/CampoFormulario.vue` | La etiqueta, el mensaje y la accesibilidad. |
| `components/FormularioEvento.vue` | Solo lo que es propio de un evento. |

Es la actividad de la **sesión 1** y pone en práctica los apartados 2 y 3. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 1 · Formularios tipados (apartados 2 y 3) |
| Criterios | CE05-e, CE05-f |
| Duración | 4 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, TypeScript, Vite, Git (Git Flow), herramientas de desarrollo del navegador y Laboratorio de formularios |
| Punto de partida | Proyecto `festweb-vue` en la versión `v0.8.1` o, si no hiciste la A08.05, en la `v0.8.0` |
| Resultado | Formulario de alta accesible, con reglas reutilizables |
| Entrega | Informe PDF del laboratorio y archivo del proyecto, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a09-01-formularios` (rama `feature/a09-01-formularios`). Arranca `npm run api` y `npm run dev`.

Antes de cambiar nada, abre el formulario de alta y envíalo vacío. Después, escribe solo el nombre y la categoría y vuelve a enviarlo. Apunta qué mensajes ves y quién ha detectado cada error: el navegador o el servidor.

[Abrir el laboratorio en una pestaña nueva](../assets/up09/laboratorio-formularios.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up09/laboratorio-formularios.html"
        title="Laboratorio de formularios: reglas que se reutilizan"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. ¿Qué error y cuándo? | Decidir el momento de cada mensaje y responder sobre reglas y tipos. |
| 2. Las reglas | Escribir `utils/reglas.ts`. |
| 3. useFormulario | Completar el composable. |
| 4. Los componentes | Escribir `CampoFormulario.vue` y completar `FormularioEvento.vue`. |
| 5. Integración | Ejecutar las pruebas del formulario completo. |

Cuando termines, descarga el PDF (`A09.01_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto, y súbelos a Aules.

### 3. Las reglas

Crea `src/utils/reglas.ts`:

```ts
/** Comprueba un valor. Devuelve el mensaje del error, o un texto vacío si es correcto. */
export type Regla<V = string> = (valor: V) => string;

/** Reglas de cada campo de un formulario, en el orden en que se comprueban. */
export type Esquema<T> = { [C in keyof T]?: readonly Regla<T[C]>[] };

export const obligatorio =
  (mensaje = "Este dato es obligatorio."): Regla =>
  (valor) =>
    valor.trim() === "" ? mensaje : "";

/* TODO: longitudMinima, enteroEntre, desdeHoy y primerError */
```

| Función { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Mensaje o resultado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `longitudMinima(minimo)` | «Escribe al menos 3 caracteres.» |
| `enteroEntre(minimo, maximo)` | «Escribe un número entero entre 1 y 100.» |
| `desdeHoy()` | «La fecha no puede ser anterior a hoy.» |
| `primerError(valor, reglas)` | El primer mensaje que no esté vacío. |

Ninguna importa nada de Vue. Son funciones normales que podrían usarse en otro proyecto.

!!! warning "La fecha de hoy"

    `new Date().toISOString()` da la hora universal: en España, durante la primera hora o las dos primeras del día, devuelve **la fecha de ayer**. Usa `toLocaleDateString("sv-SE")`, que da la fecha local con el mismo formato que el campo: `2027-06-15`.

### 4. El composable

Crea `src/composables/useFormulario.ts` a partir del apartado 3.2:

```ts
export function useFormulario<T extends object>(iniciales: T, esquema: Esquema<T>) {
  type Campo = keyof T & string;

  const datos = reactive({ ...iniciales }) as T;
  const tocados = ref<string[]>([]);
  const delServidor = ref<Record<string, string>>({});
  const campos = Object.keys(iniciales) as Campo[];

  /* TODO */

  return { datos, errores, esValido, errorDe, tocar, validar, ponerErrores, reiniciar };
}
```

Comprueba el tipado antes de seguir: en un componente cualquiera, escribe mal un campo del esquema. TypeScript debe señalarlo.

!!! nota "¿Por qué `keyof T & string`?"

    Las claves de un objeto pueden ser textos, números o símbolos. Nuestros campos siempre tienen nombre, y con `& string` TypeScript lo sabe. `as T` es necesario porque `reactive()` transforma el tipo del objeto que recibe.

### 5. El campo

Crea `src/components/CampoFormulario.vue` con el código del apartado 3.4 y añade a `main.css` lo que falte:

```css
.ayuda-campo {
  margin: 0.25rem 0 0;
  color: var(--color-texto-suave);
  font-size: 0.85rem;
}

[aria-invalid="true"] {
  border: 2px solid var(--color-error);
}
```

El color no es la única señal: hay un texto que explica el error y el borde es más grueso.

### 6. El formulario de alta

Reescribe `FormularioEvento.vue` con las piezas anteriores:

| Campo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Reglas { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Nombre | Obligatorio, 3 caracteres o más |
| Categoría | Obligatoria: «Elige una categoría.» |
| Localidad | Obligatoria, 3 caracteres o más |
| Fecha | Obligatoria, desde hoy |
| Precio | Obligatorio, entero de 0 a 1000 |
| Aforo | Obligatorio, entero de 1 a 100000 |

Sigue los pasos del apartado 3.5 para enviar:

1. Si hay errores, enseña todos y lleva el foco al primero.
2. Convierte los textos en el objeto que espera `crearEvento()`, con números y sin espacios en los extremos. `destacado` va a `false`.
3. Si el servidor devuelve errores de campos, colócalos con `ponerErrores()`.

En el precio de momento solo se admiten enteros. Lo arreglarás en la próxima actividad.

!!! tip "Si te sobra tiempo"

    Usa las mismas piezas en otro formulario de FestWeb, como el de las reseñas o el de las reservas. Es la mejor forma de comprobar que de verdad se reutilizan.

### 7. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Abrir el formulario | No hay ningún error a la vista. |
| Entrar en el nombre y salir sin escribir | Aparece su error, y solo ese. |
| Escribir un nombre correcto | El error desaparece mientras escribes. |
| Enviar el formulario vacío | Seis errores. El foco está en el nombre. En **Red** no hay ninguna petición. |
| Elegir la fecha de ayer y la de hoy | Solo se rechaza la de ayer. |
| Dar de alta un evento con el nombre y la fecha de otro que ya existe | El mensaje del servidor aparece junto al nombre. Al cambiarlo, desaparece. |
| Dar de alta un evento correcto | Se abre su ficha. |
| Con el fallo **Siempre, con un 500**, enviar | Se lee el motivo, no se pierde lo escrito y el botón vuelve a estar activo. |
| Rellenar y enviar todo con el teclado | Se puede, y siempre se ve dónde está el foco. |
| Panel **Accesibilidad**, con un campo erróneo | Tiene nombre, descripción y el estado «no válido». |
| `npm run type-check` | Termina sin errores. |

### 8. Resultado esperado

Al finalizar la actividad:

- Las reglas no saben nada de formularios, y el composable no sabe nada de eventos.
- `FormularioEvento` contiene solo sus campos, su esquema y el envío.
- Cada error aparece junto a su campo y en el momento adecuado, también los del servidor.
- El formulario se puede usar sin ratón.
- El informe y el archivo del proyecto están entregados en Aules.

Finaliza la funcionalidad con Git Flow para integrarla en `develop`.

### 9. Cierre de la actividad

Responde brevemente:

1. ¿Qué cambiarías, y en cuántos archivos, para que el mensaje de los campos obligatorios fuera otro?
2. ¿Por qué `errores` es un `computed()` y `delServidor`, un `ref()`?
3. Una compañera propone quitar la validación del servidor, porque «ya lo comprueba el formulario». ¿Qué le responderías?
4. ¿Qué pasaría con el foco si quitaras `await nextTick()`?

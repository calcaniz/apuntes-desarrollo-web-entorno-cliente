---

title: UP08 · Desarrollo de componentes con Vue · Composables

---

### 4.1. Lógica que se repite

Compara `iniciarCatalogo()`, de `App.vue`, con `consultar()`, de `PanelDisponibilidad.vue`. Piden cosas distintas, pero hacen lo mismo: crean un `AbortController`, ponen un límite de tiempo, pasan por «cargando», «listo» o «error» y guardan un mensaje.

No es una plantilla que se repite, así que un componente no sirve. Tampoco una función de `utils/`, porque tiene **estado reactivo** y debe cancelarse al desmontar el componente.

Para eso están los ***composables***: funciones que usan la reactividad de Vue y que se pueden compartir. Por convenio, su nombre empieza por `use` y se guardan en `composables/`.

| Se repite… { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Se extrae a… { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Un cálculo con datos | Una función de `utils/` |
| Una petición | Una función de `services/` |
| Un trozo de página | Un componente |
| Estado, con su lógica y su limpieza | Un *composable* |

### 4.2. Un primer composable

```ts
// composables/useConexion.ts
import { onMounted, onUnmounted, ref } from "vue";

export function useConexion() {
  const enLinea = ref(navigator.onLine);
  const actualizar = (): void => {
    enLinea.value = navigator.onLine;
  };

  onMounted(() => {
    window.addEventListener("online", actualizar);
    window.addEventListener("offline", actualizar);
  });

  onUnmounted(() => {
    window.removeEventListener("online", actualizar);
    window.removeEventListener("offline", actualizar);
  });

  return { enLinea };
}
```

```ts
// En cualquier componente
const { enLinea } = useConexion();
```

El componente obtiene un dato que se actualiza solo. No sabe que hay dos escuchadores ni tiene que acordarse de quitarlos.

### 4.3. El composable de las peticiones

Nuestro caso es más completo, pero la forma es la misma: recibe **qué pedir** y devuelve el estado y las funciones para manejarlo.

```ts
export type EstadoPeticion = "cargando" | "listo" | "error";

export function usePeticion<T>(
  pedirDatos: (signal: AbortSignal) => Promise<T>,
  limite = 8000
) {
  const datos = shallowRef<T | null>(null);
  const estado = ref<EstadoPeticion>("cargando");
  const mensaje = ref("");

  // …

  return { datos, estado, mensaje, cargar, cancelar };
}
```

Hay tres detalles que explicar.

**El genérico `<T>`.** Sirve para cualquier tipo de datos. Con `cargarPrograma`, `datos` es `IActuacion[] | null`; con `consultarDisponibilidad`, `IDisponibilidad | null`. TypeScript lo deduce solo.

**`shallowRef()`.** Es una `ref()` que solo observa si se **sustituye** el valor, no lo que cambia dentro. Nos basta, porque cada respuesta trae datos nuevos, y evita trabajo con listas grandes.

**La función recibe la señal.** El composable crea el `AbortController` y entrega su señal a quien hace la petición:

```ts
const { datos, estado, mensaje, cargar } = usePeticion((signal) =>
  cargarPrograma(props.evento.id, signal)
);
```

### 4.4. Cuando las respuestas se adelantan

Pulsas **Programa** en un evento y, antes de que llegue, en otro. Hay dos peticiones en marcha y nada garantiza que lleguen en orden. Si la primera tarda más, pisaría a la segunda: se vería el título de un evento con el programa del otro.

Cancelamos la anterior, pero además comprobamos que seguimos siendo la petición actual antes de guardar:

```ts
async function cargar(): Promise<void> {
  control?.abort();

  const actual = new AbortController();
  control = actual;
  // …

  try {
    const recibidos = await pedirDatos(actual.signal);

    if (actual === control) {
      datos.value = recibidos;
      estado.value = "listo";
    }
  } catch (error) {
    if (actual === control) {
      mensaje.value = mensajeDeError(error);
      estado.value = "error";
    }
  }
}
```

La misma comprobación hace falta en el `catch`: una petición sustituida termina en error, y ese error ya no interesa a nadie.

### 4.5. Limpiar al terminar

`onScopeDispose()` ejecuta una función cuando desaparece quien ha usado el composable. En un componente equivale a `onUnmounted()`, pero también funciona dentro de un *store*, que veremos en la sesión 3.

```ts
onScopeDispose(() => control?.abort());
```

### 4.6. Reglas de uso

- Se llaman **al principio de `<script setup>`**, no dentro de un `if`, de un `setTimeout()` ni después de un `await`. Vue tiene que saber a qué componente pertenecen.
- **Cada llamada crea su propio estado.** Dos paneles que usan `usePeticion()` no comparten nada. Para compartir estado hay otra herramienta.
- Devuelven un **objeto con referencias**, que se puede desestructurar. Dentro del script se leen con `.value`; en la plantilla, sin él.
- Se puede cambiar el nombre al desestructurar: `const { datos: evento } = usePeticion(…)`.

!!! nota "No hace falta inventarlos todos"

    **VueUse** es una colección de cientos de composables ya probados: tamaño de la ventana, portapapeles, teclado… Antes de escribir uno general, merece la pena mirar si existe. Antes de instalar la colección, merece la pena pensar si compensa por uno solo. Volveremos a ello en el apartado 11.

!!! example "Práctica guiada · useConexion()"

    1. Crea `composables/useConexion.ts` con el código del apartado 4.2.
    2. Úsalo en `App.vue` para mostrar «Sin conexión» en la cabecera cuando `enLinea` sea `false`.
    3. En el panel **Red**, elige **Sin conexión** y vuelve a **Sin limitación**. ¿Cambia el aviso?
    4. Úsalo también en `EventoCard.vue`. Con ocho tarjetas, ¿cuántos escuchadores hay? ¿Importa?
    5. Deshaz el paso 4.

---

### Resumen de la sesión 1

- Un componente se divide cuando algo se repite, cambia por su cuenta o no se entiende de un vistazo.
- Los datos bajan con propiedades, de solo lectura, y los avisos suben con eventos.
- `v-model:nombre` equivale a una propiedad y un evento. En el hijo, `defineModel("nombre")` declara los dos.
- Un componente de presentación muestra lo que recibe y avisa de lo que ocurre. No pide ni guarda datos.
- Un slot recibe contenido. Puede tener un valor por defecto, un nombre y enviar datos a quien lo rellena.
- Un composable agrupa estado reactivo, lógica y limpieza. Cada llamada tiene su propio estado.
- Una respuesta antigua no debe pisar a una nueva: se cancela y, además, se comprueba.

### Autoevaluación de la sesión 1

Responde cada pregunta antes de abrir su solución.

??? question "1. Con `v-model:texto`, ¿en qué componente cambia el dato?"

    En el padre. `defineModel()` devuelve una referencia que, al asignarle un valor, emite `update:texto` (apartado 2.3).

??? question "2. ¿Por qué el buscador no filtra los eventos?"

    Porque solo serviría para eventos y el resto de la página no conocería la búsqueda. Así, el padre puede filtrar, guardarla o ponerla en la dirección (apartado 2.4).

??? question "3. Quieres que un panel muestre dos botones distintos en cada página. ¿Propiedades o slot?"

    Un slot con nombre. Con propiedades harían falta el texto, la acción y el aspecto de cada botón (apartado 3.5).

??? question "4. ¿Para qué sirve `v-if` con `$slots.acciones`?"

    Para que el pie solo exista si alguien usa ese hueco. Sin él quedaría un pie vacío (apartado 3.3).

??? question "5. En un slot con datos, ¿quién decide el aspecto de cada elemento?"

    Quien usa el componente. El componente recorre la lista y envía cada elemento al hueco (apartado 3.4).

??? question "6. ¿Por qué `usePeticion()` no está en `utils/`?"

    Porque tiene estado reactivo y necesita limpiarse al desmontar el componente. En `utils/` hay funciones que solo calculan con lo que reciben (apartado 4.1).

??? question "7. Cancelas la petición anterior. ¿Por qué hace falta también comprobar que sigues siendo la actual?"

    Porque la cancelada termina en el `catch` y escribiría su error encima del estado de la nueva (apartado 4.4).

??? question "8. Dos paneles abiertos usan `usePeticion()`. Uno falla. ¿Qué muestra el otro?"

    Lo suyo: cada llamada crea sus propias referencias (apartado 4.6).

!!! salto-pagina-pdf ""

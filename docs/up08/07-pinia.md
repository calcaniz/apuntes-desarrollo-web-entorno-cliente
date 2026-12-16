---

title: UP08 · Desarrollo de componentes con Vue · Pinia

---

!!! abstract "Sesión 3 · Estado compartido"

    **Apartados:** 7. Pinia · 8. Diseñar los stores

    **Al terminar la sesión serás capaz de:**

    - Reconocer cuándo un dato debe compartirse entre vistas.
    - Crear un *store* con estado, datos calculados y acciones.
    - Usarlo desde varios componentes sin perder la reactividad.
    - Conservar parte del estado al recargar.
    - Decidir dónde debe vivir cada dato.

    **Actividad de la sesión:** A08.03. Un estado para toda la aplicación.

### 7.1. El problema de las vistas

Al dividir FestWeb en vistas hemos ganado direcciones, pero ha aparecido un problema. Los favoritos están en `CatalogoView`. Ahora queremos:

- Un contador en la cabecera, que está en `App.vue`.
- El botón de favorito también en la ficha, que está en `EventoView`.

Las tres piezas necesitan el mismo dato y ninguna contiene a las otras. Hay algo más: al pasar del catálogo a una ficha, `CatalogoView` se desmonta y su estado desaparece. Al volver, se piden otra vez los mismos eventos.

Con lo que sabemos, la única salida es subir el estado a `App.vue` y volver a bajarlo a cada vista con propiedades y eventos. Justo lo que queríamos evitar.

### 7.2. Un sitio fuera de los componentes

Un ***store*** es un estado que no pertenece a ningún componente. Cualquiera puede usarlo, y todos ven lo mismo.

```mermaid
flowchart TB
  S[("Store de favoritos")]
  S <--> C["Cabecera: contador"]
  S <--> V[CatalogoView]
  S <--> E[EventoView]
```

**Pinia** es la librería oficial de Vue para crearlos. Se instala y se activa como el enrutador:

```bash
npm install pinia
```

```ts
createApp(App).use(createPinia()).use(router).mount("#app");
```

### 7.3. Definir un store

Un store se parece mucho a un composable, porque es la misma idea: una función que crea referencias y las devuelve.

```ts
// src/stores/favoritos.ts
export const useFavoritosStore = defineStore("favoritos", () => {
  const ids = ref<number[]>([]);                                        // Estado
  const total = computed(() => ids.value.length);                       // Dato calculado

  const esFavorito = (id: number): boolean => ids.value.includes(id);

  function alternar(id: number): void {                                 // Acción
    ids.value = alternarFavorito(ids.value, id);
  }

  return { ids, total, esFavorito, alternar };
});
```

| Parte { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Se escribe con { .table-content .table-bg-principal .table-cl-secundario } | En la documentación { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Estado { .table-cl-secundario .table-text-bold } | `ref()` | *state* |
| Datos calculados { .table-cl-secundario .table-text-bold } | `computed()` | *getters* |
| Acciones { .table-cl-secundario .table-text-bold } | Funciones, también `async` | *actions* |

El texto `"favoritos"` es su identificador y no puede repetirse. La diferencia con un composable está en **cuántas veces se ejecuta la función**:

| Aspecto { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Composable { .table-content .table-bg-principal .table-cl-secundario } | Store { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| La función se ejecuta | En cada llamada | Solo la primera vez |
| El estado es | De cada componente | Uno, compartido por todos |
| Desaparece | Al desmontar el componente | Al cerrar o recargar la página |

!!! nota "Otra forma de escribirlos"

    En muchos ejemplos verás `defineStore("x", { state, getters, actions })`. Es la misma librería con otra sintaxis. Usaremos la de función porque se escribe igual que un componente con `<script setup>`.

### 7.4. Usar un store

```vue
<script setup lang="ts">
const favoritos = useFavoritosStore();
</script>

<template>
  <p>Tienes {{ favoritos.total }} favoritos</p>
  <button type="button" @click="favoritos.alternar(4)">Cambiar</button>
</template>
```

Fíjate en que no aparece `.value`: el store ya ha desenvuelto las referencias. Al pulsar el botón cambian este componente y todos los que muestren los favoritos.

### 7.5. La trampa de desestructurar

Es tentador escribir esto:

```ts
const { total } = useFavoritosStore();               // ✖ total es el número 2. Y siempre será 2
```

Se copia el valor de ese momento y se pierde la conexión. `storeToRefs()` extrae los datos como referencias, que sí siguen los cambios:

```ts
const favoritos = useFavoritosStore();

const { total } = storeToRefs(favoritos);            // ✔ Datos: referencias
const { alternar } = favoritos;                      // ✔ Funciones: se pueden extraer sin más
```

No da ningún error: la página se ve bien hasta que algo cambia. Si un dato de un store «no se actualiza», busca primero una desestructuración.

### 7.6. Verlo por dentro

La extensión **Vue DevTools** tiene una pestaña para Pinia. Muestra el contenido de cada store y permite cambiarlo a mano. También enseña qué acción lo ha modificado, que es la pregunta más frecuente cuando un dato compartido tiene un valor inesperado.

!!! example "Práctica guiada · Dos componentes, un dato"

    Cuando termines el paso 3 de la A08.03:

    1. Muestra `favoritos.total` en la cabecera y marca un favorito en el catálogo.
    2. Cambia la cabecera para que use `const { total } = useFavoritosStore()` y repite. ¿Aparece algún error?
    3. Corrígelo con `storeToRefs()`.
    4. Abre Vue DevTools, busca el store y añade un identificador a mano en `ids`. ¿Qué partes de la página cambian?
    5. Recarga. ¿Se conservan los favoritos? ¿Quién los ha guardado?

!!! salto-pagina-pdf ""

---

title: A06.02 · Una carga con promesas

---

## A06.02. Una carga con promesas

Hasta ahora los eventos estaban en la página desde el primer instante. Cuando vengan de un servidor, no será así. En esta actividad escribiremos un **servidor de mentira** que tarda un segundo y medio y que falla si no hay conexión, y prepararemos FestWeb para convivir con esa espera.

- El catálogo mostrará un aviso mientras se carga.
- Si algo falla, aparecerá un mensaje con un botón para volver a intentarlo.

Es la actividad de la **sesión 2** y pone en práctica los apartados 4 y 5. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 2 · Promesas (apartados 4 y 5) |
| Criterios | CE07-b, CE07-c, CE07-d |
| Duración | 2 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Vite, TypeScript, Git (Git Flow), DevTools (Consola y Red) y Laboratorio de promesas |
| Punto de partida | Proyecto de la A06.01 |
| Resultado | Catálogo que se carga con una promesa, con aviso de carga, error y reintento |
| Entrega | Informe PDF del laboratorio y archivo del proyecto `FestWeb_UP06_Nombre_Apellido.json`, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a06-02-carga-promesas` (rama `feature/a06-02-carga-promesas`). Confirma los cambios al terminar cada paso.

[Abrir el laboratorio en una pestaña nueva](../assets/up06/laboratorio-promesas.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up06/laboratorio-promesas.html"
        title="Laboratorio de promesas: una carga con promesas"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Entender las promesas | Responder sobre sus estados, predecir un orden y seguir el valor de una cadena. |
| 2. Usar una promesa | Recibir el resultado de una consulta, también cuando falla. |
| 3. Crear promesas | Escribir `esperar()`, `simularPeticion()` y `cargarEventos()`. |
| 4. Integración | Escribir `iniciarCatalogo()` y ejecutar las pruebas del paso 6. |

A la izquierda hay un panel nuevo, **Red simulada**, en el que puedes quitar la conexión. Afecta a la página de FestWeb, no a las pruebas.

Cuando termines, descarga el PDF (`A06.02_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto (`FestWeb_UP06_Nombre_Apellido.json`), y súbelos a Aules.

### 3. Esperar un tiempo

Crea `src/utils/tiempo.ts` con una función que convierte `setTimeout()` en una promesa:

```ts
export const esperar = (ms: number): Promise<void> => {
  /* TODO */
};
```

`esperar(1000)` devuelve una promesa que se cumple, sin ningún valor, al cabo de un segundo.

### 4. El servidor de mentira

Crea `src/services/catalogo.ts`. Este módulo será el que sepa **de dónde salen** los eventos:

```ts
import { eventosIniciales } from "../datos/eventosIniciales";
import type { IEvento } from "../domain/IEvento";
import { esperar } from "../utils/tiempo";

const simularPeticion = <T>(datos: T, ms: number): Promise<T> => {
  /* TODO */
};

export const cargarEventos = (): Promise<IEvento[]> => {
  /* TODO */
};
```

- `simularPeticion()` espera los milisegundos indicados. Después, si `navigator.onLine` es `false`, la promesa se rechaza con un `Error` cuyo mensaje es `No hay conexión con el servidor.`; si hay conexión, se cumple con `datos`.
- `cargarEventos()` simula una petición de 1500 milisegundos que entrega una **copia** de `eventosIniciales`.

`simularPeticion()` no se exporta: es un detalle interno que desaparecerá en la A06.04. El resto de la aplicación solo conocerá `cargarEventos()`.

### 5. Cargar el catálogo en `App.vue`

**El estado.** `App.vue` ya no puede empezar con los eventos. Cambia la referencia y añade otras dos:

```ts
const eventos = ref<IEvento[]>([]);
const cargando = ref(true);
const errorCarga = ref("");
```

**La carga.** Completa la función y regístrala con `onMounted()`:

```ts
function iniciarCatalogo(): void {
  cargando.value = true;
  errorCarga.value = "";

  cargarEventos()
    /* TODO: then, catch y finally */;
}

onMounted(iniciarCatalogo);
```

- Si los eventos llegan, guárdalos con `recuperarEventos(datos)`. Es la función de la A05.03: si el navegador tiene eventos guardados, devuelve esos; si no, los que acaban de llegar.
- Si la promesa se rechaza, guarda en `errorCarga` el mensaje del error. Recuerda comprobar antes `error instanceof Error`.
- En los dos casos, al terminar, `cargando` pasa a `false`.

Borra la importación de `eventosIniciales`: ahora solo la usa `services/catalogo.ts`.

**La plantilla.** Antes de `<CatalogoEventos>`, añade el aviso y el error. El catálogo solo se muestra cuando no hay ninguno de los dos:

```vue
<div v-if="cargando" class="estado-carga">
  <p role="status">Cargando los eventos…</p>
</div>

<div v-else-if="errorCarga !== ''" class="estado-carga estado-carga--error">
  <p role="alert">{{ errorCarga }}</p>
  <button class="boton-carga" type="button" @click="iniciarCatalogo">
    Reintentar
  </button>
</div>

<CatalogoEventos v-else … />
```

**Lo que depende de los eventos.** Mientras no haya catálogo, no se puede dar de alta un evento: se guardaría una lista con solo ese evento, y los demás desaparecerían al recargar (apartado 7.5). Desactiva el botón del formulario:

```vue
<button
  class="boton-formulario"
  type="submit"
  :disabled="cargando || errorCarga !== ''"
>
  Añadir evento
</button>
```

Si tienes la cesta de la A05.05, añade `v-if="!cargando && errorCarga === ''"` a `<CestaEntradas>`: necesita los eventos para mostrar los nombres y los precios.

**Los estilos.** En `src/assets/main.css`:

```css
.estado-carga {
  display: grid;
  justify-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
  padding: 2rem 1.5rem;
  border: 1px dashed #d9c3ad;
  border-radius: 1rem;
  background-color: #ffffff;
  color: #7a3d10;
  font-weight: 650;
  text-align: center;
}

.estado-carga p {
  margin: 0;
}

.estado-carga--error {
  border: 1px solid #a52a2a;
  color: #a52a2a;
}

.boton-carga {
  padding: 0.5rem 1.1rem;
  border: 1px solid #d76a20;
  border-radius: 999px;
  background-color: #ffffff;
  color: #7a3d10;
  font: inherit;
  cursor: pointer;
}

.boton-formulario:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

### 6. Pruebas que debes realizar

Para simular la falta de conexión, abre el panel **Red** y elige **Sin conexión** en la lista de limitación. Hazlo con la página ya abierta, **durante** la carga: si recargas sin conexión, el navegador no podrá descargar ni la propia aplicación.

!!! info "Si la página se recarga sola"

    Cuando Vite pierde el contacto con el navegador y lo recupera, recarga la página. Si te ocurre al volver a conectar, no es un fallo de tu código. Para comprobar el botón **Reintentar** sin esa interferencia, usa `npm run build` y `npm run preview`.

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Abrir la página | «Cargando los eventos…» durante un segundo y medio y, después, las ocho tarjetas. |
| Escribir en el buscador mientras carga | Se puede escribir. Al llegar los eventos, aparecen ya filtrados. |
| Recargar y elegir **Sin conexión** antes de que termine la carga | «No hay conexión con el servidor.» y el botón **Reintentar**. |
| Pulsar **Reintentar** sin recuperar la conexión | Vuelve el aviso de carga y, después, el error. |
| Recuperar la conexión y pulsar **Reintentar** | Aparecen las tarjetas. |
| Mirar el botón **Añadir evento** durante la carga | Está desactivado. |
| `npm run type-check` | Termina sin errores. |

Si no te da tiempo a cambiar la conexión, sube el tiempo de `cargarEventos()` a 5000 mientras pruebas.

Cuando todas las pruebas sean correctas, finaliza la funcionalidad para integrarla en `develop`.

### 7. Resultado esperado

Al finalizar la actividad:

- `services/catalogo.ts` es el único módulo que sabe de dónde salen los eventos.
- `App.vue` empieza sin eventos y los recibe de una promesa.
- El aviso de carga se retira siempre, también cuando hay un error.
- La rama `feature/a06-02-carga-promesas` está integrada en `develop`.
- El informe y el archivo del proyecto están entregados en Aules.

### 8. Cierre de la actividad

Responde brevemente:

1. ¿Qué ocurriría si `cargando.value = false` estuviera dentro de `then()` en lugar de `finally()`?
2. ¿Por qué `eventos` empieza con una lista vacía y no con `undefined`?
3. ¿Qué archivos habrá que cambiar cuando los eventos vengan de un servidor de verdad? ¿Cambiará `App.vue`?
4. Quita un momento el `catch()` y provoca un fallo. ¿Qué mensaje aparece en la consola? ¿Qué ve la persona usuaria?

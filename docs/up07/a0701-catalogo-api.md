---

title: A07.01 · El catálogo desde la API

---

## A07.01. El catálogo desde la API

FestWeb lee sus datos de archivos que no cambian. En esta actividad arrancarás un servidor en tu ordenador y la aplicación los pedirá a su API. Además:

- Mostrará la explicación que da el servidor cuando algo falla.
- Se actualizará sola cada medio minuto, sin recargar la página ni perder lo que se ve.

Es la actividad de la **sesión 1** y pone en práctica los apartados 2 y 3. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 1 · Leer de una API (apartados 2 y 3) |
| Criterios | CE07-e |
| Duración | 3 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Vite, TypeScript, Node.js, Git (Git Flow), DevTools (Red y Consola) y Laboratorio de la API |
| Punto de partida | `festweb-vue` con la versión `v0.6.1` (o `v0.6.0`, si no has terminado la A06.05) |
| Resultado | Catálogo cargado desde la API y actualización periódica |
| Entrega | Informe PDF del laboratorio y archivo del proyecto, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a07-01-api` (rama `feature/a07-01-api`). Confirma los cambios al terminar cada paso.

[Abrir el laboratorio en una pestaña nueva](../assets/up07/laboratorio-api.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up07/laboratorio-api.html"
        title="Laboratorio de la API: el catálogo desde la API"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. API REST | Elegir el método de cada acción e interpretar direcciones, códigos y errores de CORS. |
| 2. Leer | Completar una petición con un parámetro. |
| 3. El servicio | Escribir `crearErrorApi()`, `pedir()` y la nueva `leerJson()`. |
| 4. Integración | Escribir `refrescarCatalogo()` y ejecutar las pruebas del paso 8. |

El laboratorio simula el servidor, así que no necesitas arrancar nada para usarlo. En **Red simulada** verás cada petición con su método y su código, y podrás elegir situaciones como un servidor que falla.

Cuando termines, descarga el PDF (`A07.01_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto (`FestWeb_UP07_Nombre_Apellido.json`), y súbelos a Aules.

### 3. Arrancar el servidor

Descarga el [servidor de FestWeb](../assets/up07/servidor-festweb.zip){ download="" } y descomprímelo en la raíz de `festweb-vue`, junto a `src`. Debe quedar así:

```text
festweb-vue/
├── servidor/
│   ├── servidor.mjs
│   └── datos-iniciales.json
├── src/
└── package.json
```

No hay que instalar ningún paquete. Añade a `scripts`, en `package.json`, una orden para arrancarlo:

```json
"api": "node servidor/servidor.mjs",
```

El servidor guardará los cambios en la carpeta `servidor`. Son datos de prueba, así que no deben ir al repositorio. Añade a `.gitignore`:

```text
servidor/datos.json
servidor/carteles/
```

Abre una **segunda terminal** y ejecuta `npm run api`. Comprueba en el navegador:

| Dirección { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué es { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `http://localhost:3000/api/eventos` | Los eventos, en JSON. |
| `http://localhost:3000` | El panel del servidor: permite simular retrasos y fallos, y restaurar los datos iniciales. |

!!! tip "Si algo no arranca"

    «El puerto 3000 está ocupado» significa que ya hay un servidor abierto, quizá en otra terminal. Si el error habla de una sintaxis desconocida, comprueba tu versión con `node --version`: hace falta la 22.18 o una posterior.

### 4. Un error con más información

En `services/peticiones.ts`, añade la dirección de la API y la clase `ErrorApi` del apartado 3.3. Después escribe la función que crea el error a partir de una respuesta:

```ts
const URL_API: string = import.meta.env.VITE_URL_API ?? "http://localhost:3000/api";

export const crearErrorApi = async (respuesta: Response): Promise<ErrorApi> => {
  const mensaje = `El servidor ha respondido con el código ${respuesta.status}.`;

  /* TODO */
};
```

- Si el cuerpo es un JSON con `error`, lo usa como mensaje y conserva el código y los `campos`.
- Si no se puede leer o no trae mensaje, usa `mensaje`.
- **Devuelve** el error. No lo lanza: eso lo hará quien la llame.

### 5. Una función para todas las peticiones

Escribe `pedir()` como en el apartado 3.4 y simplifica `leerJson()`, que ahora recibe una **ruta**, como `/eventos`, y ya no comprueba `respuesta.ok`:

```ts
export const pedir = async (
  ruta: string,
  opciones: RequestInit = {}
): Promise<Response> => {
  /* TODO */
};

export const leerJson = async (
  ruta: string,
  signal?: AbortSignal
): Promise<unknown> => {
  /* TODO: usar pedir(), con la cabecera Accept y la señal */
};
```

A partir de ahora, `pedir()` es la única función que llama a `fetch()`. Si hiciste `leerJsonXhr()` en la A06.05, puedes borrarla.

### 6. Cambiar el origen de los datos

**Las direcciones.** Solo cambian en los servicios:

| Archivo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Antes { .table-content .table-bg-principal .table-cl-secundario } | Ahora { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `catalogo.ts` | `/datos/eventos.json` | `/eventos` |
| `catalogo.ts` | `/datos/resenas.json` | `/resenas` |
| `disponibilidad.ts` | `/datos/disponibilidad/4.json` | `/eventos/4/disponibilidad` |

La última fila solo afecta a quien haya hecho la A06.05. Borra después la carpeta `public/datos`: ya no la usa nadie.

**Los eventos guardados en el navegador.** En la A05.03 guardábamos los eventos en `localStorage` para no perder las altas. Ahora los guarda el servidor, y mantener una copia sería un problema: taparía los datos nuevos. Elimina:

1. En `App.vue`, la llamada a `recuperarEventos()`: se asigna directamente `catalogo.eventos`. También la llamada a `guardarEventos()` del alta.
2. En `almacenamiento.ts`, las dos funciones y su clave. Conserva `esEventoValido()`, que usa `catalogo.ts`.
3. En el navegador, la clave `festweb-eventos`, desde **Aplicación** › **Almacenamiento local**.

Los favoritos, la búsqueda y la cesta se quedan en el navegador: son de cada persona.

!!! nota "Las altas, por ahora, no se guardan"

    Hasta la próxima actividad, un evento nuevo desaparecerá al recargar. Es lo esperado: todavía no se lo enviamos al servidor.

### 7. Actualizar sin recargar

En `App.vue`, escribe la función que pide de nuevo los eventos:

```ts
const INTERVALO_REFRESCO = 30000;
const actualizacion = ref("");

async function refrescarCatalogo(): Promise<void> {
  /* TODO */
}
```

- Si `estadoCarga` no es `"listo"`, no hace nada. Tampoco lo modifica: durante la actualización se siguen viendo las tarjetas.
- Si va bien, sustituye los eventos y muestra en `actualizacion` el texto `Actualizado a las 10:30:00.`, con la hora de `new Date().toLocaleTimeString("es-ES")`.
- Si falla, conserva los eventos y muestra `No se han podido actualizar los datos. Se muestran los últimos recibidos.`

Para que se ejecute sola, prográmala al montar el componente y detenla al desmontarlo:

```ts
let temporizadorRefresco: number | undefined;

onMounted(() => {
  iniciarCatalogo();
  temporizadorRefresco = setInterval(refrescarCatalogo, INTERVALO_REFRESCO);
});

onUnmounted(() => clearInterval(temporizadorRefresco));
```

En la plantilla, encima del catálogo, añade el botón y el aviso:

```vue
<p class="barra-actualizacion">
  <button class="boton-consulta" type="button" @click="refrescarCatalogo">
    Actualizar
  </button>
  <span role="status">{{ actualizacion }}</span>
</p>
```

Si no hiciste la A06.05, añade en `main.css` el estilo del botón, que usaremos también en las próximas actividades:

```css
.boton-consulta {
  margin: 0.6rem 0.4rem 0 0;
  padding: 0.35rem 0.7rem;
  border: 1px solid #d9c3ad;
  border-radius: 999px;
  background-color: #ffffff;
  color: #7a3d10;
  font: inherit;
  font-size: 0.85rem;
  cursor: pointer;
}
```

### 8. Pruebas que debes realizar

Con `npm run dev` y `npm run api` en marcha, y el panel **Red** abierto:

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Abrir FestWeb | Ocho tarjetas. Dos peticiones a `localhost:3000`, con código 200. |
| Escribir algo en el buscador y pulsar **Actualizar** | Aparece la hora. El texto del buscador y las tarjetas filtradas siguen igual. |
| Ejecutar en la consola la orden que hay debajo de esta tabla y pulsar **Actualizar** | Jazz al Port pasa a costar 25,00 €, sin recargar. |
| Ejecutarla con otro precio y esperar medio minuto | El precio cambia solo. |
| En el panel del servidor, elegir el fallo **Siempre, con un 500** y pulsar **Actualizar** | Las tarjetas siguen a la vista y se avisa de que no se han podido actualizar. |
| Con ese fallo, recargar FestWeb | «El servidor ha tenido un problema.» y el botón **Reintentar**. |
| Quitar el fallo, elegir un retraso de 10 segundos y recargar | «La carga ha tardado demasiado.» Quita el retraso. |
| Detener el servidor con **Ctrl + C** y recargar | «No se ha podido conectar con el servidor.» Vuelve a arrancarlo. |
| `npm run type-check` | Termina sin errores. |

```js
await fetch("http://localhost:3000/api/eventos/4", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ precioEntrada: 25 }) });
```

Esta orden simula que otra persona cambia el precio. En la próxima actividad veremos cómo funciona. Al terminar, restaura los datos iniciales desde el panel del servidor.

Cuando todo funcione, finaliza la funcionalidad con Git Flow para integrarla en `develop`.

### 9. Resultado esperado

Al finalizar la actividad:

- Los eventos, las reseñas y la disponibilidad llegan de la API. `public/datos` ya no existe.
- `pedir()` es la única función que llama a `fetch()`, y la dirección de la API está escrita una sola vez.
- Los errores muestran la explicación del servidor.
- El catálogo se actualiza solo, sin parpadeos y sin perder el filtro.
- El informe y el archivo del proyecto están entregados en Aules.

### 10. Cierre de la actividad

Responde brevemente:

1. ¿Qué archivos has cambiado para pasar de los archivos JSON a la API? ¿Qué componentes no se han enterado?
2. ¿Por qué `refrescarCatalogo()` no modifica `estadoCarga`?
3. FestWeb está en el puerto 5173 y la API en el 3000. ¿Qué cabecera permite que el navegador entregue la respuesta? ¿Quién la envía?
4. ¿Qué diferencia hay entre recibir un 500 y que el servidor esté apagado? ¿Qué tipo de error llega en cada caso?
5. Si la actualización se hiciera cada segundo, ¿qué problema habría con mil personas conectadas?

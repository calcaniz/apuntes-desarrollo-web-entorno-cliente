---

title: A06.04 · Pedir, esperar y cancelar

---

## A06.04. Pedir, esperar y cancelar

Se acabó el servidor de mentira. En esta actividad los eventos y las reseñas saldrán del código y pasarán a archivos JSON, que FestWeb pedirá con `fetch()`. Además:

- Se podrá **cancelar** la carga.
- Si tarda demasiado, se abandonará sola.
- Analizaremos las peticiones en el panel **Red**.

Es la actividad de la **sesión 4** y pone en práctica los apartados 9, 10 y 11. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 4 · Objetos de la petición (apartados 9, 10 y 11) |
| Criterios | CE07-b, CE07-c, CE07-d |
| Duración | 2,5 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Vite, TypeScript, Git (Git Flow), DevTools (Red y Consola) y Laboratorio de peticiones |
| Punto de partida | Proyecto de la A06.03 y su archivo del proyecto |
| Resultado | Catálogo cargado con `fetch()`, con cancelación y límite de tiempo, y versión `v0.6.0` |
| Entrega | Informe PDF del laboratorio, archivo del proyecto y tabla del paso 10, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a06-04-peticiones` (rama `feature/a06-04-peticiones`). Confirma los cambios al terminar cada paso.

[Abrir el laboratorio en una pestaña nueva](../assets/up06/laboratorio-peticiones.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up06/laboratorio-peticiones.html"
        title="Laboratorio de peticiones: pedir, esperar y cancelar"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Objetos y mecanismos | Relacionar propiedades y métodos con su objeto y elegir un mecanismo en cada caso. |
| 2. XMLHttpRequest | Completar una petición con el objeto clásico. |
| 3. fetch | Escribir `leerJson()` y `cargarEventos()`. |
| 4. Cancelar | Hacer llegar la señal hasta la petición y ampliar `mensajeDeError()`. |
| 5. Integración | Añadir a `iniciarCatalogo()` la cancelación y el límite de tiempo, y ejecutar las pruebas del paso 9. |

En los bloques 4 y 5, los editores empiezan con **tu** código de la A06.03: solo tienes que modificarlo, igual que en el proyecto. El panel **Red simulada** muestra las peticiones y permite elegir entre varias situaciones: una red muy lenta, sin conexión o un fallo del servidor.

Cuando termines, descarga el PDF (`A06.04_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto, y súbelos a Aules.

### 3. Sacar los datos del código

Crea la carpeta `public/datos`. Para convertir los arrays en JSON sin copiarlos a mano, abre FestWeb con `npm run dev` y ejecuta en la consola estas dos líneas, **una detrás de otra**:

```js
const eventos = await import("/src/datos/eventosIniciales.ts");
```

```js
copy(JSON.stringify(eventos.eventosIniciales, null, 2));
```

`copy()` es una ayuda de la consola que lleva el texto al portapapeles. Pégalo en `public/datos/eventos.json`. Haz lo mismo con `resenasIniciales.ts` y guarda el resultado en `public/datos/resenas.json`.

Comprueba en el navegador que `http://localhost:5173/datos/eventos.json` muestra los eventos.

Al terminar el paso 5 ya nadie usará la carpeta `src/datos`. Bórrala entonces: si los mismos datos están en dos sitios, tarde o temprano dejarán de coincidir.

### 4. Una función para leer JSON

Crea `src/services/peticiones.ts`. Será el **único** módulo que llame a `fetch()`:

```ts
export const leerJson = async (
  url: string,
  signal?: AbortSignal
): Promise<unknown> => {
  /* TODO */
};
```

- Hace la petición con la cabecera `Accept: application/json` y la señal recibida.
- Si `respuesta.ok` es `false`, lanza un `Error` con el mensaje `El servidor ha respondido con el código 404.`, con el código que corresponda.
- Devuelve los datos convertidos con `json()`.

### 5. Cargar los eventos y las reseñas

En `services/catalogo.ts`, borra `simularPeticion()` y escribe las cargas reales. Las dos reciben una señal opcional y validan lo que llega:

```ts
export const cargarEventos = async (signal?: AbortSignal): Promise<IEvento[]> => {
  /* TODO: leer "/datos/eventos.json", comprobar que es un array
     y devolver solo los elementos válidos */
};
```

Si no llega un array, lanza un `Error` con el mensaje `Los eventos recibidos no tienen el formato esperado.` Para filtrar, importa `esEventoValido()` de `almacenamiento.ts`: las mismas reglas sirven para los datos guardados y para los recibidos.

`cargarResenas()` es igual, con `/datos/resenas.json` y su propio mensaje. Necesita un predicado de tipo `esResenaValida()` que compruebe las cinco propiedades de `IResena`. Escríbelo en `catalogo.ts`, siguiendo el modelo de `esEventoValido()`.

### 6. Pasar la señal

Añade el parámetro `signal` a `cargarCatalogo()` y pásalo a las dos cargas. Con una sola señal se podrán cancelar las dos peticiones.

### 7. Mensajes comprensibles

`fetch()` introduce errores con mensajes en inglés y pensados para quien programa. Amplía `mensajeDeError()`:

| Error { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Cómo se reconoce { .table-content .table-bg-principal .table-cl-secundario } | Mensaje { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Petición cancelada | `error.name === "AbortError"` | `La carga se ha cancelado.` |
| Sin conexión | `error instanceof TypeError` | `No se ha podido conectar con el servidor.` |
| Cualquier otro `Error` | `error instanceof Error` | Su `message`. |
| Otro valor | — | `Se ha producido un error desconocido.` |

El orden importa: un `TypeError` también es un `Error`.

### 8. Cancelar y limitar el tiempo

**El componente.** Añade a `EstadoCarga.vue` un evento `cancelar` y, junto al aviso de carga, un botón **Cancelar** que lo emita. Como ahora hay dos elementos, agrúpalos con `<template v-if="props.estado === 'cargando'">`.

**`App.vue`.** Guarda el controlador de la carga en una variable, para que el botón pueda usarlo:

```ts
const LIMITE_CARGA = 8000;
let controlCarga: AbortController | null = null;

function cancelarCarga(): void {
  controlCarga?.abort();
}
```

Modifica `iniciarCatalogo()` para que, en cada llamada:

1. Cree un `AbortController`, lo guarde en `controlCarga` y pase su señal a `cargarCatalogo()`.
2. Programe un temporizador que, a los `LIMITE_CARGA` milisegundos, aborte con el motivo `new Error("La carga ha tardado demasiado.")`.
3. En un bloque `finally`, anule ese temporizador.

Conecta en la plantilla `@cancelar="cancelarCarga"`.

### 9. Pruebas que debes realizar

Abre el panel **Red** con el filtro **Fetch/XHR** y la casilla **Inhabilitar caché** activada. Antes de empezar, elimina la clave `festweb-eventos` en **Aplicación** › **Almacenamiento local**, si existe: si no, FestWeb mostrará los eventos guardados en lugar de los del archivo.

!!! tip "Con 3G, la página tarda en abrirse"

    En desarrollo, Vite envía cada módulo por separado y la limitación también les afecta. Ten paciencia o haz esas pruebas sobre la versión compilada, con `npm run build` y `npm run preview`.

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Abrir la página | Dos peticiones, `eventos.json` y `resenas.json`, con código 200. Ocho tarjetas. |
| Cambiar un precio en `eventos.json` y recargar | La tarjeta muestra el precio nuevo, sin haber tocado el código. |
| Elegir **3G**, recargar y pulsar **Cancelar** | «La carga se ha cancelado.» Las peticiones aparecen como canceladas. |
| Pulsar **Reintentar** | Dos peticiones nuevas y las ocho tarjetas. |
| Cambiar el nombre a `resenas.json` y recargar | Las tarjetas se ven con «Sin reseñas». La petición tiene código 404. Recupera el nombre. |
| Cambiar el nombre a `eventos.json` y recargar | «El servidor ha respondido con el código 404.» Recupera el nombre. |
| Escribir `{}` como contenido de `eventos.json` y recargar | «Los eventos recibidos no tienen el formato esperado.» Recupera el contenido. |
| Poner `LIMITE_CARGA` a 1, elegir **3G** y recargar | «La carga ha tardado demasiado.» Recupera el valor. |
| Con la página abierta y un error a la vista, detener `npm run dev` y pulsar **Reintentar** | «No se ha podido conectar con el servidor.» |
| `npm run type-check` | Termina sin errores. |

### 10. Analizar una petición

Con la carga normal, pulsa sobre `eventos.json` en el panel **Red** y completa la tabla. La entregarás con el informe:

| Dato { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Dónde se encuentra { .table-content .table-bg-principal .table-cl-secundario } | Valor { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Dirección completa | Encabezados | |
| Método | Encabezados | |
| Código de estado | Encabezados | |
| Cabecera `Accept` de la petición | Encabezados de solicitud | |
| Cabecera `Content-Type` de la respuesta | Encabezados de respuesta | |
| Tamaño | Columna **Tamaño** | |
| Duración con **3G** | Columna **Hora** o pestaña **Tiempo** | |
| Línea del código que ha hecho la petición | Iniciador | |

Para cada dato que también se pueda obtener **desde el código** con el objeto `Response`, escribe al lado con qué propiedad o método.

### 11. Publicar la versión

Finaliza la funcionalidad para integrarla en `develop`. Después, inicia con Git Flow la versión `up06` (rama `release/up06`), comprueba que `npm run build` termina sin errores y que la aplicación funciona con `npm run preview`, y finalízala con la etiqueta `v0.6.0`.

### 12. Resultado esperado

Al finalizar la actividad:

- `services/peticiones.ts` es el único módulo que usa `fetch()`.
- Los datos están en `public/datos`, la carpeta `src/datos` ya no existe y lo que se recibe se valida.
- La carga se puede cancelar y tiene un límite de tiempo.
- Cada fallo tiene un mensaje comprensible y se puede reintentar.
- `main` tiene la versión `v0.6.0` etiquetada.
- El informe, el archivo del proyecto y la tabla del paso 10 están entregados en Aules.

### 13. Cierre de la actividad

Responde brevemente:

1. ¿Por qué hay que comprobar `respuesta.ok` si `fetch()` ya está dentro de un `try`?
2. ¿Qué archivos has cambiado para pasar del servidor de mentira al de verdad? ¿Qué parte de `App.vue` habría seguido igual si no hubieras añadido la cancelación?
3. ¿Por qué se crea un `AbortController` nuevo en cada llamada a `iniciarCatalogo()`?
4. Indica dos diferencias entre la petición con `XMLHttpRequest` del laboratorio y la de `leerJson()`.
5. Si alguien da de alta un evento, deja de ver los cambios que se hagan después en `eventos.json`. ¿Por qué? (Pista: `recuperarEventos()`.) En la UP07 lo resolveremos.

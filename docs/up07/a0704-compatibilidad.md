---

title: A07.04 · FestWeb en cualquier navegador

---

## A07.04. FestWeb en cualquier navegador

FestWeb funciona en tu ordenador, con tu navegador y con una buena conexión. En esta actividad la prepararás para el resto del mundo:

- Se recuperará sola de los fallos pasajeros.
- Mostrará los mismos mensajes en todos los navegadores.
- Permitirá compartir un evento, con lo que ofrezca cada uno.
- La comprobarás en los tres motores y dejarás constancia del resultado.

Es la actividad de la **sesión 4** y pone en práctica los apartados 8 y 9. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 4 · Todos los navegadores (apartados 8 y 9) |
| Criterios | CE07-g |
| Duración | 3 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Vite, TypeScript, Node.js, Git (Git Flow), Chrome, Firefox, Safari (si tienes acceso) y Laboratorio de compatibilidad |
| Punto de partida | Proyecto de la A07.03 y su archivo del proyecto |
| Resultado | Reintentos, compartir con alternativas, matriz de pruebas y versión `v0.7.0` |
| Entrega | Informe PDF del laboratorio, archivo del proyecto y matriz del paso 6, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a07-04-navegadores` (rama `feature/a07-04-navegadores`). Confirma los cambios al terminar cada paso.

[Abrir el laboratorio en una pestaña nueva](../assets/up07/laboratorio-compatibilidad.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up07/laboratorio-compatibilidad.html"
        title="Laboratorio de compatibilidad: FestWeb en cualquier navegador"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 0. Punto de partida | Continuar desde tu A07.03, cargar el archivo del proyecto o usar la versión del profesorado. |
| 1. Navegadores | Responder sobre motores y compatibilidad, y decidir qué peticiones se repiten. |
| 2. Reintentos | Escribir `pedirConReintentos()`. |
| 3. Compatibilidad | Revisar `mensajeDeError()` y escribir `compartirEvento()`. |
| 4. Integración | Ejecutar las pruebas del paso 7. |

Cuando termines, descarga el PDF (`A07.04_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto, y súbelos a Aules.

### 3. Reintentar las lecturas

En `services/peticiones.ts`, escribe la función del apartado 9.2. Usa `esperar()`, de `utils/tiempo.ts`:

```ts
export const pedirConReintentos = async (
  ruta: string,
  opciones: RequestInit = {},
  intentos = 3
): Promise<Response> => {
  /* TODO */
};
```

- Hace como máximo `intentos` peticiones.
- Solo repite si el fallo es temporal: un `TypeError` o un `ErrorApi` con código 500 o superior.
- Espera 500 ms antes del segundo intento, y el doble cada vez.

En `leerJson()`, sustituye `pedir()` por `pedirConReintentos()`. Haz lo mismo en `cargarPrograma()` y en `pedirCsv()`, que también son lecturas. **No** lo hagas en `enviarJson()` ni en `subirCartel()`.

### 4. Mensajes iguales en todos los navegadores

Actualiza `mensajeDeError()`, en `utils/errores.ts`:

| Error { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Mensaje { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `error.name === "AbortError"` | `La operación se ha cancelado.` Ya no siempre es una carga. |
| `TypeError`, y `navigator.onLine` es `false` | `No tienes conexión a Internet.` |
| `TypeError`, en otro caso | `No se ha podido conectar con el servidor.` |
| El resto | Como hasta ahora. |

Ninguna condición puede usar el **texto** del error (apartado 8.5). Busca en todo el proyecto `error.message ===` e `includes(` para comprobar que no queda ninguna.

Además, haz que el catálogo se actualice solo al recuperar la conexión, con el evento `online` de la ventana (apartado 9.3). Quita el escuchador al desmontar el componente.

### 5. Compartir un evento

Crea `src/utils/compartir.ts`:

```ts
export const compartirEvento = async (
  evento: IEvento,
  url: string
): Promise<string> => {
  const texto = generarEtiqueta(evento);

  /* TODO */
};
```

`generarEtiqueta()` es la función de `utils/formato.ts` que escribiste en la A05.01. La función devuelve el mensaje que se mostrará:

| El navegador tiene… { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué hace { .table-content .table-bg-principal .table-cl-secundario } | Devuelve { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Menú para compartir | Con `navigator.share()`, lo abre, con `title`, `text` y `url`. | `Evento compartido.` |
| Solo portapapeles | Con `navigator.clipboard`, copia el texto y la dirección, separados por un espacio. | `Enlace copiado.` |
| Ninguno de los dos | Nada más. | `Copia este enlace: ` y la dirección. |

Añade a la tarjeta un botón **Compartir** que emita `compartir`, reenvíalo desde `CatalogoEventos.vue` y, en `App.vue`, muestra el resultado en `mensaje`. La dirección es `window.location.href`. Captura los errores: si la persona cierra el menú sin compartir, se rechaza con un `AbortError`.

### 6. Probar en tres motores

Genera la versión final y ábrela, con el servidor también en marcha:

```bash
npm run build
npm run preview
```

Abre la dirección que aparece, `http://localhost:4173`, en **Chrome o Edge**, en **Firefox** y, si puedes, en **Safari**. Completa esta matriz con lo que observes. Si el resultado es distinto, descríbelo en lugar de poner solo ✔ o ✖:

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Chrome { .table-content .table-bg-principal .table-cl-secundario } | Firefox { .table-content .table-bg-principal .table-cl-secundario } | Safari { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| Carga del catálogo | | | |
| Alta de un evento | | | |
| Aspecto del campo de fecha | | | |
| Publicar y borrar una reseña | | | |
| Cambiar un cartel | | | |
| Ver un programa | | | |
| Descargar el CSV | | | |
| Servidor apagado: texto del mensaje | | | |
| Compartir un evento | | | |

Debajo, indica la versión de cada navegador y el sistema operativo. Si no has podido probar alguno, escribe «no probado» y el motivo.

Si encuentras una diferencia que impida usar una función, corrígela y repite la prueba **en todos** los navegadores.

### 7. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Elegir en el servidor **Solo las dos próximas peticiones, con un 503** y recargar | El catálogo aparece, un poco más tarde y sin mensajes de error. En el panel **Red** se ven los fallos y los reintentos. |
| Elegir **Siempre, con un 500** y recargar | Tres peticiones de `eventos`, cada vez más separadas. Después, «El servidor ha tenido un problema.» |
| Con ese fallo, dar de alta un evento | **Una** sola petición `POST`. Quita el fallo. |
| Pedir en la consola `/api/eventos/99`, con `fetch()` | Código 404. Es un error que no se reintentaría. |
| Elegir **Sin conexión** en el panel **Red** y pulsar **Programa** | «No tienes conexión a Internet.» |
| Con un aviso de que no se han podido actualizar los datos, volver a conectar | El catálogo se actualiza solo. |
| Pulsar **Compartir** en dos navegadores | En cada uno, lo que permita: el menú o «Enlace copiado.» |
| `npm run type-check` | Termina sin errores. |

### 8. Publicar la versión

Finaliza la funcionalidad para integrarla en `develop`. Después, inicia con Git Flow la versión `up07` (rama `release/up07`), comprueba que `npm run build` termina sin errores y que la aplicación funciona con `npm run preview`, y finalízala con la etiqueta `v0.7.0`.

### 9. Resultado esperado

Al finalizar la actividad:

- Las lecturas se reintentan y los envíos no.
- Los mensajes no dependen del texto que escribe cada navegador.
- Compartir funciona en todos, con lo que cada uno ofrece.
- La matriz está completa, con las versiones probadas.
- `main` tiene la versión `v0.7.0` etiquetada.
- El informe, el archivo del proyecto y la matriz están entregados en Aules.

### 10. Cierre de la actividad

Responde brevemente:

1. ¿Por qué `enviarJson()` no usa `pedirConReintentos()`? Pon un ejemplo de lo que podría ocurrir.
2. En la primera prueba del paso 7 fallan dos peticiones. ¿Cuántas hay en total y cuánto se ha retrasado la carga?
3. ¿Qué filas de tu matriz tienen resultados distintos y, aun así, correctos?
4. ¿Por qué `compartirEvento()` comprueba `navigator.share` y no el nombre del navegador?
5. Las pruebas de la matriz se hacen con `npm run preview` y no con `npm run dev`. ¿Por qué?

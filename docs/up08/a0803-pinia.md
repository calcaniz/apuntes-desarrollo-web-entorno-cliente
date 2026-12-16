---

title: A08.03 · Un estado para toda la aplicación

---

## A08.03. Un estado para toda la aplicación

Al dividir FestWeb en vistas, cada una guarda sus datos y los pierde al salir. El catálogo se vuelve a pedir en cada visita, la ficha no sabe si un evento es favorito y la cabecera no puede contar nada. En esta actividad llevarás el estado compartido a tres *stores* de Pinia:

| Store { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Contiene { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `favoritos` | Los eventos marcados y cuántos son. |
| `catalogo` | Los eventos, las reseñas y el estado de la carga. |
| `cesta` | Las entradas elegidas, si hiciste la A05.05. |

Es la actividad de la **sesión 3** y pone en práctica los apartados 7 y 8. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 3 · Estado compartido (apartados 7 y 8) |
| Criterios | CE06-h |
| Duración | 4 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Pinia, Vue Router, TypeScript, Node.js, Git (Git Flow), Vue DevTools y Laboratorio de Pinia |
| Punto de partida | Proyecto de la A08.02 y su archivo del proyecto |
| Resultado | Estado compartido entre vistas, sin peticiones repetidas |
| Entrega | Informe PDF del laboratorio y archivo del proyecto, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a08-03-stores` (rama `feature/a08-03-stores`) e instala Pinia:

```bash
npm install pinia
```

[Abrir el laboratorio en una pestaña nueva](../assets/up08/laboratorio-pinia.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up08/laboratorio-pinia.html"
        title="Laboratorio de Pinia: un estado para toda la aplicación"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 0. Punto de partida | Continuar desde tu A08.02, cargar el archivo del proyecto o usar la versión del profesorado. |
| 1. ¿Dónde vive cada dato? | Decidir entre componente, store, dirección y servidor. |
| 2. Los stores | Escribir los stores de los favoritos y del catálogo. |
| 3. Usar los stores | Completar `App.vue` y `CatalogoView.vue`. |
| 4. Integración | Ejecutar las pruebas de la aplicación. |

Fíjate en el panel **Red simulada**: al terminar, cambiar de vista no debe añadir ninguna petición de eventos.

Cuando termines, descarga el PDF (`A08.03_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto, y súbelos a Aules.

### 3. Los favoritos

En `main.ts`, activa Pinia **antes** que el enrutador:

```ts
createApp(App).use(createPinia()).use(router).mount("#app");
```

Crea `src/stores/favoritos.ts`:

```ts
export const useFavoritosStore = defineStore("favoritos", () => {
  const ids = ref<number[]>(recuperarFavoritos());

  /* TODO: total, esFavorito(id) y alternar(id) */

  /* TODO: guardar los ids cada vez que cambien */

  return { ids, total, esFavorito, alternar };
});
```

Úsalo en tres sitios:

1. **La cabecera.** `App.vue` muestra cuántos favoritos hay, junto al menú.
2. **El catálogo.** `CatalogoView.vue` deja de tener su propia lista de favoritos.
3. **La ficha.** `EventoView.vue` muestra un botón para marcar y desmarcar el evento.

Comprueba que los tres cambian a la vez y que ningún componente llama ya a `guardarFavoritos()`.

### 4. El catálogo

Crea `src/stores/catalogo.ts` a partir de los apartados 8.3 a 8.5:

| Comparte { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué es { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `eventos`, `resenas` | Los datos. |
| `estado`, `mensaje`, `cargar`, `cancelar` | Los de `usePeticion()`. |
| `iniciar()` | Carga los datos solo la primera vez. |
| `refrescar()`, `actualizacion` | Los de la UP07, sin cambios: solo se mueven aquí. |
| `buscarEvento(id)` | El evento, o `undefined`. |
| `resenasDe(eventoId)` | Las reseñas de un evento. |
| `agregar(evento)` | Añade un evento que ha devuelto el servidor. |
| `sustituir(evento)` | Cambia un evento por su versión nueva. |
| `publicarResena(datos)` | La crea en el servidor y la añade. |
| `borrarResena(id)` | Borrado optimista. Si falla, deshace y lanza el error. |

`App.vue` inicia la carga y la actualización periódica en `onMounted()`. Detén el temporizador en `onUnmounted()` y mueve aquí el evento `online`.

### 5. Las vistas, sin datos propios

**`CatalogoView.vue`** lee `eventos`, `estado` y `mensaje` con `storeToRefs()`. Conserva lo que es solo suyo: la búsqueda y sus filtros.

**`EventoView.vue`** ya no pide el evento. Lo **busca** en el store:

```ts
const evento = computed(() => catalogo.buscarEvento(props.id));
```

Hay que distinguir dos casos. Si el catálogo todavía no ha llegado, muestra `<EstadoCarga>`. Si ha llegado y `evento` es `undefined`, muestra `<NoEncontradaView />`.

**Las reseñas** pasan de la tarjeta a la ficha, con `PanelResenas`. La vista recoge los errores del store y los muestra en `aviso`.

**`AltaView.vue`** añade el evento al store antes de abrir su ficha.

### 6. La cesta, en su página

Si tienes la cesta de la A05.05, crea `src/stores/cesta.ts`:

```ts
export const useCestaStore = defineStore("cesta", () => {
  const cesta = ref(/* TODO: la cesta guardada */) as Ref<Cesta>;

  /* TODO: guardarla cada vez que cambie. Recuerda que cambia por dentro */

  return { cesta };
});
```

Mueve la cesta, y las reservas si las tienes, a `src/views/CestaView.vue`, con la ruta `/cesta`. Añade el enlace al menú, con el número de entradas. El catálogo solo conserva el botón para añadir.

!!! nota "¿Por qué `as Ref<Cesta>`?"

    `ref()` transforma el tipo de los objetos que guarda y, al hacerlo con una clase que tiene miembros privados, TypeScript deja de reconocerla como `Cesta`. La conversión le indica que sigue siéndolo.

### 7. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Marcar un favorito en el catálogo | Cambia el contador de la cabecera. |
| Abrir la ficha de ese evento y desmarcarlo | El contador baja. Al volver, la tarjeta no está marcada. |
| Recargar | Los favoritos se conservan. |
| Con **Red** abierto: catálogo, ficha, catálogo, otra ficha | Los eventos se piden una vez, sin contar la actualización periódica. |
| Abrir `/eventos/4` en una pestaña nueva | Se ve la ficha: el catálogo se ha cargado aunque no se haya visitado. |
| Abrir `/eventos/999` | El aviso de que no existe, sin verse antes de tiempo mientras carga. |
| Dar de alta un evento y volver al catálogo | Aparece, sin pedir otra vez la lista. |
| Publicar una reseña en la ficha y volver al catálogo | Ha cambiado la valoración de la tarjeta. |
| Con el fallo **Siempre, con un 500**, borrar una reseña | Desaparece, vuelve y se lee el motivo. |
| Cambiar los `ids` en Vue DevTools | Cambian la cabecera y la vista. |
| `npm run type-check` | Termina sin errores. |

### 8. Resultado esperado

Al finalizar la actividad:

- Los favoritos, el catálogo y la cesta están en sus stores, y cada dato en uno solo.
- Las vistas no piden ni guardan datos compartidos.
- Cambiar de vista no repite peticiones.
- Los stores gestionan los datos y las vistas, los mensajes.
- El informe y el archivo del proyecto están entregados en Aules.

Finaliza la funcionalidad con Git Flow para integrarla en `develop`.

### 9. Cierre de la actividad

Responde brevemente:

1. ¿Por qué la búsqueda se queda en `CatalogoView` y los favoritos no?
2. ¿Qué vista inicia la carga del catálogo? ¿Qué pasaría si lo hiciera `CatalogoView`?
3. `borrarResena()` captura el error y lo vuelve a lanzar. ¿Para qué lo captura entonces?
4. ¿Dónde has usado `storeToRefs()` y dónde no hacía falta?

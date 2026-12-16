---

title: UP08 · Desarrollo de componentes con Vue · Parámetros y navegación

---

### 6.1. Una ruta para muchos eventos

No podemos escribir una ruta por evento. En su lugar, una parte de la dirección es un **parámetro**, que se indica con dos puntos:

```ts
{
  path: "/eventos/:id(\\d+)",
  name: "evento",
  component: () => import("../views/EventoView.vue"),
  props: (ruta) => ({ id: Number(ruta.params.id) }),
}
```

| Dirección { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | ¿Coincide? { .table-content .table-bg-principal .table-cl-secundario } | `ruta.params.id` { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `/eventos/4` | Sí | `"4"` |
| `/eventos/abc` | No: el patrón `\d+` solo admite cifras | |
| `/eventos` | No: falta el parámetro | |

Un parámetro **siempre es texto**. La función `props` lo convierte y lo entrega a la vista como una propiedad, de modo que `EventoView` recibe un número y no necesita saber que viene de una dirección:

```ts
const props = defineProps<{ id: number }>();
```

Con `props: true` se entregan los parámetros tal cual. Es más corto, pero `id` sería un texto, y `evento.id === props.id` daría siempre `false`.

### 6.2. Parámetro o consulta

Una dirección puede llevar datos en dos sitios:

```text
/eventos/4                              parámetro: qué se ve
/?categoria=Teatro&orden=precio-asc     consulta: cómo se ve
```

| Pregunta { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Parámetro { .table-content .table-bg-principal .table-cl-secundario } | Consulta { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| ¿Identifica lo que se ve? | Sí | No |
| ¿Se puede omitir? | No | Sí |
| Ejemplos | Un evento, una persona | Filtros, orden, página |

No todo tiene que estar en la dirección. La prueba es sencilla: **si envías el enlace, ¿debería verlo igual la otra persona?** Un filtro, quizá sí. Un menú abierto, no.

### 6.3. Cuando cambia la dirección y no la vista

De `/eventos/1` a `/eventos/4` cambia el parámetro, pero la vista es la misma. Vue **reutiliza el componente**: le envía el nuevo `id`, pero no lo desmonta ni lo vuelve a montar. Si los datos se piden en `onMounted()`, se seguirá viendo el evento 1.

Hay que observar la propiedad:

```ts
const { datos: evento, estado, mensaje, cargar } = usePeticion((signal) =>
  cargarEvento(props.id, signal)
);

watch(() => props.id, cargar, { immediate: true });
```

Con `immediate`, la función se ejecuta también la primera vez, así que `onMounted()` sobra. Es un error difícil de ver, porque al entrar desde el catálogo todo funciona.

### 6.4. Navegar desde el código

Después de dar de alta un evento queremos ir a su ficha. Aquí no hay enlace que pulsar: navega el programa.

```ts
const router = useRouter();

function alCrear(evento: IEvento): void {
  router.push({ name: "evento", params: { id: evento.id } });
}
```

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué hace { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `router.push()` | Va a otra dirección. **Atrás** vuelve a la anterior. |
| `router.replace()` | Igual, pero sustituye la entrada del historial. |
| `router.back()` | Como el botón **Atrás**. |

No confundas `useRouter()`, que es el enrutador y sirve para **navegar**, con `useRoute()`, que describe la **dirección actual**. Los dos se llaman en `<script setup>`, fuera de las funciones, como cualquier composable.

### 6.5. Direcciones que no existen

Alguien puede escribir mal la dirección o seguir un enlace antiguo. La última ruta de la tabla recoge todo lo que no ha coincidido con las demás:

```ts
{ path: "/:ruta(.*)*", name: "no-encontrada", component: () => import("../views/NoEncontradaView.vue") }
```

Hay un segundo caso: `/eventos/999` tiene la forma correcta, pero ese evento no existe. Eso no lo puede saber la tabla de rutas. Lo descubre la vista cuando el servidor responde con un 404. En los dos casos, la página debe explicar lo que pasa y ofrecer una salida, como un enlace al catálogo.

### 6.6. Los detalles que dan calidad

Al cambiar de vista sin recargar, el navegador deja de hacer algunas cosas por nosotros:

**El título.** Es lo que aparece en la pestaña, en el historial y en los marcadores. Cada ruta guarda el suyo en `meta` y se actualiza después de cada navegación:

```ts
router.afterEach((destino) => {
  document.title = `${destino.meta.titulo ?? "Inicio"} · FestWeb`;
});
```

Para que TypeScript conozca `meta.titulo`, se amplía el tipo en el mismo archivo:

```ts
declare module "vue-router" {
  interface RouteMeta {
    titulo?: string;
  }
}
```

**La posición.** Sin recarga, la vista nueva aparecería a la misma altura. `scrollBehavior` la coloca arriba, o donde estaba si se vuelve con **Atrás**:

```ts
scrollBehavior: (_destino, _origen, guardada) => guardada ?? { top: 0 },
```

**El encabezado.** Cada vista necesita su propio `<h1>`. Antes había uno para toda la página.

!!! nota "Permisos"

    `router.beforeEach()` se ejecuta antes de cada navegación y puede impedirla, por ejemplo si hace falta identificarse. Protege la **pantalla**, no los datos: quien conozca la API puede pedirlos igualmente. El permiso de verdad lo comprueba el servidor.

!!! example "Práctica guiada · La misma vista, otro evento"

    Cuando termines el paso 5 de la A08.02:

    1. Entra en `/eventos/1`. Escribe a mano `/eventos/4` en la barra de direcciones. ¿Se ha recargado la aplicación?
    2. Ahora prueba sin recargar: añade de forma temporal a la ficha un enlace al evento siguiente, `:to="{ name: 'evento', params: { id: props.id + 1 } }"`. Púlsalo.
    3. Sustituye `watch` por `onMounted(cargar)` y repite. ¿Qué cambia en la dirección? ¿Y en la página?
    4. Prueba `/eventos/abc` y `/eventos/999`. ¿Qué componente muestra el aviso en cada caso?
    5. Deshaz los cambios temporales.

---

### Resumen de la sesión 2

- En una aplicación de una sola página, el navegador carga un documento y la aplicación gestiona las direcciones.
- La tabla de rutas relaciona cada `path` con su vista. `<RouterView>` indica dónde se muestra.
- `<RouterLink>` genera un enlace real que no recarga la página. Con el nombre de la ruta no depende de la dirección.
- `() => import(…)` descarga el código de una vista la primera vez que se visita.
- Un parámetro identifica lo que se ve y siempre es texto. La consulta matiza cómo se ve.
- Al cambiar solo el parámetro, Vue reutiliza el componente: hay que observarlo con `watch`.
- `useRouter()` navega y `useRoute()` describe la dirección actual.
- Hay que resolver las direcciones desconocidas, el título, la posición y el `<h1>` de cada vista.

### Autoevaluación de la sesión 2

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Por qué se pierden los filtros del buscador si un enlace interno usa `<a href>`?"

    Porque el navegador pide otro documento y la aplicación empieza de cero. Lo que estaba en memoria desaparece (apartado 5.5).

??? question "2. ¿Qué ventaja tiene enlazar por el nombre de la ruta, `{ name: 'alta' }`, frente a escribir `/alta`?"

    Si cambia la dirección en la tabla de rutas, el enlace sigue funcionando (apartado 5.5).

??? question "3. `evento.id === ruta.params.id` da siempre `false`. ¿Por qué?"

    El parámetro es un texto y `evento.id`, un número. Hay que convertirlo con `Number()` (apartado 6.1).

??? question "4. ¿Pondrías el evento que se ve en la consulta, como `/evento?id=4`?"

    Es posible, pero el parámetro es más adecuado: identifica lo que se ve y no se puede omitir (apartado 6.2).

??? question "5. La dirección cambia de `/eventos/1` a `/eventos/4` y la ficha no. ¿Qué falta?"

    Observar `props.id` con `watch`. Vue reutiliza la vista y `onMounted()` no se repite (apartado 6.3).

??? question "6. ¿Cuándo usarías `replace()` en lugar de `push()`?"

    Cuando no tiene sentido volver a la página anterior, por ejemplo al redirigir desde una dirección antigua (apartado 6.4).

??? question "7. ¿Por qué `/eventos/999` no lo resuelve la ruta `no-encontrada`?"

    Porque su forma es correcta y coincide con la ruta `evento`. Que no exista solo lo sabe el servidor (apartado 6.5).

??? question "8. La aplicación publicada funciona, pero al recargar una ficha aparece un 404. ¿Dónde se arregla?"

    En el servidor: debe devolver `index.html` cuando no encuentra el archivo (apartado 5.6).

!!! salto-pagina-pdf ""

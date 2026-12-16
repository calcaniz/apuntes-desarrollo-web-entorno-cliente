---

title: A08.02 · Una dirección para cada vista

---

## A08.02. Una dirección para cada vista

Intenta enviar a alguien el enlace de un concierto de FestWeb: no existe. En esta actividad dividirás la aplicación en vistas, cada una con su dirección:

| Dirección { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Vista { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `/` | El catálogo, con el buscador. |
| `/eventos/4` | La ficha de un evento. |
| `/alta` | El formulario para añadir un evento. |
| Cualquier otra | Un aviso de que la página no existe. |

Es la actividad de la **sesión 2** y pone en práctica los apartados 5 y 6. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 2 · Vistas y direcciones (apartados 5 y 6) |
| Criterios | CE06-h |
| Duración | 4 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Vue Router, Vite, TypeScript, Node.js, Git (Git Flow), DevTools (Red) y Laboratorio de rutas |
| Punto de partida | Proyecto de la A08.01 y su archivo del proyecto |
| Resultado | Cuatro vistas con su dirección, enlazadas sin recargar |
| Entrega | Informe PDF del laboratorio y archivo del proyecto, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a08-02-rutas` (rama `feature/a08-02-rutas`) e instala el enrutador:

```bash
npm install vue-router
```

[Abrir el laboratorio en una pestaña nueva](../assets/up08/laboratorio-rutas.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up08/laboratorio-rutas.html"
        title="Laboratorio de rutas: una dirección para cada vista"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 0. Punto de partida | Continuar desde tu A08.01, cargar el archivo del proyecto o usar la versión del profesorado. |
| 1. Direcciones | Decidir qué va en la dirección y responder sobre la navegación. |
| 2. Las rutas | Escribir la tabla de rutas. |
| 3. Vistas y navegación | Completar la tarjeta, la ficha, el alta y el título de la página. |
| 4. Integración | Ejecutar las pruebas de la aplicación. |

El laboratorio tiene su propia **barra de direcciones**, debajo de la página: escribe una y pulsa **Ir**, o usa las flechas.

Cuando termines, descarga el PDF (`A08.02_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto, y súbelos a Aules.

### 3. La tabla de rutas

Crea `src/router/index.ts`, con los apartados 5.2, 6.1, 6.5 y 6.6 delante:

```ts
import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";

import CatalogoView from "../views/CatalogoView.vue";

declare module "vue-router" {
  interface RouteMeta {
    titulo?: string;
  }
}

export const rutas: RouteRecordRaw[] = [
  { path: "/", name: "catalogo", component: CatalogoView, meta: { titulo: "Próximos eventos" } },
  /* TODO: evento, alta y no-encontrada, con carga diferida */
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: rutas,
  scrollBehavior: (_destino, _origen, guardada) => guardada ?? { top: 0 },
});

/* TODO: el título de la página, después de cada navegación */
```

Actívalo en `main.ts`, con `.use(router)` antes de `.mount()`. Todavía no funcionará: faltan las vistas.

### 4. Repartir `App.vue`

Es el paso más largo. Hazlo en este orden y comprueba la página después de cada uno:

**1. El catálogo.** Crea `src/views/CatalogoView.vue` y **mueve** a ella casi todo `App.vue`: el catálogo, el buscador, la carga, la actualización periódica, los favoritos y, si las tienes, la cesta y las reservas. Corrige las rutas de los `import`, que ahora empiezan por `../`. Cambia el título principal por un `<h1>`.

**2. El marco.** `App.vue` se queda con lo que se ve siempre:

```vue
<template>
  <header class="cabecera">
    <RouterLink class="marca" :to="{ name: 'catalogo' }">FestWeb</RouterLink>

    <nav class="navegacion" aria-label="Navegación principal">
      <RouterLink :to="{ name: 'catalogo' }">Eventos</RouterLink>
      <!-- TODO: Añadir un evento -->
    </nav>
  </header>

  <main>
    <RouterView />
  </main>

  <footer class="pie-pagina">
    <p>FestWeb · Desarrollo Web en Entorno Cliente</p>
  </footer>
</template>
```

Conserva tu logotipo dentro del primer enlace. En `main.css`, da estilo al enlace de la página actual con `.navegacion a[aria-current="page"]`.

**3. El formulario.** Mueve el formulario de alta y su lógica a `src/components/FormularioEvento.vue`, que emite `creado` con el evento que devuelve el servidor. La vista, `src/views/AltaView.vue`, muestra el formulario y, al recibir el aviso, abre la ficha del evento nuevo.

**4. La página que no existe.** `src/views/NoEncontradaView.vue`: un `<h1>`, una explicación y un enlace al catálogo. No necesita `<script>`.

### 5. La ficha de un evento

Crea `src/views/EventoView.vue`. Recibe el `id` y pide ese evento:

```ts
const props = defineProps<{ id: number }>();

const { datos: evento, estado, mensaje, cargar } = usePeticion((signal) =>
  cargarEvento(props.id, signal)
);

/* TODO: cargar ahora y cada vez que cambie el id */
```

Escribe `cargarEvento()` en `services/catalogo.ts`: pide `/eventos/4` con `leerJson()` y comprueba la respuesta con `esEventoValido()`.

La ficha muestra el nombre, en un `<h1>`, la fecha, la localidad, el precio, las entradas y el cartel, además de un enlace para volver. Debajo, los botones que hasta ahora estaban en la tarjeta: **Programa**, **Consultar entradas**, **Compartir** y **Cambiar cartel**. Cada uno necesita mucho menos código que antes, porque ya no hay que averiguar de qué evento se trata:

```vue
<PanelPrograma v-if="panel === 'programa'" :evento="evento" @cerrar="panel = null" />
```

Al cambiar el cartel, el servidor devuelve el evento actualizado: asígnalo a `evento.value`.

!!! nota "Las reseñas, en la próxima actividad"

    La ficha necesita las reseñas de un evento y el catálogo las de todos, para calcular la valoración. Es un dato compartido. Deja por ahora el botón **Reseñas** en la tarjeta; lo moverás en la A08.03.

### 6. La tarjeta, más simple

En `EventoCard.vue`, el nombre del evento pasa a ser un enlace a su ficha:

```vue
<h3 class="evento__titulo">
  <RouterLink :to="{ name: 'evento', params: { id: props.evento.id } }">
    {{ props.evento.nombre }}
  </RouterLink>
</h3>
```

Elimina los botones que ahora están en la ficha, con sus eventos, y también los que reenviaba `CatalogoEventos.vue`. Quedan **Favorito**, **Reseñas** y, si la tienes, **Añadir a la cesta**.

Compartir gana mucho: `window.location.href` es ahora la dirección **de ese evento**.

### 7. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Pulsar un evento del catálogo | Se abre su ficha. Cambian la dirección y el título de la pestaña. En **Red** no se pide ningún documento. |
| Pulsar **Atrás** y **Adelante** | Vuelve al catálogo, a la misma altura, y regresa a la ficha. |
| Copiar la dirección de una ficha y abrirla en otra ventana | Se ve ese evento. |
| Estar en `/eventos/1` y pulsar un enlace temporal a `/eventos/4` | La ficha cambia de evento. |
| Abrir `/eventos/999` | «No existe el evento 999.» y el enlace para volver. |
| Abrir `/eventos/abc` y `/no/existe` | El aviso de que la página no existe. |
| Dar de alta un evento | Se abre su ficha, con el identificador que ha puesto el servidor. |
| Dar de alta con datos no válidos | Se sigue en `/alta`, con los errores en sus campos y sin perder lo escrito. |
| Entrar en **Añadir un evento** con el panel **Red** abierto | La primera vez se descarga el código de la vista. |
| Compartir un evento | El enlace lleva a su ficha. |
| `npm run build` | Termina sin errores. Hay un archivo JavaScript por cada vista diferida. |

### 8. Resultado esperado

Al finalizar la actividad:

- `App.vue` solo tiene la cabecera, el menú, `<RouterView>` y el pie.
- Cada evento tiene una dirección que se puede compartir.
- La navegación no recarga la página y funciona con los botones del navegador.
- Las direcciones incorrectas explican lo que ocurre.
- El informe y el archivo del proyecto están entregados en Aules.

Finaliza la funcionalidad con Git Flow para integrarla en `develop`.

### 9. Cierre de la actividad

Responde brevemente:

1. Abre una ficha y vuelve al catálogo, con el panel **Red** abierto. ¿Cuántas veces se piden los eventos? ¿Por qué?
2. ¿Qué diferencia hay entre `/eventos/abc` y `/eventos/999`? ¿Quién detecta cada caso?
3. ¿Qué vistas se descargan al entrar en `/`? ¿Y al abrir una ficha por primera vez?
4. Marca un favorito y abre la ficha de ese evento. ¿Podrías mostrar ahí la estrella? ¿Qué te falta?

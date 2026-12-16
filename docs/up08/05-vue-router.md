---

title: UP08 · Desarrollo de componentes con Vue · Vue Router

---

!!! abstract "Sesión 2 · Vistas y direcciones"

    **Apartados:** 5. Vue Router · 6. Parámetros y navegación

    **Al terminar la sesión serás capaz de:**

    - Explicar en qué se diferencia una aplicación de una sola página de un sitio con varias.
    - Relacionar cada dirección con una vista.
    - Enlazar vistas sin recargar la página.
    - Leer un dato de la dirección y reaccionar cuando cambia.
    - Resolver las direcciones que no existen.

    **Actividad de la sesión:** A08.02. Una dirección para cada vista.

### 5.1. Una página, muchas direcciones

FestWeb tiene una sola dirección. Eso provoca problemas que seguro que has sufrido en alguna aplicación:

- No se puede enviar el enlace de un evento concreto.
- El botón **Atrás** sale de la aplicación en lugar de volver al paso anterior.
- Al recargar, se pierde dónde estabas.

En un sitio tradicional, cada dirección es un documento distinto y cada clic pide uno nuevo al servidor. En una **aplicación de una sola página** (SPA, *single-page application*), el navegador carga un único documento y JavaScript cambia lo que se ve:

| Aspecto { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Varias páginas { .table-content .table-bg-principal .table-cl-secundario } | Una sola página { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Al pulsar un enlace { .table-cl-secundario .table-text-bold } | Se pide otro documento. | Cambia una parte del DOM. |
| El estado en memoria { .table-cl-secundario .table-text-bold } | Se pierde. | Se conserva. |
| La primera carga { .table-cl-secundario .table-text-bold } | Más ligera. | Más pesada: llega el código de la aplicación. |
| La dirección { .table-cl-secundario .table-text-bold } | La gestiona el navegador. | Tiene que gestionarla la aplicación. |

De esa última fila se ocupa **Vue Router**, la librería oficial. El navegador ofrece la base, `history.pushState()`, que cambia la dirección sin pedir nada al servidor. El enrutador añade lo demás: relacionar direcciones con componentes, atender los enlaces y responder a los botones del navegador.

### 5.2. Instalación y tabla de rutas

```bash
npm install vue-router
```

El corazón del enrutador es una tabla que dice qué vista corresponde a cada dirección:

```ts
// src/router/index.ts
import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";

import CatalogoView from "../views/CatalogoView.vue";

export const rutas: RouteRecordRaw[] = [
  { path: "/", name: "catalogo", component: CatalogoView },
  { path: "/alta", name: "alta", component: () => import("../views/AltaView.vue") },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: rutas,
});
```

Y se activa en `main.ts`:

```ts
createApp(App).use(router).mount("#app");
```

- **`path`** es la dirección y **`name`**, un nombre para referirse a ella desde el código.
- **`createWebHistory()`** usa direcciones normales, como `/alta`.
- Una **vista** es un componente como los demás. Se guarda en `views/` para distinguir las páginas de las piezas.

### 5.3. Cargar solo lo necesario

Fíjate en que `CatalogoView` se importa al principio y `AltaView`, con una función. La segunda forma es la **carga diferida**: Vite separa esa vista en su propio archivo, que se descarga la primera vez que alguien la visita. Quien solo consulta el catálogo no descarga el formulario.

La vista principal conviene importarla directamente, porque se necesita nada más entrar.

### 5.4. Dónde se ve la vista

`App.vue` se queda con lo común a todas las páginas. `<RouterView>` marca el lugar en el que aparece la vista:

```vue
<template>
  <header class="cabecera">
    <nav aria-label="Navegación principal">
      <RouterLink :to="{ name: 'catalogo' }">Eventos</RouterLink>
      <RouterLink :to="{ name: 'alta' }">Añadir un evento</RouterLink>
    </nav>
  </header>

  <main>
    <RouterView />
  </main>
</template>
```

### 5.5. `RouterLink` en lugar de `<a>`

`<RouterLink>` genera un enlace normal, con su `href`: se puede copiar, abrir en otra pestaña o recorrer con el teclado. La diferencia es que, al pulsarlo, Vue Router cambia la vista en lugar de pedir otro documento.

```vue
<a href="/alta">Añadir</a>                          <!-- ✖ Recarga la aplicación entera -->
<RouterLink to="/alta">Añadir</RouterLink>          <!-- ✔ Solo cambia la vista -->
<RouterLink :to="{ name: 'alta' }">Añadir</RouterLink> <!-- ✔ Y no depende de la dirección -->
```

Usar el nombre tiene ventaja: si mañana `/alta` pasa a ser `/eventos/nuevo`, se cambia en la tabla y los enlaces siguen funcionando.

Al enlace de la página actual le añade `aria-current="page"`. Sirve a los lectores de pantalla y también para darle estilo, sin escribir JavaScript:

```css
.navegacion a[aria-current="page"] {
  text-decoration: underline;
}
```

Los enlaces a otros sitios siguen siendo `<a>`.

!!! warning "Un enlace no es un botón"

    Si lleva a otra dirección, es un enlace. Si hace algo, como borrar o abrir un panel, es un botón. Las personas que usan un lector de pantalla, y los navegadores, los tratan de forma distinta.

### 5.6. Cuando se publica

En desarrollo, `npm run dev` y `npm run preview` funcionan con cualquier dirección. En un servidor real, al recargar `/eventos/4` el navegador pide ese archivo, que no existe, y aparece un 404.

La solución es configurar el servidor para que, cuando no encuentre un archivo, devuelva **`index.html`**: la aplicación arranca, lee la dirección y muestra la vista. Cada servidor lo hace a su manera, y la documentación de Vue Router incluye ejemplos para los más habituales.

!!! nota "Y el 404 de verdad"

    Como consecuencia, el servidor responde siempre con un 200. Es la aplicación la que tiene que avisar de que la página no existe. Lo haremos en el apartado 6.5.

!!! example "Práctica guiada · Con y sin recarga"

    Cuando termines el paso 4 de la A08.02:

    1. Abre el panel **Red** y pulsa los enlaces del menú. ¿Se pide algún documento?
    2. Cambia un `RouterLink` por `<a href="/alta">` y repite. Cuenta las peticiones. Vuelve a dejarlo como estaba.
    3. Con el panel **Red** abierto, entra por primera vez en **Añadir un evento**. ¿Qué archivo se descarga? ¿Y la segunda vez?
    4. Pulsa **Atrás** y **Adelante**. ¿Qué cambia?
    5. Inspecciona un `RouterLink`. ¿Qué etiqueta es en el DOM?

!!! salto-pagina-pdf ""

---

title: A08.04 · Tres facetas y varios navegadores

---

## A08.04. Tres facetas y varios navegadores

FestWeb ya está bien repartida. En esta actividad comprobarás hasta qué punto, con cuatro tareas:

- Revisar si el contenido, el aspecto y el comportamiento están separados.
- Añadir un tema oscuro **sin tocar ningún componente**.
- Usar dos funciones del navegador que no están en todos.
- Clasificar las librerías del proyecto y analizar si haría falta otra.

Es la actividad de la **sesión 4** y pone en práctica los apartados 9, 10 y 11. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 4 · Facetas, navegadores y librerías (apartados 9, 10 y 11) |
| Criterios | CE06-f, CE06-g, CE06-h, CE07-h |
| Duración | 4 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Vite, TypeScript, Git (Git Flow), Chrome, Firefox, Safari (si tienes acceso), npm y Laboratorio de facetas |
| Punto de partida | Proyecto de la A08.03 y su archivo del proyecto |
| Resultado | Tema claro y oscuro, dos funciones con alternativa, dos tablas de análisis y versión `v0.8.0` |
| Entrega | Informe PDF del laboratorio, archivo del proyecto y tablas de los pasos 3, 7 y 8, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a08-04-facetas` (rama `feature/a08-04-facetas`).

[Abrir el laboratorio en una pestaña nueva](../assets/up08/laboratorio-facetas.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up08/laboratorio-facetas.html"
        title="Laboratorio de facetas y navegadores: tres facetas y varios navegadores"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 0. Punto de partida | Continuar desde tu A08.03, cargar el archivo del proyecto o usar la versión del profesorado. |
| 1. Tres facetas | Clasificar fragmentos de código y escribir los dos temas con CSS. |
| 2. Varios navegadores | Responder sobre compatibilidad y escribir `conTransicion()` y `activarCierreExterno()`. |
| 3. Librerías | Clasificar ocho librerías. |
| 4. Integración | Ejecutar las pruebas en dos navegadores simulados. |

Con **Navegador simulado** puedes quitarle al tuyo las dos funciones y ver cómo responde tu código.

Cuando termines, descarga el PDF (`A08.04_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto, y súbelos a Aules.

### 3. Revisar las facetas

Busca en `src` los fragmentos en los que una faceta depende de otra. Ayúdate de la búsqueda del editor: `style=`, `.style.`, `content:`, `#` seguido de un color en los archivos `.vue` y `.ts`, y las etiquetas sin significado, como un `<div>` con `@click`.

Anota al menos **cuatro** comprobaciones. Si una está bien, también cuenta:

| Archivo y línea { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué hay { .table-content .table-bg-principal .table-cl-secundario } | ¿Se mezclan facetas? { .table-content .table-bg-principal .table-cl-secundario } | Cómo queda { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| | | | |

Corrige lo que encuentres.

### 4. El tema oscuro

Trabaja **solo en `src/assets/main.css`**:

1. Al principio, define en `:root` los colores de FestWeb, con nombres que indiquen su función. Como punto de partida:

    | Variable { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué { .table-content .table-bg-principal .table-cl-secundario } | Claro { .table-content .table-bg-principal .table-cl-secundario } | Oscuro { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
    |---|---|---|---|
    | `--color-texto` | Texto | `#2d241d` | `#f5ebe2` |
    | `--color-texto-suave` | Texto secundario | `#6b5a4d` | `#cdbcad` |
    | `--color-fondo` | Página | `#fffaf5` | `#1b1511` |
    | `--color-superficie` | Tarjetas y paneles | `#ffffff` | `#2a211b` |
    | `--color-borde` | Bordes | `#ead9cb` | `#4d3e33` |
    | `--color-acento` | Botones y enlace actual | `#b5490f` | `#f4a261` |
    | `--color-sobre-acento` | Texto sobre el acento | `#ffffff` | `#2d1606` |
    | `--color-enlace` | Texto de los botones claros | `#7a3d10` | `#ffc08a` |
    | `--color-correcto` | Entradas disponibles | `#1d7245` | `#7fd3a3` |
    | `--color-error` | Errores y agotado | `#a52a2a` | `#ff9c94` |

2. Sustituye los colores escritos a mano por `var(…)`. Antes de cambiar cada `#ffffff`, piensa si es un fondo o un texto.
3. Añade `color-scheme: light dark` y el bloque `@media (prefers-color-scheme: dark)`, que solo cambia las variables.
4. Comprueba el contraste en los dos temas. Para ver el oscuro sin cambiar tu sistema: en Chrome, panel **Renderizado**; en Firefox, los botones del sol y la luna del **Inspector**.
5. Añade un bloque `@media print` que oculte la cabecera, el pie y los botones. Para que el tema oscuro no llegue al papel, limita su bloque a la pantalla: `@media screen and (prefers-color-scheme: dark)`.

Si has tenido que abrir un archivo `.vue`, es que ahí había una mezcla: añádela a la tabla del paso 3.

### 5. Una transición, si se puede

Crea `src/utils/transiciones.ts`, con la función del apartado 10.4:

```ts
export const conTransicion = (cambio: () => void): void => {
  /* TODO */
};
```

Úsala en la ficha para abrir y cerrar los paneles:

```ts
function mostrar(nuevo: "programa" | "entradas" | null): void {
  conTransicion(() => {
    panel.value = nuevo;
  });
}
```

### 6. Cerrar al pulsar fuera

Crea `src/utils/dialogos.ts`, con la función del apartado 10.5:

```ts
export const activarCierreExterno = (dialogo: HTMLDialogElement): void => {
  /* TODO */
};
```

En `PanelResenas.vue`, llámala **una vez**, antes de `showModal()`. Prueba la alternativa en un navegador sin `closedBy`. Si no tienes ninguno, ejecútalo en la consola **antes** de abrir el diálogo, para quitar la función al tuyo hasta que recargues:

```js
delete HTMLDialogElement.prototype.closedBy;
```

### 7. Comparar el modelo en tres motores

Abre la versión compilada, con `npm run build` y `npm run preview`, en Chrome o Edge, en Firefox y, si puedes, en Safari. En la consola de cada uno, ejecuta:

```js
"closedBy" in HTMLDialogElement.prototype;          // 1
typeof document.startViewTransition;                // 2
"scrollIntoViewIfNeeded" in Element.prototype;      // 3

document.addEventListener("click", () => {          // 4. Después, pulsa un botón
  console.log(document.activeElement);
});
```

Anota los resultados:

| Qué se compara { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Chrome { .table-content .table-bg-principal .table-cl-secundario } | Firefox { .table-content .table-bg-principal .table-cl-secundario } | Safari { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| 1. ¿Existe `closedBy`? | | | |
| 2. ¿Existe `startViewTransition()`? | | | |
| 3. ¿Existe `scrollIntoViewIfNeeded()`? | | | |
| 4. ¿Qué elemento tiene el foco al pulsar un botón? | | | |
| 5. Aspecto de los campos y las listas en el tema oscuro | | | |

Indica debajo la versión de cada navegador y el sistema. En dos frases: ¿qué diferencias ha tenido que resolver tu código y cuáles no importan?

### 8. Las librerías

**Clasificar.** Abre `package.json` y clasifica las dependencias de FestWeb, además de **jQuery**, **htmx**, **Axios** y **TanStack Query**:

| Librería { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Tipo (apartado 11.2) { .table-content .table-bg-principal .table-cl-secundario } | Qué aportaría a FestWeb { .table-content .table-bg-principal .table-cl-secundario } | ¿Qué usamos en su lugar? { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| | | | |

**Analizar.** Elige una de esas cuatro y responde con datos a las preguntas del apartado 11.4: problema, peso, última versión, licencia, dependencias y coste de quitarla. Termina con una conclusión: decisión, motivos y condición.

Anota la **fecha** de la consulta, porque estos datos cambian.

### 9. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Activar el tema oscuro en el sistema o en las herramientas | Cambian todas las vistas. Todo se lee, también los diálogos y los campos. |
| `git diff --stat develop` después del paso 4 | Para el tema, solo ha cambiado `main.css`. |
| Vista previa de impresión de una ficha, también con el tema oscuro | Sin menú, pie ni botones, y con el texto oscuro. |
| Abrir y cerrar el programa en un navegador con transiciones | Hay una animación breve. |
| Lo mismo, con `prefers-reduced-motion: reduce` en **Renderizado** | El cambio es inmediato. |
| Abrir las reseñas y pulsar fuera, con y sin `closedBy` | Se cierra en los dos casos. |
| Pulsar dentro del diálogo, también cerca del borde | No se cierra. |
| `npm run type-check` | Termina sin errores. |

### 10. Publicar la versión

Finaliza la funcionalidad para integrarla en `develop`. Después, inicia con Git Flow la versión `up08` (rama `release/up08`), comprueba que `npm run build` termina sin errores y que la aplicación funciona con `npm run preview`, y finalízala con la etiqueta `v0.8.0`.

### 11. Resultado esperado

Al finalizar la actividad:

- Los dos temas salen del mismo CSS y ningún componente sabe cuál está activo.
- Las dos funciones nuevas están aisladas en `utils/` y funcionan en todos los navegadores.
- Las tablas están completas, con versiones y fechas.
- `main` tiene la versión `v0.8.0` etiquetada.
- El informe, el archivo del proyecto y las tablas están entregados en Aules.

### 12. Cierre de la actividad

Responde brevemente:

1. ¿Cuántos archivos `.vue` has modificado para el tema oscuro? ¿Qué indica ese número?
2. ¿Por qué `conTransicion()` no hace nada especial cuando falta la función y `activarCierreExterno()` sí?
3. Una compañera propone detectar Safari con `navigator.userAgent`. ¿Qué pasará cuando Safari añada `closedBy`?
4. ¿Qué diferencia de la tabla del paso 7 no se puede detectar preguntando si existe un miembro?
5. ¿Qué condición tendría que cumplirse para que instalaras la librería que has analizado?

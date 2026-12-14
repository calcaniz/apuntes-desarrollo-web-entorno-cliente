---

title: A05.04 · Módulos, depuración y documentación

---

## A05.04. Módulos, depuración y documentación

FestWeb ya hace todo lo que se pedía en la unidad: formatea los datos, busca, filtra, ordena y recuerda. Pero casi todo el código sigue en `App.vue`, que ya tiene varios cientos de líneas. En esta última actividad no añadiremos funciones nuevas: haremos que el proyecto sea **fácil de entender, de corregir y de mantener**.

- Repartiremos el código en módulos y componentes con una responsabilidad clara.
- Usaremos las herramientas de depuración para localizar y corregir fallos.
- Documentaremos las funciones públicas con TSDoc.
- Comprobaremos con pruebas de aceptación que, tras todos esos cambios, la aplicación sigue funcionando igual.

Es la actividad de la **sesión 4** y pone en práctica los apartados 10 y 11. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 4 · Módulos y calidad (apartados 10 y 11) |
| Criterios | CE03-h, CE04-j, CE04-k |
| Duración | 2 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Vite, TypeScript, Git (Git Flow), DevTools (Fuentes y Consola) y Laboratorio de calidad |
| Punto de partida | Proyecto de la A05.03 y su archivo del proyecto |
| Resultado | Proyecto organizado en módulos, documentado y compilado para producción |
| Entrega | Informe PDF del laboratorio, archivo del proyecto final y captura de `npm run build` sin errores, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a05-04-modulos-calidad` (rama `feature/a05-04-modulos-calidad`). Confirma los cambios al terminar cada paso que modifique el proyecto.

Abre el laboratorio y elige el punto de partida. Esta vez necesita tus funciones de las tres actividades anteriores: con ellas se ejecutarán las pruebas de aceptación del bloque 4.

[Abrir el laboratorio en una pestaña nueva](../assets/up05/laboratorio-modulos.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up05/laboratorio-modulos.html"
        title="Laboratorio de calidad: módulos, depuración y documentación"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Módulos | Decidir el módulo de cada pieza, escribir las rutas de los `import` y responder a cinco preguntas sobre dependencias. |
| 2. Depuración | Corregir cuatro funciones con fallos a partir de su síntoma. |
| 3. Documentación | Escribir dos bloques TSDoc y clasificar comentarios. |
| 4. Aceptación | Ejecutar las pruebas de aceptación de FestWeb completo con tus funciones. |

Cuando termines, descarga el PDF (`A05.04_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto. Este último ya contiene el trabajo de toda la unidad.

### 3. Reorganizar el proyecto en módulos

El objetivo es la estructura del apartado 10.2. `utils/formato.ts`, `utils/colecciones.ts`, `services/almacenamiento.ts` y los módulos de las reseñas de la A04.06 ya existen; faltan los datos de los eventos y el componente del catálogo:

```text
src/
├── main.ts
├── App.vue                        Estado y coordinación.
├── assets/
│   └── main.css
├── components/
│   ├── EventoCard.vue
│   ├── PanelResenas.vue
│   └── CatalogoEventos.vue        ← nuevo
├── domain/
│   ├── IEvento.ts
│   └── IResena.ts
├── datos/
│   ├── resenasIniciales.ts
│   └── eventosIniciales.ts        ← nuevo
├── utils/
│   ├── formato.ts
│   ├── colecciones.ts
│   └── valoracion.ts
└── services/
    └── almacenamiento.ts
```

Haz los cambios **de uno en uno** y comprueba después de cada uno que la página sigue funcionando. Si algo deja de funcionar, sabrás exactamente qué cambio lo ha provocado.

1. **Datos.** Mueve el array `eventosIniciales` a `src/datos/eventosIniciales.ts` y expórtalo (si lo hiciste en la práctica guiada del apartado 10.8, ya lo tienes):

    ```ts
    import type { IEvento } from "../domain/IEvento";

    export const eventosIniciales: IEvento[] = [
      // … los ocho eventos …
    ];
    ```

2. **Catálogo.** Crea `src/components/CatalogoEventos.vue` con el resumen y las tarjetas. Recibe como propiedades la lista que debe mostrar, los favoritos y las reseñas, en lugar de calcularlos, entrega a cada tarjeta las reseñas de su evento y reenvía a `App.vue` los eventos de las tarjetas:

    ```vue
    <script setup lang="ts">
    import { computed } from "vue";

    import type { IEvento } from "../domain/IEvento";
    import type { IResena } from "../domain/IResena";
    import { calcularResumen } from "../utils/colecciones";
    import { formatearPrecio } from "../utils/formato";
    import EventoCard from "./EventoCard.vue";

    const props = defineProps<{
      eventos: readonly IEvento[];
      favoritos: readonly number[];
      resenas: readonly IResena[];
    }>();

    const emit = defineEmits<{
      inscribir: [eventoId: number];
      verResenas: [eventoId: number];
      favorito: [eventoId: number];
    }>();

    const textoResumen = computed(() => {
      // … el cuerpo de la A05.02, con props.eventos como lista …
    });
    </script>

    <template>
      <p id="resumen-catalogo" class="resumen-catalogo" aria-live="polite">
        {{ textoResumen }}
      </p>

      <div id="catalogo" class="catalogo">
        <EventoCard
          v-for="evento in props.eventos"
          :key="evento.id"
          :evento="evento"
          :resenas="props.resenas.filter((resena) => resena.eventoId === evento.id)"
          :es-favorito="props.favoritos.includes(evento.id)"
          @inscribir="(id) => emit('inscribir', id)"
          @ver-resenas="(id) => emit('verResenas', id)"
          @favorito="(id) => emit('favorito', id)"
        />
      </div>
    </template>
    ```

3. **`App.vue`.** Sustituye el párrafo del resumen y el `<div id="catalogo">` por el componente nuevo, y borra `textoResumen` y las importaciones que ya no use:

    ```vue
    <CatalogoEventos
      :eventos="eventosVisibles"
      :favoritos="favoritos"
      :resenas="resenas"
      @inscribir="gestionarInscripcion"
      @ver-resenas="abrirResenas"
      @favorito="cambiarFavorito"
    />
    ```

    El `<PanelResenas>` de la A04.06 se queda en `App.vue`, después de `</main>`: `resenasDeEvento()` lo sigue usando.

    `App.vue` queda con lo que le corresponde (apartado 10.8): el estado, su recuperación y su guardado, las propiedades calculadas del buscador, el formulario y la conexión entre componentes.

Antes de mover cada pieza, ensaya en el bloque 1 del laboratorio a qué módulo pertenece y cómo se escribe la ruta de cada `import`.

!!! warning "La dirección de las dependencias"

    `main.ts` solo importa `App.vue`; `App.vue` importa de todos; los componentes y `services` importan de `utils` y de `domain`; `utils` solo importa de `utils` y de `domain`. Un componente hijo nunca importa a su padre. Si alguna vez necesitas importar «hacia arriba» (por ejemplo, un componente dentro de `colecciones.ts`), la pieza está en el módulo equivocado (apartado 10.7).

Confirma los cambios cada vez que extraigas un módulo y la aplicación vuelva a funcionar: si una extracción se complica, podrás volver al último *commit* que funcionaba.

### 4. Comprobar las importaciones y los tipos

El servidor de desarrollo de Vite **no** comprueba los tipos de todo el proyecto: solo transforma cada archivo para el navegador. Después de mover código, comprueba el proyecto completo, componentes incluidos, con `vue-tsc` (apartado 11.2):

```bash
npm run type-check
```

Corrige todos los errores hasta que el comando termine sin mostrar ninguno. Los más habituales tras reorganizar:

| Mensaje { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Causa { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `Cannot find module './components/CatalogoEventos'` | La ruta no lleva al archivo: revisa `./` y `../` desde la carpeta del archivo que importa, y recuerda que los componentes se importan con su extensión `.vue`. |
| `Module '"./utils/formato"' has no exported member 'formatearFecha'` | Falta `export` en la declaración. |
| `Cannot find name 'formatearPrecio'` o `Property 'formatearPrecio' does not exist` | La función se usa en un módulo, o en la plantilla de un componente, que no la importa. |
| `'IEvento' is a type and must be imported using a type-only import` | Falta `import type` (apartado 10.5). |

Revisa también que no queda en `App.vue` ningún `import` que ya no se use: el editor los muestra atenuados.

### 5. Depurar con puntos de interrupción

Practica en tu proyecto las herramientas del apartado 11.4. Abre las DevTools en la pestaña **Fuentes** (*Sources*) y localiza `src/utils/colecciones.ts` (Vite sirve los archivos originales gracias a los *source maps*).

1. Pon un punto de interrupción en la primera línea de `filtrarEventos()`.
2. Escribe una letra en el buscador. `v-model` actualiza `busqueda`, Vue recalcula `eventosVisibles` y la ejecución se detiene: consulta en el panel **Ámbito** (*Scope*) el valor de `filtros` y la longitud de `eventos`.
3. Avanza paso a paso con **F10** hasta que se calcule `texto` y comprueba su valor.
4. Quita el punto y pon uno **condicional** dentro del callback de `filter()` con la condición `evento.id === 6`. Vuelve a escribir en el buscador: solo se detiene con las Jornadas Web.
5. Quita todos los puntos de interrupción y continúa la ejecución con **F8**.

Para inspeccionar colecciones, `console.table(eventos)` muestra el array como una tabla, mucho más legible que `console.log()` (apartado 11.5). Borra estas líneas cuando termines.

Abre también las **Vue DevTools** (apartado 11.4) y selecciona `App` en el árbol de componentes: consulta el valor de `favoritos` y de `eventosVisibles`, marca un favorito y observa cómo cambian. Selecciona después un `EventoCard` y comprueba qué propiedades ha recibido.

### 6. Corregir fallos a partir de su síntoma

El bloque 2 del laboratorio contiene cuatro funciones de una versión anterior de FestWeb. Cada una tiene un fallo de los que recoge la tabla del apartado 11.6 y viene acompañada del **síntoma** que se observó: un mensaje de la consola, un error de `vue-tsc` o un comportamiento extraño.

Sigue siempre el mismo método:

1. **Lee el síntoma completo.** En una traza de error, el mensaje dice **qué** ha pasado y las líneas siguientes, **dónde**: la función y la línea en la que se produjo y las que la llamaron (apartado 11.3).
2. **Formula una hipótesis** sobre la causa y compruébala: con la tabla del apartado 11.6, con un punto de interrupción o con una llamada en la consola.
3. **Corrige** el mínimo código necesario.
4. **Vuelve a probar** el caso que fallaba y también los que ya funcionaban.

Las pruebas del laboratorio no comprueban el código, sino el **comportamiento**: puedes corregir cada fallo como prefieras, siempre que la función haga lo que debe.

### 7. Documentar las funciones públicas

Escribe un bloque TSDoc (apartado 11.8) para **cada función exportada** de `formato.ts`, `colecciones.ts` y `almacenamiento.ts`:

- Una primera línea que diga qué hace, empezando por un verbo.
- Un `@param` por parámetro, con su mismo nombre.
- `@returns`, incluidos los casos especiales: lista vacía, valor por defecto, `"Gratuito"`.
- Si ayuda, un `@example`.

Ensaya antes en el bloque 3 del laboratorio, que comprueba la estructura de tus bloques. Después, pasa el ratón sobre una llamada a `filtrarEventos()` en `App.vue`: el editor muestra tu documentación.

Aprovecha para repasar los comentarios del proyecto con los criterios del apartado 11.7: borra los que repiten el código y el código comentado, y conserva los que explican **por qué**.

### 8. Pruebas de aceptación

Las **pruebas de aceptación** comprueban la aplicación completa desde el punto de vista de quien la usa. Después de reorganizar, su resultado debe ser exactamente el mismo que antes: si una falla, el último cambio ha roto algo.

1. Ejecuta el bloque 4 del laboratorio. Lanza las pruebas del buscador de la A05.02 y las de persistencia de la A05.03 sobre **tus** funciones de las tres actividades.
2. Repite en tu proyecto las tablas de pruebas del paso 11 de la A05.02 y del paso 10 de la A05.03.

Si una prueba del laboratorio falla por una función de una actividad anterior, corrígela en el laboratorio de esa actividad, descarga de nuevo el archivo del proyecto y vuelve a cargarlo aquí desde **0. Punto de partida**.

Cuando todas las pruebas sean correctas, confirma los últimos cambios y finaliza la funcionalidad para integrarla en `develop`.

### 9. Compilar la versión de la unidad

Con las cuatro actividades en `develop`, inicia con Git Flow la versión `up05` (rama `release/up05`) del repositorio `festweb-vue` y genera la versión que se publicaría en un servidor:

```bash
npm run build
```

El comando comprueba los tipos de todo el proyecto (`type-check`) y, si no hay errores, genera la carpeta `dist` con el HTML, el CSS y un único archivo JavaScript optimizado con todos tus módulos, tus componentes y la parte de Vue que utilizan. Las plantillas ya van compiladas: el navegador no necesita interpretarlas. Haz una captura de la salida del terminal para la entrega.

Comprueba que la versión compilada funciona:

```bash
npm run preview
```

Abre la dirección que indica el terminal y repite dos o tres pruebas de aceptación. Si encuentras un fallo, corrígelo en la rama `release/up05`. Cuando todo funcione, finaliza la versión con la etiqueta `v0.5.0`.

### 10. Resultado esperado

Al finalizar la actividad:

- El proyecto sigue la estructura del apartado 10.2 y las dependencias van siempre en la misma dirección.
- `CatalogoEventos.vue` muestra el resumen y las tarjetas a partir de sus propiedades, y `App.vue` solo guarda el estado y conecta las piezas.
- `npm run type-check` y `npm run build` terminan sin errores.
- Todas las funciones exportadas tienen su bloque TSDoc y no quedan comentarios inútiles ni código comentado.
- Las pruebas de aceptación dan el mismo resultado que antes de reorganizar.
- `develop` contiene las cuatro actividades integradas y `main` tiene la versión `v0.5.0` etiquetada.
- El informe, el archivo del proyecto final y la captura de la compilación están entregados en Aules.

### 11. Cierre de la actividad

Responde brevemente:

1. ¿Qué módulo de FestWeb cambiarías si los eventos pasaran a guardarse en un servidor? ¿Y si cambiara el diseño de las tarjetas? ¿Por qué es una ventaja que la respuesta sea un solo módulo?
2. ¿Por qué `CatalogoEventos.vue` recibe la lista de eventos como propiedad en lugar de recuperarla del almacenamiento y filtrarla él mismo?
3. ¿Cuál de los cuatro fallos del laboratorio habría detectado TypeScript antes de ejecutar la aplicación? ¿Qué tienen en común los otros tres?
4. Elige una función de tu proyecto y explica qué información de su bloque TSDoc no se podría deducir leyendo solo su firma.

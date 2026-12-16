---

title: A10.01 · Proyecto FestWeb

---

## A10.01. Proyecto FestWeb

Es la última actividad del módulo. Añadirás a FestWeb una vista construida con una **librería externa**, la probarás, la documentarás y publicarás la versión **1.0.0** de la aplicación.

Elige **uno** de estos tres módulos. Tienen los mismos requisitos, una dificultad parecida y la misma rúbrica:

| Módulo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué muestra { .table-content .table-bg-principal .table-cl-secundario } | Librería { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| **Mapa** | Dónde se celebran los eventos. | Leaflet 1.9 |
| **Estadísticas** | Cuánto ha vendido cada evento. | Chart.js 4 |
| **Calendario** | Qué días hay eventos. | FullCalendar 7 |

!!! salto-pagina-pdf ""

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad calificable |
| Criterios | CE07-i |
| Duración | 16 horas, en cuatro hitos de 4 horas |
| Realización | En clase, individual, con una defensa de unos 8 minutos |
| Herramientas | Vue 3, TypeScript, Vite, Vue Router, Pinia, Vitest, Vue Test Utils, Git (Git Flow) y la librería elegida |
| Punto de partida | Proyecto `festweb-vue` con la versión `v0.9.1` (o `v0.9.0`) |
| Resultado | Versión `v1.0.0` de FestWeb, con un módulo nuevo probado y documentado |
| Entrega | Proyecto comprimido y memoria en PDF, en Aules (apartado 10) |

!!! warning "Solo se califica lo que demuestres"

    La defensa no tiene nota propia: sirve para comprobar que el trabajo es tuyo. Si no la superas, el criterio queda **pendiente** hasta que revises el proyecto y lo defiendas otra vez. Puedes consultar documentación, ejemplos y herramientas de IA, pero entrega solo código que entiendas y sepas cambiar.

### 2. Requisitos comunes

Valen para los tres módulos.

#### 2.1. Qué debe hacer

1. Tiene su **vista**, su ruta, su título y un enlace en la cabecera.
2. Muestra los eventos **del catálogo**, los que ya guarda el store. No hace peticiones nuevas a la API ni copia los datos.
3. Permite **filtrar por categoría**, y la librería se actualiza sin recargar la página.
4. Al elegir un elemento en la librería **ocurre algo útil**: se abre la ficha del evento o se destaca en la lista. Lo concreta cada módulo.
5. Los **mismos datos están también en texto**, en una lista o una tabla con enlaces a las fichas. Quien no pueda ver el mapa, el gráfico o el calendario no se pierde nada.
6. Todo se puede hacer **con el teclado**, en la librería o en la alternativa en texto.
7. Mientras carga, si falla o si no hay eventos, **lo explica**. Si falla, se puede reintentar.
8. El catálogo se refresca cada 30 segundos. Cuando eso ocurre, **no se pierde lo que la persona estaba mirando**: ni el filtro, ni el zoom, ni el mes.

#### 2.2. Cómo debe estar hecho

| Pieza { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Dónde { .table-content .table-bg-principal .table-cl-secundario } | Responsabilidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Función de transformación | `src/utils/` | Convierte los `IEvento` en lo que necesita la librería. Es pura: no conoce Vue ni modifica lo que recibe. |
| Componente de la librería | `src/components/` | **El único archivo que importa la librería.** Recibe los datos en una propiedad y avisa con un evento. No usa stores ni rutas. |
| Vista | `src/views/` | Une el store, el filtro, el componente y la alternativa en texto. |

- La vista se carga **de forma diferida**: quien no entra en ella no descarga la librería.
- Usa la librería **original**, no un envoltorio para Vue como `vue-leaflet`, `vue-chartjs` o `@fullcalendar/vue3`. Envolverla es parte del trabajo.
- Reutiliza lo que ya tienes: `EstadoCarga`, `obtenerCategorias()`, `filtrarEventos()`, `formatearFecha()`, `agruparPorMes()`…
- Sin `any` y sin errores en `npm run type-check`.

#### 2.3. Envolver una librería

Vue y la librería quieren controlar el mismo trozo de página. La solución es repartirlo: Vue crea un elemento **vacío** y la librería se ocupa de lo que hay dentro. El componente la acompaña en tres momentos:

```ts
const props = defineProps<{ datos: Dato[] }>();
const contenedor = useTemplateRef<HTMLDivElement>("contenedor");

let libreria: Libreria | null = null;

onMounted(() => {
  // 1. Crear: el elemento ya está en la página.
});

watch(() => props.datos, () => {
  // 2. Actualizar la que ya existe, sin crear otra.
});

onBeforeUnmount(() => {
  // 3. Destruir: quitar sus eventos y liberar la memoria.
});
```

`Libreria` es una variable normal, **no un `ref()`**. Vue convertiría el objeto en un *proxy* para vigilar sus cambios, y muchas librerías fallan de formas difíciles de entender cuando les ocurre eso.

### 3. Los módulos

Las versiones importan. Muchos tutoriales explican una anterior: empieza siempre por la **documentación oficial** y comprueba de qué versión habla.

#### 3.1. Mapa · `/mapa`

```bash
npm install leaflet@1
npm install -D @types/leaflet
```

- Un marcador por **localidad**, no por evento: en València hay tres eventos y los marcadores quedarían uno encima de otro. El texto del marcador indica la localidad y cuántos eventos hay.
- Al elegir un marcador, la localidad **se destaca en la lista** y se anuncia en un elemento con `role="status"`.
- El mapa se ajusta para que se vean todos los marcadores.
- **Caso especial:** un evento en una localidad sin coordenadas no desaparece. Se muestra en un apartado «Sin ubicación en el mapa».

| Localidad { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Latitud { .table-content .table-bg-principal .table-cl-secundario } | Longitud { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Alcoi, Alicante | 38.698 | -0.474 |
| Cullera, Valencia | 39.164 | -0.253 |
| Dénia, Alicante | 38.841 | 0.106 |
| Gandia, Valencia | 38.968 | -0.181 |
| València | 39.470 | -0.376 |
| Xàtiva, Valencia | 38.990 | -0.519 |

??? tip "Pistas"

    - El contenedor necesita una **altura** en el CSS. Sin ella, el mapa mide cero.
    - Importa también `leaflet/dist/leaflet.css`.
    - Al compilar con Vite, la imagen del marcador no se encuentra. Importa `marker-icon.png`, `marker-icon-2x.png` y `marker-shadow.png` desde `leaflet/dist/images/` y crea tu propio icono con `icon()`.
    - El tabulador llega a los marcadores, pero Leaflet no convierte la tecla Intro en un clic. Mira los eventos de teclado del marcador.
    - Las imágenes del mapa son de OpenStreetMap. Es **obligatorio** mantener su atribución visible.

#### 3.2. Estadísticas · `/estadisticas`

```bash
npm install chart.js@4
```

- Un gráfico de barras con un dato por evento, de mayor a menor ocupación. Un selector cambia entre **ocupación** (porcentaje de entradas vendidas) e **ingresos** (entradas vendidas por su precio).
- Al elegir una barra **se abre la ficha** del evento.
- La alternativa es una **tabla** con las dos magnitudes, con el porcentaje y los euros bien escritos.
- **Caso especial:** Medusa Festival ha vendido 11 970 entradas de 12 000. Si el porcentaje se redondea, sale un 100 % y parece agotado. La ocupación solo puede ser del 100 % si no queda ninguna entrada. Y un evento con aforo 0 tiene una ocupación del 0 %.

??? tip "Pistas"

    - El `<canvas>` va dentro de un elemento con `position: relative` y una altura. Mira la opción `maintainAspectRatio`.
    - Con `import Chart from "chart.js/auto"` llega la librería entera. Importa y registra solo las piezas de un gráfico de barras, y compara el tamaño.
    - Para actualizar, cambia `data` y llama a `update()`.
    - En un `<canvas>` no hay variables de CSS. Si quieres los colores de la aplicación, léelos con `getComputedStyle()`.
    - El `<canvas>` es una imagen para un lector de pantalla: necesita un nombre.

#### 3.3. Calendario · `/calendario`

```bash
npm install fullcalendar@7 temporal-polyfill
```

- Una vista de **mes**, en español y con la semana empezando en lunes, con botones para cambiar de mes.
- Se abre en el mes del **próximo evento**: si se abriera siempre en el actual, podría estar vacío.
- Los eventos **favoritos** se distinguen con una estrella, no solo con el color.
- Al elegir un evento **se abre su ficha**. La alternativa es la lista agrupada por meses.
- **Caso especial:** un evento sin fecha (`fecha` es `""`) no desaparece. Se muestra en un apartado «Con la fecha por confirmar».

??? tip "Pistas"

    - Si una explicación pide instalar `@fullcalendar/core` o `@fullcalendar/daygrid`, es de la versión 6 y no te sirve.
    - En la 7, el tema también es un *plugin*. Necesita tres archivos CSS: `skeleton.css` y los dos del tema.
    - La barra con los botones no aparece si no la pides. Mira la opción `headerToolbar`.
    - Para que se pueda llegar a los eventos con el tabulador, mira `eventInteractive`.
    - Para cambiar los eventos sin perder el mes, mira `setOption()`.

### 4. Hito 1 · Propuesta y prototipo

1. Con `git status` limpio y las pruebas en verde, inicia con Git Flow la funcionalidad de tu módulo.
2. Elige el módulo y analiza su librería: versión, licencia, última actualización y dependencias. Apunta cada dato con su origen.
3. Escribe la **propuesta**, de una página: qué módulo, por qué, un boceto de la vista, los archivos que crearás y lo que crees que te costará más.
4. Haz el **prototipo**: la vista, con su ruta y su enlace, en la que la librería muestra dos o tres datos escritos a mano.
5. Ejecuta `npm run build` antes y después de añadir la librería. Anota el tamaño comprimido (`gzip`) de los archivos JavaScript nuevos.

!!! info "Avisos al instalar"

    `npm audit` puede avisar de problemas en las herramientas de desarrollo, que no llegan a la aplicación. Léelos, pero no ejecutes `npm audit fix --force`: cambia versiones sin preguntar y puede romper el proyecto.

**Revisión 1.** Enseña la propuesta y el prototipo. Puedes cambiar de módulo hasta este momento.

### 5. Hito 2 · Desarrollo

1. Escribe la función de transformación, **con sus pruebas**, antes de conectar nada.
2. Cambia los datos fijos por los del store.
3. Añade el filtro, la acción al elegir un elemento y la alternativa en texto.
4. Trata la carga, el error y la lista vacía.
5. Haz un commit por cada paso que funcione.

**Revisión 2.** El módulo funciona con el servidor en marcha. Cambia el filtro y elige un elemento. Después, para el servidor, recarga la página y reintenta.

### 6. Hito 3 · Calidad

#### 6.1. Pruebas automáticas

| Pieza { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué comprueban, como mínimo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Función de transformación | El caso normal, la lista vacía, el caso especial de tu módulo y que no se modifica la lista recibida. |
| Componente de la librería | Crea la librería una vez, la actualiza al cambiar los datos, avisa del elemento elegido y la destruye al desmontarse. |
| Vista | Enseña los eventos en texto, filtra por categoría y, si la carga falla, permite reintentar. |

En las pruebas del componente, sustituye la librería por un **doble** con `vi.mock()`. No hay que comprobar que Leaflet dibuja bien, sino que tu componente la usa bien. En las de la vista, sustituye tu componente con la opción `stubs`.

Introduce estos cinco defectos **de uno en uno**, ejecuta las pruebas y deshaz el cambio:

| N.º { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Defecto { .table-content .table-bg-principal .table-cl-secundario } | Prueba que falla { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| 1 | El componente no destruye la librería al desmontarse. | |
| 2 | El componente no hace nada cuando cambian sus datos. | |
| 3 | La función no tiene en cuenta el caso especial. | |
| 4 | El filtro de categoría no tiene efecto. | |
| 5 | El botón **Reintentar** no hace nada. | |

#### 6.2. Pruebas de aceptación

Hazlas a mano y en orden, con los datos iniciales del servidor, y anota el resultado de cada una.

| N.º { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Prueba { .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| 1 | Abrir el catálogo con el panel **Red** a la vista y entrar después en el módulo. | El código de la librería se descarga al entrar, no antes. |
| 2 | Escribir la dirección de la vista en el navegador. | Se abre, con su título. |
| 3 | Comparar la librería con la alternativa en texto. | Los mismos eventos. |
| 4 | Filtrar por **Teatro**. | Dos eventos, en la librería y en el texto. |
| 5 | Elegir un elemento con el ratón. | La acción de tu módulo. |
| 6 | Repetir las pruebas 4 y 5 sin ratón. | Se puede hacer todo y se ve dónde está el foco. |
| 7 | Cambiar el zoom, la magnitud o el mes y esperar más de 30 segundos. | Nada se mueve ni vuelve al principio. |
| 8 | Ir a otra vista y volver, diez veces. | Funciona igual y no hay errores en la consola. |
| 9 | Parar el servidor y recargar. Ponerlo en marcha y reintentar. | Explica el error y después carga. |
| 10 | Probar con el tema oscuro y con una ventana de 390 píxeles. | Se lee todo y no hay desplazamiento horizontal. |
| 11 | `npm run test:run`, con el servidor parado, y `npm run build`. | Sin errores. |

Y la de tu módulo:

| Módulo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Prueba { .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Mapa | Añadir un evento en `Teruel` con el formulario y abrir el mapa. | Aparece en «Sin ubicación en el mapa». |
| Estadísticas | Mirar Medusa Festival y Nits al Castell. | 99 % y 100 %. |
| Calendario | Marcar Jazz al Port como favorito y abrir el calendario. | Se abre en julio de 2027 y Jazz al Port tiene la estrella. |

**Revisión 3.** Enseña las pruebas en verde y un defecto que elegirá el profesorado.

### 7. Hito 4 · Documentación

- **TSDoc** en la función de transformación y en todo lo que no se deduzca al leer el código.
- En el **README**: qué hace la aplicación, cómo se pone en marcha, cómo se prueba, cómo se organiza y un apartado **Librerías externas** con la versión, la licencia, para qué se usa y el único archivo que la importa.
- Si la librería hace peticiones a **otros servidores**, como las imágenes del mapa, el README lo dice: ese servidor recibe la dirección IP de quien abre la página.
- No quedan `TODO`, `console.log()`, código comentado ni archivos del prototipo.

### 8. Publicar la versión 1.0.0

1. Con todas las pruebas superadas y `git status` limpio, finaliza la funcionalidad con Git Flow.
2. Inicia la versión `1.0.0`. En la rama `release/1.0.0`, cambia `version` a `"1.0.0"` en `package.json` y ejecuta `npm install` para que cambie también en `package-lock.json`.
3. Comprueba otra vez `npm run test:run` y `npm run build`, y mira la aplicación compilada con `npm run preview`.
4. Finaliza la versión con la etiqueta `v1.0.0`.
5. Comprueba la entrega como lo haría otra persona: descomprímela en otra carpeta y sigue tu README al pie de la letra.

### 9. La defensa

Dura unos **8 minutos** y se hace con tu proyecto, en tu ordenador:

| Parte { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Tiempo { .table-content .table-bg-principal .table-cl-secundario } | Qué harás { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Demostración | 2 min | Enseñar el módulo, con el filtro, la acción y un error de carga. |
| Código | 3 min | Seguir el camino de un dato, desde la API hasta la librería, y responder a alguna pregunta. |
| Cambio en directo | 3 min | Hacer un cambio pequeño que se te indicará y explicar a qué pruebas afecta. |

No hacen falta diapositivas. El cambio será de este tipo:

| Módulo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Ejemplos { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Mapa | Añadir una localidad. Cambiar el texto del marcador. |
| Estadísticas | Añadir a la tabla las entradas libres. Ordenar por ingresos. |
| Calendario | Marcar los agotados. Abrir el calendario en otro mes. |

Y las preguntas, de este otro:

- ¿Qué pasaría si guardaras la librería en un `ref()`? ¿Y si no la destruyeras?
- Si mañana cambiaras de librería, ¿qué archivos tocarías?
- ¿Qué comprueba esta prueba? ¿Qué defecto no descubriría?
- ¿Por qué esta línea está en la vista y no en el componente?

### 10. Entrega

Sube a la tarea de Aules dos archivos:

| Archivo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Contenido { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `A10.01_Nombre_Apellido.zip` | El proyecto completo **sin** las carpetas `node_modules`, `dist` y `coverage`, con la carpeta `.git` para que se pueda revisar el historial. |
| `A10.01_Nombre_Apellido.pdf` | Memoria, de unas cuatro páginas sin contar las capturas. |

La memoria contiene:

1. La propuesta del hito 1 y, al final, qué has cambiado respecto a ella y por qué.
2. El análisis de la librería, con el tamaño que añade a la aplicación.
3. Tres capturas: la vista completa, la vista filtrada y el error de carga.
4. **Tres decisiones** tuyas, cada una con la alternativa que descartaste y el motivo.
5. Un problema que te costó resolver: qué ocurría, cómo encontraste la causa y cómo lo arreglaste.
6. La tabla de los cinco defectos, con una captura de un fallo, y la salida de `npm run test:run`.
7. Las pruebas de aceptación, con el resultado de cada una. Si alguna no se supera, indícalo: un fallo conocido y explicado es mejor que uno escondido.
8. Una captura de `git log --oneline --graph --all` en la que se vea la etiqueta `v1.0.0`.
9. Una declaración del uso de herramientas de IA: cuál has usado, para qué parte y qué has cambiado de lo que te propuso. Si no has usado ninguna, indícalo.

!!! salto-pagina-pdf ""

### 11. Evaluación

| Criterio { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Parte del criterio { .table-content .table-bg-principal .table-cl-secundario } | Qué se valora { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| **CE07-i** | Aplicación **creada** con librerías y *frameworks* | El módulo cumple los requisitos, la librería está aislada en un componente que la crea, la actualiza y la destruye, y la aplicación sigue siendo accesible y resistente a los fallos. |
| **CE07-i** | Aplicación **probada** | Las pruebas automáticas descubren los cinco defectos y las de aceptación se han hecho y anotado con sinceridad. |
| **CE07-i** | Aplicación **documentada** | El README permite usar el proyecto, el código explica lo que no se ve y la memoria justifica las decisiones. |

El profesorado te facilitará la rúbrica antes de empezar el proyecto.

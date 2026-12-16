# Laboratorios de DWEC · fuentes

Fuentes de los laboratorios interactivos del módulo. Cada laboratorio es un HTML que se publica en `docs/assets/upNN/` y se inserta en la página de su actividad.

## Carpetas

| Carpeta | Contenido |
|---|---|
| `motor/` | Motor común: `construir.py`, `core.js` (pestañas, retos, guardado, informe), `pdf.js`, `sintipos.js`, `arranque.js`, `base.css` y `extra.css` |
| `pagina-inicial/` | Página de FestWeb que muestran los laboratorios de la UP01 a la UP03 (`fw-css.txt`, `fw-html.txt`, `imagenes.json`) |
| `pruebas/` | Pruebas automáticas en Chrome sin ventana y en Node |
| `up01/` | A01.01–A01.03. `funciones.js` (ejecución del código del alumnado, salida) y `gitsim.js` (simulador de Git para la A01.03) |
| `up02/` | A02.01–A02.05. `programas.js`: ejecución de programas con `prompt()`, protección contra bucles infinitos y comparación de la salida |
| `up03/` | A03.01–A03.04. `ts.js`: comprobación con el compilador real de TypeScript. `preparar-typescript.sh`: genera los archivos del compilador |
| `up05/` | A05.01–A05.04. Ver `up05/README.md` |
| `up06/` | A06.01–A06.04. `asincrono.js`: reloj virtual, red simulada (`fetch`, `XMLHttpRequest`, `AbortController`, `navigator.onLine`) y modo en vivo con tiempo real. `funciones.js`: comprobaciones de la unidad |
| `up07/` | A07.01–A07.04. `api.js`: la API de FestWeb en memoria, con las mismas rutas que el servidor del alumnado. `funciones.js`: comprobaciones de la unidad |
| `up08/` | A08.01–A08.04. `vue.js`: convierte archivos `.vue` y los ejecuta con Vue, Vue Router y Pinia de verdad. `festweb/`: componentes de la aplicación que ya vienen hechos. `preparar-vue.sh`: descarga las librerías. `funciones.js`: comprobaciones de la unidad |
| `up09/` | A09.01–A09.04. `ejecutor.js`: ejecuta los archivos `.test.ts` del alumnado contra el código correcto y contra copias con un defecto. `tests/`: pruebas de referencia. `preparar-pruebas.sh`: genera `typescript.js` y `pruebas.js`. `funciones.js`: archivos de la unidad y ayudas para formularios |

## Generar los laboratorios

Cada unidad tiene su `build.py`. Desde la carpeta de la unidad:

```bash
python3 build.py ../../docs/assets/up01   # igual para up02, up03, up05, up06, up07, up08 y up09
```

Para probar sin tocar `docs/`, pasa otra carpeta de salida.

`motor/construir.py` monta el JavaScript de cada laboratorio así: comunes de la unidad + `sintipos` + `core` (con `pdf`) + extras del laboratorio + `aNNNN.js` + `arranque`. Las unidades reutilizan los comunes de las anteriores:

| Unidad | Comunes |
|---|---|
| UP01 | `up01/funciones.js` |
| UP02 | `up01/funciones.js`, `up02/programas.js` |
| UP03 | `up01/funciones.js`, `up02/programas.js`, `up03/ts.js` |
| UP05 | `up05/funciones.js` |
| UP06 | `up01/funciones.js`, `up02/programas.js`, `up06/asincrono.js` (y `up06/funciones.js` desde la A06.02). La página y las imágenes son las de la UP05 |
| UP07 | Los de la UP06, incluido `up06/funciones.js`, más `up07/api.js` y `up07/funciones.js` |
| UP08 | Los de la UP06, más `up07/api.js`, `up08/vue.js` y `up08/funciones.js`. `base.js` y `festweb/*.vue` se incluyen como texto: son los archivos del proyecto |
| UP09 | Los de la UP06, más `up07/api.js`, `up08/vue.js`, `up08/funciones.js` y `up09/funciones.js`. La A09.03 y la A09.04 añaden `up09/ejecutor.js` |

### Código asíncrono (UP06)

- Una comprobación (`chk`) puede devolver una promesa: el motor la espera antes de mostrar el resultado.
- Si la unidad define `globalesUnidad()`, sus objetos sustituyen a los del navegador en el código del alumnado. La UP06 lo usa para adelantar el reloj y simular la red: las pruebas no esperan tiempo real ni salen a Internet.
- El campo `panel` de cada laboratorio añade HTML a la columna izquierda. La UP06 lo usa para la **Red simulada**.
- `red` puede ser una función: recibe cada petición y decide la respuesta. La UP07 la usa para simular una API con estado.
- `nav` sustituye propiedades de `navigator` (por ejemplo, un navegador sin `share`), y `globalesExtra()` añade otros objetos simulados.

### Vue de verdad (UP08)

Los laboratorios de la UP08 cargan tres scripts que deben estar en la misma carpeta que los HTML: `vue.js`, `vue-router.js` y `pinia.js`. Se generan con Node y npm; solo hay que repetirlo para cambiar de versión:

```bash
cd up08 && bash preparar-vue.sh ../../docs/assets/up08
```

- `up08/vue.js` quita los tipos, interpreta `defineProps`, `defineEmits`, `defineModel` y `defineSlots`, y compila la plantilla en el navegador. No comprueba los tipos: eso se hace en el proyecto, con `npm run type-check`.
- Los avisos de Vue se muestran traducidos en la consola del laboratorio.
- En `core.js`, `ENLACES_VIVOS` permite que los enlaces de la página simulada funcionen, y `codigoPropio()` deja que una unidad cambie cómo se carga el código del alumnado.

### Vitest en el navegador (UP09)

Los laboratorios de la UP09 cargan `vue.js`, `vue-router.js` y `pinia.js` de la carpeta de la UP08, que debe estar junto a la suya, y dos scripts propios:

```bash
cd up09 && bash preparar-pruebas.sh ../../docs/assets/up09
```

- `typescript.js` es Sucrase: sustituye a `sintipos.js` para quitar los tipos de archivos completos. Si el código tiene un error de sintaxis, indica la línea.
- `pruebas.js` contiene el `expect()` y el `vi.fn()` de Vitest y el `mount()` de Vue Test Utils. `describe()`, `it()`, los ganchos, `vi.mock()` y el reloj falso son un ejecutor propio (`pruebas-entrada.js`), porque el de Vitest necesita Node.
- Los defectos de cada reto están en `DEFECTOS`, en `ejecutor.js`: cada uno sustituye un texto del código de referencia. Si se cambia la referencia y ya no se puede aplicar, el laboratorio lanza un error.
- `tests/*.test.ts` se pueden copiar a un proyecto real: pasan también con Vitest.

### Compilador de TypeScript (UP03)

Los laboratorios de la UP03 cargan dos scripts externos que deben estar en la misma carpeta que los HTML:

- `typescript.min.js`: el compilador de TypeScript 5.9.3, minificado (unos 3,6 MB; licencia Apache 2.0).
- `ts-entorno.js`: las declaraciones básicas (`lib`) y los mensajes de error en español.

Se generan con Node y npm:

```bash
bash up03/preparar-typescript.sh ../docs/assets/up03
```

Solo hay que volver a generarlos si cambia la versión de TypeScript.

## Cadena entre laboratorios

Dentro de cada unidad, los laboratorios guardan su progreso en `localStorage` y exportan el archivo del proyecto `FestWeb_UPNN_Nombre_Apellido.json` (formato `festweb-upNN`). El bloque «0. Punto de partida» permite continuar desde el navegador, desde el archivo o desde la versión del profesorado.

## Pruebas (`pruebas/`)

Las pruebas de navegador necesitan Google Chrome en la ruta de macOS. `runtest.sh` copia el laboratorio junto al original (para que carguen sus scripts externos), le inyecta un script, lo ejecuta en Chrome sin ventana e imprime el resultado:

```bash
pruebas/runtest.sh <laboratorio.html> <prueba.js>
```

| Prueba | Qué comprueba |
|---|---|
| `t-todo.js` | Resuelve todos los retos con la respuesta de referencia y genera el informe y el JSON. En la UP03, ejecutar con `VT=20000` |
| `t-mal2.js` | Primero una respuesta incorrecta (debe fallar) y después la correcta |
| `t-nav.js` | Partida desde el navegador. Con `PROF=<carpeta>` se comparte el perfil y se prueba la cadena completa |
| `t-arch.js` | Carga del archivo JSON y rechazo de un archivo incompleto (UP05). Ejecutar con `VT=20000` |
| `t-var.js` | Variantes de respuesta en el navegador |
| `t-variantes-a0501.js` … `t-variantes-a0504.js` | Errores verosímiles de la UP05 que deben fallar con una pista (también cuando el código lanza un error: `extraError`) |
| `t-variantes-up06.js` | Errores verosímiles de la UP06 que deben fallar con una pista |
| `t-variantes-up07.js` | Errores verosímiles de la UP07 que deben fallar con una pista |
| `t-variantes-up08.js` | Errores verosímiles de la UP08 que deben fallar con una pista. Ejecutar con `VT=120000` |
| `t-variantes-up09.js` | Errores verosímiles de la UP09 que deben fallar con una pista. Ejecutar con `VT=200000` |
| `t-programas.js` | En Node: `node pruebas/t-programas.js aNNNN variantes.json` prueba los retos de programas de la UP02 y la UP03 con variantes `{reto, esperado, codigo, nota}` |
| `prueba-sintipos.js` | En Node: la eliminación de tipos funciona con todas las referencias de la UP05 |

`shot.sh <laboratorio.html> <script.js> <salida.png> [alto]` hace una captura de pantalla.

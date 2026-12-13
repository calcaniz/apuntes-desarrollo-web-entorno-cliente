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

## Generar los laboratorios

Cada unidad tiene su `build.py`. Desde la carpeta de la unidad:

```bash
python3 build.py ../../docs/assets/up01   # igual para up02, up03 y up05
```

Para probar sin tocar `docs/`, pasa otra carpeta de salida.

`motor/construir.py` monta el JavaScript de cada laboratorio así: comunes de la unidad + `sintipos` + `core` (con `pdf`) + extras del laboratorio + `aNNNN.js` + `arranque`. Las unidades reutilizan los comunes de las anteriores:

| Unidad | Comunes |
|---|---|
| UP01 | `up01/funciones.js` |
| UP02 | `up01/funciones.js`, `up02/programas.js` |
| UP03 | `up01/funciones.js`, `up02/programas.js`, `up03/ts.js` |
| UP05 | `up05/funciones.js` |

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
| `t-programas.js` | En Node: `node pruebas/t-programas.js aNNNN variantes.json` prueba los retos de programas de la UP02 y la UP03 con variantes `{reto, esperado, codigo, nota}` |
| `prueba-sintipos.js` | En Node: la eliminación de tipos funciona con todas las referencias de la UP05 |

`shot.sh <laboratorio.html> <script.js> <salida.png> [alto]` hace una captura de pantalla.

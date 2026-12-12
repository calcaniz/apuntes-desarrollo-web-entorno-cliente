# Laboratorios de la UP05 · fuentes

Fuentes de los cuatro laboratorios interactivos de la UP05. El motor común y las pruebas se describen en `../README.md`. Cada laboratorio es un único HTML autocontenido que se publica en `docs/assets/up05/`.

| Actividad | Fuente propia | HTML generado |
|---|---|---|
| A05.01 Utilidades de formato | `a0501.js` | `laboratorio-formato.html` |
| A05.02 Buscador del catálogo | `a0502.js` | `laboratorio-colecciones.html` |
| A05.03 Favoritos y datos guardados | `a0503.js` | `laboratorio-almacenamiento.html` |
| A05.04 Módulos, depuración y documentación | `a0504.js` | `laboratorio-modulos.html` |

## Generar los laboratorios

Desde esta carpeta:

```bash
python3 build.py ../../docs/assets/up05
```

`build.py` genera los cuatro HTML. Para probar sin tocar `docs/`, pásale otra carpeta de salida.

## Qué contiene cada archivo

| Archivo | Contenido |
|---|---|
| `funciones.js` | Catálogo `FN` con las 17 funciones de la cadena (enunciado, referencia y pruebas) y `CONSTANTES` |
| `motor/sintipos.js` | Quita las anotaciones de TypeScript para ejecutar el código del alumnado |
| `motor/core.js` | Motor común: pestañas, retos, punto de partida, guardado, informe. Incluye `pdf.js` en el marcador `/*PDF*/` |
| `motor/pdf.js` | Generación del informe en PDF |
| `comun.js` | Datos y casos compartidos por A05.02–A05.04 (8 eventos, buscador) |
| `persistencia.js` | Aplicación con almacenamiento compartida por A05.03 y A05.04 |
| `a0501.js` … `a0504.js` | Bloques y retos de cada laboratorio (`LAB`) |
| `motor/arranque.js` | Arranque del laboratorio; rota las opciones de los tests |
| `motor/base.css`, `motor/extra.css` | Estilos del laboratorio |
| `fw-css.txt`, `fw-html.txt`, `fw-img.txt` | Página de FestWeb que se muestra en el laboratorio |
| `imgs.py` | Variantes de las imágenes para los eventos nuevos (A05.02 en adelante) |

Orden de montaje del JavaScript: `funciones` + `sintipos` + `core` (con `pdf`) + `comun` (salvo A05.01) + `persistencia` (A05.03 y A05.04) + `aNNNN` + `arranque`.

## Cadena entre laboratorios

- Todos guardan en la misma clave de `localStorage`, `dwec-festweb-up05`.
- Cada uno exporta `FestWeb_UP05_Nombre_Apellido.json` (formato `festweb-up05`).
- `LAB.necesita` indica qué actividades previas hacen falta y `LAB.cadena` qué funciones se heredan. El bloque «0. Punto de partida» permite partir del navegador, del archivo JSON o de la versión del profesorado.

## Pruebas

Las pruebas están en `laboratorios/pruebas/` y se describen en el README general (`../README.md`).

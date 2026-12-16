"""Constructor común de los laboratorios de DWEC.

Cada unidad tiene su carpeta (laboratorios/upNN) con:
  - fw-css.txt, fw-html.txt: la página de FestWeb que se muestra a la izquierda;
  - las fuentes JavaScript propias de la unidad y una por laboratorio (aNNNN.js);
  - build.py, que llama a construir() con la lista de laboratorios.

El JavaScript de cada laboratorio se monta así:
  comunes de la unidad + sintipos + core (con pdf) + extras del laboratorio + aNNNN.js + arranque
"""
import os

MOTOR = os.path.dirname(os.path.abspath(__file__))


def _leer(carpeta, nombre):
    with open(os.path.join(carpeta, nombre), encoding="utf-8") as f:
        return f.read()


def construir(unidad_dir, labs, salida, comunes=("funciones.js",), imagenes="{}", pagina_dir=None, scripts=()):
    """labs: {clave: dict(archivo, titulo, sub, alm=False, extras=[...], imagenes=None, panel="")}
    panel: HTML de un panel propio de la unidad, entre el almacenamiento y la consola (UP06: la red simulada).
    pagina_dir: carpeta con fw-css.txt y fw-html.txt (por defecto, la de la unidad).
    scripts: archivos JavaScript externos que la página carga antes que el laboratorio
    (rutas relativas a la página, por ejemplo el compilador de TypeScript de la UP03)."""
    m = lambda n: _leer(MOTOR, n)
    u = lambda n: _leer(unidad_dir, n)
    p = lambda n: _leer(pagina_dir or unidad_dir, n)
    for clave, meta in labs.items():
        if not os.path.exists(os.path.join(unidad_dir, clave + ".js")):
            continue
        ident = "A" + clave[1:3] + "." + clave[3:]
        alm = meta.get("alm", False)
        alm_panel = '''    <details class="panel" open>
      <summary>Almacenamiento del navegador (simulado) <span><button class="btn mini" id="btnAlmacen">Vaciar</button></span></summary>
      <div class="almacen" id="almacen"></div>
    </details>
''' if alm else ""
        recargar = '<button class="btn mini" id="btnRecargar" title="Vuelve a ejecutar el programa conservando el almacenamiento, como al recargar la página">Recargar la página</button> ' if alm else ""
        imgs = meta.get("imagenes") or imagenes
        js = ("(function(){\n\"use strict\";\n"
              + "".join(u(n) for n in comunes)
              + m("sintipos.js")
              + m("core.js").replace("/*PDF*/", m("pdf.js"))
              + "".join(u(n) for n in meta.get("extras", []))
              + u(clave + ".js")
              + m("arranque.js")
              + "})();\n")
        # dentro de <script>, estos textos cerrarían la etiqueta (UP08: archivos .vue)
        js = js.replace("</script", "<\\/script").replace("<!--", "<\\!--")
        consola_abierta = " open"
        externos = "".join(f'<script src="{x}"></script>\n' for x in scripts)
        html = f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{meta["titulo"]} · {ident}</title>
<style>
{m("base.css")}{m("extra.css")}</style>
</head>
<body>
<header>
  <h1>🔬 {meta["titulo"]} · {ident} · {meta["sub"]}</h1>
  <div class="prog"><span id="progTxt">0 de 0 retos</span><div class="barra"><i id="progBar"></i></div></div>
</header>
<div class="aviso" id="avisoSto" hidden>El navegador no permite guardar el progreso. No cierres esta página hasta descargar el informe y el archivo del proyecto.</div>

<main>
  <div class="col-izq">
    <div class="panel">
      <h2>FestWeb <span>{recargar}<button class="btn mini" id="btnLimpiar">Quitar resaltado</button> <button class="btn mini" id="btnRestaurar" title="Vuelve al estado inicial y registra de nuevo el código del bloque">Reiniciar página</button></span></h2>
      <div class="vista" id="vista"><div class="sizer" id="sizer"><div class="lienzo" id="lienzo"><iframe id="fw" title="Página de FestWeb"></iframe><div class="capa" id="capa"></div></div></div></div>
    </div>
    <details class="panel">
      <summary>Árbol DOM del documento <span style="font-weight:400">▾</span></summary>
      <div class="arbol" id="arbol"></div>
    </details>
{alm_panel}{meta.get("panel", "")}    <details class="panel"{consola_abierta}>
      <summary>Consola <span><button class="btn mini" id="btnConsola">Limpiar</button></span></summary>
      <div class="consola" id="consola"></div>
    </details>
  </div>

  <div class="col-der">
    <div class="tabs" id="tabs" role="tablist"></div>
    <div id="contenido"></div>
  </div>
</main>

<script type="text/plain" id="fw-css">{p("fw-css.txt")}</script>
<script type="text/plain" id="fw-html">{p("fw-html.txt")}</script>
<script type="application/json" id="fw-img">{imgs}</script>
{externos}<script>
{js}</script>
</body>
</html>
'''
        with open(os.path.join(salida, meta["archivo"]), "w", encoding="utf-8") as f:
            f.write(html)
        print("ok", clave)

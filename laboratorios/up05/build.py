import sys, os, json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from imgs import variantes
D=os.path.dirname(os.path.abspath(__file__))
def r(n): return open(os.path.join(D,n),encoding="utf-8").read()
LABS={
 "a0501":dict(archivo="laboratorio-formato.html",titulo="Laboratorio de funciones",sub="Utilidades de formato",alm=False),
 "a0502":dict(archivo="laboratorio-colecciones.html",titulo="Laboratorio de colecciones",sub="Buscador del catálogo",alm=False),
 "a0503":dict(archivo="laboratorio-almacenamiento.html",titulo="Laboratorio de almacenamiento",sub="Favoritos y datos guardados",alm=True),
 "a0504":dict(archivo="laboratorio-modulos.html",titulo="Laboratorio de calidad",sub="Módulos, depuración y documentación",alm=True),
}
def build(k,meta,out):
    ident="A"+k[1:3]+"."+k[3:]
    alm_panel='''    <details class="panel" open>
      <summary>Almacenamiento del navegador (simulado) <span><button class="btn mini" id="btnAlmacen">Vaciar</button></span></summary>
      <div class="almacen" id="almacen"></div>
    </details>
''' if meta["alm"] else ""
    recargar='<button class="btn mini" id="btnRecargar" title="Vuelve a ejecutar el programa conservando el almacenamiento, como al recargar la página">Recargar la página</button> ' if meta["alm"] else ""
    imgs=r("fw-img.txt") if k=="a0501" else json.dumps(variantes())
    js="(function(){\n\"use strict\";\n"+r("funciones.js")+r("sintipos.js")+r("core.js").replace("/*PDF*/",r("pdf.js"))+(r("comun.js") if k!="a0501" else "")+(r("persistencia.js") if k in("a0503","a0504") else "")+r(k+".js")+r("arranque.js")+"})();\n"
    html=f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{meta["titulo"]} · {ident}</title>
<style>
{r("base.css")}{r("extra.css")}</style>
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
{alm_panel}    <details class="panel" open>
      <summary>Consola <span><button class="btn mini" id="btnConsola">Limpiar</button></span></summary>
      <div class="consola" id="consola"></div>
    </details>
  </div>

  <div class="col-der">
    <div class="tabs" id="tabs" role="tablist"></div>
    <div id="contenido"></div>
  </div>
</main>

<script type="text/plain" id="fw-css">{r("fw-css.txt")}</script>
<script type="text/plain" id="fw-html">{r("fw-html.txt")}</script>
<script type="application/json" id="fw-img">{imgs}</script>
<script>
{js}</script>
</body>
</html>
'''
    open(out,"w",encoding="utf-8").write(html)
OUT=sys.argv[1]
for k,meta in LABS.items():
    if os.path.exists(os.path.join(D,k+".js")):
        build(k,meta,os.path.join(OUT,meta["archivo"])); print("ok",k)

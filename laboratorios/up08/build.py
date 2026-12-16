"""Laboratorios de la UP08. Uso: python3 build.py <carpeta de salida>
Antes, una sola vez: bash preparar-vue.sh <carpeta de salida> (copia Vue, Vue Router y Pinia)."""
import os, sys, json, glob
D = os.path.dirname(os.path.abspath(__file__))
UP05, UP06, UP07 = (os.path.join(D, "..", u) for u in ("up05", "up06", "up07"))
sys.path.insert(0, os.path.join(D, "..", "motor"))
sys.path.insert(0, UP05)
from construir import construir
from imgs import variantes

# festweb/*.vue y base.js: los archivos de la aplicación, como texto
leer = lambda f: open(f, encoding="utf-8").read()
fuentes = {os.path.basename(f): leer(f).strip() for f in sorted(glob.glob(os.path.join(D, "festweb", "*.vue")))}
con_barra = lambda x: json.dumps(x, ensure_ascii=False).replace("</", "<\\/").replace("<!--", "<\\!--")
GENERADO = os.path.join(D, "fuentes.generado.js")
with open(GENERADO, "w", encoding="utf-8") as f:
    f.write("const FUENTES=" + con_barra(fuentes) + ";\nconst BASE8=" + con_barra(leer(os.path.join(D, "base.js"))) + ";\n")

select = lambda ident, titulo, ops: f'<select id="{ident}" aria-label="{titulo}">' + "".join(f'<option value="{v}">{t}</option>' for v, t in ops) + "</select>"
RED = select("selRed", "Situación de la red", [("normal", "Red normal"), ("lenta", "Red lenta (4 s)"), ("500", "El servidor falla (500)"), ("503", "Dos fallos seguidos (503)"), ("sin", "Sin conexión")])
RECARGAR = '<button class="btn mini" id="btnRecargar" title="Vuelve a ejecutar el programa, como al recargar la página">Recargar la página</button>'
PANEL_RED = f'''    <details class="panel" open>
      <summary>Red simulada <span>{RED} {RECARGAR}</span></summary>
      <div class="almacen" id="red"></div>
    </details>
'''
BARRA = '''    <div class="panel">
      <h2>Barra de direcciones (simulada) <span id="tituloDoc" style="font-weight:400"></span></h2>
      <div class="acc" style="padding:8px;margin:0"><button class="btn mini" data-nav="atras" aria-label="Atrás">←</button> <button class="btn mini" data-nav="adelante" aria-label="Adelante">→</button> <input type="text" id="dir" aria-label="Dirección" value="localhost:5173/" spellcheck="false" style="flex:1;min-width:160px"> <button class="btn mini" data-nav="ir">Ir</button></div>
    </div>
'''
NAVEGADOR = '''    <div class="panel">
      <h2>Navegador simulado <span>''' + select("selNav", "Navegador simulado", [("con", "Con closedBy y transiciones"), ("sin", "Sin closedBy ni transiciones")]) + '''</span></h2>
    </div>
'''
EXTRAS = ["../up07/api.js", "fuentes.generado.js", "vue.js", "funciones.js"]
LABS = {
    "a0801": dict(archivo="laboratorio-componentes.html", titulo="Laboratorio de componentes", sub="Piezas reutilizables", panel=PANEL_RED, extras=EXTRAS),
    "a0802": dict(archivo="laboratorio-rutas.html", titulo="Laboratorio de rutas", sub="Una dirección para cada vista", panel=BARRA + PANEL_RED, extras=EXTRAS),
    "a0803": dict(archivo="laboratorio-pinia.html", titulo="Laboratorio de Pinia", sub="Un estado para toda la aplicación", alm=True, panel=BARRA + PANEL_RED.replace(RECARGAR, ""), extras=EXTRAS),
    "a0804": dict(archivo="laboratorio-facetas.html", titulo="Laboratorio de facetas y navegadores", sub="Tres facetas y varios navegadores", panel=NAVEGADOR + BARRA + PANEL_RED, extras=EXTRAS),
}
# La red y el reloj simulados son los de la UP06 (asincrono.js); la API en memoria, la de la UP07 (api.js).
construir(D, LABS, sys.argv[1], comunes=("../up01/funciones.js", "../up02/programas.js", "../up06/asincrono.js"),
          imagenes=json.dumps(variantes()), pagina_dir=UP05)
os.remove(GENERADO)

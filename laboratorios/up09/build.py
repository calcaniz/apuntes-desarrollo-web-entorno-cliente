"""Laboratorios de la UP09. Uso: python3 build.py <carpeta de salida>
Antes, una sola vez: bash preparar-pruebas.sh <carpeta de salida> (Sucrase, Vitest y Vue Test Utils).
Vue, Vue Router y Pinia son los de la UP08: la carpeta up08 debe estar junto a la de salida."""
import os, sys, json, glob
D = os.path.dirname(os.path.abspath(__file__))
UP05, UP08 = (os.path.join(D, "..", u) for u in ("up05", "up08"))
sys.path.insert(0, os.path.join(D, "..", "motor"))
sys.path.insert(0, UP05)
from construir import construir
from imgs import variantes

leer = lambda f: open(f, encoding="utf-8").read()
fuentes = {os.path.basename(f): leer(f).strip() for c in (UP08, D) for f in sorted(glob.glob(os.path.join(c, "festweb", "*.vue")))}
con_barra = lambda x: json.dumps(x, ensure_ascii=False).replace("</", "<\\/").replace("<!--", "<\\!--")
# tests/*.test.ts: las pruebas de referencia de la A09.03 y la A09.04
tests = {os.path.basename(f).split(".")[0]: leer(f).strip() for f in sorted(glob.glob(os.path.join(D, "tests", "*.ts")))}
GENERADO = os.path.join(D, "fuentes.generado.js")
with open(GENERADO, "w", encoding="utf-8") as f:
    f.write("const FUENTES=" + con_barra(fuentes) + ";\nconst BASE8=" + con_barra(leer(os.path.join(UP08, "base.js"))) + ";\nconst TESTS=" + con_barra(tests) + ";\n")

select = lambda ident, titulo, ops: f'<select id="{ident}" aria-label="{titulo}">' + "".join(f'<option value="{v}">{t}</option>' for v, t in ops) + "</select>"
RED = select("selRed", "Situación de la red", [("normal", "Red normal"), ("lenta", "Red lenta (4 s)"), ("500", "El servidor falla (500)"), ("503", "Dos fallos seguidos (503)"), ("sin", "Sin conexión")])
PANEL = f'''    <div class="panel">
      <h2>Barra de direcciones (simulada) <span id="tituloDoc" style="font-weight:400"></span></h2>
      <div class="acc" style="padding:8px;margin:0"><button class="btn mini" data-nav="atras" aria-label="Atrás">←</button> <button class="btn mini" data-nav="adelante" aria-label="Adelante">→</button> <input type="text" id="dir" aria-label="Dirección" value="localhost:5173/" spellcheck="false" style="flex:1;min-width:160px"> <button class="btn mini" data-nav="ir">Ir</button></div>
    </div>
    <details class="panel" open>
      <summary>Red simulada <span>{RED} <button class="btn mini" id="btnRecargar" title="Vuelve a ejecutar el programa, como al recargar la página">Recargar la página</button></span></summary>
      <div class="almacen" id="red"></div>
    </details>
'''
comun = dict(panel=PANEL, extras=["../up07/api.js", "fuentes.generado.js", "../up08/vue.js", "../up08/funciones.js", "funciones.js"])
con_pruebas = dict(panel=PANEL, extras=comun["extras"] + ["ejecutor.js"])
LABS = {
    "a0901": dict(archivo="laboratorio-formularios.html", titulo="Laboratorio de formularios", sub="Reglas que se reutilizan", **comun),
    "a0902": dict(archivo="laboratorio-patrones.html", titulo="Laboratorio de expresiones regulares", sub="Patrones para validar", **comun),
    "a0903": dict(archivo="laboratorio-pruebas.html", titulo="Laboratorio de pruebas unitarias", sub="Pruebas que encuentran defectos", **con_pruebas),
    "a0904": dict(archivo="laboratorio-pruebas-componentes.html", titulo="Laboratorio de pruebas de componentes", sub="Probar y documentar", **con_pruebas),
}
construir(D, LABS, sys.argv[1], comunes=("../up01/funciones.js", "../up02/programas.js", "../up06/asincrono.js"),
          imagenes=json.dumps(variantes()), pagina_dir=UP05, scripts=("typescript.js",))
os.remove(GENERADO)

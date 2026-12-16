"""Laboratorios de la UP06. Uso: python3 build.py <carpeta de salida>"""
import os, sys, json
D = os.path.dirname(os.path.abspath(__file__))
UP05 = os.path.join(D, "..", "up05")
sys.path.insert(0, os.path.join(D, "..", "motor"))
sys.path.insert(0, UP05)
from construir import construir
from imgs import variantes


def panel_red(opciones, peticiones=True):
    """Panel «Red simulada»: la situación de la red afecta a la página de la izquierda, no a las pruebas."""
    ops = "".join(f'<option value="{v}">{t}</option>' for v, t in opciones)
    lista = '\n      <div class="almacen" id="red"></div>' if peticiones else '\n      <div class="almacen"><div class="vacia">Elige la situación y pulsa «Recargar la página».</div></div>'
    return f'''    <details class="panel" open>
      <summary>Red simulada <span><select id="selRed" aria-label="Situación de la red">{ops}</select> <button class="btn mini" id="btnRecargar" title="Vuelve a ejecutar el programa, como al recargar la página">Recargar la página</button></span></summary>{lista}
    </details>
'''


SIMPLE = panel_red([("normal", "Con conexión"), ("sin", "Sin conexión")], peticiones=False)
COMPLETO = panel_red([("normal", "Normal"), ("lenta", "Muy lenta (12 s)"), ("sin", "Sin conexión"), ("500", "Error 500 en los eventos"), ("resenas", "Fallan las reseñas")])

LABS = {
    "a0601": dict(archivo="laboratorio-asincronia.html", titulo="Laboratorio de asincronía", sub="El orden de ejecución"),
    "a0602": dict(archivo="laboratorio-promesas.html", titulo="Laboratorio de promesas", sub="Una carga con promesas", panel=SIMPLE, extras=["funciones.js"]),
    "a0603": dict(archivo="laboratorio-async-await.html", titulo="Laboratorio de async y await", sub="El catálogo que carga", panel=SIMPLE, extras=["funciones.js"]),
    "a0604": dict(archivo="laboratorio-peticiones.html", titulo="Laboratorio de peticiones", sub="Pedir, esperar y cancelar", panel=COMPLETO, extras=["funciones.js"]),
}

# funciones.js (UP01) aporta chkHuecos(); programas.js (UP02), difLineas(), sinComentarios(), protegerBucles() y las reglas R.
# La página y las imágenes de FestWeb son las de la UP05.
construir(D, LABS, sys.argv[1], comunes=("../up01/funciones.js", "../up02/programas.js", "asincrono.js"),
          imagenes=json.dumps(variantes()), pagina_dir=UP05)

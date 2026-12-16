"""Laboratorios de la UP07. Uso: python3 build.py <carpeta de salida>"""
import os, sys, json
D = os.path.dirname(os.path.abspath(__file__))
UP05, UP06 = (os.path.join(D, "..", u) for u in ("up05", "up06"))
sys.path.insert(0, os.path.join(D, "..", "motor"))
sys.path.insert(0, UP05)
from construir import construir
from imgs import variantes

OPCIONES = [("normal", "Normal"), ("lenta", "Lenta (4 s)"), ("500", "El servidor falla (500)"),
            ("503", "Dos fallos seguidos (503)"), ("sin", "Sin conexión")]
PANEL = '''    <details class="panel" open>
      <summary>Red simulada <span><select id="selRed" aria-label="Situación de la red">%s</select> <button class="btn mini" id="btnRecargar" title="Vuelve a ejecutar el programa, como al recargar la página">Recargar la página</button></span></summary>
      <div class="almacen" id="red"></div>
    </details>
''' % "".join(f'<option value="{v}">{t}</option>' for v, t in OPCIONES)

EXTRAS = ["../up06/funciones.js", "api.js", "funciones.js"]
LABS = {
    "a0701": dict(archivo="laboratorio-api.html", titulo="Laboratorio de la API", sub="El catálogo desde la API", panel=PANEL, extras=EXTRAS),
    "a0702": dict(archivo="laboratorio-envio.html", titulo="Laboratorio de envío de datos", sub="Crear y borrar sin recargar", panel=PANEL, extras=EXTRAS),
    "a0703": dict(archivo="laboratorio-formatos.html", titulo="Laboratorio de formatos", sub="Carteles, programas y exportación", panel=PANEL, extras=EXTRAS),
    "a0704": dict(archivo="laboratorio-compatibilidad.html", titulo="Laboratorio de compatibilidad", sub="FestWeb en cualquier navegador", panel=PANEL, extras=EXTRAS),
}

# La red y el reloj simulados son los de la UP06 (asincrono.js); la API en memoria está en api.js.
construir(D, LABS, sys.argv[1], comunes=("../up01/funciones.js", "../up02/programas.js", "../up06/asincrono.js"),
          imagenes=json.dumps(variantes()), pagina_dir=UP05)

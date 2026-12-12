"""Laboratorios de la UP02. Uso: python3 build.py <carpeta de salida>"""
import os, sys
D = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(D, "..", "motor"))
from construir import construir

PAGINA = os.path.join(D, "..", "pagina-inicial")
with open(os.path.join(PAGINA, "imagenes.json"), encoding="utf-8") as f:
    IMAGENES = f.read()

LABS = {
    "a0201": dict(archivo="laboratorio-datos.html", titulo="Laboratorio de datos", sub="Datos de un evento"),
    "a0202": dict(archivo="laboratorio-expresiones.html", titulo="Laboratorio de expresiones", sub="Cálculo del precio"),
    "a0203": dict(archivo="laboratorio-decisiones.html", titulo="Laboratorio de decisiones", sub="Decisiones en la inscripción"),
    "a0204": dict(archivo="laboratorio-bucles.html", titulo="Laboratorio de bucles", sub="Simulación de venta"),
    "a0205": dict(archivo="laboratorio-depuracion.html", titulo="Laboratorio de depuración", sub="Revisión y depuración"),
}

# funciones.js de la UP01 aporta ejecutarPrograma(), htmlSalida() y chkHuecos()
construir(D, LABS, sys.argv[1], comunes=("../up01/funciones.js", "programas.js"), imagenes=IMAGENES, pagina_dir=PAGINA)

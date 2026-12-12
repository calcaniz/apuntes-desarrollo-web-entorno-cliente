"""Laboratorios de la UP05. Uso: python3 build.py <carpeta de salida>"""
import os, sys, json
D = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, D)
sys.path.insert(0, os.path.join(D, "..", "motor"))
from construir import construir
from imgs import variantes

with open(os.path.join(D, "fw-img.txt"), encoding="utf-8") as f:
    IMG_A0501 = f.read()
VARIANTES = json.dumps(variantes())

LABS = {
    "a0501": dict(archivo="laboratorio-formato.html", titulo="Laboratorio de funciones", sub="Utilidades de formato", imagenes=IMG_A0501),
    "a0502": dict(archivo="laboratorio-colecciones.html", titulo="Laboratorio de colecciones", sub="Buscador del catálogo", extras=["comun.js"]),
    "a0503": dict(archivo="laboratorio-almacenamiento.html", titulo="Laboratorio de almacenamiento", sub="Favoritos y datos guardados", alm=True, extras=["comun.js", "persistencia.js"]),
    "a0504": dict(archivo="laboratorio-modulos.html", titulo="Laboratorio de calidad", sub="Módulos, depuración y documentación", alm=True, extras=["comun.js", "persistencia.js"]),
}

construir(D, LABS, sys.argv[1], comunes=("funciones.js",), imagenes=VARIANTES)

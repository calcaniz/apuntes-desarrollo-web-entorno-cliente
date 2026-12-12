"""Laboratorios de la UP01. Uso: python3 build.py <carpeta de salida>"""
import os, sys
D = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(D, "..", "motor"))
from construir import construir

PAGINA = os.path.join(D, "..", "pagina-inicial")
with open(os.path.join(PAGINA, "imagenes.json"), encoding="utf-8") as f:
    IMAGENES = f.read()

LABS = {
    "a0101": dict(archivo="laboratorio-arquitectura.html", titulo="Laboratorio de arquitectura", sub="Anatomía de FestWeb"),
    "a0102": dict(archivo="laboratorio-navegador.html", titulo="Laboratorio del navegador", sub="FestWeb en el navegador"),
    "a0103": dict(archivo="laboratorio-herramientas.html", titulo="Laboratorio de herramientas", sub="El repositorio de FestWeb", extras=["gitsim.js"]),
}

construir(D, LABS, sys.argv[1], comunes=("funciones.js",), imagenes=IMAGENES, pagina_dir=PAGINA)

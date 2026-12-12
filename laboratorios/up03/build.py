"""Laboratorios de la UP03. Uso: python3 build.py <carpeta de salida>

Los laboratorios cargan dos archivos compartidos que deben estar en la misma carpeta que ellos:
typescript.min.js y ts-entorno.js. Se generan con preparar-typescript.sh."""
import os, sys
D = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(D, "..", "motor"))
from construir import construir

PAGINA = os.path.join(D, "..", "pagina-inicial")
with open(os.path.join(PAGINA, "imagenes.json"), encoding="utf-8") as f:
    IMAGENES = f.read()

LABS = {
    "a0301": dict(archivo="laboratorio-tipos.html", titulo="Laboratorio de tipos", sub="Modelado inicial"),
    "a0302": dict(archivo="laboratorio-clases.html", titulo="Laboratorio de clases", sub="La clase Evento"),
    "a0303": dict(archivo="laboratorio-metodos.html", titulo="Laboratorio de métodos", sub="Comportamiento y reservas"),
    "a0304": dict(archivo="laboratorio-modelo.html", titulo="Laboratorio del modelo", sub="Modelo de objetos de FestWeb"),
}

construir(D, LABS, sys.argv[1], comunes=("../up01/funciones.js", "../up02/programas.js", "ts.js"),
          imagenes=IMAGENES, pagina_dir=PAGINA, scripts=("typescript.min.js", "ts-entorno.js"))

if not os.path.exists(os.path.join(sys.argv[1], "typescript.min.js")):
    print("Aviso: falta typescript.min.js en la carpeta de salida. Ejecuta preparar-typescript.sh.")

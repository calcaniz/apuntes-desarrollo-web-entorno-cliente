#!/bin/bash
# $1 lab html, $2 js snippet file, $3 output png, $4 height
T=$(mktemp -d "${TMPDIR:-/tmp}/lab-up05.XXXX")
# la copia se escribe junto al laboratorio para que carguen sus scripts externos (UP03)
H="$(dirname "$1")/.prueba-$$.html"
trap 'rm -rf "$T" "$H"' EXIT
python3 - "$1" "$2" "$H" <<'PY'
import sys
h=open(sys.argv[1]).read(); t=open(sys.argv[2]).read()
i=h.rfind("</body>"); open(sys.argv[3],"w").write(h[:i]+"<script>\n"+t+"\n</script>\n"+h[i:])
PY
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --no-first-run --user-data-dir="$T/prof" --virtual-time-budget=3000 --window-size=1100,${4:-1400} --screenshot="$3" "file://$(cd "$(dirname "$H")" && pwd)/$(basename "$H")" 2>/dev/null

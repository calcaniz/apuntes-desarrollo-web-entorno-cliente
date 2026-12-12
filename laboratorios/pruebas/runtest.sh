#!/bin/bash
# $1 = lab html, $2 = test js
T=$(mktemp -d "${TMPDIR:-/tmp}/lab-up05.XXXX")
# la copia se escribe junto al laboratorio para que carguen sus scripts externos (UP03)
H="$(dirname "$1")/.prueba-$$.html"
trap 'rm -rf "$T" "$H"' EXIT
python3 - "$1" "$2" "$H" <<'PY'
import sys
h=open(sys.argv[1]).read(); t=open(sys.argv[2]).read()
i=h.rfind("</body>"); open(sys.argv[3],"w").write(h[:i]+"<script>\n"+t+"\n</script>\n"+h[i:])
PY
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --no-first-run --user-data-dir="${PROF:-$T/prof}" --virtual-time-budget=${VT:-4000} --dump-dom "file://$(cd "$(dirname "$H")" && pwd)/$(basename "$H")" 2>/dev/null | python3 -c "
import sys,re,html
d=sys.stdin.read(); m=re.search(r'<pre id=\"RESULT\">(.*?)</pre>',d,re.S); print(html.unescape(m.group(1)) if m else 'SIN RESULTADO\n'+d[-1500:])"

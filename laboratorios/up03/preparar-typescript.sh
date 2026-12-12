#!/bin/bash
# Genera los dos archivos compartidos por los laboratorios de la UP03:
#   typescript.min.js  — el compilador de TypeScript, minificado (licencia Apache 2.0)
#   ts-entorno.js      — las declaraciones básicas (lib) y los mensajes de error en español
# Uso: bash preparar-typescript.sh <carpeta de salida>   (normalmente ../../docs/assets/up03)
set -e
VERSION=5.9.3
SALIDA=$(cd "$1" && pwd)
T=$(mktemp -d "${TMPDIR:-/tmp}/ts-lab.XXXX")
trap 'rm -rf "$T"' EXIT
cd "$T"
npm init -y >/dev/null
npm install --silent --no-audit --no-fund typescript@$VERSION esbuild >/dev/null
npx esbuild node_modules/typescript/lib/typescript.js --minify --legal-comments=inline --log-level=warning --outfile="$SALIDA/typescript.min.js"
node - "$SALIDA/ts-entorno.js" <<'JS'
const fs=require("fs"), path=require("path");
const L=path.join("node_modules","typescript","lib");
const libs=["lib.decorators.d.ts","lib.decorators.legacy.d.ts","lib.es5.d.ts","lib.es2015.core.d.ts","lib.es2015.collection.d.ts","lib.es2015.symbol.d.ts",
  "lib.es2015.symbol.wellknown.d.ts","lib.es2015.iterable.d.ts","lib.es2015.generator.d.ts","lib.es2015.promise.d.ts"];
let lib=libs.map(f=>fs.readFileSync(path.join(L,f),"utf8").replace(/^\/\/\/\s*<reference\s+lib=.*$/gm,"")).join("\n");
lib+=`
/* Entorno del laboratorio: consola, prompt() y alert() */
declare var console: { log(...datos: any[]): void; info(...datos: any[]): void; warn(...datos: any[]): void; error(...datos: any[]): void; };
declare function prompt(mensaje?: string, valorPorDefecto?: string): string | null;
declare function alert(mensaje?: any): void;
`;
const es=fs.readFileSync(path.join(L,"es","diagnosticMessages.generated.json"),"utf8");
fs.writeFileSync(process.argv[2],"/* Generado por laboratorios/up03/preparar-typescript.sh: declaraciones de TypeScript (Apache 2.0) y mensajes en español */\nwindow.TS_LIB="+JSON.stringify(lib)+";\nwindow.TS_ES="+es+";\n");
JS
ls -la "$SALIDA/typescript.min.js" "$SALIDA/ts-entorno.js"

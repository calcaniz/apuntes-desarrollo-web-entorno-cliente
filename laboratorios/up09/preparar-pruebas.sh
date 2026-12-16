#!/bin/bash
# Genera los dos archivos que comparten los laboratorios de la UP09. Uso: bash preparar-pruebas.sh <carpeta de salida>
#   typescript.js  quita los tipos del código del alumnado (Sucrase)
#   pruebas.js     expect() y vi.fn() de Vitest, mount() de Vue Test Utils y un ejecutor de pruebas para el navegador
# Vue, Vue Router y Pinia se comparten con la UP08 (../up08/*.js).
set -e
AQUI=$(cd "$(dirname "$0")" && pwd); SALIDA=$(cd "$1" && pwd)
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
cp "$AQUI"/pruebas-entrada.js "$TMP"/entrada.js
cd "$TMP"
npm init -y >/dev/null
npm install --silent --no-audit --no-fund vue@3.5.47 @vue/compiler-dom@3.5.47 @vitest/expect@5.1.2 @vitest/spy@5.1.2 @vue/test-utils@2.6.0 sucrase@3 esbuild >/dev/null
echo 'export { transform } from "sucrase";' > ts.js
cat > generar.mjs <<'JS'
import { build } from "esbuild";
const salida = process.argv[2], comun = { bundle: true, format: "iife", minify: true, legalComments: "none", logLevel: "warning", platform: "browser", define: { "process.env.NODE_ENV": '"production"' } };
const sustituir = { name: "sustituir", setup(b) {
  b.onResolve({ filter: /^(vue|@vue\/server-renderer)$/ }, (a) => ({ path: a.path, namespace: "global" }));
  b.onLoad({ filter: /.*/, namespace: "global" }, (a) => ({ contents: a.path === "vue" ? "module.exports = globalThis.Vue;" : "module.exports = {};" }));
} };
await build({ ...comun, entryPoints: ["ts.js"], globalName: "Sucrase", outfile: salida + "/typescript.js" });
await build({ ...comun, entryPoints: ["entrada.js"], outfile: salida + "/pruebas.js", plugins: [sustituir] });
JS
node generar.mjs "$SALIDA"
ls -la "$SALIDA"/*.js

#!/bin/bash
# Copia Vue, Vue Router y Pinia junto a los laboratorios de la UP08. Uso: bash preparar-vue.sh <carpeta de salida>
# Vue se copia en su versión de desarrollo (con avisos), minificada; las otras dos, en su versión de producción.
set -e
VUE=3.5.47; ROUTER=5.7.1; PINIA=4.1.0
SALIDA=$(cd "$1" && pwd)
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
cd "$TMP"
npm init -y >/dev/null
npm install --silent --no-audit --no-fund vue@$VUE vue-router@$ROUTER pinia@$PINIA esbuild >/dev/null
npx esbuild node_modules/vue/dist/vue.global.js --minify-whitespace --minify-syntax --legal-comments=inline --log-level=warning --outfile="$SALIDA/vue.js"
cp node_modules/vue-router/dist/vue-router.global.prod.js "$SALIDA/vue-router.js"
cp node_modules/pinia/dist/pinia.iife.prod.js "$SALIDA/pinia.js"
ls -la "$SALIDA"/*.js

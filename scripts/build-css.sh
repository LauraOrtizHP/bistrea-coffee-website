#!/usr/bin/env bash
set -euo pipefail

# build-css.sh
# Genera assets/css/site.css (Tailwind compilado y minificado) a partir de las
# clases usadas en index.html y tratamientodedatos/index.html.
# Ejecútalo desde la raíz del repo cada vez que agregues o cambies clases.
# Requiere Node.js (usa npx; no hace falta instalar nada más).

cd "$(dirname "$0")/.."
npx --yes tailwindcss@3.4.17 \
  -c styles/tailwind.config.js \
  -i styles/input.css \
  -o assets/css/site.css \
  --minify
echo "Listo: assets/css/site.css"

#!/bin/sh
# Crea el zip para itch.io (HTML5): index.html en la raíz + css, js, img, audio. Uso: sh tools/build_itch.sh  -> ceniza-y-arena-itch.zip
cd "$(dirname "$0")/.." || exit 1
rm -f ceniza-y-arena-itch.zip
zip -rq ceniza-y-arena-itch.zip index.html css js img audio -x "*.md" "*.DS_Store"
ls -la ceniza-y-arena-itch.zip
unzip -l ceniza-y-arena-itch.zip | tail -1

#!/bin/sh
# Marca una versió nova abans de publicar: número de versió (index.html i sw.js) i data d'actualització (UTC; la web la mostra en hora de València/Madrid).
set -e
cd "$(dirname "$0")/.."
V=$(date -u +%Y%m%d%H%M); T=$(date -u +%Y-%m-%dT%H:%M:%SZ)
sed -i -E "s/(name=\"app-version\" content=\")[0-9]+/\1$V/; s/(name=\"app-updated\" content=\")[^\"]*/\1$T/" index.html
sed -i -E "s/mates-v[0-9]+/mates-v$V/" sw.js
echo "versió $V · $T"

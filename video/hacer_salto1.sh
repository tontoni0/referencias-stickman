#!/usr/bin/env bash
# Arma el video completo de "El salto", parte 1 (Dos ofertas): línea de tiempo, cuadros, audio y video final.
#   ./hacer_salto1.sh             deja el video en salida/el_salto_parte1.mp4 para revisarlo
#   ./hacer_salto1.sh --publicar  además lo copia a episodios/el-salto-parte-01-dos-ofertas/ (reemplaza el guardado)
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p salida

python3 -I lib/linea_de_tiempo.py salto1/cortes.json audio/salto1/palabras.json salto1/tl.js
node render.js salto1/salto1.html salida/salto1_imagen.mp4 30
python3 -I salto1/mezcla.py salto1/tl.js audio/salto1/narracion.mp3 salida/salto1_audio.m4a
ffmpeg -v error -y -i salida/salto1_imagen.mp4 -i salida/salto1_audio.m4a \
  -c:v copy -c:a copy -shortest -movflags +faststart salida/el_salto_parte1.mp4
echo "Video listo: salida/el_salto_parte1.mp4"

destino=../episodios/el-salto-parte-01-dos-ofertas/el_salto_parte1.mp4
if [[ "${1:-}" == "--publicar" ]]; then
  mkdir -p "$(dirname "$destino")"
  cp salida/el_salto_parte1.mp4 "$destino"
  python3 -I lib/resumen_episodio.py salto1/tl.js "$destino" ../episodios/el-salto-parte-01-dos-ofertas
  echo "Publicado en $destino"
else
  echo "No se tocó $destino. Revisa el video y corre con --publicar para reemplazarlo."
fi

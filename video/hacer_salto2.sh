#!/usr/bin/env bash
# Arma el video completo de "El salto", parte 2 (El video): línea de tiempo, cuadros, audio y video final.
#   ./hacer_salto2.sh             deja el video en salida/el_salto_parte2.mp4 para revisarlo
#   ./hacer_salto2.sh --publicar  además lo copia a episodios/el-salto-parte-02-el-video/ (reemplaza el guardado)
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p salida

python3 -I lib/linea_de_tiempo.py salto2/cortes.json audio/salto2/palabras.json salto2/tl.js
node render.js salto2/salto2.html salida/salto2_imagen.mp4 30
python3 -I salto2/mezcla.py salto2/tl.js audio/salto2/narracion.mp3 salida/salto2_audio.m4a
ffmpeg -v error -y -i salida/salto2_imagen.mp4 -i salida/salto2_audio.m4a \
  -c:v copy -c:a copy -shortest -movflags +faststart salida/el_salto_parte2.mp4
echo "Video listo: salida/el_salto_parte2.mp4"

destino=../episodios/el-salto-parte-02-el-video/el_salto_parte2.mp4
if [[ "${1:-}" == "--publicar" ]]; then
  mkdir -p "$(dirname "$destino")"
  cp salida/el_salto_parte2.mp4 "$destino"
  python3 -I lib/resumen_episodio.py salto2/tl.js "$destino" ../episodios/el-salto-parte-02-el-video
  echo "Publicado en $destino"
else
  echo "No se tocó $destino. Revisa el video y corre con --publicar para reemplazarlo."
fi

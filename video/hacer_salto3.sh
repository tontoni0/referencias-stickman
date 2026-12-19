#!/usr/bin/env bash
# Arma el video completo de "El salto", parte 3 (Uno contra uno): línea de tiempo, cuadros, audio y video final.
#   ./hacer_salto3.sh             deja el video en salida/el_salto_parte3.mp4 para revisarlo
#   ./hacer_salto3.sh --publicar  además lo copia a episodios/el-salto-parte-03-uno-contra-uno/ (reemplaza el guardado)
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p salida

python3 -I lib/linea_de_tiempo.py salto3/cortes.json audio/salto3/palabras.json salto3/tl.js
node render.js salto3/salto3.html salida/salto3_imagen.mp4 30
python3 -I salto3/mezcla.py salto3/tl.js audio/salto3/narracion.mp3 salida/salto3_audio.m4a
ffmpeg -v error -y -i salida/salto3_imagen.mp4 -i salida/salto3_audio.m4a \
  -c:v copy -c:a copy -shortest -movflags +faststart salida/el_salto_parte3.mp4
echo "Video listo: salida/el_salto_parte3.mp4"

destino=../episodios/el-salto-parte-03-uno-contra-uno/el_salto_parte3.mp4
if [[ "${1:-}" == "--publicar" ]]; then
  mkdir -p "$(dirname "$destino")"
  cp salida/el_salto_parte3.mp4 "$destino"
  python3 -I lib/resumen_episodio.py salto3/tl.js "$destino" ../episodios/el-salto-parte-03-uno-contra-uno
  echo "Publicado en $destino"
else
  echo "No se tocó $destino. Revisa el video y corre con --publicar para reemplazarlo."
fi

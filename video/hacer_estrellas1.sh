#!/usr/bin/env bash
# Arma el video completo de "Cinco estrellas", parte 1 (El pedido): línea de tiempo, cuadros, audio y video final.
#   ./hacer_estrellas1.sh             deja el video en salida/cinco_estrellas_parte1.mp4 para revisarlo
#   ./hacer_estrellas1.sh --publicar  además lo copia a episodios/cinco-estrellas-parte-01-el-pedido/ (reemplaza el guardado)
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p salida

python3 -I lib/linea_de_tiempo.py estrellas1/cortes.json audio/estrellas1/palabras.json estrellas1/tl.js
node render.js estrellas1/estrellas1.html salida/estrellas1_imagen.mp4 30
python3 -I estrellas1/mezcla.py estrellas1/tl.js audio/estrellas1/narracion.mp3 salida/estrellas1_audio.m4a
ffmpeg -v error -y -i salida/estrellas1_imagen.mp4 -i salida/estrellas1_audio.m4a \
  -c:v copy -c:a copy -shortest -movflags +faststart salida/cinco_estrellas_parte1.mp4
echo "Video listo: salida/cinco_estrellas_parte1.mp4"

destino=../episodios/cinco-estrellas-parte-01-el-pedido/cinco_estrellas_parte1.mp4
if [[ "${1:-}" == "--publicar" ]]; then
  mkdir -p "$(dirname "$destino")"
  cp salida/cinco_estrellas_parte1.mp4 "$destino"
  python3 -I lib/resumen_episodio.py estrellas1/tl.js "$destino" ../episodios/cinco-estrellas-parte-01-el-pedido
  echo "Publicado en $destino"
else
  echo "No se tocó $destino. Revisa el video y corre con --publicar para reemplazarlo."
fi

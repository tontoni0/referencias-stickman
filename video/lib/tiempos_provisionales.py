"""Tiempos por palabra provisionales, para armar un episodio antes de tener la voz.

Uso: python3 -I lib/tiempos_provisionales.py audio/.../texto_voz.txt audio/.../palabras.json [palabras por segundo]

Reparte las palabras del texto a ritmo de narrador (2.7 palabras por segundo por omisión) con pausas en la
puntuación, y escribe el mismo formato que la transcripción de ElevenLabs. Cuando llegue la voz real, se
reemplaza palabras.json por la transcripción y se vuelve a correr linea_de_tiempo.py: las escenas se ajustan solas.
"""
import json
import re
import sys


def main(entrada, salida, pps="2.7"):
    pps = float(pps)
    texto = open(entrada).read().strip()
    t, palabras = 0.1, []
    for parrafo in re.split(r"\n\s*\n", texto):
        for w in parrafo.split():
            dur = max(0.14, len(re.sub(r"\W", "", w)) / 6.0 / pps)
            palabras.append({"text": w, "type": "word", "start": round(t, 3), "end": round(t + dur, 3)})
            t += dur + 0.04
            if re.search(r"[.?!…]$", w):
                t += 0.4
            elif re.search(r"[,;:]$", w):
                t += 0.22
        t += 0.35
    json.dump({"words": palabras, "provisional": True}, open(salida, "w"), ensure_ascii=False, indent=0)
    print(f"{len(palabras)} palabras, {t:.1f} s (provisional)")


if __name__ == "__main__":
    main(*sys.argv[1:4])

# El salto · Parte 1 · Dos ofertas

| | |
|---|---|
| **Video** | `el_salto_parte1.mp4` · 74.8 s · 1080x1920 · 30 fps · H.264 + AAC · 42 MB · -16.6 LUFS |
| **Estado** | Terminado. Primer episodio en el estilo cálido |
| **Escenas** | 12 · ver `escenas.md` y `hoja_de_escenas.jpg` |
| **Inicio** | Gancho: el tiro ganador congelado en el aire, "EL SALTO · PARTE 1", y las dos tarjetas encima (Texas y España). Rebobina con "◀◀ 8 SEGUNDOS ANTES" |
| **Final** | Decisión: ¿A QUIÉN LE CUENTAS PRIMERO? 🏀 A LEO / 🧢 A ROBERTO |

## Guion

1. Guion y diseño completo: `guiones/el-salto.md`, sección "Parte 1 · Dos ofertas".
2. Texto exacto de la voz: `video/audio/salto1/texto_voz.txt`.
3. Lo que pasa: tienes 16 años y dos tarjetas en la mano. Final del torneo de la colonia Independencia, en Monterrey. Leo graba desde la malla; Roberto no grita. Faltan 8 segundos y pierden 48-49. Te la pasan, Mauti te cierra, frenas, tiras: entra. Entre la gente hay dos señores que no son de ahí: Coach Harper (Texas, beca completa) y Andrés Ferrer (Club Valmar, Euroliga: "te quiero en septiembre"). Roberto ve la tarjeta de Ferrer y se pone pálido. Esa noche tu mamá encuentra las dos tarjetas en la mesa.

## Para publicar

**Título:** Dos ofertas y solo puedes firmar una | El salto, parte 1
**Portada:** TEXAS O EUROPA.

**Comentario fijado:**

```
¿A quién le cuentas primero?
🏀 A Leo · 🧢 A Roberto
Lo que más comenten pasa en la parte 2.
```

## Código usado

| Archivo | Papel |
|---|---|
| `video/salto1/escenas.js` | Las 12 escenas. Funciones propias: `tiro(p, salto, t)` (tú saltando con Mauti defendiendo y el balón en su arco), `tarjetaUSA` y `tarjetaESP` (tarjetas de los scouts en HTML), `mezclaColor` (Roberto se pone pálido), `publicoFondo`, `fondoCancha` |
| `video/lib/salto.js` | Personajes, `cancha()`, `gente()` (público con colores al azar, brincando), `cocina()`, `mesa()`, `POSE` (tiro, bote, defensa, dar la mano, grabar con el celular), `manoEn()`, `arcoTiro()` |
| `video/lib/calido.js` | Estilo cálido: `persona()`, caras, brazos, `balon()`, `jerseyC()`, `caja()`, `luces()` |
| `video/lib/estilo.css` | `.tarjeta-scout`, `.marcador`, `.titulo-serie`, `.lineas-vhs` y los subtítulos de `body.calido` |
| `video/salto1/cortes.json` | Frases de corte, marcas, "dieciséis" → "16", subtítulos en frases (`"subtitulos"`), sin subtítulos en la decisión |
| `video/salto1/mezcla.py` | Golpe del congelado, latidos, cinta que rebobina, público, botes del balón (mismo ritmo que la animación), pase, rechinido del tenis, ritmo de 92 bpm, tic del reloj, aire del balón, la red, el grito de la gente, "pop" de las tarjetas, golpe y silbato de Roberto, refri, campanita y bombo final |
| `video/hacer_salto1.sh` | Regenera todo |

Constantes compartidas entre `escenas.js` y `mezcla.py` (cámbialas juntas): rebobinado en `M.firmar + 1.25`, el tiro sale en `M.tiras + 0.1`, el balón cruza la red en `INI.entra + 0.35`, botes cada `1/2.2` s en el torneo y cada `1/2.4` s en la jugada (desde `INI.jugada + 0.5`).

## Voz (ElevenLabs por API)

| | |
|---|---|
| Voz | Pablo - Energetic Mexican Spanish · `qKiF0EEU7wtRm1G2mLMh` (biblioteca de ElevenLabs) |
| Modelo | `eleven_v4` |
| Toma | Una sola: `video/audio/salto1/take1.mp3` (69.4 s) |
| Tiempos por palabra | De `with-timestamps` (tiempos por letra juntados en palabras): `palabras_take1.json` |
| Silencios agregados | `inserta_silencios.py ... 9.0:1.4 34.7:0.9` (rebobinado y suspenso antes de "Entra") → `narracion.mp3` (71.7 s) y `palabras.json` |
| Créditos | ~1,000 de la toma + ~450 de las 4 pruebas de voz (Pablo, Eduardo, Martiro, Alex) |

Script usado para la voz (desde `video/`):

```python
import json, subprocess, base64
texto = open('audio/salto1/texto_voz.txt').read().strip()
out = subprocess.run(["curl", "-s", "-H", "xi-api-key: proxy-injected", "-H", "Content-Type: application/json",
    "https://api.elevenlabs.io/v1/text-to-speech/qKiF0EEU7wtRm1G2mLMh/with-timestamps?output_format=mp3_44100_128",
    "-d", json.dumps({"text": texto, "model_id": "eleven_v4"})], capture_output=True).stdout
d = json.loads(out)
open('audio/salto1/take1.mp3', 'wb').write(base64.b64decode(d['audio_base64']))
al = d['alignment']; words, cur, s, e = [], '', None, None
for c, a, b in zip(al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']):
    if c.isspace():
        if cur: words.append({"text": cur, "type": "word", "start": s, "end": e}); cur = ''
    else:
        if not cur: s = a
        cur += c; e = b
if cur: words.append({"text": cur, "type": "word", "start": s, "end": e})
json.dump({"words": words}, open('audio/salto1/palabras_take1.json', 'w'), ensure_ascii=False)
```

## Sonido

Todo sintetizado con ffmpeg. Efectos unos 10 dB debajo de la voz (medido por tramo sin la voz); el golpe del congelado suena antes de que empiece la voz. Pendiente que el usuario lo escuche en el celular.

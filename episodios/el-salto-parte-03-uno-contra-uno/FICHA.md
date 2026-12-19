# El salto · Parte 3 · Uno contra uno

| | |
|---|---|
| **Video** | `el_salto_parte3.mp4` · 67.0 s · 1080x1920 · 30 fps · H.264 + AAC · 30 MB · -17.0 LUFS |
| **Estado** | Terminado |
| **Escenas** | 13 · ver `escenas.md` y `hoja_de_escenas.jpg` |
| **Voto que respeta** | En la parte 2 ganó 🔥 (aceptas el reto) |
| **Inicio** | Tarjeta "USTEDES ELIGIERON 🔥 SÍ, ACEPTAS · EL SALTO PARTE 3" (sin porcentaje) |
| **Final** | Decisión: ¿LE PREGUNTAS POR LA CICATRIZ? 🩹 SÍ / 🤐 MEJOR NO |

## Guion

1. Diseño: `guiones/el-salto.md` (tabla de capítulos, parte 3, y "Parte 3 · Cómo quedó").
2. Texto exacto de la voz: `video/audio/salto3/texto_voz.txt`.
3. Lo que pasa: uno contra uno a 11 contra Mauti, en la cancha, al atardecer; Leo graba desde la malla. Mauti juega "como si le fueran a quitar algo": 3-0, 6-2, 8-3. Leo deja de grabar; nadie habla. Dejas de verlo a él y ves la cancha (líneas amarillas), como te enseñó tu abuelo (recuerdo en sepia: tu abuelo con paliacate al cuello y tú de niño con el balón). Tiro, el aro, rebote, adentro: 8-6, 9-9, 10-10. Bola de juego, tuya: amagas, Mauti brinca, entras por abajo, entra (11-10). Caes sobre el pie de Mauti y truena tu tobillo ("¡CRAC!"). Ganaste y no te puedes parar. Mauti se va sin decir nada, pero voltea una vez. Roberto te carga a la banca (nadie lo vio llegar). Se hinca para vendarte, se le sube el pantalón: cicatriz enorme en la rodilla, con puntadas. Roberto ve que la viste y se baja el pantalón.

## Para publicar

**Título:** Gané… pero algo tronó 😳🏀 | El salto, parte 3

**Comentario fijado:**

```
¿Le preguntas a Roberto por la cicatriz?
🩹 Sí · 🤐 Mejor no
Lo que más comenten pasa en la parte 4.
```

## Código usado

| Archivo | Papel |
|---|---|
| `video/salto3/escenas.js` | Las 13 escenas. Funciones propias: `marcador(t)` y `ponMarcador()` (MAUTI x · y TÚ según las marcas), `tirador()` (tiro con salto y arco al aro), `botando()`, `enTiro()`, `lealMalla()` (Leo chiquito grabando), `tenis()` (tenis de lado, para el pie) |
| `video/salto3/cortes.json` | Frases de corte, marcas de cada marcador (`m30`, `m62`, `m83`, `m86`, `m99`, `m1010`), "once" → "11" |
| `video/salto3/mezcla.py` | Viento, botes, la red en cada canasta, ritmo de 100 y luego 112 bpm, latidos, campanita del recuerdo, el aro, rebote, amago, rechinido, el pie y el crac, pasos de Roberto, tono triste y latidos de la cicatriz. Efectos con `FX = 0.42` |
| `video/hacer_salto3.sh` | Regenera todo |

Constantes compartidas entre `escenas.js` y `mezcla.py`: el balón llega al aro en cada marca de marcador (vuelo de 0.7 s), el tiro que pega en el aro en `M.tiro + 0.19`, la canasta del 11 en `INI.entra + 0.25`.

## Voz (ElevenLabs por API)

| | |
|---|---|
| Voz | Pablo · `qKiF0EEU7wtRm1G2mLMh` · `eleven_v4` |
| Toma | `video/audio/salto3/take1.mp3` (62.2 s) |
| Silencios agregados | `inserta_silencios.py ... 32.5:0.9 34.9:0.4 44.5:0.5` (antes de "Entra", "Algo truena" y "Es Roberto") → `narracion.mp3` (64 s) |
| Créditos | ~880 |

## Sonido

Efectos medidos sin la voz: entre -29 y -32 dB por tramo, con la voz cerca de -21 dB. Pendiente que el usuario lo escuche.

# El salto · Parte 2 · El video

| | |
|---|---|
| **Video** | `el_salto_parte2.mp4` · 65.7 s · 1080x1920 · 30 fps · H.264 + AAC · 26 MB · -15.9 LUFS |
| **Estado** | Terminado |
| **Escenas** | 13 · ver `escenas.md` y `hoja_de_escenas.jpg` |
| **Voto que respeta** | En la parte 1 ganó 🏀 (le cuentas primero a Leo) |
| **Inicio** | Sin gancho: tarjeta "USTEDES ELIGIERON 🏀 A LEO · EL SALTO PARTE 2" (sin porcentaje) |
| **Final** | Decisión: ¿ACEPTAS EL RETO? 🔥 SÍ / 🧊 NO, NO TENGO NADA QUE PROBAR |

## Guion

1. Diseño de la historia: `guiones/el-salto.md` (tabla de capítulos, parte 2, y "Parte 2 · Cómo quedó").
2. Texto exacto de la voz: `video/audio/salto2/texto_voz.txt`.
3. Lo que pasa: esa misma noche le tocas la ventana a Leo (casa verde, ventana con protección, luz morada) y le enseñas las dos tarjetas. Leo grita y brinca en la cama; luego se queda callado. Agarra la tarjeta de España y no te mira: "Fui yo." Hace un mes mandó tus videos de su cuenta (@el11delaindepe) al correo del club (scouting@clubvalmar.es), sin decirte nada. Hace dos semanas le contestaron: "Queremos verlo en persona. ¿Cuándo es la final?". Leo se ríe nervioso: "Si te vas, ¿me llevas?", pero no se ríe con los ojos. Al día siguiente, en la cancha, está Mauti solo: "Ferrer no vino a Monterrey por ti. Vino por mí. Me lo prometieron a mí." Te avienta el balón al pecho: uno contra uno, a 11, para ver a quién se lleva. Leo ya está grabando.

## Para publicar

**Título:** Mi mejor amigo me confesó algo… y luego llegó Mauti 🏀 | El salto, parte 2

**Comentario fijado:**

```
¿Aceptas el reto de Mauti?
🔥 Sí · 🧊 No, no tengo nada que probar
Lo que más comenten pasa en la parte 3.
```

## Código usado

| Archivo | Papel |
|---|---|
| `video/salto2/escenas.js` | Las 13 escenas. Funciones propias: `tuConTarjetas()` (tú con las dos tarjetas en la mano), `cartaUSA`/`cartaESP` (tarjetas chiquitas en SVG), `malla()` (malla ciclónica), `onomato()` |
| `video/lib/salto.js` | Nuevo: `cuartoLeo({led, monitor})` + `luzCuartoLeo({led})` (LED morado, pósters, monitor con @el11delaindepe, cama) y `fachadaLeo()` + `luzFachadaLeo()` + `VENTANA_LEO` (pared verde, ventana con protección) |
| `video/salto2/cortes.json` | Frases de corte, marcas, "once" → "11", sin subtítulos en el voto ni en la decisión |
| `video/salto2/mezcla.py` | Golpe y campanita del voto, grillos, tres toquidos, resortes de la cama (cada 1/2.4 s, como el brinco), zumbido y latidos, golpe en "Fui yo", pops y notificación del correo, viento, botes de Mauti (1/2.2 s y 1/2.0 s), ritmo de 92 bpm, balonazo al pecho, golpe en "uno contra uno", bip de REC, campanita y bombo final. Todos los efectos pasan por `FX = 0.42` |
| `video/hacer_salto2.sh` | Regenera todo |

Constantes compartidas entre `escenas.js` y `mezcla.py` (cámbialas juntas): Mauti lanza en `M.pecho - 0.75` y el balón te pega en `M.pecho - 0.05`; brincos de Leo cada `1/2.4` s desde `INI.grita`.

## Voz (ElevenLabs por API)

| | |
|---|---|
| Voz | Pablo - Energetic Mexican Spanish · `qKiF0EEU7wtRm1G2mLMh` |
| Modelo | `eleven_v4` |
| Toma | Una sola: `video/audio/salto2/take1.mp3` (60.9 s), con el mismo script de la parte 1 (cambia `salto1` por `salto2`) |
| Tiempos por palabra | De `with-timestamps`: `palabras_take1.json` |
| Silencios agregados | `inserta_silencios.py ... 17.15:0.7 41.35:0.6 54.85:0.5` (antes de "Fui yo", "Mauti" y "Leo ya está grabando") → `narracion.mp3` (62.6 s) y `palabras.json` |
| Créditos | ~880 |

## Sonido

Efectos medidos sin la voz: entre -31 y -34 dB por tramo, con la voz cerca de -22 dB (unos 10 dB debajo). Pendiente que el usuario lo escuche en el celular.

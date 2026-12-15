# Cinco estrellas · Parte 1 · El pedido

| | |
|---|---|
| **Video** | `cinco_estrellas_parte1.mp4` · 76.5 s · 1080x1920 · 30 fps · H.264 + AAC · 25 MB · -16.7 LUFS |
| **Estado** | Terminado. Primer episodio de la historia del asesino (ganó 🔪 en la parte 10 de "La alerta"), en el estilo cálido |
| **Escenas** | 16 · ver `escenas.md` y `hoja_de_escenas.jpg` |
| **Inicio** | Gancho: 11:40 p. m. en tu cuarto; el celular vibra con un pedido de Daniel R. a TU CASA. Título "CINCO ESTRELLAS · PARTE 1 · la historia que pidieron: 🔪". Se congela en "no pediste nada" y rebobina "◀◀ 3 HORAS ANTES" |
| **Final** | Decisión: ¿QUÉ HACES? 🔒 TE QUEDAS A ESPERARLO / 🏍️ VAS A SU CASA A BUSCARLA |

## Guion

1. Diseño completo de la historia y guion: `guiones/cinco-estrellas.md`, sección "Parte 1 · El pedido".
2. Texto exacto de la voz: `video/audio/estrellas1/texto_voz.txt`.
3. Lo que pasa: repartes comida en moto de noche en Guadalajara. Pedido #4471 de Daniel R. (cinco estrellas, buena propina) a la Privada Los Arcos 14; la nota dice "no toques el timbre". La puerta se abre antes; Daniel sonríe y ya sabe tu nombre. Al fondo del pasillo, Lucía, en una silla, hace la seña de auxilio. Llamas al 911; veinte minutos después Daniel abre en pijama y la casa está vacía. A las 11:40 te llega un pedido suyo a tu casa: "esta vez sí toca el timbre".
4. Pistas escondidas para quien se fije: el cartel de SE BUSCA de Lucía en el poste de la entrada, el cordón morado con gafete en el perchero del pasillo, el tapete y las cuatro marcas de la silla en el piso vacío.

## Para publicar

**Título:** El cliente de cinco estrellas tenía a alguien en su casa | Cinco estrellas, parte 1
**Portada:** ENTREGAR EN: TU CASA

**Comentario fijado:**

```
¿Qué haces?
🔒 Te quedas a esperarlo · 🏍️ Vas a su casa a buscarla
Lo que más comenten pasa en la parte 2.
Y si algún día ves esta seña ✋ → 👊 llama al 911.
```

## Código usado

| Archivo | Papel |
|---|---|
| `video/estrellas1/escenas.js` | Las 16 escenas. Funciones propias: `carretera(t)` (avenida con postes que pasan y la catedral), `tarjetaTuCasa` (la app con el pedido a tu casa), `tuConCelular`, `danielEnPuerta` (Daniel recortado al hueco de la puerta), `luzPolicia`, `faroMoto` |
| `video/lib/estrellas.js` | Personajes (`ESTRELLAS.tu/daniel/lucia/policia/tommy/medina`), `privada()`, `fachada14()`, `pasilloSVG()`, `cuartoTu()`, `motoFrente()`, `patrulla()`, `manoSeña()`, `sentada()`, `espalda()`, `telApp()` |
| `video/lib/estilo.css` | `.tel-app` y `.app-*` (la app "mandadito"), `.tarjeta-reparto`, `.hora-letrero`, `.sena-*`, `.titulo-estrellas` |
| `video/estrellas1/cortes.json` | Frases de corte, marcas, "#4471" y "911" en los subtítulos, sin subtítulos en la decisión |
| `video/estrellas1/mezcla.py` | Zumbidos de fondo, vibraciones, avisos de la app, golpe del congelado, cinta que rebobina, motor y viento, estrellas que suenan, el foco que zumba, grillos, el seguro y el rechinido de la puerta, latidos, los tres pasos de la seña, el tono del 911, la patrulla, la lámpara, la nota de la sonrisa, el reloj, el tecleo de la nota y el golpe final. Todos los efectos a la mitad (`add(..., vol=0.5)`) |
| `video/hacer_estrellas1.sh` | Regenera todo |

Constantes compartidas entre `escenas.js` y `mezcla.py` (cámbialas juntas): rebobinado en `M.nada + 1.2`, la puerta se abre en `M.abre + 0.1` y se cierra en `M.cierra + 0.15` (tarda 1.3 s), el celular vibra en `M.vibra + 0.35` y otra vez 0.6 s después.

## Voz (ElevenLabs por API)

| | |
|---|---|
| Voz | Alejandro - Horror y Misterio · `lr39dERdpNg6kPUtWZTO` (la de "La alerta") |
| Modelo | `eleven_v4` |
| Toma | Una sola: `video/audio/estrellas1/take1.mp3` (84.7 s), con `with-timestamps` (tiempos por letra juntados en palabras → `palabras_take1.json`, sin transcribir) |
| Proceso | `recorta_pausas.py` (pausas máx. 0.3 s, tempo 1.15) → 65.3 s; `inserta_silencios.py` agrega 12 pausas → `narracion.mp3` 73.3 s |
| Créditos | ~940 (1 por letra) |

Comandos (desde `video/`; el script de la voz es el de la FICHA de "El salto", parte 1, con el ID de Alejandro):

```
python3 -I lib/recorta_pausas.py audio/estrellas1/take1.mp3 audio/estrellas1/narracion_sin_pausas.mp3 0.3 1.15 \
  --palabras audio/estrellas1/palabras_take1.json audio/estrellas1/palabras_sin_pausas.json
python3 -I lib/inserta_silencios.py audio/estrellas1/narracion_sin_pausas.mp3 audio/estrellas1/palabras_sin_pausas.json \
  audio/estrellas1/narracion.mp3 audio/estrellas1/palabras.json \
  5.19:1.4 21.21:0.6 30.55:0.5 33.06:0.3 34.49:0.4 36.20:0.5 37.93:0.8 40.90:0.7 50.15:0.6 53.07:0.8 55.48:0.5 61.29:0.9
```

Las pausas largas: 1.4 s del rebobinado después de "nada", 0.8 s después de "auxilio" y de "te sonríe", 0.9 s antes de la pregunta final.

## Sonido

Todo sintetizado con ffmpeg. Efectos de 7 a 14 dB debajo de la voz (medido por tramo sin la voz). Pendiente que el usuario lo escuche en el celular.

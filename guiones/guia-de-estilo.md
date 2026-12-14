# Guía de estilo

Esta guía aplica a todas las series del canal. Si la sigues en cada video, la gente reconoce tu contenido antes de leer el título.

## Estilo cálido (desde diciembre de 2026)

Las historias nuevas, empezando por "El salto", usan el estilo del video `referencias/videos/estilo_calido_referencia.mp4`: personajes de colores planos con contorno grueso, cabeza grande con piel y ojos grandes con párpado, brazos y piernas de tubo con manos redondas, y cuartos en perspectiva iluminados por lámparas cálidas, con sombras moradas. Los subtítulos son frases cortas en minúsculas y cursiva, como en ese video. Todo se dibuja con código en `video/lib/calido.js`. El paliacate rojo se queda. Lo de abajo es el estilo de "La alerta".

## Personaje

Stickman blanco de cabeza redonda, ojos de punto negro y cuerpo de líneas. Siempre lleva un paliacate rojo al cuello. El paliacate es la marca del canal: no lo quites en ninguna serie.

La narración es en segunda persona. El stickman eres "tú", así que evita palabras con género cuando hablas de él ("dormido", "solo"). Así funciona igual para cualquier persona que lo vea.

## Imagen

Ilustración de cómic dibujada a mano, contorno de tinta negra, colores apagados, luz de cine. De noche, luz fría azul. Con velas, luz cálida naranja.

Los escenarios son mexicanos y reconocibles: unidad habitacional, garrafón de agua, tendedero, tiendita de la esquina con cortina de metal, letrero verde de punto de reunión, ofrenda. Eso es lo que no tienen los videos en inglés.

Prompt base para el generador de imágenes (en inglés funciona mejor):

```
hand-drawn comic illustration, thick black ink outlines, muted colors,
cinematic lighting, simple white stickman with round head, black dot eyes,
red bandana around the neck, Mexico City setting, vertical 9:16
```

Agrega al final la descripción de cada escena. Guarda una imagen del stickman y úsala como referencia de personaje en cada generación para que no cambie de una escena a otra.

Los generadores escriben mal las letras. Cualquier texto que salga en pantalla (letreros, chats, notas) lo pones tú en la edición.

## Tarjetas

Hojas de cuaderno de cuadro chico escritas a mano con pluma azul. Se usan para tres cosas:

1. **Día:** "DÍA 1", "NOCHE 3". Van sobre fondo negro.
2. **Reglas:** "REGLA 1: Si suena la alerta, no salgas."
3. **Inventario:** lista con dibujitos (garrafón, latas, croquetas, pila). Los números se tachan y se corrigen de un día a otro.

## Chats

Pantalla de celular genérica, tema oscuro, nombre del grupo arriba. No uses el logo de WhatsApp. Los mensajes van en minúsculas y casi sin acentos, como escribe la gente de verdad.

## Voz

Español latino neutro, grave y tranquila. Casi en susurro en los momentos de tensión. Unas 150 palabras por minuto, con media pausa después de cada frase corta. Puede ser tu voz o una voz sintética. Si es sintética, usa siempre la misma.

## Subtítulos

Mayúsculas, fuente condensada gruesa, de una a tres palabras a la vez, en el centro de la pantalla. La palabra más fuerte de cada frase va en rojo, el mismo rojo del paliacate.

## Ritmo

1. Cambia de imagen cada 3 a 5 segundos.
2. Cada imagen fija lleva un zoom lento.
3. Los primeros 2 segundos deciden si la gente se queda. Arranca con la frase más fuerte y con texto grande en pantalla. Nunca empieces con "hola".
4. Todo short termina en suspenso y con la siguiente parte anunciada.

## Sonido

Ambiente bajo de fondo (viento, zumbido de refri, perros a lo lejos). Antes de cada susto, un segundo de silencio total.

Para la alerta sísmica, usa una sirena parecida de un banco de sonidos libres o hecha por ti. No uses la grabación oficial.

## Cuidado con la alerta

La alerta sísmica pone nerviosa a mucha gente en México. Pon "Historia de ficción" en la descripción y un letrero chico en el primer segundo de la parte 1. No publiques esa serie en los días después de un sismo real.

## Publicación

1. Una parte al día, a la misma hora.
2. Título con número de parte: "... | Parte 3".
3. Comentario fijado con el orden de las partes.
4. Responde comentarios en la primera hora. Al algoritmo le importa que haya conversación.

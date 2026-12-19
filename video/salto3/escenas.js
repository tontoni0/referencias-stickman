// Escenas de "El salto", parte 3: Uno contra uno. Estilo cálido (lib/calido.js + lib/salto.js).
// En la parte 2 ganó 🔥 (aceptas el reto). Abre con la tarjeta del voto.
// Termina con la decisión: ¿le preguntas a Roberto por la cicatriz? 🩹 Sí / 🤐 Mejor no.

// Momentos que también usa mezcla.py. Si cambias uno, cámbialo allá.
const ENTRA = INI.entra + 0.25;        // el balón cruza la red (canasta del 11)
const VUELO = 0.7;                      // segundos de cada tiro, de las manos al aro
const TIROS_MAUTI = [M.m30, M.m62, M.m83];            // el balón llega al aro en cada marcador
const TIROS_TU = [M.adentro, M.m86, M.m99, M.m1010];

const pinta = (sel, svg) => { $(sel).innerHTML = svg; };
const pop = (el, t, t0, d = 0.3) => { const p = clamp((t - t0) / d); el.style.opacity = p; el.style.transform = `scale(${lerp(0.7, 1, ease.outBack(p))})`; };
const foco = (t, s, qx, qy) => [t, s, clamp(-s * (qx - 540), -(s - 1) * 540, (s - 1) * 540), clamp(-s * (qy - 960), -(s - 1) * 960, (s - 1) * 960)];
const sacude = (id, t, t0, d = 0.35, a = 14) => { if (t > t0 && t < t0 + d) $(`#esc-${id} .cam`).style.transform += ` translate(${Math.sin(t * 90) * a}px, ${Math.cos(t * 70) * a * 0.7}px)`; };
const onomato = (el, t, t0, d = 0.9) => { const p = clamp((t - t0) / d); el.style.opacity = p > 0 && p < 1 ? 1 - p * p : 0; el.style.transform = `scale(${lerp(0.6, 1.15, ease.outBack(clamp(p * 3)))}) rotate(-6deg)`; };

const ARO = [540, 640];
const fondo = (o = {}) => cancha({ cielo: 'atardecer', ...o });

// Marcador: [Mauti, tú] según el momento.
function marcador(t) {
  if (t >= ENTRA) return [10, 11];
  const pasos = [[M.m1010, 10, 10], [M.m99, 9, 9], [M.m86, 8, 6], [M.m83, 8, 3], [M.m62, 6, 2], [M.m30, 3, 0]];
  for (const [m, a, b] of pasos) if (t >= m - 0.05) return [a, b];
  return [0, 0];
}
const MARCADOR_HTML = id => `<div id="${id}" style="position:absolute;top:150px;left:0;width:100%;text-align:center;font-family:Oswald;font-weight:700;color:#fff;font-size:70px;letter-spacing:3px;text-shadow:0 4px 0 #1b1420,0 0 20px rgba(0,0,0,.8)">
    MAUTI <span class="a" style="font-size:120px;color:#d9a23a">0</span> · <span class="b" style="font-size:120px;color:#ff5a4a">0</span> TÚ</div>`;
function ponMarcador(id, t) {
  const [a, b] = marcador(t), el = $(id);
  el.querySelector('.a').textContent = a;
  el.querySelector('.b').textContent = b;
  // late cuando cambia
  const cambio = [...TIROS_MAUTI, ...TIROS_TU.slice(1), ENTRA].some(m => t > m - 0.05 && t < m + 0.25);
  el.style.transform = cambio ? 'scale(1.12)' : 'none';
}

// Un tiro: quien tira desde (x, y), p de 0 (manos) a 1 (aro). salto 0-1.
function tirador(quien, x, y, r, p, salto, o = {}) {
  const yy = y - salto * r * 1.2;
  const manos = manoEn(x, yy, r, quien === 'tu' ? 1.1 : 1.08, 1, POSE.tiroD), sale = [manos[0] - r * 0.1, manos[1] - r * 0.4];
  const bola = p <= 0 ? sale : arcoTiro(p, sale, ARO, 260);
  const esc = lerp(1, 0.7, clamp(p));
  const fig = quien === 'tu'
    ? SALTO.tu(x, yy, r, { juega: true, brazoI: POSE.tiroI, brazoD: POSE.tiroD, cara: 'serio', mira: 0.5, miraY: -1, parpadeo: false, ...o })
    : SALTO.mauti(x, yy, r, { brazoI: POSE.tiroI, brazoD: POSE.tiroD, cara: 'enojado', mira: -0.4, miraY: -1, parpadeo: false, ...o });
  return { fig, bola: p < 1 ? `<g transform="translate(${bola[0]} ${bola[1]}) scale(${esc})">${balon(0, 0, r * 0.55, p * 800)}</g>` : '' };
}
// Botando: regresa figura + balón.
function botando(quien, x, y, r, t, ritmo, o = {}) {
  const bote = Math.abs(Math.sin(t * Math.PI * ritmo)), mano = manoEn(x, y, r, quien === 'tu' ? 1.1 : 1.08, 1, POSE.boteD);
  const fig = quien === 'tu' ? SALTO.tu(x, y, r, { juega: true, brazoD: POSE.boteD, cara: 'serio', ...o }) : SALTO.mauti(x, y, r, { brazoD: POSE.boteD, cara: 'enojado', ...o });
  return fig + balon(mano[0], lerp(mano[1] + r * 0.5, y - r * 0.4, bote), r * 0.55, t * 250);
}
// En qué tiro va una lista: [índice, p] o null.
function enTiro(t, lista) {
  for (let i = 0; i < lista.length; i++) { const p = (t - (lista[i] - VUELO)) / VUELO; if (p >= 0 && p <= 1.15) return [i, clamp(p)]; }
  return null;
}
const lealMalla = (t, o = {}) => sombraPiso(130, 1205, 50) + SALTO.leo(130, 1200, 38, { objeto: 'celular', pantalla: '#ff5050', brazoD: POSE.celularD, cara: 'serio', mira: 0.6, parpadeo: parpadea(t, 3), ...o });

// ---------- 1. El voto: ganó el sí ----------
ESCENAS.voto = {
  html: lienzo(`${fondo()}${luzCancha()}`) + `<div class="full" style="background:rgba(10,8,20,.6)"></div>`,
  fijo: `<div class="decide-tit" style="font-size:96px;top:380px">USTEDES<br>ELIGIERON</div>
    <div class="opcion" id="vo-a" style="top:780px;font-size:96px;border-color:#ffcf5a;background:rgba(255,207,90,.18)"><span class="emo">🔥</span><span class="txt">SÍ, ACEPTAS</span></div>
    <div class="titulo-serie" style="top:1180px;font-size:110px">EL SALTO<small>PARTE 3</small></div>`,
  camara: { de: { s: 1.05, x: 0, y: 0 }, a: { s: 1.12, x: 0, y: 0 } },
  update(lt, dur, t) { pop($('#vo-a'), t, 0.15, 0.35); },
};

// ---------- 2. Uno contra uno, a 11 ----------
ESCENAS.reglas = {
  html: lienzo(`${fondo()}<g id="rg-per"></g>${luzCancha()}`),
  fijo: `<div class="full" id="rg-osc" style="background:linear-gradient(rgba(10,8,20,.75),rgba(10,8,20,0) 32%)"></div>
    <div class="titulo-serie" id="rg-1v1" style="top:170px;font-size:170px;color:#ffcf5a">1 VS 1<small id="rg-11" style="font-size:110px;letter-spacing:8px;color:#fff;-webkit-text-stroke:6px #1b1420;paint-order:stroke fill">A 11</small></div>`,
  camara: { de: { s: 1.1, x: 0, y: -80 }, a: { s: 1.2, x: 0, y: -120 } },
  update(lt, dur, t) {
    let s = lealMalla(t);
    s += sombraPiso(330, 1960, 140) + SALTO.tu(330, 1950, 115, { juega: true, balon: 'izq', cara: 'serio', mira: 0.6, parpadeo: parpadea(t, 1) });
    s += sombraPiso(760, 1960, 140) + SALTO.mauti(760, 1950, 118, { brazoI: POSE.defI, brazoD: POSE.defD, cara: 'enojado', mira: -0.6, parpadeo: parpadea(t, 5) });
    pinta('#rg-per', s);
    pop($('#rg-1v1'), t, INI.reglas);
    $('#rg-11').style.opacity = clamp((t - M.once + 0.15) / 0.2);
  },
};

// ---------- 3. Mauti juega como si le fueran a quitar algo: 3-0, 6-2, 8-3 ----------
ESCENAS.mauti = {
  html: lienzo(`${fondo()}<g id="mt-per"></g>${luzCancha()}`),
  fijo: MARCADOR_HTML('mt-mar'),
  camara: { claves: [[INI.mauti, 1.15, 0, -60], [M.quitar - 0.5, 1.3, 0, -160], [M.m30 - 0.8, 1.05, 0, 40], [FIN('mauti'), 1.1, 0, 20]] },
  update(lt, dur, t) {
    let s = lealMalla(t);
    const x = 600, y = 1640, r = 80;
    const tiro = enTiro(t, TIROS_MAUTI);
    s += sombraPiso(430, 1704, 110) + SALTO.tu(430, 1700, 82, { juega: true, brazoI: tiro ? 'alto' : POSE.defI, brazoD: tiro ? 'alto' : POSE.defD, cara: 'alerta', mira: 0.6, miraY: tiro ? -1 : 0, parpadeo: parpadea(t, 1) });
    if (tiro) {
      const salto = Math.sin(clamp(tiro[1] / 0.7) * Math.PI);
      const { fig, bola } = tirador('mauti', x, y, r, tiro[1], salto);
      s += sombraPiso(x, y + 4, 110) + fig + bola;
    } else s += sombraPiso(x, y + 4, 110) + botando('mauti', x, y, r, t, 2.4, { mira: -0.6, parpadeo: parpadea(t, 2) });
    pinta('#mt-per', s);
    $('#mt-mar').style.opacity = clamp((t - M.m30 + 0.9) / 0.3);
    ponMarcador('#mt-mar', t);
  },
};

// ---------- 4. Leo deja de grabar. Nadie habla. ----------
ESCENAS.silencio = {
  html: lienzo(`${fondo({ aro: 'no' })}<g id="si-per"></g>${luzCancha()}`),
  camara: { de: { s: 1.0, x: 0, y: 0 }, a: { s: 1.1, x: 0, y: -30 } },
  update(lt, dur, t) {
    // Leo baja el celular
    const baja = clamp((t - INI.silencio - 0.3) / 0.6);
    pinta('#si-per', sombraPiso(540, 1905, 160) + SALTO.leo(540, 1900, 150, { objeto: baja < 0.5 ? 'celular' : undefined, pantalla: '#ff5050', brazoD: baja < 0.5 ? POSE.celularD : 'abajo', cara: t > M.nadie - 0.3 ? 'triste' : 'serio', mira: 0.3, miraY: 0.2, parpadeo: parpadea(t, 4) }));
  },
};

// ---------- 5. Dejas de verlo a él y ves la cancha (como te enseñó tu abuelo). Tiro, rebote, adentro. ----------
{
  // líneas de pase y de tiro que "ves" sobre la cancha
  const lineas = `<g fill="none" stroke="#ffcf5a" stroke-width="10" stroke-dasharray="26 20" stroke-linecap="round" opacity=".9">
      <path d="M300 1700 Q420 1200 540 700"/><path d="M760 1650 Q900 1300 700 1000"/><path d="M300 1700 Q560 1550 780 1500"/></g>
    <circle cx="540" cy="660" r="70" fill="none" stroke="#ffcf5a" stroke-width="10"/>`;
  const abuelo = `<g style="filter:sepia(1) saturate(.6)" opacity=".85">${SALTO.tu(380, 1650, 95, { col: { pelo: '#e8e4dc', ropa: '#8a6a4a', ropaSombra: '#6a4a34', piel: '#a8704a' }, barba: '#d9d4cc', paliacate: true, sinBotones: false, cara: 'feliz', mira: 0.6, brazoD: 'señala', alto: 1.0 })}
      ${SALTO.tu(660, 1650, 62, { juega: true, vincha: false, balon: 'der', cara: 'feliz', mira: -0.4, miraY: -0.5, alto: 0.9 })}</g>`;
  ESCENAS.vuelta = {
    html: lienzo(`${fondo()}<g id="vu-acc"></g><g id="vu-cara"></g>${luzCancha()}`),
    fijo: `${lienzo(`<g id="vu-lin" opacity="0">${lineas}</g>`)}
      <div class="full" id="vu-abu" style="opacity:0;background:rgba(80,50,20,.55)">${lienzo(`<rect width="1080" height="1920" fill="#c9a87a" opacity=".55"/>${abuelo}`)}</div>
      ${MARCADOR_HTML('vu-mar')}`,
    camara: { claves: [[INI.vuelta, 1.0, 0, 0], [M.abuelo + 0.8, 1.06, 0, 0], [M.tiro - 0.35, 1.0, 0, 0], [M.adentro, 1.1, 0, 60], [FIN('vuelta'), 1.1, 0, 40]] },
    update(lt, dur, t) {
      const accion = t > M.tiro - 0.35;
      // tu cara en grande, luego la jugada
      pinta('#vu-cara', accion ? '' : SALTO.tu(540, 2500, 240, { juega: true, cara: 'serio', mira: t > M.cancha - 0.3 ? 0.2 : 0.6, miraY: t > M.cancha - 0.3 ? -0.4 : 0, parpadeo: parpadea(t, 2) }));
      $('#vu-lin').setAttribute('opacity', !accion && t > M.cancha - 0.3 ? clamp((t - M.cancha + 0.3) / 0.4) : 0);
      // recuerdo del abuelo en sepia
      const ab = t > M.abuelo - 0.6 && t < M.tiro - 0.45;
      $('#vu-abu').style.opacity = ab ? clamp(Math.min((t - M.abuelo + 0.6) / 0.3, (M.tiro - 0.45 - t) / 0.3)) : 0;
      let s = '';
      if (accion) {
        s += lealMalla(t, { cara: 'feliz' });
        const x = 440, y = 1640, r = 80;
        const mx = 640, my = 1680;
        // tiro que pega en el aro y rebota; el rebote es tuyo; adentro
        if (t < M.rebote - 0.2) {
          const p = clamp((t - M.tiro + 0.35) / 0.55);
          const { fig, bola } = tirador('tu', x, y, r, Math.min(p, 0.98), Math.sin(clamp(p / 0.7) * Math.PI));
          s += sombraPiso(x, y + 4, 110) + fig;
          s += sombraPiso(mx, my + 4, 110) + SALTO.mauti(mx, my, 80, { brazoI: POSE.defI, brazoD: [[0.7, -0.6], [0.05, -2.2]], cara: 'enojado', mira: -0.5, miraY: -0.8, parpadeo: false });
          s += p >= 0.98 ? balon(ARO[0] + 40, ARO[1] - 60 - (t - M.tiro - 0.2) * 300, 30, t * 600) : bola;
        } else if (t < M.adentro - VUELO) {
          // rebote: brincas al lado del aro con el balón arriba
          const k = clamp((t - M.rebote + 0.2) / 0.5);
          s += sombraPiso(mx, my + 4, 110) + SALTO.mauti(mx, my, 80, { cara: 'enojado', mira: -0.6, miraY: -0.6, parpadeo: false });
          s += sombraPiso(500, 1544, 100) + SALTO.tu(500, 1540 - Math.sin(k * Math.PI) * 90, 76, { juega: true, brazoI: 'alto', brazoD: 'alto', balon: [500, 1540 - Math.sin(k * Math.PI) * 90 - 76 * 7.2], cara: 'serio', mira: 0.2, miraY: -1, parpadeo: false });
        } else {
          const tr = enTiro(t, TIROS_TU);
          const p = tr ? tr[1] : 1;
          const { fig, bola } = tirador('tu', 500, 1540, 76, p, Math.sin(clamp(p / 0.7) * Math.PI));
          s += sombraPiso(mx, my + 4, 110) + SALTO.mauti(mx, my, 80, { brazoI: POSE.defI, brazoD: POSE.defD, cara: 'enojado', mira: -0.6, miraY: -0.4, parpadeo: false });
          s += sombraPiso(500, 1544, 100) + fig + bola;
        }
      }
      pinta('#vu-acc', s);
      $('#vu-mar').style.opacity = accion ? 1 : 0;
      ponMarcador('#vu-mar', t);
    },
  };
}

// ---------- 6. Bola de juego. Tuya. Amagas, Mauti brinca, entras por abajo ----------
ESCENAS.bola = {
  html: lienzo(`${fondo()}<g id="bo-per"></g>${luzCancha()}`),
  fijo: `<div class="full" id="bo-osc" style="background:rgba(10,8,20,.6)"></div>
    <div class="marcador" id="bo-mar" style="top:420px"><div class="reloj" style="font-size:240px">10 · 10</div>
      <div class="equipos" style="justify-content:center"><span>BOLA DE JUEGO</span></div>
      <div class="reloj" id="bo-tuya" style="font-size:200px;color:#ff5a4a;opacity:0">TUYA</div></div>`,
  camara: { claves: [[INI.bola, 1.0, 0, 0], [M.amagas - 0.3, 1.0, 0, 0], foco(M.amagas, 1.35, 520, 1250), foco(M.brinca, 1.35, 540, 1150), foco(M.abajo, 1.5, 560, 950), foco(FIN('bola'), 1.7, 545, 760)] },
  update(lt, dur, t) {
    const juega = t > M.amagas - 0.4;
    $('#bo-osc').style.opacity = juega ? 0 : 1;
    $('#bo-mar').style.opacity = juega ? 0 : 1;
    pop($('#bo-tuya'), t, M.tuya - 0.1);
    if (juega) $('#bo-tuya').style.opacity = 0;
    let s = lealMalla(t);
    const r = 80;
    // Mauti: defiende, brinca con el amago y cae tarde
    const brinco = Math.sin(clamp((t - M.brinca + 0.25) / 0.9) * Math.PI);
    s += sombraPiso(620, 1504, 110) + SALTO.mauti(620, 1500 - brinco * 140, r, { brazoI: brinco > 0.05 ? POSE.tiroI : POSE.defI, brazoD: brinco > 0.05 ? POSE.tiroD : POSE.defD, cara: 'enojado', mira: -0.5, miraY: brinco > 0.05 ? -1 : 0, parpadeo: false });
    if (t < M.amagas - 0.1) s += sombraPiso(420, 1644, 110) + botando('tu', 420, 1640, r, t, 2.2, { mira: 0.6, parpadeo: parpadea(t, 1) });
    else if (t < M.abajo - 0.2) {
      // amago: el balón arriba, sin brincar
      const m = manoEn(420, 1640, r, 1.1, 1, POSE.tiroD);
      s += sombraPiso(420, 1644, 110) + SALTO.tu(420, 1640, r, { juega: true, brazoI: POSE.tiroI, brazoD: POSE.tiroD, cara: 'serio', mira: 0.6, miraY: -0.6, parpadeo: false }) + balon(m[0] - r * 0.1, m[1] - r * 0.4, r * 0.55, 0);
    } else {
      // entras por abajo y la dejas: el balón sube al aro
      const k = clamp((t - M.abajo + 0.2) / (ENTRA - M.abajo + 0.2));
      const x = lerp(420, 560, ease.outCubic(k)), y = lerp(1640, 1280, ease.outCubic(k)) - Math.sin(k * Math.PI) * 120, rr = lerp(r, 70, k);
      const mano = manoEn(x, y, rr, 1.1, 1, [[0.3, -1], [0.1, -2.3]]);
      s += sombraPiso(x, lerp(1644, 1284, k), 100) + SALTO.tu(x, y, rr, { juega: true, brazoD: [[0.3, -1], [0.1, -2.3]], cara: 'serio', mira: 0.1, miraY: -1, parpadeo: false });
      const b = [lerp(mano[0], ARO[0], ease.inOut(k)), lerp(mano[1] - rr * 0.4, ARO[1] - 30, ease.inOut(k))];
      s += balon(b[0], b[1], rr * 0.55, t * 400);
    }
    pinta('#bo-per', s);
  },
};

// ---------- 7. Entra ----------
ESCENAS.entra = {
  html: lienzo(`${fondo()}<g id="en-bola"></g>${luzCancha()}`),
  fijo: `<div class="full" id="en-flash" style="background:#fff;opacity:0"></div>`,
  camara: { de: { s: 2.3, x: 0, y: 2.3 * 300 }, a: { s: 2.3, x: 0, y: 2.3 * 290 } },
  update(lt, dur, t) {
    const k = clamp((t - INI.entra) / 0.5);
    const by = lerp(ARO[1] - 40, ARO[1] + 150, ease.inOut(k));
    pinta('#en-bola', k < 1 ? `<g transform="translate(${ARO[0]} ${by}) scale(.7)">${balon(0, 0, 44, t * 300)}</g>` : '');
    $('#en-flash').style.opacity = t > ENTRA ? clamp(1 - (t - ENTRA) / 0.35) * 0.8 : 0;
  },
};

// Tenis de lado: (x, y) = talón abajo; d = 1 punta a la izquierda.
function tenis(x, y, d, color, raya) {
  return `<g transform="translate(${x} ${y}) scale(${-d} 1)">
    <path d="M-90 0 L-90 -120 Q-60 -150 0 -140 L90 -110 Q230 -80 250 -20 L250 0 Z" fill="${color}" stroke="${LINEA}" stroke-width="10" stroke-linejoin="round"/>
    <rect x="-100" y="-10" width="360" height="40" rx="18" fill="#d9d4cc" stroke="${LINEA}" stroke-width="10"/>
    <path d="M-40 -70 Q60 -40 170 -60" fill="none" stroke="${raya}" stroke-width="16" stroke-linecap="round"/>
    ${[0, 1, 2].map(i => `<line x1="${20 + i * 40}" y1="${-135 + i * 8}" x2="${50 + i * 40}" y2="${-112 + i * 8}" stroke="${LINEA}" stroke-width="7"/>`).join('')}</g>`;
}

// ---------- 8. Caes sobre su pie. Algo truena en tu tobillo. ----------
ESCENAS.tobillo = {
  html: lienzo(`<rect width="1080" height="1920" fill="#3b6f8f"/><rect y="1350" width="1080" height="570" fill="#2f5a75"/>
      <line x1="0" y1="1500" x2="1080" y2="1460" stroke="#f2efe8" stroke-width="14" opacity=".8"/><g id="to-pies"></g>`) ,
  fijo: `<div class="full" id="to-rojo" style="background:#e0312b;opacity:0;mix-blend-mode:multiply"></div>
    <div class="onomato" id="to-crac" style="top:420px;left:260px;font-size:220px;color:#ff5a4a">¡CRAC!</div>`,
  camara: { claves: [[INI.tobillo, 1.0, 0, 0], [M.truena - 0.1, 1.05, 0, 0], foco(M.truena + 0.2, 1.4, 560, 1350), foco(FIN('tobillo'), 1.45, 560, 1350)] },
  update(lt, dur, t) {
    // el pie de Mauti (tenis blanco, calceta negra) y el tuyo que cae encima. Vista de lado, puntas a la izquierda.
    let s = tubo([[760, 300], [760, 1300]], 120, '#e2ad85', LINEA, 9) + tubo([[760, 1050], [760, 1330]], 130, '#141418', LINEA, 9);
    s += tenis(760, 1450, 1, '#f2efe8', '#d9a23a');
    const cae = ease.inOut(clamp((t - INI.tobillo) / (M.pie - INI.tobillo)));
    const dobla = ease.outBack(clamp((t - M.truena + 0.1) / 0.25)) * 30;
    const y = lerp(-700, 0, cae);
    const ax = 620, ay = 1210 + y;   // tobillo: el pie cae sobre la punta del tenis de Mauti
    s += tubo([[ax + 30, -300 + y], [ax, ay]], 130, '#b8754a', LINEA, 9) + tubo([[ax, ay - 250], [ax, ay]], 140, '#f4f1ea', LINEA, 9);
    s += `<g transform="rotate(${-dobla} ${ax} ${ay})">${tenis(ax, ay + 120, 1, '#f2efe8', '#c8282e')}</g>`;
    pinta('#to-pies', s);
    sacude('tobillo', t, M.pie - 0.05, 0.25, 10);
    sacude('tobillo', t, M.truena - 0.1, 0.35, 18);
    onomato($('#to-crac'), t, M.truena - 0.1, 1.0);
    $('#to-rojo').style.opacity = t > M.truena - 0.1 ? clamp(1 - (t - M.truena + 0.1) / 0.8) * 0.6 : 0;
  },
};

// ---------- 9. Ganaste. Y no te puedes parar. Mauti se va; voltea una vez. ----------
ESCENAS.ganaste = {
  html: lienzo(`${fondo()}<g id="ga-per"></g>${luzCancha()}`),
  fijo: `<div class="marcador" id="ga-mar" style="top:200px"><div class="reloj" style="font-size:200px"><span style="color:#d9a23a">10</span> · <span style="color:#ff5a4a">11</span></div>
      <div class="equipos" style="justify-content:center;font-size:66px"><span>GANASTE</span></div></div>`,
  camara: { claves: [[INI.ganaste, 1.05, 0, -40], [M.va - 0.4, 1.05, 0, -40], [M.voltea - 0.3, 1.1, -60, -40], foco(M.voltea + 0.3, 1.45, 820, 1250), foco(FIN('ganaste'), 1.5, 820, 1240)] },
  update(lt, dur, t) {
    pop($('#ga-mar'), t, INI.ganaste + 0.1);
    if (t > M.va - 0.4) $('#ga-mar').style.opacity = clamp(1 - (t - M.va + 0.4) / 0.3);
    let s = lealMalla(t, { cara: 'miedo' });
    // tú en el piso: sentado, una pierna estirada, agarrándote el tobillo
    const r = 95, piso = 1760, x = 360;
    s += sombraPiso(x + 120, piso + 6, 220);
    s += tubo([[x - 20, piso - 30], [x + 150, piso - 40], [x + 300, piso - 20]], r * 0.42, '#b8754a', LINEA, 7);
    s += tubo([[x + 250, piso - 22], [x + 300, piso - 20]], r * 0.46, '#f4f1ea', LINEA, 7) + `<ellipse cx="${x + 345}" cy="${piso - 30}" rx="${r * 0.22}" ry="${r * 0.38}" fill="#f2efe8" stroke="${LINEA}" stroke-width="7"/>`;
    s += SALTO.tu(x, piso + r * 2.55 * 1.1 - 10, r, { juega: true, sinPiernas: true, brazoD: [[0.8, 1.2], [1.9, 2.3]], brazoI: [[0.2, 1.4], [1.5, 2.4]], cara: 'triste', mira: 0.6, miraY: 0.6, parpadeo: parpadea(t, 1) });
    // Mauti se va caminando y voltea una vez
    const va = ease.inOut(clamp((t - M.va + 0.3) / 2.4));
    const mx = lerp(760, 900, va), paso = Math.sin(t * 9) * (va > 0 && va < 1 ? 8 : 0);
    s += sombraPiso(mx, 1560, 110) + SALTO.mauti(mx, 1555 - Math.abs(paso), 85, { cara: 'serio', mira: t > M.voltea - 0.3 ? -0.9 : 0.6, parpadeo: parpadea(t, 4) });
    pinta('#ga-per', s);
  },
};

// ---------- 10. Alguien te carga hasta la banca. Es Roberto. ----------
ESCENAS.roberto = {
  html: lienzo(`${fondo({ aro: 'no' })}<g id="ro-per"></g>${luzCancha()}`),
  camara: { claves: [[INI.roberto, 1.05, 0, -40], [M.esroberto - 0.3, 1.1, 0, -40], foco(M.esroberto + 0.2, 1.5, 620, 1000), foco(FIN('roberto'), 1.55, 620, 990)] },
  update(lt, dur, t) {
    let s = '';
    // Leo, sorprendido, al fondo
    s += sombraPiso(860, 1255, 50) + SALTO.leo(860, 1250, 40, { cara: t > M.llegar - 0.4 ? 'miedo' : 'serio', mira: -0.6, parpadeo: parpadea(t, 3) });
    // caminan juntos hacia la izquierda (la banca)
    const k = clamp((t - INI.roberto) / (FIN('roberto') - INI.roberto));
    const x0 = lerp(560, 420, k), paso = Math.abs(Math.sin(t * 6)) * 10;
    s += sombraPiso(x0 + 60, 1880, 230);
    s += `<g transform="rotate(-7 ${x0 - 120} 1860)">${SALTO.tu(x0 - 120, 1860 - paso, 108, { juega: true, brazoD: [[0.9, -0.3], [1.7, -0.2]], cara: 'triste', mira: 0.5, parpadeo: parpadea(t, 1) })}</g>`;
    s += SALTO.roberto(x0 + 150, 1870 - paso * 0.5, 110, { brazoI: [[-0.9, 0.3], [-1.7, 0.6]], cara: 'serio', mira: -0.4, parpadeo: parpadea(t, 7) });
    pinta('#ro-per', s);
  },
};

// ---------- 11. Se hinca para vendarte: la cicatriz enorme en la rodilla ----------
ESCENAS.cicatriz = {
  html: lienzo(`<rect width="1080" height="1920" fill="#3b6f8f"/><rect y="1300" width="1080" height="620" fill="#2f5a75"/><g id="ci-rod"></g>${luces([{ x: 300, y: 300, r: 900, color: '#ffb347', fuerza: 0.5 }], { sombra: 0.8 })}`),
  fijo: `<div class="full" id="ci-cara" style="opacity:0">${lienzo(`<rect width="1080" height="1920" fill="#3b6f8f"/><g id="ci-tu"></g>${luzCancha()}`)}</div>`,
  camara: { claves: [[INI.cicatriz, 1.0, 0, 0], [M.sube, 1.05, 0, 0], [M.rodilla - 0.2, 1.1, 0, 0], foco(M.enorme, 1.5, 560, 1120), foco(M.nunca - 0.3, 1.6, 560, 1120), [M.nunca - 0.29, 1.0, 0, 0]] },
  update(lt, dur, t) {
    // pierna de Roberto hincado, de lado: muslo de arriba hacia la rodilla, espinilla en el piso hacia la derecha
    const sube = ease.inOut(clamp((t - M.sube + 0.2) / 0.9));
    const muslo = [470, -200], rod = [560, 1180], tob = [1000, 1250];
    let s = tubo([rod, tob], 220, '#a86a46', LINEA, 10) + tubo([muslo, rod], 250, '#a86a46', LINEA, 10);
    s += `<circle cx="${rod[0]}" cy="${rod[1]}" r="120" fill="#b5784f"/>`;
    // cicatriz: línea larga en zigzag sobre la rodilla, con puntadas
    const cz = 'M460 950 L520 1030 L560 1000 L610 1100 L650 1080 L700 1190';
    s += `<path d="${cz}" fill="none" stroke="#d98a8a" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${cz}" fill="none" stroke="#b05a5a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      ${[[490, 990], [540, 1015], [585, 1050], [630, 1090], [675, 1135]].map(([x, y]) => `<line x1="${x - 22}" y1="${y + 18}" x2="${x + 22}" y2="${y - 18}" stroke="#7a3a3a" stroke-width="7" stroke-linecap="round"/>`).join('')}`;
    // el pantalón: al principio cubre la rodilla y la espinilla; luego se recorre hacia arriba
    const corte = lerp(1.35, 0.6, sube);   // >1: tapa también parte de la espinilla
    if (corte > 1) {
      const e = [lerp(rod[0], tob[0], corte - 1), lerp(rod[1], tob[1], corte - 1)];
      s += tubo([muslo, rod, e], 270, '#2a2a33', LINEA, 10) + `<ellipse cx="${e[0]}" cy="${e[1]}" rx="30" ry="130" fill="#1d1d24" stroke="${LINEA}" stroke-width="8"/>`;
    } else {
      const e = [lerp(muslo[0], rod[0], corte), lerp(muslo[1], rod[1], corte)];
      s += tubo([muslo, e], 280, '#2a2a33', LINEA, 10) + `<ellipse cx="${e[0]}" cy="${e[1]}" rx="140" ry="40" fill="#1d1d24" stroke="${LINEA}" stroke-width="8"/>`;
      // dobleces del pantalón enrollado
      s += `<path d="M${e[0] - 130} ${e[1] - 40} q130 30 260 0" fill="none" stroke="#3a3a45" stroke-width="10"/>`;
    }
    s += tenis(1000, 1300, -1, '#1d1a22', '#7a2a3a');
    // la venda en su mano, abajo
    s += `<g transform="translate(260 1560)"><rect x="-80" y="-80" width="160" height="160" rx="70" fill="#f2efe8" stroke="${LINEA}" stroke-width="9"/><circle r="34" fill="#d9d4cc" stroke="${LINEA}" stroke-width="6"/><path d="M80 0 L300 40 L300 110 L60 60 Z" fill="#f2efe8" stroke="${LINEA}" stroke-width="8"/></g>` + `<circle cx="180" cy="1620" r="62" fill="#a86a46" stroke="${LINEA}" stroke-width="9"/>`;
    pinta('#ci-rod', s);
    // "Nunca se la habías visto": tu cara
    const cara = t > M.nunca - 0.3;
    $('#ci-cara').style.opacity = cara ? 1 : 0;
    pinta('#ci-tu', cara ? SALTO.tu(540, 2560, 230, { juega: true, cara: 'miedo', mira: 0.1, miraY: 0.7, parpadeo: parpadea(t, 2) }) : '');
  },
};

// ---------- 12. Roberto ve que la viste. Y se baja el pantalón. ----------
ESCENAS.baja = {
  html: lienzo(`${fondo({ aro: 'no' })}<g id="ba-rob"></g>${luzCancha()}`),
  camara: { de: { s: 1.0, x: 0, y: 0 }, a: { s: 1.1, x: 0, y: 40 } },
  update(lt, dur, t) {
    const baja = t > M.pantalon - 0.2;
    pinta('#ba-rob', SALTO.roberto(540, 2550, 210, { cara: baja ? 'triste' : 'serio', mira: baja ? 0.5 : 0, miraY: baja ? 0.8 : -0.5, parpadeo: parpadea(t, 7) }));
  },
};

// ---------- 13. Decisión: ¿le preguntas por la cicatriz? ----------
ESCENAS.decide = {
  html: lienzo(`${cancha({ cielo: 'noche', lamparas: true })}${luzCancha('noche')}`) + `<div class="full" style="background:rgba(10,8,20,.55)"></div>`,
  fijo: `<div class="decide-tit" id="de-tit" style="font-size:104px;top:240px">¿LE PREGUNTAS<br>POR LA CICATRIZ?</div>
    <div class="opcion" id="de-a" style="top:640px;font-size:96px"><span class="emo">🩹</span><span class="txt">SÍ</span></div>
    <div class="opcion" id="de-b" style="top:940px;font-size:96px"><span class="emo">🤐</span><span class="txt">MEJOR NO</span></div>
    <div class="decide-com" id="de-com">COMENTA <span class="emo">🩹</span> O <span class="emo">🤐</span></div>
    <div class="decide-pie" id="de-pie" style="font-size:56px">GANA LO QUE MÁS COMENTEN · PARTE 4 →</div>`,
  camara: { de: { s: 1.0, x: 0, y: 0 }, a: { s: 1.08, x: 0, y: 0 } },
  update(lt, dur, t) {
    pop($('#de-tit'), t, INI.decide);
    pop($('#de-a'), t, M.si - 0.1);
    pop($('#de-b'), t, M.mejor - 0.2);
    pop($('#de-com'), t, M.comenta - 0.1);
    pop($('#de-pie'), t, M.comenta + 0.4);
  },
};

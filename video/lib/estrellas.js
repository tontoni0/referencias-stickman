// Personajes y lugares de "Cinco estrellas" (historia de un asesino, desde diciembre de 2026).
// Se carga después de calido.js y salto.js (usa persona, cabezaC, tubo, luces, cabezaSobrePies, gente).
// Diseño de la historia: guiones/cinco-estrellas.md. Hoja: referencias/personajes/hoja_cinco_estrellas.png.

Object.assign(PALETA, {
  // Tú: repartes comida en moto de noche. Chamarra azul, paliacate rojo al cuello, mochila morada de la app.
  tuReparto: { piel: '#c98a63', pielSombra: '#a86a46', pelo: '#231a17', ropa: '#3b4466', ropaSombra: '#2a3150', pantalon: '#2c2f3d', zapato: '#1d1a22' },
  // Daniel R.: el cliente de cinco estrellas. Camisa azul cielo planchada, lentes delgados, raya de lado.
  daniel: { piel: '#e3b48f', pielSombra: '#c4926c', pelo: '#4a3426', ropa: '#9cc0e0', ropaSombra: '#7a9ec0', pantalon: '#b8a27c', zapato: '#3a2a1f', iris: '#3a2a1a' },
  // Lucía: la muchacha de la silla. Pelo largo castaño, blusa terracota.
  lucia: { piel: '#c48460', pielSombra: '#a2643f', pelo: '#3a2016', ropa: '#c9622e', ropaSombra: '#a44c22', pantalon: '#2f3a55', zapato: '#2a2026' },
  // Policía (el comandante Treviño): uniforme azul marino, gorra, bigote.
  policia: { piel: '#b97850', pielSombra: '#955a37', pelo: '#2a2018', ropa: '#1f2a44', ropaSombra: '#151d31', pantalon: '#1f2a44', zapato: '#141418', gorra: '#1a2238', gorraVisera: '#10162a' },
  // Tommy: tu amigo, también reparte (moto amarilla). Sudadera verde, gorra al revés.
  tommy: { piel: '#d9a07a', pielSombra: '#b77e58', pelo: '#2a1a12', ropa: '#3f8f6f', ropaSombra: '#2f6f55', pantalon: '#2c2f3d', zapato: '#f2efe8', gorra: '#d9a23a', gorraVisera: '#b5821f' },
  // Agente Paola Medina: la policía joven que se queda en la patrulla.
  medina: { piel: '#b98060', pielSombra: '#96603f', pelo: '#17120f', ropa: '#1f2a44', ropaSombra: '#151d31', pantalon: '#1f2a44', zapato: '#141418' },
});

const MORADO = '#7b3fe4';         // color de la app "Mandadito" (inventada)
const MORADO_OSC = '#4f2499';

// Mochila térmica de la app: cubo morado con la palabra "mandadito". (x, y) centro, s lado.
function mochila(x, y, s, o = {}) {
  return `<g transform="rotate(${o.rot || 0} ${x} ${y})"><rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="${s * 0.08}" fill="${MORADO}" stroke="${LINEA}" stroke-width="${s * 0.035}"/>
    <rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s * 0.16}" rx="${s * 0.08}" fill="${MORADO_OSC}" stroke="${LINEA}" stroke-width="${s * 0.03}"/>
    <rect x="${x + s * 0.18}" y="${y - s / 2}" width="${s * 0.32}" height="${s}" fill="${MORADO_OSC}" opacity=".45"/>
    ${o.letras === false ? '' : `<text x="${x - s * 0.04}" y="${y + s * 0.08}" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-style="italic" font-size="${s * 0.15}" fill="#fff">mandadito</text>
    <path d="M${P(x - s * 0.2, y + s * 0.2)} q${s * 0.16} ${s * 0.1} ${s * 0.32} 0" fill="none" stroke="#fff" stroke-width="${s * 0.03}" stroke-linecap="round"/>`}</g>`;
}

// Casco: cubre el pelo y las orejas, deja la cara libre. Visera arriba.
function casco(cx, cy, r, color = '#d9d4e4') {
  const w = r * 0.075;
  return `<path d="M${P(cx - r * 1.16, cy + r * 0.7)} C${P(cx - r * 1.3, cy - r * 1.6)} ${P(cx + r * 1.3, cy - r * 1.6)} ${P(cx + r * 1.16, cy + r * 0.7)}
      L${P(cx + r * 0.84, cy + r * 0.72)} L${P(cx + r * 0.86, cy - r * 0.35)} Q${P(cx, cy - r * 0.78)} ${P(cx - r * 0.86, cy - r * 0.35)} L${P(cx - r * 0.84, cy + r * 0.72)} Z"
      fill="${color}" stroke="${LINEA}" stroke-width="${w}" stroke-linejoin="round"/>
    <path d="M${P(cx - r * 0.95, cy - r * 0.55)} Q${P(cx, cy - r * 1.05)} ${P(cx + r * 0.95, cy - r * 0.55)} L${P(cx + r * 0.9, cy - r * 0.8)} Q${P(cx, cy - r * 1.3)} ${P(cx - r * 0.9, cy - r * 0.8)} Z" fill="#5a6a8a" opacity=".85" stroke="${LINEA}" stroke-width="${w * 0.7}"/>
    <path d="M${P(cx - r * 0.2, cy - r * 1.32)} Q${P(cx + r * 0.5, cy - r * 1.28)} ${P(cx + r * 0.85, cy - r * 0.95)}" fill="none" stroke="${MORADO}" stroke-width="${r * 0.14}" stroke-linecap="round"/>
    <ellipse cx="${cx - r * 0.55}" cy="${cy - r * 1.05}" rx="${r * 0.22}" ry="${r * 0.08}" fill="#fff" opacity=".25" transform="rotate(-25 ${cx - r * 0.55} ${cy - r * 1.05})"/>`;
}

// Pelo largo suelto (va detrás de la cabeza). Lucía.
const peloLargo = (cx, cy, r, color) => `<path d="M${P(cx - r * 1.02, cy - r * 0.2)} C${P(cx - r * 1.3, cy + r * 0.8)} ${P(cx - r * 1.25, cy + r * 1.6)} ${P(cx - r * 1.05, cy + r * 2.05)}
    L${P(cx + r * 1.05, cy + r * 2.05)} C${P(cx + r * 1.25, cy + r * 1.6)} ${P(cx + r * 1.3, cy + r * 0.8)} ${P(cx + r * 1.02, cy - r * 0.2)} Z" fill="${color}" stroke="${LINEA}" stroke-width="${r * 0.075}" stroke-linejoin="round"/>`;
// Raya de lado (Daniel): un mechón peinado encima del pelo corto.
const raya = (cx, cy, r, color) => `<path d="M${P(cx - r * 0.25, cy - r * 1.02)} Q${P(cx + r * 0.35, cy - r * 0.85)} ${P(cx + r * 0.95, cy - r * 0.3)} Q${P(cx + r * 0.6, cy - r * 0.62)} ${P(cx - r * 0.2, cy - r * 0.78)} Z" fill="${color}" stroke="${LINEA}" stroke-width="${r * 0.05}"/>
    <path d="M${P(cx - r * 0.25, cy - r * 1.02)} L${P(cx - r * 0.3, cy - r * 0.6)}" stroke="${LINEA}" stroke-width="${r * 0.05}" stroke-linecap="round"/>`;

const cabezaDe = (x, y, r, o) => [x + (o.cabezaX || 0) * r, y - cabezaSobrePies(r, o.alto || 1) + (o.cabezaY || 0) * r];

const ESTRELLAS = {
  // Tú. o.casco: con casco puesto. o.mochila: cubo morado en la espalda (se asoma detrás de los hombros).
  tu: (x, y, r, o = {}) => {
    const [cx, cy] = cabezaDe(x, y, r, o);
    let s = o.mochila ? mochila(x, cy + r * 2.1, r * 2.9, { letras: false }) : '';
    s += persona(x, y, r, { paliacate: true, sinBotones: true, ...o, quien: 'tuReparto', pelo: 'corto',
      ropaExtra: (x, hy, cy2, r) => `<path d="M${P(x, hy - r * 0.1)} L${P(x, cy2 + r * 0.1)}" stroke="#c9ccd2" stroke-width="${r * 0.06}"/>
        ${o.mochila ? `<path d="M${P(x - r * 0.62, hy - r * 0.1)} L${P(x - r * 0.5, cy2)} M${P(x + r * 0.62, hy - r * 0.1)} L${P(x + r * 0.5, cy2)}" stroke="${MORADO_OSC}" stroke-width="${r * 0.18}"/>` : ''}`,
      encima: o.casco ? casco(cx, cy, r) : '' });
    return s;
  },
  daniel: (x, y, r, o = {}) => {
    const [cx, cy] = cabezaDe(x, y, r, { alto: 1.04, ...o });
    const pij = o.pijama;
    return persona(x, y, r, { alto: 1.04, lentes: true, rubor: 0.18, ...o, quien: 'daniel', pelo: 'corto',
      sinBotones: !!pij,
      col: pij ? { ropa: '#4d5a7a', ropaSombra: '#3a4562', pantalon: '#4d5a7a', zapato: '#6a5a4a', ...(o.col || {}) } : (o.col || {}),
      ropaExtra: pij ? (x, hy, cy2, r) => [...Array(6)].map((_, i) => `<path d="M${P(x - r * 0.75 + i * r * 0.3, hy - r)} l0 ${r * 4}" stroke="#7a88a8" stroke-width="${r * 0.08}"/>`).join('')
        : (x, hy, cy2, r) => `<path d="M${P(x - r * 0.42, hy - r * 0.12)} L${P(x - r * 0.12, hy + r * 0.3)} L${P(x, hy - r * 0.05)} L${P(x + r * 0.12, hy + r * 0.3)} L${P(x + r * 0.42, hy - r * 0.12)}" fill="#dce9f5" stroke="${LINEA}" stroke-width="${r * 0.04}"/>
          <rect x="${x + r * 0.3}" y="${hy + r * 0.55}" width="${r * 0.36}" height="${r * 0.3}" fill="none" stroke="#6a8ab0" stroke-width="${r * 0.05}"/>`,
      encima: raya(cx, cy, r, PALETA.daniel.pelo) });
  },
  lucia: (x, y, r, o = {}) => {
    const [cx, cy] = cabezaDe(x, y, r, o);
    return persona(x, y, r, { pestanas: true, sinBotones: true, rubor: 0.22, ...o, quien: 'lucia', pelo: 'coleta',
      atras: peloLargo(cx, cy, r, PALETA.lucia.pelo),
      ropaExtra: (x, hy, cy2, r) => `<path d="M${P(x - r * 0.4, hy - r * 0.12)} Q${P(x, hy + r * 0.45)} ${P(x + r * 0.4, hy - r * 0.12)}" fill="${PALETA.lucia.piel}" stroke="${LINEA}" stroke-width="${r * 0.05}"/>` });
  },
  policia: (x, y, r, o = {}) => persona(x, y, r, { alto: 1.06, bigote: true, sinBotones: true, ...o, quien: 'policia', pelo: 'gorra',
    ropaExtra: (x, hy, cy2, r) => `<path d="M${P(x - r * 0.35, hy - r * 0.12)} L${P(x, hy + r * 0.35)} L${P(x + r * 0.35, hy - r * 0.12)}" fill="#c9d2e0" stroke="${LINEA}" stroke-width="${r * 0.04}"/>
      <path d="M${P(x - r * 0.45, hy + r * 0.85)} l${r * 0.14} ${-r * 0.16} l${r * 0.14} ${r * 0.16} l${-r * 0.03} ${r * 0.22} l${-r * 0.22} 0 Z" fill="#d9b13a" stroke="${LINEA}" stroke-width="${r * 0.03}"/>
      <rect x="${x - r * 0.85}" y="${cy2 - r * 0.32}" width="${r * 1.7}" height="${r * 0.22}" fill="#141418"/>
      <rect x="${x - r * 0.12}" y="${cy2 - r * 0.34}" width="${r * 0.24}" height="${r * 0.26}" fill="#c9ccd2" stroke="${LINEA}" stroke-width="${r * 0.03}"/>` }),
  tommy: (x, y, r, o = {}) => persona(x, y, r, { sinBotones: true, ...o, quien: 'tommy', pelo: 'gorra',
    ropaExtra: (x, hy, cy2, r) => `<path d="M${P(x - r * 0.5, cy2 - r * 0.9)} L${P(x + r * 0.5, cy2 - r * 0.9)} L${P(x + r * 0.42, cy2 - r * 0.2)} L${P(x - r * 0.42, cy2 - r * 0.2)} Z" fill="#2f6f55" stroke="${LINEA}" stroke-width="${r * 0.04}"/>` }),
  medina: (x, y, r, o = {}) => {
    const [cx, cy] = cabezaDe(x, y, r, o);
    return persona(x, y, r, { pestanas: true, sinBotones: true, ...o, quien: 'medina', pelo: 'coleta',
      atras: `<ellipse cx="${cx}" cy="${cy - r * 0.95}" rx="${r * 0.38}" ry="${r * 0.3}" fill="${PALETA.medina.pelo}" stroke="${LINEA}" stroke-width="${r * 0.075}"/>`,
      ropaExtra: (x, hy, cy2, r) => `<path d="M${P(x - r * 0.35, hy - r * 0.12)} L${P(x, hy + r * 0.35)} L${P(x + r * 0.35, hy - r * 0.12)}" fill="#c9d2e0" stroke="${LINEA}" stroke-width="${r * 0.04}"/>
        <path d="M${P(x - r * 0.45, hy + r * 0.85)} l${r * 0.14} ${-r * 0.16} l${r * 0.14} ${r * 0.16} l${-r * 0.03} ${r * 0.22} l${-r * 0.22} 0 Z" fill="#d9b13a" stroke="${LINEA}" stroke-width="${r * 0.03}"/>` });
  },
};

// Alguien de espaldas (hombro y nuca), para primeros planos por encima del hombro.
// o: { pelo, ropa, gorra (color o nada), r }
function espalda(x, y, r, o = {}) {
  const w = r * 0.075, hy = y - r * 0.2;
  const ropa = o.ropa || '#4d5a7a';
  let s = `<path d="M${P(x - r * 1.5, y + r * 3)} L${P(x - r * 1.45, hy + r * 0.7)} Q${P(x - r * 1.4, hy)} ${P(x - r * 0.6, hy - r * 0.05)} L${P(x + r * 0.6, hy - r * 0.05)} Q${P(x + r * 1.4, hy)} ${P(x + r * 1.45, hy + r * 0.7)} L${P(x + r * 1.5, y + r * 3)} Z" fill="${ropa}" stroke="${LINEA}" stroke-width="${w}"/>`;
  s += o.extra || '';
  s += `<rect x="${x - r * 0.3}" y="${hy - r * 0.6}" width="${r * 0.6}" height="${r * 0.7}" fill="${o.piel || '#c4926c'}" stroke="${LINEA}" stroke-width="${w}"/>`;
  const cy = hy - r * 1.35;
  for (const d of [-1, 1]) s += `<ellipse cx="${x + d * r * 0.98}" cy="${cy + r * 0.1}" rx="${r * 0.17}" ry="${r * 0.23}" fill="${o.piel || '#c4926c'}" stroke="${LINEA}" stroke-width="${w}"/>`;
  s += `<ellipse cx="${x}" cy="${cy}" rx="${r}" ry="${r * 1.08}" fill="${o.pelo || '#2a2018'}" stroke="${LINEA}" stroke-width="${w}"/>
    <path d="M${P(x - r * 0.7, cy + r * 0.75)} Q${P(x, cy + r * 0.95)} ${P(x + r * 0.7, cy + r * 0.75)}" fill="none" stroke="${LINEA}" stroke-width="${w * 0.6}" opacity=".5"/>`;
  if (o.gorra) s += `<path d="M${P(x - r * 1.02, cy - r * 0.25)} C${P(x - r * 1.05, cy - r * 1.45)} ${P(x + r * 1.05, cy - r * 1.45)} ${P(x + r * 1.02, cy - r * 0.25)} Z" fill="${o.gorra}" stroke="${LINEA}" stroke-width="${w}"/>`;
  return s;
}

// ---------------- Proyección en 3D sencilla para calles y pasillos ----------------
// X a los lados (m), Y hacia arriba (m), Z hacia el fondo (m). Cámara a EYE m de altura.
function camara3d(o = {}) {
  const F = o.F || 700, H = o.hor ?? 880, EYE = o.eye ?? 1.5, CX = o.cx ?? 540;
  const p = (X, Y, Z) => [CX + F * X / Z, H + F * (EYE - Y) / Z];
  const poly = (pts, fill, extra = '') => `<polygon points="${pts.map(q => { const [a, b] = p(...q); return `${a.toFixed(1)},${b.toFixed(1)}`; }).join(' ')}" fill="${fill}" ${extra}/>`;
  return { p, poly, F, H, EYE };
}

// ---------------- La privada (Privada Los Arcos) ----------------
// Callejón sin luz con casas de dos pisos a los lados y la casa 14 al fondo.
// o: { luz14 (0-1: luz detrás de la cortina), poste (0-1: el foco que parpadea), cartel: true, patrulla: luces 0-1 }
const COLORES_CASA = ['#a7655a', '#c99a5a', '#6a85a8', '#9a6a90', '#b8a070', '#7a9a7a'];
function privada(o = {}) {
  const c = camara3d({ hor: 860, eye: 1.6, F: 760 });
  const fondo = 34, L = -3.2, R = 3.2, ALTO = 6;
  let s = `<rect width="1080" height="1920" fill="#14112a"/>`;
  // cielo con un poco de luz de la ciudad
  const sid = uid('cieloPriv');
  s += `<defs><linearGradient id="${sid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0b1e"/><stop offset="1" stop-color="#2e2350"/></linearGradient></defs>
    <rect width="1080" height="900" fill="url(#${sid})"/>`;
  // piso de la privada
  s += c.poly([[L, 0, 1.2], [R, 0, 1.2], [R, 0, fondo], [L, 0, fondo]], '#2a2433');
  for (let z = 2; z < fondo; z += 2.2) s += c.poly([[-0.08, 0, z], [0.08, 0, z], [0.08, 0, z + 1.1], [-0.08, 0, z + 1.1]], '#3a3346');
  // casa del fondo: la 14
  const f14 = [[L, 0, fondo], [R, 0, fondo], [R, ALTO, fondo], [L, ALTO, fondo]];
  s += c.poly(f14, '#8a6a5a', `stroke="${LINEA}" stroke-width="3"`);
  s += c.poly([[-0.55, 0, fondo], [0.55, 0, fondo], [0.55, 2.2, fondo], [-0.55, 2.2, fondo]], o.puertaAbierta ? '#ffd88a' : '#3a2433', `stroke="${LINEA}" stroke-width="2"`);
  const [nx, ny] = c.p(0, 2.5, fondo);
  s += `<text x="${nx}" y="${ny}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="22" fill="#f2efe8">14</text>`;
  s += c.poly([[1.2, 3.4, fondo], [2.5, 3.4, fondo], [2.5, 4.9, fondo], [1.2, 4.9, fondo]], `rgba(255,${200 - 40 * (1 - (o.luz14 ?? 1))},120,${0.25 + 0.7 * (o.luz14 ?? 1)})`, `stroke="${LINEA}" stroke-width="2"`);
  s += c.poly([[-2.5, 3.4, fondo], [-1.2, 3.4, fondo], [-1.2, 4.9, fondo], [-2.5, 4.9, fondo]], '#241d33', `stroke="${LINEA}" stroke-width="2"`);
  // casas a los lados, de lejos a cerca
  const r = rng(o.semilla || 7);
  const tramos = [];
  for (let z = fondo; z > 1.5; z -= 6.5) tramos.push([Math.max(1.5, z - 6.5), z]);
  tramos.forEach(([z0, z1], i) => {
    for (const [X, lado] of [[L, -1], [R, 1]]) {
      const col = COLORES_CASA[Math.floor(r() * COLORES_CASA.length)], alto = ALTO - r() * 1.6;
      s += c.poly([[X, 0, z0], [X, 0, z1], [X, alto, z1], [X, alto, z0]], col, `stroke="${LINEA}" stroke-width="3" style="filter:brightness(.42)"`);
      // puerta y ventanas sobre la fachada lateral
      const zm = (z0 + z1) / 2;
      s += c.poly([[X, 0, zm - 0.5], [X, 0, zm + 0.5], [X, 2.1, zm + 0.5], [X, 2.1, zm - 0.5]], '#1b1426', `stroke="${LINEA}" stroke-width="2"`);
      const prendida = r() < 0.3;
      for (const dz of [-2, 2]) s += c.poly([[X, 3.2, zm + dz - 0.6], [X, 3.2, zm + dz + 0.6], [X, 4.6, zm + dz + 0.6], [X, 4.6, zm + dz - 0.6]],
        prendida && dz > 0 ? 'rgba(246,210,122,.75)' : '#1d1830', `stroke="${LINEA}" stroke-width="2"`);
      // barda de la azotea
      s += c.poly([[X, alto, z0], [X, alto, z1], [X, alto + 0.3, z1], [X, alto + 0.3, z0]], '#3a2a3a', `stroke="${LINEA}" stroke-width="2"`);
    }
  });
  // arco de la entrada con el letrero
  const [ax0, ay0] = c.p(L, 4.6, 3), [ax1, ay1] = c.p(R, 5.4, 3);
  s += `<rect x="${ax0}" y="${ay1}" width="${ax1 - ax0}" height="${ay0 - ay1}" fill="#5a4a5a" stroke="${LINEA}" stroke-width="6" style="filter:brightness(.6)"/>
    <text x="540" y="${(ay0 + ay1) / 2 + 22}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="58" letter-spacing="4" fill="#d9cbb5" opacity=".8">PRIVADA LOS ARCOS</text>`;
  // poste de luz de la entrada (foco que parpadea) con el cartel de SE BUSCA
  const px = 150;
  s += `<rect x="${px - 16}" y="300" width="32" height="1700" fill="#3a3a44" stroke="${LINEA}" stroke-width="5"/>
    <path d="M${px} 310 q0 -60 120 -60" fill="none" stroke="#3a3a44" stroke-width="20"/>
    <rect x="${px + 90}" y="232" width="110" height="40" rx="10" fill="${(o.poste ?? 0) > 0.5 ? '#fff3c8' : '#5a5648'}" stroke="${LINEA}" stroke-width="5"/>`;
  if (o.cartel !== false) s += carteSeBusca(px, 1080, 1);
  return s;
}

// Cartel de "SE BUSCA" pegado al poste: la cara de Lucía. Pista para quien se fije.
function carteSeBusca(x, y, k = 1) {
  const w = 230 * k, h = 300 * k;
  const r = 40 * k;
  return `<g transform="rotate(-3 ${x} ${y})"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="#ece6d6" stroke="${LINEA}" stroke-width="${4 * k}"/>
    <text x="${x}" y="${y - h / 2 + 46 * k}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${40 * k}" fill="#c8282e">SE BUSCA</text>
    <rect x="${x - 70 * k}" y="${y - h / 2 + 60 * k}" width="${140 * k}" height="${150 * k}" fill="#cfc6b4" stroke="${LINEA}" stroke-width="${3 * k}"/>
    <g>${peloLargo(x, y - 10 * k, r, PALETA.lucia.pelo)}${cabezaC(x, y - 10 * k, r, { col: PALETA.lucia, cara: 'normal', pelo: 'coleta', pestanas: true, rubor: 0.2 })}</g>
    <text x="${x}" y="${y + h / 2 - 48 * k}" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="${24 * k}" fill="#1b1420">LUCÍA R. · 23 AÑOS</text>
    <text x="${x}" y="${y + h / 2 - 18 * k}" text-anchor="middle" font-family="Inter, sans-serif" font-weight="600" font-size="${18 * k}" fill="#4a3f50">desde el 9 de diciembre</text></g>`;
}

// ---------------- La casa 14: fachada de frente, puerta que se abre, pasillo ----------------
// abre: 0 cerrada a 1 abierta (hacia adentro). Adentro se ve el pasillo (vista de pasilloSVG en chico).
const PUERTA14 = { x: 330, y: 560, w: 420, h: 1020 };      // hueco de la puerta en la fachada de frente
function fachada14(o = {}) {
  const { x, y, w, h } = PUERTA14, abre = o.abre ?? 0;
  let s = `<rect width="1080" height="1920" fill="#7a5a4e"/>
    <rect width="1080" height="1920" fill="#2a1838" opacity=".45"/>`;
  // ladrillos y aplanado
  for (let j = 0; j < 30; j++) for (let i = -1; i < 8; i++) if ((i + j) % 3 === 0) s += `<rect x="${i * 150 + (j % 2) * 75}" y="${j * 66}" width="120" height="44" fill="#6a4a40" opacity=".35"/>`;
  // interior detrás de la puerta: pasillo con su foco
  const id = uid('hueco');
  s += `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>
    <g clip-path="url(#${id})"><g transform="translate(${x} ${y}) scale(${w / 1080} ${h / 1920})">${pasilloSVG({ ...o, chico: true })}</g></g>`;
  // hoja de la puerta que se abre hacia adentro (bisagra a la izquierda)
  const ancho = w * Math.cos(abre * Math.PI * 0.46);
  const enc = abre * 40;
  s += `<polygon points="${x},${y} ${x + ancho},${y + enc} ${x + ancho},${y + h - enc} ${x},${y + h}" fill="#3a2433" stroke="${LINEA}" stroke-width="6"/>
    ${abre < 0.85 ? `<circle cx="${x + ancho - 34 * (ancho / w)}" cy="${y + h * 0.52}" r="${12 * Math.max(0.3, ancho / w)}" fill="#c9a23a" stroke="${LINEA}" stroke-width="3"/>
    <rect x="${x + ancho * 0.12}" y="${y + 60}" width="${ancho * 0.76}" height="${h * 0.36}" fill="none" stroke="#4a3040" stroke-width="5"/>` : ''}`;
  // marco, número, timbre y foco de la entrada (apagado)
  s += `<rect x="${x - 26}" y="${y - 26}" width="${w + 52}" height="${h + 26}" fill="none" stroke="#d9c7b0" stroke-width="26"/>
    <rect x="${x - 40}" y="${y - 40}" width="${w + 80}" height="${h + 40}" fill="none" stroke="${LINEA}" stroke-width="5"/>
    <rect x="${x + w + 70}" y="${y + 420}" width="70" height="110" rx="10" fill="#c9c4b0" stroke="${LINEA}" stroke-width="5"/>
    <circle cx="${x + w + 105}" cy="${y + 475}" r="18" fill="#8a8a92" stroke="${LINEA}" stroke-width="4"/>
    <rect x="${x + w / 2 - 70}" y="${y - 170}" width="140" height="100" rx="10" fill="#e9e4d8" stroke="${LINEA}" stroke-width="5"/>
    <text x="${x + w / 2}" y="${y - 95}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="74" fill="#1b1420">14</text>
    <rect x="0" y="${y + h}" width="1080" height="${1920 - y - h}" fill="#3a3040"/>
    <rect x="0" y="${y + h}" width="1080" height="20" fill="#5a4a5a"/>`;
  // ventana con cortina, a la izquierda
  s += `<rect x="40" y="${y + 90}" width="220" height="330" fill="#ffcf7a" opacity="${0.25 + 0.6 * (o.luz ?? 1)}" stroke="${LINEA}" stroke-width="6"/>
    ${cortina(40, y + 90, 220, 330, '#7a2a3a')}
    <g fill="none" stroke="#3b2a33" stroke-width="12"><rect x="40" y="${y + 90}" width="220" height="330"/></g>`;
  return s;
}

// Pasillo de la casa 14 visto desde la puerta. o: { silla, lucia (string SVG), tapete, marcas, foco (0-1), chico }
function pasilloSVG(o = {}) {
  const c = caja({ vp: [540, 900], fondo: [330, 560, 750, 1180], colores: { pared: '#c9b48c', paredOsc: '#6a5a4a', techo: '#3a2e2a', piso: '#7a5a3a', pisoOsc: '#4a3422' } });
  let s = c.svg;
  // puerta del fondo y cuadros
  s += `<rect x="470" y="820" width="140" height="360" fill="#4a3a30" stroke="${LINEA}" stroke-width="5"/>
    <rect x="380" y="700" width="70" height="90" fill="#e8dcc6" stroke="${LINEA}" stroke-width="4"/><rect x="630" y="690" width="80" height="60" fill="#e8dcc6" stroke="${LINEA}" stroke-width="4"/>
    <rect x="160" y="640" width="90" height="120" fill="#e8dcc6" stroke="${LINEA}" stroke-width="5" transform="skewY(14)"/>`;
  // perchero con el cordón morado (pista: es de la app)
  s += `<rect x="840" y="760" width="16" height="70" fill="#4a3422"/><circle cx="848" cy="760" r="10" fill="#4a3422"/>
    <path d="M848 770 q-30 120 0 170 q30 -50 0 -170" fill="none" stroke="${MORADO}" stroke-width="7"/>
    <rect x="828" y="930" width="40" height="56" rx="5" fill="#f2efe8" stroke="${LINEA}" stroke-width="3"/>`;
  // tapete en medio del pasillo
  if (o.tapete !== false) s += `<polygon points="400,1250 680,1250 760,1430 320,1430" fill="#7a2a3a" stroke="${LINEA}" stroke-width="5"/>
    <polygon points="420,1265 660,1265 728,1415 352,1415" fill="none" stroke="#d9a23a" stroke-width="5" stroke-dasharray="14 10"/>`;
  if (o.marcas) for (const [mx, my] of [[505, 1205], [575, 1205], [495, 1235], [585, 1235]]) s += `<ellipse cx="${mx}" cy="${my}" rx="9" ry="4" fill="#c9a876" opacity=".9"/>`;
  if (o.silla) s += sillaMadera(540, 1225, 0.55);
  s += o.lucia || '';
  // foco colgante
  s += `<line x1="540" y1="0" x2="540" y2="560" stroke="${LINEA}" stroke-width="4"/><circle cx="540" cy="575" r="20" fill="${(o.foco ?? 1) > 0.5 ? '#fff6d0' : '#6a6050'}" stroke="${LINEA}" stroke-width="3"/>`;
  if (!o.chico) s += luces([{ x: 540, y: 600, r: 900, color: '#ffcf7a', fuerza: 0.6 * (o.foco ?? 1) }], { sombra: 0.95, cy: 0.4 });
  return s;
}

// Silla de madera de frente. (x, y) donde se asientan las patas de enfrente. k escala.
function sillaMadera(x, y, k = 1, o = {}) {
  const c = '#6a3a22', w = 6 * Math.max(k, 0.6);
  return `<g transform="translate(${x} ${y}) scale(${k})">
    <rect x="-110" y="-480" width="24" height="300" fill="${c}" stroke="${LINEA}" stroke-width="${w}"/><rect x="86" y="-480" width="24" height="300" fill="${c}" stroke="${LINEA}" stroke-width="${w}"/>
    <rect x="-110" y="-470" width="220" height="40" fill="${c}" stroke="${LINEA}" stroke-width="${w}"/><rect x="-110" y="-400" width="220" height="30" fill="${c}" stroke="${LINEA}" stroke-width="${w}"/>
    ${o.asiento === false ? '' : `<polygon points="-130,-200 130,-200 150,-150 -150,-150" fill="#8a4a2a" stroke="${LINEA}" stroke-width="${w}"/>`}
    <rect x="-140" y="-150" width="22" height="150" fill="${c}" stroke="${LINEA}" stroke-width="${w}"/><rect x="118" y="-150" width="22" height="150" fill="${c}" stroke="${LINEA}" stroke-width="${w}"/></g>`;
}

// Persona sentada en la silla (de frente). y = piso. silla incluida.
function sentada(quien, x, y, r, o = {}) {
  const seat = y - r * 2.1;
  let s = sillaMadera(x, y, r / 120 * 1.15, { asiento: true });
  const c = PALETA[quien];
  for (const d of [-1, 1]) s += tubo([[x + d * r * 0.38, seat + r * 0.1], [x + d * r * 0.42, y - r * 0.2]], r * 0.48, c.pantalon, LINEA, r * 0.075)
    + `<ellipse cx="${x + d * r * 0.48}" cy="${y - r * 0.1}" rx="${r * 0.34}" ry="${r * 0.2}" fill="${c.zapato}" stroke="${LINEA}" stroke-width="${r * 0.075}"/>`;
  s += `<rect x="${x - r * 0.82}" y="${seat - r * 0.25}" width="${r * 1.64}" height="${r * 0.55}" rx="${r * 0.2}" fill="${c.pantalon}" stroke="${LINEA}" stroke-width="${r * 0.075}"/>`;
  s += ESTRELLAS[quien](x, seat + r * 2.55, r, { sinPiernas: true, brazoI: [[-0.4, 1.1], [0.15, 1.75]], brazoD: [[0.4, 1.1], [-0.15, 1.75]], ...o });
  return s;
}

// ---------------- La seña de auxilio ----------------
// Mano de frente con la palma hacia ti. fase 0: abierta. 1: pulgar escondido. 2: dedos cerrados encima del pulgar.
function manoSeña(x, y, s, fase, o = {}) {
  const piel = o.piel || PALETA.lucia.piel, sombra = o.sombra || PALETA.lucia.pielSombra, w = s * 0.035;
  const kp = clamp(fase), kd = clamp(fase - 1);
  let g = '';
  // antebrazo con la manga
  g += tubo([[x + s * 0.05, y + s * 2.2], [x, y + s * 0.6]], s * 0.5, piel, LINEA, w);
  if (o.manga) g += tubo([[x + s * 0.1, y + s * 2.6], [x + s * 0.05, y + s * 1.25]], s * 0.66, o.manga, LINEA, w);
  // palma
  g += `<rect x="${x - s * 0.48}" y="${y - s * 0.5}" width="${s * 0.96}" height="${s * 1.0}" rx="${s * 0.3}" fill="${piel}" stroke="${LINEA}" stroke-width="${w}"/>
    <path d="M${P(x - s * 0.2, y + s * 0.38)} Q${P(x + s * 0.05, y + s * 0.1)} ${P(x + s * 0.32, y + s * 0.3)}" fill="none" stroke="${sombra}" stroke-width="${w * 0.8}" stroke-linecap="round"/>`;
  // pulgar: de apuntar hacia afuera a cruzar la palma
  const base = [x - s * 0.42, y + s * 0.25];
  const mid = [lerp(x - s * 0.72, x - s * 0.3, kp), lerp(y - s * 0.05, y + s * 0.12, kp)];
  const tip = [lerp(x - s * 0.9, x + s * 0.12, kp), lerp(y - s * 0.38, y + s * 0.02, kp)];
  g += tubo([base, mid, tip], s * 0.24, piel, LINEA, w);
  if (kp > 0.6) g += `<path d="M${P(tip[0] - s * 0.05, tip[1] - s * 0.06)} q${s * 0.08} 0 ${s * 0.1} ${s * 0.08}" fill="none" stroke="${sombra}" stroke-width="${w}"/>`;
  // dedos: se doblan hacia ti y quedan encima del pulgar
  const dedos = [[-0.34, 0.6], [-0.11, 0.7], [0.12, 0.66], [0.34, 0.52]];
  for (let i = 0; i < 4; i++) {
    const [dx, L] = dedos[i], bx = x + dx * s, by = y - s * 0.4, Ls = L * s;
    const k = clamp(kd * 1.25 - i * 0.08);
    const a1 = k * 1.45, a2 = k * 1.9;
    const p1 = [bx, by - (Ls / 2) * Math.cos(a1)], p2 = [bx, p1[1] - (Ls / 2) * Math.cos(a1 + a2)];
    g += tubo([[bx, by + s * 0.05], p1, p2], s * 0.22, piel, LINEA, w);
    g += `<path d="M${P(p2[0] - s * 0.06, p2[1] + (k > 0.5 ? s * 0.02 : -s * 0.02))} l${s * 0.12} 0" stroke="${sombra}" stroke-width="${w * 0.8}" stroke-linecap="round" opacity="${k > 0.5 ? 0.9 : 0}"/>`;
  }
  return `<g class="mano">${g}</g>`;
}

// ---------------- Moto vista de frente, con quien la maneja ----------------
// (x, y) donde la llanta toca el piso. s: escala (alto de la llanta = 1.6 s). o: { faro (0-1), cabeceo, color, quien }
function motoFrente(x, y, s, o = {}) {
  const col = o.color || '#2f6f7a', osc = '#1f4a52', w = s * 0.035;
  const r = s * 0.45, hy = y - s * 2.3 + (o.cabeceo || 0);
  const pies = hy + r * 2.55;
  let g = '';
  // quien maneja (con mochila y casco): brazos al manubrio
  const rider = o.rider !== false ? ESTRELLAS.tu(x, pies, r, { sinPiernas: true, casco: true, mochila: true, cara: o.cara || 'serio', mira: o.mira || 0, parpadeo: o.parpadeo,
    brazoI: [[-1.1, 0.35], [-2.15, 0.15]], brazoD: [[1.1, 0.35], [2.15, 0.15]] }) : '';
  g += rider;
  // llanta, salpicadera y horquilla
  g += `<rect x="${x - s * 0.24}" y="${y - s * 1.6}" width="${s * 0.48}" height="${s * 1.6}" rx="${s * 0.22}" fill="#1b1a20" stroke="${LINEA}" stroke-width="${w}"/>
    <path d="M${P(x - s * 0.08, y - s * 1.4)} L${P(x - s * 0.08, y - s * 0.2)} M${P(x + s * 0.08, y - s * 1.4)} L${P(x + s * 0.08, y - s * 0.2)}" stroke="#3a3a44" stroke-width="${s * 0.04}"/>
    <rect x="${x - s * 0.34}" y="${y - s * 1.82}" width="${s * 0.68}" height="${s * 0.36}" rx="${s * 0.16}" fill="${col}" stroke="${LINEA}" stroke-width="${w}"/>
    <rect x="${x - s * 0.4}" y="${y - s * 2.7}" width="${s * 0.1}" height="${s * 1.0}" fill="#9a9aa2" stroke="${LINEA}" stroke-width="${w * 0.7}"/>
    <rect x="${x + s * 0.3}" y="${y - s * 2.7}" width="${s * 0.1}" height="${s * 1.0}" fill="#9a9aa2" stroke="${LINEA}" stroke-width="${w * 0.7}"/>`;
  // carenado, parabrisas y faro
  const by = y - s * 2.75;
  g += `<path d="M${P(x - s * 0.75, by + s * 0.45)} Q${P(x - s * 0.8, by - s * 0.55)} ${P(x, by - s * 0.65)} Q${P(x + s * 0.8, by - s * 0.55)} ${P(x + s * 0.75, by + s * 0.45)} Q${P(x, by + s * 0.7)} ${P(x - s * 0.75, by + s * 0.45)} Z" fill="${col}" stroke="${LINEA}" stroke-width="${w}"/>
    <path d="M${P(x - s * 0.45, by - s * 0.55)} L${P(x - s * 0.35, by - s * 0.95)} L${P(x + s * 0.35, by - s * 0.95)} L${P(x + s * 0.45, by - s * 0.55)} Z" fill="#a8c8e8" opacity=".35" stroke="${LINEA}" stroke-width="${w * 0.8}"/>
    <path d="M${P(x - s * 0.6, by + s * 0.2)} Q${P(x, by + s * 0.45)} ${P(x + s * 0.6, by + s * 0.2)}" fill="none" stroke="${osc}" stroke-width="${s * 0.06}"/>
    <circle cx="${x}" cy="${by}" r="${s * 0.3}" fill="${(o.faro ?? 1) > 0.3 ? '#fff6d0' : '#8a8a80'}" stroke="${LINEA}" stroke-width="${w}"/>
    <circle cx="${x - s * 0.08}" cy="${by - s * 0.08}" r="${s * 0.09}" fill="#fff" opacity=".8"/>
    <rect x="${x - s * 0.72}" y="${by - s * 0.05}" width="${s * 0.16}" height="${s * 0.1}" rx="${s * 0.04}" fill="#f0a030" stroke="${LINEA}" stroke-width="${w * 0.6}"/>
    <rect x="${x + s * 0.56}" y="${by - s * 0.05}" width="${s * 0.16}" height="${s * 0.1}" rx="${s * 0.04}" fill="#f0a030" stroke="${LINEA}" stroke-width="${w * 0.6}"/>`;
  // manubrio, espejos y manos encima
  const my = hy - r * 1.8;
  g += tubo([[x - s * 1.25, my], [x - s * 0.5, my + s * 0.05], [x + s * 0.5, my + s * 0.05], [x + s * 1.25, my]], s * 0.07, '#2a2a30', LINEA, w * 0.6);
  for (const d of [-1, 1]) g += tubo([[x + d * s * 0.7, my], [x + d * s * 0.95, my - s * 0.7]], s * 0.04, '#2a2a30', LINEA, w * 0.4)
    + `<ellipse cx="${x + d * s * 1.0}" cy="${my - s * 0.8}" rx="${s * 0.18}" ry="${s * 0.12}" fill="#4a5a6a" stroke="${LINEA}" stroke-width="${w * 0.7}"/>`;
  if (o.rider !== false) for (const d of [-1, 1]) {
    const hx = x + d * r * 0.62 + d * 2.15 * r;
    g += `<circle cx="${hx}" cy="${hy - r * 2.2 + r * 0.25 + 0.15 * r}" r="${r * 0.22}" fill="#1d1b26" stroke="${LINEA}" stroke-width="${w}"/>`;
  }
  return g;
}

// ---------------- Patrulla de lado ----------------
// (x, y): centro de la patrulla a nivel del piso. luz: fase de la torreta (0-1, rojo o azul). dir: 1 mira a la derecha.
function patrulla(x, y, k = 1, luz = 0, dir = 1) {
  const w = 5;
  const rojo = luz < 0.5;
  return `<g transform="translate(${x} ${y}) scale(${k * dir} ${k})">
    <path d="M-360 -70 L-340 -170 L-200 -180 L-120 -280 L140 -280 L230 -180 L360 -165 L370 -70 Z" fill="#1d2a4a" stroke="${LINEA}" stroke-width="${w}" stroke-linejoin="round"/>
    <path d="M-110 -270 L130 -270 L210 -185 L-190 -185 Z" fill="#a8c8e8" opacity=".55" stroke="${LINEA}" stroke-width="${w}"/>
    <line x1="15" y1="-270" x2="15" y2="-185" stroke="${LINEA}" stroke-width="${w * 1.6}"/>
    <rect x="-200" y="-180" width="400" height="110" fill="#f2efe8" stroke="${LINEA}" stroke-width="${w}"/>
    <line x1="15" y1="-180" x2="15" y2="-70" stroke="${LINEA}" stroke-width="${w}"/>
    <text x="15" y="-110" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="54" fill="#1d2a4a" ${dir < 0 ? 'transform="translate(30 0) scale(-1 1)"' : ''}>POLICÍA</text>
    <rect x="-70" y="-312" width="160" height="32" rx="8" fill="#2a2a30" stroke="${LINEA}" stroke-width="${w}"/>
    <rect x="-64" y="-308" width="72" height="24" rx="6" fill="${rojo ? '#ff3a3a' : '#5a1a1a'}"/><rect x="14" y="-308" width="72" height="24" rx="6" fill="${rojo ? '#1a2a5a' : '#3a7aff'}"/>
    <rect x="345" y="-150" width="22" height="34" rx="6" fill="#fff6d0" stroke="${LINEA}" stroke-width="3"/>
    <rect x="-372" y="-150" width="18" height="34" rx="5" fill="#c8282e" stroke="${LINEA}" stroke-width="3"/>
    ${[-230, 240].map(wx => `<circle cx="${wx}" cy="-60" r="70" fill="#1b1a20" stroke="${LINEA}" stroke-width="${w}"/><circle cx="${wx}" cy="-60" r="32" fill="#9a9aa2" stroke="${LINEA}" stroke-width="4"/>`).join('')}
  </g>`;
}

// ---------------- Tu cuarto ----------------
// Cuarto de azotea: cama, buró con el casco, mochila en el piso, ventana con la ciudad de noche.
function cuartoTu(o = {}) {
  const c = caja({ vp: [540, 880], fondo: [90, 470, 990, 1250], colores: { pared: '#3a4a6a', paredOsc: '#1f2638', techo: '#161a28', piso: '#4a3a3a', pisoOsc: '#2a1f22' } });
  let s = c.svg;
  s += ventana(560, 560, 340, 300, { cielo: 'noche', luces: 0.45, semilla: 9 });
  s += `<rect x="150" y="560" width="200" height="270" fill="#e9e4d8" stroke="${LINEA}" stroke-width="5" transform="rotate(-3 250 695)"/>
    <text x="250" y="650" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="44" fill="#c8282e" transform="rotate(-3 250 695)">CHIVAS</text>
    <rect x="185" y="680" width="130" height="110" fill="#2f4a8a" transform="rotate(-3 250 695)"/>`;
  s += cama(140, 1440, 560, '#3d4f8a') + cobija(140, 1440, 560, '#5a3d6a');
  s += buro(780, 1440) + `<g transform="translate(865 1200)">${casco(0, 0, 55)}</g>`;
  s += mochila(880, 1560, 220, { rot: -6 });
  return s;
}

// Reloj digital chico (texto). Para letreros de hora.
const horaLetrero = (texto) => `<div class="hora-letrero">${texto}</div>`;

// ---------------- Pantalla de la app ----------------
// Celular grande con la app "mandadito". tarjeta: HTML de adentro.
function telApp(id, hora, tarjeta, o = {}) {
  return `<div class="tel-app" id="${id}" style="${o.estilo || ''}"><div class="tel-status"><span>${hora}</span><span>▮▮▮ 23%</span></div>
    <div class="tel-barra"><span class="tel-logo">mandadito</span><span class="tel-modo">● EN TURNO</span></div>${tarjeta}</div>`;
}
const estrellasHTML = (id, n = 5) => `<span class="app-estrellas" id="${id}">${[...Array(n)].map((_, i) => `<b id="${id}-${i}">★</b>`).join('')}</span>`;
const avatarSVG = (dibujo, w = 120) => `<svg width="${w}" height="${w}" viewBox="0 0 200 200" class="app-avatar">${dibujo}</svg>`;

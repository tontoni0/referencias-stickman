// Estilo "cálido" (desde diciembre de 2026). Basado en el video de referencia
// referencias/videos/estilo_calido_referencia.mp4: personajes de colores planos con contorno negro grueso,
// cabeza grande con piel, ojos grandes con párpado y cejas marcadas, brazos y piernas "de tubo" con manos
// redondas, y cuartos en perspectiva iluminados por lámparas cálidas, con sombras moradas.
//
// Se carga después de dibujo.js (usa clamp, lerp y ease) y antes de las escenas.
// Todas las funciones regresan un string SVG en coordenadas del lienzo de 1080x1920.

const LINEA = '#1b1420';          // contorno de todo
const SOMBRA = '#2a1838';         // color de las sombras (morado oscuro, nunca negro puro)
let _uid = 0;
const uid = p => `${p}${++_uid}`;

// Paleta de personajes. piel, pelo, ropa, pantalón, zapatos.
const PALETA = {
  tu:      { piel: '#d9895b', pielSombra: '#b8673f', pelo: '#2b1d1a', ropa: '#24305a', ropaSombra: '#19213f', pantalon: '#2c2f3d', zapato: '#1d1a22' },
  rosa:    { piel: '#c98a63', pielSombra: '#a86a46', pelo: '#b9b6bd', ropa: '#7d6f86', ropaSombra: '#5e5266', pantalon: '#3b3242', zapato: '#241c22' },
  memo:    { piel: '#b97850', pielSombra: '#955a37', pelo: '#3a2c28', ropa: '#c9a876', ropaSombra: '#a88a5c', camisa: '#e9e2cf', pantalon: '#3d3a33', zapato: '#2a211b' },
  evelin:  { piel: '#c8875e', pielSombra: '#a5673f', pelo: '#17141c', ropa: '#2f6e5f', ropaSombra: '#225247', pantalon: '#232a33', zapato: '#16181d' },
  vecino:  { piel: '#d39a72', pielSombra: '#b07650', pelo: '#3a2a22', ropa: '#6b8fc4', ropaSombra: '#4f6f9f', pantalon: '#3a3f4f', zapato: '#22202a' },
  infectado: { piel: '#8b9a86', pielSombra: '#5f6d5c', pelo: '#2a2a2a', ropa: '#4e4a52', ropaSombra: '#353239', pantalon: '#33323a', zapato: '#1c1b1f' },
};

const P = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;

// Tubo con contorno (brazo, pierna, cuello). puntos en px.
function tubo(puntos, ancho, color, borde = LINEA, w = ancho * 0.2) {
  const pts = puntos.map(p => P(p[0], p[1])).join(' ');
  return `<polyline points="${pts}" fill="none" stroke="${borde}" stroke-width="${ancho + w * 2}" stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="${ancho}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

// Ojo grande: blanco, iris oscuro, brillo y párpado. abre: 0 cerrado, 1 normal, 1.3 muy abierto.
function ojo(x, y, r, o) {
  const abre = o.abre ?? 1, mira = o.mira || 0, miraY = o.miraY || 0, w = r * 0.07;
  const rx = r * 0.28, ry = r * 0.235 * abre;
  if (abre < 0.12) {
    // cerrado: feliz (curva hacia arriba) o normal
    const d = o.feliz ? `M${P(x - rx, y + r * 0.02)} Q${P(x, y - r * 0.16)} ${P(x + rx, y + r * 0.02)}`
                      : `M${P(x - rx, y)} Q${P(x, y + r * 0.08)} ${P(x + rx, y)}`;
    return `<path d="${d}" fill="none" stroke="${LINEA}" stroke-width="${w * 1.2}" stroke-linecap="round"/>`;
  }
  const id = uid('ojo');
  const ix = x + mira * rx * 0.45, iy = y + miraY * ry * 0.4 + ry * 0.05;
  const iris = o.iris || '#2a1a14';
  let s = `<clipPath id="${id}"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/></clipPath>
    <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fbf7f2"/>
    <g clip-path="url(#${id})">
      <circle cx="${ix}" cy="${iy}" r="${r * 0.18 * (o.pupila || 1)}" fill="${iris}"/>
      <circle cx="${ix}" cy="${iy}" r="${r * 0.095 * (o.pupila || 1)}" fill="#0d0809"/>
      <circle cx="${ix + r * 0.05}" cy="${iy - r * 0.06}" r="${r * 0.04}" fill="#fff"/>`;
  // párpado superior: cubre parte del ojo (cansado, triste, enojado)
  const caida = o.parpado || 0;
  if (caida > 0) {
    const inc = (o.parpadoInc || 0) * ry;
    s += `<path d="M${P(x - rx * 1.2, y - ry * 1.2)} L${P(x + rx * 1.2, y - ry * 1.2)} L${P(x + rx * 1.2, y - ry + ry * 2 * caida + inc)} L${P(x - rx * 1.2, y - ry + ry * 2 * caida - inc)} Z" fill="${o.piel}"/>
      <path d="M${P(x - rx * 1.2, y - ry + ry * 2 * caida - inc)} L${P(x + rx * 1.2, y - ry + ry * 2 * caida + inc)}" stroke="${LINEA}" stroke-width="${w * 1.3}"/>`;
  }
  s += `</g><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${LINEA}" stroke-width="${w}"/>`;
  // línea de pestaña arriba
  s += `<path d="M${P(x - rx * 1.05, y - ry * 0.35)} Q${P(x, y - ry * 1.45)} ${P(x + rx * 1.05, y - ry * 0.35)}" fill="none" stroke="${LINEA}" stroke-width="${w * 1.6}" stroke-linecap="round"/>`;
  if (o.pestanas) s += `<path d="M${P(x + rx * 0.95, y - ry * 0.5)} l${r * 0.08} ${-r * 0.06}" stroke="${LINEA}" stroke-width="${w}" stroke-linecap="round"/>`;
  return s;
}

// Expresiones: cejas (ángulo y altura), párpado, boca.
const CARAS = {
  normal:  { ceja: 0,    cejaY: 0,     parpado: 0.15, boca: 'recta' },
  serio:   { ceja: 0.12, cejaY: 0.02,  parpado: 0.3,  boca: 'recta' },
  cansado: { ceja: -0.1, cejaY: 0.03,  parpado: 0.5,  boca: 'recta' },
  triste:  { ceja: -0.3, cejaY: -0.02, parpado: 0.35, parpadoInc: -0.25, boca: 'triste' },
  miedo:   { ceja: -0.35, cejaY: -0.08, parpado: 0,   abre: 1.25, pupila: 0.75, boca: 'o' },
  alerta:  { ceja: -0.15, cejaY: -0.06, parpado: 0,   abre: 1.15, pupila: 0.85, boca: 'recta' },
  enojado: { ceja: 0.38, cejaY: 0.05,  parpado: 0.32, parpadoInc: 0.25, boca: 'triste' },
  feliz:   { ceja: -0.05, cejaY: -0.04, abre: 0, feliz: true, boca: 'sonrisa' },
  habla:   { ceja: 0,    cejaY: -0.02, parpado: 0.15, boca: 'abierta' },
};

// Cabeza completa. (cx, cy) centro, r radio. o: { tipo de pelo, cara, mira, miraY, parpadeo, colores }
function cabezaC(cx, cy, r, o) {
  const c = o.col, w = r * 0.075;
  const cara = { ...CARAS[o.cara || 'normal'], ...(o.caraExtra || {}) };
  const ry = r * 1.08;
  const gid = uid('piel');
  let s = `<defs><linearGradient id="${gid}" x1="${o.luzIzq ? 0 : 1}" y1="0" x2="${o.luzIzq ? 1 : 0}" y2="0.3">
    <stop offset="0" stop-color="${c.piel}"/><stop offset="0.6" stop-color="${c.piel}"/><stop offset="1" stop-color="${c.pielSombra}"/></linearGradient></defs>`;
  // detrás de la cabeza: coleta, chongo
  s += o.atras || '';
  // orejas
  for (const d of [-1, 1]) s += `<ellipse cx="${cx + d * r * 0.98}" cy="${cy + r * 0.08}" rx="${r * 0.17}" ry="${r * 0.23}" fill="${c.piel}" stroke="${LINEA}" stroke-width="${w}"/>`;
  s += `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${ry}" fill="url(#${gid})" stroke="${LINEA}" stroke-width="${w}"/>`;
  // rubor
  s += `<ellipse cx="${cx}" cy="${cy + r * 0.42}" rx="${r * 0.62}" ry="${r * 0.16}" fill="#e0523f" opacity="${o.rubor ?? 0.28}"/>`;
  // ojos
  const parp = o.parpadeo ? 0 : null;
  const ex = r * 0.42, ey = cy + r * 0.0;
  for (const d of [-1, 1]) s += ojo(cx + d * ex + (o.mira || 0) * r * 0.08, ey, r,
    { ...cara, abre: parp ?? cara.abre ?? 1, mira: o.mira || 0, miraY: o.miraY || 0, piel: c.piel, iris: c.iris, pestanas: o.pestanas && d === 1 });
  if (o.lagrimas) for (const d of [-1, 1]) s += `<path d="M${P(cx + d * ex, ey + r * 0.22)} q${-d * r * 0.05} ${r * 0.25} 0 ${r * 0.32}" fill="none" stroke="#8fd0ff" stroke-width="${w * 1.3}" stroke-linecap="round" opacity=".9"/>`;
  // cejas
  for (const d of [-1, 1]) {
    const bx = cx + d * ex + (o.mira || 0) * r * 0.08, by = ey - r * 0.38 + cara.cejaY * r;
    const inc = cara.ceja * r * 0.5;   // positivo: entrecejo abajo (enojo)
    s += `<path d="M${P(bx - d * r * 0.26, by + inc * 0.6)} Q${P(bx, by - r * 0.08)} ${P(bx + d * r * 0.24, by - inc * 0.2)}" fill="none" stroke="${c.cejas || c.pelo}" stroke-width="${r * 0.11}" stroke-linecap="round"/>`;
  }
  // nariz
  const nx = cx + (o.mira || 0) * r * 0.1;
  s += `<path d="M${P(nx - r * 0.02, cy + r * 0.2)} q${-r * 0.03} ${r * 0.16} ${r * 0.05} ${r * 0.18}" fill="none" stroke="${LINEA}" stroke-width="${w * 0.8}" stroke-linecap="round"/>`;
  // boca
  const my = cy + r * 0.62, mx = nx;
  const bocas = {
    recta: `<path d="M${P(mx - r * 0.12, my)} L${P(mx + r * 0.12, my)}" stroke="${LINEA}" stroke-width="${w * 1.1}" stroke-linecap="round"/>`,
    triste: `<path d="M${P(mx - r * 0.13, my + r * 0.04)} Q${P(mx, my - r * 0.06)} ${P(mx + r * 0.13, my + r * 0.04)}" fill="none" stroke="${LINEA}" stroke-width="${w * 1.1}" stroke-linecap="round"/>`,
    sonrisa: `<path d="M${P(mx - r * 0.2, my - r * 0.04)} Q${P(mx, my + r * 0.16)} ${P(mx + r * 0.2, my - r * 0.04)} Z" fill="#6b1f22" stroke="${LINEA}" stroke-width="${w}" stroke-linejoin="round"/>`,
    o: `<ellipse cx="${mx}" cy="${my + r * 0.02}" rx="${r * 0.08}" ry="${r * 0.11}" fill="#4a1418" stroke="${LINEA}" stroke-width="${w}"/>`,
    abierta: `<path d="M${P(mx - r * 0.14, my - r * 0.02)} Q${P(mx, my + r * 0.18 * (o.abreBoca ?? 1))} ${P(mx + r * 0.14, my - r * 0.02)} Z" fill="#4a1418" stroke="${LINEA}" stroke-width="${w}" stroke-linejoin="round"/>`,
  };
  s += bocas[o.boca || cara.boca];
  if (o.bigote) s += `<path d="M${P(mx - r * 0.3, my - r * 0.05)} Q${P(mx - r * 0.15, my - r * 0.22)} ${P(mx, my - r * 0.13)} Q${P(mx + r * 0.15, my - r * 0.22)} ${P(mx + r * 0.3, my - r * 0.05)} Q${P(mx, my - r * 0.02)} ${P(mx - r * 0.3, my - r * 0.05)} Z" fill="${c.pelo}" stroke="${LINEA}" stroke-width="${w * 0.7}"/>`;
  if (o.arrugas) s += `<path d="M${P(cx - r * 0.6, cy + r * 0.25)} q${r * 0.05} ${r * 0.12} ${r * 0.14} ${r * 0.16} M${P(cx + r * 0.6, cy + r * 0.25)} q${-r * 0.05} ${r * 0.12} ${-r * 0.14} ${r * 0.16}" fill="none" stroke="${c.pielSombra}" stroke-width="${w * 0.8}" stroke-linecap="round"/>`;
  // pelo encima
  s += pelo(o.pelo || 'corto', cx, cy, r, c);
  if (o.barba) s += `<path d="M${P(cx - r * 0.95, cy + r * 0.15)} Q${P(cx - r * 0.9, cy + r * 1.1)} ${P(cx, cy + r * 1.1)} Q${P(cx + r * 0.9, cy + r * 1.1)} ${P(cx + r * 0.95, cy + r * 0.15)} Q${P(cx + r * 0.6, cy + r * 0.85)} ${P(cx, cy + r * 0.8)} Q${P(cx - r * 0.6, cy + r * 0.85)} ${P(cx - r * 0.95, cy + r * 0.15)} Z" fill="${o.barba === true ? c.pelo : o.barba}" opacity=".55"/>`;
  if (o.vincha) s += `<path d="M${P(cx - r * 1.0, cy - r * 0.42)} Q${P(cx, cy - r * 0.62)} ${P(cx + r * 1.0, cy - r * 0.42)} L${P(cx + r * 0.98, cy - r * 0.22)} Q${P(cx, cy - r * 0.42)} ${P(cx - r * 0.98, cy - r * 0.22)} Z" fill="#c8282e" stroke="${LINEA}" stroke-width="${w * 0.8}"/>
    <circle cx="${cx - r * 0.4}" cy="${cy - r * 0.4}" r="${r * 0.045}" fill="#fff"/><circle cx="${cx + r * 0.3}" cy="${cy - r * 0.42}" r="${r * 0.045}" fill="#fff"/>
    <path d="M${P(cx + r * 0.98, cy - r * 0.35)} l${r * 0.35} ${r * 0.15} l${-r * 0.05} ${r * 0.18} Z M${P(cx + r * 0.98, cy - r * 0.3)} l${r * 0.28} ${r * 0.38} l${-r * 0.12} ${r * 0.08} Z" fill="#c8282e" stroke="${LINEA}" stroke-width="${w * 0.7}" stroke-linejoin="round"/>`;
  s += o.encima || '';
  if (o.lentes) for (const d of [-1, 1]) s += `<circle cx="${cx + d * ex + (o.mira || 0) * r * 0.08}" cy="${ey}" r="${r * 0.3}" fill="#cfe3ff" fill-opacity=".15" stroke="${LINEA}" stroke-width="${w * 0.8}"/>`;
  if (o.lentes) s += `<path d="M${P(cx - ex + r * 0.3, ey)} L${P(cx + ex - r * 0.3, ey)}" stroke="${LINEA}" stroke-width="${w * 0.8}"/>`;
  return s;
}

// Peinados. Todos se dibujan encima de la cara, salvo lo que va en o.atras.
function pelo(tipo, cx, cy, r, c) {
  const w = r * 0.075, ry = r * 1.08;
  const casco = (frente, lados) => `<path d="M${P(cx - r * 1.0, cy + lados)} C${P(cx - r * 1.08, cy - ry * 1.25)} ${P(cx + r * 1.08, cy - ry * 1.25)} ${P(cx + r * 1.0, cy + lados)}
      L${P(cx + r * 0.92, cy - r * 0.2)} Q${P(cx + r * 0.6, cy - frente)} ${P(cx, cy - frente * 1.05)} Q${P(cx - r * 0.6, cy - frente)} ${P(cx - r * 0.92, cy - r * 0.2)} Z"
      fill="${c.pelo}" stroke="${LINEA}" stroke-width="${w}" stroke-linejoin="round"/>`;
  if (tipo === 'corto') return casco(r * 0.6, -r * 0.05);
  if (tipo === 'calvo') return `<path d="M${P(cx - r * 1.0, cy + r * 0.05)} Q${P(cx - r * 1.05, cy - r * 0.5)} ${P(cx - r * 0.7, cy - r * 0.62)} L${P(cx - r * 0.75, cy - r * 0.2)} Z
      M${P(cx + r * 1.0, cy + r * 0.05)} Q${P(cx + r * 1.05, cy - r * 0.5)} ${P(cx + r * 0.7, cy - r * 0.62)} L${P(cx + r * 0.75, cy - r * 0.2)} Z" fill="${c.pelo}" stroke="${LINEA}" stroke-width="${w * 0.8}" stroke-linejoin="round"/>`;
  if (tipo === 'chongo') return casco(r * 0.55, -r * 0.1) +
    `<path d="M${P(cx - r * 0.5, cy - r * 0.8)} Q${P(cx, cy - r * 0.62)} ${P(cx + r * 0.5, cy - r * 0.8)} M${P(cx - r * 0.75, cy - r * 0.45)} Q${P(cx - r * 0.3, cy - r * 0.8)} ${P(cx, cy - r * 0.9)}" fill="none" stroke="#8d8a93" stroke-width="${w * 0.7}" stroke-linecap="round"/>`;
  if (tipo === 'coleta') return `<path d="M${P(cx - r * 1.02, cy + r * 0.25)} C${P(cx - r * 1.12, cy - ry * 1.3)} ${P(cx + r * 1.12, cy - ry * 1.3)} ${P(cx + r * 1.02, cy + r * 0.25)}
      L${P(cx + r * 0.9, cy - r * 0.15)} Q${P(cx + r * 0.5, cy - r * 0.45)} ${P(cx - r * 0.15, cy - r * 0.68)} Q${P(cx - r * 0.55, cy - r * 0.35)} ${P(cx - r * 0.92, cy - r * 0.1)} Z"
      fill="${c.pelo}" stroke="${LINEA}" stroke-width="${w}" stroke-linejoin="round"/>
      <path d="M${P(cx - r * 0.1, cy - r * 0.95)} q${r * 0.3} ${r * 0.1} ${r * 0.55} ${r * 0.4}" fill="none" stroke="#3a3440" stroke-width="${w * 0.6}" stroke-linecap="round"/>`;
  if (tipo === 'rizos') {
    let s = casco(r * 0.55, r * 0.05);
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i * 0.112); s += `<circle cx="${cx + Math.cos(a) * r * 0.98}" cy="${cy - r * 0.05 + Math.sin(a) * ry * 0.98}" r="${r * 0.24}" fill="${c.pelo}" stroke="${LINEA}" stroke-width="${w * 0.8}"/>`; }
    return s + `<path d="M${P(cx - r * 0.8, cy - r * 0.3)} Q${P(cx, cy - r * 0.75)} ${P(cx + r * 0.8, cy - r * 0.3)} L${P(cx + r * 0.6, cy - r * 0.9)} L${P(cx - r * 0.6, cy - r * 0.9)} Z" fill="${c.pelo}"/>`;
  }
  if (tipo === 'fade') return `<path d="M${P(cx - r * 0.9, cy - r * 0.35)} C${P(cx - r * 0.95, cy - ry * 1.2)} ${P(cx + r * 0.95, cy - ry * 1.2)} ${P(cx + r * 0.9, cy - r * 0.35)} Q${P(cx, cy - r * 0.6)} ${P(cx - r * 0.9, cy - r * 0.35)} Z" fill="${c.pelo}" stroke="${LINEA}" stroke-width="${w}"/>
      <path d="M${P(cx - r * 1.0, cy - r * 0.2)} Q${P(cx - r * 0.98, cy + r * 0.1)} ${P(cx - r * 0.92, cy + r * 0.3)} M${P(cx + r * 1.0, cy - r * 0.2)} Q${P(cx + r * 0.98, cy + r * 0.1)} ${P(cx + r * 0.92, cy + r * 0.3)}" stroke="${c.pelo}" stroke-width="${r * 0.12}" opacity=".45" fill="none"/>
      <path d="M${P(cx + r * 0.25, cy - r * 0.95)} l${r * 0.3} ${r * 0.18}" stroke="${c.piel}" stroke-width="${w * 0.9}"/>`;
  if (tipo === 'gorra') return casco(r * 0.6, -r * 0.05) + `<path d="M${P(cx - r * 1.02, cy - r * 0.3)} C${P(cx - r * 1.05, cy - ry * 1.3)} ${P(cx + r * 1.05, cy - ry * 1.3)} ${P(cx + r * 1.02, cy - r * 0.3)} Z" fill="${c.gorra || '#1f4e8a'}" stroke="${LINEA}" stroke-width="${w}"/>
      <path d="M${P(cx - r * 0.9, cy - r * 0.32)} Q${P(cx - r * 0.1, cy - r * 0.55)} ${P(cx + r * 1.0, cy - r * 0.32)} Q${P(cx + r * 1.55, cy - r * 0.3)} ${P(cx + r * 1.6, cy - r * 0.12)} Q${P(cx + r * 0.5, cy - r * 0.2)} ${P(cx - r * 0.9, cy - r * 0.32)} Z" fill="${c.gorraVisera || '#163a68'}" stroke="${LINEA}" stroke-width="${w}"/>
      <circle cx="${cx}" cy="${cy - ry * 1.0}" r="${r * 0.07}" fill="${c.gorraVisera || '#163a68'}" stroke="${LINEA}" stroke-width="${w * 0.6}"/>`;
  if (tipo === 'despeinado') return casco(r * 0.6, -r * 0.05) +
    `<path d="M${P(cx - r * 0.6, cy - r * 0.95)} l${-r * 0.15} ${-r * 0.25} l${r * 0.3} ${r * 0.12} M${P(cx + r * 0.3, cy - r * 1.05)} l${r * 0.1} ${-r * 0.28} l${r * 0.12} ${r * 0.28}" fill="${c.pelo}" stroke="${LINEA}" stroke-width="${w * 0.8}" stroke-linejoin="round"/>`;
  return '';
}

// Posturas de brazos en unidades de r, desde el hombro: [codo, mano]. d = -1 izquierdo, 1 derecho.
const BRAZOS = {
  abajo:    d => [[d * 0.25, 1.05], [d * 0.22, 2.05]],
  cadera:   d => [[d * 0.85, 0.85], [d * 0.2, 1.55]],
  señala:   d => [[d * 0.95, 0.35], [d * 1.85, 0.1]],
  explica:  d => [[d * 0.55, 1.05], [d * 1.4, 0.55]],
  ojo:      d => [[d * 0.8, -0.15], [-d * 0.18, -1.6]],     // mano al ojo (se tallan o llora)
  pecho:    d => [[d * 0.45, 1.1], [-d * 0.35, 0.75]],     // mano frente al pecho (celular)
  alto:     d => [[d * 0.85, 0.2], [d * 0.95, -0.95]],      // mano arriba
  cubre:    d => [[d * 0.55, 0.15], [-d * 0.6, -1.05]],     // mano en la boca
};

// Persona completa. Pies en (x, y), r = radio de la cabeza (alto total ≈ 7.4 r).
// o: { quien: 'tu' | 'rosa' | ..., col (sobrescribe colores), cara, mira, miraY, parpadeo,
//      brazoI, brazoD (nombre en BRAZOS o [[dx,dy],[dx,dy]] en r), sinPiernas, respira (0-1),
//      paliacate, objeto ('celular' en la mano derecha), luzIzq,
//      alto (1 normal, 1.12 para alguien alto), shorts (piernas con short, calcetas y tenis),
//      jersey ({ num, color, ribete }: camiseta sin mangas con número), mangas (false: brazos de piel),
//      vincha (paliacate en la frente), balon ('izq' | 'der' | [x, y] en px), barba (sombra de barba) }
function persona(x, y, r, o = {}) {
  const quien = o.quien || 'tu';
  const c = { ...PALETA[quien], ...(o.col || {}) };
  const resp = Math.sin((o.respira || 0) * Math.PI * 2) * r * 0.03;
  const k = o.alto || 1;
  const cadY = y - r * 2.55 * k, hombroY = cadY - r * 2.2 * k + resp, cuelloY = hombroY - r * 0.3;
  const cy = hombroY - r * 1.45 + (o.cabezaY || 0) * r, cx = x + (o.cabezaX || 0) * r;
  if (o.jersey) { o = { sinBotones: true, mangas: false, ...o }; }
  const w = r * 0.075;
  let s = '';
  // piernas
  if (!o.sinPiernas) for (const d of [-1, 1]) {
    const pie = [x + d * r * 0.42, y - r * 0.18], rodilla = [x + d * r * 0.4, lerp(cadY, y, 0.5)];
    if (o.shorts) {
      const cal = [pie[0], y - r * 0.75];
      s += tubo([rodilla, pie], r * 0.4, c.piel, LINEA, w) + tubo([cal, pie], r * 0.44, '#f4f1ea', LINEA, w);
      s += `<path d="M${P(x + d * r * 0.05, cadY - r * 0.1)} L${P(x + d * r * 0.86, cadY - r * 0.1)} L${P(x + d * r * 0.78, rodilla[1] + r * 0.15)} L${P(x + d * r * 0.04, rodilla[1] + r * 0.15)} Z" fill="${(o.jersey && o.jersey.color) || c.pantalon}" stroke="${LINEA}" stroke-width="${w}" stroke-linejoin="round"/>`;
      if (o.jersey && o.jersey.ribete) s += `<path d="M${P(x + d * r * 0.83, cadY)} L${P(x + d * r * 0.76, rodilla[1] + r * 0.08)}" stroke="${o.jersey.ribete}" stroke-width="${r * 0.08}"/>`;
    } else s += tubo([[x + d * r * 0.36, cadY], rodilla, pie], r * 0.5, c.pantalon, LINEA, w);
    s += `<ellipse cx="${pie[0] + d * r * 0.1}" cy="${y - r * 0.08}" rx="${r * 0.36}" ry="${r * 0.2}" fill="${c.zapato}" stroke="${LINEA}" stroke-width="${w}"/>`;
  }
  if (o.shorts) s += `<rect x="${x - r * 0.84}" y="${cadY - r * 0.2}" width="${r * 1.68}" height="${r * 0.3}" fill="${(o.jersey && o.jersey.color) || c.pantalon}" stroke="${LINEA}" stroke-width="${w}"/>`;
  // cuello
  s += `<rect x="${cx - r * 0.2}" y="${cy + r * 0.9}" width="${r * 0.4}" height="${cuelloY - cy - r * 0.6}" fill="${c.pielSombra}" stroke="${LINEA}" stroke-width="${w}"/>`;
  // torso: hombros redondos
  const t = [
    `M${P(x - r * 0.88, hombroY + r * 0.45)}`, `Q${P(x - r * 0.88, hombroY - r * 0.1)} ${P(x - r * 0.45, hombroY - r * 0.12)}`,
    `L${P(x + r * 0.45, hombroY - r * 0.12)}`, `Q${P(x + r * 0.88, hombroY - r * 0.1)} ${P(x + r * 0.88, hombroY + r * 0.45)}`,
    `L${P(x + r * 0.82, cadY + r * 0.1)}`, `L${P(x - r * 0.82, cadY + r * 0.1)} Z`].join(' ');
  const tid = uid('torso');
  if (o.jersey) c.ropa = o.jersey.color, c.ropaSombra = o.jersey.sombra || 'rgba(0,0,0,.25)';
  s += `<defs><clipPath id="${tid}"><path d="${t}"/></clipPath></defs><path d="${t}" fill="${c.ropa}"/>
    <g clip-path="url(#${tid})"><rect x="${o.luzIzq ? x + r * 0.35 : x - r}" y="${hombroY - r}" width="${r * 0.65}" height="${r * 4}" fill="${c.ropaSombra}" opacity=".85"/>
    ${o.ropaExtra ? o.ropaExtra(x, hombroY, cadY, r, c) : ''}${o.jersey ? jerseyC(x, hombroY, cadY, r, c, o.jersey) : ''}</g>
    <path d="${t}" fill="none" stroke="${LINEA}" stroke-width="${w}" stroke-linejoin="round"/>`;
  // cuello de la camisa y botones (como la camisa del video de referencia)
  if (!o.sinBotones) {
    s += `<path d="M${P(x - r * 0.32, hombroY - r * 0.1)} Q${P(x, hombroY + r * 0.3)} ${P(x + r * 0.32, hombroY - r * 0.1)}" fill="${c.piel}" stroke="${LINEA}" stroke-width="${w * 0.8}"/>`;
    for (let i = 0; i < 3; i++) s += `<circle cx="${x}" cy="${hombroY + r * (0.6 + i * 0.42)}" r="${r * 0.055}" fill="#d9cbb5"/>`;
  }
  if (o.paliacate) s += paliacateC(x, hombroY, r);
  // brazos
  const brazo = (d, pose) => {
    const p = typeof pose === 'string' ? BRAZOS[pose](d) : pose;
    const h = [x + d * r * 0.62, hombroY + r * 0.25];
    const codo = [h[0] + p[0][0] * r, h[1] + p[0][1] * r], mano = [h[0] + p[1][0] * r, h[1] + p[1][1] * r];
    let b = tubo([h, codo, mano], r * 0.42, o.mangas === false ? c.piel : c.ropa, LINEA, w);
    if (o.mangas === false && o.jersey) b += `<circle cx="${h[0]}" cy="${h[1]}" r="${r * 0.24}" fill="${c.ropa}" stroke="${LINEA}" stroke-width="${w}"/>`;
    if (o.balon === (d === 1 ? 'der' : 'izq')) b += balon(mano[0] + d * r * 0.1, mano[1] + r * 0.35, r * 0.55, o.giro || 0);
    if (o.objeto === 'celular' && d === 1) b += celular(mano[0] - r * 0.1, mano[1] - r * 0.25, r, o.pantalla);
    b += `<circle cx="${mano[0]}" cy="${mano[1]}" r="${r * 0.2}" fill="${c.piel}" stroke="${LINEA}" stroke-width="${w}"/>`;
    return b;
  };
  const bI = o.brazoI || 'abajo', bD = o.brazoD || 'abajo';
  // el brazo que sube a la cara va después de la cabeza
  const alFrente = p => p === 'ojo' || p === 'cubre' || o.brazosAlFrente;
  if (!alFrente(bI)) s += brazo(-1, bI);
  if (!alFrente(bD)) s += brazo(1, bD);
  s += cabezaC(cx, cy, r, { ...o, col: c, pelo: o.pelo || ESTILO_PELO[quien] });
  if (alFrente(bI)) s += brazo(-1, bI);
  if (alFrente(bD)) s += brazo(1, bD);
  if (Array.isArray(o.balon)) s += balon(o.balon[0], o.balon[1], r * 0.55, o.giro || 0);
  return `<g class="persona">${s}</g>`;
}
const ESTILO_PELO = { tu: 'corto', rosa: 'chongo', memo: 'calvo', evelin: 'coleta', vecino: 'corto', infectado: 'despeinado' };

// Paliacate rojo, la marca de "tú" desde la temporada 1.
function paliacateC(x, hombroY, r) {
  const w = r * 0.06;
  return `<path d="M${P(x - r * 0.45, hombroY - r * 0.12)} Q${P(x, hombroY + r * 0.15)} ${P(x + r * 0.45, hombroY - r * 0.12)} L${P(x + r * 0.05, hombroY + r * 0.75)} Z" fill="#c8282e" stroke="${LINEA}" stroke-width="${w}" stroke-linejoin="round"/>
    <circle cx="${x - r * 0.12}" cy="${hombroY + r * 0.15}" r="${r * 0.05}" fill="#fff" opacity=".85"/><circle cx="${x + r * 0.15}" cy="${hombroY + r * 0.1}" r="${r * 0.04}" fill="#fff" opacity=".85"/><circle cx="${x + r * 0.02}" cy="${hombroY + r * 0.4}" r="${r * 0.045}" fill="#fff" opacity=".85"/>`;
}

function celular(x, y, r, pantalla = '#9fd3ff') {
  return `<rect x="${x - r * 0.17}" y="${y - r * 0.3}" width="${r * 0.34}" height="${r * 0.6}" rx="${r * 0.06}" fill="#15131a" stroke="${LINEA}" stroke-width="${r * 0.04}"/>
    <rect x="${x - r * 0.13}" y="${y - r * 0.25}" width="${r * 0.26}" height="${r * 0.5}" rx="${r * 0.03}" fill="${pantalla}"/>`;
}

// Personajes con sus detalles.
const PERSONAS = {
  tu: (x, y, r, o = {}) => persona(x, y, r, { paliacate: true, ...o, quien: 'tu' }),
  rosa: (x, y, r, o = {}) => persona(x, y, r, { lentes: true, arrugas: true, sinBotones: true, ...o, quien: 'rosa',
    atras: `<circle cx="${x + (o.cabezaX || 0) * r}" cy="${y - r * 7.35}" r="${r * 0.42}" fill="${PALETA.rosa.pelo}" stroke="${LINEA}" stroke-width="${r * 0.075}"/>`,
    ropaExtra: (x, hy, cy, r) => `<path d="M${P(x - r, hy + r * 0.2)} Q${P(x, hy + r * 0.9)} ${P(x + r, hy + r * 0.2)} L${P(x + r, hy + r * 1.3)} Q${P(x, hy + r * 1.9)} ${P(x - r, hy + r * 1.3)} Z" fill="#5f5266" opacity=".8"/>
      ${[...Array(7)].map((_, i) => `<path d="M${P(x - r * 0.6 + i * r * 0.2, hy + r * 1.45 + Math.sin(i / 6 * Math.PI) * r * 0.35)} l0 ${r * 0.2}" stroke="#4a3f50" stroke-width="${r * 0.04}"/>`).join('')}` }),
  memo: (x, y, r, o = {}) => persona(x, y, r, { bigote: true, sinBotones: true, ...o, quien: 'memo',
    ropaExtra: (x, hy, cy, r, c) => `<rect x="${x - r * 0.3}" y="${hy - r}" width="${r * 0.6}" height="${r * 4}" fill="${c.camisa}"/>
      <path d="M${P(x - r * 0.3, hy)} L${P(x - r * 0.3, cy)} M${P(x + r * 0.3, hy)} L${P(x + r * 0.3, cy)}" stroke="${LINEA}" stroke-width="${r * 0.06}"/>
      <rect x="${x - r * 0.75}" y="${hy + r * 1.2}" width="${r * 0.35}" height="${r * 0.28}" fill="none" stroke="${LINEA}" stroke-width="${r * 0.05}"/>
      <rect x="${x + r * 0.4}" y="${hy + r * 1.2}" width="${r * 0.35}" height="${r * 0.28}" fill="none" stroke="${LINEA}" stroke-width="${r * 0.05}"/>`,
    encima: '' }) + llaves(x + r * 0.55, y - r * 2.45, r),
  evelin: (x, y, r, o = {}) => persona(x, y, r, { pestanas: true, sinBotones: true, ...o, quien: 'evelin',
    atras: `<path d="M${P(x + r * 0.7 + (o.cabezaX || 0) * r, y - r * 6.9)} q${r * 0.9} ${r * 0.2} ${r * 0.6} ${r * 1.6} q${-r * 0.15} ${r * 0.5} ${-r * 0.5} ${r * 0.6} q${r * 0.25} ${-r * 0.9} ${-r * 0.35} ${-r * 1.6} Z" fill="${PALETA.evelin.pelo}" stroke="${LINEA}" stroke-width="${r * 0.075}"/>`,
    ropaExtra: (x, hy, cy, r) => `<path d="M${P(x - r * 0.35, hy - r * 0.1)} L${P(x, hy + r * 0.55)} L${P(x + r * 0.35, hy - r * 0.1)}" fill="#e9e4d8" stroke="${LINEA}" stroke-width="${r * 0.05}"/>
      <rect x="${x - r}" y="${cy - r * 0.55}" width="${r * 2}" height="${r * 0.22}" fill="#cfd5d9" stroke="${LINEA}" stroke-width="${r * 0.04}"/>
      <rect x="${x - r * 0.7}" y="${hy + r * 0.7}" width="${r * 0.42}" height="${r * 0.55}" rx="${r * 0.05}" fill="#f2efe8" stroke="${LINEA}" stroke-width="${r * 0.04}"/>
      <rect x="${x - r * 0.65}" y="${hy + r * 0.75}" width="${r * 0.32}" height="${r * 0.12}" fill="#c8282e"/>` }) +
    (o.audifonos === 'no' ? '' : audifonos(x + (o.cabezaX || 0) * r, y - r * 5.1, r)),
  vecino: (x, y, r, o = {}) => persona(x, y, r, { ...o, quien: 'vecino' }),
  infectado: (x, y, r, o = {}) => persona(x, y, r, { cara: 'miedo', boca: 'abierta', rubor: 0, sinBotones: true, ...o, quien: 'infectado',
    col: { iris: '#e8f2d8', ...(o.col || {}) },
    caraExtra: { ceja: 0.4, parpado: 0.1, pupila: 0.45 },
    ropaExtra: (x, hy, cy, r) => `<path d="M${P(x - r * 0.9, cy - r * 0.2)} l${r * 0.3} ${-r * 0.5} l${r * 0.2} ${r * 0.4} l${r * 0.25} ${-r * 0.6} l${r * 0.3} ${r * 0.7}" fill="none" stroke="${LINEA}" stroke-width="${r * 0.05}"/>
      <path d="M${P(x + r * 0.2, hy + r * 0.5)} q${r * 0.2} ${r * 0.5} ${r * 0.05} ${r * 1.0}" stroke="#6e1d1d" stroke-width="${r * 0.12}" fill="none" opacity=".8"/>` }),
};

function llaves(x, y, r) {
  return `<circle cx="${x}" cy="${y}" r="${r * 0.12}" fill="none" stroke="#c9a23a" stroke-width="${r * 0.05}"/>
    <path d="M${P(x - r * 0.05, y + r * 0.1)} l${-r * 0.05} ${r * 0.3} M${P(x + r * 0.05, y + r * 0.1)} l${r * 0.08} ${r * 0.28}" stroke="#c9a23a" stroke-width="${r * 0.06}" stroke-linecap="round"/>`;
}
function audifonos(x, y, r) {
  return `<path d="M${P(x - r * 0.7, y)} Q${P(x, y + r * 0.55)} ${P(x + r * 0.7, y)}" fill="none" stroke="#2a2a30" stroke-width="${r * 0.12}" stroke-linecap="round"/>
    <rect x="${x - r * 0.9}" y="${y - r * 0.2}" width="${r * 0.32}" height="${r * 0.42}" rx="${r * 0.1}" fill="#3a3a44" stroke="${LINEA}" stroke-width="${r * 0.05}"/>
    <rect x="${x + r * 0.58}" y="${y - r * 0.2}" width="${r * 0.32}" height="${r * 0.42}" rx="${r * 0.1}" fill="#3a3a44" stroke="${LINEA}" stroke-width="${r * 0.05}"/>`;
}

// Chispa de lado, en el estilo nuevo. Patas en y = 0, mira a la derecha. Escala con transform.
// o: { gruñe (0-1), cola (grados), mira, parpadeo, sinCinta }
function chispaC(o = {}) {
  const g = o.gruñe || 0, cola = o.cola || 0, w = 6;
  const cafe = '#8a5634', cafeOsc = '#6a3f25', claro = '#c48a5f';
  const pata = (x, dx) => tubo([[x, -95], [x + dx, -45], [x + dx * 0.5, -8]], 26, cafe, LINEA, w);
  let s = `<g transform="translate(-150 -120) rotate(${-25 + cola} 0 0)">${tubo([[0, 0], [-40, -50], [-55, -95]], 18, cafe, LINEA, w)}</g>`;
  s += pata(-120, -6) + pata(70, 8);
  s += `<ellipse cx="-20" cy="-130" rx="160" ry="72" fill="${cafe}" stroke="${LINEA}" stroke-width="${w}"/>
    <ellipse cx="-10" cy="-100" rx="110" ry="34" fill="${claro}" opacity=".7"/>
    <path d="M-150 -170 Q-20 -215 110 -170" fill="none" stroke="${cafeOsc}" stroke-width="14" opacity=".55" stroke-linecap="round"/>`;
  if (g > 0.3) s += `<path d="M-120 -196 l18 -26 l14 22 l18 -28 l14 26 l18 -24 l12 24" fill="${cafeOsc}" stroke="${LINEA}" stroke-width="5" stroke-linejoin="round"/>`;
  s += pata(-80, 8) + pata(110, -6);
  // cabeza
  s += `<g transform="translate(150 -220)">
    <path d="M-40 -55 L-20 -150 L25 -70 Z" fill="${cafeOsc}" stroke="${LINEA}" stroke-width="${w}" stroke-linejoin="round"/>
    <circle cx="0" cy="0" r="78" fill="${cafe}" stroke="${LINEA}" stroke-width="${w}"/>
    <path d="M40 -70 L85 -160 L95 -45 Z" fill="${cafeOsc}" stroke="${LINEA}" stroke-width="${w}" stroke-linejoin="round"/>
    <path d="M30 0 Q120 -10 132 25 Q130 60 60 62 Q20 60 20 30 Z" fill="${claro}" stroke="${LINEA}" stroke-width="${w}" stroke-linejoin="round"/>
    <ellipse cx="128" cy="18" rx="16" ry="12" fill="#1b1420"/>
    ${g > 0.1 ? `<path d="M60 ${46 - g * 6} L120 ${42 - g * 6}" stroke="${LINEA}" stroke-width="5" stroke-linecap="round"/>
      <path d="M68 ${44 - g * 6} l6 ${-12 * g} l6 ${12 * g} M92 ${43 - g * 6} l6 ${-12 * g} l6 ${12 * g}" fill="#fbf7f2" stroke="${LINEA}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M60 18 Q80 ${10 - g * 10} 100 ${12 - g * 6}" fill="none" stroke="${LINEA}" stroke-width="4" opacity=".7"/>`
      : `<path d="M62 48 Q90 58 118 44" fill="none" stroke="${LINEA}" stroke-width="5" stroke-linecap="round"/>`}
    ${ojo(28, -18, 110, { abre: o.parpadeo ? 0 : (g > 0.2 ? 0.8 : 1), parpado: g * 0.35, parpadoInc: g * 0.4, mira: o.mira ?? 0.6, piel: cafe, iris: '#3b2414' })}
    <path d="M${-8} ${-48 + g * 12} L${58} ${-46 - g * 2}" stroke="${cafeOsc}" stroke-width="10" stroke-linecap="round" opacity="${0.4 + g * 0.6}"/>
    <path d="M-62 50 Q0 92 60 56" fill="none" stroke="#2f6fd6" stroke-width="20" stroke-linecap="round"/>
    <path d="M-62 50 Q0 92 60 56" fill="none" stroke="${LINEA}" stroke-width="26" stroke-linecap="round" opacity=".35"/>
    <path d="M-62 50 Q0 92 60 56" fill="none" stroke="#2f6fd6" stroke-width="16" stroke-linecap="round"/>
    <circle cx="4" cy="86" r="17" fill="#c9ced6" stroke="${LINEA}" stroke-width="5"/>
    ${o.sinCinta ? '' : `<rect x="-10" y="80" width="28" height="9" fill="#e9d9a4" opacity=".9"/>`}
  </g>`;
  return `<g class="chispa">${s}</g>`;
}

// ---------------- Cuartos en perspectiva ----------------
// Punto de fuga y pared del fondo. Todo lo demás (techo, paredes laterales, piso de duela) sale de ahí.
function caja(o = {}) {
  const vp = o.vp || [540, 820], [x0, y0, x1, y1] = o.fondo || [80, 430, 1000, 1240];
  const hasta = (px, py, k) => [vp[0] + (px - vp[0]) * k, vp[1] + (py - vp[1]) * k];
  const K = 3.2;
  const A = [x0, y0], B = [x1, y0], C = [x1, y1], D = [x0, y1];
  const A2 = hasta(...A, K), B2 = hasta(...B, K), C2 = hasta(...C, K), D2 = hasta(...D, K);
  const poly = (pts, fill, extra = '') => `<polygon points="${pts.map(p => P(p[0], p[1])).join(' ')}" fill="${fill}" ${extra}/>`;
  const piso = uid('piso'), pared = uid('pared');
  const col = { pared: '#6b3a3a', paredOsc: '#3a2236', techo: '#2b1c2e', piso: '#7a3a26', pisoOsc: '#4a2019', ...(o.colores || {}) };
  let s = `<defs>
    <linearGradient id="${pared}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col.paredOsc}"/><stop offset="1" stop-color="${col.pared}"/></linearGradient>
    <linearGradient id="${piso}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col.piso}"/><stop offset="1" stop-color="${col.pisoOsc}"/></linearGradient>
    <clipPath id="${piso}c">${poly([D, C, C2, D2], '#000')}</clipPath></defs>`;
  s += `<rect width="1080" height="1920" fill="${col.techo}"/>`;
  s += poly([A, B, B2, A2], col.techo);
  s += poly([A, D, D2, A2], col.paredOsc);
  s += poly([B, C, C2, B2], col.paredOsc);
  s += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="url(#${pared})"/>`;
  s += poly([D, C, C2, D2], `url(#${piso})`);
  // duela: líneas al punto de fuga y juntas horizontales
  let duela = '';
  for (let i = -12; i <= 12; i++) {
    const bx = x0 + (x1 - x0) * (i + 12) / 24;
    const [ex, ey] = hasta(bx, y1, K);
    duela += `<line x1="${bx}" y1="${y1}" x2="${ex}" y2="${ey}" stroke="${col.pisoOsc}" stroke-width="3" opacity=".7"/>`;
  }
  for (let j = 1; j < 14; j++) {
    const k = 1 + Math.pow(j / 14, 1.7) * (K - 1), [, yy] = hasta(x0, y1, k);
    const off = (j % 2) * 0.5;
    for (let i = 0; i < 24; i += 2) {
      const ax = x0 + (x1 - x0) * (i + off) / 24, bx = x0 + (x1 - x0) * (i + off + 1) / 24;
      duela += `<line x1="${hasta(ax, y1, k)[0]}" y1="${yy}" x2="${hasta(bx, y1, k)[0]}" y2="${yy}" stroke="${col.pisoOsc}" stroke-width="2.5" opacity=".55"/>`;
    }
  }
  s += `<g clip-path="url(#${piso}c)">${duela}</g>`;
  // zoclo
  s += `<rect x="${x0}" y="${y1 - 22}" width="${x1 - x0}" height="22" fill="${col.paredOsc}" opacity=".8"/>`;
  return { svg: s, vp, fondo: [x0, y0, x1, y1], hasta };
}

// Ventana con cielo y edificios de la unidad. cielo: 'noche' | 'atardecer' | 'alerta'
function ventana(x, y, w, h, o = {}) {
  const id = uid('vent'), cielo = o.cielo || 'noche';
  const cielos = { noche: ['#1d2550', '#4a3c7a'], atardecer: ['#e0607a', '#b89adf'], alerta: ['#3a1230', '#8a2a3a'] };
  const [c0, c1] = cielos[cielo];
  let edif = '';
  const r = rng(o.semilla || 4);
  for (let i = 0; i < 4; i++) {
    const bx = x + i * w * 0.27 - w * 0.05, bw = w * 0.24, by = y + h * (0.32 + r() * 0.2);
    edif += `<rect x="${bx}" y="${by}" width="${bw}" height="${h}" fill="${cielo === 'atardecer' ? '#9f86c4' : '#2a2550'}" stroke="${LINEA}" stroke-width="4"/>`;
    for (let fy = by + 20; fy < y + h - 10; fy += 46) for (let fx = bx + 14; fx < bx + bw - 24; fx += 34)
      edif += `<rect x="${fx}" y="${fy}" width="18" height="24" fill="${r() < (o.luces ?? 0.35) ? '#f6d27a' : '#1b1838'}" stroke="${LINEA}" stroke-width="2"/>`;
  }
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/></linearGradient>
      <clipPath id="${id}c"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>
    <g clip-path="url(#${id}c)">${edif}${o.extra || ''}</g>
    <g fill="none" stroke="#3b2a33" stroke-width="16"><rect x="${x}" y="${y}" width="${w}" height="${h}"/>
      <line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}"/><line x1="${x}" y1="${y + h * 0.42}" x2="${x + w}" y2="${y + h * 0.42}"/></g>
    <rect x="${x - 20}" y="${y + h}" width="${w + 40}" height="22" fill="#4a3240" stroke="${LINEA}" stroke-width="4"/>`;
}

function cortina(x, y, w, h, color = '#9e1f22') {
  const id = uid('cort');
  return `<defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${color}"/><stop offset=".5" stop-color="#5a1018"/><stop offset="1" stop-color="${color}"/></linearGradient></defs>
    <path d="M${x} ${y} h${w} v${h} q${-w / 2} 14 ${-w} 0 Z" fill="url(#${id})" stroke="${LINEA}" stroke-width="4"/>`;
}

// Lámpara de pie. (x, y) = base en el piso. encendida 0-1.
function lampara(x, y, alto = 620, enc = 1) {
  const sy = y - alto;
  return `<line x1="${x}" y1="${y}" x2="${x}" y2="${sy + 60}" stroke="${LINEA}" stroke-width="12"/>
    <ellipse cx="${x}" cy="${y}" rx="60" ry="14" fill="${LINEA}"/>
    <path d="M${x - 70} ${sy} L${x + 70} ${sy} L${x + 115} ${sy + 110} L${x - 115} ${sy + 110} Z" fill="${enc > 0.5 ? '#fff1c8' : '#c9b48c'}" stroke="${LINEA}" stroke-width="5" stroke-linejoin="round"/>`;
}

function reloj(x, y, r = 46, hora = 3.233) {
  const am = (hora % 12) / 12 * 360, mm = (hora % 1) * 360;
  const m = (a, l, w) => `<line x1="${x}" y1="${y}" x2="${x + Math.sin(a * Math.PI / 180) * l}" y2="${y - Math.cos(a * Math.PI / 180) * l}" stroke="${LINEA}" stroke-width="${w}" stroke-linecap="round"/>`;
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#f3e3c0" stroke="#9a6a2a" stroke-width="7"/>${m(am, r * 0.5, 6)}${m(mm, r * 0.78, 4)}`;
}

function sillon(x, y, w = 560, color = '#1f3a4a') {
  const osc = '#142632';
  return `<rect x="${x}" y="${y - 230}" width="${w}" height="170" rx="26" fill="${osc}" stroke="${LINEA}" stroke-width="5"/>
    <rect x="${x - 30}" y="${y - 130}" width="${w + 60}" height="100" rx="20" fill="${color}" stroke="${LINEA}" stroke-width="5"/>
    <rect x="${x - 50}" y="${y - 190}" width="70" height="170" rx="22" fill="${color}" stroke="${LINEA}" stroke-width="5"/>
    <rect x="${x + w - 20}" y="${y - 190}" width="70" height="170" rx="22" fill="${color}" stroke="${LINEA}" stroke-width="5"/>
    <line x1="${x + w / 2}" y1="${y - 128}" x2="${x + w / 2}" y2="${y - 34}" stroke="${osc}" stroke-width="5"/>
    <rect x="${x + 40}" y="${y - 215}" width="120" height="100" rx="12" fill="#8a3a2a" stroke="${LINEA}" stroke-width="5" transform="rotate(-8 ${x + 100} ${y - 165})"/>
    <rect x="${x - 20}" y="${y - 30}" width="24" height="30" fill="${LINEA}"/><rect x="${x + w - 4}" y="${y - 30}" width="24" height="30" fill="${LINEA}"/>`;
}

function puerta(x, y, w, h, o = {}) {
  return `<rect x="${x - 14}" y="${y - 14}" width="${w + 28}" height="${h + 14}" fill="#d9c7b0" stroke="${LINEA}" stroke-width="5"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${o.color || '#2a1d2c'}" stroke="${LINEA}" stroke-width="5"/>
    <rect x="${x + 22}" y="${y + 30}" width="${w - 44}" height="${h * 0.38}" fill="none" stroke="#3a2a3c" stroke-width="5"/>
    <rect x="${x + 22}" y="${y + h * 0.48}" width="${w - 44}" height="${h * 0.42}" fill="none" stroke="#3a2a3c" stroke-width="5"/>
    <circle cx="${x + w - 26}" cy="${y + h * 0.52}" r="11" fill="#c9a23a" stroke="${LINEA}" stroke-width="3"/>
    ${o.rendija ? `<rect x="${x}" y="${y + h - 8}" width="${w}" height="8" fill="${o.rendija}" opacity=".9"/>` : ''}`;
}

function cuadro(x, y, w, h) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e8dcc6" stroke="${LINEA}" stroke-width="5"/>
    <rect x="${x + 16}" y="${y + 16}" width="${w - 32}" height="${h - 32}" fill="#2a2850"/>
    <path d="M${x + w / 2} ${y + 30} L${x + w - 30} ${y + h - 30} L${x + 30} ${y + h - 30} Z" fill="#c9a23a" opacity=".8"/>`;
}

function cama(x, y, w = 640, cobija = '#3d4f8a') {
  return `<rect x="${x}" y="${y - 360}" width="${w}" height="300" rx="24" fill="#5a3426" stroke="${LINEA}" stroke-width="6"/>
    <rect x="${x - 30}" y="${y - 120}" width="${w + 60}" height="120" rx="14" fill="#e9e1d6" stroke="${LINEA}" stroke-width="6"/>
    <ellipse cx="${x + w * 0.3}" cy="${y - 140}" rx="120" ry="44" fill="#f5efe6" stroke="${LINEA}" stroke-width="5"/>
    <rect x="${x - 30}" y="${y - 30}" width="${w + 60}" height="30" fill="#4a2a20" stroke="${LINEA}" stroke-width="5"/>`;
}
function cobija(x, y, w = 640, color = '#3d4f8a') {
  return `<path d="M${x - 40} ${y - 160} Q${x + w * 0.5} ${y - 200} ${x + w + 40} ${y - 150} L${x + w + 50} ${y + 30} L${x - 50} ${y + 30} Z" fill="${color}" stroke="${LINEA}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M${x + 60} ${y - 120} q80 40 180 10 M${x + 300} ${y - 90} q100 30 200 -10" fill="none" stroke="#2c3a6a" stroke-width="6" stroke-linecap="round"/>`;
}
function buro(x, y) {
  return `<rect x="${x}" y="${y - 200}" width="170" height="200" fill="#5a3426" stroke="${LINEA}" stroke-width="5"/>
    <line x1="${x}" y1="${y - 120}" x2="${x + 170}" y2="${y - 120}" stroke="${LINEA}" stroke-width="4"/>
    <circle cx="${x + 85}" cy="${y - 80}" r="8" fill="#c9a23a"/>`;
}

// ---------------- Luz ----------------
// Capas que se ponen encima de todo: resplandores cálidos (se suman) y sombras moradas (multiplican).
// fuentes: [{x, y, r, color, fuerza}]
function luces(fuentes, o = {}) {
  let s = '';
  for (const f of fuentes) {
    const id = uid('luz');
    s += `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${f.color || '#ffb347'}" stop-opacity="${f.fuerza ?? 0.85}"/>
      <stop offset=".35" stop-color="${f.color || '#ff7a2a'}" stop-opacity="${(f.fuerza ?? 0.85) * 0.45}"/><stop offset="1" stop-color="${f.color || '#ff5a1f'}" stop-opacity="0"/></radialGradient></defs>
      <circle ${f.clase ? `class="${f.clase}"` : ''} cx="${f.x}" cy="${f.y}" r="${f.r}" fill="url(#${id})" style="mix-blend-mode:screen"/>`;
  }
  const v = uid('vig');
  s += `<defs><radialGradient id="${v}" cx="${o.cx ?? 0.5}" cy="${o.cy ?? 0.45}" r="0.8">
      <stop offset="0.35" stop-color="#fff"/><stop offset="1" stop-color="${SOMBRA}"/></radialGradient></defs>
    <rect width="1080" height="1920" fill="url(#${v})" style="mix-blend-mode:multiply" opacity="${o.sombra ?? 0.9}"/>`;
  return s;
}

// Sombra en el piso bajo un personaje.
const sombraPiso = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.18}" fill="${SOMBRA}" opacity=".55"/>`;

// Parpadeo natural: cerrado unos 0.12 s cada 3 o 4 segundos, distinto para cada semilla.
const parpadea = (t, semilla = 0) => ((t + semilla * 1.37) % 3.6) < 0.12;

// Balón de básquetbol. giro en grados.
function balon(x, y, r, giro = 0) {
  return `<g transform="rotate(${giro} ${x} ${y})"><circle cx="${x}" cy="${y}" r="${r}" fill="#e07a2e" stroke="${LINEA}" stroke-width="${r * 0.1}"/>
    <path d="M${x - r} ${y} L${x + r} ${y} M${x} ${y - r} L${x} ${y + r}
      M${x - r * 0.72} ${y - r * 0.7} Q${x - r * 0.25} ${y} ${x - r * 0.72} ${y + r * 0.7} M${x + r * 0.72} ${y - r * 0.7} Q${x + r * 0.25} ${y} ${x + r * 0.72} ${y + r * 0.7}"
      fill="none" stroke="${LINEA}" stroke-width="${r * 0.07}"/>
    <ellipse cx="${x - r * 0.35}" cy="${y - r * 0.4}" rx="${r * 0.25}" ry="${r * 0.15}" fill="#fff" opacity=".25"/></g>`;
}

// Jersey sin mangas: escote, sisas y número al frente.
function jerseyC(x, hy, cy, r, c, j) {
  const rib = j.ribete || '#f4f1ea';
  return `<path d="M${P(x - r * 0.42, hy - r * 0.2)} Q${P(x, hy + r * 0.55)} ${P(x + r * 0.42, hy - r * 0.2)}" fill="${c.piel}" stroke="${rib}" stroke-width="${r * 0.1}"/>
    <path d="M${P(x - r * 0.9, hy + r * 0.1)} Q${P(x - r * 0.55, hy + r * 0.55)} ${P(x - r * 0.88, hy + r * 1.0)} M${P(x + r * 0.9, hy + r * 0.1)} Q${P(x + r * 0.55, hy + r * 0.55)} ${P(x + r * 0.88, hy + r * 1.0)}" fill="none" stroke="${rib}" stroke-width="${r * 0.1}"/>
    ${j.num !== undefined ? `<text x="${x}" y="${hy + r * 1.55}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${r * 0.95}" fill="${rib}" stroke="${LINEA}" stroke-width="${r * 0.04}">${j.num}</text>` : ''}
    ${j.letras ? `<text x="${x}" y="${hy + r * 0.62}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${r * 0.24}" letter-spacing="${r * 0.01}" fill="${rib}">${j.letras}</text>` : ''}`;
}

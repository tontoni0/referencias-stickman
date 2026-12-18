// Personajes y lugares de "El salto" (historia de básquetbol, desde diciembre de 2026).
// Se carga después de calido.js. Mismo estilo: ver guiones/el-salto.md y referencias/personajes/hoja_el_salto.png.

Object.assign(PALETA, {
  // Tú: 16 años, moreno, alto, pelo negro corto. Paliacate rojo en la frente (la marca del canal).
  tuSalto:  { piel: '#b8754a', pielSombra: '#955a35', pelo: '#17120f', ropa: '#5b6070', ropaSombra: '#454957', pantalon: '#2c2f3d', zapato: '#f2efe8' },
  leo:      { piel: '#d9a07a', pielSombra: '#b77e58', pelo: '#3a2418', ropa: '#d9a23a', ropaSombra: '#b5821f', pantalon: '#3a4a6a', zapato: '#c8282e' },
  roberto:  { piel: '#a86a46', pielSombra: '#87512f', pelo: '#9a9a9e', cejas: '#5a5a5e', ropa: '#7a2a3a', ropaSombra: '#5c1f2c', pantalon: '#2a2a33', zapato: '#1d1a22', gorra: '#1f4e8a', gorraVisera: '#163a68' },
  mauti:    { piel: '#e2ad85', pielSombra: '#c08a62', pelo: '#2a1a12', ropa: '#141418', ropaSombra: '#0a0a0c', pantalon: '#141418', zapato: '#f2efe8' },
  mama:     { piel: '#c48460', pielSombra: '#a2643f', pelo: '#1f1714', ropa: '#3f8f8f', ropaSombra: '#2f6f6f', pantalon: '#3f8f8f', zapato: '#f2efe8' },
  harper:   { piel: '#6b4630', pielSombra: '#52331f', pelo: '#3a3a3a', ropa: '#1f3a6a', ropaSombra: '#16294c', pantalon: '#c9b48c', zapato: '#3a2a1f', iris: '#1a0f0a' },
  ferrer:   { piel: '#e8b48e', pielSombra: '#c99470', pelo: '#5a3a22', ropa: '#22242a', ropaSombra: '#16171b', pantalon: '#3a3d48', zapato: '#1a1a1d', iris: '#3a5a7a' },
});

// Jerseys.
const JERSEY = {
  colonia: { num: 11, color: '#f2efe8', ribete: '#c8282e', sombra: 'rgba(120,40,40,.18)', letras: 'HALCONES' },   // el equipo de la colonia
  titanes: { num: 3, color: '#141418', ribete: '#d9a23a', sombra: 'rgba(0,0,0,.3)', letras: 'TITANES' },              // la academia de Mauti
  leo:     { num: 23, color: '#3a4a6a', ribete: '#f2efe8', sombra: 'rgba(0,0,0,.2)' },
};

// Coleta de lado (mamá).
const coleta = (x, cy, r, color) => `<path d="M${P(x + r * 0.7, cy - r * 0.7)} q${r * 0.9} ${r * 0.2} ${r * 0.6} ${r * 1.6} q${-r * 0.15} ${r * 0.5} ${-r * 0.5} ${r * 0.6} q${r * 0.25} ${-r * 0.9} ${-r * 0.35} ${-r * 1.6} Z" fill="${color}" stroke="${LINEA}" stroke-width="${r * 0.075}"/>`;
// Alto de la cabeza sobre los pies, para dibujar cosas detrás de ella.
const cabezaSobrePies = (r, alto = 1) => r * (2.55 * alto + 2.2 * alto + 1.45);

const SALTO = {
  // o.juega: jersey, shorts y paliacate en la frente. Sin juega: sudadera y paliacate al cuello.
  tu: (x, y, r, o = {}) => persona(x, y, r, { alto: 1.1, ...(o.juega ? { jersey: JERSEY.colonia, shorts: true, vincha: true } : { paliacate: true, sinBotones: true }), ...o, quien: 'tuSalto', pelo: 'corto' }),
  leo: (x, y, r, o = {}) => persona(x, y, r, { alto: 0.96, sinBotones: true, ...(o.juega ? { jersey: JERSEY.leo, shorts: true } : {}), ...o, quien: 'leo', pelo: 'rizos',
    ropaExtra: o.juega ? null : (x, hy, cy, r) => `<path d="M${P(x - r * 0.5, cy - r * 0.9)} L${P(x + r * 0.5, cy - r * 0.9)} L${P(x + r * 0.42, cy - r * 0.2)} L${P(x - r * 0.42, cy - r * 0.2)} Z" fill="#b5821f" stroke="${LINEA}" stroke-width="${r * 0.04}"/>
      <path d="M${P(x - r * 0.15, hy)} l0 ${r * 0.6} M${P(x + r * 0.15, hy)} l0 ${r * 0.6}" stroke="#f2efe8" stroke-width="${r * 0.05}"/>` }),
  roberto: (x, y, r, o = {}) => persona(x, y, r, { barba: '#8a8a8e', sinBotones: true, ...o, quien: 'roberto', pelo: 'gorra',
    ropaExtra: (x, hy, cy, r) => `<path d="M${P(x, hy - r * 0.1)} L${P(x, cy + r * 0.1)}" stroke="#d9cbb5" stroke-width="${r * 0.06}"/>
      <path d="M${P(x - r * 0.88, hy + r * 0.5)} L${P(x - r * 0.82, cy)} M${P(x + r * 0.88, hy + r * 0.5)} L${P(x + r * 0.82, cy)}" stroke="#f2efe8" stroke-width="${r * 0.1}"/>
      <path d="M${P(x - r * 0.3, hy - r * 0.1)} Q${P(x, hy + r * 1.1)} ${P(x + r * 0.3, hy - r * 0.1)}" fill="none" stroke="#c9ccd2" stroke-width="${r * 0.04}"/>
      <rect x="${x - r * 0.12}" y="${hy + r * 0.82}" width="${r * 0.24}" height="${r * 0.16}" rx="${r * 0.05}" fill="#c9ccd2" stroke="${LINEA}" stroke-width="${r * 0.03}"/>` }),
  mauti: (x, y, r, o = {}) => persona(x, y, r, { alto: 1.08, cara: 'serio', ...(o.juega === false ? { sinBotones: true } : { jersey: JERSEY.titanes, shorts: true }), ...o, quien: 'mauti', pelo: 'fade',
    encima: `<circle cx="${x + r * 0.98 + (o.cabezaX || 0) * r}" cy="${y - cabezaSobrePies(r, 1.08) + r * 0.32}" r="${r * 0.07}" fill="#f2d36a" stroke="${LINEA}" stroke-width="${r * 0.03}"/>` }),
  mama: (x, y, r, o = {}) => persona(x, y, r, { pestanas: true, sinBotones: true, rubor: 0.2, ...o, quien: 'mama', pelo: 'coleta',
    atras: coleta(x + (o.cabezaX || 0) * r, y - cabezaSobrePies(r), r, PALETA.mama.pelo),
    ropaExtra: (x, hy, cy, r) => `<path d="M${P(x - r * 0.35, hy - r * 0.12)} L${P(x, hy + r * 0.5)} L${P(x + r * 0.35, hy - r * 0.12)}" fill="${PALETA.mama.piel}" stroke="${LINEA}" stroke-width="${r * 0.05}"/>
      <rect x="${x + r * 0.3}" y="${hy + r * 0.8}" width="${r * 0.4}" height="${r * 0.35}" fill="none" stroke="#2f6f6f" stroke-width="${r * 0.06}"/>
      <rect x="${x - r * 0.7}" y="${hy + r * 0.7}" width="${r * 0.38}" height="${r * 0.5}" rx="${r * 0.05}" fill="#f2efe8" stroke="${LINEA}" stroke-width="${r * 0.04}"/>` }),
  harper: (x, y, r, o = {}) => persona(x, y, r, { alto: 1.05, sinBotones: true, rubor: 0.1, ...o, quien: 'harper', pelo: 'calvo',
    ropaExtra: (x, hy, cy, r) => `<path d="M${P(x - r * 0.3, hy - r * 0.12)} L${P(x, hy + r * 0.35)} L${P(x + r * 0.3, hy - r * 0.12)}" fill="#f2efe8" stroke="${LINEA}" stroke-width="${r * 0.05}"/>
      <circle cx="${x + r * 0.45}" cy="${hy + r * 0.75}" r="${r * 0.14}" fill="#d9a23a" stroke="${LINEA}" stroke-width="${r * 0.03}"/>` }),
  ferrer: (x, y, r, o = {}) => persona(x, y, r, { barba: true, sinBotones: true, ...o, quien: 'ferrer', pelo: 'corto',
    ropaExtra: (x, hy, cy, r) => `<rect x="${x - r * 0.28}" y="${hy - r}" width="${r * 0.56}" height="${r * 4}" fill="#e9e4d8"/>
      <path d="M${P(x - r * 0.28, hy)} L${P(x - r * 0.28, cy)} M${P(x + r * 0.28, hy)} L${P(x + r * 0.28, cy)}" stroke="${LINEA}" stroke-width="${r * 0.05}"/>
      <path d="M${P(x - r * 0.5, hy - r * 0.15)} Q${P(x, hy + r * 0.45)} ${P(x + r * 0.5, hy - r * 0.15)} L${P(x + r * 0.2, hy + r * 1.6)} L${P(x - r * 0.05, hy + r * 1.7)} Z" fill="#8a1f2a" stroke="${LINEA}" stroke-width="${r * 0.04}" opacity=".95"/>` }),
};

// ---------------- Cancha de la colonia ----------------
// Cancha al aire libre en perspectiva: piso de concreto pintado, malla ciclónica, tablero y aro.
// o: { cielo: 'atardecer' | 'noche', aro: 'der' | 'izq' | 'no', lamparas: true }
function cancha(o = {}) {
  const vp = o.vp || [540, 980], cielo = o.cielo || 'atardecer';
  const id = uid('cancha');
  const cielos = { atardecer: ['#3a2a6a', '#e0607a', '#f4a35a'], noche: ['#0f1030', '#2a2550', '#3a2a5e'] };
  const [c0, c1, c2] = cielos[cielo];
  const hor = 1060;   // horizonte (pie de la malla del fondo)
  let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset=".6" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
      <pattern id="${id}m" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="34" height="34" fill="none" stroke="#1b1420" stroke-width="2.5" opacity=".55"/></pattern></defs>
    <rect width="1080" height="${hor}" fill="url(#${id})"/>`;
  if (cielo === 'atardecer') s += `<circle cx="760" cy="${hor - 120}" r="120" fill="#ffd27a" opacity=".9"/>`;
  // casas y cerro (Monterrey: el Cerro de la Silla al fondo)
  s += `<path d="M-20 ${hor - 260} L180 ${hor - 470} L300 ${hor - 380} L380 ${hor - 520} L470 ${hor - 360} L700 ${hor - 300} L1100 ${hor - 320} L1100 ${hor} L-20 ${hor} Z" fill="${cielo === 'noche' ? '#1a1638' : '#6a3a6a'}" opacity=".85"/>`;
  const r = rng(o.semilla || 11);
  let x = -30;
  while (x < 1100) {
    const w = 120 + r() * 120, h = 120 + r() * 160;
    const col = ['#c96a5a', '#d9a05a', '#7a9ac9', '#c98ab0', '#e0c07a'][Math.floor(r() * 5)];
    s += `<rect x="${x}" y="${hor - h}" width="${w}" height="${h}" fill="${cielo === 'noche' ? '#2a2450' : col}" stroke="${LINEA}" stroke-width="5"/>
      <rect x="${x + w * 0.25}" y="${hor - h + 30}" width="${w * 0.22}" height="${h * 0.3}" fill="${r() < 0.5 || cielo === 'noche' ? '#f6d27a' : '#3a2a4a'}" stroke="${LINEA}" stroke-width="4"/>
      <rect x="${x - 4}" y="${hor - h - 10}" width="${w + 8}" height="14" fill="#4a3a4a" stroke="${LINEA}" stroke-width="3"/>`;
    if (r() < 0.4) s += `<rect x="${x + w * 0.6}" y="${hor - h - 50}" width="30" height="40" fill="#4a5a7a" stroke="${LINEA}" stroke-width="3"/>`;
    x += w + 6;
  }
  // malla del fondo
  s += `<rect x="0" y="${hor - 330}" width="1080" height="330" fill="url(#${id}m)"/>
    ${[0, 270, 540, 810, 1080].map(px => `<rect x="${px - 6}" y="${hor - 340}" width="12" height="340" fill="#6a6a72" stroke="${LINEA}" stroke-width="3"/>`).join('')}
    <rect x="0" y="${hor - 344}" width="1080" height="10" fill="#6a6a72" stroke="${LINEA}" stroke-width="3"/>`;
  // piso de la cancha en perspectiva
  const piso = uid('piso');
  s += `<defs><linearGradient id="${piso}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a6a8a"/><stop offset="1" stop-color="#24425a"/></linearGradient></defs>
    <rect x="0" y="${hor}" width="1080" height="${1920 - hor}" fill="url(#${piso})"/>`;
  const proy = (px, k) => [vp[0] + (px - vp[0]) * k, vp[1] + (hor - vp[1]) * k];   // k=1 en la malla
  const L = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#f2efe8" stroke-width="7" opacity=".85"/>`;
  // líneas: banda lateral, línea de fondo, área pintada, círculo
  s += L(proy(-300, 1), proy(-300, 12)) + L(proy(1380, 1), proy(1380, 12));
  s += `<polygon points="${[proy(380, 1), proy(700, 1), proy(700, 3.4), proy(380, 3.4)].map(p => p.join(',')).join(' ')}" fill="#c8282e" opacity=".55"/>`;
  s += L(proy(380, 1), proy(380, 3.4)) + L(proy(700, 1), proy(700, 3.4)) + L(proy(380, 3.4), proy(700, 3.4));
  const [ex, ey] = proy(540, 3.4);
  s += `<ellipse cx="${ex}" cy="${ey}" rx="${(proy(700, 3.4)[0] - ex)}" ry="${(proy(700, 3.4)[0] - ex) * 0.28}" fill="none" stroke="#f2efe8" stroke-width="7" opacity=".85"/>`;
  s += `<path d="M${proy(-60, 1).join(' ')} Q${proy(540, 7.5).join(' ')} ${proy(1140, 1).join(' ')}" fill="none" stroke="#f2efe8" stroke-width="7" opacity=".85"/>`;
  // grietas
  s += `<path d="M120 1500 l60 40 l-10 50 l70 30 M860 1780 l40 -30 l60 10" fill="none" stroke="#1b2a3a" stroke-width="4" opacity=".6"/>`;
  // tablero y aro al fondo, sobre la línea de fondo
  if (o.aro !== 'no') {
    const bx = 540, by = hor - 470;
    s += `<rect x="${bx - 14}" y="${by}" width="28" height="${hor - by + 10}" fill="#4a4a52" stroke="${LINEA}" stroke-width="5"/>
      <rect x="${bx - 150}" y="${by - 120}" width="300" height="190" rx="8" fill="#f2efe8" stroke="${LINEA}" stroke-width="7"/>
      <rect x="${bx - 55}" y="${by - 50}" width="110" height="80" fill="none" stroke="#c8282e" stroke-width="7"/>
      <ellipse cx="${bx}" cy="${by + 50}" rx="58" ry="14" fill="none" stroke="#e05a1e" stroke-width="9"/>
      ${[...Array(7)].map((_, i) => `<line x1="${bx - 55 + i * 18}" y1="${by + 54}" x2="${bx - 35 + i * 12}" y2="${by + 120}" stroke="#f2efe8" stroke-width="3" opacity=".8"/>`).join('')}
      <path d="M${bx - 38} ${by + 95} Q${bx} ${by + 105} ${bx + 38} ${by + 95}" fill="none" stroke="#f2efe8" stroke-width="3" opacity=".8"/>`;
  }
  // postes de luz
  if (o.lamparas !== false) for (const px of [70, 1010]) s += `<rect x="${px - 9}" y="${hor - 700}" width="18" height="700" fill="#4a4a52" stroke="${LINEA}" stroke-width="4"/>
    <path d="M${px} ${hor - 700} q0 -40 ${px < 540 ? 70 : -70} -40" fill="none" stroke="#4a4a52" stroke-width="14"/>
    <rect x="${px + (px < 540 ? 40 : -100)}" y="${hor - 755}" width="60" height="26" rx="6" fill="${cielo === 'noche' ? '#fff3c8' : '#c9c4b0'}" stroke="${LINEA}" stroke-width="4"/>`;
  return s;
}
const luzCancha = (cielo = 'atardecer') => cielo === 'noche'
  ? luces([{ x: 140, y: 330, r: 700, color: '#ffe8a8', fuerza: 0.7 }, { x: 940, y: 330, r: 700, color: '#ffe8a8', fuerza: 0.7 }], { sombra: 0.95, cy: 0.55 })
  : luces([{ x: 760, y: 940, r: 950, color: '#ffb347', fuerza: 0.75 }, { x: 100, y: 300, r: 600, color: '#ff4a8a', fuerza: 0.3 }], { sombra: 0.85, cy: 0.6 });

// ---------------- Público ----------------
const ROPAS = ['#c8282e', '#2f6fd6', '#d9a23a', '#3f8f6f', '#8a4ac9', '#e07a9a', '#f2efe8', '#2a2a33', '#6b8fc4', '#c9622e'];
const PIELES = [['#e2ad85', '#c08a62'], ['#c48460', '#a2643f'], ['#a86a46', '#87512f'], ['#d9a07a', '#b77e58'], ['#7a4a30', '#5e3822']];
const PELOS = ['#17120f', '#3a2418', '#2a1a12', '#5a3a22', '#9a9a9e'];
const PEINADOS = ['corto', 'rizos', 'fade', 'coleta', 'calvo', 'gorra'];
// Gente parada en fila. o: { n, x0, x1, y, r, semilla, salta (0-1, t), brazos: 'abajo' | 'alto' | 'mezcla', huecos: [[xa, xb]] }
function gente(o) {
  const r = rng(o.semilla || 3), lista = [];
  for (let i = 0; i < o.n; i++) {
    const x = lerp(o.x0, o.x1, (i + 0.5) / o.n) + (r() - 0.5) * (o.x1 - o.x0) / o.n * 0.6;
    const [piel, pielSombra] = PIELES[Math.floor(r() * PIELES.length)];
    const ropa = ROPAS[Math.floor(r() * ROPAS.length)], pelo = PEINADOS[Math.floor(r() * PEINADOS.length)];
    const fase = r(), alto = 0.92 + r() * 0.16, yy = o.y + (r() - 0.5) * (o.r * 0.5), rr = o.r * (0.92 + r() * 0.16);
    const caraR = r(), mira = (r() - 0.5) * 0.8;
    if ((o.huecos || []).some(([a, b]) => x > a && x < b)) continue;
    lista.push({ x, yy, rr, piel, pielSombra, ropa, pelo, fase, alto, caraR, mira });
  }
  lista.sort((a, b) => a.yy - b.yy);
  return lista.map(p => {
    const brinco = o.salta ? Math.abs(Math.sin((o.salta + p.fase) * Math.PI * 2.4)) * p.rr * 0.9 : 0;
    const arriba = o.brazos === 'alto' || (o.brazos === 'mezcla' && p.fase > 0.5);
    return persona(p.x, p.yy - brinco, p.rr, { quien: 'vecino', alto: p.alto, sinBotones: true, pelo: p.pelo, mira: o.mira ?? p.mira,
      col: { piel: p.piel, pielSombra: p.pielSombra, ropa: p.ropa, ropaSombra: 'rgba(0,0,0,.22)', pelo: PELOS[Math.floor(p.fase * 5)], pantalon: '#2c2f3d', gorra: p.ropa, gorraVisera: '#2a2a33' },
      cara: o.cara || (o.salta ? (p.caraR > 0.4 ? 'feliz' : 'habla') : (p.caraR > 0.5 ? 'normal' : 'alerta')),
      brazoI: arriba ? 'alto' : 'abajo', brazoD: arriba ? 'alto' : 'abajo', parpadeo: o.t !== undefined && parpadea(o.t, p.fase * 9) });
  }).join('');
}

// ---------------- Cocina de tu casa ----------------
function cocina() {
  const c = caja({ vp: [540, 900], fondo: [70, 470, 1010, 1330], colores: { pared: '#b8743e', paredOsc: '#5a3526', techo: '#2e1d22', piso: '#6a3a2a', pisoOsc: '#3a1d16' } });
  let s = c.svg;
  // azulejo detrás de la estufa y gabinetes
  s += `<rect x="130" y="800" width="520" height="220" fill="#d9c7a8" opacity=".35"/>
    ${[...Array(5)].map((_, i) => `<line x1="130" y1="${800 + i * 44}" x2="650" y2="${800 + i * 44}" stroke="#7a4a30" stroke-width="2" opacity=".4"/>`).join('')}
    <rect x="120" y="540" width="540" height="220" rx="8" fill="#2f4a5a" stroke="${LINEA}" stroke-width="6"/>
    ${[0, 1, 2].map(i => `<rect x="${140 + i * 175}" y="560" width="155" height="180" fill="#3a5a6a" stroke="${LINEA}" stroke-width="4"/><circle cx="${280 + i * 175}" cy="650" r="7" fill="#c9a23a"/>`).join('')}
    <rect x="110" y="1020" width="560" height="300" fill="#2f4a5a" stroke="${LINEA}" stroke-width="6"/>
    <rect x="100" y="1000" width="580" height="30" fill="#c9c4b0" stroke="${LINEA}" stroke-width="5"/>
    <rect x="380" y="1040" width="240" height="250" fill="#e9e4d8" stroke="${LINEA}" stroke-width="5"/>
    <rect x="400" y="1110" width="200" height="150" fill="#2a2a33" stroke="${LINEA}" stroke-width="4"/>
    ${[0, 1, 2, 3].map(i => `<circle cx="${415 + i * 56}" cy="1070" r="11" fill="#2a2a33"/>`).join('')}
    <rect x="440" y="950" width="110" height="60" rx="8" fill="#6a6a72" stroke="${LINEA}" stroke-width="5"/>
    <rect x="740" y="640" width="230" height="680" rx="16" fill="#e9e4d8" stroke="${LINEA}" stroke-width="6"/>
    <line x1="740" y1="880" x2="970" y2="880" stroke="${LINEA}" stroke-width="5"/>
    <rect x="760" y="700" width="14" height="140" rx="6" fill="#9a9aa2"/><rect x="760" y="910" width="14" height="200" rx="6" fill="#9a9aa2"/>
    <rect x="820" y="700" width="40" height="40" fill="#c8282e"/><rect x="880" y="740" width="34" height="34" fill="#2f6fd6"/><rect x="830" y="770" width="30" height="30" fill="#d9a23a"/>
    <rect x="850" y="930" width="90" height="120" fill="#f2efe8" stroke="${LINEA}" stroke-width="3" transform="rotate(4 895 990)"/>
    <text x="895" y="975" text-anchor="middle" font-family="Caveat" font-size="26" fill="#1d3a8a" transform="rotate(4 895 990)">turno</text>
    <text x="895" y="1005" text-anchor="middle" font-family="Caveat" font-size="26" fill="#1d3a8a" transform="rotate(4 895 990)">noche 💉</text>`;
  // foco colgante
  s += `<line x1="540" y1="0" x2="540" y2="330" stroke="${LINEA}" stroke-width="5"/>
    <path d="M470 330 L610 330 L580 290 L500 290 Z" fill="#3f7a5a" stroke="${LINEA}" stroke-width="5"/>
    <ellipse cx="540" cy="345" rx="34" ry="26" fill="#fff6d0"/>`;
  return s;
}
// Mesa redonda de la cocina, en primer plano. (x, y) centro de la cubierta.
function mesa(x, y, w = 760) {
  return `<rect x="${x - 22}" y="${y}" width="44" height="520" fill="#3a2418" stroke="${LINEA}" stroke-width="6"/>
    <ellipse cx="${x}" cy="${y + 34}" rx="${w / 2}" ry="${w * 0.17}" fill="#4a2a1d" stroke="${LINEA}" stroke-width="6"/>
    <ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w * 0.17}" fill="#8a4a2a" stroke="${LINEA}" stroke-width="6"/>
    ${[...Array(5)].map((_, i) => `<path d="M${x - w * 0.42 + i * w * 0.2} ${y - w * 0.1} q${w * 0.04} ${w * 0.1} 0 ${w * 0.2}" fill="none" stroke="#6a3a22" stroke-width="3" opacity=".6"/>`).join('')}`;
}

// ---------------- Básquetbol ----------------
// Poses (en unidades de r desde el hombro) para tirar, botar y defender.
const POSE = {
  tiroI: [[-0.45, -0.55], [0.3, -2.2]],
  tiroD: [[0.5, -0.55], [-0.25, -2.3]],
  boteD: [[0.45, 1.0], [0.95, 1.75]],
  defI: [[-0.95, -0.1], [-1.55, -0.9]],
  defD: [[0.95, -0.1], [1.55, -0.9]],
  recibeI: [[-0.6, 0.6], [0.35, 0.55]],
  recibeD: [[0.6, 0.6], [-0.35, 0.55]],
  brazosCruzadosI: [[-0.3, 1.05], [0.95, 0.9]],
  brazosCruzadosD: [[0.3, 1.05], [-0.95, 0.9]],
  manoD: [[0.9, 0.7], [1.6, 0.35]],      // da la mano
  manoI: [[-0.9, 0.7], [-1.6, 0.35]],
  celularD: [[0.55, 0.55], [0.05, -0.6]],  // celular a la altura de la cara, grabando
};
// Altura del hombro sobre los pies, para poner el balón en la mano.
const hombroSobrePies = (r, alto = 1) => r * 4.75 * alto;
const manoEn = (x, y, r, alto, d, pose) => [x + d * r * 0.62 + pose[1][0] * r, y - hombroSobrePies(r, alto) + r * 0.25 + pose[1][1] * r];
// Arco del tiro: p de 0 (sale de las manos) a 1 (llega al aro).
function arcoTiro(p, de, aro, alto = 420) {
  return [lerp(de[0], aro[0], p), lerp(de[1], aro[1], p) - 4 * alto * p * (1 - p)];
}

// ---------------- Parte 2 ----------------
// Cuarto de Leo: paredes moradas, tira de LED en el techo, pósters, escritorio con monitor y cama a la izquierda.
// led: 0-1 (brillo de la tira). Regresa el svg del cuarto sin luces; las luces van aparte con luzCuartoLeo().
function cuartoLeo(o = {}) {
  const c = caja({ vp: [540, 880], fondo: [90, 430, 990, 1300], colores: { pared: '#4a3a7a', paredOsc: '#2a1f4a', techo: '#1a1430', piso: '#5a3a3a', pisoOsc: '#2e1c22' } });
  let s = c.svg;
  // tira de LED en el borde del techo
  s += `<rect x="90" y="430" width="900" height="12" fill="#e070ff" opacity="${0.5 + 0.5 * (o.led ?? 1)}"/>`;
  // ventana con protección (de noche)
  s += ventana(600, 560, 300, 300, { cielo: 'noche', semilla: 7, luces: 0.25 });
  s += [0, 1, 2, 3].map(i => `<line x1="${630 + i * 80}" y1="560" x2="${630 + i * 80}" y2="860" stroke="#1b1420" stroke-width="10"/>`).join('');
  // pósters: un aro, un 11 y uno de "NBA" genérico (silueta)
  s += `<g transform="rotate(-3 250 640)"><rect x="160" y="520" width="200" height="270" fill="#f2c14e" stroke="${LINEA}" stroke-width="5"/>
      <circle cx="260" cy="620" r="60" fill="#e07a2e" stroke="${LINEA}" stroke-width="5"/><path d="M200 620 h120 M260 560 v120" stroke="${LINEA}" stroke-width="4"/>
      <text x="260" y="760" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="${LINEA}">BALLIN'</text></g>
    <g transform="rotate(4 450 600)"><rect x="390" y="510" width="150" height="200" fill="#c8282e" stroke="${LINEA}" stroke-width="5"/>
      <text x="465" y="650" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="110" fill="#f2efe8" stroke="${LINEA}" stroke-width="3">11</text>
      <text x="465" y="690" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="30" fill="#f2efe8">la Indepe</text></g>`;
  // escritorio con monitor (pantalla azul) a la derecha
  s += `<rect x="640" y="1080" width="330" height="26" fill="#3a2a2a" stroke="${LINEA}" stroke-width="5"/>
    <rect x="660" y="1106" width="18" height="190" fill="#2a1d22"/><rect x="930" y="1106" width="18" height="190" fill="#2a1d22"/>
    <rect x="690" y="900" width="250" height="160" rx="10" fill="#14101e" stroke="${LINEA}" stroke-width="6"/>
    <rect x="704" y="914" width="222" height="132" fill="${o.monitor || '#5ab0ff'}"/>
    <text x="815" y="995" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="34" fill="#fff" opacity=".85">@el11delaindepe</text>
    <rect x="800" y="1060" width="30" height="22" fill="#14101e"/>`;
  // cama a la izquierda
  s += cama(90, 1500, 560, '#2f6a8a') + cobija(90, 1500, 560, '#2f6a8a');
  return s;
}
const luzCuartoLeo = (o = {}) => luces([{ x: 540, y: 430, r: 900, color: '#d060ff', fuerza: 0.55 * (o.led ?? 1) },
  { x: 815, y: 980, r: 420, color: '#5ab0ff', fuerza: 0.45 }, { x: 750, y: 700, r: 260, color: '#7f8aff', fuerza: 0.2 }], { sombra: 0.9, cy: 0.42 });

// Fachada de la casa de Leo de noche: pared pintada, ventana con protección y luz morada adentro.
// Regresa { atras, frente }: atras va antes de Leo (el cuarto que se ve), frente después (protección y marco).
const VENTANA_LEO = [430, 640, 520, 460];   // x, y, w, h
function fachadaLeo() {
  const [x, y, w, h] = VENTANA_LEO;
  const atras = `<rect width="1080" height="1920" fill="#1d1a3a"/>
    <rect x="0" y="300" width="1080" height="1300" fill="#3f8a7a"/>
    ${[...Array(9)].map((_, i) => `<line x1="0" y1="${360 + i * 140}" x2="1080" y2="${360 + i * 140}" stroke="#2f6a5e" stroke-width="3" opacity=".5"/>`).join('')}
    <rect x="0" y="1600" width="1080" height="320" fill="#3a3640"/><rect x="0" y="1600" width="1080" height="18" fill="#6a6670"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#7a3aa8"/>
    <rect x="${x}" y="${y}" width="${w}" height="40" fill="#e070ff" opacity=".8"/>
    <rect x="${x + 40}" y="${y + 120}" width="150" height="200" fill="#f2c14e" opacity=".8"/>
    <rect x="${x + 330}" y="${y + 90}" width="120" height="160" fill="#c8282e" opacity=".8"/>`;
  const frente = `${[...Array(7)].map((_, i) => `<line x1="${x + 30 + i * 77}" y1="${y}" x2="${x + 30 + i * 77}" y2="${y + h}" stroke="#1b1420" stroke-width="12"/>`).join('')}
    <line x1="${x}" y1="${y + h / 2}" x2="${x + w}" y2="${y + h / 2}" stroke="#1b1420" stroke-width="12"/>
    ${[...Array(6)].map((_, i) => `<circle cx="${x + 68 + i * 77}" cy="${y + h / 2}" r="22" fill="none" stroke="#1b1420" stroke-width="9"/>`).join('')}
    <rect x="${x - 20}" y="${y - 20}" width="${w + 40}" height="${h + 40}" fill="none" stroke="#e9e4d8" stroke-width="26"/>
    <rect x="${x - 34}" y="${y + h + 16}" width="${w + 68}" height="26" fill="#e9e4d8" stroke="${LINEA}" stroke-width="5"/>
    <line x1="0" y1="250" x2="1080" y2="330" stroke="${LINEA}" stroke-width="5"/>
    <rect x="80" y="420" width="40" height="1180" fill="#5a5660" stroke="${LINEA}" stroke-width="5"/>`;
  return { atras, frente };
}
const luzFachadaLeo = () => luces([{ x: 690, y: 870, r: 620, color: '#c050ff', fuerza: 0.7 }, { x: 100, y: 300, r: 500, color: '#ffb347', fuerza: 0.35 }], { sombra: 0.95, cy: 0.5 });

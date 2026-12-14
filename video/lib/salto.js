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

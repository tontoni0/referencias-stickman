// Escenas de "Cinco estrellas", parte 1: El pedido. Estilo cálido (lib/calido.js + lib/salto.js + lib/estrellas.js).
// Gancho: 11:40 p. m., la app te manda un pedido a tu propia casa; se congela y rebobina "3 HORAS ANTES".
// Termina con la decisión: 🔒 te quedas a esperarlo / 🏍️ vas a su casa a buscarla.

// Momentos que también usa mezcla.py. Si cambias uno, cámbialo allá.
const REBOBINA = M.nada + 1.2;            // empieza el rebobinado del gancho
const ABRE = M.abre + 0.1;                // la puerta de la casa 14 se empieza a abrir
const CIERRA = M.cierra + 0.15;           // la puerta se empieza a cerrar (tarda 1.3 s)
const VIBRA = M.vibra + 0.35;             // el celular vibra (dos veces)

const pinta = (sel, svg) => { $(sel).innerHTML = svg; };
const pop = (el, t, t0, d = 0.3) => { const p = clamp((t - t0) / d); el.style.opacity = p; el.style.transform = `scale(${lerp(0.7, 1, ease.outBack(p))})`; };
const sube = (el, t, t0, d = 0.45, dy = 900) => { const p = ease.outCubic(clamp((t - t0) / d)); el.style.transform = `translateY(${(1 - p) * dy}px)`; el.style.opacity = p > 0 ? 1 : 0; };
const foco = (t, s, qx, qy) => [t, s, clamp(-s * (qx - 540), -(s - 1) * 540, (s - 1) * 540), clamp(-s * (qy - 960), -(s - 1) * 960, (s - 1) * 960)];
const sacude = (id, t, t0, d = 0.35, a = 14) => { if (t > t0 && t < t0 + d) $(`#esc-${id} .cam`).style.transform += ` translate(${Math.sin(t * 90) * a}px, ${Math.cos(t * 70) * a * 0.7}px)`; };
const luzPolicia = (t, k = 1) => {
  const rojo = Math.floor(t * 3.2) % 2 === 0;
  return luces([{ x: rojo ? 80 : 1000, y: 1100, r: 1100, color: rojo ? '#ff2a3a' : '#2a6aff', fuerza: 0.55 * k }], { sombra: 0.9, cy: 0.45 });
};

// Caras para la app
const caraDaniel = cabezaC(100, 112, 60, { col: PALETA.daniel, cara: 'normal', boca: 'sonrisa', lentes: true, pelo: 'corto', rubor: 0.15 }) + raya(100, 112, 60, PALETA.daniel.pelo);
const caraTu = cabezaC(100, 112, 60, { col: PALETA.tuReparto, cara: 'normal', pelo: 'corto' });

// Tarjeta del pedido que llega a tu casa (gancho y escena 15)
const tarjetaTuCasa = id => `<div class="app-card"><div class="app-tit">NUEVO PEDIDO</div><div class="app-num">#4472</div>
    <div class="app-cliente" id="${id}-cli">${avatarSVG(caraDaniel)}<div><div class="nom">Daniel R.</div>${estrellasHTML(id + '-est')}</div></div>
    <div class="app-fila" id="${id}-dir"><span class="k">ENTREGAR EN</span><span class="v app-rojo" id="${id}-casa">TU CASA</span></div>
    <div class="app-nota" id="${id}-nota"><span class="k">NOTA DEL CLIENTE</span><span id="${id}-txt">Esta vez sí toca el timbre.</span></div></div>
  <div class="app-btn" id="${id}-btn">ACEPTAR</div>`;

// Tú de pie en tu cuarto, con el celular prendido en la mano.
const tuConCelular = (t, o = {}) => ESTRELLAS.tu(540, 1760, 110, { brazoD: POSE.celularD, objeto: 'celular', pantalla: '#c9b8ff', cara: o.cara || 'alerta', miraY: 0.3, mira: 0.25, parpadeo: o.parpadeo ?? parpadea(t, 2), ...o });
const luzCuarto = (k = 1) => luces([{ x: 600, y: 1000, r: 520, color: '#9a7aff', fuerza: 0.75 * k }, { x: 730, y: 700, r: 500, color: '#6a8aff', fuerza: 0.25 }], { sombra: 0.97, cy: 0.5 });

// ---------- 1. Gancho: 11:40, un pedido a tu casa. Congelado y rebobinado ----------
ESCENAS.gancho = {
  html: lienzo(`${cuartoTu()}<g id="ga-tu"></g>${luzCuarto()}`),
  fijo: `<div class="full" id="ga-gris" style="background:rgba(30,15,60,.35);opacity:0"></div>
    ${telApp('ga-tel', '11:40', tarjetaTuCasa('ga'), { estilo: 'opacity:0' })}
    <div class="lineas-vhs" id="ga-vhs" style="opacity:0"></div>
    <div class="vhs grande" id="ga-rew" style="opacity:0;top:860px;font-size:92px;white-space:nowrap">◀◀ 3 HORAS ANTES</div>
    <div class="titulo-estrellas" id="ga-tit">CINCO<br>ESTRELLAS<span class="est">★★★★★</span><small>PARTE 1</small>
      <span class="pidieron">la historia que pidieron: <span class="emo">🔪</span></span></div>`,
  camara: { claves: [[0, 1.0, 0, 0], [M.pedidoT, 1.15, 0, -120], [REBOBINA, 1.2, 0, -140], [INI.moto, 1.0, 0, 0]] },
  update(lt, dur, t) {
    const vib = t > M.pedidoT - 0.3 && t < M.pedidoT + 0.4 ? Math.sin(t * 120) * 6 : 0;
    pinta('#ga-tu', `<g transform="translate(${vib} 0)">${tuConCelular(t, { cara: t > M.tucasa ? 'miedo' : 'alerta' })}</g>`);
    $('#ga-tit').style.opacity = clamp(1 - (t - 1.7) / 0.35);
    const tel = $('#ga-tel');
    const r = clamp((t - REBOBINA) / (INI.moto - REBOBINA - 0.1));
    if (r <= 0) {
      sube(tel, t, M.pedidoT - 0.25);
      // "a tu casa": la dirección parpadea en rojo
      const casa = $('#ga-casa');
      casa.style.background = t > M.tucasa && Math.floor((t - M.tucasa) * 5) % 2 === 0 ? '#ffe0de' : 'transparent';
      $('#ga-dir').style.transform = t > M.tucasa ? `scale(${1 + 0.05 * Math.max(0, Math.cos((t - M.tucasa) * 8))})` : 'none';
    } else {
      tel.style.transform = `translateY(${ease.inOut(r) * 1400}px) rotate(${r * -8}deg)`;
    }
    // congelado en "no pediste nada"
    const frio = t > M.nada + 0.35 && r <= 0;
    $('#ga-gris').style.opacity = frio ? 1 : 0;
    $('#esc-gancho .cam').style.filter = r > 0 ? `hue-rotate(${Math.sin(t * 40) * 25}deg) saturate(1.4)` : frio ? 'saturate(.4) contrast(1.1)' : 'none';
    tel.style.filter = frio ? 'saturate(.5)' : 'none';
    $('#ga-vhs').style.opacity = r > 0 ? 1 : 0;
    $('#ga-rew').style.opacity = r > 0 ? (Math.floor(t * 4) % 2 ? 1 : 0.6) : 0;
    if (r > 0) $('#esc-gancho .cam').style.transform += ` translate(${Math.sin(t * 70) * 10}px, 0)`;
  },
};

// ---------- 2. Repartes comida en moto, de noche, en Guadalajara ----------
function carretera(t) {
  const c = camara3d({ hor: 860, eye: 1.4, F: 720 });
  let s = `<defs><linearGradient id="cieloMoto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0b22"/><stop offset=".8" stop-color="#3a2a5e"/><stop offset="1" stop-color="#7a4a6a"/></linearGradient></defs>
    <rect width="1080" height="880" fill="url(#cieloMoto)"/>`;
  // ciudad al fondo con la catedral (dos torres con punta)
  const r = rng(5);
  let x = -20;
  while (x < 1100) {
    const w = 60 + r() * 90, h = 60 + r() * 180;
    s += `<rect x="${x}" y="${860 - h}" width="${w}" height="${h}" fill="#1f1a3a" stroke="${LINEA}" stroke-width="3"/>`;
    for (let fy = 860 - h + 14; fy < 850; fy += 30) for (let fx = x + 10; fx < x + w - 14; fx += 24) if (r() < 0.3) s += `<rect x="${fx}" y="${fy}" width="10" height="14" fill="#f6d27a" opacity=".8"/>`;
    x += w + 4;
  }
  const kx = 820;
  s += `<g fill="#2a2148" stroke="${LINEA}" stroke-width="4">
    <rect x="${kx - 90}" y="640" width="180" height="220"/><path d="M${kx - 40} 640 q40 -70 80 0 Z"/>
    <rect x="${kx - 120}" y="560" width="50" height="300"/><rect x="${kx + 70}" y="560" width="50" height="300"/>
    <path d="M${kx - 128} 562 L${kx - 95} 440 L${kx - 62} 562 Z" fill="#c9a23a"/><path d="M${kx + 62} 562 L${kx + 95} 440 L${kx + 128} 562 Z" fill="#c9a23a"/></g>
    <circle cx="${kx - 95}" cy="430" r="6" fill="#f6d27a"/><circle cx="${kx + 95}" cy="430" r="6" fill="#f6d27a"/>`;
  // calle
  s += c.poly([[-5.5, 0, 1], [5.5, 0, 1], [5.5, 0, 90], [-5.5, 0, 90]], '#24202e');
  s += c.poly([[-7, 0, 1], [-5.5, 0, 1], [-5.5, 0, 90], [-7, 0, 90]], '#3a3444') + c.poly([[5.5, 0, 1], [7, 0, 1], [7, 0, 90], [5.5, 0, 90]], '#3a3444');
  // rayas del centro que vienen hacia ti
  const vel = 14;
  for (let i = 0; i < 16; i++) {
    const z = 2 + ((i * 5 - t * vel) % 80 + 80) % 80;
    s += c.poly([[-0.12, 0, z], [0.12, 0, z], [0.12, 0, z + 2.2], [-0.12, 0, z + 2.2]], '#d9cbb5', 'opacity=".75"');
  }
  // postes de luz a los dos lados, de lejos a cerca
  const postes = [];
  for (let i = 0; i < 8; i++) for (const X of [-6.4, 6.4]) postes.push([X, 3 + ((i * 11 + (X > 0 ? 5 : 0) - t * vel) % 88 + 88) % 88]);
  postes.sort((a, b) => b[1] - a[1]);
  let glow = '';
  for (const [X, z] of postes) {
    const [bx, by] = c.p(X, 0, z), [tx, ty] = c.p(X, 7, z), [lx, ly] = c.p(X * 0.78, 6.9, z);
    const k = 720 / z;
    s += `<line x1="${bx}" y1="${by}" x2="${tx}" y2="${ty}" stroke="#4a4a56" stroke-width="${Math.max(2, k * 0.25)}"/>
      <line x1="${tx}" y1="${ty}" x2="${lx}" y2="${ly}" stroke="#4a4a56" stroke-width="${Math.max(2, k * 0.18)}"/>
      <ellipse cx="${lx}" cy="${ly + k * 0.08}" rx="${Math.max(3, k * 0.35)}" ry="${Math.max(2, k * 0.12)}" fill="#fff3c8"/>`;
    if (z < 60) glow += `{"x":${lx},"y":${ly},"r":${Math.min(900, k * 6)}},`;
  }
  return { svg: s, glow: JSON.parse(`[${glow.slice(0, -1)}]`) };
}
ESCENAS.moto = {
  html: lienzo(`<g id="mo-calle"></g><g id="mo-moto"></g><g id="mo-luz"></g>`),
  camara: { de: { s: 1.12, x: 0, y: 60 }, a: { s: 1.0, x: 0, y: 0 } },
  update(lt, dur, t) {
    const cal = carretera(t);
    pinta('#mo-calle', cal.svg);
    const cab = Math.sin(t * 9) * 5;
    pinta('#mo-moto', `<ellipse cx="540" cy="1895" rx="300" ry="34" fill="${SOMBRA}" opacity=".6"/>` + motoFrente(540, 1890 + cab * 0.3, 235, { cabeceo: cab, cara: 'serio', mira: 0.1, parpadeo: parpadea(t, 3) }));
    pinta('#mo-luz', luces([...cal.glow.map(g => ({ ...g, color: '#ffcf7a', fuerza: 0.35 })), { x: 540, y: 1250, r: 380, color: '#fff3c8', fuerza: 0.7 }], { sombra: 0.85, cy: 0.55 }));
  },
};

// ---------- 3. Pedido #4471: Daniel R., cinco estrellas, buena propina ----------
{
  const mapa = `<div class="app-mapa"><svg width="100%" height="100%" viewBox="0 0 700 260" preserveAspectRatio="none">
      <rect width="700" height="260" fill="#e2ddcf"/>
      ${[60, 160, 260, 360, 460, 560, 660].map(x => `<line x1="${x}" y1="0" x2="${x - 30}" y2="260" stroke="#fff" stroke-width="14"/>`).join('')}
      ${[50, 130, 210].map(y => `<line x1="0" y1="${y}" x2="700" y2="${y + 10}" stroke="#fff" stroke-width="12"/>`).join('')}
      <path id="pe-ruta" d="M40 210 L150 213 L140 135 L360 140 L350 60 L600 66" fill="none" stroke="${MORADO}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <circle cx="40" cy="210" r="16" fill="${MORADO}" stroke="#1b1420" stroke-width="4"/>
      <path d="M600 30 q-26 0 -26 26 q0 20 26 46 q26 -26 26 -46 q0 -26 -26 -26 Z" fill="#e0312b" stroke="#1b1420" stroke-width="4"/></svg></div>`;
  ESCENAS.pedido = {
    html: `<div class="full" style="background:radial-gradient(circle at 50% 40%, #3a2a6a, #120d24 70%)"></div>` +
      lienzo([...Array(14)].map((_, i) => { const r = rng(40 + i); return `<circle cx="${r() * 1080}" cy="${r() * 1920}" r="${30 + r() * 70}" fill="${['#ffcf7a', '#7b3fe4', '#ff7a5a'][i % 3]}" opacity=".18" filter="url(#blur10)"/>`; }).join('')),
    fijo: telApp('pe-tel', '8:38', `<div class="app-card"><div class="app-tit">PEDIDO EN CURSO</div><div class="app-num" id="pe-num">#4471</div>
        <div class="app-cliente" id="pe-cli">${avatarSVG(caraDaniel)}<div><div class="nom">Daniel R.</div>${estrellasHTML('pe-est')}</div></div>
        <div class="app-fila"><span class="k">DIRECCIÓN</span><span class="v">Priv. Los Arcos 14</span></div>
        <div class="app-fila" id="pe-prop"><span class="k">PROPINA</span><span class="v" style="color:#1f9a4a">+ $80</span></div></div>${mapa}`),
    camara: { de: { s: 1.0, x: 0, y: 0 }, a: { s: 1.1, x: 0, y: 0 } },
    update(lt, dur, t) {
      sube($('#pe-tel'), t, INI.pedido, 0.4);
      pop($('#pe-num'), t, M.num - 0.1);
      pop($('#pe-cli'), t, M.daniel - 0.15);
      for (let i = 0; i < 5; i++) pop($(`#pe-est-${i}`), t, M.estrellas - 0.1 + i * 0.12, 0.25);
      pop($('#pe-prop'), t, M.propina - 0.1);
      $('#pe-ruta').setAttribute('stroke-dashoffset', 1 - clamp((t - INI.pedido - 0.3) / 3));
    },
  };
}

// ---------- 4. Una privada sin luz. La nota: no toques el timbre ----------
const faroMoto = (k = 1) => `<polygon points="250,1920 830,1920 620,1060 460,1060" fill="#fff3c8" opacity="${0.16 * k}" style="mix-blend-mode:screen"/>
  <ellipse cx="540" cy="1250" rx="300" ry="90" fill="#fff3c8" opacity="${0.12 * k}" style="mix-blend-mode:screen" filter="url(#blur10)"/>`;
ESCENAS.privada = {
  html: lienzo(`<g id="pr-calle"></g>${faroMoto()}<g id="pr-luz"></g>`),
  fijo: `<div class="tarjeta-reparto" id="pr-nota" style="top:170px;left:120px;width:840px;border-top-color:#e8c45a">
      <div><div class="k" style="color:#9a7a1a">NOTA DEL CLIENTE · DANIEL R.</div><div class="v">No toques el timbre.<br>Déjalo en la puerta.</div></div></div>`,
  camara: { claves: [[INI.privada, 1.0, 0, 0], [M.nota, 1.08, 0, 30], [FIN('privada'), 1.35, 0, 140]] },
  update(lt, dur, t) {
    // el foco del poste parpadea
    const poste = (Math.sin(t * 23) + Math.sin(t * 7.3)) > 1.2 ? 1 : 0;
    pinta('#pr-calle', privada({ poste, luz14: 1 }));
    pinta('#pr-luz', luces([{ x: 690, y: 595, r: 320, color: '#ffb347', fuerza: 0.5 }, { x: 290, y: 250, r: 500, color: '#fff3c8', fuerza: 0.5 * poste }], { sombra: 0.98, cy: 0.4 }));
    pop($('#pr-nota'), t, M.nota - 0.1);
    $('#pr-nota').style.transform += ` translateY(${(1 - ease.outCubic(clamp((t - M.nota + 0.1) / 0.35))) * -200}px)`;
  },
};

// ---------- 5. La puerta se abre antes. Daniel sonríe y dice tu nombre ----------
// Daniel en la puerta de la 14. abre: 0 a 1. Se recorta al hueco que deja la puerta.
const DANX = 566, ABIERTA = 1.0;          // Daniel parado en el hueco de la puerta abierta
function danielEnPuerta(t, abre, o = {}) {
  const { x, y, w, h } = PUERTA14;
  const ancho = w * Math.cos(abre * Math.PI * 0.46);
  return `<defs><clipPath id="clipDan${o.id || ''}"><rect x="${x + ancho - 6}" y="${y - 300}" width="${w + 400}" height="${h + 600}"/></clipPath></defs>
    <g clip-path="url(#clipDan${o.id || ''})">${ESTRELLAS.daniel(DANX, y + h - 6, 118, { cara: 'normal', mira: 0, parpadeo: parpadea(t, 4), ...o })}</g>`;
}
ESCENAS.puerta = {
  html: lienzo(`<g id="pu-fach"></g><g id="pu-dan"></g><g id="pu-luz"></g>`),
  fijo: `<div class="tarjeta-reparto" id="pu-tar">${avatarSVG(caraTu, 130)}<div><div class="k">TU REPARTIDOR</div><div class="v">★ 4.9 · en camino</div></div></div>`,
  camara: { claves: [[INI.puerta, 1.0, 0, 0], [ABRE, 1.05, 0, 0], foco(M.sonrie, 1.55, 566, 820), foco(M.camisa, 1.45, 566, 960), foco(M.nombre - 0.2, 1.3, 580, 900), foco(FIN('puerta'), 1.38, 580, 880)] },
  update(lt, dur, t) {
    const abre = ease.inOut(clamp((t - ABRE) / 1.1)) * ABIERTA;
    pinta('#pu-fach', fachada14({ abre, luz: 1 }));
    const cel = t > M.nombre - 0.3;
    pinta('#pu-dan', abre > 0.05 ? danielEnPuerta(t, abre, { boca: t > M.sonrie ? 'sonrisa' : 'recta', brazoD: cel ? POSE.celularD : 'abajo', objeto: cel ? 'celular' : null, pantalla: '#c9b8ff',
      mira: cel ? 0.2 : 0, miraY: 0 }) : '');
    pinta('#pu-luz', luces([{ x: 545, y: 800, r: 700 * abre + 60, color: '#ffcf7a', fuerza: 0.7 }], { sombra: 0.97, cy: 0.42 }));
    pop($('#pu-tar'), t, M.nombre);
  },
};

// ---------- 6. Al fondo del pasillo, una muchacha en una silla ----------
const luciaSentada = (t, o = {}) => sentada('lucia', 540, 1262, 72, { cara: 'miedo', mira: 0, parpadeo: parpadea(t, 6), ...o });
ESCENAS.pasillo = {
  html: lienzo(`<g id="pa-pas"></g><g id="pa-hombro" style="filter:blur(7px)"></g>`),
  camara: { claves: [[INI.pasillo, 1.0, 0, 0], foco(M.muchacha, 1.15, 540, 1000), foco(M.silla, 1.7, 540, 1000), foco(FIN('pasillo'), 1.85, 540, 980)] },
  update(lt, dur, t) {
    pinta('#pa-pas', pasilloSVG({ tapete: true, lucia: luciaSentada(t, { lagrimas: t > M.silla }) }));
    pinta('#pa-hombro', espalda(960, 1720, 190, { ropa: PALETA.daniel.ropa, pelo: PALETA.daniel.pelo, piel: PALETA.daniel.piel }));
  },
};

// ---------- 7. No grita. Levanta la mano, esconde el pulgar, cierra los dedos ----------
ESCENAS.sena = {
  html: lienzo(`<g id="se-fondo" style="filter:blur(10px)"></g><g id="se-lu"></g><g id="se-mano"></g><g id="se-luz"></g>`),
  camara: { claves: [[INI.sena, 1.05, 0, 0], foco(M.mano + 0.2, 1.15, 640, 1000), foco(M.dedos + 0.8, 1.3, 680, 1050), foco(FIN('sena'), 1.32, 680, 1050)] },
  update(lt, dur, t) {
    pinta('#se-fondo', pasilloSVG({ tapete: true }));
    const r = 205, x = 430, y = 640 + r * 6.2;
    let s = ESTRELLAS.lucia(x, y, r, { sinPiernas: true, cara: t > M.dedos ? 'triste' : 'miedo', lagrimas: true, mira: 0.15, parpadeo: parpadea(t, 6),
      brazoI: 'abajo', brazoD: [[0.35, 1.05], [0.45, 1.9]] });
    s += `<rect x="${x - r * 0.82}" y="${y - r * 2.6}" width="${r * 1.64}" height="${r * 3}" fill="${PALETA.lucia.pantalon}" stroke="${LINEA}" stroke-width="${r * 0.075}"/>`;
    pinta('#se-lu', s);
    // la mano sube y hace la seña en tres pasos
    const arriba = ease.outCubic(clamp((t - M.mano + 0.2) / 0.6));
    const fase = clamp((t - M.pulgar + 0.05) / 0.45) + clamp((t - M.dedos + 0.05) / 0.55);
    const tiembla = Math.sin(t * 31) * 3;
    pinta('#se-mano', `<g transform="translate(${tiembla} ${(1 - arriba) * 1100})">${manoSeña(760, 1040, 300, fase, { manga: PALETA.lucia.ropa })}</g>`);
    pinta('#se-luz', luces([{ x: 540, y: 200, r: 900, color: '#ffcf7a', fuerza: 0.45 }], { sombra: 0.95, cy: 0.45 }));
  },
};

// ---------- 8. Es la seña de auxilio ----------
ESCENAS.auxilio = {
  html: `<div class="full" style="background:radial-gradient(circle at 50% 45%, #4a1f3a, #140b1e 75%)"></div>` +
    lienzo(`<g id="au-manos"></g>`),
  fijo: `<div class="sena-tit" id="au-tit">LA SEÑA<br>DE AUXILIO</div>
    <div class="sena-paso" id="au-1" style="left:40px;top:560px">1</div><div class="sena-paso" id="au-2" style="left:390px;top:560px">2</div><div class="sena-paso" id="au-3" style="left:740px;top:560px">3</div>
    <div class="sena-pie" id="au-pie">Si alguien te la hace:<br>llama al 911.</div>`,
  camara: { de: { s: 1.0, x: 0, y: 0 }, a: { s: 1.04, x: 0, y: 0 } },
  update(lt, dur, t) {
    const t0 = INI.auxilio;
    pop($('#au-tit'), t, t0);
    let s = '';
    [[190, 0], [540, 1], [890, 2]].forEach(([x, f], i) => {
      const p = ease.outBack(clamp((t - t0 - 0.3 - i * 0.35) / 0.35));
      if (p > 0) s += `<g transform="translate(${x} 900) scale(${p}) translate(${-x} -900)">${manoSeña(x, 860, 150, f, { manga: PALETA.lucia.ropa })}</g>`;
      pop($(`#au-${i + 1}`), t, t0 + 0.3 + i * 0.35);
    });
    pinta('#au-manos', s);
    pop($('#au-pie'), t, t0 + 1.4);
  },
};

// ---------- 9. La puerta se cierra. Maneja con cuidado ----------
ESCENAS.cierra = {
  html: lienzo(`<g id="ci-fach"></g><g id="ci-dan"></g><g id="ci-luz"></g>`),
  camara: { claves: [foco(INI.cierra, 1.45, 566, 900), foco(CIERRA, 1.45, 566, 900), foco(M.maneja + 0.3, 1.25, 560, 950), foco(FIN('cierra'), 1.0, 540, 960)] },
  update(lt, dur, t) {
    const abre = ABIERTA * (1 - ease.inOut(clamp((t - CIERRA) / 1.3)));
    pinta('#ci-fach', fachada14({ abre, luz: 1 }));
    pinta('#ci-dan', abre > 0.02 ? danielEnPuerta(t, abre, { id: 'c', boca: 'sonrisa', brazoD: 'abajo', brazoI: [[-0.7, 0.4], [-1.25, -0.1]], mira: 0 }) : '');
    pinta('#ci-luz', luces([{ x: 545, y: 800, r: 700 * abre + 40, color: '#ffcf7a', fuerza: 0.7 }], { sombra: 0.98, cy: 0.42 }));
  },
};

// ---------- 10. Llamas al 911. Veinte minutos después, la patrulla ----------
ESCENAS.patrulla = {
  html: lienzo(`<g id="pt-calle"></g><g id="pt-car"></g><g id="pt-luz"></g>`),
  fijo: `<div class="tel-app" id="pt-tel" style="opacity:0"><div class="app-llamada"><div class="num">911</div><div class="est">llamando…</div><div class="colgar"></div></div></div>
    <div class="hora-letrero" id="pt-hora" style="opacity:0">20 MINUTOS<small>DESPUÉS</small></div>`,
  camara: { de: { s: 1.0, x: 0, y: 0 }, a: { s: 1.12, x: 0, y: 80 } },
  update(lt, dur, t) {
    const tel = $('#pt-tel'), fuera = clamp((t - M.veinte + 0.25) / 0.35);
    sube(tel, t, INI.patrulla, 0.35);
    if (fuera > 0) tel.style.transform = `translateY(${ease.inOut(fuera) * 1900}px)`;
    $('#pt-tel .est').textContent = Math.floor(t * 2) % 2 ? 'llamando…' : 'llamando';
    pinta('#pt-calle', privada({ poste: 0, luz14: 1 }));
    const llega = ease.outCubic(clamp((t - M.veinte) / 1.4));
    pinta('#pt-car', patrulla(lerp(1600, 600, llega), 1430, 1.15, (t * 3.2) % 1, -1));
    pinta('#pt-luz', fuera > 0 ? luzPolicia(t, llega) : luces([], { sombra: 0.98 }));
    pop($('#pt-hora'), t, M.veinte - 0.1);
  },
};

// ---------- 11. Daniel les abre en pijama ----------
ESCENAS.pijama = {
  html: lienzo(`<g id="pj-fach"></g><g id="pj-dan"></g><g id="pj-poli"></g><g id="pj-luz"></g>`),
  camara: { de: { s: 1.1, x: 0, y: 40 }, a: { s: 1.18, x: 0, y: 40 } },
  update(lt, dur, t) {
    pinta('#pj-fach', fachada14({ abre: ABIERTA, luz: 1 }));
    pinta('#pj-dan', danielEnPuerta(t, ABIERTA, { id: 'p', pijama: true, cara: 'cansado', boca: 'recta', brazoI: 'cadera', mira: -0.6 }));
    pinta('#pj-poli', espalda(160, 1750, 150, { ropa: PALETA.policia.ropa, pelo: PALETA.policia.pelo, piel: PALETA.policia.piel, gorra: PALETA.policia.gorra }));
    pinta('#pj-luz', luzPolicia(t));
  },
};

// ---------- 12. La casa está vacía. No hay silla. No hay nadie ----------
ESCENAS.vacia = {
  html: lienzo(`<g id="va-pas"></g><g id="va-haz"></g><g id="va-poli"></g>`),
  camara: { claves: [[INI.vacia, 1.0, 0, 0], foco(M.nosilla - 0.1, 1.6, 540, 1220), foco(M.nadie, 1.6, 540, 1220), foco(FIN('vacia'), 1.15, 540, 1050)] },
  update(lt, dur, t) {
    pinta('#va-pas', pasilloSVG({ tapete: true, marcas: true, foco: 0.75 }));
    // la lámpara del policía barre el pasillo
    const sx = 540 + Math.sin((t - INI.vacia) * 1.3) * 240;
    pinta('#va-haz', `<polygon points="300,1560 360,1530 ${sx + 160},1210 ${sx - 160},1260" fill="#fff6d0" opacity=".22" style="mix-blend-mode:screen"/>
      <ellipse cx="${sx}" cy="1235" rx="170" ry="55" fill="#fff6d0" opacity=".3" style="mix-blend-mode:screen"/>`);
    pinta('#va-poli', espalda(200, 1830, 170, { ropa: PALETA.policia.ropa, pelo: PALETA.policia.pelo, piel: PALETA.policia.piel, gorra: PALETA.policia.gorra }));
  },
};

// ---------- 13. El policía se va. Y Daniel te sonríe ----------
ESCENAS.sonrie = {
  html: lienzo(`<g id="so-fach"></g><g id="so-dan"></g><g id="so-poli"></g><g id="so-luz"></g>`),
  camara: { claves: [[INI.sonrie, 1.1, 0, 40], [M.tesonrie - 0.1, 1.15, 0, 40], foco(M.tesonrie + 0.9, 2.3, 566, 820), foco(FIN('sonrie'), 2.45, 566, 815)] },
  update(lt, dur, t) {
    pinta('#so-fach', fachada14({ abre: ABIERTA, luz: 1 }));
    const ya = t > M.tesonrie;
    pinta('#so-dan', danielEnPuerta(t, ABIERTA, { id: 's', pijama: true, cara: 'normal', boca: ya ? 'sonrisa' : 'recta', mira: ya ? 0 : -0.6, parpadeo: ya ? false : parpadea(t, 4),
      caraExtra: ya ? { ceja: 0.15, parpado: 0.28 } : {} }));
    const va = ease.inOut(clamp((t - M.seva) / 1.6));
    pinta('#so-poli', `<g transform="translate(${-va * 500} 0)">${espalda(160, 1750, 150, { ropa: PALETA.policia.ropa, pelo: PALETA.policia.pelo, piel: PALETA.policia.piel, gorra: PALETA.policia.gorra })}</g>`);
    pinta('#so-luz', luzPolicia(t, 1 - va * 0.5));
  },
};

// ---------- 14. Once cuarenta. La app vibra ----------
ESCENAS.cuarto = {
  html: lienzo(`${cuartoTu()}<g id="cu-tu"></g><g id="cu-luz"></g>`),
  fijo: `<div class="hora-letrero" id="cu-hora">11:40<small>P. M.</small></div>`,
  camara: { claves: [[INI.cuarto, 1.0, 0, 0], foco(VIBRA, 1.2, 600, 1000), foco(FIN('cuarto'), 1.45, 610, 980)] },
  update(lt, dur, t) {
    const vib = (t > VIBRA && t < VIBRA + 0.35) || (t > VIBRA + 0.6 && t < VIBRA + 0.95);
    pinta('#cu-tu', `<g transform="translate(${vib ? Math.sin(t * 140) * 7 : 0} 0)">${tuConCelular(t, { cara: t > VIBRA ? 'alerta' : 'cansado' })}</g>`);
    pinta('#cu-luz', luzCuarto(vib ? 1.25 : 0.9));
    pop($('#cu-hora'), t, INI.cuarto);
  },
};

// ---------- 15. Daniel R. Entregar en: tu casa. "Esta vez sí toca el timbre" ----------
ESCENAS.pedido2 = {
  html: `<div class="full" style="background:radial-gradient(circle at 50% 40%, #2a2050, #0a0814 70%)"></div>` + lienzo(`<g style="filter:blur(12px)">${cuartoTu()}</g>`) +
    `<div class="full" style="background:rgba(8,6,20,.6)"></div>`,
  fijo: telApp('p2-tel', '11:40', tarjetaTuCasa('p2')),
  camara: { de: { s: 1.0, x: 0, y: 0 }, a: { s: 1.06, x: 0, y: 0 } },
  update(lt, dur, t) {
    const tel = $('#p2-tel');
    sube(tel, t, INI.pedido2, 0.35);
    pop($('#p2-cli'), t, M.danielR - 0.1);
    pop($('#p2-dir'), t, M.entregar - 0.1);
    const casa = $('#p2-casa');
    casa.style.background = t > M.tucasa2 - 0.1 && Math.floor((t - M.tucasa2) * 5) % 2 === 0 ? '#ffe0de' : 'transparent';
    pop($('#p2-nota'), t, M.nota2 - 0.15);
    // la nota se escribe sola
    const txt = 'Esta vez sí toca el timbre.';
    const n = Math.round(clamp((t - M.nota2 - 0.2) / 1.6) * txt.length);
    $('#p2-txt').textContent = txt.slice(0, n) + (n < txt.length && Math.floor(t * 4) % 2 ? '|' : '');
    pop($('#p2-btn'), t, M.toca + 0.6);
    if (t > M.toca && t < M.toca + 0.4) tel.style.transform += ` translate(${Math.sin(t * 120) * 6}px, 0)`;
  },
};

// ---------- 16. Decisión: ¿te quedas a esperarlo o vas a su casa a buscarla? ----------
ESCENAS.decide = {
  html: lienzo(`<g style="filter:blur(6px)">${privada({ poste: 0, luz14: 1, cartel: false })}</g>`) + `<div class="full" style="background:rgba(10,8,24,.62)"></div>`,
  fijo: `<div class="decide-tit" id="de-tit" style="font-size:120px;top:240px">¿QUÉ<br>HACES?</div>
    <div class="opcion" id="de-a" style="top:640px;font-size:66px"><span class="emo">🔒</span><span class="txt">TE QUEDAS A ESPERARLO</span></div>
    <div class="opcion" id="de-b" style="top:940px;font-size:66px"><span class="emo">🏍️</span><span class="txt">VAS A SU CASA A BUSCARLA</span></div>
    <div class="decide-com" id="de-com">COMENTA <span class="emo">🔒</span> O <span class="emo">🏍️</span></div>
    <div class="decide-pie" id="de-pie">GANA LO QUE MÁS COMENTEN · PARTE 2 →</div>`,
  camara: { de: { s: 1.0, x: 0, y: 0 }, a: { s: 1.08, x: 0, y: 0 } },
  update(lt, dur, t) {
    pop($('#de-tit'), t, INI.decide);
    pop($('#de-a'), t, M.quedas - 0.1);
    pop($('#de-b'), t, M.buscarla - 0.1);
    pop($('#de-com'), t, M.comenta - 0.1);
    pop($('#de-pie'), t, M.comenta + 0.4);
  },
};

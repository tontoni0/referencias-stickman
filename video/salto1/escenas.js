// Escenas de "El salto", parte 1: Dos ofertas. Estilo cálido (lib/calido.js + lib/salto.js).
// Gancho: el tiro ganador congelado en el aire, las dos tarjetas encima, y rebobinado "8 SEGUNDOS ANTES".
// Termina con la decisión: ¿a quién le cuentas primero? 🏀 Leo / 🧢 Roberto.

// Momentos que también usa mezcla.py. Si cambias uno, cámbialo allá.
const REBOBINA = M.firmar + 1.25;          // empieza el rebobinado del gancho
const TIRO = M.tiras + 0.1;                // el balón sale de las manos
const VUELO = 1.75;                        // segundos del tiro hasta el aro (incluye la cámara lenta)
const ENTRA = INI.entra + 0.35;            // el balón cruza la red

const pinta = (sel, svg) => { $(sel).innerHTML = svg; };
const pop = (el, t, t0, d = 0.3) => { const p = clamp((t - t0) / d); el.style.opacity = p; el.style.transform = `scale(${lerp(0.7, 1, ease.outBack(p))})`; };
const foco = (t, s, qx, qy) => [t, s, clamp(-s * (qx - 540), -(s - 1) * 540, (s - 1) * 540), clamp(-s * (qy - 960), -(s - 1) * 960, (s - 1) * 960)];
const sacude = (id, t, t0, d = 0.35, a = 14) => { if (t > t0 && t < t0 + d) $(`#esc-${id} .cam`).style.transform += ` translate(${Math.sin(t * 90) * a}px, ${Math.cos(t * 70) * a * 0.7}px)`; };

// Aro de la cancha (sale de cancha() en salto.js): tablero en hor - 470, aro 50 px abajo.
const ARO = [540, 640];
const tarjetaUSA = (id, top) => `<div class="tarjeta-scout usa" id="${id}" style="top:${top}px"><span class="band">🇺🇸</span>
    <div class="org">BRAZOS VALLEY<br>UNIVERSITY</div><div class="liga">NCAA · DIVISIÓN II · TEXAS</div><div class="nom">Coach D. Harper</div></div>`;
const tarjetaESP = (id, top) => `<div class="tarjeta-scout esp" id="${id}" style="top:${top}px"><span class="band">🇪🇸</span>
    <div class="org">CLUB VALMAR</div><div class="liga">EUROLIGA · ESPAÑA</div><div class="nom">Andrés Ferrer · scout</div></div>`;

// El tiro: Tú salta desde (x, y), Mauti defiende a su lado. p: avance del balón (0 a 1). salto: 0 a 1.
const TIRADOR = [400, 1600], R_TIRO = 78;
function tiro(p, salto, t, o = {}) {
  const [x, y0] = TIRADOR, r = R_TIRO, y = y0 - salto * r * 1.3;
  const manos = manoEn(x, y, r, 1.1, 1, POSE.tiroD), sale = [manos[0] - r * 0.1, manos[1] - r * 0.4];
  const enManos = p <= 0;
  const bola = enManos ? sale : arcoTiro(p, sale, ARO, 330);
  const escala = lerp(1, 0.62, clamp(p));
  let s = sombraPiso(x, y0 + 4, r * 1.6 * (1 - salto * 0.3)) + sombraPiso(640, 1660, r * 1.6);
  s += SALTO.mauti(650, 1660 - salto * r * 0.8, r * 1.02, { brazoI: POSE.defI, brazoD: [[0.7, -0.6], [0.05, -2.2]], cara: 'enojado', mira: -0.7, miraY: -0.8, parpadeo: false });
  s += SALTO.tu(x, y, r, { juega: true, brazoI: POSE.tiroI, brazoD: POSE.tiroD, cara: 'serio', mira: 0.6, miraY: -1, parpadeo: false });
  s += `<g transform="translate(${bola[0]} ${bola[1]}) scale(${escala})">${balon(0, 0, r * 0.55, p * 900)}</g>`;
  return s;
}

const fondoCancha = (cielo = 'atardecer', o = {}) => cancha({ cielo, ...o });
const publicoFondo = (o = {}) => gente({ n: 16, x0: -40, x1: 1120, y: 1120, r: 30, semilla: 21, ...o });

// ---------- 1. Gancho: el tiro congelado, las dos tarjetas y el rebobinado ----------
ESCENAS.gancho = {
  html: lienzo(`${fondoCancha()}<g id="ga-pub"></g><g id="ga-tiro"></g>${luzCancha()}`),
  fijo: `<div class="full" id="ga-gris" style="background:rgba(40,20,60,.35)"></div>
    ${tarjetaUSA('ga-usa', 300)}${tarjetaESP('ga-esp', 760)}
    <div class="lineas-vhs" id="ga-vhs" style="opacity:0"></div>
    <div class="vhs grande" id="ga-rew" style="opacity:0;top:860px;font-size:84px;white-space:nowrap">◀◀ 8 SEGUNDOS ANTES</div>
    <div class="titulo-serie" id="ga-tit">EL SALTO<small>PARTE 1</small></div>`,
  camara: { claves: [[0, 1.25, -60, -40], [REBOBINA, 1.4, -120, 40], [INI.torneo, 1.1, 0, 0]] },
  update(lt, dur, t) {
    // congelado arriba del arco; en el rebobinado el balón regresa a las manos
    const r = clamp((t - REBOBINA) / (INI.torneo - REBOBINA - 0.15));
    const p = lerp(0.55, 0, ease.inOut(r)), salto = lerp(1, 0, ease.inOut(r));
    pinta('#ga-pub', publicoFondo({ brazos: 'mezcla', cara: 'alerta' }));
    pinta('#ga-tiro', tiro(p, salto, t));
    const tit = $('#ga-tit');
    tit.style.opacity = clamp(1 - (t - 1.6) / 0.4);
    $('#ga-gris').style.opacity = r > 0 ? 0 : 1;
    $('#esc-gancho .cam').style.filter = r > 0 ? `hue-rotate(${Math.sin(t * 40) * 20}deg) saturate(1.3)` : 'saturate(.55) contrast(1.05)';
    // tarjetas: sale Texas, luego España; tiemblan con "firmar uno"; se van con el rebobinado
    for (const [id, m] of [['#ga-usa', M.texas - 0.5], ['#ga-esp', M.espana - 0.5]]) {
      const el = $(id);
      pop(el, t, m);
      if (t > M.firmar - 0.2) el.style.transform += ` rotate(${Math.sin(t * 50) * 2}deg)`;
      if (r > 0) el.style.opacity = 0;
    }
    $('#ga-usa').style.filter = t > M.espana - 0.5 && t < M.firmar - 0.2 ? 'brightness(.55)' : 'none';
    $('#ga-esp').style.filter = t > M.texas - 0.5 && t < M.espana - 0.5 ? 'brightness(.55)' : 'none';
    $('#ga-vhs').style.opacity = r > 0 ? 1 : 0;
    $('#ga-rew').style.opacity = r > 0 ? (Math.floor(t * 4) % 2 ? 1 : 0.6) : 0;
    if (r > 0) $('#esc-gancho .cam').style.transform += ` translate(${Math.sin(t * 70) * 10}px, 0)`;
  },
};

// ---------- 2. El torneo: la cancha llena, el marcador de cartón ----------
{
  const letrero = `<g transform="rotate(-2 540 780)"><rect x="220" y="745" width="640" height="90" fill="#f2efe8" stroke="${LINEA}" stroke-width="6"/>
      <text x="540" y="810" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="44" fill="#c8282e">FINAL · TORNEO COL. INDEPENDENCIA</text></g>`;
  const marcadorCarton = `<g transform="translate(860 1240)"><rect x="-120" y="0" width="16" height="200" fill="#4a3a2a"/><rect x="104" y="0" width="16" height="200" fill="#4a3a2a"/>
      <rect x="-150" y="-110" width="300" height="140" fill="#c9a86a" stroke="${LINEA}" stroke-width="6"/>
      <text x="-70" y="-15" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="80" fill="#1b1420">48</text>
      <text x="0" y="-20" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="50" fill="#1b1420">·</text>
      <text x="70" y="-15" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="80" fill="#c8282e">49</text></g>`;
  ESCENAS.torneo = {
    html: lienzo(`${fondoCancha()}${letrero}<g id="to-pub"></g><g id="to-jug"></g>${marcadorCarton}<g id="to-frente"></g>${luzCancha()}`),
    camara: { de: { s: 1.25, x: 0, y: 240 }, a: { s: 1.0, x: 0, y: 0 } },
    update(lt, dur, t) {
      pinta('#to-pub', publicoFondo({ brazos: 'mezcla', salta: t * 0.4, t }));
      // jugadores a media cancha: tú botando, Mauti enfrente, dos compañeros y dos rivales
      const bote = Math.abs(Math.sin(t * Math.PI * 2.2));
      const x = 520, y = 1500, r = 62, mano = manoEn(x, y, r, 1.1, 1, POSE.boteD);
      let s = '';
      for (const [px, py, quien] of [[180, 1300, 'leo'], [880, 1330, 'mauti2'], [300, 1380, 'mauti2'], [760, 1420, 'leo']]) {
        s += sombraPiso(px, py, 70) + (quien === 'leo'
          ? SALTO.tu(px, py, 46, { juega: true, vincha: false, col: { piel: '#d9a07a', pielSombra: '#b77e58' }, cara: 'alerta', mira: px < 540 ? 0.7 : -0.7, parpadeo: parpadea(t, px) })
          : SALTO.mauti(px, py, 46, { jersey: { ...JERSEY.titanes, num: 8 }, cara: 'serio', brazoI: POSE.defI, brazoD: POSE.defD, mira: px < 540 ? 0.6 : -0.6, parpadeo: parpadea(t, px) }));
      }
      s += sombraPiso(x, y, 90) + SALTO.tu(x, y, r, { juega: true, brazoD: POSE.boteD, cara: 'serio', mira: 0.3, parpadeo: parpadea(t, 1) });
      s += balon(mano[0], lerp(mano[1] + r * 0.5, y - r * 0.5, bote), r * 0.55, t * 200);
      s += sombraPiso(660, 1560, 90) + SALTO.mauti(660, 1560, r * 1.02, { brazoI: POSE.defI, brazoD: POSE.defD, mira: -0.7, parpadeo: parpadea(t, 2) });
      pinta('#to-jug', s);
      pinta('#to-frente', gente({ n: 7, x0: -120, x1: 1200, y: 2080, r: 70, semilla: 5, brazos: 'mezcla', salta: t * 0.3, mira: 0, cara: 'alerta', huecos: [[380, 700]] }));
    },
  };
}

// ---------- 3. Leo graba desde la malla; Roberto no grita ----------
ESCENAS.leo = {
  html: lienzo(`${fondoCancha('atardecer', { aro: 'no' })}<g id="le-pub"></g><g id="le-per"></g>${luzCancha()}`),
  camara: { claves: [foco(INI.leo, 1.45, 300, 1150), foco(M.roberto - 0.3, 1.45, 300, 1150), foco(M.roberto + 0.5, 1.45, 790, 1150), foco(FIN('leo'), 1.55, 790, 1120)] },
  update(lt, dur, t) {
    pinta('#le-pub', publicoFondo({ n: 12, brazos: 'mezcla', salta: t * 0.3, t }));
    // Leo pegado a la malla, celular arriba; Roberto con los brazos cruzados
    const grabando = Math.floor(t * 2) % 2;
    let s = sombraPiso(300, 1655, 110) + SALTO.leo(300, 1650, 92, { objeto: 'celular', pantalla: grabando ? '#ff5050' : '#9fd3ff', brazoD: POSE.celularD,
      cara: t > M.nunca ? 'feliz' : 'alerta', mira: 0.5, parpadeo: parpadea(t, 3) });
    s += `<rect x="190" y="980" width="12" height="700" fill="#6a6a72" stroke="${LINEA}" stroke-width="3"/>`;
    s += `<rect x="640" y="1560" width="320" height="34" fill="#6a4a2a" stroke="${LINEA}" stroke-width="5"/><rect x="660" y="1594" width="16" height="70" fill="${LINEA}"/><rect x="920" y="1594" width="16" height="70" fill="${LINEA}"/>`;
    s += sombraPiso(790, 1665, 110) + SALTO.roberto(790, 1660, 95, { brazoI: POSE.brazosCruzadosI, brazoD: POSE.brazosCruzadosD, brazosAlFrente: true,
      cara: 'serio', mira: -0.4, parpadeo: parpadea(t, 7) });
    pinta('#le-per', s);
  },
};

// ---------- 4. Faltan ocho segundos ----------
ESCENAS.reloj = {
  html: lienzo(`${fondoCancha('atardecer')}<g id="re-pub"></g>${luzCancha()}`),
  fijo: `<div class="full" style="background:rgba(20,10,30,.62)"></div>
    <div class="marcador" id="re-mar"><div class="reloj" id="re-reloj">0:08</div>
      <div class="equipos"><span>HALCONES</span><span class="pts">48</span><span>·</span><span class="pts rojo">49</span><span>TITANES</span></div></div>
    ${lienzo('<g id="re-tu"></g>')}`,
  camara: { de: { s: 1.2, x: 0, y: 0 }, a: { s: 1.35, x: 0, y: -60 } },
  update(lt, dur, t) {
    pinta('#re-pub', publicoFondo({ brazos: 'abajo', cara: 'alerta', mira: 0, t }));
    pop($('#re-mar'), t, INI.reloj, 0.25);
    $('#re-reloj').style.transform = `scale(${1 + 0.06 * Math.max(0, Math.cos((t - INI.reloj) * Math.PI * 2))})`;
    // "todos saben": sube tu cara
    const p = ease.outCubic(clamp((t - M.todos + 0.2) / 0.5));
    pinta('#re-tu', p > 0 ? `<g transform="translate(0 ${(1 - p) * 700})">${SALTO.tu(540, 2560, 150, { juega: true, cara: 'serio', mira: 0, miraY: -0.2, parpadeo: parpadea(t, 4) })}</g>` : '');
    $('#re-mar').style.top = `${lerp(520, 330, p)}px`;
  },
};

// ---------- 5. La jugada: te la pasan, Mauti te cierra, frenas, tiras ----------
ESCENAS.jugada = {
  html: lienzo(`${fondoCancha()}<g id="ju-pub"></g><g id="ju-jug"></g>${luzCancha()}`),
  camara: { claves: [foco(INI.jugada, 1.3, 480, 1300), foco(M.frenas, 1.45, 500, 1280), foco(TIRO, 1.25, 480, 1150), foco(TIRO + 1.0, 1.6, 540, 760), foco(FIN('jugada'), 1.9, 540, 680)] },
  update(lt, dur, t) {
    pinta('#ju-pub', publicoFondo({ brazos: 'abajo', cara: 'alerta', mira: 0, t }));
    const [x, y] = TIRADOR, r = R_TIRO;
    let s = '';
    if (t < TIRO) {
      // recibe el pase (el balón entra desde la izquierda), bota, Mauti llega, frena
      const recibe = clamp((t - INI.jugada) / 0.5);
      const mx = lerp(1150, 650, ease.outCubic(clamp((t - M.mauti + 0.3) / 0.6)));
      const frena = t > M.frenas;
      s += sombraPiso(x, y + 4, r * 1.6) + sombraPiso(mx, 1664, r * 1.6);
      s += SALTO.mauti(mx, 1660, r * 1.02, { brazoI: POSE.defI, brazoD: POSE.defD, cara: 'enojado', mira: -0.7, parpadeo: parpadea(t, 2) });
      if (recibe < 1) {
        s += SALTO.tu(x, y, r, { juega: true, brazoI: POSE.recibeI, brazoD: POSE.recibeD, cara: 'alerta', mira: -0.8, parpadeo: false });
        const de = [-100, 1250], a = manoEn(x, y, r, 1.1, 1, POSE.recibeD);
        s += balon(lerp(de[0], a[0], recibe), lerp(de[1], a[1], recibe) - Math.sin(recibe * Math.PI) * 80, r * 0.55, t * 500);
      } else if (!frena) {
        const bote = Math.abs(Math.sin((t - INI.jugada) * Math.PI * 2.4)), mano = manoEn(x, y, r, 1.1, 1, POSE.boteD);
        s += SALTO.tu(x, y, r, { juega: true, brazoD: POSE.boteD, cara: 'serio', mira: 0.7, parpadeo: parpadea(t, 5) });
        s += balon(mano[0], lerp(mano[1] + r * 0.5, y - r * 0.4, bote), r * 0.55, t * 300);
      } else {
        // frena: balón al pecho, mira al aro
        const a = manoEn(x, y, r, 1.1, 1, POSE.recibeD);
        s += SALTO.tu(x, y, r, { juega: true, brazoI: POSE.recibeI, brazoD: POSE.recibeD, cara: 'serio', mira: 0.5, miraY: -1, parpadeo: false });
        s += balon(a[0] - r * 0.3, a[1] - r * 0.1, r * 0.55, 0);
      }
    } else {
      // tira: salta y el balón vuela; en el silencio va en cámara lenta
      const k = clamp((t - TIRO) / VUELO);
      const p = k < 0.55 ? k / 0.55 * 0.8 : 0.8 + (k - 0.55) / 0.45 * 0.18;
      const salto = Math.sin(clamp((t - TIRO + 0.15) / 0.9) * Math.PI);
      s += tiro(p, salto, t);
    }
    pinta('#ju-jug', s);
  },
};

// ---------- 6. Entra ----------
ESCENAS.entra = {
  html: lienzo(`${fondoCancha()}<g id="en-pub"></g><g id="en-bola"></g><g id="en-frente"></g>${luzCancha()}`),
  camara: { claves: [foco(INI.entra, 2.2, 540, 660), foco(INI.entra + 0.7, 2.2, 540, 700), foco(M.encima, 1.15, 540, 1100), foco(FIN('entra'), 1.1, 540, 1150)] },
  update(lt, dur, t) {
    const fiesta = t > M.encima - 0.6;
    pinta('#en-pub', publicoFondo({ brazos: fiesta ? 'alto' : 'abajo', salta: fiesta ? t * 0.6 : 0, cara: fiesta ? undefined : 'miedo', mira: 0, t }));
    // el balón baja por la red
    const k = clamp((t - INI.entra) / 0.6);
    const by = lerp(ARO[1] - 40, ARO[1] + 160, ease.inOut(k));
    pinta('#en-bola', k < 1 ? `<g transform="translate(${ARO[0]} ${by}) scale(.62)">${balon(0, 0, R_TIRO * 0.55, t * 300)}</g>` : '');
    // la gente se te viene encima: tú al centro, Leo brincando con el celular
    const p = ease.outCubic(clamp((t - M.encima + 0.6) / 0.7));
    let s = '';
    if (p > 0) {
      s += gente({ n: 8, x0: -100, x1: 1180, y: lerp(2400, 1760, p), r: 80, semilla: 9, brazos: 'alto', salta: t * 0.7, huecos: [[330, 760]] });
      s += SALTO.tu(540, lerp(2500, 1880, p), 110, { juega: true, brazoI: 'alto', brazoD: 'alto', cara: 'feliz' });
      const brinco = Math.abs(Math.sin(t * 7)) * 60;
      s += SALTO.leo(250, lerp(2500, 1900, p) - brinco, 95, { objeto: 'celular', pantalla: '#ff5050', brazoD: POSE.celularD, brazoI: 'alto', cara: 'feliz' });
    }
    pinta('#en-frente', s);
    sacude('entra', t, M.encima - 0.3, 0.6, 12);
  },
};

// ---------- 7. Pero tú ves otra cosa: dos señores que no son de aquí ----------
ESCENAS.scouts = {
  html: lienzo(`${fondoCancha()}<g id="sc-pub" style="filter:blur(6px)"></g><g id="sc-dos"></g><g id="sc-frente" style="filter:blur(9px)"></g>${luzCancha()}`),
  camara: { de: { s: 1.05, x: 0, y: 0 }, a: { s: 1.25, x: 0, y: -80 } },
  update(lt, dur, t) {
    pinta('#sc-pub', publicoFondo({ brazos: 'alto', salta: t * 0.6 }) + gente({ n: 9, x0: -60, x1: 1140, y: 1400, r: 60, semilla: 31, brazos: 'alto', salta: t * 0.6 }));
    const aparece = clamp((t - M.encima - 1.5) / 0.6);
    pinta('#sc-dos', `<g opacity="${0.4 + 0.6 * aparece}">${sombraPiso(330, 1705, 110)}${SALTO.harper(330, 1700, 88, { cara: 'normal', mira: 0.3, parpadeo: parpadea(t, 2) })}
      ${sombraPiso(770, 1725, 110)}${SALTO.ferrer(770, 1720, 88, { cara: 'serio', brazoI: 'pecho', mira: -0.3, parpadeo: parpadea(t, 6) })}</g>`);
    pinta('#sc-frente', gente({ n: 5, x0: -200, x1: 1280, y: 2150, r: 110, semilla: 4, brazos: 'alto', salta: t * 0.6, huecos: [[200, 880]] }));
  },
};

// ---------- 8. Coach Harper: Texas, beca completa ----------
ESCENAS.harper = {
  html: lienzo(`${fondoCancha()}<g id="ha-pub" style="filter:blur(5px)"></g><g id="ha-per"></g>${luzCancha()}`),
  fijo: tarjetaUSA('ha-tar', 260),
  camara: { de: { s: 1.15, x: 0, y: -120 }, a: { s: 1.25, x: 0, y: -150 } },
  update(lt, dur, t) {
    pinta('#ha-pub', publicoFondo({ brazos: 'mezcla', salta: t * 0.3 }));
    const mano = t > M.mano - 0.2;
    const sube = mano ? Math.sin((t - M.mano) * 9) * 0.12 * clamp(1 - (t - M.mano) / 1.2) : 0;
    pinta('#ha-per', sombraPiso(330, 1960, 140) + SALTO.tu(330, 1950, 115, { juega: true, brazoD: mano ? [[0.9, 0.7], [1.55, 0.35 + sube]] : 'abajo', cara: 'alerta', mira: 0.6, parpadeo: parpadea(t, 1) }) +
      sombraPiso(760, 1960, 140) + SALTO.harper(760, 1950, 118, { brazoI: [[-0.9, 0.7], [-1.55, 0.2 + sube]], cara: t > M.beca - 0.2 ? 'feliz' : 'habla', mira: -0.6, parpadeo: parpadea(t, 3) }));
    pop($('#ha-tar'), t, M.beca - 0.6);
  },
};

// ---------- 9. Andrés Ferrer: Valmar, Euroliga, "te quiero en septiembre" ----------
ESCENAS.ferrer = {
  html: lienzo(`${fondoCancha()}<g id="fe-pub" style="filter:blur(5px)"></g><g id="fe-per"></g>${luzCancha()}`),
  fijo: tarjetaESP('fe-tar', 250),
  camara: { claves: [[INI.ferrer, 1.15, 0, -120], [M.septiembre - 1.6, 1.2, 0, -140], foco(M.septiembre - 0.2, 1.75, 720, 1180), foco(FIN('ferrer'), 1.85, 720, 1170)] },
  update(lt, dur, t) {
    pinta('#fe-pub', publicoFondo({ brazos: 'abajo', salta: 0 }));
    // Harper se va al fondo; Ferrer entra
    const va = clamp((t - INI.ferrer) / 1.5);
    let s = `<g opacity="${1 - va}">${SALTO.harper(lerp(760, 980, va), 1500, 60, { cara: 'feliz' })}</g>`;
    const habla = t > M.valmar - 1 && Math.floor(t * 6) % 2;
    s += sombraPiso(330, 1960, 140) + SALTO.tu(330, 1950, 115, { juega: true, cara: t > M.septiembre - 0.3 ? 'miedo' : 'alerta', mira: 0.6, parpadeo: parpadea(t, 1) });
    s += sombraPiso(730, 1960, 140) + SALTO.ferrer(730, 1950, 118, { cara: habla ? 'habla' : 'serio', brazoI: t > M.valmar - 1.2 && t < M.septiembre - 1 ? POSE.manoI : 'pecho', mira: -0.6, parpadeo: parpadea(t, 5) });
    pinta('#fe-per', s);
    pop($('#fe-tar'), t, M.valmar - 1.2);
    if (t > M.septiembre - 0.6) $('#fe-tar').style.opacity = clamp(1 - (t - M.septiembre + 0.6) / 0.3);
  },
};

// ---------- 10. A Roberto se le va el color de la cara ----------
ESCENAS.roberto = {
  html: lienzo(`${fondoCancha('atardecer', { aro: 'no' })}<g id="ro-fondo" style="filter:blur(4px)"></g><g id="ro-per"></g><g id="ro-silbato"></g>${luzCancha()}`),
  camara: { de: { s: 1.0, x: 0, y: 0 }, a: { s: 1.12, x: 0, y: 40 } },
  update(lt, dur, t) {
    pinta('#ro-fondo', SALTO.ferrer(230, 1500, 70, { cara: 'serio', mira: 0.8 }) + publicoFondo({ n: 10 }));
    const palido = clamp((t - M.color + 0.3) / 0.8);
    const piel = palido > 0 ? { piel: mezclaColor('#a86a46', '#c9b8a6', palido), pielSombra: mezclaColor('#87512f', '#a89888', palido) } : {};
    pinta('#ro-per', SALTO.roberto(560, 2450, 190, { cara: t > M.color - 0.5 ? 'miedo' : 'serio', mira: -0.5, miraY: 0.4, col: piel, rubor: 0, parpadeo: false }));
    // el silbato se le cae
    const cae = clamp((t - M.color) / 0.6);
    pinta('#ro-silbato', cae > 0 && cae < 1 ? `<rect x="${620}" y="${lerp(1530, 2000, cae * cae)}" width="60" height="38" rx="10" fill="#c9ccd2" stroke="${LINEA}" stroke-width="5" transform="rotate(${cae * 200} 650 ${lerp(1550, 2020, cae * cae)})"/>` : '');
  },
};
function mezclaColor(a, b, k) {
  const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const [x, y] = [h(a), h(b)];
  return '#' + x.map((v, i) => Math.round(lerp(v, y[i], k)).toString(16).padStart(2, '0')).join('');
}

// ---------- 11. Esa noche: tu mamá encuentra las dos tarjetas ----------
{
  const tarjetitas = `<g transform="translate(470 1395) rotate(-8)"><rect x="-80" y="-40" width="160" height="90" rx="8" fill="#f2efe8" stroke="${LINEA}" stroke-width="5"/><rect x="-80" y="-40" width="160" height="18" fill="#1f3a6a"/></g>
    <g transform="translate(640 1410) rotate(10)"><rect x="-80" y="-40" width="160" height="90" rx="8" fill="#1b1a20" stroke="${LINEA}" stroke-width="5"/><rect x="-80" y="-40" width="160" height="18" fill="#8a1f2a"/></g>`;
  ESCENAS.mesa = {
    html: lienzo(`${cocina()}<g id="me-mama"></g>${mesa(540, 1380)}${tarjetitas}
      ${luces([{ x: 540, y: 360, r: 900, color: '#ffd27a', fuerza: 0.85 }, { x: 860, y: 900, r: 380, color: '#7fd8ff', fuerza: 0.25 }], { sombra: 0.95, cy: 0.35 })}`),
    camara: { de: { s: 1.05, x: 0, y: -40 }, a: { s: 1.3, x: 0, y: -160 } },
    update(lt, dur, t) {
      const ve = t > M.tarjetas - 0.4;
      pinta('#me-mama', SALTO.mama(560, 1640, 112, { cara: ve ? 'alerta' : 'cansado', miraY: ve ? 1 : 0.3, mira: -0.1, brazoI: ve ? 'cubre' : 'pecho', parpadeo: parpadea(t, 2) }));
    },
  };
}

// ---------- 12. Decisión: ¿a quién le cuentas primero? ----------
ESCENAS.decide = {
  html: lienzo(`${fondoCancha('noche', { lamparas: true })}${luzCancha('noche')}`) + `<div class="full" style="background:rgba(10,8,20,.55)"></div>`,
  fijo: `<div class="decide-tit" id="de-tit" style="font-size:104px;top:240px">¿A QUIÉN LE<br>CUENTAS PRIMERO?</div>
    <div class="opcion" id="de-a" style="top:640px;font-size:80px"><span class="emo">🏀</span><span class="txt">A LEO</span></div>
    <div class="opcion" id="de-b" style="top:940px;font-size:80px"><span class="emo">🧢</span><span class="txt">A ROBERTO</span></div>
    <div class="decide-com" id="de-com">COMENTA <span class="emo">🏀</span> O <span class="emo">🧢</span></div>
    <div class="decide-pie" id="de-pie">GANA LO QUE MÁS COMENTEN · PARTE 2 →</div>`,
  camara: { de: { s: 1.0, x: 0, y: 0 }, a: { s: 1.08, x: 0, y: 0 } },
  update(lt, dur, t) {
    pop($('#de-tit'), t, INI.decide);
    pop($('#de-a'), t, M.leo - 0.1);
    pop($('#de-b'), t, M.roberto2 - 0.1);
    pop($('#de-com'), t, M.comenta - 0.1);
    pop($('#de-pie'), t, M.comenta + 0.4);
  },
};
